/* design/_loading.js - the work of 2.2 played out, and the short waits of 6.3 and 4.0. The product takes the share from the server.
   Opened from an import, a connection or "Try again" the work runs to its end and opens 2.0, as ia/docs/pages/synthesis.md
   says. Opened any other way it stops at the state the page draws, so the state can be looked at. No em dash in this file. */
(function () {
  /* 6.3 generating: opened from the brief, the link is ready after a moment and 6.3 opens by itself. */
  if (document.querySelector('.dialog[aria-busy]')) {
    if (/\/build-brief[^\/]*\.html/.test(document.referrer)) setTimeout(function () { location.replace('share-link.html' + location.search); }, 2600);
    return;
  }
  /* 4.0 loading: opened by "Try again" the items arrive after a moment. */
  if (/\/theme-loading\.html$/.test(location.pathname)) {
    if (/\/theme-error\.html/.test(document.referrer)) setTimeout(function () { location.replace('theme.html'); }, 1600);
    return;
  }
  var ball = document.querySelector('.thread-art[data-art="ball"]'), steps = Array.prototype.slice.call(document.querySelectorAll('.steps .step')); if (!ball || steps.length < 3) return;
  var from = document.referrer.split(/[?#]/)[0].split('/').pop(); if (!/^(connect-csv-ready|connect-intercom|connect-intercom-error|synthesis-error)\.html$/.test(from)) return;
  var LENGTH = 7000, t0 = Date.now(), timer = setInterval(function () {
    var share = Math.min(1, (Date.now() - t0) / LENGTH); ball.setAttribute('data-done', share.toFixed(3));
    if (share >= 0.7 && steps[1].classList.contains('is-current')) {
      steps[1].classList.remove('is-current'); steps[1].removeAttribute('aria-current'); steps[1].classList.add('is-done'); steps[1].querySelector('.step-n').textContent = '\u2713';
      steps[2].classList.add('is-current'); steps[2].setAttribute('aria-current', 'step');
    }
    if (share === 1) { clearInterval(timer); setTimeout(function () { location.replace('synthesis.html'); }, 700); }
  }, 150);
})();
