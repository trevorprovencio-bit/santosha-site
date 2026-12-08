// Checks every page of the site at desktop and phone width.
//
//   python3 -m http.server 8765        (from the repo root, in another terminal)
//   node tools/check-site.js           (or pass another base URL as the first argument)
//   node tools/check-site.js http://127.0.0.1:8765/ --shots /tmp/santosha-shots
//
// Reports, per page and width: page height, horizontal overflow, broken images,
// console errors, failed requests and links or buttons shorter than 44px.
// Then follows every internal link and checks that its page and #anchor exist.
// It never submits a form: on branches where the forms are wired up, a test
// submission would email Liz.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const base = (args.find(a => /^https?:/.test(a)) || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const shotsDir = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const pages = ['', 'cooking-classes/', 'catering/', 'events/', 'cookbook/', 'about/', 'contact/', 'thank-you/'];

(async () => {
  const browser = await chromium.launch();
  const internal = new Set();
  let problems = 0;
  if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

  for (const pg of pages) {
    for (const [width, label] of [[1440, 'desktop'], [390, 'phone']]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 160)); });
      page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
      await page.goto(base + pg, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      const r = await page.evaluate(() => ({
        height: document.body.scrollHeight,
        overflow: document.documentElement.scrollWidth > innerWidth,
        broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src.split('/').pop()),
        small: [...document.querySelectorAll('a, button, input, select, textarea')]
          .filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height < 44 && e.type !== 'checkbox'; })
          .map(e => (e.innerText || e.getAttribute('aria-label') || e.id || e.tagName).trim().slice(0, 30)),
        links: [...document.querySelectorAll('a[href]')].map(a => a.href),
      }));
      r.links.filter(l => l.startsWith(base)).forEach(l => internal.add(l));
      const bad = r.overflow || r.broken.length || errors.length || r.small.length;
      if (bad) problems++;
      console.log(`${bad ? 'FAIL' : 'ok  '} ${(pg || 'home').padEnd(16)} ${label.padEnd(7)} height ${r.height}` +
        (r.overflow ? ' | scrolls sideways' : '') +
        (r.broken.length ? ' | broken images: ' + r.broken.join(', ') : '') +
        (r.small.length ? ' | under 44px: ' + [...new Set(r.small)].join(', ') : '') +
        (errors.length ? ' | errors: ' + errors.slice(0, 3).join(' / ') : ''));
      if (shotsDir) await page.screenshot({ path: path.join(shotsDir, `${(pg || 'home').replace('/', '')}-${label}.png`), fullPage: true });
      await page.close();
    }
  }

  const page = await browser.newPage();
  const missing = [];
  for (const link of internal) {
    const [url, hash] = link.split('#');
    const resp = await page.goto(url, { waitUntil: 'load' });
    if (!resp || resp.status() >= 400) { missing.push('missing page: ' + link); continue; }
    if (hash) {
      await page.waitForTimeout(400);
      if (!(await page.evaluate(h => !!document.getElementById(h), hash))) missing.push(`no #${hash} on ${url}`);
    }
  }
  console.log(`internal links checked: ${internal.size}` + (missing.length ? '\n  ' + missing.join('\n  ') : ', all fine'));
  await browser.close();
  process.exit(problems || missing.length ? 1 : 0);
})();
