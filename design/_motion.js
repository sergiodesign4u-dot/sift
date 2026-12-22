/* design/_motion.js - the entrance of the landing page (0.0): its headings and its blocks. The owner, 2026-12-22, with GSAP.
   Only this page has it. A heading rises out of its own line, a block follows it, once and never again on the way back;
   the pink band opens to the edges as it comes. The threads are not touched: system/threads.js moves them.
   The library stands in vendor/gsap/, so the page asks nothing of another site. Under prefers-reduced-motion, or without
   this file, everything stands in its place. Rules: design/kit/docs/motion.md section 10. No em dash in this file. */
(function () {
  var root = document.documentElement, show = function () { root.removeAttribute('data-enter'); };
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText || !document.querySelector('.mk-hero')) return show();
  var gsap = window.gsap; gsap.registerPlugin(window.ScrollTrigger, window.SplitText);
  var all = function (s) { return gsap.utils.toArray(s); }, AT = 'top 86%';

  /* The lines of a text, each rising out of its own edge. The heading is put back whole at the end, so a change of width
     breaks it anew and a screen reader never meets the pieces. */
  function rise(el, o) {
    var s = window.SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'mk-line' });
    return gsap.from(s.lines, Object.assign({ yPercent: 115, duration: 1, stagger: 0.09, ease: 'power4.out', onComplete: function () { s.revert(); } }, o));
  }
  function follow(els, o, trigger) {
    if (!els.length) return; return gsap.from(els, Object.assign({ y: 36, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' }, o, trigger ? { scrollTrigger: { trigger: trigger, start: AT, once: true } } : {}));
  }

  /* the lines are cut after the typeface has come, and no later than 1.2s: a hero that is already read is not hidden again */
  var fonts = Promise.race([document.fonts && document.fonts.ready, new Promise(function (r) { setTimeout(r, 1200); })]);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
    var live = true;
    fonts.then(function () {
      if (!live) return;
      if (root.hasAttribute('data-enter')) { rise('.mk-hero .mk-h1', { duration: 1.15, stagger: 0.1 }); follow(all('.mk-hero > :is(.mk-lead, .mk-cta, .mk-note)'), { y: 24, delay: 0.4, stagger: 0.1 }); show(); }
      all('.mk-section .mk-h2').forEach(function (h) { rise(h, { scrollTrigger: { trigger: h, start: AT, once: true } }); });
      all('.mk-section-sub, .mk-example .mk-cta, .mk-example .mk-note').forEach(function (p) { follow([p], { y: 20, delay: 0.15 }, p); });
      all('.mk-problems > li, .mk-calc, .try-board, .mk-promises > li').forEach(function (b) { follow([b], {}, b); });
      all('.tiers, .mk-links, .mk-faq').forEach(function (g) { follow(gsap.utils.toArray(g.children), {}, g); });
      follow(all('.mk-step'), { y: 0, duration: 1, stagger: 0.35 }, '.mk-steps');   /* no travel: the threads between the cards are measured from where they stand */
      var band = document.querySelector('.mk-example'), doc = band && band.querySelector('.mk-doc');
      if (band) gsap.fromTo(band, { clipPath: 'inset(0% 5% 0% 5% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 25%', scrub: true } });
      if (doc) gsap.from(doc, { y: 90, rotation: 3, ease: 'none', scrollTrigger: { trigger: band, start: 'top bottom', end: 'top 15%', scrub: 0.6 } });
    });
    return function () { live = false; show(); };
  });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) show();
})();
