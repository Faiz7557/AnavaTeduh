"""
Generate minimalist, poster-ready SVG + PNG visual blocks matching the clean
editorial infographic template style (flat terracotta/slate/steel palette,
direct labels, percentile dot typology cards, and 3-donut field-gap strip)
for both DT-2 (IMUN-FIN ATLAS) and CC-1 (TEDUH-ID).
"""
from __future__ import annotations

import json
from pathlib import Path
import geopandas as gpd
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np
import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[1]  # analysis/
DATA_DIR = BASE_DIR / "data"
PROC_DIR = DATA_DIR / "processed"
OUT_DT2 = BASE_DIR / "infografis" / "svg_dt2"
OUT_CC1 = BASE_DIR / "infografis" / "svg_cc1"
OUT_DT2.mkdir(parents=True, exist_ok=True)
OUT_CC1.mkdir(parents=True, exist_ok=True)

# Editorial flat palette matching template aesthetic
ACCENT = "#c8523b"   # Terracotta red (alert / focus)
STEEL = "#9ebcd0"    # Muted steel blue (baseline / secondary)
OCHRE = "#d9a441"    # Warm amber (transition / moderate)
SLATE = "#1e293b"    # Deep slate (primary text & dots)
MUTED = "#64748b"    # Muted text
BG_BAR = "#e5e9ee"   # Light neutral bar track
BG_DOT = "#dbe2e8"   # Inactive dot

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "svg.fonttype": "none",
    "axes.edgecolor": SLATE,
    "axes.linewidth": 0.8,
})

def save_both(fig, folder: Path, stem: str):
    fig.savefig(folder / f"{stem}.svg", bbox_inches="tight", transparent=False, facecolor="white")
    fig.savefig(folder / f"{stem}.png", dpi=260, bbox_inches="tight", facecolor="white")
    plt.close(fig)

def draw_donuts_3(items, folder: Path, stem: str):
    """3 clean terracotta donuts with centered % and short bottom label."""
    fig, axes = plt.subplots(1, 3, figsize=(9.2, 2.9))
    for ax, (pct, label) in zip(axes, items):
        ax.pie(
            [pct, 100 - pct],
            startangle=90,
            counterclock=False,
            colors=[ACCENT, BG_BAR],
            wedgeprops=dict(width=0.30, edgecolor="white", linewidth=1.2),
        )
        ax.text(0, 0, f"{pct:.0f}%", ha="center", va="center", fontsize=18, fontweight="bold", color=SLATE)
        ax.text(0, -1.32, label, ha="center", va="top", fontsize=9.8, color=MUTED)
        ax.set_aspect("equal")
    plt.tight_layout(w_pad=2.0)
    save_both(fig, folder, stem)

def draw_concentration_2bar(top_pct: float, top_lbl: str, bot_pct: float, bot_lbl: str, folder: Path, stem: str):
    fig, ax = plt.subplots(figsize=(7.6, 2.3))
    y = [1, 0]
    for yi, val, lbl in [(1, top_pct, top_lbl), (0, bot_pct, bot_lbl)]:
        ax.barh(yi, 100, height=0.48, color=BG_BAR, edgecolor="none")
        ax.barh(yi, val, height=0.48, color=ACCENT, edgecolor="none")
        ax.text(103, yi, lbl, va="center", ha="left", fontsize=11.5, color=SLATE)
    ax.set_xlim(0, 165)
    ax.set_ylim(-0.55, 1.55)
    ax.axis("off")
    save_both(fig, folder, stem)

