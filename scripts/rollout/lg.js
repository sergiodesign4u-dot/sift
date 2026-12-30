/*
  scripts/rollout/lg.js - the legal pages 9.0 to 9.2: every prose run of design/<page>.html looked up
  verbatim in the grey wireframes/<page>.html (the legal body lives there, ia/docs/pages/legal.md
  block C), the contents rail's place and position at 360 and 1280, and links under 44px that do
  not stand inside a sentence. Usage: node scripts/rollout/lg.js
  Exits 1 on a run that is not in the grey, a rail that is missing, not static at 360 or not sticky at
  1280, or a small link. Five runs differ from the grey by the owner's decision and stand whole in OWNER:
    9.2 security  the SOC 2 heading and its paragraph: planned, with no year (B-32, design/kit/docs/backlog.md);
                  "Data is encrypted": details are scrubbed before the text is stored;
                  "Our primary markets": no choice of region at sign-up;
    9.1 terms     "Sift provides a hosted product": no plans at sign-up
  (the last three: docs/decisions.md, 2026-12-30). They are listed as "not in grey" and pass only word for word
  on their own page. One that is changed, gone or back in the words of the grey is a finding: a new decision
  changes the page and OWNER together.
*/
const { chromium, newPage, ORIGIN, ROOT } = require('./lib.js'); const fs=require('fs');
const OWNER={
 security:['SOC 2 (planned)',
  'Sift is built to the controls a SOC 2 Type II audit expects: access control, change management, monitoring, and incident response. Formal certification is planned, and we publish the report status here as it progresses. The exact audit window is confirmed as the program matures.',
  'Data is encrypted in transit and at rest. Access is scoped to your workspace, with role-based permissions, and our own team works under least-privilege access. Feedback content has PII scrubbed by default before it is stored, so personal identifiers are removed early in the pipeline. You can review scrubbing and other controls under Data and privacy in your account.',
  'Our primary markets are the United States and Europe. EU workspaces can have their data stored in the EU to meet residency requirements under GDPR. Contact us to choose your region or to move an existing workspace.'],
 terms:['Sift provides a hosted product that ingests customer feedback and synthesizes it into themes, evidence, and briefs. These terms form the agreement between you, or the company you represent, and Sift. You are responsible for the accounts in your workspace and for the feedback data you import. Plans, seats, and limits are described on our home page and in your account; the Free plan carries a monthly feedback limit.']};
let bad=0; const norm=s=>s.replace(/\s+/g,' ').replace(/[’]/g,"'").trim();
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
 if (w===1280){ const miss=r.runs.filter(t=>!grey.includes(norm(t))); console.log(f,'runs',r.runs.length,'not in grey',miss.length,miss.slice(0,5)); const own=OWNER[f]||[], has=r.runs.map(norm);
  const wrong=[...miss.filter(t=>!own.includes(norm(t))).map(t=>'not in grey, not in OWNER: '+t),...own.filter(o=>!has.includes(o)).map(o=>'the owner\'s text is not on the page: '+o)];
  wrong.forEach(x=>console.log('FINDING',f,x)); bad+=wrong.length+(r.runs.length?0:1);}
 console.log(f,w,'toc',JSON.stringify(r.toc),'prose',JSON.stringify(r.prose),'small',JSON.stringify(r.small.filter(x=>!x.in.endsWith(':sentence'))));
 bad+=r.small.filter(x=>!x.in.endsWith(':sentence')).length+(r.toc&&r.toc[2]===(w===360?'static':'sticky')?0:1);
 await p.context().close(); }}
await b.close(); console.log('TOTAL findings '+bad); process.exitCode=bad?1:0;})();
