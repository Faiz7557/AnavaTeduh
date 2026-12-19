"""
TEMU-TB Precision Data & Vector Illustration Kit (Clinical-Editorial Public Health Palette)
Generates 100% real-data inline SVGs, 38-province GeoJSON choropleth maps with LISA outlines,
WHO 25-year gap charts, 38-province TC strips, Monte Carlo 20k interval plots, IPM-TC paradox
scatters, 100-case care cascades, Jateng mobile X-ray optimization & CAD triage efficiency charts,
custom TEMU-TB logo, SDG 3 & 10 badges, real QR codes, interactive-style dashboard mockups,
and ANAVA #21 SEAQUEST footer bars for all 5 A3 posters (3508x4960 px @ 300 DPI).
"""
from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Dict, List, Tuple

import geopandas as gpd
import numpy as np
import pandas as pd
import qrcode

ROOT = Path(r"C:\Uner\Lomba\Anava UGM\2026")
ANALYSIS = ROOT / "analysis"
PROC = ANALYSIS / "data" / "processed"
OUT_DIR = ANALYSIS / "infografis" / "referensi_5_desain_tb"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Clinical-Editorial Public Health Palette
PAL = {
    "navy": "#0B2538",        # Deep Clinical Navy (primary ink & dark canvas)
    "navy_mid": "#153C56",    # Secondary dark surface
    "teal": "#0D7A84",        # Medical Diagnostic Teal (solution / target met)
    "cyan": "#2FB6B8",        # Active X-Ray Scan Cyan
    "ice": "#B8ECEA",         # Pale Diagnostic Mint
    "crimson": "#C8364A",     # Epidemiological Crimson (missing cases / urgent)
    "crimson_dk": "#8F1D30",  # Extreme double-gap dark crimson
    "rose": "#E37470",        # Warm coral-rose (moderate-high gap)
    "blush": "#FADCE0",       # Soft alert surface
    "amber": "#D9822B",       # Warning amber (retention / remote-poor)
    "amber_lt": "#FCEBD5",    # Soft amber tint
    "steel": "#658DA6",       # Neutral slate-blue baseline
    "muted": "#5E7587",       # Muted captions
    "bg_ice": "#F2F9F9",
    "bg_warm": "#FDF5F6",
    "bg_slate": "#F5F8FA",
    "border": "#CFE0E5",
    "white": "#FFFFFF",
}


def font_face_css() -> str:
    """Embed local Windows user fonts & repo fonts via file:// URIs for exact offline Chrome render."""
    uf = Path(r"C:\Users\Faiz Iqbal\AppData\Local\Microsoft\Windows\Fonts")
    rf_cal = ROOT / "ref-lomba" / "CALIBER-2026" / "penyisihan" / "videos" / "plantpulse-demo" / "assets" / "fonts"
    rf_ife = ROOT / "ref-lomba" / "IFest-2026" / "app" / "assets" / "fonts"
    faces = [
        ("Montserrat", 400, "normal", uf / "Montserrat-Regular.ttf", "truetype"),
        ("Montserrat", 500, "normal", uf / "Montserrat-Medium.ttf", "truetype"),
        ("Montserrat", 600, "normal", uf / "Montserrat-SemiBold.ttf", "truetype"),
        ("Montserrat", 700, "normal", uf / "Montserrat-Bold.ttf", "truetype"),
        ("Montserrat", 800, "normal", uf / "Montserrat-ExtraBold.ttf", "truetype"),
        ("Montserrat", 900, "normal", uf / "Montserrat-Black.ttf", "truetype"),
        ("Poppins", 400, "normal", uf / "Poppins-Regular.ttf", "truetype"),
        ("Poppins", 400, "italic", uf / "Poppins-Italic.ttf", "truetype"),
        ("Poppins", 500, "normal", uf / "Poppins-Medium.ttf", "truetype"),
        ("Poppins", 600, "normal", uf / "Poppins-SemiBold.ttf", "truetype"),
        ("Poppins", 700, "normal", uf / "Poppins-Bold.ttf", "truetype"),
        ("Poppins", 900, "normal", uf / "Poppins-Black.ttf", "truetype"),
        ("Lexend", 400, "normal", uf / "Lexend-Regular.ttf", "truetype"),
        ("Lexend", 700, "normal", uf / "Lexend-Bold.ttf", "truetype"),
        ("Unbounded", 400, "normal", uf / "Unbounded-Regular.ttf", "truetype"),
        ("Unbounded", 700, "normal", uf / "Unbounded-Bold.ttf", "truetype"),
        ("GochiHand", 400, "normal", uf / "GochiHand-Regular.ttf", "truetype"),
        ("Fredoka", 400, "normal", rf_ife / "Fredoka.ttf", "truetype"),
        ("Fredoka", 600, "normal", rf_ife / "Fredoka.ttf", "truetype"),
        ("Fredoka", 700, "normal", rf_ife / "Fredoka.ttf", "truetype"),
        ("PlexMono", 400, "normal", rf_cal / "plex-mono-400.woff2", "woff2"),
        ("PlexMono", 500, "normal", rf_cal / "plex-mono-500.woff2", "woff2"),
        ("PlexMono", 600, "normal", rf_cal / "plex-mono-600.woff2", "woff2"),
    ]
    blocks = []
    for fam, wt, st, fp, fmt in faces:
        if fp.exists():
            blocks.append(
                f"@font-face{{font-family:'{fam}';font-weight:{wt};font-style:{st};src:url('{fp.as_uri()}') format('{fmt}');}}"
            )
    return "\n".join(blocks)


class TBData:
    def __init__(self):
        self.who = pd.read_csv(PROC / "tb_who_idn_2000_2024.csv").sort_values("year").reset_index(drop=True)
        self.df = pd.read_csv(PROC / "tb_provinsi_38_master.csv")
        self.mc = pd.read_csv(PROC / "tb_montecarlo_kasus_hilang_2022.csv")
        self.jt = pd.read_csv(PROC / "tb_jateng_alokasi_rontgen.csv")
        self.cad = pd.read_csv(PROC / "tb_simulasi_triase_cad.csv")
        self.gdf = gpd.read_file(ROOT / "prototype" / "public" / "data" / "indo_38_simple.geojson")
        pcol = "provinsi" if "provinsi" in self.gdf.columns else (
            "PROVINSI" if "PROVINSI" in self.gdf.columns else
            [c for c in self.gdf.columns if "prov" in c.lower() and "kode" not in c.lower()][0]
        )
        self.gdf["provinsi"] = self.gdf[pcol].astype(str).replace({"Daerah Istimewa Yogyakarta": "DI Yogyakarta"})
        self.gdf = self.gdf[["provinsi", "geometry"]].merge(self.df, on="provinsi", how="left")
        self.df_sorted = self.df.sort_values("tc_2025", ascending=True).reset_index(drop=True)
        self.kaya_hilang = self.df[self.df["kaya_tapi_hilang"] == True].sort_values("tc_2025").reset_index(drop=True)


# ---------------------------------------------------------------------------
# BRAND, SDG, QR, AND FOOTER CHROME
# ---------------------------------------------------------------------------
def svg_temutb_logo(size: int = 50) -> str:
    """Custom vector brand mark for TEMU-TB: X-ray scan reticle + stylized lungs + radar pulse."""
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="11" fill="{PAL['navy']}"/>
  <rect x="3" y="3" width="38" height="38" rx="8.5" stroke="{PAL['cyan']}" stroke-opacity="0.45" stroke-width="1.2"/>
  <!-- Corner scan brackets -->
  <path d="M9 14V10.5C9 9.7 9.7 9 10.5 9H14 M30 9H33.5C34.3 9 35 9.7 35 10.5V14 M35 30V33.5C35 34.3 34.3 35 33.5 35H30 M14 35H10.5C9.7 35 9 34.3 9 33.5V30" stroke="{PAL['ice']}" stroke-width="1.8" stroke-linecap="round"/>
  <!-- Trachea + stylized lungs -->
  <path d="M22 11.5V20" stroke="{PAL['ice']}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M20.2 19C16.2 18.6 12.2 21.8 12.2 27.6C12.2 31 14.5 32.5 17.6 31.6C19.6 31 20.5 29.2 20.5 26.8V19.6Z" fill="{PAL['cyan']}" fill-opacity="0.88"/>
  <path d="M23.8 19C27.8 18.6 31.8 21.8 31.8 27.6C31.8 31 29.5 32.5 26.4 31.6C24.4 31 23.5 29.2 23.5 26.8V19.6Z" fill="{PAL['teal']}"/>
  <!-- Detection pinpoint highlight on right lobe -->
  <circle cx="27.5" cy="24.5" r="3.4" fill="{PAL['crimson']}" stroke="#fff" stroke-width="1.4"/>
  <path d="M25.8 24.5H29.2 M27.5 22.8V26.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>
