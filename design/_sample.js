/* design/_sample.js - the sample data behind a press (2.0, 4.0, 4.1, 5.0, 3.6, and the brief 6.1, 6.3, 6.4). The owner, 2026-12-29.
   A theme page, an evidence page and the page of a source are drawn once, for one theme, one quote and Intercom. The
   address says which one was pressed (theme.html?theme=2, evidence.html?theme=2&item=3, sources-manage.html?source=csv,
   build-brief.html?themes=2,6)
   and this file puts that one in place. With no query the page stands as it is drawn. It loads before system/threads.js,
   so the lines are drawn from the new numbers. In the product the server does this. Themes 1 and 5 have pages of their
   own, so only their quotes stand here, for 5.0: they repeat theme.html and theme-low-signal.html word for word.
   User content, not interface text: the lines around it belong to voice/docs/microcopy.md. No em dash in this file. */
(function () {
  var Q = new URLSearchParams(location.search), page = location.pathname.split('/').pop();
  var IC = 'Intercom', CSV = 'CSV import';
  /* a quote: number, source, age, who, words */
  var THEMES = {
    1: { name: 'Onboarding is confusing', n: 42, page: 'theme.html', quotes: [
      [1, IC, '2 days ago', 'Customer, mid-market', 'I signed up and just stared at an empty dashboard. No idea what to do first, or where my data was supposed to come from.'],
      [3, IC, '5 days ago', 'Customer, SMB', 'Took me three tries to understand I had to import feedback before anything would show up.'],
      [5, IC, '9 days ago', 'Customer, enterprise', 'My team gave up during setup because the first-run screen was blank with no guidance.'],
      [6, IC, '11 days ago', 'Customer, mid-market', 'Where do I even start? The empty state should just tell me to connect Intercom or upload a CSV.'],
      [2, CSV, '4 days ago', 'Support ticket', 'The setup skipped right past connecting a source, so I landed on a blank screen with nothing to look at.'],
      [4, CSV, '1 week ago', 'Survey response', "Onboarding assumed I already knew the product. A short 'do this first' would have saved me an hour."] ] },
    2: { name: 'Slow export on large accounts', n: 28, page: 'theme.html?theme=2', first: '6 weeks ago',
      claims: [
        ['Exports time out or lag for accounts with large datasets, blocking reporting workflows.', [[1, 11], [3, 6]]],
        ['The complaint scales with workspace size.', [[2, 8], [4, 3]]] ],
      reason: 'all 28 describe an export that is slow or fails, and each comes from an account with a lot of data. Crashes while a file is being uploaded were left out and sit under "Mobile app crashes on upload" instead.',
      none: 'No CSV item mentions exports, so this rests on one source.',
      quotes: [
        [1, IC, '5 days ago', 'Customer, mid-market', 'Exporting our account data takes minutes and sometimes just fails.'],
        [2, IC, '8 days ago', 'Customer, enterprise', 'The bigger our workspace gets, the slower export becomes.'],
        [3, IC, '10 days ago', 'Customer, enterprise', 'The weekly report waits for an export that times out, so I send it late.'],
        [4, IC, '2 weeks ago', 'Customer, mid-market', 'Small projects export fine. The one with three years of data never finishes.'] ] },
    3: { name: 'Confusing billing and invoices', n: 19, page: 'theme.html?theme=3', first: '5 weeks ago',
      claims: [
        ['Invoices are hard to read.', [[1, 7], [3, 4]]],
        ['The plan limits are unclear, which drives billing tickets.', [[2, 5], [4, 3]]] ],
      reason: 'all 19 are about reading an invoice or knowing what a plan includes. Confusion about price during sign-up is counted here and not under "Onboarding is confusing".',
      none: 'No Intercom item mentions billing, so this rests on one source.',
      quotes: [
        [1, CSV, '3 days ago', 'Support ticket', 'I could not tell what I was being charged for on the invoice.'],
        [2, CSV, '6 days ago', 'Support ticket', 'We reached a limit that nobody here knew our plan had.'],
        [3, CSV, '9 days ago', 'Survey response', 'The invoice shows one total and no breakdown by seat.'],
        [4, CSV, '2 weeks ago', 'Support ticket', 'I upgraded and still cannot tell what my plan includes.'] ] },
    4: { name: 'Mobile app crashes on upload', n: 14, page: 'theme.html?theme=4', first: '4 weeks ago', brief: 'build-brief.html?themes=1,2,3,4',
      claims: [
        ['The app closes when a file is attached on a phone.', [[1, 6], [2, 4]]],
        ['The upload is lost and has to be started again.', [[3, 4]]] ],
      reason: 'all 14 describe the mobile app closing while a file is being attached. Slow uploads that did finish were left out.',
      none: 'No CSV item mentions the mobile app, so this rests on one source.',
      quotes: [
        [1, IC, '1 week ago', 'Customer, SMB', 'The app closes itself every time I attach a file over a few megabytes.'],
        [2, IC, '10 days ago', 'Customer, mid-market', 'It crashes when I attach a photo from my phone. From the laptop it works.'],
        [3, IC, '2 weeks ago', 'Customer, SMB', 'After the crash the upload is gone and I start again from nothing.'] ] },
    5: { name: 'Wants Salesforce integration', n: 6, low: true, page: 'theme-low-signal.html', quotes: [
      [1, IC, '9 days ago', 'Customer, enterprise', "We'd adopt this fully if it pushed themes into Salesforce so our CS team sees them."],
      [2, IC, '2 weeks ago', 'Sales call note', 'Any plan for a Salesforce integration? That is where our account data lives.'],
      [3, IC, '3 weeks ago', 'Customer, SMB', 'Would be great to link feedback to Salesforce opportunities.'],
      [4, IC, '3 weeks ago', 'Customer, mid-market', 'Salesforce sync is the one thing keeping us from rolling this out wider.'],
      [5, IC, '1 month ago', 'Support ticket', 'Can this connect to Salesforce? We do not want another silo.'],
      [6, IC, '1 month ago', 'Customer, enterprise', 'Plus one for Salesforce. Our RevOps team asked about it.'] ] },
    6: { name: 'Dark mode requested', n: 4, low: true, page: 'theme-low-signal.html?theme=6', first: '3 weeks ago', brief: 'build-brief-thin-warning.html',
      notice: 'Four mentions is a weak signal, not a confirmed pattern, so treat this as a lead to watch rather than a decision. All four arrived in a CSV import, which means this is one channel\'s view of the problem. What would change it is more of the same over time, and the count above is the thing to watch. Every item is open below, exactly as on a strong theme.',
      claims: [
        ['Four items ask for a dark theme.', [[1, 1], [2, 1], [3, 1], [4, 1]]],
        ['Two of the four mention late hours.', [[1, 1], [4, 1]]] ],
      reason: 'all four ask for dark colours by name. Requests for larger text were left out: they are about reading too, but a dark theme would not answer them.',
      none: 'No Intercom item mentions a dark theme, so this rests on one source.',
      quotes: [
        [1, CSV, '12 days ago', 'Survey response', 'Reading this at night is rough. A dark theme would help.'],
        [2, CSV, '2 weeks ago', 'Support ticket', 'Is a dark mode planned? The white screen is hard on my eyes.'],
        [3, CSV, '3 weeks ago', 'Survey response', 'Dark mode, please. Everything else I use has one.'],
        [4, CSV, '3 weeks ago', 'Support ticket', 'I work late shifts. Please add a dark theme.'] ] }
  };
  var $ = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var short = function (s) { return s === CSV ? 'CSV' : s; };
  var item = function (t, n) { return 'evidence.html?theme=' + t + '&item=' + n; };
  function paint(el, n) { for (var i = 1; i < 7; i++) el.classList.remove('thread-' + i); el.classList.add('thread-' + n); }
  function title(from, to) { document.title = document.title.replace(from, to); }

  function theme(id) {
    var t = THEMES[id], src = short(t.quotes[0][1]), end = 'flow-' + src.toLowerCase(), low = t.low ? ' data-low' : '', head = $('.screenhead');
    paint(head, id); all('.threadmap').forEach(function (m) { if (!head.contains(m)) paint(m, id); });
    $('.breadcrumb [aria-current]').textContent = $('h1').textContent = t.name;
    title(' (in colour)', ', ' + t.name + ' (in colour)');
    $('.scope', head).innerHTML = '<b>' + t.n + '</b> items in the last 30 days, from 1 source: <b>' + src + ' ' + t.n + '</b>. First seen ' + t.first + ', latest ' + t.quotes[0][2] + '. Rank ' + id + ' of 12 by signal.' + (t.low ? ' <span class="badge-low">low signal</span>' : '');
    if (t.brief) $('.btn', head).setAttribute('href', t.brief);
    $('.threadmap-col', head).innerHTML = '<p class="threadmap-end" id="' + end + '">' + src + ' <span>' + t.n + ' items</span></p>';
    var sum = $('.threadmap-total', head); sum.setAttribute('data-from', end + ':' + t.n); $('.thread-num', sum).textContent = t.n;
    if (t.notice) $('.notice').innerHTML = '<b class="notice-t">Thin evidence.</b> ' + esc(t.notice);
    var source = {}; t.quotes.forEach(function (q) { source[q[0]] = short(q[1]); });
    $('.claims').innerHTML = t.claims.map(function (c) {
      return '<li class="claim" data-to="' + c[1].map(function (p) { return 'e' + p[0] + ':' + p[1]; }).join(' ') + '"' + low + '><span class="bundle bundle--strip" data-n="' + c[1].reduce(function (s, p) { return s + p[1]; }, 0) + '"' + low + ' aria-hidden="true"></span><div class="claim-body"><p class="claim-text">' + esc(c[0]) + '</p><div class="claim-cites">' +
        c[1].map(function (p) { var s = source[p[0]], more = p[1] - 1; return '<a class="citechip" href="#e' + p[0] + '" aria-label="Evidence item ' + p[0] + ', ' + s + (more ? ', and ' + more + ' more' : '') + '"><span class="cite">' + p[0] + '</span> ' + s + (more ? ' +' + more : '') + '</a>'; }).join(' ') + '</div></div></li>';
    }).join('');
    $('.reason').innerHTML = '<b>Why these items are one theme:</b> ' + esc(t.reason);
    $('#evidence-t').textContent = 'Evidence, ' + t.n + ' items';
    $('.filtered-list .toolbar-row').innerHTML = '<button class="chip is-on" aria-pressed="true">Group by source</button> <button class="chip" aria-pressed="false">' + src + ' <span class="chip-count">' + t.n + '</span></button>';
    $('.grouped-list').innerHTML = '<h3 class="group-t">' + src + ', ' + t.n + ' items</h3><ul class="list">' + t.quotes.map(function (q) {
      return '<li id="e' + q[0] + '"><a class="snippet" href="' + item(id, q[0]) + '"><span class="cite">' + q[0] + '</span><div class="snippet-quote">"' + esc(q[4]) + '"</div><div class="snippet-meta"><b>' + q[1] + ', ' + q[2] + '</b> <span>' + q[3] + '</span></div></a></li>';
    }).join('') + '</ul><p class="listnote">' + esc(t.none) + '</p>';
    var more = $('.list-foot button'); if (more) more.textContent = 'Load ' + (t.n - t.quotes.length) + ' more items';
    all('.appmain > .listnote').forEach(function (p) { p.textContent = 'All ' + t.n + ' items are on this screen. There is nothing further to load.'; });
  }

  function evidence(id, n) {
    var t = THEMES[id], q = t.quotes.filter(function (x) { return x[0] === n; })[0]; if (!q) return;
    paint($('.threadmap'), id);
    all('a[href="theme.html"]').forEach(function (a) { a.setAttribute('href', t.page); });
    $('.breadcrumb a:last-of-type').textContent = $('.src-stat .link').textContent = $('#whole .panel-t').textContent = t.name;
    title(' (in colour)', ', ' + t.name + ' ' + n + ' (in colour)');
    $('.main-head .sub').textContent = 'The raw customer voice behind "' + t.name + '", in context.';
    $('#from').innerHTML = short(q[1]) + ' <span>' + (q[1] === CSV ? 'imported 2 days ago' : 'synced 2 hours ago') + '</span>';
    $('.rawitem-meta').innerHTML = '<span class="cite">' + n + '</span> ' + q[1] + ' &middot; ' + q[2] + ' &middot; ' + q[3];
    if (id !== 1 || n !== 1) $('.rawitem-quote').textContent = '"' + q[4] + '"';
    var whole = $('#whole .bundle'); whole.setAttribute('data-n', t.n); $('#whole .thread-num').textContent = t.n;
    if (t.low) { whole.setAttribute('data-low', ''); $('#whole .conf').insertAdjacentHTML('afterend', ' <span class="badge-low">low signal</span>'); }
    var v = all('.src-stat-v'), who = q[3].split('Customer, ')[1];
    v[0].textContent = q[1] === CSV ? 'CSV import' : 'Intercom connection';
    v[2].textContent = who ? who.charAt(0).toUpperCase() + who.slice(1) : 'Not given'; var cite = $('.cite', v[4]); cite.textContent = n; paint(cite, id);
  }

  /* 3.6 for a file: nothing is live, so there is no sync to stop, and a newer file is the way to bring more in */
  function csv() {
    $('.breadcrumb [aria-current]').textContent = 'CSV import'; $('h1').textContent = 'Manage CSV import';
    title('Source manage', 'Source manage, CSV');
    $('.screenhead .sub').textContent = 'Batch import, imported 2 days ago. PII is scrubbed by default.';
    var end = $('.threadmap-end'); end.id = 'flow-csv'; end.setAttribute('data-to', 'flow-total:840'); end.textContent = 'CSV'; $('#flow-total .thread-num').textContent = '840';
    var l = all('.src-stat-l'), v = all('.src-stat-v'); v[0].textContent = 'Batch import'; v[1].textContent = 'Imported'; v[2].textContent = '840'; l[3].textContent = 'Imported'; v[3].textContent = '2 days ago';
    var c = all('.src-card'), again = $('button', c[0]);
    $('.src-card-d', c[0]).textContent = 'Bring in a newer file. Existing items are de-duplicated and PII is scrubbed on the way in.';
    again.outerHTML = '<a class="btn--ghost" href="connect-csv-upload.html">Import a file</a>';
    $('.src-card-name', c[1]).textContent = 'Remove'; $('.src-card-d', c[1]).textContent = 'Removing takes the import off the list of sources. Imported feedback and existing citations stay.';
    $('button', c[1]).textContent = 'Remove CSV import';
    $('#disconnect-t').textContent = 'Remove CSV import?'; $('#disconnect p').textContent = 'It leaves the list of sources. The 840 items already in Sift stay, and so do the citations.';
    $('#disconnect .btn--danger').textContent = 'Remove';
  }

  /* THE BRIEF: 6.1, 6.3 and 6.4 with the themes that were ticked on 2.0, ?themes=2,6 in the order of the brief. What the page
     draws for themes 1, 2 and 3 is used as it stands; the others are built from their quotes, with the same markup. */
  var BRIEF = {
    4: 'The app closes when a file is attached on a phone {0}. The upload is lost and has to be started again {2}.',
    5: 'Six items ask for a Salesforce connection {0}, and two of them say it holds back wider use {3}.',
    6: 'Four items ask for a dark theme {0}, and two of them mention late hours {3}.' };
  var WHY = { '1,6,2,3': 'Onboarding blocks activation for every new account, so it leads. Dark mode has four mentions and I am ranking it second anyway, because it is the cheapest thing on this list to ship. Treat that one as a judgement call, not a finding.' };
  var DATES = { '2 days ago': '2 August', '3 days ago': '1 August', '4 days ago': '31 July', '5 days ago': '30 July', '6 days ago': '29 July', '1 week ago': '28 July', '8 days ago': '27 July', '9 days ago': '26 July', '10 days ago': '25 July', '11 days ago': '24 July', '12 days ago': '23 July', '2 weeks ago': '21 July', '3 weeks ago': '14 July', '1 month ago': '5 July' };
  var WORDS = ['', 'One theme carries', 'Two themes carry', 'Three themes carry', 'Four themes carry', 'Five themes carry', 'Six themes carry'];
  var sumOf = function (ids) { return ids.reduce(function (s, i) { return s + THEMES[i].n; }, 0); };
  var countOf = function (ids) { return ids.length + (ids.length === 1 ? ' theme' : ' themes'); };
  var fromOf = function (i) { var s = i === 1 ? 'CSV, Intercom' : short(THEMES[i].quotes[0][1]); return s + (THEMES[i].low ? ' only' : ''); };
  var badge = ' <span class="badge-low">low signal</span>';
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function carry(ids) { all('a[href^="shared-brief.html"],a[href^="share-link-loading.html"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').split('?')[0] + '?themes=' + ids); }); }

  /* 2.0: the way to the brief carries the ticks, again after Back */
  function ticks() {
    var on = all('.theme input:checked').map(function (b) { return b.closest('.theme').id.replace('theme-', ''); });
    all('.appmain a[href^="build-brief.html"]').forEach(function (a) { a.setAttribute('href', 'build-brief.html' + (on.length ? '?themes=' + on : '')); });
  }

  /* 6.1 with a thin theme in it: said before the brief is shared (microcopy.md section 6, "Build (6.1) | Notice") */
  function thin(ids) {
    if (!ids.length) return; var one = ids.length === 1, and = function (k) { return ids.map(function (i) { return esc(THEMES[i][k]); }).join(' and '); };
    $('.brief-compose').insertAdjacentHTML('beforebegin', '<p class="notice notice--warn"><b class="notice-t">' + and('name') + (one ? ' has ' : ' have ') + and('n') + (one ? ' items, so it is a lead and not a pattern.</b> It keeps its label' : ' items, so they are leads and not patterns.</b> They keep their labels') + ' in the shared brief.</p>');
  }

  function build(ids) {
    var list = $('.brief-compose .list'), row = $('.briefrow', list), low = ids.filter(function (i) { return THEMES[i].low; }).length;
    var rows = ids.map(function (i, k) {
      var t = THEMES[i], r = row.cloneNode(true), b = $('.bundle', r); paint(r, i); b.setAttribute('data-n', t.n); if (t.low) b.setAttribute('data-low', '');
      $('.rank', r).textContent = k + 1; $('.briefrow-label', r).textContent = t.name;
      $('.briefrow-meta', r).textContent = fromOf(i) + ' \u00b7 latest feedback ' + t.quotes[0][2];
      $('.thread-num', r).textContent = t.n; if (t.low) $('.conf', r).insertAdjacentHTML('beforeend', badge);
      $('.btn--icon', r).setAttribute('aria-label', 'Remove ' + t.name + ' from this brief'); return r;
    });
    list.textContent = ''; rows.forEach(function (r) { list.appendChild(r); });
    $('#brief-themes').textContent = 'In this brief \u00b7 ' + countOf(ids);
    $('.selbar-note').textContent = countOf(ids) + ', ' + sumOf(ids) + ' feedback items behind ' + (ids.length === 1 ? 'it' : 'them') + (low ? ' \u00b7 ' + low + ' low signal' : '');
    var own = $('#rationale'); if (String(ids) !== '1,2,3' && own.value === own.defaultValue) own.value = WHY[ids] || '';   /* the reason is the author's own, so a new order starts without one, and what the browser brought back after Back stays */
    thin(ids.filter(function (i) { return THEMES[i].low; }));
    carry(ids);
  }

  function share(ids) {
    $('.brief-threads').innerHTML = ids.map(function (i) { return '<span class="bundle bundle--slim thread-' + i + '" data-n="' + THEMES[i].n + '"' + (THEMES[i].low ? ' data-low' : '') + '></span>'; }).join('');
    carry(ids);
  }

  function shared(ids) {
    var key = $('.pub-key ol'), end = all('.pub-h2')[1], parts = {}, keys = {}, why = $('.pub-rationale'), last = 0, moved = {};
    all('.pub-theme').forEach(function (s, k) { parts[k + 1] = s; s.remove(); }); all('li', key).forEach(function (l, k) { keys[k + 1] = l; l.remove(); });
    ids.forEach(function (i, k) {
      var t = THEMES[i], low = t.low ? ' data-low' : '';
      var l = keys[i] || el('<ul><li class="thread-' + i + '"><span class="rank"></span> ' + t.name + ' <span class="conf"><span class="conf-n">' + t.n + ' items</span>' + (t.low ? badge : '') + '</span><span class="bundle bundle--slim" data-n="' + t.n + '"' + low + ' aria-hidden="true"></span></li></ul>').firstElementChild;
      var s = parts[i]; if (!s) {
        var cites = [], text = BRIEF[i].replace(/ \{(\d)\}/g, function (m, q) { cites.push(t.quotes[+q]); var id = 't' + i + '-' + cites.length; return '&nbsp;<a class="cite" href="#' + id + '"></a>'; });
        s = el('<section class="pub-theme thread-' + i + '" data-spine data-n="' + t.n + '"' + low + '><div class="pub-theme-head"><h3><span class="rank"></span> ' + t.name + '</h3><span class="conf"><span class="thread-num">' + t.n + '</span> <span class="conf-u">items</span>' + (t.low ? badge : '') + '</span></div><p>' + text + '</p><ol class="pub-cites">' +
          cites.map(function (q, c) { return '<li id="t' + i + '-' + (c + 1) + '" class="thread-' + i + '"><span class="cite"></span> <span>"' + esc(q[4]) + '" <small>' + q[1] + ', ' + DATES[q[2]] + ', ' + q[3].charAt(0).toLowerCase() + q[3].slice(1) + '.</small></span></li>'; }).join('') + '</ol></section>');
      }
      $('.rank', l).textContent = $('.rank', s).textContent = k + 1; key.appendChild(l); end.parentNode.insertBefore(s, end);
      $('.pub-cites', s).setAttribute('start', last + 1);
      all('.pub-cites li', s).forEach(function (c) { last++; moved[c.id] = last; $('.cite', c).textContent = last; });
    });
    if (String(ids) !== '1,2,3') { if (WHY[ids]) why.innerHTML = '<b>Why this order, from Alex:</b> ' + esc(WHY[ids]); else { why.remove(); var made = $('.pub-method'); made.textContent = made.textContent.replace(/ except the paragraph[^.]*\./, '.'); } }
    var lede = $('.pub-lede'), more = ids[0] === 1 && ids.length > 1;
    if (more) lede.firstChild.data = lede.firstChild.data.replace(/^.*? carry \d+/, WORDS[ids.length] + ' ' + sumOf(ids)); else lede.textContent = WORDS[ids.length] + ' ' + sumOf(ids) + ' of the 2,904 feedback items of the last 30 days.';
    all('.public-main a.cite').forEach(function (a) { var n = moved[a.getAttribute('href').slice(1)]; a.textContent = n; a.setAttribute('aria-label', 'Citation ' + n); a.setAttribute('href', '#c' + n); });
    var marks = all('.pub-cites li'); marks.forEach(function (c) { c.newId = 'c' + moved[c.id]; }); marks.forEach(function (c) { c.id = c.newId; });
    var used = [CSV, IC].filter(function (s) { return ids.some(function (i) { return THEMES[i].quotes.some(function (q) { return q[1] === s; }); }); }).map(short).join(', ');
    all('.pub-meta span').forEach(function (m) { if (/^Sources/.test(m.textContent)) $('b', m).textContent = used; });
  }

  var picked = (Q.get('themes') || '').split(',').map(Number).filter(function (i, k, a) { return THEMES[i] && a.indexOf(i) === k; });
  if (page === 'synthesis.html') { document.addEventListener('change', ticks); window.addEventListener('pageshow', ticks); ticks(); }
  else if (picked.length && page === 'build-brief.html') build(picked);
  else if (picked.length && /^share-link/.test(page)) share(picked);
  else if (picked.length && page === 'shared-brief.html') shared(picked);

  var id = +Q.get('theme'), t = THEMES[id];
  if (page === 'evidence.html' && t) evidence(id, +Q.get('item') || 1);
  else if (t && /^theme(-low-signal)?\.html$/.test(page) && page !== t.page.split('?')[0]) location.replace(t.page);   /* a thin theme has its own page */
  else if (t && t.claims && page === t.page.split('?')[0]) theme(id);
  else if (page === 'sources-manage.html' && Q.get('source') === 'csv') csv();
})();
