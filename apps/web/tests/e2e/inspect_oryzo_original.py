import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SCREENSHOTS_DIR = Path(__file__).resolve().parent / "screenshots"
SCREENSHOTS_DIR.mkdir(parents=True, exist_ok=True)

async def inspect_oryzo():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        
        print("[1] Navigating to http://localhost:5173/...")
        await page.goto("http://localhost:5173/#oryzo-ai-v2", wait_until="domcontentloaded")
        
        for i in range(12):
            await page.screenshot(path=str(SCREENSHOTS_DIR / f"oryzo_frame_{i:02d}.png"))
            await asyncio.sleep(0.08)
            
        print("[2] Captured 12 frames of Oryzo v2")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(inspect_oryzo())
