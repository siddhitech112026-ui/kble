import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const OUT_DIR = path.resolve('out');
const SCREENSHOT_DIR = '/home/koushiknayakau/.gemini/antigravity/brain/3bc7ae17-fdcc-46e7-a6e8-ae652dd30143/scratch/kbl_verify';
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
    let filePath = path.join(OUT_DIR, cleanUrl === '/' ? 'index.html' : cleanUrl);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      if (fs.existsSync(`${filePath}.html`)) filePath = `${filePath}.html`;
      else if (fs.existsSync(path.join(filePath, 'index.html'))) filePath = path.join(filePath, 'index.html');
      else filePath = path.join(OUT_DIR, '404.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(filePath.endsWith('404.html') && cleanUrl !== '/404' ? 404 : 200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
    });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

const { server, baseUrl } = await startStaticServer();
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--no-proxy-server'],
});

const summary = { checks: [], consoleErrors: [], failedAssets: [] };

try {
  // 1. Desktop 1440x900 Full Verification
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') summary.consoleErrors.push(msg.text());
  });
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('favicon.ico')) {
      summary.failedAssets.push({ url: res.url(), status: res.status() });
    }
  });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600); // Allow BrandIntro (1.35s) + Hero timeline to finish

  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'desktop-home-hero.png') });

  // Verify fonts loaded & no overflow & hero typography
  const heroMetrics = await page.evaluate(async () => {
    await document.fonts.ready;
    const loadedFonts = [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family))];
    const h1 = document.querySelector('h1');
    const h1Cs = getComputedStyle(h1);
    const introRemaining = !!document.querySelector('[role="presentation"]');
    return {
      loadedFonts,
      h1Font: h1Cs.fontFamily,
      h1Size: parseFloat(h1Cs.fontSize),
      h1Opacity: parseFloat(h1Cs.opacity),
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      introRemaining,
      sessionFlag: sessionStorage.getItem('kbl_brand_intro_played_v1'),
    };
  });

  assert.equal(heroMetrics.introRemaining, false, 'BrandIntro should complete and unmount');
  assert.equal(heroMetrics.sessionFlag, '1', 'BrandIntro session flag should be set');
  assert.ok(heroMetrics.h1Size >= 76 && heroMetrics.h1Size <= 120, `Desktop H1 size ${heroMetrics.h1Size}px should be within 76-120px`);
  assert.equal(heroMetrics.h1Opacity, 1, 'Hero H1 should be fully visible');
  assert.equal(heroMetrics.scrollWidth, heroMetrics.innerWidth, 'Zero horizontal overflow on desktop');
  summary.checks.push({ name: 'desktop_hero_and_fonts', ok: true, data: heroMetrics });

  // Refresh page -> verify BrandIntro does NOT replay
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
  const introOnReload = await page.evaluate(() => !!document.querySelector('[role="presentation"]'));
  assert.equal(introOnReload, false, 'BrandIntro must not replay on refresh in same session');
  summary.checks.push({ name: 'brand_intro_once_per_session', ok: true });

  // Scroll verification: header shrinks, ScrollStory updates, Process + Footer visible
  await page.evaluate(() => window.scrollTo(0, 2200));
  await page.waitForTimeout(500);
  const headerScrolledHeight = await page.evaluate(() => Math.round(document.querySelector('header').getBoundingClientRect().height));
  assert.equal(headerScrolledHeight, 72, 'Scrolled header should shrink to 72px');

  await page.locator('#kbl-showroom').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'desktop-showroom.png') });

  // Rapid tab switching in ServiceShowroom
  const tabs = page.locator('#kbl-showroom [role="tab"]');
  for (let i = 0; i < 6; i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(600);
  const showroomState = await page.evaluate(() => {
    const panel = document.querySelector('#kbl-showroom-panel');
    const h3 = panel.querySelector('h3');
    const img = panel.querySelector('img');
    return {
      heading: h3?.textContent,
      h3Opacity: getComputedStyle(h3).opacity,
      imgComplete: img?.complete && img?.naturalWidth > 0,
      clipPath: getComputedStyle(panel.firstElementChild).clipPath,
    };
  });
  assert.ok(showroomState.heading?.includes('convenient'), 'Rapid tab click should settle cleanly on Travel tab');
  assert.equal(showroomState.h3Opacity, '1', 'Showroom heading should remain opacity 1 after rapid switch');
  assert.equal(showroomState.imgComplete, true, 'Showroom image must load properly');
  summary.checks.push({ name: 'showroom_rapid_tabs', ok: true, data: showroomState });

  // Scroll to bottom / FAQ / Footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight - 900));
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'desktop-footer.png') });

  // FAQ interaction
  const secondFaq = page.locator('button[aria-controls="kbl-faq-panel-1"]');
  await secondFaq.scrollIntoViewIfNeeded();
  await secondFaq.click();
  await page.waitForTimeout(350);
  assert.equal(await secondFaq.getAttribute('aria-expanded'), 'true', 'FAQ item should expand on click');
  summary.checks.push({ name: 'faq_accordion', ok: true });

  // Dynamic Island expand/collapse + Service Page Navigation + Back/Forward
  const islandBtn = page.locator('aside button').first();
  await islandBtn.click();
  await page.waitForTimeout(300);
  assert.ok(await page.locator('aside a[href^="tel:"]').count() === 3, 'Dynamic Island should show 3 phone numbers');
  await page.locator('aside button[aria-label*="Close"]').click();
  await page.waitForTimeout(250);
  summary.checks.push({ name: 'dynamic_island', ok: true });

  // Navigate to Property service page -> verify Dynamic Island preselects Property enquiry
  await page.locator('header a[href="/services"]').first().hover();
  await page.waitForTimeout(250);
  await page.locator('a[href="/services/real-estate-property"]').first().click();
  await page.waitForTimeout(950);
  assert.ok(page.url().includes('/services/real-estate-property'), 'Should navigate to Property service page');

  await page.locator('aside button').first().click();
  await page.waitForTimeout(300);
  const islandEnquiryHref = await page.locator('aside a[href*="/enquiry"]').getAttribute('href');
  assert.ok(islandEnquiryHref?.includes('service=real-estate-property'), 'Dynamic Island should preselect active service');

  // Navigate to Enquiry via Island and test Zod validation + local submission
  await page.locator('aside a[href*="/enquiry"]').click();
  await page.waitForTimeout(950);
  assert.ok(page.url().includes('/enquiry'), 'Should navigate to Enquiry page');

  await page.locator('form button[type="submit"]').click();
  await page.waitForTimeout(200);
  assert.ok((await page.locator('[role="alert"]').count()) >= 3, 'Zod should render validation alerts on empty submit');

  await page.fill('#kbl-name', 'Test Visitor');
  await page.fill('#kbl-mobile', '9876543210');
  await page.fill('#kbl-requirement', 'Looking to discuss a residential plot requirement.');
  await page.check('form input[type="checkbox"]');
  await page.locator('form button[type="submit"]').click();
  await page.waitForTimeout(250);
  const statusText = await page.locator('[role="status"]').innerText();
  assert.ok(statusText.includes('No information has been sent to the enterprise'), 'Local demo notice must appear');
  const localKeys = await page.evaluate(() => Object.keys(localStorage));
  assert.equal(localKeys.length, 0, 'Must not persist personal details in localStorage');
  summary.checks.push({ name: 'enquiry_validation_and_local_prep', ok: true });

  // Browser Back and Forward navigation
  await page.goBack();
  await page.waitForTimeout(500);
  assert.ok(page.url().includes('/services/real-estate-property'), 'Browser Back should return to Property service page');
  await page.goForward();
  await page.waitForTimeout(500);
  assert.ok(page.url().includes('/enquiry'), 'Browser Forward should return to Enquiry page');
  summary.checks.push({ name: 'browser_back_forward', ok: true });

  // Language switch EN -> KN preserving route
  await page.goBack();
  await page.waitForTimeout(450);
  await page.locator('header a[href^="/kn"]').first().click();
  await page.waitForTimeout(950);
  assert.ok(page.url().includes('/kn/services/real-estate-property'), 'Language switch should preserve active route');
  const knCheck = await page.evaluate(async () => {
    await document.fonts.ready;
    const h1 = document.querySelector('h1');
    const cs = getComputedStyle(h1);
    return {
      lang: document.documentElement.lang,
      letterSpacing: cs.letterSpacing,
      fontFamily: cs.fontFamily,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    };
  });
  assert.equal(knCheck.lang, 'kn', 'HTML lang should update to kn');
  assert.ok(
    knCheck.letterSpacing === 'normal' || knCheck.letterSpacing === '0px',
    `Kannada headings must not have negative letter-spacing (got ${knCheck.letterSpacing})`
  );
  assert.equal(knCheck.scrollWidth, knCheck.innerWidth, 'Zero horizontal overflow on Kannada page');
  summary.checks.push({ name: 'kannada_localization_and_shaping', ok: true, data: knCheck });

  await ctx.close();

  // 2. Responsive Overflow & Typography Check across 320, 375, 390, 768, 1024, 1920
  for (const vp of [
    { width: 320, height: 568 },
    { width: 375, height: 812 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
    { width: 1920, height: 1080 },
  ]) {
    const rCtx = await browser.newContext({ viewport: vp });
    const rPage = await rCtx.newPage();
    await rPage.addInitScript(() => sessionStorage.setItem('kbl_brand_intro_played_v1', '1'));
    await rPage.goto(baseUrl, { waitUntil: 'networkidle' });
    await rPage.waitForTimeout(600);
    const metrics = await rPage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      h1Size: parseFloat(getComputedStyle(document.querySelector('h1')).fontSize),
    }));
    assert.equal(metrics.scrollWidth, metrics.innerWidth, `Zero overflow at ${vp.width}px`);
    if (vp.width === 390) {
      assert.ok(metrics.h1Size >= 42 && metrics.h1Size <= 56, `Mobile 390px H1 ${metrics.h1Size}px should be 42-56px`);
      await rPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile-390-hero.png') });
      // Test mobile drawer
      await rPage.locator('header button[aria-controls="kbl-mobile-drawer"]').click();
      await rPage.waitForTimeout(300);
      assert.equal(await rPage.locator('#kbl-mobile-drawer').isVisible(), true, 'Mobile drawer should open');
      await rPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'mobile-390-drawer.png') });
    }
    if (vp.width === 768) {
      await rPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'tablet-768-hero.png') });
    }
    await rCtx.close();
  }
  summary.checks.push({ name: 'responsive_viewports_320_to_1920', ok: true });

  // 3. Reduced-motion verification
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(baseUrl, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(100);
  const rmState = await rmPage.evaluate(() => ({
    introPresent: !!document.querySelector('[role="presentation"]'),
    h1Opacity: getComputedStyle(document.querySelector('h1')).opacity,
  }));
  assert.equal(rmState.introPresent, false, 'BrandIntro must not block under reduced motion');
  assert.equal(rmState.h1Opacity, '1', 'Hero H1 must render immediately under reduced motion');
  await rmCtx.close();
  summary.checks.push({ name: 'reduced_motion_fallback', ok: true });

  assert.equal(summary.consoleErrors.length, 0, `Unexpected console errors: ${summary.consoleErrors.join('; ')}`);
  assert.equal(summary.failedAssets.length, 0, `Failed asset requests: ${JSON.stringify(summary.failedAssets)}`);

  console.log(JSON.stringify(summary, null, 2));
} finally {
  await browser.close();
  server.close();
}
