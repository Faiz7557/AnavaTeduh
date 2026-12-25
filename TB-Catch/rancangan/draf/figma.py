"""Ubah poster (HTML) menjadi SVG murni yang bisa diedit di Figma. Jalankan: python -X utf8 draf/figma.py, lalu npx svgo (lihat README di folder keluaran).
Teks tetap teks, tiap bagian menjadi grup bernama, dan elemen yang tidak didukung impor Figma (foreignObject, pattern, CSS) diubah menjadi bentuk biasa."""
import base64,json,re,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent; O=D.parent.parent/'paket_lengkap/02_aset_figma'
JS=r"""
(()=>{
const F=v=>+(+v).toFixed(2),esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
let uid=0,defs=[];
const kv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
// warna CSS apa pun -> [hex, opasitas]
const warna=c=>{if(!c||c==='none')return['none',1];kv.canvas.width=kv.canvas.height=1;let m=c.match(/^rgba?\(([^)]+)\)$/);if(!m&&/^#[0-9a-f]{8}$/i.test(c))return[c.slice(0,7),F(parseInt(c.slice(7),16)/255)];if(!m&&/^#[0-9a-f]{4}$/i.test(c))return['#'+[1,2,3].map(i=>c[i]+c[i]).join(''),F(parseInt(c[4]+c[4],16)/255)];if(!m)return[c,1];const v=m[1].split(/[ ,\/]+/).map(Number);return['#'+v.slice(0,3).map(x=>Math.round(x).toString(16).padStart(2,'0')).join(''),v[3]===undefined?1:F(v[3])]};
const isi=(c,k='fill')=>{const[a,o]=warna(c);return ` ${k}="${a}"`+(o<1?` ${k}-opacity="${o}"`:'')};
const pisah=s=>{const h=[];let d=0,a='';for(const c of s){if(c==='(')d++;if(c===')')d--;if(c===','&&!d){h.push(a.trim());a=''}else a+=c}h.push(a.trim());return h};
const kotak=(x,y,w,h,r,at)=>{const[a,b,c,d]=r.map(v=>Math.min(v,w/2,h/2));if(a===b&&b===c&&c===d)return `<rect x="${F(x)}" y="${F(y)}" width="${F(w)}" height="${F(h)}"${a?` rx="${F(a)}"`:''}${at}/>`;return `<path d="M${F(x+a)} ${F(y)}H${F(x+w-b)}${b?`Q${F(x+w)} ${F(y)} ${F(x+w)} ${F(y+b)}`:''}V${F(y+h-c)}${c?`Q${F(x+w)} ${F(y+h)} ${F(x+w-c)} ${F(y+h)}`:''}H${F(x+d)}${d?`Q${F(x)} ${F(y+h)} ${F(x)} ${F(y+h-d)}`:''}V${F(y+a)}${a?`Q${F(x)} ${F(y)} ${F(x+a)} ${F(y)}`:''}Z"${at}/>`};
const jejari=(cs,w,h)=>['TopLeft','TopRight','BottomRight','BottomLeft'].map(k=>{const v=cs['border'+k+'Radius'].split(' ')[0];return v.endsWith('%')?parseFloat(v)/100*Math.min(w,h):parseFloat(v)});
const henti=(P,L)=>{const s=P.map(p=>{const m=p.match(/^(rgba?\([^)]*\)|#\w+|\w+)\s*(.*)$/),q=m[2].split(' ').filter(Boolean).map(v=>v.endsWith('%')?parseFloat(v)/100:parseFloat(v)/L);return{c:m[1]==='transparent'?'rgba(0,0,0,0)':m[1],q}}).flatMap(o=>o.q.length>1?o.q.map(v=>({c:o.c,p:v})):[{c:o.c,p:o.q[0]}]);if(s[0].p===undefined)s[0].p=0;if(s.at(-1).p===undefined)s.at(-1).p=1;for(let i=1;i<s.length;i++)if(s[i].p===undefined){let j=i;while(s[j].p===undefined)j++;for(let k=i;k<j;k++)s[k].p=s[i-1].p+(s[j].p-s[i-1].p)*(k-i+1)/(j-i+1)}return s};
const stops=s=>s.map(o=>{const[c,a]=warna(o.c);return `<stop offset="${F(o.p)}" stop-color="${c}"${a<1?` stop-opacity="${a}"`:''}/>`}).join('');
const sudut=P=>{if(/deg$/.test(P[0]))return parseFloat(P.shift());if(/^to /.test(P[0]))return{'to right':90,'to left':270,'to top':0,'to bottom':180}[P.shift()];return 180};
function latar(img,x,y,w,h,r){ // satu lapis background-image
 let m=img.match(/^(repeating-linear|linear|radial)-gradient\((.*)\)$/s);if(!m)return'';const P=pisah(m[2]),id='gr'+(++uid);
 if(m[1]==='radial'){let g='';if(!/^(rgb|#)/.test(P[0]))g=P.shift();const at=(g.match(/at ([\d.]+)% ([\d.]+)%/)||[0,50,50]).slice(1).map(v=>v/100),cx=x+w*at[0],cy=y+h*at[1];if(/1\.3px/.test(img))return'';
  let R=/closest-side/.test(g)?[w/2,h/2]:[Math.hypot(Math.max(at[0],1-at[0])*w,Math.max(at[1],1-at[1])*h)];if(R.length<2)R=[R[0],R[0]];
  defs.push(`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${F(cx)} ${F(cy)}) scale(${F(R[0])} ${F(R[1])})">${stops(henti(P,R[0]))}</radialGradient>`);return kotak(x,y,w,h,r,` fill="url(#${id})"`)}
 const a=sudut(P)*Math.PI/180,L=Math.abs(w*Math.sin(a))+Math.abs(h*Math.cos(a)),cx=x+w/2,cy=y+h/2,dx=Math.sin(a),dy=-Math.cos(a);
 if(m[1]==='linear'){defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${F(cx-dx*L/2)}" y1="${F(cy-dy*L/2)}" x2="${F(cx+dx*L/2)}" y2="${F(cy+dy*L/2)}">${stops(henti(P,L))}</linearGradient>`);return kotak(x,y,w,h,r,` fill="url(#${id})"`)}
 // garis berulang -> satu jalur gabungan per warna
 const s=henti(P,1),T=s.at(-1).p,N=Math.ceil(L/T),px=-dy,py=dx,W=Math.hypot(w,h);let o='';
 for(let i=0;i<s.length;i+=2){const[c,q]=warna(s[i].c);if(!q)continue;let d='';for(let k=0;k<N;k++){const p0=k*T+s[i].p-L/2,p1=k*T+s[i+1].p-L/2;
   // batasi garis miring di antara tepi atas dan bawah pita
   const X=(p,yy)=>cx+(p-(yy-cy)*dy)/dx;d+=`M${F(X(p0,y))} ${F(y)}L${F(X(p1,y))} ${F(y)}L${F(X(p1,y+h))} ${F(y+h)}L${F(X(p0,y+h))} ${F(y+h)}Z`}o+=`<path d="${d}" fill="${c}"${q<1?` fill-opacity="${q}"`:''}/>`}
 return potong(o,kotak(x,y,w,h,r,''))}
const potong=(b,bentuk)=>{const id='cp'+(++uid);defs.push(`<clipPath id="${id}">${bentuk}</clipPath>`);return `<g clip-path="url(#${id})">${b}</g>`};
// ---- SVG sebaris: koordinat dibakar lewat matriks, id dibuat unik, pattern dijadikan garis
const nomorSvg=new Map();
function svgInline(el,nama){
 const c=el.cloneNode(true),n=nomorSvg.get(el)??nomorSvg.set(el,nomorSvg.size+1).get(el),A=[el,...el.querySelectorAll('*')],B=[c,...c.querySelectorAll('*')],pola=[];
 const alih=v=>v.replace(/url\(#([^)]+)\)/g,(_,id)=>{const t=document.getElementById(id),s=t.closest('svg');if(!nomorSvg.has(s))nomorSvg.set(s,nomorSvg.size+1);const baru=`${id}-${nomorSvg.get(s)}`;if(s!==el)luar.set(baru,t);return `url(#${baru})`}),luar=new Map();
 B.forEach((e,i)=>{if(!i)return;const a=A[i];
  if(e.tagName==='text'){const an=getComputedStyle(a).textAnchor,cs=getComputedStyle(a);if(a.getNumberOfChars()){const p=a.getStartPositionOfChar(0);e.setAttribute('x',F(p.x));e.setAttribute('y',F(p.y))}e.removeAttribute('text-anchor');e.setAttribute('font-family',keluarga(cs));e.setAttribute('font-weight',cs.fontWeight);e.setAttribute('font-size',F(parseFloat(cs.fontSize)));e.setAttribute('xml:space','preserve')}
  if(e.tagName==='g'&&e.getAttribute('filter'))e.removeAttribute('filter');
  for(const k of ['fill','stroke','stop-color']){const v=e.getAttribute(k);if(v&&/^#([0-9a-f]{8}|[0-9a-f]{4})$/i.test(v)){const[h,o]=warna(v);e.setAttribute(k,h);const ko=k==='stop-color'?'stop-opacity':k+'-opacity';e.setAttribute(ko,F(o*(e.getAttribute(ko)||1)))}}
  const f=e.getAttribute('fill')||'',m=f.match(/^url\(#([^)]+)\)$/),t=m&&document.getElementById(m[1]);if(t&&t.tagName==='pattern')pola.push([e,a,t]);
  for(const t of [...e.attributes])if(/url\(#/.test(t.value))e.setAttribute(t.name,alih(t.value))});
 for(const[e,a,t]of pola){const b=a.getBBox(),T=+t.getAttribute('width'),ph=t.querySelector('path'),silang=/H/.test(ph.getAttribute('d')),R=Math.hypot(b.width,b.height)/2+T,cx=b.x+b.width/2,cy=b.y+b.height/2;
  // pattern diputar 45 derajat: garis x'=kT (dan y'=kT) lewat titik asal
  const q=Math.SQRT1_2,ux=(cx+cy)*q,uy=(cy-cx)*q,P=(x,y)=>`${F((x-y)*q)} ${F((x+y)*q)}`;let d='';
  for(let k=Math.ceil((ux-R)/T);k*T<ux+R;k++)d+=`M${P(k*T,uy-R)}L${P(k*T,uy+R)}`;if(silang)for(let k=Math.ceil((uy-R)/T);k*T<uy+R;k++)d+=`M${P(ux-R,k*T)}L${P(ux+R,k*T)}`;
  const id='pl'+(++uid),bentuk=e.cloneNode();for(const k of ['fill','stroke','stroke-width','opacity','stroke-linejoin','id'])bentuk.removeAttribute(k);if(bentuk.getAttribute('fill-rule'))bentuk.setAttribute('clip-rule',bentuk.getAttribute('fill-rule'));
  const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.innerHTML=`<clipPath id="${id}">${bentuk.outerHTML}</clipPath><g clip-path="url(#${id})"><path d="${d}" stroke="${ph.getAttribute('stroke')}" stroke-width="${F(ph.getAttribute('stroke-width')/2)}" fill="none" opacity="${ph.getAttribute('opacity')||1}"/></g>`;
  e.before(...w.childNodes);e.setAttribute('fill','none')}
 c.querySelectorAll('pattern,filter').forEach(e=>e.remove());c.querySelectorAll('[id]').forEach(e=>{if(!/^pl\d/.test(e.id)){const asli=document.getElementById(e.id);if(asli&&asli.closest('svg')!==el&&!el.contains(asli))e.remove();else e.id=`${e.id}-${n}`}});c.querySelectorAll('defs').forEach(e=>e.children.length||e.remove());
 for(const[id,t]of luar)if(t.tagName!=='pattern'){const z=t.cloneNode(true);z.id=id;defs.push(z.outerHTML)}
 const g=c.innerHTML.replace(/ xmlns="[^"]*"/g,''),M=el.getScreenCTM(),r=el.getBoundingClientRect(),mt=[M.a,M.b,M.c,M.d,M.e,M.f].map((v,i)=>+v.toFixed(i<4?4:2)).join(' ');
 const ak=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'].filter(k=>el.hasAttribute(k)).map(k=>` ${k}="${el.getAttribute(k)}"`).join(''),b=`<g transform="matrix(${mt})"${ak}>${g}</g>`;
 const o=getComputedStyle(el).overflow==='visible'?b:potong(b,kotak(r.x,r.y,r.width,r.height,[0,0,0,0],''));return `<g id="${esc(nama||'Gambar')}">${o}</g>`}
const keluarga=cs=>/Outfit/.test(cs.fontFamily.split(',')[0])?'Outfit':'Plus Jakarta Sans';
// ---- teks HTML: satu <text> per baris, gaya berbeda menjadi tspan
function teks(blok){
 const W=document.createTreeWalker(blok,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.data.trim()||/ /.test(t.data)?(milik(t)===blok?1:2):2}),S=[];let t;
 while(t=W.nextNode()){const cs=getComputedStyle(t.parentElement),R=document.createRange();let cur=null;
  for(let i=0;i<t.data.length;i++){R.setStart(t,i);R.setEnd(t,i+1);const q=R.getClientRects();const r=q[q.length-1];if(!r||!r.width)continue;if(cur&&Math.abs(cur.top-r.top)<2){if(cur.xi===undefined&&t.data[i].trim())cur.xi=r.left;cur.s+=t.data[i];cur.x1=r.right}else{cur={s:t.data[i],x:r.left,x1:r.right,top:r.top,h:r.height,cs,xi:t.data[i].trim()?r.left:undefined};S.push(cur)}}}
 for(const s of S){kv.font=`${s.cs.fontWeight} ${s.cs.fontSize} ${s.cs.fontFamily}`;const m=kv.measureText('x');s.y=s.top+(s.h-m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2+m.fontBoundingBoxAscent;s.s=s.s.replace(/[\n\t]/g,' ')}
 const L=[];for(const s of S){const l=L.at(-1),p=l&&l.at(-1);if(p&&Math.abs(p.y-s.y)<1.2&&Math.abs(p.x1-s.x)<.7)l.push(s);else L.push([s])}
 const gaya=s=>`font-family="${keluarga(s.cs)}" font-size="${F(parseFloat(s.cs.fontSize))}" font-weight="${s.cs.fontWeight}"${isi(s.cs.color)}${parseFloat(s.cs.letterSpacing)?` letter-spacing="${F(parseFloat(s.cs.letterSpacing))}"`:''}`;
 return L.map(l=>{while(l.length&&!l[0].s.trim())l.shift();if(!l.length)return'';if(l[0].s.startsWith(' ')){l[0].x=l[0].xi??l[0].x;l[0].s=l[0].s.trimStart()}l.at(-1).s=l.at(-1).s.trimEnd();const a=l[0],isiT=l.length<2?esc(a.s):l.map((s,i)=>i?`<tspan ${gaya(s)}>${esc(s.s)}</tspan>`:`<tspan>${esc(s.s)}</tspan>`).join('');return `<text xml:space="preserve" x="${F(a.x)}" y="${F(a.y)}" ${gaya(a)}>${isiT}</text>`}).join('')}
const inline=e=>/^inline$/.test(getComputedStyle(e).display);
const milik=t=>{let p=t.parentElement;while(p&&inline(p))p=p.parentElement;return p};
const judul=e=>{const t=(e.querySelector('h3,b')?.textContent||e.textContent||'').trim().replace(/\s+/g,' ').slice(0,60);return t};
function elemen(el,nama){
 if(el.tagName==='svg')return svgInline(el,nama);if(['STYLE','SCRIPT'].includes(el.tagName))return'';
 if(el.dataset.gambar){const r=el.getBoundingClientRect(),p=+el.dataset.lebih||0;return `<image id="${esc(nama||el.dataset.nama)}" x="${F(r.x-p)}" y="${F(r.y-p)}" width="${F(r.width+2*p)}" height="${F(r.height+2*p)}" href="${el.dataset.gambar}"/>`}
 const cs=getComputedStyle(el),r=el.getBoundingClientRect(),{x,y,width:w,height:h}=r;let o='';if(cs.visibility==='hidden'||cs.display==='none')return'';
 const J=jejari(cs,w,h);
 if(!inline(el)||/^(MARK|I|SPAN)$/.test(el.tagName)){
  for(const s of cs.boxShadow==='none'?[]:pisah(cs.boxShadow).reverse()){const m=s.match(/^(rgba?\([^)]*\)|#\w+) (-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px (-?[\d.]+)px( inset)?$/);if(!m)continue;const[,c,dx,dy,bl,sp]=m.map((v,i)=>i>1&&i<6?+v:v);
   if(m[6]){o+='';continue}if(!bl&&sp){o+=kotak(x-sp/2,y-sp/2,w+sp,h+sp,J.map(v=>v&&v+sp/2),` fill="none" stroke-width="${sp}"${isi(c,'stroke')}`)}else if(!bl||bl<=5)o+=kotak(x+dx,y+dy,w,h,J,isi(c))}
  if(warna(cs.backgroundColor)[1]>0&&cs.backgroundColor!=='rgba(0, 0, 0, 0)')o+=kotak(x,y,w,h,J,isi(cs.backgroundColor));
  if(cs.backgroundImage!=='none')for(const b of pisah(cs.backgroundImage).reverse())o+=latar(b,x,y,w,h,J);
  for(const s of cs.boxShadow==='none'?[]:pisah(cs.boxShadow)){const m=s.match(/^(rgba?\([^)]*\)) 0px 0px 0px ([\d.]+)px inset$/);if(m)o+=kotak(x+m[2]/2,y+m[2]/2,w-m[2],h-m[2],J.map(v=>Math.max(0,v-m[2]/2)),` fill="none" stroke-width="${m[2]}"${isi(m[1],'stroke')}`)}
  const B=['Top','Right','Bottom','Left'].map(k=>cs[`border${k}Style`]==='none'?0:parseFloat(cs[`border${k}Width`])),C=['Top','Right','Bottom','Left'].map(k=>cs[`border${k}Color`]);
  if(B.every(v=>v&&v===B[0]))o+=kotak(x+B[0]/2,y+B[0]/2,w-B[0],h-B[0],J.map(v=>Math.max(0,v-B[0]/2)),` fill="none" stroke-width="${B[0]}"${isi(C[0],'stroke')}`);
  else if(B.some(v=>v)){const k=B.filter(v=>v).length;
   if(k===3&&!B[0]){const b=B[1]/2,q=J[2]-b;o+=`<path d="M${F(x+b)} ${F(y)}V${F(y+h-b-q)}Q${F(x+b)} ${F(y+h-b)} ${F(x+b+q)} ${F(y+h-b)}H${F(x+w-b-q)}Q${F(x+w-b)} ${F(y+h-b)} ${F(x+w-b)} ${F(y+h-b-q)}V${F(y)}" fill="none" stroke-width="${B[1]}"${isi(C[1],'stroke')}/>`}
   else if(cs.borderTopStyle==='dotted'||cs.borderTopStyle==='dashed')o+=`<path d="M${F(x)} ${F(y+B[0]/2)}H${F(x+w)}" stroke-width="${B[0]}" stroke-dasharray="${B[0]} ${B[0]}"${isi(C[0],'stroke')}/>`;
   else{let g='';if(B[3])g+=kotak(x,y,B[3],h,[0,0,0,0],isi(C[3]));if(B[1])g+=kotak(x+w-B[1],y,B[1],h,[0,0,0,0],isi(C[1]));if(B[0])g+=kotak(x,y,w,B[0],[0,0,0,0],isi(C[0]));o+=J.some(v=>v)?potong(g,kotak(x,y,w,h,J,'')):g}}}
 if(inline(el)&&!['MARK'].includes(el.tagName)&&!o){}
 // urutan gambar CSS: anak biasa, lalu anak berposisi menurut z-index; teks blok di atas latarnya
 let anak='';const K=[...el.children].map((e,i)=>{const c=getComputedStyle(e),p=c.position!=='static';return{e,i,z:p?(parseInt(c.zIndex)||0)+.5:0}}).sort((a,b)=>a.z-b.z||a.i-b.i);
 for(const{e}of K)anak+=elemen(e);
 let tk='';if(!inline(el))tk=teks(el);
 let dalam=anak+tk;if(cs.overflow==='hidden'&&dalam&&el.tagName!=='BODY'&&el.scrollHeight>el.clientHeight+1|| (cs.overflow==='hidden'&&el.matches('.box,.fit')&&el.querySelector('svg')))dalam=potong(dalam,kotak(x,y,w,h,J,''));
 o+=dalam;if(!o)return'';if(cs.opacity<1)o=`<g opacity="${cs.opacity}">${o}</g>`;return nama?`<g id="${esc(nama)}">${o}</g>`:o}
const dokumen=(b,x,y,w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${F(w)}" height="${F(h)}" viewBox="${F(x)} ${F(y)} ${F(w)} ${F(h)}"><defs>${defs.join('')}</defs>${b}</svg>`;
window.EK={reset(){defs=[]},elemen,svgInline,dokumen,judul,F,pseudo(){const S=[];for(const e of document.querySelectorAll('.pita,.pita b'))for(const p of['::before','::after']){const c=getComputedStyle(e,p);if(c.content==='none')continue;const s=document.createElement('span');for(const k of['position','left','right','top','bottom','width','height','borderRadius','background','boxShadow'])s.style[k]=c[k];if(e.matches('.pita')){s.style.width='auto';s.style.left=s.style.right='0';s.style[p==='::before'?'bottom':'top']='auto'}else s.style[p==='::before'?'right':'left']='auto';S.push([e,s,p])}
 const st=document.createElement('style');st.textContent='*::before,*::after{content:none!important}h1,h2{text-shadow:none!important}';document.head.append(st);for(const[e,s,p]of S)p==='::before'?e.prepend(s):e.append(s)}};
})()
"""
b64=lambda p,m='image/png':f'data:{m};base64,'+base64.b64encode(Path(p).read_bytes()).decode()
def main():
    for k in ('panel','ilustrasi','komponen','gambar'): (O/k).mkdir(parents=True,exist_ok=True)
    (O/'gambar/bingkai_resmi_merah.png').write_bytes((D/'../../sumber/Merah.png').read_bytes()); (O/'gambar/layar_beranda.png').write_bytes((D/'layar/beranda.png').read_bytes())
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome'); buka=lambda s=1:b.new_page(viewport=dict(width=1240,height=1754),device_scale_factor=s)
        siap=lambda g:(g.wait_for_function("document.readyState==='complete'&&['800 20px Outfit','600 12px \\'Plus Jakarta Sans\\''].every(f=>document.fonts.check(f))",timeout=20000),g.wait_for_timeout(400))
        # HP miring memakai perspektif 3D, yang tidak ada di SVG: dipotret tembus pandang untuk poster
        g=buka(4); g.goto((D/'TB_Catch.html').as_uri()); siap(g)
        g.evaluate("()=>{const e=document.querySelector('.ponsel');[...e.children].forEach(c=>{if(!c.style.transform)c.remove()});document.body.style.cssText='background:none';document.body.replaceChildren(e);e.style.cssText+=';position:absolute;left:20px;top:20px';document.documentElement.style.background='none'}")
        g.screenshot(path=str(O/'gambar/hp_miring.png'),omit_background=True,clip=dict(x=10,y=10,width=142,height=229)); g.close()
        g=buka(); g.goto((D/'TB_Catch.html').as_uri()); siap(g); g.evaluate(JS)
        r=g.evaluate("""([hp,bg])=>{EK.pseudo();const P=document.querySelector('.ponsel'),m=[...P.children].find(c=>c.style.transform),d=document.createElement('div');d.dataset.gambar=hp;d.dataset.nama='HP miring (gambar)';d.style.cssText='position:absolute;left:-10px;top:-10px;width:142px;height:229px';m.replaceWith(d);const f=document.querySelector('img.bingkai');f.dataset.gambar=bg;f.dataset.nama='Bingkai resmi ANAVA (gambar)';
          const T=[...document.body.children].filter(e=>!['STYLE','LINK','META','TITLE'].includes(e.tagName)).map((e,i)=>({e,i,z:parseInt(getComputedStyle(e).zIndex)||0})).sort((a,b)=>a.z-b.z||a.i-b.i);
          const nm=(e,i)=>{if(e===f)return'Bingkai resmi ANAVA (gambar)';if(e.matches('.pita'))return'Judul bagian: '+e.textContent.trim();if(e.querySelector('h1'))return'Pembuka';if(e.querySelector('.ponsel'))return'Solusi: aplikasi, modul, dan pemandangan';if(e.matches('.swot')||e.querySelector('.swot'))return'SWOT';if(e.matches('.sumber'))return'Sumber dan catatan '+(e.textContent.startsWith('Sumber')?1:2);if(e.querySelector('.lb'))return'Jaring yang bolong di dua tempat';return EK.judul(e)||'Dasar laut'};
          const H={},A=[];EK.reset();
          let gb='';for(let ty=0;ty<1754;ty+=160)for(let j=0;j<6;j++){const y=ty+14+27*j,d=j%2?6:-24;if(y>1760)continue;let s=`M0 ${y}`;for(let x=0;x<1240;x+=240)s+=`Q${x+60} ${y+d} ${x+120} ${y}T${x+240} ${y}`;gb+=s}
          const dasar=`<g id="Latar"><rect width="1240" height="1753.6" fill="#1D0C11"/><path d="${gb}" stroke="#3A1C25" stroke-width="1.3" opacity=".55"/></g>`;
          let isi=dasar;for(const{e,i}of T){const n=nm(e,i);isi+=EK.elemen(e,n);A.push([n,i])}
          H.poster=EK.dokumen(`<g id="TB Catch A3">${isi}</g>`,0,0,1240,1753.6);
          // satu berkas per bagian; pita langkah digabung menjadi satu
          H.panel=[];const G=[];for(const{e}of T.sort((a,b)=>a.i-b.i)){if(e===f||e.matches('.sumber')&&0)continue;const y=e.getBoundingClientRect().top;if(e.matches('.sel')||(!e.matches('.box,.pita,.sumber,.swot')&&y>1318&&y<1420&&!e.querySelector('.swot'))){(G.find(q=>q.n==='Tujuh langkah dan hasil')||(G.push({n:'Tujuh langkah dan hasil',e:[]}),G.at(-1))).e.push(e)}else G.push({n:nm(e),e:[e]})}
          for(const q of G){EK.reset();let R=[1e9,1e9,-1e9,-1e9],s='';for(const e of q.e){const r=e.getBoundingClientRect();R=[Math.min(R[0],r.x),Math.min(R[1],r.y),Math.max(R[2],r.right),Math.max(R[3],r.bottom)];s+=EK.elemen(e,q.e.length>1?(EK.judul(e)||'Panah'):q.n)}const m=q.e[0].matches('.box')?6:0;H.panel.push([q.n,EK.dokumen(s,R[0]-m,R[1]-m,R[2]-R[0]+2*m,R[3]-R[1]+2*m)])}
          // ilustrasi: tiap SVG di dalam poster
          H.gbr=[...document.querySelectorAll('body svg')].filter(e=>!e.parentElement.closest('svg,.ponsel,.fit')).map(e=>{EK.reset();const r=e.getBoundingClientRect(),s=EK.svgInline(e,'Ilustrasi');return EK.dokumen(s,r.x,r.y,r.width,r.height)});
          return H}""",[b64(O/'gambar/hp_miring.png'),b64(O/'gambar/bingkai_resmi_merah.png')])
        N='pembuka_kota logo grafik_berkas_kasus orang_85_dari_100 jam jaring grafik_rasio_risiko grafik_ciri_daerah grafik_porsi_timpang grafik_tambal kapal_dan_mercusuar gedung_faskes kapsul_obat paru_belum_terjaring paru_jaring_rapat paru_belum_tuntas paru_dua_kali_tertinggal peta_indonesia pemandangan_solusi - - - - - - tangga_79_ke_90 tokoh_penutup qr'.split()
        assert len(N)==len(r['gbr']),(len(N),len(r['gbr']))
        tulis={}; tulis['TB_Catch_A3.svg']=r['poster']
        slug=lambda s:re.sub(r'[^a-z0-9]+','_',s.lower()).strip('_')[:52].strip('_')
        for i,(n,s) in enumerate(r['panel'],1): tulis[f'panel/{i:02d}_{slug(n)}.svg']=s
        for n,s in zip(N,r['gbr']):
            if n!='-': tulis[f'ilustrasi/{n}.svg']=s
        g.close()
        # komponen lepas: tokoh, bangunan, ikon
        K=json.loads(subprocess.run(['node',str(D/'komponen.mjs')],capture_output=True,text=True,encoding='utf8',check=True,cwd=D).stdout)
        g=buka(); g.set_content('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=block"><style>*{margin:0}svg{display:block;overflow:visible;font-family:"Plus Jakarta Sans"}</style><b style="font:800 20px Outfit">x</b><i style="font:600 12px Plus Jakarta Sans">x</i><div id="k"></div>'); siap(g); g.evaluate(JS)
        for n,s in K.items():
            tulis[f'komponen/{n}.svg']=g.evaluate("""s=>{const k=document.getElementById('k');k.innerHTML=`<svg width="600" height="600" viewBox="-300 -300 600 600"><g>${s}</g></svg>`;const v=k.firstChild,b=v.firstChild.getBBox({stroke:true}),r=v.getBoundingClientRect();EK.reset();const t=EK.svgInline(v,'Komponen'),m=3;return EK.dokumen(t,r.x+b.x+300-m,r.y+b.y+300-m,b.width+2*m,b.height+2*m)}""",s)
        # HP datar yang bisa diedit penuh; layar = gambar
        B=b64(O/'gambar/layar_beranda.png')
        tulis['komponen/hp_datar.svg']=f'<svg xmlns="http://www.w3.org/2000/svg" width="376" height="730" viewBox="0 0 376 730" fill="none"><defs><linearGradient id="bodi" x2="1" y2="1"><stop stop-color="#F3DCD5"/><stop offset=".3" stop-color="#9C7B7F"/><stop offset=".6" stop-color="#4B3338"/><stop offset="1" stop-color="#C9A5A8"/></linearGradient><clipPath id="layar"><rect x="18" y="18" width="340" height="694" rx="44"/></clipPath></defs><g id="HP TB Catch"><rect id="Bodi" width="376" height="730" rx="62" fill="url(#bodi)"/><rect id="Bezel" x="7" y="7" width="362" height="716" rx="56" fill="#0B0406"/><g id="Layar" clip-path="url(#layar)"><rect x="18" y="18" width="340" height="694" fill="#1F0D13"/><image x="18" y="26" width="340" height="598.8" href="{B}"/></g><rect id="Garis bawah" x="133" y="696" width="110" height="5" rx="2.5" fill="#fff" fill-opacity=".63"/></g></svg>'
        b.close()
    for k,s in tulis.items():
        s=s.replace('\xa0',' ')
        (O/k).write_text(s,encoding='utf8')
    print(len(tulis),'SVG')
if __name__=='__main__': main()
