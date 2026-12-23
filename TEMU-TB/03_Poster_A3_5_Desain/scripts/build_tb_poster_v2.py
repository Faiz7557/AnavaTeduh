"""
Build & render the flagship TEMU-TB v2.0 Infographic Poster (A3 Portrait:
3508 x 4961 px @ 300 PPI) styled in the unified Warm Pulmonology Editorial 2.0
system (Design Brief v2.0), integrating:
  - 3D Translucent Pulmonology Hero (hero-lungs-3d.png) + 4-of-5 silhouette bar
  - All 7+1 v2.0 editorial charts (G1-G5, G5b, P_G6a/b, P_G7a/b)
  - Kurasi Lanjutan findings: Jalan ke 2030 (-25.6%/yr), SAE 2 Types of Missing
    Cases (8 Reporting Gap vs 22 Detection Gap), Bayesian Hierarchical Jateng,
    CEA Rp38.3jt -> Rp16.0jt & ICER 0.08x GDP/DALY, Transmission Model 2030
    honesty, and strict FDR/DAG discipline (NO Moran's I claim!)
  - 2 REAL live UI screenshots from prototype-tb (Dinkes Petakan + Lapangan CAD)
  - Scannable QR Code to Live Prototype & Claims Audit

Usage:
  py build_tb_poster_v2.py [--team-id KIS21-NICHE] [--qr-url https://temu-tb.vercel.app]
"""
from __future__ import annotations

import argparse
import base64
import io
import subprocess
from pathlib import Path
from PIL import Image
import qrcode
import qrcode.image.svg

ROOT = Path(r"C:\Uner\Lomba\Anava UGM\2026")
SVG_DIR = ROOT / "TEMU-TB" / "02_Blueprint_Infografis" / "svg_tb"
SS_DIR = ROOT / "TEMU-TB" / "03_Poster_A3_5_Desain" / "screenshots"
BRAND_DIR = ROOT / "prototype-tb" / "public" / "brand"

OUT_DIRS = [
    ROOT / "TEMU-TB" / "03_Poster_A3_5_Desain",
    ROOT / "analysis" / "infografis" / "referensi_5_desain_tb",
]
for d in OUT_DIRS:
    d.mkdir(parents=True, exist_ok=True)


def data_uri(path: Path, mime: str = "image/png") -> str:
    raw = path.read_bytes()
    b64 = base64.b64encode(raw).decode("ascii")
    return f"data:{mime};base64,{b64}"


def svg_qr_code(url: str, size: int = 112, fg: str = "#3B1B22", bg: str = "#FFFDFC") -> str:
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=10,
        border=2,
    )
    qr.add_data(url)
    qr.make(fit=True)
    m = qr.get_matrix()
    n = len(m)
    rects = []
    for r_i, row in enumerate(m):
        for c_i, val in enumerate(row):
            if val:
                rects.append(f'<rect x="{c_i}" y="{r_i}" width="1.03" height="1.03" fill="{fg}"/>')
    return (
        f'<svg width="{size}" height="{size}" viewBox="0 0 {n} {n}" xmlns="http://www.w3.org/2000/svg">'
        f'<rect width="{n}" height="{n}" fill="{bg}" rx="1.2"/>'
        + "".join(rects)
        + "</svg>"
    )


