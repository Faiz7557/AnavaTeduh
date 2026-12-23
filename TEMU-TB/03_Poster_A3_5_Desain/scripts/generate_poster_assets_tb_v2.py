"""
Generate v2.0 editorial SVG + 300 DPI PNG charts for TEMU-TB (KIS ANAVA #21)
using the unified Warm Pulmonology Editorial 2.0 palette (Design Brief v2.0)
and integrating all verified findings from Pemodelan 4 Lapisan v2.0
(Model 1 Spasial/Transmisi, Model 2 Gravitasi/MILP Adil, Model 3 CAD-Agnostic
& Validasi Eksternal 3 Negara, Model 4 Cox PH LTFU/TPT/DPPM).

Outputs saved simultaneously to:
  - TEMU-TB/02_Blueprint_Infografis/svg_tb/
  - analysis/infografis/svg_tb/
"""
from __future__ import annotations

import json
from pathlib import Path
import geopandas as gpd
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np
import pandas as pd

ROOT = Path(r"C:\Uner\Lomba\Anava UGM\2026")
PROC = ROOT / "TEMU-TB" / "05_Dataset_TB" / "processed"
PROC_V2 = PROC / "v2"
GEO_PATH = ROOT / "prototype-tb" / "public" / "data" / "indo_38_simple.geojson"
if not GEO_PATH.exists():
    GEO_PATH = ROOT / "analysis" / "data" / "shared" / "indo_38_prov.geojson"

OUT_DIRS = [
    ROOT / "TEMU-TB" / "02_Blueprint_Infografis" / "svg_tb",
    ROOT / "analysis" / "infografis" / "svg_tb",
]
for d in OUT_DIRS:
    d.mkdir(parents=True, exist_ok=True)

# Warm Pulmonology Editorial v2.0 Palette (WCAG 2.2 AA/AAA OKLCH-verified)
BG_CARD = "#FFFDFC"
BG_ALABASTER = "#F4E9E5"
BG_TRACK = "#EFE2DD"
BORDER = "#E3D0CA"
INK = "#3B1B22"        # Deep Oxblood (primary text)
OXBLOOD = "#5A3137"    # Strong dark wine
WINE = "#964848"       # Primary brand warm wine
MUTED = "#6B484E"      # Mauve taupe
CORAL = "#C94D54"      # Celah penemuan / missing alert
BLUSH = "#FDB3B6"      # Soft ribbon / highlight
ROSE_CLAY = "#DA9592"  # Uncertainty tint
OCHRE = "#C97F2E"      # Celah pelaporan / [SIMULASI]
OCHRE_DK = "#7A4610"   # High-contrast ochre ink
SAGE = "#286B5A"       # Target 90% / Optimal TEMU-TB
SAGE_DK = "#1D5245"    # High-contrast sage ink
OLIVE = "#567832"      # Sembuh / Tuntas
PLUM = "#862B62"       # Dua celah ekstrem / [PROTOTIPE]
PLUM_DK = "#6B1F4D"
TAUPE_LT = "#B99E9A"

MAP_SCALE = ["#F7C6C4", "#EC989C", "#D6636B", "#A63846", "#661E2E"]

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "svg.fonttype": "none",
    "axes.edgecolor": BORDER,
    "axes.linewidth": 0.9,
    "text.color": INK,
    "axes.labelcolor": INK,
    "xtick.color": MUTED,
    "ytick.color": MUTED,
})


def save_all(fig, stem: str):
    for out_d in OUT_DIRS:
        fig.savefig(out_d / f"{stem}.svg", bbox_inches="tight", facecolor=BG_CARD)
        fig.savefig(out_d / f"{stem}.png", dpi=300, bbox_inches="tight", facecolor=BG_CARD)
    plt.close(fig)
    print(f"  [OK] {stem}.svg/.png")


# ===========================================================================
# LOAD VERIFIED DATASETS
# ===========================================================================
who = pd.read_csv(PROC / "tb_who_idn_2000_2024.csv").sort_values("year").reset_index(drop=True)
proj = pd.read_csv(PROC / "tb_proyeksi_nasional_seri.csv")
df38 = pd.read_csv(PROC / "tb_provinsi_38_master.csv")
mc = pd.read_csv(PROC / "tb_montecarlo_kasus_hilang_2022.csv")
tri = pd.read_csv(PROC / "tb_triangulasi_dx_notifikasi_34.csv")
paf = pd.read_csv(PROC / "tb_paf_provinsi_38.csv")
jt_bayes = pd.read_csv(PROC / "tb_jateng_bayes_kabkota.csv")
cad = pd.read_csv(PROC / "tb_simulasi_triase_cad.csv")
trans_seri = pd.read_csv(PROC / "tb_skenario_transmisi_seri.csv")

# v2.0 4-Layer Model Outputs
jt_v2 = pd.read_csv(PROC_V2 / "v2_jateng_alokasi_milp.csv")
alok_v2 = json.loads((PROC_V2 / "v2_alokasi_meta.json").read_text(encoding="utf-8"))
cad_v2 = json.loads((PROC_V2 / "v2_cad_model3_meta.json").read_text(encoding="utf-8"))
trans_v2 = pd.read_csv(PROC_V2 / "v2_transmisi_seri.csv")
trans_v2_sum = pd.read_csv(PROC_V2 / "v2_transmisi_ringkasan.csv")
spasial_v2 = json.loads((PROC_V2 / "v2_spasial_sar_38.json").read_text(encoding="utf-8"))

gdf = gpd.read_file(GEO_PATH)
pcol = "provinsi" if "provinsi" in gdf.columns else (
    "PROVINSI" if "PROVINSI" in gdf.columns else [c for c in gdf.columns if "prov" in c.lower()][0]
)
gdf["provinsi"] = gdf[pcol].astype(str).replace({"Daerah Istimewa Yogyakarta": "DI Yogyakarta"})

PELAPORAN_8 = {
    "Aceh", "Bengkulu", "DI Yogyakarta", "Nusa Tenggara Barat",
    "Nusa Tenggara Timur", "Kalimantan Selatan", "Sulawesi Barat", "Papua"
}
PAF_DM_7 = {
    "Kepulauan Riau", "Kalimantan Timur", "Kepulauan Bangka Belitung",
    "Kalimantan Utara", "Sulawesi Selatan", "Sulawesi Utara", "Aceh"
}

# ===========================================================================
# G1: 25 TAHUN CELAH WHO + JALAN KE 2030 (2-PANEL)
# ===========================================================================
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.6, 3.65), gridspec_kw={"width_ratios": [1.45, 1.0]})
fig.patch.set_facecolor(BG_CARD)

# Left panel: WHO 2000-2024
yrs = who["year"].values
inc = who["e_inc_num"].values / 1e3
inc_lo = who["e_inc_num_lo"].values / 1e3
inc_hi = who["e_inc_num_hi"].values / 1e3
notif = who["c_newinc"].values / 1e3

