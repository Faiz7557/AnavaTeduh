import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("TB Catch v2.0 E2E & Aksesibilitas (PRD v2 §6)", () => {
  test("Alur 1: Beranda memuat navigasi 2 peran operasional, KPI berlabel, bebas galat konsol, dan lulus audit axe-core", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    await page.goto("/");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: /Platform Cerdas untuk Mencocokkan/i })).toBeVisible();
    await expect(main.getByText(/1\.080\.000/).first()).toBeVisible();
    await expect(main.getByText(/839\.018/).first()).toBeVisible();

    // Navigasi utama hanya Beranda, Dinkes, Lapangan (Lampiran Audit di luar segmented nav)
    const primaryNav = page.getByRole("navigation", { name: "Pemilih peran utama" });
    await expect(primaryNav.getByRole("button")).toHaveCount(3);

    const unlabeled = await page.evaluate(() => {
      const nodes = Array.from(document.querySelectorAll("main [data-angka]"));
      return nodes.filter((el) => !el.querySelector("[data-label]")).length;
    });
    expect(unlabeled).toBe(0);

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
    const severe = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    expect(severe, JSON.stringify(severe, null, 2)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("Alur 2: Dinkes Petakan (empat wajah) -> Cocokkan -> Prioritaskan (Lintas Batas) -> Jadwalkan (MILP v2b) dan audit swasta di Lampiran", async ({
    page,
  }) => {
    await page.goto("/?peran=dinkes&modul=petakan&prov=Kepulauan%20Riau");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: "Kepulauan Riau" })).toBeVisible();

    // Pilih Papua Pegunungan lewat keyboard pada SVG path & verifikasi Segmen E + koreksi DOB 2022
    const papuaPath = main.locator('path[aria-label^="Papua Pegunungan:"]');
    await papuaPath.focus();
    await page.keyboard.press("Enter");
    await expect(main.getByRole("heading", { name: "Papua Pegunungan" })).toBeVisible();
    await expect(main.getByText("Mulai dari: Cari dan Kawal")).toBeVisible();
    await expect(main.getByText(/Koreksi DOB 2022/i)).toBeVisible();

    // Cocokkan: minta faskes melapor, simulasikan laporan masuk, lalu putuskan satu catatan ragu
    await main.getByRole("button", { name: "Cocokkan", exact: true }).click();
    await expect(main.getByText(/48.*dari 100 catatan sudah tercatat/)).toBeVisible();
    await expect(main.getByText(/Bu Rina|Pak Darto/)).toHaveCount(0);
    await main.getByRole("button", { name: "Minta faskes melapor" }).click();
    await main.getByRole("button", { name: /Menunggu faskes 1/ }).click();
    await main.getByRole("button", { name: /Simulasikan: faskes sudah melapor/ }).click();
    await main.getByRole("button", { name: /Perlu dicek 23/ }).click();
    await expect(main.getByText(/Mengapa skornya/)).toBeVisible();
    await main.getByRole("button", { name: "Orang yang sama", exact: true }).click();
    await expect(main.getByText(/50.*dari 100 catatan sudah tercatat/)).toBeVisible();
    await main.getByRole("button", { name: "Semua faskes rapi" }).click();
    await expect(main.getByText("79%", { exact: true })).toBeVisible();
    await main.getByRole("button", { name: /Lihat 1 pasien baru di Lacak/ }).click();
    await main.getByRole("button", { name: "Tunjuk pendamping" }).click();
    await expect(main.getByText("Semua sudah punya pendamping minum obat.")).toBeVisible();
    await page.goto("/?peran=dinkes&modul=lapor"); // tautan lama tetap berlaku
    await expect(main.getByRole("heading", { name: "Meja pencocokan Pandeglang" })).toBeVisible();

    // Prioritaskan: koreksi lintas batas + saklar Solo Raya
    await main.getByRole("button", { name: "Prioritaskan" }).click();
    await expect(main.getByText(/7 Kab\/Kota Jawa Tengah Nyata Tertinggal/i)).toBeVisible();
    await main.getByRole("switch", { name: /Solo Raya/i }).click();
    await expect(main.getByText(/Efek lintas batas Solo Raya/i)).toBeVisible();
    await main.getByRole("switch", { name: /Solo Raya/i }).click(); // kembalikan ke 35 kab untuk MILP penuh

    // Jadwalkan: MILP Adil v2b (2.602 kasus, Rp7,4 jt, Price of Fairness 2,26%)
    await main.getByRole("button", { name: "Jadwalkan", exact: true }).click();
    await expect(main.getByText("2.602 kasus")).toBeVisible();
    await expect(main.getByText("Rp7,4 jt").first()).toBeVisible();
    await expect(main.getByText("2,26%").first()).toBeVisible();

    // Audit faskes swasta kini ada di Lampiran
    await page.goto("/?peran=audit&modul=swasta");
    await expect(main.getByText(/Audit Rekonsiliasi DPPM Swasta/i)).toBeVisible();
    await expect(main.getByText("343").first()).toBeVisible();
  });

  test("Alur 3: Lapangan Baca — WHO Clinical Gate (<15), Simulator AUC 0,90 (~45 TCM), OOD Gate, ONNX Lokal (<2000ms) & Handoff", async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on("request", (req) => {
      const u = req.url();
      if (
        u.startsWith("http") &&
        !u.startsWith("http://127.0.0.1:4179") &&
        !u.includes("fonts.googleapis.com") &&
        !u.includes("fonts.gstatic.com")
      ) {
        externalRequests.push(u);
      }
    });

    await page.goto("/?peran=lapangan&modul=baca");
    const main = page.getByRole("main");
    await expect(main.locator("[data-cad-disclaimer]")).toBeVisible();
    await expect(main.getByText("Galeri 20 Citra Contoh TBX11K (Prakomputasi)")).toBeVisible();
    await expect(main.getByText("Citra Contoh SMP-01 (TB)")).toBeVisible();
    await expect(main.getByText(/TBX11K, CC BY 4\.0/i).first()).toBeVisible();

    // Pastikan simulator TCM lapangan menunjukkan ~45 tes/hari (bukan bug 2 tes/hari)
    await expect(main.getByText("±45 tes/hari")).toBeVisible();

    // Uji Gerbang Klinis WHO: anak 9 tahun memblokir CAD
    await main.getByRole("button", { name: "Anak 9 th" }).click();
    await expect(main.getByText(/CAD DIBLOKIR \(Usia < 15 Th\)/i)).toBeVisible();
    await main.getByRole("button", { name: "Dewasa 38" }).click();

    // Uji Gerbang OOD Browser (citra berwarna non-CXR ditolak)
    await main.getByRole("button", { name: /Uji Gerbang OOD/i }).click();
    await expect(main.getByText(/Ditolak Gerbang Kualitas\/OOD Browser/i)).toBeVisible();
    await main.getByRole("button", { name: "Kembali ke galeri" }).click();

    // Muat model ONNX FP16 lokal & uji inferensi langsung di Web Worker
    await main.getByRole("button", { name: /Muat model AI/i }).click();
    await expect(main.getByText(/Model siap/i)).toBeVisible({ timeout: 30_000 });
    await main.getByRole("button", { name: /Uji langsung di ONNX lokal/i }).click();
    await expect(main.getByText(/Dijalankan langsung di browser/i)).toBeVisible({ timeout: 20_000 });

    const timeText = await main.getByText(/Waktu inferensi:/i).textContent();
    const match = timeText?.match(/(\d+)\s*ms/);
    expect(match, `Waktu inferensi tidak ditemukan di '${timeText}'`).not.toBeNull();
    expect(Number(match![1])).toBeLessThan(2000);
    expect(externalRequests).toEqual([]);

    // Uji handoff Baca -> Lacak
    await main.getByRole("button", { name: /Kirim ke Antrean Lacak/i }).click();
    await expect(main.getByText(/dikirim ke antrean Lacak/i)).toBeVisible();
  });

  test("Alur 4: Lapangan Lacak (360px responsif), Retensi 6 Bln, TPT 3HP & Switcher Papua Pegunungan 3T", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/?peran=lapangan&modul=lacak&kab=Kab.%20Klaten");
    const main = page.getByRole("main");
    await expect(main.locator("[data-banner-cadangan]")).toBeVisible();
    await expect(main.locator("[data-pita-simulasi]").first()).toBeVisible();
    await expect(main.getByText(/SIM-JT-/).first()).toBeVisible();
    await expect(main.getByText(/Pemicu Investigasi Kontak Serumah & Terapi Pencegahan TPT 3HP/i)).toBeVisible();

    // Pastikan tidak ada horizontal overflow di 360px
    const overflowInfo = await page.evaluate(() => {
      const sw = document.documentElement.scrollWidth;
      const iw = window.innerWidth;
      return { sw, iw };
    });
    expect(overflowInfo.sw, JSON.stringify(overflowInfo)).toBeLessThanOrEqual(overflowInfo.iw + 2);

    // Pindah ke skenario Papua Pegunungan 3T [SIMULASI]
    await main.getByRole("button", { name: /Uji Skenario Papua 3T/i }).click();
    await expect(main.getByText(/Skenario Papua Pegunungan 3T/i)).toBeVisible();
    await expect(main.getByText(/SIM-PP-/).first()).toBeVisible();
  });

  test("Tema mengikuti perangkat, dapat diganti, dan lulus axe-core di mode gelap", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    const latar = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    for (const q of ["peran=beranda", "peran=dinkes&modul=petakan", "peran=dinkes&modul=cocokkan", "peran=dinkes&modul=jadwalkan", "peran=lapangan&modul=baca", "peran=audit"]) {
      await page.goto(`/?${q}`);
      await expect(page.getByRole("main").getByRole("heading").first()).toBeVisible();
      expect(await latar()).toBe("rgb(29, 12, 17)");
      const hasil = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
      const berat = hasil.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
      expect(berat, `${q}: ${JSON.stringify(berat, null, 2)}`).toEqual([]);
    }
    await page.getByRole("button", { name: /Ganti ke tema terang/i }).click();
    expect(await latar()).toBe("rgb(255, 255, 255)");
    await page.reload();
    expect(await latar()).toBe("rgb(255, 255, 255)");
  });

  test("Tur 2 menit: kedua tokoh hanya muncul saat tur, dan Cocokkan tidak meluber di ponsel", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/");
    await page.getByRole("button", { name: "Mulai Tur 2 Menit" }).click();
    const tur = page.getByRole("region", { name: /Panduan Tur/ });
    await expect(tur.getByAltText("Pak Darto")).toBeVisible();
    await tur.getByRole("button", { name: "Lanjut" }).click();
    await tur.getByRole("button", { name: "Lanjut" }).click();
    await expect(page.getByRole("main").getByText("Bu Rina (contoh tur)").first()).toBeAttached();
    const lebar = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(lebar[0]).toBeLessThanOrEqual(lebar[1] + 2);
    await tur.getByRole("button", { name: /Tutup tur/ }).click();
    await expect(page.getByRole("main").getByText(/Bu Rina/)).toHaveCount(0);
  });

  test("Panggung Beranda: jatah hari mengubah fakta, dan popover sumber tidak terpotong", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 700 });
    await page.goto("/");
    const main = page.getByRole("main");
    await main.getByRole("button", { name: "0 hari", exact: true }).click();
    await expect(main.getByText("2.643")).toBeVisible();
    await expect(main.getByText("6 dari 7 prioritas mendapat mobil")).toBeVisible();

    const bagian = main.getByRole("region", { name: "Berapa hari layanan yang perlu dijamin?" });
    await bagian.locator("[data-label]").last().click();
    const pop = page.getByRole("dialog", { name: /Sumber label/i });
    await expect(pop).toBeVisible();
    await expect(pop).toBeInViewport({ ratio: 1 });
  });

  test("Alur 5: Lampiran & Audit Data tunggal (?peran=audit & alias ?peran=lab) memuat 50 klaim, 68 parameter, validasi eksternal & lulus axe-core", async ({
    page,
  }) => {
    // Cek kompatibilitas tautan lama ?peran=lab -> halaman Lampiran & Audit Data tunggal
    await page.goto("/?peran=lab&modul=validasi");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: /Lampiran & Audit Data/i })).toBeVisible();
    await expect(main.getByRole("heading", { name: /Batasan Jujur/i })).toBeVisible();
    await expect(main.getByText("0.684").first()).toBeVisible();
    await expect(main.getByText(/50 \/ 50 klaim/i)).toBeVisible();
    await expect(main.getByText(/68 \/ 68 baris/i)).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const severe = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    expect(severe, JSON.stringify(severe, null, 2)).toEqual([]);
  });
});
