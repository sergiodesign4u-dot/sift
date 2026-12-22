/*
  design/_nav.js - the registry of the colour stage (07) and the renderer of its panel.

  OWN NAMESPACE, deliberately. The globals NAV, NAV_BASE, NAV_SECTIONS and every nav-* class
  belong to the roadmap registry in /_nav.js. design/overview.html loads BOTH registries at
  once, so a second window.NAV here would silently overwrite the roadmap and the sidebar would
  render the wrong project. Everything in this file is DESIGN_NAV and ds*.

  ONE source of navigation for the colour stage. A screen is registered here exactly once, and
  it appears in the panel of every screen and in the two lists on overview.html. The `state`
  field carries the truth the coverage map exists to tell: 'colour' means the screen has been
  assembled from the system (the kit until Stage 08 Step 8), 'grey' means it exists only in wireframes/. 'grey' stays a valid
  value of the field, but since Stage 12 closed (2026-12-15) no screen holds it and nothing waits
  for a rollout. The panel links a grey screen to its grey original rather than hiding it, because
  a map that shows only what is finished is not a map. 'out' (Stage 12 Step 6) is a
  node deliberately left outside the rollout: it has no grey page, so it has no file here and no
  states, only the reason in `why`. It is counted on the map and links nowhere.

  Two optional fields of a state. `grey: false`: it was built straight in colour, so the panel shows
  no "Grey original". `over: 'x.html'`: it stands on that screen, so scripts/handoff/map.js reads the
  text behind it as that screen's.

  Node numbers X.Y come from ia/docs/sitemap.md, states from wireframes/docs/screens.md, flows
  from ia/docs/flows.md. Nothing here is invented.

  Mounted into <aside id="ds-panel" data-node="3.0" data-state="base"> on a screen page, and
  into <div id="ds-index"> on overview.html. Styled by design/_panel.css.

  No em dash anywhere in this file.
*/

