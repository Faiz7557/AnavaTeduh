"""
Generate minimalist, poster-ready SVG + PNG visual blocks for TEMU-TB (TB Kasus Hilang)
matching the clean editorial infographic aesthetic of TEDUH-ID (flat clinical-editorial
palette: Deep Navy / Medical Teal / Crimson Gap / Warm Amber, direct labels,
percentile-dot 4-cluster cards, and 3-donut field-gap strip).
"""
from __future__ import annotations

from pathlib import Path
import geopandas as gpd
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np
import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[1]  # analysis/
DATA_DIR = BASE_DIR / "data"
PROC_DIR = DATA_DIR / "processed"
OUT_TB = BASE_DIR / "infografis" / "svg_tb"
OUT_TB.mkdir(parents=True, exist_ok=True)

# Clinical-Editorial TB Palette
CRIMSON = "#C83E4D"   # Missing cases / urgent alert
CORAL = "#E06B66"     # Secondary warm alert
TEAL = "#0E7C86"      # Target met / TEMU-TB solution
TEAL_LT = "#7CC6C8"   # Light aqua accent
AMBER = "#D9822B"     # Moderate gap / caution
NAVY = "#0D2B3E"      # Primary editorial ink
STEEL = "#6E95AD"     # Baseline / secondary comparison
MUTED = "#64748B"     # Muted labels
BG_BAR = "#E6ECF1"    # Track bar
BG_DOT = "#DCE3EA"    # Inactive dot

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "svg.fonttype": "none",
    "axes.edgecolor": NAVY,
    "axes.linewidth": 0.8,
})


def save_both(fig, stem: str):
    fig.savefig(OUT_TB / f"{stem}.svg", bbox_inches="tight", transparent=False, facecolor="white")
    fig.savefig(OUT_TB / f"{stem}.png", dpi=260, bbox_inches="tight", facecolor="white")
    plt.close(fig)


# ===========================================================================
# LOAD VERIFIED PROCESSED DATASETS
# ===========================================================================
who = pd.read_csv(PROC_DIR / "tb_who_idn_2000_2024.csv")
df = pd.read_csv(PROC_DIR / "tb_provinsi_38_master.csv")
mc = pd.read_csv(PROC_DIR / "tb_montecarlo_kasus_hilang_2022.csv")
jt = pd.read_csv(PROC_DIR / "tb_jateng_alokasi_rontgen.csv")
cad = pd.read_csv(PROC_DIR / "tb_simulasi_triase_cad.csv")

gdf_38 = gpd.read_file(DATA_DIR / "shared" / "indo_38_prov.geojson")
pcol = "provinsi" if "provinsi" in gdf_38.columns else "PROVINSI"
gdf_38["provinsi"] = gdf_38[pcol].replace({"Daerah Istimewa Yogyakarta": "DI Yogyakarta"})

# ===========================================================================
# 1. LB_A: 25 Tahun Celah Estimasi vs Notifikasi TB Indonesia (WHO 2000-2024)
# ===========================================================================
fig, ax = plt.subplots(figsize=(8.6, 3.6))
yrs = who["year"].values
inc = who["e_inc_num"].values / 1e3
inc_lo = who["e_inc_num_lo"].values / 1e3
inc_hi = who["e_inc_num_hi"].values / 1e3
notif = who["c_newinc"].values / 1e3

ax.axvspan(2019.6, 2021.4, color="#EEF2F6", zorder=0)
ax.text(2020.5, 110, "COVID-19", ha="center", fontsize=7.8, color=MUTED, fontweight="bold")
ax.fill_between(yrs, inc_lo, inc_hi, color=CRIMSON, alpha=0.14, label="Interval estimasi WHO")
ax.fill_between(yrs, notif, inc, where=inc >= notif, color=CRIMSON, alpha=0.22, label="Celah kasus hilang")
ax.plot(yrs, inc, color=CRIMSON, lw=2.3, label="Estimasi insidensi WHO")
ax.plot(yrs, notif, color=TEAL, lw=2.4, label="Kasus ternotifikasi")

