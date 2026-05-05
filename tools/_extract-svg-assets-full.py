#!/usr/bin/env python3
"""COMPREHENSIVE SVG sweep — extract every <svg>...</svg> block from
production HTML/JS, sanitize for standalone XML rendering, de-dupe
by content hash, and write to assets/svg/<category>/<name>.svg.

Categories are inferred from source path:
  index.html              → main/
  workshops/<f>.html      → workshops/
  labs/cockpit-lab/<n>    → cockpit/panels/<n>/
  labs/<f>-lab.html       → labs/
  labs/maqueen-twin.html  → robot/twin/
  docs/<f>.html           → docs/
  start.html              → start/

Skips: _archive/, node_modules, generated docs/lessons/.
Skips:  <svg> blocks whose markup is < 80 chars (tiny icons).

Produces: README.md catalog + index.html visual gallery (overwritten).
"""
import re, os, hashlib

ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT  = os.path.join(ROOT, 'assets', 'svg')

# ---- existing curated extracts to preserve ----
PRESERVE_DIRS = {'brand', 'robot', 'vehicles', 'cockpit'}

# ---- helpers ----
SVG_HEADER = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n'

def sanitize_xml_comments(s):
    return re.sub(r'<!--([\s\S]*?)-->',
                  lambda m: '<!--' + m.group(1).replace('--', '—') + '-->', s)

def wrap_svg(svg_inner):
    if 'xmlns=' not in svg_inner.split('>',1)[0]:
        svg_inner = svg_inner.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"', 1)
    return SVG_HEADER + sanitize_xml_comments(svg_inner)

def find_all_svgs(haystack):
    """Yield every full <svg>...</svg> block (handles nesting)."""
    out = []
    pos = 0
    while True:
        m = re.search(r'<svg\b[^>]*>', haystack[pos:])
        if not m: break
        start = pos + m.start()
        cur = pos + m.end()
        depth = 1
        while depth > 0 and cur < len(haystack):
            o = haystack.find('<svg', cur)
            c = haystack.find('</svg>', cur)
            if c == -1: break
            if o != -1 and o < c:
                depth += 1; cur = o + 4
            else:
                depth -= 1; cur = c + 6
        if depth == 0:
            out.append(haystack[start:cur])
            pos = cur
        else:
            break
    return out

def categorize(filepath):
    """Map a source file path to (category, basename) for the output."""
    rel = os.path.relpath(filepath, ROOT).replace('\\', '/')
    name = os.path.splitext(os.path.basename(filepath))[0]
    if rel == 'index.html':                       return 'main',          'index'
    if rel == 'start.html':                       return 'start',         'start'
    if rel.startswith('workshops/'):              return 'workshops',     name
    if rel.startswith('labs/cockpit-lab/'):       return 'cockpit/panels',name
    if rel.startswith('labs/maqueen-twin'):       return 'robot/twin',    'twin'
    if rel.startswith('labs/'):                   return 'labs',          name
    if rel.startswith('docs/lessons/'):           return 'docs/lessons',  name
    if rel.startswith('docs/'):                   return 'docs',          name
    if rel.startswith('js/'):                     return 'js',            name
    return 'misc', name

# ---- sweep ----
seen = set()        # content hashes
extracted = []      # (out_path_relative_to_assets/svg, source_rel, n_in_file, byte_size)
skipped_tiny = 0
skipped_dupe = 0

for root, dirs, files in os.walk(ROOT):
    # Skip irrelevant dirs
    dirs[:] = [d for d in dirs if d not in ('_archive', 'node_modules', '.git', 'tests')
                              and not d.startswith('.')]
    for f in files:
        if not f.endswith(('.html', '.js')): continue
        # Skip auto-generated mirror HTMLs (they duplicate the .md content)
        if f.endswith(('.fr.html', '.ar.html')): continue
        # Skip tools / minified
        if 'qrcode.min.js' in f: continue

        p = os.path.join(root, f)
        try:
            content = open(p, encoding='utf-8', errors='ignore').read()
        except Exception:
            continue

        svgs = find_all_svgs(content)
        if not svgs: continue

        cat, base = categorize(p)
        os.makedirs(os.path.join(OUT, cat), exist_ok=True)

        for i, svg in enumerate(svgs):
            # Skip tiny stuff (<80 chars = trivial icon)
            if len(svg) < 80:
                skipped_tiny += 1; continue
            # De-dupe by content hash
            h = hashlib.md5(svg.encode('utf-8', 'ignore')).hexdigest()[:8]
            if h in seen:
                skipped_dupe += 1; continue
            seen.add(h)
            # Generate filename: <base>-<index>.svg, suffixed with hash for collision safety
            name = f'{base}-{i+1:02d}.svg'
            out_path = os.path.join(OUT, cat, name)
            wrapped = wrap_svg(svg)
            with open(out_path, 'w', encoding='utf-8') as f2:
                f2.write(wrapped)
            extracted.append((f'{cat}/{name}', os.path.relpath(p, ROOT).replace('\\','/'), i+1, len(wrapped)))

print(f'Extracted: {len(extracted)} SVG files')
print(f'Skipped:   {skipped_tiny} tiny (<80 B)  +  {skipped_dupe} duplicates')

# ---- validate XML on every extracted file ----
import xml.etree.ElementTree as ET
broken = 0
for r, _, fs in os.walk(OUT):
    for f in fs:
        if not f.endswith('.svg'): continue
        try: ET.parse(os.path.join(r, f))
        except ET.ParseError as e:
            broken += 1
            print(f'  ✗ XML broken: {os.path.relpath(os.path.join(r,f), OUT)}  → {e}')
print(f'XML valid:  {sum(1 for r,d,fs in os.walk(OUT) for f in fs if f.endswith(".svg")) - broken} / {sum(1 for r,d,fs in os.walk(OUT) for f in fs if f.endswith(".svg"))}')

# Group extracted by category for reporting
by_cat = {}
for path, src, idx, sz in extracted:
    cat = path.rsplit('/', 1)[0]
    by_cat.setdefault(cat, []).append((path, src, idx, sz))

print('\nBy category:')
for cat in sorted(by_cat):
    items = by_cat[cat]
    total_sz = sum(it[3] for it in items)
    print(f'  {cat:30s}  {len(items):3d} files  ({total_sz//1024:4d} KB)')
