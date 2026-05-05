#!/usr/bin/env python3
"""Auto-generate assets/svg/index.html from the file tree.
Scans assets/svg/, groups by directory, renders thumbnails of every
.svg file with click-to-open. Re-runnable: edit/extract more SVGs,
then re-run this script to refresh the gallery."""
import os, html

ROOT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'svg')

# Walk and group by category (top-level subdir, with deeper grouping for cockpit)
groups = {}   # category_path → [filename relative to ROOT]
for r, ds, fs in os.walk(ROOT):
    for f in sorted(fs):
        if not f.endswith('.svg'): continue
        full = os.path.join(r, f)
        rel  = os.path.relpath(full, ROOT).replace('\\', '/')
        cat  = rel.rsplit('/', 1)[0] if '/' in rel else 'root'
        groups.setdefault(cat, []).append(rel)

# Friendly names + emojis per category
CATEGORY_META = {
    'brand':            ('🏷', 'Brand', 'Logos and brand marks.'),
    'robot':            ('🤖', 'Robot — anatomy', 'The official top-down anatomy SVG (the technical illustration).'),
    'robot/kids':       ('🎨', 'Robot — kid mockups', '7 cartoon Maqueen variants from the v3 archive.'),
    'robot/twin':       ('🪞', 'Robot — Living Twin', 'The interactive twin mascot SVG.'),
    'vehicles':         ('🚀', 'Vehicles — sci-fi cutaways', 'Top-down/side neon vehicle silhouettes from v4.'),
    'cockpit':          ('✈️', 'Cockpit — wooden vehicles', 'Wooden vehicle silhouettes that perch on the simulator panels.'),
    'cockpit/parts':    ('⚙️', 'Cockpit — sample parts', 'Reference component (gauge, etc.) from a panel.'),
    'cockpit/panels':   ('🛩', 'Cockpit — panel internals (full sweep)', 'Every <svg> embedded inside the 10 cockpit-lab simulator panels — gauges, knobs, throttles, indicators, screens.'),
    'workshops':        ('🎓', 'Workshops — comic art + manuals', 'Workshop hub, manual, booklet, cheatcards, energizers, flyer, poster — every SVG illustration found.'),
    'main':             ('📡', 'Main app — index.html', 'Every SVG embedded in the main robot-controller page (anatomy, gauges, mini-radars, animations).'),
    'start':            ('🚀', 'Start — first day welcome', 'SVGs from the first-day onboarding page.'),
    'docs':             ('📚', 'Docs — schematics + guides', 'SVGs from docs/ pages (kid + engineer schematics, guide illustrations).'),
    'docs/lessons':     ('📝', 'Docs — lesson plans', 'SVGs from per-lab lesson HTML.'),
    'labs':             ('🧪', 'Labs — interactive playgrounds', 'SVGs from the 8 component labs (joystick, distance, music, IR, lights, vision, servos, copilot).'),
    'js':               ('💻', 'JS embedded', 'SVGs that live inside JS files (built dynamically by scripts).'),
    'misc':             ('📦', 'Misc', 'Catch-all.'),
}

def meta_for(cat):
    if cat in CATEGORY_META: return CATEGORY_META[cat]
    return ('🗂', cat.title(), '')

# Build the HTML
total = sum(len(v) for v in groups.values())
sections_html = []
filter_pills = [f'<button class="active" data-filter="all">All ({total})</button>']

for cat in sorted(groups):
    items = groups[cat]
    emoji, title, desc = meta_for(cat)
    safe_id = cat.replace('/', '-').replace(' ', '-')
    filter_pills.append(f'<button data-filter="{safe_id}">{emoji} {title.split(" — ")[0]} ({len(items)})</button>')
    cards = []
    for rel in items:
        name = rel.rsplit('/',1)[-1].replace('.svg','')
        cards.append(
            f'<a class="card" href="{rel}" target="_blank">'
            f'<div class="preview"><img loading="lazy" src="{rel}" alt=""></div>'
            f'<div class="name">{html.escape(name)}</div>'
            f'<div class="file">{html.escape(rel)}</div>'
            f'</a>'
        )
    sections_html.append(
        f'<section class="section" data-cat="{safe_id}">'
        f'<div class="section-title"><h2>{emoji} {html.escape(title)}</h2>'
        f'<span class="count">{len(items)} files</span>'
        f'<span class="desc">{html.escape(desc)}</span></div>'
        f'<div class="grid">{"".join(cards)}</div>'
        f'</section>'
    )

