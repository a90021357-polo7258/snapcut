import asyncio
from playwright.async_api import async_playwright

async def capture_stacked():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        # scrollTop을 4850으로 설정 (모든 카드가 모달로 겹쳐지는 순간)
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            main.scrollTop = 4850;
        }''')
        await page.wait_for_timeout(1000)
        
        from pathlib import Path
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        screenshot_path = screenshots_dir / 'stacked_modal_4850.png'
        await page.screenshot(path=str(screenshot_path))
        print(f'Saved {screenshot_path}')
        
        # 탭들의 위치와 상태 확인
        cards = page.locator('.folder-stack-card')
        for i in range(await cards.count()):
            c = cards.nth(i)
            c_box = await c.bounding_box()
            e = c.locator('.folder-tab-ear')
            e_box = await e.bounding_box() if await e.count() > 0 else None
            txt = await e.inner_text() if await e.count() > 0 else ''
            print(f'Card {i}: top={c_box["y"]}, height={c_box["height"]} | Ear {i} ({txt.strip()}): top={e_box["y"]}, left={e_box["x"]}, w={e_box["width"]}, h={e_box["height"]}')
            
        await browser.close()

asyncio.run(capture_stacked())
