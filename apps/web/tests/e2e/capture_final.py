import asyncio
from playwright.async_api import async_playwright

async def capture_all():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        # main-content 찾기
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            // Card 4가 완전히 sticky로 안착하는 위치로 스크롤
            const card4 = document.getElementById('card-ecommerce');
            if (card4) {
                const rect = card4.getBoundingClientRect();
                main.scrollTop = main.scrollTop + rect.top - 140;
            }
        }''')
        await page.wait_for_timeout(1200)
        
        from pathlib import Path
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        screenshot_path = screenshots_dir / 'final_stacked_modal.png'
        await page.screenshot(path=str(screenshot_path))
        print(f'Captured {screenshot_path}')
        
        # Bounding boxes
        cards = page.locator('.folder-stack-card')
        for i in range(await cards.count()):
            c = cards.nth(i)
            c_box = await c.bounding_box()
            e = c.locator('.folder-tab-ear')
            e_box = await e.bounding_box() if await e.count() > 0 else None
            txt = await e.inner_text() if await e.count() > 0 else ''
            print(f'Card {i}: top={c_box["y"]} | Ear {i} ({txt.strip()}): top={e_box["y"]}, left={e_box["x"]}')
            
        await browser.close()

asyncio.run(capture_all())
