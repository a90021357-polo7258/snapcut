import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def capture_top():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        screenshot_path = screenshots_dir / 'hero_dropzone_upgraded.png'
        await page.screenshot(path=str(screenshot_path))
        print(f'Captured {screenshot_path}')
        await browser.close()

if __name__ == '__main__':
    asyncio.run(capture_top())
