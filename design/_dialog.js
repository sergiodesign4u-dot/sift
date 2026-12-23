/* design/_dialog.js - opens the browser's own modal dialog named by data-dialog (2.0, 3.6, 7.2). The dialog keeps the focus,
   closes on Escape and gives the focus back; the buttons inside close it through form method="dialog". No em dash in this file. */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-dialog]'); if (b) document.getElementById(b.getAttribute('data-dialog')).showModal();
});
/* a press outside closes it where the browser does not know closedby yet */
document.querySelectorAll('dialog.dialog').forEach(d => {
  if ('closedBy' in d) return;
  d.addEventListener('click', e => {
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  });
});
