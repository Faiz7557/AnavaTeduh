"""
Build polished, editorial-grade Microsoft Word (.docx) infographic blueprint
documents for BOTH DT-2 (IMUN-FIN ATLAS) and CC-1 (TEDUH-ID), combining the
clean 15/20/25/40 template structure with ANAVA #20 Top-5 dialogic storytelling
elements:
  - SDGs Target line in Cover Banner
  - Conversational Story-Bridge Ribbons (PITA CERITA 1-3)
  - "Tahukah Kamu?" Highlight Callout Box
  - 2-Column Real-World Mini Case Study Cards
  - Legal/Policy Anchor Quote Box
  - 2x2 Catchy Product Feature Grid
  - 9 Embedded High-Res PNG Visualizations + Benefits/Mitigation + 2x2 SWOT Grid
"""
from __future__ import annotations

import re
from pathlib import Path
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Cm, Inches, Pt, RGBColor

BASE_DIR = Path(__file__).resolve().parent  # analysis/infografis/

HEX_ACCENT = "C8523B"
HEX_SLATE = "1E293B"
HEX_STEEL = "3B6E8C"
HEX_TEAL = "1F6E5C"
HEX_AMBER = "B4761C"
HEX_MUTED = "64748B"
HEX_BG_SOFT = "F8FAFC"
HEX_BG_WARM = "FDF4F2"
HEX_BG_AMBER = "FEF9EE"
HEX_BG_STEEL = "F0F6FA"
HEX_BORDER = "CBD5E1"

RGB_ACCENT = RGBColor(0xC8, 0x52, 0x3B)
RGB_SLATE = RGBColor(0x1E, 0x29, 0x3B)
RGB_MUTED = RGBColor(0x64, 0x74, 0x8B)
RGB_STEEL = RGBColor(0x3B, 0x6E, 0x8C)
RGB_AMBER = RGBColor(0xB4, 0x76, 0x1C)
RGB_WHITE = RGBColor(0xFF, 0xFF, 0xFF)


def set_cell_bg(cell, hex_color: str):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=80, bottom=80, left=130, right=130):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for m, val in [("top", top), ("bottom", bottom), ("left", left), ("right", right)]:
        node = OxmlElement(f"w:{m}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_table_borders(table, color=HEX_BORDER, sz="4"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="none"/><w:right w:val="none"/><w:insideV w:val="none"/>'
        f"</w:tblBorders>"
    )
    tblPr.append(borders)


def add_rich_runs(p, text: str, size: float = 10.0, color=RGB_SLATE, base_bold=False, base_italic=False):
    text = (
        text.replace("$p = 0{,}0012$", "p = 0,0012")
        .replace("$p = 0{,}007$", "p = 0,007")
        .replace("$p = 0{,}001$", "p = 0,001")
        .replace("$\\chi^2 = 14{,}33, p = 0{,}0063$", "χ² = 14,33, p = 0,0063")
        .replace("$k=2..6$", "k = 2..6")
        .replace("$k=4$", "k = 4")
        .replace("$k = 4$", "k = 4")
        .replace("$p = 3{,}9\\times 10^{-6}$", "p = 3,9 × 10⁻⁶")
        .replace("$p = 4{,}1\\times 10^{-7}$", "p = 4,1 × 10⁻⁷")
        .replace("$n=13.908$", "n = 13.908")
        .replace("$r = 0{,}981$", "r = 0,981")
        .replace("$T_{\\max} \\le 33^\\circ\\text{C}$", "T_max ≤ 33°C")
        .replace("$I = -0{,}021, p = 0{,}412$", "I = -0,021, p = 0,412")
    )
    pattern = re.compile(r"(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)")
    pos = 0
    for m in pattern.finditer(text):
        if m.start() > pos:
            r = p.add_run(text[pos:m.start()])
            r.font.name = "Calibri"; r.font.size = Pt(size); r.font.color.rgb = color
            r.bold = base_bold; r.italic = base_italic
        tok = m.group(0)
        if tok.startswith("**"):
            r = p.add_run(tok[2:-2])
            r.bold = True; r.italic = base_italic
            r.font.name = "Calibri"; r.font.size = Pt(size); r.font.color.rgb = color
        elif tok.startswith("*"):
            r = p.add_run(tok[1:-1])
            r.italic = True; r.bold = base_bold
            r.font.name = "Calibri"; r.font.size = Pt(size); r.font.color.rgb = color
        else:
            r = p.add_run(tok[1:-1])
            r.font.name = "Consolas"; r.font.size = Pt(max(size - 1.0, 8.2)); r.font.color.rgb = RGB_STEEL
        pos = m.end()
    if pos < len(text):
        r = p.add_run(text[pos:])
        r.font.name = "Calibri"; r.font.size = Pt(size); r.font.color.rgb = color
        r.bold = base_bold; r.italic = base_italic