</svg>'''


def svg_sdg_badges_tb(size: int = 44, gap: int = 6) -> str:
    """Crisp custom SVG badges for SDG 3 (Target 3.3 & 3.8) and SDG 10 (Target 10.2)."""
    w = size * 2 + gap
    items = [
        ("3", "KESEHATAN\nSEJAHTERA", "#2E9E5B",
         '<path d="M7 25.5 H13.5 L16.2 18.5 L20.2 30.5 L23.4 22.5 L25.6 25.5 H33" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.5 19 C28.2 17.5 26 18.2 26 20 C26 21.8 29.5 23.8 29.5 23.8 C29.5 23.8 33 21.8 33 20 C33 18.2 30.8 17.5 29.5 19 Z" fill="#fff"/>'),
        ("10", "KURANGI\nKESENJANGAN", "#D6266C",
         '<circle cx="20" cy="25" r="8.2" fill="none" stroke="#fff" stroke-width="1.8"/><line x1="15.5" y1="23.2" x2="24.5" y2="23.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><line x1="15.5" y1="26.8" x2="24.5" y2="26.8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M20 14.2 L22 16.5 H18 Z M20 35.8 L22 33.5 H18 Z" fill="#fff"/>'),
    ]
    out = [f'<svg width="{w}" height="{size}" viewBox="0 0 {w} {size}" xmlns="http://www.w3.org/2000/svg">']
    for i, (num, lbl, col, icon) in enumerate(items):
        x = i * (size + gap)
        lines = lbl.split("\n")
        s = size / 40.0
        out.append(f'<g transform="translate({x},0) scale({s:.4f})">')
        out.append(f'<rect width="40" height="40" rx="6" fill="{col}"/>')
        out.append(f'<text x="3.8" y="12.5" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.0">{num}</text>')
        out.append(f'<text x="17.5" y="7.5" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="3.7">{lines[0]}</text>')
        out.append(f'<text x="17.5" y="12.2" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="3.7">{lines[1]}</text>')
        out.append(icon)
        out.append('</g>')
    out.append('</svg>')
    return "".join(out)


def svg_qr_code(data: str, size: int = 104, fg: str = "#0B2538", bg: str = "#FFFFFF") -> str:
    qr = qrcode.QRCode(version=2, error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=1, border=2)
    qr.add_data(data)
    qr.make(fit=True)
    mat = qr.get_matrix()
    n = len(mat)
    cell = size / n
    rects = [f'<rect width="{size}" height="{size}" rx="8" fill="{bg}"/>']
    for r_i, row in enumerate(mat):
        for c_i, val in enumerate(row):
            if val:
                x = c_i * cell
                y = r_i * cell
                rects.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{cell + 0.12:.2f}" height="{cell + 0.12:.2f}" fill="{fg}"/>')
    return f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">{"".join(rects)}</svg>'


def svg_anava21_footer_tb(width: int = 1754, height: int = 68, team_code: str = "KIS21-TEMUTB") -> str:
    cx = width / 2
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg" style="display:block;">
  <defs>
    <linearGradient id="tbFootGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="{PAL['navy']}"/>
      <stop offset="35%" stop-color="{PAL['teal']}"/>
      <stop offset="65%" stop-color="{PAL['teal']}"/>
      <stop offset="100%" stop-color="{PAL['navy']}"/>
    </linearGradient>
  </defs>
  <rect width="{width}" height="{height}" fill="url(#tbFootGrad)"/>
  <path d="M0 16 Q110 2 220 14 T440 14 T660 14 T880 14 T1100 14 T1320 14 T1540 14 T1754 12 L1754 0 L0 0 Z" fill="{PAL['ice']}" fill-opacity="0.28"/>
  <path d="M0 24 Q140 8 280 22 T560 22 T840 22 T1120 22 T1400 22 T1754 20 L1754 0 L0 0 Z" fill="{PAL['cyan']}" fill-opacity="0.18"/>
  <text x="34" y="34" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="10.2" font-weight="600">Sumber Data: WHO Global TB Programme (2000–2024) · BPS 38 Provinsi (2024–2025) · Profil Kesehatan RI 2023 (data 2022)</text>
  <text x="34" y="51" fill="#D5F2F0" font-family="Poppins,sans-serif" font-size="9.8" font-weight="500">SKI 2023 Dalam Angka · Portal Data &amp; BPS Jawa Tengah 2024 (35 Kab/Kota) · Perpres RI No. 67/2021 · WHO TB Screening Guidelines</text>
  <g transform="translate({cx - 102}, 11)">
    <rect width="204" height="46" rx="23" fill="#FFFFFF" stroke="{PAL['amber']}" stroke-width="2.5"/>
    <circle cx="24" cy="23" r="14" fill="{PAL['navy']}" stroke="{PAL['amber']}" stroke-width="2.1"/>
    <path d="M24 13 L26.8 20.2 L34 23 L26.8 25.8 L24 33 L21.2 25.8 L14 23 L21.2 20.2 Z" fill="{PAL['cyan']}"/>
    <circle cx="24" cy="23" r="3" fill="{PAL['amber']}"/>
    <text x="46" y="21" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="13.5" letter-spacing="0.4">ANAVA #21 · KIS</text>
    <text x="46" y="35.5" fill="{PAL['teal']}" font-family="Poppins,sans-serif" font-weight="700" font-size="9.4" letter-spacing="0.8">SEAQUEST · ATLAS</text>
  </g>
  <rect x="{width - 246}" y="18" width="210" height="32" rx="16" fill="{PAL['navy']}" stroke="{PAL['cyan']}" stroke-width="1.4"/>
  <text x="{width - 141}" y="38.5" text-anchor="middle" fill="#FFFFFF" font-family="PlexMono,monospace" font-weight="600" font-size="12.2">{team_code} · UGM</text>
</svg>'''


# ---------------------------------------------------------------------------
# REAL-DATA PRECISION SVG CHARTS
# ---------------------------------------------------------------------------
def _geom_to_svg_paths(geom, lon_min, lon_max, lat_min, lat_max, w, h, pad=8) -> str:
    def proj(x, y):
        px = pad + (x - lon_min) / (lon_max - lon_min) * (w - 2 * pad)
        py = pad + (lat_max - y) / (lat_max - lat_min) * (h - 2 * pad)
        return f"{px:.1f},{py:.1f}"

    def ring_d(ring):
        coords = list(ring.coords)
        if len(coords) < 3:
            return ""
        pts = [proj(x, y) for x, y in coords]
        return "M" + "L".join(pts) + "Z"

    parts = []
    if geom.geom_type == "Polygon":
        parts.append(ring_d(geom.exterior))
    elif geom.geom_type == "MultiPolygon":
        for poly in geom.geoms:
            parts.append(ring_d(poly.exterior))
    return " ".join(p for p in parts if p)


def _missing_fill(hilang: float) -> str:
    if pd.isna(hilang):
        return "#CBD5E1"
    if hilang >= 45:
        return PAL["crimson_dk"]
    if hilang >= 35:
        return PAL["crimson"]
    if hilang >= 25:
        return PAL["rose"]
    if hilang >= 15:
        return "#85BAC4"
    return PAL["teal"]


