"""Halaman A3 editable: kartu = tabel Word, teks = teks Word, tiap ilustrasi = SVG terpisah (cadangan PNG) dari visual/."""
import re,json,html
from pathlib import Path
from docx.shared import Cm,Pt,RGBColor,Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL
from docx.oxml import OxmlElement as E,parse_xml
from docx.oxml.ns import qn,nsdecls
from docx.opc.part import Part
from docx.opc.packuri import PackURI
D=Path(__file__).resolve().parent; H=json.loads((D/'data/hasil.json').read_text('utf8'))
PX=29.7/1240; tw=lambda px:str(round(px*PX*566.93)); HURUF='Plus Jakarta Sans'
N,G,KR,GEL='F8E7E1','CDA9A6','F8E7E1','1D0C11'; T,A,M,U,Y='45B094','D48A28','D9465E','A66BD0','F0BE7C'
SOROT={'t':('94D6C0','18362E'),'a':('F0BE7C','402C12'),'m':('F3AEB0','5A2630'),'k':(N,'553540')}; WARNA={'T':'94D6C0','A':'F0BE7C','M':'F3AEB0','U':'CFA3EE','O':'D48A28'}
RATA={'l':AL.LEFT,'c':AL.CENTER,'r':AL.RIGHT}; TEKS=[]
from docx.enum.text import WD_TAB_ALIGNMENT
def lari(p,s,px,c,tebal=False,latar=None):
    r=p.add_run(s); r.bold=tebal; r.font.size=Pt(round(px*PX*28.3465*2)/2); r.font.color.rgb=RGBColor.from_string(c); f=r._r.get_or_add_rPr().get_or_add_rFonts(); [f.set(qn('w:'+k),HURUF) for k in ('ascii','hAnsi','cs','eastAsia')]
    if latar: r._r.rPr.append(parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{latar}"/>'))
def par(c,rata='l',setelah=0,baris=1.12):
    p=c.paragraphs[-1] if c.paragraphs and not len(c.paragraphs[-1]._p.findall(qn('w:r'))) and c._element[-1] is c.paragraphs[-1]._p else c.add_paragraph()
    f=p.paragraph_format; f.space_before=Pt(0); f.space_after=Pt(setelah*PX*28.35); f.line_spacing=baris; p.alignment=RATA[rata]; return p
def t(c,s,px=12,warna=N,rata='l',setelah=2,tebal=False,cek=True,baris=1.25):
    """**tebal**, [t|a|m|k:sorotan], [T|A|M|U|O:huruf berwarna]"""
    p=par(c,rata,setelah,Pt(px*PX*28.35*baris)); i=0
    for m in re.finditer(r'\*\*(.+?)\*\*|\[(\w):(.+?)\]',s):
        if m.start()>i: lari(p,s[i:m.start()],px,warna,tebal)
        if m[1]: lari(p,m[1],px,warna,True)
        elif m[2] in SOROT: lari(p,m[3],px if m[2]!='k' else 10.4,SOROT[m[2]][0],True,SOROT[m[2]][1])
        else: lari(p,m[3],px,WARNA[m[2]],True)
        i=m.end()
    if i<len(s): lari(p,s[i:],px,warna,tebal)
    if cek: TEKS.append(p.text)
    return p
def spasi(c,px):
    p=c.add_paragraph(); f=p.paragraph_format; f.space_before=f.space_after=Pt(0); f.line_spacing=Pt(max(1,px*PX*28.35)); lari(p,'',2,N); p.paragraph_format.element.get_or_add_pPr(); return p
def gambar(c,nama,lebar,rata='c',setelah=0):
    p=par(c,rata,setelah,1.0); r=p.add_run(); s=r.add_picture(str(D/f'visual/{nama}.png'),width=Cm(lebar*PX)); s._inline.docPr.set('name',nama); s._inline.docPr.set('descr',f'Ilustrasi {nama}'); svg=D/f'visual/{nama}.svg'
    if nama not in TANPA_SVG:
        pk=c.part.package; b=Part(PackURI(f'/word/media/{nama}.svg'),'image/svg+xml',svg.read_bytes(),pk); rid=c.part.relate_to(b,'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image')
        s._inline.find('.//'+qn('a:blip')).append(parse_xml(f'<a:extLst {nsdecls("a")}><a:ext uri="{{96DAC541-7B7A-43D3-8B79-37D633B846F1}}"><asvg:svgBlip xmlns:asvg="http://schemas.microsoft.com/office/drawing/2016/SVG/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="{rid}"/></a:ext></a:extLst>'))
    return p
TANPA_SVG={'layar_beranda',*(f'{k}{i}' for k in ('ikon','cincin') for i in range(1,5))}
def tabel(c,lebar,tinggi=None,x=0,isi=None,garis=None,tepi=(5,5,9,9),posisi=None,v='top'):
    """Satu baris tabel. isi/garis = warna per sel (None = tembus)."""
    k=len(lebar); isi=isi if isinstance(isi,(list,tuple)) else [isi]*k; garis=garis if isinstance(garis,(list,tuple)) else [garis]*k
    q=c.add_table(rows=1,cols=k) if not hasattr(c,'_tc') else c.add_table(1,k); b=q._tbl; pr=b.tblPr
    for e in list(pr): pr.remove(e)
    if posisi: pr.append(parse_xml(f'<w:tblpPr {nsdecls("w")} w:vertAnchor="page" w:horzAnchor="page" w:tblpX="{tw(posisi[0])}" w:tblpY="{tw(posisi[1])}"/>'))
    for z in (f'<w:tblW {nsdecls("w")} w:w="{sum(int(tw(l)) for l in lebar)}" w:type="dxa"/>',f'<w:tblInd {nsdecls("w")} w:w="{tw(x)}" w:type="dxa"/>',f'<w:tblLayout {nsdecls("w")} w:type="fixed"/>',f'<w:tblCellMar {nsdecls("w")}><w:left w:w="0" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar>'): pr.append(parse_xml(z))
    for e,l in zip(b.tblGrid.findall(qn('w:gridCol')),lebar): e.set(qn('w:w'),tw(l))
    R=q.rows[0]._tr.get_or_add_trPr(); R.append(E('w:cantSplit'))
    if tinggi: e=E('w:trHeight'); e.set(qn('w:val'),tw(tinggi)); e.set(qn('w:hRule'),'atLeast'); R.append(e)
    for s,l,w,g in zip(q.rows[0].cells,lebar,isi,garis):
        P=s._tc.get_or_add_tcPr(); [P.remove(e) for e in list(P)]; P.append(parse_xml(f'<w:tcW {nsdecls("w")} w:w="{tw(l)}" w:type="dxa"/>'))
        if g: P.append(parse_xml(f'<w:tcBorders {nsdecls("w")}>'+(''.join(f'<w:{e} w:val="single" w:sz="6" w:space="0" w:color="{g}"/>' for e in ('top','left','bottom','right')) if len(g)==6 else f'<w:left w:val="single" w:sz="36" w:space="0" w:color="{g[1:]}"/>')+'</w:tcBorders>'))
        if w: P.append(parse_xml(f'<w:shd {nsdecls("w")} w:val="clear" w:color="auto" w:fill="{w}"/>'))
        m=tepi if w or g else (0,0,0,0); P.append(parse_xml(f'<w:tcMar {nsdecls("w")}>'+''.join(f'<w:{e} w:w="{tw(z)}" w:type="dxa"/>' for e,z in zip(('top','left','bottom','right'),(m[0],m[2],m[1],m[3])))+'</w:tcMar>')); P.append(parse_xml(f'<w:vAlign {nsdecls("w")} w:val="{v}"/>'))
    if hasattr(c,'_tc'):                                                # sel wajib diakhiri paragraf; jadikan setipis mungkin
        a=c._element; f=[e for e in a if e.tag==qn('w:p')]
        if f and f[0] is not a[-1] and f[0].getnext() is b and not f[0].findall(qn('w:r')): a.remove(f[0])
        z=c.paragraphs[-1].paragraph_format; z.space_before=z.space_after=Pt(0); z.line_spacing=Pt(1)
    for z in q.rows[0].cells: f=z.paragraphs[0].paragraph_format; f.space_before=f.space_after=Pt(0); f.line_spacing=Pt(1)      # sel pemisah tidak boleh menentukan tinggi baris
    return q.rows[0].cells
def pita(d,s,isi='47212A'):
    spasi(d,2); c,=tabel(d,[1240],22,0,isi,tepi=(0,0,0,0),v='center'); c._tc.tcPr.insert(1,parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="single" w:sz="18" w:space="0" w:color="E9C98B"/><w:bottom w:val="single" w:sz="18" w:space="0" w:color="E9C98B"/></w:tcBorders>'))
    p=par(c,'c',0,Pt(21*PX*28.35)); [lari(p,'● ',10,w) for w in ('FFFFFF',M,Y)]; lari(p,f'  {s}  ',18.5,'FFFFFF',True); [lari(p,' ●',10,w) for w in (Y,M,'FFFFFF')]; TEKS.append(s); spasi(d,2)
def kartu(d,lebar,tinggi,isi='2B151C'):
    """Deret kartu berjarak 10 px."""
    L=[z for l in lebar for z in (l,10)][:-1]; return tabel(d,L,tinggi-8,24,[isi if i%2==0 else None for i in range(len(L))],['553540' if i%2==0 else None for i in range(len(L))])[::2]
def buat(d):
    s=d.sections[0]; s.page_width,s.page_height=Cm(29.7),Cm(42); s.top_margin=s.bottom_margin=s.left_margin=s.right_margin=Cm(0); s.header_distance=s.footer_distance=Cm(0); d._body._element
    # latar + bingkai resmi: satu gambar di belakang teks
    p=d.paragraphs[0] if d.paragraphs else d.add_paragraph(); p.paragraph_format.space_after=Pt(0); p.paragraph_format.line_spacing=Pt(1); i=p.add_run().add_picture(str(D/'visual/latar.jpg'),width=Cm(29.7),height=Cm(42))._inline
    a=parse_xml(f'<wp:anchor {nsdecls("wp")} distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="0" behindDoc="1" locked="1" layoutInCell="1" allowOverlap="1"><wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV></wp:anchor>')
    for e in list(i): a.append(e)
    e=a.find(qn('wp:docPr')); e.set('name','latar_bingkai'); a.insert(list(a).index(e),E('wp:wrapNone')); i.getparent().replace(i,a)
    # pembuka
    spasi(d,6); k,w=tabel(d,[700,500],None,24)
    t(k,'[a: KIS ANAVA #21 ]  [k: Nomor tim: KIS_015 ]  [k: Tim 49/51 ]  [k: Ketimpangan Sosial ]  [t: SDG 3 ]  [t: SDG 10 ]',11,cek=False,setelah=4)
    a,b=tabel(k,[104,590],v='center'); gambar(a,'logo',96,'l'); t(b,'TB [T:Catch]',88,'FFFFFF',setelah=0,tebal=True,baris=1.0); spasi(k,2)
    t(k,'Platform Cerdas untuk Mencocokkan, Mencari, dan Mengawal Kasus TB yang Hilang',17,'F0BE7C',setelah=5,tebal=True); t(k,'Banyak pasien TB sudah didiagnosis dokter, tetapi [A:tetap hilang dari catatan negara.]',13)
    x=tabel(w,[215,10,270],None,0,[KR,None,KR]); [t(z,s,11,'3B1B22') for z,s in ((x[0],'**Pak Darto, buruh bangunan**'),(x[0],'Batuk tiga minggu. Belum sempat periksa.'),(x[2],'**Bu Rina, pedagang**'),(x[2],'Anaknya didiagnosis TB di RS, tetapi tak pernah dilaporkan.'))]; gambar(w,'header',400)
    # kabar baik
    pita(d,'Kabar baiknya, Indonesia makin pandai menemukan TB'); a,b,c=kartu(d,[500,320,352],84)
    l,r=tabel(a,[200,280]); t(l,'861 ribu kasus tercatat, naik 50% sejak 2018',14.5,tebal=True); t(l,'±79% dari perkiraan kasus 2025.',11.5); t(l,'Ribu kasus · Kemenkes, BPS',10.4,G); gambar(r,'berkas',246)
    l,r=tabel(b,[112,190]); t(l,'[T:85]',27,setelah=0); t(l,'dari 100 pasien **berhasil diobati**',11.5); t(l,'BPS 2025',10.4,G); gambar(r,'orang85',178)
    l,r=tabel(c,[100,234]); gambar(l,'jam',78); t(r,'Tetapi waktu terus berjalan',15,tebal=True); t(r,'Setiap [m:±4 menit] satu orang meninggal karena TB. Sehari, **345 orang**.',11.5); t(r,'WHO, data 2024',10.4,G)
    # jaring
    pita(d,'Lalu, mengapa 27 dari 100 orang lolos pada 2023? Jaring kita bolong di dua tempat'); l,m,r=tabel(d,[350,492,350],None,24,'4A222B',tepi=(4,2,8,8),v='center')
    for z,w,s,u,o in ((l,M,'[M:14 orang]','belum pernah didiagnosis','Rentang studi 7–20. Seperti Pak Darto, sakit tetapi belum diperiksa. Setahun **±149 ribu orang**.'),(r,A,'[A:13 orang]','didiagnosis, tak dilaporkan','Seperti anak Bu Rina. Dokter sudah tahu, negara belum. Setahun **±145 ribu orang**.')):
        q,=tabel(z,[332],None,3,GEL,'|'+w); t(q,s,24,setelah=0); t(q,u,14,tebal=True); t(q,o,11.5); spasi(z,4)
    t(l,'Artinya, [A:sepertiga sampai dua pertiga] yang hilang [A:sudah pernah didiagnosis].',13.5); t(r,'[k: Capture–recapture ]',10.4,rata='r'); t(r,'per 100 kasus TB baru, 2023',10.4,G,'r'); gambar(m,'jaring',360)
    # bukti
    pita(d,'Yang sudah didiagnosis pun bisa hilang'); a,b,c,e=kartu(d,[342,288,290,242],132)
    t(a,'Siapa yang lebih sering tak dilaporkan?',14.5,tebal=True,setelah=3); gambar(a,'rentan',300,setelah=1); t(a,'[k: Rasio risiko · 95% ]',10.4,rata='r',setelah=0)
    t(b,'Apa ciri daerah yang lebih bocor?',14.5,tebal=True,setelah=3); gambar(b,'ciri',244,setelah=1); t(b,'[k: Meta-regresi · R² 0,51 · uji silang 0,36 ]',10.4,setelah=0)
    t(c,'Yang hilang tidak merata',14.5,tebal=True,setelah=3); gambar(c,'timpang',256,setelah=2); p=par(c); [lari(p,x,10.4,w,b_) for x,w,b_ in (('● ','8C6A70',True),('porsi kasus  ',G,False),('● ',A,True),('porsi tak dilaporkan',G,False))]
    t(e,'Lubang ini bisa ditambal',14.5,tebal=True,setelah=3); gambar(e,'tambal',214,setelah=3); t(e,'Kasus tak dilaporkan, 2017 → 2023',10.4,G)
    # cukup
    pita(d,'Cukupkah menambal satu lubang saja?'); a,b,c=kartu(d,[500,358,314],128)
    t(a,'Satu jalur saja sulit sampai 90%',14,tebal=True,setelah=1); gambar(a,'kapal',362,setelah=0); t(a,'[k: Rentang dua model ]',10.4,rata='r',setelah=0)
    l,r=tabel(b,[126,214]); t(l,'Paling banyak lolos di rumah sakit',14.5,tebal=True); t(l,'[a:±58 dari 100] kasus tak dilaporkan. Padahal **92%** RS sudah terhubung.',11.5); gambar(r,'gedung',210,setelah=2)
    t(c,'Tak terhubung, obatnya pun berbeda',14,tebal=True,setelah=5); l,r=tabel(c,[186,110]); gambar(l,'kapsul',180,'l'); t(r,'pasien diberi obat **lepasan**, bukan paket gabungan. Dokter mandiri: **41%** dan **88%**.',11.2)
    # peta
    spasi(d,3); a,=kartu(d,[1192],180); L,m,r=tabel(a,[344,506,322]); t(L,'Lantas, daerah mana butuh apa? Empat wajah TB Indonesia',11.4,tebal=True,setelah=3); Z=H['spasial']; K=[]
    for n,w,j in ((20,'8A5560','Belum terjaring'),(7,T,'Jaring paling rapat'),(10,U,'Terjaring, belum tuntas'),(1,M,'Dua kali tertinggal')): K.append((next(q for q in Z['klaster'].values() if q['n']==n),w,j))
    urut=sorted(q['tsr'] for q in Z['klaster'].values())
    for baris in (0,2):
        for z,(i,(q,w,j)) in zip(tabel(L,[162,6,162])[::2],[(i,K[i]) for i in (baris,baris+1)]):
            h=tabel(z,[136,24],None,1,w,tepi=(2,2,5,4)); g=GEL if i==1 else 'FFFFFF'; t(h[0],j,10.6 if len(j)>20 else 11,g,tebal=True,setelah=0); t(h[1],str(int(q['n'])),11,g,'r',0,True,cek=False); spasi(z,.1)
            h=tabel(z,[112,48],None,1,GEL,tepi=(3,2,5,2)); t(h[1],'Berhasil',10.4,G,'c',0,baris=1.4); gambar(h[1],f'paru{i+1}',36); t(h[1],f"{q['tsr']:.0f}%",11.5,N,'c',0,True)
            for u,k in (('Penemuan',q['r_tc']),('Pengobatan',urut.index(q['tsr'])+1),('Kepadatan',q['r_kepadatan'])): p=par(h[0],baris=Pt(14*PX*28.35)); lari(p,u+'\t',10.5,N,True); p.paragraph_format.tab_stops.add_tab_stop(Cm(70*PX)); lari(p,'●'*int(k),9,w); lari(p,'●'*(4-int(k)),9,'553540')
        spasi(L,3)
    gambar(m,'peta',452,setelah=1); t(m,'[A:●] kebocoran laporan ≥25%   ○ di bawahnya (31 daerah)   ·   titik pada kartu: peringkat antarklaster',10.4,G,'c',cek=False)
    k=lambda v:f'{v:.2f}'.replace('.',','); [ (t(z,v,14,N,'c',0,True),t(z,u,10.4,G,'c',0)) for z,u,v in zip(tabel(r,[75,6,75,6,75,6,75],None,0,[GEL,None]*3+[GEL],['553540',None]*3+['553540'],(2,3,1,1))[::2],('Silhouette','Stabilitas ARI','Moran’s I','Ditandai radar'),(k(Z['siluet']),k(Z['ari']),k(Z['moran_tsr']['I']),'5 dari 31'))]; spasi(r,6)
    t(r,'[U:Keberhasilan mengelompok.] Daerah dengan keberhasilan pengobatan rendah saling bertetangga di Tanah Papua. [t:Kawal bersama]',11,setelah=5); t(r,'[A:Kebocoran tidak acak.] Enam daerah bocor ≥25%, dan radar menandai **lima** sebagai bukan kebetulan. **Jabar–Banten 22%** (2023), daerah lain 15%, padahal keduanya lulus target 2025. [a:Cocokkan dulu]',11,setelah=5); t(r,'[k: K-Means ] [k: Moran’s I · LISA ] [k: Diagram corong · FDR ]',10.4)
    # solusi: halaman depan aplikasi, tujuh fitur, pemandangan, tujuh langkah, hasil
    pita(d,'Saatnya menambal keduanya dengan TB Catch','1F6652'); l,r=tabel(d,[376,816],None,24,['2B151C','2A1218'],'553540',(5,0,6,0))
    p,q=tabel(l,[118,250]); gambar(p,'layar_beranda',116)
    for n,(g,w,h,dasar,no,isi) in enumerate((('Cocokkan',A,'A','44241F','1  2  3','Sandingkan catatan faskes dengan SITB. Yang ragu diperiksa petugas.'),('Petakan',A,'A','44241F','4','Tampilkan daerah yang bocor dan tindakan pertamanya.'),('Cari',M,'M','451C27','5  6','Kirim mobil rontgen ke warga berisiko. AI memilah, tes yang memastikan.'),('Kawal',T,'T','2F2B2E','7','Pantau obat tiap bulan sampai pengobatan tuntas.')),1):
        z,a,b=tabel(q,[3.5,42,202.5],48,0,[w,dasar,dasar],tepi=(1,1,0,0),v='center'); gambar(a,f'ikon{n}',32)
        k=par(b); k.paragraph_format.tab_stops.add_tab_stop(Cm(198*PX),WD_TAB_ALIGNMENT.RIGHT); lari(k,g,13.5,WARNA[h],True); lari(k,'\tLangkah ',10.4,'E3C9C4'); lari(k,f' {no} ',10.4,'FFFFFF' if w==M else GEL,True,w)
        t(b,isi,10.6,setelah=0); spasi(q,3)
    gambar(r,'pemandangan',800); spasi(d,3)
    W7=[114,4.3]*7; lebar=[4*114+3*4.3,4.3,2*114+4.3,4.3,114,6.3,1192-7*118.3-2]; q=tabel(d,lebar,17,24,[A,None,M,None,T,None,Y],tepi=(1,1,4,4),v='center')
    for z,s,g in zip(q[::2],('Anak Bu Rina: sudah didiagnosis, belum tercatat','Pak Darto: belum pernah diperiksa','Keduanya','Hasil yang dikejar'),(GEL,'FFFFFF',GEL,GEL)): t(z,s,11.3,g,'c',0,True)
    spasi(d,.1); q=tabel(d,W7[:-1]+[6.3,222,3,1192-7*118.3-2-225],78,24,[c for _ in range(7) for c in ('2B151C',None)]+['2B151C',None,'2B151C'],[x for w in (A,A,A,A,M,M,T) for x in (w,None)]+[Y,None,Y],(3,2,5,3))
    for i,(z,(x,o,s)) in enumerate(zip(q[:14:2],(('Kumpulkan','Petugas RS','Tarik catatan 6 unit. **17%** kasus RS tak dilaporkan.'),('Padankan','TB Catch','Nama, tanggal lahir, dan NIK tersamar dicek ke SITB.'),('Verifikasi','Dinas dan RS','Semua wajib lapor. Yang **berbukti lab** lebih dulu.'),('Petakan','Dinas kesehatan','RS senyap terlihat setelah **±21 resep**, 2–3 minggu.'),('Jadwalkan','Dinas dan kader','Rontgen datang ke kontak serumah dan pasien diabetes.'),('Pastikan','Puskesmas','Dahak diuji. AI hanya memilah foto rontgen.'),('Kawal','Puskesmas, kader','Obat dipantau tiap bulan, umumnya **6 bulan**.')))):
        w=A if i<4 else M if i<6 else T; p=par(z); lari(p,f' {i+1} ',11,'FFFFFF' if w==M else GEL,True,w); lari(p,'  '+x,12.5,N,True); TEKS.append(x); t(z,o,10.4,{A:'F0BE7C',M:'F3AEB0',T:'94D6C0'}[w],setelah=0,tebal=True,baris=1.15); t(z,s,10.4,setelah=0,baris=1.17)
    t(q[14],'Dari 79% ke 90%: ±120 ribu kasus',12.3,tebal=True,setelah=1); gambar(q[14],'undak',204); t(q[16],'Usulan uji coba',12.3,tebal=True,setelah=1); t(q[16],'Pandeglang: **34%** jadi **16%**. ±370 catatan per tahap, plus daerah pembanding.',10.4,setelah=0,baris=1.17)
    # segmentasi pengguna
    spasi(d,4); q=tabel(d,[182,4,40,162,4,40,214,4,40,184,4,40,274],52,24,['2B151C']+[None,'44262E','44262E',None,'2B2D2C','2B2D2C',None,'41233F','41233F',None,'4A1B27','4A1B27'],tepi=(2,2,5,3),v='center')
    t(q[0],'Siapa mulai dari mana?',14,tebal=True,setelah=1); t(q[0],'Pengguna: dinas kesehatan di 38 provinsi, empat segmen',10.4,G,setelah=0,baris=1.15)
    for i,(x,s,m) in enumerate((('Belum terjaring','penemuan 63%',('Cari',)),('Jaring paling rapat','Jabar–Banten bocor 22%',('Cocokkan',)),('Terjaring, belum tuntas','berhasil 77%',('Kawal',)),('Dua kali tertinggal','penemuan 34%, berhasil 50%',('Cari','Kawal')))):
        c,e=q[2+3*i],q[3+3*i]; gambar(c,f'cincin{i+1}',36); t(e,x,12.8,tebal=True,setelah=1); p=par(e); p.paragraph_format.tab_stops.add_tab_stop(Cm(((162,214,184,274)[i]-10)*PX),WD_TAB_ALIGNMENT.RIGHT); lari(p,s+'\t',10.6,'E3C9C4')
        for j,g in enumerate(m): w={'Cocokkan':A,'Cari':M,'Kawal':T}[g]; j and lari(p,' + ',10.4,N,True); lari(p,f'  {g}  ',10.6,'FFFFFF' if w==M else GEL,True,w)
    # SWOT, penutup, sumber: posisi tetap supaya bingkai resmi tetap terlihat
    z,=tabel(d,[452],None,0,posisi=(88,1486))
    for x in ((('S',T,'**Mulai dari sisa yang lolos,** bukan mengulang SITB.'),('W',A,'**Masih prototipe.** Belum diuji di lapangan.')),(('O','8E5BB0','**Laporan TB tersambung** ke E-Klaim dan SATUSEHAT.'),('T',M,'**Data kesehatan sensitif.** Perlu izin dan akses terbatas.'))):
        q=tabel(z,[30,190,8,30,190],38,0,[x[0][1],GEL,None,x[1][1],GEL],tepi=(3,3,5,5),v='center'); [(t(q[i],h,17,'FFFFFF','c',0,True,cek=False),t(q[i+1],s,10.5,setelah=0)) for i,(h,_,s) in ((0,x[0]),(3,x[1]))]; spasi(z,4)
    spasi(d,2); q=tabel(d,[86,262,132],78,0,'3D222A',tepi=(4,4,5,5),posisi=(712,1486),v='center'); gambar(q[2],'penutup',122); t(q[1],'Yang sudah ketemu, jangan hilang lagi.',17,tebal=True); t(q[1],'Setiap angka adalah **seseorang**.',12); gambar(q[0],'qr',70)
    spasi(d,2); a,=tabel(d,[340],None,0,posisi=(150,1694)); t(a,'**Sumber.** Studi Inventori TBC 2023–2024 dan Laporan Kinerja Ditjen P2 2026 (Kemenkes), WHO 2024–2025, BPS 2025. Olahan tim.',10.4)
    spasi(d,2); a,=tabel(d,[340],None,0,posisi=(760,1694)); t(a,'Tokoh rekaan. Tanda ± berarti perkiraan. Poli adalah ilustrasi. Layar HP: halaman depan prototipe. Hitungan ke 90% memakai porsi lubang 2023.',10.4)
    # penjaga: setiap kalimat di halaman ini harus sama dengan poster
    rapat=lambda x:re.sub(r'[\s\xa0]+','',x).replace('‑','-'); H0=rapat(html.unescape(re.sub(r'<[^>]+>','',(D/'draf/TB_Catch.html').read_text('utf8').split('<body>')[1]))); beda=[x for x in TEKS if not all(rapat(y) in H0 for y in re.split(r'(?<=\]) ',x))]; print('kalimat docx yang beda dari poster:',beda)
if __name__=='__main__':
    from docx import Document
    import sys; d=Document(); buat(d); d.save(sys.argv[1])
