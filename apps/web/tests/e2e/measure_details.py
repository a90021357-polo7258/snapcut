import asyncio
from playwright.async_api import async_playwright

async def check():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(500)
        
        info = await page.evaluate('''() => {
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            
            const act2_sec = act2.querySelector('section');
            const act3_sec = act3.querySelector('.framer-huwddc');
            const act4_sec = act4.querySelector('section');
            
            return {
                act2_bottom: act2.getBoundingClientRect().bottom,
                act2_sec_bottom: act2_sec.getBoundingClientRect().bottom,
                act3_top: act3.getBoundingClientRect().top,
                act3_sec_top: act3_sec.getBoundingClientRect().top,
                act3_bottom: act3.getBoundingClientRect().bottom,
                act3_sec_bottom: act3_sec.getBoundingClientRect().bottom,
                act4_top: act4.getBoundingClientRect().top,
                act4_sec_top: act4_sec.getBoundingClientRect().top,
            };
        }''')
        for k, v in info.items():
            print(f"{k}: {v:.1f}")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(check())
