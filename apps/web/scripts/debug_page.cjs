const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('BROWSER LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));
  await page.goto('http://localhost:1351/image/remove-gif-background', { waitUntil: 'networkidle' });
  const html = await page.content();
  console.log('Dropzone in HTML:', html.includes('ToolDropzone') || html.includes('드롭') || html.includes('dropzone'));
  const heroCardOpacity = await page.evaluate(() => {
    const el = document.querySelector('[class*="rounded-[28px]"]');
    return el ? { exists: true, opacity: window.getComputedStyle(el).opacity, display: window.getComputedStyle(el).display, height: el.offsetHeight } : { exists: false };
  });
  console.log('HeroCard evaluate:', heroCardOpacity);
  await browser.close();
})();
