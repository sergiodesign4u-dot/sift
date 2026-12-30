#!/bin/bash
# scripts/rollout/gate.sh - the contract gate of Stage 12 (rollout.md section 4, "forbidden in a
# screen file"), run on every page of a batch before the browser half (accept.js).
# Usage (repo root): bash scripts/rollout/gate.sh 404.html 500.html ...      pages in design/
#                    bash scripts/rollout/gate.sh kit/grouped-list.html ...  pages of the showcase
#                    bash scripts/rollout/gate.sh                            all of both
# Exits 0 when every page is clean, 1 when one is not (a named page that does not exist is not).
# Per page: forbidden signs (motion, @media, style, fonts), px and hex outside <svg> (a hex after a quote mark
# too; an address in href, the quoted #id of an element of the page and a numeric entity are none), classes not
# defined by a rule anywhere in design/system/ (comments stripped first; double, single or no quotes),
# any attribute into wireframes/ (href, src, any other), the em dash as a character or an entity, and
# relative links and files whose target does not exist (the ?query and the #part are cut off first).
# A clean page prints 0 0 0 0 0 [] []. Four more findings are added at the end only when they are there:
#   stylesheet:[]     a linked stylesheet other than the two of the contract: system/index.css, the one the
#                     product may use, and _panel.css, the chrome of the prototype;
#   external:[]       a request outside the site (src, srcset, poster, link href ...). A canonical link, an
#                     <a href> and text are no request;
#   inline-script:[]  a <script> with a body, an on* attribute, a javascript: address (JSON data is none);
#   filled:[]         rule R1 of design/kit/docs/architecture.md, more than one filled .btn in one scope.
# R1 is counted in the markup, so it is approximate. A scope is the page, with these exceptions: per section
# (or header, footer) on 0.0 and on the pages that stand over it, 0 inside .consent (8.3, 8.4); per .auth-card
# on 1.2; a closed <dialog>, and a block that is `hidden` outside 0.0, counts by itself; .head-action is left
# out when the page has a selection bar (.selbar, .brieftray), because the css shows one or the other.
# A fill a script or a css rule puts on later is not seen here.
# On a page of the showcase only one thing is read: a link or a file into wireframes/. The history hub,
# wireframes/overview.html, may be linked; a grey screen may not, except from a page in KIT_HISTORY.
exec python3 - "$@" <<'PY'
import re, os, sys, glob
from html.parser import HTMLParser
KIT_HISTORY = {'pixel-proof.html'}   # its subject is the grey against the colour
SHEETS = {'system/index.css', '_panel.css'}   # CLAUDE.md, "A screen is assembled from the system"
VOID = set('area base br col embed hr img input link meta source track wbr'.split())
FETCH = {'src', 'srcset', 'poster', 'data', 'action', 'formaction', 'background', 'ping'}

class Page(HTMLParser):
    def __init__(s, src):
        super().__init__(convert_charrefs=True)
        s.tags, s.stack, s.script = [], [], None; s.inline = []
        s.feed(src); s.close()
    def handle_starttag(s, tag, attrs):
        a = {}
        for k, v in attrs: a.setdefault(k, v or '')
        n = {'tag': tag, 'a': a, 'cls': set(a.get('class', '').split()), 'up': list(s.stack), 'line': s.getpos()[0]}
        s.tags.append(n)
        if tag not in VOID: s.stack.append(n)
        if tag == 'script': s.script = n
    def handle_startendtag(s, tag, attrs):
        s.handle_starttag(tag, attrs)
        if tag not in VOID: s.stack.pop()
    def handle_endtag(s, tag):
        for i in range(len(s.stack) - 1, -1, -1):
            if s.stack[i]['tag'] == tag: del s.stack[i:]; break
        if tag == 'script': s.script = None
    def handle_data(s, d):
        if s.script and d.strip() and 'json' not in s.script['a'].get('type', ''): s.inline.append('line %d' % s.script['line'])

def lines(rx, text): return sum(1 for l in text.split('\n') if re.search(rx, l))
def grey(n): return [v for k, v in n['a'].items() if re.search(r'(^|/)wireframes/', v)]
def uniq(x): return list(dict.fromkeys(x))
def cut(m): return m[0] if m[0].startswith('<!--') else '\n' * m[0].count('\n')   # a comment stays, and so do the line numbers
def no_refs(src, ids):   # the page without its drawings and without a # that is an address, not a colour
    s = re.sub(r'<!--.*?-->|<svg\b[^>]*/>|<svg\b.*?</svg>', cut, src, flags=re.S)
    s = re.sub(r'''(?<![\w-])(?:xlink:)?href\s*=\s*("[^":]*"|'[^':]*'|[^\s"'>:]+)''', cut, s)
    return re.sub(r'''(["'])#([\w-]+)\1''', lambda m: '' if m[2] in ids else m[0], s)

css = ''.join(re.sub(r'/\*.*?\*/', '', open(f, encoding='utf8').read(), flags=re.S)
              for d in ('', 'components/', 'patterns/') for f in glob.glob('design/system/' + d + '*.css'))
declared = set(re.findall(r'\.([A-Za-z][\w-]*)', css)) | {'ds-shell', 'ds-stage', 'ds-canvas'}

