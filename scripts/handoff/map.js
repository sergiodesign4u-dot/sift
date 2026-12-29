/*
  scripts/handoff/map.js - takes handoff/docs/map.md from the code, never from memory (Stage 13 Step 3).
  Usage: node scripts/handoff/map.js        (rewrites handoff/docs/map.md; prints the idle control)

  Three sources, all in the repository:
  - screen -> component: the classes of the system worn inside .app of each colour page
    (design/*.html, read rendered, so a class added by a script would count too);
  - component -> tokens: every var(--*) in design/system/components/<name>.css, in the patterns, in
    base.css, one-off.css and fonts.css, comments stripped;
  - zone -> key: every visible text run (and aria-label, placeholder) of the page looked up in
    voice/docs/microcopy.md (the sections, never the logs); the run's zone is the row it belongs to,
    and its component is the innermost element around it that wears a class of the system.
  The reverse list (token -> pages) is the INVERSION of the table: page -> components -> tokens they
  read -> the tokens those point at in tokens.css (both themes, any depth). Not a second pass.
  Every page is read at rest: less motion is asked for and a page is taken when two readings in a row are
  the same. Until 2026-12-29 the entrance of 0.0 was running while it was read, its headings cut into lines
  (SplitText), and a line of a heading was found in a row it does not belong to, now one row, now another.
  Reads only; writes only handoff/docs/map.md. No em dash in this file or in its output.
*/
const { chromium, newPage, ORIGIN, ROOT } = require('../rollout/lib.js');
const fs = require('fs');
const path = require('path');

