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
 * kebalikan dari RFC 7946 GeoJSON — sama seperti TeduhMap.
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
  // Skala 5 kelas Design Brief §3.2
  if (pct <= 10) return "#F6B7B4";
  if (pct <= 20) return "#E38F7A";
  if (pct <= 35) return "#C65A4B";
  if (pct <= 50) return "#A8324A";
  return "#B8227B";
}

function colorCelah(tipe: string | null): string {
  if (!tipe) return "#DCE7E6";
  if (tipe.startsWith("Celah pelaporan")) return "#D98A3A";
  if (tipe.startsWith("Celah penemuan")) return "#C65A4B";
  return "#0A8F9D";
}

const TIPOLOGI_COLORS: Record<string, string> = {
  "Penemuan tinggi": "#0A8F9D",
  "Penemuan rendah, pengobatan baik": "#D98A3A",
  "Terpencil-miskin": "#C65A4B",
  "Dua celah ekstrem": "#B8227B",
};

function colorLisaFdr(p: ProvinsiTB): string {
  if (!p.lisa_fdr) return "#E6EFEF";
  if (p.lisa.startsWith("LL")) return "#0A8F9D";
  if (p.lisa.startsWith("HH")) return "#C65A4B";
  return "#D98A3A";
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
    if (!p) return "#E6EFEF";
    if (lapisan === "hilang") return colorHilang(p.hilang_pct_2025);
    if (lapisan === "celah") return colorCelah(p.tipe_celah);
    if (lapisan === "tipologi") return TIPOLOGI_COLORS[p.tipologi] ?? "#466873";
    return colorLisaFdr(p);
  };

  const activeLayerMeta = LAYERS.find((l) => l.id === lapisan) ?? LAYERS[0];
  const previewProv = provMap.get(hoveredProv ?? selectedProv);

  const sortedProv = useMemo(
    () => [...provinsi].sort((a, b) => b.hilang_pct_2025 - a.hilang_pct_2025),
    [provinsi],
  );

  const renderSvgMap = () => (
    <div className="relative rounded-xl border border-[#D5E6E5] bg-[#EFF7F7] p-2.5 sm:p-3.5">
      <svg
        viewBox="0 0 920 385"
        className="h-auto w-full select-none"
        role="group"
        aria-label={`Peta 38 provinsi Indonesia lapisan ${activeLayerMeta.label}. Gunakan tombol Tab dan Enter untuk memilih provinsi.`}
      >
        <rect x="0" y="0" width="920" height="385" rx="12" fill="#E6F3F3" />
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
                stroke={isSelected ? "#063B4D" : isHovered ? "#0A8F9D" : "#FFFFFF"}
                strokeWidth={isSelected ? 2.2 : isHovered ? 1.5 : 0.75}
                className="cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:stroke-[#063B4D] focus-visible:stroke-[2.5px]"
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
          className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs ring-1 ring-[#063B4D]/10"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold text-[#063B4D]">{previewProv.provinsi}</span>
            <span className="font-mono text-[11px] text-[#466873]">
              TC 2025: <strong className="text-[#063B4D]">{previewProv.tc_2025}%</strong> · Hilang:{" "}
              <strong className="text-[#063B4D]">{previewProv.hilang_pct_2025}%</strong>
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#466873]">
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
      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 px-1 text-[11px] text-[#466873]">
        {lapisan === "hilang" ? (
          <>
            <span className="font-semibold text-[#063B4D]">Porsi hilang 2025:</span>
            {[
              ["0–10%", "#F6B7B4"],
              ["10–20%", "#E38F7A"],
              ["20–35%", "#C65A4B"],
              ["35–50%", "#A8324A"],
              ["> 50%", "#B8227B"],
            ].map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-[#063B4D]/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : lapisan === "celah" ? (
          <>
            <span className="font-semibold text-[#063B4D]">Tipe celah:</span>
            {[
              ["Celah penemuan (belum terdiagnosis)", "#C65A4B"],
              ["Celah pelaporan (tak tercatat SITB)", "#D98A3A"],
              ["Penemuan memadai (TC ≥ 90%)", "#0A8F9D"],
            ].map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-[#063B4D]/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : lapisan === "tipologi" ? (
          <>
            <span className="font-semibold text-[#063B4D]">Klaster K-Means:</span>
            {Object.entries(TIPOLOGI_COLORS).map(([lbl, col]) => (
              <span key={lbl} className="inline-flex items-center gap-1">
                <span className="inline-block size-3 rounded-xs border border-[#063B4D]/20" style={{ background: col }} />
                {lbl}
              </span>
            ))}
          </>
        ) : (
          <>
            <span className="font-semibold text-[#063B4D]">LISA (lolos BH-FDR q &lt; 0,10):</span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-[#063B4D]/20 bg-[#0A8F9D]" />
              LL (hilang rendah berdekatan: DKI, Jabar, Jateng, DIY)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block size-3 rounded-xs border border-[#063B4D]/20 bg-[#E6EFEF]" />
              Tidak lolos FDR (termasuk HH/LH mentah)
            </span>
          </>
        )}
      </div>
    </div>
  );

  const renderAltTable = () => (
    <div className="max-h-[420px] overflow-auto rounded-xl border border-[#D5E6E5] bg-white">
      <table className="w-full border-collapse text-left text-xs">
        <thead className="sticky top-0 bg-[#EEF6F5] text-[#063B4D]">
          <tr>
            <th className="px-3 py-2 font-semibold">Provinsi</th>
            <th className="px-2.5 py-2 font-semibold">TC 2025</th>
            <th className="px-2.5 py-2 font-semibold">Hilang</th>
            <th className="px-2.5 py-2 font-semibold">Tipe celah</th>
            <th className="px-2.5 py-2 font-semibold">IPM</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E3EEED]">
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
                  "cursor-pointer transition-colors hover:bg-[#EEF6F5]",
                  active ? "bg-[#A6E3E0]/35 font-semibold" : "",
                )}
              >
                <td className="px-3 py-2 text-[#063B4D]">{p.provinsi}</td>
                <td className="px-2.5 py-2 font-mono tabular-nums text-[#063B4D]">{p.tc_2025}%</td>
                <td className="px-2.5 py-2 font-mono tabular-nums text-[#063B4D]">{p.hilang_pct_2025}%</td>
                <td className="px-2.5 py-2 text-[11px] text-[#466873]">
                  {p.tipe_celah?.split(" (")[0] ?? p.tipologi}
                </td>
                <td className="px-2.5 py-2 font-mono tabular-nums text-[#466873]">{p.ipm.toFixed(1)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-3">
      {/* Pemilih 4 lapisan (radiogroup aksesibel — Design Brief §9) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="radiogroup"
          aria-label="Lapisan peta 38 provinsi"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#ECF5F4] p-1 ring-1 ring-[#063B4D]/10"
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
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-[#063B4D] text-white shadow-xs"
                    : "text-[#466873] hover:text-[#063B4D]",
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
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#D5E6E5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#063B4D] hover:bg-[#EEF6F5] cursor-pointer"
          >
            {showTableDesktop ? <MapIcon className="size-3.5" /> : <Table className="size-3.5" />}
            <span>{showTableDesktop ? "Lihat peta" : "Tabel 38 provinsi"}</span>
          </button>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[#466873]">{activeLayerMeta.deskripsi}</p>

      {/* Desktop: peta utama + opsi toggle tabel; Ponsel (< 640px): tabel dulu + tombol Lihat peta (App Flow §6) */}
      <div className="hidden sm:block">{showTableDesktop ? renderAltTable() : renderSvgMap()}</div>

      <div className="sm:hidden space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-[#466873]">
            {showMapMobile ? "Peta 38 provinsi" : "Tabel terurut (layar sempit)"}
          </span>
          <button
            type="button"
            onClick={() => setShowMapMobile((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5E6E5] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#063B4D]"
          >
            {showMapMobile ? <Table className="size-3.5" /> : <MapIcon className="size-3.5" />}
            <span>{showMapMobile ? "Lihat tabel" : "Lihat peta"}</span>
          </button>
        </div>
        {showMapMobile ? renderSvgMap() : renderAltTable()}
      </div>
    </div>
  );
}
