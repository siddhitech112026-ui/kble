import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from '@playwright/test';

const OUT_DIR = path.resolve('out');
const SCREENSHOT_DIR = 'test-results/regal';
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

function resolveChromeExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const pwPath = chromium.executablePath();
  if (pwPath && fs.existsSync(pwPath)) {
    return undefined;
  }
  for (const candidate of [
    '/opt/google/chrome/chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ]) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl =
      decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/\/$/, '') || '/';
    let filePath = path.join(OUT_DIR, cleanUrl === '/' ? 'index.html' : cleanUrl);
    if (!filePath.startsWith(OUT_DIR + path.sep)) {
      res.writeHead(400);
      res.end();
      return;
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      if (fs.existsSync(`${filePath}.html`)) filePath = `${filePath}.html`;
      else if (fs.existsSync(path.join(filePath, 'index.html')))
        filePath = path.join(filePath, 'index.html');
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
const executablePath = resolveChromeExecutable();
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--no-proxy-server'],
});

const DEVICE_MATRIX = [
  { name: '320x568', width: 320, height: 568, touch: true, mobile: true, dpr: 2 },
  { name: '360x640', width: 360, height: 640, touch: true, mobile: true, dpr: 2 },
  { name: '375x667', width: 375, height: 667, touch: true, mobile: true, dpr: 2 },
  { name: '390x844', width: 390, height: 844, touch: true, mobile: true, dpr: 3 },
  { name: '412x915', width: 412, height: 915, touch: true, mobile: true, dpr: 2.6 },
  { name: '430x932', width: 430, height: 932, touch: true, mobile: true, dpr: 3 },
  { name: '600x960', width: 600, height: 960, touch: true, mobile: true, dpr: 2 },
  { name: '768x1024', width: 768, height: 1024, touch: true, mobile: false, dpr: 2 },
  { name: '820x1180', width: 820, height: 1180, touch: true, mobile: false, dpr: 2 },
  { name: '834x1194', width: 834, height: 1194, touch: true, mobile: false, dpr: 2 },
  { name: '1024x768', width: 1024, height: 768, touch: true, mobile: false, dpr: 2 },
  { name: '1024x1366', width: 1024, height: 1366, touch: true, mobile: false, dpr: 2 },
  { name: '1180x820', width: 1180, height: 820, touch: true, mobile: false, dpr: 2 },
  { name: '1280x800', width: 1280, height: 800, touch: false, mobile: false, dpr: 1 },
  { name: '1440x900', width: 1440, height: 900, touch: false, mobile: false, dpr: 1 },
  { name: '1920x1080', width: 1920, height: 1080, touch: false, mobile: false, dpr: 1 },
];

const report = {
  routes: [],
  screens: [],
  frames: [],
  mobileFrames: [],
  errors: [],
  a11y: [],
  perf: [],
  browsers: { chromium: true, firefox: false, webkit: false },
  motionChecks: {},
};

const check = (value, ...why) => {
  if (!value) report.errors.push(why.join(' '));
};
const shot = (p, name) =>
  p.screenshot({ path: path.join(SCREENSHOT_DIR, name + '.jpg'), quality: 88 });
const home = (l) => (l === 'kn' ? '/kn' : '');
const services = [
  'real-estate-property',
  'registration-documentation',
  'construction-planning',
  'financial-assistance',
  'automobile-rto',
  'tours-travels',
];

async function page(width = 1440, height = 900, touch = false, isMobile = false, dpr = 1) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    hasTouch: touch,
    isMobile,
    deviceScaleFactor: dpr,
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(6500);
  await p.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) window.__lcp = Math.max(window.__lcp, e.startTime);
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {
      // ignore
    }
  });
  p.on('pageerror', (e) => check(false, p.url(), e.message.slice(0, 180)));
  p.on('console', (m) => {
    if (m.type() === 'error') check(false, p.url(), m.text().slice(0, 180));
  });
  p.on('response', (r) => {
    if (r.status() >= 400) check(false, r.status(), r.url());
  });
  return { p, close: () => ctx.close() };
}

