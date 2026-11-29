/**
 * SNAP CUT C2C 크리에이터 광장 · 나만의 파이프라인 노하우 등록 모달 (+100P 리워드)
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss Studio Bento & High-End Creator UI
 * - 촌스러운 양산형 반짝이/번개 아이콘 배제 및 전문 크리에이터 툴 규격 적용
 * - 5대 카테고리 인터랙티브 칩 그리드 셀렉터
 * - WASM 파이프라인 체이닝 시각화 스트립
 * ---------------------------------------------------------------------------
 */

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  Share2,
  AlertCircle,
  ChevronRight,
  ArrowRight,
  ShoppingBag,
  Video,
  FileText,
  Palette,
  Layers,
  Sparkles,
  Lightbulb,
  RefreshCw,
  Tag,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { useCommunityStore } from "@/stores/community-store";
import { usePipelineStore } from "@/stores/pipeline-store";
import {
  getOrCreateLocalCreatorId,
  sanitizePromoUrl,
  useWalletStore,
} from "@/stores/wallet-store";
import type { CommunityCategory, PresetPost } from "@/types/community";
import { cn } from "@/lib/utils";
import { generatePresetTipsAndTags } from "@/lib/community/preset-tips-generator";
import {
  validatePipelineSubmission,
  getDailyRewardStatus,
} from "@/lib/community/pipeline-dna-validator";
import { useTranslation } from "@/contexts/i18n-context";
import { isKoreanLocale } from "@/lib/community/community-i18n";

interface CategoryOption {
  id: CommunityCategory;
  label: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: "ecommerce", label: "이커머스 / 셀러", labelEn: "E-commerce / Seller", icon: ShoppingBag },
  { id: "video", label: "유튜브 / 숏폼", labelEn: "YouTube / Shorts", icon: Video },
  { id: "document", label: "문서 / 비즈니스", labelEn: "Docs / Business", icon: FileText },
  { id: "design", label: "디자인 / SNS", labelEn: "Design / Social", icon: Palette },
  { id: "batch", label: "대량 일괄 배치", labelEn: "Bulk Batch", icon: Layers },
];

// 빈 파이프라인 상태에서 검증·카운트·제출이 100% 동일하게 참조하는 정규 1351 폴백 스텝
const DEFAULT_FALLBACK_NODES = [
  { step: 1, toolId: "remove-background", toolNameKo: "배경 제거", settings: {} },
  { step: 2, toolId: "crop", toolNameKo: "비율 크롭", settings: { ratio: "1:1" } },
  { step: 3, toolId: "resize", toolNameKo: "정방형 리사이즈", settings: { width: 1080, height: 1080 } },
  { step: 4, toolId: "compress", toolNameKo: "용량 압축", settings: { format: "webp", quality: 85 } },
];

