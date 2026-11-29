/**
 * SNAP CUT (1351 Engine) · PipelineArticleModal
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento (#FFFFFF, 1px Slate-200, 8pt Grid, #FF4200 <= 4%)
 * 역할: 크리에이터 광장(/community) 및 작업실(/automate)에서 기능별로 가볍고 부담 없는
 *       [300~500자 실전 레시피 소개문]을 생성하고 소셜(네이버/LinkedIn/FB/X/카카오) 즉시 포스팅 지원.
 * 연계: 50P 유료 애드센스 전문 스튜디오(/pipelines)와 차별화된 캐주얼 바이럴 유입구 역할.
 * 모션: Framer Motion <AnimatePresence> 스프링 물리 (White Flash Zero)
 * ---------------------------------------------------------------------------
 */

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileText,
  Link as LinkIcon,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import type { PipelineStep } from "@/stores/pipeline-store";
import type { SnapCutPreset } from "@/lib/community/snap-cut-adapter";
import type { PresetPost } from "@/types/community";
import { useTranslation } from "@/contexts/i18n-context";
import {
  getLocalizedStepToolName,
  isKoreanLocale,
} from "@/lib/community/community-i18n";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  steps: PipelineStep[];
  activePreset?: SnapCutPreset | PresetPost | null;
  pipelineTitle?: string;
  pipelineDescription?: string;
  pipelineId?: string;
}

// 1351 내부 도구 ID의 한글 친화적 레이블 매핑
const TOOL_LABELS_KO: Record<string, string> = {
  resize: "캔버스 크기 조정 (리사이즈)",
  crop: "스마트 비율 크롭",
  rotate: "정밀 회전 및 수평 맞춤",
  convert: "포맷 일괄 변환",
  compress: "용량 최적화 압축",
  "strip-metadata": "EXIF 개인정보 완전 파기",
  border: "정방형 여백 및 보더 생성",
  "watermark-text": "투명 텍스트 워터마크 날인",
  "text-overlay": "상세 텍스트 오버레이",
  "replace-color": "지정 색상 치환",
  "smart-crop": "AI 피사체 중심 스마트 크롭",
  "gif-tools": "고화질 GIF 변환/편집",
  upscale: "4K AI 초고화질 업스케일",
  "blur-faces": "초상권 보호 AI 얼굴 블러",
  "enhance-faces": "인물 디테일 AI 복원",
  "remove-background": "AI 배경 투명화 (누끼따기)",
  "noise-removal": "노이즈 및 잡음 제거",
  "convert-audio": "고음질 음원 추출 (MP3/WAV)",
  "convert-video": "동영상 고속 인코딩",
  "compress-video": "동영상 용량 압축",
  "trim-video": "구간 정밀 컷편집",
  "aspect-ratio-crop": "화면비 정밀 크롭",
  "resize-canvas": "캔버스 해상도 정밀 리사이즈",
  "compress-webp": "고효율 WebP 용량 압축",
  "compress-jpeg": "웹 최적화 JPEG 압축",
  "ai-upscale-4x": "AI 4x 초고해상도 업스케일",
};

/**
 * 파이프라인의 핵심 도구 및 카테고리를 분석하여 실무 도메인 자동 감지
 */
function detectPipelineDomain(
  toolIds: string[],
  category?: string,
  title?: string
): "ecommerce" | "bg_remove" | "video_shorts" | "audio" | "document" | "general" {
  const allText = `${toolIds.join(" ")} ${category || ""} ${title || ""}`.toLowerCase();

  if (
    allText.includes("remove-background") ||
    allText.includes("누끼") ||
    allText.includes("배경") ||
    allText.includes("upscale") ||
    allText.includes("enhance-faces")
  ) {
    return "bg_remove";
  }
  if (
    allText.includes("audio") ||
    allText.includes("음원") ||
    allText.includes("오디오") ||
    allText.includes("noise-removal") ||
    allText.includes("벨소리")
  ) {
    return "audio";
  }
  if (
    allText.includes("video") ||
    allText.includes("영상") ||
    allText.includes("숏폼") ||
    allText.includes("유튜브") ||
    allText.includes("썸네일") ||
    allText.includes("shorts")
  ) {
    return "video_shorts";
  }
  if (
    allText.includes("pdf") ||
    allText.includes("문서") ||
    allText.includes("strip-metadata") ||
    allText.includes("exif") ||
    category === "document"
  ) {
    return "document";
  }
  if (
    category === "ecommerce" ||
    allText.includes("쿠팡") ||
    allText.includes("스마트스토어") ||
    allText.includes("쇼핑") ||
    allText.includes("오픈마켓") ||
    allText.includes("crop") ||
    allText.includes("resize") ||
    allText.includes("webp") ||
    allText.includes("상세페이지")
  ) {
    return "ecommerce";
  }
  return "general";
}