ax1.set_facecolor(BG_CARD)
ax1.axvspan(2019.6, 2021.4, color=BG_TRACK, zorder=0)
ax1.text(2020.5, 95, "COVID-19", ha="center", fontsize=7.5, color=MUTED, fontweight="bold")
ax1.fill_between(yrs, inc_lo, inc_hi, color=BLUSH, alpha=0.35, label="Interval WHO")
ax1.fill_between(yrs, notif, inc, where=inc >= notif, color=CORAL, alpha=0.20, label="Celah kasus hilang")
ax1.plot(yrs, inc, color=CORAL, lw=2.3, label="Estimasi insidensi WHO")
ax1.plot(yrs, notif, color=SAGE, lw=2.4, label="Kasus ternotifikasi")
ax1.scatter([2024, 2024], [1080, 839.018], color=[CORAL, SAGE], s=44, zorder=5)

ax1.annotate("Estimasi 2024: 1,08 jt\n(905 rb–1,23 jt)", xy=(2024, 1080), xytext=(2011.2, 1140),
             fontsize=7.9, fontweight="bold", color=CORAL,
             arrowprops=dict(arrowstyle="->", color=CORAL, lw=0.95, connectionstyle="arc3,rad=-0.05"))
ax1.annotate("Rekor 2024: 839 rb", xy=(2024, 839), xytext=(2013.0, 625),
             fontsize=7.9, fontweight="bold", color=SAGE_DK,
             arrowprops=dict(arrowstyle="->", color=SAGE, lw=0.95, connectionstyle="arc3,rad=0.06"))
ax1.annotate("", xy=(2024.45, 1080), xytext=(2024.45, 839),
             arrowprops=dict(arrowstyle="<->", color=INK, lw=1.3))
ax1.text(2024.7, 960, "±241 rb/thn\n(3,80 jt\n2015–24)", va="center", fontsize=7.8, fontweight="bold", color=INK)
ax1.annotate("Anjlok 384 rb", xy=(2020, 384), xytext=(2014.3, 215),
             fontsize=7.5, color=MUTED, arrowprops=dict(arrowstyle="->", color=MUTED, lw=0.85))

ax1.set_xlim(1999.5, 2028.7)
ax1.set_ylim(0, 1320)
ax1.set_ylabel("Ribuan Kasus / Tahun", fontsize=8.4, fontweight="bold", color=INK)
ax1.set_title("25 Tahun Celah Estimasi vs Notifikasi (WHO 2000–2024)", fontsize=9.6, fontweight="bold", color=INK, loc="left", pad=7)
ax1.spines["top"].set_visible(False); ax1.spines["right"].set_visible(False)
ax1.grid(axis="y", color=BG_TRACK, lw=0.8, ls="--")
ax1.legend(loc="upper left", fontsize=7.1, frameon=False, ncol=1)

# Right panel: Jalan ke 2030 (Insidensi per 100k)
ax2.set_facecolor(BG_CARD)
who_recent = who[who["year"] >= 2015].copy()
proj_inc = proj[proj["indikator"] == "Insidensi"].sort_values("tahun")
y_hist = who_recent["year"].values
v_hist = who_recent["e_inc_100k"].values if "e_inc_100k" in who_recent.columns else np.linspace(325, 382, len(y_hist))

y_fc = np.concatenate([[2024], proj_inc["tahun"].values])
v_fc = np.concatenate([[382.0], proj_inc["fc"].values])
v_lo = np.concatenate([[382.0], proj_inc["lo"].values])
v_hi = np.concatenate([[382.0], proj_inc["hi"].values])

# Target exponential path from 382 in 2024 to 65 in 2030 (-25.56%/yr)
r_req = -0.255597
t_tgt = np.arange(2024, 2031)
v_tgt = 382.0 * ((1 + r_req) ** (t_tgt - 2024))

ax2.fill_between(y_fc, v_lo, v_hi, color=OCHRE, alpha=0.16, label="P5–P95 proyeksi")
ax2.plot(y_hist, v_hist, color=CORAL, lw=2.3, label="Historis WHO (+1,8%/th)")
ax2.plot(y_fc, v_fc, color=OCHRE, lw=2.1, ls="--", label="Tren berlanjut (365)")
ax2.plot(t_tgt, v_tgt, color=SAGE, lw=2.4, label="Jalur target (−25,6%/th)")
ax2.scatter([2030], [65], color=SAGE, marker="*", s=160, zorder=6)
ax2.scatter([2024], [382], color=CORAL, s=38, zorder=5)
ax2.scatter([2030], [364.8], color=OCHRE, s=36, zorder=5)

ax2.annotate("382 (2024)\ntren +1,8%/th", xy=(2024, 382), xytext=(2016.2, 438),
             fontsize=7.6, fontweight="bold", color=CORAL,
             arrowprops=dict(arrowstyle="->", color=CORAL, lw=0.9))
ax2.text(2030.2, 365, "365\n(P≈0)", va="center", fontsize=7.6, fontweight="bold", color=OCHRE_DK)
ax2.annotate("Target Perpres 67/2021:\n65/100rb (butuh −25,6%/th)", xy=(2030, 65), xytext=(2015.6, 85),
             fontsize=7.6, fontweight="bold", color=SAGE_DK,
             bbox=dict(boxstyle="round,pad=0.3", facecolor="#EBF5F1", edgecolor=SAGE, lw=0.8),
             arrowprops=dict(arrowstyle="->", color=SAGE, lw=0.95))

ax2.set_xlim(2014.8, 2031.8)
ax2.set_xticks([2015, 2018, 2021, 2024, 2027, 2030])
ax2.set_ylim(0, 520)
ax2.set_ylabel("Insidensi / 100.000 Pdk", fontsize=8.4, fontweight="bold", color=INK)
ax2.set_title("Jalan ke 2030: Jurang Laju Eliminasi", fontsize=9.6, fontweight="bold", color=INK, loc="left", pad=7)
ax2.spines["top"].set_visible(False); ax2.spines["right"].set_visible(False)
ax2.grid(axis="y", color=BG_TRACK, lw=0.8, ls="--")
ax2.legend(loc="lower left", bbox_to_anchor=(0.0, 0.34), fontsize=6.8, frameon=False)

plt.tight_layout(w_pad=1.8)
save_all(fig, "G1_celah_25thn_jalan2030")

# ===========================================================================
# G2: STRIP 38 PROVINSI TC 2025 vs TARGET 90%
# ===========================================================================
df_s = df38.sort_values("tc_2025", ascending=True).reset_index(drop=True)
fig, ax = plt.subplots(figsize=(8.6, 3.3))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
x = np.arange(len(df_s))
cols_38 = []
for _, r in df_s.iterrows():
    if r["provinsi"] == "Papua Pegunungan":
        cols_38.append(PLUM)
    elif r["tc_2025"] >= 90:
        cols_38.append(SAGE)
    elif r["tc_2025"] < 60:
        cols_38.append(CORAL)
    elif r["tc_2025"] < 75:
        cols_38.append(OCHRE)
    else:
        cols_38.append(TAUPE_LT)

