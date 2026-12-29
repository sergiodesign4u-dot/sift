/*
  scripts/rollout/lib.js - the shared harness of the Stage 12 acceptance instruments.

  Serves the repo from disk under a fake origin (http://sift.local) through Playwright routing, so
  no local server is needed and relative links, _nav.js and the system css resolve as they do on
  the deployed stand. Every instrument in this folder opens pages through newPage().
  Playwright: the local package if installed, else the global one (npm root -g, then Homebrew's folder).
  pool(items, fn) runs fn over the items, JOBS at a time (4 by default), and returns the results in
  the order of the items. allPages() is every page of design/ but the hub.
  Screenshots go to $SHOTS, or to <tmpdir>/sift-shots; never into the repo.
*/
let chromium;
const globalRoot = () => { try { return require('child_process').execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() + '/playwright'; } catch (e) { return 'playwright'; } };
for (const at of [() => 'playwright', globalRoot, () => '/opt/homebrew/lib/node_modules/playwright']) {
  if (!chromium) try { ({ chromium } = require(at())); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}
if (!chromium) { console.error('Playwright is not installed: npm install -g playwright && npx playwright install chromium'); process.exit(2); }
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..', '..');
const ORIGIN = 'http://sift.local';
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'sift-shots');
fs.mkdirSync(SHOTS, { recursive: true });
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.png':'image/png', '.svg':'image/svg+xml', '.json':'application/json', '.md':'text/plain' };
async function newPage(b, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
  await ctx.route(ORIGIN + '/**', async route => {
    const u = new URL(route.request().url());
    const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (fs.existsSync(f) && fs.statSync(f).isFile()) route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': types[path.extname(f)] || 'application/octet-stream' } });
    else route.fulfill({ status: 404, body: 'nf' });
  });
  return ctx.newPage();
}
async function pool(items, fn, n = +process.env.JOBS || 4) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}
const allPages = () => fs.readdirSync(path.join(ROOT, 'design')).filter(f => f.endsWith('.html') && f !== 'overview.html').sort();
/* a check that breaks has not passed */
process.on('unhandledRejection', e => { console.error(e); process.exit(2); });
module.exports = { chromium, newPage, pool, allPages, ORIGIN, ROOT, SHOTS };
