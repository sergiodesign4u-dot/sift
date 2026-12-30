/* design/system/threads.js - the one script of the design system (the owner, 2026-12-22).

   It draws threads and moves them. Every number it uses is already in the markup, so without it a
   page still shows every name, number, quote and link.

   <span class="bundle" data-n="42">               lines across; data-low makes them dashed
   <span class="bundle bundle--strip" data-n="42"> lines down the edge of a card, at half the pitch
   <span class="bundle bundle--slim" data-n="42">  lines across, at half the pitch
   <div class="threadmap"> with <svg class="threadmap-lines" aria-hidden="true">
     an element with data-from="id:30 id:12" and / or data-to="id:42" is tied to those ids,
     in the colour of its own .thread-1 to .thread-6
     a checkbox inside such an element holds its data-to: the lines go on only while it is checked
     data-gather on an end pulls its lines into one tight bundle, at half the pitch
     no end takes lines on its rounded corners: they close up until they fit the straight part of its edge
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

   <div class="thread-art" data-art="ball" data-done="0.6" data-n="48"><svg></svg></div>: a ball of yarn that has
     paid out that share of its lines (2.2); change data-done and it unwinds on, at 1 nothing is left of it

   After a change of the markup call SiftThreads.draw(), or SiftThreads.draw(map) to have the new lines of
   one .threadmap grow out of their start. A resize and a font arriving redraw alone.

   THE MOTION (the owner, 2026-12-22; design/kit/docs/motion.md section 9). All of it is off under
   prefers-reduced-motion, where every line stands where it belongs from the start.
     gather  the loose lines of a .weave run into their themes once, the first time it is seen
     grow    [data-grow] on a map: its lines run out one after another the first time it is seen, and the total counts them
     draw    [data-draw] is uncovered from left to right once, the first time it is seen
     pull    a line the pointer crosses follows it, slips off and swings back to rest
     strum   typing in a field beside a .weave (.auth-scene) pulls a few of its lines
     flow    a line that appears in a .threadmap grows out of its start, one that goes withdraws to it
     turn    the ball of 2.2 turns and unwinds while the work goes on
     open    a theme of a list becomes the head of its own page, and back (a view transition between pages)
   A line at rest costs nothing: a frame is asked for only while something moves.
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
    all('.thread-num', map).forEach(function (n) { if (n.textContent.trim().length > 6) n.setAttribute('data-long', ''); });   /* 100,000 and more: thread-map.css sets it smaller */
    var old = new Map(); all('.thread', svg).forEach(function (p) { if (p.now) old.set(p.key, p); });
    svg.textContent = ''; pitch = parseFloat(getComputedStyle(map).getPropertyValue('--thread-pitch')) || pitch;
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
    ends.forEach(function (v, el) { el.setAttribute('data-lines', ''); el.style.setProperty('--lines', Math.max(v.in, v.out) * (el.hasAttribute('data-gather') ? 0.5 : 1)); });
    if (getComputedStyle(svg).display === 'none') { map.flow = 0; return; }
    var tight = function (el, r, n, side) {   /* the pitch at one end */
      var s = getComputedStyle(el), edge = r.height - parseFloat(s['borderTop' + side + 'Radius']) - parseFloat(s['borderBottom' + side + 'Radius']);
      return Math.min(el.hasAttribute('data-gather') ? pitch / 2 : pitch, Math.max(edge, r.height / 3) / n);
    };
    var box = map.getBoundingClientRect(), all_ = document.createDocumentFragment();
    jobs.forEach(function (j, nth) {
      var A = j.from.getBoundingClientRect(), Z = j.to.getBoundingClientRect(); if (!A.height || !Z.height) return;
      var low = j.own.hasAttribute('data-low'), colour = getComputedStyle(j.own).getPropertyValue('--thread');
      var pa = tight(j.from, A, ends.get(j.from).out, 'Right'), pz = tight(j.to, Z, ends.get(j.to).in, 'Left');
      var y0 = A.top - box.top + A.height / 2 - ends.get(j.from).out * pa / 2;
      var y1 = Z.top - box.top + Z.height / 2 - ends.get(j.to).in * pz / 2;
      for (var i = 0; i < j.n; i++) {
        var p = path('', low), was; p.x = [A.right - box.left, Z.left - box.left]; p.to = [y0 + (j.a + i + 0.5) * pa, y1 + (j.b + i + 0.5) * pz];
        p.key = keyOf(j.from) + '>' + keyOf(j.to) + '/' + i; p.lag = map.grow ? (nth + i / j.n) / jobs.length : i / j.n; p.wave = map.grow ? 1 : 0.4; p.goal = 1; was = map.flow && old.get(p.key); old.delete(p.key);
        p.now = was ? was.now : [p.to[0], p.to[1], map.flow || map.grow === 'wait' ? 0 : 1]; place(p);
        if (colour) p.style.stroke = threadVar(j.own);
        p.own = j.own; p.ends = [j.from, j.to]; all_.appendChild(p);
      }
    });
    if (map.flow) old.forEach(function (p) { p.goal = 0; all_.appendChild(p); });
    svg.appendChild(all_);
    if (map.traced) trace(map, map.traced);
    if (map.flow && !map.flowing) flow(map, svg);
  }
  var keys = 0;
  function keyOf(el) { return el.threadKey || (el.threadKey = ++keys); }
  /* A line of a map as far as it has got: p.now is its two ends and the share of it that is out. */
  function place(p) {
    var u = Math.max(0, Math.min(1, p.now[2] * (1 + p.wave) - p.lag * p.wave)), t = 1 - Math.pow(1 - u, 3);
    p.setAttribute('d', t <= 0 ? '' : t >= 1 ? curve(p.x[0], p.now[0], p.x[1], p.now[1]) : part(p.x[0], p.now[0], (p.x[0] + p.x[1]) / 2, p.x[1], p.now[1], t));
  }
  function part(x0, y0, m, x1, y1, t) {   /* the first t of curve(x0, y0, x1, y1) */
    var mix = function (a, b) { return a + (b - a) * t; }, ax = mix(x0, m), bx = m, cx = mix(m, x1), ay = y0, by = mix(y0, y1), cy = y1;
    var dx = mix(ax, bx), dy = mix(ay, by), ex = mix(bx, cx), ey = mix(by, cy);
    return 'M' + f(x0) + ' ' + f(y0) + 'C' + f(ax) + ' ' + f(ay) + ' ' + f(dx) + ' ' + f(dy) + ' ' + f(mix(dx, ex)) + ' ' + f(mix(dy, ey));
  }
  function flow(map, svg) {
    var last = performance.now(), dur = token(map.grow ? '--dur-gather' : '--dur-flow') || 700, sum = map.grow && map.sum; map.flowing = true;
    requestAnimationFrame(function tick(t) {
      var dt = Math.min(50, Math.max(0, t - last)), go = false, k = 1 - Math.exp(-dt / 90); last = t;
      all('.thread', svg).forEach(function (p) {
        var n = p.now; n[2] = p.goal ? Math.min(1, n[2] + dt / dur) : Math.max(0, n[2] - dt / dur);
        if (p.goal) { n[0] += (p.to[0] - n[0]) * k; n[1] += (p.to[1] - n[1]) * k; }
        if (n[2] !== p.goal || p.goal && Math.abs(p.to[0] - n[0]) + Math.abs(p.to[1] - n[1]) > 0.3) go = true;
        else if (p.goal) { n[0] = p.to[0]; n[1] = p.to[1]; } else { p.remove(); return; }
        place(p);
      });
      if (sum) { var P = all('.thread', svg); sum.textContent = Math.round(sum.whole * P.filter(function (p) { return p.now[2] * (1 + p.wave) - p.lag * p.wave > 0.7; }).length / (P.length || 1)); }   /* the number counts the lines as they reach it */
      if (go && map.flow && svg.isConnected) return requestAnimationFrame(tick);
      if (map.grow === 'run') grown(map);
      map.flow = map.flowing = 0; svg.strings = null;
    });
  }
  /* [data-grow] on a map (4.0): the first time it is seen its lines run out of their start one after another, and the total
     counts them. Until then there are no lines. A second map starts half a second after the
     first. It waits for the typeface, or the ends would move under them. */
  function grow(map) {
    if (map.grow !== undefined || !map.hasAttribute('data-grow')) return;
    if (still.matches || !window.IntersectionObserver) { map.grow = ''; return; }
    map.grow = 'wait'; var n = map.querySelector('.threadmap-total .thread-num');
    if (n && /^\d+$/.test(n.textContent)) { map.sum = n; n.whole = +n.textContent; n.style.minWidth = n.offsetWidth + 'px'; n.textContent = '0'; }
    var go = function () { if (map.grow === 'wait') { map.grow = 'run'; draw(map); } };
    Promise.race([document.fonts && document.fonts.ready, new Promise(function (r) { setTimeout(r, 1200); })]).then(function () {
      var o = new IntersectionObserver(function (E) { if (E.some(function (e) { return e.isIntersecting; })) { o.disconnect(); setTimeout(go, all('[data-grow]').indexOf(map) * 500); } }, { rootMargin: '0px 0px -25% 0px' }); o.observe(map);
    });
  }
  function grown(map) { map.grow = ''; if (map.sum) { map.sum.textContent = map.sum.whole; map.sum.style.minWidth = ''; map.sum = null; } }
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
    map.addEventListener('change', function () { map.flow = still.matches ? 0 : 1; later(); });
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
    var line = token('--thread-width') || 1.7;   /* a brief of few items is a narrow bundle, never thick bars */
    var wide = G > 60, gap = G * 0.045, g = Math.min(line / 0.72, (G - gap * (S.length - 1)) / (sum + 1)), right = G + (wide ? 24 : 8), out = document.createDocumentFragment();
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
    var loose = (function (s) { return function () { s = s * 16807 % 2147483647; return s / 2147483647; }; })(77);   /* where a line starts before it is gathered */
    var wide = getComputedStyle(box).position === 'absolute', g = wide ? 2.5 : 1.5, x1 = wide ? Math.min(W * 0.76, W - 290) : W > 640 ? W - 260 : W * 0.46, xm = x1 - (wide ? 70 : 30), out = document.createDocumentFragment();
    var N = L.map(function (l) { return Math.max(1, Math.round(count(l) / step)); }), total = N.reduce(function (a, b) { return a + b * g; }, 0);
    var down = box.down = getComputedStyle(box).getPropertyValue('--weave').trim() === 'down';   /* a phone: from the top edge of the screen into the card */
    if (down) {
      svg.textContent = ''; var x = W * 0.12, air = (W * 0.76 - total) / (L.length - 1);
      L.forEach(function (l, k) {
        for (var j = 0; j < N[k]; j++, x += g) {
          var p = path('', l.hasAttribute('data-low')); p.style.stroke = threadVar(l); out.appendChild(p);
          p.weave = { x0: W * (R() * 1.1 - 0.05), y1: x, loose: W * (0.04 + 0.92 * loose()), wait: loose() * 0.3 + k * 0.05, k: k, h: H };
        }
        x += air;
      });
      svg.appendChild(out);
    }
    /* beside a card (1.x) a line leaves it only along the straight part of its side, never at a corner or under it */
    var card = !wide && !down && box.parentNode.querySelector('.auth-card'), low = H * 0.04, high = H * 0.96;
    if (card) { var cr = card.getBoundingClientRect(), br = box.getBoundingClientRect(), round = parseFloat(getComputedStyle(card).borderBottomRightRadius) || 0; low = Math.max(low, cr.top - br.top + round); high = Math.min(high, cr.bottom - br.top - round - 2); }
    var gap = (H * (wide ? 0.84 : 0.94) - total) / L.length, y = H * (wide ? 0.08 : 0.03) + gap / 2;
    if (!down) svg.textContent = '';
    if (!down) L.forEach(function (l, k) {
      var h = N[k] * g;
      for (var j = 0; j < N[k]; j++) {
        var y0 = wide ? H * 0.85 + R() * H * 0.19 : low + (high - low) * R(), y1 = f(y + j * g);
        var p = path('', l.hasAttribute('data-low'));
        p.weave = { y0: y0, y1: +y1, loose: low + (high - low) * loose(), wait: loose() * 0.3 + k * 0.05, k: k,
          a: wide ? W * 0.63 : xm / 2, b: wide ? W * 0.56 : xm / 2, xm: xm, x1: x1 };
        p.style.stroke = threadVar(l); out.appendChild(p);
      }
      l.style.left = f(x1 + (wide ? 14 : 10)) + 'px'; l.style.right = wide ? '20px' : '8px'; l.style.top = f(y + h / 2) + 'px';
      y += h + gap;
    });
    svg.appendChild(out);
    settle(box);
    if (box.weaveReady) return; box.weaveReady = true;
    L.forEach(function (l, k) {   /* pointing at a theme leaves its lines and dims the rest, as in a thread map */
      var on = function () { box.classList.add('is-tracing'); all('.thread', box).forEach(function (p) { p.classList.toggle('is-traced', p.weave.k === k); }); };
      var off = function () { box.classList.remove('is-tracing'); };
      l.addEventListener('pointerenter', on); l.addEventListener('pointerleave', off); l.addEventListener('focusin', on); l.addEventListener('focusout', off);
    });
    if (still.matches || !window.IntersectionObserver) return;
    box.gather = 0; settle(box);
    firstSight(box, function () {
      var t0 = 0, dur = token('--dur-gather') || 1400;
      requestAnimationFrame(function tick(t) {
        t0 = t0 || t; box.gather = Math.min(1, (t - t0) / dur); settle(box);
        if (box.gather < 1) requestAnimationFrame(tick);
      });
    });
  }
  /* Puts every line of a weave where it is at box.gather: 0 loose, 1 in its theme. The label of a theme comes with its last line. */
  function settle(box) {
    var t = box.gather === undefined ? 1 : box.gather, L = all('li[data-n]', box);
    all('.thread', box).forEach(function (p) {
      var w = p.weave, u = Math.max(0, Math.min(1, (t - w.wait) / 0.45)), e = 1 - Math.pow(1 - u, 4), y = f(w.loose + (w.y1 - w.loose) * e);
      if (w.h) p.setAttribute('d', 'M' + f(w.x0) + ' -10C' + f(w.x0) + ' ' + f(w.h * 0.6) + ' ' + y + ' ' + f(w.h * 0.35) + ' ' + y + ' ' + f(w.h + 12));
      else p.setAttribute('d', 'M-20 ' + f(w.y0) + 'C' + f(w.a) + ' ' + f(w.y0) + ' ' + f(w.b) + ' ' + y + ' ' + f(w.xm) + ' ' + y + 'H' + f(w.x1));
    });
    L.forEach(function (l, k) { l.classList.toggle('is-loose', t < 0.35 + k * 0.05); });
  }

  /* A state, not a count: loose lines, lines being gathered, or a bundle that is cut. */
  function drawArt(box) {
    var svg = box.querySelector('svg'), W = box.clientWidth, H = box.clientHeight, kind = box.getAttribute('data-art'); if (!svg || !W || !H) return;
    if (kind === 'ball') { drawBall(box, svg, W, H); return; }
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

  /* THE BALL (2.2). Yarn on a sphere: a wind is a set of parallel circles round one axis, and what a higher wind covers
     is not drawn. The lines it has paid out leave its foot and run to their themes. It turns, so it is drawn on every
     frame while data-done is under 1 and it is in view. */
  var WINDS = [[[0.95, -0.25, 0.38], 8], [[0.35, 0.9, 0.5], 9], [[-0.6, 0.6, 0.6], 11], [[0.7, 0.7, 0.4], 40]];   /* the axis, the lines of the wind; the first lies on top */
  function sphere(r, turn) {
    var c = Math.cos(turn), s = Math.sin(turn), pitch = 5.2, out = [];
    var W = WINDS.map(function (w) { var a = w[0], l = Math.hypot(a[0], a[1], a[2]); return { a: [(a[0] * c + a[1] * s) / l, (a[1] * c - a[0] * s) / l, a[2] / l], h: Math.min(w[1], 2 * r / pitch) * pitch / 2, n: w[1] }; });
    W.forEach(function (w, k) {
      var a = w.a, l = Math.hypot(a[0], a[1]) || 1, u = [a[1] / l, -a[0] / l, 0], v = [-a[2] * u[1], a[2] * u[0], a[0] * u[1] - a[1] * u[0]];
      for (var i = 0; i < w.n; i++) {
        var d = (i - (w.n - 1) / 2) * pitch; if (Math.abs(d) > r - 1) continue;
        var q = Math.sqrt(r * r - d * d), open = false, D = '', N = 72;
        for (var j = 0; j <= N; j++) {
          var t = j / N * 2 * Math.PI, ct = q * Math.cos(t), st = q * Math.sin(t), x = a[0] * d + u[0] * ct + v[0] * st, y = a[1] * d + u[1] * ct + v[1] * st, z = a[2] * d + v[2] * st, seen = z >= 0;
          for (var m = 0; seen && m < k; m++) if (Math.abs(x * W[m].a[0] + y * W[m].a[1] + z * W[m].a[2]) < W[m].h + 1.5) seen = false;
          if (seen) D += (open ? 'L' : 'M') + f(x) + ' ' + f(y); open = seen;
        }
        if (D.indexOf('L') > 0) out.push(D);
      }
    });
    return out;
  }
  function drawBall(box, svg, W, H) {
    var n = Math.max(6, +box.getAttribute('data-n') || 48), goal = function () { return Math.max(0, Math.min(1, +box.getAttribute('data-done') || 0)); };
    var full = Math.min(H * 0.46, W * 0.2), cx = full + 3, foot = H / 2 + full, seed = 9, R = function () { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    var order = [], i; for (i = 0; i < n; i++) order.push(i); order.sort(function () { return R() - 0.5; });
    svg.textContent = ''; var g = document.createElementNS(NS, 'g'), yarn = [], lines = [], per = n / 6, pitch = Math.min(2.6, H * 0.5 / n), air = (H * 0.92 - n * pitch) / 5;
    for (i = 0; i < n; i++) {
      var k = Math.floor(i / per), p = path('', false); p.style.stroke = 'var(--line-thread-' + (k + 1) + ')';
      p.at = order[i]; p.y = H * 0.04 + i * pitch + k * air; svg.appendChild(p); lines.push(p);
    }
    svg.appendChild(g); g.setAttribute('class', 'thread-ball');
    box.show = function () {
      var done = box.done, r = full * Math.cbrt(Math.max(0, 1 - done)), D = r > 3 ? sphere(r, box.turn || 0) : [], xm = cx + (W - cx) * 0.62;
      g.setAttribute('transform', 'translate(' + f(cx) + ' ' + f(foot - r) + ')');
      while (yarn.length < D.length) { var y = path('', false); g.appendChild(y); yarn.push(y); }
      yarn.forEach(function (y, i) { y.setAttribute('d', D[i] || ''); });
      lines.forEach(function (p) {
        var u = Math.max(0, Math.min(1, (done * (n + 8) - p.at) / 8)), t = Math.min(1, u / 0.6);
        p.setAttribute('d', !u ? '' : (t < 1 ? part(cx, foot, (cx + xm) / 2, xm, p.y, t) : curve(cx, foot, xm, p.y) + 'H' + f(xm + (W + 10 - xm) * (u - 0.6) / 0.4)));
      });
    };
    box.goal = goal;
    if (box.done === undefined || still.matches) box.done = still.matches ? goal() : 0;
    box.show();
    if (box.ballReady) return; box.ballReady = true;
    var seen = !window.IntersectionObserver, last = 0;
    function tick(t) {
      var dt = Math.min(0.05, last ? (t - last) / 1000 : 0), way = box.goal() - box.done; last = t;
      if (!seen || still.matches || !box.isConnected) { box.turning = false; if (still.matches) { box.done = box.goal(); box.show(); } return; }
      box.done += Math.sign(way) * Math.min(Math.abs(way), dt * 0.16); box.turn = (box.turn || 0) + dt * (way ? 1.3 : 0.45); box.show();
      if (box.done < 1) requestAnimationFrame(tick); else box.turning = false;
    }
    var go = function () { if (still.matches) { box.done = box.goal(); box.show(); } else if (seen && !box.turning) { box.turning = true; last = 0; requestAnimationFrame(tick); } };
    if (seen) go(); else new IntersectionObserver(function (E) { seen = E[E.length - 1].isIntersecting; go(); }).observe(box);
    new MutationObserver(go).observe(box, { attributes: true, attributeFilter: ['data-done'] });
    if (still.addEventListener) still.addEventListener('change', go);
  }

  /* ---- motion ---- */
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* What is watched is the box around a drawing: a drawing that is still covered is never in view. */
  function firstSight(el, go) {
    var o = new IntersectionObserver(function (E) { if (E.some(function (e) { return e.isIntersecting; })) { o.disconnect(); go(); } }, { threshold: 0.2 });
    o.observe(el);
  }
  function uncover() {
    if (still.matches || !window.IntersectionObserver) return;
    all('[data-draw]').forEach(function (el) {
      if (el.drawReady) return; el.drawReady = true;
      el.classList.add('is-undrawn'); firstSight(el.parentNode, function () { el.classList.remove('is-undrawn'); });
    });
  }

  /* THE PULL. Each line is read once into points on the screen. The pointer crossing it takes hold of the nearest
     point; past its reach the line slips off and swings, and the swing widens and dies in under a second. */
  var STRINGS = '.weave svg, .threadmap-lines, .threadspine, .thread-art:not([data-art="ball"]) svg, .tier-art svg, .mk-problems svg';
  var moving = [], held = [], last = null, frame = 0;

  /* 'M C H V' in user units -> one list of points for each part of the line, in px from the corner of the svg */
  function parts(d, m, r) {
    var T = d.match(/[MCHV]|-?[\d.]+/g) || [], i = 0, x = 0, y = 0, out = [], cur, ox = m.e - r.left, oy = m.f - r.top;
    var put = function (X, Y) { cur.push([X * m.a + ox, Y * m.d + oy]); };
    var line = function (X, Y) { var n = Math.max(2, Math.ceil(Math.hypot((X - x) * m.a, (Y - y) * m.d) / 16)); for (var k = 1; k <= n; k++) put(x + (X - x) * k / n, y + (Y - y) * k / n); x = X; y = Y; };
    while (i < T.length) {
      var c = T[i++];
      if (c === 'M') { x = +T[i++]; y = +T[i++]; out.push(cur = []); put(x, y); }
      else if (c === 'H') line(+T[i++], y);
      else if (c === 'V') line(x, +T[i++]);
      else if (c === 'C') {
        var a = +T[i++], b = +T[i++], e = +T[i++], g = +T[i++], X = +T[i++], Y = +T[i++];
        var n = Math.max(6, Math.min(80, Math.ceil(Math.hypot((X - x) * m.a, (Y - y) * m.d) / 14)));
        for (var k = 1; k <= n; k++) { var t = k / n, q = 1 - t; put(q * q * q * x + 3 * q * q * t * a + 3 * q * t * t * e + t * t * t * X, q * q * q * y + 3 * q * q * t * b + 3 * q * t * t * g + t * t * t * Y); }
        x = X; y = Y;
      }
    }
    return out;
  }
  function stringsOf(svg, r) {
    var P = all('.thread', svg), key = P.length + '/' + Math.round(r.width) + '/' + Math.round(r.height);
    if (svg.strings && svg.stringsKey === key && svg.stringsFirst === P[0]) return svg.strings;
    svg.stringsKey = key; svg.stringsFirst = P[0]; svg.strings = [];
    P.forEach(function (p, i) {
      var m = p.getScreenCTM(); if (!m || !m.a || !m.d) return;
      var line = { el: p, rest: p.getAttribute('d'), m: m, ox: m.e - r.left, oy: m.f - r.top, parts: [] };
      line.parts = parts(line.rest, m, r).filter(function (a) { return a.length > 2; }).map(function (a, j) {
        var s = [0], x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        a.forEach(function (q, k) { if (k) s.push(s[k - 1] + Math.hypot(q[0] - a[k - 1][0], q[1] - a[k - 1][1])); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
        return { line: line, p: a, s: s, box: [x0, y0, x1, y1], reach: 20 + (i * 7 + j * 5) % 25, rate: 34 + (i * 11) % 13, v: null };
      });
      svg.strings.push(line);
    });
    return svg.strings;
  }
  function side(q, k, x, y) {   /* the normal at the point k, and how far the pointer is along it */
    var a = q.p[Math.max(0, k - 1)], b = q.p[Math.min(q.p.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    var nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; return [nx, ny, (x - q.p[k][0]) * nx + (y - q.p[k][1]) * ny];
  }
  function nearest(q, x, y) {
    var best = 1e9, k = 0; for (var i = 0; i < q.p.length; i++) { var d = (q.p[i][0] - x) * (q.p[i][0] - x) + (q.p[i][1] - y) * (q.p[i][1] - y); if (d < best) { best = d; k = i; } } return k;
  }
  function wake(q) { if (moving.indexOf(q) < 0) moving.push(q); if (!frame) frame = requestAnimationFrame(swing); }
  function take(q, k, vx, vy) { q.k = k; q.v = [vx, vy]; q.t = 0; if (held.indexOf(q) < 0) held.push(q); wake(q); }
  function slip(q) { var i = held.indexOf(q); if (i >= 0) held.splice(i, 1); q.t = performance.now(); wake(q); }
  function pluck(q, k, vx, vy) { q.k = k; q.v = [vx, vy]; slip(q); }

  function swing(now) {
    frame = 0; var lines = [];
    moving = moving.filter(function (q) {
      if (!q.line.el.isConnected) { var i = held.indexOf(q); if (i >= 0) held.splice(i, 1); return false; }
      var age = q.t ? Math.max(0, now - q.t) / 1000 : 0; q.amp = q.t ? Math.exp(-5.2 * age) * Math.cos(q.rate * age) : 1; q.wide = 62 * (1 + 2.6 * Math.min(1, age * 1.6));
      if (lines.indexOf(q.line) < 0) lines.push(q.line);
      if (q.t && age > 0.95) { q.v = null; return false; }
      return true;
    });
    lines.forEach(function (l) {
      if (!l.parts.some(function (q) { return q.v; })) { l.el.setAttribute('d', l.rest); return; }
      l.el.setAttribute('d', l.parts.map(function (q) {
        var n = q.p.length, L = q.s[n - 1], c = q.v && q.s[q.k], P = q.p.map(function (a, i) {
          var x = a[0], y = a[1];
          if (q.v) { var u = (q.s[i] - c) / q.wide, end = Math.min(1, q.s[i] / 40, (L - q.s[i]) / 40), w = q.amp * Math.exp(-u * u) * end * (2 - end); x += q.v[0] * w; y += q.v[1] * w; }
          return [(x - l.ox) / l.m.a, (y - l.oy) / l.m.d];
        });
        var d = 'M' + f(P[0][0]) + ' ' + f(P[0][1]);
        for (var i = 1; i < n - 1; i++) d += 'Q' + f(P[i][0]) + ' ' + f(P[i][1]) + ' ' + f((P[i][0] + P[i + 1][0]) / 2) + ' ' + f((P[i][1] + P[i + 1][1]) / 2);
        return d + 'L' + f(P[n - 1][0]) + ' ' + f(P[n - 1][1]);
      }).join(''));
    });
    if (moving.some(function (q) { return q.t; })) frame = frame || requestAnimationFrame(swing);
  }

  function pull(e) {
    var X = e.clientX, Y = e.clientY, from = last; last = [X, Y];
    if (still.matches || !from) return;
    all(STRINGS).forEach(function (svg) {
      var r = svg.getBoundingClientRect(); if (!r.width || !r.height) return;
      if (Math.max(X, from[0]) < r.left - 30 || Math.min(X, from[0]) > r.right + 30 || Math.max(Y, from[1]) < r.top - 30 || Math.min(Y, from[1]) > r.bottom + 30) return;
      var w = svg.closest('.weave, .threadmap'); if (w && (w.gather < 1 || w.flow)) return;
      var x = X - r.left, y = Y - r.top, px = from[0] - r.left, py = from[1] - r.top;
      stringsOf(svg, r).forEach(function (l) {
        l.parts.forEach(function (q) {
          if (q.v && !q.t) {   /* in hand */
            var k = nearest(q, x, y), h = side(q, k, x, y); if (Math.abs(h[2]) > q.reach) slip(q); else take(q, k, h[0] * h[2], h[1] * h[2]);
            return;
          }
          var b = q.box; if (Math.max(x, px) < b[0] - 2 || Math.min(x, px) > b[2] + 2 || Math.max(y, py) < b[1] - 2 || Math.min(y, py) > b[3] + 2) return;
          var j = nearest(q, (x + px) / 2, (y + py) / 2), now_ = side(q, j, x, y), was = side(q, j, px, py)[2]; if (was * now_[2] > 0 || was === now_[2]) return;
          var s = was / (was - now_[2]), cx = px + (x - px) * s, cy = py + (y - py) * s, c = q.p[nearest(q, cx, cy)]; if (Math.hypot(c[0] - cx, c[1] - cy) > 14) return;   /* passed by its end */
          var v = now_[2], n = nearest(q, cx, cy);
          if (Math.abs(v) > q.reach) { v = (v > 0 ? 1 : -1) * q.reach * 0.8; pluck(q, n, now_[0] * v, now_[1] * v); } else take(q, n, now_[0] * v, now_[1] * v);
        });
      });
    });
  }
  function letGo() { last = null; held.slice().forEach(slip); }
  function strum(e) {
    var w = !still.matches && e.target.closest('.auth-scene') && e.target.closest('.auth-scene').querySelector('.weave.is-drawn'), svg = w && w.querySelector('svg'), r = svg && svg.getBoundingClientRect();
    if (!r || !r.width || w.gather < 1) return;
    var S = stringsOf(svg, r), y = e.target.getBoundingClientRect().top + e.target.offsetHeight / 2 - r.top, near = S.map(function (l) { return l.parts[0]; }).filter(Boolean)
      .sort(function (a, b) { return Math.abs(a.p[0][1] - y) - Math.abs(b.p[0][1] - y); }).slice(0, w.down ? 999 : 14);
    for (var i = 0; i < 3; i++) { var q = near.splice(Math.floor(Math.random() * near.length), 1)[0]; if (q && !(q.v && !q.t)) pluck(q, Math.min(q.p.length - 2, w.down ? 4 : 12), w.down ? (i % 2 ? 1 : -1) * 9 : 0, w.down ? 0 : (i % 2 ? 1 : -1) * 9); }
  }
  document.addEventListener('pointermove', pull, { passive: true });
  document.addEventListener('pointerdown', function (e) { last = [e.clientX, e.clientY]; }, { passive: true });
  document.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') letGo(); });
  document.addEventListener('pointercancel', letGo); document.documentElement.addEventListener('pointerleave', letGo);
  window.addEventListener('scroll', function () { if (held.length) letGo(); }, { passive: true });
  document.addEventListener('input', strum);

  /* A THEME OPENS. The name, the number and the lines of the theme that was pressed travel to the head of its page, and
     back to the row they came from. Every other step between two pages stays a plain one: a fade says nothing about
     where a thing came from (motion.md). A browser with no view transitions opens the page as before. */
  var pressed = null, named = [], KEY = 'sift-open';
  function stored() { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function words(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function name(els) { ['theme-name', 'theme-count', 'theme-lines'].forEach(function (n, i) { if (els[i]) { els[i].style.viewTransitionName = n; named.push(els[i]); } }); }
  function unname() { named.forEach(function (el) { el.style.viewTransitionName = ''; if (el.forOpen) el.remove(); }); named = []; pressed = null; }
  function callOff(v) { var hush = function () {}; if (v.ready) v.ready.catch(hush); if (v.finished) v.finished.catch(hush); v.skipTransition(); }
  function headOf() { var m = document.querySelector('.screenhead .threadmap--flow'), h = m && document.querySelector('.screenhead .h1'); return h && [h, m.querySelector('.thread-num'), m.querySelector('.threadmap-lines')]; }
  function rowOf(card) { return [card.querySelector('.theme-label a'), card.querySelector('.thread-num'), linesInto(card)]; }
  function linesInto(card) {   /* the lines of one theme, lifted out of the map as a drawing of their own */
    var map = card.closest('.threadmap'), svg = map && map.querySelector('.threadmap-lines'), P = svg ? all('.thread', svg).filter(function (p) { return p.ends && p.ends[1] === card; }) : []; if (!P.length) return null;
    var y0 = 1e9, y1 = -1e9, x = P[0].x; P.forEach(function (p) { y0 = Math.min(y0, p.to[0], p.to[1]); y1 = Math.max(y1, p.to[0], p.to[1]); });
    var c = document.createElementNS(NS, 'svg'), w = x[1] - x[0], h = y1 - y0 + 4; c.forOpen = true;
    c.setAttribute('viewBox', x[0] + ' ' + (y0 - 2) + ' ' + w + ' ' + h); c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;left:' + x[0] + 'px;top:' + (y0 - 2) + 'px;width:' + w + 'px;height:' + h + 'px'; P.forEach(function (p) { c.appendChild(p); }); map.appendChild(c); return c;
  }
  document.addEventListener('click', function (e) { var a = e.target.closest('.theme-label a'); pressed = a && a.closest('.theme'); });
  window.addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    var to = e.activation && e.activation.entry ? new URL(e.activation.entry.url).pathname : '', was = stored(), head = headOf();
    if (pressed) { var a = pressed.querySelector('.theme-label a'); try { sessionStorage.setItem(KEY, JSON.stringify({ name: words(a), from: location.pathname, to: to })); } catch (x) {} if (a.pathname === to) return name(rowOf(pressed)); }
    if (head && was.from === to && was.name === words(head[0])) return name(head);
    callOff(e.viewTransition);
  });
  window.addEventListener('pagereveal', function (e) {
    unname(); if (!e.viewTransition) return;
    var was = stored(), head = headOf(), here = location.pathname, card;
    if (head && was.to === here && was.name === words(head[0])) { var m = head[2].closest('.threadmap'); m.flow = 0; grown(m); draw(); name(head); }   /* its lines have come from the row: they do not grow a second time */
    else if (was.from === here) { draw(); card = all('.theme').filter(function (c) { return words(c.querySelector('.theme-label a')) === was.name; })[0]; if (card) name(rowOf(card)); }
    if (!named.length) return callOff(e.viewTransition);
    e.viewTransition.finished.then(function () { unname(); later(); }, unname);
  });
  window.addEventListener('pagehide', unname);
  window.addEventListener('pageshow', function (e) { if (e.persisted) later(); });

  function draw(map) {
    if (map && map.nodeType) map.flow = still.matches ? 0 : 1;
    uncover(); picks();
    var pitch = token('--thread-pitch') || 2.6, ceiling = token('--thread-max') || 60, max = new Map(), steps = new Map();
    var maps = all('.threadmap'), bundles = all('.bundle[data-n]');
    all('.bundle[data-n],[data-spine],.weave li[data-n],.threadmap [data-from],.threadmap [data-to]').forEach(function (el) {
      var s = scopeOf(el); max.set(s, Math.max(max.get(s) || 0, count(el)));
    });
    max.forEach(function (v, s) { steps.set(s, stepFor(v, ceiling)); });
    bundles.forEach(function (el) { drawBundle(el, steps.get(scopeOf(el)), pitch); });
    maps.forEach(function (m) { listen(m); grow(m); if (steps.has(scopeOf(m))) drawMap(m, steps, pitch); });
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
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { draw(); }); else draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  window.addEventListener('resize', later);
})();
