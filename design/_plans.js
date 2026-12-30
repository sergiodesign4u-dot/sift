/* design/_plans.js - the plan calculator of the landing page (0.0), one block on one screen.
   Two numbers of the reader pick the plan that fits, name it in words and count its price. The page
   opens on 5 people and says the same without this file; the calculator itself stays hidden then.
   Prices are the hypotheses of research/docs/strategy.md section 3. No em dash in this file. */
(function () {
  var box = document.querySelector('.mk-calc'); if (!box) return;
  var items = box.querySelector('#plan-items'), seats = box.querySelector('#plan-seats'), out = box.querySelectorAll('output');
  var total = box.querySelector('.mk-answer-total'), why = box.querySelector('.mk-answer-why'), go = box.querySelector('.mk-answer a');
  var tiers = Array.prototype.slice.call(document.querySelectorAll('.tier')), STEPS = [100, 250, 500, 1000, 2000, 3750, 5000];
  var button = function (t) { return t.querySelector('.btn, .btn--ghost'); };
  function show() {
    var last = +items.value === STEPS.length - 1, n = STEPS[+items.value], s = +seats.value, many = s > 20;
    var k = many ? 3 : s > 4 ? 2 : s > 1 || n > 250 ? 1 : 0, people = many ? 'more than 20' : String(s);
    out[0].textContent = n.toLocaleString('en-US') + (last ? ' or more' : ''); out[1].textContent = people;
    items.setAttribute('aria-valuetext', out[0].textContent + ' items'); seats.setAttribute('aria-valuetext', people + (s === 1 ? ' person' : ' people'));
    items.style.setProperty('--p', items.value / 6); seats.style.setProperty('--p', (s - 1) / 20);
    tiers.forEach(function (t, i) {
      var fit = i === k; t.classList.toggle('is-fit', fit); t.classList.toggle('on-decision', fit);
      button(t).className = fit ? 'btn' : 'btn--ghost';
      t.querySelector('.tier-tab').textContent = fit ? (s === 1 ? 'Fits one person' : 'Fits ' + people + ' people') : '';
    });
    total.textContent = k === 3 ? 'Custom' : k === 0 ? '$0' : '$' + [0, 30, 20][k] * s + ' to $' + [0, 40, 25][k] * s + ' a month';
    why.textContent = k === 3 ? 'Above 20 seats the price is set per company.' : k === 0 ? 'Free covers one person and up to 250 items a month.'
      : (k === 2 ? 'Growth, ' : 'Starter, ') + s + (s > 1 ? ' seats' : ' seat') + ', billed annually.';
    go.textContent = button(tiers[k]).textContent;
  }
  items.addEventListener('input', show); seats.addEventListener('input', show);
  window.addEventListener('pageshow', show);   /* Back puts the sliders where they were left, after this file has run */
  box.hidden = false; show();
})();
