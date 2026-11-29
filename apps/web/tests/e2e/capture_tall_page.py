import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def capture_tall():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # 1440 너비의 충분한 뷰포트
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        # main-content 전체 스크롤 높이 측정
        scroll_height = await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            return main ? main.scrollHeight : document.body.scrollHeight;
        }''')
        
        # 뷰포트를 전체 높이로 리사이즈하여 롱 스크린샷 캡처
        await page.set_viewport_size({'width': 1440, 'height': scroll_height})
        await page.wait_for_timeout(800)
        
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        out_path = screenshots_dir / 'final_full_tall_page.png'
        
        await page.screenshot(path=str(out_path))
        print(f"Saved {out_path} with height {scroll_height}")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(capture_tall())
