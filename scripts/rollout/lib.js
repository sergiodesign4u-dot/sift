/*
  scripts/rollout/lib.js - the shared harness of the Stage 12 acceptance instruments.

  Serves the repo from disk under a fake origin (http://sift.local) through Playwright routing, so
  no local server is needed and relative links, _nav.js and the system css resolve as they do on
  the deployed stand. Every instrument in this folder opens pages through newPage().
  Playwright: the local package if installed, else the global Homebrew one.
  Screenshots go to $SHOTS, or to <tmpdir>/sift-shots; never into the repo.
*/
let chromium;
try { ({ chromium } = require('playwright')); } catch (e) { ({ chromium } = require('/opt/homebrew/lib/node_modules/playwright')); }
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
module.exports = { chromium, newPage, ORIGIN, ROOT, SHOTS };
