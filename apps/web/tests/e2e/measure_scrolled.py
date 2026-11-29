import asyncio
from playwright.async_api import async_playwright

async def check_scrolled():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(500)
        
        # 페이지 전체를 끝까지 부드럽게 스크롤하여 모든 GSAP ScrollTrigger 완료시키기
        await page.evaluate('''async () => {
            const main = document.getElementById('main-content');
            if (main) {
                for (let y = 0; y <= main.scrollHeight; y += 400) {
                    main.scrollTop = y;
                    await new Promise(r => setTimeout(r, 40));
                }
                main.scrollTop = 0;
            }
        }''')
        await page.wait_for_timeout(800)
        
        info = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            const tier6 = document.querySelector('section.grid.grid-cols-1');
            
            return {
                gaps: {
                    dropzone_to_act1: act1.getBoundingClientRect().top - dropzone.getBoundingClientRect().bottom,
                    act1_to_act2: act2.getBoundingClientRect().top - act1.getBoundingClientRect().bottom,
                    act2_to_act3: act3.getBoundingClientRect().top - act2.getBoundingClientRect().bottom,
                    act3_to_act4: act4.getBoundingClientRect().top - act3.getBoundingClientRect().bottom,
                    act4_to_tier6: tier6.getBoundingClientRect().top - act4.getBoundingClientRect().bottom,
                },
                transforms: {
                    act1: window.getComputedStyle(act1).transform,
                    act2: window.getComputedStyle(act2).transform,
                    act3: window.getComputedStyle(act3).transform,
                    act4: window.getComputedStyle(act4).transform,
                    tier6: window.getComputedStyle(tier6).transform,
                }
            };
        }''')
        print("=== Scrolled State Gaps ===")
        for k, v in info['gaps'].items():
            print(f"{k}: {v:.1f}px")
        print("\n=== Transforms ===")
        for k, v in info['transforms'].items():
            print(f"{k}: {v}")
        await browser.close()

if __name__ == '__main__':
    asyncio.run(check_scrolled())
