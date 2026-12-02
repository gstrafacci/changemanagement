"""Monta os HTML autocontidos a partir de src/. Uso: python3 build.py"""
from pathlib import Path
R = Path(__file__).parent
src = lambda n: (R / 'src' / n).read_text()
parts = {'<!--DEFS-->': src('defs.svg'), '/*ARTE*/': src('arte.js'), '/*SHOTS*/': src('shots.js'), '/*FRAMES*/': src('frames.js'), '/*ANIM*/': src('anim.js')}
for tpl, out in [('storyboard.tpl.html', 'storyboard.html'), ('animacao.tpl.html', 'animacao.html')]:
    p = R / 'src' / tpl
    if not p.exists():
        continue
    s = p.read_text()
    for k, v in parts.items():
        s = s.replace(k, v)
    (R / out).write_text(s)
    print('ok', out, len(s))
