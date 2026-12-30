#!/usr/bin/env python3
"""scripts/system.py - the rules of the design system that can be read from the files. No browser, about a second.

Usage: python3 scripts/system.py      one line per finding, exit 1 when there is one, 0 when there is none.
The rules (CLAUDE.md, design/system/CLAUDE.md):
  colour     a raw colour (hex, colour function, colour name) in design/system/ css outside tokens.css
  token      a var(--x) of the system that no css of the system defines and threads.js does not set
  duration   a time written as a number in design/system/ css outside tokens.css; zero is no duration
  address    an address outside the site in design/system/ css or threads.js
  dash       an em dash, as a character, an entity or an escape, in any md, html, css or js of the project
  component  a css of components/ or patterns/ with no page registered in design/kit/_nav.js,
             a css of design/system/ with no @import in index.css, an @import of a file that is not there
  md         an md that no html page names
Comments are cut off first, except for the em dash: that rule holds in comments too.
"""
import os, re, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# ---- the exceptions: each one is named here with its reason. One that nothing needs any more is a finding.
S = 'design/system/'
MASK = 'a mask: only its opacity is read, no colour is painted'
ALLOW = {   # (rule, file, what is found): why
    ('colour', S + 'components/scope.css', '#000 in mask'): MASK, ('colour', S + 'components/scope.css', '#000 in -webkit-mask'): MASK,
    ('colour', S + 'components/bundle.css', 'black in mask-image'): MASK, ('colour', S + 'components/bundle.css', 'black in -webkit-mask-image'): MASK,
    ('colour', S + 'one-off.css', 'black in mask-image'): MASK, ('colour', S + 'one-off.css', 'black in -webkit-mask-image'): MASK,
    ('address', S + 'threads.js', 'http://www.w3.org/2000/svg'): 'the name of the svg namespace, never requested',
    ('md', 'research/docs/lean-ux-canvas.md', 'page'): 'it has its place, the section "Lean UX Canvas" of research/research.html, which shows it without naming the file',
}
NOT_OURS = {   # folders and files that are not read at all
    '.git': 'the history', 'node_modules': 'packages', '.playwright-mcp': 'ignored by git', '.impeccable': 'ignored by git',
    '.claude': 'settings of the agent, not of the project', 'design/vendor': 'GSAP, kept as its authors ship it',
}
INSTRUCTIONS = {'CLAUDE.md', 'AGENTS.md'}   # an md for agents: CLAUDE.md frees it from having a page
REPORTS = r'design/concept/audit[\w-]*\.html$'   # an audit names a file to discuss it; that is no place for the file

NAMES = set('''aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood
cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey
darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey
darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite
gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon
lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue
lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid
mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin
navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff
peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver
skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke
yellow yellowgreen'''.split())
COLOUR = re.compile(r'#[0-9a-f]{3,8}\b|(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|(?<![\w-])[a-z]+(?![\w(-])', re.I)
TIME = re.compile(r'(?<![\w.#-])[+-]?(\d*\.?\d+)m?s\b', re.I)
OUTSIDE = re.compile(r'''(?:[a-z]+:)?//[^\s'"()<>;,]+''', re.I)
DASH = re.compile('\u2014|&mdash;|&#0*8212;|&#x0*2014;|\\\\u\\{?0*2014|\\\\0*2014', re.I)

found, needed = [], set()
def add(rule, f, line, what, text):
    if (rule, f, what) in ALLOW: needed.add((rule, f, what)); return
    found.append('%s: %s:%s %s' % (rule, f, line, text) if line else '%s: %s %s' % (rule, f, text))
def blank(rx, s): return re.sub(rx, lambda m: re.sub(r'[^\n]', ' ', m[0]), s, flags=re.S)   # keeps the line numbers
def css(s):   # comments out, strings kept: a quoted "/*" is no comment
    return re.sub(r'''("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|/\*.*?(?:\*/|$)''', lambda m: m[1] or re.sub(r'[^\n]', ' ', m[0]), s, flags=re.S)

T = {}   # every md, html, css and js that is ours
for d, dirs, fs in os.walk('.'):
    d = os.path.relpath(d, '.').replace(os.sep, '/'); at = lambda x: x if d == '.' else d + '/' + x
    dirs[:] = sorted(x for x in dirs if x not in NOT_OURS and at(x) not in NOT_OURS)
    for x in sorted(fs):
        if x.endswith(('.md', '.html', '.css', '.js')): T[at(x)] = open(at(x), encoding='utf8').read()

