#!/usr/bin/env python3
"""Extract high-value SVG art from the codebase into assets/svg/ as
standalone reusable .svg files. Originals stay inlined in their source
HTML/JS — this is a one-way export for poster work / asset reuse.

Categories:
  brand/       — logos
  robot/       — Maqueen anatomy + cartoon variants (7 kids + twin)
  vehicles/    — cockpit-lab v4 vehicle cutaways (sci-fi neon)
  cockpit/     — wooden vehicle silhouettes from v5 panels
  cockpit/parts/ — reusable gauge / knob / throttle parts (sample)

Each output .svg is self-contained (XML decl + xmlns + standalone SVG).
"""
import re, os, shutil

ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT  = os.path.join(ROOT, 'assets', 'svg')
os.makedirs(OUT, exist_ok=True)

SVG_HEADER = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n'

def sanitize_xml_comments(s):
    """XML rejects `--` inside comment bodies. The source HTML often has
    comments like '<!-- vars --rl/--rr -->' which work in HTML but break
    XML. Replace `--` inside comment bodies with `—` (em-dash) and
    leave the closing `-->` intact. Also collapse triple-dash to double."""
    import re
    def fix(m):
        body = m.group(1)
        # Replace any '--' INSIDE the comment body (not the closing)
        body = body.replace('--', '—')
        return '<!--' + body + '-->'
    return re.sub(r'<!--([\s\S]*?)-->', fix, s)

def wrap_svg(svg_inner, viewBox=None, width=None, height=None):
    """Take the contents of an <svg>...</svg> tag (including the tag)
    and wrap it as a standalone SVG file with xmlns + xml decl. Also
    sanitize any HTML comments that would break XML parsing."""
    if not svg_inner.strip().startswith('<svg'):
        return SVG_HEADER + sanitize_xml_comments(svg_inner)
    # Ensure xmlns is present
    if 'xmlns=' not in svg_inner.split('>',1)[0]:
        svg_inner = svg_inner.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"', 1)
    return SVG_HEADER + sanitize_xml_comments(svg_inner)

def write(path, content):
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'  + assets/svg/{path}  ({len(content)} B)')

def find_svg(haystack, anchor_marker):
    """Find the FIRST <svg ...>...</svg> block whose opening tag contains
    anchor_marker (e.g. 'id="mqAnatomy"' or 'viewBox="0 0 220 140"').
    Returns the full <svg>...</svg> string or None."""
    # Find all svg-open positions
    for m in re.finditer(r'<svg\b[^>]*>', haystack):
        if anchor_marker in m.group(0):
            start = m.start()
            # Walk forward to find matching </svg> (handle nested? rare in practice — we'll do simple)
            depth = 1
            pos = m.end()
            while depth > 0 and pos < len(haystack):
                next_open  = haystack.find('<svg',  pos)
                next_close = haystack.find('</svg>', pos)
                if next_close == -1: return None
                if next_open != -1 and next_open < next_close:
                    depth += 1
                    pos = next_open + 4
                else:
                    depth -= 1
                    pos = next_close + 6
            return haystack[start:pos]
    return None

def find_svg_by_index(haystack, n=0):
    """Return the n-th <svg>...</svg> block found in haystack."""
    matches = list(re.finditer(r'<svg\b[^>]*>', haystack))
    if n >= len(matches): return None
    m = matches[n]
    start = m.start()
    depth = 1
    pos = m.end()
    while depth > 0 and pos < len(haystack):
        next_open  = haystack.find('<svg',  pos)
        next_close = haystack.find('</svg>', pos)
        if next_close == -1: return None
        if next_open != -1 and next_open < next_close:
            depth += 1
            pos = next_open + 4
        else:
            depth -= 1
            pos = next_close + 6
    return haystack[start:pos]

# ── 1. Brand ──
print('\n== brand ==')
for src, dst in [('assets/logo.svg', 'brand/maqueen-lab-logo.svg'),
                 ('assets/workshop-diy-logo.svg', 'brand/workshop-diy-logo.svg')]:
    sp = os.path.join(ROOT, src)
    if os.path.exists(sp):
        with open(sp, encoding='utf-8') as f: content = f.read()
        write(dst, content)

# ── 2. Robot anatomy (mqAnatomy from index.html) ──
print('\n== robot ==')
with open(os.path.join(ROOT, 'index.html'), encoding='utf-8') as f:
    idx = f.read()
svg = find_svg(idx, 'id="mqAnatomy"')
if svg: write('robot/anatomy-top-down.svg', wrap_svg(svg))

