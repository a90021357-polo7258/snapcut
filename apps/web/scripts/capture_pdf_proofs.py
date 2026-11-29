import asyncio
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 900})

        # 1. Merge PDF
        page1 = await context.new_page()
        await page1.goto('http://localhost:1351/?tool=merge-pdf', wait_until='networkidle')
        await page1.wait_for_timeout(1500)
        await page1.screenshot(path='merge_pdf_verified_proof.png')
        print("merge_pdf_verified_proof.png captured")

        # 2. Split PDF
        page2 = await context.new_page()
        await page2.goto('http://localhost:1351/?tool=split-pdf', wait_until='networkidle')
        await page2.wait_for_timeout(1500)
        await page2.screenshot(path='split_pdf_verified_proof.png')
        print("split_pdf_verified_proof.png captured")

        await browser.close()

if __name__ == '__main__':
    asyncio.run(run())