const SYS = path.join(ROOT, 'design/system');
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const norm = s => s.replace(/’/g, "'").replace(/`/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

/* ---- 1. the css: who owns which class, who reads which token ---- */
const cssFiles = [
  ...fs.readdirSync(path.join(SYS, 'components')).filter(f => f.endsWith('.css')).sort().map(f => 'components/' + f),
  ...fs.readdirSync(path.join(SYS, 'patterns')).filter(f => f.endsWith('.css')).sort().map(f => 'patterns/' + f),
  'base.css', 'one-off.css', 'fonts.css'];
const unit = f => f.replace(/^components\//, '').replace(/\.css$/, '');
const files = {}; const owner = {}; const mediaLits = {};
for (const f of cssFiles) {
  const s = strip(fs.readFileSync(path.join(SYS, f), 'utf8'));
  const classes = new Set();
  for (const m of s.matchAll(/([^{}]+)\{/g)) {
    if (m[1].trim().startsWith('@')) continue;
    for (const part of m[1].split(',')) { const c = part.match(/\.([a-zA-Z][\w-]*)/); if (c) classes.add(c[1]); }
  }
  const reads = [...new Set([...s.matchAll(/var\((--[\w-]+)/g)].map(m => m[1]))].sort();
  for (const m of s.matchAll(/@media[^{]*\(\s*(?:min|max)-width:\s*([\d.]+rem)\s*\)/g)) (mediaLits[m[1]] = mediaLits[m[1]] || new Set()).add(unit(f));
  const local = [...new Set([...s.matchAll(/(?:^|[;{\s])(--[\w-]+)\s*:/g)].map(m => m[1]))];
  files[unit(f)] = { file: 'design/system/' + f, classes: [...classes], reads, local };
  for (const c of classes) (owner[c] = owner[c] || []).push(unit(f));
}
/* A class declared by two files belongs to the file it is named after, else to the first. */
for (const c of Object.keys(owner)) if (owner[c].length > 1) owner[c] = [owner[c].find(u => c.startsWith(u)) || owner[c][0]];

const tok = strip(fs.readFileSync(path.join(SYS, 'tokens.css'), 'utf8'));
const tokRaw = fs.readFileSync(path.join(SYS, 'tokens.css'), 'utf8');
/* Levels by position in the commented file: before the SEMANTIC banner is primitive. */
const semNames = new Set([...tokRaw.slice(tokRaw.indexOf('= SEMANTIC =')).matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
const primNames = new Set([...strip(tokRaw.slice(0, tokRaw.indexOf('= SEMANTIC ='))).matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
const darkAt = tok.indexOf('[data-theme="dark"]'), lessAt = tok.indexOf('prefers-reduced-motion: reduce');
const defs = {}; const edges = {}; const values = {};
for (const m of tok.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
  const name = m[1];
  const block = m.index > darkAt ? 'dark' : (m.index > lessAt && lessAt > 0 ? 'less motion' : 'root');
  defs[name] = defs[name] || { level: primNames.has(name) ? 'primitive' : 'semantic', blocks: new Set() };
  defs[name].blocks.add(block); if (block === 'root') values[name] = m[2].trim();
  for (const r of m[2].matchAll(/var\((--[\w-]+)/g)) (edges[name] = edges[name] || new Set()).add(r[1]);
}
const closure = names => { const seen = new Set(); const st = [...names]; while (st.length) { const n = st.pop(); if (seen.has(n)) continue; seen.add(n); for (const e of edges[n] || []) st.push(e); } return seen; };

/* ---- 2. the microcopy rows, by table header (sections only, never the logs) ---- */
let mcRaw = fs.readFileSync(path.join(ROOT, 'voice/docs/microcopy.md'), 'utf8');
mcRaw = mcRaw.slice(0, mcRaw.indexOf('\n## Divergences')) + mcRaw.slice(mcRaw.indexOf('\n## User content'), mcRaw.indexOf('\n## Rewrite log'));
const rows = []; { let sec = null, hdr = null; const L = mcRaw.split('\n');
  L.forEach((l, i) => {
    const h = l.match(/^## (\S+)/); if (h) { sec = h[1].replace(/\.$/, ''); if (sec === 'User') sec = 'UGC'; hdr = null; return; }
    if (!l.startsWith('| ')) return;
    const c = l.trim().slice(2, -2).split(' | ').map(x => x.trim());
    if (L[i + 1] && L[i + 1].startsWith('|--')) { hdr = c; return; }
    if (!hdr || /^-+$/.test(c[0])) return;
    const d = Object.fromEntries(hdr.map((k, j) => [k, c[j] || '']));
    const screen = d.Screen || (sec === 'A' ? 'global' : sec === '0' ? 'Home (0.0)' : '');
    const text = d.Line || d.Text || c[1] || c[0];
    rows.push({ sec, screen, zone: d.Zone || '', text: norm(text), segs: text.split(/ \/ |; /).map(x => norm(x.replace(/\s*\([^)]*\)\s*$/, ''))) });
  }); }
const home = norm(fs.readFileSync(path.join(ROOT, 'ia/docs/pages/home.md'), 'utf8'));
const labels = s => s.split(/,\s+(?=[A-Z0-9])/).map(x => x.trim());
const keyOf = r => r.sec === 'A' ? 'mc §A · ' + r.zone : r.sec === 'UGC' ? 'mc UGC list' : 'mc §' + r.sec + ' ' + r.screen + ' · ' + r.zone;
const SHELL = new Set(['app-header', 'bottom-tabs', 'app-footer', 'site-footer', 'public-bar']);

(async () => {
  const b = await chromium.launch(); const p = await newPage(b, 1280);
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.goto(ORIGIN + '/design/kit/overview.html', { waitUntil: 'networkidle' });
  const kit = await p.evaluate(() => (window.KIT_NAV && window.KIT_NAV.components) || []);
  const level = {}; for (const k of kit) if (k.css) level[k.css.replace(/\.css$/, '')] = k.level;
  await p.goto(ORIGIN + '/design/overview.html', { waitUntil: 'networkidle' });
  const nav = await p.evaluate(() => window.DESIGN_NAV);
  const hubNodes = await p.evaluate(() => [...document.querySelectorAll('#coverage .ov-tile-node')].map(e => e.textContent.trim()));
  const pages = []; const screens = [];
  for (const cl of nav) for (const s of cl.screens) {
    screens.push({ key: s.key, label: s.label, state: s.state, why: s.why });
    if (s.state === 'colour') for (const st of s.states) pages.push({ file: st.file, cluster: cl.id, node: s.key, screen: s.label, state: st.key, stateLabel: st.label, over: st.over });
  }
  const owned = Object.keys(owner);
  for (const pg of pages) {
    await p.goto(ORIGIN + '/design/' + pg.file, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const read = () => p.evaluate(owned => {
      const app = document.querySelector('.app');
      const own = e => [...(e.classList || [])].filter(c => owned.includes(c));
      const inner = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const o = own(x); if (o.length) return o; } return []; };
      const chain = e => { const o = []; for (let x = e; x && x !== document.body; x = x.parentElement) o.push(...own(x)); return o; };
      const comps = [app, ...app.querySelectorAll('*')].flatMap(own);
      const runs = [];
      const w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const pe = n.parentElement; if (pe.closest('svg,script,style,.legal-prose,.legal-body')) continue;
        const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t.length < 2 || pe.offsetParent === null) continue;
        runs.push({ t, cls: inner(pe), up: chain(pe) });
      }
      app.querySelectorAll('[aria-label],[placeholder]').forEach(e => { for (const t of [e.getAttribute('aria-label'), e.getAttribute('placeholder')]) if (t) runs.push({ t, cls: inner(e), up: chain(e) }); });
      const controls = [...app.querySelectorAll('a[href],button,input,select,textarea,label,[role=button]')].filter(e => e.offsetParent !== null);
      const bare = controls.filter(e => { const o = inner(e); return !o.length || o.every(c => c === 'app' || c === 'appmain'); }).map(e => e.outerHTML.slice(0, 80));
      return { comps: [...new Set(comps)], runs, controls: controls.length, bare, panel: !!document.querySelector('.ds-panel') };
    }, owned);
    let now = await read(), was, tries = 0;
    do { if (++tries > 20) throw new Error(pg.file + ' does not come to rest'); was = now; await p.waitForTimeout(100); now = await read(); } while (JSON.stringify(now) !== JSON.stringify(was));
    Object.assign(pg, now);
  }
  await b.close();

  /* ---- 3. the join: run -> microcopy row, run -> innermost component ---- */
  /* A page that stands on another screen (`over` in design/_nav.js: 8.3, 8.4): a run outside the
     components it adds is the text of the screen behind and is keyed as on that screen (H13-24). */
  const unitsOf = f => new Set((pages.find(x => x.file === f) || { comps: [] }).comps.map(c => owner[c][0]));
  for (const pg of pages.slice().sort((a, b) => !!a.over - !!b.over)) {
    const base = pg.over && pages.find(x => x.file === pg.over);
    if (pg.over && !base) throw new Error(pg.file + ' stands over ' + pg.over + ', which is not registered');
    const behind = base && unitsOf(pg.over);
    const sec = pg.cluster; const cnt = {};
    const rs = pg.runs.map(r => ({ t: norm(r.t), comp: [...new Set(r.cls.map(c => owner[c][0]))].sort(), up: r.up.map(c => owner[c][0]) }));
    for (const r of rs) for (const rw of rows) if (rw.sec === sec && (rw.segs.includes(r.t) || rw.text.includes(r.t))) for (const l of new Set(labels(rw.screen))) cnt[l] = (cnt[l] || 0) + 1;
    const own = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0]; pg.own = own && own[0];
    pg.units = [...new Set(pg.comps.map(c => owner[c][0]))].sort();
    pg.items = [];
    for (const r of rs) {
      const shellUnit = r.up.find(c => SHELL.has(c)) || null; const shell = !!shellUnit;
      const back = base && r.up.every(u => behind.has(u)) ? base : null;
      const rsec = back ? back.cluster : sec, rown = back ? back.own : pg.own;
      const isData = /^[\d,.\s=n+%-]+$/.test(r.t) || r.t.length < 3;
      const ex = rows.filter(rw => rw.segs.includes(r.t) || rw.text === r.t), sub = isData ? [] : rows.filter(rw => !ex.includes(rw) && rw.text.includes(r.t));
      if (isData) { pg.items.push({ key: 'data', comp: r.comp.length ? r.comp : ['(frame)'], shell, shellUnit }); continue; }
      const AB = rw => rw.sec === 'A' || rw.sec === 'B', OWN = rw => rw.sec === rsec && labels(rw.screen).includes(rown), SEC = rw => rw.sec === rsec, UGC = rw => rw.sec === 'UGC';
      const pub = shellUnit === 'site-footer' || shellUnit === 'public-bar';
      const tiers = shell
        ? [[ex, rw => rw.sec === (pub ? 'B' : 'A')], [ex, AB], [sub, AB], [ex, OWN], [sub, OWN], [ex, SEC], [sub, SEC]]
        : [[ex, OWN], [sub, OWN], [ex, AB], [ex, SEC], [sub, SEC], [sub, AB], [ex, UGC], [sub, UGC]];
      let pick = null; let cands = [];
      for (const [C, f] of tiers) {
        const x = C.filter(f); if (!x.length) continue;
        const hint = shellUnit && shellUnit.replace(/^(app|site)-/, '').replace('-', ' ');
        pick = (hint && x.find(rw => rw.zone.toLowerCase().includes(hint))) || x[0]; cands = [...ex, ...sub].filter(f); break;
      }
      if (!pick && (ex[0] || sub[0])) pick = ex[0] || sub[0];
      const key = pick ? keyOf(pick) : ((back || pg).file === 'index.html' && home.includes(r.t) ? 'ia/docs/pages/home.md (SEO copy)' : null);
      pg.items.push({ key, comp: r.comp.length ? r.comp : ['(frame)'], shell, shellUnit, cands: cands.map(keyOf) });
    }
    /* A component's runs on one page belong to one zone more often than not: where a run could be
       read in two rows of the same tier, it takes the zone its component carries most on the page. */
    const major = {};
    for (const it of pg.items) if (it.key && it.key !== 'data') { const u = it.comp.join(','); major[u] = major[u] || {}; major[u][it.key] = (major[u][it.key] || 0) + 1; }
    for (const it of pg.items) {
      if (!it.cands || it.cands.length < 2) continue;
      const m = major[it.comp.join(',')]; if (!m) continue;
      const best = it.cands.filter(k => m[k]).sort((a, b) => m[b] - m[a])[0];
      if (best && m[best] > (m[it.key] || 0)) it.key = best;
    }
  }

  /* ---- 4. the inversion ---- */
  const allTokens = Object.keys(defs).sort();
  const tokPages = {}; const tokVia = {};
  for (const pg of pages) for (const u of pg.units) for (const t of files[u].reads) {
    if (!defs[t]) continue;
    for (const x of closure([t])) { (tokPages[x] = tokPages[x] || new Set()).add(pg.file); (tokVia[x] = tokVia[x] || new Set()).add(x === t ? 'direct' : t); }
  }
  const literal = allTokens.filter(t => !tokPages[t] && mediaLits[values[t]]);
  for (const t of literal) for (const pg of pages) if (pg.units.some(u => mediaLits[values[t]].has(u))) { (tokPages[t] = tokPages[t] || new Set()).add(pg.file); (tokVia[t] = tokVia[t] || new Set()).add('literal'); }
  const dead = allTokens.filter(t => !tokPages[t]);
  const indexCss = fs.readFileSync(path.join(SYS, 'index.css'), 'utf8');
  const everywhere = Object.keys(files).filter(u => !files[u].classes.length && indexCss.includes(files[u].file.replace('design/system/', '')));
  for (const pg of pages) pg.units.push(...everywhere);
  const unworn = Object.keys(files).filter(u => !pages.some(pg => pg.units.includes(u)));
  const notOnHub = screens.filter(s => !hubNodes.includes(s.key)).map(s => s.key);
  const bare = pages.flatMap(pg => pg.bare.map(x => pg.file + ': ' + x));
  const isLocal = r => Object.values(files).some(g => g.local.includes(r));
  const undeclared = [...new Set(Object.values(files).flatMap(f => f.reads.filter(r => !defs[r] && !isLocal(r))))];
  const localVars = [...new Set(Object.values(files).flatMap(f => f.reads.filter(r => !defs[r] && isLocal(r))))];
  const unmatched = pages.reduce((a, pg) => a + pg.items.filter(i => !i.key).length, 0);
  const dataRuns = pages.reduce((a, pg) => a + pg.items.filter(i => i.key === 'data').length, 0);

  /* ---- 5. write ---- */
  const N = pages.length;
  const pagesStr = set => set.size === N ? 'all ' + N : set.size + ': ' + [...set].sort().map(f => f.replace('.html', '')).join(', ');
  const shellUnits = [...SHELL].filter(u => files[u]);
  const out = []; const w = s => out.push(s);
  const inMap = screens.filter(s => s.state === 'colour'), notK = screens.filter(s => s.state !== 'colour');
  w('# Map - Sift handoff');
  w('');
  w('*Stage 13, Step 3. What every colour page is assembled from: screen, zone, component, tokens, microcopy key; and the');
  w('reverse, token to pages. **Generated** by `node scripts/handoff/map.js` from the code: do not edit it by hand, change the');
  w('code and run the script again. Its visible place: `handoff/handoff.html`, sections "Map" and "What moves if a token');
  w('changes" (Step 5).*');
  w('');
  w('*Internal document, English. No em dash anywhere in this file.*');
  w('');
  w('## How to read this file');
  w('');
  w('- **The chain is taken, not recalled.** Screen to component: the classes of the system worn inside `.app` of each page,');
  w('  read rendered. Component to tokens: the `var(--*)` of its css file, comments stripped. Zone to key: each visible text');
  w('  run of the page found in `voice/docs/microcopy.md`; the row it belongs to is the zone, and the innermost element around');
  w('  it that wears a class of the system is its component.');
  w('- **A key** is written `mc §<section> <screen> · <zone>`: the row of `voice/docs/microcopy.md` whose first two cells are');
  w('  that screen and that zone (section A has no screen column: `mc §A · <zone>`). `mc UGC list` is the list of user');
  w('  content and synthesis output that is never rewritten. A run of 0.0 owned by its IA node is keyed `ia/docs/pages/home.md`.');
  w('- **Tokens are one hop away, not repeated on each row:** a component reads the same tokens on every page, so section 3');
  w('  holds them once per component and section 5 inverts them to pages.');
  w('- **Writing a line for a screen that is not here yet:** how to write it is `voice/docs/voice.md` (the principles and the');
  w('  forbidden list); where it is kept is `voice/docs/microcopy.md` (a row in the screen\'s section; a shared line lives once).');
  w('- **A composed line** (fixed words and data in one run, such as a row meta): the fixed words are the row\'s and voice governs');
  w('  them; the data inside (a count, a name, a date, a title) is user content or synthesis output, `[UGC]`, never rewritten');
  w('  (the Legend of `microcopy.md`: voice governs the interface around user content, not the content inside it). A run that');
  w('  is only data (a count, a rank) has no row of its own and is counted in section 6, not listed as a zone.');
  w('- **Not tokens:** ' + localVars.map(t => '`' + t + '`').join(', ') + ' are custom properties a component declares and reads itself');
  w('  (`--frame-inset` is the page frame, declared by `screen-shell` on `.app`).');
  w('');
  w('## 1. Roll call');
  w('');
  w(`Screens in \`design/_nav.js\`: **${screens.length} = in the map ${inMap.length} (${N} pages with their states) + deliberately not ${notK.length}**.`);
  w('');
  w('| Screen | Why it is not in the map |');
  w('|---|---|');
  for (const s of notK) w(`| ${s.key} ${s.label} | ${(s.why || s.state).replace(/\|/g, '/')} |`);
  w('');
  w('## 2. Global rows');
  w('');
  w('The text of the shell lives in sections A and B of `microcopy.md`, which have no column of screens by construction: it');
  w('stands on every page that carries the shell. One row each, not one per page.');
  w('');
  w('| Zone | Component | Pages | Keys |');
  w('|---|---|---|---|');
  for (const u of shellUnits) {
    const ps = new Set(pages.filter(pg => pg.units.includes(u)).map(pg => pg.file));
    if (!ps.size) continue;
    const keys = [...new Set(pages.flatMap(pg => pg.items.filter(i => i.shellUnit === u && i.key && i.key !== 'data').map(i => i.key)))].sort();
    w(`| global | \`${u}\` | ${pagesStr(ps)} | ${keys.map(k => '`' + k + '`').join('; ') || 'no text'} |`);
  }
  const panelOn = pages.filter(pg => pg.panel).length;
  w(`| global, outside the product | the stage panel (\`ds-panel\`), rendered by \`design/_nav.js\`, styled by \`design/_panel.css\` | ${panelOn === N ? 'all ' + N : panelOn} | none: prototype chrome on \`--pf-*\`, never in the system and never in \`microcopy.md\` |`);
  w('');
  w('## 3. Component to tokens');
  w('');
  w('Every file of `design/system/` a page wears, with the tokens it reads directly. Level: 1 atom, 2 molecule, 3 organism');
  w('(`design/kit/_nav.js`); "frame" is the page frame (`base.css`, `one-off.css`, `fonts.css`).');
  w('');
  w('| Component | File | Level | Pages | Tokens read |');
  w('|---|---|---|--:|---|');
  for (const u of Object.keys(files)) {
    const n = pages.filter(pg => pg.units.includes(u)).length;
    const tk = files[u].reads.filter(r => defs[r]);
    w(`| \`${u}\` | \`${files[u].file}\` | ${level[u] || (u.startsWith('patterns/') ? 'pattern' : everywhere.includes(u) ? 'frame, loaded by index.css' : 'frame')} | ${n} | ${tk.map(t => '`' + t + '`').join(' ') || 'none'} |`);
  }
  w('');
  w('## 4. Screen, zone, component, key');
  w('');
  w('One table per page, the shell left out (section 2). A row is one element: the zone it carries and its component. Elements');
  w('with no text of their own (an icon slot, a frame, a rule) are listed together under "no text".');
  for (const pg of pages) {
    w('');
    w(`### ${pg.node} ${pg.screen}, ${pg.stateLabel} (\`design/${pg.file}\`)`);
    w('');
    w('| Zone (key) | Component |');
    w('|---|---|');
    const seen = new Set(); const textUnits = new Set();
    for (const i of pg.items) {
      if (i.shell) continue;
      i.comp.forEach(c => textUnits.add(c));
      if (i.key === 'data') continue;
      const k = (i.key || '?') + '|' + i.comp.join(', ');
      if (seen.has(k)) continue; seen.add(k);
      w(`| ${i.key ? '`' + i.key + '`' : '**not found in microcopy.md**'} | ${i.comp.map(c => '`' + c + '`').join(', ')} |`);
    }
    const inShellOnly = new Set(pg.items.filter(i => i.shell).flatMap(i => i.comp).filter(c => !pg.items.some(j => !j.shell && j.comp.includes(c))));
    const silent = pg.units.filter(u => !SHELL.has(u) && !textUnits.has(u) && !inShellOnly.has(u));
    if (silent.length) w(`| no text | ${silent.map(c => '`' + c + '`').join(', ')} |`);
  }
  w('');
  w('## 5. What moves if a token changes');
  w('');
  w('The inversion of sections 3 and 4: a token stands on a page when a component on that page reads it, or reads a token');
  w('that points at it in `tokens.css` (a semantic role and the primitive behind it, in either theme). "Through" names the');
  w('tokens a component reads to reach it.');
  w('');
  w('| Token | Level | Reached | Pages |');
  w('|---|---|---|---|');
  for (const t of allTokens) {
    if (!tokPages[t]) continue;
    const via = [...tokVia[t]]; const d = via.includes('direct');
    const th = via.filter(v => v !== 'direct' && v !== 'literal').sort().map(v => '`' + v + '`');
    const reached = [d ? 'direct' : '', via.includes('literal') ? 'as the literal of an `@media` in ' + [...mediaLits[values[t]]].map(u => '`' + u + '`').join(' and ') + ' (a media query cannot read `var()`)' : '', th.length ? 'through ' + th.slice(0, 5).join(' ') + (th.length > 5 ? ' and ' + (th.length - 5) + ' more' : '') : ''].filter(Boolean).join('; ');
    const lvl = defs[t].level + (defs[t].blocks.has('dark') ? ', dark pair' : '') + (defs[t].blocks.has('less motion') ? ', less motion' : '');
    w(`| \`${t}\` | ${lvl} | ${reached} | ${pagesStr(tokPages[t])} |`);
  }
  w('');
  w('## 6. Idle control');
  w('');
  w('| Check | Count | Items |');
  w('|---|--:|---|');
  w(`| Token in \`tokens.css\` that no chain reaches | ${dead.length} | ${dead.map(t => '`' + t + '`').join(' ') || 'none'} |`);
  w(`| File of the system worn on no page | ${unworn.length} | ${unworn.map(t => '`' + t + '`').join(' ') || 'none'}; the Stage 12 census (\`design/kit/docs/census.md\`, list 3) found none either |`);
  w(`| Screen of \`design/_nav.js\` missing from the coverage map (\`design/overview.html#coverage\`) | ${notOnHub.length} | ${notOnHub.join(', ') || 'none'} |`);
  w(`| Token read by no \`var()\`, only as the literal of an \`@media\` | ${literal.length} | ${literal.map(t => '`' + t + '`').join(' ') || 'none'}: counted as reached, by the rule in \`tokens.css\` |`);
  w(`| Visible control whose only system class around it is the page frame | ${bare.length} | ${bare.length ? bare.slice(0, 10).map(x => '`' + x.replace(/`/g, '') + '`').join('; ') : 'none'} (controls read at 1280: ${pages.reduce((a, pg) => a + pg.controls, 0)}) |`);
  w(`| Text run found in no row of \`microcopy.md\` nor in the 0.0 IA node | ${unmatched} | |`);
  w(`| Short or numeric run (a count, a rank) with no row of its own, read as data of its component's zone | ${dataRuns} | not a zone of its own: \`[UGC]\` counts in the row of the zone around it |`);
  w(`| \`var()\` read in the system and declared nowhere | ${undeclared.length} | ${undeclared.map(t => '`' + t + '`').join(' ') || 'none'} |`);
  w('');
  fs.writeFileSync(path.join(ROOT, 'handoff/docs/map.md'), out.join('\n'));
  console.log(JSON.stringify({ pages: N, screens: screens.length, inMap: inMap.length, notMap: notK.length, tokens: allTokens.length, reached: Object.keys(tokPages).length, dead, unworn, notOnHub, bare, unmatched, undeclared, localVars, lines: out.length }, null, 1));
})();
