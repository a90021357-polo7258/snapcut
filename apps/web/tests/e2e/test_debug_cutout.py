import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        print("Navigating to http://localhost:1351/image/remove-background ...")
        await page.goto("http://localhost:1351/image/remove-background")
        await page.wait_for_timeout(2000)

        test_img = Path(r"C:\Users\xeon\.gemini\antigravity-ide\brain\0a676d0f-17a3-442b-acee-2679e54800b7\fluffy_pet_before_1789212398483.jpg")
        upload_btn = page.locator("button:has-text('컴퓨터에서 파일 업로드')").first
        
        async with page.expect_file_chooser() as fc_info:
            await upload_btn.click()

        file_chooser = await fc_info.value
        await file_chooser.set_files(str(test_img))
        await page.wait_for_timeout(3000)

        submit_btn = page.locator('button[data-testid="remove-background-submit"]')
        await submit_btn.click()

        # Wait until download button appears (up to 90s)
        dl_btn = page.locator('a[data-testid="remove-background-download"]')
        print("Waiting for download button to appear...")
        await dl_btn.wait_for(state="visible", timeout=90000)
        print("Download button is visible!")

        await page.wait_for_timeout(2000)

        screenshot_path = Path(__file__).resolve().parent / "screenshots" / "final_verified_download.png"
        screenshot_path.parent.mkdir(parents=True, exist_ok=True)
        await page.screenshot(path=str(screenshot_path))
        print(f"Saved screenshot: {screenshot_path}")

        href = await dl_btn.get_attribute("href")
        print(f"Download URL: {href}")

        await browser.close()

if __name__ == "__main__":
    asyncio.run(main())
