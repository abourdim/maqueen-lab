# 🎨 Maqueen Lab — SVG asset catalog

> Standalone, self-contained SVGs extracted from the codebase for **reuse**, **poster work**, and **reference**. Originals stay inlined in HTML/JS where they're rendered live; these files are a one-way export. Edit them in Inkscape / Illustrator / Figma without breaking the app.

> 🖼 **Visual gallery:** open [`index.html`](index.html) in a browser to see thumbnails of every file at a glance.

---

## How to use

| You want to… | Do this |
|---|---|
| Browse all SVGs visually | Open [`index.html`](index.html) in Chrome |
| Edit one in Inkscape | Right-click the `.svg` file → Open with Inkscape |
| Drop one into Canva / a poster | Upload the `.svg` directly — Canva and Figma support inline SVG |
| Recolor one | Open in any vector editor; all colors are inline (no external CSS) |
| Use one in a new HTML page | `<img src="path/to/file.svg" alt="...">` or inline the contents |
| Re-render the same `.svg` from updated source | Run `python tools/_extract-svg-assets.py` |

---

## 🏷 Brand (2)

| File | Source | Notes |
|---|---|---|
| `brand/maqueen-lab-logo.svg` | `assets/logo.svg` | Wordmark — original brand asset |
| `brand/workshop-diy-logo.svg` | `assets/workshop-diy-logo.svg` | Round Workshop-DIY badge |

## 🤖 Robot (9)

| File | Source | Description |
|---|---|---|
| `robot/anatomy-top-down.svg` | `index.html` `#mqAnatomy` | The blue top-down Maqueen with all sensors labeled (wheels, line sensors, ultrasonic, micro:bit slot, NeoPixels, IR, buzzer). The "official" technical illustration. |
| `robot/twin-living.svg` | `labs/maqueen-twin.html` | The interactive Living Twin's main robot SVG — anatomy clone with FAB-prefixed IDs. |
| `robot/kids/kid-1-classic-cartoon.svg` | `labs/_archive/maqueen/kid/1.html` | Cartoon Maqueen with googly eyes, smiley matrix, primary colors. |
| `robot/kids/kid-2-superhero.svg` | `labs/_archive/maqueen/kid/2.html` | With cape + mask + "M" shield. |
| `robot/kids/kid-3-puppy.svg` | `labs/_archive/maqueen/kid/3.html` | Floppy ears + wagging tail. |
| `robot/kids/kid-4-astronaut.svg` | `labs/_archive/maqueen/kid/4.html` | Helmet bubble + planets. |
| `robot/kids/kid-5-race-driver.svg` | `labs/_archive/maqueen/kid/5.html` | Helmet + flame decals + #7. |
| `robot/kids/kid-6-construction.svg` | `labs/_archive/maqueen/kid/6.html` | Hard hat + hazard tape + WORK ZONE. |
| `robot/kids/kid-7-wizard.svg` | `labs/_archive/maqueen/kid/7.html` | Pointy hat + magic glow + sparkles. |

## 🚀 Vehicles — sci-fi neon cutaways (2)

The full 10-vehicle set was sketched but only #1 and #2 were ever rendered — the other 8 were stubs. These two are full neon-on-starfield sci-fi cutaways with holographic callouts.

| File | Source | Description |
|---|---|---|
| `vehicles/v4-cutaway-01-plane-topdown.svg` | `labs/_archive/cockpit-lab/v4/1.html` | Top-down twin-engine airliner with neon outline + sensor callouts. |
| `vehicles/v4-cutaway-02-car-side.svg` | `labs/_archive/cockpit-lab/v4/2.html` | Side-view rally hatchback with neon lights + sensor callouts. |

## ✈️ Cockpit — wooden vehicle silhouettes (10)

The "perched on the panel" wooden vehicle illustrations from the v5 cockpit-lab simulator panels. Compact (1–3 KB each), perfect for thumbnails / page accents / icons.

| File | Source | Description |
|---|---|---|
| `cockpit/wooden-01-flight-sim.svg` | `labs/cockpit-lab/1.html` | Twin-wing wooden biplane (the workshop poster icon). |
| `cockpit/wooden-02-race-car.svg` | `labs/cockpit-lab/2.html` | Red F1-style race car with #7 livery. |
| `cockpit/wooden-03-submarine.svg` | `labs/cockpit-lab/3.html` | Wooden submarine with periscope + portholes. |
| `cockpit/wooden-04-spaceship.svg` | `labs/cockpit-lab/4.html` | UFO saucer with ring of lights + tractor beam. |
| `cockpit/wooden-05-locomotive.svg` | `labs/cockpit-lab/5.html` | Steam locomotive with chimney + steam puffs. |
| `cockpit/wooden-06-helicopter.svg` | `labs/cockpit-lab/6.html` | Olive military helicopter with spinning rotors. |
| `cockpit/wooden-07-sailboat.svg` | `labs/cockpit-lab/7.html` | Single-mast sailboat with mainsail + jib + waterline. |
| `cockpit/wooden-08-excavator.svg` | `labs/cockpit-lab/8.html` | Yellow tracked excavator with boom + bucket. |
| `cockpit/wooden-09-mech.svg` | `labs/cockpit-lab/9.html` | Standing humanoid mech with chest reactor. |
| `cockpit/wooden-10-rally-car.svg` | `labs/cockpit-lab/10.html` | Blue rally hatchback #42 with roof lights. |

## ⚙️ Cockpit parts (1)

| File | Source | Description |
|---|---|---|
| `cockpit/parts/gauge-sample.svg` | `labs/cockpit-lab/1.html` (first gauge) | Reference chrome-bezel gauge with needle + tick marks. Use as a starting point for designing more. |

---

## Total

**24 SVG files**, ~280 KB total. Self-contained, editable, ready for poster/print work.

## Categories at a glance

```
brand/       2 files   (logos)
robot/       9 files   (anatomy + 7 kid mockups + Living Twin)
vehicles/    2 files   (sci-fi neon cutaways)
cockpit/    11 files   (10 wooden vehicles + 1 sample gauge)
```

## Re-extraction

The extraction is reproducible. Run:

```bash
python tools/_extract-svg-assets.py
```

Generator script lives in `tools/`. To add more SVGs to the catalog, edit that script and add a new extraction block.
