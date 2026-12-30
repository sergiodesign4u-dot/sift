/* design/_auth.js - what the sign-in pages (1.0 to 1.2) do in place.
   Show or hide a password, carry 1.2 from step to step, and say under a field what is wrong with it: the lines and the look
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
  var KEY = 'sift-reset-email', kept = ''; try { kept = sessionStorage.getItem(KEY) || ''; } catch (e) {}
  /* What is wrong with a field, or nothing. An empty form of 1.0 and 1.1 goes on, and what is typed there is checked; 1.2 asks for its fields (required). */
  function wrong(f) {
    var v = f.type === 'email' ? f.value.trim() : f.value;
    if (f.type === 'email') return (v || f.required) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Enter a full email address, like name@company.com.' : '';
    if (f.minLength > 0 && (v || f.required) && v.length < f.minLength) return 'Use at least ' + f.minLength + ' characters.';
    var twin = f.getAttribute('data-same'); if (twin && v !== document.getElementById(twin).value) return 'The two passwords do not match.';
    return '';
  }
  all('.auth-card form').forEach(function (form) {
    var fields = all('input', form); form.noValidate = true;
    function clear(f) { var e = document.getElementById(f.id + '-error'); if (!e) return; e.remove(); f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var first = null;
      fields.forEach(function (f) {
        clear(f); var text = wrong(f); if (!text || first && f.hasAttribute('data-same')) return; first = first || f;
        var err = document.createElement('span'); err.className = 'field-err'; err.id = f.id + '-error'; err.textContent = text;
        f.closest('.field').appendChild(err); f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', err.id);
      });
      if (first) return first.focus();
      var mail = form.querySelector('#reset-email'); if (mail) try { sessionStorage.setItem(KEY, mail.value.trim()); } catch (x) {}
      /* on to the next page by its address alone: a form sent with GET would put the password into it */
      var go = e.submitter && e.submitter.getAttribute('formaction') || form.getAttribute('action'); if (go) location.href = go;
    });
    /* every field is asked again: the second password can become right when the first one is corrected */
    fields.forEach(function (f) { f.addEventListener('input', function () { fields.forEach(function (g) { if (!wrong(g)) clear(g); }); }); });
  });

  /* 1.2, step by step: the address given in step 1 is named in step 2 and waits in the log in form at the end */
  if (kept) { all('[data-reset-email]').forEach(function (el) { el.textContent = kept; }); if (/auth-reset-(done|expired)/.test(location.pathname)) all('.auth-card input[type=email]').forEach(function (f) { f.value = kept; }); }
  all('[data-resend]').forEach(function (b) { b.addEventListener('click', function () { var p = b.parentNode.querySelector('[role=status]'); p.textContent = ''; setTimeout(function () { p.textContent = 'Sent again. Use the newest email.'; }, 60); }); });
  if (document.querySelector('[data-resend]')) {   /* the inbox is outside the product, so the prototype lends one: a strip of its own chrome */
    var strip = document.createElement('aside'); strip.className = 'ds-mail'; strip.setAttribute('aria-label', 'Prototype: the email');
    strip.innerHTML = '<span><b>Prototype</b> The email has arrived. In the product this step is in the inbox.</span><a href="auth-reset-new.html">Open the link from the email</a><a href="auth-reset-expired.html">Open it after 30 minutes</a>';
    document.querySelector('.ds-canvas').appendChild(strip);
  }
})();
