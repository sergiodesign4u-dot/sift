#!/usr/bin/env python3
"""scripts/kit/sync.py - writes into the showcase what can be measured, so it cannot drift.

From design/_nav.js (the 51 pages), design/system/tokens.css and the css of each component it fills:
  - "Where it stands" on every component page, uses/screens in design/kit/_nav.js,
    the same cell of the register in design/kit/overview.html and design/kit/docs/inventory.md;
  - "Tokens it reads": every token the css reads, its value in both themes, the selectors that read it;
  - "Reads:" and "Stands on:" in the header of the component css;
  - the totals of tokens on overview.html and architecture.html.
Run after a change in a component, a token or the set of screens:  python3 scripts/kit/sync.py
With --check it writes nothing and exits 1 if a file is out of date. A warning (a line that starts with "!": no line
in WEARS, a role with no dark pair, a token of any kind that no css or script of the system reads, registry and
folder apart) exits 1 with or without --check. A primitive that a role reads counts as read. One token is left out:
--bp-shell-wide, the register of the breakpoint, because a media query cannot read a token.
A new component needs one line in WEARS: the class (or classes) a page must carry to wear it.
"""
import re, os, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
CHECK = '--check' in sys.argv
WEARS = {
 'button': 'btn btn--ghost btn--bare btn--lg', 'link': 'link link--action', 'drag': 'drag', 'input': 'input', 'checkbox': 'check',
 'field-label': 'field-label', 'chip': 'chip', 'confidence': 'conf badge-low thread-num', 'bundle': 'bundle thread-art', 'citation': 'cite citechip',
 'rank': 'rank', 'scope': 'scope', 'tag': 'tag', 'skeleton': 'skel', 'avatar': 'avatar acct-id-avatar', 'iconslot': 'iconslot', 'group-heading': 'group-t',
 'section-note': 'section-note', 'selbar': 'selbar brieftray', 'actionbar': 'actionbar', 'field': 'field field-err', 'auth-card': 'auth-wrap',
 'toolbar': 'toolbar', 'breadcrumb': 'breadcrumb', 'legal-toc': 'legal-toc', 'theme-card': 'theme', 'claim': 'claims', 'snippet': 'snippet',
 'rawitem': 'rawitem rawitem-meta', 'notice': 'notice', 'toast': 'toast', 'phase-strip': 'steps', 'skeleton-card': 'skelrow skelcard',
 'screen-head': 'screenhead main-head', 'source-row': 'src-row src-stats', 'source-card': 'src-card', 'slot': 'slot', 'brief-row': 'brief-row',
 'composer-row': 'briefrow', 'account-row': 'acct-row', 'tier-card': 'tier', 'step-card': 'mk-step', 'form': 'form', 'panel': 'panel',
 'thread-map': 'threadmap', 'state': 'state', 'dialog': 'dialog', 'consent': 'consent', 'legal-doc': 'legal-title', 'public-doc': 'pub-h1',
 'screen-shell': 'app', 'app-header': 'appbar', 'bottom-tabs': 'bottomtabs', 'app-footer': 'appfoot', 'site-footer': 'site-footer',
 'public-bar': 'public-bar', 'account-shell': 'acct-layout acct-id', 'marketing-shell': 'mk-hero', 'grouped-list': 'grouped-list', 'filtered-list': 'filtered-list',
}
out, stale, warn = {}, [], []
def rd(f): return out[f] if f in out else open(f, encoding='utf8').read()
def wr(f, s): out[f] = s
def bare(s): return re.sub(r'/\*.*?\*/', '', s, flags=re.S)
def E(s): return html.escape(s, quote=False)

# ---- the pages
nav, screens = rd('design/_nav.js'), []
for m in re.finditer(r"\{ key: '([\d.]+)', label: '([^']+)', file: '[^']+'.*?states: \[(.*?)\] \}", nav, re.S):
    for i, (lab, f) in enumerate(re.findall(r"label: '([^']+)', file: '([^']+)'", m[3])):
        n = re.search(r'\((\d+\.\d+)\)', lab); num = n[1] if n else m[1]
        lab = re.sub(r' ?\(\d+\.\d+\)', '', lab)
        screens.append((num, m[2] if i == 0 and not n else m[2] + ', ' + lab, f))