def svg_indonesia_tb_map(
    d: TBData,
    width: int = 860,
    height: int = 276,
    theme: str = "light",
    show_callouts: bool = True,
    uid: str = "m1",
) -> str:
    # Always draw inside canonical 860x276 coordinate space so callouts NEVER clip at smaller widths!
    vw, vh = 860, 276
    lon_min, lon_max = 94.8, 141.5
    lat_min, lat_max = -11.4, 6.4
    pad = 8
    stroke_col = "#FFFFFF" if theme == "light" else "#0F2F45"
    lisa_col = PAL["navy"] if theme == "light" else PAL["ice"]
    text_col = PAL["navy"] if theme == "light" else "#F1FAFC"
    card_bg = "rgba(255,255,255,0.95)" if theme == "light" else "rgba(11,37,56,0.92)"

    def xy(lon, lat):
        px = pad + (lon - lon_min) / (lon_max - lon_min) * (vw - 2 * pad)
        py = pad + (lat_max - lat) / (lat_max - lat_min) * (vh - 2 * pad)
        return px, py

    paths = []
    lisa_paths = []
    for _, row in d.gdf.iterrows():
        dp = _geom_to_svg_paths(row.geometry, lon_min, lon_max, lat_min, lat_max, vw, vh, pad)
        if not dp:
            continue
        fill = _missing_fill(row["hilang_pct_2025"])
        paths.append(f'<path d="{dp}" fill="{fill}" stroke="{stroke_col}" stroke-width="0.65"/>')
        if bool(row["lisa_fdr"]):
            lisa_paths.append(f'<path d="{dp}" fill="none" stroke="{lisa_col}" stroke-width="1.8" stroke-linejoin="round"/>')

    eq_y = xy(100, 0)[1]
    callouts = ""
    if show_callouts:
        pts = [
            (104.45, 0.92, 168, 10, 174, 38, "Kepulauan Riau (Kaya-Hilang)", "IPM 80,5 · TC 50% (50% hilang)", PAL["crimson"]),
            (117.15, -0.50, 444, 10, 170, 38, "Kalimantan Timur", "IPM 79,4 · TC 52% (48% hilang)", PAL["crimson_dk"] if theme == "light" else PAL["rose"]),
            (110.42, -7.25, 18, 224, 210, 40, "Klaster LISA Jawa (TC 88,5%)", "Jateng Klaten 30% · Solo Raya 70%", PAL["teal"] if theme == "light" else PAL["cyan"]),
            (138.94, -4.10, 616, 224, 232, 40, "Papua Pegunungan (Dua Celah)", "TC 41% · TSR 56% · 23/100 sembuh", PAL["crimson_dk"] if theme == "light" else PAL["rose"]),
        ]
        c_el = []
        for lon, lat, bx, by, bw, bh, t1, t2, acc in pts:
            tx, ty = xy(lon, lat)
            lx = bx + bw / 2 if abs(tx - (bx + bw / 2)) < bw else (bx + bw if tx > bx + bw else bx)
            ly = by + bh if ty > by + bh else by
            c_el.append(
                f'<line x1="{tx:.1f}" y1="{ty:.1f}" x2="{lx:.1f}" y2="{ly:.1f}" stroke="{acc}" stroke-width="1.4" stroke-dasharray="3,2"/>'
                f'<circle cx="{tx:.1f}" cy="{ty:.1f}" r="3.6" fill="{acc}" stroke="#fff" stroke-width="1.2"/>'
                f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="6" fill="{card_bg}" stroke="{acc}" stroke-width="1.4"/>'
                f'<text x="{bx+8}" y="{by+15}" fill="{acc}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.0">{t1}</text>'
                f'<text x="{bx+8}" y="{by+29}" fill="{text_col}" font-family="Poppins,sans-serif" font-weight="600" font-size="8.3">{t2}</text>'
            )
        callouts = "".join(c_el)

    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {vw} {vh}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
  <line x1="8" y1="{eq_y:.1f}" x2="{vw-8}" y2="{eq_y:.1f}" stroke="{PAL['steel']}" stroke-opacity="0.28" stroke-width="0.9" stroke-dasharray="4,4"/>
  <text x="12" y="{eq_y-4:.1f}" fill="{PAL['muted']}" font-family="PlexMono,monospace" font-size="7.4" opacity="0.75">0° KHATULISTIWA</text>
  {"".join(paths)}
  {"".join(lisa_paths)}
  {callouts}
</svg>'''


def svg_who_25yr_gap(d: TBData, width: int = 560, height: int = 195, theme: str = "light", uid: str = "w1") -> str:
    w, h = width, height
    ml, mr, mt, mb = 38, 108, 22, 24
    pw, ph = w - ml - mr, h - mt - mb
    yrs = d.who["year"].values
    inc = d.who["e_inc_num"].values / 1e3
    lo = d.who["e_inc_num_lo"].values / 1e3
    hi = d.who["e_inc_num_hi"].values / 1e3
    nt = d.who["c_newinc"].values / 1e3
    ymax = 1320.0

    def sx(yr):
        return ml + (yr - 2000) / 24.0 * pw

    def sy(v):
        return mt + (1.0 - v / ymax) * ph

    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]
    grid = "#DCE6EC" if theme == "light" else "rgba(255,255,255,0.12)"
    cov_bg = "#EBF0F5" if theme == "light" else "rgba(255,255,255,0.08)"

    ci_pts = " ".join(f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs, hi)) + " " + " ".join(
        f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs[::-1], lo[::-1])
    )
    gap_pts = " ".join(f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs, inc)) + " " + " ".join(
        f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs[::-1], nt[::-1])
    )
    inc_line = " ".join(f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs, inc))
    nt_line = " ".join(f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs, nt))

    grids = []
    for gv in [0, 400, 800, 1200]:
        gy = sy(gv)
        grids.append(f'<line x1="{ml}" y1="{gy:.1f}" x2="{ml+pw}" y2="{gy:.1f}" stroke="{grid}" stroke-width="0.8" stroke-dasharray="3,3"/>')
        grids.append(f'<text x="{ml-5}" y="{gy+3:.1f}" text-anchor="end" fill="{sub}" font-family="PlexMono,monospace" font-size="7.8">{gv}k</text>')

    x_ticks = []
    for yr in [2000, 2005, 2010, 2015, 2020, 2024]:
        gx = sx(yr)
        x_ticks.append(f'<text x="{gx:.1f}" y="{h-7}" text-anchor="middle" fill="{sub}" font-family="PlexMono,monospace" font-size="7.8">{yr}</text>')

    x20, x21 = sx(2019.6), sx(2021.3)
    x24 = sx(2024)
    y_inc24, y_nt24 = sy(1080), sy(839.018)
    y_mid = (y_inc24 + y_nt24) / 2

    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <rect x="{x20:.1f}" y="{mt}" width="{x21-x20:.1f}" height="{ph}" fill="{cov_bg}"/>
  <text x="{(x20+x21)/2:.1f}" y="{mt+ph-6:.1f}" text-anchor="middle" fill="{sub}" font-family="Poppins,sans-serif" font-size="6.8" font-weight="700">COVID</text>
  {"".join(grids)}
  <polygon points="{ci_pts}" fill="{PAL['crimson']}" fill-opacity="0.14"/>
  <polygon points="{gap_pts}" fill="{PAL['crimson']}" fill-opacity="0.24"/>
  <polyline points="{inc_line}" fill="none" stroke="{PAL['crimson']}" stroke-width="2.4" stroke-linejoin="round"/>
  <polyline points="{nt_line}" fill="none" stroke="{PAL['teal'] if theme=='light' else PAL['cyan']}" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="{x24:.1f}" cy="{y_inc24:.1f}" r="3.8" fill="{PAL['crimson']}" stroke="#fff" stroke-width="1.2"/>
  <circle cx="{x24:.1f}" cy="{y_nt24:.1f}" r="3.8" fill="{PAL['teal'] if theme=='light' else PAL['cyan']}" stroke="#fff" stroke-width="1.2"/>
  <line x1="{x24+6:.1f}" y1="{y_inc24:.1f}" x2="{x24+6:.1f}" y2="{y_nt24:.1f}" stroke="{ink}" stroke-width="1.4"/>
  <text x="{x24+11:.1f}" y="{y_inc24+3:.1f}" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">1,08 jt estimasi</text>
  <text x="{x24+11:.1f}" y="{y_mid+3:.1f}" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="900" font-size="8.8">±241 rb hilang</text>
  <text x="{x24+11:.1f}" y="{y_nt24+5:.1f}" fill="{PAL['teal'] if theme=='light' else PAL['cyan']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">839 rb tercatat</text>
  <!-- Top compact legend -->
  <rect x="{ml}" y="4" width="10" height="4" rx="2" fill="{PAL['crimson']}"/>
  <text x="{ml+14}" y="9" fill="{ink}" font-family="Poppins,sans-serif" font-size="7.6" font-weight="600">Estimasi WHO (+interval)</text>
  <rect x="{ml+134}" y="4" width="10" height="4" rx="2" fill="{PAL['teal'] if theme=='light' else PAL['cyan']}"/>
  <text x="{ml+148}" y="9" fill="{ink}" font-family="Poppins,sans-serif" font-size="7.6" font-weight="600">Kasus Ternotifikasi</text>
  <rect x="{ml+246}" y="3" width="10" height="7" rx="1.5" fill="{PAL['crimson']}" fill-opacity="0.28"/>
  <text x="{ml+260}" y="9" fill="{ink}" font-family="Poppins,sans-serif" font-size="7.6" font-weight="600">Celah Hilang (3,8 jt 2015–2024)</text>
  {"".join(x_ticks)}
</svg>'''


