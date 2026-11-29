import asyncio
from playwright.async_api import async_playwright

async def inspect():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1500)
        
        # Section 06으로 스크롤
        section = page.locator('[data-module-id="humbleopscomsection_06"]')
        box = await section.bounding_box()
        print('Section box:', box)
        
        # 카드들의 위치 측정
        cards = page.locator('.folder-stack-card')
        count = await cards.count()
        print(f'Total cards: {count}')
        
        for i in range(count):
            c_box = await cards.nth(i).bounding_box()
            print(f'Card {i} bounding box: {c_box}')
            ear = cards.nth(i).locator('.folder-tab-ear')
            if await ear.count() > 0:
                e_box = await ear.bounding_box()
                txt = await ear.inner_text()
                print(f'  Ear {i} [{txt.strip()}]: {e_box}')
        
        # 이제 스크롤을 끝까지 내려서 최종 모달 완성 상태를 확인
        print('\n--- Scrolling down to stack all cards ---')
        # Section 내부 끝까지 스크롤
        await page.evaluate('''() => {
            const scroller = document.getElementById('main-content') || window;
            const section = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            if (section) {
                const rect = section.getBoundingClientRect();
                const scrollTop = (scroller === window ? window.scrollY : scroller.scrollTop) + rect.top + rect.height - 800;
                if (scroller === window) {
                    window.scrollTo(0, scrollTop);
                } else {
                    scroller.scrollTop = scrollTop;
                }
            }
        }''')
        await page.wait_for_timeout(1500)
        
        for i in range(count):
            c_box = await cards.nth(i).bounding_box()
            ear = cards.nth(i).locator('.folder-tab-ear')
            e_box = await ear.bounding_box() if await ear.count() > 0 else None
            txt = await ear.inner_text() if await ear.count() > 0 else ''
            print(f'After scroll -> Card {i}: {c_box}')
            print(f'  Ear {i} [{txt.strip()}]: {e_box}')
            
        from pathlib import Path
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        screenshot_path = screenshots_dir / 'test_scroll_state.png'
        await page.screenshot(path=str(screenshot_path), full_page=False)
        print(f'Screenshot saved to {screenshot_path}')
        await browser.close()

asyncio.run(inspect())
