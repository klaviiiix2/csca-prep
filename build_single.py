"""Builds one self-contained file, "CSCA Prep.html", on the Desktop: questions, topics, thumbnails and icon inlined.

Run: python build_single.py
The same app is online for iPhone at https://klaviiiix2.github.io/csca-prep/
"""
import base64
import json
import os
import re
from pathlib import Path

HERE = Path(__file__).parent
DESKTOP = Path(os.environ['USERPROFILE']) / 'OneDrive' / 'Desktop'
if not DESKTOP.exists():
    DESKTOP = Path(os.environ['USERPROFILE']) / 'Desktop'
OUT = DESKTOP / 'CSCA Prep.html'


def b64(path):
    return base64.b64encode(path.read_bytes()).decode()


def swap(s, old, new):
    assert s.count(old) == 1, 'expected once: ' + old[:70]
    return s.replace(old, new)


s = (HERE / 'index.html').read_text(encoding='utf-8')
for name in ('math.js', 'topics.js'):
    code = (HERE / name).read_text(encoding='utf-8')
    s = swap(s, '<script src="%s"></script>' % name, '<script>\n' + code.replace('</script', '<\\/script') + '\n</script>')

thumbs = {p.stem: 'data:image/jpeg;base64,' + b64(p) for p in sorted((HERE / 'thumbs').glob('*.jpg'))}
s = swap(s, "<script>let SUBJ", '<script>const THUMBS = ' + json.dumps(thumbs) + ';</script>\n<script>let SUBJ')
s = swap(s, """src="thumbs/' + encodeURIComponent(v[0]) + '.jpg\"""", """src="' + (THUMBS[v[0]] || '') + '\"""")

s = swap(s, '<link rel="apple-touch-icon" href="icons/icon-180.png">', '<link rel="apple-touch-icon" href="data:image/png;base64,' + b64(HERE / 'icons' / 'icon-180.png') + '">')
s = swap(s, '<link rel="manifest" href="manifest.webmanifest">\n', '')
s = swap(s, "local = location.protocol === 'file:';", "local = false;")  # the PDFs are not beside this file, so open them from csca.cn

assert 'thumbs/' not in s and 'src="math.js"' not in s and 'src="topics.js"' not in s
assert len(re.findall(r'<script>', s)) >= 5
OUT.write_text(s, encoding='utf-8')
print(OUT, round(OUT.stat().st_size / 1024), 'KB,', len(thumbs), 'thumbnails')
