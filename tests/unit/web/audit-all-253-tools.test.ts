// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { TOOLS, CATEGORIES } from "@snapotter/shared";
import { toolRegistry, getToolRegistryEntry } from "@/lib/tool-registry";
import { TOOL_DISPLAY_MODES } from "@/lib/tool-display-modes";

describe("253개 전 도구 전수 정밀 감사 (Full Spectrum Tool Audit)", () => {
  it("[1] 도구 총 수량 및 고유성 검증 (Unique ID Check)", () => {
    expect(TOOLS.length).toBeGreaterThanOrEqual(200);
    const idSet = new Set<string>();
    const duplicates: string[] = [];

    for (const tool of TOOLS) {
      if (idSet.has(tool.id)) {
        duplicates.push(tool.id);
      }
      idSet.add(tool.id);
    }

    expect(duplicates, `중복된 도구 ID 발견: ${duplicates.join(", ")}`).toHaveLength(0);
    console.log(`[전수 검사 1] 총 도구 수: ${TOOLS.length}개 / 중복 0개 확인`);
  });

  it("[2] 도구 레지스트리 (toolRegistry) 전수 1:1 매핑 및 Settings 마운트 검증", () => {
    const unmapped: string[] = [];
    const missingSettings: string[] = [];
    const missingDisplayMode: string[] = [];

    for (const tool of TOOLS) {
      const entry = getToolRegistryEntry(tool.id);
      if (!entry) {
        unmapped.push(tool.id);
        continue;
      }
      if (!entry.Settings) {
        missingSettings.push(tool.id);
      }
      if (!entry.displayMode) {
        missingDisplayMode.push(tool.id);
      }
    }

    expect(unmapped, `레지스트리 미등록 도구: ${unmapped.join(", ")}`).toHaveLength(0);
    expect(missingSettings, `Settings 컴포넌트 누락: ${missingSettings.join(", ")}`).toHaveLength(0);
    expect(missingDisplayMode, `displayMode 누락: ${missingDisplayMode.join(", ")}`).toHaveLength(0);

    console.log(`[전수 검사 2] 레지스트리 1:1 매핑: ${TOOLS.length} / ${TOOLS.length} 완료 (누락 0개)`);
  });

  it("[3] UI 라우트 규격 및 유효성 전수 검증", () => {
    const invalidRoutes: string[] = [];

    for (const tool of TOOLS) {
      if (!tool.route || typeof tool.route !== "string" || !tool.route.startsWith("/")) {
        invalidRoutes.push(`${tool.id} (route: ${tool.route})`);
      }
    }

    expect(invalidRoutes, `비정상 라우트: ${invalidRoutes.join(", ")}`).toHaveLength(0);
    console.log(`[전수 검사 3] 라우팅 유효성: ${TOOLS.length} / ${TOOLS.length} 전수 정상`);
  });

  it("[4] 모달리티 및 허용 입력 포맷 (acceptedInputs) 전수 검증", () => {
    const modalityCount: Record<string, number> = {};
    const missingInputs: string[] = [];

    for (const tool of TOOLS) {
      const mod = tool.modality || "unknown";
      modalityCount[mod] = (modalityCount[mod] || 0) + 1;

      if (!tool.acceptedInputs || tool.acceptedInputs.length === 0) {
        // 일부 생성형 및 전체 포맷 번들 도구는 입력 제한이 없거나 와일드카드임
        if (
          tool.id !== "qr-generate" &&
          tool.id !== "barcode-generate" &&
          tool.id !== "html-to-image" &&
          tool.id !== "create-zip"
        ) {
          missingInputs.push(tool.id);
        }
      }
    }

    expect(missingInputs, `acceptedInputs 미지정 도구: ${missingInputs.join(", ")}`).toHaveLength(0);
    console.log(`[전수 검사 4] 253개 도구 모달리티 분포:`, JSON.stringify(modalityCount, null, 2));
  });

  it("[5] 카테고리 분류 및 카테고리 매핑 무결성 검증", () => {
    const validCategoryIds = new Set(CATEGORIES.map((c) => c.id));
    const invalidCategoryTools: string[] = [];

    for (const tool of TOOLS) {
      if (!validCategoryIds.has(tool.category)) {
        invalidCategoryTools.push(`${tool.id} (category: ${tool.category})`);
      }
    }

    expect(invalidCategoryTools, `잘못된 카테고리 지정 도구: ${invalidCategoryTools.join(", ")}`).toHaveLength(0);
    console.log(`[전수 검사 5] 카테고리 매핑: ${TOOLS.length} / ${TOOLS.length} 정상`);
  });
});