# Direct annotations
ax.scatter([2024, 2024], [1080, 839.018], color=[CRIMSON, TEAL], s=42, zorder=5)
ax.annotate("Estimasi 2024:\n1,08 jt (905 rb–1,23 jt)", xy=(2024, 1080), xytext=(2014.4, 1135),
            fontsize=8.2, fontweight="bold", color=CRIMSON,
            arrowprops=dict(arrowstyle="->", color=CRIMSON, lw=1.0, connectionstyle="arc3,rad=-0.06"))
ax.annotate("Notifikasi 2024:\n839 ribu (rekor)", xy=(2024, 839), xytext=(2013.6, 650),
            fontsize=8.2, fontweight="bold", color=TEAL,
            arrowprops=dict(arrowstyle="->", color=TEAL, lw=1.0, connectionstyle="arc3,rad=0.06"))
ax.annotate("", xy=(2024.35, 1080), xytext=(2024.35, 839),
            arrowprops=dict(arrowstyle="<->", color=NAVY, lw=1.3))
ax.text(2024.55, 960, "±241 rb\nhilang/thn\n(3,8 jt sejak 2015)", va="center", fontsize=8.3, fontweight="bold", color=NAVY)
ax.annotate("Anjlok 384 rb\n(2020)", xy=(2020, 384), xytext=(2015.5, 220),
            fontsize=8.0, color=MUTED, arrowprops=dict(arrowstyle="->", color=MUTED, lw=0.9))

ax.set_xlim(1999.5, 2027.8)
ax.set_ylim(0, 1310)
ax.set_ylabel("Ribuan Kasus / Tahun", fontsize=9.0, color=NAVY)
ax.set_title("25 Tahun Celah Estimasi vs Notifikasi TB Indonesia (WHO 2000–2024)", fontsize=10.8, fontweight="bold", color=NAVY, pad=8)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
ax.grid(axis="y", color="#E2E8F0", lw=0.6, ls="--")
ax.legend(loc="upper left", fontsize=7.5, frameon=False, ncol=1)
save_both(fig, "LB_A_celah_nasional_25thn")

# ===========================================================================
# 2. LB_B: Strip 38 Provinsi TC 2025 vs Target 90%
# ===========================================================================
df_s = df.sort_values("tc_2025", ascending=True).reset_index(drop=True)
fig, ax = plt.subplots(figsize=(9.2, 3.2))
x = np.arange(len(df_s))
colors_38 = [TEAL if v >= 90 else (CRIMSON if v < 60 else (AMBER if v < 75 else STEEL)) for v in df_s["tc_2025"]]
ax.bar(x, df_s["tc_2025"], color=colors_38, width=0.72)
ax.axhline(90, color=NAVY, ls="--", lw=1.2)
ax.axhline(79, color=MUTED, ls=":", lw=1.0)
ax.text(0.2, 92.5, "Target Penemuan Nasional 90% (hanya 2/38 provinsi tercapai: Jabar 97% & Banten 112%)", fontsize=8.4, fontweight="bold", color=NAVY)
ax.text(0.2, 80.5, "Nasional 79%", fontsize=7.8, color=MUTED)

# Staggered leader-line annotations for key extremes (zero overlap!)
ann_38 = {
    "Papua Pegunungan": ("Papua Peg. 41%", (0.0, 56), "left", CRIMSON),
    "Bengkulu": ("Bengkulu 48%", (2.6, 65), "left", CRIMSON),
    "Kepulauan Riau": ("Kepri 50%", (6.2, 72), "left", CRIMSON),
    "Kalimantan Timur": ("Kaltim 52%", (10.5, 72), "left", CRIMSON),
    "Jawa Barat": ("Jabar 97%", (32.0, 104), "right", TEAL),
    "Banten": ("Banten 112%", (37.0, 119), "center", TEAL),
}
for idx, r in df_s.iterrows():
    if r["provinsi"] in ann_38:
        txt, (tx, ty), ha, col = ann_38[r["provinsi"]]
        if r["provinsi"] == "Banten":
            ax.text(tx, ty, txt, ha=ha, va="bottom", fontsize=7.6, fontweight="bold", color=col)
        else:
            ax.annotate(txt, xy=(idx, r["tc_2025"]), xytext=(tx, ty),
                        ha=ha, va="bottom", fontsize=7.5, fontweight="bold", color=col,
                        arrowprops=dict(arrowstyle="->", color=col, lw=0.8))

