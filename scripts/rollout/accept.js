/*
  scripts/rollout/accept.js - the browser half of a batch's acceptance (Stage 12, rollout.md section 7).
  Usage: node scripts/rollout/accept.js 404.html 500.html ...   (pages in design/)
  For every page at 360 and 1280, dark and light: the measured client width against the scroll
  width (overflow), elements past the app's right edge, targets under 44px, every visible text run
  whose ink (colour times the opacity of the element and every ancestor) falls under 4.5:1 (3:1 for
  large text), the h1 count, title, robots, the stand panel, console errors; plus a full-page shot
  acc-<page>-<w>-<theme>.png in $SHOTS. A target under 44 inside a sentence is exempt: read the list.
*/
const { chromium, newPage, ORIGIN, SHOTS } = require('./lib.js');
const pages = process.argv.slice(2);
function lum(c){const a=c.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];}
(async () => {
  const b = await chromium.launch(); const out = [];
  for (const f of pages) for (const w of [360, 1280]) for (const th of ['dark', 'light']) {
    const p = await newPage(b, w); const errs = [];
    await p.emulateMedia({ reducedMotion: 'reduce' });   /* a page is measured at rest: a name that is still arriving has no ink yet */
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', e => errs.push(String(e)));
    await p.goto(ORIGIN + '/design/' + f, { waitUntil: 'networkidle' });
    if (th === 'dark') await p.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    await p.waitForTimeout(150);
    const r = await p.evaluate(() => {
      const app = document.querySelector('.app') || document.body;
      const cw = document.documentElement.clientWidth, sw = document.documentElement.scrollWidth;
      const ab = app.getBoundingClientRect();
      const over = [...app.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > ab.right + 0.5); }).map(e => e.tagName + '.' + [...e.classList].join('.')).slice(0, 5);
      const small = [...app.querySelectorAll('a,button,input,select,textarea,label[for],summary')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width) return false; const s = getComputedStyle(e); if (s.visibility === 'hidden') return false; return (r.height < 44 && !(e.type === 'checkbox')) ; }).map(e => e.tagName + '.' + [...e.classList].join('.') + ' ' + Math.round(e.getBoundingClientRect().height) + ' "' + (e.textContent || e.value || '').trim().slice(0, 24) + '"').slice(0, 8);
      function rgba(s){const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0];}
      function bgOf(e){while(e){const c=rgba(getComputedStyle(e).backgroundColor);if(c.length<4||c[3]>0.99)return c.slice(0,3);e=e.parentElement;}return[0,0,0];}
      function op(e){let o=1;while(e){o*=parseFloat(getComputedStyle(e).opacity);e=e.parentElement;}return o;}
      const lows=[]; const walker=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){const t=walker.currentNode; if(!t.textContent.trim())continue; const e=t.parentElement; const st=getComputedStyle(e); if(st.display==='none'||st.visibility==='hidden'||!e.getClientRects().length)continue;
        const fg=rgba(st.color), bg=bgOf(e), o=(fg[3]===undefined?1:fg[3])*op(e); const c=fg.slice(0,3).map((v,i)=>v*o+bg[i]*(1-o));
        const L=x=>{const a=x.map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*a[0]+0.7152*a[1]+0.0722*a[2];};
        const l1=L(c),l2=L(bg),cr=(Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05); const big=parseFloat(st.fontSize)>=24||(parseFloat(st.fontSize)>=18.66&&+st.fontWeight>=700);
        if(cr<(big?3:4.5)) lows.push(t.textContent.trim().slice(0,30)+' '+cr.toFixed(2));}
      return { cw, sw, appW: Math.round(ab.width), over, small, lows: lows.slice(0,6), h1: document.querySelectorAll('h1').length, title: document.title, robots: (document.querySelector('meta[name=robots]')||{}).content, panel: !!document.querySelector('.ds-panel, #ds-panel .ds-panel-head, #ds-panel *') };
    });
    out.push({ f, w, th, ...r, errs });
    await p.screenshot({ path: SHOTS + `/acc-${f.replace('.html','')}-${w}-${th}.png`, fullPage: true });
    await p.context().close();
  }
  await b.close();
  for (const r of out) console.log(JSON.stringify(r));
})();
