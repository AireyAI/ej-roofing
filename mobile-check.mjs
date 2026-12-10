import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
await page.evaluate(() => { const w = document.getElementById('welcome'); if (w) w.classList.add('done'); document.body.style.overflow = ''; });
await new Promise(r => setTimeout(r, 500));
const body = await page.evaluate(() => {
  const winW = window.innerWidth;
  const docW = document.documentElement.scrollWidth;
  const offenders = [];
  document.querySelectorAll('*').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.right > winW + 1 || r.left < -1) {
      const cls = (el.className && el.className.toString) ? el.className.toString() : '';
      if (cls.includes('logo-strip') || cls.includes('supplier-logo') || cls.includes('welcome') || el.id === 'welcome') return;
      offenders.push({ tag: el.tagName, cls: cls.slice(0,80), left: r.left.toFixed(1), right: r.right.toFixed(1), width: r.width.toFixed(1) });
    }
  });
  return { docW, winW, offenderCount: offenders.length, top: offenders.slice(0, 25) };
});
console.log(JSON.stringify(body, null, 2));
await browser.close();
