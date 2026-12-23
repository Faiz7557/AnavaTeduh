"""
Generate official Deskripsi Karya KIS ANAVA #21 (.docx + .pdf) complying strictly with:
  - A4 paper (21.0 x 29.7 cm), Times New Roman 12 pt, line spacing 1.15, Justify
  - Bahasa Indonesia sesuai EYD
  - Length strictly 150-300 words (body only, excluding title — FAQ #3)
  - Contains Judul Karya, Nomor Tim, and crisp narrative synced 100% with CLAIMS_REGISTER_TB.md (50 klaim, v2.0)
"""
from __future__ import annotations

import argparse
import re
import subprocess
from pathlib import Path
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm, Pt

ROOT = Path(r"C:\Uner\Lomba\Anava UGM\2026")
OUT_DIR = ROOT / "TEMU-TB" / "02_Blueprint_Infografis"
OUT_DIR.mkdir(parents=True, exist_ok=True)

JUDUL = (
    "YANG TAK TERHITUNG: Membedah Dua Jenis Kasus TB yang Hilang di Indonesia "
    "dan Mengarahkan Orkestrasi Skrining Berbasis Data Menuju 2030"
)

PARAGRAPHS = [
    (
        "Indonesia mencetak rekor penemuan 839 ribu kasus tuberkulosis pada 2024, tertinggi "
        "sepanjang catatan WHO sejak 2000. Namun, diperkirakan 241 ribu penderita tetap tak "
        "tercatat setiap tahun dan sekitar 345 jiwa meninggal setiap hari. Target eliminasi "
        "Perpres Nomor 67 Tahun 2021 menuntut penurunan insidensi 25,6 persen per tahun menuju "
        "65 per 100.000 penduduk pada 2030, padahal tren 2015–2024 justru naik 1,8 persen per tahun."
    ),
    (
        "Infografis Yang Tak Terhitung memadukan data resmi WHO 2000–2024, BPS 38 provinsi "
        "2024–2025, Profil Kesehatan 2023, SKI 2023, dan 35 kabupaten/kota Jawa Tengah 2024 "
        "melalui pemodelan empat lapis: segmentasi enam paket intervensi MATCH berkoreksi "
        "pemekaran Papua dan spasial-kausal geografi, optimasi MILP lintas batas bersasaran NNS "
        "dan kapasitas TCM, validasi eksternal CAD tiga negara, serta model retensi pengobatan "
        "enam bulan dan terapi pencegahan TPT 3HP."
    ),
    (
        "Analisis mengungkap bahwa penemuan kasus tidak berkorelasi dengan kemiskinan provinsi, "
        "sementara keterpencilan geografis jauh lebih kuat memukul keberhasilan pengobatan. "
        "Triangulasi SKI memisahkan delapan provinsi celah pelaporan dari 22 provinsi celah "
        "penemuan serta celah ganda ekstrem Papua Pegunungan. Uji eksternal menunjukkan penurunan "
        "AUC model publik lintas negara dari 0,998 menjadi 0,684 sehingga kami merancang TEMU·TB "
        "sebagai orkestrator CAD-agnostic yang terhubung dengan ekosistem SITB dan SATUSEHAT."
    ),
    (
        "Pada simulasi Jawa Tengah, MILP Adil TEMU·TB menemukan 2.602 kasus (3,9 kali proporsional "
        "umum), memangkas biaya dari Rp28,8 juta menjadi Rp7,4 juta per kasus, dan menjangkau "
        "seluruh tujuh kabupaten tertinggal dengan pengorbanan efisiensi hanya 2,3 persen. "
        "Melalui kode QR, pembaca dapat langsung mencoba prototipe web interaktif dua peran "
        "serta mengaudit 50 klaim dan batasan jujur kami secara terbuka."
    ),
]


def count_words(paragraphs: list[str]) -> int:
    text = " ".join(paragraphs)
    return len(re.findall(r"\S+", text))


ITALIC_TERMS = [
    "Yang Tak Terhitung",
    "CAD-agnostic",
]


def add_eyd_runs(p, text: str):
    pat = re.compile("(" + "|".join(re.escape(t) for t in ITALIC_TERMS) + ")")
    pos = 0
    for m in pat.finditer(text):
        if m.start() > pos:
            r = p.add_run(text[pos:m.start()])
            r.font.name = "Times New Roman"
            r.font.size = Pt(12)
        r = p.add_run(m.group(0))
        r.font.name = "Times New Roman"
        r.font.size = Pt(12)
        r.italic = True
        pos = m.end()
    if pos < len(text):
        r = p.add_run(text[pos:])
        r.font.name = "Times New Roman"
        r.font.size = Pt(12)


def html_eyd(text: str) -> str:
    for term in ITALIC_TERMS:
        text = text.replace(term, f"<i>{term}</i>")
    return text


