# Maqueen Lab

> 📚 **Lost in docs?** → See [**docs/README.md**](docs/README.md) for a role-based map (teacher · owner · contributor · seller).

**Web-based BLE component lab for the DFRobot Maqueen Lite v4 + Mechanic Kits.**

Every actuator and sensor on the Maqueen Lite is reachable from a card in the **🤖 Maqueen** tab — drive the wheels, pose the servos, light the LEDs and NeoPixels, beep the buzzer, ping the ultrasonic, read the IR remote, follow a line. A second **🧪 Playground** tab keeps the legacy bit-playground sub-tabs (Controls, Sensors, Graph, 3D, Bench, More) for free-form micro:bit experiments. All control flows over BLE UART; every command is sequence-numbered and echo-confirmed.

The repo also ships:

- **`labs/`** — 8 single-purpose, kid-friendly **Labs** that each focus on one capability (Joystick, Distance, Music, Servos, IR, Lights, Vision, Co-Pilot). Each Lab pins a faithful right-rail **Message Log** that mirrors the main app's TX/RX format, and themes/langs match the docs surface (`carbon / forest / steel / paper / pearl`).
- **`labs/maqueen-twin.html`** — 🪞 **Living Twin**: a cartoon Maqueen mirrors the real robot in real time over BLE. Click the cartoon buzzer → real robot beeps. Click the cartoon matrix → real robot shows HEART/SMILE/SAD. Press the **real** A/B button → cartoon button flashes + speech bubble pops. Includes a **🎤 Voice Tour** (8-step guided narration via Web Speech API), **🎯 Mission Mode** (6 challenges + confetti on full clear), and **🌐 i18n** (EN / FR / AR Modern Standard Arabic with RTL layout). Designed for the workshop poster aesthetic — chunky toy wheels, googly eyes, kid-friendly speech.
- **`labs/cockpit-lab/`** — 🛩 **Cockpit Lab**: 10 photo-realistic skeuomorphic flight-simulator-style panels (Flight Sim, Race Car, Submarine, Spaceship, Steam Loco, Helicopter, Sailboat, Excavator, Mech, Rally). Each panel maps the same hardware (motors, servo, RGB LEDs, matrix, IR, line sensors) into a different metaphor (brushed steel · carbon · brass · military olive · mahogany · hazard yellow), with a wooden vehicle silhouette perched on top. Static design showcase. Five design iterations preserved in `labs/_archive/cockpit-lab/v1..v4/` and `labs/_archive/maqueen/{emu,kid}/`.
- **`docs/`** — User Guide, Pinout, Plan, Schematics, Curriculum + per-lab lesson plans (FR / EN / AR variants of each).
- **`workshops/`** — printable A4 PDF-grade artifacts: bilingual **manual**, **booklet**, **cheat-cards**, **energizers**, **hub**, plus a kid-attracting **flyer** and **poster** (FR, 8 ans+, comic-book bursts, real QR code → live app, mobile scale-to-fit).

> **Status:** v0.1.61 — Maqueen tab feature-complete; **10 labs** + **Living Twin** + **Cockpit Lab** (10 simulator panels); 🎤 Voice Tour + 🎯 Mission Mode + 🌐 EN/FR/AR i18n on the Twin; draggable cockpit FABs; brand sweep; flyer + poster v2 with QR codes. See [CHANGELOG.md](docs/CHANGELOG.md) for recent work, [todo.md](docs/todo.md) for the active roadmap.

**Live:** https://abourdim.github.io/maqueen-lab/

---

## Videos

1080p presentation videos, in `videos/`:

| Audience | English | Français | العربية | Length |
|---|---|---|---|---|
| Children | [kids-en.mp4](videos/kids-en.mp4) | [kids-fr.mp4](videos/kids-fr.mp4) | [kids-ar.mp4](videos/kids-ar.mp4) | 2:30 |
| Teachers | [teachers-en.mp4](videos/teachers-en.mp4) | [teachers-fr.mp4](videos/teachers-fr.mp4) | [teachers-ar.mp4](videos/teachers-ar.mp4) | 2:32 |

---

## Hardware

DFRobot Maqueen Lite v4 (ROB0148) — micro:bit-based educational robot. Optional Mechanic Kits: Forklift (ROB0156-F), Loader (ROB0156-L), Beetle gripper (ROB0156-B), Push (ROB0156-P).

### Pin map (quick reference)

| Pin | Used by | Notes |
|---|---|---|
| P0 | Buzzer | Default `music` pin |
| P1 | Ultrasonic TRIG | Conflict: Gravity port |
| P2 | Ultrasonic ECHO | Conflict: Gravity port |
| P8 | LED Left (simple) | Digital ON/OFF |
| P12 | LED Right (simple) | Digital ON/OFF |
| P13 | Line sensor Left | Digital 0/1 |
| P14 | Line sensor Right | Digital 0/1 |
| P19/P20 | I2C bus | Motor + RGB + Servos at addr **0x10** |

### I2C 0x10 register map

| Register | Function |
|---|---|
| `0x00` | Motor M1 (left) |
| `0x02` | Motor M2 (right) |
| `0x14` | Servo S1 |
| `0x15` | Servo S2 |
| `0x32` | 4× RGB LED data |

Full pinout, conflict warnings, and protocol spec live in [docs/guide.md](docs/guide.md) (and [docs/pinout.md](docs/pinout.md)).

---

## Quick start

