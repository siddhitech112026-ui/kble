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
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--no-proxy-server'],
});

const report = {
  routes: [],
  screens: [],
  frames: [],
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

async function page(width = 1440, touch = false) {
  const p = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: touch });
  p.setDefaultTimeout(6000);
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
  return p;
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
      wrong.push('page ' + document.documentElement.scrollWidth);
    const boxes = [...document.querySelectorAll('.capsule')]
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width);
    if (
      boxes.some((r, i) => r.left < 0 || r.right > innerWidth || (i && r.left < boxes[i - 1].right))
    )
      wrong.push('islands');
    for (const target of document.querySelectorAll(
      '.scene,.portal,.photo,.preview img,.showroom,.panels img,.sticky-stage,.journey img,.division,.division-surface,.audience-card,.serve-item,.note,main > section:first-child',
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
    if (boxes.length === 3 && Math.abs(boxes[1].left + boxes[1].right - innerWidth) > 2)
      wrong.push('off-centre navigation');
    const photo = document.querySelector('.portal')?.getBoundingClientRect();
    const copy = document.querySelector('.hero-copy')?.getBoundingClientRect();
    if (photo && copy && Math.abs(photo.right + copy.left - innerWidth) > 2)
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
  const p = await page();
  await go(p, home(l) || '/');
  await p.waitForTimeout(1150);
  const perf = await p.evaluate(() => ({
    lcpMs: Math.round(window.__lcp || 0),
    cls: Number((window.__cls || 0).toFixed(4)),
    h1Count: document.querySelectorAll('h1').length,
    fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
  }));
  report.perf.push({ locale: l, ...perf });
  check(perf.h1Count === 1, l, 'exactly one h1', perf.h1Count);
  check(perf.cls <= 0.1, l, 'cls <= 0.1', perf.cls);
  check(perf.lcpMs <= 2500, l, 'lcp <= 2500ms', perf.lcpMs);

  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await p.setViewportSize({ width, height: 900 });
    await p.waitForTimeout(560);
    await bounds(p, l + width);
    await shot(p, 'after-' + l + width);
    report.screens.push(l + width);
    if (width === 1440 || width === 390) {
      await labels(p);
      await audit(p, l + width);
    }
  }
  await p.close();
}

async function routes() {
  const urls = fs
    .readdirSync(OUT_DIR, { recursive: true })
    .filter((f) => f.endsWith('.html') && !f.startsWith('_'))
    .map((f) => '/' + f.replace(/\.html$/, '').replace(/^index$/, ''));
  await Promise.all(
    [0, 1, 2].map(async (start) => {
      const p = await page();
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
          for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1920]) {
            await p.setViewportSize({ width, height: width < 500 ? 720 : 900 });
            await bounds(p, url + ':' + width);
          }
          await p.setViewportSize({ width: 1440, height: 900 });
        }
        report.routes.push(url);
      }
      await p.close();
    }),
  );
}

async function geometry(p, l) {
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
        parseFloat(s.borderRadius),
        shell === document.querySelector('.assist-shell') &&
          b.width === 35 &&
          b.height === 35 &&
          s.backgroundColor === 'rgb(16, 24, 39)' &&
          b.top >= r.top &&
          b.bottom <= r.bottom,
      ]);
      if (window.record) requestAnimationFrame(sample);
    }
    sample();
  });
  await p.keyboard.press('Enter');
  await p.waitForTimeout(720);
  await shot(p, 'assist-' + l);
  await bounds(p, l + ' assist');
  await audit(p, l + ' assist');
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
  report.frames.push({ l, frames });
  check(
    frames.every(
      ([w, h, b, r, rad, ok]) =>
        ok && w >= 240 && h >= 57 && rad < 34 && b === frames[0][2] && r === frames[0][3],
    ),
    l,
    'shell continuity',
  );
  check(
    frames.some(([w, h]) => w > 300 && h > 300) &&
      frames.some(([, h]) => h > 90 && h < 280) &&
      frames.at(-1)[1] === frames[0][1],
    l,
    'interpolation',
  );
  check(await btn.evaluate((e) => document.activeElement === e), 'escape focus');
  await btn.evaluate(async (b) => {
    for (let i = 0; i < 7; i++) {
      b.click();
      await new Promise((r) => setTimeout(r, 42));
    }
  });
  await p.waitForTimeout(520);
  check((await btn.getAttribute('aria-expanded')) === 'true', 'toggle');
  await p.mouse.click(6, 110);
  await p.waitForTimeout(520);
  check((await btn.getAttribute('aria-expanded')) === 'false', 'outside');
  await btn.press('Enter');
  await p.locator('#help-actions select').selectOption(services[2]);
  await p.setViewportSize({ width: 1050, height: 440 });
  await p.waitForTimeout(470);
  check(
    (await p.locator('#help-actions .primary').getAttribute('href')).endsWith(services[2]),
    'assistant selection',
  );
  await p.keyboard.press('Escape');
  await p.setViewportSize({ width: 1440, height: 900 });
  await btn.press('Enter');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(420);
  check((await btn.getAttribute('aria-expanded')) === 'false', 'interrupt');
}