def filled(name, tags):
    over = any('mk-hero' in n['cls'] for n in tags); bar = any(n['cls'] & {'selbar', 'selbar--static', 'brieftray'} for n in tags)
    count, bad = {}, []
    for n in tags:
        if n['tag'] not in ('a', 'button', 'input') or 'btn' not in n['cls'] or n['cls'] & {'btn--ghost', 'btn--bare'}: continue
        if bar and 'head-action' in n['cls']: continue
        way = n['up'][::-1]; scope, label, most = 'page', 'page', 1
        for u in way:
            if 'consent' in u['cls']: scope, label, most = id(u), '.consent', 0
            elif u['tag'] == 'dialog' and 'open' not in u['a']: scope, label = id(u), 'dialog'
            elif over and u['tag'] in ('section', 'header', 'footer'): scope, label = id(u), u['tag'] + ' at line %d' % u['line']
            elif name.startswith('auth-reset') and 'auth-card' in u['cls']: scope, label = id(u), '.auth-card'
            elif not over and 'hidden' in u['a']: scope, label = id(u), 'hidden block'
            else: continue
            break
        c = count.setdefault(scope, [label, most, []]); c[2].append(n['line'])
    for label, most, at in count.values():
        if len(at) > most: bad.append('%d in %s, lines %s' % (len(at), label, ' '.join(map(str, at))))
    return bad

def screen(name):
    f = 'design/' + name; src = open(f, encoding='utf8').read(); p = Page(src); T = p.tags
    flat = re.sub(r'<svg[^>]*>', '', src)
    a = lines(r'''@media|@keyframes|@starting-style|@view-transition|transition|animation|<style|style\s*=|font-family|fonts\.googleapis|preconnect|Inter\b|IBM Plex''', src)
    b = lines(r'[0-9]px', flat)
    c = lines(r'(^|[^&A-Za-z0-9])#[0-9a-fA-F]{3,8}\b', no_refs(src, {n['a'].get('id') for n in T}))
    d = sorted(set().union(*[n['cls'] for n in T]) - declared)
    e = len({n['line'] for n in T if grey(n)})
    g = lines('\u2014|&mdash;|&#0*8212;|&#[xX]0*2014;', src)
    miss, ext, ins, sheets = [], [], ['script, ' + x for x in uniq(p.inline)], []
    for n in T:
        if n['tag'] == 'link':
            u = n['a'].get('href', '').strip(); t = re.split(r'[?#]', u)[0]
            if ('stylesheet' in n['a'].get('rel', '').lower().split() or n['a'].get('as', '').lower() == 'style' or t.lower().endswith('.css')) and os.path.normpath(t) not in SHEETS: sheets.append('%s, line %d' % (u, n['line']))
        for k, v in n['a'].items():
            v = v.strip()
            if re.match(r'on[a-z]+$', k): ins.append('%s, line %d' % (k, n['line']))
            if re.match(r'javascript:', v, re.I): ins.append('javascript:, line %d' % n['line'])
            link = k in ('href', 'xlink:href')
            if not link and k not in FETCH: continue
            for u in ([x.split()[0] for x in v.split(',') if x.strip()] if k == 'srcset' else [v]):
                if re.match(r'(https?:)?//', u, re.I):
                    if link and (n['tag'] in ('a', 'area') or n['a'].get('rel') in ('canonical', 'alternate')): continue
                    ext.append(u)
                elif u and not re.match(r'[a-z][a-z0-9+.-]*:', u, re.I):
                    t = re.split(r'[?#]', u)[0]
                    if t and not os.path.isfile(os.path.join('design', t)): miss.append(t)
    out = '%s  forbidden:%d px:%d hex:%d wf-href:%d emdash:%d  extra-classes:[%s]  missing-targets:[%s]' % (
        name, a, b, c, e, g, ''.join(x + ' ' for x in d), ''.join(x + ' ' for x in sorted(set(miss))))
    more = [(k, v) for k, v in (('stylesheet', sheets), ('external', uniq(ext)), ('inline-script', uniq(ins)), ('filled', filled(name, T))) if v]
    print(out + ''.join('  %s:[%s]' % (k, '; '.join(v)) for k, v in more))
    return not (a or b or c or d or e or g or miss or more)

def kit(name):
    T = Page(open('design/' + name, encoding='utf8').read()).tags
    bad = [] if os.path.basename(name) in KIT_HISTORY else ['%s at line %d' % (v, n['line']) for n in T for v in grey(n) if not re.search(r'wireframes/overview\.html([?#]|$)', v)]
    if bad or NAMED: print('%s  grey-screens:[%s]' % (name, '; '.join(bad)))
    return not bad

NAMED = sys.argv[1:]
pages = NAMED or [os.path.relpath(f, 'design') for f in sorted(glob.glob('design/*.html')) + sorted(glob.glob('design/kit/*.html')) if f != 'design/overview.html']
dirty = 0
for P in pages:
    if not os.path.isfile('design/' + P): print(P + '  no such file in design/'); dirty += 1; continue
    dirty += not (kit(P) if P.startswith('kit/') else screen(P))
if not NAMED: print('gate: %d pages, %d with a finding' % (len(pages), dirty))
sys.exit(1 if dirty else 0)
PY
