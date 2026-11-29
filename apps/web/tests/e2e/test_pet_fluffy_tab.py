import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def verify_pet_fluffy_tab():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={'width': 1440, 'height': 900})
        
        await page.goto('http://localhost:1351/image/remove-background', wait_until='networkidle')
        
        # Act 1 (CutoutCurtain) 위치로 스크롤
        await page.evaluate('''() => {
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            if (act1) {
                const scroller = document.getElementById('main-content');
                if (scroller) scroller.scrollTo({ top: act1.offsetTop - 120, behavior: 'instant' });
            }
        }''')
        await page.wait_for_timeout(1000)
        
        # '반려동물 미세 털' 버튼 클릭
        pet_button = page.locator('button:has-text("반려동물 미세 털")')
        await pet_button.click()
        await page.wait_for_timeout(1000)
        
        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)
        screenshot_path = screenshots_dir / 'verified_pet_fluffy_cutout.png'
        
        await page.screenshot(path=str(screenshot_path))
        print(f"Captured {screenshot_path.name}")
        
        # 렌더링된 이미지 src 및 태그 검증
        info = await page.evaluate('''() => {
            const beforeImg = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"] img[alt*="공원 잔디 배경"]');
            const afterImg = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"] img[alt*="솜털 가닥 정밀 분리"]');
            const activeBtn = document.querySelector('button.text-\\[\\#ff4000\\]');
            return {
                beforeFound: !!beforeImg,
                afterFound: !!afterImg,
                activeBtnText: activeBtn ? activeBtn.innerText.trim() : null
            };
        }''')
        print("DOM Verification:", info)
        
        await browser.close()
        return info

if __name__ == '__main__':
    asyncio.run(verify_pet_fluffy_tab())
