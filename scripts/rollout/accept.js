/*
  scripts/rollout/accept.js - the browser half of a batch's acceptance (Stage 12, rollout.md section 7).
  Usage: node scripts/rollout/accept.js 404.html 500.html ...   (pages in design/; none named: all)
  For every page at 360 and 1280, dark and light: the measured client width against the scroll
  width (overflow), elements past the app's right edge, targets under 44px, every visible text run
  whose ink (colour times the opacity of the element and every ancestor) falls under 4.5:1 (3:1 for
  large text), the h1 count, title, robots, the stand panel, console errors; plus a full-page shot
  acc-<page>-<w>-<theme>.png in $SHOTS. A target under 44 inside a sentence is exempt: read the list.
  The JSON lines are the raw measurement, exempt cases included. Under them stands what FAILS, with a TOTAL,
  and the exit code is 1 when there is any. Not a failure, by wireframes/docs/conventions.md section 5 and
  the rule for disabled controls: a target whose hit box reaches 44 through its overlay (::before, ::after),
  a label, a checkbox, a citation chip, a link inside a sentence; the ink of a disabled control; a drawing
  (aria-hidden) cut by the edge of the page.
*/
const { chromium, newPage, pool, allPages, ORIGIN, SHOTS } = require('./lib.js');
const pages = process.argv.length > 2 ? process.argv.slice(2) : allPages();
function lum(c){const a=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];}
(async () => {
  const b = await chromium.launch();
  const jobs = pages.flatMap(f => [360, 1280].flatMap(w => ['dark', 'light'].map(th => [f, w, th])));
  const out = await pool(jobs, async ([f, w, th]) => {
    const p = await newPage(b, w); const errs = [];
    await p.emulateMedia({ reducedMotion: 'reduce' });   /* a page is measured at rest: a name that is still arriving has no ink yet */
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
    const resp = await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
    if (th === 'dark') await p.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await p.waitForTimeout(150);
    const r = await p.evaluate(() => {
      const app = document.querySelector('.app') || document.body;
      const cw = document.documentElement.clientWidth, sw = document.documentElement.scrollWidth;
      const ab = app.getBoundingClientRect();
      const over = [...app.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > ab.right + 0.5); }).map(e => e.tagName + '.' + [...e.classList].join('.')).slice(0, 5);
      const beyond = [...app.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > ab.right + 0.5 && !e.closest('[aria-hidden="true"], .thread-art'); }).map(e => 'past the edge: ' + e.tagName + '.' + [...e.classList].join('.'));
      const px = v => parseFloat(v) || 0;
      const hit = [...app.querySelectorAll('a,button,input,select,textarea,summary')].filter(e => {
        const r = e.getBoundingClientRect(), s = getComputedStyle(e); if (!r.width || s.visibility === 'hidden' || e.type === 'checkbox' || e.classList.contains('citechip')) return false;
        let H = r.height;   /* the hit box: the control and its transparent overlay, as in scripts/handoff/a11y.js */
        for (const ps of ['::before', '::after']) { const a = getComputedStyle(e, ps); if (a.content === 'none' || a.position !== 'absolute') continue; H = Math.max(H, s.position === 'static' ? px(a.height) : r.height - px(s.borderTopWidth) - px(s.borderBottomWidth) - px(a.top) - px(a.bottom)); }
        return H < 43.5 && !(s.display === 'inline' && e.parentElement.textContent.trim().length > e.textContent.trim().length + 2);
      }).map(e => 'target under 44: ' + e.tagName + '.' + [...e.classList].join('.') + ' ' + Math.round(e.getBoundingClientRect().height) + ' "' + (e.textContent || e.value || '').trim().slice(0, 24) + '"');
      const small = [...app.querySelectorAll('a,button,input,select,textarea,label[for],summary')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width) return false; const s = getComputedStyle(e); if (s.visibility === 'hidden') return false; return (r.height < 44 && !(e.type === 'checkbox')) ; }).map(e => e.tagName + '.' + [...e.classList].join('.') + ' ' + Math.round(e.getBoundingClientRect().height) + ' "' + (e.textContent || e.value || '').trim().slice(0, 24) + '"').slice(0, 8);
      function rgba(s){const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0];}
      function bgOf(e){while(e){const c=rgba(getComputedStyle(e).backgroundColor);if(c.length<4||c[3]>0.99)return c.slice(0,3);e=e.parentElement;}return[0,0,0];}
      function op(e){let o=1;while(e){o*=parseFloat(getComputedStyle(e).opacity);e=e.parentElement;}return o;}
      const lows=[], faint=[]; const walker=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){const t=walker.currentNode; if(!t.textContent.trim())continue; const e=t.parentElement; const st=getComputedStyle(e); if(st.display==='none'||st.visibility==='hidden'||!e.getClientRects().length)continue;
        const fg=rgba(st.color), bg=bgOf(e), o=(fg[3]===undefined?1:fg[3])*op(e); const c=fg.slice(0,3).map((v,i)=>v*o+bg[i]*(1-o));
        const L=x=>{const a=x.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];};
        const l1=L(c),l2=L(bg),cr=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05); const big=parseFloat(st.fontSize)>=24||(parseFloat(st.fontSize)>=18.66&&+st.fontWeight>=700);
        if(cr<(big?3:4.5)) { const x=t.textContent.trim().slice(0,30)+' '+cr.toFixed(2); lows.push(x); if(!e.closest(':disabled')) faint.push('contrast: '+x); }}
      return { cw, sw, appW: Math.round(ab.width), over, small, lows: lows.slice(0,6), h1: document.querySelectorAll('h1').length, title: document.title, robots: (document.querySelector('meta[name=robots]')||{}).content, panel: !!document.querySelector('.ds-panel, #ds-panel .ds-panel-head, #ds-panel *'), fails: [...beyond, ...hit, ...faint] };
    });
    const { fails, ...m } = r;
    if (resp.status() !== 200) fails.push('http ' + resp.status());
    if (m.cw !== w) fails.push('client width ' + m.cw);
    if (m.sw > m.cw) fails.push('horizontal scroll ' + m.sw + ' of ' + m.cw);
    if (m.h1 !== 1) fails.push('h1 ' + m.h1);
    if (!m.title) fails.push('no title');
    if (!m.robots) fails.push('no robots');
    if (!m.panel) fails.push('no stand panel');
    errs.forEach(e => fails.push('console: ' + e));
    await p.screenshot({ path: SHOTS + `/acc-${f.replace('.html','').replace(/\//g,'-')}-${w}-${th}.png`, fullPage: true });
    await p.context().close();
    return { m: { f, w, th, ...m, errs }, fails };
  });
  await b.close();
  for (const r of out) console.log(JSON.stringify(r.m));
  let total = 0;
  for (const r of out) for (const x of r.fails) { total++; console.log('FAIL ' + r.m.f + ' ' + r.m.w + ' ' + r.m.th + ': ' + x); }
  console.log('TOTAL failures ' + total); process.exitCode = total ? 1 : 0;
})();
