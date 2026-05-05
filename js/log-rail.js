// ============================================================
// log-rail.js — Move the MESSAGE LOG into its own permanent
// right sidebar, structurally independent of the main app.
//
// At init we restructure the DOM:
//
//   <body>                        <body>
//     <div class="app">             <div class="app-shell">
//       ... CONNECT ...      →        <div class="app">
//       ... col-right ...                ... CONNECT (now spans col-right) ...
//         ... LOG CARD ...               ... (no log here anymore)
//       ... tabs ...                     ... tabs ...
//     </div>                          </div>
//                                     <aside id="logRailAside">
//                                       <div class="card log-card">
//                                         ... MESSAGE LOG ...
//                                       </div>
//                                     </aside>
//                                   </div>
//                                 </body>
//
// The shell is a CSS grid (1fr | --log-rail-w). Below 1100 px the
// grid collapses to a single column and the rail is hidden — log
// visibility on tiny screens is sacrificed for content space (the
// raw UART log is rarely useful on a phone anyway).
//
// State persisted in localStorage:
//   maqueen.logRailWidth  integer px, clamped 280..620
// ============================================================

(function () {
  'use strict';

  const WIDTH_KEY    = 'maqueen.logRailWidth';
  const MIN_W        = 280;
  const MAX_W        = 620;
  const DEFAULT_W    = 380;

  function getStoredWidth() {
    let w;
    try { w = +localStorage.getItem(WIDTH_KEY) || 0; } catch { w = 0; }
    if (!w) return DEFAULT_W;
    return Math.max(MIN_W, Math.min(MAX_W, w));
  }
  function applyWidth(w) {
    w = Math.max(MIN_W, Math.min(MAX_W, w));
    document.documentElement.style.setProperty('--log-rail-w', w + 'px');
    try { localStorage.setItem(WIDTH_KEY, String(w)); } catch {}
    return w;
  }

  // Move CONNECT card + maqueen-panel + log-card + anatomy SVG out
  // of their inline parents into a dedicated <aside> rail at the
  // layout level. Order in the rail (top → bottom):
  //   1. Anatomy ROBOT identity     ← what we're talking to
  //   2. CONNECT card                ← how we talk to it
  //   3. maqueen-panel sensors       ← what it's saying back
  //   4. MESSAGE LOG (fills rest)    ← raw wire
  // The robot at the top makes the rail self-introduce: 'meet your
  // robot, here's how to connect, here's the data, here's the wire'.
  // Idempotent — safe to call twice.
  function relocateCard() {
    const card    = document.querySelector('.log-card');
    const connect = document.querySelector('.connection-card');
    const panel   = document.getElementById('maqueen-panel');
    const robot   = document.getElementById('mqAnatomy');
    const app     = document.querySelector('.app');
    if (!card || !app) return null;
    let aside = document.getElementById('logRailAside');
    // Already moved? Done.
    if (aside && aside.contains(card)) return aside;

    // Wrap .app in a shell if not already
    let shell = document.getElementById('appShell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'appShell';
      shell.className = 'app-shell';
      // Put the shell where .app was, then move .app inside.
      app.parentNode.insertBefore(shell, app);
      shell.appendChild(app);
    }

    // Create rail aside if not present
    if (!aside) {
      aside = document.createElement('aside');
      aside.id = 'logRailAside';
      aside.className = 'log-rail';
      shell.appendChild(aside);
    }

    // 🤖 Robot identity card: TITLE + SUBTITLE + ANATOMY + KIT PICKER,
    // all consolidated. The rail's robot card now describes the
    // robot completely — name, what it is, what it looks like
    // (with kit attachment via the existing #mqAnatomyKit overlay),
    // and which kit is active. The main-page header collapses.
    if (robot) {
      const robotWrap = document.createElement('div');
      robotWrap.className = 'rail-robot';
      // Strip inline width on the SVG so CSS governs rail sizing.
      robot.style.width = '';
      robot.style.maxWidth = '';

      // Find the main-page Maqueen tab's title/subtitle block (it's
      // the parent of .card-title inside the Maqueen tab's .card-header).
      const mqPage    = document.querySelector('.tab-page[data-page="maqueen"]');
      const titleEl   = mqPage && mqPage.querySelector('.card .card-header .card-title');
      const titleBlk  = titleEl ? titleEl.parentElement : null;
      const picker    = document.getElementById('mqKitPicker');
      const miniRobot = document.getElementById('mqKitPreview');

      // Stack order: title block → anatomy SVG → kit picker.
      if (titleBlk) robotWrap.appendChild(titleBlk);
      robotWrap.appendChild(robot);
      if (picker) {
        // Wrap the picker so we can label it cleanly in the rail.
        const pickerWrap = document.createElement('div');
        pickerWrap.className = 'rail-robot-kit';
        const pickerLbl = document.createElement('span');
        pickerLbl.className = 'rail-robot-kit-lbl';
        pickerLbl.textContent = 'kit:';
        pickerLbl.setAttribute('data-i18n', 'mq_rail_kit');
        pickerWrap.appendChild(pickerLbl);
        pickerWrap.appendChild(picker);
        robotWrap.appendChild(pickerWrap);
      }

      // The mini-robot preview (#mqKitPreview) is now pure duplication
      // — the rail anatomy SVG already shows the kit attachment via
      // mqAnatomyKit overlay (set by updateAnatomyKit). Drop it.
      if (miniRobot) miniRobot.remove();

      // Hide the main-page Maqueen header entirely. Sub-tab bar rises
      // to the top of the card. (The tab buttons at the top still say
      // 'Maqueen' so the user knows which page they're on.)
      const mqHeader = mqPage && mqPage.querySelector('.card > .card-header');
      if (mqHeader) mqHeader.style.display = 'none';

      aside.appendChild(robotWrap);
    }

    // Order in the rail: CONNECT (top) → maqueen-panel (live sensor
    // strip, sibling) → LOG card (bottom). All three as separate
    // panels, each its own visual block.
    if (connect) {
      // Tag the rail body so CSS knows it has a connect-on-top layout.
      aside.classList.add('has-connect');
      aside.appendChild(connect);
    }
    if (panel) {
      // Tag for the rail-specific compact CSS that rewraps the strip
      // for the narrow column.
      panel.classList.add('in-rail');
      aside.appendChild(panel);
      // Pluck the 'streams: OFF' toggle out of the sensor panel and
      // dock it inside the CONNECT card next to the Firmware button.
      // Streams ON/OFF is a connection-level setting (it controls
      // continuous ACC/TEMP/LIGHT/COMPASS/BTN broadcasts), so it
      // belongs with the link controls, not the sensor readouts.
      const streamsBtn = panel.querySelector('#mq-streams-toggle');
      const fwFooter   = connect && connect.querySelector('.connection-footer');
      if (streamsBtn && fwFooter && !fwFooter.contains(streamsBtn)) {
        // Re-flow the footer as a horizontal pair.
        fwFooter.style.display = 'flex';
        fwFooter.style.gap = '6px';
        fwFooter.style.alignItems = 'stretch';
        const fwBtn = fwFooter.querySelector('button');
        if (fwBtn) fwBtn.style.flex = '1 1 auto';
        // Strip the streams button's full set of inline styles — they
        // were designed for the wide sensor panel and don't match the
        // .secondary look of the Firmware button next to it. Adopt the
        // same .secondary class so paint inherits identically; the
        // yellow accent is re-applied via .mq-streams-in-connect CSS.
        // NOTE: no .small here — user wanted footer buttons matched
        // in SIZE with Connect/Disconnect above.
        streamsBtn.removeAttribute('style');
        streamsBtn.classList.add('secondary', 'mq-streams-in-connect');
        // Equal-width pair, mirroring Connect/Disconnect above —
        // both share the footer row 50/50, same dimensions as the
        // primary buttons. flex:1 1 0 from a zero base ignores the
        // intrinsic content width so the longer 'streams: OFF' label
        // doesn't make that pill wider than 'Firmware'.
        streamsBtn.style.flex = '1 1 0';
        if (fwBtn) fwBtn.style.flex = '1 1 0';
        fwFooter.appendChild(streamsBtn);
      }
    }
    aside.appendChild(card);

    // Move the live BLE connection-status pill (#connectionStatus) out
    // of the CONNECT card and INTO the page header. Reasoning: when
    // the rail is collapsed the CONNECT card is hidden, so the user
    // had no big-text indicator of link state. The header is always
    // visible — even on small screens — so docking the pill there
    // keeps 'connected? disconnected?' answer one glance away.
    // The static placeholder chip (".chip" with hardcoded 'Ready!') is
    // now redundant — hide it and let the real pill take its place.
    const header = document.querySelector('.header');
    const statusPill = document.getElementById('connectionStatus');
    if (header && statusPill && !header.contains(statusPill)) {
      // Tag for header-specific compact styling.
      statusPill.classList.add('in-header');
      // Drop the wrapping .status-row so the pill sits inline-flex
      // alongside the other header chips without inheriting block layout.
      const row = statusPill.parentElement;
      const actions = header.querySelector('.header-actions') || header;
      actions.appendChild(statusPill);
      if (row && row.classList.contains('status-row') && !row.children.length) {
        row.remove();
      }
      // Hide the static 'Ready!' chip; the live pill supersedes it.
      const staticChip = header.querySelector('.chip[role="status"]');
      if (staticChip) staticChip.style.display = 'none';
    }

    return aside;
  }

  // ---- DRAG-TO-RESIZE -----------------------------------------
  // Insert a transparent vertical strip on the LEFT edge of the rail.
  // Pointer drag updates --log-rail-w → CSS grid recomputes the
  // column widths → main app shrinks/grows in real time.
  function initDrag(aside) {
    if (!aside || document.getElementById('logRailHandle')) return;
    const handle = document.createElement('div');
    handle.id = 'logRailHandle';
    handle.className = 'log-rail-handle';
    handle.setAttribute('aria-hidden', 'true');
    handle.title = 'Drag to resize. Double-click to reset width.';
    aside.appendChild(handle);

    let dragging = false;
    let startX   = 0;
    let startW   = 0;
    handle.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX;
      startW = getStoredWidth();
      handle.classList.add('dragging');
      try { handle.setPointerCapture(e.pointerId); } catch {}
      e.preventDefault();
    });
    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      // Handle is on the LEFT edge of the rail. Moving LEFT (negative
      // dx) → wider rail. New width = startW - dx.
      const dx = e.clientX - startX;
      applyWidth(startW - dx);
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('dragging');
      try { handle.releasePointerCapture(e.pointerId); } catch {}
    }
    handle.addEventListener('pointerup',     endDrag);
    handle.addEventListener('pointercancel', endDrag);
    handle.addEventListener('dblclick', () => { applyWidth(DEFAULT_W); });
  }

  // The old per-card 'Pin' button is now meaningless (the rail is
  // permanent). Leave it in the DOM but hide it gracefully so any
  // existing references / event listeners don't break.
  function hidePinButton() {
    const btn = document.getElementById('logPinBtn');
    if (btn) btn.style.display = 'none';
  }

  // ---- COLLAPSE / EXPAND --------------------------------------
  // A small floating button on the rail's left edge that toggles
  // the rail's visibility. Collapsed → rail width 0, main app
  // gains the full viewport width. Button stays visible at the
  // viewport edge so the user can re-expand. Persisted.
  const COLLAPSE_KEY = 'maqueen.railCollapsed';
  function isCollapsedPref() {
    try { return localStorage.getItem(COLLAPSE_KEY) === '1'; } catch { return false; }
  }
  function setCollapsedPref(v) {
    try { localStorage.setItem(COLLAPSE_KEY, v ? '1' : '0'); } catch {}
  }
  function initCollapse() {
    let btn = document.getElementById('logRailCollapseBtn');
    if (btn) return;
    btn = document.createElement('button');
    btn.id = 'logRailCollapseBtn';
    btn.className = 'log-rail-collapse-btn';
    btn.type = 'button';
    // Internal layout: chevron on top, BLE status dot underneath. The
    // dot is the only connection-status surface visible when the rail
    // is collapsed (CONNECT card is hidden), so a green/red pulse here
    // tells the user 'still linked / link dropped' at a glance.
    const chev = document.createElement('span');
    chev.className = 'log-rail-collapse-chev';
    const dot  = document.createElement('span');
    dot.className = 'log-rail-status-dot';
    dot.setAttribute('aria-hidden', 'true');
    btn.appendChild(chev);
    btn.appendChild(dot);
    document.body.appendChild(btn);

    function paint() {
      const collapsed = document.body.classList.contains('rail-collapsed');
      // Rail moved to LEFT side of layout (2026-05-05). Chevron points in
      // the direction the rail will MOVE on click:
      //   expanded   → click collapses → rail slides LEFT off-screen → '‹'
      //   collapsed  → click expands   → rail slides RIGHT into view  → '›'
      // (Was reversed when rail lived on the right.)
      chev.textContent = collapsed ? '›' : '‹';
      const linked = btn.classList.contains('is-connected');
      const linkTxt = linked ? ' • BLE linked' : ' • BLE offline';
      btn.title = (collapsed
        ? 'Expand the left rail (CONNECT, sensors, log)'
        : 'Collapse the left rail to free up width for the main app')
        + linkTxt;
    }

    // Wire the status dot to bleScheduler events. If the scheduler isn't
    // up yet (script-order race), retry a couple of times.
    function wireStatus(tries) {
      const sch = window.bleScheduler;
      if (!sch || typeof sch.on !== 'function') {
        if (tries > 0) setTimeout(() => wireStatus(tries - 1), 200);
        return;
      }
      sch.on('connected', () => {
        btn.classList.add('is-connected');
        btn.classList.remove('is-disconnected');
        paint();
      });
      sch.on('disconnected', () => {
        btn.classList.remove('is-connected');
        btn.classList.add('is-disconnected');
        paint();
      });
    }
    wireStatus(20);

    function toggle() {
      const collapsed = !document.body.classList.contains('rail-collapsed');
      document.body.classList.toggle('rail-collapsed', collapsed);
      setCollapsedPref(collapsed);
      paint();
    }
    btn.addEventListener('click', toggle);

    // Restore persisted state on load.
    if (isCollapsedPref()) {
      document.body.classList.add('rail-collapsed');
    }
    paint();
  }

  function init() {
    const aside = relocateCard();
    if (!aside) return;
    applyWidth(getStoredWidth());
    initDrag(aside);
    hidePinButton();
    initCollapse();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
