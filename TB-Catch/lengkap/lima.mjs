import fs from 'node:fs'
export function rancang(k,{data,team,svg,g,R,C,P,L,tx,t,lines,repeat,tag,dot,lungs,medic,van,tree,cloud,town,scene,map,record,lens,num,dec,ink,hot,deep,pale,sky,leaf,gold,ff,paper,white,panel,f,bmp,B,mid,rule,band,w,h,sage,sun,rose,mint,alert,muted},bingkai){
 const nama=['','01_Sama_Sama_80','02_Atlas_Akses','03_Perjalanan_Pasien','04_Empat_Mobil','05_Dua_Celah'][k]
 const meta='KIS ANAVA #21     /     Tim Niche     /     '+team+'     /     Ketimpangan sosial     /     SDG 3 & 10'
 const FONT=k===2?'Trebuchet MS':k===3?'Georgia':k===4?'Arial':'Segoe UI'
 const H=(x,y,s,n,c=ink,a='start')=>tx(x,y,s,n,c,900,a,FONT,-n*.032)
 const end=(x,y,str,n,c=ink,b=650)=>tx(x,y,str,n,c,b,'end')
 const phone=(x,y,s)=>g(x,y,s,R(0,0,152,310,ink,21)+R(6,12,140,286,paper,15)+bmp('lengkap/layar.png',11,22,130,267)+R(51,5,50,4,sky,2)+R(54,302,44,4,sky,2))
 const line=(x,y,xx,yy,c=deep,sw=2,dash='')=>L('M'+x+' '+y+'L'+xx+' '+yy,c,sw,dash?'stroke-dasharray="'+dash+'"':'')
 const city=(x,y,s,night=false)=>g(x,y,s,repeat(16,i=>{
   const a=24+((i*23+17)%88)
   return R(36*i,125-a,34,a,night?'#264752':'#de816b',2)+repeat(Math.floor(a/18),j=>repeat(3,l=>R(36*i+5+9*l,130-a+17*j,5,9,(i+l+j)%3===0?gold:night?'#4f7480':'#f4aa88',1)))
 }))
 const pin=(x,y,s,b=deep)=>g(x,y,s,P('M0 0C-2 -7 -22 -22 -22 -37A22 22 0 0 1 22 -37C22 -22 4 -6 0 0',b,paper,2.5)+C(0,-36,9,paper))
 const trail=(path,width,col)=>L(path,col,width)+L(path,paper,2,'stroke-dasharray="12 11"')
 const hills=(x,y,s)=>g(x,y,s,P('M0 145Q70 112 108 63T240 58Q301 143 411 64T620 80V150H0Z',leaf)+P('M0 141Q176 61 270 114T620 89V156H0Z',mint))
 function person(x,y,s,hair,dress,scarf=false){
   let skin=scarf?'#cb744b':'#f3ad79'
   return g(x,y,s,P('M0 164L8 120Q16 103 47 99H78Q113 99 119 131L123 164Z',dress,ink,3)+R(47,78,29,37,skin,12)+
   (scarf?P('M12 57Q10 2 55 2Q102 -4 110 53L123 112Q60 139 1 110Z',hair,ink,2):R(15,5,90,75,hair,29))+
   R(24,20,72,79,skin,34)+P('M21 55L26 16Q61 -2 96 23L99 57L86 38Q70 47 43 32L27 55Z',hair)+
   [45,76].map(x=>C(x,60,3.3,ink)+L('M'+(x-5)+' 52q4 -3 10 0',ink,2)).join('')+L('M52 81q8 6 16 0',ink,2.4)+
   (scarf?'':L('M35 104l19 21 7 -13 7 13 17 -21',ink,2.5))+R(77,135,26,16,paper,3)+R(80,139,17,3,leaf,1))
 }
 const wheel=(x,y,r,p,b,c,txt)=>C(x,y,r,'none',b,15)+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="15" pathLength="100" stroke-dasharray="'+p+' 100" transform="rotate(-90 '+x+' '+y+')"/>'+mid(x,y+8,txt,24,ink,850)
 const dim=[[0,0],[398,271],[512,268],[401,276],[477,309],[401,301],[430,302],[465,271],[376,272],[502,271],[460,282],[450,292],[458,280]]
 // Nomor mengikuti lintasan baca tiap opsi, sedangkan kode bukti tetap konsisten.
 let seq=0
 const badge=(n,x=0,y=0,b=deep)=>g(x,y,1,(k===2?P('M15 -1L31 9V26L15 35L-1 26V9Z',b):k===4?R(0,0,34,31,b,4):k===3?P('M0 0H35V33L17 28L0 33Z',b):C(16,16,16,b))+mid(16,22,n,16,white,850))
 const title=(n,s,size=23,c=deep)=>badge(n,0,0,c)+H(43,24,s,size,c)
 function block(id,x,y,width,height,custom=null){
   const n=++seq
   let [W,Y]=dim[id]
   let z=panel[id]
   if(custom){const b=custom(n);[z,W,Y]=b}
   else{
     z=z.replace(/<g transform="translate\(0 (?:25|24|23|22)\) scale\(1\)"><circle.*?<\/text>/, '<g transform="translate(0 24) scale(1)">'+badge(n,0,-24,id>=10?mint:deep))
     if(id===9)z+=phone(354,-7,.91)
     if(id===5)z=z.replace('Apakah IPM tinggi menjamin akses?','IPM tinggi, akses pun merata?')
     if(id===10)z=z.replace('x="214" y="140"','x="214" y="144"')
     if(id===8)z=z.replace('Dua contoh yang perlu diuji','Dua langkah yang perlu diuji')
   }
   const scale=Math.min(width/W,height/Y)
   return '<g id="panel-'+n+'" data-bukti="'+id+'" data-area="'+[x,y,width,height].join(',')+'">'+g(x+(width-W*scale)/2,y+(height-Y*scale)*.25,scale,z)+'</g>'
 }
 function row(ids,y,ht,style=0,over={},weights=null,x=26,limit=1448){
   let o='',ws=weights||ids.map(id=>dim[id][0]+30)
   const gap=style===1?17:0
   ids.forEach((id,j)=>{
     let width=(limit-gap*(ids.length-1))*ws[j]/ws.reduce((a,b)=>a+b)
     if(style===1)o+=R(x,y,width,ht,paper,23,deep,1.8)
     if(style===2)o+=R(x,y,width,ht,j===1?pale:paper)
     if(style===3)o+=R(x+3,y+5,width-4,ht-6,deep,19)+R(x,y,width-4,ht-6,paper,19,deep,1.6)
     if(j&&style===0)o+=line(x,y+9,x,y+ht-10,'#cdb9aa',1.8,'4 7')
     const pad=style===0?11:16
     o+=block(id,x+pad,y+12,width-pad*2,ht-(style===3?33:25),over[id])
     x+=width+gap
   })
   return o
 }
 const separ=(y,q,r,c=deep)=>R(0,y,1500,44,c)+H(35,y+30,q,25.5,white)+end(1463,y+29,r,17.5,white)
 const note='Penemuan dihitung terhadap estimasi kasus. Keberhasilan mengacu pada pasien yang diobati dan dilaporkan. Korelasi Spearman (ρ) tidak menyatakan sebab akibat.'
 const notes=y=>R(0,y,w,34,pale)+mid(750,y+23,note,16.6,ink,650)
 const sizes=[7,7,16,5,1,2]
 const seg=n=>[title(n,'Enam prioritas, 38 provinsi')+B(0,54,'Usulan awal model tim. Cek dengan data lokal. [5]',17)+
 ['Pekerja dan pasien diabetes','Audit klinik swasta','Penemuan aktif','Akses dan pendampingan','Skrining dan pendampingan','Pertahankan dan audit mutu'].map((l,i)=>g((i%2)*229,72+Math.floor(i/2)*67,1,R(0,0,219,59,i%2?sage:pale,12)+H(11,28,String.fromCharCode(65+i),21)+end(204,26,sizes[i]+' provinsi',17,ink,750)+tx(10,49,l,14.3,ink,650))).join(''),452,272]
 const trend=n=>[title(n,'Notifikasi hampir berlipat dua')+
 H(0,72,'860.814',42,alert)+B(198,51,'notifikasi TB|pada 2025 [1]',17.8,ink,700)+
 f.notifikasi.map((a,i)=>{const x=25+i*87,y=200-(a-400000)/5100
 return (i===0?'':line(x-87,200-(f.notifikasi[i-1]-400000)/5100,x,y,leaf,4))+C(x,y,7,deep,white,2)+mid(x,y-14,num(a/1000),17,deep,800)+mid(x,219,2021+i,16,muted)}).join('')+
 B(0,244,'Ribuan laporan. Naik 94,2% sejak 2021, tetapi|hanya 0,5% dari 2024 ke 2025.',17.2,ink,650),401,274]
 const two=n=>[title(n,'Dua cara luput dari catatan')+B(0,54,'Studi inventori nasional 2023 [3]',17)+wheel(57,124,45,14,pale,hot,'14%')+B(125,109,'kasus baru diperkirakan|belum terdiagnosis.',18.5,ink,700)+wheel(57,233,45,15.6,sage,leaf,'15,6%')+B(125,218,'kasus terdeteksi belum|masuk laporan.',18.5,ink,700)+B(0,314,'Penyebut berbeda. Jangan jumlahkan keduanya.',16.9,muted,650),390,320]
 const decision=n=>[title(n,'Jatah minimum mengubah jadwal',22,mint)+B(0,56,'Estimasi temuan untuk tiap jatah hari layanan',17)+
 [1,2,4].map((i,j)=>g(j*150,74,1,R(0,0,141,99,j===2?sage:pale,13)+mid(70,24,data.model[i].minimum+' hari',17)+mid(70,56,num(data.model[i].kasus),29,deep,850)+mid(70,83,data.model[i].prioritas+'/7 prioritas',16.2))).join('')+
 B(0,202,'Skrining terarah, minimum 0 ke 35 hari per daerah|prioritas. Estimasi temuan turun 1,54%. Jatah Kab.|Semarang naik dari 0 ke 35 hari, Kebumen turun|dari 89 ke 54. Mobil menjangkau 10 dari 35 daerah.',17.3,ink,650),447,276]
 const triage=n=>[title(n,'Dua daerah, dua langkah',23,mint)+
 B(0,54,'Penemuan TB 2025 dan dugaan hambatan dari|survei serta proksi laporan 2022–2023. [2,5]',17)+
 g(32,137,.82,record())+H(85,119,'Bengkulu  •  48%',21)+B(85,145,'Cek apakah diagnosis klinik sudah|masuk sistem pelaporan TB (SITB).',17.5)+
 g(32,227,.82,lens())+H(85,209,'Kepulauan Riau  •  50%',21)+B(85,235,'Uji skrining selepas jam kerja.|Apakah lebih banyak pekerja hadir?',17.5),389,266]
 const notifs=n=>[title(n,'Berapa kasus yang tercatat?',23)+B(0,52,'Notifikasi TB Indonesia [1]',18)+
 f.notifikasi.map((a,i)=>g(0,70+i*31,1,tx(0,16,2021+i,16.8,ink,700)+R(61,0,a/3650,20,i===4?deep:leaf,4)+end(403,16,num(a),17.2,ink,750))).join('')+B(0,247,'Naik 94,2% sejak 2021. Pada tahun terakhir,|kenaikannya melambat menjadi 0,5%.',17.4),409,276]
 const sim='Simulasi Jawa Tengah   /   35 kabupaten dan kota   /   2024 [7]'
 const product='Prototipe untuk dinas kesehatan dan petugas lapangan'
 let body=''


 const head='Angka Sama, Jalan Berbeda'
 const base=R(0,0,w,h,paper)
 const top=(col=deep)=>tx(37,32,meta,16,col,750)
 const ask=(y,s)=>separ(y,s,sim,mint)
 const lastRow=(y,ht,style=0,alt=false)=>row([10,11,12],y,ht,style,alt?{12:decision}:{})
 const banner=(y,msg)=>R(0,y,w,69,deep)+g(78,y+4,.46,lungs())+H(129,y+48,'TB Catch',43,paper)+H(368,y+31,msg,26,paper)+tx(370,y+55,product,18,paper,600)+g(1324,y-8,.67,van())
 const atlas=n=>[title(n,'Di mana penemuan TB sudah mencapai 90%?',28)+g(1,51,1.28,map())+
 H(665,85,'2 dari 38',55,deep)+B(666,114,'provinsi pada 2025 [2]|Indonesia mencapai 79%.',19.5,ink,700)+
 ['Banten','Jawa Barat','Papua Pegunungan'].map((d,i)=>tx(666,182+i*29,d,18,ink,650)+end(932,182+i*29,[112,97,41][i]+'%',20,deep,850)).join('')+
 B(666,278,'Angka bisa melampaui 100% karena|pembaginya berupa estimasi kasus.',16.5,muted),942,327]
 const workflow=n=>[title(n,'TB Catch menghubungkan tiga keputusan',28)+end(1215,24,product,18.5,mint,700)+
 trail('M40 104H1155',16,deep)+[0,1,2].map((a)=>g(420*a,0,1,
 C(55,105,46,pale,deep,2.5)+(a===0?g(14,81,.39,van()):a===1?g(55,72,.47,lungs()):g(55,105,.91,record()))+
 R(109,62,287,83,paper,5)+H(121,85,['Pilih lokasi','Tinjau rontgen','Cek tindak lanjut'][a],23)+
 B(121,111,['Dinkes memetakan kebutuhan|dan menyusun jadwal mobil.','Petugas menilai hasil. AI hanya|membantu triase. [6]','Tim menelusuri rujukan, laporan|dan kelanjutan pengobatan.'][a],17.6,ink,650))).join('')+
 B(0,187,'Ubah batas minimum hari layanan di prototipe untuk melihat daerah mana yang memperoleh jadwal.',20,mint,750)+phone(1285,-8,.68),1410,201]
 if(k===1){
   body=base+R(0,0,w,246,deep)+C(1297,158,150,hot)+C(1297,158,119,gold)+cloud(1384,57,.68)+cloud(1092,70,.67)+
   g(1112,43,1.03,medic(true))+g(1301,38,1.07,medic())+
   top(paper)+H(31,165,'80%',145,gold)+H(44,210,'PENEMUAN TB',25,paper)+
   H(391,99,head,51,paper)+H(393,144,'Sulawesi Barat 87%   •   Maluku Utara 75%',30,sky)+
   B(395,181,'Penemuan tuberkulosis di kedua provinsi sama.|Mengapa keberhasilan pengobatannya berbeda?',23,paper,650)+
   R(0,245,w,344,paper)+row([4,5,6],254,325)+notes(585)+
   R(0,619,w,322,pale)+row([1,2,3],624,300,1,{1:trend})+
   banner(937,'Bagaimana tiap daerah bisa memilih langkah pertama?')+
   row([7,8,9],1013,298)+ask(1318,'Jika hanya ada empat mobil rontgen, ke mana dulu?')+lastRow(1369,311)
 }
 if(k===2){
   body=base+R(0,0,w,137,deep)+top(paper)+H(34,93,head,57,paper)+
   tx(37,123,'Menelusuri ketimpangan penemuan tuberkulosis dan akses pengobatan di Indonesia',21,paper,650)+
   city(967,9,.92,true)+pin(1057,91,1,hot)+pin(1405,81,.85,hot)+g(1135,20,.97,van())+
   block(2,36,148,949,288,atlas)+R(1008,137,492,303,'#e8f3ef')+block(1,1038,149,435,279,notifs)+
   separ(440,'Apa yang luput dari peta penemuan TB?','Bukti dari studi inventori dan perbandingan provinsi')+
   row([3,4,5],485,301,0,{3:two},[375,501,435])+notes(787)+
   row([6,7,8],821,293,2,{8:triage})+R(0,1114,w,3,deep)+block(9,43,1126,1421,193,workflow)+
   ask(1327,'Seberapa jauh armada bisa menjangkau warga?')+lastRow(1376,303,0,true)
 }


 if(k===3){
   body=base+R(0,0,w,274,pale)+C(1210,135,118,gold)+hills(867,56,1.05)+g(1043,32,.95,town())+tree(1463,195,1.6)+
   person(867,30,1.17,deep,leaf,true)+person(981,77,.9,ink,hot)+g(1255,14,1.02,medic(true))+g(1112,117,.81,van())+
   top()+H(34,92,head,54)+H(37,145,'“Kalau saya masih bekerja, kapan bisa periksa?”',32,deep)+
   tx(38,180,'Ilustrasi pekerja di Kepulauan Riau. Penemuan tuberkulosis di sana 50% [2].',20,ink,650)+
   separ(213,'Dari jam layanan hingga catatan klinik, apa yang menghalangi pasien?',product)+
   row([8,3,9],266,298,0,{8:triage,9:n=>[panel[9].replace('Dari peta ke pasien','TB Catch di lapangan').replace('>9</text>','>'+n+'</text>')+phone(354,-4,.9),502,271]})+
   separ(571,'Apakah kenaikan laporan nasional berarti akses makin merata?','Indonesia  /  2021–2025',mint)+
   row([1,2,6],618,308,2,{1:notifs})+
   separ(926,'Setelah diagnosis, siapa yang butuh pendampingan?','38 provinsi   /   703 pasangan   /   2025')+
   row([4,5,7],977,306,0,{7:seg})+notes(1287)+
   ask(1327,'Menguji jangkauan empat mobil rontgen')+lastRow(1376,303)
 }
 if(k===4){
   body=base+R(0,0,w,258,deep)+city(739,0,1.34,true)+C(1416,53,23,sun)+
   trail('M726 202H1516',38,ink)+repeat(4,i=>g(756+184*i,104,.78,van()))+
   top(paper)+H(34,110,'4 mobil. 35 daerah.',65,gold)+H(36,154,'Ke mana TB Catch harus berangkat?',34,paper)+
   tx(39,196,head+'   /   Alokasi layanan tuberkulosis',21,paper,650)+
   R(0,229,w,45,gold)+H(35,260,'Uji jadwal sebelum mobil berangkat',26)+end(1462,259,sim,18)+
   lastRow(277,304,0,true)+
   separ(585,'Mengapa jumlah temuan saja belum cukup?','Penemuan dan keberhasilan pengobatan   /   2025')+
   row([4,6,5],634,315,2)+notes(951)+
   row([2,1,3],993,299,0,{1:trend,3:two})+
   banner(1300,'Siapa yang dijangkau, dan apa tindak lanjutnya?')+
   row([9,7,8],1374,303,2,{8:triage})
 }
 if(k===5){
   body=base+R(0,0,w,118,deep)+top(paper)+H(33,97,head,55,paper)+
   end(1461,89,'Dua cara kasus tuberkulosis luput dari catatan',26,sky,800)+
   block(3,0,118,1500,231,n=>[
   R(0,0,750,231,rose)+R(750,0,750,231,sage)+
   person(34,46,1.12,ink,hot)+g(1302,16,1.02,medic(true))+
   badge(n,210,22)+H(258,47,'Belum terdiagnosis',28,alert)+H(205,131,'14%',74,alert)+
   B(395,90,'dari kasus baru diperkirakan|belum terdiagnosis.',19.5,ink,650)+
   H(209,169,'Bisakah pemeriksaan menjangkau warga?',21)+
   H(833,47,'Belum dilaporkan',28,mint)+H(828,131,'15,6%',78,mint)+
   B(1060,90,'dari kasus terdeteksi|belum dilaporkan.',20,ink,650)+
   H(834,169,'Sudahkah catatan klinik masuk sistem?',21)+
   C(750,94,66,paper)+g(750,44,.75,lungs())+R(0,194,w,37,sky)+mid(750,219,'Studi inventori nasional 2023 [3]    •    Kelompok acuannya berbeda, sehingga kedua persentase tidak dapat dijumlahkan.',17,ink,700),1500,231])+
   row([1,2,8],358,292,0,{1:notifs})+
   separ(656,'Jika penemuan sama, apakah hasil pengobatan juga sama?','Data 38 provinsi   /   2025')+
   row([4,5,6],704,310,2)+notes(1015)+
   R(0,1049,w,270,pale)+block(7,36,1062,447,245,seg)+
   R(507,1048,416,272,deep)+H(714,1106,'TB Catch',49,paper,'middle')+
   B(715,1142,'Prototipe untuk dinas kesehatan|dan petugas lapangan',19.5,paper,650,1.23,'middle')+
   g(575,1184,1.11,van())+pin(861,1264,1,gold)+
   block(9,946,1065,507,243)+
   ask(1320,'Empat mobil rontgen untuk menjangkau warga')+lastRow(1372,303,0,true)
 }
 if(seq!==12)throw Error(nama+' • jumlah bagian tidak tepat')
 body+=R(0,1682,w,141,paper)

 const cta=['','Penemuan sama, hasil berbeda. Uji pendampingan setelah diagnosis.','Tujuh kabupaten prioritas terjangkau. Bisakah warga hadir sesuai jadwal?','Bisakah jadwal selepas kerja membantu lebih banyak warga hadir?','Jatah 10 hari menjangkau 7 kabupaten prioritas. Apa manfaat tambahan 25 hari?','Jangkau warga yang perlu diperiksa. Telusuri diagnosis yang belum dilaporkan.'][k]
 body+=R(0,1686,w,75,deep)+t(35,1718,cta,25,paper)+
 tx(36,1746,'Uji di lapangan dengan membandingkan kehadiran, diagnosis terkonfirmasi, biaya per temuan dan pengobatan tuntas. Dampak aktual belum diukur.',17.5,paper,550)
 body+=B(35,1782,'[1] Kemenkes, Kinerja Ditjen P2 I/2026     [2] BPS, Kasus Penyakit 2025     [3] WHO, Inventori TB Indonesia 2023     [4] BPS, IPM 2025',16,ink,650)+
 tx(35,1804,'[5] SKI & Profil Kesehatan 2023, indeks dan model Niche     [6] WHO, Screening tools §3.1     [7] Portal Data Jateng, BPS dan simulasi tim',16,ink,650)
 const q=f.matriks
 body+=R(1322,1668,154,151,paper,9)+'<a xlink:href="'+f.qr+'">'+g(1336,1672,125/q.length,
 '<path fill="#211922" shape-rendering="crispEdges" d="'+q.map((row,y)=>Array.from(row,(bit,x)=>bit==='1'?'M'+x+' '+y+'h1v1h-1z':'').join('')).join('')+'"/>')+
 mid(1398,1810,'Studi WHO [3]',14,deep,800)+'</a>'
 // Gunakan bidang di samping ornamen panitia sebagai latar ilustrasi.
 body+=P('M0 1918Q280 1728 580 1941Q880 1811 1085 1897T1500 1840V2122H0Z',k===2||k===4?sage:'#f4cabc')+
 P('M0 1960Q390 1859 683 1997Q1090 1810 1500 1928V2122H0Z',k===2||k===4?'#98c7b2':'#e8ac9b')+
 g(248,1818,.78,town())+tree(172,1958,1.32)+tree(227,1958,.91)+tree(509,1956,1.3)+
 L('M0 1972Q530 1919 983 1965T1500 1958',deep,47)+L('M0 1972Q530 1919 983 1965T1500 1958',paper,3,'stroke-dasharray="23 16"')+
 g(1048,1838,1.04,van())+tree(1310,1962,1.18)+tree(994,1955,1.03)+cloud(897,1875,.87)+cloud(530,1874,.7)+
 bmp('sumber/'+bingkai+'.png',0,0,w,h)
 const full=svg(w,h,body)
 fs.writeFileSync('lengkap/opsi/'+nama+'.svg',full)
 fs.writeFileSync('lengkap/opsi/'+nama+'.html','<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TB Catch • Angka Sama, Jalan Berbeda</title><style>@page{size:297mm 420mm;margin:0}body{margin:0;background:#372329}svg{display:block;width:100%;max-width:1500px;height:auto;margin:auto}@media print{svg{width:297mm;height:420mm;max-width:none}}</style>'+full+'</html>')
}
