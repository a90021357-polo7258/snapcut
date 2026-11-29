import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def capture_tabs():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(800)
        
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        
        # 1. 내 컴퓨터
        tab_buttons = page.locator('button:has-text("1. 내 컴퓨터"), button:has-text("2. 클립보드"), button:has-text("3. 웹 URL"), button:has-text("4. 내 보관함")')
        
        tabs = [
            ("tab_1_file.png", "1. 내 컴퓨터"),
            ("tab_2_clipboard.png", "2. 클립보드"),
            ("tab_3_url.png", "3. 웹 URL"),
            ("tab_4_library.png", "4. 내 보관함")
        ]
        
        for filename, label in tabs:
            btn = page.locator(f'button:has-text("{label}")')
            await btn.hover()
            await page.wait_for_timeout(400)
            path = screenshots_dir / filename
            await page.screenshot(path=str(path))
            print(f'Captured {path}')
            
        await browser.close()

if __name__ == '__main__':
    asyncio.run(capture_tabs())
