/*
  scripts/rollout/census-fold.js - the folding pass over census.js output (Stage 12 Step 5).
  Usage: node scripts/rollout/census-fold.js census-design.json census-grey.json
  Prints four sections, each from the full capture:
  A. FAMILIES: controls grouped by their first class (or "(unclassed <tag>)"), and every property
     that carries more than one value inside a family. A row is a candidate for drift until the
     axis that produces it is named.
  B. ONE JOB, SEVERAL FORMS: controls grouped by their accessible text (case and space folded);
     a text worn by more than one first class, or by one class with more than one style. The style
     key is: font size, weight, first family, paddings, radius, border width and colour, ground,
     ink, underline. Box size is left out (it is the content's).
  C. GREY AGAINST COLOUR, page by page: every control text in a grey page that no control in the
     colour page of the same file name carries, and the reverse. Pages that exist on one side only
     are named. A candidate list: each row is read before it is believed.
  D. CLASSES: every class declared in design/system (components, patterns, one-off, base) against
     the classes worn inside the product root of every colour page. Declared and worn nowhere.
*/
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const [dPath, gPath] = process.argv.slice(2);
const D = JSON.parse(fs.readFileSync(dPath)), G = JSON.parse(fs.readFileSync(gPath));
const norm = t => t.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const fam = c => c.cls ? c.cls.split(' ')[0] : '(unclassed <' + c.tag + '>)';
const PROPS = ['fs', 'fw', 'ff', 'pad', 'r', 'bw', 'bc', 'bg', 'col', 'td', 'tf', 'sh'];
const sig = c => ['fs', 'fw', 'ff', 'pad', 'r', 'bw', 'bc', 'bg', 'col', 'td'].map(k => c[k]).join('|');
const all = []; for (const r of D.runs) for (const c of r.ctl) if (c.shown || c.type === 'checkbox') all.push({ ...c, f: r.f, vw: r.w });

console.log('== totals ==');
console.log('colour pages', D.pages.length, 'controls', all.length, '(360:', all.filter(c => c.vw === 360).length, '1440:', all.filter(c => c.vw === 1440).length + ')');
console.log('grey pages', G.pages.length, 'controls', G.runs.reduce((a, r) => a + r.ctl.length, 0));

console.log('\n== A. families with more than one value on a property ==');
const fams = {}; for (const c of all) (fams[fam(c)] = fams[fam(c)] || []).push(c);
const famRows = Object.entries(fams).sort((a, b) => b[1].length - a[1].length);
console.log('families:', famRows.length);
let multi = 0;
for (const [k, cs] of famRows) for (const p of PROPS) {
  const v = {}; for (const c of cs) v[c[p]] = (v[c[p]] || 0) + 1;
  if (Object.keys(v).length > 1) { multi++; console.log(`${k} | ${cs.length} | ${p} | ` + Object.entries(v).sort((a, b) => b[1] - a[1]).map(([x, n]) => `${x} x${n}`).join(', ')); }
}
console.log('rows:', multi);

console.log('\n== B. one job, several forms (by text) ==');
const jobs = {}; for (const c of all) { const t = norm(c.txt); if (!t) continue; (jobs[t] = jobs[t] || []).push(c); }
for (const [t, cs] of Object.entries(jobs).sort()) {
  const byFam = {}; for (const c of cs) { const k = fam(c); (byFam[k] = byFam[k] || new Set()).add(sig(c)); }
  const nFam = Object.keys(byFam).length, nSig = new Set(cs.map(sig)).size;
  if (nFam > 1 || nSig > 1) {
    const where = [...new Set(cs.map(c => c.f.replace('.html', '')))].slice(0, 8).join(', ');
    console.log(`"${t}" | ${cs.length} | classes: ${Object.entries(byFam).map(([k, s]) => k + (s.size > 1 ? ' (' + s.size + ' styles)' : '')).join(' / ')} | ${where}`);
  }
}

console.log('\n== C. grey against colour, by page (texts, 360 and 1440 together) ==');
const texts = (runs, f) => { const m = {}; for (const r of runs.filter(r => r.f === f)) for (const c of r.ctl) { const t = norm(c.txt); if (t) m[t] = (m[t] || new Set()).add(c.tag + (c.cls ? '.' + c.cls.split(' ')[0] : '')); } return m; };
const onlyD = D.pages.filter(f => !G.pages.includes(f)), onlyG = G.pages.filter(f => !D.pages.includes(f));
console.log('colour only:', onlyD.join(', ') || 'none', '| grey only:', onlyG.join(', ') || 'none');
for (const f of G.pages.filter(f => D.pages.includes(f))) {
  const g = texts(G.runs, f), d = texts(D.runs, f);
  const miss = Object.keys(g).filter(t => !d[t]), extra = Object.keys(d).filter(t => !g[t]);
  if (miss.length || extra.length) console.log(`${f}\n   grey, not in colour: ${miss.map(t => `"${t}" [${[...g[t]].join(' ')}]`).join('; ') || '-'}\n   colour, not in grey: ${extra.map(t => `"${t}" [${[...d[t]].join(' ')}]`).join('; ') || '-'}`);
}

console.log('\n== D. classes declared in the system and worn on no colour page ==');
const worn = {}; for (const r of D.runs) for (const [c, n] of Object.entries(r.classes)) { (worn[c] = worn[c] || new Set()).add(r.f); }
const sysDir = path.join(ROOT, 'design', 'system');
const files = []; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.css')) files.push(p); } })(sysDir);
const decl = {};
for (const p of files) {
  const src = fs.readFileSync(p, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const sels = src.match(/[^{}]+(?=\{)/g) || [];
  for (const s of sels) { if (/^\s*@/.test(s) && !/\./.test(s)) continue; for (const m of s.replace(/url\([^)]*\)/g, '').matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)) { const k = m[1]; if (/^\d/.test(k)) continue; (decl[k] = decl[k] || new Set()).add(path.relative(sysDir, p)); } }
}
const dead = Object.keys(decl).filter(k => !worn[k]).sort();
console.log('declared classes', Object.keys(decl).length, '| worn on colour pages', Object.keys(worn).length, '| declared and worn nowhere', dead.length);
const byFile = {}; for (const k of dead) for (const f of decl[k]) (byFile[f] = byFile[f] || []).push(k);
for (const [f, ks] of Object.entries(byFile).sort()) console.log(`${f}: ${ks.join(' ')}`);
const undeclared = Object.keys(worn).filter(k => !decl[k]).sort();
console.log('\nworn and declared nowhere in the system:', undeclared.length, undeclared.join(' '));
const out = { worn: Object.fromEntries(Object.entries(worn).map(([k, s]) => [k, [...s]])), decl: Object.fromEntries(Object.entries(decl).map(([k, s]) => [k, [...s]])) };
if (process.env.FOLD_JSON) fs.writeFileSync(process.env.FOLD_JSON, JSON.stringify(out));