1. Flash `firmware/v1-maqueen-lib.ts` to your micro:bit (paste into [makecode.microbit.org](https://makecode.microbit.org), add the `pxt-maqueen` extension, download `.hex`).
2. Power on the Maqueen Lite.
3. Open the web app in Chrome / Edge (Web Bluetooth required).
4. Click **Connect**, pair with `BBC micro:bit [xxxxx]`.
5. Pick a Component Explorer and play.

---

## Run locally

**TL;DR — don't double-click `index.html`.** Chromium's CORS rules block
`fetch()` of `manifest.json` / `product.json` / `build-info.json` from the
`file://` protocol. The app degrades gracefully (no functional impact) but
the DevTools console fills with red errors, the PWA install prompt won't
appear, and the Service Worker can't register.

Pick whichever launcher you have handy — they all serve `http://localhost:8000`:

| Platform | Command | Notes |
|---|---|---|
| **Windows** | double-click `serve.bat` | tries Python, falls back to `npx serve` |
| **macOS / Linux** | `./serve.sh` | tries Python, falls back to `npx serve` |
| **Any with Python 3.7+** | `python tools/serve.py` | stdlib only, no install |
| **Any with Node** | `npm run serve` | uses `npx serve` (CDN one-shot) |
| **Any with Python via npm** | `npm run serve:py` | runs `tools/serve.py` |

The Python launcher accepts a custom port (`python tools/serve.py 8765`)
and auto-opens your default browser unless `MAQUEEN_NO_BROWSER=1` is set.

---

## Surfaces

| Surface | Path | Purpose |
|---|---|---|
| **Main app** | `index.html` | Full Maqueen + Playground cockpit (real BLE) |
| **Labs** | `labs/index.html` | 34 single-purpose, kid-friendly experiments (full wishlist shipped) |
| **Docs** | `docs/index.html` | User Guide, Pinout, Plan, Schematics (EN/FR/AR) |
| **Workshops** | `workshops/hub.html` | Printable A4 manual, booklet, cheat-cards, flyer, poster |

The **34 Labs** (each connects via the same `js/ble.js`, mounts a pinned right-rail logger faithful to the main app):

| Group | Count | Highlights |
|---|---|---|
| **Core** | 8 | Joystick (30 drive modes) · Distance (11 modes) · IR · Vision (webcam) · Music (sequencer) · Servos (choreography) · Lights (NeoPixels) · Co-Pilot (voice) |
| **🎮 Play** | 6 | Race (lap timer + ghost replay) · Swarm (2-4 bots) · Sumo (bracket) · Drawing (spirograph + SVG export) · Storyteller (scene cards) · Slow (zen smoothness) |
| **🐙 Smart & social** | 5 | Behavior (drag-block → MakeCode TS) · Trick (clap-pattern training) · Treasure Hunt (blind-bot map) · Mirror (4 modes) · Personality (4 sliders) |
| **🥷 Hack** | 8 | BLE Sniffer (hex + decoder) · Protocol (author your own verbs) · Fuzz (6 strategies) · Identity (8 absurd names) · IR Capture (universal remote) · Cipher (5 algorithms) · Walkie (off-grid radio) · Worm (propagation game) |
| **🔧 Build** | 4 | Mod (wiring guide) · Add-on (I²C wizard) · Power (current + sim) · CAD (3D-print gallery) |
| **👁 Sense** | 3 | Compass (drive due north + treasure hunt) · Logger (7-channel CSV) · Diagnostic (Robot Checkup, 11 tests) |

Plus the **🪞 Living Twin** and **🛩 Cockpit Lab** specials. Browse `labs/index.html` for the live grid, or `labs/wishlist.html` for the full feature index — every wishlist idea is now shipped.

---

## Architecture

- **Web app**: vanilla JS + SVG + CSS. No framework. PWA-installable.
- **BLE**: Web Bluetooth → micro:bit Bluetooth UART service. Single global write serializer awaits each `writeValue()` Promise — no `NetworkError: GATT operation already in progress`. Connection state is broadcast via DOM signal + MutationObserver; pending sends reject on disconnect.
- **Protocol**: every command carries a sequence number. Micro:bit replies `ECHO:N <verb>`. Web app surfaces sent / echoed / lost / avg-latency on the live sensor strip's BLE bench chip. `HELLO`/`HELLO:<ver>` reports firmware version on the Connect card.
- **Sensor streams**: ACC / LIGHT / SOUND auto-stream with a heartbeat (≥ once per ~500–1000 ms) so the Graph never looks frozen. Off by default — flip the `streams: ON/OFF` chip in the live strip, or enter the Sensors / Graph / 3D tab and they auto-arm. DIST / LINE / IR are polled on demand with per-poll-rate sliders (200–2000 ms, persisted in localStorage). Auto-pollers pause when leaving the Maqueen tab to spare BLE bandwidth.
- **Firmware**: stays dumb. Web app drives all animations (sweep, blink, rainbow, follow-line tick) via streamed commands.
- **USB serial mirror** at 115200 baud — boot banner, RX/TX log, executed commands. Useful for debugging without the web app.

### Build / firmware version

The pre-commit hook auto-bumps `BUILD_VERSION` **only** when `firmware/v1-maqueen-lib.ts` is in the staged change. Docs-only commits no longer bump the version — the stamp tracks real firmware churn. The `.hex` is **not** auto-compiled; rebuild it in MakeCode and re-flash when the version changes (see the User Guide's "Building the firmware .hex" section).

See [todo.md](docs/todo.md) for the active roadmap (or [the original April 2026 build plan](docs/_archive/plan-original-2026-04.md), now historical).

---

## Forked from

This project forks [bit-playground](https://github.com/abourdim/bit-playground) v1.2.0 — its BLE layer, sensor graph engine, and i18n machinery are reused as-is. **The BLE layer (`js/ble.js`) is treated as a stable dependency and not modified in this fork.**

---

## License

MIT