def draw_typology_cards(cards, folder: Path, stem: str):
    """4 clean percentile-dot typology cards matching P2_D template."""
    n = len(cards)
    fig, axes = plt.subplots(1, n, figsize=(13.6, 3.8))
    for ax, card in zip(axes, cards):
        ax.set_xlim(0, 10)
        ax.set_ylim(0, 10)
        ax.axis("off")
        # Vertical accent bar
        ax.add_patch(mpatches.Rectangle((0.1, 7.6), 0.30, 1.8, color=card["color"], clip_on=False))
        ax.text(0.65, 9.15, card["tag"], fontsize=8.8, color=MUTED)
        ax.text(0.65, 8.35, card["title"], fontsize=10.2, fontweight="bold", color=SLATE)
        ax.text(0.65, 7.55, card["sub"], fontsize=8.3, color=SLATE)
        # 5 metric rows with 4-dot percentile indicators
        y_rows = [6.0, 4.75, 3.5, 2.25, 1.0]
        for y, (m_lbl, dots, val_str) in zip(y_rows, card["metrics"]):
            ax.text(0.15, y, m_lbl, va="center", fontsize=8.4, color=SLATE)
            for d_i in range(4):
                c_dot = SLATE if d_i < dots else BG_DOT
                ax.scatter(5.55 + d_i * 0.62, y, s=68, color=c_dot, zorder=3)
            ax.text(8.15, y, val_str, va="center", ha="left", fontsize=8.6, color=SLATE)
    plt.tight_layout(w_pad=1.1)
    save_both(fig, folder, stem)

# ===========================================================================
# LOAD SHARED GEOJSON
# ===========================================================================
gdf_38 = gpd.read_file(DATA_DIR / "shared" / "indo_38_prov.geojson")
gdf_38["provinsi"] = gdf_38["PROVINSI"].replace({"Daerah Istimewa Yogyakarta": "DI Yogyakarta"})

# ===========================================================================
# PART A: DT-2 (IMUN-FIN ATLAS) POSTER ASSETS
# ===========================================================================
p34 = pd.read_parquet(PROC_DIR / "dt2_ojk_panel_34_harmonized_2022_2025.parquet")
d25 = pd.read_parquet(PROC_DIR / "dt2_provinsi_38_des2025_master.parquet")
age = pd.read_csv(PROC_DIR / "dt2_ojk_usia_19_34_48bln.csv")

# LB_A: Inklusi vs Literasi SNLIK 2026 (2 horizontal bars)
fig, ax = plt.subplots(figsize=(7.6, 2.7))
lbls = ["Literasi Keuangan\n(SNLIK 2026)", "Inklusi Keuangan\n(SNLIK 2026)"]
vals = [69.57, 93.61]
ax.barh(lbls, vals, color=[ACCENT, STEEL], height=0.58)
for i, v in enumerate(vals):
    ax.text(v + 1.5, i, f"{v:.2f}%", va="center", fontsize=10.5, fontweight="bold", color=SLATE)
ax.annotate("Celah 24,04 pp", xy=(69.57, 0), xytext=(76, -0.35), fontsize=9.5, fontweight="bold", color=ACCENT)
ax.set_xlim(0, 110); ax.set_xlabel("Persentase Penduduk (%)")
ax.set_title("Kesenjangan Inklusi vs Literasi Keuangan Indonesia 2026 — SNLIK", fontsize=11, color=SLATE, pad=8)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_both(fig, OUT_DT2, "LB_A_inklusi_vs_literasi")

# P1_A: Kredit Macet >90 Hari Tahunan (Des 2022 - Des 2025)
fig, ax = plt.subplots(figsize=(7.6, 3.6))
yrs = ["Des 2022", "Des 2023", "Des 2024", "Des 2025"]
mac_vals = [p34[p34["ym"] == y]["macet_miliar_rp"].sum() / 1000.0 for y in ["2022-12", "2023-12", "2024-12", "2025-12"]]
twp_vals = [100.0 * p34[p34["ym"] == y]["macet_miliar_rp"].sum() / p34[p34["ym"] == y]["outstanding_miliar_rp"].sum()
            for y in ["2022-12", "2023-12", "2024-12", "2025-12"]]
