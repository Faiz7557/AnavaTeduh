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

  test("Alur 2: Petakan -> Cocokkan (putuskan, batalkan, laporkan) -> Lacak enam bulan, dan catatan bertahan saat pindah modul", async ({ page }) => {
    await page.goto("/?peran=dinkes&modul=petakan&prov=Kepulauan%20Riau");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: "Kepulauan Riau" })).toBeVisible();
    const papua = main.locator('path[aria-label^="Papua:"]');
    await papua.focus();
    await page.keyboard.press("Enter");
    await expect(main.getByText(/Penemuannya juga masih 58%/)).toBeVisible();

    await main.getByRole("button", { name: "Cocokkan", exact: true }).click();
    await expect(main.getByText(/48.*dari 100 catatan sudah tercatat/)).toBeVisible();
    await expect(main.getByText(/Bu Rina|Pak Darto/)).toHaveCount(0);
    await expect(main.getByText("Didahulukan karena ada bukti lab")).toBeVisible();
    await main.getByRole("button", { name: "Minta faskes melapor" }).click();
    await main.getByRole("button", { name: /Menunggu faskes 1/ }).click();
    await main.getByRole("button", { name: "Batalkan keputusan" }).click();
    await expect(main.getByRole("button", { name: /Menunggu faskes 0/ })).toBeVisible();
    await main.getByRole("button", { name: /^Belum dilaporkan/ }).click();
    await main.getByRole("button", { name: "Minta faskes melapor" }).click();
    await main.getByRole("button", { name: /Menunggu faskes 1/ }).click();
    await main.getByRole("button", { name: /Simulasikan: faskes sudah melapor/ }).click();
    await expect(main.getByText(/49.*dari 100 catatan sudah tercatat/)).toBeVisible();
    await expect(main.getByText(/Tahun 2023: 16,9%/)).toBeVisible();

    await main.getByRole("button", { name: /Lihat 1 pasien baru di Lacak/ }).click();
    await main.getByRole("button", { name: "Tunjuk pendamping" }).click();
    for (let b = 1; b <= 6; b += 1) await main.getByRole("button", { name: `Catat bulan ${b} selesai` }).click();
    await expect(main.getByText(/Pengobatan lengkap enam bulan/)).toBeVisible();
    await page.reload();
    await expect(main.getByText(/Pengobatan lengkap enam bulan/)).toBeVisible();

    await page.goto("/?peran=dinkes&modul=lapor"); // tautan lama tetap berlaku
    await expect(main.getByRole("heading", { name: "Meja pencocokan Pandeglang" })).toBeVisible();
    await page.goto("/?peran=dinkes&modul=prioritaskan");
    await expect(main.getByText(/Enam kabupaten Jawa Tengah tertinggal/)).toBeVisible();
    await page.goto("/?peran=audit&modul=swasta");
    await expect(main.getByText(/Audit Rekonsiliasi DPPM Swasta/i)).toBeVisible();
  });

  test("Jadwalkan: tiga skenario jadi, dan angkanya berubah sesuai pilihan", async ({ page }) => {
    await page.goto("/?peran=dinkes&modul=jadwalkan");
    const main = page.getByRole("main");
    await expect(main.getByText("2.643", { exact: true })).toBeVisible();
    await expect(main.getByText("6 dari 6")).toBeVisible();
    await main.getByRole("button", { name: "Dibagi menurut penduduk" }).click();
    await expect(main.getByText("1.447", { exact: true })).toBeVisible();
    await expect(main.getByRole("heading", { name: "Hari layanan di 35 kabupaten/kota" })).toBeVisible();
  });

  test("Data browser yang rusak tidak membuat layar kosong", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("tb_catch_kawal_v1", "[]");
      localStorage.setItem("tb_catch_baca_v1", "{}");
      localStorage.setItem("tb_catch_cocokkan_v1", '"rusak"');
    });
    await page.goto("/?peran=lapangan&modul=lacak");
    await expect(page.getByRole("main").getByRole("heading", { name: "Belum ada pasien yang dikawal" })).toBeVisible();
  });

  test("Alur 3: Baca — gejala selalu dites, usia anak tanpa AI, cek mutu, dan AI berjalan lokal tanpa permintaan keluar", async ({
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
    await expect(main.getByText("Citra Contoh SMP-01 (TB)")).toBeVisible();
    await expect(main.getByText(/TBX11K, CC BY 4\.0/i).first()).toBeVisible();

    // SMP-10 berlabel TB, tetapi skor AI-nya rendah. Gejala harus tetap membawa ke tes.
    const zona = main.locator("[data-zona]");
    await main.getByRole("button", { name: /SMP-10/ }).click();
    await expect(zona).toHaveAttribute("data-zona", "rendah");
    const gejala = main.getByRole("group", { name: /Batuk 2 minggu/ });
    await gejala.getByRole("button", { name: "Ya" }).click();
    await expect(zona).toHaveAttribute("data-zona", "tes");
    await main.getByLabel("Usia (tahun)").fill("9");
    await expect(zona).toHaveAttribute("data-zona", "anak");
    await main.getByLabel("Usia (tahun)").fill("38");

    await main.getByRole("button", { name: "Uji dengan gambar bukan rontgen" }).click();
    await expect(main.getByRole("alert")).toContainText("Ditolak");
    await main.getByRole("button", { name: "Kembali ke galeri" }).click();

    // Muat model ONNX FP16 lokal & uji inferensi langsung di Web Worker
    await main.getByRole("button", { name: /Muat model AI/i }).click();
    await expect(main.getByText(/Model siap/i)).toBeVisible({ timeout: 30_000 });
    await main.getByRole("button", { name: "Jalankan AI di perangkat ini" }).click();
    await expect(main.getByText(/Dijalankan langsung di browser/i)).toBeVisible({ timeout: 20_000 });

    const timeText = await main.getByText(/Waktu inferensi:/i).textContent();
    const match = timeText?.match(/(\d+)\s*ms/);
    expect(match, `Waktu inferensi tidak ditemukan di '${timeText}'`).not.toBeNull();
    expect(Number(match![1])).toBeLessThan(2000);
    expect(externalRequests).toEqual([]);

    // Uji handoff Baca -> Lacak
    await main.getByRole("button", { name: "Kirim ke Lacak" }).click();
    await expect(main.getByText(/dikirim ke Lacak/i)).toBeVisible();
  });

  test("Alur 4: semua modul muat di 360px tanpa geser menyamping", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    for (const q of ["peran=beranda", "peran=dinkes&modul=petakan", "peran=dinkes&modul=cocokkan", "peran=dinkes&modul=jadwalkan", "peran=lapangan&modul=baca", "peran=lapangan&modul=lacak"]) {
      await page.goto(`/?${q}`);
      await expect(page.getByRole("main").getByRole("heading").first()).toBeAttached();
      const lebar = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      expect(lebar[0], q).toBeLessThanOrEqual(lebar[1] + 2);
    }
  });

  test("Tema mengikuti perangkat, dapat diganti, dan lulus axe-core di mode gelap", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    const latar = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    for (const q of ["peran=beranda", "peran=dinkes&modul=petakan", "peran=dinkes&modul=cocokkan", "peran=dinkes&modul=jadwalkan", "peran=lapangan&modul=baca", "peran=lapangan&modul=lacak", "peran=audit"]) {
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

  test("Tur 2 menit: anak Bu Rina dan Pak Darto diikuti sampai punya pendamping, lalu namanya hilang saat tur ditutup", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Mulai Tur 2 Menit" }).click();
    const tur = page.getByRole("region", { name: /Panduan Tur/ });
    const main = page.getByRole("main");
    const lanjut = () => tur.getByRole("button", { name: "Lanjut" }).click();
    // Klik lewat DOM: kotak tur sengaja menutupi sebagian layar ponsel
    const tekan = (nama: string | RegExp) => main.getByRole("button", { name: nama }).first().dispatchEvent("click");
    await expect(tur.getByAltText("Pak Darto")).toBeVisible();
    for (let i = 0; i < 5; i += 1) await lanjut();
    await expect(tur.getByText(/Anak Bu Rina belum dilaporkan dan Pak Darto belum dikirim/)).toBeVisible();

    for (let i = 0; i < 3; i += 1) await tur.getByRole("button", { name: "Sebelumnya" }).click();
    await expect(main.getByText("Anak Bu Rina (contoh tur)").first()).toBeAttached();
    await tekan("Minta faskes melapor");
    await tekan(/Menunggu faskes 1/);
    await tekan(/Simulasikan: faskes sudah melapor/);
    await lanjut();
    await lanjut();
    await tekan("Kirim ke Lacak");
    await lanjut();
    await expect(main.locator("[data-pasien]")).toHaveCount(2);
    await expect(main.getByRole("heading", { name: "Anak Bu Rina (contoh tur)" })).toBeAttached();
    await tekan("Simulasikan: TB terkonfirmasi");
    await tekan("Tunjuk pendamping");
    await tekan("Tunjuk pendamping");
    await expect(main.getByText(/Obat 0 dari 6 bulan/)).toHaveCount(2);
    await tur.getByRole("button", { name: /Tutup tur/ }).click();
    await expect(main.getByText(/Bu Rina|Pak Darto/)).toHaveCount(0);
  });

  test("Panggung Beranda: popover sumber tidak terpotong", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 700 });
    await page.goto("/");
    const bagian = page.getByRole("main").getByRole("region", { name: "Yang hilang lewat dua lubang" });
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