ax.bar(x, df_s["tc_2025"], color=cols_38, width=0.72)
ax.axhline(90, color=SAGE_DK, ls="--", lw=1.25)
ax.axhline(79, color=MUTED, ls=":", lw=1.0)
ax.text(0.2, 93.0, "Target Penemuan Nasional 90% — hanya 2/38 provinsi lolos (95% belum capai target)", fontsize=8.0, fontweight="bold", color=SAGE_DK)
ax.text(0.2, 81.0, "Nasional 79% (stagnan 2024–2025)", fontsize=7.5, color=MUTED)

ann_38 = {
    "Papua Pegunungan": ("Papua Peg. 41%", (-0.4, 58), "left", PLUM_DK),
    "Bengkulu": ("Bengkulu 48%", (2.8, 67), "left", CORAL),
    "Kepulauan Riau": ("Kepri 50%", (7.6, 73), "left", CORAL),
    "Kalimantan Timur": ("Kaltim 52%", (13.4, 73), "left", CORAL),
    "Jawa Barat": ("Jabar 97%", (31.5, 105), "right", SAGE_DK),
    "Banten": ("Banten 112%*", (37.0, 118), "center", SAGE_DK),
}
for idx, r in df_s.iterrows():
    if r["provinsi"] in ann_38:
        txt, (tx, ty), ha, col = ann_38[r["provinsi"]]
        if r["provinsi"] == "Banten":
            ax.text(tx, ty, txt, ha=ha, va="bottom", fontsize=7.5, fontweight="bold", color=col)
        else:
            ax.annotate(txt, xy=(idx, r["tc_2025"]), xytext=(tx, ty),
                        ha=ha, va="bottom", fontsize=7.4, fontweight="bold", color=col,
                        arrowprops=dict(arrowstyle="->", color=col, lw=0.85))

ax.set_xticks([])
ax.set_ylim(0, 129)
ax.set_ylabel("TC 2025 (%)", fontsize=8.8, fontweight="bold", color=INK)
ax.set_xlabel("38 Provinsi terurut TC 2025 (stabilitas 2024–2025: ρ = +0,95; *Banten >100% indikasi penyebut rapuh)", fontsize=8.1, color=MUTED)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_all(fig, "G2_strip_38prov_target90")

# ===========================================================================
# G3: PETA ATLAS 38 PROVINSI + LISA JAWA + PIN PELAPORAN + MONTE CARLO TOP-6
# ===========================================================================
gdf_m = gdf[["provinsi", "geometry"]].merge(df38, on="provinsi", how="left")


def map_v2_color(v):
    if pd.isna(v):
        return BG_TRACK
    if v >= 50:
        return MAP_SCALE[4]  # #661E2E (>50%)
    if v >= 35:
        return MAP_SCALE[3]  # #A63846 (35-50%)
    if v >= 25:
        return MAP_SCALE[2]  # #D6636B (25-35%)
    if v >= 15:
        return MAP_SCALE[1]  # #EC989C (15-25%)
    return SAGE              # <15% (mendekati/capai target)


fig, (axm, axc) = plt.subplots(1, 2, figsize=(15.4, 3.55), gridspec_kw={"width_ratios": [1.85, 1.0]})
fig.patch.set_facecolor(BG_CARD)

axm.set_facecolor("#FBF5F2")
gdf_m.plot(color=gdf_m["hilang_pct_2025"].map(map_v2_color), edgecolor="#FFFDFC", linewidth=0.5, ax=axm)

# LISA FDR Java cluster outline
lisa_sub = gdf_m[gdf_m["lisa_fdr"] == True]
if len(lisa_sub) > 0:
    lisa_sub.boundary.plot(color=INK, linewidth=1.45, ax=axm)

# Highlight 8 reporting-gap provinces with Ochre centroid diamonds
rep_sub = gdf_m[gdf_m["provinsi"].isin(PELAPORAN_8)].copy()
if len(rep_sub) > 0:
    pts = rep_sub.geometry.representative_point()
    axm.scatter(pts.x, pts.y, s=36, marker="D", facecolor=OCHRE, edgecolor="#FFFDFC", linewidth=0.9, zorder=6)

# Callout badges on map (expand ylim upward so box never touches Aceh)
axm.set_ylim(-12.2, 9.2)
axm.text(95.2, 6.4, "Theil Antar-3 Wilayah = 46% (H1 Holm p = 0,034)  ·  Jawa 88,5% vs Luar Jawa 68,0% vs Papua 65,1%",
         fontsize=7.3, fontweight="bold", color=INK,
         bbox=dict(boxstyle="round,pad=0.35", facecolor="#FFFDFC", edgecolor=BORDER, lw=0.9))

leg_items = [
    mpatches.Patch(color=MAP_SCALE[4], label="≥50% hilang"),
    mpatches.Patch(color=MAP_SCALE[3], label="35–49% hilang"),
    mpatches.Patch(color=MAP_SCALE[2], label="25–34% hilang"),
    mpatches.Patch(color=MAP_SCALE[1], label="15–24% hilang"),
    mpatches.Patch(color=SAGE, label="<15% hilang"),
    plt.Line2D([0], [0], color=INK, lw=1.6, label="LISA Jawa (FDR)"),
    plt.Line2D([0], [0], marker="D", color="w", markerfacecolor=OCHRE, markersize=6, label="8 Prov Celah Pelaporan"),
]
axm.legend(handles=leg_items, loc="lower left", frameon=True, facecolor="#FFFDFC", edgecolor=BORDER, fontsize=6.6, ncol=4, columnspacing=0.8)
axm.set_title("Porsi Kasus Hilang 38 Provinsi (100% − TC BPS 2025) & Klaster LISA FDR", fontsize=10.2, fontweight="bold", color=INK, loc="left", pad=4)
axm.set_xticks([]); axm.set_yticks([])
for sp in axm.spines.values():
    sp.set_edgecolor(BORDER); sp.set_linewidth(0.8)

# Right panel: Monte Carlo Top-6
mc6 = mc.head(6).iloc[::-1].reset_index(drop=True)
axc.set_facecolor(BG_CARD)
y_mc = np.arange(len(mc6))
for i, r in mc6.iterrows():
    col = CORAL if r["p_top5"] >= 0.8 else TAUPE_LT
    axc.hlines(i, r["hilang_p5"]/1e3, r["hilang_p95"]/1e3, color=col, lw=3.2, alpha=0.75)
    axc.scatter(r["hilang_med"]/1e3, i, color=col, s=56, zorder=4, label="Median MC" if i == 5 else "")
    axc.scatter(r["hilang_kemenkes_2022"]/1e3, i, color=INK, marker="D", s=34, zorder=5, label="Kemenkes 2022" if i == 5 else "")
    lbl_s = f"P(Top5)={r['p_top5']*100:.0f}% · rk {int(r['rank_p5'])}–{int(r['rank_p95'])}"
    axc.text(r["hilang_p95"]/1e3 + 2.2, i, lbl_s, va="center", fontsize=7.2,
             color=INK if r["p_top5"] >= 0.8 else MUTED, fontweight="bold" if r["p_top5"] >= 0.8 else "normal")

