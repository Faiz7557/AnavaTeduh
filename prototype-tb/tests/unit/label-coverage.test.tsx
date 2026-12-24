import fs from "node:fs";
import path from "node:path";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import LampiranAuditView from "@/features/audit/LampiranAuditView";
import { BerandaView } from "@/features/beranda/BerandaView";
import { CocokkanModule } from "@/features/dinkes/cocokkan/CocokkanModule";
import { JadwalkanModule } from "@/features/dinkes/jadwalkan/JadwalkanModule";
import { LaporModule } from "@/features/dinkes/lapor/LaporModule";
import { PetakanModule } from "@/features/dinkes/petakan/PetakanModule";
import { PrioritaskanModule } from "@/features/dinkes/prioritaskan/PrioritaskanModule";
import { BacaModule } from "@/features/lapangan/baca/BacaModule";
import type { IndoGeoCollection, TemuTB } from "@/types/temu";

const ROOT = path.resolve(__dirname, "../..");
const temuData = JSON.parse(fs.readFileSync(path.join(ROOT, "public/data/temu_tb.json"), "utf-8")) as TemuTB;
const geoData = JSON.parse(
  fs.readFileSync(path.join(ROOT, "public/data/indo_38_simple.geojson"), "utf-8"),
) as IndoGeoCollection;

function assertAllAngkaHaveLabels(container: HTMLElement, viewName: string): number {
  const nodes = Array.from(container.querySelectorAll("[data-angka]"));
  expect(nodes.length, `${viewName} harus memiliki minimal 1 [data-angka]`).toBeGreaterThan(0);
  for (const el of nodes) {
    const lbl = el.querySelector("[data-label]");
    expect(lbl, `Elemen [data-angka] tanpa [data-label] ditemukan di ${viewName}: ${el.textContent}`).not.toBeNull();
  }
  return nodes.length;
}

describe("Integritas LabelAsal & privasi worker v2 (TRD §6, §7 & PRD v2)", () => {
  it("semua elemen [data-angka] di Beranda memiliki [data-label]", () => {
    const { container } = render(
      <BerandaView
        data={temuData}
        onSelectPeran={vi.fn()}
        onOpenTentangData={vi.fn()}
        onStartTour={vi.fn()}
      />,
    );
    const n = assertAllAngkaHaveLabels(container, "BerandaView");
    expect(n).toBeGreaterThanOrEqual(6);
  });

  it("semua elemen [data-angka] di Dinkes (Petakan, Prioritaskan, Jadwalkan, Lapor) & Lampiran Audit memiliki [data-label]", () => {
    const rPetakan = render(
      <PetakanModule
        data={temuData}
        geojson={geoData}
        lapisan="wajah"
        selectedProv="Papua Pegunungan"
        onChangeLapisan={vi.fn()}
        onSelectProv={vi.fn()}
        onGoPrioritaskan={vi.fn()}
        onGoCocokkan={vi.fn()}
        onGoJadwalkan={vi.fn()}
        onGoLacakPapua={vi.fn()}
      />,
    );
    assertAllAngkaHaveLabels(rPetakan.container, "PetakanModule");

    const rPrio = render(
      <PrioritaskanModule
        data={temuData}
        selectedKab="Kab. Klaten"
        onSelectKab={vi.fn()}
        onGoJadwalkan={vi.fn()}
      />,
    );
    assertAllAngkaHaveLabels(rPrio.container, "PrioritaskanModule");

    const rJadwal = render(
      <JadwalkanModule
        data={temuData}
        sessionId="00000000-0000-4000-8000-000000000001"
        initialParams={temuData.alokasi_default}
        onParamsChange={vi.fn()}
        onGoLapanganJadwal={vi.fn()}
      />,
    );
    assertAllAngkaHaveLabels(rJadwal.container, "JadwalkanModule");

    const rCocok = render(<CocokkanModule tur onGoLacak={vi.fn()} />);
    assertAllAngkaHaveLabels(rCocok.container, "CocokkanModule");
    expect(rCocok.container.textContent).toContain("Bu Rina");
    rCocok.unmount();
    expect(render(<CocokkanModule onGoLacak={vi.fn()} />).container.textContent).not.toMatch(/Bu Rina|Pak Darto/);

    const rLapor = render(<LaporModule data={temuData} />);
    assertAllAngkaHaveLabels(rLapor.container, "LaporModule");

    const rAudit = render(
      <LampiranAuditView data={temuData} onBackOperasional={vi.fn()} />,
    );
    assertAllAngkaHaveLabels(rAudit.container, "LampiranAuditView");
  });

  it("BacaModule selalu menampilkan disclaimer [PROTOTIPE], gerbang klinis WHO, dan worker tidak melakukan fetch keluar", () => {
    const { container } = render(
      <BacaModule data={temuData} selectedKab="Kab. Klaten" onGoLacak={vi.fn()} />,
    );
    const disc = container.querySelector("[data-cad-disclaimer]");
    expect(disc).not.toBeNull();
    expect(disc?.textContent).toContain("PROTOTIPE");
    expect(disc?.textContent).toContain("TBX11K");
    assertAllAngkaHaveLabels(container, "BacaModule");

    const workerSrc = fs.readFileSync(path.join(ROOT, "src/workers/cad.worker.ts"), "utf-8");
    expect(workerSrc).not.toMatch(/https?:\/\//i);
    expect(workerSrc).toContain('wasmPaths = "/ort/"');
    expect(workerSrc).toContain('credentials: "same-origin"');
  });
});
