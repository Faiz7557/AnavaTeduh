// TB Catch • ilustrasi, grafik dan komposisi vektor orisinal. Jalankan node poster.mjs
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const data=JSON.parse(fs.readFileSync('data/ringkasan.json'))
const geo=JSON.parse(fs.readFileSync('../prototype-tb/public/data/indo_38_simple.geojson'))
const team=process.env.KIS_TEAM || 'KIS21-NICHE'
const write=(f,t)=>fs.writeFileSync(f,t)
for (let f of ['poster','aset']) fs.mkdirSync(f,{recursive:true})
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const svg=(w,h,b)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'">'+b+'</svg>'
let ink,hot,deep,pale,sky,leaf,gold,ff,ix,paper='#fffdf6',white='#ffffff'
const g=(x,y,s,t)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+t+'</g>'
const R=(x,y,w,h,f,r=0,b='none',sw=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+b+'" stroke-width="'+sw+'"/>'
const C=(x,y,r,c,b='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+w+'"/>'
const P=(d,f,b='none',w=1,a='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+b+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+a+'/>'
const L=(d,c,w=2,attr='')=>P(d,'none',c,w,attr)
const tx=(x,y,s,n,c=ink,w=600,a='start',font='Segoe UI',space=0)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" font-family="'+font+',Arial,sans-serif" font-weight="'+w+'" font-size="'+n+'" letter-spacing="'+space+'" fill="'+c+'">'+esc(s)+'</text>'
const t=(x,y,s,n=26,c=ink,a='start')=>tx(x,y,s,n,c,900,a,ff,-.55)
const lines=(x,y,s,n=18,c=ink,w=500,d=1.28,a='start')=>s.split('|').map((l,i)=>tx(x,y+i*n*d,l,n,c,w,a)).join('')
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const tag=(x,y,w,s,b=deep,c=white,n=15)=>R(x,y,w,29,b,14.5)+tx(x+w/2,y+20,s,n,c,750,'middle')
const dot=(x,y,n,c=deep)=>C(x,y,16,c)+tx(x,y+6,n,17,white,800,'middle')
function lungs(){
 let a=P('M-6 42Q-18 20 -37 38Q-68 63 -69 105Q-70 136 -41 126L-19 119Q-5 114 -5 100Z','#ff8272',ink,2.5)+P('M-57 86Q-52 53 -31 44Q-39 73 -57 86','#ffb09b')+P('M-67 112Q-39 113 -14 78L-9 103Q-8 114 -31 119Q-65 137 -67 112','#d84454')+L('M0 8V49L-26 73L-36 99M-26 73L-49 79M-24 72L-29 59','#fff1d4',5)
 return a+'<g transform="scale(-1 1)">'+a+'</g>'+L('M0 8V47','#fbe2c3',12)+repeat(5,i=>L('M-6 '+(9+8*i)+'h12',hot,2))
}
function van(){
 return R(0,3,155,91,paper,12,ink,4)+P('M150 23H178Q186 23 190 31L212 63V95H150Z',gold,ink,4)+P('M161 32H180L197 57H161Z',leaf,ink,3)+L('M167 37l10 13',white,3)+R(1,71,148,21,hot,2)+R(2,90,215,11,ink,4)+R(206,74,8,9,paper,2)+R(152,14,19,7,hot,3)+R(161,64,12,4,ink,2)+[39,177].map(x=>C(x,98,19,ink)+C(x,98,10,paper)+C(x,98,5,leaf)).join('')+C(37,37,23,deep)+g(37,16,.3,lungs())+tx(67,42,'TB Catch',16,ink,850)+R(67,50,62,3,hot,1)
}
function medic(hijab=false){
 const skin=hijab?'#ca754e':'#edab75',hair='#342334'
 return P('M7 197L13 146Q16 129 46 123L101 120Q136 127 139 151L146 197Z',paper,ink,3)+P('M51 124L92 120L80 197H64Z',leaf)+R(60,93,29,45,skin,12)+
 (hijab?P('M27 72Q20 15 63 9Q110 4 116 56L134 138Q92 155 71 156L15 139Z',deep,ink,3)+P('M20 135L28 74Q44 126 111 137L71 151Z',leaf):
 P('M36 91Q22 54 32 32Q14 15 44 13Q68 -2 94 16Q128 29 114 80L101 97Z',hair))+
 R(37,31,72,85,skin,34)+P(hijab?'M28 64Q22 4 83 16L114 68Q95 51 69 40Q52 51 28 64': 'M32 54L33 24Q86 -1 112 39L110 63L95 43Q68 53 47 40L36 70Z',hijab?deep:hair)+
 [57,89].map(x=>C(x,68,3.8,hair)+L('M'+(x-6)+' 58q6 -3 12 0',hair,2.7)).join('')+
 L('M73 71l-3 10h6','#a04439',2)+P('M60 89Q74 93 87 88Q76 108 60 89',paper)+
 (hijab?C(106,118,5,gold):L('M41 123C15 178 77 189 57 130M45 172L48 191M94 120Q121 125 114 167',ink,4)+C(114,168,10,ink)+C(114,168,5,sky))+
 P('M9 197L7 168L42 188L72 182L92 197',paper,ink,2)+P('M69 193L89 146L146 155L130 198Z',ink)+P('M80 188L94 154L138 161L125 196Z',sky)+C(77,190,9,skin)+L('M97 166l26 4m-29 4l21 4',deep,3)
}
function town(){
 return C(165,77,71,gold)+P('M-10 168Q43 47 98 113Q152 40 218 100Q282 45 332 162Z',leaf)+
 repeat(5,i=>g(10+63*i,85+(i%2)*18,.74,R(0,4,66,78,paper)+P('M-9 6L27 -16H51L76 6Z',hot)+R(10,22,23,21,deep)+R(44,42,16,39,ink)))+
 R(108,51,98,110,paper,2,ink,2)+R(102,46,109,9,deep,2)+L('M159 64v24M147 76h24',hot,8)+R(130,104,53,56,leaf)+L('M156 106v55',paper,4)+R(-8,160,345,8,ink,4)
}
const tree=(x,y,s)=>g(x,y,s,P('M0 0Q-39 -31 0 -78Q37 -38 0 0',leaf)+L('M0 9V-52M0 -22L-11 -35M0 -37L9 -45',ink,3))
const cloud=(x,y,s)=>g(x,y,s,P('M0 0Q2 -18 22 -14C32 -45 70 -29 66 -10Q88 -16 92 0Z',paper))
const scene=(v=0)=>cloud(5,39,.82)+cloud(331,35,.6)+g(39,13,.97,town())+tree(30,175,.92)+tree(352,171,1.15)+tree(382,166,.66)+(v===0?g(113,81,1,van())+g(14,39,.8,medic(true)):v===1?g(93,2,1.46,lungs())+g(205,1,1,medic()):g(32,44,.78,medic())+g(222,11,.97,medic(true))+g(111,100,.83,van()))
function map(){
 const vals=new Map(data.provinsi.map(r=>[r.provinsi.toLowerCase(),r.tc_2025]))
 const cols=[hot,'#efa646','#57a99a',deep]
 const shapes=geo.features.map(s=>{
 let v=vals.get(s.properties.provinsi.toLowerCase())
 if(!v) throw Error(s.properties.provinsi)
 let polys=s.geometry.type==='Polygon'?[s.geometry.coordinates]:s.geometry.coordinates
 return P(polys.map(poly=>poly.map(line=>'M'+line.map(([x,y])=>[(x-94.65)*10,(6.35-y)*10].map(n=>n.toFixed(1)).join(' ')).join('L')+'Z').join('')).join(''),cols[v<60?0:v<75?1:v<90?2:3],paper,.6,'fill-rule="evenodd"')
 }).join('')
 return shapes+['<60%','60–74%','75–89%','≥90%'].map((s,i)=>R(52+i*119,183,21,15,cols[i],3)+tx(80+i*119,197,s,17,ink,700)).join('')
}

const num=n=>Math.round(n).toLocaleString('id-ID')
const dec=(n,k=2)=>n.toFixed(k).replace('.',',')
const [umum,tanpa,sepuluh,dua,adil]=data.model
const drop=dec((1-adil.kasus/tanpa.kasus)*100)
const header=(v)=>{
 const dark=v===3||v===4,bg=dark?deep:sky,f=dark?paper:ink
 let box=R(0,0,1200,193,bg)+P('M0 177Q220 139 570 178T1200 151V211H0Z',pale)
 let a=tag(35,18,183,'KIS ANAVA #21',dark?paper:deep,dark?deep:paper)+tx(234,39,'Tim Niche    /    '+team+'    /    Ketimpangan sosial',16,f,700)
 if(v===2||v===5){
 box+=(v===5?g(77,37,.82,lungs()):g(13,13,.80,medic(true)))+g(898,24,.75,scene(v===5?0:1))
 a=tx(515,36,'KIS ANAVA #21     /     '+team+'     /     Tim Niche     /     Ketimpangan sosial',16,f,700,'middle')+t(515,105,'Angka Sama, Jalan Berbeda',53,f,'middle')+tx(515,143,'TB Catch membantu daerah menentukan langkah penanganan tuberkulosis',19,f,650,'middle')
 }else{
 box+=g(787,0,.94,scene(v===1?0:1))
 a+=t(32,108,'Angka Sama, Jalan Berbeda',v===3?50:53,f)+tx(36,146,'TB Catch membantu daerah menentukan langkah penanganan tuberkulosis',19,f,650)
 }
 return box+a
}
function compare(){
 const [a,b]=[87,75]
 return t(0,27,'Hasil pengobatan terpaut 12 poin',26)+
 tx(0,55,'Penemuan TB sama-sama 80%. Bandingkan keberhasilan pengobatan.',15.7,ink,600)+
 [a,b].map((v,i)=>g(0,74+i*38,1,tx(0,20,i?'Maluku Utara':'Sulawesi Barat',18,ink,650)+R(145,1,320,23,pale,5)+R(145,1,3.2*v,23,i?hot:leaf,5)+t(478,22,v+'%',24))).join('')+
 repeat(19,i=>C(10+i*27.2,165,9,i<5?hot:pale, i<5?hot:ink,1)+(i<5?L('M'+(i*27.2+6)+' 165h8',white,2):''))+
 lines(0,199,'Pada 5 dari 19 pasangan dengan tingkat penemuan sama,|keberhasilan pengobatan terpaut ≥10 poin persentase.',17.5,ink,650)+
 tx(0,245,'Olah BPS 2025 [2] • Kedua indikator memakai penyebut berbeda.',15,ink)
}
function atlas(){
 return t(0,27,'Dari 38 provinsi, hanya 2 mencapai 90%',25)+g(4,36,.95,map())+
 tx(0,247,'Angka penemuan TB 2025 [2]   •   Jawa Barat 97%, Banten 112%*',15,ink,650)
}
function paradox(){
 return t(0,26,'IPM tinggi, penemuan masih rendah',25)+
 tx(0,55,'Indeks Pembangunan Manusia Kepri 80,53, di atas',18)+tx(0,78,'Indonesia (75,90). Bagaimana penemuan TB? [2–3]',18)+
 [['Indonesia',79,deep],['Kepulauan Riau',50,leaf],['Bengkulu',48,hot]].map(([n,v,c],i)=>g(0,96+i*31,1,tx(0,16,n,17,ink,650)+R(149,3,315,16,pale,8)+R(149,3,v*3.15,16,c,8)+t(480,19,v+'%',20))).join('')+
 tx(0,213,'Dua daerah nyaris sama. Perlukah langkah yang sama?',18,deep,750)
}
function fork(){
 return t(0,26,'Dua cara luput dari catatan',26)+tx(0,53,'Studi inventori 2023 [4] • Kedua angka tidak bisa dijumlahkan.',16)+
 [0,1].map(i=>g(i*268,66,1,R(0,0,253,85,i?pale:sky,16)+t(14,37,i?'15,6%':'14%',34)+lines(14,59,i?'kasus terdeteksi|belum dilaporkan':'kasus baru belum|terdiagnosis',16,ink,700,1.15)+g(200,39,.75,i?record():lens()))).join('')+
 lines(0,180,'Keterpencilan lebih erat terkait rendahnya keberhasilan|pengobatan (ρ −0,56) daripada penemuan (ρ −0,19).¹',17,ink,600)+tx(0,224,'¹ Korelasi 38 provinsi, tanpa kesimpulan sebab akibat.',14,ink,600)
}
function lens(){return C(-8,-5,23,paper,ink,6)+L('M9 13L26 32',ink,11)+C(-9,-6,10,hot)+L('M-9 -22v32M-25 -6h32',hot,3)}
function record(){return R(-26,-28,52,65,paper,6,ink,4)+R(-14,-34,28,12,ink,3)+L('M-14 -8h27m-27 11h18m-18 11h12',leaf,4)+C(17,23,17,leaf)+L('M8 23l6 6 12 -13',white,4)}
function routes(v){
 return t(0,26,'Apa yang perlu dicek lebih dulu?',26)+tx(0,53,'Dugaan dari SKI 2023 dan perkiraan laporan berbasis data 2022 [5–6].',15,ink,600)+
 g(44,108,1,record())+t(94,92,'Bengkulu  •  Cocokkan laporan',21,deep)+lines(94,117,'Adakah diagnosis di klinik yang belum masuk|Sistem Informasi Tuberkulosis (SITB)?',17)+
 g(44,199,1,lens())+t(94,180,'Kepulauan Riau  •  Uji jam layanan',21,deep)+lines(94,205,'Jika skrining dibuka seusai jam kerja,|apakah lebih banyak pekerja bisa hadir?',17)+
 tx(0,260,'Dinas kesehatan perlu menguji keduanya dengan data setempat.',16,ink,700)
}
function phone(){
 return R(0,0,126,164,ink,17)+R(6,6,114,152,paper,12)+R(44,9,38,5,ink,3)+tx(63,37,'TB Catch',18,deep,900,'middle')+
 R(14,48,98,40,sky,6)+tx(63,64,'Jadwal',13,ink,700,'middle')+tx(63,81,'35 hari',16,ink,800,'middle')+
 tx(63,108,'7/7 prioritas',14,deep,800,'middle')+repeat(7,i=>C(21+14*i,123,5,leaf))+R(26,136,74,12,deep,6)
}
function workflow(){
 let body=t(0,26,'Dari peta ke pendampingan',26)+tx(0,54,'Dinas kesehatan dan tim lapangan berbagi tugas.',17)+
 L('M20 86V221',leaf,3,'stroke-dasharray="5 7"')
 ;['Petakan hambatan layanan.','Atur sasaran dan rute mobil.','Tinjau rontgen dengan bantuan AI.','Cek laporan dan pantau pengobatan.'].forEach((l,i)=>body+=dot(20,88+i*43,i+1,i<2?deep:leaf)+tx(48,94+i*43,l,17,ink,650))
 return body+(ix===1||ix===4?g(390,51,.83,medic(ix!==2)):g(390,66,1,phone()))+tx(0,260,'AI membantu triase. Keputusan klinis tetap pada tenaga kesehatan.',16,ink,600)
}
function results(){
 return t(0,26,'Siapa yang diajak skrining?',26)+lines(0,55,'Jatah minimum sama, 35 hari per kabupaten prioritas.|Sasaran terarah mencakup kontak serumah dan pasien diabetes.',16.5)+
 [umum,adil].map((s,i)=>g(0,96+i*63,1,tx(0,18,i?'Terarah':'Umum',18,ink,750)+R(96,0,327,22,pale,4)+R(96,0,327*s.kasus/2800,22,i?leaf:hot,4)+t(443,21,num(s.kasus),24)+tx(96,44,'Rp'+dec(s.juta)+' juta per temuan',16,ink,650))).join('')+
 tx(0,238,'Perkiraan temuan TB • Jadwal dioptimalkan di kedua skenario.',16)+
 t(0,276,dec(adil.kasus/umum.kasus)+' kali lipat dengan sasaran terarah',23,deep)
}
function reach(){
 return t(0,26,'Siapa yang terlewat oleh mobil?',26)+tx(0,54,'Sasaran terarah • Maksimum tetap 140 hari per daerah.',17)+
 [tanpa,adil].map((s,i)=>g(0,74+i*47,1,tx(0,21,i?'Min. 35 hari':'Tanpa min.',17,ink,700)+repeat(7,k=>C(145+k*31,15,12,k<s.prioritas?leaf:paper,leaf,2)+(k<s.prioritas?L('M'+(139+k*31)+' 15l4 4 8 -9',white,2.5):''))+tx(363,21,num(s.kasus)+' temuan',19,ink,750))).join('')+
 tx(0,175,'Tiap lingkaran mewakili satu kabupaten prioritas.',15)+
 lines(0,205,'Kabupaten Semarang mendapat 35 hari dari semula nol.|Ketujuh prioritas terjangkau. Estimasi temuan turun '+drop+'%.',17,ink,700)+
 tx(0,272,'Total 10 dari 35 kabupaten/kota mendapat mobil tambahan.',17,deep,700)
}

function band(y,mode){
 if(mode===0) return R(0,y,1200,46,deep)+tx(38,y+30,'860.814 notifikasi TB pada 2025 [1]',20,paper,750)+tx(1160,y+29,'*Cakupan bisa melebihi 100% karena pembaginya estimasi kasus.',17,paper,550,'end')
 if(mode===1) return R(0,y,1200,81,deep)+g(65,y+5,.50,lungs())+t(122,y+53,'TB Catch',39,paper)+tx(326,y+35,'Satu angka belum cukup untuk memilih tindakan.',23,paper,750)+tx(326,y+61,'Prototipe untuk dinas kesehatan dan petugas lapangan',18,paper,550)+g(950,y-9,.76,van())
 return R(0,y,1200,65,deep)+t(36,y+42,'Simulasi Jawa Tengah',28,paper)+tx(405,y+28,'4 mobil rontgen × 220 hari × 150 pemeriksaan per mobil per hari',18,paper,700)+tx(405,y+51,'Biaya pemeriksaan Rp19,2 miliar  •  Data dasar 2024 [7]  •  Hasil model',16,paper,550)
}
function footer(){
 return lines(34,1506,'Periksa siapa yang belum terlayani.|Lalu pantau hingga pengobatan tuntas.',20,deep,800,1.2)+
 lines(627,1496,'[1] Kemenkes, Kinerja P2 I/2026   [2–3] BPS, TB & IPM 2025|[4] WHO, Inventori TB 2023   [5–6] SKI & Profil Kesehatan 2023|[7] Data Jateng 2024, BPS dan simulasi tim Niche',15.5,ink,650,1.27)
}
function branch(i){
 return t(18,40,i?'Kepri • Uji jam layanan':'Bengkulu • Cocokkan laporan',25,deep)+g(454,52,.9,i?lens():record())+
 lines(18,83,i?'Apakah jadwal skrining setelah jam kerja|membantu pekerja datang?':'Adakah diagnosis dari klinik yang belum|masuk Sistem Informasi Tuberkulosis?',18,ink,600)+
 L('M18 128H504',sky,2)+
 tx(18,159,i?'Petugas lapangan':'Dinas kesehatan',20,leaf,800)+
 lines(18,187,i?'Tinjau rontgen dengan bantuan AI untuk triase.|Tenaga kesehatan memutuskan tindak lanjut.':'Petakan hambatan dan tentukan lokasi skrining.|Cocokkan laporan dan pantau pengobatan.',17)+
 tx(18,252,i?'Uji jadwal dengan mencatat kehadiran pekerja.':'Hipotesis dari survei dan proksi 2022–2023 [5–6].',16,ink,700)
}
function miniIpM(){
 return t(0,27,'IPM tinggi, TB belum terjangkau',21)+
 lines(0,59,'IPM Kepri mencapai 80,53. Angka',17)+lines(0,80,'nasional 75,90. Penemuan TB? [2–3]',17)+
 [['Indonesia',79],['Kepri',50],['Bengkulu',48]].map(([l,v],i)=>g(0,98+33*i,1,tx(0,18,l,16)+R(90,5,185,15,pale,3)+R(90,5,v*1.85,15,i===2?hot:leaf,3)+tx(284,19,v+'%',19,ink,800))).join('')+
 lines(0,214,'Kepri dan Bengkulu berdekatan|angkanya. Bagaimana layanannya?',16,ink,700)
}
function miniPair(){
 return t(0,27,'Penemuan 80%, hasil berbeda',22)+tx(0,56,'Keberhasilan pengobatan [2]',17)+
 tx(0,97,'Sulawesi Barat',17)+tx(0,132,'Maluku Utara',17)+t(150,98,'87%',27,leaf)+t(150,133,'75%',27,hot)+
 t(238,113,'Δ 12 poin',21)+repeat(19,i=>C(8+17.7*i,157,6.5,i<5?hot:pale,ink,1))+
 lines(0,188,'5 dari 19 pasangan dengan penemuan|sama terpaut ≥10 poin persentase.|Penyebut kedua indikator berbeda.',16,ink,650,1.36)
}
function miniFork(){
 return t(0,27,'Dua celah dalam catatan',22)+tx(0,57,'Studi inventori 2023 [4]',17)+
 t(0,100,'14%',25,deep)+lines(99,88,'kasus baru belum|terdiagnosis',16)+
 t(0,155,'15,6%',25,deep)+lines(99,142,'kasus terdeteksi belum|dilaporkan',16)+
 lines(0,191,'Keterpencilan lebih terkait keberhasilan|pengobatan (ρ −0,56) dibanding penemuan|TB (ρ −0,19). Korelasi 38 provinsi.',15.5,ink,600,1.35)
}
function panels(b){
 const [a,m,p,f,r,w,s,h]=b
 const pair=(y,l,r)=>g(43,y,1,l)+g(633,y,1,r)
 const rule=y=>L('M36 '+y+'H1164',deep,1.5)
 let base=R(0,0,1200,1697,pale)+header(ix)
 const frame=(x,y,w,h,c=paper,r=24)=>R(x,y,w,h,c,r,deep,1.8)
 if(ix===1){
  base+=R(0,184,1200,1299,paper)+L('M600 187Q568 320 600 456T600 751Q574 920 602 1110Q571 1310 600 1482',sky,21)+L('M600 187Q568 320 600 456T600 751Q574 920 602 1110Q571 1310 600 1482',paper,3,'stroke-dasharray="10 9"')+dot(589,234,1)+dot(612,548,2)+dot(592,876,3)+dot(585,1230,4)+
  pair(198,a,m)+band(461,0)+pair(517,p,f)+band(756,1)+pair(847,r,w)+band(1124,2)+pair(1194,s,h)
 }else if(ix===2){
  base+=R(0,180,1200,231,paper)+
 g(32,183,.99,map())+t(645,247,'2 dari 38',63,deep)+t(645,283,'provinsi mencapai 90% atau lebih',26)+
 lines(645,318,'Angka penemuan TB tahun 2025 [2]|Jawa Barat 97% dan Banten 112%*',19,ink,650)+
 L('M645 367H1135',deep,2)+tx(645,394,'Di tempat lain, angka yang sama bisa berbeda makna.',18,ink,700)+
 frame(18,422,379,265)+frame(410,422,379,265)+frame(802,422,379,265)+
 g(35,434,1,miniIpM())+g(426,434,1,miniPair())+g(819,434,1,miniFork())+
  R(0,704,1200,46,deep)+tx(600,733,'860.814 notifikasi TB pada 2025 [1]      /      *Cakupan dapat melampaui 100% karena pembaginya berupa estimasi.',17,paper,700,'middle')+
  R(0,750,1200,728,sky)+g(62,755,.46,lungs())+t(122,804,'TB Catch',40)+tx(333,802,'Prototipe untuk menguji langkah pertama di tiap daerah',22,ink,700)+g(988,745,.67,van())+
  frame(21,828,1156,290)+pair(840,w,r)+band(1130,2)+frame(21,1206,1156,286)+pair(1208,h,s)
 }else if(ix===3){
  base+=R(0,184,1200,1292,paper)+P('M0 185H590L560 743H0Z',pale)+pair(198,a,m)+band(462,0)+pair(520,f,p)+
  R(0,754,1200,724,deep)+L('M600 750V768Q600 779 575 779H355Q300 779 300 832M600 767Q600 779 625 779H845Q900 779 900 832',sky,4)+R(343,755,514,72,deep,8)+t(600,789,'TB Catch',36,paper,'middle')+tx(600,814,'Prototipe pendampingan pasien',18,paper,650,'middle')+
  frame(21,832,565,292)+frame(611,832,566,292)+pair(846,branch(0),branch(1))+band(1126,2)+frame(21,1197,565,299)+frame(611,1197,566,299)+pair(1204,s,h)
 }else if(ix===4){
  base+=R(0,177,1200,1294,paper)+R(0,176,600,1302,pale)+R(600,176,600,1302,deep)+
  t(42,230,'Membaca ketimpangan',32)+g(43,256,1,a)+L('M42 521H550',ink,1.5)+g(43,538,1,m)+
  lines(43,814,'*Penyebut estimasi memungkinkan cakupan di atas 100%.|Pada 2025, Indonesia mencatat 860.814 notifikasi TB [1].',16,ink,650)+
  g(43,859,1,p)+L('M42 1101H550',ink,1.5)+g(43,1125,1,f)+g(172,1355,.59,scene(0))+
  t(636,229,'TB Catch',37,paper)+tx(835,226,'Prototipe perencanaan layanan',18,paper,650)+
  frame(615,250,566,582)+g(635,263,1,r)+g(635,548,1,w)+
  t(637,873,'Simulasi Jawa Tengah [7]',26,paper)+lines(637,899,'4 mobil × 220 hari × 150 pemeriksaan per mobil per hari|Biaya pemeriksaan Rp19,2 miliar • Data dasar 2024',17,paper,600)+
  frame(615,937,566,532)+g(668,944,.91,s)+g(668,1206,.91,h)
 }else{
  base+=R(0,179,1200,1298,paper)+
  R(0,176,1200,275,deep)+g(46,222,1.12,medic(false))+g(990,218,1.14,medic(true))+
  t(222,317,'80%',93,paper)+lines(226,360,'Penemuan TB di|dua provinsi [2]',23,paper,700)+
  g(466,187,1,a.replaceAll(ink,paper).replaceAll(pale,'#c8e3dc').replaceAll(leaf,'#70c7b2').replaceAll(hot,'#ff877d'))+
  R(0,450,1200,264,paper)+g(38,460,.98,m)+g(630,465,1,p)+
  R(0,723,1200,45,deep)+tx(600,752,'860.814 notifikasi TB pada 2025 [1]    /    *Cakupan bisa melampaui 100% karena pembaginya berupa estimasi.',18,paper,650,'middle')+
  R(0,768,1200,340,pale)+g(42,783,1,f)+g(30,1015,.65,van())+t(198,1066,'TB Catch',36)+tx(388,1064,'Prototipe',20,deep,700)+
  g(630,790,1,r)+tx(630,1083,'AI membantu triase. Petugas klinis menilai hasilnya.',17,ink,650)+
  R(0,1108,1200,44,leaf)+tx(600,1137,'Petakan hambatan    →    Atur kunjungan    →    Tinjau rontgen    →    Cek laporan dan pantau pengobatan',19,paper,700,'middle')+
  band(1152,2)+g(45,1221,.93,h)+g(641,1221,.93,s)
 }
 return R(0,0,1200,1697,pale)+'<g transform="scale(1 .925)">'+base+'</g>'+R(0,1388,1200,62,paper)+g(0,-95,1,footer())
}
const names=['01_Rute_Layanan','02_Atlas_Nusantara','03_Dua_Jalur','04_Buku_Lapangan','05_Di_Balik_80']
const html=(n,body)=>'<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TB Catch · '+n+'</title><style>@page{size:A3 portrait;margin:0}html,body{margin:0}body{background:#402633}svg{display:block;width:100%;height:auto;margin:auto;max-width:1200px}@media print{svg{max-width:none;width:297mm;height:420mm}}</style>'+body+'</html>'
const palettes=[
 ['#411c2b','#d54950','#71243b','#fae8df','#ffc3b8','#11675f','#ffc150','Segoe UI','Merah'],
 ['#153443','#bd394d','#19495d','#cbe4df','#fae7cd','#146e62','#ffc55a','Trebuchet MS','Biru'],
 ['#322438','#c13b48','#502137','#f7dfcb','#f4b4a8','#11645e','#ffc059','Georgia','Merah'],
 ['#143837','#c6443c','#124b49','#e0f0e5','#f5c6ad','#12655a','#ffbd52','Segoe UI','Hijau'],
 ['#422239','#cf3744','#672242','#fce7d5','#ffd590','#0b625b','#ffc446','Segoe UI','Orange']]
if(process.argv.includes('--lima')){
 const {buat}=await import('./lengkap/karya.mjs')
 const {rancang}=await import('./lengkap/lima.mjs')
 fs.mkdirSync('lengkap/opsi',{recursive:true})
 for(const [i,arr] of palettes.entries()){
  ;[ink,hot,deep,pale,sky,leaf,gold,ff]=arr
  ff='Segoe UI'
  const kit={data,team,svg,g,R,C,P,L,tx,t,lines,repeat,tag,dot,lungs,medic,van,tree,cloud,town,scene,map,record,lens,num,dec,ink,hot,deep,pale,sky,leaf,gold,ff,paper,white}
  buat(kit,bagian=>rancang(i+1,{...kit,...bagian},arr[8]))
 }
}else if(process.argv.includes('--lengkap')){
 ;[ink,hot,deep,pale,sky,leaf,gold,ff]=palettes[0]
 const {buat}=await import('./lengkap/karya.mjs')
 buat({data,team,svg,g,R,C,P,L,tx,t,lines,repeat,tag,dot,lungs,medic,van,tree,cloud,town,scene,map,record,lens,num,dec,ink,hot,deep,pale,sky,leaf,gold,ff,paper,white})
}else for(const [i,arr] of palettes.entries()){
 ix=i+1
 ;[ink,hot,deep,pale,sky,leaf,gold,ff]=arr
 let art=[compare(),atlas(),paradox(),fork(),routes(),workflow(),results(),reach()]
 if(i===0){
  art.forEach((a,k)=>write('aset/G'+(k+1)+'.svg',svg(572,300,R(0,0,572,300,paper)+g(17,10,1,a))))
  write('aset/Tim.svg',svg(425,216,g(6,5,1,scene(2))))
  write('aset/Mobil.svg',svg(230,130,g(5,5,1,van())))
 }
 const frame=fs.readFileSync('sumber/'+arr[8]+'.png').toString('base64')
 const body=svg(1200,1697,panels(art)+'<image width="1200" height="1697" x="0" y="0" xlink:href="data:image/png;base64,'+frame+'"/>')
 write('poster/'+names[i]+'.svg',body)
 write('poster/'+names[i]+'.html',html(names[i],body))
}