ax.set_xticks([])
ax.set_ylim(0, 128)
ax.set_ylabel("Treatment Coverage (%)", fontsize=8.8, color=NAVY)
ax.set_xlabel("38 Provinsi Indonesia (diurutkan dari TC 2025 terendah ke tertinggi · Stabilitas 2024–2025: ρ = 0,95)", fontsize=8.5, color=MUTED)
ax.set_title("Hanya 2 dari 38 Provinsi yang Menembus Target Penemuan TB 90% (BPS 2025)", fontsize=10.6, fontweight="bold", color=NAVY, pad=8)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
save_both(fig, "LB_B_strip_38prov_target90")

# ===========================================================================
# 3. P1_A: Peta 38 Provinsi Porsi Kasus Hilang 2025 + Outline LISA Jawa
# ===========================================================================
gdf_m = gdf_38[["provinsi", "geometry"]].merge(df, on="provinsi", how="left")


def map_color(v):
    if pd.isna(v):
        return BG_BAR
    if v >= 45:
        return "#9E1F32"   # Very high missing (>=45%)
    if v >= 35:
        return CRIMSON     # High missing (35-44%)
    if v >= 25:
        return "#E88B68"   # Moderate (25-34%)
    if v >= 15:
        return "#96C4CB"   # Lower (15-24%)
    return TEAL            # Lowest (<15%)


fig, ax = plt.subplots(figsize=(10.5, 4.3))
gdf_m.plot(color=gdf_m["hilang_pct_2025"].map(map_color), edgecolor="white", linewidth=0.45, ax=ax)
lisa_sub = gdf_m[gdf_m["lisa_fdr"] == True]
if len(lisa_sub) > 0:
    lisa_sub.boundary.plot(color=NAVY, linewidth=1.35, ax=ax)

# Legend patches
leg_items = [
    mpatches.Patch(color="#9E1F32", label="≥45% hilang (Papua Peg., Bengkulu, Kepri, Kaltim)"),
    mpatches.Patch(color=CRIMSON, label="35–44% hilang"),
    mpatches.Patch(color="#E88B68", label="25–34% hilang"),
    mpatches.Patch(color="#96C4CB", label="15–24% hilang"),
    mpatches.Patch(color=TEAL, label="<15% hilang (garis tebal = klaster LISA Jawa)"),
]
ax.legend(handles=leg_items, loc="lower left", frameon=True, facecolor="white", edgecolor="#CBD5E1", fontsize=7.6, ncol=2)
ax.set_title("Porsi Kasus TB Belum Ditemukan per Provinsi 2025 (100% − TC BPS) & Klaster LISA Jawa", fontsize=10.6, fontweight="bold", color=NAVY, pad=6)
ax.set_axis_off()
save_both(fig, "P1_A_peta_kasus_hilang_lisa")

# ===========================================================================
# 4. P1_B: Monte Carlo Uji Ketahanan Penyebut Top-6 (20.000 skenario, 2022)
# ===========================================================================
mc6 = mc.head(6).iloc[::-1].reset_index(drop=True)
fig, ax = plt.subplots(figsize=(7.6, 3.3))
y = np.arange(len(mc6))
for i, r in mc6.iterrows():
    col = CRIMSON if r["p_top5"] >= 0.8 else STEEL
    ax.hlines(i, r["hilang_p5"]/1e3, r["hilang_p95"]/1e3, color=col, lw=3.2, alpha=0.65)
    ax.scatter(r["hilang_med"]/1e3, i, color=col, s=62, zorder=4, label="Median 20.000 skenario" if i == 5 else "")
    ax.scatter(r["hilang_kemenkes_2022"]/1e3, i, color=NAVY, marker="D", s=38, zorder=5, label="Estimasi Kemenkes 2022" if i == 5 else "")
    ax.text(r["hilang_p95"]/1e3 + 2.0, i, f"P(Top-5)={r['p_top5']*100:.0f}% · rank {int(r['rank_p5'])}–{int(r['rank_p95'])}",
            va="center", fontsize=8.0, color=NAVY if r["p_top5"] >= 0.8 else MUTED,
            fontweight="bold" if r["p_top5"] >= 0.8 else "normal")