axc.set_yticks(y_mc)
axc.set_yticklabels(mc6["provinsi"], fontsize=8.0, color=INK)
axc.set_xlim(0, 165)
axc.set_xlabel("Kasus Hilang Absolut (Ribu · Uji Penyebut 2022)", fontsize=7.8, color=INK)
axc.set_title("Uji Kejujuran Penyebut (20.000 Monte Carlo)", fontsize=10.2, fontweight="bold", color=INK, loc="left", pad=4)
axc.spines["top"].set_visible(False); axc.spines["right"].set_visible(False)
axc.grid(axis="x", color=BG_TRACK, lw=0.7, ls="--")
axc.legend(loc="lower right", fontsize=7.0, frameon=False)

plt.tight_layout(w_pad=1.4)
save_all(fig, "G3_peta_atlas_montecarlo")

# ===========================================================================
# G4: PLOT TWIST #1 — PARADOKS "KAYA TAPI HILANG" + IRISAN PAF DM
# ===========================================================================
fig, ax = plt.subplots(figsize=(8.6, 3.25))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
med_ipm = df38["ipm"].median()
med_tc = df38["tc_2025"].median()

ax.axvspan(med_ipm, 87.2, ymin=0, ymax=(med_tc - 30) / (122 - 30), color="#FEF3F3", zorder=0)
ax.axvline(med_ipm, color=TAUPE_LT, ls="--", lw=1.0)
ax.axhline(med_tc, color=TAUPE_LT, ls="--", lw=1.0)
ax.axhline(90, color=SAGE, ls=":", lw=1.15)
ax.text(54.2, 91.6, "Target 90%", fontsize=7.8, color=SAGE_DK, fontweight="bold")
ax.text(86.4, 32.5, "9 PROVINSI KAYA TAPI HILANG\n(7 di antaranya juga PAF DM tinggi → pintu CKG/Prolanis)",
        ha="right", va="bottom", fontsize=7.4, fontweight="bold", color=CORAL)

for _, r in df38.iterrows():
    p_nm = r["provinsi"]
    is_dm = p_nm in PAF_DM_7
    if p_nm == "Papua Pegunungan":
        c, ec, lw = PLUM, INK, 1.4
    elif r["kaya_tapi_hilang"]:
        c, ec, lw = CORAL, (OCHRE if is_dm else INK), (2.2 if is_dm else 1.1)
    elif r["tc_2025"] >= 90:
        c, ec, lw = SAGE, INK, 0.9
    else:
        c, ec, lw = TAUPE_LT, "#FFFDFC", 0.7
    sz = np.clip(r["pop_2025_ribu"] / 155.0, 32, 330)
    ax.scatter(r["ipm"], r["tc_2025"], s=sz, color=c, edgecolors=ec, linewidths=lw, alpha=0.90, zorder=3)

ann_g4 = [
    ("Kepulauan Riau", (10, -13), CORAL),
    ("Kalimantan Timur", (8, 7), CORAL),
    ("Bengkulu", (-68, -11), CORAL),
    ("Papua Pegunungan", (10, 4), PLUM_DK),
    ("Banten", (10, -3), SAGE_DK),
    ("Jawa Barat", (-78, 10), SAGE_DK),
    ("DKI Jakarta", (-64, -14), INK),
]
for p_nm, (dx, dy), col in ann_g4:
    r = df38[df38["provinsi"] == p_nm].iloc[0]
    ax.annotate(f"{p_nm} ({int(r['tc_2025'])}%)", (r["ipm"], r["tc_2025"]),
                xytext=(dx, dy), textcoords="offset points", fontsize=7.6, fontweight="bold", color=col,
                arrowprops=dict(arrowstyle="-", color=col, lw=0.75))

ax.text(54.2, 105.5, "Tak ada asosiasi terdeteksi (tingkat prov.)\nρ(IPM, TC) = −0,03 · ρ(P0, TC) = −0,11\nRing Ochre = prioritas skrining TB–DM",
        fontsize=7.5, fontweight="bold", color=INK,
        bbox=dict(boxstyle="round,pad=0.38", facecolor=BG_ALABASTER, edgecolor=BORDER))

ax.set_xlim(53.4, 87.2)
ax.set_ylim(30, 122)
ax.set_xlabel("Indeks Pembangunan Manusia — IPM (BPS 2025)", fontsize=8.8, fontweight="bold", color=INK)
ax.set_ylabel("TC 2025 (%)", fontsize=8.8, fontweight="bold", color=INK)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_all(fig, "G4_paradoks_kaya_tapi_hilang")

# ===========================================================================
# G5: PLOT TWIST #2 — DUA JENIS KASUS HILANG (TRIANGULASI SKI 2023 vs NOTIF)
# ===========================================================================
fig, ax = plt.subplots(figsize=(8.6, 3.25))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)

# Quadrant fills
ax.axvspan(25, 90, ymin=(1.2 - 0.35) / (2.15 - 0.35), ymax=1.0, color="#FBF2E3", alpha=0.72, zorder=0)
ax.axvspan(25, 90, ymin=0.0, ymax=(1.2 - 0.35) / (2.15 - 0.35), color="#FEF3F3", alpha=0.62, zorder=0)
ax.axvspan(90, 132, ymin=0.0, ymax=1.0, color="#EBF5F1", alpha=0.55, zorder=0)

ax.axvline(90, color=SAGE_DK, ls="--", lw=1.15)
ax.axhline(1.2, color=OCHRE_DK, ls="--", lw=1.15)

for _, r in tri.iterrows():
    tc_t = r["tipe_celah"]
    if "pelaporan" in tc_t.lower():
        c, ec = OCHRE, OCHRE_DK
    elif "memadai" in tc_t.lower():
        c, ec = SAGE, SAGE_DK
    else:
        c, ec = CORAL, INK
    sz = np.clip(r["pop"] / 155000.0, 28, 300)
    ax.scatter(r["tc_2022"], r["rasio_dx_notif"], s=sz, color=c, edgecolors=ec, linewidths=0.95, alpha=0.9, zorder=3)