def add_left_accent_box(doc: Document, title: str, lines: list[str], bg_hex=HEX_BG_SOFT, bar_hex=HEX_ACCENT, italic_body=False):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Cm(17.4)
    cell = tbl.cell(0, 0)
    cell.width = Cm(17.4)
    set_cell_bg(cell, bg_hex)
    set_cell_margins(cell, top=100, bottom=100, left=180, right=160)
    cell._tc.get_or_add_tcPr().append(
        parse_xml(
            f'<w:tcBorders {nsdecls("w")}>'
            f'<w:left w:val="single" w:sz="24" w:space="0" w:color="{bar_hex}"/>'
            f'<w:top w:val="none"/><w:right w:val="none"/><w:bottom w:val="none"/>'
            f"</w:tcBorders>"
        )
    )
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0); p.paragraph_format.space_after = Pt(3)
    r_t = p.add_run(title)
    r_t.bold = True; r_t.font.name = "Calibri"; r_t.font.size = Pt(9.8)
    r_t.font.color.rgb = RGBColor.from_string(bar_hex)
    for idx, line in enumerate(lines):
        p2 = cell.add_paragraph()
        p2.paragraph_format.space_before = Pt(1)
        p2.paragraph_format.space_after = Pt(2 if idx < len(lines) - 1 else 0)
        p2.paragraph_format.line_spacing = 1.15
        add_rich_runs(p2, line, size=9.6, color=RGB_SLATE, base_italic=italic_body)
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0); sp.paragraph_format.space_after = Pt(4)


