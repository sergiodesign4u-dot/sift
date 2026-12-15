# scripts/rollout/md2ov.py - renders design/kit/docs/rollout.md (sections 1 to 8) into the hub
# section #rollout of design/overview.html and splices it in place of the old one.
# CLAUDE.md: an md with a deployed page is rebuilt in the same step that changes it.
# Usage (repo root): python3 scripts/rollout/md2ov.py   then node scripts/rollout/ovcheck.js
import re, html, sys, os
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
src = os.path.join(root, 'design/kit/docs/rollout.md')
dst = os.path.join(root, 'design/overview.html')
md = open(src, encoding='utf-8').read()
body = md.split('\n## 1. Estimate', 1)[1]
body = '## 1. Estimate' + body

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', lambda m: '<code>' + m.group(1) + '</code>', t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    return t

out, lines, i = [], body.split('\n'), 0
para = []
def flush():
    global para
    if para: out.append('<p>' + inline(' '.join(para)) + '</p>'); para = []
while i < len(lines):
    l = lines[i]
    if l.startswith('```'):
        flush(); j = i + 1; buf = []
        while not lines[j].startswith('```'): buf.append(lines[j]); j += 1
        out.append('<pre>' + html.escape('\n'.join(buf), quote=False) + '</pre>'); i = j + 1; continue
    if l.startswith('## '):
        flush(); out.append('<h3 class="ov-h3">' + inline(l[3:]) + '</h3>'); i += 1; continue
    if l.startswith('### '):
        flush(); out.append('<h4 class="ov-h4">' + inline(l[4:]) + '</h4>'); i += 1; continue
    if l.strip() == '---':
        flush(); i += 1; continue
    if l.startswith('|'):
        flush(); rows = []
        while i < len(lines) and lines[i].startswith('|'): rows.append(lines[i]); i += 1
        cells = [[c.strip() for c in r.strip().strip('|').split(' | ')] for r in rows]
        head, data = cells[0], [c for c in cells[2:]]
        t = ['<div class="tbl-wrap"><table class="inv"><thead><tr>' + ''.join('<th>' + inline(h) + '</th>' for h in head) + '</tr></thead><tbody>']
        for r in data: t.append('<tr>' + ''.join('<td>' + inline(c) + '</td>' for c in r) + '</tr>')
        if not data: t.append('<tr><td colspan="%d">No rows yet</td></tr>' % len(head))
        t.append('</tbody></table></div>'); out.append(''.join(t)); continue
    m = re.match(r'^(\s*)(-|\d+\.) (.*)', l)
    if m:
        flush(); tag = 'ol' if m.group(2)[0].isdigit() else 'ul'; items = []
        while i < len(lines):
            mm = re.match(r'^(-|\d+\.) (.*)', lines[i])
            if mm: items.append(mm.group(2)); i += 1; continue
            if lines[i].startswith('  ') and lines[i].strip() and items: items[-1] += ' ' + lines[i].strip(); i += 1; continue
            break
        out.append('<%s>' % tag + ''.join('<li>' + inline(x) + '</li>' for x in items) + '</%s>' % tag); continue
    if not l.strip(): flush(); i += 1; continue
    para.append(l.strip()); i += 1
flush()
sec = ('  <section class="ov-sec ov-md" id="rollout">\n'
       '    <h2 class="ov-h2">Rollout: the estimate, the batches and the subagent contract</h2>\n'
       '    <p class="ov-lead">Stage 12 rolled the 16 pages that were still grey at its start (13 drawn, 3 states the grey never drew) onto the finished system, in three batches of agents working to one contract. '
       'This section is <code>design/kit/docs/rollout.md</code> rendered whole: the estimate for every page of the product with its IA node, the batches, the canonical data, the contract each agent receives verbatim (in the session language, Ukrainian), the log of what the rollout added to the system, and the questions the agents had to ask.</p>\n    '
       + '\n    '.join(out) + '\n  </section>\n')
ov = open(dst, encoding='utf-8').read()
new, n = re.subn(r'  <section class="ov-sec ov-md" id="rollout">.*?\n  </section>\n', lambda _: sec, ov, count=1, flags=re.S)
if n != 1: sys.exit('the #rollout section was not found in design/overview.html')
open(dst, 'w', encoding='utf-8').write(new)
print('spliced', len(sec), 'chars')