ax.set_yticks(y)
ax.set_yticklabels(mc6["provinsi"], fontsize=9.2, color=NAVY)
ax.set_xlim(0, 146)
ax.set_xlabel("Estimasi Kasus Hilang Absolut (Ribu Kasus · Uji Penyebut 2022)", fontsize=8.8, color=NAVY)
ax.set_title("Uji Monte Carlo 20.000 Skenario: Jatim & Jateng Konsisten Top-5, Sumut Berayun", fontsize=10.2, fontweight="bold", color=NAVY, pad=8)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
ax.grid(axis="x", color="#E2E8F0", lw=0.6, ls="--")
ax.legend(loc="lower right", fontsize=8.0, frameon=False)
save_both(fig, "P1_B_montecarlo_top6")

# ===========================================================================
# 5. P2_A: Paradoks "Kaya Tapi Hilang" (IPM vs TC 2025)
# ===========================================================================
fig, ax = plt.subplots(figsize=(7.6, 3.8))
med_ipm = df["ipm"].median()
med_tc = df["tc_2025"].median()

ax.axvspan(med_ipm, 87, ymin=0, ymax=(med_tc - 30) / (120 - 30), color="#FCECEE", zorder=0)
ax.axvline(med_ipm, color=MUTED, ls="--", lw=1.0)
ax.axhline(med_tc, color=MUTED, ls="--", lw=1.0)
ax.axhline(90, color=TEAL, ls=":", lw=1.1)
ax.text(54.5, 91.5, "Target 90%", fontsize=8.0, color=TEAL, fontweight="bold")
ax.text(86.2, 34, "9 PROVINSI\nKAYA TAPI HILANG", ha="right", va="bottom", fontsize=8.5, fontweight="bold", color=CRIMSON)

for _, r in df.iterrows():
    if r["provinsi"] == "Papua Pegunungan":
        c, ec, lw = "#7F1D1D", NAVY, 1.3
    elif r["kaya_tapi_hilang"]:
        c, ec, lw = CRIMSON, NAVY, 1.2
    elif r["tc_2025"] >= 90:
        c, ec, lw = TEAL, NAVY, 0.8
    else:
        c, ec, lw = STEEL, "white", 0.6
    sz = np.clip(r["pop_2025_ribu"] / 155.0, 28, 320)
    ax.scatter(r["ipm"], r["tc_2025"], s=sz, color=c, edgecolors=ec, linewidths=lw, alpha=0.88, zorder=3)

ann_list = [
    ("Kepulauan Riau", (10, -14), CRIMSON),
    ("Kalimantan Timur", (8, 6), CRIMSON),
    ("Bengkulu", (-68, -10), CRIMSON),
    ("Papua Pegunungan", (10, 4), "#7F1D1D"),
    ("Banten", (10, -3), TEAL),
    ("Jawa Barat", (-78, 10), TEAL),
    ("DKI Jakarta", (-62, -14), NAVY),
]
for p_name, (dx, dy), col in ann_list:
    r = df[df["provinsi"] == p_name].iloc[0]
    ax.annotate(f"{p_name} ({int(r['tc_2025'])}%)", (r["ipm"], r["tc_2025"]),
                xytext=(dx, dy), textcoords="offset points", fontsize=7.9, fontweight="bold", color=col,
                arrowprops=dict(arrowstyle="-", color=col, lw=0.7))

ax.text(54.4, 104.5, "Spearman ρ(IPM, TC) = −0,03\nSpearman ρ(Kemiskinan, TC) = −0,11", fontsize=8.4, fontweight="bold", color=NAVY,
        bbox=dict(boxstyle="round,pad=0.38", facecolor="#F1F5F9", edgecolor="#CBD5E1"))
