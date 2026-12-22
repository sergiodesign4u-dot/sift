/* design/_auth.js - what the sign-in pages (1.0 to 1.2) do in place.
   Show or hide a password, and say under the field that an email is not a full address: the line and the look
   are the field's own (voice/docs/microcopy.md section 1, "All auth forms"). An empty form still goes on, because the
   pages are a prototype to click through. Without this file the browser's own check stands. No em dash in this file. */
(function () {
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  all('.auth-card input[type=password]').forEach(function (input) {
    var box = document.createElement('span'), b = document.createElement('button');
    box.className = 'input-peek'; b.type = 'button';
    var name = document.querySelector('label[for="' + input.id + '"]').textContent.toLowerCase().replace('create a ', '');
    var say = function () { var on = input.type === 'text'; b.textContent = on ? 'Hide' : 'Show'; b.setAttribute('aria-label', b.textContent + ' ' + name); };
    input.parentNode.insertBefore(box, input); box.appendChild(input); box.appendChild(b); say();
    b.addEventListener('click', function () { input.type = input.type === 'text' ? 'password' : 'text'; say(); });
    if (input.form) input.form.addEventListener('submit', function () { input.type = 'password'; say(); });
  });
  all('.auth-card form').forEach(function (form) {
    var email = form.querySelector('input[type=email]'); if (!email) return;
    var id = email.id + '-format', full = function () { return !email.value.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()); };
    form.noValidate = true;
    var clear = function () { var e = document.getElementById(id); if (!e) return; e.remove(); email.removeAttribute('aria-invalid'); email.removeAttribute('aria-describedby'); };
    form.addEventListener('submit', function (e) {
      e.preventDefault(); clear();
      /* on to the next page by its address alone: a form sent with GET would put the password into it */
      if (full()) { var go = e.submitter && e.submitter.getAttribute('formaction') || form.getAttribute('action'); if (go) location.href = go; return; }
      var err = document.createElement('span'); err.className = 'field-err'; err.id = id; err.textContent = 'Enter a full email address, like name@company.com.';
      email.closest('.field').appendChild(err); email.setAttribute('aria-invalid', 'true'); email.setAttribute('aria-describedby', id); email.focus();
    });
    email.addEventListener('input', function () { if (full()) clear(); });
  });
})();