/**
 * 300~500자 내외의 기능별 맞춤형 실전 레시피 마크다운 생성기
 */
function buildConciseRecipeArticle(params: {
  domain: "ecommerce" | "bg_remove" | "video_shorts" | "audio" | "document" | "general";
  cleanTitle: string;
  chainSummary: string;
  toolNames: string[];
  descText: string;
  pipelineLink: string;
}): string {
  const { domain, cleanTitle, chainSummary, toolNames, descText, pipelineLink } = params;
  const toolList = toolNames.map((name, i) => `${i + 1}. **${name}**`).join("\n");

  switch (domain) {
    case "ecommerce":
      return `# 📌 [실무 레시피] ${cleanTitle}

쇼핑몰이나 오픈마켓 상세페이지를 제작할 때 플랫폼마다 권장 규격과 용량 제한이 달라 매번 수동으로 편집하느라 번거로우셨죠?
모바일 로딩 속도와 화질 균형을 맞추는 **원클릭 웹 자동화 레시피**를 공유합니다.

⚡ **적용된 자동화 체인:**
${toolList}

💡 **실전 핵심 포인트:**
${descText}
- 별도 프로그램 설치 없이 웹에서 드래그 한 번으로 상품 이미지를 빠르게 일괄 처리합니다.
- HTTPS 암호화 통신으로 처리되며, 서버 처리 파일은 약 1시간 보관 후 순차적으로 자동 삭제됩니다.

👉 **원클릭 무료 작업실 바로가기 (무설치 바로 실행):**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #이커머스 #스마트스토어 #쿠팡 #상세페이지최적화 #스냅컷*`;

    case "bg_remove":
      return `# 📌 [실무 레시피] ${cleanTitle}

디자인 작업이나 상품 등록 시 가장 손이 많이 가는 '누끼 따기(배경 투명화)'와 고화질 보정을 한 번에 끝내는 **원스톱 자동화 레시피**입니다.

⚡ **적용된 자동화 체인:**
${toolList}

💡 **실전 핵심 포인트:**
${descText}
- AI가 미세한 머리카락과 피사체 윤곽선을 정밀 분리하여 투명 알파 채널로 즉시 변환합니다.
- 별도 프로그램 설치 없이 웹에서 HTTPS 암호화 전송으로 안전하게 일괄 처리되며, 서버 파일은 약 1시간 후 자동 삭제됩니다.

👉 **원클릭 무료 작업실 바로가기 (무설치 바로 실행):**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #누끼따기 #AI배경제거 #디자인팁 #스냅컷*`;

    case "video_shorts":
      return `# 📌 [실무 레시피] ${cleanTitle}

유튜브 썸네일(16:9)과 숏폼 영상(9:16) 업로드 시 플랫폼별 용량 제한과 규격 심사를 한 번에 통과하는 **크리에이터 실전 레시피**입니다.

⚡ **적용된 자동화 체인:**
${toolList}

💡 **실전 핵심 포인트:**
${descText}
- 모바일 피드 노출 시 피사체 선명도와 클릭률(CTR)을 높이도록 최적 비율 크롭 및 고효율 압축을 적용합니다.
- 복잡한 편집 툴 없이 링크 접속 후 파일만 끌어다 놓으면 빠르게 일괄 완성됩니다.

👉 **원클릭 무료 작업실 바로가기 (무설치 바로 실행):**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #유튜브썸네일 #숏폼제작 #크리에이터노하우 #스냅컷*`;

    case "audio":
      return `# 📌 [실무 레시피] ${cleanTitle}

영상에서 배경음악이나 강연 음성만 따로 분리하여 고음질 음원(MP3/WAV)으로 보관하는 **미디어 추출 자동화 레시피**입니다.

⚡ **적용된 자동화 체인:**
${toolList}

💡 **실전 핵심 포인트:**
${descText}
- 잡음과 불필요한 노이즈를 정리하고 원하는 비트레이트로 서버에서 안정적으로 인코딩합니다.
- 파일은 HTTPS로 암호화 전송되어 서버에서 처리되며 약 1시간 후 순차 자동 삭제됩니다.

👉 **원클릭 무료 작업실 바로가기 (무설치 바로 실행):**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #음원추출 #오디오편집 #MP3변환 #스냅컷*`;

    case "document":
      return `# 📌 [실무 레시피] ${cleanTitle}

외부 제출용 이미지 및 문서에서 촬영 위치(GPS)와 카메라 기기 정보 등 민감한 개인정보를 완전 파기하는 **보안 자동화 레시피**입니다.

⚡ **적용된 자동화 체인:**
${toolList}

💡 **실전 핵심 포인트:**
${descText}
- EXIF·GPS 메타데이터를 제거하고 제출용 표준 포맷으로 일괄 정리합니다.
- 처리 완료 후 원본 파일을 영구 보관하지 않는 보안 처리 환경을 제공합니다.

👉 **원클릭 무료 작업실 바로가기 (무설치 바로 실행):**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #보안문서 #EXIF삭제 #업무자동화 #스냅컷*`;

    default:
      return `# 📌 [실무 레시피] ${cleanTitle}

여러 프로그램을 번갈아 켜가며 작업할 필요 없이, 웹 탭 하나에서 순서대로 실행하는 **3단계 웹 자동화 레시피**입니다.

⚡ **적용된 자동화 체인:**
${toolList}

💡 **실전 핵심 포인트:**
${descText}
- 여러 도구를 한 흐름으로 연결해 수동 재업로드와 반복 설정 시간을 크게 줄여 줍니다.
- 회원가입 없이 링크에서 바로 내 파일을 드롭하여 즉시 실행해보세요.

👉 **원클릭 무료 작업실 바로가기 (무설치 바로 실행):**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #업무자동화 #생산성도구 #스냅컷*`;
  }
}

