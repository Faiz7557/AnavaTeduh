import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("TEMU-TB E2E & Aksesibilitas (Q-1 / PRD §9)", () => {
  test("Alur 1: Beranda memuat KPI berlabel, bebas galat konsol, dan lulus audit axe-core", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    await page.goto("/");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: /Yang Tak Terhitung/i })).toBeVisible();
    await expect(main.getByText("1.080.000")).toBeVisible();
    await expect(main.getByText("839.018")).toBeVisible();

    // Cek setiap [data-angka] punya [data-label]
    const unlabeled = await page.evaluate(() => {
      const nodes = Array.from(document.querySelectorAll("main [data-angka]"));
      return nodes.filter((el) => !el.querySelector("[data-label]")).length;
    });
    expect(unlabeled).toBe(0);

    // Audit axe-core (tanpa pelanggaran critical/serious)
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
    const severe = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    expect(severe, JSON.stringify(severe, null, 2)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("Alur 2: Deep link Dinkes Petakan -> pilih provinsi via keyboard -> Prioritaskan -> Jadwalkan", async ({
    page,
  }) => {
    await page.goto("/?peran=dinkes&modul=petakan&lapisan=celah&prov=Kepulauan%20Riau");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: "Kepulauan Riau" })).toBeVisible();

    // Pilih Papua Pegunungan lewat keyboard pada elemen SVG path
    const papuaPath = main.locator('path[aria-label^="Papua Pegunungan:"]');
    await papuaPath.focus();
    await page.keyboard.press("Enter");
    await expect(main.getByRole("heading", { name: "Papua Pegunungan" })).toBeVisible();

    // Pindah ke Prioritaskan & uji saklar Solo Raya
    await main.getByRole("button", { name: "Prioritaskan" }).click();
    await expect(main.getByText(/7 Kab\/Kota Jawa Tengah Nyata Tertinggal/i)).toBeVisible();
    await main.getByRole("switch", { name: /Solo Raya/i }).click();
    await expect(main.getByText(/Efek lintas batas Solo Raya/i)).toBeVisible();

    // Pindah ke Jadwalkan dan cek angka paritas optimal ~1.198 kasus & Rp16,0 jt
    await main.getByRole("button", { name: "Jadwalkan", exact: true }).click();
    await expect(main.getByText("±1.198 kasus")).toBeVisible();
    await expect(main.getByText("Rp16,0 jt").first()).toBeVisible();
  });

  test("Alur 3: Lapangan Baca memuat galeri 20 citra contoh, disclaimer [PROTOTIPE], dan inferensi ONNX lokal tanpa fetch keluar", async ({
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
    await expect(main.getByText("Galeri 20 Citra Contoh TBX11K")).toBeVisible();
    await expect(main.getByText("Citra Contoh SMP-01 (TB)")).toBeVisible();
    await expect(main.getByText(/TBX11K, CC BY 4\.0/i).first()).toBeVisible();

    // Muat model ONNX FP16 lokal dan jalankan inferensi langsung di Web Worker
    await main.getByRole("button", { name: /Muat model AI/i }).click();
    await expect(main.getByText(/Model siap/i)).toBeVisible({ timeout: 30_000 });
    await main.getByRole("button", { name: /Uji langsung di ONNX lokal/i }).click();
    await expect(main.getByText(/Dijalankan langsung di browser/i)).toBeVisible({ timeout: 20_000 });

    // Pastikan waktu inferensi < 2000 ms (PRD G3) dan 0 permintaan eksternal (TRD §7)
    const timeText = await main.getByText(/Waktu inferensi:/i).textContent();
    const match = timeText?.match(/(\d+)\s*ms/);
    expect(match, `Waktu inferensi tidak ditemukan di '${timeText}'`).not.toBeNull();
    expect(Number(match![1])).toBeLessThan(2000);
    expect(externalRequests).toEqual([]);
  });

  test("Alur 4: Lapangan Lacak berjalan di mode cadangan saat Supabase tidak aktif & responsif 360px", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto("/?peran=lapangan&modul=lacak&kab=Kab.%20Klaten");
    const main = page.getByRole("main");
    await expect(main.locator("[data-banner-cadangan]")).toBeVisible();
    await expect(main.locator("[data-pita-simulasi]").first()).toBeVisible();
    await expect(main.getByText(/SIM-JT-/).first()).toBeVisible();

    // Pastikan tidak ada horizontal overflow di 360px
    const overflowInfo = await page.evaluate(() => {
      const sw = document.documentElement.scrollWidth;
      const iw = window.innerWidth;
      const offenders = Array.from(document.querySelectorAll("*"))
        .filter((el) => el.getBoundingClientRect().right > iw + 2)
        .slice(0, 5)
        .map((el) => `${el.tagName}.${el.className?.toString().slice(0, 40)} (right=${Math.round(el.getBoundingClientRect().right)})`);
      return { sw, iw, offenders };
    });
    expect(overflowInfo.sw, JSON.stringify(overflowInfo)).toBeLessThanOrEqual(overflowInfo.iw + 2);
  });

  test("Alur 5: Lab Riset & Audit menampilkan validasi CAD, 36 klaim, 55 parameter, dan Batasan Jujur", async ({
    page,
  }) => {
    await page.goto("/?peran=lab&modul=validasi");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { name: /Batasan Jujur/i })).toBeVisible();
    await expect(main.getByText("0.998")).toBeVisible();

    await main.getByRole("button", { name: /Register Klaim/i }).click();
    await expect(main.getByText(/36 \/ 36 klaim/i)).toBeVisible();

    await main.getByRole("button", { name: /Parameter \(55\)/i }).click();
    await expect(main.getByText(/55 \/ 55 baris/i)).toBeVisible();

    // Audit axe-core di Lab juga
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const severe = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
    expect(severe, JSON.stringify(severe, null, 2)).toEqual([]);
  });
});
