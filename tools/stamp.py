"""Stamp CSS and JS links with a content hash, so browsers never mix old and new files.
Run from the repository root before committing: python3 tools/stamp.py"""
import glob, hashlib, os, re

def stamp(page):
    def link(m):
        path = m[2].lstrip('/') if m[2].startswith('/') else os.path.normpath(os.path.join(os.path.dirname(page), m[2]))
        digest = hashlib.sha256(open(path, 'rb').read()).hexdigest()[:8]
        return f'{m[1]}="{m[2]}?v={digest}"'
    html = open(page).read()
    new = re.sub(r'(href|src)="((?!https?:)[^"?]+\.(?:css|js))(?:\?v=\w+)?"', link, html)
    if new != html:
        open(page, 'w').write(new)
        print('stamped', page)

for page in ['index.html', '404.html', 'handbook.html', *glob.glob('work/*.html')]:
    stamp(page)
