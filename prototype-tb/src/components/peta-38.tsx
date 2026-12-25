import { useMemo, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { Layers, Map as MapIcon, Table } from "lucide-react";
import analisis from "@/lib/analisis-catch.json";
import { LabelAsal } from "@/components/label-asal";
import { cn } from "@/lib/utils";
import type { IndoGeoCollection, PetaLapisan, ProvinsiTB, SegmenMatchKode } from "@/types/temu";

type GeoRing = [number, number][];

function ringSignedArea(ring: GeoRing): number {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return area / 2;
}

export function rewindGeoJsonForD3(fc: IndoGeoCollection): IndoGeoCollection {
  const fixPolygon = (rings: GeoRing[]): GeoRing[] =>
    rings.map((ring, idx) => {
      const area = ringSignedArea(ring);
      const shouldReverse = idx === 0 ? area > 0 : area < 0;
      return shouldReverse ? [...ring].reverse() : ring;
    });

  return {
    ...fc,
    features: fc.features.map((feat) => ({
      ...feat,
      geometry:
        feat.geometry.type === "Polygon"
          ? {
              ...feat.geometry,
              coordinates: fixPolygon(feat.geometry.coordinates as unknown as GeoRing[]),
            }
          : {
              ...feat.geometry,
              coordinates: (feat.geometry.coordinates as unknown as GeoRing[][]).map(fixPolygon),
            },
    })),
  };
}

export const MATCH_SEGMENT_COLORS: Record<SegmenMatchKode, { color: string; short: string }> = {
  A: { color: "var(--segmen-a)", short: "A: Kaya Tapi Hilang, Industri & DM (7)" },
  B: { color: "var(--ochre)", short: "B: Celah Pelaporan Swasta / DPPM (7)" },
  C: { color: "var(--coral)", short: "C: Celah Penemuan, Kawasan & NNS (16)" },
  D: { color: "var(--plum)", short: "D: Terpencil-Miskin, Akses & Retensi (5)" },
  E: { color: "var(--ink)", short: "E: Dua Celah Ekstrem 3T (1)" },
  F: { color: "var(--sage)", short: "F: Memadai, Audit Klinis & Efisiensi (2)" },
};

export const WAJAH = analisis.klaster.map((k, i) => ({ ...k, warna: ["var(--wajah-1)", "var(--plum)", "var(--sage)", "var(--coral)"][i] }));
const WAJAH_PROV = new Map(WAJAH.flatMap((w) => w.anggota.map((p) => [p, w] as const)));
export const wajahDari = (provinsi: string) => WAJAH_PROV.get(provinsi)!;
const KANTONG = new Set(analisis.kantong);

export function colorHilang(pct: number): string {
  if (pct <= 10) return "var(--hilang-1)";
  if (pct <= 20) return "var(--hilang-2)";
  if (pct <= 35) return "var(--hilang-3)";
  if (pct <= 50) return "var(--hilang-4)";
  return "var(--hilang-5)";
}

function colorCelah(p: ProvinsiTB): string {
  if (p.segmen_match === "E") return "var(--ink)";
  if (!p.tipe_celah) return "var(--fill)";
  if (p.tipe_celah.startsWith("Celah pelaporan")) return "var(--ochre)";
  if (p.tipe_celah.startsWith("Celah penemuan") || p.tipe_celah.startsWith("Dua celah")) return "var(--coral)";
  if (p.tipe_celah.startsWith("DOB 2022")) return "var(--plum)";
  return "var(--sage)";
}

const TIPOLOGI_COLORS: Record<string, string> = {
  "Penemuan tinggi": "var(--sage)",
  "Penemuan rendah, pengobatan baik": "var(--ochre)",
  "Terpencil-miskin": "var(--coral)",
  "Dua celah ekstrem": "var(--plum)",
};

function colorLisaFdr(p: ProvinsiTB): string {
  if (!p.lisa_fdr) return "var(--fill)";
  if (p.lisa.startsWith("LL")) return "var(--sage)";
  if (p.lisa.startsWith("HH")) return "var(--coral)";
  return "var(--ochre)";
}

const LAYERS: { id: PetaLapisan; label: string; badge: "DATA RESMI" | "HASIL HITUNG TIM"; deskripsi: string }[] = [
  {
    id: "wajah",
    label: "Empat wajah",
    badge: "HASIL HITUNG TIM",
    deskripsi: "Provinsi dikelompokkan menurut penemuan, keberhasilan pengobatan, dan kepadatan. Garis tebal menandai provinsi bertetangga yang sama-sama rendah pengobatannya.",
  },
  {
    id: "match",
    label: "6 Segmen MATCH",
    badge: "HASIL HITUNG TIM",
    deskripsi:
      "Paket intervensi otomatis 38 provinsi (Model 1 v2) dengan koreksi DOB Papua 2022: memisahkan DPPM swasta, retensi TSR, ACF NNS, industri, hingga 3T ekstrem.",
  },
  {
    id: "hilang",
    label: "Porsi hilang 2025",
    badge: "HASIL HITUNG TIM",
    deskripsi:
      "Persentase estimasi kasus TB yang belum tercatat (100% − TC 2025, BPS). Semakin gelap semakin besar porsi hilang.",
  },
  {
    id: "celah",
    label: "Tipe celah (SKI ÷ Notif)",
    badge: "HASIL HITUNG TIM",
    deskripsi:
      "Triangulasi SKI 2023 vs notifikasi (dengan koreksi 4 DOB Papua agar tidak mewarisi rasio provinsi induk 2022).",
  },
  {
    id: "tipologi",
    label: "Tipologi K-Means",
    badge: "HASIL HITUNG TIM",
    deskripsi: "Empat klaster provinsi berbasis TC, TSR, kemiskinan (P0), IPM, dan log kepadatan (ARI median 0,71).",
  },
  {
    id: "lisa",
    label: "LISA (lolos FDR)",
    badge: "HASIL HITUNG TIM",
    deskripsi: "Hanya menampilkan klaster spasial kNN (k=5) yang lolos koreksi BH-FDR (q < 0,10): 4 provinsi LL di Jawa.",
  },
];

export interface Peta38Props {
  provinsi: ProvinsiTB[];
  geojson: IndoGeoCollection;
  lapisan: PetaLapisan;
  selectedProv: string;
  /** Lapisan yang boleh dipilih. */
  tersedia?: PetaLapisan[];
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (name: string) => void;
}

export function Peta38({
  provinsi,
  geojson,
  lapisan,
  selectedProv,
  tersedia = ["wajah", "hilang", "celah"],
  onChangeLapisan,
  onSelectProv,
}: Peta38Props) {
  const [hoveredProv, setHoveredProv] = useState<string | null>(null);
  const [showTableDesktop, setShowTableDesktop] = useState(false);
  const [showMapMobile, setShowMapMobile] = useState(false);

  const provMap = useMemo(() => {
    const m = new Map<string, ProvinsiTB>();
    for (const p of provinsi) m.set(p.provinsi, p);
    return m;
  }, [provinsi]);

  const { fixedGeojson, pathGen } = useMemo(() => {
    const rewound = rewindGeoJsonForD3(geojson);
    const proj = geoMercator().fitExtent(
      [
        [16, 14],
        [904, 370],
      ],
      rewound as unknown as GeoPermissibleObjects,
    );
    return { fixedGeojson: rewound, pathGen: geoPath().projection(proj) };
  }, [geojson]);

  const getFill = (p: ProvinsiTB | undefined): string => {
    if (!p) return "var(--fill)";
    if (lapisan === "wajah") return wajahDari(p.provinsi).warna;
    if (lapisan === "match") return MATCH_SEGMENT_COLORS[p.segmen_match]?.color ?? "var(--ink-soft)";
    if (lapisan === "hilang") return colorHilang(p.hilang_pct_2025);
    if (lapisan === "celah") return colorCelah(p);
    if (lapisan === "tipologi") return TIPOLOGI_COLORS[p.tipologi] ?? "var(--ink-soft)";
    return colorLisaFdr(p);
  };

  const activeLayerMeta = LAYERS.find((l) => l.id === lapisan) ?? LAYERS[0];
  const previewProv = provMap.get(hoveredProv ?? selectedProv);

  const sortedProv = useMemo(
    () => [...provinsi].sort((a, b) => b.hilang_pct_2025 - a.hilang_pct_2025),
    [provinsi],
  );

  const renderSvgMap = () => (
    <div className="relative rounded-2xl border border-line bg-panel p-2.5 sm:p-3.5">
      <svg
        viewBox="0 0 920 385"
        className="h-auto w-full select-none"
        role="group"
        aria-label={`Peta 38 provinsi Indonesia lapisan ${activeLayerMeta.label}. Gunakan tombol Tab dan Enter untuk memilih provinsi.`}
      >
        <rect x="0" y="0" width="920" height="385" rx="14" fill="var(--panel)" />
        <g>
          {fixedGeojson.features.map((feat) => {
            const name = feat.properties.provinsi;
            const p = provMap.get(name);
            const isSelected = name === selectedProv;
            const isHovered = name === hoveredProv;
            const d = pathGen(feat as unknown as GeoPermissibleObjects) ?? "";
            const ariaDesc = p
              ? `${name}: penemuan ${p.tc_2025}%, berhasil diobati ${p.tsr_2025}%, ${wajahDari(name).nama}`
              : name;

            return (
              <path
                key={name}
                d={d}
                tabIndex={0}
                role="button"
                aria-label={ariaDesc}
                aria-pressed={isSelected}
                fill={getFill(p)}
                stroke={isSelected ? "var(--ink)" : isHovered ? "var(--wine)" : "var(--canvas)"}
                strokeWidth={isSelected ? 2.2 : isHovered ? 1.5 : 0.8}
                className="cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:stroke-primary focus-visible:stroke-[2.5px]"
                onMouseEnter={() => setHoveredProv(name)}
                onMouseLeave={() => setHoveredProv(null)}
                onFocus={() => setHoveredProv(name)}
                onBlur={() => setHoveredProv(null)}
                onClick={() => onSelectProv(name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProv(name);
                  }
                }}
              />
            );
          })}
          {lapisan === "wajah"
            ? fixedGeojson.features.filter((f) => KANTONG.has(f.properties.provinsi)).map((f) => (
                <path key={`k-${f.properties.provinsi}`} d={pathGen(f as unknown as GeoPermissibleObjects) ?? ""} fill="none" stroke="var(--ink)" strokeWidth={1.6} pointerEvents="none" />
              ))
            : null}
        </g>
      </svg>

      {previewProv ? (
        <div
          aria-live="polite"
          className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-card/96 px-3.5 py-2 text-xs ring-1 ring-ink/12"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-ink">{previewProv.provinsi}</span>
            <span className="font-mono text-[11px] text-ink-soft">
              Penemuan <strong className="text-ink">{previewProv.tc_2025}%</strong>, berhasil diobati{" "}
              <strong className="text-ink">{previewProv.tsr_2025}%</strong>
            </span>
          </div>
          <span className="text-[11px] font-medium text-ink-soft">
            {lapisan === "wajah"
              ? `${wajahDari(previewProv.provinsi).nama}: ${wajahDari(previewProv.provinsi).langkah}`
              : lapisan === "match"
              ? `Segmen ${previewProv.segmen_match}: ${previewProv.segmen_nama}`
              : lapisan === "celah"
                ? (previewProv.tipe_celah ?? "Tidak tersedia")
                : lapisan === "tipologi"
                  ? previewProv.tipologi
                  : lapisan === "lisa"
                    ? previewProv.lisa_fdr
                      ? `${previewProv.lisa} (lolos FDR)`
                      : "Tidak lolos FDR (q ≥ 0,10)"
                    : previewProv.kaya_tapi_hilang
                      ? "Paradoks: IPM tinggi tapi hilang tinggi"
                      : previewProv.wilayah}
          </span>
        </div>
      ) : null}

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1 text-[11px] text-ink-soft">
        {lapisan === "wajah" ? (
          WAJAH.map((w) => (
            <span key={w.id} className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-ink/20" style={{ background: w.warna }} />
              {w.nama} ({w.n})
            </span>
          ))
        ) : lapisan === "match" ? (
          <>
            <span className="font-semibold text-ink">Segmen MATCH:</span>
            {(Object.keys(MATCH_SEGMENT_COLORS) as SegmenMatchKode[]).map((k) => (
              <span key={k} className="inline-flex items-center gap-1">
                <span
                  className="inline-block size-3 rounded-xs border border-ink/20"
                  style={{ background: MATCH_SEGMENT_COLORS[k].color }}
                />
                {MATCH_SEGMENT_COLORS[k].short}
              </span>
            ))}
          </>
        ) : lapisan === "hilang" ? (
          <>
            <span className="font-semibold text-ink">Porsi hilang 2025:</span>
            {[
              ["0–10%", "var(--hilang-1)"],
              ["10–20%", "var(--hilang-2)"],
              ["20–35%", "var(--hilang-3)"],
              ["35–50%", "var(--hilang-4)"],
              ["> 50%", "var(--hilang-5)"],
            ].map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-ink/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : lapisan === "celah" ? (
          <>
            <span className="font-semibold text-ink">Tipe celah (koreksi DOB):</span>
            {[
              ["Celah penemuan", "var(--coral)"],
              ["Celah pelaporan (SITB/DPPM)", "var(--ochre)"],
              ["DOB 2022 (triangulasi terpisah)", "var(--plum)"],
              ["Dua celah ekstrem 3T (Papua Peg.)", "var(--ink)"],
              ["Penemuan memadai (TC ≥ 90%)", "var(--sage)"],
            ].map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-ink/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : lapisan === "tipologi" ? (
          <>
            <span className="font-semibold text-ink">Klaster K-Means:</span>
            {Object.entries(TIPOLOGI_COLORS).map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-ink/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : (
          <>
            <span className="font-semibold text-ink">LISA (lolos BH-FDR q &lt; 0,10):</span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-ink/20 bg-sage" />
              LL (hilang rendah berdekatan: DKI, Jabar, Jateng, DIY)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-ink/20 bg-fill" />
              Tidak lolos FDR
            </span>
          </>
        )}
      </div>
    </div>
  );

  const renderAltTable = () => (
    <div className="max-h-[420px] overflow-auto overscroll-contain rounded-2xl border border-line bg-card">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="sticky top-0 bg-fill text-ink">
          <tr>
            <th className="px-3 py-2 font-semibold">Provinsi</th>
            <th className="px-2 py-2 font-semibold">Wajah</th>
            <th className="px-2 py-2 font-semibold">Penemuan 2025</th>
            <th className="px-2 py-2 font-semibold">Berhasil diobati</th>
            <th className="px-2 py-2 font-semibold">Tipe celah</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {sortedProv.map((p) => {
            const active = p.provinsi === selectedProv;
            return (
              <tr
                key={p.provinsi}
                onClick={() => onSelectProv(p.provinsi)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProv(p.provinsi);
                  }
                }}
                tabIndex={0}
                className={cn(
                  "cursor-pointer transition-colors hover:bg-wine-soft",
                  active ? "bg-wine-soft/75 font-semibold" : "",
                )}
              >
                <td className="px-3 py-2 text-ink">{p.provinsi}</td>
                <td className="px-2 py-2 text-ink">{wajahDari(p.provinsi).nama}</td>
                <td className="px-2 py-2 font-mono tabular-nums text-ink">{p.tc_2025}%</td>
                <td className="px-2 py-2 font-mono tabular-nums text-ink">{p.tsr_2025}%</td>
                <td className="px-2 py-2 text-[11px] text-ink-soft">
                  {p.tipe_celah?.split(" (")[0] ?? p.tipologi}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="radiogroup"
          aria-label="Lapisan peta 38 provinsi"
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-fill p-1 ring-1 ring-ink/10"
        >
          {LAYERS.filter((l) => tersedia.includes(l.id)).map((l) => {
            const active = lapisan === l.id;
            return (
              <button
                key={l.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChangeLapisan(l.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-[transform,background-color,color] duration-150 active:scale-[0.97] cursor-pointer",
                  active ? "bg-primary text-on-fill shadow-xs" : "text-ink-soft hover:text-ink",
                )}
              >
                <Layers className="size-3.5" aria-hidden="true" />
                <span>{l.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <LabelAsal
            label={activeLayerMeta.badge}
            sumber={lapisan === "wajah" ? "K-Means 38 provinsi, BPS 2024–2025. Siluet 0,41, stabilitas ARI 0,86" : "BPS 2025, SKI 2023, Model 1 v2"}
            seksi={lapisan === "wajah" ? undefined : lapisan === "match" ? "Model 1 v2" : lapisan === "celah" ? "Seksi 16a" : "Seksi 3 & 8"}
            compact
          />
          <button
            type="button"
            onClick={() => setShowTableDesktop((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-fill cursor-pointer"
          >
            {showTableDesktop ? <MapIcon className="size-3.5 text-wine-ink" /> : <Table className="size-3.5 text-wine-ink" />}
            <span>{showTableDesktop ? "Lihat peta" : "Tabel 38 provinsi"}</span>
          </button>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-ink-soft">{activeLayerMeta.deskripsi}</p>

      <div className="hidden sm:block">{showTableDesktop ? renderAltTable() : renderSvgMap()}</div>

      <div className="sm:hidden space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-ink-soft">
            {showMapMobile ? "Peta 38 provinsi" : "Tabel terurut (layar sempit)"}
          </span>
          <button
            type="button"
            onClick={() => setShowMapMobile((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-ink"
          >
            {showMapMobile ? <Table className="size-3.5 text-wine-ink" /> : <MapIcon className="size-3.5 text-wine-ink" />}
            <span>{showMapMobile ? "Lihat tabel" : "Lihat peta"}</span>
          </button>
        </div>
        {showMapMobile ? renderSvgMap() : renderAltTable()}
      </div>
    </div>
  );
}