cols_y = [STEEL, STEEL, STEEL, ACCENT]
bars = ax.bar(yrs, mac_vals, color=cols_y, width=0.52)
for b, mv, tv in zip(bars, mac_vals, twp_vals):
    ax.text(b.get_x() + b.get_width()/2, mv + 0.10, f"Rp {mv:.2f} T\n({tv:.2f}%)", ha="center", va="bottom", fontsize=9.5, color=SLATE)
ax.text(-0.22, 4.35, "2025 melonjak 2,1× dari 2024", fontsize=11.5, fontweight="bold", color=ACCENT)
ax.annotate("DKI: 3,61% → 11,58%\n(Okt → Des 2025)", xy=(2.74, 4.10), xytext=(1.25, 3.25),
            fontsize=9.0, color=SLATE, arrowprops=dict(arrowstyle="->", color=SLATE, lw=1.0))
ax.set_ylim(0, 5.1)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False); ax.spines["left"].set_visible(False)
ax.set_yticks([])
ax.tick_params(axis="x", labelsize=10.5)
save_both(fig, OUT_DT2, "P1_A_lonjakan_macet_tahunan")

# P1_B: Strip 12 Bulan DKI Jakarta (Jan-Des 2025) menyorot lonjakan Nov-Des!
p38 = pd.read_parquet(PROC_DIR / "dt2_ojk_panel_38_2024_2025.parquet")
dki_m = p38[(p38["provinsi"] == "DKI Jakarta") & (p38["ym"].str.startswith("2025"))].sort_values("ym")
fig, ax = plt.subplots(figsize=(9.2, 1.85))
m_lbls = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"]
for i, (_, r) in enumerate(dki_m.iterrows()):
    v = r["twp90_pct"]
    c = ACCENT if v >= 5.0 else BG_BAR
    tc = "white" if v >= 5.0 else SLATE
    tc2 = "white" if v >= 5.0 else MUTED
    ax.add_patch(mpatches.Rectangle((i, 0), 0.92, 1.0, facecolor=c, edgecolor="white", lw=1.5))
    ax.text(i + 0.46, 0.64, m_lbls[i], ha="center", va="center", fontsize=9.5, color=tc)
    ax.text(i + 0.46, 0.25, f"{v:.1f}%", ha="center", va="center", fontsize=8.8, color=tc2)
ax.text(12.25, 0.50, "DKI tembus\n11,6% Nov–Des", va="center", fontsize=11.5, fontweight="bold", color=ACCENT)
ax.set_xlim(0, 14.8); ax.set_ylim(0, 1.05); ax.axis("off")
save_both(fig, OUT_DT2, "P1_B_strip_12bln_dki")

# P1_C: 2 Batang Rasio Pinjaman vs UMP & Segmen 19-34
fig, ax = plt.subplots(figsize=(7.6, 2.2))
ax.barh([1, 0], [100, 146.97], height=0.48, color=[STEEL, ACCENT])
ax.text(102, 1, "100%  batas setara 1× UMP bulanan 2026", va="center", fontsize=10.5, color=SLATE)
ax.text(149, 0, "147%  Jawa Timur (Jabar 144%, DIY 140%)", va="center", fontsize=10.5, color=SLATE)
ax.set_xlim(0, 265); ax.set_ylim(-0.55, 1.55); ax.axis("off")
save_both(fig, OUT_DT2, "P1_C_tekanan_ump")

# P2_A: Peta 38 Provinsi 4 Kuadran + Outline HH LISA
gdf_d = gdf_38[["provinsi", "geometry"]].merge(d25, on="provinsi", how="left")
q_names = sorted(d25["tipologi_gmm"].unique())
# Map Kuadran 1..4 colors cleanly
q_col = {}
for q in q_names:
    if q.startswith("Kuadran 1"): q_col[q] = ACCENT
    elif q.startswith("Kuadran 2"): q_col[q] = OCHRE
    elif q.startswith("Kuadran 3"): q_col[q] = STEEL
    else: q_col[q] = BG_BAR