def svg_tc_38prov_strip(d: TBData, width: int = 560, height: int = 160, theme: str = "light") -> str:
    w, h = width, height
    ml, mr, mt, mb = 28, 12, 34, 20
    pw, ph = w - ml - mr, h - mt - mb
    df_s = d.df_sorted
    n = len(df_s)
    bw = pw / n
    ymax = 126.0
    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]

    def sy(v):
        return mt + (1.0 - v / ymax) * ph

    bars = []
    for i, r in df_s.iterrows():
        v = float(r["tc_2025"])
        bx = ml + i * bw + 1.1
        by = sy(v)
        bh = mt + ph - by
        if v >= 90:
            col = PAL["teal"] if theme == "light" else PAL["cyan"]
        elif v < 60:
            col = PAL["crimson"]
        elif v < 75:
            col = PAL["amber"]
        else:
            col = PAL["steel"]
        bars.append(f'<rect x="{bx:.1f}" y="{by:.1f}" width="{max(bw-2.2,2.5):.1f}" height="{bh:.1f}" rx="1.8" fill="{col}"/>')

    y90, y79 = sy(90), sy(79)
    x_banten = ml + bw * 37.5

    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <text x="{ml}" y="11" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.0">Target 90%: Hanya 2/38 provinsi lolos (Jabar 97%, Banten 112%)</text>
  <text x="{ml}" y="23" fill="{PAL['crimson']}" font-family="Poppins,sans-serif" font-weight="700" font-size="7.4">Terbawah: Papua Peg. 41% · Bengkulu 48% · Kepri 50% · Kaltim 52%</text>
  <text x="{w-mr}" y="23" text-anchor="end" fill="{sub}" font-family="Poppins,sans-serif" font-weight="700" font-size="7.4">Nasional 79%</text>
  <line x1="{ml}" y1="{y90:.1f}" x2="{w-mr}" y2="{y90:.1f}" stroke="{ink}" stroke-width="1.15" stroke-dasharray="4,3"/>
  <line x1="{ml}" y1="{y79:.1f}" x2="{w-mr}" y2="{y79:.1f}" stroke="{sub}" stroke-width="0.9" stroke-dasharray="2,2"/>
  {"".join(bars)}
  <text x="{x_banten:.1f}" y="{sy(112)-4:.1f}" text-anchor="end" fill="{PAL['teal'] if theme=='light' else PAL['cyan']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.6">112%</text>
  <text x="{ml-4}" y="{y90+3:.1f}" text-anchor="end" fill="{sub}" font-family="PlexMono,monospace" font-size="7.2">90</text>
  <text x="{ml-4}" y="{sy(50)+3:.1f}" text-anchor="end" fill="{sub}" font-family="PlexMono,monospace" font-size="7.2">50</text>
  <text x="{ml}" y="{h-5}" fill="{sub}" font-family="Poppins,sans-serif" font-size="7.4">38 Provinsi (TC 2025 terendah → tertinggi · Stabilitas peringkat 2024–2025: ρ = 0,95)</text>
</svg>'''


def svg_paradox_scatter(d: TBData, width: int = 440, height: int = 215, theme: str = "light") -> str:
    w, h = width, height
    ml, mr, mt, mb = 36, 16, 20, 26
    pw, ph = w - ml - mr, h - mt - mb
    xmin, xmax = 53.5, 87.2
    ymin, ymax = 32.0, 118.0
    med_ipm = float(d.df["ipm"].median())
    med_tc = float(d.df["tc_2025"].median())

    def sx(v):
        return ml + (v - xmin) / (xmax - xmin) * pw

    def sy(v):
        return mt + (1.0 - (v - ymin) / (ymax - ymin)) * ph

    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]
    box_bg = "#FCECEE" if theme == "light" else "rgba(200,54,74,0.20)"
    pill_bg = "#F1F5F9" if theme == "light" else "rgba(255,255,255,0.10)"

    qx, qy = sx(med_ipm), sy(med_tc)
    circles = []
    for _, r in d.df.iterrows():
        cx, cy = sx(r["ipm"]), sy(r["tc_2025"])
        rad = float(np.clip(math.sqrt(r["pop_2025_ribu"]) / 16.5, 3.3, 11.2))
        if r["provinsi"] == "Papua Pegunungan":
            fill, st = PAL["crimson_dk"], "#FFFFFF"
        elif bool(r["kaya_tapi_hilang"]):
            fill, st = PAL["crimson"], ink
        elif r["tc_2025"] >= 90:
            fill, st = (PAL["teal"] if theme == "light" else PAL["cyan"]), ink
        else:
            fill, st = PAL["steel"], "none"
        circles.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{rad:.1f}" fill="{fill}" fill-opacity="0.86" stroke="{st}" stroke-width="1.0"/>')

    # Clean key labels (zero overlap)
    labels = []
    specs = [
        ("Papua Pegunungan", 8, 3, "start", "Papua Peg. (41%)", PAL["crimson_dk"] if theme == "light" else PAL["rose"]),
        ("Kepulauan Riau", -4, 13, "end", "Kepri (50%)", PAL["crimson"] if theme == "light" else PAL["blush"]),
        ("Kalimantan Timur", 7, -3, "start", "Kaltim (52%)", PAL["crimson"] if theme == "light" else PAL["blush"]),
        ("Banten", 8, 3, "start", "Banten (112%)", PAL["teal"] if theme == "light" else PAL["cyan"]),
        ("Jawa Barat", -13, 3, "end", "Jabar (97%)", PAL["teal"] if theme == "light" else PAL["cyan"]),
    ]
    for pname, dx, dy, anc, txt, col in specs:
        r = d.df[d.df["provinsi"] == pname].iloc[0]
        tx, ty = sx(r["ipm"]) + dx, sy(r["tc_2025"]) + dy
        labels.append(f'<text x="{tx:.1f}" y="{ty:.1f}" text-anchor="{anc}" fill="{col}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.6">{txt}</text>')

    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <rect x="{qx:.1f}" y="{qy:.1f}" width="{ml+pw-qx:.1f}" height="{mt+ph-qy:.1f}" fill="{box_bg}"/>
  <line x1="{qx:.1f}" y1="{mt}" x2="{qx:.1f}" y2="{mt+ph}" stroke="{sub}" stroke-dasharray="3,3" stroke-width="0.9"/>
  <line x1="{ml}" y1="{qy:.1f}" x2="{ml+pw}" y2="{qy:.1f}" stroke="{sub}" stroke-dasharray="3,3" stroke-width="0.9"/>
  <line x1="{ml}" y1="{sy(90):.1f}" x2="{ml+pw}" y2="{sy(90):.1f}" stroke="{PAL['teal'] if theme=='light' else PAL['cyan']}" stroke-dasharray="2,2" stroke-width="1.0"/>
  <text x="{ml+4}" y="{sy(90)-3:.1f}" fill="{PAL['teal'] if theme=='light' else PAL['cyan']}" font-family="Poppins,sans-serif" font-weight="700" font-size="7.2">Target 90%</text>
  <text x="{ml+pw-4}" y="{mt+ph-5}" text-anchor="end" fill="{PAL['crimson'] if theme=='light' else PAL['blush']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">9 PROVINSI KAYA TAPI HILANG</text>
  <rect x="{ml+4}" y="{mt+2}" width="146" height="27" rx="5" fill="{pill_bg}" stroke="{PAL['border']}" stroke-opacity="0.5"/>
  <text x="{ml+10}" y="{mt+13}" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.0">ρ(IPM, TC) = −0,03</text>
  <text x="{ml+10}" y="{mt+24}" fill="{sub}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.2">ρ(Kemiskinan, TC) = −0,11</text>
  {"".join(circles)}
  {"".join(labels)}
  <line x1="{ml}" y1="{mt+ph}" x2="{ml+pw}" y2="{mt+ph}" stroke="{sub}" stroke-width="0.9"/>
  <line x1="{ml}" y1="{mt}" x2="{ml}" y2="{mt+ph}" stroke="{sub}" stroke-width="0.9"/>
  <text x="{ml+pw/2}" y="{h-5}" text-anchor="middle" fill="{sub}" font-family="Poppins,sans-serif" font-size="7.6">Indeks Pembangunan Manusia (IPM 2025) · Ukuran = Penduduk</text>
  <text x="{ml-5}" y="{sy(40)+3:.1f}" text-anchor="end" fill="{sub}" font-family="PlexMono,monospace" font-size="7.2">40%</text>
  <text x="{ml-5}" y="{sy(75)+3:.1f}" text-anchor="end" fill="{sub}" font-family="PlexMono,monospace" font-size="7.2">75%</text>
  <text x="{ml-5}" y="{sy(110)+3:.1f}" text-anchor="end" fill="{sub}" font-family="PlexMono,monospace" font-size="7.2">110%</text>
</svg>'''


