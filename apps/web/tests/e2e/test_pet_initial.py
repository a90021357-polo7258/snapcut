import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def test_pet_initial():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1200)

        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)

        # CutoutCurtainShowcase 위치로 스크롤
        await page.evaluate('''() => {
            const main = document.getElementById('main-content') || window;
            const curtain = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            if (curtain) {
                const rect = curtain.getBoundingClientRect();
                const scrollTop = (main === window ? window.scrollY : main.scrollTop) + rect.top - 60;
                if (main === window) {
                    window.scrollTo(0, scrollTop);
                } else {
                    main.scrollTop = scrollTop;
                }
            }
        }''')
        await page.wait_for_timeout(1000)

        out_path = screenshots_dir / "pet_initial_view.png"
        await page.screenshot(path=str(out_path))
        print(f"Captured Pet Initial View -> {out_path}")

        await browser.close()

asyncio.run(test_pet_initial())
