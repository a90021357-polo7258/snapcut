import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def measure_and_capture():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)
        
        # 각 섹션 위치 및 간격 정밀 측정
        metrics = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            const tier6 = document.querySelector('section.grid.grid-cols-1');
            
            const getBox = el => el ? el.getBoundingClientRect() : null;
            
            return {
                gap_dropzone_to_act1: act1.getBoundingClientRect().top - dropzone.getBoundingClientRect().bottom,
                gap_act1_to_act2: act2.getBoundingClientRect().top - act1.getBoundingClientRect().bottom,
                gap_act2_to_act3: act3.getBoundingClientRect().top - act2.getBoundingClientRect().bottom,
                gap_act3_to_act4: act4.getBoundingClientRect().top - act3.getBoundingClientRect().bottom,
                gap_act4_to_tier6: tier6.getBoundingClientRect().top - act4.getBoundingClientRect().bottom,
            };
        }''')
        
        print("=== Section Gap Measurements ===")
        for k, v in metrics.items():
            print(f"{k}: {v:.1f}px")
            
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        
        # 스크롤 내리며 3개 구간 캡처
        # 구간 1: 드롭존 ~ Act 1 ~ Act 2
        await page.screenshot(path=str(screenshots_dir / 'spacing_view_1.png'))
        
        # 구간 2: Act 2 ~ Act 3 ~ Act 4
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            if (main) main.scrollTop = 1200;
        }''')
        await page.wait_for_timeout(600)
        await page.screenshot(path=str(screenshots_dir / 'spacing_view_2.png'))
        
        # 구간 3: Act 4 ~ Tier 6 (FAQ)
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            if (main) main.scrollTop = 2800;
        }''')
        await page.wait_for_timeout(600)
        await page.screenshot(path=str(screenshots_dir / 'spacing_view_3.png'))
        
        await browser.close()

if __name__ == '__main__':
    asyncio.run(measure_and_capture())