def svg_montecarlo_top6(d: TBData, width: int = 400, height: int = 165, theme: str = "light") -> str:
    w, h = width, height
    ml, mr, mt, mb = 88, 76, 18, 22
    pw, ph = w - ml - mr, h - mt - mb
    mc6 = d.mc.head(6).reset_index(drop=True)
    xmax = 112.0
    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]

    def sx(v):
        return ml + (v / xmax) * pw

    rows = []
    rh = ph / 6.0
    for i, r in mc6.iterrows():
        cy = mt + i * rh + rh / 2
        hi_col = PAL["crimson"] if r["p_top5"] >= 0.8 else PAL["steel"]
        x_lo, x_hi = sx(r["hilang_p5"]/1e3), sx(r["hilang_p95"]/1e3)
        x_med, x_kem = sx(r["hilang_med"]/1e3), sx(r["hilang_kemenkes_2022"]/1e3)
        p_lbl = f"P={r['p_top5']*100:.0f}% · rk {int(r['rank_p5'])}–{int(r['rank_p95'])}"
        name = r["provinsi"].replace("Sumatera ", "Sum. ")
        rows.append(
            f'<text x="{ml-6}" y="{cy+3:.1f}" text-anchor="end" fill="{ink}" font-family="Poppins,sans-serif" font-weight="{"700" if r["p_top5"]>=0.8 else "500"}" font-size="8.0">{name}</text>'
            f'<line x1="{x_lo:.1f}" y1="{cy:.1f}" x2="{x_hi:.1f}" y2="{cy:.1f}" stroke="{hi_col}" stroke-width="3.6" stroke-opacity="0.65" stroke-linecap="round"/>'
            f'<circle cx="{x_med:.1f}" cy="{cy:.1f}" r="4.0" fill="{hi_col}"/>'
            f'<polygon points="{x_kem:.1f},{cy-4:.1f} {x_kem+4:.1f},{cy:.1f} {x_kem:.1f},{cy+4:.1f} {x_kem-4:.1f},{cy:.1f}" fill="{ink}"/>'
            f'<text x="{x_hi+5:.1f}" y="{cy+3:.1f}" fill="{ink if r["p_top5"]>=0.8 else sub}" font-family="PlexMono,monospace" font-weight="{"700" if r["p_top5"]>=0.8 else "500"}" font-size="7.2">{p_lbl}</text>'
        )

    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="{ml+4}" cy="8" r="3.2" fill="{PAL['crimson']}"/>
  <text x="{ml+11}" y="11" fill="{sub}" font-family="Poppins,sans-serif" font-size="7.2">Median + P5–P95 (20.000 skenario)</text>
  <polygon points="{ml+162},4 {ml+166},8 {ml+162},12 {ml+158},8" fill="{ink}"/>
  <text x="{ml+170}" y="11" fill="{sub}" font-family="Poppins,sans-serif" font-size="7.2">Kemenkes 2022</text>
  {"".join(rows)}
  <line x1="{ml}" y1="{mt+ph}" x2="{ml+pw}" y2="{mt+ph}" stroke="{sub}" stroke-width="0.8"/>
  <text x="{ml+pw/2}" y="{h-5}" text-anchor="middle" fill="{sub}" font-family="Poppins,sans-serif" font-size="7.2">Estimasi Kasus Hilang Absolut (Ribu · Uji Ketahanan Penyebut 2022)</text>
</svg>'''


def svg_cascade_3regions(width: int = 410, height: int = 148, theme: str = "light") -> str:
    w, h = width, height
    ml, mr, mt = 104, 72, 18
    pw = w - ml - mr
    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]
    track = "#E4ECF1" if theme == "light" else "rgba(255,255,255,0.12)"

    items = [
        ("Nasional (38 Prov)", 79, 67, PAL["teal"] if theme == "light" else PAL["cyan"]),
        ("Kepri (Kaya-Hilang)", 50, 41, PAL["amber"]),
        ("Papua Peg. (2 Celah)", 41, 23, PAL["crimson"]),
    ]
    rows = []
    for i, (lbl, found, cured, col) in enumerate(items):
        y0 = mt + i * 42
        w_f = found / 100.0 * pw
        w_c = cured / 100.0 * pw
        rows.append(
            f'<text x="{ml-8}" y="{y0+14}" text-anchor="end" fill="{ink}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.2">{lbl}</text>'
            f'<rect x="{ml}" y="{y0+2}" width="{pw}" height="10" rx="3" fill="{track}"/>'
            f'<rect x="{ml}" y="{y0+2}" width="{w_f:.1f}" height="10" rx="3" fill="{PAL["amber"]}"/>'
            f'<text x="{ml+w_f+5:.1f}" y="{y0+10}" fill="{PAL["amber"]}" font-family="PlexMono,monospace" font-weight="700" font-size="7.8">{found} ditemukan</text>'
            f'<rect x="{ml}" y="{y0+15}" width="{pw}" height="11" rx="3" fill="{track}"/>'
            f'<rect x="{ml}" y="{y0+15}" width="{w_c:.1f}" height="11" rx="3" fill="{col}"/>'
            f'<text x="{ml+w_c+5:.1f}" y="{y0+23.5}" fill="{col}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.2">{cured}/100 sembuh</text>'
        )

    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <text x="{ml}" y="11" fill="{sub}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.4">Dari 100 kasus TB estimasi (BPS 2025 · ρ TC–TSR = +0,02)</text>
  {"".join(rows)}
</svg>'''


def svg_jateng_optimization(width: int = 380, height: int = 152, theme: str = "light") -> str:
    w, h = width, height
    ml, mr, mt = 112, 62, 22
    pw = w - ml - mr
    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]
    track = "#E4ECF1" if theme == "light" else "rgba(255,255,255,0.12)"
    vmax = 1280.0

    items = [
        ("Optimal TEMU-Rute", 1198, PAL["teal"] if theme == "light" else PAL["cyan"], "1.198 (+139%)"),
        ("Proporsional Penduduk", 502, PAL["steel"], "502 kasus"),
        ("Alokasi Rata", 456, "#9FB5C4", "456 kasus"),
    ]
    rows = []
    for i, (lbl, val, col, tag) in enumerate(items):
        y0 = mt + i * 36
        bw = val / vmax * pw
        rows.append(
            f'<text x="{ml-8}" y="{y0+15}" text-anchor="end" fill="{ink}" font-family="Poppins,sans-serif" font-weight="{"700" if i==0 else "500"}" font-size="8.4">{lbl}</text>'
            f'<rect x="{ml}" y="{y0+4}" width="{pw}" height="18" rx="4" fill="{track}"/>'
            f'<rect x="{ml}" y="{y0+4}" width="{bw:.1f}" height="18" rx="4" fill="{col}"/>'
            f'<text x="{ml+bw+6:.1f}" y="{y0+16}" fill="{col if i==0 else ink}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.4">{tag}</text>'
        )
    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <text x="{ml}" y="13" fill="{sub}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.5">Simulasi 4 unit × 220 hr Jateng (median 500 skenario: 2,36×)</text>
  {"".join(rows)}
  <text x="{ml}" y="{h-6}" fill="{sub}" font-family="Poppins,sans-serif" font-size="7.3">Prioritas: Klaten 377 hr · Wonogiri 216 hr · Boyolali 165 hr · Banjarnegara 122 hr</text>
</svg>'''


def svg_cad_efficiency(width: int = 380, height: int = 152, theme: str = "light") -> str:
    w, h = width, height
    ml, mr, mt = 122, 68, 22
    pw = w - ml - mr
    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    sub = PAL["muted"] if theme == "light" else PAL["ice"]
    track = "#E4ECF1" if theme == "light" else "rgba(255,255,255,0.12)"
    vmax = 125.0

    items = [
        ("TCM Semua (tanpa triase)", 117.6, PAL["crimson"], "117,6 tes"),
        ("Gejala → TCM", 60.2, PAL["amber"], "60,2 tes"),
        ("Rontgen+CAD (sens 90%)", 39.7, PAL["teal"] if theme == "light" else PAL["cyan"], "39,7 tes (3×)"),
        ("Rontgen Manusia → TCM", 28.0, PAL["steel"], "28,0 tes"),
        ("Rontgen+CAD (sens 80%)", 25.3, "#0A5A63" if theme == "light" else PAL["ice"], "25,3 tes (4,6×)"),
    ]
    rows = []
    for i, (lbl, val, col, tag) in enumerate(items):
        y0 = mt + i * 24
        bw = val / vmax * pw
        rows.append(
            f'<text x="{ml-7}" y="{y0+12}" text-anchor="end" fill="{ink}" font-family="Poppins,sans-serif" font-weight="{"700" if i in (0,2,4) else "500"}" font-size="7.8">{lbl}</text>'
            f'<rect x="{ml}" y="{y0+3}" width="{pw}" height="12" rx="3" fill="{track}"/>'
            f'<rect x="{ml}" y="{y0+3}" width="{bw:.1f}" height="12" rx="3" fill="{col}"/>'
            f'<text x="{ml+bw+5:.1f}" y="{y0+12}" fill="{col if i in (0,2) else ink}" font-family="PlexMono,monospace" font-weight="700" font-size="7.6">{tag}</text>'
        )
    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <text x="{ml}" y="13" fill="{sub}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.4">Tes TCM per 1 kasus terkonfirmasi (simulasi ilustratif prev. 1%)</text>
  {"".join(rows)}
</svg>'''


def svg_concentration_theil_bars(width: int = 430, height: int = 68, theme: str = "light") -> str:
    ink = PAL["navy"] if theme == "light" else "#F0FAFB"
    track = "#E4ECF1" if theme == "light" else "rgba(255,255,255,0.14)"
    bw = 195
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="6" width="{bw}" height="22" rx="5" fill="{track}"/>
  <rect x="0" y="6" width="{bw*0.471:.1f}" height="22" rx="5" fill="{PAL['crimson']}"/>
  <text x="{bw*0.235:.1f}" y="20.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="10">47%</text>
  <text x="{bw+10}" y="16" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.0">16 dari 34 Provinsi (2022)</text>
  <text x="{bw+10}" y="27" fill="{PAL['muted'] if theme=='light' else PAL['ice']}" font-family="Poppins,sans-serif" font-size="8.0">Menampung 80% kasus hilang nasional</text>

  <rect x="0" y="38" width="{bw}" height="22" rx="5" fill="{track}"/>
  <rect x="0" y="38" width="{bw*0.459:.1f}" height="22" rx="5" fill="{PAL['teal'] if theme=='light' else PAL['cyan']}"/>
  <text x="{bw*0.23:.1f}" y="52.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="10">46%</text>
  <text x="{bw+10}" y="48" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.0">Ketimpangan Antar-3 Wilayah</text>
  <text x="{bw+10}" y="59" fill="{PAL['muted'] if theme=='light' else PAL['ice']}" font-family="Poppins,sans-serif" font-size="8.0">Theil T (Jawa 88,5% vs Luar Jawa 68%)</text>
