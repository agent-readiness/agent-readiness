"""Draws assets/launch.svg, the animation at the top of the README.

Text is drawn as outlines, so it looks the same everywhere and needs no font. The numbers come from two real scans
of a local site: one without sitemap.xml, and one after adding it.

    python3 scripts/build-launch-svg.py <mono-regular> <mono-bold> <sans-semibold> <sans-bold> > assets/launch.svg

Fonts used: JetBrains Mono 400 and 700, Inter 600 and 700 (TTF, OTF or WOFF2). Needs fonttools and brotli.
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

LOOP = 12.0
FIELD, INK, TEXT, MUTED = '#2349D1', '#0B1020', '#EDF0F7', '#9AA5BD'
PASS, FAIL, ACCENT = '#5FD38A', '#FF9A8A', '#8EA6FF'
FONTS = dict(zip(('mono', 'monob', 'sans', 'sansb'), (TTFont(p) for p in sys.argv[1:5])))
defs, css, body = {}, [], []


def text(x, y, s, size, font='mono', fill=TEXT, track=0.0):
    f = FONTS[font]
    k = size / f['head'].unitsPerEm
    glyphs, cmap, out, pen_x = f.getGlyphSet(), f.getBestCmap(), [], 0.0
    for c in s:
        g = cmap[ord(c)]
        pen = SVGPathPen(glyphs, ntos=lambda v: str(round(v)))
        glyphs[g].draw(pen)
        if pen.getCommands():
            key = f'{font}-{ord(c):x}'
            defs[key] = f'<path id="{key}" d="{pen.getCommands()}"/>'
            out.append(f'<use href="#{key}" x="{round(pen_x)}"/>')
        pen_x += glyphs[g].width + track / k
    return f'<g fill="{fill}" transform="translate({x} {y}) scale({k:.5f} {-k:.5f})">{"".join(out)}</g>', pen_x * k


def between(name, start, end, rise=0):
    """Show an element from start to end (seconds). Without animation it keeps its own opacity."""
    a, b = start / LOOP * 100, end / LOOP * 100
    move = f'transform:translateY({rise}px);' if rise else ''
    still = 'transform:none;' if rise else ''
    css.append(f'@keyframes {name}{{0%,{a:.2f}%{{opacity:0;{move}}}{a + 2:.2f}%,{b:.2f}%{{opacity:1;{still}}}{min(b + 1.5, 100):.2f}%,100%{{opacity:0;{still}}}}}'
               f'.{name}{{animation-name:{name}}}')


def show(name, start, end, content, final=True, rise=0):
    between(name, start, end, rise)
    body.append(f'<g class="a {name}{"" if final else " off"}">{content}</g>')


def typed(name, y, s, size, start, seconds, end):
    """A prompt and a command. A cover the colour of the terminal slides off it one character at a time."""
    prompt, _ = text(60, y, '$', size, fill=ACCENT)
    x = 60 + size * 1.2
    line, width = text(x, y, s, size)
    a, b = start / LOOP * 100, (start + seconds) / LOOP * 100
    css.append(f'@keyframes {name}t{{0%,{a:.2f}%{{transform:none;animation-timing-function:steps({len(s)})}}{b:.2f}%,100%{{transform:translateX({width:.1f}px)}}}}'
               f'.{name}t{{animation-name:{name}t}}'
               f'@keyframes {name}c{{0%,{b + 3:.2f}%{{opacity:1}}{b + 3.01:.2f}%,100%{{opacity:0}}}}.{name}c{{animation-name:{name}c}}')
    cover = (f'<svg x="{x:.1f}" y="{y - size}" width="{670 - x:.1f}" height="{size * 1.5:.1f}"><g class="a {name}t off">'
             f'<rect width="700" height="40" fill="{INK}"/><rect class="a {name}c" y="2" width="{size * .58:.1f}" height="{size * 1.2:.1f}" fill="{TEXT}"/></g></svg>')
    show(name, max(start - .3, 0), end, prompt + line + cover)


OUT = 11.6
body.append(f'<rect width="720" height="720" rx="20" fill="{FIELD}"/>')
for y, s in ((82, 'Can AI agents'), (134, 'actually use your site?')):
    body.append(text(40, y, s, 50, 'sansb', '#fff', -1.5)[0])
body.append(f'<rect x="32" y="168" width="656" height="484" rx="16" fill="{INK}"/>')

typed('c1', 210, 'npx agent-readiness-cli http://localhost:3000', 19, .4, 1.5, OUT)

RERUN = 8.3
# The score, before and after.
for name, value, grade, count, a, b, final in (('s1', '76', 'C', '16 of 21', 2.3, RERUN, False), ('s2', '81', 'B', '17 of 21', RERUN, OUT, True)):
    number, w = text(58, 304, value, 84, 'sansb', '#fff', -2)
    show(name, a, b, number + text(58 + w + 20, 270, f'Grade {grade}', 24, 'sans', '#fff')[0]
         + text(58 + w + 20, 301, f'{count} scored checks pass', 20, 'sans', MUTED)[0], final)

# One bar per scored check: filled passes, outlined fails.
step = 0
for row, (label, good, total) in enumerate((('discoverability', 3, 4), ('content', 5, 5), ('bot-access', 4, 5), ('capabilities', 4, 7))):
    y = 350 + row * 33
    show(f'r{row}', 2.7 + row * .25, OUT, text(60, y, label, 19)[0])
    for i in range(total):
        x, t = 262 + i * 26, 2.8 + row * .25 + i * .06
        solid = f'<rect x="{x}" y="{y - 17}" width="17" height="22" rx="3" fill="{PASS}"/>'
        hollow = f'<rect x="{x + 1}" y="{y - 16}" width="15" height="20" rx="2.5" fill="none" stroke="{FAIL}" stroke-width="2"/>'
        step += 1
        if i < good:
            show(f'b{step}', t, OUT, solid)
        elif row == 0:
            show(f'b{step}', t, RERUN, hollow, False)
            show('fixed', RERUN, OUT, solid)
        else:
            show(f'b{step}', t, OUT, hollow)
    def tally(n): return text(600, y, f'{n}/{total}', 19, fill=MUTED)[0]
    if row == 0:
        show('n1', 2.9, RERUN, tally(3), False)
        show('n2', RERUN, OUT, tally(4))
    else:
        show(f'n{row + 2}', 2.9 + row * .25, OUT, tally(good))

show('rule', 4.1, OUT, '<rect x="60" y="474" width="600" height="1" fill="#26304A"/>')


def result(tag, colour, note, *lines):
    out = text(60, 510, tag, 19, 'monob', colour)[0] + text(128, 510, 'sitemap.xml', 19, 'monob')[0] + text(268, 510, note, 19, fill=MUTED)[0]
    for i, (key, value) in enumerate(lines):
        out += text(60, 542 + i * 30, key, 19, fill=ACCENT)[0] + text(128, 542 + i * 30, value, 19)[0]
    return out


show('f1', 4.3, RERUN, result('FAIL', FAIL, 'Not found (HTTP 404)', ('FIX', 'Serve a valid XML sitemap at /sitemap.xml')), False, 8)
show('f2', RERUN, OUT, result('PASS', PASS, 'Valid sitemap (well-known)'))
show('add', 6.1, OUT, text(60, 588, '# sitemap.xml added, scan again', 19, fill=MUTED)[0])
typed('c2', 620, 'npx agent-readiness-cli http://localhost:3000', 19, 6.6, 1.2, OUT)

x = 40
for s in ('141 checks', 'Localhost to CI', 'No telemetry'):
    g, w = text(x, 692, s, 21, 'sans', '#fff')
    body.append(g)
    x += w + 36

print(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720" role="img" aria-labelledby="t d">
<title id="t">agent-readiness scanning a site on localhost</title>
<desc id="d">The first scan scores 76: 16 of 21 scored checks pass, and sitemap.xml fails with a fix. After the file is added, a second scan scores 81.</desc>
<!-- Made by scripts/build-launch-svg.py -->
<style>.off{{opacity:0}}@media (prefers-reduced-motion:no-preference){{.a{{animation:{LOOP:g}s linear infinite}}.off{{opacity:1}}{"".join(css)}}}</style>
<defs>{"".join(defs.values())}</defs>
{"".join(body)}
</svg>''')
