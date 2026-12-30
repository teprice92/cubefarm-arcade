// Screenshots and layout checks. Not needed to run or deploy the site.
// Usage: PLAYWRIGHT=/path/to/playwright-core [CHROME=/path/to/chrome] node tools/shot.cjs
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };

(async () => {
  // Served under a sub-path, the way GitHub Pages serves a project site.
  const base = '/cubefarm-arcade/';
  const server = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(root, p.replace(base, '/').replace(/\/$/, '/index.html'));
    if (!p.startsWith(base) || !f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(0, '127.0.0.1');
  await new Promise(r => server.once('listening', r));
  const url = `http://127.0.0.1:${server.address().port}${base}`;
  const browser = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--no-sandbox'] });
  let bad = 0;
  const fail = m => { bad++; console.log('FAIL', m); };

  const icon = await browser.newPage({ viewport: { width: 180, height: 180 } });
  await icon.setContent(`<body style="margin:0;background:#1a0f2e;display:grid;place-items:center;height:180px"><img width="140" height="140" src="data:image/svg+xml;base64,${fs.readFileSync(path.join(root, 'favicon.svg')).toString('base64')}">`);
  await icon.screenshot({ path: path.join(root, 'assets/apple-touch-icon.png') });

  for (const [name, width, height, mobile] of [['desktop', 1440, 900], ['tablet', 768, 1024], ['mobile', 390, 844, true], ['small', 320, 640, true]]) {
    const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: mobile ? 2 : 1, isMobile: !!mobile, hasTouch: !!mobile });
    p.on('pageerror', e => fail(`${name}: ${e.message}`));
    p.on('console', m => m.type() === 'error' && fail(`${name}: ${m.text()}`));
    p.on('response', r => r.status() >= 400 && fail(`${name}: ${r.status()} ${r.url()}`));
    p.on('request', r => !r.url().startsWith(url) && !r.url().startsWith('data:') && fail(`${name}: outside request ${r.url()}`));
    await p.goto(url); await p.evaluate(() => document.fonts.ready);
    const s = await p.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      cards: document.querySelectorAll('.cab').length,
      links: [...document.querySelectorAll('.launch')].map(a => a.href),
      clipped: [...document.querySelectorAll('h1 span,.marquee,.chip')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.textContent),
      fonts: ['Bungee', 'Bungee Inline', 'Barlow'].filter(f => !document.fonts.check(`16px "${f}"`)),
      version: document.querySelector('.site-version').textContent,
    }));
    if (s.overflow > 0) fail(`${name}: page scrolls sideways by ${s.overflow}px`);
    if (s.clipped.length) fail(`${name}: clipped text ${s.clipped}`);
    if (s.fonts.length) fail(`${name}: fonts missing ${s.fonts}`);
    console.log(name, JSON.stringify(s));
    if (name === 'small') continue;
    if (name !== 'tablet') await p.screenshot({ path: path.join(root, `docs/${name}.png`) });
    await p.screenshot({ path: path.join(root, `docs/${name}-full.png`), fullPage: true });
    if (name === 'desktop') {
      const c = p.locator('.cab').nth(1); await c.scrollIntoViewIfNeeded(); await c.hover(); await p.waitForTimeout(900);
      await p.screenshot({ path: path.join(root, 'docs/desktop-hover.png') });
      // Clicking the artwork, not just the button, must launch the game.
      await p.context().route(u => !u.href.startsWith(url), r => r.fulfill({ body: 'stub' }));
      p.removeAllListeners('request');
      const popup = p.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
      const b = await c.locator('.screen').boundingBox();
      await p.mouse.move(b.x + 80, b.y + 60); await p.mouse.down(); await p.waitForTimeout(150); await p.mouse.up();
      const w = await popup; if (!w) fail('artwork click did not launch'); else { await w.waitForLoadState(); console.log('artwork click opened', w.url()); await w.close(); }
    }
  }
  await browser.close(); server.close();
  console.log(bad ? `${bad} problems` : 'All checks passed'); process.exit(bad ? 1 : 0);
})();