</svg>'''


def svg_donut(
    pct: float,
    color: str,
    size: int = 86,
    center_txt: str = "",
    sub_txt: str = "",
    track: str = "#E4ECF1",
    text_col: str = "#0B2538",
    stroke_w: int = 10,
) -> str:
    r = (size - stroke_w) / 2.0
    c = 2 * math.pi * r
    dash = c * (pct / 100.0)
    cx = cy = size / 2.0
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{track}" stroke-width="{stroke_w}"/>
  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{color}" stroke-width="{stroke_w}" stroke-dasharray="{dash:.2f} {c:.2f}" stroke-linecap="round" transform="rotate(-90 {cx:.1f} {cy:.1f})"/>
  <text x="{cx:.1f}" y="{cy + (2 if not sub_txt else -1):.1f}" text-anchor="middle" dominant-baseline="central" fill="{text_col}" font-family="Montserrat,sans-serif" font-weight="900" font-size="{size*0.24:.1f}">{center_txt or f'{pct:.0f}%'}</text>
  {f'<text x="{cx:.1f}" y="{cy + size*0.18:.1f}" text-anchor="middle" fill="{color}" font-family="Poppins,sans-serif" font-weight="700" font-size="{size*0.115:.1f}">{sub_txt}</text>' if sub_txt else ''}
</svg>'''


def svg_cluster_ring(size: int = 148) -> str:
    """Compact 38-province 4-cluster K-Means composition donut."""
    cx = cy = size / 2.0
    r = size * 0.36
    sw = size * 0.17
    c = 2 * math.pi * r
    segs = [
        (25 / 38.0, PAL["crimson"]),
        (7 / 38.0, PAL["teal"]),
        (5 / 38.0, PAL["amber"]),
        (1 / 38.0, PAL["crimson_dk"]),
    ]
    arcs = []
    acc = 0.0
    for frac, col in segs:
        ln = max(c * frac - 2.0, 3.0)
        arcs.append(
            f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{col}" stroke-width="{sw:.1f}" '
            f'stroke-dasharray="{ln:.2f} {c:.2f}" stroke-dashoffset="{-acc:.2f}" transform="rotate(-90 {cx:.1f} {cy:.1f})"/>'
        )
        acc += c * frac
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">
  {"".join(arcs)}
  <text x="{cx:.1f}" y="{cy-5:.1f}" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="24">38</text>
  <text x="{cx:.1f}" y="{cy+13:.1f}" text-anchor="middle" fill="{PAL['muted']}" font-family="Montserrat,sans-serif" font-weight="700" font-size="8.5" letter-spacing="0.8">PROVINSI</text>
</svg>'''


# ---------------------------------------------------------------------------
# CUSTOM EDITORIAL ILLUSTRATIONS & DASHBOARD MOCKUPS
# ---------------------------------------------------------------------------
def svg_hero_crowd_xray(width: int = 340, height: int = 165) -> str:
    """Visual storytelling illustration: 4/5 found citizens vs 1/5 transparent missing silhouettes scanned by X-ray beam."""
    figs = []
    # 10 stylized human figures in 2 rows: 8 solid (found) + 2 ghost silhouettes with '?' (missing)
    coords = [
        (36, 48, True), (76, 48, True), (116, 48, True), (156, 48, False), (196, 48, True),
        (56, 108, True), (96, 108, True), (136, 108, True), (176, 108, True), (216, 108, False),
    ]
    for fx, fy, found in coords:
        if found:
            figs.append(
                f'<circle cx="{fx}" cy="{fy-14}" r="8.5" fill="{PAL["teal"]}"/>'
                f'<path d="M{fx-11} {fy+18} V{fy-1} C{fx-11} {fy-6} {fx+11} {fy-6} {fx+11} {fy-1} V{fy+18} Z" fill="{PAL["navy_mid"]}"/>'
            )
        else:
            figs.append(
                f'<circle cx="{fx}" cy="{fy-14}" r="8.5" fill="{PAL["crimson"]}" fill-opacity="0.22" stroke="{PAL["crimson"]}" stroke-width="1.6" stroke-dasharray="3,2"/>'
                f'<path d="M{fx-11} {fy+18} V{fy-1} C{fx-11} {fy-6} {fx+11} {fy-6} {fx+11} {fy-1} V{fy+18} Z" fill="{PAL["crimson"]}" fill-opacity="0.16" stroke="{PAL["crimson"]}" stroke-width="1.6" stroke-dasharray="3,2"/>'
                f'<text x="{fx}" y="{fy+9}" text-anchor="middle" fill="{PAL["crimson"]}" font-family="Montserrat,sans-serif" font-weight="900" font-size="13">?</text>'
            )
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 340 165" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="xrayBeam" x1="1" y1="0.5" x2="0" y2="0.5">
      <stop offset="0%" stop-color="{PAL['cyan']}" stop-opacity="0.52"/>
      <stop offset="100%" stop-color="{PAL['cyan']}" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <rect width="340" height="165" rx="14" fill="#F2F9FA" stroke="{PAL['border']}" stroke-width="1.2"/>
  <!-- Diagnostic scan beam coming from mobile X-ray icon on right -->
  <polygon points="274,78 130,18 130,148" fill="url(#xrayBeam)"/>
  {"".join(figs)}
  <!-- Mobile X-ray scanner badge on right -->
  <rect x="252" y="42" width="76" height="82" rx="10" fill="{PAL['navy']}" stroke="{PAL['cyan']}" stroke-width="1.6"/>
  <rect x="262" y="52" width="56" height="36" rx="5" fill="#10364D" stroke="{PAL['ice']}" stroke-width="1"/>
  <path d="M290 56V67 M286 64C280 64 277 69 277 77C277 82 281 84 286 82Z M294 64C300 64 303 69 303 77C303 82 299 84 294 82Z" fill="{PAL['cyan']}" stroke="{PAL['ice']}" stroke-width="0.9"/>
  <circle cx="297" cy="72" r="3" fill="{PAL['crimson']}"/>
  <text x="290" y="102" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">TRIASE CAD</text>
  <text x="290" y="114" text-anchor="middle" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="6.8">Rontgen Keliling</text>
  <!-- Bottom micro legend -->
  <circle cx="26" cy="149" r="4" fill="{PAL['teal']}"/>
  <text x="34" y="152" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.6">4/5 Tercatat (79%)</text>
  <circle cx="132" cy="149" r="4" fill="{PAL['crimson']}" fill-opacity="0.3" stroke="{PAL['crimson']}" stroke-width="1.2" stroke-dasharray="2,1"/>
  <text x="140" y="152" fill="{PAL['crimson']}" font-family="Poppins,sans-serif" font-weight="700" font-size="7.6">1/5 Tak Terhitung (±241 rb/thn)</text>
</svg>'''


