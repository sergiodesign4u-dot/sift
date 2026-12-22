# scripts/handoff/page.py - renders the markdown of handoff/docs/ into handoff/handoff.html.
# The page is written by hand; each rendered section sits between two markers,
#   <!-- md:NAME --> ... <!-- /md:NAME -->
# and this script replaces what is between them. CLAUDE.md: change an md that has a deployed
# page and the section is rebuilt in the same step.
# It also renders case/docs/case.md into case/case.html.
# Usage (repo root): python3 scripts/handoff/page.py
import re, html, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
PAGE = os.path.join(ROOT, 'handoff', 'handoff.html')
OUT = os.path.join(ROOT, 'handoff')   # the folder of the page being written
REPO = 'https://github.com/sergiodesign4u-dot/sift/blob/main/'


def link(target, md_dir):
    """A link inside an md, made to work from handoff/handoff.html."""
    if re.match(r'^[a-z]+:', target) or target.startswith('#'):
        return target
    path, _, frag = target.partition('#')
    full = os.path.normpath(os.path.join(md_dir, path))
    rel = os.path.relpath(full, ROOT)
    if rel.endswith('.html'):
        out = os.path.relpath(full, OUT)
    else:
        out = REPO + rel
    return out + ('#' + frag if frag else '')


def inline(t, md_dir):
    codes = []
    def keep(m):
        codes.append('<code>' + html.escape(m.group(1), quote=False) + '</code>')
        return '\x00%d\x00' % (len(codes) - 1)
    t = re.sub(r'`([^`]+)`', keep, t)
    links = []
    def keep_link(m):
        links.append((m.group(1), link(m.group(2), md_dir)))
        return '\x01%d\x01' % (len(links) - 1)
    t = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', keep_link, t)
    t = html.escape(t, quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<i>\1</i>', t)
    t = re.sub(r'\x01(\d+)\x01', lambda m: '<a href="%s">%s</a>' % (
        html.escape(links[int(m.group(1))][1]), inline(links[int(m.group(1))][0], md_dir)), t)
    t = re.sub(r'\x00(\d+)\x00', lambda m: codes[int(m.group(1))], t)
    return t


def render(md, md_dir, details_level=None):
    """md to html. Headings step down: ## to h3, ### to h4. With details_level=3, every ###
    opens a <details> that closes at the next heading of that level or above."""
    lines, out, para, i, open_det = md.split('\n'), [], [], 0, False

    def flush():
        if para:
            out.append('<p>' + inline(' '.join(para), md_dir) + '</p>')
            para.clear()

    while i < len(lines):
        l = lines[i]
        if l.startswith('```'):
            flush(); j = i + 1; buf = []
            while not lines[j].startswith('```'):
                buf.append(lines[j]); j += 1
            out.append('<pre>' + html.escape('\n'.join(buf), quote=False) + '</pre>'); i = j + 1; continue
        m = re.match(r'^(#{2,4}) (.*)', l)
        if m:
            flush(); lvl = len(m.group(1))
            if open_det and lvl <= (details_level or 0):
                out.append('</details>'); open_det = False
            if details_level and lvl == details_level:
                out.append('<details class="ho-det"><summary>' + inline(m.group(2), md_dir) + '</summary>')
                open_det = True
            else:
                tag = {2: 'h3', 3: 'h4', 4: 'h4'}[lvl]
                out.append('<%s class="ov-%s">%s</%s>' % (tag, tag, inline(m.group(2), md_dir), tag))
            i += 1; continue
        if l.strip() == '---':
            flush(); i += 1; continue
        if l.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append(lines[i]); i += 1
            cells = [[c.strip() for c in re.split(r'(?<!\\) \| ', r.strip()[1:-1])] for r in rows]
            head, data = cells[0], cells[2:]
            t = ['<div class="tbl-wrap"><table class="inv"><thead><tr>']
            t += ['<th scope="col">' + inline(c, md_dir) + '</th>' for c in head]
            t.append('</tr></thead><tbody>')
            for r in data:
                t.append('<tr>' + ''.join('<td>' + inline(c, md_dir) + '</td>' for c in r) + '</tr>')
            t.append('</tbody></table></div>')
            out.append(''.join(t)); continue
        m = re.match(r'^(- |\d+\. )(.*)', l)
        if m:
            flush(); ordered = m.group(1)[0].isdigit(); items = []
            while i < len(lines):
                m2 = re.match(r'^(- |\d+\. )(.*)', lines[i])
                if m2:
                    items.append([m2.group(2)]); i += 1; continue
                if lines[i].startswith('  ') and lines[i].strip() and items:
                    items[-1].append(lines[i].strip()); i += 1; continue
                break
            tag = 'ol' if ordered else 'ul'
            out.append('<%s>%s</%s>' % (tag, ''.join('<li>' + inline(' '.join(x), md_dir) + '</li>' for x in items), tag))
            continue
        if not l.strip():
            flush(); i += 1; continue
        para.append(l.strip()); i += 1
    flush()
    if open_det:
        out.append('</details>')
    return '\n'.join(out)


def body(name, start=None, stop=None):
    md = open(os.path.join(ROOT, 'handoff', 'docs', name), encoding='utf-8').read()
    md = re.sub(r'^# .*\n', '', md, count=1)
    if start:
        md = md[md.index(start):]
    if stop:
        md = md[:md.index(stop)]
    return md


DOCS = os.path.join(ROOT, 'handoff', 'docs')
SECTIONS = {
    'behaviour': render(body('behaviour.md'), DOCS),
    'map': render(body('map.md', stop='## 5. What moves') + body('map.md', start='## 6. Idle control'), DOCS, details_level=3),
    'moves': render(body('map.md', start='## 5. What moves', stop='## 6. Idle control'), DOCS),
    'a11y': render(body('a11y.md'), DOCS),
    'oneshot': render(body('one-shot.md'), DOCS),
    'gaps': render(body('onboarding-gaps.md'), DOCS, details_level=2),
}

page = open(PAGE, encoding='utf-8').read()
for name, html_ in SECTIONS.items():
    a, b = '<!-- md:%s -->' % name, '<!-- /md:%s -->' % name
    assert page.count(a) == 1 and page.count(b) == 1, name
    pre, rest = page.split(a)
    _, post = rest.split(b)
    page = pre + a + '\n' + html_ + '\n' + b + post
open(PAGE, 'w', encoding='utf-8').write(page)
print('rendered', ', '.join('%s %d chars' % (k, len(v)) for k, v in SECTIONS.items()))

# the case material: one md, one page, the same markers
OUT = os.path.join(ROOT, 'case')
CASE = os.path.join(OUT, 'case.html')
md = re.sub(r'^# .*\n', '', open(os.path.join(OUT, 'docs', 'case.md'), encoding='utf-8').read(), count=1)
page = open(CASE, encoding='utf-8').read()
pre, rest = page.split('<!-- md:case -->')
_, post = rest.split('<!-- /md:case -->')
open(CASE, 'w', encoding='utf-8').write(pre + '<!-- md:case -->\n' + render(md, os.path.join(OUT, 'docs')) + '\n<!-- /md:case -->' + post)
print('rendered case')
