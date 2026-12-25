// Komponen lepas untuk pustaka Figma (dipakai figma.py). Keluaran: JSON {nama: markup SVG}.
import {A,D,GR,KR,M,N,T,Y,awan,camar,darto,gd,gedung,gir,kapsul,kompas,lambang,lembar,org,paru,pohon,rina,rumah,van} from './cerita.mjs'
import {mini,bocah,ranjang,infus,jendela,ruang,isi} from './pemandangan.mjs'
import fs from 'node:fs'
const TH='#94D6C0',src=fs.readFileSync('poster.mjs','utf8'),blok=src.slice(src.indexOf('const IK={'),src.indexOf('const ikon=')),IK=new Function(blok+';return IK')()
const ikon=(i,c)=>`<g transform="translate(-24 -24) scale(2)" fill="none" stroke="${c===M?'#fff':D}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IK[i]}</g>`
const lencana=(i,c)=>`<rect x="-34" y="-34" width="68" height="68" rx="20" fill="${c}"/>${ikon(i,c)}`
const isiSvg=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'')
console.log(JSON.stringify({
 tokoh_pak_darto_batuk:darto(0),tokoh_pak_darto_senyum:darto(1),tokoh_bu_rina_cemas:rina(0),tokoh_bu_rina_senyum:rina(1),
 tokoh_dokter:mini(0,0,3,{jas:1,baju:T}),tokoh_dokter_berhijab:mini(0,0,3,{jas:1,baju:T,hijab:TH}),tokoh_perawat_bermasker:mini(0,0,3,{baju:'#2E8B7A',masker:1,topi:'#2E8B7A'}),tokoh_pasien_bermasker:mini(0,0,3,{baju:'#C9775A',masker:1}),tokoh_kader:mini(0,0,3,{baju:A,topi:A,kulit:1}),tokoh_anak:bocah(0,0,2,M),orang_ikon:org(0,0,T,3),
 ikon_cocokkan:lencana(1,A),ikon_petakan:lencana(2,A),ikon_cari:lencana(3,M),ikon_kawal:lencana(4,T),ikon_garis_cocokkan:ikon(1,A),ikon_garis_petakan:ikon(2,A),ikon_garis_cari:ikon(3,A),ikon_garis_kawal:ikon(4,A),
 mobil_rontgen:van,rumah_warga:rumah(0,0,3,M,'#F6E3C0'),gedung_puskesmas:gd(0,76,74,'#fff',T,'PUSKESMAS',{palang:1,z:10.5}),gedung_rumah_sakit:gd(0,96,96,'#F1D3CC',M,'RUMAH SAKIT',{palang:1,z:10.5}),gedung_berjendela:gedung(0,22,4,'Puskesmas','',Y),
 ruang_poli_anak:ruang(0,0,'Poli Anak','#F6DDAE','#C98A5E',isi.anak),ruang_penyakit_dalam:ruang(0,0,'Penyakit Dalam','#C6DDDA','#7E9C9A',isi.dalam),ruang_bedah:ruang(0,0,'Bedah','#B4CFD6','#6C8F99',isi.bedah),ruang_poli_tb:ruang(0,0,'Poli TB','#A9DCCB','#4E8C7A',isi.tb,1),ruang_rawat_inap:ruang(0,0,'Rawat Inap','#DCC9E2','#8D7698',isi.inap),ruang_farmasi:ruang(0,0,'Farmasi','#F3D3C5','#B5745C',isi.farmasi),
 ranjang:ranjang(0,0,40,'#C9A0DC'),infus:infus(0,0),jendela_malam:jendela(0,0),lembar_catatan:lembar(0,0,A),pohon:pohon(0,0,2),awan:awan(0,0,1,1),camar:camar(0,0,2,D),kompas:kompas(0,0,2),gir:gir(0,0,14,T),
 paru_100:paru(1,T,'pa'),paru_77:paru(.77,'#A66BD0','pb'),paru_50:paru(.5,M,'pc'),kapsul_18:kapsul(0,0,.18,T),kapsul_82:kapsul(1,0,.82,M),
}))
