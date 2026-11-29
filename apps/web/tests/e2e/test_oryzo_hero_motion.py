import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def verify_oryzo_hero_motion():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        
        # 페이지 진입 시작
        await page.goto('http://localhost:1351/image/remove-background', wait_until='domcontentloaded')
        
        # 1. 초기 진입 중간 단계 (250ms 시점) 캡처 -> 부유 애니메이션 진행 중
        await page.wait_for_timeout(250)
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        await page.screenshot(path=str(screenshots_dir / 'hero_motion_floating_mid.png'))
        print("Captured hero_motion_floating_mid.png (mid-flight)")

        # 2. 애니메이션 완전 착지 및 clearProps 완료 시점 (1100ms 시점)
        await page.wait_for_timeout(900)
        await page.screenshot(path=str(screenshots_dir / 'hero_motion_landed_final.png'))
        print("Captured hero_motion_landed_final.png (landed & clearProps)")

        # 3. 5대 섹션 황금비 96.0px 간격 실측
        metrics = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            const tier6 = document.querySelector('section.grid.grid-cols-1');
            
            return {
                gap_dropzone_to_act1: act1.getBoundingClientRect().top - dropzone.getBoundingClientRect().bottom,
                gap_act1_to_act2: act2.getBoundingClientRect().top - act1.getBoundingClientRect().bottom,
                gap_act2_to_act3: act3.getBoundingClientRect().top - act2.getBoundingClientRect().bottom,
                gap_act3_to_act4: act4.getBoundingClientRect().top - act3.getBoundingClientRect().bottom,
                gap_act4_to_tier6: tier6.getBoundingClientRect().top - act4.getBoundingClientRect().bottom,
            };
        }''')
        
        print("=== 5대 섹션 황금비 간격 검증 ===")
        for k, v in metrics.items():
            print(f"{k}: {v:.1f}px")

        # 4. 인라인 transform 잔여 여부 검사 (clearProps 작동 확인)
        clean_styles = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const badge = document.querySelector('[class*="gap-2.5"]');
            return {
                dropzone_transform: dropzone ? window.getComputedStyle(dropzone).transform : 'null',
                badge_transform: badge ? window.getComputedStyle(badge).transform : 'null',
            };
        }''')
        print(f"=== clearProps 무결성: dropzone={clean_styles['dropzone_transform']}, badge={clean_styles['badge_transform']} ===")

        await browser.close()

if __name__ == '__main__':
    asyncio.run(verify_oryzo_hero_motion())
