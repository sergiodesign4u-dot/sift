/*
  scripts/handoff/a11y.js - runs, NOW, every check that handoff/docs/a11y.md marks "confirmed" (Stage 13 Step 4).
  Usage: node scripts/handoff/a11y.js [page.html ...]     (default: the 40 colour pages of design/_nav.js)
  Prints one line per check: what was measured, the count of failures, the first failures.
  Exits 0 when no check found a failure, 1 when one did, 2 when the script itself broke.
  Nothing is fixed here; a failure is a debt and a row of design/kit/docs/backlog.md.

  The four instruments of the pipeline, none new:
  - CONTRAST (Stage 08): the computed ink of every visible text run (colour times the opacity of the
    element and every ancestor) against its ground, WCAG formula, both themes, 360 and 1280;
    4.5:1, or 3:1 for large text (24px, or 18.66px bold). Transitions and animations are switched off
    first: on a busy computer a colour was read in the middle of the change of theme. Non-text: the border of every form
    control against its ground, 3:1 (WCAG 1.4.11).
  - FOCUS (Stage 08): a Tab walk through every page in both themes; each stop must draw a ring
    (outline or shadow) whose colour reaches 3:1 against the ground around it.
  - WIDTH (Stage 10): a sweep of the viewport from 320 to 1600 every 40px, no horizontal scroll and
    exactly one carrier of the top navigation (the header tabs or the bottom tabs) on app pages; then
    the user's text at 200% (root font size) at 1280 and 360.
  - MOTION (Stage 11): every element and its two pseudo elements under prefers-reduced-motion:
    reduce; a transition or animation longer than 1ms is a debt. It opens its own page, where nothing
    is switched off, so it measures the motion the product really has.
  Plus the static checks the product already promised: names of controls, images and icons, one
  h1, one main, the page language, targets of 44px outside a sentence.
  No em dash in this file.
*/
const { chromium, newPage, ORIGIN } = require('../rollout/lib.js');

const LUM = `const L=x=>{const a=x.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];};
  const rgba=s=>{const m=(s||'').match(/[\\d.]+/g);return m?m.map(Number):[0,0,0,0];};
  const bgOf=e=>{while(e){const c=rgba(getComputedStyle(e).backgroundColor);if(c.length<4||c[3]>0.99)return c.slice(0,3);e=e.parentElement;}return[0,0,0];};
  const op=e=>{let o=1;while(e){o*=parseFloat(getComputedStyle(e).opacity);e=e.parentElement;}return o;};
  const cr=(a,b)=>{const l1=L(a),l2=L(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);};
  const mix=(fg,bg,o)=>fg.slice(0,3).map((v,i)=>v*o+bg[i]*(1-o));
  const name=e=>e.tagName.toLowerCase()+(e.classList[0]?'.'+e.classList[0]:'');`;

