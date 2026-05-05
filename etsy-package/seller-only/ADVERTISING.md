# Maqueen Lab — Advertising Pack

> Multi-channel, ready-to-paste copy. Audience = STEM teachers, homeschool
> parents, makers, kids 8+. Key positioning unchanged from the Etsy listing:
> **"Every component, live in your browser"** + open-source + no install.
>
> Pair every post with a visual. Highest-impact pairings:
> - **Workshop flyer** — `workshops/png/flyer-twin-v13.png` (WANTED poster, loud)
> - **Comic cover** — `workshops/png/flyer-twin-v9.png` (bright, halftone)
> - **Classroom poster** — `etsy-package/classroom-poster.html` (clean grid)
> - **Live screenshot** — main app at `https://abourdim.github.io/maqueen-lab/`

---

## Hero tagline (one-liners — pick by channel)

| # | Line | Best for |
|---|---|---|
| 1 | **Every component, live in your browser.** | Default. Etsy. Pinterest. |
| 2 | **34 STEM labs. One micro:bit. Zero installs.** | Twitter / Reddit. |
| 3 | **Code a real robot from any browser tab.** | LinkedIn / educator email. |
| 4 | **No app store. No cloud. Just plug in and code.** | Privacy-conscious channels. |
| 5 | **Web Bluetooth + a robot + 34 ways to play.** | Maker forums. |
| 6 | **Open the page. Connect the robot. Hack.** | HN / dev-y audiences. |

---

## Twitter / X

### Single post (280 char)

```
🤖 Maqueen Lab — every component of your DFRobot Maqueen Lite v4 robot,
live in the browser. 34 single-purpose labs (race · swarm · sumo ·
spirograph · clap-trick · BLE sniffer · cipher…) + Web Bluetooth, no
install. https://abourdim.github.io/maqueen-lab/
```

### 4-tweet thread