async function go(p, url) {
  await p.goto(baseUrl + url);
  await p.evaluate(() => document.fonts.ready);
  await p.locator('h1').first().waitFor();
}

async function audit(p, name) {
  await p.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  const issues = await p.evaluate(async () =>
    (
      await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] },
      })
    ).violations.map((v) => [
      v.id,
      v.nodes.length,
      v.nodes.slice(0, 10).map((n) => [n.target, n.failureSummary]),
    ]),
  );
  report.a11y.push({ name, issues });
}

async function bounds(p, name) {
  const errors = await p.evaluate(() => {
    const wrong = [];
    if (document.documentElement.scrollWidth > innerWidth)
      wrong.push('page ' + document.documentElement.scrollWidth + ' > ' + innerWidth);
    const boxes = [...document.querySelectorAll('.capsule')]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width);
    if (
      boxes.some((r, i) => r.left < 0 || r.right > innerWidth || (i && r.left < boxes[i - 1].right))
    )
      wrong.push('islands');
    for (const target of document.querySelectorAll(
      '.scene,.portal,.photo,.preview img,.showroom,.panels img,.sticky-stage,.journey img,.division,.division-surface,.audience-card,.serve-item,.note,.kbl-inner-hero-dark',
    )) {
      const style = getComputedStyle(target);
      if (
        target.matches('.photo,.sticky-stage,.portal,.scene') &&
        style.borderTopLeftRadius !== style.borderBottomLeftRadius
      )
        wrong.push('unequal photo corners ' + target.className);
      if (
        style.borderTopLeftRadius !== style.borderTopRightRadius ||
        style.borderBottomLeftRadius !== style.borderBottomRightRadius
      )
        wrong.push('uneven corners ' + target.className);
    }
    const divisions = Array.from(document.querySelectorAll('.division'));
    if (divisions.some((el) => Math.abs(el.offsetWidth - divisions[0].offsetWidth) > 1))
      wrong.push('unequal division widths');
    if (boxes.length === 3 && Math.abs(boxes[1].left + boxes[1].right - innerWidth) > 3)
      wrong.push('off-centre navigation');
    const photo = document.querySelector('.portal')?.getBoundingClientRect();
    const copy = document.querySelector('.hero-copy')?.getBoundingClientRect();
    if (innerWidth >= 900 && photo && copy && Math.abs(photo.right + copy.left - innerWidth) > 6)
      wrong.push('unequal hero margins');
    for (const el of document.querySelectorAll('button,a,h1,h2,h3,input,textarea,select')) {
      if (!el.offsetWidth || el.closest('[inert],[role=tablist]')) continue;
      const r = el.getBoundingClientRect();
      if (
        r.left < -1 ||
        r.right > innerWidth + 1 ||
        (el.scrollWidth > el.clientWidth + 2 && el.clientWidth && el.matches('button,a,h1,h2,h3'))
      )
        wrong.push(el.outerHTML.slice(0, 95));
    }
    return wrong;
  });
  check(!errors.length, name, JSON.stringify(errors.slice(0, 3)));
}

async function labels(p) {
  const labelLocators = p.locator(
    '.nav-row>:visible,.hero-actions a,.actions .primary:visible,.assist button',
  );
  async function inspect(el) {
    const error = await el.evaluate((el) => {
      const texts = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const box = el.getBoundingClientRect();
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent.trim()) continue;
        texts.push(node.textContent);
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of range.getClientRects())
          if (
            !r.height ||
            r.top < box.top - 1 ||
            r.bottom > box.bottom + 1 ||
            r.left < box.left - 1 ||
            r.right > box.right + 1
          )
            return 'clipped ' + node.textContent;
      }
      if (texts.length !== 1 || el.querySelector('.kbl-roll'))
        return 'copies ' + el.outerHTML.slice(0, 100);
      if (el.matches('.kbl-btn-primary,.kbl-btn-secondary,.kbl-btn-outline')) {
        const s = getComputedStyle(el);
        if (s.position !== 'relative' || s.overflow !== 'hidden') {
          return 'uncontained-fill ' + el.outerHTML.slice(0, 100);
        }
      }
    });
    check(!error, p.url(), error);
  }
  for (const el of await labelLocators.all()) {
    await inspect(el);
    await el.hover();
    await inspect(el);
    await p.mouse.move(1, 1);
    await el.focus();
    await inspect(el);
    await el.blur();
    await inspect(el);
  }
}

