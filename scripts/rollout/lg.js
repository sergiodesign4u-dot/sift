/*
  scripts/rollout/lg.js - the legal pages 9.0 to 9.2: every prose run of design/<page>.html looked up
  verbatim in the grey wireframes/<page>.html (the legal body lives there, ia/docs/pages/legal.md
  block C), the contents rail's place and position at 360 and 1280, and links under 44px that do
  not stand inside a sentence. Usage: node scripts/rollout/lg.js
*/
const { chromium, newPage, ORIGIN, ROOT } = require('./lib.js'); const fs=require('fs');
const norm=s=>s.replace(/\s+/g,' ').replace(/[’]/g,"'").trim();
(async()=>{const b=await chromium.launch();
for (const f of ['privacy','terms','security']) {
 const g=await newPage(b,1280); await g.goto(ORIGIN+'/wireframes/'+f+'.html',{waitUntil:'networkidle'});
 const grey=norm(await g.evaluate(()=>document.body.textContent)); await g.context().close();
 for (const w of [360,1280]) {
 const p=await newPage(b,w); await p.goto(ORIGIN+'/design/'+f+'.html',{waitUntil:'networkidle'});
 const r=await p.evaluate(()=>{const runs=[...document.querySelectorAll('.legal-prose p, .legal-prose li, .legal-prose h2, .legal-body > p, .legal-meta, .legal-title, .legal-toc a')].map(e=>e.textContent.replace(/\s+/g,' ').trim());
   const small=[...document.querySelectorAll('.app a')].filter(a=>a.offsetParent).map(a=>{const r=a.getBoundingClientRect();const par=a.closest('p,li,nav,footer,div');return {t:a.textContent.trim().slice(0,24),h:Math.round(r.height),in:(a.closest('.legal-prose')?'prose':a.closest('.legal-related')?'related':a.closest('.legal-toc')?'toc':a.closest('.site-footer')?'footer':a.closest('.breadcrumb')?'crumb':a.closest('.public-bar')?'bar':'other')+(a.closest('p')&&a.closest('p').textContent.trim().length>a.textContent.trim().length+3?':sentence':'')}}).filter(x=>x.h<44);
   const toc=document.querySelector('.legal-toc'); const tr=toc&&toc.getBoundingClientRect(); const pr=document.querySelector('.legal-prose').getBoundingClientRect();
   return {runs,small,toc:tr?[Math.round(tr.left),Math.round(tr.width),getComputedStyle(toc).position]:null,prose:[Math.round(pr.left),Math.round(pr.width)]};});
 if (w===1280){ const miss=r.runs.filter(t=>!grey.includes(norm(t))); console.log(f,'runs',r.runs.length,'not in grey',miss.length,miss.slice(0,5));}
 console.log(f,w,'toc',JSON.stringify(r.toc),'prose',JSON.stringify(r.prose),'small',JSON.stringify(r.small.filter(x=>!x.in.endsWith(':sentence'))));
 await p.context().close(); }}
await b.close();})();
