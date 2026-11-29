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
        await page.wait_for_timeout(1000)

        # 1. Switch to Japanese via localStorage for 100% reliable state
        await page.evaluate("() => { localStorage.setItem('snapotter-locale', 'ja'); window.location.reload(); }")
        await page.wait_for_timeout(2500)

        artifact_dir = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8"

        # 2. ACT 1: Universal Showcase
        print("Capturing ACT 1...")
        h2 = page.locator("h2").first
        if await h2.count() > 0:
            await h2.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            # Find the parent wrapper of showcase
            showcase_parent = page.locator(".w-full.relative.py-8, .space-y-8:has(h2)").first
            if await showcase_parent.count() > 0:
                await showcase_parent.screenshot(path=f"{artifact_dir}\\ja_act1_showcase.png")
            else:
                await h2.screenshot(path=f"{artifact_dir}\\ja_act1_showcase.png")
            print("ACT 1 captured!")

        # 3. ACT 2: Pipeline Slider
        print("Capturing ACT 2...")
        sec04 = page.locator("[data-module-id='humbleopscomsection_04']").first
        if await sec04.count() > 0:
            await sec04.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            await sec04.screenshot(path=f"{artifact_dir}\\ja_act2_pipeline.png")
            print("ACT 2 captured!")

        # 4. ACT 3: Differentiators
        print("Capturing ACT 3...")
        sec06 = page.locator("[data-module-id='humbleopscomsection_06']").first
        if await sec06.count() > 0:
            await sec06.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            await sec06.screenshot(path=f"{artifact_dir}\\ja_act3_differentiators.png")
            print("ACT 3 captured!")

        # 5. ACT 4: Architecture Table
        print("Capturing ACT 4...")
        sec07 = page.locator("[data-module-id='humbleopscomsection_07']").first
        if await sec07.count() > 0:
            await sec07.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            await sec07.screenshot(path=f"{artifact_dir}\\ja_act4_architecture.png")
            print("ACT 4 captured!")

        # 6. ACT 5: Pro Tips
        print("Capturing ACT 5...")
        protips = page.locator("section:has-text('高解像度画像処理')").first
        if await protips.count() > 0:
            await protips.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            await protips.screenshot(path=f"{artifact_dir}\\ja_act5_protips.png")
            print("ACT 5 captured!")

        # 7. TIER 6: FAQs
        print("Capturing TIER 6...")
        faqs = page.locator("#faq-section").first
        if await faqs.count() > 0:
            await faqs.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            await faqs.screenshot(path=f"{artifact_dir}\\ja_tier6_faqs.png")
            print("TIER 6 captured!")

        await browser.close()
        print("All screenshots successfully captured!")

if __name__ == "__main__":
    asyncio.run(main())