async function matrix(l) {
  for (const dev of DEVICE_MATRIX) {
    const { p, close } = await page(dev.width, dev.height, dev.touch, dev.mobile, dev.dpr);
    await go(p, home(l) || '/');
    await p.waitForTimeout(900);

    // Check fresh-load metrics on representative mobile, tablet, and desktop devices
    if (dev.name === '320x568' || dev.name === '390x844' || dev.name === '768x1024' || dev.name === '1024x768' || dev.name === '1440x900') {
      const perf = await p.evaluate(() => ({
        lcpMs: Math.round(window.__lcp || 0),
        cls: Number((window.__cls || 0).toFixed(4)),
        h1Count: document.querySelectorAll('h1').length,
        heroImgReqs: performance
          .getEntriesByType('resource')
          .filter((e) => e.name.includes('/images/'))
          .map((e) => e.name.split('/').pop()),
      }));
      report.perf.push({ locale: l, device: dev.name, ...perf });
      check(perf.h1Count === 1, l, dev.name, 'exactly one h1', perf.h1Count);
      check(perf.cls <= 0.1, l, dev.name, 'cls <= 0.1', perf.cls);
      check(perf.lcpMs <= 2500, l, dev.name, 'lcp <= 2500ms', perf.lcpMs);
      check(perf.heroImgReqs.length <= 2, l, dev.name, 'selective hero waterfall <= 2', perf.heroImgReqs.length);
    }

    await bounds(p, l + ':' + dev.name);

    // Verify adaptive navigation tier
    if (dev.width >= 600 && dev.width < 1024) {
      check(
        await p.locator('.actions .primary').isVisible(),
        l,
        dev.name,
        'portrait tablet shows Enquiry CTA in top bar',
      );
    }
    if (dev.width >= 1024 && l === 'en') {
      check(
        (await p.locator('.mast').getAttribute('data-compact-nav')) === 'false',
        l,
        dev.name,
        'compact Split Island fits at 1024px+',
      );
    }

    if (dev.name === '390x844' || dev.name === '768x1024' || dev.name === '1024x768' || dev.name === '1440x900') {
      await shot(p, 'after-' + l + '-' + dev.name);
      await audit(p, l + '-' + dev.name);
    }
    if (dev.name === '1440x900' || dev.name === '390x844') {
      await labels(p);
    }
    report.screens.push(l + ':' + dev.name);
    await close();
  }
}

async function routes() {
  const urls = fs
    .readdirSync(OUT_DIR, { recursive: true })
    .filter((f) => f.endsWith('.html') && !f.startsWith('_'))
    .map((f) => '/' + f.replace(/\.html$/, '').replace(/^index$/, ''));
  await Promise.all(
    [0, 1, 2].map(async (start) => {
      const { p, close } = await page();
      await p.emulateMedia({ reducedMotion: 'reduce' });
      for (let i = start; i < urls.length; i += 3) {
        const url = urls[i];
        await go(p, url);
        const lang = url.startsWith('/kn') ? 'kn' : 'en';
        check((await p.locator('html').getAttribute('lang')) === lang, url, 'lang');
        const links = await p
          .locator('a[href^="/"]')
          .evaluateAll((es) => es.map((e) => e.pathname));
        for (const link of links) check(urls.includes(link), url, link);
        if (!/privacy|enquiry|404/.test(url))
          check((await p.locator('.nav-row [aria-current]').count()) === 1, url, 'active');
        await bounds(p, url);
        if (!url.startsWith('/en/')) {
          for (const width of [320, 390, 768, 1024, 1440]) {
            await p.setViewportSize({ width, height: width < 500 ? 667 : 900 });
            await bounds(p, url + ':' + width);
          }
          await p.setViewportSize({ width: 1440, height: 900 });
        }
        report.routes.push(url);
      }
      await close();
    }),
  );
}