fig, ax = plt.subplots(figsize=(10.5, 4.4))
gdf_d.plot(color=gdf_d["tipologi_gmm"].map(q_col), edgecolor="white", linewidth=0.45, ax=ax)
hh_sub = gdf_d[gdf_d["lisa_quad"].str.startswith("HH", na=False)]
if len(hh_sub) > 0:
    hh_sub.boundary.plot(color="#7f1d1d", linewidth=1.35, ax=ax)
ax.set_axis_off()
save_both(fig, OUT_DT2, "P2_A_peta_tipologi_lisa")

# P2_B: Mini Scatter Paradoks IPM vs TWP90
fig, ax = plt.subplots(figsize=(5.5, 3.0))
ax.scatter(d25["ipm_2025"], d25["twp90_pct"], s=np.clip(d25["outstanding_miliar_rp"]/45, 22, 260),
           color=[ACCENT if p in ("DKI Jakarta", "Jawa Timur", "Kalimantan Utara") else STEEL for p in d25["provinsi"]],
           edgecolors=SLATE, lw=0.5, alpha=0.9)
ax.axhline(5.0, color=ACCENT, ls="--", lw=1.0)
for p_lbl, dx, dy in [("DKI Jakarta", -58, -14), ("Jawa Timur", 6, 4), ("Kalimantan Utara", -72, 2)]:
    r = d25[d25["provinsi"] == p_lbl].iloc[0]
    ax.annotate(f"{p_lbl} ({r['twp90_pct']:.1f}%)", (r["ipm_2025"], r["twp90_pct"]),
                xytext=(dx, dy), textcoords="offset points", fontsize=8.2, fontweight="bold", color=SLATE)
ax.set_xlabel("IPM BPS 2025", fontsize=9); ax.set_ylabel("TWP90 Des 2025 (%)", fontsize=9)
ax.text(55, 10.6, "Spearman r = +0,51 (p = 0,001)", fontsize=9, fontweight="bold", color=ACCENT)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_both(fig, OUT_DT2, "P2_B_paradoks_ipm_twp90")

# P2_C: Batang Konsentrasi (15,8% prov Jawa -> 86,5% nilai kredit macet)
draw_concentration_2bar(15.8, "16% provinsi (6 prov Jawa)", 86.5, "86,5% nilai kredit macet nasional", OUT_DT2, "P2_C_konsentrasi_macet")

# P2_D: 4 Kartu Tipologi Kuadran IMUN-FIN (median riil!)
dt2_cards = [
    {"tag": "Kuadran 1", "title": "Episenter Krisis Kredit", "sub": "3 prov · 66,4% kredit macet", "color": ACCENT,
     "metrics": [("TWP90 median", 4, "3,29%"), ("Utang / UMP 2026", 3, "126%"), ("Penetrasi peminjam", 4, "14,7%"), ("Pemuda NEET", 4, "23,7%"), ("Pekerja informal", 1, "45,1%")]},
    {"tag": "Kuadran 2", "title": "Tekanan Utang–UMP", "sub": "15 prov · 24,5% kredit macet", "color": OCHRE,
     "metrics": [("TWP90 median", 3, "1,77%"), ("Utang / UMP 2026", 4, "137%"), ("Penetrasi peminjam", 2, "6,0%"), ("Pemuda NEET", 2, "18,6%"), ("Pekerja informal", 3, "64,3%")]},
    {"tag": "Kuadran 3", "title": "Transisi Ekspansi", "sub": "18 prov · 9,1% kredit macet", "color": STEEL,
     "metrics": [("TWP90 median", 2, "1,65%"), ("Utang / UMP 2026", 2, "90%"), ("Penetrasi peminjam", 3, "6,6%"), ("Pemuda NEET", 3, "19,5%"), ("Pekerja informal", 2, "55,1%")]},
    {"tag": "Kuadran 4", "title": "Penetrasi Awal", "sub": "2 prov · 0,0% kredit macet", "color": "#94a3b8",
     "metrics": [("TWP90 median", 1, "0,92%"), ("Utang / UMP 2026", 1, "66%"), ("Penetrasi peminjam", 1, "0,5%"), ("Pemuda NEET", 1, "16,4%"), ("Pekerja informal", 4, "90,0%")]},
]
draw_typology_cards(dt2_cards, OUT_DT2, "P2_D_kartu_4kuadran")