def build_docx(out_docx: Path, team_id: str, team_name: str, univ: str):
    doc = Document()
    sec = doc.sections[0]
    sec.page_width = Cm(21.0)
    sec.page_height = Cm(29.7)
    sec.top_margin = Cm(2.54)
    sec.bottom_margin = Cm(2.54)
    sec.left_margin = Cm(2.54)
    sec.right_margin = Cm(2.54)

    normal = doc.styles["Normal"]
    normal.font.name = "Times New Roman"
    normal.font.size = Pt(12)

    p_hdr = doc.add_paragraph()
    p_hdr.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_hdr.paragraph_format.line_spacing = 1.15
    p_hdr.paragraph_format.space_after = Pt(4)
    r_h = p_hdr.add_run("DESKRIPSI KARYA KOMPETISI INFOGRAFIS STATISTIKA (KIS) ANAVA #21")
    r_h.bold = True
    r_h.font.name = "Times New Roman"
    r_h.font.size = Pt(12)

    p_meta = doc.add_paragraph()
    p_meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_meta.paragraph_format.line_spacing = 1.15
    p_meta.paragraph_format.space_after = Pt(10)
    r_m = p_meta.add_run(f"Nomor Tim: {team_id} | Tim {team_name} ({univ}) | Subtema: ")
    r_m.font.name = "Times New Roman"
    r_m.font.size = Pt(11)
    r_ms = p_meta.add_run("Social Inequality")
    r_ms.font.name = "Times New Roman"
    r_ms.font.size = Pt(11)
    r_ms.italic = True

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.line_spacing = 1.15
    p_title.paragraph_format.space_after = Pt(12)
    r_t = p_title.add_run(JUDUL)
    r_t.bold = True
    r_t.font.name = "Times New Roman"
    r_t.font.size = Pt(12)

    for idx, para in enumerate(PARAGRAPHS):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.line_spacing = 1.15
        p.paragraph_format.first_line_indent = Cm(1.0)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(6 if idx < len(PARAGRAPHS) - 1 else 0)
        add_eyd_runs(p, para)

    doc.save(str(out_docx))


def build_pdf(out_pdf: Path, team_id: str, team_name: str, univ: str):
    html = f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"/>
<style>
  @page {{ size: A4 portrait; margin: 2.54cm; }}
  body {{
    font-family: "Times New Roman", Times, serif;
    font-size: 12pt;
    line-height: 1.15;
    color: #000000;
    margin: 0;
  }}
  .hdr {{ text-align: center; font-weight: bold; margin-bottom: 4pt; }}
  .meta {{ text-align: center; font-size: 10.5pt; margin-bottom: 12pt; color: #222; white-space: nowrap; }}
  .title {{ text-align: center; font-weight: bold; margin-bottom: 14pt; }}
  p {{
    text-align: justify;
    text-indent: 1cm;
    margin: 0 0 7pt 0;
  }}
</style>
</head>
<body>
  <div class="hdr">DESKRIPSI KARYA KOMPETISI INFOGRAFIS STATISTIKA (KIS) ANAVA #21</div>
  <div class="meta">Nomor Tim: {team_id} &nbsp;|&nbsp; Tim {team_name} ({univ}) &nbsp;|&nbsp; Subtema: <i>Social Inequality</i></div>
  <div class="title">{JUDUL}</div>
  {"".join(f"<p>{html_eyd(p)}</p>" for p in PARAGRAPHS)}
</body>
</html>'''
    tmp_html = out_pdf.with_suffix(".html")
    tmp_html.write_text(html, encoding="utf-8")

    chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    cmd = [
        chrome,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        f"--print-to-pdf={out_pdf}",
        tmp_html.as_uri(),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
    tmp_html.unlink(missing_ok=True)
    if res.returncode != 0 or not out_pdf.exists():
        raise RuntimeError(f"PDF print failed: {res.stderr[:400]}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--team-id", default="KIS21-NICHE")
    ap.add_argument("--team-name", default="Niche")
    ap.add_argument("--univ", default="Universitas Airlangga")
    args = ap.parse_args()

    wc = count_words(PARAGRAPHS)
    assert 150 <= wc <= 300, f"Word count {wc} violates 150-300 rule!"
    print(f"[AUDIT] Deskripsi Karya word count (isi saja, di luar judul): {wc} kata (target 150-300 OK)")

    stem = f"KIS_Deskripsi_{args.team_id}_{args.team_name}"
    out_docx = OUT_DIR / f"{stem}.docx"
    out_pdf = OUT_DIR / f"{stem}.pdf"
    build_docx(out_docx, args.team_id, args.team_name, args.univ)
    build_pdf(out_pdf, args.team_id, args.team_name, args.univ)
    print(f"[OK] Saved {out_docx} ({out_docx.stat().st_size:,} bytes)")
    print(f"[OK] Saved {out_pdf} ({out_pdf.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
