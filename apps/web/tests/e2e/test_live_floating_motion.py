import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SCREENSHOTS_DIR = Path(__file__).resolve().parent / "screenshots"
SCREENSHOTS_DIR.mkdir(parents=True, exist_ok=True)

async def verify_live_floating_motion():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1440, "height": 900})
        page = await context.new_page()

        print("[1] Navigating to http://localhost:1351/image/remove-background...")
        await page.goto("http://localhost:1351/image/remove-background", wait_until="domcontentloaded")

        # Wait for the H1 element to mount after AI featuresLoaded resolves
        print("[2] Waiting for H1 mounting (AI features resolve)...")
        await page.wait_for_selector("h1", timeout=8000)

        # Sample transformation values rapidly during the 1.0s timeline
        print("[3] Sampling timeline state...")
        mid_flight_captured = False
        
        for step in range(20):
            state = await page.evaluate('''() => {
                const title = document.querySelector('h1');
                const card = document.querySelector('.relative.group.mb-0');
                const badge = document.querySelector('[class*="gap-2.5"]');
                return {
                    title_op: title ? window.getComputedStyle(title).opacity : '1',
                    title_tf: title ? window.getComputedStyle(title).transform : 'none',
                    card_op: card ? window.getComputedStyle(card).opacity : '1',
                    card_tf: card ? window.getComputedStyle(card).transform : 'none',
                    badge_op: badge ? window.getComputedStyle(badge).opacity : '1',
                };
            }''')

            # If any element has opacity < 0.95 or transform != none, capture mid flight!
            if (state['title_op'] != '1' or state['title_tf'] != 'none' or state['card_tf'] != 'none') and not mid_flight_captured:
                await page.screenshot(path=str(SCREENSHOTS_DIR / "live_floating_mid.png"))
                print(f"  --> Captured mid-flight at step {step}: title_tf={state['title_tf']}, card_tf={state['card_tf']}, title_op={state['title_op']}")
                mid_flight_captured = True

            await asyncio.sleep(0.06)

        # Wait for timeline completion
        await asyncio.sleep(0.5)
        await page.screenshot(path=str(SCREENSHOTS_DIR / "live_floating_landed.png"))
        print("[4] Captured final landed frame (live_floating_landed.png)")

        # Verify 5-slide 96.0px Golden Gap
        metrics = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const act1 = document.querySelector('[data-module-id="omnisnap-cutoutcurtain-v1"]');
            const act2 = document.querySelector('[data-module-id="humbleopscomsection_04"]');
            const act3 = document.querySelector('[data-module-id="humbleopscomsection_06"]');
            const act4 = document.querySelector('[data-module-id="humbleopscomsection_07"]');
            const tier6 = document.querySelector('section.grid.grid-cols-1');
            if (!dropzone || !act1 || !act2 || !act3 || !act4 || !tier6) return null;
            return {
                gap_dropzone_to_act1: act1.getBoundingClientRect().top - dropzone.getBoundingClientRect().bottom,
                gap_act1_to_act2: act2.getBoundingClientRect().top - act1.getBoundingClientRect().bottom,
                gap_act2_to_act3: act3.getBoundingClientRect().top - act2.getBoundingClientRect().bottom,
                gap_act3_to_act4: act4.getBoundingClientRect().top - act3.getBoundingClientRect().bottom,
                gap_act4_to_tier6: tier6.getBoundingClientRect().top - act4.getBoundingClientRect().bottom,
            };
        }''')
        
        print("=== 5대 섹션 황금비 간격 검증 ===")
        if metrics:
            for k, v in metrics.items():
                print(f"  {k}: {v:.1f}px")

        # Verify cleanProps
        clean_styles = await page.evaluate('''() => {
            const dropzone = document.querySelector('.relative.group.mb-0');
            const title = document.querySelector('h1');
            return {
                dropzone_transform: dropzone ? window.getComputedStyle(dropzone).transform : 'null',
                title_transform: title ? window.getComputedStyle(title).transform : 'null',
            };
        }''')
        print(f"=== clearProps 무결성: dropzone={clean_styles['dropzone_transform']}, title={clean_styles['title_transform']} ===")

        await browser.close()

if __name__ == '__main__':
    asyncio.run(verify_live_floating_motion())
