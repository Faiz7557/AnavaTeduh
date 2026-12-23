import {createRequire} from 'module';import fs from 'fs';
const P='C:/Uner/Lomba/Anava UGM/2026/prototype-tb/';const {chromium}=createRequire(P+'package.json')('@playwright/test');
const b=await chromium.launch({channel:'chrome',args:['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']});
const rt=async pg=>{pg.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,900)));await pg.route('http://kv.test/**',r=>{const u=r.request().url();if(u.endsWith('kv.glb'))return r.fulfill({path:'kv.glb'});if(u.endsWith('kv.js'))return r.fulfill({path:'kv.js',contentType:'text/javascript'});return r.fulfill({contentType:'text/html',body:'<script src="/kv.js"></script>'})});
await pg.goto('http://kv.test/')};const ids=(process.argv[2]||'A1,A2,A3').split(',');fs.mkdirSync(process.env.KV,{recursive:true});
await Promise.all(ids.map(async id=>{const pg=await b.newPage();await rt(pg);for(const [n,y,p] of [['depan',0,.04],['miring',.62,.10]]){const t=Date.now();const {u,info}=await pg.evaluate(([i,y,p])=>window.kv(i,y,p,1840,1760),[id,y,p]);fs.writeFileSync(`${process.env.KV}/${id}_${n}.png`,Buffer.from(u.split(',')[1],'base64'));console.log(id,n,Date.now()-t,'ms')}}))
await b.close();
