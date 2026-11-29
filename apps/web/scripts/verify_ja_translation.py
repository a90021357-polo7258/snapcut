# -*- coding: utf-8 -*-
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        print("Navigating to http://localhost:1351/?tool=perspective-crop...")
        await page.goto("http://localhost:1351/?tool=perspective-crop", wait_until="networkidle")
        await page.wait_for_timeout(1500)

        # 1. Open Language Selector
        print("Clicking Language Selector in TopNav...")
        lang_btn = page.locator('button[title="언어 선택 (Language)"]').first
        if await lang_btn.count() > 0:
            await lang_btn.click()
            await page.wait_for_timeout(600)
            print("Language dropdown opened. Clicking 日本語...")
            ja_item = page.locator('button:has-text("日本語")').first
            if await ja_item.count() > 0:
                await ja_item.click()
                print("Clicked 日本語 item!")
            else:
                print("日本語 item not found, setting localStorage directly")
                await page.evaluate("() => { localStorage.setItem('snapotter-locale', 'ja'); window.location.reload(); }")
        else:
            print("Language button not found, setting localStorage directly")
            await page.evaluate("() => { localStorage.setItem('snapotter-locale', 'ja'); window.location.reload(); }")

        await page.wait_for_timeout(2500)

        artifact_dir = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8"

        # 2. Capture Full Page Screenshot
        print("Capturing full page screenshot...")
        fullpage_path = f"{artifact_dir}\\ja_fullpage_perspective_crop.png"
        await page.screenshot(path=fullpage_path, full_page=True)
        print("Full page saved to", fullpage_path)

        # 3. Capture ACT 1: Showcase
        showcase = page.locator("[data-module-id*='showcase'], section:has-text('CamScanner')").first
        if await showcase.count() > 0:
            await showcase.scroll_into_view_if_needed()
            await page.wait_for_timeout(600)
            await showcase.screenshot(path=f"{artifact_dir}\\ja_act1_showcase.png")
            print("ACT 1 screenshot captured")

        # 4. Capture ACT 3: Differentiators
        sec06 = page.locator("[data-module-id='humbleopscomsection_06']").first
        if await sec06.count() > 0:
            await sec06.scroll_into_view_if_needed()
            await page.wait_for_timeout(600)
            await sec06.screenshot(path=f"{artifact_dir}\\ja_act3_differentiators.png")
            print("ACT 3 screenshot captured")

        # 5. Capture ACT 4: Architecture Table
        sec07 = page.locator("[data-module-id='humbleopscomsection_07']").first
        if await sec07.count() > 0:
            await sec07.scroll_into_view_if_needed()
            await page.wait_for_timeout(600)
            await sec07.screenshot(path=f"{artifact_dir}\\ja_act4_architecture.png")
            print("ACT 4 screenshot captured")

        # 6. Capture ACT 5: Pro Tips
        protips = page.locator("section:has-text('高解像度画像処理'), section:has-text('Pro Image Workflow')").first
        if await protips.count() > 0:
            await protips.scroll_into_view_if_needed()
            await page.wait_for_timeout(600)
            await protips.screenshot(path=f"{artifact_dir}\\ja_act5_protips.png")
            print("ACT 5 screenshot captured")

        # 7. Capture TIER 6: FAQs
        faqs = page.locator("#faq-section").first
        if await faqs.count() > 0:
            await faqs.scroll_into_view_if_needed()
            await page.wait_for_timeout(600)
            await faqs.screenshot(path=f"{artifact_dir}\\ja_tier6_faqs.png")
            print("TIER 6 FAQ screenshot captured")

        await browser.close()
        print("All verification screenshots completed successfully!")

if __name__ == "__main__":
    asyncio.run(main())