# P3_A: 3 Donat Celah Lapangan DT-2
draw_donuts_3([
    (55, "Peta Beban & Alarm\n(21/38 prov >100% UMP)"),
    (48, "Proteksi Usia 19–34\n(48% macet perseorangan)"),
    (98, "Cegah Sebelum Rugi\n(97,7% dana scam tak kembali)"),
], OUT_DT2, "P3_A_tiga_celah_donat")


# ===========================================================================
# PART B: CC-1 (TEDUH-ID) POSTER ASSETS
# ===========================================================================
c38 = pd.read_parquet(PROC_DIR / "cc1_provinsi_38_master.parquet")
ann = pd.read_parquet(PROC_DIR / "cc1_annual_panel_1984_2025.parquet")
ted = json.loads((BASE_DIR / "exports" / "teduh_id.json").read_text(encoding="utf-8"))

# LB_A: Struktur Tenaga Kerja Formal vs Informal BPS 2025
fig, ax = plt.subplots(figsize=(7.6, 2.7))
ax.barh(["Pekerja Formal\n(BPS 2025)", "Pekerja Informal\n(Rentan Panas Luar Ruang)"], [42.20, 57.80], color=[STEEL, ACCENT], height=0.58)
ax.text(43.5, 0, "42,20%", va="center", fontsize=10.5, fontweight="bold", color=SLATE)
ax.text(59.0, 1, "57,80% (>80 juta pekerja)", va="center", fontsize=10.5, fontweight="bold", color=ACCENT)
ax.set_xlim(0, 92); ax.set_xlabel("Pangsa Tenaga Kerja Nasional (%)")
ax.set_title("Komposisi Tenaga Kerja Indonesia 2025 — BPS Sakernas", fontsize=11, color=SLATE, pad=8)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_both(fig, OUT_CC1, "LB_A_formal_vs_informal")

# P1_A: Profil 12 Jam WBGT Rata-Rata 8 Kota (06:00-17:00 LST) menyorot 10:00-14:00!
all_mats = np.array([v["heatmap_12x12_wbgt_c"] for v in ted["cities_8_case_studies"].values()])
mean_hr = all_mats.mean(axis=(0, 2))
hrs = [f"{h:02d}" for h in range(6, 18)]
fig, ax = plt.subplots(figsize=(8.0, 3.4))
cols_h = [ACCENT if 10 <= h <= 14 else STEEL for h in range(6, 18)]
bars = ax.bar(hrs, mean_hr, color=cols_h, width=0.68)
ax.axhline(27.5, color=SLATE, ls="--", lw=1.0)
ax.text(0.1, 27.7, "NAB Permenaker Berat 27,5°C", fontsize=8.5, color=SLATE)
for i, (b, v) in enumerate(zip(bars, mean_hr)):
    if i in (0, 4, 6, 8, 11):
        ax.text(b.get_x() + b.get_width()/2, v + 0.25, f"{v:.1f}°", ha="center", fontsize=8.8, fontweight="bold", color=SLATE)
ax.text(4.2, 32.0, "10:00–14:00 = 89,9% jam kritis (>30,5°C)", fontsize=10.8, fontweight="bold", color=ACCENT)
ax.set_ylim(22, 33.2)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False); ax.spines["left"].set_visible(False)
ax.set_yticks([])
ax.set_xlabel("Jam Lokal (LST) — Rata-rata 8 Kota Studi Kasus 2024", fontsize=9.2)
save_both(fig, OUT_CC1, "P1_A_profil_jam_wbgt")