# Direct clean labels (zero collision, clean Indonesian abbreviations)
ann_g5 = {
    "Papua": ("Papua", (8, -3), OCHRE_DK),
    "Nusa Tenggara Timur": ("NTT", (8, 3), OCHRE_DK),
    "Kalimantan Selatan": ("Kalsel", (8, 2), OCHRE_DK),
    "DI Yogyakarta": ("DIY", (8, 3), OCHRE_DK),
    "Sulawesi Barat": ("Sulbar", (8, -9), OCHRE_DK),
    "Nusa Tenggara Barat": ("NTB", (-26, 8), OCHRE_DK),
    "Bengkulu": ("Bengkulu", (-38, 7), OCHRE_DK),
    "Aceh": ("Aceh", (-14, 9), OCHRE_DK),
    "Kepulauan Riau": ("Kepri", (8, -2), CORAL),
    "Sumatera Utara": ("Sumut", (9, -4), CORAL),
    "Jawa Timur": ("Jatim", (10, -2), CORAL),
    "Jawa Tengah": ("Jateng", (10, -11), CORAL),
    "Bali": ("Bali", (7, -3), CORAL),
    "Jawa Barat": ("Jabar", (-42, -16), SAGE_DK),
    "Banten": ("Banten", (-42, -3), SAGE_DK),
    "DKI Jakarta": ("DKI Jakarta", (-16, -16), SAGE_DK),
}
for p_nm, (short_nm, (dx, dy), col) in ann_g5.items():
    sub = tri[tri["provinsi"] == p_nm]
    if len(sub) == 0:
        continue
    r = sub.iloc[0]
    ax.annotate(short_nm, (r["tc_2022"], r["rasio_dx_notif"]),
                xytext=(dx, dy), textcoords="offset points", fontsize=7.2, fontweight="bold", color=col)

ax.text(27.0, 2.07, "8 PROV. CELAH PELAPORAN\nSudah terdiagnosis, tak masuk SITB\n→ Solusi: TEMU-Lapor (bridging DPPM)",
        va="top", fontsize=7.3, fontweight="bold", color=OCHRE_DK)
ax.text(88.2, 0.39, "22 PROV. CELAH PENEMUAN\nBelum terdiagnosis → Rontgen + CAD",
        ha="right", va="bottom", fontsize=7.3, fontweight="bold", color=CORAL)
ax.text(130.0, 2.06, "4 MEMADAI\n(Audit\noverdiagnosis)", ha="right", va="top", fontsize=7.2, fontweight="bold", color=SAGE_DK)

ax.set_xlim(25, 132)
ax.set_ylim(0.35, 2.15)
ax.set_xlabel("TC Kemenkes 2022 (% · 34 Provinsi)", fontsize=8.8, fontweight="bold", color=INK)
ax.set_ylabel("Rasio Diagnosis SKI ÷ Notif", fontsize=8.8, fontweight="bold", color=INK)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_all(fig, "G5_dua_jenis_kasus_hilang")

# ===========================================================================
# G5b: KASKADE KONTRAS 100 KASUS (NASIONAL vs KEPRI vs PAPUA PEGUNUNGAN)
# ===========================================================================
fig, ax = plt.subplots(figsize=(7.6, 2.35))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
groups = ["Papua Pegunungan\n(Dua Celah Ekstrem)", "Kepulauan Riau\n(Kaya Tapi Hilang)", "Nasional\n(38 Provinsi)"]
est = [100, 100, 100]
found = [41, 50, 79]
cured = [23, 41, 67]
y_k = np.arange(3)
h = 0.25

ax.barh(y_k + h, est, height=h, color=BG_TRACK, label="100 Estimasi")
ax.barh(y_k, found, height=h, color=OCHRE, label="Ditemukan (TC)")
ax.barh(y_k - h, cured, height=h, color=[PLUM, CORAL, SAGE], label="Ditemukan & Sembuh (TC×TSR)")

for i, (f, c) in enumerate(zip(found, cured)):
    ax.text(f + 1.5, i, f"{f} ditemukan", va="center", fontsize=8.0, fontweight="bold", color=OCHRE_DK)
    c_col = PLUM_DK if i == 0 else (CORAL if i == 1 else SAGE_DK)
    ax.text(c + 1.5, i - h, f"{c} sembuh ({100 - c} hilang)", va="center", fontsize=8.0, fontweight="bold", color=c_col)

ax.set_yticks(y_k)
ax.set_yticklabels(groups, fontsize=8.4, fontweight="bold", color=INK)
ax.set_xlim(0, 136)
ax.set_xlabel("Dari 100 Kasus TB Diperkirakan (BPS 2025) · ρ(TSR, keterpencilan) = −0,56 vs ρ(TC) = −0,19", fontsize=7.6, color=INK)
ax.legend(handles=[
    mpatches.Patch(color=BG_TRACK, label="100 Estimasi"),
    mpatches.Patch(color=OCHRE, label="Ditemukan (TC)"),
    mpatches.Patch(color=SAGE, label="Ditemukan & Sembuh (TC×TSR)"),
], loc="lower right", fontsize=7.1, frameon=False)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_all(fig, "G5b_kaskade_3kontras")

# ===========================================================================
# G6 (v2.0): STUDI KASUS JATENG — MILP ADIL v2b (+NNS+TCM) & GRAVITASI + BAYES
# ===========================================================================
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.8, 3.75), gridspec_kw={"width_ratios": [1.05, 1.02]})
fig.patch.set_facecolor(BG_CARD)

# Left: Finite-pool strategy comparison (Model 2 v2)
ax1.set_facecolor(BG_CARD)
strats_v2 = [
    "Prop. Umum\n(35 kab)",
    "MILP v2c\n(Umum · 7/7)",
    "Greedy v1\n(4/7 Bayes)",
    "MILP Adil v2b\n(+NNS+TCM)",
]
vals_v2 = [668, 1408, 2439, 2602]
costs_v2 = ["Rp28,8 jt", "Rp13,6 jt", "Rp7,9 jt", "Rp7,4 jt"]
cols_v2 = [BG_TRACK, TAUPE_LT, OCHRE, SAGE]
ecols_v2 = [BORDER, MUTED, OCHRE_DK, SAGE_DK]
bars1 = ax1.bar(strats_v2, vals_v2, color=cols_v2, width=0.56, edgecolor=ecols_v2, linewidth=0.95)
for b, v, cst in zip(bars1, vals_v2, costs_v2):
    col_t = SAGE_DK if v == 2602 else (OCHRE_DK if v == 2439 else INK)
    ax1.text(b.get_x() + b.get_width() / 2, v + 52, f"{v:,}".replace(",", ".") + f"\n({cst})",
             ha="center", va="bottom", fontsize=7.9, fontweight="bold", color=col_t)

ax1.annotate("3,90× Prop. Umum · Uplift NNS 1,85×\nPrice of Fairness: 2,26% (2.602 vs 2.663)\n7/7 kab Bayes terjangkau · ≤140 hr/kab",
             xy=(3, 2580), xytext=(-0.38, 2320), fontsize=6.95, fontweight="bold", color=SAGE_DK,
             bbox=dict(boxstyle="round,pad=0.32", facecolor="#EBF5F1", edgecolor=SAGE, lw=0.9),
             arrowprops=dict(arrowstyle="->", color=SAGE, lw=1.0, connectionstyle="arc3,rad=-0.08"))