ax.set_xlim(53.5, 87.0)
ax.set_ylim(30, 120)
ax.set_xlabel("Indeks Pembangunan Manusia (IPM BPS 2025)", fontsize=8.8, color=NAVY)
ax.set_ylabel("Cakupan Penemuan TB — TC 2025 (%)", fontsize=8.8, color=NAVY)
ax.set_title("Plot Twist: Kasus TB Hilang Tidak Mengikuti Kemiskinan (Ukuran = Penduduk)", fontsize=10.3, fontweight="bold", color=NAVY, pad=8)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
save_both(fig, "P2_A_paradoks_kaya_tapi_hilang")

# ===========================================================================
# 6. P2_B: Kontras Kaskade 100 Kasus: Nasional vs Kepri vs Papua Pegunungan
# ===========================================================================
fig, ax = plt.subplots(figsize=(6.8, 3.0))
groups = ["Papua Pegunungan\n(Dua Celah Ekstrem)", "Kepulauan Riau\n(Kaya Tapi Hilang)", "Nasional\n(38 Provinsi)"]
est = [100, 100, 100]
found = [41, 50, 79]
cured = [23, 41, 67]
y = np.arange(3)
h = 0.24

ax.barh(y + h, est, height=h, color=BG_BAR, label="100 Estimasi Kasus")
ax.barh(y, found, height=h, color=AMBER, label="Ditemukan (TC)")
ax.barh(y - h, cured, height=h, color=TEAL, label="Ditemukan & Sembuh (TC×TSR)")

for i, (f, c) in enumerate(zip(found, cured)):
    ax.text(f + 1.5, i, f"{f}", va="center", fontsize=8.6, fontweight="bold", color=AMBER)
    ax.text(c + 1.5, i - h, f"{c} sembuh ({100 - c} hilang)", va="center", fontsize=8.6, fontweight="bold", color=CRIMSON if c < 45 else TEAL)

ax.set_yticks(y)
ax.set_yticklabels(groups, fontsize=8.8, color=NAVY)
ax.set_xlim(0, 128)
ax.set_xlabel("Dari 100 Kasus TB Diperkirakan (BPS 2025)", fontsize=8.5, color=NAVY)
ax.set_title("Dua Celah Berbeda: Ditemukan ≠ Disembuhkan (ρ TC–TSR = +0,02)", fontsize=10.0, fontweight="bold", color=NAVY, pad=6)
ax.legend(loc="lower right", fontsize=7.6, frameon=False)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
save_both(fig, "P2_B_kontras_kepri_papua_jateng")

# ===========================================================================
# 7. P2_C: 2 Batang Konsentrasi & Ketimpangan Theil
# ===========================================================================
fig, ax = plt.subplots(figsize=(7.8, 2.3))
items_c = [
    (1, 47.1, "47% provinsi (16/34 prov) memuat 80% kasus hilang 2022"),
    (0, 45.9, "46% ketimpangan porsi hilang berasal dari jurang antar-3 wilayah (Theil)"),
]
for yi, val, lbl in items_c:
    ax.barh(yi, 100, height=0.46, color=BG_BAR, edgecolor="none")
    ax.barh(yi, val, height=0.46, color=CRIMSON if yi == 1 else TEAL, edgecolor="none")
    ax.text(val / 2, yi, f"{val:.0f}%", va="center", ha="center", fontsize=10.0, fontweight="bold", color="white")
    ax.text(103, yi, lbl, va="center", ha="left", fontsize=9.8, color=NAVY, fontweight="bold")
ax.set_xlim(0, 245)
ax.set_ylim(-0.55, 1.55)
ax.axis("off")
save_both(fig, "P2_C_konsentrasi_theil")