def font_face_css() -> str:
    uf = Path(r"C:\Users\Faiz Iqbal\AppData\Local\Microsoft\Windows\Fonts")
    rf_cal = ROOT / "ref-lomba" / "CALIBER-2026" / "penyisihan" / "videos" / "plantpulse-demo" / "assets" / "fonts"
    faces = [
        ("Montserrat", 500, "normal", uf / "Montserrat-Medium.ttf", "truetype"),
        ("Montserrat", 600, "normal", uf / "Montserrat-SemiBold.ttf", "truetype"),
        ("Montserrat", 700, "normal", uf / "Montserrat-Bold.ttf", "truetype"),
        ("Montserrat", 800, "normal", uf / "Montserrat-ExtraBold.ttf", "truetype"),
        ("Montserrat", 900, "normal", uf / "Montserrat-Black.ttf", "truetype"),
        ("PlusJakartaSans", 400, "normal", uf / "PlusJakartaSans-Regular.ttf", "truetype"),
        ("PlusJakartaSans", 400, "italic", uf / "PlusJakartaSans-Italic.ttf", "truetype"),
        ("PlusJakartaSans", 700, "normal", uf / "PlusJakartaSans-Bold.ttf", "truetype"),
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


def svg_sdg_badges(size: int = 34) -> str:
    return f'''<div style="display:flex;gap:6px;align-items:center;">
      <svg width="{size}" height="{size}" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
        <rect width="44" height="44" rx="7" fill="#286B5A"/>
        <text x="6" y="13" fill="#FFFDFC" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">3</text>
        <text x="15" y="10.5" fill="#D4EDE6" font-family="Montserrat,sans-serif" font-weight="700" font-size="4.4">KESEHATAN</text>
        <text x="15" y="15.2" fill="#D4EDE6" font-family="Montserrat,sans-serif" font-weight="700" font-size="4.4">3.3 &amp; 3.8</text>
        <path d="M8 29 H15 L18 21 L22 34 L26 24 L29 29 H36" fill="none" stroke="#FFFDFC" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <svg width="{size}" height="{size}" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
        <rect width="44" height="44" rx="7" fill="#862B62"/>
        <text x="5.5" y="13" fill="#FFFDFC" font-family="Montserrat,sans-serif" font-weight="900" font-size="9">10</text>
        <text x="18" y="10.5" fill="#F6D7EA" font-family="Montserrat,sans-serif" font-weight="700" font-size="4.4">INKLUSI</text>
        <text x="18" y="15.2" fill="#F6D7EA" font-family="Montserrat,sans-serif" font-weight="700" font-size="4.4">TARGET 10.2</text>
        <circle cx="22" cy="29" r="7.5" fill="none" stroke="#FFFDFC" stroke-width="2.1"/>
        <line x1="17.8" y1="27" x2="26.2" y2="27" stroke="#FFFDFC" stroke-width="2.1" stroke-linecap="round"/>
        <line x1="17.8" y1="31" x2="26.2" y2="31" stroke="#FFFDFC" stroke-width="2.1" stroke-linecap="round"/>
      </svg>
    </div>'''


def svg_silhouette_4of5() -> str:
    """Crisp 5-person silhouette bar: 4 solid Deep Oxblood (tercatat) + 1 dashed Coral/White (tak terhitung)."""
    persons = []
    for i in range(5):
        x = i * 32
        if i < 4:
            persons.append(f'''<g transform="translate({x},0)">
              <circle cx="11" cy="6" r="4.5" fill="#3B1B22"/>
              <path d="M3 22 C3 15.5 6.5 12.5 11 12.5 C15.5 12.5 19 15.5 19 22 Z" fill="#3B1B22"/>
            </g>''')
        else:
            persons.append(f'''<g transform="translate({x},0)">
              <circle cx="11" cy="6" r="4.5" fill="#FFFDFC" fill-opacity="0.6" stroke="#862B62" stroke-width="1.6" stroke-dasharray="2.5 2"/>
              <path d="M3 22 C3 15.5 6.5 12.5 11 12.5 C15.5 12.5 19 15.5 19 22 Z" fill="#FFFDFC" fill-opacity="0.6" stroke="#862B62" stroke-width="1.6" stroke-dasharray="2.5 2"/>
              <text x="11" y="20" text-anchor="middle" fill="#862B62" font-family="Montserrat,sans-serif" font-weight="900" font-size="9.5">?</text>
            </g>''')
    return f'<svg width="154" height="24" viewBox="0 0 154 24" xmlns="http://www.w3.org/2000/svg">{"".join(persons)}</svg>'


def build_html(team_id: str, qr_url: str) -> str:
    logo_uri = data_uri(BRAND_DIR / "temu-tb-symbol.svg", "image/svg+xml")
    lungs_uri = data_uri(BRAND_DIR / "hero-lungs-3d.png", "image/png")

    g1_uri = data_uri(SVG_DIR / "G1_celah_25thn_jalan2030.png")
    g2_uri = data_uri(SVG_DIR / "G2_strip_38prov_target90.png")
    g3_uri = data_uri(SVG_DIR / "G3_peta_atlas_montecarlo.png")
    g4_uri = data_uri(SVG_DIR / "G4_paradoks_kaya_tapi_hilang.png")
    g5_uri = data_uri(SVG_DIR / "G5_dua_jenis_kasus_hilang.png")
    g5b_uri = data_uri(SVG_DIR / "G5b_kaskade_3kontras.png")
    pg6a_uri = data_uri(SVG_DIR / "P_G6a_alokasi.png")
    pg6b_uri = data_uri(SVG_DIR / "P_G6b_bayes.png")
    pg7a_uri = data_uri(SVG_DIR / "P_G7a_cad.png")
    pg7b_uri = data_uri(SVG_DIR / "P_G7b_transmisi.png")

    ss1_uri = data_uri(SS_DIR / "ss_poster_dinkes.png")
    ss2_uri = data_uri(SS_DIR / "ss_poster_cad.png")

    qr_svg = svg_qr_code(qr_url, size=94, fg="#3B1B22", bg="#FFFDFC")
    sdg_html = svg_sdg_badges(34)
    sil_svg = svg_silhouette_4of5()

    return f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<title>TEMU·TB v2.0 — Yang Tak Terhitung (KIS ANAVA #21)</title>
<style>
{font_face_css()}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
html, body {{
  width: 1754px; height: 2480px; overflow: hidden;
  background: #F4E9E5;
  font-family: 'PlusJakartaSans', sans-serif;
  color: #3B1B22;
  -webkit-font-smoothing: antialiased;
}}
.page {{
  width: 1754px; height: 2480px;
  display: flex; flex-direction: column;
  padding: 14px 24px 0;
  gap: 8px;
  background:
    radial-gradient(620px 380px at 8% 12%, rgba(253,179,182,0.28), transparent 72%),
    radial-gradient(640px 440px at 94% 68%, rgba(40,107,90,0.08), transparent 72%),
    linear-gradient(180deg, #F6ECE8 0%, #F4E9E5 56%, #F1E5E0 100%);
}}

/* TOP BAR */
.topbar {{
  height: 40px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 4px;
}}
.brand-wrap {{ display: flex; align-items: center; gap: 10px; }}
.brand-wrap img {{ width: 36px; height: 36px; }}
.wordmark {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 21px;
  letter-spacing: -0.02em; color: #3B1B22; line-height: 1;
}}
.wordmark .dot {{ color: #964848; margin: 0 2px; }}
.split-mini {{ height: 3px; width: 72px; margin-top: 3px; background: linear-gradient(90deg, #DA9592 0 46%, #5A3137 46% 100%); border-radius: 2px; }}
.meta-pills {{ display: flex; align-items: center; gap: 8px; }}
.pill-neutral {{
  background: #EFE2DD; border: 1px solid #E3D0CA; color: #3B1B22;
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11px;
  padding: 5px 12px; border-radius: 999px; letter-spacing: 0.03em;
}}
.pill-team {{
  background: #3B1B22; color: #FFFDFC;
  font-family: 'PlexMono', monospace; font-weight: 600; font-size: 11.5px;
  padding: 5px 13px; border-radius: 999px; letter-spacing: 0.04em;
}}

/* ZONA I: HERO BLUSH CARD */
.hero-card {{
  position: relative;
  height: 294px;
  border-radius: 24px;
  background: linear-gradient(112deg, #FDB3B6 0%, #F4A0A7 52%, #D78993 100%);
  border: 1.5px solid rgba(90,49,55,0.16);
  box-shadow: 0 12px 28px -14px rgba(59,27,34,0.28);
  padding: 18px 26px 16px;
  display: grid; grid-template-columns: 1fr 375px; gap: 18px;
  overflow: visible;
}}
.hero-left {{ display: flex; flex-direction: column; justify-content: space-between; z-index: 2; }}
.eyebrow-nested {{
  display: inline-flex; align-items: center; gap: 8px; align-self: flex-start;
  background: rgba(255,253,252,0.52); border: 1px solid rgba(59,27,34,0.16);
  border-radius: 999px; padding: 3px 12px 3px 4px;
}}
.eyebrow-inner {{
  background: #3B1B22; color: #FFFDFC;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.5px;
  padding: 3px 10px; border-radius: 999px; letter-spacing: 0.05em;
}}
.eyebrow-txt {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.8px;
  color: #3B1B22; letter-spacing: 0.03em;
}}
.hero-title {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 62px;
  line-height: 0.96; letter-spacing: -0.03em; color: #3B1B22; margin-top: 4px;
}}
.hero-sub {{
  font-family: 'PlusJakartaSans', sans-serif; font-weight: 700; font-size: 17.5px;
  line-height: 1.25; color: #3B1B22; margin-top: 5px;
}}
.hero-prelude {{
  font-size: 13.5px; line-height: 1.38; color: #3B1B22;
  max-width: 1180px; margin-top: 4px;
}}
.kpi-row {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 8px; }}
.kpi-tile {{
  background: #FFFDFC; border: 1px solid rgba(59,27,34,0.12);
  border-radius: 14px; padding: 9px 14px;
  box-shadow: 0 4px 12px -6px rgba(59,27,34,0.18);
  display: flex; flex-direction: column; justify-content: center;
}}
.kpi-top {{ display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }}
.kpi-num {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 28px;
  line-height: 1.05; letter-spacing: -0.02em; color: #3B1B22;
}}
.kpi-num.coral {{ color: #84363C; }}
.kpi-num.plum {{ color: #6B1F4D; }}
.kpi-badge {{
  font-family: 'PlexMono', monospace; font-size: 9.2px; font-weight: 600;
  padding: 2px 6px; border-radius: 6px; background: #EFE2DD; color: #3B1B22;
}}
.kpi-lbl {{ font-size: 11.4px; font-weight: 700; color: #3B1B22; margin-top: 2px; }}
.kpi-sub {{ font-size: 10.3px; color: #6B484E; margin-top: 1px; }}

.hero-right {{
  position: relative; display: flex; flex-direction: column;
  align-items: center; justify-content: flex-end;
}}
.lungs-3d {{
  position: absolute; top: -20px; right: 42px;
  width: 232px; height: auto;
  filter: drop-shadow(0 12px 18px rgba(59,27,34,0.24));
  z-index: 4;
}}
.sil-pill {{
  position: relative; z-index: 5;
  background: rgba(255,253,252,0.94); border: 1.2px solid rgba(59,27,34,0.16);
  border-radius: 14px; padding: 7px 13px; width: 100%;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  box-shadow: 0 6px 16px -6px rgba(59,27,34,0.22);
}}
.sil-txt {{ font-size: 10.8px; line-height: 1.25; color: #3B1B22; font-weight: 700; }}
.sil-txt span {{ color: #862B62; }}

/* RIBBONS */
.ribbon {{
  height: 31px; border-radius: 999px;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 18px; color: #FFFDFC;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12.2px;
  letter-spacing: 0.04em;
}}
.ribbon.oxblood {{ background: #3B1B22; }}
.ribbon.coral {{ background: #964848; }}
.ribbon.sage {{ background: #286B5A; }}
.ribbon .r-tag {{
  font-family: 'PlexMono', monospace; font-size: 10.5px; font-weight: 600;
  background: rgba(255,255,255,0.16); padding: 2px 9px; border-radius: 999px;
}}

/* CARDS */
.card {{
  background: #FFFDFC; border: 1.2px solid #E3D0CA;
  border-radius: 16px; padding: 10px 13px;
  box-shadow: 0 4px 14px -8px rgba(59,27,34,0.12);
  display: flex; flex-direction: column; overflow: hidden;
}}
.card-head {{
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 5px; flex-shrink: 0; position: relative; z-index: 2;
}}
.card-title {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 13.4px;
  color: #3B1B22; letter-spacing: -0.01em;
}}
.chip {{
  font-family: 'PlexMono', monospace; font-size: 9.5px; font-weight: 600;
  padding: 2px 7px; border-radius: 6px; white-space: nowrap;
}}
.chip.resmi {{ background: #EFE2DD; color: #3B1B22; }}
.chip.hitung {{ background: #FCEAEB; color: #7D2E36; }}
.chip.sim {{ background: #FBF2E3; color: #7A4610; }}
.chip.sage {{ background: #EBF5F1; color: #1D5245; }}
.chip.proto {{ background: #F8EAF3; color: #6B1F4D; }}

.chart-img {{
  width: 100%; height: auto; object-fit: contain; display: block;
}}
.caption-strip {{
  margin-top: 5px; padding-top: 5px; border-top: 1px solid #EFE2DD;
  font-size: 11.2px; line-height: 1.3; color: #3B1B22; flex-shrink: 0;
}}
.caption-strip b {{ color: #84363C; }}
.caption-strip b.sage {{ color: #1D5245; }}
.caption-strip b.ochre {{ color: #7A4610; }}

/* ZONA II */
.zona2 {{ height: 334px; display: grid; grid-template-columns: 1.32fr 1fr; gap: 12px; }}
.zona2 .chart-wrap {{ flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; overflow: hidden; }}
.zona2 .chart-wrap img {{ width: 100%; height: 100%; object-fit: contain; }}

/* ZONA III */
.zona3 {{ height: 794px; display: flex; flex-direction: column; gap: 9px; }}
.tier3a {{ height: 294px; }}
.tier3a .chart-wrap {{ flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; overflow: hidden; }}
.tier3a .chart-wrap img {{ width: 100%; height: 100%; object-fit: contain; }}

.tier3b {{ height: 296px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }}
.tier3b .chart-wrap {{ flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; overflow: hidden; }}
.tier3b .chart-wrap img {{ width: 100%; height: 100%; object-fit: contain; }}

.tier3c {{ height: 186px; display: grid; grid-template-columns: 0.88fr 1.32fr; gap: 12px; }}
.tier3c .chart-wrap {{ flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; overflow: hidden; }}
.tier3c .chart-wrap img {{ width: 100%; height: 100%; object-fit: contain; }}

.cluster-grid {{ display: grid; grid-template-columns: 1fr 1fr; gap: 4px 6px; margin-top: 2px; }}
.cl-row {{
  display: flex; flex-direction: column; gap: 1px;
  padding: 3.5px 7px; border-radius: 7px; font-size: 9.8px; line-height: 1.18;
}}
.cl-top {{ display: flex; align-items: baseline; justify-content: space-between; gap: 4px; }}
.cl-row.sa {{ background: #FEF3F3; border-left: 3.5px solid #7B3440; }}
.cl-row.sb {{ background: #FBF2E3; border-left: 3.5px solid #C97F2E; }}
.cl-row.sc {{ background: #FCEAEB; border-left: 3.5px solid #C94D54; }}
.cl-row.sd {{ background: #F8EAF3; border-left: 3.5px solid #862B62; }}
.cl-row.se {{ background: #EFE2DD; border-left: 3.5px solid #3B1B22; }}
.cl-row.sf {{ background: #EBF5F1; border-left: 3.5px solid #286B5A; }}
.cl-name {{ font-family: 'Montserrat', sans-serif; font-weight: 800; color: #3B1B22; font-size: 9.9px; }}
.cl-stat {{ font-family: 'PlexMono', monospace; font-size: 9.0px; color: #5A3137; font-weight: 600; white-space: nowrap; }}
.cl-act {{ color: #3B1B22; font-size: 9.6px; }}
.legal-strip {{
  margin-top: auto; background: #3B1B22; color: #FFFDFC;
  border-radius: 8px; padding: 4.5px 9px; font-size: 9.8px; line-height: 1.22;
}}
.legal-strip b {{ color: #FDB3B6; }}

/* SPLIT DIVIDER */
.split-bar-full {{
  height: 5px; width: 100%; border-radius: 4px;
  background: linear-gradient(90deg, #DA9592 0 42%, #3B1B22 42% 62%, #286B5A 62% 100%);
}}

/* ZONA IV */
.zona4 {{ height: 782px; display: flex; flex-direction: column; gap: 9px; }}
.tier4a {{
  height: 132px;
  background: #3B1B22; color: #FFFDFC;
  border-radius: 18px; padding: 12px 16px;
  display: grid; grid-template-columns: 370px 1fr; gap: 14px; align-items: center;
  box-shadow: 0 8px 20px -10px rgba(59,27,34,0.35);
}}
.t4a-brand .t-main {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 22px; color: #FFFDFC;
  letter-spacing: -0.02em;
}}
.t4a-brand .t-main span {{ color: #FDB3B6; }}
.t4a-brand .t-tag {{ font-size: 11.4px; line-height: 1.3; color: #F4E9E5; margin-top: 3px; }}
.t4a-badges {{ display: flex; gap: 6px; margin-top: 7px; flex-wrap: wrap; }}
.t4a-badge {{
  font-family: 'PlexMono', monospace; font-size: 9.6px; font-weight: 600;
  padding: 2.5px 8px; border-radius: 999px; background: rgba(255,253,252,0.14); color: #FDB3B6;
}}
.temu-steps {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; height: 100%; }}
.temu-step {{
  background: rgba(255,253,252,0.08); border: 1px solid rgba(253,179,182,0.24);
  border-radius: 12px; padding: 8px 10px;
  display: flex; flex-direction: column; justify-content: flex-start;
}}
.step-top {{ display: flex; align-items: center; gap: 7px; margin-bottom: 4px; }}
.step-ltr {{
  width: 24px; height: 24px; border-radius: 7px;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 13px; color: #FFFDFC;
  flex-shrink: 0;
}}
.step-ltr.t {{ background: #C94D54; }}
.step-ltr.e {{ background: #C97F2E; }}
.step-ltr.m {{ background: #286B5A; }}
.step-ltr.u {{ background: #862B62; }}
.step-name {{ font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.6px; color: #FFFDFC; line-height: 1.15; }}
.step-mod {{ font-family: 'PlexMono', monospace; font-size: 9.4px; color: #FDB3B6; }}
.step-desc {{ font-size: 10.4px; line-height: 1.28; color: #EFE2DD; }}

/* TIER 4B: 3-COLUMN EVIDENCE + LIVE PROTOTYPE */
.tier4b {{ height: 470px; display: grid; grid-template-columns: 1.04fr 1.04fr 0.92fr; grid-template-rows: 470px; gap: 11px; }}
.sub-stack {{ display: flex; flex-direction: column; gap: 5px; flex: 1; min-height: 0; overflow: hidden; }}
.sub-box {{
  background: #FBF5F2; border: 1px solid #EFE2DD; border-radius: 10px;
  padding: 4px 6px; flex: 1 1 0; display: flex; flex-direction: column; min-height: 0; overflow: hidden;
}}
.sub-box-lbl {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 10.2px;
  color: #5A3137; margin-bottom: 2px; flex-shrink: 0;
}}
.sub-box img {{ width: 100%; height: 144px; object-fit: contain; display: block; margin: auto 0; }}
.metric-strip {{
  display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 5px; flex-shrink: 0;
}}
.m-pill {{
  background: #EBF5F1; border: 1px solid rgba(40,107,90,0.26); border-radius: 8px;
  padding: 5px 8px; font-size: 10.1px; line-height: 1.22; color: #1D5245;
}}
.m-pill.ochre {{ background: #FBF2E3; border-color: rgba(201,127,46,0.28); color: #7A4610; }}
.m-pill b {{ font-family: 'Montserrat', sans-serif; font-size: 12.2px; display: block; }}

/* LIVE PROTOTYPE COLUMN */
.proto-col {{
  background: #FFFDFC; border: 1.4px solid #3B1B22;
  border-radius: 16px; padding: 9px 11px;
  display: flex; flex-direction: column; gap: 7px;
  box-shadow: 0 6px 18px -8px rgba(59,27,34,0.20);
}}
.ss-frame {{
  border-radius: 10px; overflow: hidden; border: 1.4px solid #E3D0CA;
  background: #3B1B22; display: flex; flex-direction: column;
}}
.ss-bar {{
  background: #3B1B22; color: #FFFDFC; padding: 3px 8px;
  font-family: 'PlexMono', monospace; font-size: 9.2px; font-weight: 600;
  display: flex; align-items: center; justify-content: space-between;
}}
.ss-bar .tag-p {{ background: #862B62; color: #FFFDFC; padding: 1px 5px; border-radius: 4px; font-size: 8.5px; }}
.ss-bar .tag-s {{ background: #286B5A; color: #FFFDFC; padding: 1px 5px; border-radius: 4px; font-size: 8.5px; }}
.ss-frame img {{ width: 100%; height: 146px; object-fit: cover; object-position: top center; display: block; }}

.qr-card {{
  margin-top: auto;
  background: #F4E9E5; border: 1.3px solid #964848; border-radius: 12px;
  padding: 7px 9px; display: flex; align-items: center; gap: 10px;
}}
.qr-meta .qr-h {{
  font-family: 'Montserrat', sans-serif; font-weight: 900; font-size: 11.8px; color: #3B1B22;
}}
.qr-meta .qr-p {{ font-size: 10.1px; line-height: 1.28; color: #5A3137; margin-top: 2px; }}
.qr-meta .qr-url {{
  font-family: 'PlexMono', monospace; font-size: 9.3px; font-weight: 600;
  color: #286B5A; margin-top: 3px;
}}

/* TIER 4C: ECOSYSTEM, HONEST LIMITS & CONCLUSION */
.tier4c {{ height: 162px; display: grid; grid-template-columns: 0.98fr 0.98fr 1.24fr; gap: 11px; }}
.t4c-card {{
  background: #FFFDFC; border: 1.2px solid #E3D0CA; border-radius: 14px;
  padding: 10px 13px; display: flex; flex-direction: column;
}}
.t4c-card.sage-top {{ border-top: 4px solid #286B5A; }}
.t4c-card.plum-top {{ border-top: 4px solid #862B62; background: #FDF9FB; }}
.t4c-card.concl {{
  background: linear-gradient(135deg, #3B1B22 0%, #5A3137 100%);
  border: none; color: #FFFDFC;
}}
.t4c-h {{
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 12.2px;
  margin-bottom: 5px; letter-spacing: 0.02em;
}}
.t4c-card.sage-top .t4c-h {{ color: #1D5245; }}
.t4c-card.plum-top .t4c-h {{ color: #6B1F4D; }}
.t4c-card.concl .t4c-h {{ color: #FDB3B6; }}
.t4c-list {{ list-style: none; display: flex; flex-direction: column; gap: 4px; font-size: 10.7px; line-height: 1.28; color: #3B1B22; }}
.t4c-list li {{ padding-left: 11px; text-indent: -11px; }}
.t4c-list li::before {{ content: "▪ "; color: #964848; font-weight: 800; }}
.t4c-card.plum-top .t4c-list li::before {{ color: #862B62; }}
.concl-body {{ font-size: 11.7px; line-height: 1.38; color: #F4E9E5; }}
.concl-body b {{ color: #FDB3B6; }}
.concl-quote {{
  margin-top: auto; padding-top: 5px; border-top: 1px solid rgba(253,179,182,0.28);
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.4px; color: #FFFDFC;
}}

/* FOOTER SAFE-ZONE */
.footer {{
  margin-top: auto;
  margin-left: -24px; margin-right: -24px;
  height: 56px;
  background: #3B1B22; color: #F4E9E5;
  padding: 0 28px;
  display: flex; align-items: center; justify-content: space-between; gap: 14px;
  border-top: 3px solid #DA9592;
}}
.f-src {{ font-size: 9.7px; line-height: 1.3; color: #EFE2DD; max-width: 1190px; }}
.f-src b {{ color: #FDB3B6; }}
.f-right {{
  display: flex; align-items: center; gap: 10px; flex-shrink: 0;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.5px; color: #FFFDFC;
}}
.f-pill {{
  background: #286B5A; color: #FFFDFC; padding: 4px 11px; border-radius: 999px;
  font-family: 'PlexMono', monospace; font-size: 10.5px;
}}
</style>
</head>
<body>
<div class="page">

  <!-- TOP COMPETITION BAR -->
  <div class="topbar">
    <div class="brand-wrap">
      <img src="{logo_uri}" alt="TEMU-TB"/>
      <div>
        <div class="wordmark">TEMU<span class="dot">·</span>TB</div>
        <div class="split-mini"></div>
      </div>
      <div class="pill-neutral">ATLAS KASUS HILANG TB INDONESIA · SUBTEMA: SOCIAL INEQUALITY</div>
    </div>
    <div class="meta-pills">
      <div class="pill-neutral">KIS ANAVA #21 · FMIPA UGM</div>
      <div class="pill-team">{team_id} · TIM NICHE · UNAIR</div>
      {sdg_html}
    </div>
  </div>

  <!-- ZONA I: HEADER & HERO HOOK (13%) -->
  <section class="hero-card">
    <div class="hero-left">
      <div>
        <div class="eyebrow-nested">
          <span class="eyebrow-inner">INDONESIA IN DATA</span>
          <span class="eyebrow-txt">SDG 3.3 (AKHIRI TB) · SDG 3.8 (UHC) · SDG 10.2 (INKLUSI AKSES)</span>
        </div>
        <h1 class="hero-title">YANG TAK TERHITUNG</h1>
        <div class="hero-sub">Membedah Dua Jenis Kasus TB yang Hilang di Indonesia &amp; Mengarahkan Skrining Berbasis Data Menuju 2030</div>
        <p class="hero-prelude">
          Tahun 2024, Indonesia mencetak rekor penemuan <b>839 ribu kasus TB</b>—tertinggi sejak 2000. Namun di balik rekor itu, <b>±241 ribu penderita per tahun</b> tetap tak tercatat dan terus menularkan di sekitarnya. Menemukan mereka menuntut aksi berbeda untuk tiap jenis kehilangan.
        </p>
      </div>
      <div class="kpi-row">
        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-num coral">±241 rb</span><span class="kpi-badge">WHO 2024</span></div>
          <div class="kpi-lbl">Kasus TB tak tercatat per tahun</div>
          <div class="kpi-sub">Rentang 66–391 rb · akumulasi 3,80 jt (2015–2024)</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-num plum">±345</span><span class="kpi-badge">JIWA / HARI</span></div>
          <div class="kpi-lbl">Kematian akibat TB di Indonesia</div>
          <div class="kpi-sub">126 rb kematian/thn · ~10% celah notifikasi global</div>
        </div>
        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-num">2 / 38</span><span class="kpi-badge">BPS 2025</span></div>
          <div class="kpi-lbl">Provinsi mencapai target TC 90%</div>
          <div class="kpi-sub">TC nasional stagnan 79% · stabilitas ρ = +0,95</div>
        </div>
      </div>
    </div>
    <div class="hero-right">
      <img class="lungs-3d" src="{lungs_uri}" alt="3D Paru-Paru Kaca Koral TEMU-TB"/>
      <div class="sil-pill">
        {sil_svg}
        <div class="sil-txt">4 dari 5 tercatat (79%)<br/><span>1 dari 5 tak terhitung</span></div>
      </div>
    </div>
  </section>

  <!-- PITA 1 -->
  <div class="ribbon oxblood">
    <span>01 · DI BALIK REKOR PENEMUAN TERBESAR SEJAK 2000, JARAK MENUJU ELIMINASI 2030 MASIH TERBENTANG LEBAR</span>
    <span class="r-tag">LATAR BELAKANG · WHO 2000–2024 &amp; BPS 2025</span>
  </div>

  <!-- ZONA II: LATAR BELAKANG (17%) -->
  <section class="zona2">
    <div class="card">
      <div class="card-head">
        <span class="card-title">G1 · 25 Tahun Celah Nasional &amp; Realitas "Jalan ke 2030"</span>
        <span class="chip resmi">DATA RESMI + SIMULASI</span>
      </div>
      <div class="chart-wrap"><img src="{g1_uri}" alt="25 Tahun Celah WHO & Jalan ke 2030"/></div>
      <div class="caption-strip">
        Menuju CDR 90% butuh <b>+133 rb kasus/thn</b> (basis WHO 2024). Target Perpres 67/2021 (<b>65/100rb</b>) menuntut turun <b>−25,6%/thn</b>, padahal tren 2015–2024 justru <b>naik +1,8%/thn</b> (proyeksi 2030: 365/100rb).
      </div>
    </div>
    <div class="card">
      <div class="card-head">
        <span class="card-title">G2 · Ketimpangan 38 Provinsi yang Menetap</span>
        <span class="chip resmi">BPS 2024–2025</span>
      </div>
      <div class="chart-wrap"><img src="{g2_uri}" alt="38 Provinsi TC 2025 vs Target 90%"/></div>
      <div class="caption-strip">
        <b>95% provinsi (36/38)</b> gagal capai target 90%; hanya Jabar (97%) &amp; Banten (112%*). 7/10 terbawah tetap sama 2024–2025 (<b>ρ = +0,95</b>); pada laju nasional hanya <b>11/38</b> capai 90% di 2030.
      </div>
    </div>
  </section>

  <!-- PITA 2 -->
  <div class="ribbon coral">
    <span>02 · DI MANA KASUS HILANG MENUMPUK — DAN MENGAPA CARA MENEMUKANNYA TIDAK BISA SERAGAM?</span>
    <span class="r-tag">PEMBAHASAN · ATLAS, MONTE CARLO, SAE &amp; 6 SEGMEN MATCH</span>
  </div>

  <!-- ZONA III: PEMBAHASAN (33%) -->
  <section class="zona3">
    <!-- TIER 3A: ATLAS + MONTE CARLO -->
    <div class="card tier3a">
      <div class="card-head">
        <span class="card-title">G3 · Atlas Porsi Hilang 38 Provinsi (BPS 2025), Klaster LISA Jawa (FDR) &amp; Uji Penyebut Monte Carlo 20.000 Skenario</span>
        <span class="chip hitung">H1 HOLM p = 0,034 · 20.000 SKENARIO</span>
      </div>
      <div class="chart-wrap"><img src="{g3_uri}" alt="Peta 38 Provinsi dan Uji Monte Carlo"/></div>
      <div class="caption-strip">
        <b>47% provinsi (16/34)</b> menampung <b>80%</b> kasus hilang (2022) &amp; <b>Theil antar-3 wilayah = 46%</b>. Karena penyebut subnasional rapuh (TC &gt;100%), uji 20.000 Monte Carlo membuktikan <b class="sage">Jatim &amp; Jateng konsisten Top-5 (P ≥ 99%)</b>, sedangkan Sumut berayun peringkat 2–19. <i>(Moran's I gagal FDR q = 0,235; hanya klaster LISA Jawa lolos FDR yang ditampilkan.)</i>
      </div>
    </div>

    <!-- TIER 3B: TWO PLOT TWISTS -->
    <div class="tier3b">
      <div class="card">
        <div class="card-head">
          <span class="card-title">G4 · Plot Twist #1: "Kaya Tapi Hilang" &amp; Irisan Beban Diabetes</span>
          <span class="chip hitung">BPS 2025 + SKI 2023</span>
        </div>
        <div class="chart-wrap"><img src="{g4_uri}" alt="Paradoks Kaya Tapi Hilang"/></div>
        <div class="caption-strip">
          Tak ada asosiasi terdeteksi antara kemiskinan/IPM &amp; penemuan di tingkat provinsi (<b>ρ IPM = −0,03</b>; DAG: efek kausal tak teridentifikasi). <b>9 prov ber-IPM tinggi</b> berpenemuan rendah (Kepri 80,5/50%, Kaltim 79,4/52%), dan <b class="ochre">7 di antaranya ber-PAF Diabetes tinggi</b> (WHO: rokok 152 rb, gizi 84 rb, DM 77 rb) → pintu skrining lewat CKG/Prolanis!
        </div>
      </div>
      <div class="card">
        <div class="card-head">
          <span class="card-title">G5 · Plot Twist #2: Dua Jenis Kasus Hilang (Triangulasi SKI 2023)</span>
          <span class="chip sim">SAE FAY–HERRIOT · RASIO 1,06</span>
        </div>
        <div class="chart-wrap"><img src="{g5_uri}" alt="Dua Jenis Kasus Hilang"/></div>
        <div class="caption-strip">
          Triangulasi SKI 2023 (EBLUP galat turun 12%) vs notifikasi memecah masalah: <b class="ochre">8 prov Celah Pelaporan</b> (Papua, NTT, Kalsel, DIY, Sulbar, NTB, Bengkulu, Aceh — terdiagnosis, tak masuk SITB) vs <b>22 prov Celah Penemuan</b> (belum terdiagnosis). <i>Indikator laporan diri SKI, bukan angka under-reporting resmi.</i>
        </div>
      </div>
    </div>

    <!-- TIER 3C: CASCADE + 6 MATCH SEGMENTS -->
    <div class="tier3c">
      <div class="card">
        <div class="card-head">
          <span class="card-title">Kaskade 100 Kasus: Menemukan ≠ Menyembuhkan</span>
          <span class="chip hitung">ρ TSR–terpencil = −0,56</span>
        </div>
        <div class="chart-wrap"><img src="{g5b_uri}" alt="Kaskade 3 Kontras"/></div>
      </div>
      <div class="card">
        <div class="card-head">
          <span class="card-title">Jembatan Solusi: 6 Segmen MATCH (Koreksi DOB Papua 2022) → Paket Aksi</span>
          <span class="chip sage">MODEL 1 v2 · 38 PROV</span>
        </div>
        <div class="cluster-grid">
          <div class="cl-row sa"><div class="cl-top"><span class="cl-name">A · Kaya Tapi Hilang</span><span class="cl-stat">7 prov · Kepri, Kaltim…</span></div><div class="cl-act">ACF luar jam kerja <b>industri (Permenaker 13/22) &amp; TB–DM</b></div></div>
          <div class="cl-row sb"><div class="cl-top"><span class="cl-name">B · Celah Pelaporan</span><span class="cl-stat">7 prov · DIY, NTT, Aceh…</span></div><div class="cl-act"><b>TEMU-Lapor:</b> audit BPJS/OAT vs SITB &amp; rujuk balik DPPM</div></div>
          <div class="cl-row sc"><div class="cl-top"><span class="cl-name">C · Celah Penemuan</span><span class="cl-stat">16 prov · Jatim, Jateng…</span></div><div class="cl-act"><b>MILP Adil v2b</b> per kawasan + sasaran NNS (kontak 43, DM 96)</div></div>
          <div class="cl-row sd"><div class="cl-top"><span class="cl-name">D · Terpencil-Miskin</span><span class="cl-stat">5 prov · Papua Non-Peg.</span></div><div class="cl-act">DOB 2022 dikoreksi → <b>logistik TCM/SITRUST + retensi OAT</b></div></div>
          <div class="cl-row se"><div class="cl-top"><span class="cl-name">E · Dua Celah Ekstrem</span><span class="cl-stat">1 prov · Papua Peg. 23/100</span></div><div class="cl-act"><b>Paket Ganda 3T:</b> portabel + <b>PMO OAT 6 bln + TB–HIV</b></div></div>
          <div class="cl-row sf"><div class="cl-top"><span class="cl-name">F · Memadai (Audit)</span><span class="cl-stat">2 prov · Jabar 97, Banten 112%*</span></div><div class="cl-act"><b>Audit bakteriologis</b> (cegah overdiagnosis) &amp; <b>TPT 3HP</b> kontak</div></div>
        </div>
        <div class="legal-strip">
          <b>JANGKAR KEBIJAKAN &amp; GEOGRAFI:</b> Perpres RI 67/2021 · WHO Screening Module 2 (CAD usia ≥15 th) · Keterpencilan memukul retensi OAT (<b>ρ TSR = −0,56</b>) 3× lebih kuat daripada penemuan (ρ TC = −0,19); 4 DOB Papua 2022 dikoreksi dari warisan induk.
        </div>
      </div>
    </div>
  </section>

  <!-- DUAL-TONE SPLIT DIVIDER + PITA 3 -->
  <div class="split-bar-full"></div>
  <div class="ribbon sage">
    <span>03 · TEMU·TB v2.0: ORKESTRATOR CAD-AGNOSTIC END-TO-END — SESUAIKAN AKSI DENGAN JENIS KEHILANGANNYA</span>
    <span class="r-tag">SOLUSI · MILP ADIL v2b, CAD-AGNOSTIC, LTFU 6 BLN &amp; LIVE DEMO</span>
  </div>

  <!-- ZONA IV: SOLUSI, BUKTI & PROTOTIPE HIDUP (37%) -->
  <section class="zona4">
    <!-- TIER 4A: T.E.M.U ARCHITECTURE -->
    <div class="tier4a">
      <div class="t4a-brand">
        <div class="t-main">TEMU<span>·</span>TB <span style="font-size:13px;font-weight:700;color:#EFE2DD;">| Orkestrator v2.0</span></div>
        <div class="t-tag"><i>"Menemukan yang hilang dengan cara tepat — lalu mengawal retensi OAT 6 bulan &amp; TPT 3HP hingga tuntas."</i></div>
        <div class="t4a-badges">
          <span class="t4a-badge">CAD-AGNOSTIC</span>
          <span class="t4a-badge">0 HP PASIEN</span>
          <span class="t4a-badge">SITB · SATUSEHAT</span>
        </div>
      </div>
      <div class="temu-steps">
        <div class="temu-step">
          <div class="step-top"><div class="step-ltr t">T</div><div><div class="step-name">Telusuri</div><div class="step-mod">TEMU-Peta</div></div></div>
          <div class="step-desc">6 Segmen MATCH 38 prov (koreksi DOB Papua 2022) + Monte Carlo 20k pemisah DPPM vs ACF vs 3T.</div>
        </div>
        <div class="temu-step">
          <div class="step-top"><div class="step-ltr e">E</div><div><div class="step-name">Evaluasi</div><div class="step-mod">TEMU-Rute</div></div></div>
          <div class="step-desc">Koreksi gravitasi lintas batas RS kota + <b>MILP Adil v2b</b> (NNS, ekuitas 7/7 Bayes, batas lab TCM).</div>
        </div>
        <div class="temu-step">
          <div class="step-top"><div class="step-ltr m">M</div><div><div class="step-name">Mobilisasi &amp; Lapor</div><div class="step-mod">TEMU-Baca · Lapor</div></div></div>
          <div class="step-desc">Adaptor <b>TBScreen.AI UGM</b> + gerbang WHO ≥15 th, 3-zona, OOD · audit DPPM klaim BPJS/OAT→SITB.</div>
        </div>
        <div class="temu-step">
          <div class="step-top"><div class="step-ltr u">U</div><div><div class="step-name">Ukur Tuntas</div><div class="step-mod">TEMU-Lacak</div></div></div>
          <div class="step-desc">Retensi OAT 6 bln + skor <b>Cox PH LTFU</b> (AUROC 0,71–0,77) + kaskade kontak→TPT 3HP &amp; Papua 3T.</div>
        </div>
      </div>
    </div>

    <!-- TIER 4B: 3-COL EVIDENCE + REAL SCREENSHOTS & QR -->
    <div class="tier4b">
      <!-- COL 1: JATENG CASE STUDY -->
      <div class="card">
        <div class="card-head">
          <span class="card-title">G6 · Studi Kasus Jateng: Gravitasi &amp; MILP Adil v2b</span>
          <span class="chip sim">MODEL 2 v2 · SIMULASI</span>
        </div>
        <div class="sub-stack">
          <div class="sub-box">
            <div class="sub-box-lbl">Finite-Pool 4 Unit × 220 Hr: MILP Adil v2b vs Greedy &amp; Proporsional</div>
            <img src="{pg6a_uri}" alt="Optimasi Alokasi MILP Adil v2b Jateng"/>
          </div>
          <div class="sub-box">
            <div class="sub-box-lbl">7 Kab Bayes P(TC&lt;70%)≥0,9 + Koreksi Gravitasi &amp; Hari MILP v2b</div>
            <img src="{pg6b_uri}" alt="Bayesian Hierarkis & Gravitasi 7 Kabupaten Jateng"/>
          </div>
        </div>
        <div class="metric-strip">
          <div class="m-pill"><b>2.602 Kasus (3,90×)</b>Uplift NNS 1,85× · 7/7 Bayes · ≤140 hr</div>
          <div class="m-pill ochre"><b>Rp28,8 jt → Rp7,4 jt</b>Price of Fairness 2,26% (vs 2.663)</div>
        </div>
      </div>

      <!-- COL 2: CAD-AGNOSTIC & TRANSMISSION 2030 -->
      <div class="card">
        <div class="card-head">
          <span class="card-title">G7 · Triase CAD-Agnostic &amp; Realitas 2030</span>
          <span class="chip sim">MODEL 3–4 v2 · LATEN 30%</span>
        </div>
        <div class="sub-stack">
          <div class="sub-box">
            <div class="sub-box-lbl">Rujukan TCM / 150 Orang: CAD WHO, TBScreen UGM &amp; Subgrup</div>
            <img src="{pg7a_uri}" alt="Efisiensi Triase CAD-Agnostic dan Validasi Eksternal"/>
          </div>
          <div class="sub-box">
            <div class="sub-box-lbl">Transmisi v2 Berstruktur Risiko (Laten 30%): CDR + TSR + TPT 3HP</div>
            <img src="{pg7b_uri}" alt="Skenario Model Transmisi v2 2024-2035"/>
          </div>
        </div>
        <div class="metric-strip">
          <div class="m-pill"><b>−753 s.d. −883 rb Mati</b>+194 rb jiwa ekstra dari TSR 90%</div>
          <div class="m-pill ochre"><b>ICER 0,08× PDB · LTFU 0,77</b>Papua TSR 55%→68% · hemat 72–82% baca</div>
        </div>
      </div>

      <!-- COL 3: REAL LIVE PROTOTYPE + QR -->
      <div class="proto-col">
        <div class="card-head" style="margin-bottom:0;">
          <span class="card-title">Prototipe Web v2.0 (Tangkapan Layar Asli)</span>
          <span class="chip proto">LIVE DEMO</span>
        </div>
        <div class="ss-frame">
          <div class="ss-bar"><span>DINKES · 6 SEGMEN MATCH &amp; KOREKSI DOB PAPUA</span><span class="tag-s">MODEL 1 v2</span></div>
          <img src="{ss1_uri}" alt="Tangkapan layar Dinkes TEMU-Peta 6 Segmen MATCH"/>
        </div>
        <div class="ss-frame">
          <div class="ss-bar"><span>LAPANGAN · CAD-AGNOSTIC, 3-ZONA &amp; GRAD-CAM</span><span class="tag-p">PROTOTIPE</span></div>
          <img src="{ss2_uri}" alt="Tangkapan layar Lapangan CAD-Agnostic 3-Zona & Grad-CAM"/>
        </div>
        <div class="qr-card">
          {qr_svg}
          <div class="qr-meta">
            <div class="qr-h">COBA LIVE DEMO &amp; AUDIT 50 KLAIM</div>
            <div class="qr-p">Tanpa login · 2 peran operasional (Dinkes &amp; Lapangan) + 1 halaman Lampiran Audit (50 klaim, 68 parameter).</div>
            <div class="qr-url">{qr_url.replace("https://", "")}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- TIER 4C: ECOSYSTEM, HONEST LIMITS & CONCLUSION -->
    <div class="tier4c">
      <div class="t4c-card sage-top">
        <div class="t4c-h">EKOSISTEM, SKALA &amp; VALIDASI LOKAL</div>
        <ul class="t4c-list">
          <li><b>Kemenkes P2P &amp; Dinkes:</b> Orkestrator terhubung ke SITB &amp; SATUSEHAT (FHIR R4); 0 HP pasien.</li>
          <li><b>Puskesmas, CKG/Prolanis &amp; Industri:</b> Sasaran NNS tinggi (kontak 43, DM 96, Permenaker 13/2022).</li>
          <li><b>RS/Klinik Swasta (DPPM):</b> Audit rekonsiliasi klaim BPJS/OAT vs SITB di 7+1 prov celah pelaporan.</li>
          <li><b>CAD Lokal (TBScreen.AI UGM):</b> Adaptor CAD-agnostic; validasi klinis lokal butuh <b>13.830 sampel</b>.</li>
        </ul>
      </div>
      <div class="t4c-card plum-top">
        <div class="t4c-h">BATASAN JUJUR (DISIPLIN STATISTIK v2.0)</div>
        <ul class="t4c-list">
          <li><b>Ekologis &amp; DAG:</b> Korelasi geografis (n=38) bukan kausal individu; hanya <b>2/16 uji lolos FDR</b> (H1 &amp; H4).</li>
          <li><b>Validasi Eksternal AI:</b> Demo ONNX TBX11K turun <b>AUC 0,998→0,684</b> di 3 negara (n=576; shortcut tepi 0,717) → wajib mesin lokal.</li>
          <li><b>Status Simulasi:</b> Gravitasi, MILP Adil v2b (Rp7,4 jt/kasus), Cox PH LTFU, TPT 3HP, &amp; transmisi (laten 30%) adalah <b>[SIMULASI]</b>.</li>
        </ul>
      </div>
      <div class="t4c-card concl">
        <div class="t4c-h">KESIMPULAN</div>
        <div class="concl-body">
          Di balik rekor 839 ribu kasus TB, <b>±241 ribu penderita/tahun tetap tak terhitung</b>—terpecah ke <b>6 Segmen MATCH</b> (pelaporan DPPM, penemuan industri/NNS, hingga 3T Papua). <b>TEMU·TB v2.0</b> mengorkestrasi <b>MILP Adil v2b</b> (2.602 kasus, <b>Rp7,4 jt/kasus</b>, fairness 2,26%), triase <b>CAD-agnostic</b> (siap TBScreen.AI UGM), serta retensi OAT 6 bulan &amp; TPT 3HP (<b>−753 s.d. −883 rb kematian</b>).
        </div>
        <div class="concl-quote">Menemukan saja tidak cukup untuk 2030 — menuntaskan pengobatan &amp; mencegah penularan adalah separuh pertarungan.</div>
      </div>
    </div>
  </section>

  <!-- FOOTER DATA SOURCES & ANAVA SAFE ZONE -->
  <footer class="footer">
    <div class="f-src">
      <b>Sumber Data Resmi &amp; Rujukan:</b> WHO Global TB Programme (2000–2024) · BPS Kasus Penyakit, IPM &amp; Kemiskinan 38 Provinsi (2024–2025) · Kemenkes Profil Kesehatan Indonesia 2023 (data 2022) &amp; SKI 2023 Dalam Angka · Portal Data &amp; BPS Jawa Tengah 2024 (35 Kab/Kota) · TBX11K (CC BY 4.0) &amp; Uji Eksternal Montgomery/Shenzhen/India (n=576) · Perpres RI No. 67/2021 · WHO Screening Module 2 &amp; TPT 3HP.
    </div>
    <div class="f-right">
      <span>ANAVA #21 · KIS · ATLAS</span>
      <span class="f-pill">{team_id} · TIM NICHE</span>
    </div>
  </footer>

</div>
</body>
</html>'''


def render_a3_300ppi(html_path: Path, png_path: Path):
    chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    cmd = [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--hide-scrollbars",
        "--window-size=1754,2480",
        "--force-device-scale-factor=2",
        "--virtual-time-budget=3500",
        f"--screenshot={png_path}",
        html_path.as_uri(),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    if res.returncode != 0 or not png_path.exists():
        raise RuntimeError(f"Chrome render failed ({res.returncode}): {res.stderr[:500]}")

    # Ensure exact A3 Portrait 300 PPI dimensions (3508 x 4961 px) and 300 DPI metadata
    im = Image.open(png_path).convert("RGB")
    if im.size != (3508, 4961):
        canvas = Image.new("RGB", (3508, 4961), (59, 27, 34))  # Deep Oxblood bottom 1px match
        canvas.paste(im, (0, 0))
        im = canvas
    im.save(png_path, format="PNG", dpi=(300, 300), optimize=True)
    return png_path.stat().st_size, im.size


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--team-id", default="KIS21-NICHE", help="Nomor Tim resmi KIS ANAVA #21")
    ap.add_argument("--qr-url", default="https://temu-tb.vercel.app", help="URL live prototype-tb untuk QR Code")
    args = ap.parse_args()

    html = build_html(args.team_id, args.qr_url)
    stem = "06_TEMU_TB_v2_Warm_Pulmonology_Editorial"
    primary_png: Path | None = None
    for idx, out_d in enumerate(OUT_DIRS):
        h_path = out_d / f"{stem}.html"
        p_path = out_d / f"{stem}.png"
        h_path.write_text(html, encoding="utf-8")
        sz, dims = render_a3_300ppi(h_path, p_path)
        print(f"[OK] Rendered {p_path} ({dims[0]}x{dims[1]} px @ 300 DPI, {sz/1e6:.2f} MB)")
        if idx == 0:
            primary_png = p_path

    # Export official KIS ANAVA #21 submission-named copy
    if primary_png is not None and primary_png.exists():
        sub_png = OUT_DIRS[0] / f"KIS_Karya_{args.team_id}_Niche.png"
        sub_png.write_bytes(primary_png.read_bytes())
        print(f"[OK] Exported official submission copy: {sub_png.name} ({sub_png.stat().st_size/1e6:.2f} MB)")


if __name__ == "__main__":
    main()
