import asyncio
from playwright.async_api import async_playwright

async def test_steps():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        # Section 06 위치 확인
        section = page.locator('[data-module-id="humbleopscomsection_06"]')
        s_box = await section.bounding_box()
        print('Section Y:', s_box['y'])
        
        cards = page.locator('.folder-stack-card')
        card_count = await cards.count()
        print('Card count:', card_count)
        
        # 각 카드가 sticky top (130px)에 도달하는 시점의 스크롤 위치를 계산
        # scroller = #main-content or window
        for i in range(card_count):
            card = cards.nth(i)
            # 해당 카드로 스크롤
            await card.scroll_into_view_if_needed()
            await page.wait_for_timeout(500)
            
            # 스크롤을 약간 더 내려서 카드가 sticky top에 딱 붙게 조정
            await page.evaluate(f'''() => {{
                const scroller = document.getElementById('main-content') || window;
                const card = document.querySelectorAll('.folder-stack-card')[{i}];
                if (card) {{
                    const rect = card.getBoundingClientRect();
                    const delta = rect.top - 140;
                    if (scroller === window) {{
                        window.scrollBy(0, delta);
                    }} else {{
                        scroller.scrollBy(0, delta);
                    }}
                }}
            }}''')
            await page.wait_for_timeout(600)
            
            # 캡처 저장
            from pathlib import Path
            screenshots_dir = Path(__file__).resolve().parent / "screenshots"
            screenshots_dir.mkdir(parents=True, exist_ok=True)
            screenshot_path = screenshots_dir / f'step_{i}_card.png'
            await page.screenshot(path=str(screenshot_path))
            print(f'Saved {screenshot_path}')
            
            # 탭 귀들의 위치 및 가시성 출력
            ears = page.locator('.folder-tab-ear')
            for j in range(await ears.count()):
                e = ears.nth(j)
                box = await e.bounding_box()
                is_vis = await e.is_visible()
                print(f'  [Step {i}] Ear {j}: visible={is_vis}, box={box}')
                
        await browser.close()

asyncio.run(test_steps())