def add_story_ribbon(doc: Document, text: str):
    """Terracotta conversational story-bridge ribbon inspired by ANAVA #20 Juara #2."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Cm(17.4)
    cell = tbl.cell(0, 0)
    cell.width = Cm(17.4)
    set_cell_bg(cell, HEX_ACCENT)
    set_cell_margins(cell, top=75, bottom=75, left=150, right=150)
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(0); p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.keep_with_next = True
    clean = text.replace("**", "").strip()
    r = p.add_run(clean)
    r.bold = True; r.font.name = "Calibri"; r.font.size = Pt(9.6); r.font.color.rgb = RGB_WHITE
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0); sp.paragraph_format.space_after = Pt(3)
    sp.paragraph_format.keep_with_next = True


def add_section_banner(doc: Document, text: str):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Cm(17.4)
    cell = tbl.cell(0, 0)
    cell.width = Cm(17.4)
    set_cell_bg(cell, HEX_SLATE)
    set_cell_margins(cell, top=85, bottom=85, left=160, right=160)
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0); p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.keep_with_next = True
    r = p.add_run(text)
    r.bold = True; r.font.name = "Calibri"; r.font.size = Pt(11.8); r.font.color.rgb = RGB_WHITE
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0); sp.paragraph_format.space_after = Pt(2)
    sp.paragraph_format.keep_with_next = True


def add_subhead(doc: Document, text: str):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(9); p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    p._p.get_or_add_pPr().append(
        parse_xml(f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="8" w:space="2" w:color="{HEX_ACCENT}"/></w:pBdr>')
    )
    r = p.add_run(text)
    r.bold = True; r.font.name = "Calibri"; r.font.size = Pt(11.2); r.font.color.rgb = RGB_ACCENT


def add_2col_cards(doc: Document, cards: list[tuple[str, str]], header_label: str | None = None, colors: list[str] | None = None):
    """Render 2-column cards (2 mini-cases or 2x2 feature grid)."""
    if header_label:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(5); p.paragraph_format.space_after = Pt(3)
        p.paragraph_format.keep_with_next = True
        r = p.add_run(header_label.upper())
        r.bold = True; r.font.name = "Calibri"; r.font.size = Pt(9.2); r.font.color.rgb = RGB_STEEL

    n_rows = (len(cards) + 1) // 2
    tbl = doc.add_table(rows=n_rows, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    palette = colors or [HEX_STEEL, HEX_ACCENT, HEX_TEAL, HEX_AMBER]
    bgs = [HEX_BG_STEEL, HEX_BG_WARM, "F0F9F6", HEX_BG_AMBER]

    for idx, (ctitle, cbody) in enumerate(cards):
        r_i, c_i = divmod(idx, 2)
        cell = tbl.cell(r_i, c_i)
        cell.width = Cm(8.7)
        bar_c = palette[idx % len(palette)]
        bg_c = bgs[idx % len(bgs)]
        set_cell_bg(cell, bg_c)
        set_cell_margins(cell, top=95, bottom=95, left=135, right=135)
        cell._tc.get_or_add_tcPr().append(
            parse_xml(
                f'<w:tcBorders {nsdecls("w")}>'
                f'<w:top w:val="single" w:sz="18" w:space="0" w:color="{bar_c}"/>'
                f'<w:bottom w:val="single" w:sz="6" w:space="0" w:color="FFFFFF"/>'
                f'<w:left w:val="single" w:sz="8" w:space="0" w:color="FFFFFF"/>'
                f'<w:right w:val="single" w:sz="8" w:space="0" w:color="FFFFFF"/>'
                f"</w:tcBorders>"
            )
        )
        p0 = cell.paragraphs[0]
        p0.paragraph_format.space_before = Pt(0); p0.paragraph_format.space_after = Pt(3)
        rt = p0.add_run(ctitle)
        rt.bold = True; rt.font.name = "Calibri"; rt.font.size = Pt(10.0)
        rt.font.color.rgb = RGBColor.from_string(bar_c)
        p1 = cell.add_paragraph()
        p1.paragraph_format.space_before = Pt(0); p1.paragraph_format.space_after = Pt(0)
        p1.paragraph_format.line_spacing = 1.13
        add_rich_runs(p1, cbody, size=9.2, color=RGB_SLATE)

    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0); sp.paragraph_format.space_after = Pt(4)


def add_image_block(doc: Document, img_path: Path, width_in: float = 5.9, caption: str | None = None):
    if not img_path.exists():
        return
    p_img = doc.add_paragraph()
    p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img.paragraph_format.space_before = Pt(4); p_img.paragraph_format.space_after = Pt(2 if caption else 5)
    p_img.paragraph_format.keep_with_next = bool(caption)
    p_img.add_run().add_picture(str(img_path), width=Inches(width_in))
    if caption:
        p_cap = doc.add_paragraph()
        p_cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_cap.paragraph_format.space_before = Pt(0); p_cap.paragraph_format.space_after = Pt(5)
        r = p_cap.add_run(caption)
        r.italic = True; r.font.name = "Calibri"; r.font.size = Pt(8.5); r.font.color.rgb = RGB_MUTED


def add_page_number_footer(section, footer_label: str):
    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r1 = p.add_run(f"{footer_label}   |   Halaman ")
    r1.font.name = "Calibri"; r1.font.size = Pt(8.5); r1.font.color.rgb = RGB_MUTED
    p._p.append(parse_xml(r'<w:fldSimple %s w:instr="PAGE"/>' % nsdecls("w")))


def add_swot_grid(doc: Document, swot: dict[str, list[str]]):
    tbl = doc.add_table(rows=2, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    quads = [
        (0, 0, "STRENGTHS", HEX_TEAL, "F0F9F6"),
        (0, 1, "WEAKNESSES", HEX_AMBER, HEX_BG_AMBER),
        (1, 0, "OPPORTUNITIES", HEX_STEEL, HEX_BG_STEEL),
        (1, 1, "THREATS", HEX_ACCENT, HEX_BG_WARM),
    ]
    for r_i, c_i, key, bar_col, bg_col in quads:
        cell = tbl.cell(r_i, c_i)
        cell.width = Cm(8.7)
        set_cell_bg(cell, bg_col)
        set_cell_margins(cell, top=95, bottom=95, left=135, right=135)
        cell._tc.get_or_add_tcPr().append(
            parse_xml(
                f'<w:tcBorders {nsdecls("w")}>'
                f'<w:top w:val="single" w:sz="18" w:space="0" w:color="{bar_col}"/>'
                f'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="FFFFFF"/>'
                f'<w:left w:val="single" w:sz="8" w:space="0" w:color="FFFFFF"/>'
                f'<w:right w:val="single" w:sz="8" w:space="0" w:color="FFFFFF"/>'
                f"</w:tcBorders>"
            )
        )
        p0 = cell.paragraphs[0]
        p0.paragraph_format.space_before = Pt(0); p0.paragraph_format.space_after = Pt(4)
        rt = p0.add_run(key)
        rt.bold = True; rt.font.name = "Calibri"; rt.font.size = Pt(10.0)
        rt.font.color.rgb = RGBColor.from_string(bar_col)
        for item in swot.get(key, []):
            pi = cell.add_paragraph()
            pi.paragraph_format.space_before = Pt(1); pi.paragraph_format.space_after = Pt(3)
            pi.paragraph_format.line_spacing = 1.12
            pi.paragraph_format.left_indent = Cm(0.32); pi.paragraph_format.first_line_indent = Cm(-0.32)
            add_rich_runs(pi, "• " + item, size=9.1, color=RGB_SLATE)
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0); sp.paragraph_format.space_after = Pt(4)


def convert_markdown_to_docx(md_path: Path, out_docx: Path, short_code: str):
    raw_lines = md_path.read_text(encoding="utf-8").splitlines()
    doc = Document()

    sec = doc.sections[0]
    sec.page_width = Cm(21.0); sec.page_height = Cm(29.7)
    sec.top_margin = Cm(1.65); sec.bottom_margin = Cm(1.65)
    sec.left_margin = Cm(1.8); sec.right_margin = Cm(1.8)
    add_page_number_footer(sec, f"KIS ANAVA #21 FMIPA UGM — Rancangan Infografis {short_code}")

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"; normal.font.size = Pt(10.0); normal.font.color.rgb = RGB_SLATE

    # Top metadata
    meta = {"comp": "", "inst": "", "team": "", "tema": "", "subtema": "", "sdgs": "", "judul": ""}
    i = 0
    while i < len(raw_lines) and raw_lines[i].strip() != "---":
        ln = raw_lines[i].strip()
        if ln.startswith("# "): meta["comp"] = ln[2:].strip()
        elif ln.startswith("`["): meta["inst"] = ln.strip("`").strip()
        elif ln.startswith("`“"): meta["team"] = ln.strip("`").strip()
        elif ln.startswith("**Tema**"): meta["tema"] = ln.split(":", 1)[1].strip()
        elif ln.startswith("**Subtema**"): meta["subtema"] = ln.split(":", 1)[1].strip()
        elif ln.startswith("**Target SDGs**"): meta["sdgs"] = ln.split(":", 1)[1].strip()
        elif ln.startswith("**Judul**"): meta["judul"] = ln.split(":", 1)[1].strip()
        i += 1
    i += 1

    # Cover Header Box (including SDGs badge line!)
    hdr_tbl = doc.add_table(rows=1, cols=1)
    hdr_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr_tbl.autofit = False
    hdr_tbl.columns[0].width = Cm(17.4)
    hc = hdr_tbl.cell(0, 0)
    hc.width = Cm(17.4)
    set_cell_bg(hc, HEX_SLATE)
    set_cell_margins(hc, top=155, bottom=155, left=195, right=195)

    p_top = hc.paragraphs[0]
    p_top.paragraph_format.space_before = Pt(0); p_top.paragraph_format.space_after = Pt(3)
    r_k = p_top.add_run(f"{meta['comp']}   ·   {meta['inst']}   ·   {meta['team']}")
    r_k.font.name = "Calibri"; r_k.font.size = Pt(8.9); r_k.font.color.rgb = RGBColor(0xCB, 0xD5, 0xE1)

    p_j = hc.add_paragraph()
    p_j.paragraph_format.space_before = Pt(4); p_j.paragraph_format.space_after = Pt(6)
    add_rich_runs(p_j, meta["judul"], size=14.8, color=RGB_WHITE, base_bold=True)

    p_m1 = hc.add_paragraph()
    p_m1.paragraph_format.space_before = Pt(0); p_m1.paragraph_format.space_after = Pt(2)
    add_rich_runs(p_m1, f"**Tema:** {meta['tema']}", size=9.1, color=RGBColor(0xE2, 0xE8, 0xF0))
    p_m2 = hc.add_paragraph()
    p_m2.paragraph_format.space_before = Pt(0); p_m2.paragraph_format.space_after = Pt(2)
    add_rich_runs(p_m2, f"**Subtema:** {meta['subtema']}", size=9.1, color=RGBColor(0xFB, 0xBF, 0x24))
    if meta["sdgs"]:
        p_m3 = hc.add_paragraph()
        p_m3.paragraph_format.space_before = Pt(0); p_m3.paragraph_format.space_after = Pt(0)
        add_rich_runs(p_m3, f"**Target SDGs:** {meta['sdgs']}", size=8.9, color=RGBColor(0x86, 0xEF, 0xAC))

    sp = doc.add_paragraph(); sp.paragraph_format.space_after = Pt(4)

    while i < len(raw_lines):
        ln = raw_lines[i].strip()
        if not ln or ln == "---":
            i += 1
            continue

        if ln == "## Research Questions":
            rqs = []
            i += 1
            while i < len(raw_lines) and not raw_lines[i].strip().startswith(("---", "## ")):
                s = raw_lines[i].strip()
                if s: rqs.append(s)
                i += 1
            add_left_accent_box(doc, "RESEARCH QUESTIONS", rqs, bg_hex=HEX_BG_WARM, bar_hex=HEX_ACCENT)
            continue

        if ln == "## Bagian Infografis":
            i += 1
            story_line = ""
            while i < len(raw_lines) and not raw_lines[i].strip().startswith(("---", "## ")):
                s = raw_lines[i].strip()
                if s.startswith("**Alur Data Storytelling**"):
                    story_line = s
                i += 1
            p_lbl = doc.add_paragraph()
            p_lbl.paragraph_format.space_before = Pt(2); p_lbl.paragraph_format.space_after = Pt(3)
            r = p_lbl.add_run("PROPORSI RUANG POSTER A3")
            r.bold = True; r.font.size = Pt(9.4); r.font.color.rgb = RGB_SLATE

            ptbl = doc.add_table(rows=1, cols=4)
            ptbl.alignment = WD_TABLE_ALIGNMENT.CENTER
            ptbl.autofit = False
            parts = [
                ("Header\n15%", Cm(2.61), "334155"),
                ("Latar Belakang\n20%", Cm(3.48), "475569"),
                ("Pembahasan\n25% (8+11+6)", Cm(4.35), HEX_STEEL),
                ("Solusi & Kesimpulan\n40%", Cm(6.96), HEX_ACCENT),
            ]
            for idx, (label, w, col) in enumerate(parts):
                c = ptbl.cell(0, idx)
                c.width = w; c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                set_cell_bg(c, col); set_cell_margins(c, top=70, bottom=70, left=60, right=60)
                pc = c.paragraphs[0]; pc.alignment = WD_ALIGN_PARAGRAPH.CENTER
                pc.paragraph_format.space_before = Pt(0); pc.paragraph_format.space_after = Pt(0)
                rc = pc.add_run(label)
                rc.bold = True; rc.font.name = "Calibri"; rc.font.size = Pt(8.8); rc.font.color.rgb = RGB_WHITE

            sp = doc.add_paragraph(); sp.paragraph_format.space_after = Pt(3)
            if story_line:
                add_left_accent_box(doc, "ALUR DATA STORYTELLING (GAYA DIALOGIS ANAVA)", [story_line.replace("**Alur Data Storytelling**: ", "")], bg_hex=HEX_BG_STEEL, bar_hex=HEX_STEEL)
            continue

        if ln == "## Isi Infografis":
            i += 1
            continue

        if ln.startswith("### "):
            add_section_banner(doc, ln[4:].strip())
            i += 1
            continue

        # Blockquote: PITA CERITA ribbon OR JANGKAR KEBIJAKAN/HUKUM box!
        if ln.startswith("> "):
            qtxt = ln[2:].strip()
            if "PITA CERITA" in qtxt:
                add_story_ribbon(doc, qtxt)
            else:
                parts_q = qtxt.split(":", 1)
                q_title = parts_q[0].replace("**", "").strip()
                q_body = parts_q[1].strip() if len(parts_q) > 1 else qtxt
                add_left_accent_box(doc, q_title, [q_body], bg_hex=HEX_BG_SOFT, bar_hex=HEX_SLATE, italic_body=True)
            i += 1
            continue

        # Tahukah Kamu? Amber Callout Box
        if ln.startswith("**Tahukah Kamu?**:"):
            body_tk = ln.replace("**Tahukah Kamu?**:", "").strip()
            add_left_accent_box(doc, "TAHUKAH KAMU?", [body_tk], bg_hex=HEX_BG_AMBER, bar_hex=HEX_AMBER)
            i += 1
            continue

        # Mini-Kasus Nyata di Lapangan -> 2-column evidence cards!
        if ln == "**Mini-Kasus Nyata di Lapangan**:":
            i += 1
            case_cards = []
            while i < len(raw_lines) and raw_lines[i].strip().startswith("- "):
                item = raw_lines[i].strip()[2:].strip()
                if "**:" in item:
                    ct, cb = item.split("**:", 1)
                    case_cards.append((ct.lstrip("*").strip(), cb.strip()))
                else:
                    case_cards.append(("Kasus Lapangan", item))
                i += 1
            if case_cards:
                add_2col_cards(doc, case_cards, header_label="Mini-Kasus Nyata di Lapangan", colors=[HEX_ACCENT, HEX_STEEL])
            continue

        if ln.startswith("#### "):
            title = ln[5:].strip()
            # 2x2 Feature Card Grid!
            if "Empat Fitur Unggulan" in title:
                add_subhead(doc, title)
                i += 1
                feat_cards = []
                while i < len(raw_lines) and (not raw_lines[i].strip() or raw_lines[i].strip().startswith("- ")):
                    s = raw_lines[i].strip()
                    if s.startswith("- "):
                        item = s[2:].strip()
                        if "**:" in item:
                            ft, fb = item.split("**:", 1)
                            feat_cards.append((ft.lstrip("*").strip(), fb.strip()))
                    i += 1
                if feat_cards:
                    add_2col_cards(doc, feat_cards, colors=[HEX_SLATE, HEX_ACCENT, HEX_STEEL, HEX_TEAL])
                continue

            # 2x2 SWOT Grid!
            if "S.W.O.T" in title:
                add_subhead(doc, title)
                swot_data: dict[str, list[str]] = {}
                cur_k = None
                i += 1
                while i < len(raw_lines) and not raw_lines[i].strip().startswith("#### "):
                    s = raw_lines[i].strip()
                    if s in ("**STRENGTHS**", "**WEAKNESSES**", "**OPPORTUNITIES**", "**THREATS**"):
                        cur_k = s.strip("*"); swot_data[cur_k] = []
                    elif s.startswith("- ") and cur_k:
                        swot_data[cur_k].append(s[2:].strip())
                    i += 1
                add_swot_grid(doc, swot_data)
                continue

            add_subhead(doc, title)
            i += 1
            continue

        if ln.startswith("|"):
            t_rows = []
            while i < len(raw_lines) and raw_lines[i].strip().startswith("|"):
                cells_txt = [c.strip() for c in raw_lines[i].strip().strip("|").split("|")]
                if not all(set(c) <= set(":- ") for c in cells_txt):
                    t_rows.append(cells_txt)
                i += 1
            if t_rows:
                tbl = doc.add_table(rows=len(t_rows), cols=len(t_rows[0]))
                tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
                tbl.autofit = False
                set_table_borders(tbl, color=HEX_BORDER, sz="4")
                col_w = Cm(17.4 / len(t_rows[0]))
                for r_idx, row_vals in enumerate(t_rows):
                    for c_idx, val in enumerate(row_vals):
                        cell = tbl.cell(r_idx, c_idx)
                        cell.width = col_w
                        set_cell_margins(cell, top=80, bottom=80, left=110, right=110)
                        if r_idx == 0: set_cell_bg(cell, HEX_SLATE)
                        elif r_idx % 2 == 1: set_cell_bg(cell, HEX_BG_SOFT)
                        p = cell.paragraphs[0]
                        p.paragraph_format.space_before = Pt(0); p.paragraph_format.space_after = Pt(0)
                        p.paragraph_format.line_spacing = 1.12
                        add_rich_runs(p, val, size=9.2, color=(RGB_WHITE if r_idx == 0 else RGB_SLATE), base_bold=(r_idx == 0))
                sp = doc.add_paragraph(); sp.paragraph_format.space_after = Pt(4)
            continue

        m_img = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", ln)
        if m_img:
            cap, rel = m_img.group(1), m_img.group(2)
            w_in = 6.35 if ("P2_D" in rel or "P2_A" in rel or "P1_B" in rel or "P3_A" in rel) else (4.6 if "P2_B" in rel else 5.4)
            add_image_block(doc, BASE_DIR / rel, width_in=w_in, caption=cap)
            i += 1
            continue

        if ln.startswith("- "):
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(0.55); p.paragraph_format.first_line_indent = Cm(-0.35)
            p.paragraph_format.space_before = Pt(1.5); p.paragraph_format.space_after = Pt(2.5)
            p.paragraph_format.line_spacing = 1.15
            add_rich_runs(p, "• " + ln[2:].strip(), size=9.7, color=RGB_SLATE)
            i += 1
            continue

        if ln.startswith("**Prelude**:"):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(3); p.paragraph_format.space_after = Pt(4)
            p.paragraph_format.line_spacing = 1.18
            add_rich_runs(p, ln, size=10.1, color=RGB_SLATE)
            i += 1
            continue

        if any(ln.startswith(prefix) for prefix in ("**Data**:", "**Link**:", "**Link sumber**:", "**Visualisasi**", "**Catatan ", "*Kartu:")):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(1.5); p.paragraph_format.space_after = Pt(2.5)
            p.paragraph_format.line_spacing = 1.12
            is_note = ln.startswith(("*Kartu:", "**Catatan "))
            add_rich_runs(p, ln, size=(8.7 if is_note else 9.1), color=RGB_MUTED)
            i += 1
            continue

        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(2); p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.line_spacing = 1.16
        if ln.startswith("**Transisi menuju solusi**:"):
            p.paragraph_format.space_before = Pt(4)
            add_rich_runs(p, ln, size=10.0, color=RGB_ACCENT)
        else:
            add_rich_runs(p, ln, size=9.8, color=RGB_SLATE)
        i += 1

    try:
        doc.save(str(out_docx))
        saved_path = out_docx
    except PermissionError:
        saved_path = out_docx.with_name(out_docx.stem + "_v2" + out_docx.suffix)
        doc.save(str(saved_path))
        print(f"[INFO] {out_docx.name} sedang terbuka/terkunci; versi baru disimpan ke {saved_path.name}")
    print(f"[OK] Built {saved_path.name} ({saved_path.stat().st_size:,} bytes)")


if __name__ == "__main__":
    convert_markdown_to_docx(
        BASE_DIR / "Rancangan_Isi_Infografis_DT2_IMUN_FIN_ATLAS.md",
        BASE_DIR / "Rancangan_Isi_Infografis_DT2_IMUN_FIN_ATLAS.docx",
        "DT-2: IMUN-FIN ATLAS",
    )
    convert_markdown_to_docx(
        BASE_DIR / "Rancangan_Isi_Infografis_CC1_TEDUH_ID.md",
        BASE_DIR / "Rancangan_Isi_Infografis_CC1_TEDUH_ID.docx",
        "CC-1: TEDUH-ID",
    )
