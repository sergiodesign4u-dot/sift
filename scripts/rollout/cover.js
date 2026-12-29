/*
  scripts/rollout/cover.js - Stage 12 Step 6, the reconcile: the registry against the disk, and the
  coverage map walked by an instrument instead of read.
  Usage: node scripts/rollout/cover.js
  1. Reads DESIGN_NAV as design/overview.html loads it, and the files design/*.html on disk:
     screens, pages (states), pages registered with no file, files with no registry line.
  2. Opens every registered page at a measured 360: the HTTP answer, one stage panel, the panel's
     data-node and data-state against the registry, the current screen and state marked, h1 count,
     overflow, console errors, and any href into wireframes/ inside the product canvas (.app).
  3. Reads the coverage map on overview.html: tiles by state and the counter line.
  Prints one line per page and the totals "entries N, opened M, with their states K".
  Exits 1 on a page that is not "ok", on the registry and the disk apart, on a tile count other than the
  count of screens, or on an error of the hub.
*/
const fs = require('fs'), path = require('path');
const { chromium, newPage, pool, ORIGIN, ROOT } = require('./lib.js');
(async () => {
  const b = await chromium.launch();
  const hub = await newPage(b, 1280); const hubErr = [];
  hub.on('pageerror', e => hubErr.push(String(e)));
  await hub.goto(ORIGIN + '/design/overview.html', { waitUntil: 'networkidle' });
  const nav = await hub.evaluate(() => window.DESIGN_NAV);
  const map = await hub.evaluate(() => ({
    tiles: [...document.querySelectorAll('#coverage .ov-tile')].map(t => ({ node: t.querySelector('.ov-tile-node').textContent, cls: t.className, tag: t.tagName })),
    counter: (document.querySelector('#coverage .ov-counter') || {}).textContent || '' }));
  await hub.context().close();

  const screens = nav.flatMap(c => c.screens);
  const reg = screens.flatMap(s => s.states.map(st => ({ key: s.key, state: s.state, st: st.key, file: st.file })));
  const live = reg.filter(r => r.state === 'colour');
  const disk = fs.readdirSync(path.join(ROOT, 'design')).filter(f => f.endsWith('.html') && f !== 'overview.html');
  const regFiles = new Set(reg.map(r => r.file));
  console.log('registry: clusters ' + nav.length + ', screens ' + screens.length + ', pages ' + reg.length +
    ' (colour ' + live.length + ', other ' + (reg.length - live.length) + ')');
  console.log('disk: ' + disk.length + ' pages in design/ besides the hub');
  console.log('registered, no file: [' + live.filter(r => !disk.includes(r.file)).map(r => r.file).join(' ') + ']');
  console.log('file, not registered: [' + disk.filter(f => !regFiles.has(f)).join(' ') + ']');

  let opened = 0, clean = 0;
  const said = await pool(live, async r => {
    const p = await newPage(b, 360); const errs = [];
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
    const resp = await p.goto(ORIGIN + '/design/' + r.file, { waitUntil: 'networkidle' });
    const x = await p.evaluate(() => {
      const panels = document.querySelectorAll('.ds-panel');
      const curScreen = document.querySelector('.ds-link.is-current .ds-node');
      const curState = document.querySelector('.ds-state.is-current');
      const app = document.querySelector('.app');
      return { panels: panels.length, cw: document.documentElement.clientWidth, sw: document.documentElement.scrollWidth,
        h1: (app || document).querySelectorAll('h1').length, app: !!app,
        curScreen: curScreen ? curScreen.textContent : null, curState: curState ? curState.getAttribute('href').split(/[?#]/)[0] : null,
        wf: app ? [...app.querySelectorAll('a[href*="wireframes/"]')].length : -1 };
    });
    const src = fs.readFileSync(path.join(ROOT, 'design', r.file), 'utf8');
    const m = src.match(/id="ds-panel"[^>]*data-node="([^"]*)"(?:[^>]*data-state="([^"]*)")?/);
    const dn = m ? m[1] : null, ds = m ? (m[2] || 'base') : null;
    const ok = resp.status() === 200 && x.panels === 1 && dn === r.key && ds === r.st && x.curScreen === r.key &&
      x.curState === r.file && x.cw === 360 && x.sw <= x.cw && x.h1 === 1 && x.wf === 0 && !errs.length;
    opened += resp.status() === 200 ? 1 : 0; clean += ok ? 1 : 0;
    const line = ((ok ? 'ok  ' : 'FAIL') + ' ' + r.key + ' ' + r.st + ' ' + r.file + '  http ' + resp.status() + ' panels ' + x.panels +
      ' node ' + dn + '/' + ds + ' marked ' + x.curScreen + '/' + x.curState + ' 360 ' + x.cw + '/' + x.sw + ' h1 ' + x.h1 +
      ' wf-in-app ' + x.wf + (errs.length ? ' errors ' + JSON.stringify(errs) : ''));
    await p.context().close(); return line;
  });
  said.forEach(l => console.log(l));
  const byCls = {}; map.tiles.forEach(t => { const k = t.cls.replace('ov-tile', '').trim() + ':' + t.tag; byCls[k] = (byCls[k] || 0) + 1; });
  console.log('coverage map: tiles ' + map.tiles.length + ' ' + JSON.stringify(byCls) + '; counter "' + map.counter.trim() + '"' + (hubErr.length ? ' hub errors ' + hubErr : ''));
  console.log('TOTAL entries ' + live.length + ', opened ' + opened + ', with their states clean ' + clean);
  const apart = live.filter(r => !disk.includes(r.file)).length + disk.filter(f => !regFiles.has(f)).length;
  if (!live.length || clean !== live.length || apart || hubErr.length || map.tiles.length !== screens.length) process.exitCode = 1;
  await b.close();
})();