export function PresetSubmitModal() {
  const { locale } = useTranslation();
  const isKo = isKoreanLocale(locale);
  const isOpen = useCommunityStore((s) => s.isSubmitModalOpen);
  const closeSubmitModal = useCommunityStore((s) => s.closeSubmitModal);
  const addNewPreset = useCommunityStore((s) => s.addNewPreset);
  const presetToPreFill = useCommunityStore((s) => s.presetToPreFill);
  const markManagedAsPublished = useCommunityStore((s) => s.markManagedAsPublished);
  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const presets = useCommunityStore((s) => s.presets);
  const currentPipelineSteps = usePipelineStore((s) => s.steps);
  const creatorProfile = useWalletStore((s) => s.creatorProfile);
  const walletTier = useWalletStore((s) => s.tier);
  const isPromoLinkEligible = useWalletStore((s) => s.isPromoLinkEligible);

  // 관리 파이프라인이 이미 발행된 경우 해당 publishedPresetId를 DNA 제외 ID로 매핑
  const existingPublishedPresetId = React.useMemo(() => {
    if (!presetToPreFill?.managedId) return undefined;
    return managedPipelines.find((m) => m.id === presetToPreFill.managedId)?.publishedPresetId;
  }, [presetToPreFill?.managedId, managedPipelines]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<CommunityCategory>("ecommerce");
  const [authorName, setAuthorName] = useState(
    creatorProfile?.displayName?.trim() || "익명 크리에이터",
  );
  const [tagsInput, setTagsInput] = useState("");
  const [recommendedTagChips, setRecommendedTagChips] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // 전송된 파이프라인 데이터 및 지능형 실전 활용팁/태그 자동 생성 프리필
  React.useEffect(() => {
    if (isOpen) {
      const effectiveSteps =
        presetToPreFill?.steps && presetToPreFill.steps.length > 0
          ? presetToPreFill.steps
          : currentPipelineSteps.length > 0
          ? currentPipelineSteps
          : DEFAULT_FALLBACK_NODES;

      const advice = generatePresetTipsAndTags(effectiveSteps, presetToPreFill?.title);

      setTitle(presetToPreFill?.title || advice.title);

      // 이미 사용자가 커스텀 작성한 고품질 설명이 있는 경우가 아니면, 지능형 실전 팁 전문으로 프리필
      const isGenericDesc =
        !presetToPreFill?.description ||
        presetToPreFill.description.includes("커스텀 온디바이스 파이프라인") ||
        presetToPreFill.description.includes("고속 자동화 워크플로우");

      setDescription(isGenericDesc ? advice.description : (presetToPreFill?.description || ""));
      setCategory(advice.category);
      setTagsInput(advice.tags.join(", "));
      setRecommendedTagChips(advice.recommendedTagChips);
      if (creatorProfile?.displayName?.trim()) {
        setAuthorName(creatorProfile.displayName.trim());
      }
    } else {
      setTitle("");
      setDescription("");
      setTagsInput("");
      setRecommendedTagChips([]);
      setError(null);
    }
  }, [isOpen, presetToPreFill, currentPipelineSteps]);

  // 실전 활용 팁 및 태그 다시 쓰기 핸들러
  const handleRegenerateTips = () => {
    const effectiveSteps =
      presetToPreFill?.steps && presetToPreFill.steps.length > 0
        ? presetToPreFill.steps
        : currentPipelineSteps.length > 0
        ? currentPipelineSteps
        : DEFAULT_FALLBACK_NODES;

    const advice = generatePresetTipsAndTags(effectiveSteps, title);
    setDescription(advice.description);
    setTagsInput(advice.tags.join(", "));
    setRecommendedTagChips(advice.recommendedTagChips);
    toast.success("💡 파이프라인 분석 기반 실전 팁과 검색 키워드가 갱신되었습니다!");
  };

  // 추천 태그 칩 클릭 시 인풋에 추가
  const handleAddTagChip = (tag: string) => {
    const currentTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    if (currentTags.includes(tag)) {
      setTagsInput(currentTags.filter((t) => t !== tag).join(", "));
    } else {
      setTagsInput([...currentTags, tag].join(", "));
    }
  };

  const effectiveNodesCount =
    presetToPreFill?.steps && presetToPreFill.steps.length > 0
      ? presetToPreFill.steps.length
      : currentPipelineSteps.length > 0
      ? currentPipelineSteps.length
      : DEFAULT_FALLBACK_NODES.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(isKo ? "프리셋 제목을 입력해 주세요." : "Please enter a preset title.");
      return;
    }
    if (!description.trim()) {
      setError(isKo ? "활용 꿀팁 및 상세 설명을 작성해 주세요." : "Please enter usage tips and description.");
      return;
    }

    const effectiveSteps =
      presetToPreFill?.steps && presetToPreFill.steps.length > 0
        ? presetToPreFill.steps
        : currentPipelineSteps;

    const nodes =
      effectiveSteps.length > 0
        ? effectiveSteps.map((step, idx) => ({
            step: idx + 1,
            toolId: step.toolId,
            toolNameKo: step.toolId,
            settings: { ...(step.settings || {}) },
          }))
        : DEFAULT_FALLBACK_NODES.map((n) => ({ ...n, settings: { ...n.settings } }));

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter((t) => t.length > 0);

    setValidationError(null);

    // 파이프라인 DNA 시그니처 중복 및 표절/무변형 복제 검증 (듀얼 트랙)
    const validation = validatePipelineSubmission(
      nodes,
      presets,
      { title: title.trim(), description: description.trim() },
      existingPublishedPresetId
    );

    if (!validation.isValid) {
      setValidationError(validation.userMessage);
      toast.error(validation.userMessage, { duration: 6000 });
      return;
    }

    const cleanPromoUrl = isPromoLinkEligible()
      ? sanitizePromoUrl(creatorProfile?.promoUrl)
      : "";

    const newPost: PresetPost = {
      id: `preset-user-${Date.now()}`,
      sourceLocale: locale,
      title: title.trim(),
      description: description.trim(),
      category: category === "all" ? "ecommerce" : category,
      author: {
        id: getOrCreateLocalCreatorId(),
        name: authorName.trim() || creatorProfile?.displayName?.trim() || "익명 크리에이터",
        badge:
          walletTier === "master_seller"
            ? "MASTER"
            : walletTier === "pro_creator"
              ? "PRO CREATOR"
              : "COMMUNITY",
        tier: walletTier,
        tagline: creatorProfile?.tagline?.trim() || undefined,
        promoLabel: cleanPromoUrl
          ? creatorProfile?.promoLabel?.trim() || "크리에이터 대표 채널"
          : undefined,
        promoUrl: cleanPromoUrl || undefined,
      },
      pipeline: {
        nodes,
        totalSteps: nodes.length,
        estimatedRuntimeMs: 1200 + nodes.length * 300,
      },
      stats: {
        runsCount: 1,
        likesCount: 1,
        forksCount: 0,
      },
      media: {
        beforeThumb: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
        afterThumb: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80",
        aspectRatio: "1:1",
      },
      tags: tags.length > 0 ? tags : ["크리에이터", "노하우", category],
      createdAt: new Date().toISOString(),
    };

    const awardedPoints = addNewPreset(newPost);
    if (presetToPreFill?.managedId) {
      markManagedAsPublished(presetToPreFill.managedId, newPost.id, awardedPoints);
    }
  };

  // 실시간 듀얼 트랙 파이프라인 검증 (트랙 A: 신규 조합 vs 트랙 B: 용도 특화)
  const currentValidation = React.useMemo(() => {
    const effectiveSteps =
      presetToPreFill?.steps && presetToPreFill.steps.length > 0
        ? presetToPreFill.steps
        : currentPipelineSteps.length > 0
        ? currentPipelineSteps
        : DEFAULT_FALLBACK_NODES;

    const nodes = effectiveSteps.map((step, idx) => ({
      step: idx + 1,
      toolId: step.toolId,
      settings: step.settings || {},
    }));

    return validatePipelineSubmission(
      nodes,
      presets,
      { title, description },
      existingPublishedPresetId
    );
  }, [presetToPreFill, currentPipelineSteps, presets, title, description, existingPublishedPresetId]);

  const rewardStatus = React.useMemo(() => {
    return getDailyRewardStatus(currentValidation.track);
  }, [currentValidation.track]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSubmitModal();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, closeSubmitModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden select-none"
        >
          {/* Backdrop Blur Fade Motion (1351 메인 프로젝트 표준) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: SNAP_BACKDROP_TRANSITION }}
            exit={{ opacity: 0, transition: SNAP_BACKDROP_EXIT }}
            onClick={closeSubmitModal}
            aria-hidden="true"
            className={SNAP_MODAL_BACKDROP_CLASS}
          />

          {/* Modal Window Container (스프링 물리 엔진 모션) */}
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0, transition: SNAP_MODAL_SPRING }}
            exit={{ scale: 0.97, opacity: 0, y: 8, transition: SNAP_MODAL_EXIT }}
            data-lenis-prevent="true"
            className={cn(
              "relative z-10 w-full max-w-2xl flex flex-col overflow-hidden",
              SNAP_MODAL_PANEL_CLASS,
            )}
          >
          {/* ── Modal Header: Swiss Studio Title Bar ── */}
          <div className="px-6 py-4.5 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between shrink-0 bg-white dark:bg-[#1a1b1e]">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center shrink-0 shadow-xs">
                <Share2 className="w-4 h-4 text-[#FF4200]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {isKo ? "작업 노하우 파이프라인 공개" : "Publish Workflow Pipeline"}
                  </h3>
                  <span className={cn(
                    "text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border",
                    currentValidation.track === "USE_CASE_SPECIALIZED"
                      ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                      : rewardStatus.isEligibleToday
                      ? "bg-orange-500/10 text-[#FF4200] border-orange-500/20"
                      : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10"
                  )}>
                    {rewardStatus.badgeLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {isKo
                    ? "내 작업실의 최적화 체이닝 노드를 커뮤니티와 공유하고 프리셋 공유를 획득합니다."
                    : "Share your optimized chained nodes with the community and earn lifetime royalties."}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeSubmitModal}
              className="w-8 h-8 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* ── Modal Form Body ── */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[78vh]">
            {validationError && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2.5 shadow-2xs">
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong className="font-bold block mb-0.5">
                    {isKo ? "등록 검증 안내" : "Submission Validation"}
                  </strong>
                  <span>{validationError}</span>
                </div>
              </div>
            )}

            {!validationError && currentValidation.track === "USE_CASE_SPECIALIZED" && (
              <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 text-xs text-blue-700 dark:text-blue-300 flex items-start gap-2.5 shadow-2xs">
                <Sparkles className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong className="font-bold block mb-0.5">
                    {isKo
                      ? "💡 [용도 특화 발행 모드] 동일 조합 등록 안내"
                      : "💡 [Use-Case Specialized Mode] Similar Chain Detected"}
                  </strong>
                  <span>
                    {isKo ? (
                      <>
                        기존 등록작({currentValidation.matchedPreset?.title || "동일 조합"})과 도구 체인이 같습니다.
                        새로운 활용 목적과 노하우(10자 이상)를 작성하시면 검증된 프리셋으로 광장에 등록되며 <strong>전용 공유 링크</strong>가 발급됩니다.
                      </>
                    ) : (
                      <>
                        This chain matches an existing entry ({currentValidation.matchedPreset?.title || "Same Chain"}).
                        Describe a new use-case (10+ chars) to publish your verified preset and get a <strong>dedicated share link</strong>.
                      </>
                    )}
                  </span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-2 shadow-2xs">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="font-semibold">{error}</span>
              </div>
            )}

            {/* 1. 현재 장착된 파이프라인 노드 체이닝 프리뷰 */}
            <div className="p-4 rounded-2xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 space-y-2.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {presetToPreFill
                    ? isKo
                      ? `전송된 파이프라인: ${presetToPreFill.title || "커스텀"}`
                      : `Imported Pipeline: ${presetToPreFill.title || "Custom"}`
                    : isKo
                      ? "연동 파이프라인 노드"
                      : "Linked Pipeline Nodes"}{" "}
                  ({effectiveNodesCount} STEPS)
                </span>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md font-bold">
                  {isKo ? "파이프라인 실행 준비완료" : "Pipeline Execution Ready"}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {(presetToPreFill?.steps && presetToPreFill.steps.length > 0
                  ? presetToPreFill.steps
                  : currentPipelineSteps.length > 0
                  ? currentPipelineSteps
                  : [
                      { toolId: "remove-bg" },
                      { toolId: "aspect-ratio" },
                      { toolId: "resize" },
                      { toolId: "compress" },
                    ]
                ).map((s, idx, arr) => (
                  <React.Fragment key={idx}>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 shadow-2xs">
                      #{idx + 1} {s.toolId}
                    </span>
                    {idx < arr.length - 1 && (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* 2. 카테고리 인터랙티브 칩 그리드 셀렉터 (촌스러운 select 제거) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                {isKo ? "업종 카테고리" : "Category"}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {CATEGORY_OPTIONS.map((opt) => {
                  const isSelected = category === opt.id;
                  const Icon = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCategory(opt.id)}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded-xl border text-xs font-medium transition-all cursor-pointer text-left shadow-2xs",
                        isSelected
                          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white font-bold"
                          : "bg-white dark:bg-[#1a1b1e] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
                      )}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate text-[11px]">{isKo ? opt.label : opt.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. 노하우 타이틀 입력 */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                {isKo ? "노하우 파이프라인 명칭" : "Pipeline Title"}
              </label>
              <input
                type="text"
                placeholder={
                  isKo
                    ? "예: [쿠팡/스마트스토어] 썸네일 규격 빠른 최적화 콤보"
                    : "e.g. [E-commerce] 1-Second Square Thumbnail Optimization Combo"
                }
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-[#151619] border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#FF4200]/20 focus:border-[#FF4200] transition-all shadow-2xs"
              />
            </div>

            {/* 4. 실전 활용 팁 및 상세 설명 (자동 생성 프리필 & 수정 가능) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{isKo ? "실전 활용 팁 & 체이닝 노하우 (BLUF 요약)" : "Practical Tips & Chaining Guide"}</span>
                </label>
                <button
                  type="button"
                  onClick={handleRegenerateTips}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FF4200] hover:text-[#E03A00] hover:underline cursor-pointer transition-all"
                  title={isKo ? "파이프라인 체인을 다시 분석하여 새로운 실전 팁을 생성합니다" : "Re-analyze pipeline chain to generate new tips"}
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{isKo ? "추천 팁 다시 쓰기" : "Regenerate Tips"}</span>
                </button>
              </div>

              <textarea
                rows={5}
                placeholder={
                  isKo
                    ? "어떤 업무 상황에서 이 파이프라인을 실행하면 작업 시간을 90% 이상 단축할 수 있는지 작성해 주세요."
                    : "Describe when and how this pipeline saves 90%+ processing time."
                }
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-[#151619] border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#FF4200]/20 focus:border-[#FF4200] transition-all leading-relaxed shadow-2xs font-mono text-[11px]"
              />
              <p className="text-[10px] text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <span>
                  {isKo
                    ? "💡 노드 체인을 자동 분석하여 생성된 실전 원고입니다. 자유롭게 수정하거나 덧붙여 발행할 수 있습니다."
                    : "💡 Auto-generated draft from your node chain. Feel free to edit before publishing."}
                </span>
              </p>
            </div>

            {/* 5. 작성자 & 태그 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                  {isKo ? "작성자 닉네임" : "Author Nickname"}
                </label>
                <input
                  type="text"
                  placeholder={isKo ? "예: 이커머스마스터" : "e.g. MediaMaster"}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-[#151619] border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#FF4200]/20 focus:border-[#FF4200] transition-all shadow-2xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 tracking-tight flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3 text-[#FF4200]" />
                    <span>{isKo ? "검색 키워드 태그" : "Search Tags"}</span>
                  </span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-300 font-normal">
                    {isKo ? "쉼표 구분" : "Comma separated"}
                  </span>
                </label>
                <input
                  type="text"
                  placeholder={isKo ? "누끼, 쿠팡, 스마트스토어, 정방형" : "cutout, thumbnail, square, webp"}
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-white dark:bg-[#151619] border border-slate-200/90 dark:border-white/10 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#FF4200]/20 focus:border-[#FF4200] transition-all shadow-2xs"
                />
              </div>
            </div>

            {/* 6. 추천 검색 키워드 칩 (클릭 원터치 추가) */}
            {recommendedTagChips.length > 0 && (
              <div className="space-y-1.5 pt-0.5">
                <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300 tracking-wider">
                  {isKo ? "추천 연관 검색어 (클릭하여 추가)" : "Suggested Tags (Click to add)"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recommendedTagChips.map((chip) => {
                    const isAlreadyAdded = tagsInput
                      .split(",")
                      .map((t) => t.trim().toLowerCase())
                      .includes(chip.toLowerCase());
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleAddTagChip(chip)}
                        className={cn(
                          "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer border",
                          isAlreadyAdded
                            ? "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/5 opacity-70"
                            : "bg-orange-50/80 dark:bg-[#FF4200]/10 text-[#FF4200] border-orange-200/80 dark:border-[#FF4200]/20 hover:bg-[#FF4200] hover:text-white hover:border-[#FF4200]"
                        )}
                      >
                        {isAlreadyAdded ? (
                          <Check className="w-2.5 h-2.5" />
                        ) : (
                          <span>+</span>
                        )}
                        <span>#{chip}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Footer CTA: 절제된 모던 액션 버튼 ── */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full h-11 rounded-xl text-xs sm:text-sm font-bold text-white dark:text-slate-900 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <span>
                  {currentValidation.track === "USE_CASE_SPECIALIZED"
                    ? isKo
                      ? "용도 특화 파이프라인 공개"
                      : "Publish Specialized Pipeline"
                    : isKo
                      ? "커뮤니티에 파이프라인 공개"
                      : "Publish Pipeline to Community"}
                </span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded text-[10px] font-mono font-bold",
                    currentValidation.track === "USE_CASE_SPECIALIZED"
                      ? "bg-blue-500/20 text-blue-400 dark:text-blue-600"
                      : "bg-[#FF4200]/20 text-[#FF4200]"
                  )}
                >
                  {currentValidation.track === "USE_CASE_SPECIALIZED"
                    ? isKo
                      ? "프리셋 공유"
                      : "Preset Share"
                    : rewardStatus.isEligibleToday
                    ? isKo
                      ? "+100P 즉시적립"
                      : "+100P Instant"
                    : isKo
                      ? "공유 활성화"
                      : "Sharing Active"}
                </span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60 ml-0.5" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
      )}
    </AnimatePresence>
  );
}