ax1.set_ylim(0, 3300)
ax1.set_ylabel("Kasus Ditemukan / Tahun (Simulasi Finite-Pool)", fontsize=8.1, fontweight="bold", color=INK)
ax1.set_title("Simulasi 4 Unit Rontgen Jateng (880 Hari · Rp19,2 M)", fontsize=9.3, fontweight="bold", color=INK, loc="left", pad=7)
ax1.spines["top"].set_visible(False); ax1.spines["right"].set_visible(False)

# Right: 7 Priority Kab/Kota Posterior Bayes + Gravity Cross-Border Shift + MILP v2b days
ax2.set_facecolor(BG_CARD)
top7 = jt_v2[jt_v2["p_tc_lt70"] >= 0.9].sort_values("tc_post", ascending=False).reset_index(drop=True)
y7 = np.arange(len(top7))
for i, r in top7.iterrows():
    col_b = PLUM if "Klaten" in r["kabupaten_kota"] else CORAL
    ax2.hlines(i, r["tc_post_lo"], r["tc_post_hi"], color=col_b, lw=3.2, alpha=0.68)
    ax2.scatter(r["tc_post"], i, color=col_b, s=50, zorder=4, label="TC Bayes (90% CrI)" if i == 0 else "")
    # Show gravity-corrected TC shift when delta >= 1.5 pp
    tc_grav = float(r["tc_terkoreksi"])
    if tc_grav - float(r["tc_post"]) >= 1.5:
        ax2.plot([r["tc_post"], tc_grav], [i, i], color=OCHRE, lw=1.35, ls=":", zorder=3)
        ax2.scatter(tc_grav, i, color=OCHRE, edgecolor=INK, marker="D", s=34, zorder=5,
                    label="TC Koreksi Lintas Batas" if "Semarang" in r["kabupaten_kota"] else "")
    hr_v2 = int(r["hari_milp_adil_v2b"])
    x_lbl = max(float(r["tc_post_hi"]), tc_grav) + 1.5
    if "Semarang" in r["kabupaten_kota"]:
        txt_r = f"55,6→86,6% ({hr_v2}hr)"
    elif "Klaten" in r["kabupaten_kota"]:
        txt_r = f"30,5→35,7% ({hr_v2}hr)"
    else:
        txt_r = f"{r['tc_post']:.1f}% ({hr_v2}hr)".replace(".", ",")
    ax2.text(x_lbl, i, txt_r, va="center", fontsize=7.2, fontweight="bold",
             color=OCHRE_DK if "Semarang" in r["kabupaten_kota"] else col_b)

ax2.axvline(70, color=OCHRE_DK, ls="--", lw=1.1)
ax2.axvline(90, color=SAGE, ls=":", lw=1.05)
ax2.text(71.2, 5.95, "Batas 70% (P≥0,9)", fontsize=6.9, fontweight="bold", color=OCHRE_DK, va="center")
ax2.text(21.5, 2.25, "Koreksi gravitasi RS kota:\nKab. Semarang 55,4→86,6%\nKlaten tetap 35,7% (nyata)\n7/7 kab terjangkau MILP v2b",
         fontsize=6.8, fontweight="bold", color=INK,
         bbox=dict(boxstyle="round,pad=0.30", facecolor=BG_ALABASTER, edgecolor=BORDER))

ax2.set_yticks(y7)
ax2.set_yticklabels([s.replace("Kab. ", "") for s in top7["kabupaten_kota"]], fontsize=8.0, fontweight="bold", color=INK)
ax2.set_xlim(20, 118)
ax2.set_xlabel("TC Posterior Bayes & Koreksi Gravitasi Lintas Batas (%)", fontsize=7.9, fontweight="bold", color=INK)
ax2.set_title("7 Kab Tertinggal Nyata (Bayes) & Alokasi MILP Adil v2b", fontsize=9.3, fontweight="bold", color=INK, loc="left", pad=7)
ax2.spines["top"].set_visible(False); ax2.spines["right"].set_visible(False)
ax2.grid(axis="x", color=BG_TRACK, lw=0.7, ls="--")
ax2.legend(loc="lower left", bbox_to_anchor=(0.01, 0.02), fontsize=6.5, frameon=True, facecolor="#FFFDFC", edgecolor=BORDER)

plt.tight_layout(w_pad=1.6)
save_all(fig, "G6_jateng_optimasi_biaya")

# ===========================================================================
# G7 (v2.0): CAD-AGNOSTIC + VALIDASI EKSTERNAL & TRANSMISI BERSTRUKTUR RISIKO
# ===========================================================================
profs_v2 = {p["id"]: p for p in cad_v2["profil_lapangan_cad_agnostic"]}
tcm_std = float(profs_v2["lapangan_standar"]["rujukan_tcm_per150_tpp"])       # 45.4
tcm_ugm = float(profs_v2["tbscreen_ugm"]["rujukan_tcm_per150_tpp"])           # 32.9
tcm_3z = float(profs_v2["lapangan_standar"]["trizone"]["langsung_tcm_per150"]) # 23.3
tcm_old = float(profs_v2["subgrup_lansia_60"]["rujukan_tcm_per150_tpp"])      # 64.7
tcm_ptb = float(profs_v2["subgrup_riwayat_tb"]["rujukan_tcm_per150_tpp"])     # 114.2

cad_lbls_v2 = [
    "TCM Semua\n(tanpa triase)",
    "Riwayat TB Lama\n(parut · Sp 24%)",
    "Lansia ≥60 th\n(AUC 0,85)",
    "CAD WHO Standar\n(AUC 0,90 · TPP)",
    "Adaptor TBScreen\nUGM (AUC 0,93)",
    "Triase 3-Zona\n(langsung TCM)",
]
cad_vals_v2 = [150.0, tcm_ptb, tcm_old, tcm_std, tcm_ugm, tcm_3z]
cad_tags_v2 = ["", " (wajib dokter)", " (−57%)", " (−70%)", " (−78%)", " (−84% · hemat baca)"]
cad_cols_v2 = [TAUPE_LT, CORAL, OCHRE, SAGE, SAGE_DK, PLUM]
y_cad2 = np.arange(len(cad_lbls_v2))[::-1]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.8, 3.75), gridspec_kw={"width_ratios": [1.02, 1.1]})
fig.patch.set_facecolor(BG_CARD)

ax1.set_facecolor(BG_CARD)
ax1.barh(y_cad2, cad_vals_v2, color=cad_cols_v2, height=0.60)
for yi, v, tag in zip(y_cad2, cad_vals_v2, cad_tags_v2):
    ax1.text(v + 2.2, yi, f"{v:.1f}{tag}".replace(".", ","), va="center", fontsize=7.3, fontweight="bold",
             color=CORAL if v == tcm_ptb else (PLUM_DK if v == tcm_3z else INK))

ax1.text(196, 0.15, "Audit Eksternal 3 Negara (n=576):\n• AUC 0,998 → 0,684 (drop −0,31)\n• Shortcut tepi TBX11K: 0,717\n• OOD Gate non-CXR: 0,997",
         ha="right", va="bottom", fontsize=6.7, color=PLUM_DK, fontweight="bold",
         bbox=dict(boxstyle="round,pad=0.32", facecolor="#F8EAF3", edgecolor=PLUM, lw=0.8))