# P1_B: Strip 12 Bulan Rata-Rata WBGT Jam Kerja 8 Kota (2024)
mean_mo = all_mats.mean(axis=(0, 1))
fig, ax = plt.subplots(figsize=(9.2, 1.85))
m_lbls = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"]
for i, v in enumerate(mean_mo):
    hot = round(float(v), 1) >= 29.0
    c = ACCENT if hot else BG_BAR
    tc = "white" if hot else SLATE
    tc2 = "white" if hot else MUTED
    ax.add_patch(mpatches.Rectangle((i, 0), 0.92, 1.0, facecolor=c, edgecolor="white", lw=1.5))
    ax.text(i + 0.46, 0.64, m_lbls[i], ha="center", va="center", fontsize=9.5, color=tc)
    ax.text(i + 0.46, 0.25, f"{v:.1f}°", ha="center", va="center", fontsize=8.8, color=tc2)
ax.text(12.25, 0.50, "Puncak ganda:\nFeb–Mei & Okt–Nov", va="center", fontsize=10.5, fontweight="bold", color=ACCENT)
ax.set_xlim(0, 15.2); ax.set_ylim(0, 1.05); ax.axis("off")
save_both(fig, OUT_CC1, "P1_B_strip_12bln_wbgt")

# P1_C: 2 Batang Hari Bahaya Total vs Hari Termometer Menipu (96,8%!)
fig, ax = plt.subplots(figsize=(7.6, 2.2))
ax.barh([1, 0], [330.2, 319.7], height=0.48, color=[STEEL, ACCENT])
ax.text(336, 1, "330 hr/thn  total hari bahaya WBGT > 27,5°C", va="center", fontsize=10.2, color=SLATE)
ax.text(326, 0, "320 hr/thn  tampak 'aman' di termometer (Tmax ≤ 33°C = 96,8%)", va="center", fontsize=10.2, color=SLATE)
ax.set_xlim(0, 690); ax.set_ylim(-0.55, 1.55); ax.axis("off")
save_both(fig, OUT_CC1, "P1_C_hari_termometer_menipu")

# P2_A: Peta 38 Provinsi 4 Klaster GMM + Highlight Quality Gate Elevasi
gdf_c = gdf_38[["provinsi", "geometry"]].merge(c38, on="provinsi", how="left")
c_col = {}
for q in sorted(c38["tipologi_gmm"].unique()):
    if q.startswith("Klaster 1"): c_col[q] = OCHRE
    elif q.startswith("Klaster 2"): c_col[q] = ACCENT
    elif q.startswith("Klaster 3"): c_col[q] = STEEL
    else: c_col[q] = BG_BAR
fig, ax = plt.subplots(figsize=(10.5, 4.4))
gdf_c.plot(color=gdf_c["tipologi_gmm"].map(c_col), edgecolor="white", linewidth=0.45, ax=ax)
qg = gdf_c[gdf_c["provinsi"].isin(["Papua Pegunungan", "Papua Barat"])]
qg.boundary.plot(color="#1e3a5f", linewidth=1.25, ax=ax)
ax.set_axis_off()
save_both(fig, OUT_CC1, "P2_A_peta_tipologi_wbgt")

# P2_B: Mini Kontras 2 Kota: Yogyakarta/UGM vs Pekanbaru (Jam Bahaya 2024 vs Kombinasi Shift+Shelter)
fig, ax = plt.subplots(figsize=(5.5, 2.8))
cities_mini = ["Yogyakarta\n(UGM)", "Pekanbaru\n(Ekuator)"]
base_v = [2260, 2857]
comb_v = [140, 981]
y = np.arange(2)
ax.barh(y + 0.18, base_v, height=0.32, color=ACCENT, label="Baseline 08–16")
ax.barh(y - 0.18, comb_v, height=0.32, color=STEEL, label="Shift + Shelter")
ax.text(2290, 0.18, "2.260 jam", va="center", fontsize=8.5, color=SLATE)
ax.text(180, -0.18, "140 jam (-94%)", va="center", fontsize=8.5, fontweight="bold", color=SLATE)
ax.text(2890, 1.18, "2.857 jam", va="center", fontsize=8.5, color=SLATE)
ax.text(1020, 0.82, "981 jam (-66%)", va="center", fontsize=8.5, fontweight="bold", color=SLATE)
ax.set_yticks(y); ax.set_yticklabels(cities_mini, fontsize=9)
ax.set_xlim(0, 3650); ax.set_xlabel("Jam Kerja > 27,5°C / Tahun (2024)", fontsize=8.8)
ax.legend(loc="lower right", fontsize=8, frameon=False)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_both(fig, OUT_CC1, "P2_B_kontras_yogya_pekanbaru")

