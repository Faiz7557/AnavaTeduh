import fs from 'node:fs'
export function buat({data,team,svg,g,R,C,P,L,tx,t,lines,repeat,tag,dot,lungs,medic,van,tree,cloud,town,scene,map,record,lens,num,dec,ink,hot,deep,pale,sky,leaf,gold,ff,paper,white},varian){
 const panel=[]
 const at=(id,x,y,b)=>{ panel[id]=b;return g(x,y,1,b) }
 const f=JSON.parse(fs.readFileSync('lengkap/temuan.json'))
 const w=1500,h=2121.3,sage='#d8eee3',sun='#ffe1a2',rose='#fde2da',mint='#0a5953',alert='#a4323f',muted='#62404a'
 const bmp=(file,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+fs.readFileSync(file).toString('base64')+'"/>'
 const B=(x,y,str,n=19,c=ink,b=550,lh=1.22,a='start')=>lines(x,y,str,n,c,b,lh,a)
 const mid=(x,y,str,n=18,c=ink,b=600)=>tx(x,y,str,n,c,b,'middle')
 const rule=(x,y,width,c='#d1b3a3')=>L('M'+x+' '+y+'h'+width,c,1.7)
 const title=(x,y,n,s,c=deep,size=23)=>g(x,y,1,C(16,-8,15,c)+mid(16,-2,n,16,paper,850)+t(40,0,s,size,c))
 const band=(y,q,r,col=deep)=>R(0,y,w,47,col)+t(34,y+33,q,28,paper)+tx(1465,y+31,r,18,paper,650,'end')
 const card=(x,y,width,height,bg=paper)=>R(x+1,y+4,width,height,'#dfbfb2',22)+R(x,y,width,height,bg,22)
 const gdata=data.provinsi
 const n=f.notifikasi
 const a=data.model
 const original=(100*(n[4]/n[0]-1)),last=(100*(n[4]/n[3]-1))
 let out=R(0,0,w,h,'#f9eee1')+
 '<defs><linearGradient id="morning" x2="0" y2="1"><stop stop-color="#ffb29d"/><stop offset="1" stop-color="#ffe9c6"/></linearGradient></defs>'+
 R(0,0,w,182,'url(#morning)')+C(1258,101,91,'#fff1c8')+
 cloud(884,54,.87)+cloud(1415,39,.67)+cloud(1044,30,.45)+
 P('M850 168Q957 38 1070 120Q1210 53 1350 128Q1440 70 1500 82V184H810Z','#e78979')+
 g(1085,29,.9,town())+tree(1436,166,1.07)+tree(1475,177,.9)+
 g(929,3,.91,medic(true))+g(1295,7,.88,medic())+g(1070,67,1.02,van())+
 tag(34,20,213,'KIS ANAVA #21    /    Niche',deep,white,15)+tx(263,41,team+'     •     Ketimpangan sosial     •     SDG 3 dan 10',17,deep,750)+
 t(32,109,'Angka Sama, Jalan Berbeda',63,ink)+
 tx(36,149,'Bagaimana TB Catch membantu daerah menemukan dan mendampingi pasien TB?',23,deep,750)
 out+=band(178,'Kasus tuberkulosis yang tercatat bertambah. Apakah semua daerah ikut terjangkau?','Indonesia   /   2021–2025')
 // Tren dan sebaran
 out+=card(25,241,434,295)+card(474,241,550,295)+card(1039,241,436,295)
 let tr=title(0,25,1,'Hampir dua kali lipat')+t(0,72,num(n[4]),42,alert)+B(197,53,'notifikasi TB|pada 2025 [1]',18,ink,700)
 tr+=rule(1,194,391)+n.map((v,i)=>{
   const x=9+i*78,y=194-v/10000
   return R(x,y,55,194-y,i===4?deep:i===0?hot:'#ed9a86',6)+mid(x+27,y-7,num(v/1000),17,ink,750)+mid(x+27,214,2021+i,16,muted)
 }).join('')+B(0,242,'Dalam ribuan. Naik '+dec(original,1)+'% sejak 2021, tetapi|hanya '+dec(last,1)+'% dari 2024 ke 2025.',17.5,ink,650)
 out+=at(1,46,251,tr)
 out+=at(2,492,251,title(0,25,2,'Baru 2 dari 38 provinsi mencapai 90%')+
 B(0,52,'Penemuan TB 2025 [2]    •    Indonesia 79%',18,ink,650)+g(24,57,.82,map())+
 B(0,243,'Papua Pegunungan 41% • Jawa Barat 97% • Banten 112%|Angka bisa di atas 100% karena pembaginya estimasi kasus.',16.8,ink,600))
 out+=at(3,1057,251,title(0,25,3,'Mengapa kasus bisa luput?')+
 B(0,53,'Studi inventori nasional 2023 [3]',18,muted)+
 R(0,66,398,64,rose,13)+t(12,109,'14%',34,alert)+B(124,91,'dari kasus baru diperkirakan|belum terdiagnosis.',17.5,ink,650)+
 R(0,138,398,64,sage,13)+t(12,181,'15,6%',33,mint)+B(124,163,'dari kasus yang terdeteksi|belum dilaporkan.',17.5,ink,650)+
 B(0,228,'Penyebutnya berbeda. Yang pertama perlu|dijangkau untuk pemeriksaan. Yang kedua|perlu ditelusuri dalam catatan layanan.',17.2))
 out+=band(552,'Jika penemuan TB sama, apakah hasil pengobatannya juga sama?','Olah data 38 provinsi   /   2025',mint)
 // Grafik pencar berukuran proporsional dan titik berimpit
 let sc=title(0,24,4,'Penemuan 80%, hasil terpaut 12 poin')+B(1,53,'Keberhasilan pengobatan (%)   •   BPS 2025 [2]',17,muted,650)
 const sx=x=>43+(x-40)*5.25,sy=y=>219-(y-50)*3.22
 for(let v=50;v<=90;v+=10)sc+=rule(43,sy(v),420,'#dbcac1')+tx(33,sy(v)+5,v,14.5,muted,650,'end')
 for(let v=40;v<=120;v+=20) sc+=mid(sx(v),239,v,15,muted)
 const xy=new Map()
 gdata.forEach(p=>{let k=p.tc_2025+','+p.tsr_2025;xy.set(k,(xy.get(k)||0)+1)})
 for(let [key,v] of xy){
  const [x,y]=key.split(',').map(Number)
  if(x!==80)sc+=C(sx(x),sy(y),v===1?5:8,leaf,white,1)
 }
 sc+=L('M253 '+sy(87)+'V'+sy(75),alert,3)+[87,75].map(v=>C(253,sy(v),7,hot,white,2)).join('')+
 L('M259 97L295 75H445M259 140L291 159H440',alert,1.8)+
 tx(292,70,'Sulawesi Barat 87%',17,alert,800)+tx(292,177,'Maluku Utara 75%',17,alert,800)+
 mid(250,260,'Angka penemuan TB (%)',16,muted,650)+
 B(0,282,'Korelasi peringkat hampir nol (ρ = 0,02). Titik besar|mewakili dua provinsi yang angkanya berimpit.',17,ink,650)
 out+=card(25,615,521,333)+at(4,46,625,sc)
 const count=data.sama
 const pp=gdata.find(r=>r.provinsi==='Kepulauan Riau')
 out+=card(560,615,439,333)+at(5,580,625,title(0,24,5,'Seberapa sering ini terjadi?',deep,20.5)+
 t(0,71,'5 dari 19',39,alert)+B(180,53,'pasangan provinsi|dengan penemuan sama',17.2,ink,650)+
 repeat(count,i=>C(10+i*20.85,97,8,i<data.lebar?hot:pale,i<data.lebar?hot:deep,1)+(i<data.lebar?L('M'+(6+i*20.85)+' 97h8',white,2):''))+
 B(0,133,'memiliki selisih keberhasilan pengobatan|sedikitnya 10 poin persentase. Kami menilai|703 pasangan. Satu provinsi bisa berulang.',17.7)+
 rule(0,195,398)+t(0,225,'Apakah IPM tinggi menjamin akses?',21,deep)+
 B(0,249,'Indeks Pembangunan Manusia Kepri '+dec(pp.ipm)+'|melampaui nasional (75,90). Penemuan TB|hanya 50%. Korelasi 38 provinsi −0,03. [2,4]',17.6))
 out+=card(1013,615,462,333)+at(6,1032,625,title(0,24,6,'Akses setelah diagnosis',deep,22.5)+
 B(0,52,'Median 10 provinsi pada tiap ujung indeks|keterpencilan tim [2,5]',17.8)+
 C(8,102,6,leaf)+tx(21,108,'Lebih mudah dijangkau',15.8,ink,650)+C(231,102,6,hot)+tx(244,108,'Lebih terpencil',15.8,ink,650)+
 f.median.map(([a,b],i)=>g(0,124+57*i,1,B(0,17,i?'Pengobatan|berhasil':'Penemuan|TB',16.5,ink,700,1.13)+
 [a,b].map((q,k)=>R(121,k*22,2.46*q,16,k?hot:leaf,4)+tx(346,k*22+14,dec(q,q%1?1:0)+'%',16.5,ink,750)).join(''))).join('')+
 B(0,250,'Selisih median keberhasilan mencapai 9,5 poin.|Hubungan dengan keterpencilan lebih kuat untuk|keberhasilan (ρ −0,56) daripada penemuan (−0,19).',16.9,ink,650))
 out+=R(0,958,w,40,'#f6d7c3')+mid(750,984,'Penemuan memakai estimasi kasus. Keberhasilan mengacu pada pasien yang diobati dan dilaporkan. Korelasi Spearman (ρ) tidak membuktikan sebab akibat.',17,ink,650)

 out='<g transform="scale(1 .935)">'+out+'</g>'
 out+=R(0,933,1500,405,'#eeded1')+R(0,933,w,76,deep)+g(77,936,.51,lungs())+
 t(135,987,'TB Catch',49,paper)+t(390,970,'Apa yang perlu dilakukan lebih dulu?',29,paper)+
 tx(392,995,'Prototipe untuk dinas kesehatan dan petugas lapangan, dari pemetaan hingga tindak lanjut.',19,paper,550)
 // Urutan kerja dan segmentasi
 out+=card(25,1021,501,291)+at(7,44,1033,title(0,23,7,'Pilih langkah sesuai hambatan')+
 B(0,51,'Model tim mengelompokkan 38 provinsi ke dalam|enam prioritas awal. Uji lagi dengan data setempat. [5]',17.3)+
 [['A','Sasar pekerja dan pasien diabetes',7],['B','Cek pelaporan klinik swasta',7],['C','Perluas penemuan aktif',16],['D','Perbaiki akses dan pendampingan',5],['E','Padukan skrining dan pendampingan',1],['F','Pertahankan dan audit mutu',2]].map(([l,name,q],i)=>g(0,86+i*30.5,1,
 R(0,0,24,24,i%2?mint:deep,6)+mid(12,18,l,16,white,800)+tx(32,18,name,16.6,ink,650)+R(351,5,5.2*q,14,i%2?leaf:hot,4)+tx(461,18,q,17,ink,800,'end'))).join(''))
 out+=at(8,546,1034,title(0,22,8,'Dua contoh yang perlu diuji',deep,22)+
 g(31,78,.75,record())+t(73,60,'Bengkulu  •  Penemuan 48%',19.5,deep)+
 B(73,84,'Cocokkan diagnosis klinik dengan|Sistem Informasi Tuberkulosis (SITB).',16.5)+
 g(31,160,.73,lens())+t(73,141,'Kepulauan Riau  •  50%',20,mint)+
 B(73,166,'Coba skrining seusai jam kerja.|Apakah lebih banyak pekerja hadir?',16.5)+
 rule(0,205,371)+B(0,227,'Hipotesis dari survei dan proksi pelaporan|2022–2023. Verifikasi catatan lokal sebelum|menentukan sasaran. [2,5]',16.6,ink,650))
 out+=card(938,1021,537,291)+at(9,955,1034,title(0,22,9,'Dari peta ke pasien',deep,22.5)+
 L('M12 58V209',leaf,2.5,'stroke-dasharray="4 6"')+
 ['Dinkes memetakan kebutuhan|dan menjadwalkan mobil.','Petugas meninjau rontgen.|AI hanya membantu triase. [6]','Tim memeriksa rujukan, laporan|dan kelanjutan pengobatan.'].map((s,i)=>
 C(12,57+58*i,10,i===1?hot:leaf)+B(34,60+58*i,s,17,ink,650)).join('')+
 B(0,237,'Di layar, ubah jatah minimum untuk|melihat siapa yang mendapat jadwal.',16.5,deep,700))
 out+=R(1295,982,152,323,ink,21)+R(1301,995,140,295,paper,15)+bmp('lengkap/layar.png',1306,1007,130,267)+R(1346,987,50,4,sky,2)+R(1351,1295,40,4,sky,2)
 out+=band(1328,'Empat mobil rontgen untuk 35 kabupaten/kota. Ke mana mobil harus pergi?','Simulasi Jawa Tengah   /   Data 2024 [7]',mint)
 out+=R(0,1375,w,310,paper)+L('M496 1390v276M987 1390v276','#dfc1af',1.5)
 out+=at(10,32,1388,title(0,22,10,'Tetapkan kapasitas',mint,23)+
 g(0,43,.89,van())+B(214,60,'4 mobil × 220 hari|× 150 orang per hari',19,ink,750)+t(214,119,'132.000',34,alert)+tx(214,140,'slot pemeriksaan',17)+
 B(0,176,'Model membagi 880 hari layanan dengan batas|140 hari per daerah dan kapasitas tes setempat.|Biaya pemeriksaan diasumsikan Rp19,2 miliar.',17.7)+
 B(0,253,'Model memprioritaskan 7 kabupaten dengan|peluang ≥90% memiliki cakupan di bawah 70%.',17,deep,700))
 out+=at(11,513,1388,title(0,22,11,'Bandingkan sasaran',mint,23)+B(0,54,'Jaminan tetap 35 hari per kabupaten prioritas.',17.5)+
 [a[0],a[4]].map((v,i)=>g(0,73+63*i,1,tx(0,19,i?'Terarah':'Umum',17.5,ink,750)+R(83,0,278,23,pale,5)+R(83,0,278*v.kasus/2800,23,i?leaf:hot,5)+
 t(372,21,num(v.kasus),22)+tx(83,45,'Rp'+dec(v.juta)+' juta per temuan',17.5,ink,600))).join('')+
 t(0,217,'Estimasi temuan menjadi 1,85 kali lipat',21.5,deep)+
 B(0,243,'Dalam skenario terarah, tim juga menjangkau|kontak serumah dan penyandang diabetes.|Kedua jadwal dioptimalkan dengan biaya sama.',17.2))
 out+=at(12,1006,1388,title(0,22,12,'Uji jaminan hari layanan',mint,23)+
 B(0,52,'Skrining terarah • Jatah per kabupaten prioritas',16.9)+
 ['Minimum','Prioritas terjangkau','Temuan'].map((label,i)=>tx([0,144,361][i],81,label,16.1,muted,700)).join('')+
 [a[1],a[2],a[4]].map((v,i)=>g(0,90+32*i,1,R(-4,0,461,29,i===2?sage:pale,6)+tx(6,21,v.minimum+' hari',17.6,ink,750)+
 repeat(7,k=>C(153+k*22,14,7.3,k<v.prioritas?leaf:white,leaf,1.6))+tx(308,21,v.prioritas+'/7',16,ink,700)+tx(374,21,num(v.kasus),18.4,ink,800))).join('')+
 B(0,210,'Dari 0 ke 35 hari, estimasi temuan turun 1,54%.|Kab. Semarang naik dari 0 ke 35 hari, sementara|Kebumen turun dari 89 ke 54 hari. Jadwal baru|mencakup 10 dari 35 kabupaten/kota.',17.4,ink,600))
 out+=R(0,1686,w,75,deep)+t(35,1718,'Jatah 10 hari menjangkau 7 kabupaten prioritas. Apa manfaat tambahan 25 hari?',25,paper)+
 tx(36,1746,'Uji di lapangan dengan membandingkan kehadiran, diagnosis terkonfirmasi, biaya per temuan dan pengobatan tuntas. Dampak aktual belum diukur.',17.5,paper,550)
 out+=B(35,1782,'[1] Kemenkes, Kinerja Ditjen P2 I/2026     [2] BPS, Kasus Penyakit 2025     [3] WHO, Inventori TB Indonesia 2023     [4] BPS, IPM 2025',16,ink,650)+
 tx(35,1804,'[5] SKI & Profil Kesehatan 2023, indeks dan model Niche     [6] WHO, Screening tools §3.1     [7] Portal Data Jateng, BPS dan simulasi tim',16,ink,650)
 const q=f.matriks
 out+=R(1322,1668,154,151,paper,9)+'<a xlink:href="'+f.qr+'">'+g(1336,1672,125/q.length,
 '<path fill="#211922" shape-rendering="crispEdges" d="'+q.map((row,y)=>Array.from(row,(bit,x)=>bit==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('')+'"/>')+
 mid(1398,1810,'Studi WHO [3]',14,deep,800)+'</a>'
 // Gunakan bidang di samping ornamen panitia sebagai latar ilustrasi.
 out+=P('M0 1918Q280 1728 580 1941Q880 1811 1085 1897T1500 1840V2122H0Z','#f4cabc')+
 P('M0 1960Q390 1859 683 1997Q1090 1810 1500 1928V2122H0Z','#e8ac9b')+
 g(248,1818,.78,town())+tree(172,1958,1.32)+tree(227,1958,.91)+tree(509,1956,1.3)+
 L('M0 1972Q530 1919 983 1965T1500 1958',deep,47)+L('M0 1972Q530 1919 983 1965T1500 1958',paper,3,'stroke-dasharray="23 16"')+
 g(1048,1838,1.04,van())+tree(1310,1962,1.18)+tree(994,1955,1.03)+cloud(897,1875,.87)+cloud(530,1874,.7)+
 bmp('sumber/Merah.png',0,0,w,h)
 if(varian) return varian({panel,f,bmp,B,mid,rule,band,w,h,sage,sun,rose,mint,alert,muted})
 const full=svg(w,h,out)
 fs.writeFileSync('lengkap/TB_Catch.svg',full)
 fs.writeFileSync('lengkap/TB_Catch.html','<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TB Catch • Angka Sama, Jalan Berbeda</title><style>@page{size:297mm 420mm;margin:0}body{margin:0;background:#372329}svg{display:block;width:100%;max-width:1500px;height:auto;margin:auto}@media print{svg{width:297mm;height:420mm;max-width:none}}</style>'+full+'</html>')
}
