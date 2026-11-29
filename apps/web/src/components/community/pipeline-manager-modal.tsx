/**
 * SNAP CUT C2C 크리에이터 광장 · 파이프라인 관리 모달 (Pipeline Manager Studio Modal)
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss Studio Bento Widescreen Architecture & High-End Creator UI
 * 규격: w-[94vw] max-w-[1360px] h-[86vh] max-h-[860px] 황금비율 레이아웃
 * 3대 핵심 기능:
 * 1. 커뮤니티 업로드: '노하우 공유' 창을 전송된 파이프라인 데이터로 프리필하여 오픈 (+100P 적립)
 * 2. SNS 업로드: '원고 및 백링크' HCU 블로그 마케팅 원고 및 SNS 공유 팝오버 연동
 * 3. 조회하기: 발행된 파이프라인의 실시간 성과 대시보드 (조회수, 좋아요, 실행수, 누적 로열티)
 * ---------------------------------------------------------------------------
 */

import React, { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion, Reorder } from "framer-motion";
import {
  SNAP_BACKDROP_EXIT,
  SNAP_BACKDROP_TRANSITION,
  SNAP_MODAL_BACKDROP_CLASS,
  SNAP_MODAL_EXIT,
  SNAP_MODAL_PANEL_CLASS,
  SNAP_MODAL_SPRING,
} from "@/lib/motion-tokens";
import {
  X,
  FolderKanban,
  Send,
  Share2,
  Eye,
  Heart,
  Play,
  Coins,
  Trash2,
  ExternalLink,
  GripVertical,
  ArrowUp,
  ArrowDown,
  FileText,
  Sparkles,
  Check,
  Copy,
  Plus,
  ArrowRight,
  TrendingUp,
  Layers,
  ChevronRight,
  Workflow,
  Globe,
  Download,
  Sliders,
  CheckCircle2,
  Clock,
  Sparkle,
  Lock,
  Unlock,
  RefreshCw,
  AlertCircle,
  FileCode,
  Flame,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useCommunityStore, type ManagedPipeline } from "@/stores/community-store";
import { useWalletStore } from "@/stores/wallet-store";
import { PipelineArticleModal } from "@/components/automate/PipelineArticleModal";
import { cn } from "@/lib/utils";
import {
  generateAdSenseCompliantArticle,
  ARCHETYPE_META,
  type ArticleArchetype,
} from "@/lib/community/adsense-manuscript-engine";
import {
  validatePipelineSubmission,
  getDailyRewardStatus,
} from "@/lib/community/pipeline-dna-validator";
import { ManuscriptSkeleton, PipelineStageSkeleton } from "@/components/common/swiss-skeleton";

// 1351 내부 도구 ID의 한국어 레이블 매핑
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
};

