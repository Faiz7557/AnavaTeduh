import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire('C:/Uner/Lomba/Anava UGM/2026/prototype-tb/package.json')('@playwright/test');
const b=await chromium.launch({channel:'chrome'});const J=[];
for(const id of ['A1','A2','A3'])for(const [n,vw,vh] of (id=='A1'?[['desktop',1440,800],['ponsel',390,844]]:[['desktop',1440,800]]))J.push([id,n,vw,vh]);
await Promise.all(J.map(async([id,n,vw,vh])=>{const c=await b.newContext({viewport:{width:vw,height:vh},deviceScaleFactor:2,reducedMotion:'reduce'});const p=await c.newPage();
await p.addInitScript(()=>{const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:o.call(this,t,...a)}});
await p.goto('http://localhost:5173/?peran=beranda',{waitUntil:'networkidle'});const src='data:image/png;base64,'+fs.readFileSync(`${process.env.KV}/${id}_depan.png`).toString('base64');
const ok=await p.evaluate(async s=>{const i=document.querySelector('[aria-label^="Visualisasi 3D interaktif"] picture img');if(!i)return 'img tidak ada';i.closest('picture').querySelectorAll('source').forEach(x=>x.remove());i.removeAttribute('width');i.removeAttribute('height');i.className='';i.src=s;await i.decode();const box=i.closest('picture').parentElement;i.style.cssText='height:'+box.clientHeight+'px;width:auto;max-width:none;filter:drop-shadow(0 22px 26px rgba(70,25,32,.34))';i.scrollIntoView({block:'center'});if(innerWidth>1000)scrollTo(0,0);return 'ok '+box.clientWidth+'x'+box.clientHeight},src);
await p.waitForTimeout(400);await p.screenshot({path:`${process.env.KV}/hero_${id}_${n}.png`});console.log(id,n,ok)}));await b.close();
