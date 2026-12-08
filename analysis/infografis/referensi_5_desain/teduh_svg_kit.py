"""
TEDUH-ID Precision Data & Vector Illustration Kit (Tropical Vibes Palette)
Generates 100% real-data inline SVGs, 38-province GeoJSON maps, QR codes,
realistic phone UI mockups, tropical editorial vector illustrations,
SDG badges, and ANAVA #21 SEAQUEST wave chrome for all 5 A3 posters.
"""
from __future__ import annotations

import base64
import io
import json
import math
from pathlib import Path
from typing import Dict, List, Tuple

import geopandas as gpd
import numpy as np
import pandas as pd
import qrcode
from scipy.stats import theilslopes

ROOT = Path(r"C:\Uner\Lomba\Anava UGM\2026")
ANALYSIS = ROOT / "analysis"
PROC = ANALYSIS / "data" / "processed"
SHARED = ANALYSIS / "data" / "shared"
PROTO_ASSETS = ROOT / "prototype" / "public" / "assets"
USER_PALETTE_IMG = Path(
    r"C:\Users\Faiz Iqbal\.gemini\antigravity\brain\c4792ada-8474-44db-bd41-129216572036\.user_uploaded\media_1796666247764_7bddf286.jpg"
)
OUT_DIR = ANALYSIS / "infografis" / "referensi_5_desain"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# Exact Tropical Vibes Color Palette (from user's uploaded palette)
PAL = {
    "lagoon": "#063B4D",      # 1. Deep Ocean Teal
    "teal": "#0A8F9D",        # 2. Vibrant Lagoon Teal
    "aqua": "#4CC6C3",        # 3. Bright Aqua Mint
    "seafoam": "#A6E3E0",     # 4. Soft Pale Aqua
    "blush": "#F6B7B4",       # 5. Soft Pink Sand
    "peach": "#E38F7A",       # 6. Warm Sunset Peach
    "coral": "#C65A4B",       # 7. Deep Coral / Terracotta
    "magenta": "#B8227B",     # 8. Bougainvillea Magenta
    "mango": "#D98A3A",       # 9. Golden Sunset Amber
    "olive": "#6B8F3D",       # 10. Tropical Palm Olive
    # Harmonized light surfaces derived directly from the palette
    "bg_aqua": "#F3FAFA",
    "bg_sand": "#FDF6F4",
    "bg_mint": "#E7F6F5",
    "bg_blush": "#FCECEB",
    "white": "#FFFFFF",
    "ink_soft": "#335B69",
    "border": "#CBE4E3",
}