async function geometry(p, l, isMobile = false) {
  const btn = p.locator('.assist button');
  await btn.focus();
  await p.evaluate(() => {
    const shell = document.querySelector('.assist-shell'),
      logo = shell.querySelector('img');
    window.samples = [];
    window.record = true;
    function sample() {
      const r = shell.getBoundingClientRect(),
        s = getComputedStyle(shell),
        b = logo.getBoundingClientRect();
      window.samples.push([
        Math.round(r.width),
        Math.round(r.height),
        Math.round(r.bottom),
        Math.round(r.right),
        Math.round(r.left),
        parseFloat(s.borderRadius),
        shell === document.querySelector('.assist-shell') &&
          b.width === 35 &&
          b.height === 35 &&
          s.backgroundColor === 'rgb(16, 24, 39)' &&
          b.top >= r.top &&
          b.bottom <= r.bottom &&
          r.left >= 0 &&
          r.right <= window.innerWidth &&
          r.bottom <= window.innerHeight,
      ]);
      if (window.record) requestAnimationFrame(sample);
    }
    sample();
  });
  await p.keyboard.press('Enter');
  await p.waitForTimeout(720);
  await shot(p, (isMobile ? 'mobile-assist-' : 'assist-') + l);
  await bounds(p, l + (isMobile ? ' mobile assist' : ' assist'));
  await audit(p, l + (isMobile ? ' mobile assist' : ' assist'));
  check(
    await p
      .locator('#help-actions')
      .evaluate((e) => e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth + 1),
    'assist clipping',
  );
  await p.keyboard.press('Escape');
  await p.waitForTimeout(720);
  const frames = await p.evaluate(() => {
    window.record = false;
    return window.samples;
  });
  (isMobile ? report.mobileFrames : report.frames).push({ l, frames });

  // Viewport-relative geometry contract across mobile and desktop
  check(
    frames.every(([w, h, _b, _r, _l, rad, ok]) => ok && w >= 220 && h >= 52 && rad < 34),
    l,
    isMobile ? 'mobile shell continuity' : 'desktop shell continuity',
  );
  if (!isMobile) {
    check(
      frames.every(([_w, _h, b, r]) => b === frames[0][2] && r === frames[0][3]),
      l,
      'desktop bottom-right anchor',
    );
  } else {
    // Bottom-center anchor keeps center horizontal position steady
    const c0 = frames[0][4] + frames[0][0] / 2;
    check(
      frames.every(([w, _h, b, _r, left]) => b === frames[0][2] && Math.abs(left + w / 2 - c0) <= 3),
      l,
      'mobile bottom-center anchor',
    );
  }
  check(
    frames.some(([w, h]) => w > 290 && h > 280) &&
      frames.some(([, h]) => h > 85 && h < 260) &&
      frames.at(-1)[1] === frames[0][1],
    l,
    'interpolation',
  );
  check(await btn.evaluate((e) => document.activeElement === e), 'escape focus');
}

async function swipeHorizontal(p, selector, direction = 'left') {
  const box = await p.locator(selector).first().boundingBox();
  assert(box, `Missing swipe box for ${selector}`);
  const y = box.y + box.height / 2;
  const startX = direction === 'left' ? box.x + box.width * 0.78 : box.x + box.width * 0.22;
  const endX = direction === 'left' ? box.x + box.width * 0.22 : box.x + box.width * 0.78;
  await p.mouse.move(startX, y);
  await p.mouse.down();
  await p.mouse.move((startX + endX) / 2, y + 4, { steps: 4 });
  await p.mouse.move(endX, y + 2, { steps: 4 });
  await p.mouse.up();
}