**1/**
```
We just shipped 34 single-purpose STEM labs for the DFRobot Maqueen Lite
v4 robot — all running in a browser tab via Web Bluetooth. No install,
no app store, no cloud. Open page → click Connect → drive the robot.
🧵👇  https://abourdim.github.io/maqueen-lab/
```
**2/**
```
🎮 Play (6) — race with ghost replay, sumo brackets, spirograph drawing
🐙 Smart (5) — drag-block programming → MakeCode TS, clap-pattern training
🥷 Hack (8) — live BLE hex sniffer, custom protocol verbs, fuzz testing
🔧 Build (4), 👁 Sense (3) + 8 core labs. Browser tabs only.
```
**3/**
```
The hard part — multi-bot stuff (Swarm: 2-4 bots, Mirror, Sumo, Cipher
radio) — uses parallel `navigator.bluetooth.requestDevice()` instances,
one per slot. Web Bluetooth quietly handles concurrency; the original
single-bot ble.js stays untouched.
```
**4/**
```
Open-source on GitHub, illustrated buyer's guide on Etsy if you want
the curriculum + lesson plans + pinout reference + classroom poster
($12.99 launch).
🔗 demo: https://abourdim.github.io/maqueen-lab/
🛒 Etsy: [your-shop-link]
```

---

## Facebook

```
🤖 Présentation de Maqueen Lab — chaque composant de ton robot Maqueen,
en direct dans le navigateur.

Ouvre la page. Connecte le robot par Bluetooth. Code, joue, hacke.
Aucune installation. Pas de compte. Pas de cloud. Juste ton navigateur
et un vrai robot qui répond en temps réel.

🧪 34 labos prêts à l'emploi répartis en 6 catégories :
🎮 Jeu — course avec replay fantôme, sumo, spirographe, conteur
🐙 Intelligence — programmation par blocs, dressage par claquements
🥷 Hack — sniffer BLE, ton propre protocole, fuzz, chiffrement
🔧 Build — guide de câblage, simulateur d'énergie, galerie 3D
👁 Capteurs — boussole, logger CSV, bilan de santé du robot
+ 8 labos cœur (joystick, distance, vision caméra, musique…)

🎯 Pour les profs STEM, les parents en école à la maison, et tous les
makers de 8 ans et plus.

✨ Démo gratuite : https://abourdim.github.io/maqueen-lab/
📚 Guide illustré + plans de cours sur Etsy : [lien]

#Maqueen #microbit #STEM #EdTech #Robotique #WebBluetooth #CodingForKids
```

### Short FB variant (event-style, ~6 lines)

```
🤖 Maqueen Lab — 34 labos STEM, un robot, zéro installation. Web Bluetooth
direct depuis ton navigateur. Pour les profs, les parents en école à la
maison, et les enfants 8+. Démo gratuite + guide illustré sur Etsy.

🚀 https://abourdim.github.io/maqueen-lab/
```

---

## Instagram

### Caption

```
Every component of your robot, live in the browser 🤖

Maqueen Lab is a Web-Bluetooth playground for the DFRobot Maqueen Lite v4 +
BBC micro:bit V2. 34 standalone labs:

🏁 race with ghost replay
🐙 swarm 2-4 bots from one phone
🥊 sumo brackets
✏️ spirograph drawing → SVG export
🎯 drag-block programming → MakeCode TS
🐾 train tricks with clap patterns
📡 live BLE hex sniffer + replay
🔐 encrypted bot-to-bot radio
🩺 11-test robot health check
+ 25 more

No install. No accounts. No cloud. Open the page — connect the robot —
code and play.

Free demo (link in bio) · Illustrated guide on Etsy

.
.
.
#STEM #STEMforkids #microbit #Maqueen #robotics #robotsforkids #coding
#codingforkids #homeschool #homeschoolSTEM #classroom #classroomtech
#edtech #teacher #teachersofinstagram #scratchprogramming #makecode
#webbluetooth #digitalmakers #makerseducation #STEMteacher
#STEMeducation #robotbuilders #futurecoders #kidsincode #DFRobot
```

---

## LinkedIn

```
After 6 months of weekend builds, I just shipped Maqueen Lab v1.3 —
a 34-lab open-source STEM playground for the DFRobot Maqueen Lite v4
robot, running entirely in the browser via Web Bluetooth. No install,
no accounts, no cloud.

Why it matters for educators:
• Chromebook-friendly — no MakeCode flashing required for live use
• Single-page labs (one URL = one focused activity, easy lesson plans)
• Multi-bot demos work too — Swarm Lab connects 2-4 robots concurrently
  using parallel navigator.bluetooth.requestDevice() instances
• Engineering-grade tooling sits next to kid-friendly games — the same
  page hosts a CSV data logger AND a sumo bracket
• Trilingual (EN/FR/AR) with full RTL support

The 34 labs cover 6 pedagogical groups:
🎮 Play (6) · 🐙 Smart (5) · 🥷 Hack (8) · 🔧 Build (4) ·
👁 Sense (3) + 8 core driving / sensing / lighting labs.

Free live demo: https://abourdim.github.io/maqueen-lab/
Illustrated curriculum guide ($12.99) on Etsy.

Happy to chat with anyone teaching micro:bit-based robotics to grades 3-8 —
the lesson plans (curriculum.md, NGSS / FR Cycle 3-4 / CSTA-aligned) are
free in the repo even without the Etsy bundle.

#STEM #EdTech #Robotics #Microbit #ComputerScience #ClassroomInnovation
```

---

## Reddit

### r/microbit / r/robotics — Show post

**Title:** `Maqueen Lab — 34 single-purpose Web Bluetooth labs for the DFRobot Maqueen Lite v4 (open-source, no install)`

```
Hey all — I've been building a browser-only STEM playground for the
Maqueen Lite v4 robot for about 6 months and just hit feature-complete
on the wishlist (34 labs, all 5 sections shipped).

What it is: a single-page web app + a folder of single-purpose lab
pages, each focused on one concept. Connects via Web Bluetooth —
nothing to install, nothing to flash beyond the standard CODAL UART
firmware on the micro:bit.

A few that turned out fun to build:
- Race Lab — line-following race with **ghost replay** (best lap stored
  per track shape)
- Behavior Lab — drag-block visual programming with live MakeCode
  TypeScript codegen at the bottom
- BLE Sniffer Lab — live hex dump of every byte phone↔bot, annotated
  decoder, drag-row replay queue
- Trick Lab — train your bot with clap patterns (mic via getUserMedia,
  RMS peak detection, ±150ms tolerance)
- Swarm Lab — 4 BLE slots, each its own navigator.bluetooth.requestDevice()
  instance. Web Bluetooth handles cross-device concurrent writes fine.
- Diagnostic Lab — 11-test robot checkup (4 auto + 6 kid-confirm thumbs)

GitHub: https://github.com/abourdim/maqueen-lab
Live demo: https://abourdim.github.io/maqueen-lab/

The original `js/ble.js` is single-bot and locked; the multi-bot labs
each manage their own BluetoothDevice instances. No browser tricks — Web
Bluetooth's "one write at a time" rule is per-characteristic, so cross-
device parallel writes work.

Happy to take feedback, especially from anyone teaching with the
Maqueen — the curriculum side (lesson plans, NGSS / CSTA / FR Cycle 3-4
mappings) lives in `docs/lessons/`.
```

### r/HomeschoolRecovery / r/homeschool — gentler

**Title:** `Free browser-based robotics curriculum for the micro:bit Maqueen — 34 lab pages, all ages 8+`

```
I'm a parent + maker who got tired of the install-and-flash workflow for
robotics with my kids, so I built a Web-Bluetooth playground that runs
the Maqueen Lite v4 directly from a browser tab. No accounts, no app
store, no cloud upload — open the page, click Connect, the robot moves.

There are 34 standalone activity pages now, organized by interest type:
quiet meditative ones (Slow Lab — score how smoothly you can drive),
loud competitive ones (Sumo, Race), creative (Drawing with a clipped
felt-tip pen, Spirograph mode), engineering (live current draw +
runtime simulator), and a few hacker-flavored ones for older kids
(BLE byte sniffer, encrypted bot-to-bot radio, fuzz testing).

Live demo (free, no signup): https://abourdim.github.io/maqueen-lab/
Source code: https://github.com/abourdim/maqueen-lab

If you grab the optional Etsy bundle ($12.99), you get the illustrated
guide + lesson plans + classroom poster. Otherwise the markdown lesson
plans are in `docs/lessons/` for free.

Happy to answer questions, especially from anyone teaching co-op or
mixed-age groups — the labs are designed so the same page can entertain
an 8yo and a 14yo via different sliders.
```

---

## Hacker News — Show HN

**Title:** `Show HN: Maqueen Lab – 34 Web Bluetooth labs for a $40 educational robot`

```
This is a browser-only Web Bluetooth playground for the DFRobot
Maqueen Lite v4 robot (BBC micro:bit V2 underneath). Originally built
because the install-MakeCode-then-flash loop was killing iteration
speed when teaching my own kids; now it's 34 single-purpose labs +
trilingual (EN/FR/AR) docs.

Live demo (no signup): https://abourdim.github.io/maqueen-lab/
Source: https://github.com/abourdim/maqueen-lab

A few things I'm proud of:

- Multi-bot labs (Swarm, Mirror, Sumo, Cipher) each hold their own
  `navigator.bluetooth.requestDevice()` instance per slot. The original
  single-bot `js/ble.js` stays untouched. Web Bluetooth's "one-write-
  at-a-time" rule is per-characteristic, so 4 concurrent writes across
  4 devices work cleanly via `Promise.all`.

- Behavior Lab is a drag-block rule editor that emits real MakeCode
  TypeScript at the bottom — the kid sees the textual program their
  visual rules generated, copy-able straight into makecode.microbit.org.

- BLE Sniffer Lab wraps `sendLine` via indirect-eval and chains
  `RobiBle.onRxLine` so every byte is logged, decoded, and replayable
  without touching the connection layer.

- Trick Lab does clap-pattern training entirely in the browser:
  AnalyserNode → RMS → EMA-baseline detector → ±150ms tolerance match
  — kids "teach" the bot a clap and link it to a behavior.

- Stub-to-live pattern: every lab that needs a future firmware verb
  sends the verb live first, falls through to a clearly-labeled
  `[stub]` log entry otherwise. When the firmware lands, the labs
  auto-promote with no code change.

Built solo, weekends, ~6 months. Lessons learned, especially
around Web Bluetooth multi-device concurrency, in the README.

Happy to answer questions.
```

---

## Product Hunt

**Tagline:** `34 STEM labs for a $40 robot — entirely in the browser`

**First comment:**
```
Hey PH! Maker, parent, and reluctant former Chrome-extension dev here.

Maqueen Lab started as a "why can't I just code this from a tab"
weekend project and snowballed into 34 standalone labs running on the
DFRobot Maqueen Lite v4 robot via Web Bluetooth.

Highlights:
🎮 Race Lab with ghost replay & lap leaderboard
🐙 Drag-block programming with live MakeCode TS codegen
🥷 Live BLE hex sniffer + decoder + replay queue
🐾 Clap-pattern trick training (mic peak detection)
🥊 Sumo brackets, Swarm formations (2-4 bots)
🩺 11-test robot health checkup

Free in browser. No install. No accounts. Open-source on GitHub.
Optional illustrated curriculum bundle on Etsy ($12.99).

Would love feedback from STEM educators / curriculum designers!
```

---

## YouTube — video description

```
Maqueen Lab — 34 single-purpose STEM labs for the DFRobot Maqueen Lite
v4 educational robot, running entirely in your browser via Web
Bluetooth. No install, no accounts, no cloud.

In this video we drive a real Maqueen robot from a Chromebook, code a
line-follower with the Behavior Lab's drag-block editor (which emits
MakeCode TypeScript live), and connect 4 bots simultaneously to run a
Swarm formation.

🔗 LIVE DEMO (free): https://abourdim.github.io/maqueen-lab/
🔗 GITHUB: https://github.com/abourdim/maqueen-lab
🔗 ETSY (illustrated guide + curriculum, $12.99 launch):
   [your-etsy-link]

Chapters:
00:00 What is Maqueen Lab?
00:45 Connecting via Web Bluetooth
01:30 Joystick Lab — 30 ways to drive
02:15 Race Lab with ghost replay
03:10 Drag-block programming → MakeCode TS
04:30 Multi-bot Swarm formations
05:50 BLE Sniffer Lab (Mr. Robot vibes)
06:40 Robot Checkup (Diagnostic Lab)
07:20 What's in the Etsy bundle

#STEM #microbit #robotics #WebBluetooth #EdTech #CodingForKids
```

---

## Email blast (educator newsletter — 100-150 words)

**Subject:** `Maqueen Lab — 34 browser-based labs for the micro:bit, no install`

```
Hi [first_name],

If you teach with the BBC micro:bit and the DFRobot Maqueen Lite v4
robot — or are looking for a Chromebook-friendly STEM kit — Maqueen
Lab might save you a lot of flashing.

It's 34 standalone labs running entirely in the browser via Web
Bluetooth: line-following race with ghost replay, drag-block
programming with live MakeCode codegen, multi-bot swarm formations,
clap-pattern trick training, an 11-test robot health checkup, and
24 more. Each lab is a single URL — easy to bookmark, link from your
LMS, or share with parents.

Free live demo: https://abourdim.github.io/maqueen-lab/
GitHub: https://github.com/abourdim/maqueen-lab

The illustrated curriculum bundle (lesson plans, classroom poster,
pinout reference, FAQ) is on Etsy at $12.99 launch — but the lesson
plans themselves (NGSS / CSTA / FR Cycle 3-4 mappings) are free in
the repo's docs/lessons/ folder.

Happy to set up a free preview call for school IT — Web Bluetooth is
fully sandboxed so the labs don't touch the network at all once the
page loads.

— Abdelhak
```

---

## Discord / Slack — quick share (1-line)

```
🤖 Just shipped Maqueen Lab v1.3 — 34 Web Bluetooth STEM labs for the DFRobot Maqueen + micro:bit, entirely in-browser. Live demo: https://abourdim.github.io/maqueen-lab/ · GitHub: https://github.com/abourdim/maqueen-lab
```

---

## Pinterest — pin captions (paste into pin description; pair with 1080×1920 image)

### Pin 1 — "34 free robotics labs"
```
Free in-browser robotics labs for kids 8+. 34 single-purpose lab pages
for the BBC micro:bit + DFRobot Maqueen Lite v4 robot — race tracks,
swarm formations, clap-trained tricks, drag-block coding, and more.
No installs, no accounts. Pin for later — or click for the live demo.
#STEM #microbit #robotics #homeschool #STEMforkids
```

### Pin 2 — "drag-block programming → real code"
```
Visual programming kids actually grow out of: build rules with drag
blocks, see live MakeCode TypeScript at the bottom. Then paste it
into makecode.microbit.org and they're writing real code. Free in
the browser. #STEM #microbit #coding #STEMkids #scratchprogramming
```

### Pin 3 — "Chromebook-friendly classroom robotics"
```
Tired of MakeCode flashing every change? Maqueen Lab connects via Web
Bluetooth — drive a real robot from any Chromebook tab. 34 single-
URL labs, no install, lesson plans included. #classroom #STEMteacher
#chromebook #edtech #microbit
```

---

## Use this with…

| Channel | Visual asset | Frequency |
|---|---|---|
| Etsy listing | classroom-poster.html screenshot | once + updates |
| Twitter/X thread | 4 demo gifs (drive · race · swarm · sniffer) | launch + monthly |
| Facebook | flyer-twin-v9.png (comic) or v13.png (wanted) | launch + bi-weekly |
| Instagram reel | 30s screen-record of 4 labs | weekly |
| LinkedIn | clean classroom-poster screenshot | once + when-shipping |
| Reddit | live demo screenshot | once per subreddit |
| HN | live demo gif (race lab + ghost replay) | once |
| Product Hunt | 5 product screenshots + 1 video | launch day |
| Pinterest | 3 separate 1080×1920 vertical images | 9 pins (3 each) |
| Email | classroom-poster screenshot | monthly to lists |
