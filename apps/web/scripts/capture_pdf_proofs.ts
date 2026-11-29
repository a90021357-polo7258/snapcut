import { chromium } from 'playwright';

async function capture() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  
  // 1. Merge PDF
  const page1 = await context.newPage();
  await page1.goto('http://localhost:1351/?tool=merge-pdf', { waitUntil: 'networkidle' });
  await page1.waitForTimeout(1500);
  await page1.screenshot({ path: 'merge_pdf_proof.png', fullPage: false });
  console.log('merge_pdf_proof.png captured');

  // 2. Split PDF
  const page2 = await context.newPage();
  await page2.goto('http://localhost:1351/?tool=split-pdf', { waitUntil: 'networkidle' });
  await page2.waitForTimeout(1500);
  await page2.screenshot({ path: 'split_pdf_proof.png', fullPage: false });
  console.log('split_pdf_proof.png captured');

  await browser.close();
}

capture().catch(console.error);