def img_to_data_uri(path: Path) -> str:
    ext = path.suffix.lower().lstrip(".")
    mime = {"jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png", "webp": "image/webp"}.get(ext, "image/png")
    b64 = base64.b64encode(path.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{b64}"


def font_face_css() -> str:
    """Embed local Windows user fonts & repo fonts via file:// URIs so headless Chrome renders exact typography offline."""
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


class TeduhData:
    def __init__(self):
        self.c38 = pd.read_csv(PROC / "cc1_provinsi_38_master.csv")
        self.ann = pd.read_parquet(PROC / "cc1_annual_panel_1984_2025.parquet")
        self.cities = pd.read_csv(PROC / "cc1_counterfactual_8cities_2024.csv")
        self.ted = json.loads((ANALYSIS / "exports" / "teduh_id.json").read_text(encoding="utf-8"))
        self.macro = json.loads((ANALYSIS / "data" / "raw_cc1" / "macro_context_cc1.json").read_text(encoding="utf-8"))
        self.gdf = gpd.read_file(ROOT / "prototype" / "public" / "data" / "indo_38_simple.geojson")
        # Normalize province name column (prefer exact 'provinsi' before 'KODE_PROV'!)
        if "provinsi" in self.gdf.columns:
            pcol = "provinsi"
        elif "PROVINSI" in self.gdf.columns:
            pcol = "PROVINSI"
        else:
            pcol = [c for c in self.gdf.columns if "prov" in c.lower() and "kode" not in c.lower()][0]
        self.gdf["provinsi"] = self.gdf[pcol].astype(str).replace({"Daerah Istimewa Yogyakarta": "DI Yogyakarta"})
        self.gdf = self.gdf[["provinsi", "geometry"]].merge(self.c38, on="provinsi", how="left")

        # National annual means (1984-2025)
        self.nat_ann = (
            self.ann.groupby("year")[["wbgt_mean", "wbgt_max", "wbgt_p95", "days_gt_275", "days_deceptive"]]
            .mean()
            .reset_index()
            .sort_values("year")
        )
        # 8 cities 12x12 matrix
        mats = np.array([v["heatmap_12x12_wbgt_c"] for v in self.ted["cities_8_case_studies"].values()])
        self.hourly_mean = [float(x) for x in mats.mean(axis=(0, 2))]  # 06..17
        self.monthly_mean = [float(x) for x in mats.mean(axis=(0, 1))]  # Jan..Des
        self.cmip6 = self.ted["cmip6_projections"]

        # Precompute top provinces by economic loss (mid)
        self.top_loss = self.c38.sort_values("kerugian_ekonomi_mid_triliun_rp", ascending=False).reset_index(drop=True)
        self.top_risk = self.c38.sort_values("teduh_risk_score", ascending=False).reset_index(drop=True)

        # Images as data URIs
        self.img_hero = img_to_data_uri(PROTO_ASSETS / "tropical" / "hero-tropical.webp")
        self.img_workers = img_to_data_uri(PROTO_ASSETS / "tropical" / "pillar-workers.webp")
        self.img_shelter = img_to_data_uri(PROTO_ASSETS / "tropical" / "pillar-shelter.webp")
        self.img_atlas = img_to_data_uri(PROTO_ASSETS / "tropical" / "pillar-atlas.webp")
        self.img_aerial = img_to_data_uri(PROTO_ASSETS / "hero" / "teduh-aerial.webp")
        self.img_palette = img_to_data_uri(USER_PALETTE_IMG) if USER_PALETTE_IMG.exists() else self.img_hero


# ---------------------------------------------------------------------------
# BRAND & CHROME SVGs
# ---------------------------------------------------------------------------
def svg_teduh_logo(size: int = 48) -> str:
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="40" height="40" rx="11" fill="{PAL['lagoon']}"/>
  <circle cx="26.5" cy="14" r="5.2" fill="{PAL['mango']}"/>
  <circle cx="26.5" cy="14" r="3.1" fill="{PAL['blush']}" fill-opacity="0.7"/>
  <path d="M9 24.5C9 15.8 15.2 10.5 23.8 11.2C21.2 16.5 16.5 21.8 9 24.5Z" fill="{PAL['olive']}"/>
  <path d="M11.5 25.5C14.8 18.8 21.6 15.6 30.2 17.6C26.5 22.8 19.6 25.8 11.5 25.5Z" fill="{PAL['aqua']}"/>
  <path d="M8.5 29.2C12.2 26.8 16.2 26.8 20 29.2C23.8 31.6 27.8 31.6 31.5 29.2" stroke="{PAL['seafoam']}" stroke-width="2.4" stroke-linecap="round"/>
</svg>'''


def svg_sdg_badges(size: int = 44, gap: int = 6) -> str:
    """Clean custom SVG badges for SDG 13, SDG 8, and SDG 1 styled in crisp Tropical Vibes accents."""
    w = size * 3 + gap * 2
    items = [
        ("13", "PENANGANAN\nIKLIM", PAL["olive"],
         # globe in eye icon
         '<path d="M8 25 C14 17 26 17 32 25 C26 33 14 33 8 25 Z" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="20" cy="25" r="4.5" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M17.5 23.5 L20 22 L22 25 L19 27.5 Z" fill="#fff"/>'),
        ("8", "PEKERJAAN\nLAYAK", PAL["magenta"],
         # rising bar chart + arrow
         '<rect x="11" y="25" width="3.5" height="7" rx="0.6" fill="#fff"/><rect x="16.5" y="22" width="3.5" height="10" rx="0.6" fill="#fff"/><rect x="22" y="19" width="3.5" height="13" rx="0.6" fill="#fff"/><path d="M11 21 L25 14 M22 14 L25 14 L25 17" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'),
        ("1", "TANPA\nKEMISKINAN", PAL["coral"],
         # family protection silhouettes
         '<circle cx="13" cy="20" r="2.2" fill="#fff"/><path d="M10.5 31 V24.5 C10.5 23.2 15.5 23.2 15.5 24.5 V31" fill="#fff"/><circle cx="20" cy="18.8" r="2.5" fill="#fff"/><path d="M17 31 V23.5 C17 22 23 22 23 23.5 V31" fill="#fff"/><circle cx="27" cy="21" r="1.9" fill="#fff"/><path d="M24.8 31 V25.5 C24.8 24.4 29.2 24.4 29.2 25.5 V31" fill="#fff"/>'),
    ]
    out = [f'<svg width="{w}" height="{size}" viewBox="0 0 {w} {size}" xmlns="http://www.w3.org/2000/svg">']
    for i, (num, lbl, col, icon) in enumerate(items):
        x = i * (size + gap)
        lines = lbl.split("\n")
        s = size / 40.0
        out.append(f'<g transform="translate({x},0) scale({s:.4f})">')
        out.append(f'<rect width="40" height="40" rx="6" fill="{col}"/>')
        out.append(f'<text x="4.5" y="12.5" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">{num}</text>')
        out.append(f'<text x="16" y="7.5" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="3.9">{lines[0]}</text>')
        out.append(f'<text x="16" y="12.2" fill="#fff" font-family="Montserrat,sans-serif" font-weight="700" font-size="3.9">{lines[1]}</text>')
        out.append(icon)
        out.append('</g>')
    out.append('</svg>')
    return "".join(out)


def svg_qr_code(data: str, size: int = 104, fg: str = "#063B4D", bg: str = "#FFFFFF") -> str:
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


def svg_anava21_footer(width: int = 1754, height: int = 68, team_code: str = "KIS21-TEDUH", style_tag: str = "REFERENSI DESAIN") -> str:
    """Clean ANAVA #21 SEAQUEST ocean-wave footer strip harmonized to the Tropical Vibes Palette."""
    cx = width / 2
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg" style="display:block;">
  <defs>
    <linearGradient id="anvWaveGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="{PAL['lagoon']}"/>
      <stop offset="35%" stop-color="{PAL['teal']}"/>
      <stop offset="65%" stop-color="{PAL['teal']}"/>
      <stop offset="100%" stop-color="{PAL['lagoon']}"/>
    </linearGradient>
  </defs>
  <rect width="{width}" height="{height}" fill="url(#anvWaveGrad)"/>
  <path d="M0 16 Q110 2 220 14 T440 14 T660 14 T880 14 T1100 14 T1320 14 T1540 14 T1754 12 L1754 0 L0 0 Z" fill="{PAL['seafoam']}" fill-opacity="0.32"/>
  <path d="M0 24 Q140 8 280 22 T560 22 T840 22 T1120 22 T1400 22 T1754 20 L1754 0 L0 0 Z" fill="{PAL['aqua']}" fill-opacity="0.22"/>
  <text x="34" y="34" fill="{PAL['seafoam']}" font-family="Poppins,sans-serif" font-size="10.4" font-weight="600">Sumber Data: NASA POWER 1981–2026 (636.120 baris harian; 404.064 jam 2024) · World Bank CCKP CMIP6</text>
  <text x="34" y="51" fill="#D5F2F0" font-family="Poppins,sans-serif" font-size="10.0" font-weight="500">BPS 38 Provinsi (2024–2026) · Permenaker RI No. 5/2018 · BMKG Climate Monitoring · BPJS Ketenagakerjaan</text>
  <g transform="translate({cx - 102}, 11)">
    <rect width="204" height="46" rx="23" fill="{PAL['white']}" stroke="{PAL['mango']}" stroke-width="2.6"/>
    <circle cx="24" cy="23" r="14" fill="{PAL['lagoon']}" stroke="{PAL['mango']}" stroke-width="2.2"/>
    <path d="M24 13 L26.8 20.2 L34 23 L26.8 25.8 L24 33 L21.2 25.8 L14 23 L21.2 20.2 Z" fill="{PAL['aqua']}"/>
    <circle cx="24" cy="23" r="3" fill="{PAL['mango']}"/>
    <text x="46" y="21" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="13.5" letter-spacing="0.4">ANAVA #21 · KIS</text>
    <text x="46" y="35.5" fill="{PAL['teal']}" font-family="Poppins,sans-serif" font-weight="700" font-size="9.5" letter-spacing="0.8">SEAQUEST · ATLAS</text>
  </g>
  <rect x="{width - 236}" y="18" width="200" height="32" rx="16" fill="{PAL['lagoon']}" stroke="{PAL['aqua']}" stroke-width="1.4"/>
  <text x="{width - 136}" y="38.5" text-anchor="middle" fill="{PAL['white']}" font-family="PlexMono,monospace" font-weight="600" font-size="12.5">{team_code} · UGM</text>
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
    if geom is None or geom.is_empty:
        return ""
    gtype = geom.geom_type
    if gtype == "Polygon":
        d = ring_d(geom.exterior)
        if d:
            parts.append(d)
    elif gtype == "MultiPolygon":
        for poly in geom.geoms:
            if poly.area < 0.002:
                continue
            d = ring_d(poly.exterior)
            if d:
                parts.append(d)
    return " ".join(parts)


def svg_indonesia_map(
    data: TeduhData,
    width: int = 700,
    height: int = 275,
    theme: str = "light",
    show_callouts: bool = True,
    uid: str = "m1",
) -> str:
    """Real 38-province GeoJSON choropleth map with GMM 4 clusters & Quality Gate Elevation hatch."""
    lon_min, lon_max = 94.6, 141.6
    lat_min, lat_max = -11.4, 6.4

    def proj_xy(lon, lat):
        px = 10 + (lon - lon_min) / (lon_max - lon_min) * (width - 20)
        py = 10 + (lat_max - lat) / (lat_max - lat_min) * (height - 20)
        return px, py

    def cluster_fill(tip: str) -> str:
        if not isinstance(tip, str):
            return PAL["seafoam"]
        if tip.startswith("Klaster 2"):
            return PAL["coral"]
        if tip.startswith("Klaster 1"):
            return PAL["mango"]
        if tip.startswith("Klaster 3"):
            return PAL["teal"]
        return f"url(#qgHatch_{uid})"

    stroke_base = "#FFFFFF" if theme == "light" else PAL["lagoon"]
    ocean_bg = "none" if theme == "light" else "none"
    text_col = PAL["lagoon"] if theme == "light" else PAL["white"]
    pill_bg = "#FFFFFF" if theme == "light" else "#0A4C61"

    out = [
        f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">',
        f'<defs>',
        f'  <pattern id="qgHatch_{uid}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">',
        f'    <rect width="6" height="6" fill="{PAL["seafoam"]}"/>',
        f'    <line x1="0" y1="0" x2="0" y2="6" stroke="{PAL["lagoon"]}" stroke-width="2.2" stroke-opacity="0.55"/>',
        f'  </pattern>',
        f'  <filter id="mapSh_{uid}" x="-5%" y="-5%" width="110%" height="110%">',
        f'    <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="{PAL["lagoon"]}" flood-opacity="0.16"/>',
        f'  </filter>',
        f'</defs>',
    ]
    # Subtle coordinate grid lines (ATLAS theme!)
    grid_col = PAL["aqua"] if theme == "dark" else PAL["teal"]
    grid_op = "0.14" if theme == "dark" else "0.11"
    for lat in (-8, 0, 4):
        _, gy = proj_xy(lon_min, lat)
        dash = "4,3" if lat == 0 else "2,5"
        out.append(f'<line x1="8" y1="{gy:.1f}" x2="{width-8}" y2="{gy:.1f}" stroke="{grid_col}" stroke-opacity="{grid_op}" stroke-dasharray="{dash}" stroke-width="1"/>')
        if lat == 0:
            out.append(f'<text x="12" y="{gy-3:.1f}" fill="{grid_col}" fill-opacity="0.55" font-family="PlexMono,monospace" font-size="8.5" font-weight="600">0° KHATULISTIWA</text>')

    # Province polygons
    out.append(f'<g filter="url(#mapSh_{uid})">')
    qg_paths = []
    for _, row in data.gdf.iterrows():
        d = _geom_to_svg_paths(row.geometry, lon_min, lon_max, lat_min, lat_max, width, height, pad=10)
        if not d:
            continue
        fill = cluster_fill(row.get("tipologi_gmm", ""))
        is_qg = row["provinsi"] in ("Papua Pegunungan", "Papua Barat")
        out.append(f'<path d="{d}" fill="{fill}" stroke="{stroke_base}" stroke-width="0.65" stroke-linejoin="round"/>')
        if is_qg:
            qg_paths.append(d)
    # Emphasized Quality Gate outline
    qg_stroke = PAL["lagoon"] if theme == "light" else PAL["seafoam"]
    for d in qg_paths:
        out.append(f'<path d="{d}" fill="none" stroke="{qg_stroke}" stroke-width="1.8" stroke-linejoin="round"/>')
    out.append('</g>')

    if show_callouts:
        pins = [
            # lon, lat, lx, ly, title, sub, accent
            (101.45, 0.51, width * 0.14, height * 0.14, "Pekanbaru", "2.857 jam/thn", PAL["magenta"]),
            (112.75, -7.25, width * 0.44, height * 0.87, "Jatim · Rp 27,1 T", "363 hr >27,5°C", PAL["coral"]),
            (110.37, -7.79, width * 0.23, height * 0.86, "Yogya/UGM", "-93,8% jam bahaya", PAL["teal"]),
            (136.5, -3.7, width * 0.72, height * 0.15, "Papua Tengah", "Skor Risiko 79,4", PAL["mango"]),
            (138.95, -4.1, width * 0.82, height * 0.84, "Papua Pegunungan", "0 hr (Quality Gate)", PAL["lagoon"] if theme == "light" else PAL["aqua"]),
        ]
        for lon, lat, lx, ly, title, sub, acc in pins:
            px, py = proj_xy(lon, lat)
            out.append(f'<line x1="{px:.1f}" y1="{py:.1f}" x2="{lx:.1f}" y2="{ly:.1f}" stroke="{acc}" stroke-width="1.4" stroke-dasharray="2.5,2"/>')
            out.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="3.6" fill="{acc}" stroke="#fff" stroke-width="1.3"/>')
            bw = max(len(title), len(sub)) * 5.7 + 16
            bx = max(4, min(width - bw - 4, lx - bw / 2))
            by = max(4, min(height - 30, ly - 14))
            out.append(f'<rect x="{bx:.1f}" y="{by:.1f}" width="{bw:.1f}" height="28" rx="6" fill="{pill_bg}" fill-opacity="0.95" stroke="{acc}" stroke-width="1.3"/>')
            out.append(f'<text x="{bx + bw/2:.1f}" y="{by + 11.5:.1f}" text-anchor="middle" fill="{text_col}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.8">{title}</text>')
            out.append(f'<text x="{bx + bw/2:.1f}" y="{by + 22.5:.1f}" text-anchor="middle" fill="{acc}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.0">{sub}</text>')

    out.append('</svg>')
    return "".join(out)


def svg_hourly_wbgt_12h(data: TeduhData, width: int = 520, height: int = 205, theme: str = "light", uid: str = "hr1") -> str:
    """Real 12-hour WBGT profile (06:00-17:00 LST) across 8 case-study cities."""
    vals = data.hourly_mean
    hrs = list(range(6, 18))
    pl, pr, pt, pb = 38, 16, 36, 32
    cw, ch = width - pl - pr, height - pt - pb
    ymin, ymax = 23.0, 32.0

    def sy(v):
        return pt + ch - (v - ymin) / (ymax - ymin) * ch

    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    grid = "#D7ECEB" if theme == "light" else "rgba(166,227,224,0.18)"

    out = [
        f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">',
        f'<defs>',
        f'  <linearGradient id="hotBar_{uid}" x1="0" y1="0" x2="0" y2="1">',
        f'    <stop offset="0%" stop-color="{PAL["magenta"]}"/>',
        f'    <stop offset="100%" stop-color="{PAL["coral"]}"/>',
        f'  </linearGradient>',
        f'  <linearGradient id="coolBar_{uid}" x1="0" y1="0" x2="0" y2="1">',
        f'    <stop offset="0%" stop-color="{PAL["aqua"]}"/>',
        f'    <stop offset="100%" stop-color="{PAL["teal"]}"/>',
        f'  </linearGradient>',
        f'</defs>',
    ]
    # Shaded peak window 10:00 - 14:00 (indices 4..8)
    step = cw / len(vals)
    x_peak0 = pl + 4 * step - 2
    x_peak1 = pl + 9 * step + 2
    out.append(f'<rect x="{x_peak0:.1f}" y="{pt-4}" width="{x_peak1 - x_peak0:.1f}" height="{ch+6}" rx="8" fill="{PAL["blush"]}" fill-opacity="{"0.32" if theme=="light" else "0.14"}"/>')

    # Y grid
    for yv in (25.0, 27.5, 29.0, 30.5):
        yy = sy(yv)
        is_nab = yv in (27.5, 30.5)
        col = PAL["magenta"] if yv == 30.5 else (PAL["mango"] if yv == 27.5 else grid)
        dash = "4,3" if is_nab else "2,3"
        out.append(f'<line x1="{pl}" y1="{yy:.1f}" x2="{width-pr}" y2="{yy:.1f}" stroke="{col}" stroke-width="{"1.3" if is_nab else "0.9"}" stroke-dasharray="{dash}" stroke-opacity="{"0.85" if is_nab else "0.7"}"/>')
        out.append(f'<text x="{pl-6}" y="{yy+3:.1f}" text-anchor="end" fill="{muted}" font-family="PlexMono,monospace" font-size="9.2" font-weight="600">{yv:.1f}°</text>')

    # Bars
    bw = step * 0.68
    for i, (h, v) in enumerate(zip(hrs, vals)):
        bx = pl + i * step + (step - bw) / 2
        by = sy(v)
        bh = pt + ch - by
        if 10 <= h <= 14:
            fill = f"url(#hotBar_{uid})"
        elif v >= 28.0:
            fill = PAL["mango"]
        else:
            fill = f"url(#coolBar_{uid})"
        out.append(f'<rect x="{bx:.1f}" y="{by:.1f}" width="{bw:.1f}" height="{bh:.1f}" rx="4" fill="{fill}"/>')
        if h in (6, 9, 10, 11, 12, 13, 14, 17):
            out.append(f'<text x="{bx+bw/2:.1f}" y="{by-4:.1f}" text-anchor="middle" fill="{PAL["magenta"] if 11<=h<=13 else ink}" font-family="PlexMono,monospace" font-size="8.6" font-weight="700">{v:.1f}</text>')
        out.append(f'<text x="{bx+bw/2:.1f}" y="{pt+ch+14:.1f}" text-anchor="middle" fill="{PAL["coral"] if 10<=h<=14 else muted}" font-family="Poppins,sans-serif" font-size="9.2" font-weight="{"800" if 10<=h<=14 else "600"}">{h:02d}</text>')

    # Labels
    out.append(f'<rect x="{x_peak0+4:.1f}" y="4" width="{x_peak1-x_peak0-8:.1f}" height="22" rx="11" fill="{PAL["magenta"]}"/>')
    out.append(f'<text x="{(x_peak0+x_peak1)/2:.1f}" y="18.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">10–14 = 89,9% JAM KRITIS</text>')
    out.append(f'<text x="{pl+4}" y="{sy(27.5)-4:.1f}" fill="{PAL["mango"]}" font-family="Poppins,sans-serif" font-size="8.4" font-weight="700">NAB Berat 27,5°C</text>')
    out.append(f'<text x="{width-pr}" y="{pt+ch+27}" text-anchor="end" fill="{muted}" font-family="Poppins,sans-serif" font-size="8.5">Jam Lokal (LST) · Rata-rata 8 Kota 2024</text>')
    out.append('</svg>')
    return "".join(out)


def svg_monthly_strip_12m(data: TeduhData, width: int = 520, height: int = 66, theme: str = "light") -> str:
    """Real 12-month working-hour WBGT strip highlighting Feb-Mei & Okt-Nov peaks."""
    vals = data.monthly_mean
    m_lbls = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"]
    n = 12
    gap = 4
    cw = (width - gap * (n - 1)) / n
    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    for i, (m, v) in enumerate(zip(m_lbls, vals)):
        x = i * (cw + gap)
        if v >= 29.25:
            bg, tc = PAL["magenta"], "#FFFFFF"
        elif round(v, 1) >= 29.0:
            bg, tc = PAL["coral"], "#FFFFFF"
        elif v >= 28.4:
            bg, tc = PAL["mango"], "#FFFFFF"
        else:
            bg = PAL["seafoam"] if theme == "light" else PAL["teal"]
            tc = PAL["lagoon"] if theme == "light" else "#FFFFFF"
        out.append(f'<rect x="{x:.1f}" y="2" width="{cw:.1f}" height="{height-18}" rx="6" fill="{bg}"/>')
        out.append(f'<text x="{x+cw/2:.1f}" y="20" text-anchor="middle" fill="{tc}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">{m}</text>')
        out.append(f'<text x="{x+cw/2:.1f}" y="38" text-anchor="middle" fill="{tc}" font-family="PlexMono,monospace" font-weight="600" font-size="9.2">{v:.1f}°</text>')
    # Bottom peak bracket annotations
    x_p1_a, x_p1_b = 1 * (cw + gap), 5 * (cw + gap) - gap
    x_p2_a, x_p2_b = 9 * (cw + gap), 11 * (cw + gap) - gap
    accent_t = PAL["coral"] if theme == "light" else PAL["blush"]
    out.append(f'<line x1="{x_p1_a:.1f}" y1="{height-11}" x2="{x_p1_b:.1f}" y2="{height-11}" stroke="{accent_t}" stroke-width="2"/>')
    out.append(f'<text x="{(x_p1_a+x_p1_b)/2:.1f}" y="{height-1}" text-anchor="middle" fill="{accent_t}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.3">PUNCAK 1 (FEB–MEI)</text>')
    out.append(f'<line x1="{x_p2_a:.1f}" y1="{height-11}" x2="{x_p2_b:.1f}" y2="{height-11}" stroke="{PAL["magenta"] if theme=="light" else PAL["blush"]}" stroke-width="2"/>')
    out.append(f'<text x="{(x_p2_a+x_p2_b)/2:.1f}" y="{height-1}" text-anchor="middle" fill="{PAL["magenta"] if theme=="light" else PAL["blush"]}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.3">PUNCAK 2 (OKT–NOV)</text>')
    out.append('</svg>')
    return "".join(out)


def svg_42yr_trend(data: TeduhData, width: int = 520, height: int = 185, theme: str = "light", uid: str = "tr1") -> str:
    """Real 42-year (1984-2025) national WBGT mean trend + Theil-Sen slope (+0.139 C/decade)."""
    df = data.nat_ann
    yrs = df["year"].values
    vals = df["wbgt_mean"].values
    res = theilslopes(vals, yrs)
    slope, intercept = float(res.slope), float(res.intercept)

    pl, pr, pt, pb = 40, 18, 26, 28
    cw, ch = width - pl - pr, height - pt - pb
    ymin, ymax = 28.3, 30.35

    def sx(y):
        return pl + (y - yrs[0]) / (yrs[-1] - yrs[0]) * cw

    def sy(v):
        return pt + ch - (v - ymin) / (ymax - ymin) * ch

    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    grid = "#D7ECEB" if theme == "light" else "rgba(166,227,224,0.18)"

    pts = [f"{sx(y):.1f},{sy(v):.1f}" for y, v in zip(yrs, vals)]
    area_pts = f"{pl:.1f},{pt+ch:.1f} " + " ".join(pts) + f" {sx(yrs[-1]):.1f},{pt+ch:.1f}"

    out = [
        f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">',
        f'<defs>',
        f'  <linearGradient id="trArea_{uid}" x1="0" y1="0" x2="0" y2="1">',
        f'    <stop offset="0%" stop-color="{PAL["coral"]}" stop-opacity="0.34"/>',
        f'    <stop offset="100%" stop-color="{PAL["aqua"]}" stop-opacity="0.03"/>',
        f'  </linearGradient>',
        f'</defs>',
    ]
    for yv in (28.5, 29.0, 29.5, 30.0):
        yy = sy(yv)
        out.append(f'<line x1="{pl}" y1="{yy:.1f}" x2="{width-pr}" y2="{yy:.1f}" stroke="{grid}" stroke-width="0.9" stroke-dasharray="3,3"/>')
        out.append(f'<text x="{pl-6}" y="{yy+3:.1f}" text-anchor="end" fill="{muted}" font-family="PlexMono,monospace" font-size="9">{yv:.1f}°</text>')

    out.append(f'<polygon points="{area_pts}" fill="url(#trArea_{uid})"/>')
    out.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="{PAL["teal"]}" stroke-width="2.1" stroke-linejoin="round"/>')

    # Theil-Sen trend line
    y0_t = intercept + slope * yrs[0]
    y1_t = intercept + slope * yrs[-1]
    out.append(f'<line x1="{sx(yrs[0]):.1f}" y1="{sy(y0_t):.1f}" x2="{sx(yrs[-1]):.1f}" y2="{sy(y1_t):.1f}" stroke="{PAL["coral"]}" stroke-width="2.4" stroke-dasharray="6,3"/>')

    # Highlight anomaly dots (1998, 2024 peak) + 1984 cleanly placed below line
    for hy, lbl, dy in [(1984, "1984: 28,62°", 15), (1998, "El Niño '98", -10), (2024, "Rekor 2024: 30,02°C", -10)]:
        row = df[df["year"] == hy].iloc[0]
        hx, hpy = sx(hy), sy(row["wbgt_mean"])
        col = PAL["magenta"] if hy == 2024 else (PAL["mango"] if hy == 1998 else PAL["teal"])
        out.append(f'<circle cx="{hx:.1f}" cy="{hpy:.1f}" r="{"4.8" if hy==2024 else "3.6"}" fill="{col}" stroke="#fff" stroke-width="1.5"/>')
        anchor = "end" if hy == 2024 else ("start" if hy == 1984 else "middle")
        tx = hx - 6 if hy == 2024 else (hx + 4 if hy == 1984 else hx)
        out.append(f'<text x="{tx:.1f}" y="{hpy+dy:.1f}" text-anchor="{anchor}" fill="{col}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.6">{lbl}</text>')

    # X axis ticks
    for ty in (1984, 1992, 2000, 2008, 2016, 2025):
        out.append(f'<text x="{sx(ty):.1f}" y="{pt+ch+15:.1f}" text-anchor="middle" fill="{muted}" font-family="PlexMono,monospace" font-size="9">{ty}</text>')

    # Callout badge
    out.append(f'<rect x="{pl+6}" y="4" width="232" height="21" rx="10" fill="{PAL["lagoon"] if theme=="light" else PAL["coral"]}"/>')
    out.append(f'<text x="{pl+122}" y="17.8" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.8">Theil–Sen +0,139°C/dek · 35/38 prov sig.</text>')
    out.append('</svg>')
    return "".join(out)


def svg_cmip6_projection(data: TeduhData, width: int = 500, height: int = 185, theme: str = "light", uid: str = "cm1") -> str:
    """Real CMIP6 2024 -> 2035 -> 2050 dangerous hours (>27.5 C) and stop-work (>30.5 C) comparison."""
    pl, pr, pt, pb = 42, 24, 28, 30
    cw, ch = width - pl - pr, height - pt - pb
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    grid = "#D7ECEB" if theme == "light" else "rgba(166,227,224,0.18)"

    # X positions for 2024, 2035, 2050
    xs = [pl + 20, pl + cw * 0.50, pl + cw - 20]
    ymin, ymax = 600, 2800

    def sy(v):
        return pt + ch - (v - ymin) / (ymax - ymin) * ch

    ssp245_275 = [2362, 2425, 2527]
    ssp585_275 = [2362, 2465, 2613]
    ssp585_305 = [758, 932, 1312]

    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    for yv in (800, 1400, 2000, 2600):
        yy = sy(yv)
        out.append(f'<line x1="{pl}" y1="{yy:.1f}" x2="{width-pr}" y2="{yy:.1f}" stroke="{grid}" stroke-width="0.9" stroke-dasharray="3,3"/>')
        out.append(f'<text x="{pl-6}" y="{yy+3:.1f}" text-anchor="end" fill="{muted}" font-family="PlexMono,monospace" font-size="8.6">{yv}</text>')

    # Shaded uncertainty band between SSP2-4.5 and SSP5-8.5
    band = " ".join(f"{x:.1f},{sy(v):.1f}" for x, v in zip(xs, ssp585_275)) + " " + " ".join(f"{x:.1f},{sy(v):.1f}" for x, v in zip(reversed(xs), reversed(ssp245_275)))
    out.append(f'<polygon points="{band}" fill="{PAL["blush"]}" fill-opacity="0.45"/>')

    # Lines
    p_585 = " ".join(f"{x:.1f},{sy(v):.1f}" for x, v in zip(xs, ssp585_275))
    p_245 = " ".join(f"{x:.1f},{sy(v):.1f}" for x, v in zip(xs, ssp245_275))
    p_305 = " ".join(f"{x:.1f},{sy(v):.1f}" for x, v in zip(xs, ssp585_305))
    out.append(f'<polyline points="{p_585}" fill="none" stroke="{PAL["magenta"]}" stroke-width="3"/>')
    out.append(f'<polyline points="{p_245}" fill="none" stroke="{PAL["mango"]}" stroke-width="2.4" stroke-dasharray="5,3"/>')
    out.append(f'<polyline points="{p_305}" fill="none" stroke="{PAL["coral"]}" stroke-width="2.6"/>')

    # Points + Labels
    for i, (x, lbl_yr) in enumerate(zip(xs, ["2024 (Riil)", "2035", "2050 (CMIP6)"])):
        out.append(f'<text x="{x:.1f}" y="{pt+ch+16}" text-anchor="middle" fill="{ink}" font-family="Montserrat,sans-serif" font-weight="700" font-size="9.5">{lbl_yr}</text>')
        for v, col, dy in [(ssp585_275[i], PAL["magenta"], -9), (ssp585_305[i], PAL["coral"], -8)]:
            out.append(f'<circle cx="{x:.1f}" cy="{sy(v):.1f}" r="4.2" fill="{col}" stroke="#fff" stroke-width="1.4"/>')
            out.append(f'<text x="{x:.1f}" y="{sy(v)+dy:.1f}" text-anchor="middle" fill="{col}" font-family="PlexMono,monospace" font-weight="700" font-size="9.0">{v:,}</text>'.replace(",", "."))
        if i == 2:
            out.append(f'<circle cx="{x:.1f}" cy="{sy(ssp245_275[i]):.1f}" r="3.6" fill="{PAL["mango"]}" stroke="#fff" stroke-width="1.3"/>')
            out.append(f'<text x="{x-6:.1f}" y="{sy(ssp245_275[i])+14:.1f}" text-anchor="end" fill="{PAL["mango"]}" font-family="PlexMono,monospace" font-weight="700" font-size="8.6">SSP2-4.5: 2.527</text>')

    # Compact legend top
    out.append(f'<circle cx="{pl+8}" cy="11" r="4" fill="{PAL["magenta"]}"/><text x="{pl+16}" y="14" fill="{ink}" font-family="Poppins,sans-serif" font-size="8.6" font-weight="700">SSP5-8.5 &gt;27,5°C (+1,48°C)</text>')
    out.append(f'<circle cx="{pl+188}" cy="11" r="4" fill="{PAL["coral"]}"/><text x="{pl+196}" y="14" fill="{ink}" font-family="Poppins,sans-serif" font-size="8.6" font-weight="700">Stop-Work &gt;30,5°C (+73%)</text>')
    out.append('</svg>')
    return "".join(out)


def svg_top_provinces_loss(data: TeduhData, width: int = 480, height: int = 200, n: int = 6, theme: str = "light") -> str:
    """Horizontal bars for Top N provinces economic loss (Rp Triliun/yr) with Low-High sensitivity range."""
    df = data.top_loss.head(n)
    pl, pr, pt, pb = 114, 58, 12, 20
    cw, ch = width - pl - pr, height - pt - pb
    max_x = 46.0
    row_h = ch / n
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    cols = [PAL["magenta"], PAL["coral"], PAL["coral"], PAL["mango"], PAL["mango"], PAL["teal"]]

    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    for i, (_, r) in enumerate(df.iterrows()):
        y = pt + i * row_h
        mid = float(r["kerugian_ekonomi_mid_triliun_rp"])
        lo = float(r["kerugian_ekonomi_low_triliun_rp"])
        hi = float(r["kerugian_ekonomi_high_triliun_rp"])
        name = r["provinsi"].replace("Sumatera ", "Sum. ").replace("Sulawesi ", "Sul. ")
        col = cols[i % len(cols)]
        # Background track
        out.append(f'<rect x="{pl}" y="{y+4:.1f}" width="{cw}" height="{row_h-10:.1f}" rx="4" fill="{PAL["seafoam"] if theme=="light" else "rgba(255,255,255,0.08)"}" fill-opacity="0.32"/>')
        # Mid bar
        bw = mid / max_x * cw
        out.append(f'<rect x="{pl}" y="{y+4:.1f}" width="{bw:.1f}" height="{row_h-10:.1f}" rx="4" fill="{col}"/>')
        # Low-High sensitivity whisker
        x_lo = pl + lo / max_x * cw
        x_hi = pl + min(hi, max_x) / max_x * cw
        ymid = y + 4 + (row_h - 10) / 2
        out.append(f'<line x1="{x_lo:.1f}" y1="{ymid:.1f}" x2="{x_hi:.1f}" y2="{ymid:.1f}" stroke="{ink}" stroke-width="1.4" stroke-opacity="0.7"/>')
        out.append(f'<line x1="{x_hi:.1f}" y1="{ymid-4:.1f}" x2="{x_hi:.1f}" y2="{ymid+4:.1f}" stroke="{ink}" stroke-width="1.4" stroke-opacity="0.7"/>')
        # Province label & value
        out.append(f'<text x="{pl-8}" y="{ymid+3.5:.1f}" text-anchor="end" fill="{ink}" font-family="Poppins,sans-serif" font-weight="700" font-size="10">{name}</text>')
        out.append(f'<text x="{x_hi+6:.1f}" y="{ymid+3.5:.1f}" fill="{col if theme=="light" else PAL["blush"]}" font-family="PlexMono,monospace" font-weight="700" font-size="9.5">Rp {mid:.1f}T</text>')
    foot = (
        "Batang = Tengah (Rp 201,8 T) · Garis = Rentang Low–High (98,2–335,9 T)"
        if width < 505
        else "Batang = Skenario Tengah (Rp 201,8 T) · Garis = Rentang Sensitivitas Low–High (Rp 98,2–335,9 T)"
    )
    out.append(f'<text x="{pl if width >= 505 else 6}" y="{height-4}" fill="{muted}" font-family="Poppins,sans-serif" font-size="8.1">{foot}</text>')
    out.append('</svg>')
    return "".join(out)


def svg_counterfactual_cities(data: TeduhData, width: int = 470, height: int = 190, theme: str = "light") -> str:
    """Real 2024 Backtest: Baseline 08-16 vs Shift+Shelter across 5 signature cities (including Yogya UGM & Pekanbaru & Boven Digoel)."""
    keep = ["Yogyakarta (Sleman/UGM)", "Surabaya", "Semarang", "Tanah Merah (Boven Digoel)", "Pekanbaru"]
    sub = data.cities[data.cities["kota"].isin(keep)].copy()
    sub["ord"] = sub["kota"].apply(lambda k: keep.index(k))
    sub = sub.sort_values("ord")

    pl, pr, pt, pb = 112, 62, 22, 14
    cw, ch = width - pl - pr, height - pt - pb
    max_h = 3000.0
    rh = ch / len(sub)
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]

    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    # Legend
    out.append(f'<rect x="{pl}" y="3" width="10" height="8" rx="2" fill="{PAL["coral"]}"/><text x="{pl+14}" y="10.5" fill="{ink}" font-family="Poppins,sans-serif" font-size="8.6" font-weight="700">Baseline 08–16</text>')
    out.append(f'<rect x="{pl+108}" y="3" width="10" height="8" rx="2" fill="{PAL["teal"]}"/><text x="{pl+122}" y="10.5" fill="{ink}" font-family="Poppins,sans-serif" font-size="8.6" font-weight="700">Shift Pagi + Shelter Teduh</text>')

    for i, (_, r) in enumerate(sub.iterrows()):
        y = pt + i * rh
        lbl = r["kota"].replace("Yogyakarta (Sleman/UGM)", "Yogya (UGM)").replace("Tanah Merah (Boven Digoel)", "Boven Digoel")
        b_v = float(r["jam_bahaya_base"])
        c_v = float(r["jam_bahaya_kombinasi"])
        red = float(r["reduksi_jam_kombinasi_pct"])
        bw = b_v / max_h * cw
        cw_v = c_v / max_h * cw
        bar_h = max(7.5, (rh - 10) / 2)
        out.append(f'<rect x="{pl}" y="{y+2:.1f}" width="{bw:.1f}" height="{bar_h:.1f}" rx="3" fill="{PAL["coral"]}"/>')
        out.append(f'<rect x="{pl}" y="{y+3.5+bar_h:.1f}" width="{cw_v:.1f}" height="{bar_h:.1f}" rx="3" fill="{PAL["teal"]}"/>')
        out.append(f'<text x="{pl-8}" y="{y+bar_h+4:.1f}" text-anchor="end" fill="{ink}" font-family="Poppins,sans-serif" font-weight="700" font-size="9.5">{lbl}</text>')
        out.append(f'<text x="{pl+bw+5:.1f}" y="{y+bar_h+0.5:.1f}" fill="{muted}" font-family="PlexMono,monospace" font-size="8.2">{int(b_v):,}</text>'.replace(",", "."))
        out.append(f'<text x="{pl+cw_v+5:.1f}" y="{y+2*bar_h+2.5:.1f}" fill="{PAL["teal"] if theme=="light" else PAL["aqua"]}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.8">{int(c_v)} jam (-{red:.1f}%)</text>')
    out.append('</svg>')
    return "".join(out)


def svg_donut(
    pct: float,
    color: str,
    size: int = 112,
    center_text: str = "",
    sub_text: str = "",
    track: str = "#DCEEEB",
    ink: str = "#063B4D",
    stroke_w: float = 13.0,
) -> str:
    r = (size - stroke_w) / 2 - 2
    cx = cy = size / 2
    circ = 2 * math.pi * r
    dash = circ * (pct / 100.0)
    lbl = center_text or f"{pct:.0f}%"
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{track}" stroke-width="{stroke_w}"/>
  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="none" stroke="{color}" stroke-width="{stroke_w}"
    stroke-dasharray="{dash:.2f} {circ:.2f}" stroke-linecap="round" transform="rotate(-90 {cx:.1f} {cy:.1f})"/>
  <text x="{cx:.1f}" y="{cy + (2 if not sub_text else -2):.1f}" text-anchor="middle" dominant-baseline="middle"
    fill="{ink}" font-family="Montserrat,sans-serif" font-weight="900" font-size="{size*0.23:.1f}">{lbl}</text>
  {f'<text x="{cx:.1f}" y="{cy + size*0.16:.1f}" text-anchor="middle" fill="{color}" font-family="Poppins,sans-serif" font-weight="700" font-size="{size*0.095:.1f}">{sub_text}</text>' if sub_text else ''}
</svg>'''


def svg_gev_shift(width: int = 440, height: int = 160, theme: str = "light") -> str:
    """Non-Stationary GEV Return Level Shift: 1984 vs 2025 showing 20-yr event (32.16 C) -> every ~1.1 yr."""
    pl, pr, pt, pb = 38, 18, 22, 26
    cw, ch = width - pl - pr, height - pt - pb
    ink = PAL["lagoon"] if theme == "light" else PAL["white"]
    muted = PAL["ink_soft"] if theme == "light" else PAL["seafoam"]
    grid = "#D7ECEB" if theme == "light" else "rgba(166,227,224,0.18)"

    # Return periods on log scale: 1.05 to 50 yrs
    rps = np.geomspace(1.05, 50, 40)
    # Using verified GEV national parameters (anchored to rl20_1984 = 32.16 C -> rp_2025 = 1.12 yr)
    mu0, shift, sig, xi = 31.34, 0.94, 0.36, -0.17
    def gev_rl(rp, mu):
        yp = -np.log(1.0 - 1.0 / rp)
        return mu - (sig / xi) * (1.0 - yp ** (-xi))

    y84 = gev_rl(rps, mu0)
    y25 = gev_rl(rps, mu0 + shift)
    ymin, ymax = 30.8, 33.6

    def sx(rp):
        return pl + (math.log10(rp) - math.log10(1.05)) / (math.log10(50) - math.log10(1.05)) * cw

    def sy(v):
        return pt + ch - (v - ymin) / (ymax - ymin) * ch

    out = [f'<svg width="{width}" height="{height}" viewBox="0 0 {width} {height}" xmlns="http://www.w3.org/2000/svg">']
    for yv in (31.0, 32.0, 33.0):
        yy = sy(yv)
        out.append(f'<line x1="{pl}" y1="{yy:.1f}" x2="{width-pr}" y2="{yy:.1f}" stroke="{grid}" stroke-width="0.9" stroke-dasharray="3,3"/>')
        out.append(f'<text x="{pl-6}" y="{yy+3:.1f}" text-anchor="end" fill="{muted}" font-family="PlexMono,monospace" font-size="8.6">{yv:.0f}°</text>')

    p84 = " ".join(f"{sx(r):.1f},{sy(v):.1f}" for r, v in zip(rps, y84))
    p25 = " ".join(f"{sx(r):.1f},{sy(v):.1f}" for r, v in zip(rps, y25))
    out.append(f'<polyline points="{p84}" fill="none" stroke="{PAL["teal"]}" stroke-width="2.4"/>')
    out.append(f'<polyline points="{p25}" fill="none" stroke="{PAL["magenta"]}" stroke-width="2.8"/>')

    # Horizontal arrow from 20-yr (1984) to ~1.1-yr (2025) at 32.16 C
    y_ref = sy(32.16)
    x_20 = sx(20)
    x_11 = sx(1.18)
    out.append(f'<line x1="{x_20:.1f}" y1="{y_ref:.1f}" x2="{x_11+8:.1f}" y2="{y_ref:.1f}" stroke="{PAL["coral"]}" stroke-width="2" stroke-dasharray="4,2"/>')
    out.append(f'<polygon points="{x_11:.1f},{y_ref:.1f} {x_11+9:.1f},{y_ref-4.5:.1f} {x_11+9:.1f},{y_ref+4.5:.1f}" fill="{PAL["coral"]}"/>')
    out.append(f'<circle cx="{x_20:.1f}" cy="{y_ref:.1f}" r="4.2" fill="{PAL["teal"]}" stroke="#fff" stroke-width="1.3"/>')
    out.append(f'<circle cx="{x_11:.1f}" cy="{y_ref:.1f}" r="4.5" fill="{PAL["magenta"]}" stroke="#fff" stroke-width="1.3"/>')
    out.append(f'<rect x="{(x_11+x_20)/2-72:.1f}" y="{y_ref-22:.1f}" width="144" height="17" rx="8" fill="{PAL["coral"]}"/>')
    out.append(f'<text x="{(x_11+x_20)/2:.1f}" y="{y_ref-10.5:.1f}" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.2">20 thn (1984) → ~1,1 thn (2025)</text>')

    for r_t in (1.1, 2, 5, 10, 20, 50):
        out.append(f'<text x="{sx(r_t):.1f}" y="{pt+ch+14}" text-anchor="middle" fill="{muted}" font-family="PlexMono,monospace" font-size="8.4">{r_t:g}th</text>')

    out.append(f'<text x="{pl+4}" y="13" fill="{PAL["magenta"]}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.8">● Era 2025</text>')
    out.append(f'<text x="{pl+76}" y="13" fill="{PAL["teal"]}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.8">● Era 1984</text>')
    out.append(f'<text x="{width-pr}" y="13" text-anchor="end" fill="{muted}" font-family="PlexMono,monospace" font-size="8.2">LRT=25,66 (p=4,1e-7)</text>')
    out.append('</svg>')
    return "".join(out)


def svg_sunburst_wheel(data: TeduhData, size: int = 310) -> str:
    """SiRASA-inspired iconic radial sunburst wheel showing 38-province WBGT burden & top hotspots around a tropical core."""
    cx = cy = size / 2
    r_in = size * 0.23
    segs = [
        ("Klaster 2 · Padat", 19, 164.9, PAL["coral"], "81,7%"),
        ("Klaster 1 · Kritis", 14, 25.4, PAL["mango"], "12,6%"),
        ("Klaster 3 · Transisi", 3, 11.4, PAL["teal"], "5,7%"),
        ("Quality Gate", 2, 0.1, PAL["seafoam"], "0,1%"),
    ]
    # Also outer ring segments: Top 6 provinces + lainnya
    top6 = [
        ("Jatim", 27.1, PAL["magenta"]),
        ("Jateng", 23.8, PAL["coral"]),
        ("Sumut", 13.8, PAL["peach"]),
        ("Sumsel", 13.7, PAL["mango"]),
        ("Sulsel", 10.5, PAL["olive"]),
        ("33 Prov Lain", 112.9, PAL["teal"]),
    ]
    tot = sum(x[1] for x in top6)
    out = [
        f'<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" xmlns="http://www.w3.org/2000/svg">',
        f'<defs><clipPath id="sbCore"><circle cx="{cx}" cy="{cy}" r="{r_in-4}"/></clipPath></defs>',
    ]
    ang = -90.0
    for idx, (lbl, val, col) in enumerate(top6):
        span = val / tot * 360.0
        a1 = math.radians(ang + 1.1)
        a2 = math.radians(ang + span - 1.1)
        r_out = size * (0.475 if idx < 2 else (0.455 if idx < 5 else 0.41))
        x1, y1 = cx + r_in * math.cos(a1), cy + r_in * math.sin(a1)
        x2, y2 = cx + r_out * math.cos(a1), cy + r_out * math.sin(a1)
        x3, y3 = cx + r_out * math.cos(a2), cy + r_out * math.sin(a2)
        x4, y4 = cx + r_in * math.cos(a2), cy + r_in * math.sin(a2)
        large = 1 if (span - 2.2) > 180 else 0
        d = f"M{x1:.1f},{y1:.1f} L{x2:.1f},{y2:.1f} A{r_out:.1f},{r_out:.1f} 0 {large},1 {x3:.1f},{y3:.1f} L{x4:.1f},{y4:.1f} A{r_in:.1f},{r_in:.1f} 0 {large},0 {x1:.1f},{y1:.1f} Z"
        out.append(f'<path d="{d}" fill="{col}" stroke="#fff" stroke-width="1.8"/>')
        mid_a = math.radians(ang + span / 2)
        lr = r_in + (r_out - r_in) * (0.56 if idx < 5 else 0.52)
        lx, ly = cx + lr * math.cos(mid_a), cy + lr * math.sin(mid_a)
        fs1 = 8.4 if idx in (2, 3, 4) else 9.4
        fs2 = 7.6 if idx in (2, 3, 4) else 8.4
        out.append(f'<text x="{lx:.1f}" y="{ly-1.5:.1f}" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="{fs1}">{lbl}</text>')
        out.append(f'<text x="{lx:.1f}" y="{ly+9.0:.1f}" text-anchor="middle" fill="#fff" font-family="PlexMono,monospace" font-weight="600" font-size="{fs2}">Rp {val:.1f}T</text>')
        ang += span

    # Center tropical photo circle with high-contrast overlay badge
    out.append(f'<image href="{data.img_hero}" x="{cx-r_in}" y="{cy-r_in}" width="{2*r_in}" height="{2*r_in}" preserveAspectRatio="xMidYMid slice" clip-path="url(#sbCore)"/>')
    out.append(f'<circle cx="{cx}" cy="{cy}" r="{r_in-4}" fill="{PAL["lagoon"]}" fill-opacity="0.72" stroke="#fff" stroke-width="3.5"/>')
    out.append(f'<text x="{cx}" y="{cy-14}" text-anchor="middle" fill="{PAL["seafoam"]}" font-family="Poppins,sans-serif" font-weight="700" font-size="9.5">EROSI UPAH / THN</text>')
    out.append(f'<text x="{cx}" y="{cy+9}" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="22">Rp 201,8T</text>')
    out.append(f'<text x="{cx}" y="{cy+25}" text-anchor="middle" fill="{PAL["blush"]}" font-family="PlexMono,monospace" font-weight="600" font-size="8.5">98,2–335,9 T (ILO)</text>')
    out.append('</svg>')
    return "".join(out)


# ---------------------------------------------------------------------------
# BESPOKE TROPICAL VECTOR ILLUSTRATIONS (NO AI TEXT ARTIFACTS!)
# ---------------------------------------------------------------------------
def svg_tropical_corridor_cross_section(width: int = 860, height: int = 335) -> str:
    """
    Signature SiRASA-inspired architectural cross-section illustration of a
    TEDUH-ID Adaptive Tropical Street Corridor (Shift Pagi -> Shelter Teduh -> BPJS BPU).
    Strictly Tropical Vibes Palette!
    """
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 860 335" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="csSky" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FCE5DC"/>
      <stop offset="45%" stop-color="#EEF8F7"/>
      <stop offset="100%" stop-color="#D4F1EF"/>
    </linearGradient>
    <linearGradient id="csSun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{PAL['mango']}"/>
      <stop offset="100%" stop-color="{PAL['coral']}"/>
    </linearGradient>
    <linearGradient id="csShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{PAL['aqua']}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="{PAL['teal']}" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="csGround" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{PAL['lagoon']}"/>
      <stop offset="100%" stop-color="#042632"/>
    </linearGradient>
  </defs>

  <!-- Sky backdrop -->
  <rect width="860" height="252" rx="14" fill="url(#csSky)"/>

  <!-- Distant coastal hills & tropical skyline silhouette -->
  <path d="M0 198 Q120 156 260 185 T540 176 T860 190 L860 252 L0 252 Z" fill="{PAL['seafoam']}" fill-opacity="0.45"/>
  <!-- City silhouettes -->
  <g fill="{PAL['teal']}" fill-opacity="0.22">
    <rect x="28" y="135" width="38" height="115" rx="3"/>
    <rect x="74" y="110" width="46" height="140" rx="3"/>
    <rect x="132" y="148" width="32" height="102" rx="3"/>
    <rect x="688" y="122" width="44" height="128" rx="3"/>
    <rect x="740" y="144" width="38" height="106" rx="3"/>
    <rect x="786" y="118" width="48" height="132" rx="3"/>
  </g>

  <!-- ZONE 1 (LEFT): Midday Heat Sun + WBGT Sensor Totem -->
  <g transform="translate(88, 56)">
    <circle r="38" fill="{PAL['blush']}" fill-opacity="0.5"/>
    <circle r="27" fill="url(#csSun)"/>
    <g stroke="{PAL['mango']}" stroke-width="2.5" stroke-linecap="round">
      <line x1="0" y1="-44" x2="0" y2="-35"/><line x1="31" y1="-31" x2="24" y2="-24"/>
      <line x1="44" y1="0" x2="35" y2="0"/><line x1="-31" y1="-31" x2="-24" y2="-24"/>
      <line x1="-44" y1="0" x2="-35" y2="0"/>
    </g>
    <!-- Heat waves radiating down -->
    <path d="M-24 38 Q-16 48 -24 58 T-24 78" fill="none" stroke="{PAL['coral']}" stroke-width="2" stroke-opacity="0.7"/>
    <path d="M0 40 Q8 50 0 60 T0 80" fill="none" stroke="{PAL['magenta']}" stroke-width="2.2" stroke-opacity="0.75"/>
    <path d="M24 38 Q32 48 24 58 T24 78" fill="none" stroke="{PAL['coral']}" stroke-width="2" stroke-opacity="0.7"/>
  </g>

  <!-- Construction scaffolding / site on left -->
  <g transform="translate(26, 148)">
    <rect x="0" y="20" width="94" height="82" rx="4" fill="{PAL['peach']}" fill-opacity="0.85" stroke="{PAL['coral']}" stroke-width="2"/>
    <rect x="12" y="34" width="22" height="18" rx="2" fill="#fff" fill-opacity="0.85"/>
    <rect x="44" y="34" width="22" height="18" rx="2" fill="#fff" fill-opacity="0.85"/>
    <rect x="12" y="62" width="22" height="18" rx="2" fill="#fff" fill-opacity="0.85"/>
    <rect x="44" y="62" width="22" height="18" rx="2" fill="#fff" fill-opacity="0.85"/>
    <!-- Roof awning -->
    <polygon points="-6,20 100,20 92,8 2,8" fill="{PAL['coral']}"/>
    <!-- Red warning clock sign -->
    <rect x="16" y="-8" width="66" height="17" rx="8" fill="{PAL['magenta']}"/>
    <text x="49" y="3.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.5">10–14 STOP</text>
  </g>

  <!-- WBGT Smart Totem Pole (Callout A) -->
  <g transform="translate(178, 134)">
    <rect x="12" y="26" width="8" height="90" rx="3" fill="{PAL['lagoon']}"/>
    <rect x="0" y="112" width="32" height="8" rx="3" fill="{PAL['lagoon']}"/>
    <!-- Solar panel top -->
    <polygon points="4,22 28,22 24,14 8,14" fill="{PAL['teal']}"/>
    <!-- Black globe WBGT sensor -->
    <circle cx="16" cy="8" r="7" fill="{PAL['lagoon']}" stroke="{PAL['aqua']}" stroke-width="2"/>
    <!-- LED status panel -->
    <rect x="5" y="42" width="22" height="36" rx="4" fill="{PAL['lagoon']}" stroke="{PAL['aqua']}" stroke-width="1.4"/>
    <circle cx="16" cy="52" r="4" fill="{PAL['magenta']}"/>
    <circle cx="16" cy="63" r="4" fill="{PAL['mango']}"/>
    <circle cx="16" cy="72" r="2.5" fill="{PAL['aqua']}"/>
  </g>

  <!-- ZONE 2 (CENTER): Lush Tropical Palm Trees & TEDUH Cooling Shelter Pavilion (Callout B) -->
  <!-- Left Palm Tree -->
  <g transform="translate(268, 92)">
    <path d="M12 158 Q2 108 16 42" fill="none" stroke="#8C6239" stroke-width="9" stroke-linecap="round"/>
    <path d="M16 44 C-18 28 -36 44 -40 62 C-16 54 0 54 16 44 Z" fill="{PAL['olive']}"/>
    <path d="M16 44 C-8 14 14 0 38 6 C24 22 22 32 16 44 Z" fill="{PAL['olive']}"/>
    <path d="M16 44 C42 22 68 34 74 52 C52 46 34 48 16 44 Z" fill="#5A7C32"/>
    <path d="M16 44 C-22 48 -32 72 -24 86 C-8 70 4 58 16 44 Z" fill="#5A7C32"/>
    <!-- Bougainvillea blossoms -->
    <circle cx="-12" cy="54" r="7" fill="{PAL['magenta']}" fill-opacity="0.9"/>
    <circle cx="-4" cy="48" r="5.5" fill="{PAL['blush']}"/>
    <circle cx="38" cy="46" r="6.5" fill="{PAL['magenta']}" fill-opacity="0.85"/>
  </g>

  <!-- Cooling Shade Cone under Shelter -->
  <polygon points="328,130 572,130 598,250 302,250" fill="url(#csShade)"/>

  <!-- TEDUH-ID Modular Cooling Shelter Pavilion -->
  <g transform="translate(324, 114)">
    <!-- Angled double-vented solar + tropical bamboo canopy roof -->
    <polygon points="0,24 128,0 256,24 246,34 128,12 10,34" fill="{PAL['lagoon']}"/>
    <polygon points="22,20 128,3 234,20 226,26 128,11 30,26" fill="{PAL['aqua']}"/>
    <!-- Mist sprayers -->
    <g stroke="{PAL['aqua']}" stroke-width="1.5" stroke-dasharray="2,3" stroke-opacity="0.85">
      <line x1="62" y1="30" x2="54" y2="56"/><line x1="128" y1="22" x2="128" y2="52"/><line x1="194" y1="30" x2="202" y2="56"/>
    </g>
    <!-- Pillars -->
    <rect x="24" y="30" width="9" height="106" rx="2" fill="{PAL['teal']}"/>
    <rect x="222" y="30" width="9" height="106" rx="2" fill="{PAL['teal']}"/>
    <!-- Bench -->
    <rect x="48" y="106" width="110" height="10" rx="3" fill="{PAL['mango']}"/>
    <rect x="56" y="116" width="6" height="20" fill="{PAL['lagoon']}"/>
    <rect x="144" y="116" width="6" height="20" fill="{PAL['lagoon']}"/>
    <!-- Hydration Water Dispenser Station -->
    <rect x="174" y="74" width="34" height="62" rx="6" fill="#FFFFFF" stroke="{PAL['teal']}" stroke-width="2"/>
    <rect x="181" y="82" width="20" height="18" rx="3" fill="{PAL['aqua']}"/>
    <path d="M191 86 C188 91 188 95 191 96 C194 95 194 91 191 86 Z" fill="{PAL['lagoon']}"/>
    <rect x="184" y="108" width="14" height="12" rx="2" fill="{PAL['seafoam']}"/>

    <!-- 2 Resting Workers inside Shelter (Ojol + Construction) -->
    <!-- Ojol driver -->
    <circle cx="80" cy="82" r="8.5" fill="{PAL['peach']}"/>
    <path d="M71 80 C71 72 89 72 89 80 Z" fill="{PAL['olive']}"/> <!-- helmet -->
    <rect x="70" y="91" width="20" height="20" rx="6" fill="{PAL['olive']}"/>
    <!-- Construction worker -->
    <circle cx="122" cy="82" r="8.5" fill="{PAL['peach']}"/>
    <path d="M113 80 C113 72 131 72 131 80 Z" fill="{PAL['mango']}"/> <!-- hard hat -->
    <rect x="112" y="91" width="20" height="20" rx="6" fill="{PAL['teal']}"/>
    <!-- Cool status pill on roof -->
    <rect x="72" y="-12" width="112" height="18" rx="9" fill="{PAL['teal']}"/>
    <text x="128" y="0" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.5">-80% RADIASI SURYA</text>
  </g>

  <!-- Right Palm & Cooling Breeze Corridor (ZONE 3: Morning Shift 06-11 + 15-17 & BPJS BPU) -->
  <g transform="translate(612, 98)">
    <path d="M14 152 Q24 102 10 38" fill="none" stroke="#8C6239" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M10 40 C-22 24 -40 42 -42 58 C-18 50 -2 50 10 40 Z" fill="{PAL['olive']}"/>
    <path d="M10 40 C-4 10 20 -2 42 8 C28 24 22 32 10 40 Z" fill="#5A7C32"/>
    <path d="M10 40 C38 22 64 36 68 54 C46 46 28 46 10 40 Z" fill="{PAL['olive']}"/>
    <circle cx="32" cy="48" r="6" fill="{PAL['magenta']}" fill-opacity="0.85"/>
  </g>

  <!-- Shaded Morning Work / Community Corridor + BPJS BPU Clinic / Posko -->
  <g transform="translate(674, 150)">
    <rect x="0" y="24" width="154" height="76" rx="8" fill="#FFFFFF" stroke="{PAL['teal']}" stroke-width="2.2"/>
    <rect x="0" y="24" width="154" height="22" rx="6" fill="{PAL['teal']}"/>
    <text x="77" y="39" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">POSKO BPU &amp; SHIFT PAGI</text>
    <!-- Shield icon -->
    <path d="M30 56 L44 61 V73 C44 82 37 88 30 91 C23 88 16 82 16 73 V61 Z" fill="{PAL['seafoam']}" stroke="{PAL['lagoon']}" stroke-width="1.8"/>
    <path d="M25 73 L29 77 L36 68" fill="none" stroke="{PAL['lagoon']}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="54" y="67" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.5">BPJS TK BPU</text>
    <text x="54" y="80" fill="{PAL['coral']}" font-family="PlexMono,monospace" font-weight="700" font-size="9.2">Rp 16.800/bln</text>
    <text x="54" y="92" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-weight="600" font-size="8.0">Subsidi APBD Klaster 1–2</text>
  </g>

  <!-- Cooling turquoise breeze arrows flowing across canopy -->
  <path d="M232 96 Q380 76 520 92 T740 84" fill="none" stroke="{PAL['aqua']}" stroke-width="2.6" stroke-dasharray="7,4"/>
  <polygon points="746,84 736,79 737,89" fill="{PAL['aqua']}"/>

  <!-- Subsurface Infrastructure / Data & Policy Cross-Section Band (Bottom Layer!) -->
  <rect x="0" y="250" width="860" height="85" rx="12" fill="url(#csGround)"/>
  <rect x="0" y="246" width="860" height="8" fill="{PAL['olive']}"/>
  <!-- Underground data pipeline along lower edge so text above stays super legible -->
  <line x1="28" y1="322" x2="832" y2="322" stroke="{PAL['aqua']}" stroke-width="4" stroke-linecap="round" stroke-opacity="0.30"/>
  <line x1="28" y1="322" x2="832" y2="322" stroke="{PAL['aqua']}" stroke-width="1.6" stroke-dasharray="8,6"/>

  <!-- 5 Numbered Callout Nodes directly anchored along the cross-section -->
  {''.join([
    f'<g transform="translate({nx}, 264)">'
    f'<circle cx="14" cy="18" r="13" fill="{nc}" stroke="#fff" stroke-width="2"/>'
    f'<text x="14" y="22.5" text-anchor="middle" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="11.5">{num}</text>'
    f'<text x="33" y="13" fill="#fff" font-family="Montserrat,sans-serif" font-weight="800" font-size="9.6">{t1}</text>'
    f'<text x="33" y="26" fill="{PAL["seafoam"]}" font-family="Poppins,sans-serif" font-weight="500" font-size="8.3">{t2}</text>'
    f'<text x="33" y="38" fill="{PAL["blush"]}" font-family="Poppins,sans-serif" font-weight="600" font-size="7.9">{t3}</text>'
    f'</g>'
    for nx, num, nc, t1, t2, t3 in [
      (16,  "1", PAL["magenta"], "Deteksi WBGT", "Sensor + NASA/BMKG", "Baca panas lembap"),
      (184, "2", PAL["coral"],   "Alarm 10–14",  "Permenaker 5/2018",  "Stop-work >30,5°C"),
      (356, "3", PAL["teal"],    "Shelter Teduh","-80% radiasi surya", "Mist & air minum"),
      (524, "4", PAL["olive"],   "Shift Pagi",   "06–11 + 15–17 LST",  "-82,4% jam bahaya"),
      (692, "5", PAL["mango"],   "Proteksi BPU", "Rp 16.800/bln APBD", "Jaring aman informal"),
    ]
  ])}
</svg>'''


def svg_tropical_workers_hero_art(width: int = 440, height: int = 240) -> str:
    """Warm friendly vector illustration of 3 Indonesian outdoor workers (Petani, Konstruksi, Ojol) under shaded palm canopy (for STATANI-inspired Style #5)."""
    return f'''<svg width="{width}" height="{height}" viewBox="0 0 440 240" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="wSun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="{PAL['mango']}" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="{PAL['blush']}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="{PAL['blush']}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="wHill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{PAL['aqua']}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="{PAL['teal']}" stop-opacity="0.22"/>
    </linearGradient>
  </defs>
  <!-- Sunburst glow -->
  <circle cx="330" cy="64" r="78" fill="url(#wSun)"/>
  <circle cx="330" cy="64" r="30" fill="{PAL['mango']}"/>
  <!-- Soft coastal lagoon hill -->
  <path d="M0 190 Q110 148 220 174 T440 162 L440 240 L0 240 Z" fill="url(#wHill)"/>
  <path d="M0 212 Q150 186 290 206 T440 198 L440 240 L0 240 Z" fill="{PAL['olive']}" fill-opacity="0.28"/>

  <!-- Shaded Palm Canopy Arch framing left & top -->
  <g opacity="0.95">
    <path d="M-10 220 Q16 125 68 38" fill="none" stroke="#7A5638" stroke-width="11" stroke-linecap="round"/>
    <path d="M68 42 C110 12 175 10 224 34 C172 32 122 40 68 42 Z" fill="{PAL['olive']}"/>
    <path d="M68 42 C116 32 164 46 202 74 C156 62 114 54 68 42 Z" fill="{PAL['teal']}"/>
    <path d="M68 42 C24 14 -6 24 -22 50 C14 42 40 42 68 42 Z" fill="{PAL['olive']}"/>
    <path d="M68 42 C22 44 -4 68 -12 96 C20 74 44 58 68 42 Z" fill="#5A7C32"/>
    <!-- Bougainvillea accent cluster -->
    <circle cx="104" cy="44" r="8" fill="{PAL['magenta']}"/>
    <circle cx="116" cy="52" r="6" fill="{PAL['blush']}"/>
    <circle cx="94" cy="54" r="6" fill="{PAL['magenta']}"/>
  </g>

  <!-- WORKER 1 (Left): Petani with Bamboo Caping -->
  <g transform="translate(86, 102)">
    <!-- Body -->
    <path d="M18 62 C18 46 62 46 62 62 L68 118 H12 Z" fill="{PAL['teal']}"/>
    <rect x="26" y="66" width="28" height="44" rx="5" fill="{PAL['lagoon']}" fill-opacity="0.25"/>
    <!-- Neck & Head -->
    <rect x="34" y="42" width="12" height="12" rx="4" fill="#E8A988"/>
    <circle cx="40" cy="34" r="16" fill="#F1B797"/>
    <!-- Smile & eyes -->
    <circle cx="34.5" cy="33" r="1.8" fill="{PAL['lagoon']}"/>
    <circle cx="45.5" cy="33" r="1.8" fill="{PAL['lagoon']}"/>
    <path d="M35 40 Q40 44.5 45 40" fill="none" stroke="{PAL['lagoon']}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Bamboo Caping hat -->
    <polygon points="40,0 78,26 2,26" fill="{PAL['mango']}" stroke="#B06820" stroke-width="1.6"/>
    <ellipse cx="40" cy="26" rx="38" ry="6" fill="#C47829"/>
    <!-- Rice stalks in hand -->
    <path d="M64 82 Q80 62 76 42 M66 84 Q86 68 85 50" fill="none" stroke="{PAL['mango']}" stroke-width="2.6" stroke-linecap="round"/>
  </g>

  <!-- WORKER 2 (Center - Hero): Construction Worker with Safety Helmet & Hi-Vis Vest -->
  <g transform="translate(178, 84)">
    <!-- Body + Coral-Mango vest -->
    <path d="M18 68 C18 50 74 50 74 68 L80 136 H12 Z" fill="{PAL['lagoon']}"/>
    <path d="M24 62 H68 L72 130 H20 Z" fill="{PAL['coral']}"/>
    <rect x="20" y="92" width="52" height="7" fill="{PAL['seafoam']}"/>
    <rect x="20" y="108" width="52" height="7" fill="{PAL['seafoam']}"/>
    <!-- Head -->
    <rect x="39" y="46" width="14" height="13" rx="4" fill="#E6A584"/>
    <circle cx="46" cy="35" r="18" fill="#F1B797"/>
    <circle cx="40" cy="35" r="2" fill="{PAL['lagoon']}"/>
    <circle cx="52" cy="35" r="2" fill="{PAL['lagoon']}"/>
    <path d="M40 43 Q46 48 52 43" fill="none" stroke="{PAL['lagoon']}" stroke-width="2" stroke-linecap="round"/>
    <!-- Hard hat -->
    <path d="M26 28 C26 10 66 10 66 28 Z" fill="{PAL['mango']}"/>
    <rect x="22" y="25" width="48" height="6" rx="3" fill="#B86E22"/>
    <rect x="42" y="13" width="8" height="12" rx="2" fill="#FFF3D6" fill-opacity="0.7"/>
    <!-- Thermometer vs WBGT icon badge held -->
    <rect x="64" y="76" width="28" height="36" rx="6" fill="#FFFFFF" stroke="{PAL['lagoon']}" stroke-width="1.8"/>
    <rect x="76" y="82" width="4" height="18" rx="2" fill="{PAL['magenta']}"/>
    <circle cx="78" cy="103" r="5" fill="{PAL['magenta']}"/>
  </g>

  <!-- WORKER 3 (Right): Ojol Courier with Teal Helmet & Smartphone TEDUH-Clock -->
  <g transform="translate(278, 102)">
    <!-- Body (Olive-Teal jacket) -->
    <path d="M18 62 C18 46 64 46 64 62 L70 118 H12 Z" fill="{PAL['olive']}"/>
    <path d="M36 52 H46 V118 H36 Z" fill="{PAL['lagoon']}"/>
    <!-- Head -->
    <rect x="35" y="42" width="12" height="12" rx="4" fill="#E6A584"/>
    <circle cx="41" cy="34" r="16" fill="#F1B797"/>
    <circle cx="35.5" cy="34" r="1.8" fill="{PAL['lagoon']}"/>
    <circle cx="46.5" cy="34" r="1.8" fill="{PAL['lagoon']}"/>
    <path d="M36 41 Q41 45 46 41" fill="none" stroke="{PAL['lagoon']}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Ojol Helmet -->
    <path d="M23 30 C23 11 59 11 59 30 Z" fill="{PAL['teal']}"/>
    <rect x="26" y="22" width="30" height="7" rx="3.5" fill="{PAL['lagoon']}" fill-opacity="0.75"/>
    <!-- Smartphone showing green/aqua TEDUH-Clock -->
    <rect x="54" y="74" width="22" height="34" rx="4" fill="{PAL['lagoon']}" stroke="#fff" stroke-width="1.5"/>
    <rect x="57" y="78" width="16" height="24" rx="2" fill="{PAL['aqua']}"/>
    <circle cx="65" cy="90" r="5" fill="#fff"/>
  </g>

  <!-- Floating WBGT vs Tmax micro-callout pill -->
  <rect x="264" y="16" width="160" height="30" rx="15" fill="{PAL['white']}" fill-opacity="0.95" stroke="{PAL['coral']}" stroke-width="1.8"/>
  <circle cx="281" cy="31" r="7" fill="{PAL['magenta']}"/>
  <text x="294" y="29" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">32°C TERASA BIASA?</text>
  <text x="294" y="40" fill="{PAL['coral']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.0">WBGT sudah &gt;27,5°C!</text>
</svg>'''


def svg_phone_mockup(
    mode: str = "clock",
    width: int = 166,
    height: int = 316,
    city: str = "Yogyakarta (UGM)",
) -> str:
    """Crisp realistic smartphone UI mockup for TEDUH-Clock, TEDUH-Map, or TEDUH-BPU."""
    w, h = 180, 344
    if mode == "clock":
        screen_content = f'''
        <rect x="14" y="34" width="152" height="58" rx="10" fill="{PAL['lagoon']}"/>
        <text x="24" y="51" fill="{PAL['seafoam']}" font-family="Poppins,sans-serif" font-size="7.5" font-weight="600">TEDUH-CLOCK · {city.upper()[:16]}</text>
        <text x="24" y="75" fill="#fff" font-family="Montserrat,sans-serif" font-size="21" font-weight="900">27,1°C</text>
        <rect x="108" y="56" width="50" height="19" rx="9" fill="{PAL['aqua']}"/>
        <text x="133" y="68.5" text-anchor="middle" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-size="8.5" font-weight="900">AMAN</text>
        <text x="24" y="86" fill="{PAL['blush']}" font-family="Poppins,sans-serif" font-size="7.2">Shift Pagi 06–11 + Shelter (-93,8%)</text>

        <text x="16" y="108" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-size="8.5" font-weight="800">JADWAL KERJA AMAN HARI INI</text>
        <!-- 4 status rows -->
        <rect x="14" y="115" width="152" height="36" rx="8" fill="#E8F7F6" stroke="{PAL['teal']}" stroke-width="1.2"/>
        <circle cx="28" cy="133" r="6" fill="{PAL['teal']}"/>
        <text x="40" y="130" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.5">06.00–10.00 · HIJAU AMAN</text>
        <text x="40" y="142" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.3">WBGT 25,1–27,3°C · Kerja penuh</text>

        <rect x="14" y="157" width="152" height="36" rx="8" fill="#FFF4E5" stroke="{PAL['mango']}" stroke-width="1.2"/>
        <circle cx="28" cy="175" r="6" fill="{PAL['mango']}"/>
        <text x="40" y="172" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.5">10.00–11.00 · WASPADA</text>
        <text x="40" y="184" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.3">WBGT 28,4–29,4°C · 75% kerja</text>

        <rect x="14" y="199" width="152" height="40" rx="8" fill="#FCE8F2" stroke="{PAL['magenta']}" stroke-width="1.5"/>
        <circle cx="28" cy="219" r="6" fill="{PAL['magenta']}"/>
        <text x="40" y="215" fill="{PAL['magenta']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="8.5">11.00–14.00 · MERAH STOP</text>
        <text x="40" y="227" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-size="7.2">WBGT &gt;30,5°C · Teduh di Shelter!</text>

        <rect x="14" y="245" width="152" height="36" rx="8" fill="#E8F7F6" stroke="{PAL['olive']}" stroke-width="1.2"/>
        <circle cx="28" cy="263" r="6" fill="{PAL['olive']}"/>
        <text x="40" y="260" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.5">15.00–17.00 · LANJUT SORE</text>
        <text x="40" y="272" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.3">WBGT 26,2–27,5°C · Produktif aman</text>

        <rect x="14" y="290" width="152" height="32" rx="8" fill="{PAL['lagoon']}"/>
        <text x="90" y="304" text-anchor="middle" fill="{PAL['seafoam']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.0">PERMENAKER RI NO. 5/2018</text>
        <text x="90" y="315" text-anchor="middle" fill="#fff" font-family="Poppins,sans-serif" font-size="7.0">Hidrasi 250 ml / 20 menit</text>
        '''
    elif mode == "map":
        screen_content = f'''
        <rect x="14" y="34" width="152" height="44" rx="10" fill="{PAL['teal']}"/>
        <text x="24" y="51" fill="{PAL['seafoam']}" font-family="Poppins,sans-serif" font-size="7.5" font-weight="700">TEDUH-MAP · 38 PROVINSI</text>
        <text x="24" y="68" fill="#fff" font-family="Montserrat,sans-serif" font-size="13" font-weight="900">Atlas Risiko WBGT</text>

        <!-- Stylized mini archipelago map card -->
        <rect x="14" y="85" width="152" height="92" rx="10" fill="#ECF8F7" stroke="{PAL['aqua']}" stroke-width="1.2"/>
        <path d="M24 114 L44 128 L49 138 L38 134 Z" fill="{PAL['coral']}"/>
        <path d="M52 142 L84 146 L82 152 L50 148 Z" fill="{PAL['magenta']}"/>
        <path d="M64 116 L84 112 L88 130 L68 134 Z" fill="{PAL['coral']}"/>
        <path d="M94 120 L106 124 L104 140 L94 136 Z" fill="{PAL['mango']}"/>
        <path d="M124 124 L154 130 L152 146 L126 142 Z" fill="{PAL['mango']}"/>
        <path d="M138 130 L149 133 L147 141 L138 138 Z" fill="{PAL['seafoam']}" stroke="{PAL['lagoon']}" stroke-width="1.3"/>
        <text x="90" y="169" text-anchor="middle" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.8">4 Klaster GMM + Quality Gate</text>

        <text x="16" y="194" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-size="8.2" font-weight="800">TOP SKOR RISIKO TEDUH-ID</text>
        <rect x="14" y="201" width="152" height="28" rx="6" fill="#FCECEB"/>
        <text x="22" y="219" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.2">1. Papua Tengah</text>
        <text x="158" y="219" text-anchor="end" fill="{PAL['magenta']}" font-family="PlexMono,monospace" font-weight="700" font-size="9">79,4</text>

        <rect x="14" y="234" width="152" height="28" rx="6" fill="#FCECEB"/>
        <text x="22" y="252" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.2">2. Kalimantan Barat</text>
        <text x="158" y="252" text-anchor="end" fill="{PAL['coral']}" font-family="PlexMono,monospace" font-weight="700" font-size="9">69,1</text>

        <rect x="14" y="267" width="152" height="28" rx="6" fill="#FFF4E5"/>
        <text x="22" y="285" fill="{PAL['lagoon']}" font-family="Poppins,sans-serif" font-weight="700" font-size="8.2">3. Sumatera Selatan</text>
        <text x="158" y="285" text-anchor="end" fill="{PAL['mango']}" font-family="PlexMono,monospace" font-weight="700" font-size="9">68,6</text>

        <rect x="14" y="300" width="152" height="22" rx="6" fill="{PAL['seafoam']}"/>
        <text x="90" y="314" text-anchor="middle" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="7.6">✓ Papua Pegunungan: 0 hr (Gate)</text>
        '''
    else:  # bpu & simulator
        screen_content = f'''
        <rect x="14" y="34" width="152" height="52" rx="10" fill="{PAL['coral']}"/>
        <text x="24" y="51" fill="{PAL['blush']}" font-family="Poppins,sans-serif" font-size="7.4" font-weight="700">TEDUH-BPU &amp; SHIFT SIM</text>
        <text x="24" y="72" fill="#fff" font-family="Montserrat,sans-serif" font-size="16" font-weight="900">Rp 16.800/bln</text>

        <rect x="14" y="94" width="152" height="68" rx="10" fill="#FDF6F4" stroke="{PAL['peach']}" stroke-width="1.3"/>
        <text x="24" y="111" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.3">EFISIENSI SUBSIDI APBD</text>
        <text x="24" y="130" fill="{PAL['teal']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="15">Rp 6,73 T</text>
        <text x="104" y="130" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.6">Biaya BPU/thn</text>
        <text x="24" y="150" fill="{PAL['magenta']}" font-family="Montserrat,sans-serif" font-weight="900" font-size="15">Rp 183,1 T</text>
        <text x="108" y="150" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.6">Hemat Upah</text>

        <rect x="14" y="170" width="152" height="72" rx="10" fill="#ECF8F7" stroke="{PAL['teal']}" stroke-width="1.2"/>
        <text x="24" y="187" fill="{PAL['lagoon']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.2">SIMULATOR REDUKSI 2024</text>
        <text x="24" y="204" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.6">Shift Pagi Saja</text>
        <rect x="24" y="208" width="54" height="8" rx="4" fill="{PAL['mango']}"/>
        <text x="158" y="215" text-anchor="end" fill="{PAL['mango']}" font-family="PlexMono,monospace" font-weight="700" font-size="8.2">-41,1%</text>
        <text x="24" y="229" fill="{PAL['ink_soft']}" font-family="Poppins,sans-serif" font-size="7.6">Shift + Shelter Teduh</text>
        <rect x="24" y="233" width="94" height="8" rx="4" fill="{PAL['teal']}"/>
        <text x="158" y="240" text-anchor="end" fill="{PAL['teal']}" font-family="PlexMono,monospace" font-weight="700" font-size="8.2">-82,4%</text>

        <rect x="14" y="250" width="152" height="72" rx="10" fill="{PAL['lagoon']}"/>
        <text x="24" y="268" fill="{PAL['aqua']}" font-family="Montserrat,sans-serif" font-weight="800" font-size="8.2">RADAR CMIP6 2050</text>
        <text x="24" y="286" fill="#fff" font-family="Montserrat,sans-serif" font-weight="900" font-size="14">2.613 jam/thn</text>
        <text x="24" y="301" fill="{PAL['blush']}" font-family="Poppins,sans-serif" font-size="7.5">SSP5-8.5 (+1,48°C) · WLF 30,7%</text>
        <text x="24" y="314" fill="{PAL['seafoam']}" font-family="Poppins,sans-serif" font-size="7.2">Siap diuji pilot Yogyakarta/UGM</text>
        '''

    return f'''<svg width="{width}" height="{height}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="phSh_{mode}" x="-12%" y="-8%" width="124%" height="120%">
      <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="{PAL['lagoon']}" flood-opacity="0.26"/>
    </filter>
  </defs>
  <g filter="url(#phSh_{mode})">
    <rect x="4" y="4" width="172" height="336" rx="24" fill="{PAL['lagoon']}" stroke="#12556B" stroke-width="2.5"/>
    <rect x="10" y="10" width="160" height="324" rx="19" fill="#FFFFFF"/>
    <!-- Dynamic island / speaker -->
    <rect x="64" y="16" width="52" height="10" rx="5" fill="{PAL['lagoon']}"/>
    {screen_content}
    <!-- Home bar -->
    <rect x="66" y="328" width="48" height="3.5" rx="1.8" fill="{PAL['lagoon']}" fill-opacity="0.35"/>
  </g>
</svg>'''


def svg_palm_corner(color: str = "#6B8F3D", opacity: float = 0.14, size: int = 180, flip: bool = False) -> str:
    tf = f' transform="translate({size},0) scale(-1,1)"' if flip else ""
    return f'''<svg width="{size}" height="{size}" viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="opacity:{opacity};pointer-events:none;">
  <g{tf}>
    <path d="M28 198C66 146 118 96 196 42" stroke="{color}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M66 154C52 118 60 80 86 52C76 92 78 124 66 154Z" fill="{color}"/>
    <path d="M100 122C94 84 110 50 142 30C124 68 118 96 100 122Z" fill="{color}"/>
    <path d="M134 92C140 60 162 34 196 22C174 52 158 72 134 92Z" fill="{color}"/>
    <path d="M84 142C120 132 156 140 188 164C148 156 116 156 84 142Z" fill="{color}"/>
    <path d="M116 110C152 104 184 114 210 138C174 128 144 126 116 110Z" fill="{color}"/>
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

    # Embed exact 300 DPI metadata & optimize PNG cleanly
    im = Image.open(png_path)
    im.save(png_path, format="PNG", dpi=(300, 300), optimize=True)
    return png_path.stat().st_size, im.size


if __name__ == "__main__":
    d = TeduhData()
    print("Loaded TeduhData OK:", len(d.c38), "provinces,", len(d.nat_ann), "years,", len(d.cities), "cities")
    print("Map SVG len:", len(svg_indonesia_map(d)))
    print("Hourly SVG len:", len(svg_hourly_wbgt_12h(d)))
    print("42yr SVG len:", len(svg_42yr_trend(d)))
    print("QR SVG len:", len(svg_qr_code("https://anavafest.com/teduh-id")))