# ===========================================================================
# 8. P2_D: 4 Kartu Klaster Tipologi K-Means TB (median riil!)
# ===========================================================================
tb_cards = [
    {
        "tag": "Klaster 1 (Prioritas Skrining)",
        "title": "Penemuan Rendah, Obat Baik",
        "sub": "25 prov · 40,8% penduduk (9 kaya-hilang)",
        "color": CRIMSON,
        "metrics": [
            ("Porsi hilang", 3, "35%"),
            ("TC 2025", 2, "65%"),
            ("TSR 2025", 3, "84%"),
            ("Sembuh /100", 2, "56"),
            ("IPM 2025", 3, "74,9"),
        ],
    },
    {
        "tag": "Klaster 2 (Jawa–Bali)",
        "title": "Penemuan Tinggi",
        "sub": "7 prov · 57,1% penduduk (volume tinggi)",
        "color": TEAL,
        "metrics": [
            ("Porsi hilang", 1, "16%"),
            ("TC 2025", 4, "84%"),
            ("TSR 2025", 4, "86%"),
            ("Sembuh /100", 4, "68"),
            ("IPM 2025", 4, "77,3"),
        ],
    },
    {
        "tag": "Klaster 3 (Tanah Papua)",
        "title": "Terpencil–Miskin",
        "sub": "5 prov · 1,5% penduduk (fokus retensi)",
        "color": AMBER,
        "metrics": [
            ("Porsi hilang", 2, "19%"),
            ("TC 2025", 3, "81%"),
            ("TSR 2025", 2, "75%"),
            ("Sembuh /100", 2, "55"),
            ("IPM 2025", 2, "69,5"),
        ],
    },
    {
        "tag": "Klaster 4 (Paket Ganda)",
        "title": "Dua Celah Ekstrem",
        "sub": "1 prov (Papua Peg.) · 0,5% penduduk",
        "color": "#7F1D1D",
        "metrics": [
            ("Porsi hilang", 4, "59%"),
            ("TC 2025", 1, "41%"),
            ("TSR 2025", 1, "56%"),
            ("Sembuh /100", 1, "23"),
            ("IPM 2025", 1, "54,9"),
        ],
    },
]

fig, axes = plt.subplots(1, 4, figsize=(13.8, 3.9))
for ax, card in zip(axes, tb_cards):
    ax.set_xlim(0, 10.5)
    ax.set_ylim(0, 10)
    ax.axis("off")
    ax.add_patch(mpatches.Rectangle((0.1, 7.55), 0.30, 1.85, color=card["color"], clip_on=False))
    ax.text(0.65, 9.15, card["tag"], fontsize=8.4, color=MUTED, fontweight="bold")
    ax.text(0.65, 8.35, card["title"], fontsize=9.8, fontweight="bold", color=NAVY)
    ax.text(0.65, 7.55, card["sub"], fontsize=7.9, color=NAVY)
    y_rows = [6.0, 4.75, 3.5, 2.25, 1.0]
    for y_r, (m_lbl, dots, val_str) in zip(y_rows, card["metrics"]):
        ax.text(0.15, y_r, m_lbl, va="center", fontsize=8.4, color=NAVY)
        for d_i in range(4):
            c_dot = card["color"] if d_i < dots else BG_DOT
            ax.scatter(5.55 + d_i * 0.62, y_r, s=66, color=c_dot, zorder=3)
        ax.text(8.25, y_r, val_str, va="center", ha="left", fontsize=8.7, fontweight="bold", color=NAVY)
plt.tight_layout(w_pad=1.0)
save_both(fig, "P2_D_kartu_4klaster_tb")

# ===========================================================================
# 9. P3_A: 3 Donat Celah Lapangan TB
# ===========================================================================
donuts = [
    (95, CRIMSON, "Belum Capai Target\n(36/38 prov TC < 90%)"),
    (70, TEAL, "Hemat Tes TCM\n(Triase CAD sens 90% · simulasi)"),
    (33, AMBER, "Tak Tuntas Sembuh\n(Baru 67/100; Papua Peg. 23/100)"),
]
fig, axes = plt.subplots(1, 3, figsize=(9.4, 3.0))
for ax, (pct, col, lbl) in zip(axes, donuts):
    ax.pie(
        [pct, 100 - pct],
        startangle=90,
        counterclock=False,
        colors=[col, BG_BAR],
        wedgeprops=dict(width=0.30, edgecolor="white", linewidth=1.3),
    )
    ax.text(0, 0, f"{pct}%", ha="center", va="center", fontsize=18.5, fontweight="bold", color=NAVY)
    ax.text(0, -1.32, lbl, ha="center", va="top", fontsize=9.3, color=MUTED)
    ax.set_aspect("equal")
