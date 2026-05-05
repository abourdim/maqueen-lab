# 🛩 Lesson Plan — Cockpit Lab

> **Ages 9-14 · 45 min · 1 device per pair · classroom-as-design-studio**

## 🎯 Objective
Students explore **10 different visual metaphors** for the same robot hardware (Flight Sim, Race Car, Submarine, Spaceship, Steam Loco, Helicopter, Sailboat, Excavator, Mech, Rally). Discover that **the same sensors and actuators can be displayed in radically different ways**, sparking conversations about UI design, target audience, ergonomics, and aesthetic choice. Static design — no robot needed for this lesson, focus is on visual literacy and design vocabulary.

## 🧰 Materials
- 1 laptop or tablet per pair (no Web Bluetooth needed)
- A printed copy of the workshop poster (`workshops/poster.html`) — the photo that inspired the panels
- Sketch paper + colored pencils
- Optional: real Maqueen Lite v4 to compare cartoon-twin vs simulator look

## 📋 Lesson flow (45 min)

| Time | Phase | Teacher | Students |
|---|---|---|---|
| 0-5 | **Hook** | Show the workshop poster (real cockpit panel with biplane). Ask: "What kind of vehicle is this for? Who would use it?" | Discuss; identify the photo-realistic skeuomorphic style. |
| 5-15 | **Gallery walk** | Pairs open `labs/cockpit-lab/index.html` and scroll through all 10 panels. Each pair picks a favorite + a least favorite. | Browse, compare, take notes. |
| 15-25 | **Mapping** | Project the 10 panels side by side. Ask: "Find the airspeed gauge in the Flight Sim. Where is the same data in the Spaceship? In the Submarine? In the Excavator?" | Trace the same hardware function across 5+ visual metaphors. |
| 25-35 | **Design challenge** | Hand out paper. "Design an 11th panel — pick a vehicle we haven't covered (tractor, bus, boat, motorcycle…). Where do the 2 motors go? The 4 LEDs? The buzzer?" | Sketch a personal panel layout; label each control. |
| 35-45 | **Show + tell + critique** | 3-4 pairs present their sketch. Class votes: most original, most usable, most beautiful. | Defend design choices using vocabulary from the panels. |

## ✅ Success criteria
- I can name 5+ vehicles I saw in the panels.
- I can find the same hardware (motor / LED / matrix) on 3 different panels.
- I can sketch a panel for a vehicle I picked, with at least 6 controls placed sensibly.
- I can use one of these words correctly: skeuomorphic, gauge, throttle, dial, palette, metaphor.

## 📚 Standards
- **FR Cycle 3 / 4** — *Arts plastiques* : design, mise en page, couleur, hiérarchie visuelle. *Sciences-Tech* : représentation graphique d'un système technique.
- **NGSS** — 3-5-ETS1-2 (compare multiple solutions to a design problem).
- **CCSS-ELA** — SL.5.5 (use multimedia in presentations), SL.6.5 (clarify points with diagrams).
- **CSTA** — 1B-CS-03 (describe how computing devices work in different contexts).

## 🚀 Extension
- Compare the cockpit panel to the **Living Twin** (`labs/maqueen-twin.html`) cartoon style. Which would a 6-year-old prefer? A pilot? A factory operator?
- Read the `tools/_build-cockpit-mockups.py` generator with older students — show that all 10 panels share a single Python source.
- Visit `labs/_archive/cockpit-lab/v1..v4/` to see the **5 design iterations** that led to the current panels. Discuss design pivots (v2 was abstract layouts, v3 was dense dashboards, v4 was sci-fi cutaways, v5 was photo-real — 4 ideas were rejected before settling on the keeper).

## 🛠 Notes for the teacher
- This lesson has **no robot interaction** — pure visual / design study. Use it on a low-energy day, after a heavy hands-on session, or as a non-screen homework if you print the panels.
- The 5 archived iterations (`labs/_archive/cockpit-lab/v1..v4/`) are excellent material for discussing iterative design and "why we threw stuff away." Don't gloss over them.
- For multilingual classes, the panel labels are mostly aviation/engineering English (KTS, RPM, MAG, PSI). Use the lesson as a vocabulary on-ramp.
