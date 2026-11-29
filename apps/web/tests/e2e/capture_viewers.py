import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def capture():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1500)
        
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
        await page.wait_for_timeout(1200)

        tabs = [
            ("인물·헤어 초정밀 누끼", "tab_0_hair_scan.png"),
            ("이커머스 제품·상품 누끼", "tab_1_product_shadow.png"),
            ("전자 서명·직인 투명화", "tab_2_stamp_vector.png"),
            ("대량 배치(Batch) 자동화", "tab_3_batch_queue.png"),
            ("엔터프라이즈 WebGPU SDK", "tab_4_enterprise_terminal.png"),
        ]

        for tab_name, filename in tabs:
            tab_el = page.locator(f'text={tab_name}').first
            if await tab_el.count() > 0:
                await tab_el.click()
                await page.wait_for_timeout(1200)
                
            out_path = screenshots_dir / filename
            await page.screenshot(path=str(out_path))
            print(f'Captured [{tab_name}] -> {out_path}')
        
        await browser.close()

asyncio.run(capture())
