/*
  scripts/rollout/census.js - the control census, Stage 12 Step 5 (the third measurement, the first
  over the whole product). The same instrument as Stage 08 Steps 1 and 6, kept in the repo this time.
  Usage: node scripts/rollout/census.js design      > census-design.json
         node scripts/rollout/census.js wireframes  > census-grey.json
  Corpus: every <corpus>/*.html except overview.html (the hub is about the product, its controls are
  not the product's). Each page at 360 and 1440; the 360 is asserted, not intended
  (document.documentElement.clientWidth === 360), with scrollWidth beside it.
  Root: the product canvas only (.app in colour, .wf-app in grey); the stand panel is outside it.
  A control: a[href], button, input, select, textarea, label, [role=button], [onclick], or an element
  that introduces cursor:pointer its parent does not have. Only rendered controls are kept (a
  checkbox drawn by its label counts though the box itself is hidden).
  Taken for each: tag, type, classes, accessible text, font size, weight and first family, the four
  paddings, radius, border width and colour, ground, ink, transform, shadow, rendered box.
  Also every class worn inside the root, per page, for the "class nobody wears" list.
  Everything is captured first; folding is a separate pass (census-fold.js), so no property is lost
  to the key it was grouped by.
*/
const fs = require('fs'), path = require('path');
const { chromium, newPage, ORIGIN, ROOT } = require('./lib.js');
const corpus = process.argv[2] || 'design';
const pages = fs.readdirSync(path.join(ROOT, corpus)).filter(f => f.endsWith('.html') && f !== 'overview.html').sort();
(async () => {
  const b = await chromium.launch(); const out = { corpus, pages, runs: [] };
  for (const f of pages) for (const w of [360, 1440]) {
    const p = await newPage(b, w); const errs = [];
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(ORIGIN + '/' + corpus + '/' + f, { waitUntil: 'networkidle' });
    await p.waitForTimeout(120);
    const r = await p.evaluate(() => {
      const root = document.querySelector('.app') || document.querySelector('.wf-app') || document.body;
      const cw = document.documentElement.clientWidth, sw = document.documentElement.scrollWidth;
      const shown = e => { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
      const sel = 'a[href],button,input,select,textarea,label,[role=button],[onclick]';
      const set = new Set([...root.querySelectorAll(sel)]);
      for (const e of root.querySelectorAll('*')) { if (set.has(e) || e.closest('svg')) continue; const c = getComputedStyle(e).cursor; if (c === 'pointer' && e.parentElement && getComputedStyle(e.parentElement).cursor !== 'pointer') set.add(e); }
      const ctl = [];
      for (const e of set) {
        const vis = shown(e);
        if (!vis && !(e.tagName === 'INPUT' && e.type === 'checkbox' && e.closest('label') && shown(e.closest('label')))) continue;
        const s = getComputedStyle(e), r = e.getBoundingClientRect();
        const txt = (e.getAttribute('aria-label') || e.textContent || e.value || e.placeholder || e.title || '').replace(/\s+/g, ' ').trim().slice(0, 60);
        const up = e.parentElement && e.parentElement.closest('[class]');
        ctl.push({ tag: e.tagName.toLowerCase(), type: e.type || '', cls: [...e.classList].join(' '), txt,
          fs: s.fontSize, fw: s.fontWeight, ff: s.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
          pad: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].join(' '), r: s.borderTopLeftRadius,
          bw: s.borderTopWidth, bc: s.borderTopColor, bg: s.backgroundColor, col: s.color, tf: s.transform, sh: s.boxShadow,
          td: s.textDecorationLine, w: Math.round(r.width), h: Math.round(r.height), shown: vis,
          anc: up ? [...up.classList].join(' ') : '' });
      }
      const classes = {}; for (const e of [root, ...root.querySelectorAll('[class]')]) for (const c of e.classList) classes[c] = (classes[c] || 0) + 1;
      return { cw, sw, ctl, classes };
    });
    out.runs.push({ f, w, ...r, errs });
    await p.context().close();
  }
  await b.close();
  process.stdout.write(JSON.stringify(out));
})();
