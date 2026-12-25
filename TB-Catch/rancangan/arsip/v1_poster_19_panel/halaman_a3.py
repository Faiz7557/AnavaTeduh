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
        elif m[2] in SOROT: lari(p,m[3],px if m[2]!='k' else 9.5,SOROT[m[2]][0],True,SOROT[m[2]][1])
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
TANPA_SVG=set()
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
    return q.rows[0].cells
def pita(d,s,isi='47212A'):
    spasi(d,3); c,=tabel(d,[1240],26,0,isi,tepi=(0,0,0,0),v='center'); c._tc.tcPr.insert(1,parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="single" w:sz="18" w:space="0" w:color="E9C98B"/><w:bottom w:val="single" w:sz="18" w:space="0" w:color="E9C98B"/></w:tcBorders>'))
    p=par(c,'c',0,Pt(24*PX*28.35)); [lari(p,'● ',10,w) for w in ('FFFFFF',M,Y)]; lari(p,f'  {s}  ',18.5,'FFFFFF',True); [lari(p,' ●',10,w) for w in (Y,M,'FFFFFF')]; TEKS.append(s); spasi(d,3)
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
    t(k,'Platform Cerdas untuk Mencocokkan, Mencari, dan Mengawal Kasus TB yang Hilang',17,'F0BE7C',setelah=5,tebal=True); t(k,'Mereka sakit TB. Sebagian bahkan sudah didiagnosis. Tetapi [A:nama mereka tidak pernah ada di catatan.]',13)
    x=tabel(w,[215,10,270],None,0,[KR,None,KR]); [t(z,s,11,'3B1B22') for z,s in ((x[0],'**Pak Darto, buruh bangunan**'),(x[0],'Batuk tiga minggu. Belum sempat periksa.'),(x[2],'**Bu Rina, pedagang**'),(x[2],'Sudah didiagnosis TB di klinik. Kliniknya tidak pernah melapor.'))]; gambar(w,'header',430)
    # kabar baik
    pita(d,'Kabar baiknya, Indonesia makin pandai menemukan TB'); a,b,c=kartu(d,[494,338,340],88)
    l,r=tabel(a,[186,288]); t(l,'Kasus tercatat naik hampir dua kali lipat',15,tebal=True); t(l,'dalam empat tahun, sampai [t:860.814 kasus].'); t(l,'Ribu kasus · Kemenkes',9.5,G); gambar(r,'berkas',214)
    l,r=tabel(b,[118,202]); t(l,'[T:85]',27,setelah=0); t(l,'dari 100 pasien **berhasil diobati**'); t(l,'BPS 2025',9.5,G); t(r,'Obatnya pun ada, dan manjur',14,rata='c',tebal=True,setelah=3); gambar(r,'orang85',162)
    l,r=tabel(c,[106,216]); gambar(l,'jam',78); t(r,'Tetapi waktu terus berjalan',15,tebal=True); t(r,'Setiap [m:±4 menit] satu orang meninggal karena TB. Sehari, **345 orang**.'); t(r,'WHO, data 2024',9.5,G)
    # jaring
    pita(d,'Lalu, mengapa masih ada yang lolos?'); l,m,r=tabel(d,[340,512,340],None,24,'4A222B',tepi=(4,2,8,8),v='center')
    for z,w,s,u,o in ((l,M,'[M:14 orang]','belum pernah didiagnosis','Seperti Pak Darto. Ia sakit, tetapi belum ada yang memeriksanya. Setahun, jumlahnya **±149 ribu orang**.'),(r,A,'[A:13 orang]','sudah didiagnosis, tetapi tak dilaporkan','Seperti Bu Rina. Dokter sudah tahu, negara belum. Setahun, **±145 ribu orang**.')):
        q,=tabel(z,[322],None,3,GEL,'|'+w); t(q,s,25,setelah=0); t(q,u,14,tebal=True); t(q,o,11.5); spasi(z,4)
    t(l,'Artinya, [A:sekitar separuh] yang kita kira hilang sebenarnya [A:sudah pernah bertemu dokter.]',14); t(r,'[k: Capture–recapture ]',9.5,rata='r'); t(r,'Dari 100 kasus TB baru, 2023 · Studi Inventori TBC, Kemenkes',9.5,G,'r')
    t(m,'Karena jaring kita bolong di dua tempat',21,'FFFFFF','c',1,True); gambar(m,'jaring',342)
    # siapa
    pita(d,'Siapa yang paling mudah lolos?'); a,b,c,e=kartu(d,[402,250,262,248],101)
    t(a,'Peluang tak dilaporkan, siapa paling rentan?',15,tebal=True); gambar(a,'odds',318); t(a,'[k: Rasio odds · FDR ]',9.5,rata='r',setelah=0)
    t(b,'Mengapa ada yang lebih bocor?',14,tebal=True,setelah=3); gambar(b,'bocor',200,setelah=1); t(b,'[O:●] Jabar & Banten   [k: Meta-regresi · R² 0,50 ]',9.5,G,cek=False)
    t(c,'Bukan miskin, tetapi wilayah',14,tebal=True); gambar(c,'wilayah',204); t(c,'[a:±47%] ketimpangan dari beda wilayah.',10.4); t(c,'[k: Indeks Theil ] [k: Spearman kesejahteraan −0,03 ]',9.5)
    t(e,'Tapi lubang ini bisa ditambal',15,tebal=True); t(e,'Cakupan naik dari **48%** (2017) ke **73%** (2023). Dari mana kenaikannya?',10.8,setelah=5); gambar(e,'tali',214,setelah=3); t(e,'[k: Dekomposisi LMDI ]',9.5)
    # cukup
    pita(d,'Cukupkah menambal satu lubang saja?'); a,b,c=kartu(d,[510,336,326],128)
    t(a,'Kami melayarkan tiga skenario. Dua kandas sebelum pulau.',13.6,tebal=True,setelah=1); gambar(a,'kapal',338,setelah=0); t(a,'[k: Simulasi Monte Carlo ]',9.5,rata='r',setelah=0)
    l,r=tabel(b,[126,192]); t(l,'Paling banyak lolos di rumah sakit',15,tebal=True); t(l,'[a:±58 dari 100] kasus tak dilaporkan. Benahi laporannya, **44 ribu kasus** kembali tercatat.',11); gambar(r,'gedung',172,setelah=2); t(r,'setara memeriksa [t:±4,4 juta] warga',10.2,rata='c')
    t(c,'Memang apa akibatnya kalau tak tercatat?',14,tebal=True,setelah=6); l,r=tabel(c,[188,120]); gambar(l,'kapsul',180,'l'); t(r,'pasien diberi obat TB **lepasan**, bukan paket gabungan yang dianjurkan. Yang tak tercatat [m:sulit dikawal].',11)
    # peta
    spasi(d,6); a,=kartu(d,[1192],172); L,m,r=tabel(a,[344,506,322]); t(L,'Lantas, daerah mana butuh apa? Empat wajah TB Indonesia',11.4,tebal=True,setelah=3); Z=H['spasial']; K=[]
    for n,w,j in ((20,'8A5560','Belum terjaring'),(7,T,'Jaring paling rapat'),(10,U,'Terjaring, belum sembuh'),(1,M,'Dua kali tertinggal')): K.append((next(q for q in Z['klaster'].values() if q['n']==n),w,j))
    urut=sorted(q['tsr'] for q in Z['klaster'].values())
    for baris in (0,2):
        for z,(i,(q,w,j)) in zip(tabel(L,[162,6,162])[::2],[(i,K[i]) for i in (baris,baris+1)]):
            h=tabel(z,[136,24],None,1,w,tepi=(2,2,5,4)); g=GEL if i==1 else 'FFFFFF'; t(h[0],j,10 if len(j)>20 else 11,g,tebal=True,setelah=0); t(h[1],str(int(q['n'])),11,g,'r',0,True,cek=False); spasi(z,.1)
            h=tabel(z,[112,48],None,1,GEL,tepi=(3,2,5,2)); t(h[1],'Sembuh',8.4,G,'c',0,baris=1.4); gambar(h[1],f'paru{i+1}',34); t(h[1],f"{q['tsr']:.0f}%",10,N,'c',0,True)
            for u,k in (('Penemuan',q['r_tc']),('Pengobatan',urut.index(q['tsr'])+1),('Kepadatan',q['r_kepadatan'])): p=par(h[0],baris=Pt(13*PX*28.35)); lari(p,u+'\t',9,N,True); p.paragraph_format.tab_stops.add_tab_stop(Cm(62*PX)); lari(p,'●'*int(k),9,w); lari(p,'●'*(4-int(k)),9,'553540')
        spasi(L,3)
    gambar(m,'peta',446,setelah=1); t(m,'[A:●] kebocoran laporan ≥25%   ○ di bawahnya (31 daerah)   ·   titik pada kartu: peringkat antarklaster',9.2,G,'c',cek=False)
    k=lambda v:f'{v:.2f}'.replace('.',','); [ (t(z,v,15,N,'c',0,True),t(z,u,8.4,G,'c',0)) for z,u,v in zip(tabel(r,[75,6,75,6,75,6,75],None,0,[GEL,None]*3+[GEL],['553540',None]*3+['553540'],(2,3,1,1))[::2],('Silhouette','Stabilitas ARI','Moran’s I','R² kebocoran'),(k(Z['siluet']),k(Z['ari']),k(Z['moran_tsr']['I']),k(H['bocor']['r2'])))]; spasi(r,6)
    t(r,'[U:Kesembuhan mengelompok.] Daerah dengan pengobatan rendah saling bertetangga di Tanah Papua. [t:Kawal bersama]',11,setelah=5); t(r,'[A:Kebocoran justru menyebar.] **3 dari 6** daerah terbocor ada di **Jawa Barat dan Banten**, dua provinsi yang lulus target. Kaitannya dengan cara diagnosis: **3 dari 4** kasus tak dilaporkan tidak punya bukti lab. [a:Cocokkan satu per satu]',11,setelah=5); t(r,'[k: K-Means ] [k: LISA ] [k: Moran’s I ] [k: Meta-regresi ]',9.5)
    # solusi
    pita(d,'Saatnya menambal keduanya dengan TB Catch','1F6652'); l,r=tabel(d,[706,486],None,24,['2A1218','2B151C'],'553540',(5,3,8,8))
    a,b=tabel(l,[296,392]); t(a,'TB [T:Catch]',26,'FFFFFF',tebal=True,setelah=1); t(a,'Satu dasbor dinas kesehatan: pipa data untuk yang [a:tak dilaporkan], mobil rontgen untuk yang [m:belum terdiagnosis].',10.5,setelah=0)
    for x,w,s in (('A',A,'**Cocokkan** yang sudah didiagnosis, tetapi belum tercatat.'),('B',M,'**Cari** yang belum pernah diperiksa.'),('C',T,'**Kawal** semuanya sampai sembuh.')): z=tabel(b,[24,360],None,8,[w,KR],tepi=(1,1,6,4)); t(z[0],x,12,'FFFFFF','c',0,True,cek=False); t(z[1],s,11,'3B1B22',setelah=0); spasi(b,3)
    gambar(l,'kota',640); a,b=tabel(r,[356,112])
    for i,(x,s) in enumerate((('Kumpulkan','catatan rumah sakit, klinik, dan lab.'),('Padankan','dengan data nasional (SITB).'),('Verifikasi','yang tak berpasangan. Dahulukan diagnosis klinis.'),('Petakan','sisa lubang di tiap daerah.'),('Jadwalkan','mobil rontgen ke warga berisiko.'),('Pastikan','dengan tes. AI hanya memilah foto.'),('Kawal','sampai obat terakhir.')),1): z=tabel(a,[20,332],None,0,[Y,None],tepi=(1,1,0,0),v='center'); t(z[0],str(i),11.5,GEL,'c',0,True,cek=False); q=t(z[1],f'[A:{x}] {s}',10.3,setelah=0); q.paragraph_format.left_indent=Cm(6*PX); spasi(a,5)
    gambar(b,'ponsel',104); t(r,'Siapa mengerjakan apa?',12.5,tebal=True,setelah=3); z=tabel(r,[113,5,113,5,113,5,113],None,0,[GEL,None]*3+[GEL],tepi=(4,4,6,4))[::2]
    for q,w,x,s in zip(z,(M,U,T,A),('Rumah sakit, klinik, lab','Dinas kesehatan','Puskesmas','Kader'),('kirim catatan','verifikasi dan jadwalkan','tes dan obati','ajak dan dampingi')): t(q,x,9.6,N if w!=U else N,setelah=1,tebal=True); t(q,s,9.4,G,setelah=0); q._tc.tcPr.insert(1,parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="single" w:sz="18" w:space="0" w:color="{w}"/></w:tcBorders>'))
    spasi(d,6); a,b,c,e=kartu(d,[322,322,262,256],80)
    t(a,'Resep untuk empat wajah',12.5,tebal=True)
    for w,x,s,y,k2 in (('8A5560','Belum terjaring','penemuan 63%','Cari',M),(T,'Jaring paling rapat','laporan bocor','Cocokkan',A),(U,'Terjaring, belum sembuh','sembuh 77%','Kawal',T),(M,'Dua kali tertinggal','34% dan 50%','Cari + Kawal',U)):
        z=tabel(a,[12,212,80],None,0,[None,None,k2],tepi=(0,0,2,2),v='center'); t(z[0],'●',10,w,setelah=0,cek=False); t(z[1],f'**{x}**  {s}',9.8,G,setelah=0); t(z[2],y,9,'FFFFFF','c',0,True); spasi(a,1)
    t(b,'Tangga menuju 90%',12.5,tebal=True,setelah=0); gambar(b,'tangga',250)
    t(c,'Uji coba Pandeglang',12.5,tebal=True,setelah=3); l,r=tabel(c,[142,100]); gambar(l,'kartu',134); t(r,'[a:34 dari 100] tak dilaporkan. Target: turun ke **16**, rata-rata nasional.',9.8)
    t(e,'Jadwal Jawa Tengah',12.5,tebal=True,setelah=3); l,r=tabel(e,[136,102]); gambar(l,'antrean',130); t(r,'[t:1,8 kali] temuan. Biaya per temuan **Rp13,3 juta** jadi **Rp7,4 juta** (simulasi).',9.8)
    # SWOT, penutup, sumber: posisi tetap supaya bingkai resmi tetap terlihat
    z,=tabel(d,[452],None,0,posisi=(88,1479))
    for x in ((('S',T,'**Dua lubang, satu dasbor.** Setiap angka punya sumber.'),('W',A,'**Masih prototipe.** Belum diuji di lapangan.')),(('O','8E5BB0','**Data TB mulai tersambung** ke SATUSEHAT.'),('T',M,'**Stigma dan beban lapor** bisa menghambat.'))):
        q=tabel(z,[30,190,8,30,190],38,0,[x[0][1],GEL,None,x[1][1],GEL],tepi=(3,3,5,5),v='center'); [(t(q[i],h,17,'FFFFFF','c',0,True,cek=False),t(q[i+1],s,10.5,setelah=0)) for i,(h,_,s) in ((0,x[0]),(3,x[1]))]; spasi(z,6)
    spasi(d,2); q=tabel(d,[132,262,86],80,0,'3D222A',tepi=(4,4,5,5),posisi=(712,1479),v='center'); gambar(q[0],'penutup',122); t(q[1],'Kini keduanya tercatat.',18,tebal=True); t(q[1],'Cocokkan yang sudah ditemukan, cari yang belum, kawal semuanya. Setiap angka adalah **seseorang**.',11.5); gambar(q[2],'qr',70)
    spasi(d,2); a,=tabel(d,[340],None,0,posisi=(150,1698)); t(a,'**Sumber.** Studi Inventori TBC 2023–2024 dan Laporan Kinerja Ditjen P2 2026 (Kemenkes), WHO 2024, BPS 2025, Portal Data Jawa Tengah 2024.',9)
    spasi(d,2); a,=tabel(d,[340],None,0,posisi=(760,1698)); t(a,'Pak Darto dan Bu Rina adalah tokoh rekaan. Tanda ± berarti perkiraan. Angka Jawa Tengah adalah hasil simulasi, bukan pengukuran lapangan.',9)
    # penjaga: setiap kalimat di halaman ini harus sama dengan poster
    rapat=lambda x:re.sub(r'[\s\xa0]+','',x); H0=rapat(html.unescape(re.sub(r'<[^>]+>','',(D/'draf/TB_Catch.html').read_text('utf8').split('<body>')[1]))); beda=[x for x in TEKS if not all(rapat(y) in H0 for y in re.split(r'(?<=\]) ',x))]; print('kalimat docx yang beda dari poster:',beda)
if __name__=='__main__':
    from docx import Document
    import sys; d=Document(); buat(d); d.save(sys.argv[1])