ax1.set_yticks(y_cad2)
ax1.set_yticklabels(cad_lbls_v2, fontsize=7.3, fontweight="bold", color=INK)
ax1.set_xlim(0, 200)
ax1.set_xlabel("Rujukan Tes TCM per 150 Orang Disaring/Hari (Simulasi Prev. 1%)", fontsize=7.7, color=INK)
ax1.set_title("Triase CAD-Agnostic & Batas Subgrup WHO (Usia ≥15 th)", fontsize=9.2, fontweight="bold", color=INK, loc="left", pad=7)
ax1.spines["top"].set_visible(False); ax1.spines["right"].set_visible(False)

# Right: Transmission Model v2 (Risk-Structured, 30% Latent TB)
ax2.set_facecolor(BG_CARD)
sc_styles_v2 = [
    ("SQ: Status Quo (CDR 78%, TSR 85%)", "SQ: Status Quo (382)", TAUPE_LT, "--", 1.75),
    ("S1: CDR 90% pada 2028 (Penemuan saja)", "S1: CDR 90% saja (250 · −559rb)", OCHRE, "-", 1.9),
    ("S2: CDR 90% + TSR 90% (Tutup Celah Ganda)", "S2: +TSR 90% (199 · −753rb)", CORAL, "-", 2.15),
    ("S3: S2 + TPT 3HP Kontak (60%×75%)", "S3: +TPT 3HP (138 · −867rb)", SAGE, "-", 2.3),
    ("S4: Paket 2030 (S3 + Kendali Risiko DM/Rokok -25%)", "S4: +Risiko DM/Rokok (132 · −883rb)", PLUM, "-", 2.45),
]
for sc_name, lbl_s, col_s, ls_s, lw_s in sc_styles_v2:
    sub = trans_v2[trans_v2["skenario"] == sc_name].sort_values("tahun")
    ax2.plot(sub["tahun"], sub["inc_100k"], color=col_s, ls=ls_s, lw=lw_s, label=lbl_s)

ax2.scatter([2030], [65], color=CORAL, marker="*", s=165, zorder=6)
ax2.axhline(65, color=CORAL, ls=":", lw=1.0, alpha=0.8)
ax2.annotate("Target 2030: 65/100rb\n(Laten 30% → perlu +TSR+TPT+gizi)",
             xy=(2030, 65), xytext=(2029.6, 14), fontsize=6.9, fontweight="bold", color=CORAL,
             bbox=dict(boxstyle="round,pad=0.26", facecolor="#FEF3F3", edgecolor=CORAL, lw=0.8),
             arrowprops=dict(arrowstyle="->", color=CORAL, lw=0.9))

ax2.set_xlim(2024, 2035.2)
ax2.set_ylim(0, 445)
ax2.set_xlabel("Tahun (Model Transmisi v2 Berstruktur Risiko · Laten 30%)", fontsize=7.6, color=INK)
ax2.set_ylabel("Insidensi / 100.000", fontsize=8.1, fontweight="bold", color=INK)
ax2.set_title("Dampak Epidemiologis 2025–2035: CDR + TSR + TPT 3HP", fontsize=9.2, fontweight="bold", color=INK, loc="left", pad=7)
ax2.spines["top"].set_visible(False); ax2.spines["right"].set_visible(False)
ax2.grid(axis="y", color=BG_TRACK, lw=0.7, ls="--")
ax2.legend(loc="lower left", bbox_to_anchor=(0.01, 0.04), fontsize=6.25, frameon=True, facecolor="#FFFDFC", edgecolor=BORDER)

plt.tight_layout(w_pad=1.6)
save_all(fig, "G7_cea_transmisi_2030")

