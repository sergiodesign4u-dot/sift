/*
  scripts/rollout/textcheck.js - the text half of acceptance: every visible text run of the page's
  .app (plus placeholders and aria-labels) looked up verbatim in voice/docs/microcopy.md.
  Usage: node scripts/rollout/textcheck.js auth.html ...   (none named: every page)   Lists the runs not found; each one is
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
    skipped; a run of 0.0 (and of 8.3 and 8.4, which stand over it) not in microcopy.md is looked up in ia/docs/pages/home.md (its SEO copy)
    and reported apart as "owned by the IA node".
  Since the audit of 2026-12-29:
  - exits 1 when a run is not found;
  - a part of one character (the "1" of a step) and a part in a block hidden for now are read too;
  - the initials in an avatar are the user's data and are skipped (its aria-label is read);
  - a run has to fill a part of a cell: what stands before and after it is an edge, a "/" or another sign,
    not a word. Where a row writes a label and its value together ("Stored in United States") and the page
    keeps them apart, a run at one end of the part passes if the rest of the part is on the page too.
  What it still does not see: a line that stands in the row of another screen; a line cut short where
  a sign stands ("Sync failed" of "Sync failed. Try again"); a run that starts with a digit (a count, a
  date, "2 hours ago") is looked up as any substring; a text a script writes later.
  MC=<path> checks against another copy of microcopy.md (a draft), not the file in the repo.
*/
const { chromium, newPage, pool, allPages, ORIGIN, ROOT } = require('./lib.js');
const fs = require('fs');
const norm = s => s.replace(/\s+/g, ' ').replace(/[’]/g, "'").replace(/&middot;|·/g, '·').trim().toLowerCase();
let raw = fs.readFileSync(process.env.MC || (ROOT + '/voice/docs/microcopy.md'), 'utf8');
const cut = (s, from, to) => { const i = s.indexOf(from); if (i < 0) return s; const j = to ? s.indexOf(to, i) : -1; return s.slice(0, i) + (j < 0 ? '' : s.slice(j)); };
raw = cut(raw, '\n## Rewrite log', null);
raw = cut(raw, '\n## Divergences', '\n## User content');
const mc = norm(raw);
const PARTS = [...new Set(raw.split('\n').flatMap(l => l.split(/\||; | \/ /)).map(norm).filter(Boolean))];
const word = c => c !== undefined && /[a-z0-9]/.test(c);
/* the nearest sign that is not a space, before (d -1) or after (d 1), is no word */
const edge = (i, d) => { while (mc[i] === ' ') i += d; return i < 0 || i >= mc.length || !/[a-z0-9$%&+@\[\]'-]/.test(mc[i]); };
const whole = s => { for (let i = mc.indexOf(s); i >= 0; i = mc.indexOf(s, i + 1)) if ((edge(i - 1, -1) || !word(s[0])) && (edge(i + s.length, 1) || /[.!?:,;"]$/.test(s))) return true; return false; };
const paired = (s, page) => PARTS.some(c => { for (let i = c.indexOf(s); i >= 0; i = c.indexOf(s, i + 1)) {
  if (word(c[i - 1]) || word(c[i + s.length])) continue;
  const a = c.slice(0, i).trim(), z = c.slice(i + s.length).trim(); if ((!a || !z) && page.includes(a || z)) return true; } return false; });
const ia = norm(fs.readFileSync(ROOT + '/ia/docs/pages/home.md', 'utf8'));
(async () => {
  const b = await chromium.launch(); let total = 0;
  const said = await pool(process.argv.length > 2 ? process.argv.slice(2) : allPages(), async f => {
    const lines = [];
    const p = await newPage(b, 1280);
    await p.emulateMedia({ reducedMotion: 'reduce' });   /* read at rest: a heading that is still arriving is cut into lines */
    const resp = await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
    const runs = await p.evaluate(() => {
      const app = document.querySelector('.app') || document.body; const out = [];
      const LEAF = 'h1,h2,h3,h4,p,li,dt,dd,label,button,a,span,th,td,legend,option,summary,small,strong,b';
      const skip = e => e.closest('.legal-prose, .legal-body, .avatar, .acct-id-avatar, svg, script, style');
      const nodes = e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); const r = []; let n; while ((n = w.nextNode())) { const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t) r.push(t); } return r; };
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
    const page = norm(runs.flatMap(o => [o.run, ...o.parts]).join(' '));
    const found = x => { const s = norm(x); return /^[^a-z]*$|^\d/.test(s) ? mc.includes(s) : whole(s) || paired(s, page); };
    const miss = runs.filter(o => o.run.length > 1 && !found(o.run) && !(o.parts.length > 1 && o.parts.every(found))).map(o => o.run.replace(/\s+/g, ' ').trim());
    const own = ['index.html', 'cookie-consent.html', 'cookie-consent-manage.html'].includes(f) ? miss.filter(r => ia.includes(norm(r))) : [];
    const real = miss.filter(r => !own.includes(r)); total += real.length;
    if (resp.status() !== 200) { total++; lines.push('== ' + f + ': http ' + resp.status()); }
    else lines.push('== ' + f + ': runs ' + runs.length + ', not found verbatim ' + real.length + (own.length ? ', owned by the IA node (home.md) ' + own.length : ''));
    real.forEach(m => lines.push('   - ' + m.slice(0, 140)));
    await p.context().close(); return lines;
  });
  said.flat().forEach(l => console.log(l));
  console.log('TOTAL not found ' + total); process.exitCode = total ? 1 : 0;
  await b.close();
})();
