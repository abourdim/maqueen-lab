# 🎨 Maqueen Lab — SVG asset catalog (191 files)

> Standalone, self-contained SVGs extracted from the codebase for **reuse**, **poster work**, and **reference**. Originals stay inlined in HTML/JS where they're rendered live; these files are a one-way export. Edit them in Inkscape / Illustrator / Figma / Canva without breaking the app.

> 🖼 **Visual gallery:** open [`index.html`](index.html) in a browser to see thumbnails of every file at a glance — with category filters.

---

## Inventory

| Category | Count | Description |
|---|---|---|
| 🏷 `brand/` | **2** | Logos and brand marks. |
| ✈️ `cockpit/` | **10** | Wooden vehicle silhouettes that perch on the simulator panels. |
| 🛩 `cockpit/panels/` | **76** | Every <svg> embedded inside the 10 cockpit-lab simulator panels — gauges, knobs, throttles, indicators, screens. |
| ⚙️ `cockpit/parts/` | **1** | Reference component (gauge, etc.) from a panel. |
| 📚 `docs/` | **11** | SVGs from docs/ pages (kid + engineer schematics, guide illustrations). |
| 💻 `js/` | **1** | SVGs that live inside JS files (built dynamically by scripts). |
| 🧪 `labs/` | **10** | SVGs from the 8 component labs (joystick, distance, music, IR, lights, vision, servos, copilot). |
| 📡 `main/` | **31** | Every SVG embedded in the main robot-controller page (anatomy, gauges, mini-radars, animations). |
| 🤖 `robot/` | **2** | The official top-down anatomy SVG (the technical illustration). |
| 🎨 `robot/kids/` | **7** | 7 cartoon Maqueen variants from the v3 archive. |
| 🪞 `robot/twin/` | **1** | The interactive twin mascot SVG. |
| 🚀 `start/` | **1** | SVGs from the first-day onboarding page. |
| 🚀 `vehicles/` | **2** | Top-down/side neon vehicle silhouettes from v4. |
| 🎓 `workshops/` | **36** | Workshop hub, manual, booklet, cheatcards, energizers, flyer, poster — every SVG illustration found. |

**Total: 191 SVG files.**

## Re-extraction (refresh this catalog)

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
