import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def verify_global_scroll_motions():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        
        # 1. 페이지 로드
        await page.goto('http://localhost:1351/image/remove-background', wait_until='domcontentloaded')
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        
        # 초기 Hero 진입 및 모션 완료 대기
        await page.wait_for_timeout(1200)
        await page.screenshot(path=str(screenshots_dir / '01_hero_landed.png'))
        print("Captured 01_hero_landed.png")

        # 각 섹션의 offsetTop 동적 수집
        section_tops = await page.evaluate('''() => {
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            const tier6 = document.querySelector('section.grid.grid-cols-1');
            return {
                act1: act1 ? act1.offsetTop - 150 : 650,
                act2: act2 ? act2.offsetTop - 150 : 1500,
                act3: act3 ? act3.offsetTop - 150 : 2500,
                act4: act4 ? act4.offsetTop - 150 : 5000,
                tier6: tier6 ? tier6.offsetTop - 150 : 6800,
            };
        }''')

        # 2. Act 1 (CutoutCurtain) 스크롤 진입
        await page.evaluate(f"document.getElementById('main-content').scrollTo({{ top: {section_tops['act1']}, behavior: 'smooth' }})")
        await page.wait_for_timeout(1400)
        await page.screenshot(path=str(screenshots_dir / '02_act1_curtain_sweep.png'))
        print("Captured 02_act1_curtain_sweep.png")

        # 3. Act 2 (Role Slider) 스크롤 진입
        await page.evaluate(f"document.getElementById('main-content').scrollTo({{ top: {section_tops['act2']}, behavior: 'smooth' }})")
        await page.wait_for_timeout(1400)
        await page.screenshot(path=str(screenshots_dir / '03_act2_role_slider.png'))
        print("Captured 03_act2_role_slider.png")

        # 4. Act 3 (Folder Stacking Cards) 스크롤 진입
        await page.evaluate(f"document.getElementById('main-content').scrollTo({{ top: {section_tops['act3']}, behavior: 'smooth' }})")
        await page.wait_for_timeout(1400)
        await page.screenshot(path=str(screenshots_dir / '04_act3_folder_stack.png'))
        print("Captured 04_act3_folder_stack.png")

        # 5. Act 4 (Benchmark Table) 스크롤 진입
        await page.evaluate(f"document.getElementById('main-content').scrollTo({{ top: {section_tops['act4']}, behavior: 'smooth' }})")
        await page.wait_for_timeout(1400)
        await page.screenshot(path=str(screenshots_dir / '05_act4_benchmark_table.png'))
        print("Captured 05_act4_benchmark_table.png")

        # 6. Tier 6 (FAQ & Sidebar) 스크롤 진입
        await page.evaluate(f"document.getElementById('main-content').scrollTo({{ top: {section_tops['tier6']}, behavior: 'smooth' }})")
        await page.wait_for_timeout(1400)
        await page.screenshot(path=str(screenshots_dir / '06_tier6_faq_sidebar.png'))
        print("Captured 06_tier6_faq_sidebar.png")

        # 7. 5대 섹션 96.0px 황금비 간격 및 clearProps 정밀 실측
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
        
        print("\n==================================================")
        print("[METRICS RESULT] 5 Sections Spacing (Target: 96.0px)")
        print("==================================================")
        all_passed = True
        for k, v in metrics.items():
            diff = abs(v - 96.0)
            status = "PASS" if diff <= 0.1 else f"FAIL (diff: {diff:.1f}px)"
            print(f" - {k}: {v:.1f}px -> {status}")
            if diff > 0.1:
                all_passed = False

        # 8. 인라인 스타일 소거 검사 (clearProps)
        clean_styles = await page.evaluate('''() => {
            const act1Card = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"] .max-w-6xl.mx-auto');
            const act2Card = document.querySelector('[data-module-id="humbleopscomsection_04"] .framer-1d1x0hm');
            const act4Card = document.querySelector('[data-module-id="humbleopscomsection_07"] .framer-1f1pdmq');
            
            return {
                act1_transform: act1Card ? window.getComputedStyle(act1Card).transform : 'null',
                act2_transform: act2Card ? window.getComputedStyle(act2Card).transform : 'null',
                act4_transform: act4Card ? window.getComputedStyle(act4Card).transform : 'null',
            };
        }''')
        print("\n==================================================")
        print("[INTEGRITY VERIFY] clearProps Inline Style Test")
        print("==================================================")
        for k, v in clean_styles.items():
            print(f" - {k}: {v}")

        await browser.close()
        return all_passed

if __name__ == '__main__':
    asyncio.run(verify_global_scroll_motions())
