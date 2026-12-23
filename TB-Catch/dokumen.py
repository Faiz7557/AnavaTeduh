"""Adaptasi templat DOCX KIS dan ekspor PDF dengan Word desktop terpisah."""
from pathlib import Path
import os, sys
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH as A
import pymupdf
base=Path(__file__).resolve().parent
os.chdir(base)
team=os.environ.get('KIS_TEAM','KIS21-NICHE')
def isi(file):
    return [line.strip() for line in Path(file+'.md').read_text('utf8').splitlines() if line.strip()]
d=Document('sumber/KIS.docx')
d.paragraphs[23].text='Niche'
d.paragraphs[25].text=team
br=d.paragraphs[26]._p
br.getparent().remove(br)
for i in [23,25]:
    r=d.paragraphs[i].runs[0]
    r.font.name='Times New Roman'
    r.font.size=Pt(12)
    r.bold=True
for i,line in enumerate(isi('Deskripsi')):
    p=d.add_paragraph()
    if i==0:p.paragraph_format.page_break_before=True
    p.alignment=A.CENTER if i<2 else A.JUSTIFY
    p.paragraph_format.space_before=Pt(0)
    p.paragraph_format.space_after=Pt(5 if i!=1 else 12)
    p.paragraph_format.line_spacing=1.15
    if i>1:p.paragraph_format.first_line_indent=Cm(.8)
    r=p.add_run(line.lstrip('# '))
    r.font.name='Times New Roman'
    r.font.size=Pt(12)
    r.bold=i<2
d.core_properties.author='Niche'
d.core_properties.title='Angka Sama, Jalan Berbeda'
d.save('Deskripsi.docx')
print('Kata',len(' '.join(isi('Deskripsi')[2:]).split()))
doc=Document()
section=doc.sections[0]
section.page_width=Cm(21)
section.page_height=Cm(29.7)
section.left_margin=section.right_margin=Cm(2.1)
section.top_margin=section.bottom_margin=Cm(2)
def style(run,size=11,color='37232D',bold=False):
    run.font.name='Calibri'
    run.font.size=Pt(size)
    run.font.color.rgb=RGBColor.from_string(color)
    run.bold=bold
style(section.header.paragraphs[0].add_run('TB Catch     /     NICHE                                         KIS ANAVA #21     •     KETIMPANGAN SOSIAL'),10,'852B42',True)
style(section.footer.paragraphs[0].add_run('UNIVERSITAS AIRLANGGA       /       RANCANGAN INFOGRAFIS                                   DESEMBER 2026'),9,'11675F',True)
def paragraph(line,head=False):
    p=doc.add_paragraph()
    title=line.startswith('# ')
    sub=line.startswith('## ')
    if title or sub:
        p.style='Heading 1' if title else 'Heading 2'
    p.paragraph_format.space_after=Pt(6)
    p.paragraph_format.space_before=Pt(8 if sub else 0)
    p.paragraph_format.line_spacing=1.08
    p.paragraph_format.keep_together=True
    style(p.add_run(line.lstrip('# ')),24 if title else 15 if sub else 11,'74223B' if title else '11675F' if sub else '37232D',sub or title)
for i,line in enumerate(isi('Blueprint')):
    if line=='---':doc.add_page_break()
    else:paragraph(line)
for name in ['Naskah','Register']:
    doc.add_page_break()
    for line in isi(name):
        if line.startswith(('## TB Catch •','## Diagnosis,','## Pembuktian','## Daftar sumber')):doc.add_page_break()
        paragraph(line)
doc.core_properties.title='TB Catch • Rancangan isi dan register'
doc.core_properties.author='Niche'
doc.save('Blueprint.docx')
if '--pdf' in sys.argv:
    import win32com.client
    for name in ['Blueprint','Deskripsi']:
        w=win32com.client.DispatchEx('Word.Application')
        w.Visible=False
        w.DisplayAlerts=0
        w.AutomationSecurity=3
        try:
            a=w.Documents.Open(str(base/(name+'.docx')),ReadOnly=True,AddToRecentFiles=False,Visible=False)
            try:a.ExportAsFixedFormat(str(base/(name+'.pdf')),17)
            finally:a.Close(False)
            with pymupdf.open(name+'.pdf') as pdf:
                for i,pg in enumerate(pdf):
                    print(name,i,len(pg.get_text()),pg.get_text()[:52])
                    pg.get_pixmap(matrix=pymupdf.Matrix(.85,.85)).save('preview/'+name+str(i+1)+'.png')
        finally:
            try:w.Quit()
            except AttributeError:pass