async function interactions(l) {
  const { p, close } = await page(1440, 900, false, false, 1);
  const base = home(l);
  await go(p, base || '/');
  await p.waitForTimeout(1150);

  // Verify non-interactive cards do not show pointer cursor
  const staticCardCursor = await p.evaluate(() => {
    const cards = document.querySelectorAll('.audience-card, .why-card');
    return [...cards].some((c) => getComputedStyle(c).cursor === 'pointer');
  });
  check(!staticCardCursor, l, 'non-interactive cards cursor');

  // Verify hero slideshow rapid clicking + explicit pause + reduced motion mid-session
  await p.locator('.slide-toggle').click();
  const counter = p.locator('.slide-controls span');
  const startIdx = Number(await counter.textContent());
  const nextBtn = p.locator('.slide-controls button').last();
  await nextBtn.click();
  await nextBtn.click();
  await nextBtn.click();
  const expectedRapid = ((startIdx - 1 + 3) % 6) + 1;
  await p.locator('.slide-controls span', { hasText: String(expectedRapid).padStart(2, '0') }).waitFor();
  check(Number(await counter.textContent()) === expectedRapid, l, 'rapid hero selection');

  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.waitForTimeout(200);
  check((await p.locator('.scene').getAttribute('data-running')) === 'false', l, 'reduced motion pauses slideshow');
  await p.emulateMedia({ reducedMotion: 'no-preference' });

  await geometry(p, l, false);

  // Language switch preservation
  await p.locator('.actions .language').click();
  await p.waitForURL(baseUrl + (home(l === 'kn' ? 'en' : 'kn') || '/'));
  await p.locator('.actions .language').click();
  await p.waitForURL(baseUrl + (base || '/'));
  await p.waitForTimeout(520);

  // Scroll progress & navbar hysteresis
  await p.evaluate(() => scrollTo(0, 90));
  await p.waitForTimeout(520);
  await shot(p, 'scrolled-' + l);
  for (const y of [56, 35, 70]) {
    await p.evaluate((y) => scrollTo(0, y), y);
    await p.waitForTimeout(50);
    check((await p.locator('header').getAttribute('data-small')) === 'true', 'hysteresis');
  }
  const scrollScale = await p
    .locator('.kbl-scroll-progress-fill')
    .evaluate((el) => getComputedStyle(el).transform);
  check(scrollScale !== 'none', l, 'scroll progress transform active');

  // Mega-menu choreography & focus
  const menu = p.locator('.nav-row button');
  await menu.press('Enter');
  await p.waitForTimeout(650);
  await shot(p, 'mega-' + l);
  await audit(p, l + ' mega');
  await bounds(p, 'mega' + l);
  for (const i of [1, 5, 2]) await p.locator('#directory a').nth(i).hover();
  await p.waitForTimeout(240);
  check((await p.locator('.preview a').getAttribute('href')).endsWith(services[2]), 'preview');
  await p.keyboard.press('Escape');
  await menu.press('ArrowDown');
  await p.waitForTimeout(580);
  check(
    await p
      .locator('#directory a')
      .first()
      .evaluate((e) => document.activeElement === e),
    'mega focus',
  );
  await p.keyboard.press('Escape');

  // Single-open expandable service tiles & equal row heights
  const toggles = p.locator('.tile-preview-toggle');
  check((await toggles.count()) === 6, l, 'six service tile previews');
  const rowHeights = await p
    .locator('.division')
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  check(
    Math.abs(rowHeights[0] - rowHeights[1]) <= 1 &&
      Math.abs(rowHeights[1] - rowHeights[2]) <= 1 &&
      Math.abs(rowHeights[3] - rowHeights[4]) <= 1 &&
      Math.abs(rowHeights[4] - rowHeights[5]) <= 1,
    l,
    'equal service tile row heights',
    JSON.stringify(rowHeights),
  );
  const h1Before = rowHeights[1];
  await toggles.nth(0).click();
  await p.waitForTimeout(480);
  check((await toggles.nth(0).getAttribute('aria-expanded')) === 'true', l, 'tile 0 expanded');
  const h1While0Open = await p.locator('.division').nth(1).evaluate((el) => el.getBoundingClientRect().height);
  check(Math.abs(h1While0Open - h1Before) <= 2, l, 'adjacent tile 1 height unchanged');
  await toggles.nth(1).click();
  await p.waitForTimeout(480);
  check((await toggles.nth(0).getAttribute('aria-expanded')) === 'false', l, 'tile 0 auto-collapsed');
  check((await toggles.nth(1).getAttribute('aria-expanded')) === 'true', l, 'tile 1 expanded');
  await audit(p, l + ' expanded-tile');
  await toggles.nth(1).click();
  await p.waitForTimeout(420);

  // Rapid showroom selection
  await p.locator('[role=tab]').first().press('End');
  await p.keyboard.press('ArrowUp');
  check(
    await p
      .locator('#tab4')
      .evaluate((e) => document.activeElement === e && e.ariaSelected === 'true'),
    'tab keys',
  );
  for (const idx of [0, 3, 5, 2]) await p.locator('#tab' + idx).click();
  await p.waitForTimeout(350);
  check((await p.locator('#panel2').getAttribute('inert')) === null, l, 'showroom active panel');
  check((await p.locator('#panel0').getAttribute('inert')) !== null, l, 'showroom inactive panel inert');
  await p.locator('#tab0').click();
  await p.locator('.showroom').scrollIntoViewIfNeeded();
  await p.waitForTimeout(550);
  await shot(p, 'showroom-' + l);

  // Bidirectional ScrollStory
  for (const i of [0, 2, 3, 1]) {
    await p
      .locator('.journey article')
      .nth(i)
      .evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(250);
    check((await p.locator('.sticky-stage b').innerText()) === '0' + (i + 1), 'story', i);
  }

  // FAQ accordion
  await p.locator('.faq button').nth(1).click();
  await p.waitForTimeout(350);
  check(
    (await p.locator('.faq button').nth(1).getAttribute('aria-expanded')) === 'true',
    'accordion',
  );

  // Synchronous RouteTransition variants + inner-page curved header verification
  const shellHandle = await p.evaluateHandle(() => document.querySelector('.assist-shell'));
  await p.locator('header .nav-row a').nth(1).click(); // /about -> corporate-curved
  await p.waitForURL('**/about');
  check(
    (await p.locator('.kbl-route-stage').getAttribute('data-route-transition')) === 'corporate-curved',
    l,
    'corporate-curved variant on first navigation',
  );
  const darkHeaderRadius = await p
    .locator('.kbl-inner-hero-dark')
    .evaluate((el) => getComputedStyle(el).borderBottomLeftRadius);
  check(darkHeaderRadius !== '0px', l, 'inner dark hero keeps curved bottom edge');

  await p.locator('header .nav-row button').click();
  await p.locator('#directory .directory a').last().click(); // /services
  await p.waitForURL('**/services');
  await p.locator('main a[href$="/services/' + services[0] + '"]').first().click();
  await p.waitForURL('**/services/' + services[0]);
  check(
    (await p.locator('.kbl-route-stage').getAttribute('data-route-transition')) === 'overview-detail',
    l,
    'overview-detail variant',
  );
  await p.locator('.related-division-card').first().click();
  await p.waitForURL('**/services/' + services[1]);
  check(
    (await p.locator('.kbl-route-stage').getAttribute('data-route-transition')) === 'service-to-service',
    l,
    'service-to-service variant',
  );
  check(
    await p.evaluate((el) => el === document.querySelector('.assist-shell'), shellHandle),
    l,
    'persistent contact island across routes',
  );
  await p.goBack();
  await p.waitForURL('**/services/' + services[0]);

  await close();
}

