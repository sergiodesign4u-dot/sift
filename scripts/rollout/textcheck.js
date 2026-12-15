/*
  scripts/rollout/textcheck.js - the text half of acceptance: every visible text run of the page's
  .app (plus placeholders and aria-labels) looked up verbatim in voice/docs/microcopy.md.
  Usage: node scripts/rollout/textcheck.js auth.html ...   Lists the runs not found; each one is
  either a line owned elsewhere (legal prose: lg.js; SEO copy: the IA node) or a finding.
  Since Stage 12 Step 6 (the reconcile):
  - only the sections are read (A, B, 0 to 9 and the UGC list); the logs from "Divergences" and
    "Rewrite log" on are history, never a source, so a string kept only there is a miss;
  - a run is split at its rendered line breaks, and the comparison ignores letter case
    (text-transform is style, not text);
  - besides the leaf elements, every text node whose parent is not one of them is read too (a bare
    div or footer with its own text was invisible before);
  - a run not found whole (a label and its value set inline read as one run) passes when each of
    its own text nodes is found;
  - the legal prose (.legal-prose, .legal-body, owned by the grey 9.x pages, checked by lg.js) is
    skipped; a run of 0.0 not in microcopy.md is looked up in ia/docs/pages/home.md (its SEO copy)
    and reported apart as "owned by the IA node".
  MC=<path> checks against another copy of microcopy.md (a draft), not the file in the repo.
*/
const { chromium, newPage, ORIGIN, ROOT } = require('./lib.js');
const fs = require('fs');
const norm = s => s.replace(/\s+/g, ' ').replace(/[’]/g, "'").replace(/&middot;|·/g, '·').trim().toLowerCase();
let raw = fs.readFileSync(process.env.MC || (ROOT + '/voice/docs/microcopy.md'), 'utf8');
const cut = (s, from, to) => { const i = s.indexOf(from); if (i < 0) return s; const j = to ? s.indexOf(to, i) : -1; return s.slice(0, i) + (j < 0 ? '' : s.slice(j)); };
raw = cut(raw, '\n## Rewrite log', null);
raw = cut(raw, '\n## Divergences', '\n## User content');
const mc = norm(raw);
const ia = norm(fs.readFileSync(ROOT + '/ia/docs/pages/home.md', 'utf8'));
(async () => {
  const b = await chromium.launch(); let total = 0;
  for (const f of process.argv.slice(2)) {
    const p = await newPage(b, 1280);
    await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
    const runs = await p.evaluate(() => {
      const app = document.querySelector('.app') || document.body; const out = [];
      const LEAF = 'h1,h2,h3,h4,p,li,dt,dd,label,button,a,span,th,td,legend,option,summary,small,strong,b';
      const skip = e => e.closest('.legal-prose, .legal-body, svg, script, style');
      const nodes = e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); const r = []; let n; while ((n = w.nextNode())) { const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t.length > 1 && n.parentElement.offsetParent !== null) r.push(t); } return r; };
      for (const e of app.querySelectorAll(LEAF)) {
        if (skip(e)) continue;
        if ([...e.children].some(c => c.matches('h1,h2,h3,h4,p,li,div,ul,ol,label,button,a'))) continue;
        const t = e.innerText; if (t) t.split('\n').forEach(x => { if (x.trim()) out.push({ run: x.trim(), parts: nodes(e) }); });
      }
      const w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const pe = n.parentElement; const t = n.textContent.replace(/\s+/g, ' ').trim();
        if (!t || t.length < 2 || skip(pe) || pe.closest(LEAF) || pe.offsetParent === null) continue;
        out.push({ run: t, parts: [] });
      }
      app.querySelectorAll('[placeholder],[aria-label]').forEach(e => { if (e.placeholder) out.push({ run: e.placeholder, parts: [] }); if (e.getAttribute('aria-label')) out.push({ run: e.getAttribute('aria-label'), parts: [] }); });
      const seen = new Set(); return out.filter(o => !seen.has(o.run) && seen.add(o.run));
    });
    const found = s => mc.includes(norm(s));
    const miss = runs.filter(o => o.run.length > 1 && !found(o.run) && !(o.parts.length > 1 && o.parts.every(found))).map(o => o.run.replace(/\s+/g, ' ').trim());
    const own = f === 'index.html' ? miss.filter(r => ia.includes(norm(r))) : [];
    const real = miss.filter(r => !own.includes(r)); total += real.length;
    console.log('== ' + f + ': runs ' + runs.length + ', not found verbatim ' + real.length + (own.length ? ', owned by the IA node (home.md) ' + own.length : ''));
    real.forEach(m => console.log('   - ' + m.slice(0, 140)));
    await p.context().close();
  }
  console.log('TOTAL not found ' + total);
  await b.close();
})();
