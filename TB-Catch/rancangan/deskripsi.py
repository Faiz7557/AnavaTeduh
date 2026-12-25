"""Deskripsi karya pada templat resmi (TB-Catch/sumber/KIS.docx): Word dan PDF. Teksnya dipakai juga oleh dokumen.py.
Jalankan: python -X utf8 TB-Catch/rancangan/deskripsi.py
"""
from pathlib import Path
D=Path(__file__).resolve().parent; JUDUL='TB Catch: Platform Cerdas untuk Mencocokkan, Mencari, dan Mengawal Kasus TB yang Hilang'; TIM,NOMOR='49/51','KIS_015'
ISI=['Pak Darto sudah tiga minggu batuk dan belum sempat periksa. Anak Bu Rina sudah didiagnosis tuberkulosis di rumah sakit, tetapi kasusnya tidak pernah dilaporkan. Keduanya tokoh rekaan yang mewakili dua cara pasien hilang dari catatan negara.',
'Infografis ini menelusuri keduanya lewat data Studi Inventori Tuberkulosis 2023. Dari 100 orang yang sakit, 73 tercatat dan 27 lolos. Empat belas orang belum pernah didiagnosis. Tiga belas orang sudah didiagnosis, tetapi tidak dilaporkan. Kami menggambarkannya sebagai jaring yang bolong di dua tempat.',
'Kami lalu mencari siapa yang paling mudah terlewat. Pasien di fasilitas swasta 2,6 kali lebih sering tidak dilaporkan daripada pasien di fasilitas pemerintah. Anak hanya 20% dari kasus, tetapi sekitar 29% dari kasus yang tidak dilaporkan. Rumah sakit menyumbang kebocoran terbesar, padahal 92% di antaranya sudah terhubung ke sistem nasional. Diagram corong menandai lima dari 31 daerah yang kebocorannya terlalu tinggi untuk disebut kebetulan.',
'Dari temuan itu lahir TB Catch, prototipe yang membantu dinas kesehatan mencocokkan catatan antarpoli, mencari warga yang belum diperiksa, dan mengawal pasien sampai pengobatan tuntas. Tujuh langkahnya kami susun mengikuti perjalanan kedua tokoh, lengkap dengan siapa yang bertindak pada setiap langkah.',
'TB Catch belum diuji di lapangan. Karena itu, kami mengusulkan uji coba di Pandeglang. Kami ingin pembaca mengingat satu hal: yang sudah ditemukan jangan sampai hilang lagi.']
if __name__=='__main__':
    from docx import Document; from docx.shared import Pt,Cm; from docx.enum.text import WD_ALIGN_PARAGRAPH as A
    d=Document(D.parent/'sumber/KIS.docx'); d.paragraphs[23].text=TIM; d.paragraphs[25].text=NOMOR; e=d.paragraphs[26]._p; e.getparent().remove(e)
    def huruf(r,tebal): r.font.name='Times New Roman'; r.font.size=Pt(12); r.bold=tebal
    [huruf(d.paragraphs[i].runs[0],True) for i in (23,25)]
    for i,x in enumerate([JUDUL]+ISI):
        p=d.add_paragraph(); f=p.paragraph_format; f.page_break_before=i==0; p.alignment=A.JUSTIFY if i else A.CENTER; f.space_before=Pt(0); f.space_after=Pt(5 if i else 12); f.line_spacing=1.15; huruf(p.add_run(x),not i)
        if i: f.first_line_indent=Cm(.8)
    w=sum(len(x.split()) for x in ISI); assert 150<=w<=300,w; d.core_properties.author=TIM; d.core_properties.title='TB Catch'; o=D/'KIS_Deskripsi_KIS_015_49-51.docx'; d.save(o); print(o.name,w,'kata')