plt.tight_layout(w_pad=2.0)
save_both(fig, "P3_A_tiga_celah_donat_tb")

# ===========================================================================
# 10. S1_A: 2-Panel Solusi — Optimasi Rontgen Jateng & Efisiensi Triase CAD
# ===========================================================================
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11.2, 3.4))

# Left: Alokasi 4 unit x 220 hari di 35 Kab/Kota Jateng
strats = ["Alokasi\nRata", "Proporsional\nPenduduk", "Optimal\nTEMU-Rute"]
vals_opt = [456, 502, 1198]
cols_opt = [BG_BAR, STEEL, TEAL]
bars1 = ax1.bar(strats, vals_opt, color=cols_opt, width=0.54)
for b, v in zip(bars1, vals_opt):
    ax1.text(b.get_x() + b.get_width()/2, v + 32, f"{v:,}".replace(",", "."), ha="center", fontsize=10.2, fontweight="bold", color=NAVY)
ax1.annotate("+139% (median 2,36×)\nKlaten 377 hr · Wonogiri 216 hr\nBoyolali 165 hr · Banjarnegara 122 hr",
             xy=(2, 1198), xytext=(0.15, 980), fontsize=8.0, fontweight="bold", color=TEAL,
             bbox=dict(boxstyle="round,pad=0.35", facecolor="#EBF7F7", edgecolor=TEAL),
             arrowprops=dict(arrowstyle="->", color=TEAL, lw=1.1))
ax1.set_ylim(0, 1420)
ax1.set_ylabel("Kasus Ditemukan / Tahun (Simulasi)", fontsize=8.8, color=NAVY)
ax1.set_title("Simulasi Alokasi 4 Unit Rontgen Jateng (880 Hari-Unit)", fontsize=9.8, fontweight="bold", color=NAVY, pad=8)
ax1.spines["top"].set_visible(False)
ax1.spines["right"].set_visible(False)

# Right: Efisiensi tes TCM per kasus ditemukan (prevalensi 1%)
c1 = cad[cad["prevalensi"] == 0.01].copy()
lbl_cad = [
    "TCM Semua\n(tanpa triase)",
    "Skrining Gejala\n→ TCM",
    "Rontgen+CAD\n(sens 90%) → TCM",
    "Rontgen Manusia\n→ TCM",
    "Rontgen+CAD\n(sens 80%) → TCM",
]
order_idx = [0, 1, 4, 2, 3]
tpc = [c1.iloc[k]["tes_per_kasus"] for k in order_idx]
cols_c = [CRIMSON, AMBER, TEAL, STEEL, "#0B5C65"]
y2 = np.arange(len(lbl_cad))[::-1]
ax2.barh(y2, tpc, color=cols_c, height=0.56)
for yi, v in zip(y2, tpc):
    ax2.text(v + 2.5, yi, f"{v:.1f}".replace(".", ",") + " tes/kasus", va="center", fontsize=8.5, fontweight="bold", color=NAVY)
ax2.set_yticks(y2)
ax2.set_yticklabels(lbl_cad, fontsize=8.3, color=NAVY)
ax2.set_xlim(0, 152)
ax2.set_xlabel("Jumlah Tes TCM per 1 Kasus Terkonfirmasi (Simulasi Prev. 1%)", fontsize=8.4, color=NAVY)
ax2.set_title("Triase Rontgen/CAD Pangkas Kebutuhan Tes TCM ±3–4×", fontsize=9.8, fontweight="bold", color=NAVY, pad=8)
ax2.spines["top"].set_visible(False)
ax2.spines["right"].set_visible(False)

plt.tight_layout(w_pad=2.4)
save_both(fig, "S1_A_optimasi_jateng_cad")

print("[OK] Generated all TEMU-TB poster-ready assets:")
print("  SVGs:", len(list(OUT_TB.glob("*.svg"))), "| PNGs:", len(list(OUT_TB.glob("*.png"))))