# ---- the css of the system
sheet = {f: css(s) for f, s in T.items() if f.startswith(S) and f.endswith('.css')}
script = {f: css(s) for f, s in T.items() if f.startswith(S) and f.endswith('.js')}
if not sheet: sys.exit('system: no css in ' + S)
known = {k for s in sheet.values() for k in re.findall(r'(?:^|[{;])\s*(--[\w-]+)\s*:', s)} | \
        {k for s in script.values() for k in re.findall(r'''setProperty\(\s*['"](--[\w-]+)['"]''', s)}
for f, s in {**sheet, **script}.items():
    line = lambda m, at=0: s.count('\n', 0, m.start() + at) + 1
    for m in re.finditer(r'var\(\s*(--[\w-]+)', s):
        # threads.js builds a name from a beginning and a number: one token with that beginning is enough
        if m[1] in known or (f in script and m[1].endswith('-') and any(k.startswith(m[1]) for k in known)): continue
        add('token', f, line(m), m[1], 'var(%s) is defined nowhere' % m[1])
    for m in OUTSIDE.finditer(s):
        if f in script and not re.match(r'[a-z]+:', m[0], re.I) and s[m.start() - 1:m.start()] not in ('"', "'", '`'): continue   # a // comment
        add('address', f, line(m), m[0], 'asks outside the site: ' + m[0])
    if f in script or f == S + 'tokens.css': continue
    bare = blank(r'''url\([^)]*\)|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*\'''', s)
    for m in re.finditer(r'%23[0-9a-f]{3,8}\b', s, re.I): add('colour', f, line(m), m[0], 'raw colour %s in a drawing inside the css' % m[0])
    # a declaration: a name, a colon and a value that ends with ; or }. A selector ends with {, so it is none
    for m in re.finditer(r'(?:(?<=[{;}])|^)\s*(-{0,2}[a-zA-Z][\w-]*)\s*:([^{};]*)(?=[;}]|$)', bare):
        prop, v = m[1].lower(), m[2]
        for c in COLOUR.finditer(v):
            if c[0][0] != '#' and '(' not in c[0] and (c[0].lower() not in NAMES or prop in ('animation', 'animation-name', 'grid-area', 'container', 'container-name', 'font-family')): continue
            add('colour', f, line(m, m.start(2) - m.start() + c.start()), '%s in %s' % (c[0], prop), 'raw colour %s in %s' % (c[0], prop))
        for c in TIME.finditer(v):
            if float(c[1]): add('duration', f, line(m, m.start(2) - m.start() + c.start()), c[0], 'own time %s in %s' % (c[0], prop))

# ---- a component has its page and its import
imports = re.findall(r'''@import\s+(?:url\(\s*)?['"]?([^'")\s;]+)''', sheet.get(S + 'index.css', ''))
for f in sheet:
    if f != S + 'index.css' and f[len(S):] not in imports: add('component', f, 0, 'import', 'has no @import in index.css')
for i in imports:
    if '//' not in i and S + i not in sheet: add('component', S + 'index.css', 0, i, 'imports %s, which is not there' % i)
page = {c: p for p, c in re.findall(r"file: '([^']+)', css: '([^']+)'", css(T.get('design/kit/_nav.js', '')))}
for f in sheet:
    n = f[len(S):]
    if not n.startswith(('components/', 'patterns/')): continue
    p = page.get(n.replace('components/', ''))
    if not p: add('component', f, 0, 'page', 'has no entry in design/kit/_nav.js')
    elif 'design/kit/' + p not in T: add('component', f, 0, 'page', 'has no page: design/kit/%s is not there' % p)

# ---- an md has a place on a page: its path, or its file name when no other md has it, outside html comments
for f, s in T.items():
    for m in DASH.finditer(s): add('dash', f, s.count('\n', 0, m.start()) + 1, 'dash', 'em dash')
mds = [f for f in T if f.endswith('.md')]; names = [os.path.basename(f) for f in mds]
pages = '\n'.join(re.sub(r'<!--.*?-->', '', s, flags=re.S) for f, s in T.items() if f.endswith('.html') and not re.match(REPORTS, f))
for f in mds:
    b = os.path.basename(f)
    if b in INSTRUCTIONS: continue
    if not re.search(r'(?<![\w.-])' + re.escape(b) if names.count(b) == 1 else r'(?:(?<![\w./-])|\.\./|/blob/main/)' + re.escape(f), pages): add('md', f, 0, 'page', 'is named on no html page')

for k in sorted(set(ALLOW) - needed): found.append('exception: nothing needs it any more, take it out of scripts/system.py: %s %s %s' % k)
for x in found: print(x)
print('system: %d css files, %d files read for the em dash, %d md, %d findings, %d named exceptions' % (len(sheet), len(T), len(mds), len(found), len(ALLOW)))
sys.exit(1 if found else 0)
