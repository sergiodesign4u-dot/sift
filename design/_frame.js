/* design/_frame.js - the browser around the product on the landing page (0.0), one block on one screen.
   The address says which screen is open inside, and Start over appears once the reader has left the first one.
   Without this file the frame still works and the address stays on the first screen. No em dash in this file. */
(function () {
  var box = document.querySelector('.mk-frame'); if (!box) return;
  var frame = box.querySelector('iframe'), at = box.querySelector('.mk-frame-url b'), again = box.querySelector('button.mk-frame-act'), full = box.querySelector('a.mk-frame-act');
  var first = frame.getAttribute('src');
  /* the link opens what is open inside, down to the quote that was pressed */
  function whole() { var l = frame.contentWindow.location; full.setAttribute('href', l.pathname.split('/').pop() + l.search + l.hash); }
  /* A step inside the frame leaves no entry in the history of the page around it. Safari put such an entry in the place of
     this page: Back from the product opened the inner screen in full. The way back to the start is Start over. */
  function inside() {
    var win = frame.contentWindow;
    win.document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== win.location.origin) return;
      e.preventDefault(); win.location.replace(a.href);
    });
  }
  frame.addEventListener('load', function () {
    var file = '';
    try { file = frame.contentWindow.location.pathname.split('/').pop(); } catch (e) { return; }
    if (!/\.html$/.test(file)) return;
    if (file === 'index.html') { frame.contentWindow.location.replace(new URL(first, location.href).href); return; }   /* Log out leads to the landing page: here that is the page around the frame */
    inside(); at.textContent = file.replace(/\.html$/, ''); whole(); frame.contentWindow.addEventListener('hashchange', whole); again.hidden = file === first;
  });
  again.addEventListener('click', function () { frame.contentWindow.location.replace(new URL(first, location.href).href); frame.focus(); });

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
