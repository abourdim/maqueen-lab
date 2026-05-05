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
      + '  <button id="mqFanConnect" type="button" class="mq-fan-btn mq-fan-connect" title="Connect / Disconnect robot">'
      + '    <span class="mq-fab-icon">🔗</span><span class="mq-fab-label">CONNECT</span>'
      + '  </button>'
      + '</div>'
      + '<button id="mqMascot" type="button" title="Robot controls — tap to open" aria-label="Toggle robot controls">'
      + '  <svg viewBox="0 0 80 80" width="56" height="56" aria-hidden="true">'
      + '    <defs>'
      + '      <linearGradient id="mqMascotHeadGrad" x1="0%" y1="0%" x2="0%" y2="100%">'
      + '        <stop offset="0%"  stop-color="#3b82f6"/>'
      + '        <stop offset="100%" stop-color="#1e3a8a"/>'
      + '      </linearGradient>'
      + '    </defs>'
      + '    <!-- antenna -->'
      + '    <line x1="40" y1="14" x2="40" y2="5" stroke="#000" stroke-width="2.5"/>'
      + '    <circle id="mqMascotAntenna" cx="40" cy="4" r="3.5" fill="#ef4444"/>'
      + '    <!-- head — blue gradient matches the rail/header anatomy SVG -->'
      + '    <rect x="6" y="14" width="68" height="48" rx="9" fill="url(#mqMascotHeadGrad)" stroke="#0f1e35" stroke-width="2.5"/>'
      + '    <!-- googly eyes -->'
      + '    <circle cx="28" cy="34" r="11" fill="#fff" stroke="#000" stroke-width="2"/>'
      + '    <circle id="mqMascotPupilL" cx="28" cy="34" r="5" fill="#1e40af"/>'
      + '    <circle cx="31" cy="31" r="1.6" fill="#fff"/>'
      + '    <circle cx="52" cy="34" r="11" fill="#fff" stroke="#000" stroke-width="2"/>'
      + '    <circle id="mqMascotPupilR" cx="52" cy="34" r="5" fill="#1e40af"/>'
      + '    <circle cx="55" cy="31" r="1.6" fill="#fff"/>'
      + '    <!-- blush -->'
      + '    <ellipse cx="18" cy="50" rx="5" ry="3" fill="#f472b6" opacity="0.65"/>'
      + '    <ellipse cx="62" cy="50" rx="5" ry="3" fill="#f472b6" opacity="0.65"/>'
      + '    <!-- wheels under -->'
      + '    <circle cx="22" cy="68" r="6" fill="#0a0a0a" stroke="#000" stroke-width="1.5"/>'
      + '    <circle cx="22" cy="68" r="2.5" fill="#fbbf24"/>'
      + '    <circle cx="58" cy="68" r="6" fill="#0a0a0a" stroke="#000" stroke-width="1.5"/>'
      + '    <circle cx="58" cy="68" r="2.5" fill="#fbbf24"/>'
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

    // ── Smart contextual: BLE state → mascot face + connect button label ──
    function syncBleState() {
      const connected = window.bleScheduler && window.bleScheduler.isConnected && window.bleScheduler.isConnected();
      const connectBtn = document.getElementById('mqFanConnect');
      const pl = document.getElementById('mqMascotPupilL');
      const pr = document.getElementById('mqMascotPupilR');
      const ant = document.getElementById('mqMascotAntenna');
      if (connected) {
        connectBtn.querySelector('.mq-fab-icon').textContent = '🔌';
        connectBtn.querySelector('.mq-fab-label').textContent = 'DISCONNECT';
        connectBtn.classList.add('mq-fan-connected');
        if (pl)  pl.setAttribute('fill', '#22c55e');
        if (pr)  pr.setAttribute('fill', '#22c55e');
        if (ant) ant.setAttribute('fill', '#22c55e');
        hub.classList.add('mq-mascot-online');
      } else {
        connectBtn.querySelector('.mq-fab-icon').textContent = '🔗';
        connectBtn.querySelector('.mq-fab-label').textContent = 'CONNECT';
        connectBtn.classList.remove('mq-fan-connected');
        if (pl)  pl.setAttribute('fill', '#1e40af');
        if (pr)  pr.setAttribute('fill', '#1e40af');
        if (ant) ant.setAttribute('fill', '#ef4444');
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

    function applyPos(x, y) {
      const [cx, cy] = clamp(x, y);
      // Switch from CSS-corner positioning (bottom/right/left) to absolute
      // top/left so the FAB tracks freely. We zero the corner anchors first.
      el.style.left   = cx + 'px';
      el.style.top    = cy + 'px';
      el.style.right  = 'auto';
      el.style.bottom = 'auto';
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
      }
      if (moved) applyPos(elStartX + dx, elStartY + dy);
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      el.style.transition = '';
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
    });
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
