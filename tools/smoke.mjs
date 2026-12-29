import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';

const ALLOWED_RE = /^(index\.html|offline\.html|versions\.js|history\/(?:index\.json|v\d{3,}\.html)|LICENSE|download\.js|style\.css|engine\.js|ai\.js|classics\.js|qr\.js|pvp\.js|app\.js|version\.js|locales\.js|site\.js|sitemap\.xml|sw\.js|manifest\.webmanifest|icons\/app-\d+\.png)$/;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

async function checkRemoteUrl(baseUrl) {
  const expected = readFileSync(new URL('../version.js', import.meta.url), 'utf8').match(/RELEASE\s*=\s*'([^']+)'/)?.[1] || '';
  const target = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/';
  const [home, ver, offline] = await Promise.all([
    fetch(target),
    fetch(target + 'version.js'),
    fetch(target + 'offline.html')
  ]);
  const issues = [];
  if (!home.ok) issues.push(`index HTTP ${home.status}`);
  if (!ver.ok) issues.push(`version.js HTTP ${ver.status}`);
  if (!offline.ok) issues.push(`offline.html HTTP ${offline.status}`);
  const verText = ver.ok ? await ver.text() : '';
  if (expected && !verText.includes(expected)) issues.push(`version mismatch: expected ${expected}`);
  if (issues.length) {
    console.error('FAIL pages-smoke:', issues.join('; '));
    process.exit(1);
  }
  console.log(`PASS pages-smoke: ${target} (${expected || 'ok'}, index/version/offline 200)`);
}

async function runBrowserSmoke() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    console.error('FAIL smoke: playwright not installed. Run inside GitHub Actions or install playwright.');
    process.exit(1);
  }

  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    const file = path === '/' ? 'index.html' : path.slice(1);
    if (ALLOWED_RE.test(file)) {
      try {
        const data = await readFile(new URL('../' + file, import.meta.url));
        res.writeHead(200, { 'Content-Type': types[extname(file)] || 'text/plain; charset=utf-8' });
        res.end(data);
        return;
      } catch { /* fallthrough 404 */ }
    }
    res.writeHead(404).end();
  });

  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/`;
  const browser = await playwright.chromium.launch();
  const failures = [];
  const viewports = [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'mobile', width: 390, height: 844 }
  ];

  try {
    for (const vp of viewports) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      page.on('console', msg => { if (msg.type() === 'error') failures.push(`[${vp.name}] console.error: ${msg.text()}`); });
      page.on('pageerror', err => failures.push(`[${vp.name}] pageerror: ${err.message}`));
      page.on('response', res => { if (res.status() >= 400) failures.push(`[${vp.name}] HTTP ${res.status()}: ${res.url()}`); });
      await page.goto(url + '?lang=en', { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      if (overflow) failures.push(`[${vp.name}] horizontal overflow detected`);
      const boardVisible = await page.locator('#boardSvg').isVisible();
      if (!boardVisible) failures.push(`[${vp.name}] #boardSvg not visible`);

      if (vp.name === 'desktop') {
        // R106 (5): Default level is Lv.2 and persists user choice across reload
        const initLv = await page.locator('#levelSelect').inputValue();
        if (initLv !== '2') failures.push(`[desktop] expected default level '2', got '${initLv}'`);
        await page.locator('#levelSelect').selectOption('4');
        await page.reload({ waitUntil: 'networkidle' });
        const savedLv = await page.locator('#levelSelect').inputValue();
        if (savedLv !== '4') failures.push(`[desktop] expected persisted level '4', got '${savedLv}'`);

        // R106 (3): Go move count format in #statusMeta
        const metaEn = await page.locator('#statusMeta').textContent();
        if (!/^Move 0$/.test((metaEn || '').trim())) failures.push(`[desktop] expected 'Move 0' in statusMeta, got '${metaEn}'`);
        await page.click('#help');
        await page.locator('#language').selectOption('zh-TW');
        const metaTw = await page.locator('#statusMeta').textContent();
        if (!/^0 手$/.test((metaTw || '').trim())) failures.push(`[desktop] expected '0 手' in statusMeta, got '${metaTw}'`);
        await page.locator('#language').selectOption('en');
        await page.click('#close');

        // R106 (1): Study Guess Mode anti-spoiler + 2-stage hints + non-inflated pure hit rate
        await page.locator('#menuBtn').click();
        await page.locator('#studyLibraryBtn').click();
        await page.locator('#studyCats button').nth(3).click(); // Tsumego
        await page.locator('#studyList button').first().click();
        await page.locator('#studyEvalBtn').click();
        await page.waitForTimeout(350);
        await page.locator('#studyGuessBtn').click();

        const evalDisabledInGuess = await page.locator('#studyEvalBtn').isDisabled();
        const evalPressedInGuess = await page.locator('#studyEvalBtn').getAttribute('aria-pressed');
        const hintVisible = await page.locator('#studyHintBtn').isVisible();
        if (!evalDisabledInGuess || evalPressedInGuess !== 'false') failures.push('[desktop] eval button must be paused & locked in guess mode');
        if (!hintVisible) failures.push('[desktop] #studyHintBtn must be visible in guess mode');

        // Click Hint 1 (zone) and Hint 2 (exact spot)
        await page.locator('#studyHintBtn').click();
        const zoneRectCount = await page.locator('#boardSvg rect[stroke-dasharray="6 4"]').count();
        if (zoneRectCount !== 1) failures.push(`[desktop] expected 1 zone hint rect, got ${zoneRectCount}`);
        await page.locator('#studyHintBtn').click();
        const exactRingCount = await page.locator('#boardSvg circle[stroke="#b07a10"]').count();
        if (exactRingCount !== 1) failures.push(`[desktop] expected 1 exact hint ring, got ${exactRingCount}`);

        // Click expected move B8 on SVG board (col B=1, row 8 => y index 1 => x=42+47=89, y=42+47=89)
        const box = await page.locator('#boardSvg').boundingBox();
        await page.mouse.click(box.x + box.width * (89 / 460), box.y + box.height * (89 / 460));
        await page.waitForTimeout(50);
        const statusTxt = (await page.locator('#studyStatus').textContent()) || '';
        if (!statusTxt.includes('0/1') || !statusTxt.includes('2')) {
          failures.push(`[desktop] expected pure hits 0/1 and 2 hints, got '${statusTxt}'`);
        }

        // Exit Guess Mode restores eval automatically
        await page.locator('#studyGuessBtn').click();
        const evalRestored = await page.locator('#studyEvalBtn').getAttribute('aria-pressed');
        const evalUnlocked = !(await page.locator('#studyEvalBtn').isDisabled());
        if (evalRestored !== 'true' || !evalUnlocked) {
          failures.push(`[desktop] expected eval restored & unlocked on exit guess mode (pressed=${evalRestored}, unlocked=${evalUnlocked})`);
        }
      }
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length) {
    console.error(`FAIL smoke (${failures.length} issues):\n` + failures.join('\n'));
    process.exit(1);
  }
  console.log('PASS smoke: desktop(1280x800) + mobile(390x844), 0 console/pageerror, 0 HTTP>=400, 0 overflow');
}

const urlFlag = process.argv.indexOf('--url');
if (urlFlag !== -1 && process.argv[urlFlag + 1]) {
  await checkRemoteUrl(process.argv[urlFlag + 1]);
} else {
  await runBrowserSmoke();
}
