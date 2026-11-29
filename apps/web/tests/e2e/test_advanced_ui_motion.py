import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 950})
        page = await context.new_page()

        print("1. 접속: http://localhost:1351/image/remove-background ...")
        await page.goto("http://localhost:1351/image/remove-background")
        await page.wait_for_timeout(2000)

        screenshots_dir = Path(__file__).resolve().parent / "screenshots"
        screenshots_dir.mkdir(parents=True, exist_ok=True)

        # 이미지 업로드
        test_img = Path(r"C:\Users\xeon\.gemini\antigravity-ide\brain\0a676d0f-17a3-442b-acee-2679e54800b7\fluffy_pet_before_1789212398483.jpg")
        upload_btn = page.locator("button:has-text('컴퓨터에서 파일 업로드')").first
        
        async with page.expect_file_chooser() as fc_info:
            await upload_btn.click()

        file_chooser = await fc_info.value
        await file_chooser.set_files(str(test_img))
        await page.wait_for_timeout(3000)

        # 업로드 직후 사이드바 UI 캡처
        await page.screenshot(path=str(screenshots_dir / "01_uploaded_sidebar_bento.png"))
        print("01_uploaded_sidebar_bento.png 저장 완료")

        # 피사체 'Products' 버튼 호버
        products_btn = page.locator("button:has-text('Products')").first
        await products_btn.hover()
        await page.wait_for_timeout(600)
        await page.screenshot(path=str(screenshots_dir / "02_products_hover_motion.png"))
        print("02_products_hover_motion.png 저장 완료")

        # '배경 제거' 버튼 호버
        submit_btn = page.locator('button[data-testid="remove-background-submit"]')
        await submit_btn.hover()
        await page.wait_for_timeout(600)
        await page.screenshot(path=str(screenshots_dir / "03_submit_hover_motion.png"))
        print("03_submit_hover_motion.png 저장 완료")

        # 배경 제거 실행
        await submit_btn.click()
        print("누끼 연산 시작... ReviewPanel 다운로드 독 대기 중 (최대 90초)")

        dl_btn = page.locator('button[data-download-button]')
        await dl_btn.wait_for(state="visible", timeout=90000)
        print("누끼 연산 완료! 메인 다운로드 버튼 활성화 감지")
        await page.wait_for_timeout(2000)

        # 연산 완료 후 전체 페이지 캡처 (WebGPU HUD 뱃지 + ReviewPanel 다운로드 독)
        await page.screenshot(path=str(screenshots_dir / "04_cutout_complete_dock.png"))
        print("04_cutout_complete_dock.png 저장 완료")

        # 추천 도구 체이닝 카드 1번 호버
        first_chain_card = page.locator("a:has-text('WebP / JPG 포맷 변환'), a:has-text('이미지 고효율 압축')").first
        if await first_chain_card.count() > 0:
            await first_chain_card.hover()
            await page.wait_for_timeout(600)
            await page.screenshot(path=str(screenshots_dir / "05_tool_chaining_hover.png"))
            print("05_tool_chaining_hover.png 저장 완료")

        # 메인 다운로드 버튼 호버
        main_dl_btn = page.locator('button[data-download-button]')
        if await main_dl_btn.count() > 0:
            await main_dl_btn.hover()
            await page.wait_for_timeout(600)
            await page.screenshot(path=str(screenshots_dir / "06_main_download_hover.png"))
            print("06_main_download_hover.png 저장 완료")

        print("모든 E2E 시각 검증 캡처 완료!")
        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