page = f'''<!doctype html>
<html lang="en" data-theme="carbon">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>🎨 Maqueen Lab — SVG asset gallery ({total} files)</title>
<link rel="stylesheet" href="../../workshops/theme.css">
<style>
  *{{box-sizing:border-box;margin:0;padding:0;}}
  body{{font-family:var(--font-body,system-ui);background:var(--bg);color:var(--text);
    padding:24px 18px 60px;min-height:100vh;}}
  h1{{color:var(--neon);font-family:var(--font-display);text-align:center;
    font-size:1.8rem;margin-bottom:6px;text-shadow:0 1px 2px rgba(0,0,0,0.4);}}
  .sub{{text-align:center;color:var(--steel);max-width:760px;margin:0 auto 24px;
    font-size:0.95rem;line-height:1.55;}}
  .nav{{text-align:center;margin:14px 0 20px;}}
  .nav a{{color:var(--steel);text-decoration:none;border:1px solid var(--border);
    border-radius:999px;padding:6px 14px;font-size:0.85rem;margin:0 4px;}}
  .nav a:hover{{color:var(--neon);border-color:var(--neon);}}
  .filter-bar{{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:24px;
    max-width:1400px;margin-left:auto;margin-right:auto;}}
  .filter-bar button{{background:var(--bg-card);color:var(--text);
    border:1.5px solid var(--border);border-radius:999px;padding:5px 12px;
    font-family:inherit;font-size:0.82rem;cursor:pointer;transition:all 0.15s;}}
  .filter-bar button.active{{background:var(--neon);color:var(--bg);border-color:var(--neon);}}
  .filter-bar button:hover:not(.active){{border-color:var(--neon);color:var(--neon);}}
  .section{{max-width:1400px;margin:0 auto 36px;}}
  .section-title{{display:flex;align-items:baseline;gap:10px;margin-bottom:14px;flex-wrap:wrap;}}
  .section-title h2{{font-family:var(--font-display);color:var(--neon);font-size:1.15rem;}}
  .section-title .count{{color:var(--steel);font-size:0.82rem;}}
  .section-title .desc{{color:var(--text);opacity:0.8;font-size:0.82rem;margin-left:auto;
    max-width:560px;line-height:1.4;}}
  .grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;}}
  .card{{background:var(--bg-card);border:1.5px solid var(--border);
    border-radius:10px;padding:10px;transition:transform 0.15s,border-color 0.15s,box-shadow 0.15s;
    display:flex;flex-direction:column;text-decoration:none;color:inherit;}}
  .card:hover{{transform:translateY(-2px);border-color:var(--neon);
    box-shadow:0 4px 14px rgba(74,222,128,0.18);}}
  .preview{{aspect-ratio:1.3;background:repeating-conic-gradient(rgba(255,255,255,0.04) 0% 25%,transparent 0% 50%) 0 0/16px 16px;
    border-radius:6px;display:grid;place-items:center;padding:8px;margin-bottom:8px;
    border:1px solid var(--border);overflow:hidden;}}
  .preview img{{max-width:100%;max-height:100%;display:block;width:auto;height:auto;}}
  .name{{font-weight:700;font-size:0.82rem;color:var(--text);
    word-break:break-word;line-height:1.25;}}
  .file{{font-family:'JetBrains Mono','Courier New',monospace;font-size:0.62rem;
    color:var(--steel);margin-top:3px;word-break:break-all;}}
  .toolbar{{position:fixed;top:14px;right:14px;background:var(--bg-card);
    border:1.5px solid var(--border);border-radius:999px;padding:6px 12px;
    font-size:0.82rem;color:var(--steel);z-index:100;box-shadow:0 4px 14px rgba(0,0,0,0.3);}}
  .hidden{{display:none;}}
</style>
</head>
<body>

<div class="toolbar"><span id="visibleCount">{total}</span>/{total} SVG visible</div>

<h1>🎨 SVG Asset Gallery</h1>
<p class="sub">Every standalone SVG extracted from the Maqueen Lab codebase — for poster work, reuse, reference. <strong>{total} files</strong> across {len(groups)} categories. Click any thumbnail → opens full-size in a new tab. Drop into Inkscape / Illustrator / Figma / Canva for editing.</p>

<div class="nav">
  <a href="../../index.html">🤖 Robot App</a>
  <a href="../../labs/index.html">🧪 Labs</a>
  <a href="../../docs/index.html">🗂 Docs</a>
  <a href="README.md">📋 Catalog (md)</a>
</div>

<div class="filter-bar">
  {"".join(filter_pills)}
</div>

{"".join(sections_html)}

<script>
  const buttons = document.querySelectorAll('.filter-bar button');
  const sections = document.querySelectorAll('.section');
  const counter = document.getElementById('visibleCount');
  buttons.forEach(b => b.addEventListener('click', () => {{
    buttons.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filter;
    sections.forEach(sec => {{
      const match = (f === 'all') || (sec.dataset.cat === f);
      sec.classList.toggle('hidden', !match);
    }});
    counter.textContent = document.querySelectorAll('.section:not(.hidden) .card').length;
  }}));
</script>

</body>
</html>
'''

idx_path = os.path.join(ROOT, 'index.html')
with open(idx_path, 'w', encoding='utf-8') as f:
    f.write(page)
print(f'+ {os.path.relpath(idx_path)}  ({len(page)} B, {total} cards across {len(groups)} categories)')

# README too
readme = f'''# 🎨 Maqueen Lab — SVG asset catalog ({total} files)

> Standalone, self-contained SVGs extracted from the codebase for **reuse**, **poster work**, and **reference**. Originals stay inlined in HTML/JS where they're rendered live; these files are a one-way export. Edit them in Inkscape / Illustrator / Figma / Canva without breaking the app.

> 🖼 **Visual gallery:** open [`index.html`](index.html) in a browser to see thumbnails of every file at a glance — with category filters.

---

## Inventory

| Category | Count | Description |
|---|---|---|
'''
for cat in sorted(groups):
    emoji, title, desc = meta_for(cat)
    readme += f'| {emoji} `{cat}/` | **{len(groups[cat])}** | {desc or title} |\n'
readme += f'\n**Total: {total} SVG files.**\n\n'

readme += '''## Re-extraction (refresh this catalog)

```bash
# Pull every <svg>...</svg> from production HTML/JS, validate XML,
# de-dupe by content hash:
python tools/_extract-svg-assets-full.py

# Then rebuild the visual gallery + this README:
python tools/_build-svg-gallery.py
```

The first script also extracts the curated assets (logos, anatomy,
kid mockups, vehicles) — no changes needed for those, they're
preserved in their original sub-dirs.
'''

readme_path = os.path.join(ROOT, 'README.md')
with open(readme_path, 'w', encoding='utf-8') as f:
    f.write(readme)
print(f'+ {os.path.relpath(readme_path)}  ({len(readme)} B)')
