/* design/system/threads.js - the one script of the design system (the owner, 2026-12-22).

   It draws threads and does nothing else. Every number it uses is already in the markup, so
   without it a page still shows every name, number, quote and link.

   <span class="bundle" data-n="42">               lines across; data-low makes them dashed
   <span class="bundle bundle--strip" data-n="42"> lines down the edge of a card, at half the pitch
   <span class="bundle bundle--slim" data-n="42">  lines across, at half the pitch
   <div class="threadmap"> with <svg class="threadmap-lines" aria-hidden="true">
     an element with data-from="id:30 id:12" and / or data-to="id:42" is tied to those ids,
     in the colour of its own .thread-1 to .thread-6
     a checkbox inside such an element holds its data-to: the lines go on only while it is checked
     [data-pick="id"] is shown while the checkbox in #id is checked, [data-pick-none] while none is,
     and [data-pick-sum] says how many are checked and how many items they hold
   <svg class="threadspine"> beside [data-spine] sections with data-n: every bundle runs down the
     page and turns into its own section (6.4)
   <div class="weave"><svg></svg><ul><li data-n="42">: loose items gather into themes (0.0)
   <div class="thread-art" data-art="loose | gather | cut" data-n="36"><svg></svg></div>: feedback with no theme
   <p class="thread-scale" hidden>                 says the step when a line is more than one item

   ONE LINE IS ONE ITEM while the largest bundle has --thread-max items or fewer. Above that every
   bundle takes the same larger step, so two of them can still be compared. The step is shared by
   the page, or by the closest [data-thread-scope].

   After a change of the markup call SiftThreads.draw(). A resize and a font arriving redraw alone.
   No motion here: the dimming on hover is a transition in thread-map.css.
   No em dash anywhere in this file.
*/
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var token = function (n) { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)); };
  var scopeOf = function (el) { return el.closest('[data-thread-scope]') || document.documentElement; };

  /* "a:30 b:12" -> [{ id, n }] */
  function ties(el, name) {
    return (el.getAttribute(name) || '').split(/\s+/).filter(Boolean).map(function (t) {
      var i = t.lastIndexOf(':'); return { id: t.slice(0, i), n: +t.slice(i + 1) || 0 };
    });
  }
  function count(el) {
    var sum = function (a) { return a.reduce(function (s, t) { return s + t.n; }, 0); };
    return +el.getAttribute('data-n') || Math.max(sum(ties(el, 'data-from')), sum(ties(el, 'data-to')));
  }
  function stepFor(max, ceiling) {
    for (var p = 1; ; p *= 10) for (var k = 0, m = [1, 2, 5]; k < 3; k++) if (max / (m[k] * p) <= ceiling) return m[k] * p;
  }
  function path(d, low) {
    var p = document.createElementNS(NS, 'path');
    p.setAttribute('class', 'thread' + (low ? ' thread--low' : '')); p.setAttribute('d', d);
    return p;
  }
  var f = function (n) { return n.toFixed(1); };
  function curve(x0, y0, x1, y1) {
    var m = (x0 + x1) / 2;
    return 'M' + f(x0) + ' ' + f(y0) + 'C' + f(m) + ' ' + f(y0) + ' ' + f(m) + ' ' + f(y1) + ' ' + f(x1) + ' ' + f(y1);
  }

  function drawBundle(el, step, pitch) {
    var n = Math.max(1, Math.round(count(el) / step)), low = el.hasAttribute('data-low');
    var strip = el.classList.contains('bundle--strip');
    if (strip || el.classList.contains('bundle--slim')) pitch = token('--thread-pitch-slim') || pitch / 2;
    var across = n * pitch, svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('viewBox', strip ? '0 0 ' + f(across) + ' 100' : '0 0 100 ' + f(across));
    el.style[strip ? 'width' : 'height'] = f(across) + 'px';
    for (var i = 0; i < n; i++) {
      var c = f((i + 0.5) * pitch), p = path(strip ? 'M' + c + ' 0V100' : 'M0 ' + c + 'H100', low);
      p.setAttribute('vector-effect', 'non-scaling-stroke'); svg.appendChild(p);
    }
    el.textContent = ''; el.appendChild(svg);
  }

  function drawMap(map, steps, pitch) {
    var svg = map.querySelector('.threadmap-lines'); if (!svg) return;
    svg.textContent = '';
    var step = steps.get(scopeOf(map)), ends = new Map(), jobs = [];
    var lines = function (n) { return Math.max(1, Math.round(n / step)); };
    var side = function (el, s) { if (!ends.has(el)) ends.set(el, { in: 0, out: 0 }); return ends.get(el)[s]; };
    all('[data-from],[data-to]', map).forEach(function (el) {
      var box = el.querySelector('input[type=checkbox]');
      ['data-from', 'data-to'].forEach(function (a) {
        if (a === 'data-to' && box && !box.checked) return;
        ties(el, a).forEach(function (t) {
          var o = document.getElementById(t.id); if (!o || !map.contains(o)) return;
          var j = { own: el, from: a === 'data-from' ? o : el, to: a === 'data-from' ? el : o, n: lines(t.n) };
          j.a = side(j.from, 'out'); ends.get(j.from).out += j.n;
          j.b = side(j.to, 'in'); ends.get(j.to).in += j.n;
          jobs.push(j);
        });
      });
    });
    all('[data-lines]', map).forEach(function (el) { if (!ends.has(el)) { el.removeAttribute('data-lines'); el.style.removeProperty('--lines'); } });
    ends.forEach(function (v, el) { el.setAttribute('data-lines', ''); el.style.setProperty('--lines', Math.max(v.in, v.out)); });
    if (getComputedStyle(svg).display === 'none') return;
    var box = map.getBoundingClientRect(), all_ = document.createDocumentFragment();
    jobs.forEach(function (j) {
      var A = j.from.getBoundingClientRect(), Z = j.to.getBoundingClientRect(); if (!A.height || !Z.height) return;
      var low = j.own.hasAttribute('data-low'), colour = getComputedStyle(j.own).getPropertyValue('--thread');
      var y0 = A.top - box.top + A.height / 2 - ends.get(j.from).out * pitch / 2;
      var y1 = Z.top - box.top + Z.height / 2 - ends.get(j.to).in * pitch / 2;
      for (var i = 0; i < j.n; i++) {
        var p = path(curve(A.right - box.left, y0 + (j.a + i + 0.5) * pitch, Z.left - box.left, y1 + (j.b + i + 0.5) * pitch), low);
        if (colour) p.style.stroke = threadVar(j.own);
        p.own = j.own; p.ends = [j.from, j.to]; all_.appendChild(p);
      }
    });
    svg.appendChild(all_);
    if (map.traced) trace(map, map.traced);
  }
  /* The role and not its value, so a change of theme recolours the lines with no redraw. */
  function threadVar(el) {
    var t = el.closest('.thread-1,.thread-2,.thread-3,.thread-4,.thread-5,.thread-6');
    return t ? 'var(--line-thread-' + /thread-([1-6])/.exec(t.className)[1] + ')' : '';
  }

  function trace(map, el) {
    map.traced = el; map.classList.toggle('is-tracing', !!el);
    all('.is-traced', map).forEach(function (x) { x.classList.remove('is-traced'); });
    if (!el) return;
    all('.threadmap-lines .thread', map).forEach(function (p) {
      if (p.ends.indexOf(el) < 0) return;
      p.classList.add('is-traced'); p.ends.forEach(function (x) { x.classList.add('is-traced'); });
    });
  }
  function listen(map) {
    if (map.threadsReady) return; map.threadsReady = true;
    var over = function (e) {
      var el = e.target.closest('[data-lines]'); el = el && map.contains(el) ? el : null;
      if (el !== map.traced) trace(map, el);
    };
    map.addEventListener('pointerover', over); map.addEventListener('focusin', over);
    map.addEventListener('pointerleave', function () { trace(map, null); });
    map.addEventListener('focusout', function (e) { if (!map.contains(e.relatedTarget)) trace(map, null); });
    map.addEventListener('change', later);
    if (map.querySelector('.threadmap-col--hold, .brieftray')) window.addEventListener('scroll', later, { passive: true });
    if (window.ResizeObserver) { var o = new ResizeObserver(later); o.observe(map); all('.threadmap-col', map).forEach(function (c) { o.observe(c); }); }
  }

  /* What is checked, said in words. The markup already says it for the state the page opens in. */
  function picks() {
    var boxes = all('.threadmap [data-to] input[type=checkbox]'); if (!boxes.length) return;
    var on = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.closest('[data-to]'); });
    all('[data-pick]').forEach(function (el) { el.hidden = !on.some(function (o) { return o.id === el.getAttribute('data-pick'); }); });
    all('[data-pick-none]').forEach(function (el) { el.hidden = on.length > 0; });
    all('[data-pick-any]').forEach(function (el) { el.hidden = !on.length; });
    var n = on.reduce(function (s, o) { return s + count(o); }, 0);
    var text = on.length ? on.length + (on.length > 1 ? ' themes, ' : ' theme, ') + n + ' items' : '';
    all('[data-pick-sum]').forEach(function (el) { if (el.textContent !== text) el.textContent = text; });
  }

  function drawSpine(svg, step) {
    var page = svg.parentNode, S = all('[data-spine]', page); svg.textContent = ''; if (!S.length) return;
    var box = page.getBoundingClientRect(), G = parseFloat(getComputedStyle(page).getPropertyValue('--spine')) || 34;
    var N = S.map(function (s) { return Math.max(1, Math.round(count(s) / step)); }), sum = N.reduce(function (a, b) { return a + b; }, 0);
    var wide = G > 60, gap = G * 0.045, g = (G - gap * (S.length - 1)) / (sum + 1), right = G + (wide ? 24 : 8), out = document.createDocumentFragment();
    S.forEach(function (s, k) {
      var r = s.getBoundingClientRect(), xe = r.left - box.left, ye = r.top - box.top + Math.min(110, r.height / 2);
      for (var i = 0; i < N[k]; i++) {
        var x = right - i * g, y = ye + (i - (N[k] - 1) / 2) * g * (wide ? 1 : 1.4), R = Math.min(120, G) + i * g;
        var p = path('M' + f(x) + ' 0V' + f(y - R) + 'C' + f(x) + ' ' + f(y - R * 0.4) + ' ' + f(x + (xe - x) * 0.4) + ' ' + f(y) + ' ' + f(xe) + ' ' + f(y), s.hasAttribute('data-low'));
        p.style.stroke = threadVar(s); p.style.strokeWidth = Math.max(0.45, g * 0.72).toFixed(2); out.appendChild(p);
      }
      right -= N[k] * g + gap;
    });
    svg.appendChild(out);
  }

  function drawWeave(box, step) {
    box.classList.add('is-drawn');   /* first: the place it is measured in depends on it */
    var svg = box.querySelector('svg'), L = all('li[data-n]', box), W = box.clientWidth, H = box.clientHeight; if (!svg || !L.length || !W) return;
    var seed = 9, R = function () { seed = seed * 16807 % 2147483647; return seed / 2147483647; };   /* the same drawing every time */
    var wide = getComputedStyle(box).position === 'absolute', g = wide ? 2.5 : 1.5, x1 = wide ? Math.min(W * 0.76, W - 290) : W * 0.46, xm = x1 - (wide ? 70 : 30), out = document.createDocumentFragment();
    var N = L.map(function (l) { return Math.max(1, Math.round(count(l) / step)); }), total = N.reduce(function (a, b) { return a + b * g; }, 0);
    var gap = (H * (wide ? 0.84 : 0.94) - total) / L.length, y = H * (wide ? 0.08 : 0.03) + gap / 2;
    svg.textContent = '';
    L.forEach(function (l, k) {
      var h = N[k] * g;
      for (var j = 0; j < N[k]; j++) {
        var y0 = wide ? H * 0.85 + R() * H * 0.19 : R() * H, y1 = f(y + j * g);
        var p = path('M-20 ' + f(y0) + 'C' + f(wide ? W * 0.63 : xm / 2) + ' ' + f(y0) + ' ' + f(wide ? W * 0.56 : xm / 2) + ' ' + y1 + ' ' + f(xm) + ' ' + y1 + 'H' + f(x1), l.hasAttribute('data-low'));
        p.style.stroke = threadVar(l); out.appendChild(p);
      }
      l.style.left = f(x1 + (wide ? 14 : 10)) + 'px'; l.style.right = wide ? '20px' : '8px'; l.style.top = f(y + h / 2) + 'px';
      y += h + gap;
    });
    svg.appendChild(out);
  }

  /* A state, not a count: loose lines, lines being gathered, or a bundle that is cut. */
  function drawArt(box) {
    var svg = box.querySelector('svg'), W = box.clientWidth, H = box.clientHeight, kind = box.getAttribute('data-art'); if (!svg || !W || !H) return;
    var seed = 9, R = function () { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    var n = Math.max(1, +box.getAttribute('data-n') || 36), g = Math.min(2.4, H * 0.8 / n), stroke = threadVar(box), out = document.createDocumentFragment();
    var add = function (d, low) { var p = path(d, low); if (stroke) p.style.stroke = stroke; out.appendChild(p); };
    svg.textContent = '';
    for (var i = 0; i < n; i++) {
      var y = H / 2 + (i - (n - 1) / 2) * g, a = H * (0.04 + 0.92 * R()), b = H * (0.04 + 0.92 * R());
      if (kind === 'gather') add('M-10 ' + f(a) + 'C' + f(W * 0.32) + ' ' + f(a) + ' ' + f(W * 0.36) + ' ' + f(y) + ' ' + f(W * 0.66) + ' ' + f(y) + 'H' + f(W + 10));
      else if (kind === 'cut') {
        var u = W * (0.4 + 0.07 * R()), v = W * (0.6 - 0.07 * R());
        add('M-10 ' + f(y) + 'H' + f(W * 0.24) + 'C' + f(W * 0.34) + ' ' + f(y) + ' ' + f(W * 0.36) + ' ' + f((y + a) / 2) + ' ' + f(u) + ' ' + f((y + a) / 2));
        add('M' + f(v) + ' ' + f((y + b) / 2) + 'C' + f(W * 0.64) + ' ' + f((y + b) / 2) + ' ' + f(W * 0.66) + ' ' + f(y) + ' ' + f(W * 0.76) + ' ' + f(y) + 'H' + f(W + 10), true);
      } else if (i % 2) add('M-10 ' + f(a) + 'C' + f(W * 0.35) + ' ' + f(a) + ' ' + f(W * 0.6) + ' ' + f(b) + ' ' + f(W + 10) + ' ' + f(b), true);
    }
    svg.appendChild(out);
  }

  function draw() {
    picks();
    var pitch = token('--thread-pitch') || 2.6, ceiling = token('--thread-max') || 60, max = new Map(), steps = new Map();
    var maps = all('.threadmap'), bundles = all('.bundle[data-n]');
    all('.bundle[data-n],[data-spine],.weave li[data-n],.threadmap [data-from],.threadmap [data-to]').forEach(function (el) {
      var s = scopeOf(el); max.set(s, Math.max(max.get(s) || 0, count(el)));
    });
    max.forEach(function (v, s) { steps.set(s, stepFor(v, ceiling)); });
    bundles.forEach(function (el) { drawBundle(el, steps.get(scopeOf(el)), pitch); });
    maps.forEach(function (m) { listen(m); if (steps.has(scopeOf(m))) drawMap(m, steps, pitch); });
    all('.threadspine').forEach(function (s) { drawSpine(s, steps.get(scopeOf(s)) || 1); });
    all('.weave').forEach(function (w) { drawWeave(w, steps.get(scopeOf(w)) || 1); });
    all('.thread-art').forEach(drawArt);
    all('.thread-scale').forEach(function (el) {
      var s = steps.get(scopeOf(el)) || 1; el.hidden = s === 1; el.textContent = s === 1 ? '' : '1 line = ' + s + ' items';
    });
  }
  var due = 0;
  function later() { if (!due) due = requestAnimationFrame(function () { due = 0; draw(); }); }

  window.SiftThreads = { draw: draw };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.addEventListener('resize', later);
})();
