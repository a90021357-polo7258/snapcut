import asyncio
import json
import os
import sys
from pathlib import Path
from playwright.async_api import async_playwright

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

async def run_audit():
    results = {
        "url": "http://localhost:1351/image/remove-background",
        "console_errors": [],
        "console_warnings": [],
        "failed_requests": [],
        "sections_found": {},
        "broken_images": [],
        "horizontal_overflow": {},
        "modals_status": {},
        "overall_status": "PENDING"
    }

    screenshots_dir = Path(__file__).resolve().parent / "screenshots"
    screenshots_dir.mkdir(parents=True, exist_ok=True)

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(viewport={'width': 1440, 'height': 900})
        page = await context.new_page()

        # 콘솔 및 네트워크 리스너 등록
        page.on("console", lambda msg: (
            results["console_errors"].append(f"[{msg.type}] {msg.text}") if msg.type in ["error"]
            else results["console_warnings"].append(f"[{msg.type}] {msg.text}") if msg.type in ["warning"]
            else None
        ))
        page.on("pageerror", lambda err: results["console_errors"].append(f"[pageerror] {str(err)}"))
        page.on("requestfailed", lambda req: results["failed_requests"].append(f"{req.url} - {req.failure}"))

        print("[AUDIT] 1. 페이지 로드 시작...")
        try:
            resp = await page.goto(results["url"], wait_until="networkidle", timeout=15000)
            results["http_status"] = resp.status if resp else None
        except Exception as e:
            results["console_errors"].append(f"[goto_error] {str(e)}")

        await page.wait_for_timeout(2000)

        # 2. 섹션 요소 탐색
        print("[AUDIT] 2. 섹션 구조 분석...")
        selectors = {
            "hero_workbench": "main, [data-testid='tool-workspace'], .tool-workspace",
            "cutout_curtain": "[data-module-id='omnisnap-cutoutcurtain-v1']",
            "humbleops_04": "[data-module-id='humbleopscomsection_04']",
            "humbleops_06": "[data-module-id='humbleopscomsection_06']",
            "humbleops_07": "[data-module-id='humbleopscomsection_07']",
            "faq_section": "section:has(h3:has-text('자주 묻는 질문'))",
        }

        for name, sel in selectors.items():
            loc = page.locator(sel)
            cnt = await loc.count()
            results["sections_found"][name] = cnt > 0
            if cnt > 0:
                box = await loc.first.bounding_box()
                results["sections_found"][f"{name}_box"] = box

        # 3. 깨진 이미지 점검
        print("[AUDIT] 3. 깨진 이미지 점검...")
        images = await page.evaluate('''() => {
            const imgs = Array.from(document.querySelectorAll('img'));
            return imgs.map(img => ({
                src: img.src,
                naturalWidth: img.naturalWidth,
                naturalHeight: img.naturalHeight,
                complete: img.complete,
                alt: img.alt,
                visible: img.offsetParent !== null
            }));
        }''')
        for img in images:
            if img["complete"] and img["naturalWidth"] == 0 and img["visible"]:
                results["broken_images"].append(img["src"])

        # 4. 가로 스크롤 누수 점검 (데스크톱 1440)
        print("[AUDIT] 4. 가로 스크롤 누수 점검 (1440px)...")
        overflow_1440 = await page.evaluate('''() => {
            return {
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth,
                hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
            };
        }''')
        results["horizontal_overflow"]["1440px"] = overflow_1440

        # 전체 페이지 상단 스크린샷
        await page.screenshot(path=str(screenshots_dir / "audit_top_desktop.png"))

        # 5. Section 04 인터랙션 & 뷰어 모달 점검
        print("[AUDIT] 5. HumbleopsComSection_04 인터랙션 및 뷰어 점검...")
        sec04 = page.locator("[data-module-id='humbleopscomsection_04']")
        if await sec04.count() > 0:
            await sec04.scroll_into_view_if_needed()
            await page.wait_for_timeout(1000)
            await page.screenshot(path=str(screenshots_dir / "audit_section04_tab0.png"))

            # 탭 1 (클릭하여 모달 A WebGPU 마스크 열기)
            tab1_btn = sec04.locator("button:has-text('미세 누끼')")
            if await tab1_btn.count() > 0:
                await tab1_btn.first.click()
                await page.wait_for_timeout(1000)
                # 모달 열기 버튼 찾기
                modal_trigger = sec04.locator("button:has-text('WebGPU 알파 마스크')")
                if await modal_trigger.count() > 0:
                    await modal_trigger.first.click()
                    await page.wait_for_timeout(800)
                    results["modals_status"]["modal_a_webgpu"] = "OPENED"
                    await page.screenshot(path=str(screenshots_dir / "audit_modal_a_active.png"))
                    # 닫기 버튼
                    close_btn = page.locator("button:has-text('닫기'), button[aria-label='Close'], button:has-text('✕')")
                    if await close_btn.count() > 0:
                        await close_btn.first.click()
                        await page.wait_for_timeout(500)

            # 탭 4 (유리병 굴절)
            tab4_btn = sec04.locator("button:has-text('유리 투명체')")
            if await tab4_btn.count() > 0:
                await tab4_btn.first.click()
                await page.wait_for_timeout(1000)
                modal_trigger2 = sec04.locator("button:has-text('실시간 굴절')")
                if await modal_trigger2.count() > 0:
                    await modal_trigger2.first.click()
                    await page.wait_for_timeout(800)
                    results["modals_status"]["modal_b_refraction"] = "OPENED"
                    await page.screenshot(path=str(screenshots_dir / "audit_modal_b_active.png"))
                    close_btn = page.locator("button:has-text('닫기'), button[aria-label='Close'], button:has-text('✕')")
                    if await close_btn.count() > 0:
                        await close_btn.first.click()
                        await page.wait_for_timeout(500)

        # 6. Section 06 폴더 스태킹 점검
        print("[AUDIT] 6. Section 06 폴더 스태킹 점검...")
        sec06 = page.locator("[data-module-id='humbleopscomsection_06']")
        if await sec06.count() > 0:
            await sec06.scroll_into_view_if_needed()
            await page.wait_for_timeout(1000)
            await page.screenshot(path=str(screenshots_dir / "audit_section06_stack.png"))

        # 7. Section 07 비교표 점검
        print("[AUDIT] 7. Section 07 비교표 점검...")
        sec07 = page.locator("[data-module-id='humbleopscomsection_07']")
        if await sec07.count() > 0:
            await sec07.scroll_into_view_if_needed()
            await page.wait_for_timeout(800)
            await page.screenshot(path=str(screenshots_dir / "audit_section07_table.png"))

        # 8. 모바일 뷰포트(375px) 누수 점검
        print("[AUDIT] 8. 모바일 뷰포트(375px) 누수 점검...")
        await page.set_viewport_size({'width': 375, 'height': 812})
        await page.goto(results["url"], wait_until="networkidle")
        await page.wait_for_timeout(1500)
        overflow_375 = await page.evaluate('''() => {
            return {
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth,
                hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
            };
        }''')
        results["horizontal_overflow"]["375px"] = overflow_375
        await page.screenshot(path=str(screenshots_dir / "audit_mobile_375.png"))

        await browser.close()

    results["overall_status"] = "PASSED" if len(results["console_errors"]) == 0 and len(results["broken_images"]) == 0 else "WARNINGS_FOUND"
    
    out_json = screenshots_dir / "audit_report_raw.json"
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    
    print("\n========================================================")
    print("📊 [실시간 E2E 정밀 감사 결과 보고]")
    print(f"  • 상태: {results['overall_status']}")
    print(f"  • 콘솔 에러: {len(results['console_errors'])}건")
    if results['console_errors']:
        for ce in results['console_errors'][:5]:
            print(f"    - {ce}")
    print(f"  • 콘솔 경고: {len(results['console_warnings'])}건")
    print(f"  • 깨진 이미지: {len(results['broken_images'])}개")
    if results['broken_images']:
        for bi in results['broken_images']:
            print(f"    - {bi}")
    print(f"  • 가로 스크롤 누수 (1440px): {results['horizontal_overflow'].get('1440px')}")
    print(f"  • 가로 스크롤 누수 (375px): {results['horizontal_overflow'].get('375px')}")
    print(f"  • 섹션 감지 상태: {results['sections_found']}")
    print(f"  • 모달 동작 상태: {results['modals_status']}")
    print("========================================================\n")

if __name__ == "__main__":
    asyncio.run(run_audit())