async function interactions(l) {
  const p = await page();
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

  // Verify mid-session reduced motion disables autoplay and keeps content visible
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.waitForTimeout(200);
  const runningAfterReduce = await p.locator('.scene').getAttribute('data-running');
  check(runningAfterReduce === 'false', l, 'reduced motion pauses slideshow');
  await p.emulateMedia({ reducedMotion: 'no-preference' });

  await geometry(p, l);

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

  // Single-open expandable service tiles & adjacent card stability
  const toggles = p.locator('.tile-preview-toggle');
  check((await toggles.count()) === 6, l, 'six service tile previews');
  const h1Before = await p.locator('.division').nth(1).evaluate((el) => el.getBoundingClientRect().height);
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
  check((await toggles.nth(1).getAttribute('aria-expanded')) === 'false', l, 'tile 1 collapsed');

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
    await p.waitForTimeout(200);
    check((await p.locator('.sticky-stage b').innerText()) === '0' + (i + 1), 'story', i);
  }

  // FAQ accordion
  await p.locator('.faq button').nth(1).click();
  await p.waitForTimeout(350);
  check(
    (await p.locator('.faq button').nth(1).getAttribute('aria-expanded')) === 'true',
    'accordion',
  );

  // Route transitions (corporate-curved, overview-detail, service-to-service) & persistent shell
  const shellHandle = await p.evaluateHandle(() => document.querySelector('.assist-shell'));
  await p.locator('header .nav-row a').nth(1).click(); // /about
  await p.waitForURL('**/about');
  await p.waitForTimeout(250);
  await p.locator('header .nav-row a').nth(2).click(); // /who-we-serve (interrupted transition)
  await p.waitForURL('**/who-we-serve');
  await p.waitForTimeout(450);
  check(
    await p.evaluate((el) => el === document.querySelector('.assist-shell'), shellHandle),
    l,
    'persistent contact island across routes',
  );
  await p.goBack();
  await p.waitForURL('**/about');
  await p.goForward();
  await p.waitForURL('**/who-we-serve');

  for (const slug of services) {
    await go(p, base + '/services/' + slug);
    await p.locator('.assist button').waitFor();
    check(
      (await p.locator('#help-actions .primary').getAttribute('href')).endsWith('service=' + slug),
      'context',
      slug,
    );
    await p.locator('.actions .language').click();
    await p.waitForURL(baseUrl + home(l === 'kn' ? 'en' : 'kn') + '/services/' + slug);
  }
  await p.close();
}

async function mobile(l) {
  const p = await page(390, true);
  await go(p, home(l) || '/');
  await p.waitForTimeout(800);
  const button = p.locator('.actions button');
  await button.tap();
  await p.waitForTimeout(510);
  await shot(p, 'mobile-' + l);
  await audit(p, l + ' mobile');

  // Verify measured mobile-services accordion (no hidden attribute)
  check(
    (await p.locator('#mobile-services').getAttribute('hidden')) === null,
    l,
    'mobile accordion uses inert instead of hidden',
  );
  check(
    (await p.locator('#mobile-services').getAttribute('inert')) !== null,
    l,
    'mobile accordion starts inert',
  );
  await p.locator('#mobile nav button').tap();
  await p.waitForTimeout(420);
  const mobileServicesHeight = await p
    .locator('#mobile-services')
    .evaluate((el) => el.getBoundingClientRect().height);
  check(mobileServicesHeight > 120, l, 'mobile accordion expanded height', mobileServicesHeight);

  await p.setViewportSize({ width: 740, height: 340 });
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
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.setViewportSize({ width: 320, height: 540 });
  await p.locator('.assist button').tap();
  await p.locator('.assist button[aria-expanded=true]').waitFor();
  check(
    await p.locator('#help-actions').evaluate((el) => getComputedStyle(el).opacity === '1'),
    'reduced motion panel',
  );
  await p.waitForTimeout(100);
  await bounds(p, 'mobile assist');
  await shot(p, 'small-assist-' + l);
  await p.keyboard.press('Escape');
  await button.tap();
  await p.locator('#mobile nav button').tap();
  await p.waitForTimeout(420);
  await p.locator('#mobile-services a').first().tap();
  await p.waitForURL('**/services/' + services[0]);
  await p.close();
}

async function form() {
  const p = await page();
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
  await p.close();
}

async function slowNetwork() {
  const p = await page();
  await p.route('**/*.webp', async (route) => {
    const url = route.request().url();
    if (!url.includes('architecture')) {
      await new Promise((r) => setTimeout(r, 450));
    }
    await route.continue();
  });
  await go(p, '/');
  const h1Visible = await p.locator('h1').isVisible();
  const ctaEnabled = await p.locator('.hero-actions a').first().isVisible();
  check(h1Visible && ctaEnabled, 'slow network keeps hero heading and CTA immediately visible');
  report.motionChecks.slowNetworkHero = h1Visible && ctaEnabled;
  await p.close();
}

async function crossBrowserCheck() {
  for (const [name, launcher] of [
    ['firefox', firefox],
    ['webkit', webkit],
  ]) {
    try {
      const b = await launcher.launch({ headless: true });
      const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
      await p.goto(baseUrl + '/');
      await p.locator('h1').waitFor();
      report.browsers[name] = true;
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
    ...['en', 'kn'].flatMap((l) => [() => matrix(l), () => mobile(l), () => interactions(l)]),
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
  assert.deepEqual(
    report.a11y.filter((a) => a.issues.length),
    [],
  );
} finally {
  await browser.close();
  server.close();
}
