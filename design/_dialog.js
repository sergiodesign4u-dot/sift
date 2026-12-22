/* design/_dialog.js - opens the browser's own modal dialog named by data-dialog (3.6). The dialog keeps the focus,
   closes on Escape and gives the focus back; the buttons inside close it through form method="dialog". No em dash in this file. */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-dialog]'); if (b) document.getElementById(b.getAttribute('data-dialog')).showModal();
});
