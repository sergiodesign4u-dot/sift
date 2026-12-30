/* design/_try.js - the reader's own feedback on the landing page (0.0), one block on one screen.
   A line typed, pasted or taken from the ideas becomes a note, and a thread runs from it to the theme whose words it
   holds. It happens here in the page: nothing is sent and nothing is kept. It is a demo of the thread and not of the
   synthesis, and the text above says so. An email address or a phone number is scrubbed on the way in, as in the product.
   Without this file the block stays hidden. Text: voice/docs/microcopy.md section 0, "Your own feedback". No em dash here. */
(function () {
  var box = document.querySelector('.mk-try'); if (!box || !window.SiftThreads) return;
  var form = box.querySelector('form'), field = box.querySelector('input'), map = box.querySelector('.threadmap'), left = box.querySelector('.try-notes'), right = box.querySelector('.try-themes'),
    said = box.querySelector('[role=status]'), err = box.querySelector('.field-err'), ideas = box.querySelector('.try-ideas');
  var MOST = 9, still = matchMedia('(prefers-reduced-motion: reduce)'), notes = [], made = 0;
  /* in the order they are tried when a line holds the words of two themes the same number of times */
  var THEMES = [
    ['Crashes and errors', 4, /crash\w*|freez\w*|froze\w*|bug\w*|error\w*|broke\w*|fail\w*|stuck|not work\w*|does ?n.t work|closes itself|lost my/g],
    ['Billing and price', 3, /bill\w*|invoic\w*|pric\w*|charg\w*|pay\w*|paid|refund\w*|expensive|cost\w*|subscription\w*|plans?\b|seats?\b/g],
    ['Speed', 2, /slow\w*|speed\w*|lag\w*|takes? (?:minutes|hours|ages|forever|too long)|minutes|wait\w*|load(?:s|ing)?\b|performance|timeout\w*/g],
    ['Integrations', 5, /integrat\w*|salesforce|slack|jira|zendesk|hubspot|intercom|notion|api\b|webhook\w*|sync\w*|connect\w*|export\w*|import\w*/g],
    ['Getting started', 1, /onboard\w*|sign(?:ed)? ?up|set ?up|get(?:ting)? started|first time|new users?|tutorial\w*|confus\w*|no idea|where to|how to|what to do|empty|stared|lost\b|unclear|find\b/g],
    ['Look and display', 6, /dark mode|dark theme|font\w*|colou?rs?\b|contrast|design|small text|layout|mobile|phone|screen\b|theme\b/g]
  ];
  var ORDER = [4, 2, 1, 0, 3, 5, -1], IDEAS = ['Please add a dark mode', 'The export takes forever', 'Can it post to Slack?', 'My invoice is wrong again', 'It froze during the demo', 'I love it'];
  var START = ['Signed up and had no idea what to do first', 'I was charged twice this month', 'Reports are slow on Mondays', 'The app crashes when I attach a photo', 'Setup is confusing for new users'];
  /* Personal details leave, other numbers stay. A run of digits is a phone unless it is a date, years, an address of a machine,
     a version, an amount or the number of an order. In doubt it goes: a hidden order is a smaller loss than a shown phone. */
  var RUN = /(\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2})?)?(?![\d./-]*\d)|\b\d{1,2}[./-]\d{1,2}[./-](?:\d{4}|\d{2})(?![\d./-]*\d))|(?:\+\s?)?\(?\d[\d\s().\u2010-\u2015-]{5,}\d/g;
  var CODE = /^(?:00|380|44|49|48|33|34|39|31|32|351|353|358|420|421|40|90|91|55|61)/;
  function phone(all, date, at, text) {
    var run = all, d = run.replace(/\D/g, ''), before = text.slice(0, at), parts = run.split(/\D+/).filter(Boolean), bare = /^\d+$/.test(run), year = /^(?:19|20)\d\d$/;
    if (date || d.length < 8) return all;
    var is = run.charAt(0) === '+' || !(
      parts.every(function (p) { return year.test(p); }) || parts.length === 2 && d.length === 8 && year.test(parts[0]) ||
      /^\d{1,3}(?:\.\d{1,3}){3}$/.test(run) || /(?:\bv|\bver|version|build|chrome|safari|firefox|ios|android|macos)[\s.:]*$/i.test(before) ||
      /[\u20ac$\u00a3\u20b4]\s?$/.test(before) || /^[1-9](?:\s\d{3})+$/.test(run) ||
      bare && d.charAt(0) !== '0' && /(?:\b(?:order|ticket|invoice|case|id|ref|account)|[#\u2116])(?:\s?(?:no|number|id))?[\s.:#\u2116-]*$/i.test(before) ||
      bare && (d.length > 15 || d.length > 11 && !CODE.test(d)));
    return is ? '[phone]' : all;
  }
  var scrub = function (t) { return t.replace(/[^\s@,;<>()"]+@[^\s@,;<>()"]+\.(?:xn--[a-z\d-]+|\p{L}{2,})/giu, '[email]').replace(RUN, phone); };
  function themeOf(t) { var best = 0, k = -1; THEMES.forEach(function (th, i) { var n = (t.toLowerCase().match(th[2]) || []).length; if (n > best) { best = n; k = i; } }); return k; }
  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var nameOf = function (k) { return k < 0 ? 'No theme yet' : THEMES[k][0]; }, plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };

  var rows = {}; ORDER.forEach(function (k) {
    var li = make('li', 'try-theme' + (k < 0 ? '' : ' thread-' + THEMES[k][1])); li.id = 'try-' + k;
    li.appendChild(make('span', 'try-name', nameOf(k))); li.appendChild(make('span', 'try-count')); right.appendChild(li); rows[k] = li;
  });
  function count() {
    ORDER.forEach(function (k) {
      var n = notes.filter(function (x) { return x.k === k; }).length, c = rows[k].lastChild, was = +c.getAttribute('data-was') || 0; c.setAttribute('data-was', n); rows[k].classList.toggle('is-lit', n > 0); c.textContent = '';
      if (n) { var b = make('b', 'thread-num', String(n)); c.appendChild(b); c.appendChild(document.createTextNode(n === 1 ? ' item' : ' items')); if (n > was && window.gsap && !still.matches && seen) window.gsap.from(b, { scale: 1.7, duration: 0.5, delay: 0.45, ease: 'back.out(3)', immediateRender: false }); }
    });
  }
  function add(text) {
    var t = scrub(text); if (t.length > 120) t = t.slice(0, 117) + '...';
    var n = { k: themeOf(text), el: null }, li = n.el = make('li', 'try-note' + (n.k < 0 ? '' : ' thread-' + THEMES[n.k][1])), x = make('button', 'try-off'); li.setAttribute('data-to', 'try-' + n.k + ':1'); if (n.k < 0) li.setAttribute('data-low', '');
    x.type = 'button'; x.setAttribute('aria-label', 'Remove: ' + t); x.innerHTML = '<svg class="ic" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    x.addEventListener('click', function () {
      var i = notes.indexOf(n), next = notes[i + 1] || notes[i - 1]; notes.splice(i, 1); li.remove(); show(); said.textContent = 'Removed. ' + sum(); (next ? next.el.querySelector('button') : field).focus();
    });
    var b = make('span', 'try-text', t); b.appendChild(make('small', 'try-tag', nameOf(n.k))); li.appendChild(b); li.appendChild(x);
    notes.push(n); left.appendChild(li); made++;
    if (window.gsap && !still.matches && seen) window.gsap.from([b, x], { opacity: 0, y: 14, duration: 0.45, ease: 'power3.out' });
    return n;
  }
  var sum = function () { return plural(notes.length, 'item') + ', ' + plural(ORDER.filter(function (k) { return k >= 0 && rows[k].classList.contains('is-lit'); }).length, 'theme') + '.'; };
  function show() { count(); window.SiftThreads.draw(map); }
  function take(lines) {
    var full = false, last; lines.slice(-MOST).forEach(function (t) { last = add(t); if (notes.length > MOST) { notes.shift().el.remove(); full = true; } });
    err.hidden = true; field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); show();
    said.textContent = (lines.length > 1 ? plural(Math.min(lines.length, MOST), 'line') + ' added. ' : last.k < 0 ? 'No theme fits this one yet. ' : 'Added to ' + nameOf(last.k) + '. ') + sum() + (full || lines.length > MOST ? ' The board holds ' + MOST + ', so the oldest left.' : '');
  }
  var split = function (t) { return t.split(/[\r\n]+/).map(function (x) { return x.trim(); }).filter(Boolean); };

  form.addEventListener('submit', function (e) {
    e.preventDefault(); var L = split(field.value);
    if (!L.length) { err.hidden = false; field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', err.id); field.focus(); return; }
    take(L); field.value = ''; field.focus({ preventScroll: true });
  });
  field.addEventListener('paste', function (e) {   /* several lines at once: a field of one line would glue them together */
    var L = split((e.clipboardData || { getData: function () { return ''; } }).getData('text')); if (L.length < 2) return; e.preventDefault(); take(split(field.value).concat(L)); field.value = '';
  });
  field.addEventListener('input', function () { err.hidden = true; field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); });
  var next = 3; IDEAS.slice(0, 3).forEach(function (t) {
    var b = make('button', 'chip', t); b.type = 'button'; ideas.appendChild(b);
    b.addEventListener('click', function () { take([b.textContent]); b.textContent = IDEAS[next++ % IDEAS.length]; });
  });

  var seen = false; START.forEach(add); box.hidden = false; count(); window.SiftThreads.draw();
  if (!window.IntersectionObserver) { seen = true; return; }
  var o = new IntersectionObserver(function (E) {   /* the first time it is in view its threads run out */
    if (!E.some(function (e) { return e.isIntersecting; })) return; o.disconnect(); seen = true;
    if (!still.matches) { map.querySelector('.threadmap-lines').textContent = ''; window.SiftThreads.draw(map); }
  }, { threshold: 0.3 }); o.observe(map);
})();
