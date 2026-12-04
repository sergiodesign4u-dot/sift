/*
  scripts/rollout/ovcheck.js - checks the hub section design/overview.html#rollout after md2ov.py:
  overflow at 360 and 1280, the headings, table and pre counts, the sidebar link, console errors;
  shots rollout-<w>.png in $SHOTS. Usage: node scripts/rollout/ovcheck.js
*/
const { chromium, newPage, ORIGIN, SHOTS } = require('./lib.js');
(async () => {
  const b = await chromium.launch();
  for (const w of [360, 1280]) {
    const p = await newPage(b, w); const errs = [];
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(ORIGIN + '/design/overview.html', { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const s = document.getElementById('rollout');
      const link = [...document.querySelectorAll('#sidebar a')].filter(a => /rollout/i.test(a.getAttribute('href') || '')).map(a => a.textContent.trim() + ' ' + a.getAttribute('href'));
      return { cw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth,
        h3: [...s.querySelectorAll('h3')].map(h => h.textContent), tables: s.querySelectorAll('table').length,
        pre: s.querySelectorAll('pre').length, rows1a: s.querySelectorAll('table')[1].querySelectorAll('tbody tr').length,
        rows1b: s.querySelectorAll('table')[2].querySelectorAll('tbody tr').length, link,
        preColor: getComputedStyle(s.querySelector('pre')).color, preBg: getComputedStyle(s.querySelector('pre')).backgroundColor,
        pColor: getComputedStyle(s.querySelector('h3 + p')).color };
    });
    console.log(w, JSON.stringify(r), 'errors:', errs.length, errs.slice(0,3));
    await p.locator('#rollout').screenshot({ path: SHOTS + `/rollout-${w}.png` }).catch(e => console.log('shot', e.message));
    if (w === 1280) {
      await p.evaluate(() => document.querySelector('#rollout h3:nth-of-type(4)').scrollIntoView());
      await p.screenshot({ path: SHOTS + `/rollout-contract-1280.png` });
    }
  }
  await b.close();
})();