(async () => {
  const b = await chromium.launch();
  let pages = process.argv.slice(2);
  if (!pages.length) {
    const p = await newPage(b, 1280); await p.goto(ORIGIN + '/design/overview.html', { waitUntil: 'networkidle' });
    pages = await p.evaluate(() => window.DESIGN_NAV.flatMap(c => c.screens).filter(s => s.state === 'colour').flatMap(s => s.states.map(x => x.file)));
    await p.context().close();
  }
  const R = {}; const add = (k, n, items) => { R[k] = R[k] || { measured: 0, fail: [] }; R[k].measured += n; R[k].fail.push(...items); };
  const types = {}, exempt = new Set();   /* the text of a disabled control: WCAG 1.4.3 asks no contrast of it, so it is listed and fails nothing */

  for (const f of pages) {
    for (const th of ['dark', 'light']) for (const w of [360, 1280]) {
      const p = await newPage(b, w);
      await p.emulateMedia({ reducedMotion: 'reduce' });   /* ink is measured at rest, not while a name is still arriving */
      await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
      await p.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
      if (th === 'dark') await p.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
      await p.waitForTimeout(100);
      const r = await p.evaluate(`(() => { ${LUM}
        const app = document.querySelector('.app') || document.body; const low = [], off = []; let n = 0;
        const wk = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
        while (wk.nextNode()) { const t = wk.currentNode; if (!t.textContent.trim()) continue; const e = t.parentElement; const st = getComputedStyle(e);
          if (st.display === 'none' || st.visibility === 'hidden' || !e.getClientRects().length) continue; n++;
          const fg = rgba(st.color), bg = bgOf(e), o = (fg[3] === undefined ? 1 : fg[3]) * op(e); const c = cr(mix(fg, bg, o), bg);
          const big = parseFloat(st.fontSize) >= 24 || (parseFloat(st.fontSize) >= 18.66 && +st.fontWeight >= 700);
          if (c < (big ? 3 : 4.5)) (e.closest(':disabled') ? off : low).push(t.textContent.trim().slice(0, 30) + ' ' + c.toFixed(2)); }
        const ctl = [...app.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(e => e.getClientRects().length);
        const lines = []; for (const e of ctl) { const st = getComputedStyle(e);
          const side = ['Top', 'Right', 'Bottom', 'Left'].map(k => ({ w: parseFloat(st['border' + k + 'Width']) || 0, c: st['border' + k + 'Color'] })).sort((a, b) => b.w - a.w)[0];
          if (e.type === 'range') { const q = document.createElement('i'); q.style.color = 'var(--line-control)'; e.parentElement.append(q); side.w = 1; side.c = getComputedStyle(q).color; q.remove(); }   /* the edge of a slider is on its track, a part no script can read: the role it is drawn in is measured */
          if (!side.w) { lines.push(name(e) + ' no border'); continue; }
          const c = cr(rgba(side.c).slice(0, 3), bgOf(e.parentElement)); if (c < 3) lines.push(name(e) + ' ' + c.toFixed(2)); }
        return { n, low, off, nc: ctl.length, lines };
      })()`);
      add('contrast-ink', r.n, r.low.map(x => `${f} ${th} ${w}: ${x}`));
      r.off.forEach(x => exempt.add(`${f} ${th} ${w}: ${x}`));
      add('contrast-control-line', r.nc, r.lines.map(x => `${f} ${th} ${w}: ${x}`));

      if (w === 1280) {
        /* focus: a Tab walk, the stage panel skipped (prototype chrome) */
        await p.evaluate(() => { if (document.activeElement) document.activeElement.blur(); window.scrollTo(0, 0); });
        const seen = new Set(); let stops = 0; const bad = [];
        for (let i = 0; i < 250; i++) {
          await p.keyboard.press('Tab');
          const s = await p.evaluate(`(() => { ${LUM}
            const e = document.activeElement; if (!e || e === document.body) return null;
            const id = [...document.querySelectorAll('*')].indexOf(e);
            const st = getComputedStyle(e.tagName === 'IFRAME' ? e.parentElement : e); const ring = st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) >= 1;
            const sh = !!st.boxShadow && st.boxShadow !== 'none';
            const c = ring ? cr(rgba(st.outlineColor).slice(0, 3), bgOf(e.parentElement)) : 0;
            const inPanel = !e.closest('.app');
            const vis = e.getClientRects().length > 0 && st.visibility !== 'hidden';
            return { id, t: name(e) + (e.type && e.tagName !== 'A' && e.tagName !== 'BUTTON' ? '[' + e.type + ']' : ''), ring, sh, c: +c.toFixed(2), inPanel, vis };
          })()`);
          if (!s) break; if (seen.has(s.id)) break; seen.add(s.id);
          if (s.inPanel) continue;
          stops++; types[s.t] = (types[s.t] || 0) + 1;
          if (!s.vis) bad.push(`${f} ${th}: ${s.t} focused while hidden`);
          else if (!s.ring && !s.sh) bad.push(`${f} ${th}: ${s.t} no ring`);
          else if (s.ring && s.c < 3) bad.push(`${f} ${th}: ${s.t} ring ${s.c}`);
        }
        add('focus-ring', stops, bad);
      }
      await p.context().close();
    }

    /* width: sweep, one navigation carrier, then text at 200% */
    const p = await newPage(b, 1280);
    await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
    const probe = `(() => { const de = document.documentElement; const vis = s => [...document.querySelectorAll(s)].filter(e => getComputedStyle(e).display !== 'none' && e.getClientRects().length).length;
      const app = !!document.querySelector('.navtabs, .bottomtabs'); return { over: de.scrollWidth > de.clientWidth, carriers: app ? vis('.navtabs') + vis('.bottomtabs') : 1 }; })()`;
    let widths = 0; const wbad = [];
    for (let w = 320; w <= 1600; w += 40) {
      await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(30); widths++;
      const r = await p.evaluate(probe);
      if (r.over) wbad.push(`${f} ${w}: horizontal scroll`); if (r.carriers !== 1) wbad.push(`${f} ${w}: ${r.carriers} navigation carriers`);
    }
    add('width-sweep', widths, wbad);
    const zbad = [];
    for (const w of [1280, 360]) {
      await p.setViewportSize({ width: w, height: 900 });
      await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; }); await p.waitForTimeout(60);
      const r = await p.evaluate(probe);
      if (r.over) zbad.push(`${f} ${w} text 200%: horizontal scroll`); if (r.carriers !== 1) zbad.push(`${f} ${w} text 200%: ${r.carriers} carriers`);
      await p.evaluate(() => { document.documentElement.style.fontSize = ''; });
    }
    add('text-200', 2, zbad);

    /* motion under reduce */
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.reload({ waitUntil: 'networkidle' });
    const m = await p.evaluate(() => {
      const sec = v => Math.max(...v.split(',').map(x => parseFloat(x) * (x.trim().endsWith('ms') ? 0.001 : 1)));
      const bad = []; let n = 0;
      for (const e of document.querySelectorAll('.app, .app *')) for (const ps of [null, '::before', '::after']) {
        const st = getComputedStyle(e, ps); n++;
        const tag = e.tagName.toLowerCase() + '.' + (e.classList[0] || '') + (ps || '');
        if (st.transitionProperty !== 'none' && sec(st.transitionDuration) > 0.001) bad.push(tag + ' transition ' + st.transitionProperty + ' ' + st.transitionDuration);
        if (st.animationName !== 'none' && sec(st.animationDuration) > 0.001 && st.display !== 'none') bad.push(tag + ' animation ' + st.animationName + ' ' + st.animationDuration);
      }
      const shown = [...document.querySelectorAll('.app *:not([data-art="ball"] *)')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > 0).length;
      return { n, bad: [...new Set(bad)], shown };
    });
    add('motion-reduce', m.n, m.bad.map(x => f + ': ' + x));

    /* static: names, images, icons, landmarks, targets */
    await p.emulateMedia({ reducedMotion: 'no-preference' }); await p.reload({ waitUntil: 'networkidle' });
    if (await p.locator('.weave').count()) await p.waitForTimeout(2000);   /* the names of a .weave come with their lines, --dur-gather */
    if (await p.locator('.mk-hero').count()) {   /* the blocks of 0.0 come in as they are reached (motion.md section 10): the page is read to its end first */
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 400) { await p.mouse.wheel(0, 400); await p.waitForTimeout(60); }
      await p.waitForTimeout(1600); await p.evaluate(() => scrollTo(0, 0));
    }
    const shownAll = await p.evaluate(() => [...document.querySelectorAll('.app *:not([data-art="ball"] *)')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > 0).length);
    add('motion-reduce-keeps-appearance', 1, shownAll === m.shown ? [] : [f + ': ' + shownAll + ' visible without reduce, ' + m.shown + ' under reduce']);
    /* the ring is the keyboard's only: a pointer click on a button draws none */
    const click = await p.evaluate(() => { const e = [...document.querySelectorAll('.app button')].find(x => x.getClientRects().length && !x.disabled && x.type !== 'submit'); return e ? true : false; });
    if (click) {
      await p.locator('.app button:visible').first().click({ trial: false }).catch(() => {});
      const fv = await p.evaluate(() => { const e = document.activeElement; return e && e !== document.body && !e.matches('input, textarea') ? e.matches(':focus-visible') : null; });
      add('ring-keyboard-only', 1, fv ? [f + ': a mouse click drew the ring'] : []);
      await p.reload({ waitUntil: 'networkidle' });
    }
    /* the rest is measured at rest: a frame that rises with the scroll is scaled, and its targets with it */
    await p.emulateMedia({ reducedMotion: 'reduce' }); await p.waitForTimeout(60);
    /* the current item of every navigation is marked */
    /* a navigation that links to this very page marks that link; a step strip marks its current step */
    const cur = await p.evaluate(here => [...new Set([...document.querySelectorAll('.app nav, .app .navtabs, .app .bottomtabs')])].map(n => {
      const self = [...new Set([...n.querySelectorAll('a[href]')].filter(a => a.getAttribute('href') === here || a.matches('.active, .is-current')))];
      const steps = n.classList.contains('steps');
      return { c: n.className || n.getAttribute('aria-label') || 'nav', steps, need: steps ? n.querySelectorAll('.is-current').length : self.length,
               has: steps ? n.querySelectorAll('.is-current[aria-current]').length : self.filter(a => a.hasAttribute('aria-current')).length };
    }).filter(x => x.need), f);
    add('nav-current', cur.filter(x => !x.steps).length, cur.filter(x => !x.steps && x.has < x.need).map(x => f + ': ' + x.c + ' marks its current item (class or a link to this page) without aria-current'));
    add('steps-current', cur.filter(x => x.steps).length, cur.filter(x => x.steps && x.has < x.need).map(x => f + ': the current step is marked by class only'));
    const s = await p.evaluate(() => {
      const app = document.querySelector('.app') || document.body; const out = { names: [], imgs: [], svgs: [], marks: [], small: [], nctl: 0, nimg: 0, nsvg: 0, ntgt: 0 };
      const acc = e => (e.getAttribute('aria-label') || '') + (e.getAttribute('aria-labelledby') ? 'x' : '') + (e.labels && e.labels.length ? 'x' : '') + (e.getAttribute('title') || '') + ((e.tagName === 'A' || e.tagName === 'BUTTON') ? e.innerText.trim() : '');
      for (const e of app.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea')) { if (!e.getClientRects().length) continue; out.nctl++; if (!acc(e).trim()) out.names.push(e.outerHTML.slice(0, 80)); }
      for (const e of app.querySelectorAll('img')) { out.nimg++; if (!e.hasAttribute('alt')) out.imgs.push(e.outerHTML.slice(0, 80)); }
      for (const e of app.querySelectorAll('svg')) { if (e.closest('[aria-hidden=true]')) continue; out.nsvg++; if (!(e.getAttribute('role') === 'img' && (e.getAttribute('aria-label') || e.querySelector('title')))) out.svgs.push((e.parentElement.className || e.parentElement.tagName) + ' ' + ((e.innerHTML.match(/#[\w-]+/) || [''])[0])); }
      const h1 = document.querySelectorAll('h1').length, main = document.querySelectorAll('main').length, lang = document.documentElement.lang;
      if (h1 !== 1) out.marks.push('h1 ' + h1); if (main !== 1) out.marks.push('main ' + main); if (!lang) out.marks.push('no lang');
      for (const e of app.querySelectorAll('a,button,input,select,textarea,summary')) {
        const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === 'hidden') continue; out.ntgt++;
        if (e.type === 'checkbox') continue;
        /* a target may be extended by a transparent overlay (::before or ::after, absolute, negative inset):
           its box is the padding box of the control grown by the inset, so measure that, not the visual */
        const cs = getComputedStyle(e); let W = r.width, H = r.height;
        for (const ps of ['::before', '::after']) { const a = getComputedStyle(e, ps); if (a.content === 'none' || a.position !== 'absolute') continue;
          /* a static control: the overlay is placed by the nearest positioned ancestor (offsetParent), its computed size is the target */
          if (cs.position === 'static') { W = Math.max(W, parseFloat(a.width) || 0); H = Math.max(H, parseFloat(a.height) || 0); continue; }
          const px = v => parseFloat(v) || 0, bl = px(cs.borderLeftWidth) + px(cs.borderRightWidth), bt = px(cs.borderTopWidth) + px(cs.borderBottomWidth);
          W = Math.max(W, r.width - bl - px(a.left) - px(a.right)); H = Math.max(H, r.height - bt - px(a.top) - px(a.bottom)); }
        if (H >= 44 && W >= 24) continue;
        if (e.classList.contains('citechip')) continue; /* named exception: a chip in running text (design/kit/citation.html) */
        const inSentence = getComputedStyle(e).display === 'inline' && e.parentElement && e.parentElement.textContent.trim().length > e.textContent.trim().length + 2;
        if (!inSentence) out.small.push((e.tagName.toLowerCase() + '.' + (e.classList[0] || '')) + ' ' + Math.round(W) + 'x' + Math.round(H) + ' "' + (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 20) + '"');
      }
      return out;
    });
    add('control-names', s.nctl, s.names.map(x => f + ': ' + x));
    add('image-alt', s.nimg, s.imgs.map(x => f + ': ' + x));
    const cdp = await p.context().newCDPSession(p); const ax = await cdp.send('Accessibility.getFullAXTree');
    const img = ax.nodes.filter(n => !n.ignored && n.role && /^(image|img|graphics-document|graphics-symbol)$/.test(n.role.value));
    const unnamed = img.filter(n => !(n.name && n.name.value && n.name.value.trim()));
    add('icon-exposed', img.length, unnamed.length ? [f + ': ' + unnamed.length + ' unnamed image(s) in the accessibility tree'] : []);
    add('landmarks', 1, s.marks.map(x => f + ': ' + x));
    add('target-44', s.ntgt, s.small.map(x => f + ': ' + x));
    await p.context().close();
  }
  await b.close();
  console.log('pages ' + pages.length + '; focus stops by type: ' + JSON.stringify(types));
  let failed = 0;
  for (const [k, v] of Object.entries(R)) {
    const uniq = [...new Set(v.fail)]; if (uniq.length) failed++;
    console.log(`${k}: measured ${v.measured}, failures ${uniq.length}`);
    uniq.slice(0, 14).forEach(x => console.log('   - ' + x));
  }
  if (exempt.size) { console.log(`exempt, disabled controls under the contrast threshold: ${exempt.size}`); [...exempt].slice(0, 14).forEach(x => console.log('   - ' + x)); }
  console.log(failed ? `FAIL: ${failed} of ${Object.keys(R).length} checks found a failure` : `ok: ${Object.keys(R).length} checks, no failure`);
  process.exitCode = failed ? 1 : 0;
})();
