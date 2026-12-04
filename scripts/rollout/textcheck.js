/*
  scripts/rollout/textcheck.js - the text half of acceptance: every visible text run of the page's
  .app (plus placeholders and aria-labels) looked up verbatim in voice/docs/microcopy.md.
  Usage: node scripts/rollout/textcheck.js auth.html ...   Lists the runs not found; each one is
  either a line owned elsewhere (legal prose: lg.js; SEO copy: the IA node) or a finding.
*/
const { chromium, newPage, ORIGIN, ROOT } = require('./lib.js');
const fs = require('fs');
const norm = s => s.replace(/\s+/g, ' ').replace(/[’]/g, "'").replace(/&middot;|·/g, '·').trim();
const mc = norm(fs.readFileSync(ROOT + '/voice/docs/microcopy.md', 'utf8'));
(async () => {
  const b = await chromium.launch();
  for (const f of process.argv.slice(2)) {
    const p = await newPage(b, 1280);
    await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
    const runs = await p.evaluate(() => {
      const app = document.querySelector('.app') || document.body; const out = [];
      const blocks = app.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,label,button,a,span,th,td,legend,option,summary,small,strong,b');
      for (const e of blocks) { if ([...e.children].some(c => c.matches('h1,h2,h3,h4,p,li,div,ul,ol,label,button,a'))) continue; const t = e.innerText; if (t && t.trim()) out.push(t.trim()); }
      app.querySelectorAll('[placeholder],[aria-label]').forEach(e => { if (e.placeholder) out.push(e.placeholder); if (e.getAttribute('aria-label')) out.push(e.getAttribute('aria-label')); });
      return [...new Set(out)];
    });
    const miss = runs.map(r => r.replace(/\s+/g, ' ').trim()).filter(r => r.length > 1 && !mc.includes(norm(r)));
    console.log('== ' + f + ': runs ' + runs.length + ', not found verbatim ' + miss.length);
    miss.forEach(m => console.log('   - ' + m.slice(0, 140)));
    await p.context().close();
  }
  await b.close();
})();
