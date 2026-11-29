import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def verify_motion_and_modals():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        await page.wait_for_timeout(1000)

        # 1. 초기 5대 섹션 간격 측정 (모션 주입 후에도 96.0px 유지되는지 확인)
        metrics = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            const tier6 = document.querySelector('section.grid.grid-cols-1');
            
            return {
                dropzone_to_act1: act1.getBoundingClientRect().top - dropzone.getBoundingClientRect().bottom,
                act1_to_act2: act2.getBoundingClientRect().top - act1.getBoundingClientRect().bottom,
                act2_to_act3: act3.getBoundingClientRect().top - act2.getBoundingClientRect().bottom,
                act3_to_act4: act4.getBoundingClientRect().top - act3.getBoundingClientRect().bottom,
                act4_to_tier6: tier6.getBoundingClientRect().top - act4.getBoundingClientRect().bottom,
            };
        }''')
        print("=== 1. 5대 섹션 황금비 간격 검증 ===")
        for k, v in metrics.items():
            print(f"{k}: {v:.1f}px")

        # 2. 스크롤 다운 1500px -> Directional Bar는 숨김 상태여야 함
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            main.scrollTop = 1500;
        }''')
        await page.wait_for_timeout(400)
        
        # 3. 위로 100px 역스크롤 (1500 -> 1400) -> Directional Floating Bar 나타남 검증
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            main.scrollTop = 1400;
        }''')
        await page.wait_for_timeout(600)
        
        has_floating_bar = await page.evaluate('''() => {
            const bar = document.querySelector('.pointer-events-auto.flex.items-center');
            return bar ? true : false;
        }''')
        print(f"=== 2. 스크롤 업 감지 플로팅 바 활성화: {has_floating_bar} ===")

        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        await page.screenshot(path=str(screenshots_dir / 'test_motion_floating_bar.png'))

        # 4. 70% 스크롤 깊이 도달 (예: scrollTop = 5200) -> ScrollDepthModalCTA 활성화 검증
        await page.evaluate('''() => {
            const main = document.getElementById('main-content');
            main.scrollTop = Math.floor((main.scrollHeight - main.clientHeight) * 0.75);
        }''')
        await page.wait_for_timeout(800)

        has_cta_modal = await page.evaluate('''() => {
            const cta = document.querySelector('[aria-label="닫기"]');
            return cta ? true : false;
        }''')
        print(f"=== 3. 70% 깊이 도달 CTA 슬라이드인 활성화: {has_cta_modal} ===")
        await page.screenshot(path=str(screenshots_dir / 'test_motion_cta_modal.png'))

        # 5. 헤드라인 및 스크러빙 텍스트 엘리먼트 존재 및 가독성 검증
        text_info = await page.evaluate('''() => {
            const headline = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"] h3');
            const scrubbingP = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"] p');
            return {
                headline_text: headline ? headline.innerText.replace(/\\s+/g, ' ').trim() : '',
                scrubbing_words_count: scrubbingP ? scrubbingP.querySelectorAll('span').length : 0,
            };
        }''')
        print(f"=== 4. 스크롤리텔링 텍스트 파싱 상태 ===")
        print(f"Headline: {text_info['headline_text']}")
        print(f"Scrubbing Words Span Count: {text_info['scrubbing_words_count']}")

        await browser.close()

if __name__ == '__main__':
    asyncio.run(verify_motion_and_modals())
