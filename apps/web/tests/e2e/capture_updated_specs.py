import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={"width": 1440, "height": 900},
            device_scale_factor=1.5
        )
        page = await context.new_page()
        
        await page.goto("http://localhost:1351/image/remove-background", wait_until="networkidle", timeout=30000)
        await page.wait_for_timeout(2000)
        
        out_dir = Path(r"C:\Users\xeon\.gemini\antigravity-ide\brain\0a676d0f-17a3-442b-acee-2679e54800b7")
        
        # 1. 상단 드롭존 및 설정 영역 캡처
        hero_panel = page.locator('main').first
        if await hero_panel.count() > 0:
            await page.screenshot(path=str(out_dir / "verified_hybrid_hero_view.png"), full_page=False)
            print("Hero screenshot saved!")
        
        # 2. 쇼케이스 캡처
        showcase = page.locator('[data-module-id="omnisnap-cutoutcurtain-v1"]')
        if await showcase.count() > 0:
            await showcase.scroll_into_view_if_needed()
            await page.wait_for_timeout(1000)
            await showcase.screenshot(path=str(out_dir / "verified_hybrid_showcase.png"))
            print("Showcase screenshot saved!")
            
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