files = sorted({s[2] for s in screens}); disk = sorted(f for f in os.listdir('design') if f.endswith('.html') and f != 'overview.html')
if files != disk: warn.append('registry and folder differ: %s' % sorted(set(files) ^ set(disk)))
worn = {f: set(' '.join(re.findall(r'class="([^"]*)"', re.sub(r'<!--.*?-->', '', rd('design/' + f), flags=re.S))).split()) for f in files}
def where(name):
    k = set(WEARS[name].split()); seen, r = set(), []
    for s in screens:
        if s[2] not in seen and worn[s[2]] & k: seen.add(s[2]); r.append(s)
    return r
def ids(r):
    o = []
    for s in r:
        if s[0] not in o: o.append(s[0])
    return ', '.join(o)
def pages(n): return '%d page%s' % (n, '' if n == 1 else 's')

# ---- the tokens
tok = bare(rd('design/system/tokens.css')); light, dark, prim, role = {}, {}, set(), set()
for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', tok):
    d = dict((k, ' '.join(v.split())) for k, v in re.findall(r'(--[\w-]+)\s*:\s*([^;]+);', body))
    if 'data-theme="dark"' in sel: dark.update(d)
    elif ':root' in sel:
        light.update({k: v for k, v in d.items() if k not in light})
        (role if 'on-decision' in sel else prim).update(d)
prim -= role
colour = {k for k in prim if re.match(r'#|rgba?\(|hsl|color-mix', light[k])}
def reads(css):
    s, stack, buf, r = bare(css), [], '', {}
    def flush(t):
        sel = next((x for x in reversed(stack) if not x.startswith('@')), '')
        at = next((x for x in stack if x.startswith('@')), '')
        for k in re.findall(r'var\((--[\w-]+)', t):
            if k in light: r.setdefault(k, []); x = ' '.join(sel.split()) + (' (by width)' if '@container' in at or 'width' in at else ''); x in r[k] or r[k].append(x)
    for c in s:
        if c == '{': stack.append(buf.strip()); buf = ''
        elif c == '}': flush(buf); buf = ''; stack and stack.pop()
        elif c == ';': flush(buf); buf = ''
        else: buf += c
    return r
def val(k):
    v = re.sub(r'var\((--[\w-]+)\)', r'\1', light[k]); w = re.sub(r'var\((--[\w-]+)\)', r'\1', dark.get(k, light[k]))
    return '<code>%s</code>' % E(v) if v == w else '<code>%s</code> light, <code>%s</code> dark' % (E(v), E(w))
def table(r):
    order = {k: i for i, k in enumerate(light)}; rows = ''
    for k in sorted(r, key=lambda k: (k not in role, order[k])):
        sel = [E(x) for x in r[k]]; more = len(sel) - 3
        rows += '          <tr><td><code>%s</code></td><td>%s</td><td>%s%s</td></tr>\n' % (k, val(k), ', '.join('<code>%s</code>' % x for x in sel[:3]), ' and %d more' % more if more > 0 else '')
    return '<div class="tbl-wrap" data-sync="tokens"><table class="kit-tbl"><thead><tr><th>Reads</th><th>Value</th><th>Where</th></tr></thead><tbody>\n%s        </tbody></table></div>' % rows
def wrap(label, words, pad=10):
    o, line = [], '   ' + label + ' '
    for i, w in enumerate(words):
        w += ',' if i < len(words) - 1 else ''
        if len(line) + len(w) > 104: o.append(line.rstrip()); line = ' ' * pad
        line += w + ' '
    return '\n'.join(o + [line.rstrip()]) + '\n'
def section(s, i, fn):
    m = re.search(r'(<section class="kit-sec" id="%s">.*?</h2>)(.*?)(\s*</section>)' % i, s, re.S)
    return s if not m else s[:m.start(2)] + fn(m[2]) + s[m.end(2):]

