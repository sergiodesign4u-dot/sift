/* design/_frame.js - the browser around the product on the landing page (0.0), one block on one screen.
   The address says which screen is open inside, and Start over appears once the reader has left the first one.
   Without this file the frame still works and the address stays on the first screen. No em dash in this file. */
(function () {
  var box = document.querySelector('.mk-frame'); if (!box) return;
  var frame = box.querySelector('iframe'), at = box.querySelector('.mk-frame-url b'), again = box.querySelector('button.mk-frame-act'), full = box.querySelector('a.mk-frame-act');
  var first = frame.getAttribute('src');
  frame.addEventListener('load', function () {
    var file = '';
    try { file = frame.contentWindow.location.pathname.split('/').pop(); } catch (e) { return; }
    if (!/\.html$/.test(file)) return;
    if (file === 'index.html') { frame.setAttribute('src', first); return; }   /* Log out leads to the landing page: here that is the page around the frame */
    at.textContent = file.replace(/\.html$/, ''); full.setAttribute('href', file + frame.contentWindow.location.search); again.hidden = file === first;
  });
  again.addEventListener('click', function () { frame.setAttribute('src', first); frame.focus(); });

  /* A browser does not mark a frame the keyboard has entered (:focus-visible stays off), so it is said here. */
  var byKey = false;
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') byKey = true; }, true);
  document.addEventListener('pointerdown', function () { byKey = false; }, true);
  frame.addEventListener('pointerenter', function () { byKey = false; });
  function said() { frame.classList.toggle('is-entered', byKey && document.activeElement === frame); }
  window.addEventListener('blur', function () { said(); setTimeout(said, 0); });
  window.addEventListener('focus', function () { frame.classList.remove('is-entered'); });
  document.addEventListener('focusin', function (e) { if (e.target !== frame) frame.classList.remove('is-entered'); });
})();
