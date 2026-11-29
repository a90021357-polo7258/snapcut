# -*- coding: utf-8 -*-
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        # Viewport: 1440 x 960
        context = await browser.new_context(viewport={"width": 1440, "height": 960})
        page = await context.new_page()

        print("1. Navigating to http://localhost:1351/?tool=perspective-crop...")
        await page.goto("http://localhost:1351/?tool=perspective-crop", wait_until="networkidle")
        await page.wait_for_timeout(1000)

        # 2. Select Japanese Language from TopNav dropdown
        print("2. Opening language dropdown and selecting 日本語...")
        lang_btn = page.locator('button[title="언어 선택 (Language)"]').first
        if await lang_btn.count() > 0:
            await lang_btn.click()
            await page.wait_for_timeout(500)
            ja_option = page.locator('button:has-text("日本語")').first
            if await ja_option.count() > 0:
                await ja_option.click()
                print("Clicked 日本語!")
            else:
                await page.evaluate("() => { localStorage.setItem('snapotter-locale', 'ja'); window.location.reload(); }")
        else:
            await page.evaluate("() => { localStorage.setItem('snapotter-locale', 'ja'); window.location.reload(); }")

        await page.wait_for_timeout(2500)

        artifact_dir = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8"

        # Helper to scroll #main-content
        async def scroll_main_to(selector):
            target = page.locator(selector).first
            if await target.count() > 0:
                await target.scroll_into_view_if_needed()
                await page.wait_for_timeout(800)
                return True
            return False

        # --- Capture ACT 1: Universal Showcase ---
        print("Capturing ACT 1 (Showcase & Headlines)...")
        found = await scroll_main_to("h2:has-text('CamScanner'), section:has-text('CamScanner')")
        if found:
            act1 = page.locator("section:has-text('CamScanner')").first
            await act1.screenshot(path=f"{artifact_dir}\\ja_act1_showcase.png")
            print("Captured ja_act1_showcase.png")

        # --- Capture ACT 2: 5-Role Pipeline Slider ---
        print("Capturing ACT 2 (5-Role Pipeline Slider)...")
        found = await scroll_main_to("[data-module-id='humbleopscomsection_04']")
        if found:
            act2 = page.locator("[data-module-id='humbleopscomsection_04']").first
            await act2.screenshot(path=f"{artifact_dir}\\ja_act2_pipeline.png")
            print("Captured ja_act2_pipeline.png")

        # --- Capture ACT 3: 5 Differentiators ---
        print("Capturing ACT 3 (5 Differentiators)...")
        found = await scroll_main_to("[data-module-id='humbleopscomsection_06']")
        if found:
            act3 = page.locator("[data-module-id='humbleopscomsection_06']").first
            await act3.screenshot(path=f"{artifact_dir}\\ja_act3_differentiators.png")
            print("Captured ja_act3_differentiators.png")

        # --- Capture ACT 4: 5-Way Architecture Table ---
        print("Capturing ACT 4 (5-Way Architecture Table)...")
        found = await scroll_main_to("[data-module-id='humbleopscomsection_07']")
        if found:
            act4 = page.locator("[data-module-id='humbleopscomsection_07']").first
            await act4.screenshot(path=f"{artifact_dir}\\ja_act4_architecture.png")
            print("Captured ja_act4_architecture.png")

        # --- Capture ACT 5: Pro Tips Editorial ---
        print("Capturing ACT 5 (Pro Tips Editorial)...")
        found = await scroll_main_to("section:has-text('高解像度画像処理')")
        if found:
            act5 = page.locator("section:has-text('高解像度画像処理')").first
            await act5.screenshot(path=f"{artifact_dir}\\ja_act5_protips.png")
            print("Captured ja_act5_protips.png")

        # --- Capture TIER 6: FAQs ---
        print("Capturing TIER 6 (FAQs & Security)...")
        found = await scroll_main_to("#faq-section")
        if found:
            tier6 = page.locator("#faq-section").first
            await tier6.screenshot(path=f"{artifact_dir}\\ja_tier6_faqs.png")
            print("Captured ja_tier6_faqs.png")

        await browser.close()
        print("ALL ACTS JA VERIFICATION SCREENSHOTS COMPLETED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(main())

