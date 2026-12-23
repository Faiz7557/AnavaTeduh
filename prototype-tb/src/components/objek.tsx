/** Piktogram untuk panggung dan pita. Semua warna dari token, jadi ikut tema. */

export function Siluet() {
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Empat siluet penuh dan satu siluet putus-putus">
      {[0, 1, 2, 3, 4].map((i) => (
        <g
          key={i}
          transform={`translate(${i * 152 + 14} 2) scale(3.05)`}
          fill={i < 4 ? "var(--ink-strong)" : "var(--canvas)"}
          stroke={i < 4 ? "var(--canvas)" : "var(--wine-ink)"}
          strokeWidth="1.7"
          strokeDasharray={i < 4 ? undefined : "4 3"}
        >
          <circle cx="20" cy="18" r="13" />
          <path d="M0 104C0 62 6 36 20 36s20 26 20 68Z" />
        </g>
      ))}
    </svg>
  );
}

/** Satu ikon mewakili satu kabupaten prioritas, bukan jumlah mobil. */
export function KabupatenTerlayani({ jumlah, isi, ket }: { jumlah: number; isi?: string; ket?: boolean }) {
  return (
    <svg viewBox={`0 0 900 ${ket ? 322 : 276}`} role="img" aria-label={`${jumlah} dari 7 kabupaten prioritas mendapat mobil rontgen`}>
      {Array.from({ length: 7 }, (_, i) => {
        const on = i < jumlah;
        return (
          <g key={i} transform={i < 4 ? `translate(${i * 224 + 8} 3)` : `translate(${(i - 4) * 224 + 118} 150)`}>
            <path
              d="M10 0H140Q150 0 150 10V26H176Q184 26 188 33L203 62Q206 68 206 74V104H0V10Q0 0 10 0Z"
              fill={on ? "var(--ink-strong)" : "var(--canvas)"}
              stroke={on ? "var(--canvas)" : "var(--wine-ink)"}
              strokeWidth="4"
              strokeDasharray={on ? undefined : "8 6"}
            />
            {on ? <path d="M160 38h13l14 27h-27z" fill="var(--canvas)" /> : null}
            {[48, 162].map((x) => (
              <circle key={x} cx={x} cy="104" r="18" fill="var(--ink)" stroke="var(--canvas)" strokeWidth="6" />
            ))}
            {isi ? (
              <text x="75" y="66" textAnchor="middle" fontFamily="Outfit" fontWeight="800" fontSize="44" fill={on ? "var(--on-fill)" : "var(--wine-ink)"}>
                {on ? isi : "–"}
              </text>
            ) : null}
          </g>
        );
      })}
      {ket ? (
        <text x="450" y="314" textAnchor="middle" fontFamily="Outfit" fontWeight="600" fontSize="30" fill="var(--ink)" stroke="var(--canvas)" strokeWidth="6" paintOrder="stroke">
          Tiap ikon = 1 kabupaten prioritas
        </text>
      ) : null}
    </svg>
  );
}

/** Kisi titik: `isi` dari `total` diberi warna penuh. */
export function KisiTitik({ total, isi, kolom, label }: { total: number; isi: number; kolom: number; label: string }) {
  const baris = Math.ceil(total / kolom);
  return (
    <svg viewBox={`0 0 ${kolom * 60} ${baris * 60}`} role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <circle
          key={i}
          cx={(i % kolom) * 60 + 30}
          cy={Math.floor(i / kolom) * 60 + 30}
          r="21"
          fill={i < isi ? "var(--ink-strong)" : "var(--canvas)"}
          stroke={i < isi ? "var(--canvas)" : "var(--wine-ink)"}
          strokeWidth={i < isi ? 5 : 3}
          strokeDasharray={i < isi ? undefined : "7 5"}
        />
      ))}
    </svg>
  );
}

/** Enam kapsul untuk enam bulan pengobatan. */
export function EnamBulan() {
  return (
    <svg viewBox="0 0 900 260" role="img" aria-label="Enam kapsul untuk enam bulan pengobatan">
      {[1, 2, 3, 4, 5, 6].map((b, i) => (
        <g key={b} transform={`translate(${i * 150 + 14} 4)`} stroke="var(--canvas)" strokeWidth="5">
          <rect width="122" height="248" rx="61" fill="var(--ink-strong)" />
          <path d="M0 124h122v63a61 61 0 0 1-122 0Z" fill="var(--sage)" />
          <text x="61" y="92" textAnchor="middle" fontFamily="Outfit" fontWeight="800" fontSize="54" stroke="none" fill="var(--on-fill)">{b}</text>
        </g>
      ))}
    </svg>
  );
}