export function PipelineManagerModal() {
  const isOpen = useCommunityStore((s) => s.isManagerModalOpen);
  const closeManagerModal = useCommunityStore((s) => s.closeManagerModal);
  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const selected = useCommunityStore((s) => s.selectedManagedPipeline);
  const selectManaged = useCommunityStore((s) => s.selectManagedPipeline);
  const deleteManaged = useCommunityStore((s) => s.deleteManagedPipeline);
  const openSubmitWithData = useCommunityStore((s) => s.openSubmitModalWithData);
  const openDetailModal = useCommunityStore((s) => s.openDetailModal);
  const reorderManagedPipelineSteps = useCommunityStore((s) => s.reorderManagedPipelineSteps);
  const presets = useCommunityStore((s) => s.presets);

  // 포인트 지갑 스토어 연동 (토큰 이코노미 폐쇄 루프)
  const points = useWalletStore((s) => s.points);
  const spendPoints = useWalletStore((s) => s.spendPoints);

  const [activeTab, setActiveTab] = useState<"community" | "sns" | "stats">("community");
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [articleCopied, setArticleCopied] = useState(false);
  const [htmlCopied, setHtmlCopied] = useState(false);

  // 다중 패턴 셔플링 & 50P 잠금 해제 상태 관리
  const [selectedArchetype, setSelectedArchetype] = useState<ArticleArchetype>("random");
  const [articleSeed, setArticleSeed] = useState<number>(() => Date.now());
  const [unlockedPipelines, setUnlockedPipelines] = useState<Record<string, boolean>>({});
  const [isArticleGenerating, setIsArticleGenerating] = useState(false);

  const handleArchetypeChange = (archetype: ArticleArchetype) => {
    setIsArticleGenerating(true);
    setSelectedArchetype(archetype);
    setTimeout(() => setIsArticleGenerating(false), 240);
  };

  // 현재 선택된 파이프라인
  const currentItem = useMemo(() => {
    if (selected && managedPipelines.some((m) => m.id === selected.id)) {
      return selected;
    }
    return managedPipelines[0] || null;
  }, [selected, managedPipelines]);

  // 발행된 프리셋 레코드 찾기
  const publishedPreset = useMemo(() => {
    if (!currentItem?.publishedPresetId) return null;
    return presets.find((p) => p.id === currentItem.publishedPresetId) || null;
  }, [currentItem, presets]);

  // 광장 공식 발행 완료 여부 및 잠금 해제 여부
  const isPublished = !!currentItem?.publishedPresetId;
  const isCurrentUnlocked = currentItem ? !!unlockedPipelines[currentItem.id] : false;
  const isFullyUnlocked = isPublished && isCurrentUnlocked;

  // 파이프라인 DNA 중복 및 무단 복제 여부 실시간 검증 (듀얼 트랙 거버넌스)
  const validation = useMemo(() => {
    if (!currentItem) return { isValid: true, track: "NEW_COMBINATION" as const, rewardPoints: 100, reasonCode: "OK" as const, userMessage: "" };
    return validatePipelineSubmission(currentItem.steps, presets, undefined, currentItem.publishedPresetId);
  }, [currentItem, presets]);

  const rewardStatus = useMemo(() => {
    return getDailyRewardStatus(validation.track);
  }, [validation.track]);

  // HCU 블로그 마케팅 원고 미리보기 텍스트 생성
  const siteUrl = typeof window !== "undefined" ? window.location.origin : "";
  const pipelineDeepLink = useMemo(() => {
    if (currentItem?.publishedPresetId) {
      return `${siteUrl}/community?preset=${encodeURIComponent(currentItem.publishedPresetId)}&ref=creator_pipeline`;
    }
    return `${siteUrl}/automate`;
  }, [siteUrl, currentItem]);

  const toolNames = useMemo(() => {
    if (!currentItem) return [];
    return currentItem.steps.map((s) => TOOL_LABELS_KO[s.toolId] || s.toolId);
  }, [currentItem]);

  // 구글 애드센스 규격 100% 충족 다중 패턴 원고 생성 결과
  const articleResult = useMemo(() => {
    if (!currentItem) return null;
    return generateAdSenseCompliantArticle({
      pipelineTitle: currentItem.name,
      steps: currentItem.steps,
      pipelineDeepLink,
      isPublished,
      publishedPresetId: currentItem.publishedPresetId,
      userPoints: points,
      isUnlocked: isCurrentUnlocked,
      archetype: selectedArchetype,
      customSeed: articleSeed,
    });
  }, [
    currentItem,
    pipelineDeepLink,
    isPublished,
    points,
    isCurrentUnlocked,
    selectedArchetype,
    articleSeed,
  ]);

  const previewArticleMarkdown = articleResult?.markdown || "";

  // ── 핸들러 액션 모음 ──
  const handleCommunityUpload = () => {
    if (!currentItem) return;

    // 미발행 상태에서 동일 DNA 중복이나 무단 복제 감지 시 업로드 차단
    if (!currentItem.isPublished && !validation.isValid) {
      toast.error(validation.userMessage, { duration: 6000 });
      return;
    }

    openSubmitWithData({
      title: currentItem.name.replace(/[\[\]]/g, "").trim(),
      description: currentItem.description || `${currentItem.name} 커스텀 웹 파이프라인`,
      steps: currentItem.steps.map((step, idx) => ({
        step: idx + 1,
        toolId: step.toolId,
        settings: step.settings || {},
      })),
      managedId: currentItem.id,
    });
    closeManagerModal();
  };

  const handleOpenArticleModal = () => {
    if (!isPublished) {
      toast.warning("크리에이터 광장에 파이프라인을 먼저 공식 발행(+100P 적립)하셔야 원고 팝업 생성이 가능합니다!");
      return;
    }
    if (!isCurrentUnlocked) {
      toast.warning("좌측 하단의 [💎 50P 사용하고 확정 원고 발행하기]를 완료해야 원고 팝업 생성이 가능합니다!");
      return;
    }
    setIsArticleModalOpen(true);
  };

  const handleCopyLink = () => {
    if (!pipelineDeepLink) return;
    if (!isPublished) {
      toast.warning("크리에이터 광장에 파이프라인을 먼저 공식 발행(+100P 적립)하셔야 백링크가 활성화됩니다!");
      return;
    }
    if (!isCurrentUnlocked) {
      toast.warning("좌측 하단의 원고 생성을 완료해야 전용 프리셋 공유 링크를 복사할 수 있습니다!");
      return;
    }
    navigator.clipboard.writeText(pipelineDeepLink);
    setLinkCopied(true);
    toast.success("파이프라인 공유 링크가 복사되었습니다!");
    setTimeout(() => setLinkCopied(false), 2000);
  };

  // 💎 50P 사용하고 확정 원고 발행하기 (토큰 이코노미 폐쇄 루프)
  const handleUnlockArticle = () => {
    if (!currentItem) return;
    if (!isPublished) {
      toast.warning("광장 공식 발행을 먼저 완료해야 전용 프리셋 공유 링크가 활성화됩니다!");
      return;
    }
    if (points < 50) {
      toast.error(`포인트가 부족합니다! (현재: ${points}P / 필요: 50P)\n새 파이프라인을 추가 발행(+100P)해주세요.`);
      return;
    }
    const success = spendPoints(50, `📝 [${currentItem.name}] 애드센스 고단가 맞춤형 원고 발행 확정`);
    if (success) {
      setUnlockedPipelines((prev) => ({ ...prev, [currentItem.id]: true }));
      toast.success("💎 50P가 차감되고 애드센스 맞춤형 원고가 공식 확정되었습니다!");
    }
  };

  // 🔄 다른 패턴으로 원고 재생성 (Re-roll)
  const handleRerollPattern = () => {
    if (!currentItem) return;
    if (!isPublished) {
      toast.warning("광장 공식 발행 후 원고 패턴을 변경할 수 있습니다.");
      return;
    }
    if (!isCurrentUnlocked) {
      // 잠금 해제 전에는 0P로 초안 패턴 자유 탐색
      setIsArticleGenerating(true);
      setArticleSeed(Date.now() + Math.floor(Math.random() * 1000));
      setTimeout(() => setIsArticleGenerating(false), 240);
      toast.info("새로운 패턴의 초안 프리뷰를 불러왔습니다.");
      return;
    }
    if (points < 10) {
      toast.error(`재생성 포인트가 부족합니다! (현재: ${points}P / 필요: 10P)`);
      return;
    }
    const success = spendPoints(10, `🔄 [${currentItem.name}] 원고 패턴 셔플링 재추첨`);
    if (success) {
      setIsArticleGenerating(true);
      setArticleSeed(Date.now() + Math.floor(Math.random() * 1000));
      setTimeout(() => setIsArticleGenerating(false), 240);
      toast.success("10P가 차감되고 새로운 패턴과 데이터 비교표로 재생성되었습니다!");
    }
  };

  const handleCopyArticle = () => {
    if (!previewArticleMarkdown) return;
    if (!isPublished) {
      toast.warning("크리에이터 광장에 파이프라인을 먼저 공식 발행(+100P 적립)하셔야 원고 전체를 복사할 수 있습니다!");
      return;
    }
    if (!isCurrentUnlocked) {
      toast.warning("하단의 [💎 50P 사용하고 확정 원고 발행하기]를 클릭해야 원고 전체를 복사할 수 있습니다!");
      return;
    }
    navigator.clipboard.writeText(previewArticleMarkdown);
    setArticleCopied(true);
    toast.success("블로그 마케팅 마크다운 원고가 클립보드에 복사되었습니다!");
    setTimeout(() => setArticleCopied(false), 2000);
  };

  const handleCopyHtml = () => {
    if (!articleResult?.html) return;
    if (!isPublished) {
      toast.warning("크리에이터 광장에 파이프라인을 먼저 공식 발행(+100P 적립)하셔야 서식 복사가 가능합니다!");
      return;
    }
    if (!isCurrentUnlocked) {
      toast.warning("하단의 [💎 50P 사용하고 확정 원고 발행하기]를 클릭해야 서식 복사가 가능합니다!");
      return;
    }
    navigator.clipboard.writeText(articleResult.html);
    setHtmlCopied(true);
    toast.success("네이버/워드프레스용 클린 HTML 서식이 클립보드에 복사되었습니다!");
    setTimeout(() => setHtmlCopied(false), 2000);
  };

  const handleDownloadMd = () => {
    if (!previewArticleMarkdown || !currentItem) return;
    if (!isPublished) {
      toast.warning("크리에이터 광장에 파이프라인을 먼저 공식 발행(+100P 적립)하셔야 파일 다운로드가 가능합니다!");
      return;
    }
    if (!isCurrentUnlocked) {
      toast.warning("하단의 [💎 50P 사용하고 확정 원고 발행하기]를 클릭해야 파일 다운로드가 가능합니다!");
      return;
    }
    const blob = new Blob([previewArticleMarkdown], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentItem.name.replace(/[^a-zA-Z0-9가-힣_-]/g, "_")}_marketing.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("마크다운 파일 다운로드가 시작되었습니다.");
  };

  const handleShareTwitter = () => {
    if (!currentItem) return;
    if (!isPublished) {
      toast.warning("크리에이터 광장에 파이프라인을 먼저 공식 발행(+100P 적립)하셔야 바이럴 공유가 가능합니다!");
      return;
    }
    if (!isCurrentUnlocked) {
      toast.warning("좌측 하단의 [💎 50P 사용하고 확정 원고 발행하기]를 완료해야 외부 바이럴 공유가 활성화됩니다!");
      return;
    }
    const text = `브라우저에서 설치 없이 바로 실행하는 [${currentItem.name}] 웹 파이프라인!\n\n링크를 열어 바로 사용해 보세요 🚀\n${pipelineDeepLink}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleViewPublishedPreset = () => {
    if (currentItem?.publishedPresetId) {
      const targetPreset = presets.find((p) => p.id === currentItem.publishedPresetId);
      if (targetPreset) {
        openDetailModal(targetPreset);
        closeManagerModal();
      } else {
        toast.info("발행된 프리셋 정보를 찾을 수 없습니다.");
      }
    } else {
      toast.info("아직 크리에이터 광장에 발행되지 않은 파이프라인입니다.");
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isArticleModalOpen) closeManagerModal();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, isArticleModalOpen, closeManagerModal]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden select-none"
          >
            {/* Backdrop Blur Fade Motion (메인 프로젝트 표준) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
              exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
              aria-hidden="true"
              className={SNAP_MODAL_BACKDROP_CLASS}
              onClick={closeManagerModal}
            />

            {/* Modal Window Container (스프링 물리 엔진 모션) */}
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
              exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
              data-lenis-prevent="true"
              className={cn(
                "relative z-10 w-[94vw] max-w-[1360px] h-[86vh] max-h-[860px] flex flex-col overflow-hidden",
                SNAP_MODAL_PANEL_CLASS,
              )}
            >
            {/* ── Modal Header: Swiss Studio Bento Widescreen Bar (EXACT h-16) ── */}
            <div className="h-16 px-6 sm:px-8 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between shrink-0 bg-white dark:bg-[#1a1b1e]">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-[#FF4200] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-[#FF4200] uppercase">
                      PIPELINE HUB
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                      파이프라인 관리
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25 shrink-0">
                      {managedPipelines.length}개 보관
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    작업실에서 전송된 커스텀 파이프라인의 광장 공식 발행, SNS 원고 생성 및 실시간 성과를 통합 관리합니다.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={closeManagerModal}
                  className="w-9 h-9 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                  title="닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* ── Modal Body: 2-Column Bento Widescreen Layout ── */}
            <div className="flex-1 min-h-0 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-200/80 dark:divide-white/10 overflow-hidden">
              {/* [LEFT COLUMN: 전송된 파이프라인 목록 (w-full md:w-80 lg:w-[380px])] */}
              <div className="w-full md:w-80 lg:w-[380px] flex flex-col shrink-0 bg-slate-50/70 dark:bg-white/[0.02]">
                <div className="px-5 py-3.5 border-b border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs font-extrabold text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Workflow className="w-3.5 h-3.5 text-[#FF4200]" />
                    <span>전송된 파이프라인 목록</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {managedPipelines.length} Items
                  </span>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-2.5">
                  {managedPipelines.length === 0 ? (
                    <div className="py-20 px-6 text-center space-y-4">
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-500/10 text-[#FF4200] border border-orange-500/20 flex items-center justify-center shadow-xs">
                        <Send className="w-6 h-6" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                          전송된 파이프라인이 없습니다
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          <Link
                            to="/automate"
                            onClick={closeManagerModal}
                            className="text-[#FF4200] font-semibold hover:underline"
                          >
                            작업실(/automate)
                          </Link>
                          의 [개인저장] 목록에서 <strong>[전송]</strong> 버튼을 누르면 이곳에 보관됩니다.
                        </p>
                      </div>
                    </div>
                  ) : (
                    managedPipelines.map((item) => {
                      const isSelected = currentItem?.id === item.id;
                      return (
                        <div
                          key={item.id}
                          onClick={() => selectManaged(item)}
                          className={cn(
                            "p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left group relative",
                            isSelected
                              ? "border-[#FF4200]/40 bg-white dark:bg-[#22252d] shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                              : "border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1d1f25] hover:border-[#FF4200]/40 dark:hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_4px_14px_-2px_rgba(255,66,0,0.08)] hover:-translate-y-0.5"
                          )}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span
                                  className={cn(
                                    "text-sm font-bold truncate transition-colors",
                                    isSelected
                                      ? "text-[#FF4200]"
                                      : "text-slate-900 dark:text-white group-hover:text-[#FF4200]"
                                  )}
                                >
                                  {item.name}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-400 font-mono">
                                <span className="font-semibold text-slate-600 dark:text-slate-300">{item.steps.length}개 스텝</span>
                                <span>•</span>
                                <span>
                                  {new Date(item.transferredAt).toLocaleDateString("ko-KR", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </span>
                              </div>
                            </div>

                            {/* 발행 상태 배지 & 삭제 버튼 */}
                            <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                              {item.isPublished ? (
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                  발행완료
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                                  미발행
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteManaged(item.id);
                                  toast.info(`'${item.name}' 목록에서 삭제되었습니다.`);
                                }}
                                title="목록에서 제거"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* [RIGHT COLUMN: 3대 핵심 액션 및 상세 (flex-1)] */}
              <div className="flex-1 min-h-0 flex flex-col bg-white dark:bg-[#1a1b1e] overflow-y-auto">
                {currentItem ? (
                  <div className="min-h-full flex-1 flex flex-col p-5 sm:p-6 lg:p-7 space-y-4 justify-between">
                    {/* 상단 파이프라인 서머리 카드 */}
                    <div className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] space-y-2.5 shadow-2xs shrink-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-extrabold uppercase tracking-wider bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                            SELECTED PIPELINE
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                            {currentItem.name}
                          </h3>
                        </div>
                        {currentItem.isPublished ? (
                          <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 flex items-center gap-1">
                            <Check className="w-3 h-3" /> 광장 등록됨 (+100P 적립완료)
                          </span>
                        ) : !validation.isValid ? (
                          <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/25 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> 광장 등록 제한 ({validation.reasonCode === "MINIMUM_STEPS" ? "최소 2단계 필요" : "중복 검증 필요"})
                          </span>
                        ) : validation.track === "USE_CASE_SPECIALIZED" ? (
                          <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/25 flex items-center gap-1">
                            <Sparkle className="w-3 h-3" /> 💡 용도 특화 프리셋 발행 가능 (전용 공유 링크)
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/20">
                            {rewardStatus.isEligibleToday ? "광장 미등록 (업로드 시 +100P)" : "광장 미등록 (프리셋 공유 활성화)"}
                          </span>
                        )}
                      </div>

                      {/* 스텝 체이닝 칩들 */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        {currentItem.steps.map((s, idx) => (
                          <React.Fragment key={`${s.toolId}-${idx}`}>
                            <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-semibold border border-slate-200/80 dark:border-white/10 shadow-2xs">
                              {idx + 1}. {TOOL_LABELS_KO[s.toolId] || s.toolId}
                            </span>
                            {idx < currentItem.steps.length - 1 && (
                              <ChevronRight className="w-3 h-3 text-slate-400" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* 3대 기능 스튜디오 세그먼트 탭 컨트롤 (Swiss Studio Segmented Pills) */}
                    <div className="p-1 sm:p-1.5 bg-slate-100 dark:bg-white/[0.05] rounded-2xl flex items-center gap-1.5 border border-slate-200/80 dark:border-white/5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveTab("community")}
                        className={cn(
                          "flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-[13px] font-extrabold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5",
                          activeTab === "community"
                            ? "bg-white dark:bg-[#22252d] text-slate-900 dark:text-white shadow-xs border border-slate-200/80 dark:border-white/10"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white/50"
                        )}
                      >
                        <Share2 className="w-3.5 h-3.5 text-[#FF4200]" />
                        <span>커뮤니티 업로드</span>
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-[#FF4200]/10 text-[#FF4200]">
                          {validation.track === "USE_CASE_SPECIALIZED" ? "공유 링크 발급" : "기여 등록"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab("sns")}
                        className={cn(
                          "flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-[13px] font-extrabold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5",
                          activeTab === "sns"
                            ? "bg-white dark:bg-[#22252d] text-slate-900 dark:text-white shadow-xs border border-slate-200/80 dark:border-white/10"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white/50"
                        )}
                      >
                        <Globe className="w-3.5 h-3.5 text-[#FF4200]" />
                        <span>SNS 업로드 / 원고 생성</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab("stats")}
                        className={cn(
                          "flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-[13px] font-extrabold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5",
                          activeTab === "stats"
                            ? "bg-white dark:bg-[#22252d] text-slate-900 dark:text-white shadow-xs border border-slate-200/80 dark:border-white/10"
                            : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white/50"
                        )}
                      >
                        <TrendingUp className="w-3.5 h-3.5 text-[#FF4200]" />
                        <span>조회하기 (발행 성과)</span>
                      </button>
                    </div>

                    {/* 3대 탭 콘텐츠 교차 페이드 모션 (Framer Motion AnimatePresence mode="wait") */}
                    <AnimatePresence mode="wait">
                      {/* ── 탭 1: 커뮤니티 업로드 ── */}
                      {activeTab === "community" && (
                        <motion.div
                          key="community"
                          initial={{ opacity: 0, y: 10, scale: 0.995 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.995 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="flex-1 min-h-0 flex flex-col justify-between space-y-5 pt-1"
                        >
                          <div className="space-y-4">
                            {!currentItem.isPublished && !validation.isValid && (
                              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/30 flex items-start gap-3 shadow-2xs">
                                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                                <div className="space-y-1">
                                  <h4 className="text-xs sm:text-sm font-bold text-rose-900 dark:text-rose-200">
                                    ⚠️ 커뮤니티 광장 등록 제한 안내
                                  </h4>
                                  <p className="text-[11px] sm:text-xs text-rose-700 dark:text-rose-300 leading-relaxed">
                                    {validation.userMessage}
                                  </p>
                                </div>
                              </div>
                            )}

                            {!currentItem.isPublished && validation.isValid && validation.track === "USE_CASE_SPECIALIZED" && (
                              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-500/30 flex items-start gap-3 shadow-2xs">
                                <Sparkles className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                <div className="space-y-1">
                                  <h4 className="text-xs sm:text-sm font-bold text-blue-900 dark:text-blue-200 flex items-center gap-2">
                                    <span>💡 [용도 특화 발행 모드] 동일 조합 파이프라인 안내</span>
                                    {validation.matchedPreset && (
                                      <span className="text-[11px] font-normal px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                                        기존 등록작: {validation.matchedPreset.title}
                                      </span>
                                    )}
                                  </h4>
                                  <p className="text-[11px] sm:text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                                    기존에 등록된 파이프라인과 도구 체이닝 구성이 동일합니다. <strong>다른 사용자들이 구분할 수 있도록 차별화된 제목과 10자 이상의 활용 노하우를 작성</strong>하시면 광장에 정상 등록됩니다.
                                    <br />
                                    <span className="text-blue-600 dark:text-blue-400 font-semibold">
                                      • 중복 조합은 포인트 중복 적립 없이 전용 프리셋 공유 링크로 정상 등록됩니다.
                                    </span>
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* 혜택 안내 배너 카드 */}
                            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 space-y-3">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center shrink-0">
                                  <Sparkles className="w-4 h-4" />
                                </div>
                                <div>
                                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                    크리에이터 광장 공식 등록 (+100P 적립 & 프리셋 공유)
                                  </h4>
                                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                                    나만의 자동화 체인을 공유하고 크리에이터 수익을 창출하세요.
                                  </p>
                                </div>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-[#1d1f25] border border-slate-200/80 dark:border-white/10 flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 shadow-2xs">
                                  <Coins className="w-4 h-4 text-[#FF4200] shrink-0" />
                                  <span>광장 발행 시 <strong>+100P</strong> 지갑 즉시 적립</span>
                                </div>
                                <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-[#1d1f25] border border-slate-200/80 dark:border-white/10 flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 shadow-2xs">
                                  <TrendingUp className="w-4 h-4 text-[#FF4200] shrink-0" />
                                  <span>다른 사용자가 바로 불러와 실행할 수 있는 <strong>전용 공유 링크</strong>가 발급됩니다.</span>
                                </div>
                              </div>
                            </div>

                            {/* 노하우 인스펙터 노드 구성 (Framer Motion Reorder DnD & 시네마틱 햅틱 인터랙션) */}
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                                  <Sliders className="w-3.5 h-3.5 text-[#FF4200]" />
                                  등록될 파이프라인 단계별 노드 구성 ({currentItem.steps.length}단계)
                                </span>
                                <div className="flex items-center gap-2.5">
                                  <span className="text-[10px] sm:text-[11px] text-slate-400 font-mono flex items-center gap-1">
                                    <GripVertical className="w-3 h-3 text-slate-400" /> 드래그하여 순서 재배치 가능
                                  </span>
                                  <span className="text-[11px] text-slate-400 font-mono">
                                    예상 런타임: ~{Math.round((1200 + currentItem.steps.length * 300) / 1000)}초
                                  </span>
                                </div>
                              </div>

                              <Reorder.Group
                                axis="y"
                                values={currentItem.steps}
                                onReorder={(newSteps) => {
                                  reorderManagedPipelineSteps(currentItem.id, newSteps);
                                  toast.success("파이프라인 실행 순서가 재정렬되었습니다.");
                                }}
                                className="space-y-2.5 select-none"
                              >
                                {currentItem.steps.map((node, idx) => (
                                  <React.Fragment key={`${node.toolId}-${idx}`}>
                                    <Reorder.Item
                                      value={node}
                                      whileDrag={{
                                        scale: 1.025,
                                        boxShadow: "0 16px 32px -8px rgba(15,23,42,0.16)",
                                        borderColor: "#FF4200",
                                        zIndex: 40,
                                      }}
                                      transition={{
                                        type: "spring",
                                        stiffness: 450,
                                        damping: 32,
                                      }}
                                      className="p-4 sm:p-4.5 rounded-2xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#1f2025] hover:border-slate-300 dark:hover:border-white/20 flex items-center justify-between text-xs sm:text-sm transition-colors duration-150 group/node shadow-2xs"
                                    >
                                      <div className="flex items-center gap-3.5">
                                        {/* Drag Handle */}
                                        <div
                                          className="cursor-grab active:cursor-grabbing text-slate-300 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 -ml-1 rounded transition-colors"
                                          title="드래그하여 순서 변경"
                                        >
                                          <GripVertical className="w-4 h-4" />
                                        </div>

                                        {/* Step Number Badge */}
                                        <div className="w-7 h-7 rounded-xl bg-orange-500/10 text-[#FF4200] font-extrabold text-xs flex items-center justify-center shrink-0">
                                          {idx + 1}
                                        </div>

                                        <div>
                                          <span className="font-bold text-slate-900 dark:text-white">
                                            {TOOL_LABELS_KO[node.toolId] || node.toolId}
                                          </span>
                                          <span className="text-[11px] font-mono text-slate-400 ml-2">
                                            ({node.toolId})
                                          </span>
                                        </div>
                                      </div>

                                      <div className="flex items-center gap-2">
                                        {node.settings && Object.keys(node.settings).length > 0 && (
                                          <span className="text-[10px] sm:text-[11px] font-mono bg-slate-50 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 px-2.5 py-1 rounded-lg text-slate-500">
                                            {JSON.stringify(node.settings)}
                                          </span>
                                        )}

                                        {/* Keyboard / Touch Micro Reorder Buttons */}
                                        <div className="flex items-center gap-0.5 opacity-0 group-hover/node:opacity-100 transition-opacity">
                                          {idx > 0 && (
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                const copy = [...currentItem.steps];
                                                const [moved] = copy.splice(idx, 1);
                                                copy.splice(idx - 1, 0, moved);
                                                reorderManagedPipelineSteps(currentItem.id, copy);
                                              }}
                                              className="p-1.5 rounded-lg text-slate-400 hover:text-[#FF4200] hover:bg-orange-50 dark:hover:bg-white/10 transition-colors"
                                              title="위로 이동"
                                            >
                                              <ArrowUp className="w-3.5 h-3.5" />
                                            </button>
                                          )}
                                          {idx < currentItem.steps.length - 1 && (
                                            <button
                                              type="button"
                                              onClick={(e) => {
                                                e.stopPropagation();
                                                const copy = [...currentItem.steps];
                                                const [moved] = copy.splice(idx, 1);
                                                copy.splice(idx + 1, 0, moved);
                                                reorderManagedPipelineSteps(currentItem.id, copy);
                                              }}
                                              className="p-1.5 rounded-lg text-slate-400 hover:text-[#FF4200] hover:bg-orange-50 dark:hover:bg-white/10 transition-colors"
                                              title="아래로 이동"
                                            >
                                              <ArrowDown className="w-3.5 h-3.5" />
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    </Reorder.Item>

                                    {/* Connector Wire Visual between stages */}
                                    {idx < currentItem.steps.length - 1 && (
                                      <div className="flex items-center justify-center -my-1 py-0.5">
                                        <div className="w-0.5 h-2.5 bg-gradient-to-b from-[#FF4200]/50 to-slate-200 dark:to-white/10 rounded-full" />
                                      </div>
                                    )}
                                  </React.Fragment>
                                ))}
                              </Reorder.Group>
                            </div>
                          </div>

                          {/* 하단 푸터 액션 바: 스냅컷 시그니처 미니멀 디자인 규격 (하단 안정 앵커링) */}
                          <div className="mt-auto pt-4 pb-0.5 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400">
                              <span
                                className={cn(
                                  "w-2.5 h-2.5 rounded-full shrink-0",
                                  currentItem.isPublished
                                    ? "bg-emerald-500"
                                    : validation.track === "USE_CASE_SPECIALIZED"
                                    ? "bg-blue-500"
                                    : "bg-[#FF4200]"
                                )}
                              />
                              <span className="truncate">
                                {currentItem.isPublished
                                  ? "광장에 등록된 노하우를 수정하거나 재발행할 수 있습니다."
                                  : validation.track === "USE_CASE_SPECIALIZED"
                                  ? "동일 도구 조합이지만 새로운 용도의 프리셋으로 발행됩니다 (전용 공유 링크 발급)."
                                  : "체이닝 노드를 광장에 공유하고 크리에이터 수익을 창출하세요."}
                              </span>
                            </div>

                            <motion.button
                              whileHover={validation.isValid || currentItem.isPublished ? { scale: 1.01 } : {}}
                              whileTap={validation.isValid || currentItem.isPublished ? { scale: 0.98 } : {}}
                              type="button"
                              onClick={handleCommunityUpload}
                              className={cn(
                                "w-full sm:w-auto h-11 px-6 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs shrink-0",
                                !currentItem.isPublished && !validation.isValid
                                  ? "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 cursor-not-allowed"
                                  : "bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 border border-slate-900 dark:border-white"
                              )}
                            >
                              <Share2 className="w-4 h-4 text-[#FF4200]" />
                              <span>
                                {currentItem.isPublished
                                  ? "노하우 공유창 열기"
                                  : !validation.isValid
                                  ? "최소 2단계 구성 필요"
                                  : validation.track === "USE_CASE_SPECIALIZED"
                                  ? "용도 특화 업로드"
                                  : "커뮤니티 업로드"}
                              </span>
                              {!currentItem.isPublished && validation.isValid && (
                                <span
                                  className={cn(
                                    "px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ml-0.5",
                                    validation.track === "USE_CASE_SPECIALIZED"
                                      ? "bg-blue-500/20 text-blue-400 dark:text-blue-600"
                                      : "bg-[#FF4200]/20 text-[#FF4200]"
                                  )}
                                >
                                  {validation.track === "USE_CASE_SPECIALIZED" ? "공유 링크" : "+100P"}
                                </span>
                              )}
                              <ArrowRight className="w-3.5 h-3.5 opacity-60 ml-0.5" />
                            </motion.button>
                          </div>
                        </motion.div>
                      )}

                      {/* ── 탭 2: SNS 업로드 / 원고 생성 (토큰 이코노미 폐쇄 루프 & 구글 애드센스 고도화) ── */}
                      {activeTab === "sns" && (
                        <motion.div
                          key="sns"
                          initial={{ opacity: 0, y: 10, scale: 0.995 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.995 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="flex-1 min-h-0 flex flex-col justify-between space-y-4 pt-1"
                        >
                          {/* 1. 광장 발행 상태 & 포인트 지갑 배너 (하이브리드 워크플로우 게이트) */}
                          {!isPublished ? (
                            <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between gap-3 shrink-0">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <h4 className="text-xs sm:text-sm font-bold text-amber-900 dark:text-amber-200 truncate">
                                      광장 공식 발행 전 (미리보기 모드)
                                    </h4>
                                    <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-500/20 text-amber-800 dark:text-amber-300 shrink-0">
                                      임시 초안
                                    </span>
                                  </div>
                                  <p className="text-[11px] sm:text-xs text-amber-700/90 dark:text-amber-300/80 truncate">
                                    광장에 공식 발행하시면 <strong>검증 프리셋</strong>으로 등록되며 전용 공유 링크가 활성화됩니다.
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={handleCommunityUpload}
                                className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors shadow-xs cursor-pointer flex items-center gap-1.5 active:scale-95"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>공식 발행 (+100P)</span>
                              </button>
                            </div>
                          ) : (
                            <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between gap-3 shrink-0">
                              <div className="flex items-center gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                <div>
                                  <span className="text-xs sm:text-sm font-bold text-emerald-900 dark:text-emerald-200">
                                    크리에이터 광장 공식 발행 완료
                                  </span>
                                  <span className="text-[11px] sm:text-xs text-emerald-700/80 dark:text-emerald-300/80 ml-2">
                                    (전용 프리셋 공유 딥링크 활성화됨)
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-extrabold shadow-2xs shrink-0">
                                <Coins className="w-4 h-4 text-emerald-500" />
                                <span>내 지갑: {points} P</span>
                              </div>
                            </div>
                          )}

                          {/* 2. 스타일 프리셋 셀렉터 & 다중 패턴 셔플링 툴바 */}
                          <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
                            <div className="flex items-center gap-2.5">
                              <Sliders className="w-3.5 h-3.5 text-[#FF4200]" />
                              <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                                원고 스타일:
                              </span>
                              <select
                                value={selectedArchetype}
                                onChange={(e) => handleArchetypeChange(e.target.value as ArticleArchetype)}
                                className="px-2.5 py-1.5 text-xs sm:text-sm rounded-xl bg-white dark:bg-[#1d1f25] border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 font-bold focus:outline-none cursor-pointer"
                              >
                                {Object.entries(ARCHETYPE_META).map(([key, meta]) => (
                                  <option key={key} value={key}>
                                    {meta.label}
                                  </option>
                                ))}
                              </select>
                            </div>

                            {/* 4대 품질 인디케이터 배지 */}
                            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              <span className="px-2 py-0.5 rounded-lg bg-slate-200/60 dark:bg-white/10">
                                ✓ {articleResult?.charCount || 0}자
                              </span>
                              <span className="px-2 py-0.5 rounded-lg bg-slate-200/60 dark:bg-white/10">
                                ✓ H2/H3 {articleResult?.headingsCount || 0}개
                              </span>
                              <span className="px-2 py-0.5 rounded-lg bg-slate-200/60 dark:bg-white/10">
                                ✓ 4열 실측표
                              </span>
                              <span className="px-2 py-0.5 rounded-lg bg-[#FF4200]/10 text-[#FF4200]">
                                ✓ AdSense {articleResult?.adsenseSlotsCount || 0}개
                              </span>
                              <button
                                type="button"
                                onClick={handleRerollPattern}
                                className="ml-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-white dark:bg-[#1d1f25] hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                                title="다른 패턴 셔플링"
                              >
                                <RefreshCw className="w-3 h-3 text-[#FF4200]" />
                                <span>{isCurrentUnlocked ? "10P 재생성" : "패턴 변경"}</span>
                              </button>
                            </div>
                          </div>

                          {/* 3. 2열 스튜디오 그리드: 마크다운 프리뷰 + 공유 채널 액션 (하단 공간 100% 흡수) */}
                          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
                            {/* 좌측: 실시간 마크다운 원고 프리뷰 */}
                            <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex flex-col justify-between relative overflow-hidden shadow-2xs space-y-3">
                              <div className="flex items-center justify-between shrink-0">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-[#FF4200]" />
                                  구글 애드센스 고단가 원고 프리뷰
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={handleCopyArticle}
                                    className={cn(
                                      "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1",
                                      isFullyUnlocked
                                        ? "bg-[#FF4200]/10 text-[#FF4200] hover:bg-[#FF4200] hover:text-white"
                                        : "bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-slate-200"
                                    )}
                                    title={isFullyUnlocked ? "마크다운 복사" : "발행 및 잠금 해제 후 복사 가능"}
                                  >
                                    {!isFullyUnlocked && <Lock className="w-2.5 h-2.5 text-slate-400" />}
                                    {articleCopied ? <Check className="w-2.5 h-2.5" /> : (isFullyUnlocked ? <Copy className="w-2.5 h-2.5" /> : null)}
                                    <span>{articleCopied ? "복사됨" : "MD 복사"}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={handleCopyHtml}
                                    className={cn(
                                      "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1",
                                      isFullyUnlocked
                                        ? "bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-slate-200"
                                        : "bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-slate-200"
                                    )}
                                    title={isFullyUnlocked ? "네이버/워드프레스용 클린 HTML 복사" : "발행 및 잠금 해제 후 복사 가능"}
                                  >
                                    {!isFullyUnlocked && <Lock className="w-2.5 h-2.5 text-slate-400" />}
                                    {htmlCopied ? <Check className="w-2.5 h-2.5 text-emerald-500" /> : (isFullyUnlocked ? <FileCode className="w-2.5 h-2.5 text-blue-500" /> : null)}
                                    <span>{htmlCopied ? "복사됨" : "HTML"}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={handleDownloadMd}
                                    className={cn(
                                      "p-1.5 rounded-lg transition-colors cursor-pointer",
                                      isFullyUnlocked
                                        ? "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
                                        : "text-slate-300 dark:text-slate-600 hover:bg-slate-100"
                                    )}
                                    title={isFullyUnlocked ? "마크다운 다운로드" : "발행 및 잠금 해제 후 다운로드 가능"}
                                  >
                                    <Download className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              {/* 프리뷰 본문 컨테이너: 높이를 h-[300px] sm:h-[330px] lg:h-[360px]로 대폭 확장하여 하단 여백 완전 흡수 */}
                              <div className="relative flex-1 min-h-0 flex flex-col">
                                {isArticleGenerating ? (
                                  <div className="h-[300px] sm:h-[330px] lg:h-[360px] overflow-hidden p-2 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-white/5">
                                    <ManuscriptSkeleton />
                                  </div>
                                ) : (
                                  <div
                                    className={cn(
                                      "h-[300px] sm:h-[330px] lg:h-[360px] overflow-y-auto p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-white/5 font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap transition-all select-none",
                                      !isFullyUnlocked && "blur-[3px] select-none pointer-events-none"
                                    )}
                                  >
                                    {previewArticleMarkdown}
                                  </div>
                                )}

                                {/* [1단계 잠금]: 광장 공식 발행 전 비공개 오버레이 */}
                                {!isPublished && (
                                  <div className="absolute inset-0 bg-white/80 dark:bg-[#1d1f25]/85 backdrop-blur-[2px] rounded-xl flex flex-col items-center justify-center p-4 text-center z-10 space-y-3">
                                    <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center shadow-xs">
                                      <Lock className="w-5 h-5" />
                                    </div>
                                    <div className="space-y-1 max-w-xs">
                                      <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                                        광장 공식 발행 후 원고 잠금 해제 가능
                                      </h5>
                                      <p className="text-xs text-slate-500 dark:text-slate-400">
                                        광장에 먼저 공식 발행(+100P)하셔야 고단가 원고가 활성화됩니다.
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={handleCommunityUpload}
                                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 cursor-pointer"
                                    >
                                      <Sparkles className="w-3.5 h-3.5" />
                                      <span>공식 발행하고 +100P 받기</span>
                                    </button>
                                  </div>
                                )}

                                {/* [2단계 잠금]: 공식 발행 완료되었으나 50P 잠금 해제 전 오버레이 */}
                                {isPublished && !isCurrentUnlocked && (
                                  <div className="absolute inset-0 bg-white/80 dark:bg-[#1d1f25]/85 backdrop-blur-[2px] rounded-xl flex flex-col items-center justify-center p-4 text-center z-10 space-y-3">
                                    <div className="w-10 h-10 rounded-2xl bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20 flex items-center justify-center shadow-xs">
                                      <Lock className="w-5 h-5" />
                                    </div>
                                    <div className="space-y-1 max-w-xs">
                                      <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                                        고단가 애드센스 원고 잠금 해제
                                      </h5>
                                      <p className="text-xs text-slate-500 dark:text-slate-400">
                                        50P를 사용하여 전용 딥링크 매립 원고를 확정 발행합니다.
                                      </p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={handleUnlockArticle}
                                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition-transform active:scale-95 cursor-pointer"
                                    >
                                      <Coins className="w-3.5 h-3.5 text-[#FF4200]" />
                                      <span>💎 50P 사용하고 확정 원고 발행하기</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* 우측: 딥링크 백링크 & SNS 원클릭 공유 */}
                            <div className="flex flex-col justify-between gap-4">
                              {/* 딥링크 카드 */}
                              <div className="flex-1 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1d1f25] flex flex-col justify-between space-y-3 shadow-2xs">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-[#FF4200]" />
                                    전용 파이프라인 공유 링크
                                  </span>
                                  {isFullyUnlocked ? (
                                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                      공유 링크 활성
                                    </span>
                                  ) : isPublished ? (
                                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center gap-1">
                                      <Lock className="w-2.5 h-2.5" /> 50P 잠금 대기
                                    </span>
                                  ) : (
                                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-bold bg-slate-200/60 dark:bg-white/10 text-slate-500 dark:text-slate-400 flex items-center gap-1">
                                      <Lock className="w-2.5 h-2.5" /> 광장 미발행
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                  {isFullyUnlocked
                                    ? "방문자가 클릭하면 브라우저에서 해당 파이프라인이 자동으로 세팅되어 바로 사용할 수 있습니다."
                                    : isPublished
                                    ? "광장 발행을 완료하시면 독자에게 바로 공유할 수 있는 전용 딥링크가 활성화됩니다."
                                    : "크리에이터 광장에 공식 발행하시면 전용 레퍼럴 해시와 프리셋 공유 추적 코드가 생성됩니다."}
                                </p>
                                <div className="flex items-center gap-2 pt-1">
                                  <input
                                    type="text"
                                    readOnly
                                    value={
                                      isFullyUnlocked
                                        ? pipelineDeepLink
                                        : `${siteUrl}/community?ref=🔒_50P_잠금해제_후_고유링크_발급`
                                    }
                                    className={cn(
                                      "flex-1 h-11 px-3 text-xs sm:text-[13px] font-mono rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 select-all focus:outline-none transition-all",
                                      !isFullyUnlocked && "opacity-60 select-none text-slate-400 dark:text-slate-500"
                                    )}
                                  />
                                  <button
                                    type="button"
                                    onClick={handleCopyLink}
                                    className={cn(
                                      "h-11 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0",
                                      isFullyUnlocked
                                        ? "bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 shadow-xs active:scale-95"
                                        : "bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-slate-200/60 border border-slate-200/60 dark:border-white/5"
                                    )}
                                    title={isFullyUnlocked ? "딥링크 복사" : "50P 확정 발행 후 복사 활성화"}
                                  >
                                    {!isFullyUnlocked ? (
                                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                                    ) : linkCopied ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5 text-[#FF4200]" />
                                    )}
                                    <span>{linkCopied ? "복사됨" : "복사"}</span>
                                  </button>
                                </div>
                              </div>

                              {/* SNS 원클릭 채널 */}
                              <div className="p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1d1f25] space-y-3 shadow-2xs">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                  외부 채널 즉시 바이럴 공유
                                </span>
                                <div className="grid grid-cols-2 gap-2.5">
                                  <button
                                    type="button"
                                    onClick={handleShareTwitter}
                                    className={cn(
                                      "h-11 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-2xs",
                                      isFullyUnlocked
                                        ? "bg-black text-white hover:bg-slate-800"
                                        : "bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-500 border border-slate-200/60 dark:border-white/5 hover:bg-slate-200/50"
                                    )}
                                    title={isFullyUnlocked ? "트위터에 딥링크 공유" : "50P 확정 발행 후 공유 활성화"}
                                  >
                                    {!isFullyUnlocked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                                    <span>X (트위터) 포스팅</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={handleOpenArticleModal}
                                    className={cn(
                                      "h-11 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer flex items-center justify-center gap-2",
                                      isFullyUnlocked
                                        ? "bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-800 dark:text-white"
                                        : "bg-slate-100/60 dark:bg-white/5 text-slate-400 dark:text-slate-500 hover:bg-slate-200/50"
                                    )}
                                    title={isFullyUnlocked ? "원고 생성기 팝업 열기" : "50P 확정 발행 후 이용 가능"}
                                  >
                                    {!isFullyUnlocked ? (
                                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                                    ) : (
                                      <FileText className="w-3.5 h-3.5 text-[#FF4200]" />
                                    )}
                                    <span>원고 생성기 팝업</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ── 탭 3: 조회하기 (발행 성과) ── */}
                      {activeTab === "stats" && (
                        <motion.div
                          key="stats"
                          initial={{ opacity: 0, y: 10, scale: 0.995 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.995 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="flex-1 min-h-0 flex flex-col justify-between space-y-6 pt-2"
                        >
                          {currentItem.isPublished ? (
                            <>
                              {/* 4대 지표 벤토 그리드 */}
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                                <div className="p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] text-center space-y-3 shadow-2xs">
                                  <div className="w-10 h-10 mx-auto rounded-2xl bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 flex items-center justify-center">
                                    <Eye className="w-5 h-5" />
                                  </div>
                                  <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-mono">
                                    {(currentItem.stats?.viewsCount || 24).toLocaleString()}
                                  </div>
                                  <div className="text-xs sm:text-sm text-slate-500 font-semibold">총 조회수</div>
                                </div>

                                <div className="p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] text-center space-y-3 shadow-2xs">
                                  <div className="w-10 h-10 mx-auto rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center">
                                    <Heart className="w-5 h-5 fill-red-500/20" />
                                  </div>
                                  <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-mono">
                                    {(currentItem.stats?.likesCount || 6).toLocaleString()}
                                  </div>
                                  <div className="text-xs sm:text-sm text-slate-500 font-semibold">좋아요</div>
                                </div>

                                <div className="p-6 sm:p-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.02] text-center space-y-3 shadow-2xs">
                                  <div className="w-10 h-10 mx-auto rounded-2xl bg-orange-500/10 text-[#FF4200] flex items-center justify-center">
                                    <Play className="w-5 h-5" />
                                  </div>
                                  <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-mono">
                                    {(currentItem.stats?.runsCount || 3).toLocaleString()}
                                  </div>
                                  <div className="text-xs sm:text-sm text-slate-500 font-semibold">실행/복제수</div>
                                </div>

                                <div className="p-6 sm:p-7 rounded-2xl border border-orange-500/20 bg-orange-500/5 dark:bg-orange-500/10 text-center space-y-3 shadow-2xs">
                                  <div className="w-10 h-10 mx-auto rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                                    <Coins className="w-5 h-5" />
                                  </div>
                                  <div className="text-3xl sm:text-4xl font-black text-[#FF4200] font-mono">
                                    +{(currentItem.stats?.earnedPoints || 115).toLocaleString()} P
                                  </div>
                                  <div className="text-xs sm:text-sm text-orange-600/80 font-semibold">기여 포인트 기록</div>
                                </div>
                              </div>

                              <motion.button
                                whileHover={{ scale: 1.005 }}
                                whileTap={{ scale: 0.99 }}
                                type="button"
                                onClick={handleViewPublishedPreset}
                                className="w-full py-4 sm:py-5 px-6 rounded-2xl border border-slate-200/80 dark:border-white/10 hover:border-[#FF4200]/50 hover:bg-orange-50/40 dark:hover:bg-orange-950/20 text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xs mt-auto"
                              >
                                <ExternalLink className="w-4 h-4 text-[#FF4200]" />
                                <span>크리에이터 광장에서 내 파이프라인 열람하기</span>
                              </motion.button>
                            </>
                          ) : (
                            <div className="py-20 sm:py-28 px-6 text-center space-y-5 rounded-3xl border border-dashed border-slate-200/80 dark:border-white/10 my-auto">
                              <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                                <TrendingUp className="w-8 h-8" />
                              </div>
                              <div className="space-y-2">
                                <h5 className="text-base font-bold text-slate-900 dark:text-white">
                                  아직 광장에 발행되지 않은 파이프라인입니다
                                </h5>
                                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                                  [커뮤니티 업로드]를 통해 광장에 등록하시면 프리셋 공유 현황을 관리할 수 있습니다.
                                </p>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="button"
                                onClick={handleCommunityUpload}
                                className="px-6 py-3.5 rounded-xl bg-[#FF4200] hover:bg-[#e03a00] text-white text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer shadow-md"
                              >
                                <span>지금 바로 커뮤니티 업로드 (+100P)</span>
                                <ArrowRight className="w-4 h-4" />
                              </motion.button>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center p-8 text-center text-xs text-slate-400">
                    좌측 목록에서 관리할 파이프라인을 선택하세요.
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

      {/* SNS 블로그 마케팅 원고 및 백링크 팝업 모달 */}
      {currentItem && (
        <PipelineArticleModal
          isOpen={isArticleModalOpen}
          onClose={() => setIsArticleModalOpen(false)}
          steps={currentItem.steps.map((s, idx) => ({
            id: `step-${idx}-${s.toolId}`,
            toolId: s.toolId,
            settings: s.settings || {},
          }))}
          activePreset={
            publishedPreset
              ? {
                  preset_id: publishedPreset.id,
                  title: publishedPreset.title,
                  description: publishedPreset.description,
                  category: publishedPreset.category,
                  nodes: publishedPreset.pipeline.nodes.map((n) => ({
                    step: n.step,
                    snap_tool_id: n.toolId,
                    tool_id: n.toolId,
                    options: n.settings,
                  })),
                  chain_valid: true,
                }
              : null
          }
        />
      )}
    </>
  );
}

export default PipelineManagerModal;
