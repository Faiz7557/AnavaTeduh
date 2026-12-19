import { useMemo, useState } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { Layers, Map as MapIcon, Table } from "lucide-react";
import { LabelAsal } from "@/components/label-asal";
import { cn } from "@/lib/utils";
import type { IndoGeoCollection, PetaLapisan, ProvinsiTB } from "@/types/temu";

type GeoRing = [number, number][];

function ringSignedArea(ring: GeoRing): number {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1];
  }
  return area / 2;
}

/**
 * d3-geo mengharapkan ring luar searah jarum jam (luas planar negatif),
 * kebalikan dari RFC 7946 GeoJSON.
 */
function rewindGeoJsonForD3(fc: IndoGeoCollection): IndoGeoCollection {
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

function colorHilang(pct: number): string {
  // Skala 5 kelas monotonik Blush -> Oxblood (colorblind-safe, Design Brief 2.0)
  if (pct <= 10) return "#F7C6C4";
  if (pct <= 20) return "#EC989C";
  if (pct <= 35) return "#D6636B";
  if (pct <= 50) return "#A63846";
  return "#661E2E";
}

function colorCelah(tipe: string | null): string {
  if (!tipe) return "#E9DDD8";
  if (tipe.startsWith("Celah pelaporan")) return "#C97F2E";
  if (tipe.startsWith("Celah penemuan")) return "#C94D54";
  return "#286B5A";
}

const TIPOLOGI_COLORS: Record<string, string> = {
  "Penemuan tinggi": "#286B5A",
  "Penemuan rendah, pengobatan baik": "#C97F2E",
  "Terpencil-miskin": "#C94D54",
  "Dua celah ekstrem": "#862B62",
};

function colorLisaFdr(p: ProvinsiTB): string {
  if (!p.lisa_fdr) return "#EAE0DC";
  if (p.lisa.startsWith("LL")) return "#286B5A";
  if (p.lisa.startsWith("HH")) return "#C94D54";
  return "#C97F2E";
}

const LAYERS: { id: PetaLapisan; label: string; badge: "DATA RESMI" | "HASIL HITUNG TIM"; deskripsi: string }[] = [
  {
    id: "hilang",
    label: "Porsi hilang 2025",
    badge: "HASIL HITUNG TIM",
    deskripsi: "Persentase estimasi kasus TB yang belum tercatat (100% − TC 2025, BPS). Semakin gelap semakin besar porsi hilang.",
  },
  {
    id: "celah",
    label: "Tipe celah (SKI ÷ Notif)",
    badge: "HASIL HITUNG TIM",
    deskripsi: "Membedakan 8 provinsi celah pelaporan (terdiagnosis dokter, tak tercatat SITB) vs 22 celah penemuan vs 4 memadai.",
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
  onChangeLapisan: (l: PetaLapisan) => void;
  onSelectProv: (name: string) => void;
}

export function Peta38({
  provinsi,
  geojson,
  lapisan,
  selectedProv,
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
    if (!p) return "#EAE0DC";
    if (lapisan === "hilang") return colorHilang(p.hilang_pct_2025);
    if (lapisan === "celah") return colorCelah(p.tipe_celah);
    if (lapisan === "tipologi") return TIPOLOGI_COLORS[p.tipologi] ?? "#6B484E";
    return colorLisaFdr(p);
  };

  const activeLayerMeta = LAYERS.find((l) => l.id === lapisan) ?? LAYERS[0];
  const previewProv = provMap.get(hoveredProv ?? selectedProv);

  const sortedProv = useMemo(
    () => [...provinsi].sort((a, b) => b.hilang_pct_2025 - a.hilang_pct_2025),
    [provinsi],
  );

  const renderSvgMap = () => (
    <div className="relative rounded-2xl border border-[#E3D0CA] bg-[#F7EFEA] p-2.5 sm:p-3.5">
      <svg
        viewBox="0 0 920 385"
        className="h-auto w-full select-none"
        role="group"
        aria-label={`Peta 38 provinsi Indonesia lapisan ${activeLayerMeta.label}. Gunakan tombol Tab dan Enter untuk memilih provinsi.`}
      >
        <rect x="0" y="0" width="920" height="385" rx="14" fill="#FBF5F2" />
        <g>
          {fixedGeojson.features.map((feat) => {
            const name = feat.properties.provinsi;
            const p = provMap.get(name);
            const isSelected = name === selectedProv;
            const isHovered = name === hoveredProv;
            const d = pathGen(feat as unknown as GeoPermissibleObjects) ?? "";
            const ariaDesc = p
              ? `${name}: TC 2025 ${p.tc_2025}%, porsi hilang ${p.hilang_pct_2025}%, ${p.tipe_celah ?? p.tipologi}`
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
                stroke={isSelected ? "#3B1B22" : isHovered ? "#964848" : "#FFFDFC"}
                strokeWidth={isSelected ? 2.2 : isHovered ? 1.5 : 0.8}
                className="cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:stroke-[#3B1B22] focus-visible:stroke-[2.5px]"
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
        </g>
      </svg>

      {/* Baris pratinjau cepat */}
      {previewProv ? (
        <div
          aria-live="polite"
          className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFFDFC]/96 px-3.5 py-2 text-xs ring-1 ring-[#5A3137]/12"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-[#3B1B22]">{previewProv.provinsi}</span>
            <span className="font-mono text-[11px] text-[#6B484E]">
              TC 2025: <strong className="text-[#3B1B22]">{previewProv.tc_2025}%</strong> · Hilang:{" "}
              <strong className="text-[#3B1B22]">{previewProv.hilang_pct_2025}%</strong>
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#6B484E]">
            {lapisan === "celah"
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

      {/* Legenda lapisan */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1 text-[11px] text-[#6B484E]">
        {lapisan === "hilang" ? (
          <>
            <span className="font-semibold text-[#3B1B22]">Porsi hilang 2025:</span>
            {[
              ["0–10%", "#F7C6C4"],
              ["10–20%", "#EC989C"],
              ["20–35%", "#D6636B"],
              ["35–50%", "#A63846"],
              ["> 50%", "#661E2E"],
            ].map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-[#5A3137]/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : lapisan === "celah" ? (
          <>
            <span className="font-semibold text-[#3B1B22]">Tipe celah:</span>
            {[
              ["Celah penemuan (belum terdiagnosis)", "#C94D54"],
              ["Celah pelaporan (tak tercatat SITB)", "#C97F2E"],
              ["Penemuan memadai (TC ≥ 90%)", "#286B5A"],
            ].map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-[#5A3137]/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : lapisan === "tipologi" ? (
          <>
            <span className="font-semibold text-[#3B1B22]">Klaster K-Means:</span>
            {Object.entries(TIPOLOGI_COLORS).map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-[#5A3137]/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : (
          <>
            <span className="font-semibold text-[#3B1B22]">LISA (lolos BH-FDR q &lt; 0,10):</span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-[#5A3137]/20 bg-[#286B5A]" />
              LL (hilang rendah berdekatan: DKI, Jabar, Jateng, DIY)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-[#5A3137]/20 bg-[#EAE0DC]" />
              Tidak lolos FDR (termasuk HH/LH mentah)
            </span>
          </>
        )}
      </div>
    </div>
  );

  const renderAltTable = () => (
    <div className="max-h-[420px] overflow-auto overscroll-contain rounded-2xl border border-[#E3D0CA] bg-[#FFFDFC]">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="sticky top-0 bg-[#EFE2DD] text-[#3B1B22]">
          <tr>
            <th className="px-3 py-2 font-semibold">Provinsi</th>
            <th className="px-2.5 py-2 font-semibold">TC 2025</th>
            <th className="px-2.5 py-2 font-semibold">Hilang</th>
            <th className="px-2.5 py-2 font-semibold">Tipe celah</th>
            <th className="px-2.5 py-2 font-semibold">IPM</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EFE2DD]">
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
                  "cursor-pointer transition-colors hover:bg-[#FEF3F3]",
                  active ? "bg-[#FDE3E4]/75 font-semibold" : "",
                )}
              >
                <td className="px-3 py-2 text-[#3B1B22]">{p.provinsi}</td>
                <td className="px-2.5 py-2 font-mono tabular-nums text-[#3B1B22]">{p.tc_2025}%</td>
                <td className="px-2.5 py-2 font-mono tabular-nums text-[#3B1B22]">{p.hilang_pct_2025}%</td>
                <td className="px-2.5 py-2 text-[11px] text-[#6B484E]">
                  {p.tipe_celah?.split(" (")[0] ?? p.tipologi}
                </td>
                <td className="px-2.5 py-2 font-mono tabular-nums text-[#6B484E]">{p.ipm.toFixed(1)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-3">
      {/* Pemilih 4 lapisan (radiogroup aksesibel) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="radiogroup"
          aria-label="Lapisan peta 38 provinsi"
          className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-[#EFE2DD] p-1 ring-1 ring-[#5A3137]/10"
        >
          {LAYERS.map((l) => {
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
                  active
                    ? "bg-[#5A3137] text-white shadow-xs"
                    : "text-[#6B484E] hover:text-[#3B1B22]",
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
            sumber="BPS 2025, SKI 2023, Profil Kesehatan 2023"
            seksi={lapisan === "celah" ? "Seksi 16a" : lapisan === "lisa" ? "Seksi 7" : "Seksi 3 & 8"}
            compact
          />
          <button
            type="button"
            onClick={() => setShowTableDesktop((v) => !v)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#E3D0CA] bg-[#FFFDFC] px-2.5 py-1.5 text-xs font-semibold text-[#3B1B22] hover:bg-[#EFE2DD] cursor-pointer"
          >
            {showTableDesktop ? <MapIcon className="size-3.5 text-[#964848]" /> : <Table className="size-3.5 text-[#964848]" />}
            <span>{showTableDesktop ? "Lihat peta" : "Tabel 38 provinsi"}</span>
          </button>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#6B484E]">{activeLayerMeta.deskripsi}</p>

      {/* Desktop: peta utama + opsi toggle tabel; Ponsel (< 640px): tabel dulu + tombol Lihat peta */}
      <div className="hidden sm:block">{showTableDesktop ? renderAltTable() : renderSvgMap()}</div>

      <div className="sm:hidden space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#6B484E]">
            {showMapMobile ? "Peta 38 provinsi" : "Tabel terurut (layar sempit)"}
          </span>
          <button
            type="button"
            onClick={() => setShowMapMobile((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E3D0CA] bg-[#FFFDFC] px-2.5 py-1.5 text-xs font-semibold text-[#3B1B22]"
          >
            {showMapMobile ? <Table className="size-3.5 text-[#964848]" /> : <MapIcon className="size-3.5 text-[#964848]" />}
            <span>{showMapMobile ? "Lihat tabel" : "Lihat peta"}</span>
          </button>
        </div>
        {showMapMobile ? renderSvgMap() : renderAltTable()}
      </div>
    </div>
  );
}
