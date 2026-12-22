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
    at.textContent = file.replace(/\.html$/, ''); full.setAttribute('href', file); again.hidden = file === first;
  });
  again.addEventListener('click', function () { frame.setAttribute('src', first); frame.focus(); });
})();