async function mobile(l) {
  const { p, close } = await page(390, 844, true, true, 3);
  const base = home(l);
  await go(p, base || '/');
  await p.waitForTimeout(850);

  // Verify hero controls sit inside .scene and do not collide with Dynamic Island
  const heroOverlap = await p.evaluate(() => {
    const ctrl = document.querySelector('.slide-controls')?.getBoundingClientRect();
    const assist = document.querySelector('.assist')?.getBoundingClientRect();
    if (!ctrl || !assist) return false;
    return !(ctrl.right < assist.left || ctrl.left > assist.right || ctrl.bottom < assist.top || ctrl.top > assist.bottom);
  });
  check(!heroOverlap, l, 'mobile slide controls do not overlap Dynamic Island');

  // Verify horizontal hero swipe advances slide
  await p.locator('.slide-toggle').tap();
  const beforeSwipe = Number(await p.locator('.slide-controls span').textContent());
  await swipeHorizontal(p, '.scene', 'left');
  const expectedAfterSwipe = (beforeSwipe % 6) + 1;
  await p.locator('.slide-controls span', { hasText: String(expectedAfterSwipe).padStart(2, '0') }).waitFor();
  check(Number(await p.locator('.slide-controls span').textContent()) === expectedAfterSwipe, l, 'mobile hero swipe');

  // Verify mobile Dynamic Island geometry
  await geometry(p, l, true);

  // Verify mobile showroom horizontal swipe & content-driven height
  await p.locator('.showroom').scrollIntoViewIfNeeded();
  await p.waitForTimeout(450);
  await swipeHorizontal(p, '.panels', 'left');
  await p.waitForTimeout(420);
  check((await p.locator('#tab1').getAttribute('aria-selected')) === 'true', l, 'mobile showroom swipe');

  // Verify mobile sticky storytelling HUD & mobile vertical process rail
  await p.locator('.journey article').nth(2).scrollIntoViewIfNeeded();
  await p.waitForTimeout(350);
  check((await p.locator('.mobile-story-index').innerText()).includes('03'), l, 'mobile story HUD active');
  const mobileRailVisible = await p.locator('.milestones-mobile-rail').isVisible();
  check(mobileRailVisible, l, 'mobile vertical process rail visible');

  // Verify mobile navigation menu + measured accordion + sticky close + scroll lock + orientation
  const button = p.locator('.actions .menu-trigger');
  await button.tap();
  await p.waitForTimeout(510);
  await shot(p, 'mobile-' + l);
  await audit(p, l + ' mobile');
  check(
    (await p.locator('#mobile-services').getAttribute('hidden')) === null &&
      (await p.locator('#mobile-services').getAttribute('inert')) !== null,
    l,
    'mobile accordion starts inert without hidden attribute',
  );
  await p.locator('#mobile nav button').tap();
  await p.waitForTimeout(420);
  const mobileServicesHeight = await p
    .locator('#mobile-services')
    .evaluate((el) => el.getBoundingClientRect().height);
  check(mobileServicesHeight > 120, l, 'mobile accordion expanded height', mobileServicesHeight);

  // Rotate to landscape (740x340) while directory is open: sticky close stays visible & scroll locked
  await p.setViewportSize({ width: 740, height: 340 });
  check(await p.locator('.mobile-head button').isVisible(), l, 'sticky close visible on landscape');
  check(
    await p.evaluate(
      () =>
        getComputedStyle(document.documentElement).overflow === 'hidden' &&
        document.querySelector('.mobile-sheet').scrollHeight > 340,
    ),
    'lock',
  );
  await p.keyboard.press('Escape');
  await p.waitForTimeout(500);
  check(
    await button.evaluate(
      (e) =>
        document.activeElement === e &&
        getComputedStyle(document.documentElement).overflow !== 'hidden',
    ),
    'restore',
  );

  // Verify 320px small mobile Dynamic Island + orientation back to 390x844
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.setViewportSize({ width: 320, height: 568 });
  await p.locator('.assist button').tap();
  await p.locator('.assist button[aria-expanded=true]').waitFor();
  await bounds(p, 'small mobile assist ' + l);
  await shot(p, 'small-assist-' + l);
  await p.keyboard.press('Escape');

  await close();
}

