# 📚 Maqueen Lab — Docs map

> Lost in 30 markdown files? Pick your role below — every doc you need is one click away.

---

## 🧑‍🏫 I'm a teacher (running this in class)

1. Start with **[curriculum.md](curriculum.md)** — the master map. 10 Labs, formal-standards mapping (FR Cycle 3-4, NGSS, CCSS, CSTA), pick-by-grade table.
2. Pick a Lab → grab its lesson plan in **[lessons/](lessons/)**. 10 plans, each ~45–60 min, ready to run. New: 🪞 [maqueen-twin](lessons/maqueen-twin.md), 🛩 [cockpit-lab](lessons/cockpit-lab.md).
3. Print materials → **[../workshops/manual.html](../workshops/manual.html)** + **[../workshops/cheat-cards.html](../workshops/cheat-cards.html)**.

## 🤖 I'm a robot owner / hobbyist

1. **[../README.md](../README.md)** — 30-second intro, hardware list, quick-start (FR / EN / AR).
2. **[guide.md](guide.md)** — full user guide (every tab, every card, every keyboard shortcut).
3. **[pinout.md](pinout.md)** — hardware reference (every micro:bit pin, I2C register map, conflict warnings).
4. Open the live app: <https://abourdim.github.io/maqueen-lab/>

## 🛒 I just bought it on Etsy — now what?

1. **[../etsy-package/quickstart-card.html](../etsy-package/quickstart-card.html)** — 5-minute setup. Print or read on screen.
2. **[../README.md](../README.md)** — full project intro.
3. **[guide.md](guide.md)** — when you want to go deeper.

## 🛠 I'm a contributor / forking this for my own kit

1. **[../README.md](../README.md)** — project intro.
2. **[CHANGELOG.md](CHANGELOG.md)** — what shipped, version by version (FR / EN / AR).
3. **[todo.md](todo.md#now)** — active roadmap (🟢 Now section at top).
4. **[CUSTOMIZE.md](CUSTOMIZE.md)** — fork checklist (FR / EN / AR).
5. **[plan.md](plan.md)** — original build plan (historical, kept for reference).
6. **[../firmware/v2-bare-metal-README.md](../firmware/v2-bare-metal-README.md)** — alternate firmware (extension-free).

## 💼 I'm the Etsy seller (you)

1. **[../etsy-package/seller-only/ETSY_LISTING.md](../etsy-package/seller-only/ETSY_LISTING.md)** — listing copy, pricing, FAQ, launch sequence, video scripts.
2. **[../etsy-package/USERGUIDE.md](../etsy-package/USERGUIDE.md)** — Etsy package layout + ZIP build workflow.
3. **[todo.md § 🟢 Manual / human-only](todo.md#now)** — your launch checklist (photograph, video, promo code).

---

## 🌍 Multilingual matrix

| Doc | EN | FR | AR |
|---|:-:|:-:|:-:|
| README | ✅ | ✅ | ✅ |
| CHANGELOG | ✅ | ✅ | ✅ |
| CUSTOMIZE | ✅ | ✅ | ✅ |
| todo | ✅ | ✅ | ✅ |
| guide | ✅ | — | — |
| pinout | ✅ | — | — |
| curriculum | ✅ | — | — |
| Lessons (10) | ✅ | — | — |
| plan (historical) | ✅ | — | — |

User-facing docs (guide / pinout / curriculum / lessons) currently EN-only. Translation is on the wishlist — see [todo.md](todo.md#now).

---

## 📂 What lives where

```
maqueen-lab/
├── README.md                ← landing page (3 langs)
│
├── docs/                    ← YOU ARE HERE
│   ├── README.md            ← this map
│   ├── guide.md             ← full user guide
│   ├── pinout.md            ← hardware ref
│   ├── curriculum.md        ← teacher master map
│   ├── lessons/*.md         ← 10 lesson plans (one per Lab)
│   ├── CHANGELOG.{md,fr.md,ar.md}     ← release notes
│   ├── CUSTOMIZE.{md,fr.md,ar.md}     ← fork checklist
│   ├── todo.{md,fr.md,ar.md}          ← active roadmap (incl. former next.md)
│   ├── plan.md              ← historical build plan (SHIPPED)
│   ├── next.md              ← redirect → todo.md
│   └── _archive/            ← old session notes / dead docs
│
├── etsy-package/
│   ├── README.md            ← package layout
│   ├── USERGUIDE.md         ← seller workflow
│   ├── quickstart-card.html ← buyer 5-min setup
│   └── seller-only/ETSY_LISTING.md   ← listing copy
│
├── firmware/
│   ├── v1-maqueen-lib.ts    ← default firmware (uses pxt-maqueen)
│   ├── v2-bare-metal.ts     ← extension-free alt
│   └── v2-bare-metal-README.md
│
└── labs/
    ├── index.html           ← Lab launcher
    ├── *-lab.html           ← 8 component labs
    ├── maqueen-twin.html    ← 🪞 Living Twin (BLE-wired)
    ├── cockpit-lab/         ← 🛩 Cockpit Lab (10 panels)
    └── _archive/            ← design history
```

---

## 🤔 "Which doc do I update when I add a feature?"

Recipe (in this order):

1. **`docs/CHANGELOG.md`** (+ `.fr.md` + `.ar.md`) — append to the top with a `## v0.1.x` header.
2. **`README.md`** (+ `.fr.md` + `.ar.md`) — bump status line; add 1-line feature blurb if user-facing.
3. **`docs/guide.md`** — bump version line; add a section if the feature has a UI.
4. **`docs/curriculum.md`** + a `docs/lessons/<lab>.md` — only if it's a new Lab.
5. **`docs/todo.md` § "✅ Recently shipped"** — log it; tick the source row if it was on the roadmap.

Skip files that don't apply. Most contributor PRs only need #1 + #2.