window.DESIGN_NAV = [
  { id: '0', title: 'Home + shell', screens: [
    { key: '0.0', label: 'Home (marketing)', file: 'index.html', state: 'colour', states: [
      { key: 'base', label: 'landing', file: 'index.html' } ] },
  ]},
  { id: '1', title: 'Auth', screens: [
    { key: '1.0', label: 'Auth', file: 'auth.html', state: 'colour', states: [
      { key: 'base', label: 'log in (1.1)', file: 'auth.html' },
      { key: 'error', label: 'log in, no match', file: 'auth-error.html', grey: false },
      { key: 'sso-error', label: 'log in, SSO failed', file: 'auth-sso-error.html', grey: false },
      { key: 'signup', label: 'sign up (1.0)', file: 'auth-signup.html' },
      { key: 'reset', label: 'reset 1, the email (1.2)', file: 'auth-reset.html' },
      { key: 'reset-sent', label: 'reset 2, link sent', file: 'auth-reset-sent.html', grey: false },
      { key: 'reset-new', label: 'reset 3, new password', file: 'auth-reset-new.html', grey: false },
      { key: 'reset-done', label: 'log in, password changed', file: 'auth-reset-done.html', grey: false },
      { key: 'reset-expired', label: 'reset, link expired', file: 'auth-reset-expired.html', grey: false } ] },
  ]},
  { id: '2', title: 'Synthesis', screens: [
    { key: '2.0', label: 'Synthesis view', file: 'synthesis.html', state: 'colour', seed: true, states: [
      { key: 'base', label: 'populated', file: 'synthesis.html' },
      { key: 'empty', label: 'first-run empty (2.1)', file: 'synthesis-empty.html' },
      { key: 'loading', label: 'synthesizing (2.2)', file: 'synthesis-loading.html' },
      { key: 'error', label: 'error (2.3)', file: 'synthesis-error.html' } ] },
  ]},
  { id: '3', title: 'Sources / ingestion', screens: [
    { key: '3.0', label: 'Sources', file: 'sources.html', state: 'colour', states: [
      { key: 'base', label: 'list', file: 'sources.html' },
      { key: 'empty', label: 'none connected (3.4)', file: 'sources-empty.html' },
      { key: 'sync-error', label: 'sync error (3.5)', file: 'sources-sync-error.html' } ] },
    { key: '3.2', label: 'Connect CSV', file: 'connect-csv-upload.html', state: 'colour', states: [
      { key: 'upload', label: '1, choose a file', file: 'connect-csv-upload.html', grey: false },
      { key: 'base', label: '2, map the columns', file: 'connect-csv.html' },
      { key: 'unmapped-error', label: '2, no feedback column', file: 'connect-csv-unmapped-error.html', grey: false },
      { key: 'ready', label: '3, ready to import', file: 'connect-csv-ready.html', grey: false } ] },
    { key: '3.3', label: 'Connect Intercom', file: 'connect-intercom.html', state: 'colour', states: [
      { key: 'base', label: 'authorize', file: 'connect-intercom.html' },
      { key: 'error', label: 'authorization failed', file: 'connect-intercom-error.html', grey: false } ] },
    { key: '3.6', label: 'Source manage', file: 'sources-manage.html', state: 'colour', states: [
      { key: 'base', label: 'detail and disconnect', file: 'sources-manage.html' } ] },
  ]},
  { id: '4', title: 'Theme detail', screens: [
    { key: '4.0', label: 'Theme detail', file: 'theme.html', state: 'colour', states: [
      { key: 'base', label: 'strong', file: 'theme.html' },
      { key: 'low-signal', label: 'low signal (4.1)', file: 'theme-low-signal.html' },
      { key: 'loading', label: 'loading', file: 'theme-loading.html' },
      { key: 'error', label: 'error', file: 'theme-error.html' } ] },
  ]},
  { id: '5', title: 'Evidence trace', screens: [
    { key: '5.0', label: 'Evidence source', file: 'evidence.html', state: 'colour', states: [
      { key: 'base', label: 'raw in context', file: 'evidence.html' },
      { key: 'redacted', label: 'redacted (5.1)', file: 'evidence-redacted.html' } ] },
  ]},
  { id: '6', title: 'Decide and defend / Briefs', screens: [
    { key: '6.0', label: 'Briefs list', file: 'briefs.html', state: 'colour', states: [
      { key: 'base', label: 'list', file: 'briefs.html' },
      { key: 'empty', label: 'empty (6.5)', file: 'briefs-empty.html' } ] },
    { key: '6.1', label: 'Build brief', file: 'build-brief.html', state: 'colour', states: [
      { key: 'base', label: 'building', file: 'build-brief.html' },
      { key: 'thin-warning', label: 'thin-theme warning (6.2)', file: 'build-brief-thin-warning.html' } ] },
    { key: '6.3', label: 'Share-link', file: 'share-link.html', state: 'colour', states: [
      { key: 'base', label: 'generated', file: 'share-link.html' },
      { key: 'loading', label: 'generating', file: 'share-link-loading.html' } ] },
    { key: '6.4', label: 'Shared brief (public)', file: 'shared-brief.html', state: 'colour', seed: true, states: [
      { key: 'base', label: 'read only', file: 'shared-brief.html' } ] },
  ]},
  { id: '7', title: 'Account / settings', screens: [
    { key: '7.0', label: 'Account', file: 'account.html', state: 'colour', states: [
      { key: 'base', label: 'shell', file: 'account.html' },
      { key: 'plan', label: 'plan and limits (7.1)', file: 'account-plan.html' },
      { key: 'data', label: 'data and privacy (7.2)', file: 'account-data.html' },
      { key: 'profile', label: 'profile (7.3)', file: 'account-profile.html' } ] },
  ]},
  { id: '8', title: 'System', screens: [
    { key: '8.0', label: '404 not found', file: '404.html', state: 'colour', states: [ { key: 'base', label: '404', file: '404.html' } ] },
    { key: '8.1', label: '500 server error', file: '500.html', state: 'colour', states: [ { key: 'base', label: '500', file: '500.html' } ] },
    { key: '8.2', label: 'Maintenance (503)', file: 'maintenance.html', state: 'colour', states: [ { key: 'base', label: '503', file: 'maintenance.html' } ] },
    { key: '8.3', label: 'Cookie consent', file: 'cookie-consent.html', state: 'colour', states: [
      { key: 'base', label: 'banner, first visit', file: 'cookie-consent.html', grey: false, over: 'index.html' },
      { key: 'manage', label: 'cookie settings', file: 'cookie-consent-manage.html', grey: false, over: 'index.html' } ] },
    { key: '8.4', label: 'Toast / notification', file: 'toast.html', state: 'colour', states: [
      { key: 'base', label: 'source connected', file: 'toast.html', grey: false, over: 'synthesis-loading.html' },
      { key: 'copied', label: 'link copied', file: 'toast-link-copied.html', grey: false, over: 'share-link.html' } ] },
  ]},
  { id: '9', title: 'Content / legal', screens: [
    { key: '9.0', label: 'Privacy policy', file: 'privacy.html', state: 'colour', states: [ { key: 'base', label: 'policy', file: 'privacy.html' } ] },
    { key: '9.1', label: 'Terms of service', file: 'terms.html', state: 'colour', states: [ { key: 'base', label: 'terms', file: 'terms.html' } ] },
    { key: '9.2', label: 'Security / GDPR', file: 'security.html', state: 'colour', states: [ { key: 'base', label: 'security', file: 'security.html' } ] },
  ]},
];

