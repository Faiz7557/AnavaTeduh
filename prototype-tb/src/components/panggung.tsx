import type { ReactNode } from "react";
import { LabelAsal } from "@/components/label-asal";
import { cn } from "@/lib/utils";
import type { Label } from "@/types/temu";

/** Lebar kata dalam em (Outfit 800, spasi -0,045em), diukur sekali agar ukuran huruf dihitung CSS tanpa kedipan. */
const LEBAR_KATA: Record<string, number> = {
  "80%": 1.8, "2030": 2.31, DINKES: 3.45, LAPANGAN: 5.24, PETAKAN: 4.39, PRIORITASKAN: 6.87,
  JADWALKAN: 6.01, COCOKKAN: 5.47, "73 DARI 100": 5.15, BACA: 2.58, LACAK: 3.15, AUDIT: 2.92,
};

/** Kata raksasa. Dekoratif: judul sebenarnya selalu ada di h1/h2. */
export function Raksasa({ kata, em, className }: { kata: string; em?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("raksasa", className)} style={{ "--em": em ?? LEBAR_KATA[kata] ?? kata.length * 0.62 } as React.CSSProperties}>
      {kata}
    </div>
  );
}

export interface FaktaProps {
  nama: string;
  nilai: ReactNode;
  ket: ReactNode;
  label: Label | string;
  sumber?: string;
  seksi?: string;
  klaimId?: string;
}

export function Fakta({ nama, nilai, ket, label, sumber, seksi, klaimId, className }: FaktaProps & { className?: string }) {
  return (
    <div data-angka="true" className={className}>
      <p className="font-display text-base font-semibold sm:text-lg pendek:text-base">{nama}</p>
      <p className="mt-1 font-display text-3xl font-extrabold leading-none tracking-[-0.03em] tabular-nums sm:text-[2.6rem] pendek:text-3xl">{nilai}</p>
      <p className="mt-1.5 text-sm text-ink-soft pendek:text-[13px]">{ket}</p>
      <LabelAsal className="mt-1.5" {...{ label, sumber, seksi, klaimId }} compact />
    </div>
  );
}

interface Dasar {
  id: string;
  kata: string;
  em?: number;
  objek: ReactNode;
  judul: ReactNode;
  ket: ReactNode;
  kiri: FaktaProps;
  kanan: FaktaProps;
  dok?: ReactNode;
}

/** Pola hero untuk bagian Beranda: kata raksasa, satu objek yang menimpanya, fakta di dua sudut. */
export function Panggung({ id, kata, em, objek, judul, ket, kiri, kanan, dok }: Dasar) {
  return (
    <section aria-labelledby={id} className="panggung layar-penuh">
      <div className="panggung-isi">
        <Raksasa kata={kata} em={em} />
        <div className="panggung-objek">{objek}</div>
        <div className="panggung-judul">
          <h2 id={id} className="text-2xl font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2rem] pendek:text-[1.45rem]">{judul}</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-soft pendek:mt-1.5 pendek:text-[13px] pendek:leading-snug">{ket}</p>
        </div>
        <Fakta {...kiri} className="panggung-kiri" />
        <Fakta {...kanan} className="panggung-kanan" />
        {dok ? <div className="panggung-dok">{dok}</div> : null}
      </div>
    </section>
  );
}

/** Versi ringkas untuk kepala halaman kerja: kata dan objek berdampingan, isi langsung menyusul. */
export function KepalaPita({ id, kata, objek, judul, ket, kiri, kanan, dok, balik }: Dasar & { balik?: boolean }) {
  return (
    <header className={cn("pita", balik && "pita-balik", kata.length > 8 && "pita-panjang")}>
      <div className="pita-atas">
        <Raksasa kata={kata} />
        <div className="pita-objek">{objek}</div>
      </div>
      <div className="pita-bawah">
        <div>
          <h1 id={id} className="text-xl font-semibold leading-tight tracking-[-0.02em] sm:text-[1.75rem]">{judul}</h1>
          <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-soft">{ket}</p>
        </div>
        <Fakta {...kiri} className="hidden sm:block" />
        <Fakta {...kanan} className="hidden sm:block" />
      </div>
      {dok ? <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">{dok}</div> : null}
    </header>
  );
}

const PIL = "min-h-11 cursor-pointer whitespace-nowrap rounded-full px-4 text-sm font-semibold text-ink-soft hover:text-ink sm:min-h-10";

/** Dok kaca berisi satu pilihan aktif. `navigasi` untuk pindah halaman, selain itu kelompok pilihan. */
export function Dok<T extends string | number>({ label, pilihan, aktif, onPilih, navigasi }: {
  label: string;
  pilihan: { id: T; nama: string; ikon?: ReactNode }[];
  aktif: T;
  onPilih: (id: T) => void;
  navigasi?: boolean;
}) {
  const Wadah = navigasi ? "nav" : "div";
  return (
    <Wadah aria-label={label} role={navigasi ? undefined : "group"} className="hero-dok flex w-fit max-w-full flex-wrap gap-0.5 rounded-[26px] p-1.5">
      {pilihan.map((p) => {
        const on = p.id === aktif;
        return (
          <button
            key={p.id}
            type="button"
            {...(navigasi ? { "aria-current": on ? ("page" as const) : undefined } : { "aria-pressed": on })}
            onClick={() => onPilih(p.id)}
            className={cn(PIL, "inline-flex items-center gap-1.5", on && "bg-primary text-on-fill hover:text-on-fill")}
          >
            {p.ikon}
            {p.nama}
          </button>
        );
      })}
    </Wadah>
  );
}