# P2_C: Batang Konsentrasi (50% prov Klaster 2 -> 81,7% potensi kerugian ekonomi informal)
draw_concentration_2bar(50.0, "50% provinsi (19 prov Klaster 2)", 81.7, "81,7% potensi kerugian upah informal", OUT_CC1, "P2_C_konsentrasi_kerugian")

# P2_D: 4 Kartu Tipologi Klaster TEDUH-ID (median riil!)
cc1_cards = [
    {"tag": "Klaster 2 (Prioritas Ekonomi)", "title": "Dataran Rendah Padat", "sub": "19 prov · 81,7% kerugian", "color": ACCENT,
     "metrics": [("Hari >27,5°C/thn", 4, "359 hr"), ("WLF beban 400W", 4, "24,8%"), ("Pekerja informal", 2, "57,3%"), ("Kemiskinan P0", 2, "7,2%"), ("Reduksi Shift+Sh", 3, "-80%")]},
    {"tag": "Klaster 1 (Kritis Ganda)", "title": "Panas + Rentan Sosial", "sub": "14 prov · 12,6% kerugian", "color": OCHRE,
     "metrics": [("Hari >27,5°C/thn", 3, "339 hr"), ("WLF beban 400W", 3, "19,6%"), ("Pekerja informal", 3, "64,2%"), ("Kemiskinan P0", 3, "12,8%"), ("Reduksi Shift+Sh", 4, "-94%")]},
    {"tag": "Klaster 3", "title": "Transisi Tropis", "sub": "3 prov · 5,7% kerugian", "color": STEEL,
     "metrics": [("Hari >27,5°C/thn", 2, "260 hr"), ("WLF beban 400W", 2, "12,8%"), ("Pekerja informal", 1, "55,0%"), ("Kemiskinan P0", 1, "6,7%"), ("Reduksi Shift+Sh", 4, "-100%")]},
    {"tag": "Klaster 4 (Quality Gate)", "title": "Dataran Tinggi Sejuk", "sub": "2 prov · 0,1% kerugian", "color": "#94a3b8",
     "metrics": [("Hari >27,5°C/thn", 1, "19 hr"), ("WLF beban 400W", 1, "2,4%"), ("Pekerja informal", 4, "79,2%"), ("Kemiskinan P0", 4, "25,3%"), ("Reduksi Shift+Sh", 2, "-50%")]},
]
draw_typology_cards(cc1_cards, OUT_CC1, "P2_D_kartu_4klaster")

# P3_A: 3 Donat Celah Lapangan CC-1
draw_donuts_3([
    (97, "Peringatan WBGT\n(96,8% luput termometer)"),
    (82, "Shift + Shelter Teduh\n(82,4% jam bahaya turun)"),
    (76, "Proteksi BPJS BPU\n(76–84% belum terlindungi)"),
], OUT_CC1, "P3_A_tiga_celah_donat")

print("[OK] Generated all poster-ready SVG + PNG assets:")
print("  DT-2:", len(list(OUT_DT2.glob("*.svg"))), "SVGs,", len(list(OUT_DT2.glob("*.png"))), "PNGs")
print("  CC-1:", len(list(OUT_CC1.glob("*.svg"))), "SVGs,", len(list(OUT_CC1.glob("*.png"))), "PNGs")