window.DESIGN_FLOWS = [
  { id: '0', label: 'Main job: synthesis to a defensible call', screens: ['2.0', '4.0', '5.0', '6.1', '6.3', '6.4'] },
  { id: '1', label: 'Bring the signal in (first-run activation)', screens: ['2.0', '3.0'] },
  { id: '2', label: 'Trust the synthesis (confidence, spot-check)', screens: ['4.0', '5.0'] },
  { id: '3', label: 'Defend live under challenge', screens: ['5.0', '6.4'] },
  { id: '4', label: 'Share the brief before the session', screens: ['6.0', '6.1', '6.3', '6.4'] },
];

(function () {
  var NAVD = window.DESIGN_NAV;
  var ALL = NAVD.reduce(function (a, c) { return a.concat(c.screens); }, []);

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function screen(key) { for (var i = 0; i < ALL.length; i++) if (ALL[i].key === key) return ALL[i]; return null; }
  function cluster(key) {
    for (var i = 0; i < NAVD.length; i++)
      for (var j = 0; j < NAVD[i].screens.length; j++)
        if (NAVD[i].screens[j].key === key) return NAVD[i];
    return null;
  }
  /* A screen in colour is a file in design/; a screen still in grey is a file in wireframes/.
     One function, so no page ever has to remember which half of the product it is pointing at. */
  function href(s, file) { return s.state === 'colour' ? file : '../wireframes/' + file; }

  /* ---- the stage panel: four blocks top to bottom ---- */
  function panel() {
    var m = document.getElementById('ds-panel');
    if (!m) return;
    /* Inside the frame of the landing page this is the product and not the prototype. */
    if (window.self !== window.top) { m.remove(); return; }
    var node = m.getAttribute('data-node');
    var cur = m.getAttribute('data-state') || 'base';
    var sc = screen(node);
    var cl = cluster(node);

    var stateLabel = '', st0 = null;
    if (sc) for (var i = 0; i < sc.states.length; i++) if (sc.states[i].key === cur) { st0 = sc.states[i]; stateLabel = st0.label; }

    var h = '<aside class="ds-panel" id="ds-panel-box" aria-label="Design stage navigation">';
    /* The strip: what is left of the panel when it is folded. The way back, the theme and the screen's name. */
    h += '<div class="ds-strip"><button class="ds-fold" type="button" data-fold="open" aria-label="Show the panel" title="Show the panel ( \\ )"><span aria-hidden="true">&raquo;</span></button>' +
         '<a class="ds-fold" href="overview.html" aria-label="All screens" title="All screens"><span aria-hidden="true">&larr;</span></a>' +
         '<button class="ds-theme ds-theme--dot" type="button">Light</button>' +
         (sc ? '<span class="ds-strip-name">' + esc(sc.key) + ' &middot; ' + esc(sc.label) + (stateLabel ? ' &middot; ' + esc(stateLabel) : '') + '</span>' : '') + '</div>';
    h += '<div class="ds-panel-head">';
    h += '<a class="ds-panel-hub" href="overview.html"><span aria-hidden="true">&larr;</span> All screens</a>';
    h += '<button class="ds-theme" type="button">Light</button>';
    h += '<button class="ds-fold ds-fold--in" type="button" data-fold="closed" aria-label="Fold the panel to a strip" title="Fold the panel ( \\ )"><span aria-hidden="true">&laquo;</span></button>';
    h += '<span class="ds-panel-badge">Design</span>';
    if (sc) {
      h += '<p class="ds-panel-sub"><span class="ds-panel-node">' + esc(sc.key) + '</span>' + esc(sc.label) +
           '<span class="ds-panel-state">colour copy of the language' + (stateLabel ? ' &middot; ' + esc(stateLabel) : '') + '</span></p>';
    }
    h += '</div>';

    h += '<details class="ds-panel-tree" open><summary class="ds-panel-toggle">All screens and states</summary>';
    h += '<nav class="ds-tree" aria-label="Screens">';
    for (var c = 0; c < NAVD.length; c++) {
      h += '<div class="ds-group"><div class="ds-group-t">' + esc(NAVD[c].id) + ' &middot; ' + esc(NAVD[c].title) + '</div>';
      for (var s = 0; s < NAVD[c].screens.length; s++) {
        var sx = NAVD[c].screens[s];
        if (sx.state === 'out') {
          h += '<span class="ds-link is-grey"><span class="ds-node">' + esc(sx.key) + '</span>' + esc(sx.label) + ' &middot; ' + esc(sx.why) + '</span>';
          continue;
        }
        var isCur = sx.key === node;
        var cls = 'ds-link' + (isCur ? ' is-current' : '') + (sx.state === 'colour' ? '' : ' is-grey');
        h += '<a class="' + cls + '" href="' + esc(href(sx, sx.file)) + '"' + (isCur ? ' aria-current="true"' : '') + '>' +
             '<span class="ds-node">' + esc(sx.key) + '</span>' + esc(sx.label) + '</a>';
        if (isCur) {
          h += '<ul class="ds-states">';
          for (var t = 0; t < sx.states.length; t++) {
            var st = sx.states[t];
            h += '<li><a class="ds-state' + (st.key === cur ? ' is-current' : '') + '" href="' + esc(href(sx, st.file)) + '"' +
                 (st.key === cur ? ' aria-current="page"' : '') + '>' + esc(st.label) + '</a></li>';
          }
          h += '</ul>';
        }
      }
      h += '</div>';
    }
    h += '</nav></details>';

    h += '<div class="ds-panel-links"><div class="ds-panel-links-t">Out of the artifact</div>';
    h += '<a href="concept/concept.html">&larr; Product language (Concept)</a>';
    h += '<a href="kit/overview.html">Design system</a>';
    if (st0 && st0.grey !== false) h += '<a href="../wireframes/' + esc(st0.file) + '">Grey original &nearr;</a>';
    h += '</div>';

    h += '</aside>';
    m.outerHTML = h;
  }

  /* The panel folds to a strip, so a screen can be seen at its full width. The choice is kept for the next screen
     (design/_theme.js reads it before the first paint). The key is a backslash, outside a field. Under 900px the
     panel is already a header with a closed tree, so there is nothing to fold. */
  function folding() {
    if (!document.querySelector('.ds-strip')) return;
    var root = document.documentElement;
    function fold(closed, focus) {
      if (closed) root.setAttribute('data-panel', 'closed'); else root.removeAttribute('data-panel');
      try { localStorage.setItem('sift-panel', closed ? 'closed' : 'open'); } catch (e) {}
      if (focus) document.querySelector(closed ? '[data-fold=open]' : '[data-fold=closed]').focus({ preventScroll: true });
      window.dispatchEvent(new Event('resize'));   /* the drawings are measured again */
    }
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-fold]'); if (b) fold(b.getAttribute('data-fold') === 'closed', true); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== '\\' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable]')) return;
      e.preventDefault(); fold(root.getAttribute('data-panel') !== 'closed', false);
    });
  }

  /* The tree is an accordion only where there is no room for it. Above the breakpoint the
     summary is hidden by CSS, so a closed tree would have no way back: a control the user
     cannot see must not be a control. */
  function disclosure() {
    var d = document.querySelector('.ds-panel-tree');
    if (!d) return;
    var wide = window.matchMedia('(min-width: 901px)');
    function apply() { wide.matches ? d.setAttribute('open', '') : d.removeAttribute('open'); }
    function guard() { if (wide.matches) d.setAttribute('open', ''); }
    apply();
    wide.addEventListener ? wide.addEventListener('change', apply) : wide.addListener(apply);
    d.addEventListener('toggle', guard);
  }

  /* ---- overview.html: the screens by flow, and the honest coverage map ---- */
  function index() {
    var mount = document.getElementById('ds-index');
    if (!mount) return;
    var colour = 0, grey = 0, out = 0;
    for (var i = 0; i < ALL.length; i++) ALL[i].state === 'colour' ? colour++ : ALL[i].state === 'out' ? out++ : grey++;

    var h = '';
    h += '<section id="flows"><h2 class="ov-h2">Walk by flow</h2>';
    h += '<p class="ov-lead">The same five flows the prototype walks. Since Stage 12 every screen on them ' +
         'is assembled from the design system; a screen that fell back to grey would show here dashed, so a flow ' +
         'that ran out of colour halfway would say where the work stopped.</p>';
    for (var f = 0; f < window.DESIGN_FLOWS.length; f++) {
      var fl = window.DESIGN_FLOWS[f];
      h += '<div class="ov-flow"><div class="ov-flow-head"><span class="ov-flow-id">Flow ' + esc(fl.id) + '</span>' +
           '<span class="ov-flow-label">' + esc(fl.label) + '</span></div><ol class="ov-flow-screens">';
      for (var k = 0; k < fl.screens.length; k++) {
        var s2 = screen(fl.screens[k]);
        if (!s2) continue;
        var isC = s2.state === 'colour';
        h += '<li class="ov-fscreen ' + (isC ? 'is-colour' : 'is-grey') + '">';
        h += '<span class="ov-fs-node">' + esc(s2.key) + '</span>';
        h += '<a class="ov-fs-label" href="' + esc(href(s2, s2.file)) + '">' + esc(s2.label) + '</a>';
        h += '<span class="ov-fs-states">';
        for (var t2 = 0; t2 < s2.states.length; t2++) {
          h += '<a class="ov-chip" href="' + esc(href(s2, s2.states[t2].file)) + '">' + esc(s2.states[t2].label) + '</a>';
        }
        h += '</span></li>';
      }
      h += '</ol></div>';
    }
    h += '</section>';

    h += '<section id="coverage" class="ov-coverage">';
    h += '<div class="ov-cov-head"><h2 class="ov-h2">Coverage map</h2>';
    h += '<span class="ov-counter"><b>' + colour + '</b> in colour &middot; <b>' + grey + '</b> still grey &middot; <b>' + out + '</b> outside the rollout</span></div>';
    h += '<p class="ov-lead">This map is the honest one. Stage 07 put a sample in colour (5 to 7 screens ' +
         'plus the two seeded at Stage 06); Stage 12 assembled the rest of the product once, on the ' +
         'finished system, so every screen stands on design/system/index.css and none links into ' +
         'wireframes/. What was deliberately not built stays on the map with its reason: a node with no ' +
         'grey page is not rolled out, it is work after the handoff.</p>';
    h += '<div class="ov-legend"><span class="ov-lg ov-lg--colour">solid = assembled from the system</span>' +
         '<span class="ov-lg ov-lg--grey">dashed = a screen that exists only in grey (none now)</span>' +
         '<span class="ov-lg ov-lg--out">dotted = outside the rollout, with the reason</span></div>';
    for (var c2 = 0; c2 < NAVD.length; c2++) {
      h += '<div class="ov-cluster"><h3 class="ov-cluster-t">' + esc(NAVD[c2].id) + ' &middot; ' + esc(NAVD[c2].title) + '</h3>';
      h += '<div class="ov-tiles">';
      for (var s3 = 0; s3 < NAVD[c2].screens.length; s3++) {
        var sx3 = NAVD[c2].screens[s3];
        if (sx3.state === 'out') {
          h += '<div class="ov-tile is-out"><span class="ov-tile-node">' + esc(sx3.key) + '</span>' +
               '<span class="ov-tile-label">' + esc(sx3.label) + '</span>' +
               '<span class="ov-tile-meta">outside the rollout &middot; ' + esc(sx3.why) + '</span></div>';
          continue;
        }
        var isC3 = sx3.state === 'colour';
        var n = sx3.states.length;
        var meta = isC3 ? (n + ' page' + (n === 1 ? '' : 's') + (sx3.seed ? ' &middot; seeded at 06' : '')) : (n + ' state' + (n === 1 ? '' : 's') + ' &middot; grey');
        h += '<a class="ov-tile ' + (isC3 ? 'is-colour' : 'is-grey') + '" href="' + esc(href(sx3, sx3.file)) + '">' +
             '<span class="ov-tile-node">' + esc(sx3.key) + '</span>' +
             '<span class="ov-tile-label">' + esc(sx3.label) + '</span>' +
             '<span class="ov-tile-meta">' + meta + '</span></a>';
      }
      h += '</div></div>';
    }
    h += '</section>';
    mount.innerHTML = h;
  }

  /* ---- the product's theme switch (Stage 08 Step 8) ----
     The pair has been in tokens.css since Step 3 and was stress-tested on the stand at Step 7;
     this is the first place it meets the product. design/_theme.js applies the stored choice in
     <head> before the first paint; this only toggles it and keeps the label true. The panel is
     prototype chrome on the --pf-* values and stays as it is in both themes. */
  var THEME_KEY = 'sift-theme';
  function storedTheme() { try { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function applyTheme(t) {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    var bs = document.querySelectorAll('.ds-theme');
    for (var i = 0; i < bs.length; i++) {
      bs[i].textContent = t === 'light' ? 'Light' : 'Dark';
      bs[i].setAttribute('aria-label', 'Theme: ' + t + '. Switch');
    }
  }
  function themeSwitch() {
    /* Only a screen carries the switch. The hub is chrome on --pf-* and stays dark in both themes
       (Stage 09 Step 6: a stored light choice turned the hub's page light under dark chrome text,
       1.22:1 on its section titles). */
    /* Asks for the button and not for the mount: panel() has already replaced the mount, so the
       switch did nothing on a screen from Stage 09 Step 6 until 2026-12-22. */
    if (!document.querySelector('.ds-theme')) return;
    var bs = document.querySelectorAll('.ds-theme');
    for (var i = 0; i < bs.length; i++) bs[i].addEventListener('click', function () {
      var next = storedTheme() === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);
    });
    applyTheme(storedTheme());
  }

  /* The tree opens where the reader left it, and the current page is always in sight. Without this every new screen
     threw the list back to its top. */
  function keepPlace() {
    var box = document.querySelector('.ds-panel-tree'), list = document.querySelector('.ds-tree');
    if (!box) return;
    var KEY = 'sift-panel-top';
    function scroller() { return window.matchMedia('(min-width: 901px)').matches ? box : list; }
    function place() {
      var el = scroller(), cur = box.querySelector('.ds-state.is-current') || box.querySelector('.ds-link.is-current');
      if (!cur || !el.clientHeight) return;
      var was = null; try { was = sessionStorage.getItem(KEY); } catch (e) {}
      if (was !== null) el.scrollTop = +was;
      var a = el.getBoundingClientRect(), b = cur.getBoundingClientRect();
      if (was === null || b.top < a.top + 40 || b.bottom > a.bottom - 40) el.scrollTop += b.top - a.top - (a.height - b.height) / 2;
    }
    function keep() { var el = scroller(); if (el.clientHeight) try { sessionStorage.setItem(KEY, el.scrollTop); } catch (e) {} }
    place();
    window.addEventListener('pagehide', keep);
    box.addEventListener('click', keep);
    box.addEventListener('toggle', place);
    document.addEventListener('click', function (e) { if (e.target.closest('[data-fold=open]')) place(); });
  }

  panel();
  disclosure();
  keepPlace();
  themeSwitch();
  folding();
  index();
})();
