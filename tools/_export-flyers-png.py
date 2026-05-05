#!/usr/bin/env python3
"""
Export every workshops/flyer-twin-v*.html as a PNG with NO surrounding
backdrop — just the .page rectangle (210x297mm A4) on a transparent canvas.

How it works:
  1. Discover all flyer-twin-v*.html files
  2. For each, copy to a tmp HTML with a small <style> override appended:
        body { background: transparent !important; padding: 0 !important;
               margin: 0 !important; min-height: 0 !important; }
        .page { box-shadow: none !important; margin: 0 !important; }
  3. Run Chrome / Edge headless with --default-background-color=00000000
     and --window-size sized to A4 at 2x DPI for crisp print output
  4. Save to workshops/png/<flyer-name>.png

Re-runnable. Overwrites existing PNGs.
"""

from __future__ import annotations
import subprocess
import sys
import shutil
from pathlib import Path
import tempfile

# ── Paths ──────────────────────────────────────────────────────────
ROOT = Path(__file__).resolve().parent.parent
WORKSHOPS = ROOT / "workshops"
OUT_DIR = WORKSHOPS / "png"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# ── Find Chrome or Edge ─────────────────────────────────────────────
CANDIDATES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]
BROWSER = next((p for p in CANDIDATES if Path(p).exists()), None)
if not BROWSER:
    sys.exit("[!] no Chrome / Edge found in standard install paths")
print(f"[i] using browser: {BROWSER}")

# ── A4 viewport ─────────────────────────────────────────────────────
# A4 = 210x297mm. At 96 dpi = 794 x 1123 CSS pixels.
# We render at 2x device scale for ~190dpi crisp PNG → 1588 x 2246
A4_W = 794
A4_H = 1123
SCALE = 2

# CSS override appended to each flyer for clean export
OVERRIDE_CSS = """
<style id="export-override">
  html, body {
    background: transparent !important;
    background-color: transparent !important;
    background-image: none !important;
    padding: 0 !important;
    margin: 0 !important;
    min-height: 0 !important;
    display: block !important;
  }
  .page {
    box-shadow: none !important;
    margin: 0 !important;
  }
</style>
"""

def inject_override(src: Path) -> str:
    """Return HTML source with the export override appended in <head>."""
    txt = src.read_text(encoding="utf-8")
    if "</head>" in txt:
        return txt.replace("</head>", OVERRIDE_CSS + "</head>", 1)
    # fallback: stick it at the start
    return OVERRIDE_CSS + txt


def render_one(src: Path) -> Path:
    """Render one flyer HTML to PNG. Returns the output PNG path."""
    out = OUT_DIR / (src.stem + ".png")
    html = inject_override(src)

    # Write tmp html next to source so relative img src=../assets/... resolves
    with tempfile.NamedTemporaryFile(
        mode="w", encoding="utf-8", suffix=".html",
        dir=str(src.parent), delete=False,
    ) as tf:
        tf.write(html)
        tmp_path = Path(tf.name)

    try:
        cmd = [
            BROWSER,
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--no-sandbox",
            "--default-background-color=00000000",
            f"--force-device-scale-factor={SCALE}",
            f"--window-size={A4_W},{A4_H}",
            "--virtual-time-budget=4000",  # let webfonts + animations settle
            f"--screenshot={out}",
            tmp_path.as_uri(),
        ]
        result = subprocess.run(
            cmd, capture_output=True, text=True, timeout=60,
        )
        if result.returncode != 0:
            print(f"  [!] {src.name} failed: {result.stderr.strip()[:200]}")
            return None
    finally:
        try:
            tmp_path.unlink()
        except OSError:
            pass

    if not out.exists():
        print(f"  [!] {src.name} produced no file")
        return None
    return out


def main():
    flyers = sorted(WORKSHOPS.glob("flyer-twin-v*.html"))
    if not flyers:
        sys.exit(f"[!] no flyer-twin-v*.html found in {WORKSHOPS}")
    print(f"[i] found {len(flyers)} flyers")
    print(f"[i] output dir: {OUT_DIR}")
    print(f"[i] viewport: {A4_W}x{A4_H} CSS px, scale {SCALE}x  "
          f"-> {A4_W*SCALE}x{A4_H*SCALE} PNG")
    print()

    ok = 0
    for f in flyers:
        print(f"  -> {f.name}", end=" ... ", flush=True)
        out = render_one(f)
        if out:
            kb = out.stat().st_size // 1024
            print(f"OK  ({kb} KB)")
            ok += 1
        else:
            print("FAILED")

    print()
    print(f"[done] {ok}/{len(flyers)} PNGs exported to {OUT_DIR}")


if __name__ == "__main__":
    main()