async function tablet(l) {
  const { p, close } = await page(768, 1024, true, false, 2);
  await go(p, home(l) || '/');
  await p.waitForTimeout(650);
  const h = await p
    .locator('.division')
    .evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  check(
    Math.abs(h[0] - h[1]) <= 1 && Math.abs(h[2] - h[3]) <= 1 && Math.abs(h[4] - h[5]) <= 1,
    l,
    'tablet 2-col equal row heights',
    JSON.stringify(h),
  );
  // Rotate portrait -> landscape tablet
  await p.setViewportSize({ width: 1024, height: 768 });
  await p.waitForTimeout(350);
  await bounds(p, l + ' tablet-rotated-1024x768');
  await close();
}

async function form() {
  const { p, close } = await page(1440, 900, false, false, 1);
  await go(p, '/en/enquiry?service=finance#main-content');
  const field = p.locator('#kbl-service');
  await field.waitFor();
  for (const lang of ['kn', 'en']) {
    await p.locator('.actions .language').click();
    await p.waitForURL(baseUrl + home(lang) + '/enquiry?service=finance#main-content');
    await p.reload();
    check((await field.inputValue()) === services[3], 'locale query');
    await audit(p, 'enquiry-' + lang);
  }
  await p.evaluate(() => history.pushState(null, '', '?service=travel'));
  await p.waitForFunction(() => document.querySelector('#kbl-service').value === 'tours-travels');
  await p.goBack();
  await p.waitForFunction(
    () => document.querySelector('#kbl-service').value === 'financial-assistance',
  );
  await p.goForward();
  await p.waitForFunction(() => document.querySelector('#kbl-service').value === 'tours-travels');
  await field.selectOption(services[0]);
  await p.waitForURL('**/enquiry?service=' + services[0]);
  await field.selectOption(services[5]);
  await p.waitForURL('**/enquiry?service=' + services[5]);
  await p.locator('#kbl-name').fill('Example');
  await p.locator('#kbl-requirement').fill('Test local requirement');
  await p.locator('[type=checkbox]').check();
  for (const n of ['9999999999a', '99999999999', '1111111111', '+91--90000 00000']) {
    await p.locator('#kbl-mobile').fill(n);
    await p.locator('[type=submit]').click();
    await p.locator('#error-mobile').waitFor();
  }
  await p.locator('#kbl-mobile').fill('+91 90000 00000');
  await p.locator('[type=submit]').click();
  await p.locator('pre').waitFor();
  check((await p.locator('pre').textContent()).includes('+919000000000'), 'normalization');
  await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await p.locator('[role=status] button').first().click();
  await p.locator('[role=status] [role=alert]').waitFor();
  await p.locator('[role=status] button').last().click();
  await p.waitForTimeout(380);
  check(
    (await field.inputValue()) === services[5] && !(await p.locator('#kbl-name').inputValue()),
    'reset',
  );
  await close();
}