def svg_mobile_xray_corridor(width: int = 950, height: int = 280) -> str:
    """Architectural cross-section workflow scene for TEMU-TB: 4 stages from ghost silhouettes to mobile X-ray van, CAD triage, and TCM/cure."""
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 950 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skyTB" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E7F6F6"/>
      <stop offset="100%" stop-color="#F9FDFE"/>
    </linearGradient>
    <linearGradient id="beamCor" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="{PAL['cyan']}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="{PAL['teal']}" stop-opacity="0.06"/>
    </linearGradient>
  </defs>
  <rect width="950" height="280" rx="14" fill="url(#skyTB)" stroke="{PAL['border']}" stroke-width="1.3"/>
  <!-- Ground road strip -->
  <rect x="0" y="208" width="950" height="72" rx="0" fill="{PAL['navy']}"/>
  <line x1="20" y1="210" x2="930" y2="210" stroke="{PAL['cyan']}" stroke-width="2" stroke-dasharray="14,10" stroke-opacity="0.5"/>

  <!-- STAGE 1: Permukiman Padat / Kasus Hilang -->
  <rect x="24" y="64" width="62" height="144" rx="4" fill="#D5E3EB"/>
  <rect x="34" y="78" width="14" height="14" rx="2" fill="#fff"/>
  <rect x="58" y="78" width="14" height="14" rx="2" fill="#fff"/>
  <rect x="34" y="102" width="14" height="14" rx="2" fill="#fff"/>
  <rect x="58" y="102" width="14" height="14" rx="2" fill="#fff"/>
  <rect x="92" y="96" width="54" height="112" rx="4" fill="#C4D8E2"/>
  <rect x="102" y="110" width="12" height="12" rx="2" fill="#fff"/>
  <rect x="122" y="110" width="12" height="12" rx="2" fill="#fff"/>
  <!-- Ghost silhouettes waiting in alley -->
  <circle cx="176" cy="158" r="10" fill="{PAL['crimson']}" fill-opacity="0.22" stroke="{PAL['crimson']}" stroke-width="1.8" stroke-dasharray="3,2"/>
  <path d="M164 206 V174 C164 168 188 168 188 174 V206 Z" fill="{PAL['crimson']}" fill-opacity="0.18" stroke="{PAL['crimson']}" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="176" y="193" text-anchor="middle" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="14">?</text>
  <rect x="24" y="22" width="176" height="30" rx="7" fill="{PAL['crimson']}"/>
  <text x="112" y="41" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="10.2">1. KANTONG KASUS HILANG</text>

  <!-- Arrow 1 -> 2 -->
  <path d="M210 142 H258" stroke="{PAL['teal']}" stroke-width="3" stroke-dasharray="5,4"/>
  <polygon points="258,136 270,142 258,148" fill="{PAL['teal']}"/>

  <!-- STAGE 2: Mobil Rontgen Keliling TEMU-TB -->
  <rect x="278" y="98" width="214" height="94" rx="12" fill="{PAL['white']}" stroke="{PAL['navy']}" stroke-width="2.2"/>
  <path d="M446 98 H482 C494 98 506 112 510 132 L516 154 V192 H446 Z" fill="{PAL['teal']}" stroke="{PAL['navy']}" stroke-width="2.2"/>
  <path d="M456 108 H480 L494 136 H456 Z" fill="{PAL['ice']}"/>
  <rect x="292" y="112" width="142" height="58" rx="7" fill="{PAL['navy']}"/>
  <!-- X-ray lungs graphic on van side -->
  <path d="M324 122V134 M319 131C313 131 309 136 309 146C309 152 314 155 319 153Z M329 131C335 131 339 136 339 146C339 152 334 155 329 153Z" fill="{PAL['cyan']}"/>
  <circle cx="333" cy="142" r="3.4" fill="{PAL['crimson']}"/>
  <text x="352" y="135" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="12.5">TEMU-TB</text>
  <text x="352" y="149" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-weight="600" font-size="8.2">Rontgen Portabel</text>
  <text x="352" y="161" fill="{PAL['amber_lt']}" font-family="PlexMono,monospace" font-weight="600" font-size="7.6">+2,4× Kasus / Hari</text>
  <!-- Wheels -->
  <circle cx="326" cy="196" r="16" fill="{PAL['navy']}" stroke="#fff" stroke-width="2.5"/>
  <circle cx="326" cy="196" r="6" fill="{PAL['ice']}"/>
  <circle cx="472" cy="196" r="16" fill="{PAL['navy']}" stroke="#fff" stroke-width="2.5"/>
  <circle cx="472" cy="196" r="6" fill="{PAL['ice']}"/>
  <rect x="292" y="22" width="210" height="30" rx="7" fill="{PAL['teal']}"/>
  <text x="397" y="41" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="10.2">2. MOBIL RONTGEN TERJADWAL</text>
  <text x="397" y="72" text-anchor="middle" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.6">Alokasi Optimal per Kawasan · Tanpa Butuh HP Pasien</text>

  <!-- Arrow 2 -> 3 -->
  <path d="M526 142 H568" stroke="{PAL['teal']}" stroke-width="3" stroke-dasharray="5,4"/>
  <polygon points="568,136 580,142 568,148" fill="{PAL['teal']}"/>

  <!-- STAGE 3: Triase AI (CAD) & Ambang Geser -->
  <rect x="588" y="76" width="152" height="122" rx="11" fill="{PAL['navy']}" stroke="{PAL['cyan']}" stroke-width="2"/>
  <text x="664" y="96" text-anchor="middle" fill="{PAL['ice']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">TRIASE AI (CAD)</text>
  <rect x="602" y="106" width="124" height="38" rx="6" fill="#133A52"/>
  <text x="664" y="122" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="12">Hemat 70% TCM</text>
  <text x="664" y="136" text-anchor="middle" fill="{PAL['cyan']}" font-family="Poppins,sans-serif" font-size="7.6">3–4× lebih hemat/kasus (sim.)</text>
  <!-- Threshold slider -->
  <line x1="608" y1="162" x2="720" y2="162" stroke="#365D75" stroke-width="5" stroke-linecap="round"/>
  <line x1="608" y1="162" x2="682" y2="162" stroke="{PAL['cyan']}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="682" cy="162" r="6.5" fill="{PAL['amber']}" stroke="#fff" stroke-width="1.6"/>
  <text x="664" y="184" text-anchor="middle" fill="#CBE6EC" font-family="Poppins,sans-serif" font-size="7.4">Ambang geser sesuai kuota TCM</text>
  <rect x="588" y="22" width="152" height="30" rx="7" fill="{PAL['navy']}"/>
  <text x="664" y="41" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="10.2">3. BACA CEPAT CAD</text>

  <!-- Arrow 3 -> 4 -->
  <path d="M748 142 H780" stroke="{PAL['teal']}" stroke-width="3" stroke-dasharray="5,4"/>
  <polygon points="780,136 792,142 780,148" fill="{PAL['teal']}"/>

  <!-- STAGE 4: Puskesmas / TCM & Sembuh -->
  <rect x="800" y="82" width="126" height="118" rx="10" fill="#FFFFFF" stroke="{PAL['teal']}" stroke-width="2"/>
  <rect x="849" y="92" width="28" height="28" rx="6" fill="{PAL['teal']}"/>
  <path d="M863 98 V114 M855 106 H871" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
  <!-- Healthy full-color citizen -->
  <circle cx="842" cy="148" r="8" fill="{PAL['teal']}"/>
  <path d="M832 184 V162 C832 157 852 157 852 162 V184 Z" fill="{PAL['navy']}"/>
  <circle cx="884" cy="148" r="8" fill="{PAL['amber']}"/>
  <path d="M874 184 V162 C874 157 894 157 894 162 V184 Z" fill="{PAL['teal']}"/>
  <text x="863" y="195" text-anchor="middle" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">TCM → OBAT → SEMBUH</text>
  <rect x="800" y="22" width="126" height="30" rx="7" fill="{PAL['amber']}"/>
  <text x="863" y="41" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="10.2">4. LACAK TUNTAS</text>

  <!-- Bottom 4 numbered pill steps on road strip -->
  <g transform="translate(24,224)">
    <circle cx="14" cy="18" r="13" fill="{PAL['crimson']}"/><text x="14" y="22" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">T</text>
    <text x="34" y="15" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">Telusuri Peta</text>
    <text x="34" y="29" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="8.0">38 Prov + Monte Carlo</text>
  </g>
  <g transform="translate(256,224)">
    <circle cx="14" cy="18" r="13" fill="{PAL['amber']}"/><text x="14" y="22" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">E</text>
    <text x="34" y="15" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">Evaluasi Kawasan</text>
    <text x="34" y="29" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="8.0">Funnel Plot &amp; Solo Raya</text>
  </g>
  <g transform="translate(494,224)">
    <circle cx="14" cy="18" r="13" fill="{PAL['teal']}"/><text x="14" y="22" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">M</text>
    <text x="34" y="15" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">Mobilisasi &amp; CAD</text>
    <text x="34" y="29" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="8.0">Rute Optimal + Triase AI</text>
  </g>
  <g transform="translate(730,224)">
    <circle cx="14" cy="18" r="13" fill="{PAL['cyan']}"/><text x="14" y="22" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="11">U</text>
    <text x="34" y="15" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">Ukur &amp; Kalibrasi</text>
    <text x="34" y="29" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="8.0">TCM → Obat → Peta Bulanan</text>
  </g>