kn = rd('design/kit/_nav.js'); ov = rd('design/kit/overview.html'); iv = rd('design/kit/docs/inventory.md')
for page, css in re.findall(r"file: '([^']+)', css: '([^']+)'", kn):
    name = os.path.basename(css)[:-4]; pat = css.startswith('patterns/')
    if name not in WEARS: warn.append('no line in WEARS: ' + name); continue
    r = where(name); n = len(r); cf = 'design/system/' + (css if pat else 'components/' + css); src = rd(cf); tk = reads(src)
    P = 'design/kit/' + page; s = rd(P)
    if not pat:
        def w(b):
            b = re.sub(r'\s*<p class="kit-note">(?:(?!</p>).)*?(?:measured in a browser|counted on 20|No screen yet|Bundles: 0\.0|data-sync)(?:(?!</p>).)*</p>', '', b, flags=re.S)
            b = re.sub(r'\s*<p class="kit-note" data-sync="where">.*?</p>', '', b, flags=re.S); b = re.sub(r'\s*<div class="kit-where">.*?</div>', '', b, flags=re.S)
            links = ''.join('\n          <a href="../%s">%s %s</a>' % (x[2], x[0], E(x[1])) for x in r)
            t = '%s of the %d, counted in the markup.' % (pages(n), len(files)) if n else 'No page of the product wears it now.'
            return '\n        <p class="kit-note" data-sync="where">%s</p>' % t + ('\n        <div class="kit-where">%s\n        </div>' % links if n else '') + b.rstrip()
        s = section(s, 'where', w)
        def t(b):
            b = re.sub(r'\s*<div class="tbl-wrap"(?: data-sync="tokens")?><table class="kit-tbl"><thead><tr><th>Reads</th>.*?</table></div>', '', b, count=1, flags=re.S)
            b = re.sub(r'\s*<p class="kit-note">(?:<b>)?(?:The CSS also reads|Kept off the scale)(?:(?!</p>).)*</p>', '', b, flags=re.S)
            return '\n        ' + table(tk) + b.rstrip()
        s = section(s, 'tokens', t)
        wr(P, s)
        kn = re.sub(r"(css: '%s'.*?uses: ')[^']*(', screens: ')[^']*(')" % re.escape(css), lambda m: m[1] + pages(n) + m[2] + (ids(r) or 'none') + m[3], kn, count=1, flags=re.S)
        cell = '%s: %s' % (pages(n), ids(r)) if n else 'none'
        def row(m):
            c = re.findall(r'<td>.*?</td>', m[0], re.S); return m[0].replace(c[3], '<td>%s</td>' % cell, 1) if len(c) > 4 else m[0]
        ov = re.sub(r'<tr><td>\d</td><td><a href="%s">.*?</tr>' % re.escape(page), row, ov, count=1, flags=re.S)
        L = iv.split('\n')
        for i, l in enumerate(L):
            c = l.split(' | ')
            if '`components/%s`' % css in l and re.match(r'\| \d+ \| \*\*', l) and len(c) > 6: c[5] = cell; L[i] = ' | '.join(c)
        iv = '\n'.join(L)
    # the header of the css
    h = src[:src.index('*/')]; f = r'(?m)^   %s.*\n(?: {8,}\S.*\n)*'
    if re.search(f % 'Reads:', h): h = re.sub(f % 'Reads:', lambda m: wrap('Reads:', sorted(tk, key=list(light).index)), h, count=1)
    if not pat and re.search(f % 'Stands on:', h): h = re.sub(f % 'Stands on:', lambda m: wrap('Stands on: %s:' % pages(n), ids(r).split(', ')), h, count=1)
    wr(cf, h + src[src.index('*/'):])
wr('design/kit/_nav.js', kn); wr('design/kit/docs/inventory.md', iv)
ov = re.sub(r'<b>\d+</b><span>primitives, \d+ of them colour', '<b>%d</b><span>primitives, %d of them colour' % (len(prim), len(colour)), ov)
ov = re.sub(r'<b>\d+</b><span>(colour )?roles, each with a theme pair', '<b>%d</b><span>roles, each with a theme pair' % len(role), ov); wr('design/kit/overview.html', ov)
a = rd('design/kit/architecture.html'); a = re.sub(r'\d+ of them, \d+ colour', '%d of them, %d colour' % (len(prim), len(colour)), a)
a = re.sub(r'\d+ of them, each with its pair in the dark theme[^<]*', '%d of them, each with its pair in the dark theme' % len(role), a); wr('design/kit/architecture.html', a)
used = set(re.findall(r'(?:var\(|[\'"])(--[\w-]+)', ''.join(bare(rd(os.path.join(d, f))) for d, _, fs in os.walk('design/system') for f in fs if f.endswith(('.css', '.js')))))
dead = [k for k in light if k != '--bp-shell-wide' and k not in used]
if dead: warn.append('tokens nobody reads: ' + ' '.join(dead))
if set(role) - set(dark): warn.append('roles with no dark pair: %s' % sorted(role - set(dark)))
for f, s in out.items():
    if open(f, encoding='utf8').read() != s:
        stale.append(f)
        if not CHECK: open(f, 'w', encoding='utf8').write(s)
print('%d pages, %d primitives (%d colour), %d roles; %s %d files' % (len(files), len(prim), len(colour), len(role), 'out of date:' if CHECK else 'written:', len(stale)))
for x in (stale if CHECK else []) + ['! ' + x for x in warn]: print('  ' + x)
sys.exit(1 if warn or (CHECK and stale) else 0)
