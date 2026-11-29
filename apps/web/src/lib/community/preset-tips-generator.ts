/**
 * SNAP CUT 크리에이터 광장 · 파이프라인 실전 활용팁 & SEO 태그 지능형 자동 생성기
 * ---------------------------------------------------------------------------
 * 파이프라인의 체이닝 노드(도구 조합)를 시맨틱 분석하여:
 * 1. 실무에서 바로 통하는 전문 BLUF 요약 및 실전 활용 팁(Description) 생성
 * 2. 구글/네이버 검색 노출 및 광장 필터링에 최적화된 검색 태그(Keywords) 추천
 * 3. 최적 업종 카테고리(Category) 자동 판별
 * ---------------------------------------------------------------------------
 */

import type { CommunityCategory } from "@/types/community";
import { TOOL_LABELS_KO } from "@/lib/community/adsense-manuscript-engine";

export interface GeneratedPresetAdvice {
  title: string;
  description: string;
  category: CommunityCategory;
  tags: string[];
  recommendedTagChips: string[];
}

export function generatePresetTipsAndTags(
  steps: Array<{ toolId: string; settings?: Record<string, any> }>,
  customTitle?: string
): GeneratedPresetAdvice {
  const toolIds = steps.map((s) => s.toolId.toLowerCase());
  const toolNames = steps.map((s) => TOOL_LABELS_KO[s.toolId] || s.toolId);
  const chainStr = toolNames.join(" ➔ ");

  // 1. 도구 특징 감지
  const hasMetadata = toolIds.some((t) => t.includes("strip") || t.includes("metadata"));
  const hasCompress = toolIds.some((t) => t.includes("compress"));
  const hasRemoveBg = toolIds.some((t) => t.includes("remove") || t.includes("bg"));
  const hasResize = toolIds.some((t) => t.includes("resize") || t.includes("crop") || t.includes("border"));
  const hasVideo = toolIds.some((t) => t.includes("video"));
  const hasAudio = toolIds.some((t) => t.includes("audio") || t.includes("transcribe"));
  const hasAI = toolIds.some((t) => t.includes("face") || t.includes("upscale") || t.includes("enhance"));

  let category: CommunityCategory = "ecommerce";
  let suggestedTitle = customTitle || "웹 미디어 자동화 파이프라인";
  let description = "";
  let tags: string[] = [];
  let recommendedTagChips: string[] = [];

  // 2. 시나리오별 실전 팁 및 태그 분기
  if (hasMetadata && hasCompress) {
    category = "document";
    suggestedTitle = customTitle || "EXIF 메타데이터 제거 및 웹 용량 최적화 콤보";
    description = `💡 [실전 활용 시나리오]
카메라 기종, GPS 촬영 위치 등 EXIF 메타데이터를 제거한 뒤, 웹 업로드에 알맞은 크기로 이미지를 압축하는 2단계 자동화 파이프라인입니다.

📌 추천 실무:
- 중고거래(당근마켓/번개장터) 등록 전 개인 촬영 위치 노출 방지
- 회사 기밀 문서·시제품 사진의 외부 반출 전 메타데이터 클렌징
- 대용량 사진 업로드 시 웹 로딩 속도 최적화 (HTTPS 전송 · 약 1시간 후 자동 삭제)`;
    tags = ["개인정보보호", "EXIF제거", "용량압축", "이미지최적화", "보안"];
    recommendedTagChips = ["당근마켓", "중고나라", "사생활보호", "웹최적화", "LCP방어"];
  } else if (hasRemoveBg && hasResize) {
    category = "ecommerce";
    suggestedTitle = customTitle || "[스마트스토어/쿠팡] 썸네일 누끼 및 1000px 규격 원클릭 완결";
    description = `💡 [실전 활용 시나리오]
상품 원본 사진에서 배경을 깔끔하게 누끼 분리한 뒤, 네이버 쇼핑 및 쿠팡의 공식 권장 규격(1000×1000px 정방형)으로 왜곡 없이 일괄 정규화하는 이커머스 전용 파이프라인입니다.

📌 추천 실무:
- 스마트스토어/쿠팡 신규 상품 상세페이지 썸네일 대량 가공
- 인스타그램 마켓 및 카카오 선물하기 대표 이미지 규격 통일
- 별도 프로그램 설치 없이 웹에서 흰색/투명 배경 일괄 완성`;
    tags = ["스마트스토어", "쿠팡", "누끼제거", "1000px", "썸네일"];
    recommendedTagChips = ["상세페이지", "이커머스", "정방형", "설치불필요", "배경제거"];
  } else if (hasRemoveBg) {
    category = "ecommerce";
    suggestedTitle = customTitle || "초정밀 AI 배경 분리 및 투명 PNG 즉시 내보내기";
    description = `💡 [실전 활용 시나리오]
복잡한 머리카락 외곽선과 반투명 오브젝트까지 AI MODNet 엔진으로 정밀 분리하여, 추가 보정 없이 쇼핑몰 썸네일과 프로필에 바로 쓸 수 있는 투명 PNG를 생성합니다.

📌 추천 실무:
- 스마트스토어 상품 누끼 작업 시간 크게 단축
- 유튜브 썸네일 인물 컷 분리 및 디자인 합성 소스 제작
- HTTPS 암호화 전송 및 약 1시간 후 순차 자동 삭제 처리`;
    tags = ["배경제거", "누끼", "투명PNG", "AI누끼", "스냅컷"];
    recommendedTagChips = ["쇼핑몰", "프로필", "인물누끼", "상품누끼", "초고속"];
  } else if (hasVideo) {
    category = "video";
    suggestedTitle = customTitle || "유튜브 쇼츠·인스타 릴스 9:16 고속 인코딩 및 용량 다이어트";
    description = `💡 [실전 활용 시나리오]
스마트폰으로 촬영된 고용량 4K 영상을 모바일 플랫폼에 최적화된 1080p 고효율 MP4로 고속 인코딩하고 용량을 70% 이상 감량하는 숏폼 크리에이터용 파이프라인입니다.

📌 추천 실무:
- 유튜브 쇼츠, 인스타그램 릴스, 틱톡 일일 업로드 속도 가속
- 카카오톡 및 이메일 전송 가능한 25MB 이하 영상 다이어트
- HTTPS 암호화 전송 기반 서버 처리 및 약 1시간 후 자동 삭제`;
    tags = ["유튜브쇼츠", "인스타릴스", "동영상압축", "MP4변환", "숏폼"];
    recommendedTagChips = ["틱톡", "영상인코딩", "용량줄이기", "모바일최적화", "크리에이터"];
  } else if (hasAudio) {
    category = "document";
    suggestedTitle = customTitle || "회의 녹음 및 영상에서 고음질 음원 추출 + MP3 규격화";
    description = `💡 [실전 활용 시나리오]
영상 파일이나 긴 회의 녹음에서 보이스 대역을 깨끗하게 추출하여, 용량 부담 없는 표준 MP3 포맷으로 일괄 변환하는 업무용 오디오 파이프라인입니다.

📌 추천 실무:
- 팟캐스트, 강의 녹음, 인터뷰 파일의 음원 분리 및 보관
- 영상 편집 소스용 BGM 및 효과음 일괄 포맷 통일
- AI 텍스트 전사(STT) 전 전처리 음질 최적화`;
    tags = ["음원추출", "MP3변환", "회의녹음", "오디오편집", "팟캐스트"];
    recommendedTagChips = ["보이스추출", "음질보존", "강의녹음", "업무자동화", "고음질"];
  } else if (hasAI) {
    category = "design";
    suggestedTitle = customTitle || "초상권 보호 AI 얼굴 블러 및 4K 고화질 업스케일 콤보";
    description = `💡 [실전 활용 시나리오]
공공장소나 행사 사진에서 다수의 얼굴을 AI가 자동 인식해 자연스럽게 블러 처리하고, 동시에 피사체 디테일은 4K 초고화질로 선명하게 복원하는 고성능 비주얼 체인입니다.

📌 추천 실무:
- 브이로그, 블로그 후기 사진 업로드 전 일반인 초상권 안전 보호
- 행사 사진, 학원/학습지 활동 사진의 사생활 보호 처리
- 흐릿한 저해상도 원본 사진의 선명도 즉각 복원`;
    tags = ["AI얼굴블러", "초상권보호", "4K업스케일", "AI화질개선", "스냅컷"];
    recommendedTagChips = ["모자이크", "블로그후기", "브이로그", "사생활보호", "디테일복원"];
  } else if (hasCompress) {
    category = "batch";
    suggestedTitle = customTitle || "웹 로딩 최적화를 위한 대용량 이미지 일괄 용량 압축";
    description = `💡 [실전 활용 시나리오]
수십 장의 고용량 사진을 한 번에 드래그하여 시각적 화질 저하 없이 바이트 단위로 최적화 압축하는 웹 성능 최적화 파이프라인입니다.

📌 추천 실무:
- 블로그 포스팅 및 웹사이트 LCP(로딩 지연) 감점 방어
- 서버 트래픽 비용 절감 및 모바일 데이터 소비 최소화
- 여러 장 동시 드래그앤드롭 일괄 배치 다운로드`;
    tags = ["용량압축", "WebP", "로딩속도", "웹성능", "대량배치"];
    recommendedTagChips = ["LCP방어", "SEO최적화", "이미지다이어트", "용량압축", "웹최적화"];
  } else {
    category = "document";
    suggestedTitle = customTitle || `${chainStr} 원스톱 자동화 파이프라인`;
    description = `💡 [실전 활용 시나리오]
${chainStr} 단계가 유기적으로 결합되어, 별도의 프로그램 설치 없이 웹에서 이어서 빠르게 처리되는 맞춤형 미디어 자동화 체인입니다.

📌 추천 실무:
- 사이트를 옮겨 다니며 파일을 올리고 내리던 반복 수동 작업 종결
- HTTPS 암호화 전송으로 처리되며 업로드·결과 파일은 약 1시간 후 순차 자동 삭제
- 일괄 드래그앤드롭으로 수십 건의 작업을 단번에 처리`;
    tags = ["업무자동화", "노코드", "웹파이프라인", "생산성", "스냅컷"];
    recommendedTagChips = ["빠른작업", "무설치", "시간절약", "원클릭", "크리에이터"];
  }

  return {
    title: suggestedTitle,
    description,
    category,
    tags,
    recommendedTagChips,
  };
}
