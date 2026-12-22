/* scripts/brand.js - writes the mark to files. Run: node scripts/brand.js
   The geometry is design/concept/logo.js, form A "Yarn and four themes" and its small form; the inks are read from
   design/system/tokens.css in both themes. Out: design/system/brand/. No em dash in this file. */
const fs = require('fs'), path = require('path'), L = require('./rollout/lib.js');
const OUT = path.join(__dirname, '../design/system/brand');
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await L.chromium.launch(), p = await L.newPage(b, 800);
  await p.goto(L.ORIGIN + '/design/concept/logo.html');
  const draw = (form, theme) => p.evaluate(([form, theme]) => {
    const r = document.documentElement; if (theme === 'dark') r.setAttribute('data-theme', 'dark'); else r.removeAttribute('data-theme');
    const v = n => { const e = document.createElement('i'); e.style.color = 'var(' + n + ')'; document.body.append(e); const c = getComputedStyle(e).color.match(/\d+/g).slice(0, 3).map(x => (+x).toString(16).padStart(2, '0')).join(''); e.remove(); return '#' + c; };
    const t = document.createElement('div'); t.innerHTML = window.SiftLogo.mark(form, 100); const s = t.firstChild, by = {};
    [...s.children].forEach(q => { const m = q.getAttribute('style').match(/--line-thread-\d/), c = v(m ? m[0] : '--text-primary'); (by[c] = by[c] || []).push(q.getAttribute('d')); });
    return { box: s.getAttribute('viewBox'), w: s.getAttribute('stroke-width'), by };
  }, [form, theme]);
  const paths = (by, cls) => Object.entries(by).map(([c, d], i) => `<path ${cls ? `class="${cls}${i}"` : `stroke="${c}"`} d="${d.join('')}"/>`).join('');
  const svg = (q, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${q.box}" fill="none" stroke-width="${q.w}" stroke-linecap="round">${inner}</svg>\n`;
  const put = (n, s) => fs.writeFileSync(path.join(OUT, n), s);
  const icon = {}; for (const t of ['light', 'dark']) { const q = await draw('four', t); put(`mark-${t}.svg`, svg(q, paths(q.by))); icon[t] = await draw('small', t); }
  const css = q => Object.keys(q.by).map((c, i) => `.c${i}{stroke:${c}}`).join('');
  put('icon.svg', svg(icon.light, `<style>${css(icon.light)}@media (prefers-color-scheme:dark){${css(icon.dark)}}</style>` + paths(icon.light.by, 'c')));
  /* bitmaps for a browser that takes no svg icon, and for the home screen of a phone */
  const shot = async (n, size, pad, bg) => { await p.setViewportSize({ width: size, height: size }); await p.setContent(`<body style="margin:0;background:${bg}"><div style="padding:${pad}px;height:${size - 2 * pad}px">${svg(icon.light, paths(icon.light.by)).replace('<svg ', '<svg width="100%" height="100%" ')}</div>`); await p.screenshot({ path: path.join(OUT, n), omitBackground: true, scale: 'css' }); };
  await shot('icon-48.png', 48, 0, 'transparent'); await shot('icon-180.png', 180, 24, '#ffffff');
  await b.close(); console.log(fs.readdirSync(OUT).map(f => f + ' ' + fs.statSync(path.join(OUT, f)).size).join('\n'));
})();