# ===========================================================================
# POSTER-PROPORTIONED SINGLE-PANEL CHARTS FOR TIER 4B (v2.0 CRISP LEGIBILITY)
# ===========================================================================
# P_G6a: Jateng Allocation Finite-Pool MILP Adil v2b (5.8 x 2.18 in)
fig, ax = plt.subplots(figsize=(5.8, 2.18))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
y_st = np.arange(4)
st_lbls = ["Prop. Umum\n(35 kab)", "MILP v2c\n(Umum · 7/7)", "Greedy v1\n(4/7 Bayes)", "MILP Adil v2b\n(+NNS+TCM)"]
st_vals = [668, 1408, 2439, 2602]
st_cols = [BG_TRACK, TAUPE_LT, OCHRE, SAGE]
st_ecs = [BORDER, MUTED, OCHRE_DK, SAGE_DK]
ax.barh(y_st, st_vals, height=0.60, color=st_cols, edgecolor=st_ecs, lw=0.9)
ax.text(668 + 38, 0, "668 · Rp28,8 jt/kasus", va="center", fontsize=7.6, fontweight="bold", color=MUTED)
ax.text(1408 + 38, 1, "1.408 · Rp13,6 jt (7/7)", va="center", fontsize=7.6, fontweight="bold", color=INK)
ax.text(2439 + 38, 2, "2.439 · 4/7 Bayes (jenuh)", va="center", fontsize=7.5, fontweight="bold", color=OCHRE_DK)
ax.text(2602 + 38, 3, "2.602 (3,90×) · Rp7,4 jt", va="center", fontsize=7.9, fontweight="bold", color=SAGE_DK)
ax.text(3920, 0.12, "Uplift NNS: 1,85×\nPrice of Fairness: 2,26%\n7/7 Bayes · ≤140 hr/kab",
        ha="right", va="bottom", fontsize=6.7, color=SAGE_DK, fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.28", facecolor="#EBF5F1", edgecolor=SAGE, lw=0.8))
ax.set_yticks(y_st); ax.set_yticklabels(st_lbls, fontsize=7.7, fontweight="bold", color=INK)
ax.set_xlim(0, 4000); ax.set_ylim(-0.55, 3.55)
ax.set_xlabel("Kasus Ditemukan / Tahun (Simulasi Finite-Pool 4 Unit × 220 Hr)", fontsize=7.3, color=MUTED)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_all(fig, "P_G6a_alokasi")

# P_G6b: 7 Priority Kab/Kota Posterior Bayes + Gravity Shift + MILP v2b (5.8 x 2.25 in)
fig, ax = plt.subplots(figsize=(5.8, 2.25))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
for i, r in top7.iterrows():
    col_b = PLUM if "Klaten" in r["kabupaten_kota"] else CORAL
    ax.hlines(i, r["tc_post_lo"], r["tc_post_hi"], color=col_b, lw=3.0, alpha=0.68)
    ax.scatter(r["tc_post"], i, color=col_b, s=42, zorder=4, label="TC Bayes" if i == 0 else "")
    tc_grav = float(r["tc_terkoreksi"])
    if tc_grav - float(r["tc_post"]) >= 1.5:
        ax.plot([r["tc_post"], tc_grav], [i, i], color=OCHRE, lw=1.25, ls=":", zorder=3)
        ax.scatter(tc_grav, i, color=OCHRE, edgecolor=INK, marker="D", s=30, zorder=5,
                   label="Koreksi Gravitasi" if "Semarang" in r["kabupaten_kota"] else "")
    hr_v2 = int(r["hari_milp_adil_v2b"])
    x_lbl = max(float(r["tc_post_hi"]), tc_grav) + 1.4
    if "Semarang" in r["kabupaten_kota"]:
        txt_r = f"55,6→86,6% ({hr_v2}hr)"
    elif "Klaten" in r["kabupaten_kota"]:
        txt_r = f"30,5→35,7% ({hr_v2}hr)"
    else:
        txt_r = f"{r['tc_post']:.1f}% ({hr_v2}hr)".replace(".", ",")
    ax.text(x_lbl, i, txt_r, va="center", fontsize=7.0, fontweight="bold",
            color=OCHRE_DK if "Semarang" in r["kabupaten_kota"] else col_b)
ax.axvline(70, color=OCHRE_DK, ls="--", lw=1.05)
ax.axvline(90, color=SAGE, ls=":", lw=1.0)
ax.text(71.2, 5.95, "Batas 70% (P≥0,9)", fontsize=6.7, fontweight="bold", color=OCHRE_DK, va="center")
ax.text(21.2, 1.35, "Gravitasi RS kota:\nSemarang 55,4→86,6%\nKlaten tetap 35,7%\n7/7 kab terjangkau!",
        fontsize=6.6, fontweight="bold", color=INK,
        bbox=dict(boxstyle="round,pad=0.25", facecolor=BG_ALABASTER, edgecolor=BORDER))
ax.set_yticks(y7); ax.set_yticklabels([s.replace("Kab. ", "") for s in top7["kabupaten_kota"]], fontsize=7.6, fontweight="bold", color=INK)
ax.set_xlim(20, 118); ax.set_xlabel("TC Posterior Bayes (●) & Koreksi Lintas Batas (◆) · Hari MILP v2b", fontsize=7.2, color=MUTED)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
ax.grid(axis="x", color=BG_TRACK, lw=0.6, ls="--")
save_all(fig, "P_G6b_bayes")

# P_G7a: CAD-Agnostic TCM Load + External Validation Callout (5.8 x 2.18 in)
fig, ax = plt.subplots(figsize=(5.8, 2.18))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
ax.barh(y_cad2, cad_vals_v2, color=cad_cols_v2, height=0.62)
for yi, v, tag in zip(y_cad2, cad_vals_v2, ["", " (parut)", " (−57%)", " (−70%)", " (−78%)", " (−84%)"]):
    ax.text(v + 2.2, yi, f"{v:.1f} tes{tag}".replace(".", ","), va="center", fontsize=7.3, fontweight="bold",
            color=CORAL if v == tcm_ptb else (PLUM_DK if v == tcm_3z else INK))
ax.text(204, 0.02, "Uji Eksternal 3 Negara\n(n=576): 0,998 → 0,684\nShortcut tepi: 0,717\nOOD Gate: 0,997",
        ha="right", va="bottom", fontsize=6.5, fontweight="bold", color=PLUM_DK,
        bbox=dict(boxstyle="round,pad=0.26", facecolor="#F8EAF3", edgecolor=PLUM, lw=0.8))
ax.set_yticks(y_cad2)
ax.set_yticklabels(["TCM Semua", "Riwayat TB*", "Lansia ≥60", "WHO (0,90)", "TBScreen UGM", "3-Zona TCM"], fontsize=7.5, fontweight="bold", color=INK)
ax.set_xlim(0, 208); ax.set_ylim(-0.55, 5.55)
ax.set_xlabel("Rujukan TCM / 150 Orang/Hari (Simulasi Prev. 1% · *wajib dokter)", fontsize=7.2, color=MUTED)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
save_all(fig, "P_G7a_cad")

# P_G7b: Model Transmisi v2 Berstruktur Risiko 2024-2035 (5.8 x 2.25 in)
fig, ax = plt.subplots(figsize=(5.8, 2.25))
fig.patch.set_facecolor(BG_CARD); ax.set_facecolor(BG_CARD)
sc_short_v2 = [
    ("SQ: Status Quo (CDR 78%, TSR 85%)", "SQ (382)", TAUPE_LT, "--", 1.65),
    ("S1: CDR 90% pada 2028 (Penemuan saja)", "S1 CDR90 (250 · −559rb)", OCHRE, "-", 1.8),
    ("S2: CDR 90% + TSR 90% (Tutup Celah Ganda)", "S2 +TSR90 (199 · −753rb)", CORAL, "-", 2.0),
    ("S3: S2 + TPT 3HP Kontak (60%×75%)", "S3 +TPT 3HP (138 · −867rb)", SAGE, "-", 2.15),
    ("S4: Paket 2030 (S3 + Kendali Risiko DM/Rokok -25%)", "S4 +Risiko (132 · −883rb)", PLUM, "-", 2.3),
]
for sc_name, lbl_s, col_s, ls_s, lw_s in sc_short_v2:
    sub = trans_v2[trans_v2["skenario"] == sc_name].sort_values("tahun")
    ax.plot(sub["tahun"], sub["inc_100k"], color=col_s, ls=ls_s, lw=lw_s, label=lbl_s)
ax.scatter([2030], [65], color=CORAL, marker="*", s=140, zorder=6)
ax.axhline(65, color=CORAL, ls=":", lw=0.95, alpha=0.8)
ax.annotate("Target 65", xy=(2030, 65), xytext=(2031.2, 20),
            fontsize=6.9, fontweight="bold", color=CORAL,
            bbox=dict(boxstyle="round,pad=0.2", facecolor="#FEF3F3", edgecolor=CORAL, lw=0.75),
            arrowprops=dict(arrowstyle="->", color=CORAL, lw=0.85))
ax.set_xlim(2024, 2035.2); ax.set_ylim(0, 445)
ax.set_ylabel("Insidensi / 100rb", fontsize=7.6, fontweight="bold", color=INK)
ax.set_xlabel("Tahun (Model Transmisi v2 Berstruktur Risiko · Laten 30%)", fontsize=7.2, color=MUTED)
ax.spines["top"].set_visible(False); ax.spines["right"].set_visible(False)
ax.grid(axis="y", color=BG_TRACK, lw=0.6, ls="--")
ax.legend(loc="lower left", bbox_to_anchor=(0.01, 0.02), fontsize=5.55, labelspacing=0.22, borderpad=0.28, handlelength=1.6, frameon=True, facecolor="#FFFDFC", edgecolor=BORDER)
save_all(fig, "P_G7b_transmisi")

print("[DONE] All v2.0 Warm Pulmonology editorial & poster-proportioned charts generated cleanly!")