# ── 3. Maqueen kid mockups (7 personalities) ──
KIDS = ['classic-cartoon','superhero','puppy','astronaut','race-driver','construction','wizard']
for i, name in enumerate(KIDS, 1):
    p = os.path.join(ROOT, 'labs', '_archive', 'maqueen', 'kid', f'{i}.html')
    if not os.path.exists(p): continue
    with open(p, encoding='utf-8') as f: src = f.read()
    # Each kid mockup has ONE big robot SVG embedded; find the biggest <svg> block
    candidates = []
    for m in re.finditer(r'<svg\b[^>]*>', src):
        if 'viewBox' in m.group(0):
            blk = find_svg(src, m.group(0).split('viewBox=')[1].split('"')[1])
            if blk: candidates.append(blk)
    if not candidates:
        # fallback: take the first big svg
        first = find_svg_by_index(src, 0)
        if first: candidates.append(first)
    # Pick the LARGEST (most paths = main illustration)
    if candidates:
        best = max(candidates, key=len)
        write(f'robot/kids/kid-{i}-{name}.svg', wrap_svg(best))

# ── 4. v4 vehicle cutaways (sci-fi neon top-down/cutaway art) ──
print('\n== vehicles (v4 cutaways) ==')
V4_VEHICLES = [
    'plane-topdown', 'car-side', 'ufo-saucer', 'rocket-vertical',
    'submarine-side', 'mech-front', 'f1-topdown', 'helicopter-side',
    'drone-quad', 'space-probe',
]
for i, name in enumerate(V4_VEHICLES, 1):
    p = os.path.join(ROOT, 'labs', '_archive', 'cockpit-lab', 'v4', f'{i}.html')
    if not os.path.exists(p): continue
    with open(p, encoding='utf-8') as f: src = f.read()
    # Each v4 cutaway has the main vehicle SVG; pick the biggest svg by character count
    blocks = []
    for m in re.finditer(r'<svg\b', src):
        b = find_svg_by_index(src[m.start():], 0)
        if b: blocks.append(b)
    if blocks:
        best = max(blocks, key=len)
        write(f'vehicles/v4-cutaway-{i:02d}-{name}.svg', wrap_svg(best))

# ── 5. Wooden vehicles from v5 cockpit panels ──
# These live inline in tools/_build-cockpit-mockups.py inside vehicle_*() functions
# We'll extract the rendered SVG from each panel HTML (1.html..10.html in cockpit-lab/)
print('\n== cockpit/wooden vehicles (v5) ==')
COCKPIT_PANELS = [
    'flight-sim',     # 1
    'race-car',       # 2
    'submarine',      # 3
    'spaceship',      # 4
    'locomotive',     # 5
    'helicopter',     # 6
    'sailboat',       # 7
    'excavator',      # 8
    'mech',           # 9
    'rally-car',      # 10
]
for i, name in enumerate(COCKPIT_PANELS, 1):
    p = os.path.join(ROOT, 'labs', 'cockpit-lab', f'{i}.html')
    if not os.path.exists(p): continue
    with open(p, encoding='utf-8') as f: src = f.read()
    # Each panel embeds a wooden vehicle SVG in a .biplane wrapper
    # Find ALL svg blocks and pick the LARGEST that's inside a .biplane class context
    biplane_sect = re.search(r'class="biplane"[^>]*>([\s\S]*?)</div>', src)
    if biplane_sect:
        sub = biplane_sect.group(1)
        v = find_svg_by_index(sub, 0)
        if v: write(f'cockpit/wooden-{i:02d}-{name}.svg', wrap_svg(v))

# ── 6. Maqueen Living Twin (the chunky animated cartoon) ──
print('\n== twin ==')
twin_path = os.path.join(ROOT, 'labs', 'maqueen-twin.html')
if os.path.exists(twin_path):
    with open(twin_path, encoding='utf-8') as f: src = f.read()
    # The big anatomy-clone SVG
    blocks = []
    for m in re.finditer(r'<svg\b[^>]*>', src):
        if 'viewBox' in m.group(0):
            vb = m.group(0).split('viewBox="')[1].split('"')[0]
            b = find_svg(src, f'viewBox="{vb}"')
            if b and len(b) > 1000: blocks.append(b)
    if blocks:
        best = max(blocks, key=len)
        write('robot/twin-living.svg', wrap_svg(best))

# ── 7. Cockpit gauge sample (one chrome bezel gauge from a panel) ──
print('\n== cockpit/parts ==')
# Extract a gauge from cockpit-lab/1.html
p1 = os.path.join(ROOT, 'labs', 'cockpit-lab', '1.html')
if os.path.exists(p1):
    with open(p1, encoding='utf-8') as f: src = f.read()
    # gauges have viewBox="0 0 100 100" inside .face .gauge structure
    gauge_match = re.search(r'<svg viewBox="0 0 100 100"[\s\S]*?</svg>', src)
    if gauge_match:
        write('cockpit/parts/gauge-sample.svg', wrap_svg(gauge_match.group(0)))

print('\nDone — all assets in assets/svg/')