async function slowNetwork() {
  const { p, close } = await page(390, 844, true, true, 2);
  await p.route('**/*.webp', async (route) => {
    if (!route.request().url().includes('architecture')) {
      await new Promise((r) => setTimeout(r, 450));
    }
    await route.continue();
  });
  await go(p, '/');
  const h1Visible = await p.locator('h1').isVisible();
  const ctaEnabled = await p.locator('.hero-actions a').first().isVisible();
  check(h1Visible && ctaEnabled, 'slow network mobile hero heading & CTA ready');
  report.motionChecks.slowNetworkMobileHero = h1Visible && ctaEnabled;
  await close();
}

async function crossBrowserCheck() {
  for (const [name, launcher] of [
    ['firefox', firefox],
    ['webkit', webkit],
  ]) {
    try {
      const b = await launcher.launch({ headless: true });
      const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
      const p = await ctx.newPage();
      await p.goto(baseUrl + '/');
      await p.locator('h1').waitFor();
      await p.locator('.tile-preview-toggle').first().click();
      await p.locator('.actions .menu-trigger').click();
      await p.locator('#mobile nav button').click();
      report.browsers[name] = true;
      await ctx.close();
      await b.close();
    } catch {
      report.browsers[name] = false;
    }
  }
}

try {
  for (const test of [
    routes,
    form,
    slowNetwork,
    crossBrowserCheck,
    ...['en', 'kn'].flatMap((l) => [() => matrix(l), () => mobile(l), () => tablet(l), () => interactions(l)]),
  ]) {
    try {
      await test();
    } catch (e) {
      report.errors.push(String(e).slice(0, 540));
    }
    console.log(report.routes.length, report.screens.length, report.errors.slice(-3));
    fs.writeFileSync(path.join(SCREENSHOT_DIR, 'results.json'), JSON.stringify(report, null, 2));
  }
  assert.deepEqual(report.errors, []);
  assert.equal(report.routes.length, 61);
  assert.equal(report.screens.length, 32);
  assert.deepEqual(
    report.a11y.filter((a) => a.issues.length),
    [],
  );
} finally {
  await browser.close();
  server.close();
}
