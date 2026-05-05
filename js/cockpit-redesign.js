// ============================================================
// cockpit-redesign.js — Wave 9 ergonomics + Wave 10 mascot hub:
//   • Mascot Control Hub — single floating Maqueen mascot button
//     replaces the 3 stacked STOP/LABS/CONNECT FABs. Tap mascot →
//     3 actions fan out radially. Mascot face reflects live state:
//       eyes green   = BLE connected
//       eyes blue    = BLE disconnected (default)
//       antenna red  = idle / no link
//       antenna green= linked
//     Smart contextual: STOP only renders when motors are running,
//     CONNECT swaps to DISCONNECT when paired.
//   • Density profiles — one of:
//        🐣 Beginner | 🎓 Standard (default) | 🥷 Hacker | 🎬 Demo
//     Each profile sets a body class that CSS uses to hide/show
//     advanced surfaces. Persists in localStorage.
// ============================================================
(function () {
  'use strict';

  const KEY_DENSITY = 'maqueen.density';

  // ---- Shared trigger: emergency STOP -------------------------
  // Reused by the keyboard Esc handler AND the mascot-fan STOP button.
  // Triple-redundant safety: BLE STOP, keypad STOP, autonomous-mode kill.
  function triggerStop(visualEl) {
    try {
      if (window.bleScheduler && window.bleScheduler.send) {
        try { window.bleScheduler.clearCoalesced('M'); } catch {}
        window.bleScheduler.send('STOP').catch(() => {});
      }
    } catch {}
    const padStop = document.querySelector('.mq-drive-btn[data-stop="1"]');
    if (padStop) padStop.click();
    try { window.mqWander && window.mqWander.cancel && window.mqWander.cancel(); } catch {}
    try { window.mqMacro  && window.mqMacro.cancel  && window.mqMacro.cancel(); } catch {}
    if (visualEl) {
      visualEl.classList.add('mq-fab-flash');
      setTimeout(() => visualEl.classList.remove('mq-fab-flash'), 250);
    }
  }

  // ---- Mascot Control Hub (Wave 10) ---------------------------
  // Single Maqueen-mascot floating button bottom-right. Tap → 3
  // child buttons (CONNECT/LABS/STOP) fan out vertically. Smart
  // contextual: STOP appears only when motors are moving; CONNECT
  // swaps to DISCONNECT when paired.
  function addMascotHub() {
    if (document.getElementById('mqMascotHub')) return;
    const hub = document.createElement('div');
    hub.id = 'mqMascotHub';
    hub.innerHTML = ''
      + '<div id="mqMascotFan" class="mq-fan-closed" aria-hidden="true">'
      + '  <button id="mqFanStop" type="button" class="mq-fan-btn mq-fan-stop" title="Emergency STOP (Esc)">'
      + '    <span class="mq-fab-icon">⏹</span><span class="mq-fab-label">STOP</span>'
      + '  </button>'
      + '  <a id="mqFanLabs" href="labs/index.html" target="_blank" rel="noopener" class="mq-fan-btn mq-fan-labs" title="Open Labs hub" draggable="false">'
      + '    <span class="mq-fab-icon">🧪</span><span class="mq-fab-label">LABS</span>'
      + '    <span class="mq-fan-badge" id="mqLabsBadge" hidden>!</span>'
      + '  </a>'
      + '  <button id="mqFanFit" type="button" class="mq-fan-btn mq-fan-fit" title="Fit the whole app to the screen (toggle)">'
      + '    <span class="mq-fab-icon">⊡</span><span class="mq-fab-label">FIT</span>'
      + '  </button>'
      + '  <button id="mqFanConnect" type="button" class="mq-fan-btn mq-fan-connect" title="Connect / Disconnect robot">'
      + '    <span class="mq-fab-icon">🔗</span><span class="mq-fab-label">CONNECT</span>'
      + '  </button>'
      + '</div>'
      + '<button id="mqMascot" type="button" title="Robot controls — tap to open" aria-label="Toggle robot controls">'
      // ── Maqueen anatomy SVG — same blue top-down robot the rail uses,
      //    cloned here with FAB-prefixed IDs so we don\'t collide with
      //    the live #mqAnatomy in the rail (which other JS targets to
      //    flash line sensors, spin wheels, etc.). State sync below
      //    swaps the body fill / line-sensor fills based on BLE.
      + '  <svg id="mqMascotAnat" viewBox="0 0 220 140" width="76" height="48" aria-hidden="true">'
      + '    <defs>'
      + '      <linearGradient id="mqMascotBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">'
      + '        <stop offset="0%"  stop-color="#60a5fa"/>'
      + '        <stop offset="55%" stop-color="#3b82f6"/>'
      + '        <stop offset="100%" stop-color="#1e40af"/>'
      + '      </linearGradient>'
      + '    </defs>'
      + '    <!-- Wheels (left + right side) -->'
      + '    <rect x="6" y="38" width="20" height="60" rx="4" fill="#1e293b" stroke="#fb923c" stroke-width="1.2"/>'
      + '    <rect x="194" y="38" width="20" height="60" rx="4" fill="#1e293b" stroke="#fb923c" stroke-width="1.2"/>'
      + '    <line id="mqMascotSpokeL" x1="16" y1="50" x2="16" y2="86" stroke="#fb923c" stroke-width="1.6" stroke-linecap="round" style="transform-origin:16px 68px;opacity:0.8;"/>'
      + '    <line id="mqMascotSpokeR" x1="204" y1="50" x2="204" y2="86" stroke="#fb923c" stroke-width="1.6" stroke-linecap="round" style="transform-origin:204px 68px;opacity:0.8;"/>'
      + '    <!-- Body — blue gradient -->'
      + '    <rect id="mqMascotBody" x="32" y="22" width="156" height="92" rx="14" fill="url(#mqMascotBodyGrad)" stroke="#0f1e35" stroke-width="1"/>'
      + '    <!-- Line sensors at front -->'
      + '    <circle id="mqMascotLineL" cx="80"  cy="108" r="5" fill="#0a1628" stroke="#4ade80" stroke-width="1.2"/>'
      + '    <circle id="mqMascotLineR" cx="140" cy="108" r="5" fill="#0a1628" stroke="#4ade80" stroke-width="1.2"/>'
      + '    <!-- Ultrasonic -->'
      + '    <rect x="98" y="100" width="24" height="14" rx="2" fill="#1e293b" stroke="#4ade80" stroke-width="1"/>'
      + '    <circle cx="105" cy="107" r="3.5" fill="#0a1628" stroke="#4ade80" stroke-width="0.8"/>'
      + '    <circle cx="115" cy="107" r="3.5" fill="#0a1628" stroke="#4ade80" stroke-width="0.8"/>'
      + '    <!-- micro:bit slot in middle -->'
      + '    <rect x="80" y="48" width="60" height="40" rx="4" fill="#0a1628" stroke="#94a3b8" stroke-width="0.8"/>'
      + '    <text x="110" y="72" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="7" text-anchor="middle">micro:bit</text>'
      + '    <!-- Onboard simple LEDs -->'
      + '    <circle id="mqMascotLedL" cx="58"  cy="56" r="4" fill="#0a1628" stroke="#ef4444" stroke-width="1.2"/>'
      + '    <circle id="mqMascotLedR" cx="162" cy="56" r="4" fill="#0a1628" stroke="#ef4444" stroke-width="1.2"/>'
      + '    <!-- 4 NeoPixels -->'
      + '    <circle id="mqMascotNeo0" cx="60"  cy="92" r="3" fill="#ef4444"/>'
      + '    <circle id="mqMascotNeo1" cx="80"  cy="92" r="3" fill="#22c55e"/>'
      + '    <circle id="mqMascotNeo2" cx="140" cy="92" r="3" fill="#3b82f6"/>'
      + '    <circle id="mqMascotNeo3" cx="160" cy="92" r="3" fill="#38bdf8"/>'
      + '    <!-- Servo headers -->'
      + '    <rect x="34"  y="38" width="6" height="10" rx="1" fill="#1e293b" stroke="#00d4ff" stroke-width="0.8"/>'
      + '    <rect x="180" y="38" width="6" height="10" rx="1" fill="#1e293b" stroke="#4ade80" stroke-width="0.8"/>'
      + '    <!-- IR receiver -->'
      + '    <rect x="50" y="28" width="14" height="8" rx="1" fill="#1e293b" stroke="#c084fc" stroke-width="0.8"/>'
      + '    <!-- Buzzer (acts as the connect-status indicator: pulses green on connect) -->'
      + '    <circle cx="160" cy="32" r="6" fill="#1e293b" stroke="#fbbf24" stroke-width="0.8"/>'
      + '    <circle id="mqMascotStatusDot" cx="160" cy="32" r="2.5" fill="#fbbf24"/>'
      + '  </svg>'
      + '  <span id="mqMascotChevron" class="mq-mascot-chevron">▴</span>'
      + '</button>';
    document.body.appendChild(hub);

    const mascot = document.getElementById('mqMascot');
    const fan    = document.getElementById('mqMascotFan');
    const chevron = document.getElementById('mqMascotChevron');
    let isOpen = false;

    function openFan() {
      fan.classList.remove('mq-fan-closed');
      fan.classList.add('mq-fan-open');
      fan.setAttribute('aria-hidden', 'false');
      chevron.textContent = '▾';
      isOpen = true;
    }
    function closeFan() {
      fan.classList.add('mq-fan-closed');
      fan.classList.remove('mq-fan-open');
      fan.setAttribute('aria-hidden', 'true');
      chevron.textContent = '▴';
      isOpen = false;
    }
    // Click handler — toggles the fan
    mascot.addEventListener('click', (e) => {
      e.stopPropagation();
      isOpen ? closeFan() : openFan();
    });
    // Click outside the hub → close fan (deferred attach so the click that
    // opens the fan doesn't immediately re-trigger this listener)
    setTimeout(() => {
      document.addEventListener('click', (e) => {
        if (isOpen && !hub.contains(e.target)) closeFan();
      });
    }, 0);
    // Esc closes the fan if open, else fires STOP
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (isOpen) { closeFan(); return; }
        triggerStop(document.getElementById('mqFanStop'));
      }
    });

    // ── Wire fan buttons ──
    document.getElementById('mqFanStop').addEventListener('click', (e) => {
      e.stopPropagation();
      triggerStop(e.currentTarget);
    });
    document.getElementById('mqFanConnect').addEventListener('click', (e) => {
      e.stopPropagation();
      const cb = document.getElementById('connectBtn');
      const dc = document.getElementById('disconnectBtn');
      const isConnected = window.bleScheduler && window.bleScheduler.isConnected && window.bleScheduler.isConnected();
      if (isConnected && dc && !dc.disabled) dc.click();
      else if (cb) cb.click();
    });

    // ── ⊡ FIT button — auto-zoom so the whole app fits the viewport ──
    // Toggles between 'fit' (browser zoom = ratio so app's natural size
    // squeezes into the viewport) and 100%. Uses CSS `zoom` (Chromium
    // standard) which actually re-lays-out at the new scale, so click
    // targets stay aligned. Saves the user from manually Ctrl+- / Ctrl+0.
    let fitActive = false;
    function computeAndApplyFit(btn) {
      const root = document.documentElement;
      // Force a synchronous layout flush before measuring
      void root.offsetWidth;
      const wRatio = window.innerWidth  / Math.max(root.scrollWidth,  1);
      const hRatio = window.innerHeight / Math.max(root.scrollHeight, 1);
      // Pick the smaller ratio so BOTH dimensions fit; clamp to a
      // useful range (don't shrink below 0.4 = 40%)
      const z = Math.max(0.4, Math.min(wRatio, hRatio));
      document.body.style.zoom = z;
      const lbl = btn && btn.querySelector('.mq-fab-label');
      if (lbl) lbl.textContent = Math.round(z * 100) + '%';
    }
    document.getElementById('mqFanFit').addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      if (fitActive) {
        // Restore 100%
        document.documentElement.style.zoom = '';
        document.body.style.zoom = '';
        btn.classList.remove('mq-fan-fit-active');
        btn.querySelector('.mq-fab-label').textContent = 'FIT';
        fitActive = false;
        return;
      }
      // Reset zoom first, then measure on the NEXT frame so the browser
      // has a chance to re-lay-out at native scale before we measure.
      // Synchronous measurement right after style reset can read stale
      // dimensions — that's why the user had to click twice.
      document.documentElement.style.zoom = '';
      document.body.style.zoom = '';
      btn.classList.add('mq-fan-fit-active');
      btn.querySelector('.mq-fab-label').textContent = '…';
      fitActive = true;
      requestAnimationFrame(() => requestAnimationFrame(() => computeAndApplyFit(btn)));
    });
    // Esc with fan closed always exits fit mode too
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fitActive && !isOpen) {
        document.body.style.zoom = '';
        document.getElementById('mqFanFit').classList.remove('mq-fan-fit-active');
        document.getElementById('mqFanFit').querySelector('.mq-fab-label').textContent = 'FIT';
        fitActive = false;
      }
    });
    // If the window is resized while fit is active, recompute
    window.addEventListener('resize', () => {
      if (!fitActive) return;
      document.body.style.zoom = '';
      requestAnimationFrame(() => requestAnimationFrame(() =>
        computeAndApplyFit(document.getElementById('mqFanFit'))
      ));
    });

    // ── Smart contextual: BLE state → mascot status dot + connect button label ──
    function syncBleState() {
      const connected = window.bleScheduler && window.bleScheduler.isConnected && window.bleScheduler.isConnected();
      const connectBtn = document.getElementById('mqFanConnect');
      // Status dot lives where the buzzer is in the anatomy SVG; reusing
      // it as a 'is the robot online' indicator (red=idle, green=paired).
      const dot = document.getElementById('mqMascotStatusDot');
      const ledL = document.getElementById('mqMascotLedL');
      const ledR = document.getElementById('mqMascotLedR');
      if (connected) {
        connectBtn.querySelector('.mq-fab-icon').textContent = '🔌';
        connectBtn.querySelector('.mq-fab-label').textContent = 'DISCONNECT';
        connectBtn.classList.add('mq-fan-connected');
        if (dot)  dot.setAttribute('fill', '#22c55e');
        if (ledL) ledL.setAttribute('fill', '#fbbf24');
        if (ledR) ledR.setAttribute('fill', '#fbbf24');
        hub.classList.add('mq-mascot-online');
      } else {
        connectBtn.querySelector('.mq-fab-icon').textContent = '🔗';
        connectBtn.querySelector('.mq-fab-label').textContent = 'CONNECT';
        connectBtn.classList.remove('mq-fan-connected');
        if (dot)  dot.setAttribute('fill', '#fbbf24');
        if (ledL) ledL.setAttribute('fill', '#0a1628');
        if (ledR) ledR.setAttribute('fill', '#0a1628');
        hub.classList.remove('mq-mascot-online');
      }
    }
    function wireBleEvents() {
      if (!window.bleScheduler || !window.bleScheduler.on) {
        setTimeout(wireBleEvents, 200); return;
      }
      window.bleScheduler.on('connected',    syncBleState);
      window.bleScheduler.on('disconnected', syncBleState);
      syncBleState();
    }
    wireBleEvents();
  }

  // ---- Density profile ---------------------------------------
  // Each profile sets one body class. CSS in styles.css uses these
  // classes to hide whole surfaces. Selectable via a small chooser
  // in the page header.
  const PROFILES = [
    { id: 'beginner', label: '🐣 Beginner', desc: 'Just keypad + speed + STOP.' },
    { id: 'standard', label: '🎓 Standard', desc: 'Dashboard + personalities + path. Default.' },
    { id: 'hacker',   label: '🥷 Hacker',   desc: 'Everything + BLE sniffer + fuzz panel.' },
    { id: 'demo',     label: '🎬 Demo',     desc: 'Beginner + auto-wander pre-armed for showcases.' },
  ];

  function applyDensity(id) {
    const cls = ['mq-density-beginner','mq-density-standard','mq-density-hacker','mq-density-demo'];
    cls.forEach(c => document.body.classList.remove(c));
    document.body.classList.add('mq-density-' + id);
    try { localStorage.setItem(KEY_DENSITY, id); } catch {}
    // Demo mode: pre-arm wander for hands-off showcases (one shot)
    if (id === 'demo') {
      setTimeout(() => {
        const w = document.getElementById('mqDriveAutoWander');
        if (w && !w.classList.contains('mq-wander-active')) w.click();
      }, 1500);
    }
    paintDensityBtn(id);
  }

  function paintDensityBtn(id) {
    const btn = document.getElementById('mqDensityBtn');
    if (!btn) return;
    const p = PROFILES.find(x => x.id === id);
    btn.title = p ? p.desc : 'Density profile';
    btn.querySelector('.mq-density-label').textContent = p ? p.label : '🎓 Standard';
  }

  function buildDensityChooser() {
    if (document.getElementById('mqDensityBtn')) return;
    // Find the header — insert between the language picker and the
    // QR-share / clear-cache row.
    const iconRow = document.querySelector('.header [id="qrShareBtn"]');
    if (!iconRow) return;
    const btn = document.createElement('button');
    btn.id = 'mqDensityBtn';
    btn.type = 'button';
    btn.className = 'mq-density-btn';
    btn.style.cssText = 'border:none; background:none; cursor:pointer; padding:2px 6px; font-size:0.85rem; opacity:0.7;';
    btn.innerHTML = '<span class="mq-density-label">🎓 Standard</span>';
    btn.addEventListener('click', () => openDensityMenu(btn));
    iconRow.parentNode.insertBefore(btn, iconRow);
  }

  function openDensityMenu(anchor) {
    // Close any existing menu
    const existing = document.getElementById('mqDensityMenu');
    if (existing) { existing.remove(); return; }
    const menu = document.createElement('div');
    menu.id = 'mqDensityMenu';
    menu.className = 'mq-density-menu';
    PROFILES.forEach(p => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'mq-density-item';
      item.innerHTML = `<div class="mq-density-item-label">${p.label}</div><div class="mq-density-item-desc">${p.desc}</div>`;
      item.addEventListener('click', () => {
        applyDensity(p.id);
        menu.remove();
      });
      menu.appendChild(item);
    });
    // Position relative to the anchor button
    const r = anchor.getBoundingClientRect();
    menu.style.position = 'fixed';
    menu.style.top  = (r.bottom + 4) + 'px';
    menu.style.left = (r.left - 100) + 'px';
    document.body.appendChild(menu);
    // Click-outside to close
    setTimeout(() => {
      function close(e) {
        if (!menu.contains(e.target) && e.target !== anchor) {
          menu.remove();
          document.removeEventListener('click', close);
        }
      }
      document.addEventListener('click', close);
    }, 0);
  }

  // ---- (Wave 9) Floating STOP/CONNECT/LABS — superseded by Wave 10
  //      Mascot Hub. Kept inline for git history; not called from init().
  //      The mascot fan now hosts these 3 actions, and STOP keeps the
  //      Esc-keyboard shortcut via triggerStop() in the hub setup.

  // ---- Make a FAB draggable ----------------------------------
  // Pointer-drag any element by its body. Persists position in localStorage
  // under the supplied key. Click-vs-drag distinction: movement under 8px
  // is treated as a click (the button's regular handler still fires).
  // Restores saved position on next visit; clamped to viewport.
  function makeDraggable(el, storageKey) {
    if (!el) return;
    const KEY = storageKey || ('mq.fab.' + el.id);
    const PAD = 6;  // keep this many px from viewport edges
    const DRAG_THRESHOLD = 8;
    // Approx vertical reach the fan needs above (or below) the mascot when
    // it's open. 4 buttons * 64 px + 3 * 12 px gap + 12 px clearance ≈ 280.
    // We round up so flipping triggers a hair earlier than a literal clip.
    const FAN_REACH = 290;
    let dragging = false;
    let startX = 0, startY = 0;
    let elStartX = 0, elStartY = 0;
    let moved = false;

    function clamp(x, y) {
      const r = el.getBoundingClientRect();
      const maxX = window.innerWidth  - r.width  - PAD;
      const maxY = window.innerHeight - r.height - PAD;
      return [
        Math.max(PAD, Math.min(maxX, x)),
        Math.max(PAD, Math.min(maxY, y))
      ];
    }

    // Decide which direction the fan should open from the mascot's CURRENT
    // top-edge position. Default = up (the historical layout). If there's
    // not enough room above for the fan, flip to open downward. We toggle a
    // class on the hub; CSS rewrites the fan's anchor + stagger order.
    function updateFanDirection(yTopApprox) {
      const r = el.getBoundingClientRect();
      // Use the most reliable measure of the mascot's top:
      //  - During drag we know yTopApprox from the math
      //  - Outside drag, fall back to the actual rect
      const top = (typeof yTopApprox === 'number') ? yTopApprox : r.top;
      const flip = top < FAN_REACH;     // not enough headroom → flip down
      el.classList.toggle('mq-fan-flip', flip);
    }

    function applyPos(x, y) {
      const [cx, cy] = clamp(x, y);
      // Switch from CSS-corner positioning (bottom/right/left) to absolute
      // top/left so the FAB tracks freely. We zero the corner anchors first.
      el.style.left   = cx + 'px';
      el.style.top    = cy + 'px';
      el.style.right  = 'auto';
      el.style.bottom = 'auto';
      updateFanDirection(cy);
    }

    function savePos(x, y) {
      try { localStorage.setItem(KEY, JSON.stringify({ x, y })); } catch (e) {}
    }

    // Restore saved position on init
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (saved && typeof saved.x === 'number' && typeof saved.y === 'number') {
        // Use rAF so the FAB has a measured size before clamp() runs.
        requestAnimationFrame(() => applyPos(saved.x, saved.y));
      }
    } catch (e) {}

    el.style.touchAction = 'none';   // prevent pointercancel from native scroll
    let activePointerId = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;   // left button only
      // Only start a drag if the pointer landed on the visible mascot
      // (or the fan). Ignore presses on the hover-bridge ::before pseudo
      // — that zone exists for hover-to-open but shouldn't be a drag
      // target since there's nothing visible to grab there. We detect
      // 'pseudo-element press' by checking that e.target is the hub
      // element itself (no real child captured it). If e.target IS the
      // hub el, the press hit dead space (the ::before bridge).
      if (e.target === el) return;
      dragging = true; moved = false;
      activePointerId = e.pointerId;
      const r = el.getBoundingClientRect();
      startX = e.clientX; startY = e.clientY;
      elStartX = r.left;  elStartY = r.top;
      // NOTE: do NOT setPointerCapture here. Capturing the pointer
      // immediately redirects ALL subsequent events (including click)
      // to this element, blocking inner buttons/anchors from ever
      // receiving the click. We defer capture until movement crosses
      // DRAG_THRESHOLD (in pointermove). For pure clicks (no drag),
      // capture never happens and the click bubbles normally to its
      // intended target.
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && (Math.abs(dx) + Math.abs(dy)) > DRAG_THRESHOLD) {
        moved = true;
        // Now we know it's a drag, not a click — engage capture so
        // pointermove keeps firing even if the cursor leaves the element.
        try { el.setPointerCapture(e.pointerId); } catch {}
        el.style.transition = 'none';
        // Add a class so CSS can pause the bob animation, swap cursor
        // to 'grabbing', etc., during the drag.
        el.classList.add('mq-fab-dragging');
      }
      if (moved) applyPos(elStartX + dx, elStartY + dy);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      el.style.transition = '';
      el.classList.remove('mq-fab-dragging');
      if (activePointerId !== null) {
        try { el.releasePointerCapture(activePointerId); } catch {}
        activePointerId = null;
      }
      if (moved) {
        const r = el.getBoundingClientRect();
        savePos(r.left, r.top);
        // Suppress the click that would otherwise fire after a drag
        const suppress = (ev) => { ev.stopPropagation(); ev.preventDefault(); el.removeEventListener('click', suppress, true); };
        el.addEventListener('click', suppress, true);
      }
    }
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    // Re-clamp on window resize so the FAB doesn't end up offscreen.
    window.addEventListener('resize', () => {
      const r = el.getBoundingClientRect();
      if (r.left || r.top) applyPos(r.left, r.top);
      else updateFanDirection();   // still re-evaluate flip on resize
    });

    // Initial flip-direction evaluation for the default (un-dragged)
    // position. Covers the case where the viewport is very short and the
    // default bottom-right anchor still doesn't leave enough headroom for
    // the fan to open upward.
    requestAnimationFrame(() => updateFanDirection());
  }

  // ---- init --------------------------------------------------
  function init() {
    addMascotHub();
    // Mascot hub is draggable by its handle; persist its position.
    requestAnimationFrame(() => {
      makeDraggable(document.getElementById('mqMascotHub'), 'mq.fab.mascot.pos');
    });
    // Migrate any old per-FAB saved positions out of localStorage so we
    // don't keep stale entries around forever. (Best-effort; ignore errors.)
    try {
      ['mq.fab.stop.pos','mq.fab.connect.pos','mq.fab.labs.pos'].forEach(k => localStorage.removeItem(k));
    } catch {}
    // Density chooser used to live as a standalone chip in the header.
    // It now lives inside the Settings (⚙) panel — see settings-panel.js.
    // We just apply the saved density on boot here; buildDensityChooser
    // is no-op because the chip element won't exist.
    let saved = 'standard';
    try { saved = localStorage.getItem(KEY_DENSITY) || 'standard'; } catch {}
    applyDensity(saved);
  }

  window.mqDensity = { apply: applyDensity, current: () => {
    try { return localStorage.getItem(KEY_DENSITY) || 'standard'; } catch { return 'standard'; }
  }};

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
