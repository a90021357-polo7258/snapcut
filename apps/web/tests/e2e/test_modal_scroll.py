import asyncio
from playwright.async_api import async_playwright

async def test():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        for st in [4700, 4800, 4900, 4920, 4950]:
            await page.evaluate(f'''() => {{
                const main = document.getElementById('main-content');
                main.scrollTop = {st};
            }}''')
            await page.wait_for_timeout(300)
            res = await page.evaluate('''() => {
                const cards = document.querySelectorAll('.folder-stack-card');
                return Array.from(cards).map(c => Math.round(c.getBoundingClientRect().top));
            }''')
            print(f'scrollTop {st} -> {res}')
            
        # 4920에서 스크린샷 캡처
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            main.scrollTop = 4920;
        }''')
        await page.wait_for_timeout(500)
        from pathlib import Path
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        screenshot_path = screenshots_dir / 'modal_at_4920.png'
        await page.screenshot(path=str(screenshot_path))
        print(f'Captured {screenshot_path}')
        
        await browser.close()

asyncio.run(test())
