/* design/system/threads.js - the one script of the design system (the owner, 2026-12-22).

   It draws threads and does nothing else. Every number it uses is already in the markup, so
   without it a page still shows every name, number, quote and link.

   <span class="bundle" data-n="42">               lines across; data-low makes them dashed
   <span class="bundle bundle--strip" data-n="42"> lines down the edge of a card
   <div class="threadmap"> with <svg class="threadmap-lines" aria-hidden="true">
     an element with data-from="id:30 id:12" and / or data-to="id:42" is tied to those ids,
     in the colour of its own .thread-1 to .thread-6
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
    var strip = el.classList.contains('bundle--strip'), across = n * pitch, svg = document.createElementNS(NS, 'svg');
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
      ['data-from', 'data-to'].forEach(function (a) {
        ties(el, a).forEach(function (t) {
          var o = document.getElementById(t.id); if (!o || !map.contains(o)) return;
          var j = { own: el, from: a === 'data-from' ? o : el, to: a === 'data-from' ? el : o, n: lines(t.n) };
          j.a = side(j.from, 'out'); ends.get(j.from).out += j.n;
          j.b = side(j.to, 'in'); ends.get(j.to).in += j.n;
          jobs.push(j);
        });
      });
    });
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
    if (window.ResizeObserver) { var o = new ResizeObserver(later); o.observe(map); all('.threadmap-col', map).forEach(function (c) { o.observe(c); }); }
  }

  function draw() {
    var pitch = token('--thread-pitch') || 2.6, ceiling = token('--thread-max') || 60, max = new Map(), steps = new Map();
    var maps = all('.threadmap'), bundles = all('.bundle[data-n]');
    all('.bundle[data-n],.threadmap [data-from],.threadmap [data-to]').forEach(function (el) {
      var s = scopeOf(el); max.set(s, Math.max(max.get(s) || 0, count(el)));
    });
    max.forEach(function (v, s) { steps.set(s, stepFor(v, ceiling)); });
    bundles.forEach(function (el) { drawBundle(el, steps.get(scopeOf(el)), pitch); });
    maps.forEach(function (m) { listen(m); if (steps.has(scopeOf(m))) drawMap(m, steps, pitch); });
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
