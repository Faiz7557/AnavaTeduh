import { useMemo } from "react";
import { geoMercator, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { colorHilang, rewindGeoJsonForD3 } from "@/components/peta-38";
import type { IndoGeoCollection, ProvinsiTB } from "@/types/temu";

/** Peta kecil tanpa interaksi untuk kepala halaman Petakan. */
export function PetaMini({ geojson, provinsi }: { geojson: IndoGeoCollection | null; provinsi: ProvinsiTB[] }) {
  const jalur = useMemo(() => {
    if (!geojson) return [];
    const g = rewindGeoJsonForD3(geojson);
    const path = geoPath().projection(geoMercator().fitSize([1000, 372], g as unknown as GeoPermissibleObjects));
    const tc = new Map(provinsi.map((p) => [p.provinsi, p.tc_2025]));
    return g.features.map((f) => {
      const v = tc.get(f.properties.provinsi);
      return { nama: f.properties.provinsi, d: path(f as unknown as GeoPermissibleObjects) ?? "", isi: v == null ? "var(--fill)" : colorHilang(100 - v) };
    });
  }, [geojson, provinsi]);
  return (
    <svg viewBox="0 0 1000 372" role="img" aria-label="Peta 38 provinsi menurut porsi kasus yang belum ditemukan pada 2025">
      <g stroke="var(--canvas)" strokeWidth="1.1" strokeLinejoin="round">
        {jalur.map((j) => (
          <path key={j.nama} d={j.d} fill={j.isi} />
        ))}
      </g>
    </svg>
  );
}
