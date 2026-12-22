/* design/concept/logo.js - the drafts of the mark, round 2 (2026-12-22). Form A is the logo: scripts/brand.js writes it to files.
   A ball of radius 50. The threads that leave it are arcs of one centre at one pitch and then straight lines, so the
   gap between them never changes. The yarn behind them is two winds of parallel arcs, each cut one gap away from
   the threads and from the edge, with no scraps: a piece shorter than `min` is not drawn. No em dash in this file. */
(function () {
  var f = function (n) { return +n.toFixed(2); };
  function circle(c, r) { var P = []; for (var i = 0; i < 1440; i++) { var t = i / 720 * Math.PI; P.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); } return P; }
  function runs(P, ok) { var F = P.map(ok), s = F.indexOf(false), out = [], run = []; for (var j = 1; j <= P.length; j++) { var q = (s + j) % P.length; if (F[q]) run.push(P[q]); else { if (run.length > 1) out.push(run); run = []; } } return out; }
  function length(x) { var L = 0; for (var m = 1; m < x.length; m++) L += Math.hypot(x[m][0] - x[m - 1][0], x[m][1] - x[m - 1][1]); return L; }
  function build(o) {
    var L = [], lim = 50 - o.w / 2, last = o.r0 + (o.n - 1) * o.g, inside = function (p) { return Math.hypot(p[0], p[1]) <= lim; };
    var zone = function (p) { var d = p[0] > o.C[0] && p[1] > o.C[1] ? p[1] - o.C[1] : Math.hypot(p[0] - o.C[0], p[1] - o.C[1]); return d < o.r0 - o.g ? 0 : d > last + o.g ? 1 : 2; };
    o.winds.forEach(function (q, k) {
      for (var r = q[2]; r < 200; r += o.g) runs(circle(q, r), function (p) { return inside(p) && zone(p) === k; }).forEach(function (x) {
        if (length(x) < o.min) return; var a = x[0], b = x[x.length - 1]; L.push({ d: 'M' + f(a[0]) + ' ' + f(a[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(b[0]) + ' ' + f(b[1]), wind: k });
      });
    });
    for (var i = 0; i < o.n; i++) {
      var r = o.r0 + i * o.g, x = runs(circle(o.C, r), function (p) { return inside(p) && (p[0] <= o.C[0] || p[1] < o.C[1]); }).sort(function (a, b) { return length(b) - length(a); })[0], a = x[x.length - 1];
      L.push({ d: 'M' + f(a[0]) + ' ' + f(a[1]) + 'A' + f(r) + ' ' + f(r) + ' 0 0 0 ' + f(o.C[0]) + ' ' + f(o.C[1] + r) + 'H' + f(o.end(i)), line: i });
    }
    return L;
  }
  var tail = function () { return 98; }, W = [[-60, -90, 58], [70, -50, 66]];
  var FORMS = {
    four:  { C: [20, -52], r0: 44, w: 6, g: 9.2, n: 4, min: 12, end: tail, winds: W, ink: [1, 2, 3, 4] },
    three: { C: [20, -50], r0: 46, w: 6.6, g: 10, n: 3, min: 12, end: tail, winds: [[-60, -90, 58], [70, -46, 68]], ink: [1, 2, 4] },
    round: { C: [20, -52], r0: 44, w: 6, g: 9.2, n: 4, min: 12, end: function (i) { return [47, 46, 42, 35][i]; }, winds: W, ink: [1, 2, 3, 4] },
    small: { C: [16, -46], r0: 42, w: 8.6, g: 13.4, n: 3, min: 10, end: function (i) { return [45, 42, 32][i]; }, winds: [[-60, -90, 58], [70, -46, 72]], ink: [1, 2, 4] }
  };
  FORMS.themes = Object.assign({}, FORMS.four, { yarn: [5, 5] });
  function mark(name, height, o) {
    o = o || {}; var q = FORMS[name], wide = q.end === tail, box = wide ? [-50, -50, 151.5, 100] : [-50, -50, 100, 100], t = 'var(--line-thread-';
    var ink = function (p) { return o.mono ? 'currentColor' : p.line !== undefined ? t + q.ink[p.line] + ')' : q.yarn ? t + q.yarn[p.wind] + ')' : 'currentColor'; };
    return '<svg viewBox="' + box.join(' ') + '" width="' + f(height * box[2] / box[3]) + '" height="' + height + '" fill="none" stroke-width="' + q.w + '" stroke-linecap="round" aria-hidden="true">' +
      build(q).map(function (p, i) { return '<path d="' + p.d + '" pathLength="1" style="stroke:' + ink(p) + ';--i:' + (p.line === undefined ? i : p.line) + '" class="' + (p.line === undefined ? 'yarn' : 'line') + '"/>'; }).join('') + '</svg>';
  }
  window.SiftLogo = { mark: mark, forms: FORMS };
})();