export function PipelineArticleModal({
  isOpen,
  onClose,
  steps,
  activePreset,
  pipelineTitle,
  pipelineDescription,
  pipelineId,
}: Props) {
  const navigate = useNavigate();
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // 1. 도구 ID 및 명칭 추출
  const rawToolIds = useMemo(() => {
    if (steps && steps.length > 0) {
      return steps.map((s) => s.toolId);
    }
    if (activePreset && "pipeline" in activePreset && activePreset.pipeline?.nodes) {
      return activePreset.pipeline.nodes.map((n) => n.toolId);
    }
    return [];
  }, [steps, activePreset]);

  const toolNames = useMemo(() => {
    if (rawToolIds.length > 0) {
      return rawToolIds.map((id) =>
        isKo ? TOOL_LABELS_KO[id] || id : getLocalizedStepToolName(id, id, locale),
      );
    }
    return [isKo ? "웹 미디어 도구" : "Web Media Tool"];
  }, [rawToolIds, isKo, locale]);

  const chainSummary = useMemo(() => toolNames.join(" ➔ "), [toolNames]);

  // 2. 딥링크 URL 생성 (SSR/비브라우저 환경에서도 localhost 미사용)
  const siteUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : ((import.meta.env.VITE_PUBLIC_SITE_URL as string | undefined)?.trim() || "https://media-micro-saas.com");
  const presetId = useMemo(() => {
    if (activePreset) {
      if ("preset_id" in activePreset && activePreset.preset_id) {
        return activePreset.preset_id;
      }
      if ("id" in activePreset && activePreset.id) {
        return activePreset.id;
      }
    }
    return pipelineId || null;
  }, [activePreset, pipelineId]);

  const pipelineLink = useMemo(() => {
    if (presetId) {
      return `${siteUrl}/community?preset=${encodeURIComponent(presetId)}`;
    }
    return `${siteUrl}/automate`;
  }, [siteUrl, presetId]);

  // 3. 타이틀 및 설명문 추출
  const rawTitle = useMemo(() => {
    if (pipelineTitle) return pipelineTitle;
    if (activePreset?.title) return activePreset.title;
    return isKo
      ? `${toolNames[0] || "미디어 도구"} 원클릭 최적화 콤보`
      : `${toolNames[0] || "Media Tool"} 3-Second Optimization Combo`;
  }, [pipelineTitle, activePreset, toolNames, isKo]);

  const cleanTitle = useMemo(() => rawTitle.replace(/[\[\]]/g, "").trim(), [rawTitle]);

  const category = useMemo(() => {
    if (activePreset && "category" in activePreset) {
      return String(activePreset.category);
    }
    return undefined;
  }, [activePreset]);

  // 4. 기능 도메인 감지
  const detectedDomain = useMemo(() => {
    return detectPipelineDomain(rawToolIds, category, cleanTitle);
  }, [rawToolIds, category, cleanTitle]);

  // 5. 기능별 300~500자 가벼운 실전 레시피 생성
  const articleMarkdown = useMemo(() => {
    const descText =
      pipelineDescription ||
      (activePreset && "description" in activePreset ? activePreset.description : "") ||
      (isKo
        ? "설치 없이 웹 브라우저에서 순차 실행되며 서버 처리 파일은 약 1시간 후 자동 삭제되는 자동화 레시피입니다."
        : "A no-install web media automation recipe with HTTPS transfer and ~1 hour automatic file deletion.");

    if (!isKo) {
      return `✨ **[SNAP CUT Recipe] ${cleanTitle}**

Stop repeating multi-step media edits manually. Execute this verified ${toolNames.length}-step chain in a single click directly in your browser.

📌 **Execution Chain (${toolNames.length} Steps):**
${chainSummary}

💡 **Key Highlights:**
${descText}
- Processes over HTTPS with automatic deletion after ~1 hour (no permanent server storage).
- Drop your files and run immediately without installation or registration.

👉 **Open 1-Click Free Studio:**
${pipelineLink}

*#${cleanTitle.replace(/\s+/g, "_")} #WorkflowAutomation #Productivity #SNAPCUT*`;
    }

    return buildConciseRecipeArticle({
      domain: detectedDomain,
      cleanTitle,
      chainSummary,
      toolNames,
      descText,
      pipelineLink,
    });
  }, [detectedDomain, cleanTitle, chainSummary, toolNames, pipelineDescription, activePreset, pipelineLink, isKo]);

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleCopyArticle = async () => {
    try {
      await navigator.clipboard.writeText(articleMarkdown);
      setCopied(true);
      showNotice(
        isKo
          ? "300~500자 실전 레시피가 클립보드에 복사되었습니다! 🎉"
          : "Recipe copied to clipboard! 🎉",
      );
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pipelineLink);
      setLinkCopied(true);
      showNotice(
        isKo ? "딥링크 URL이 클립보드에 복사되었습니다!" : "Deep link URL copied to clipboard!",
      );
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleDownloadMd = () => {
    const blob = new Blob([articleMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${presetId || "custom-recipe"}-concise-recipe.md`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice(isKo ? ".md 파일이 다운로드되었습니다." : ".md file downloaded.");
  };

  // ---------------------------------------------------------------------------
  // [빨간 동그라미] 플랫폼별 원스톱 공유 & 글쓰기 핸들러
  // ---------------------------------------------------------------------------
  const handleNaverShare = async () => {
    await navigator.clipboard.writeText(articleMarkdown);
    showNotice(
      isKo
        ? "네이버 블로그용 레시피가 복사되었습니다! 에디터에 Ctrl+V로 붙여넣으세요."
        : "Copied recipe for Naver Blog! Paste with Ctrl+V.",
    );
    window.open("https://blog.naver.com/GoBlogWrite.naver", "_blank", "noopener,noreferrer");
  };

  const handleLinkedInShare = async () => {
    await navigator.clipboard.writeText(articleMarkdown);
    showNotice(
      isKo
        ? "레시피가 복사되었습니다! 링크드인 피드에 Ctrl+V로 붙여넣으세요."
        : "Copied recipe! Paste it into your LinkedIn post.",
    );
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pipelineLink)}`;
    window.open(linkedinUrl, "_blank", "noopener,noreferrer,width=620,height=600");
  };

  const handleFacebookShare = async () => {
    await navigator.clipboard.writeText(articleMarkdown);
    showNotice(
      isKo
        ? "레시피가 복사되었습니다! 페이스북 게시물에 Ctrl+V로 붙여넣으세요."
        : "Copied recipe! Paste it into your Facebook post.",
    );
    const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pipelineLink)}`;
    window.open(fbUrl, "_blank", "noopener,noreferrer,width=620,height=520");
  };

  const handleTwitterShare = async () => {
    const tweetText = isKo
      ? `[스냅컷 레시피] ${cleanTitle}\n📌 체인: ${chainSummary}\n웹에서 설치 없이 바로 복제 실행해보세요! 👇`
      : `[SNAP CUT Recipe] ${cleanTitle}\n📌 Chain: ${chainSummary}\nRun 1-click install-free workflow on the web! 👇`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(pipelineLink)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer,width=600,height=450");
  };

  const handleKakaoShare = async () => {
    const kakaoText = isKo
      ? `[실무 레시피 공유] ${cleanTitle}\n📌 체인: ${chainSummary}\n무설치 바로 복제 실행하기 👉 ${pipelineLink}`
      : `[Recipe Share] ${cleanTitle}\n📌 Chain: ${chainSummary}\nRun in browser 👉 ${pipelineLink}`;
    await navigator.clipboard.writeText(kakaoText);
    showNotice(
      isKo
        ? "카카오톡/메신저용 공유 문구와 링크가 복사되었습니다! 단톡방에 붙여넣으세요."
        : "Messenger share text & link copied!",
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none"
        >
          {/* Backdrop Blur Fade Motion */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            onClick={onClose}
            aria-hidden="true"
            className={SNAP_MODAL_BACKDROP_CLASS}
          />

          {/* Modal Window Container */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
            data-lenis-prevent="true"
            className={cn(
              "relative z-10 w-full max-w-3xl lg:max-w-4xl p-6 sm:p-8 text-left overflow-hidden flex flex-col max-h-[86vh]",
              SNAP_MODAL_PANEL_CLASS,
            )}
          >
            {/* Header: Swiss Studio Title Bar */}
            <div className="flex items-center justify-between pb-4.5 border-b border-slate-200/80 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-[#FF4200] border border-orange-500/20 flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 id="article-modal-title" className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {isKo ? "실전 레시피 소개문 & 원스톱 공유" : "Practical Recipe & 1-Click Share"}
                    </h2>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/80 dark:border-orange-800/40">
                      {isKo ? "300~500자 캐주얼" : "Short Recipe"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isKo
                      ? "블로그 팁 포스팅, SNS 피드, 메신저 단톡방에 바로 복사해 붙여넣는 기능별 맞춤형 레시피"
                      : "Copy-ready workflow recipe tailored for blog posts, social feeds, and team chats."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Backlink Landing Box & [빨간 동그라미] 플랫폼 일괄 노출 툴바 */}
            <div className="mt-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 shadow-2xs">
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#FF4200] font-bold block">
                  Embedded Backlink Landing URL
                </span>
                <p className="text-xs font-mono text-slate-800 dark:text-slate-200 truncate mt-1 select-all font-medium">
                  {pipelineLink}
                </p>
              </div>

              {/* [빨간 동그라미 영역] 네이버 블로그 + 링크드인 + 페이스북 + X + 카카오 일괄 노출 */}
              <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                {/* 1. 네이버 블로그 */}
                <button
                  type="button"
                  onClick={handleNaverShare}
                  title="레시피 복사 후 네이버 블로그 글쓰기 창 열기"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#03C75A]/40 bg-[#03C75A]/10 hover:bg-[#03C75A] text-[#03C75A] hover:text-white transition-all text-xs font-bold cursor-pointer shadow-2xs active:scale-95"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z" />
                  </svg>
                  <span className="text-[11px]">{isKo ? "네이버 블로그" : "Naver Blog"}</span>
                </button>

                {/* 2. 링크드인 */}
                <button
                  type="button"
                  onClick={handleLinkedInShare}
                  title="레시피 복사 후 링크드인 피드 공유 창 열기"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#0A66C2]/40 bg-[#0A66C2]/10 hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white transition-all text-xs font-bold cursor-pointer shadow-2xs active:scale-95"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.2a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                  </svg>
                  <span className="text-[11px]">LinkedIn</span>
                </button>

                {/* 3. 페이스북 */}
                <button
                  type="button"
                  onClick={handleFacebookShare}
                  title="레시피 복사 후 페이스북 공유 창 열기"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#1877F2]/40 bg-[#1877F2]/10 hover:bg-[#1877F2] text-[#1877F2] hover:text-white transition-all text-xs font-bold cursor-pointer shadow-2xs active:scale-95"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  <span className="text-[11px]">Facebook</span>
                </button>

                {/* 4. X (트위터) */}
                <button
                  type="button"
                  onClick={handleTwitterShare}
                  title="X(트위터) 맞춤 요약문과 링크 공유 창 열기"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/20 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all text-xs font-bold cursor-pointer shadow-2xs active:scale-95"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span className="text-[11px]">X</span>
                </button>

                {/* 5. 카카오톡 */}
                <button
                  type="button"
                  onClick={handleKakaoShare}
                  title="카카오톡 및 메신저용 요약 복사"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#FEE500] bg-[#FEE500] hover:bg-[#FDD800] text-slate-900 transition-all text-xs font-bold cursor-pointer shadow-2xs active:scale-95"
                >
                  <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                    <path d="M12 3c-5.523 0-10 3.582-10 8 0 2.828 1.828 5.32 4.609 6.72-.2.744-.727 2.693-.833 3.109-.133.518.19.512.398.375.163-.108 2.59-1.757 3.633-2.467.729.107 1.482.163 2.253.163 5.523 0 10-3.582 10-8s-4.477-8-10-8z" />
                  </svg>
                  <span className="text-[11px]">{isKo ? "카카오" : "Kakao"}</span>
                </button>

                {/* 6. 딥링크만 복사 */}
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#22252d] border border-slate-200/90 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-orange-500/40 hover:text-[#FF4200] transition-colors shrink-0 cursor-pointer shadow-2xs"
                  title={isKo ? "딥링크 URL 복사" : "Copy Deep Link URL"}
                >
                  {linkCopied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <LinkIcon className="w-3.5 h-3.5" />}
                  <span className="text-[11px]">
                    {linkCopied ? (isKo ? "링크 복사됨" : "Copied") : (isKo ? "딥링크만 복사" : "Copy Link")}
                  </span>
                </button>
              </div>
            </div>

            {/* 실시간 알림 피드백 바 */}
            {actionNotice && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-2.5 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2"
              >
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{actionNotice}</span>
              </motion.div>
            )}

            {/* Markdown Preview Area (300~500자 산뜻한 레시피) */}
            <div className="mt-4 flex-1 min-h-[220px] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#FF4200]" />
                  {isKo ? "생성된 실전 레시피 소개문" : "Generated Workflow Recipe"}
                </span>
                <span className="text-[11px] text-slate-400 font-mono font-medium">
                  {isKo
                    ? `${articleMarkdown.length.toLocaleString()}자 · 기능별 자동 최적화`
                    : `${articleMarkdown.length.toLocaleString()} chars · Auto-Optimized`}
                </span>
              </div>
              <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-slate-900/60 p-4 font-mono text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed select-all">
                {articleMarkdown}
              </div>
            </div>

            {/* 백링크 수익화 가이드 바로가기 연계 배너 (토큰 이코노미 & 비즈니스 모델 보호) */}
            <div className="mt-3.5 p-3 rounded-xl bg-orange-50/80 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/40 flex items-center justify-between gap-3 text-xs shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-[#FF4200] shrink-0" />
                <span className="text-slate-700 dark:text-slate-300 truncate">
                  {isKo ? (
                    <>
                      <strong>전용 파이프라인 공유 링크</strong>와 <strong>블로그 활용 가이드 원고 6종</strong>이 필요하신가요?
                    </>
                  ) : (
                    <>
                      Need a <strong>dedicated pipeline share link</strong> and <strong>6 SEO blog guide drafts</strong>?
                    </>
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate("/pipelines?tab=guide");
                }}
                className="inline-flex items-center gap-1 text-[#FF4200] font-bold shrink-0 hover:underline cursor-pointer"
                title={isKo ? "프리셋 공유 가이드로 바로 이동" : "Go to Preset Sharing Guide"}
              >
                <span>{isKo ? "프리셋 공유 가이드 바로가기" : "Preset Sharing Guide"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 pt-3.5 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDownloadMd}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200/90 dark:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>{isKo ? ".md 파일 다운로드" : "Download .md"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyArticle}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white text-xs font-bold transition-all shadow-md hover:shadow-lg active:scale-98 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copied
                    ? isKo
                      ? "레시피 복사 완료! 🎉"
                      : "Copied Recipe! 🎉"
                    : isKo
                      ? "레시피 전체 클립보드 복사"
                      : "Copy Full Recipe"}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
