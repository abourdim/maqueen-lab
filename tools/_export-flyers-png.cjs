/* tools/_export-flyers-png.js
 *
 * Render every workshops/flyer-twin*.html to a PNG.
 *
 * Strategy:
 *   - Open each flyer with Puppeteer (Chromium headless)
 *   - Wait for fonts + images
 *   - Override body so it doesn't shrink/clip the .page
 *   - Screenshot the .page element directly, omitBackground:true
 *     (so anything outside .page is transparent, and .page's own
 *     internal background — parchment, neon grid, etc. — is kept)
 *   - 2x deviceScaleFactor for crisp print PNG
 *
 * Output: workshops/png/<flyer-name>.png
 *
 * Re-runnable. Overwrites existing PNGs.
 */

const fs   = require('fs');
const path = require('path');
// Puppeteer lives in a sibling repo's node_modules — load it explicitly
const puppeteer = require('D:\\work\\dev\\16_workshop\\100_github\\apps\\node_modules\\puppeteer');

const ROOT      = path.resolve(__dirname, '..');
const WORKSHOPS = path.join(ROOT, 'workshops');
const OUT_DIR   = path.join(WORKSHOPS, 'png');
fs.mkdirSync(OUT_DIR, { recursive: true });

const SCALE = 2;          // deviceScaleFactor → ~190dpi PNG
// Buffer viewport so .page (210x297mm = 794x1123 CSS px) never clips
const VIEWPORT_W = 900;
const VIEWPORT_H = 1300;

const OVERRIDE_CSS = `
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
`;

(async () => {
  const flyers = fs.readdirSync(WORKSHOPS)
    .filter(f => /^flyer-twin.*\.html$/.test(f))
    .sort();

  if (flyers.length === 0) {
    console.error('[!] no flyer-twin*.html in', WORKSHOPS);
    process.exit(1);
  }

  console.log(`[i] found ${flyers.length} flyers`);
  console.log(`[i] output: ${OUT_DIR}`);
  console.log(`[i] scale: ${SCALE}x`);
  console.log();

  // Locate a system Chrome — bundled Chromium isn't installed
  const CHROME_CANDIDATES = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  const chromePath = CHROME_CANDIDATES.find(p => fs.existsSync(p));
  if (!chromePath) {
    console.error('[!] no Chrome / Edge found');
    process.exit(1);
  }
  console.log(`[i] browser: ${chromePath}`);

  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  let ok = 0;
  for (const f of flyers) {
    const src = path.join(WORKSHOPS, f);
    const out = path.join(OUT_DIR, f.replace(/\.html$/, '.png'));
    process.stdout.write(`  -> ${f} ... `);

    try {
      const page = await browser.newPage();
      await page.setViewport({
        width:  VIEWPORT_W,
        height: VIEWPORT_H,
        deviceScaleFactor: SCALE,
      });

      const fileUrl = 'file:///' + src.replace(/\\/g, '/');
      await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });

      // Inject CSS override AFTER page loads so it overrides everything
      await page.addStyleTag({ content: OVERRIDE_CSS });

      // Belt-and-suspenders: wait for fonts to be ready
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
        }
      });

      // Small extra wait so any animations land on a stable frame
      await new Promise(r => setTimeout(r, 250));

      // Screenshot the .page element — guaranteed full content, no
      // viewport clipping
      const el = await page.$('.page');
      if (!el) throw new Error('.page element not found');

      await el.screenshot({
        path: out,
        omitBackground: true,
        type: 'png',
      });

      await page.close();
      const kb = (fs.statSync(out).size / 1024) | 0;
      console.log(`OK  (${kb} KB)`);
      ok++;
    } catch (e) {
      console.log(`FAILED: ${e.message}`);
    }
  }

  await browser.close();
  console.log();
  console.log(`[done] ${ok}/${flyers.length} PNGs exported`);
})();
