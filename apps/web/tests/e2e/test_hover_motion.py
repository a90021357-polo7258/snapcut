import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def test_hover():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)

        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)

        # Section 04 위치로 스크롤
        await page.evaluate('''() => {
            const main = document.getElementById('main-content') || window;
            const sec04 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            if (sec04) {
                const rect = sec04.getBoundingClientRect();
                const scrollTop = (main === window ? window.scrollY : main.scrollTop) + rect.top - 60;
                if (main === window) {
                    window.scrollTo(0, scrollTop);
                } else {
                    main.scrollTop = scrollTop;
                }
            }
        }''')
        await page.wait_for_timeout(1000)

        # 뷰어 카드에 마우스 호버
        viewer = page.locator('[data-module-id="humbleopscomsection_04"] .framer-18qtnn').first
        await viewer.hover()
        await page.wait_for_timeout(600)

        out_path = screenshots_dir / "hover_card_lift.png"
        await page.screenshot(path=str(out_path))
        print(f"Captured Hover Lift -> {out_path}")

        await browser.close()

asyncio.run(test_hover())
