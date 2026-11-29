import asyncio
from playwright.async_api import async_playwright

async def test_scroll_stick():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        res = await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            const cards = document.querySelectorAll('.folder-stack-card');
            const data = [];
            const section = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const sTop = section.getBoundingClientRect().top + main.scrollTop;
            
            for (let st = sTop - 200; st <= sTop + 2400; st += 300) {
                main.scrollTop = st;
                const tops = Array.from(cards).map(c => Math.round(c.getBoundingClientRect().top));
                data.push({ scrollTop: Math.round(st), cardTops: tops });
            }
            return data;
        }''')
        for row in res:
            print(f'scrollTop: {row["scrollTop"]} -> Cards top: {row["cardTops"]}')
            
        await browser.close()

asyncio.run(test_scroll_stick())
