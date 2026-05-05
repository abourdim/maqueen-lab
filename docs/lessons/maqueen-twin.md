# 🪞 Lesson Plan — Living Twin

> **Ages 8-12 · 60 min · 1 robot per pair · multilingual (EN / FR / AR)**

## 🎯 Objective
Students build the link between a **virtual twin** and the **real robot** — clicks on a cartoon trigger physical actions, and physical actions feed back to the cartoon. Discover bidirectional communication, latency, and the difference between real (✨ LIVE) and demo-only animations. Voice Tour walks through every component; Mission Mode gamifies discovery.

## 🧰 Materials
- 1 Maqueen Lite v4 robot per pair (charged, micro:bit flashed)
- 1 laptop or tablet per pair (Chrome or Edge — Web Bluetooth required)
- Speakers or headphones (Voice Tour uses Web Speech API)
- A clear table area (~50 × 50 cm) per pair to tilt the robot
- Optional: projector for the demo phase

## 📋 Lesson flow (60 min)

| Time | Phase | Teacher | Students |
|---|---|---|---|
| 0-5 | **Hook** | Project the Living Twin. Wave a hand near the screen — nothing. Wave near the robot — cartoon eyes go wide, sticky note narrates. Ask: "Who is talking to whom?" | Discuss; identify two-way data flow. |
| 5-15 | **Voice Tour** | Run the 🎤 Tour Me button. Pause at each step, ask kids to point at the body part on the real robot. Switch language (EN → FR → AR) to show inclusion. | Watch + listen + identify each component on the real robot. |
| 15-35 | **Free play** | Let pairs connect their robot. Encourage clicking every part of the cartoon. Watch the sticky note narrate each action. | Click cartoon buzzer/matrix/buttons; press real A/B; tilt the robot; observe sticky-note explanations. |
| 35-50 | **Mission Mode** | Reset all robots. First pair to complete all 6 missions gets the title. Walk around helping decoders. | Race through the 6 missions: matrix, buzzer, real button A, tilt, send message, all 4 faces. |
| 50-60 | **Reflection** | Whip-around: "Which animations are real? Which are just demo?" Reveal the 🎨 demo tags vs ✨ LIVE tags. | Identify wired (motors? no — demo) vs unwired components. Discuss why. |

## ✅ Success criteria
- I can connect my robot via Bluetooth in under 30 s.
- I can make the real robot beep / show a face / scroll a message by clicking the cartoon.
- I can name 3 things the real robot tells the cartoon (button press, tilt, temp, light, sound, …).
- I can complete all 6 missions.
- I can explain the difference between ✨ LIVE and 🎨 demo on the page.

## 📚 Standards
- **FR Cycle 3** — *Sciences-Tech* : objets techniques, communication entre dispositifs (capteur ↔ actionneur). *Maths* : repérage spatial.
- **NGSS** — 4-PS3-2 (energy transfer); 3-5-ETS1-2 (compare design solutions).
- **CCSS-M** — N/A (concept-driven).
- **CSTA** — 1B-AP-08 (events), 1B-AP-15 (test/debug), 2-NI-04 (model how data is sent).

## 🚀 Extension
- Switch to French or Arabic (🌐 picker), repeat the tour for inclusive practice.
- Compete: who can complete all 6 missions in under 2 minutes?
- Open `js/ble-shim.js` + `labs/maqueen-twin.html` and find one **demo-only** animation (e.g. wheel spin) — discuss what firmware additions would make it real.
- Bridge to the **Servo Lab** (`labs/servo-lab.html`) to add movement control to the twin in a future iteration.

## 🛠 Notes for the teacher
- The Voice Tour requires a system voice for the chosen language. Arabic voices are not pre-installed on Windows by default — you may need the OS Arabic language pack for AR speech. Without it, the tour still shows text and auto-advances every 4 s.
- Mission #4 (tilt) needs the real robot tilted >5° on its X axis. Lift one wheel off the table.
- Mission #3 (real button A) requires the **physical** A button on the micro:bit edge — clicking the cartoon A button counts as clicking, not as a button-press event.