</svg>'''


def svg_phone_mockup_tb(mode: str = "rute", width: int = 192, height: int = 358) -> str:
    """Crisp mobile/tablet-style UI mockup for TEMU-TB modules: 'peta', 'rute', or 'baca'."""
    w, h = 180, 344
    if mode == "peta":
        screen = f'''
        <rect x="14" y="34" width="152" height="44" rx="10" fill="{PAL['navy']}"/>
        <text x="22" y="50" fill="{PAL['ice']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.4">TEMU-PETA · 38 PROVINSI</text>
        <text x="22" y="67" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="10.8">Prioritas Kasus Hilang</text>
        <rect x="14" y="86" width="152" height="58" rx="9" fill="#F2F9F9" stroke="{PAL['border']}"/>
        <text x="22" y="101" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.0">PARADOKS KAYA-HILANG</text>
        <text x="22" y="114" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.4">9 Prov IPM &gt;74,8 tapi TC &lt;72%</text>
        <text x="22" y="127" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="7.0">Kepri 50% · Kaltim 52% · Bengkulu 48%</text>
        <text x="22" y="138" fill="{PAL['teal']}" font-family="PlexMono,monospace" font-weight="700" font-size="6.8">ρ(IPM, TC) = −0,03 · ρ(24–25) = 0,95</text>
        <text x="16" y="160" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">ANTRIAN PRIORITAS PROVINSI</text>
        <rect x="14" y="166" width="152" height="32" rx="7" fill="#FDF2F4" stroke="{PAL['crimson']}"/>
        <text x="22" y="179" fill="{PAL['crimson_dk']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">1. Papua Pegunungan</text>
        <text x="22" y="191" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-size="6.9">TC 41% · TSR 56% · Paket Ganda</text>
        <rect x="14" y="204" width="152" height="32" rx="7" fill="#FFF7ED" stroke="{PAL['amber']}"/>
        <text x="22" y="217" fill="{PAL['amber']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">2. Kepulauan Riau</text>
        <text x="22" y="229" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-size="6.9">IPM 80,5 · TC 50% · Skrining Aktif</text>
        <rect x="14" y="242" width="152" height="32" rx="7" fill="#EEF8F8" stroke="{PAL['teal']}"/>
        <text x="22" y="255" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">3. Jatim &amp; Jateng (MC Top-5)</text>
        <text x="22" y="267" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-size="6.9">P(Top-5) ≥ 99% · Volume Absolut</text>
        <rect x="14" y="282" width="152" height="34" rx="8" fill="{PAL['navy']}"/>
        <text x="90" y="297" text-anchor="middle" fill="{PAL['ice']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">4 KLASTER K-MEANS (ARI 0,71)</text>
        <text x="90" y="309" text-anchor="middle" fill="#fff" font-family="Poppins,sans-serif" font-size="6.8">25 Rendah · 7 Tinggi · 5 Papua · 1 Ganda</text>
        '''
    elif mode == "baca":
        screen = f'''
        <rect x="14" y="34" width="152" height="44" rx="10" fill="{PAL['teal']}"/>
        <text x="24" y="51" fill="{PAL['ice']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.5">TEMU-BACA · TRIASE AI (CAD)</text>
        <text x="24" y="67" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="12.5">Hemat 70% Tes TCM</text>
        <!-- Simulated chest X-ray viewer -->
        <rect x="14" y="84" width="152" height="92" rx="9" fill="#091D2C"/>
        <path d="M90 94 V112 M84 108 C72 108 62 119 62 138 C62 152 72 158 84 154 Z M96 108 C108 108 118 119 118 138 C118 152 108 158 96 154 Z" fill="#1D5D73" stroke="{PAL['ice']}" stroke-width="1.1"/>
        <rect x="98" y="116" width="18" height="16" rx="3" fill="{PAL['crimson']}" fill-opacity="0.35" stroke="{PAL['crimson']}" stroke-width="1.3"/>
        <text x="22" y="100" fill="{PAL['cyan']}" font-family="PlexMono,monospace" font-weight="700" font-size="7.2">CXR #0418</text>
        <rect x="114" y="90" width="44" height="15" rx="4" fill="{PAL['crimson']}"/>
        <text x="136" y="100" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.0">RUJUK TCM</text>
        <text x="90" y="170" text-anchor="middle" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="6.9">Rekomendasi WHO (Usia ≥15 thn)</text>
        <!-- Threshold slider -->
        <rect x="14" y="184" width="152" height="58" rx="8" fill="#F4F8FA" stroke="{PAL['border']}"/>
        <text x="22" y="198" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.6">AMBANG SKOR CAD (GESER)</text>
        <line x1="24" y1="212" x2="154" y2="212" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
        <line x1="24" y1="212" x2="112" y2="212" stroke="{PAL['teal']}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="112" cy="212" r="6" fill="{PAL['amber']}" stroke="#fff" stroke-width="1.5"/>
        <text x="22" y="232" fill="{PAL['teal']}" font-family="Poppins,sans-serif" font-weight="700" font-size="7.0">Sens 90%: 39,7 tes/kasus (vs 117,6)</text>
        <!-- Lacak chain -->
        <rect x="14" y="248" width="152" height="68" rx="8" fill="{PAL['navy']}"/>
        <text x="22" y="263" fill="{PAL['amber_lt']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.5">TEMU-LACAK (RANTAI OBAT)</text>
        <text x="22" y="277" fill="#fff" font-family="Poppins,sans-serif" font-weight="600" font-size="7.1">1. Abnormal CAD → Antri TCM</text>
        <text x="22" y="290" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="7.0">2. Konfirmasi Lab → Mulai Obat</text>
        <text x="22" y="303" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="7.0">3. Pantau PMO → Cegah Putus</text>
        '''
    else:  # rute
        screen = f'''
        <rect x="14" y="34" width="152" height="54" rx="10" fill="{PAL['navy']}"/>
        <text x="22" y="49" fill="{PAL['ice']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.2">TEMU-RUTE · DINKES JATENG</text>
        <text x="22" y="68" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="13.2">+139% Kasus</text>
        <rect x="119" y="55" width="40" height="16" rx="8" fill="{PAL['cyan']}"/>
        <text x="139" y="66" text-anchor="middle" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="7.6">2,36×</text>
        <text x="22" y="81" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="6.7">Simulasi 4 unit × 220 hr (1.198 vs 502)</text>

        <text x="16" y="104" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">MINGGU INI KIRIM RONTGEN KE:</text>
        <rect x="14" y="110" width="152" height="36" rx="8" fill="#FDF2F4" stroke="{PAL['crimson']}"/>
        <text x="22" y="124" fill="{PAL['crimson']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.2">1. Kab. Klaten — 377 hari</text>
        <text x="22" y="137" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-size="7.0">TC 30% (Outlier Funnel 99,8%)</text>

        <rect x="14" y="152" width="152" height="34" rx="8" fill="#FFF7ED" stroke="{PAL['amber']}"/>
        <text x="22" y="166" fill="{PAL['amber']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.0">2. Kab. Wonogiri — 216 hr</text>
        <text x="22" y="178" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-size="7.0">TC 56% · 1.097 kasus hilang</text>

        <rect x="14" y="192" width="152" height="34" rx="8" fill="#EEF8F8" stroke="{PAL['teal']}"/>
        <text x="22" y="206" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.0">3. Kab. Boyolali — 165 hr</text>
        <text x="22" y="218" fill="{PAL['navy']}" font-family="Poppins,sans-serif" font-size="7.0">TC 59% · Kawasan Solo Raya</text>

        <rect x="14" y="232" width="152" height="32" rx="8" fill="#F4F7FA" stroke="{PAL['steel']}"/>
        <text x="22" y="245" fill="{PAL['navy']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">4. Banjarnegara — 122 hr</text>
        <text x="22" y="257" fill="{PAL['muted']}" font-family="Poppins,sans-serif" font-size="6.9">TC 62% · 963 kasus hilang</text>

        <rect x="14" y="272" width="152" height="44" rx="8" fill="{PAL['teal']}"/>
        <text x="90" y="287" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">KAWASAN SOLO RAYA (7 WIL.)</text>
        <text x="90" y="300" text-anchor="middle" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.2">Gabungan tetap TC 70% meski</text>
        <text x="90" y="310" text-anchor="middle" fill="{PAL['ice']}" font-family="Poppins,sans-serif" font-size="6.8">Kota Surakarta 117% (efek faskes)</text>
        '''

    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="tbPhSh_{mode}" x="-12%" y="-8%" width="124%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="{PAL['navy']}" flood-opacity="0.25"/>
    </filter>
  </defs>
  <g filter="url(#tbPhSh_{mode})">
    <rect x="4" y="4" width="172" height="336" rx="24" fill="{PAL['navy']}" stroke="#1D506E" stroke-width="2.4"/>
    <rect x="10" y="10" width="160" height="324" rx="19" fill="#FFFFFF"/>
    <rect x="64" y="16" width="52" height="10" rx="5" fill="{PAL['navy']}"/>
    {screen}
    <rect x="66" y="328" width="48" height="3.5" rx="1.8" fill="{PAL['navy']}" fill-opacity="0.35"/>
  </g>
</svg>'''


def render_html_to_a3_png(html_path: Path, png_path: Path, logical_w: int = 1754, logical_h: int = 2480, scale: int = 2):
    """Render an A3 HTML poster via Chrome headless at 2x (3508x4960 = A3 @ 300 PPI) and embed 300 DPI metadata."""
    import subprocess
    from PIL import Image

    chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    cmd = [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--hide-scrollbars",
        f"--window-size={logical_w},{logical_h}",
        f"--force-device-scale-factor={scale}",
        "--virtual-time-budget=3000",
        f"--screenshot={png_path}",
        html_path.as_uri(),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    if res.returncode != 0 or not png_path.exists():
        raise RuntimeError(f"Chrome render failed ({res.returncode}): {res.stderr[:500]}")

    im = Image.open(png_path)
    im.save(png_path, format="PNG", dpi=(300, 300), optimize=True)
    return png_path.stat().st_size, im.size


if __name__ == "__main__":
    d = TBData()
    print("Loaded TBData OK:", len(d.df), "provinces,", len(d.who), "WHO years,", len(d.jt), "Jateng kab/kota")
    print("Map SVG:", len(svg_indonesia_tb_map(d)), "| WHO SVG:", len(svg_who_25yr_gap(d)), "| QR:", len(svg_qr_code("https://anavafest.com/kis21-temu-tb")))
