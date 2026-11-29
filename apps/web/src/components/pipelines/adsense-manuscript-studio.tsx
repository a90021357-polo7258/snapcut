import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Coins,
  Copy,
  Download,
  ExternalLink,
  FileCode,
  FileText,
  Globe,
  LayoutGrid,
  Link2,
  Lock,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Shuffle,
  Sparkles,
  TrendingUp,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  generateAdSenseCompliantArticle,
  TOOL_LABELS_KO,
  type ArticleArchetype,
} from "@/lib/community/adsense-manuscript-engine";
import { validatePipelineSubmission } from "@/lib/community/pipeline-dna-validator";
import { trackRevenueTelemetry } from "@/lib/telemetry";
import {
  SNAP_CARD_ACTIVE_CLASS,
  SNAP_CARD_HOVER_CLASS,
  SNAP_ROW_HOVER_CLASS,
} from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";
import { useCommunityStore, type ManagedPipeline } from "@/stores/community-store";
import { usePipelinesWorkspaceStore } from "@/stores/pipelines-workspace-store";
import { useWalletStore } from "@/stores/wallet-store";

function sanitizeTitle(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/\[(\[[^\]]+\][^\]]*)\]/g, "$1")
    .replace(/\[\[/g, "[")
    .replace(/\]\]/g, "]")
    .replace(/\s+/g, " ")
    .trim();
}

interface ArchetypeCardDef {
  id: ArticleArchetype;
  title: string;
  tag: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ARCHETYPE_CARDS: ArchetypeCardDef[] = [
  {
    id: "random",
    title: "완전 랜덤 셔플",
    tag: "알고리즘 회피",
    desc: "5대 유형과 문장 슬롯 4,200+ 조합을 자동 교차 생성합니다.",
    icon: Shuffle,
  },
  {
    id: "benchmark_roi",
    title: "SaaS 비용 절감 & ROI형",
    tag: "고단가 CPC",
    desc: "유료 구독 툴 대비 시간·비용·화질 실측 비교표를 전면 배치합니다.",
    icon: TrendingUp,
  },
  {
    id: "troubleshooting",
    title: "실무 트러블슈팅 해결형",
    tag: "검색 유입 특화",
    desc: "화질 저하·포맷 호환 에러를 원클릭 체인으로 해결하는 실전기입니다.",
    icon: Wrench,
  },
  {
    id: "mastery_guide",
    title: "Step-by-Step 가이드형",
    tag: "체류시간 특화",
    desc: "체크리스트·권장 설정값·흔히 하는 3대 실수를 정리한 튜토리얼입니다.",
    icon: BookOpen,
  },
  {
    id: "deep_tech",
    title: "딥테크 & 보안 분석형",
    tag: "B2B 고단가",
    desc: "HTTPS 암호화 전송과 약 1시간 후 자동 삭제 정책을 실무 관점에서 다룹니다.",
    icon: ShieldCheck,
  },
  {
    id: "creator_playbook",
    title: "크리에이터 플레이북형",
    tag: "바이럴 특화",
    desc: "반복 후가공 시간을 단축한 1인 창작자·셀러 양산 루틴입니다.",
    icon: Clapperboard,
  },
];

const REDACTED_BLUR_PLACEHOLDER = `## 1. 실무 병목 구간과 기존 작업 방식의 한계 분석
기존 수동 소프트웨어 환경에서는 매 단계마다 파일을 다시 저장하고 업로드하는 과정에서 불필요한 시간 손실과 품질 열화가 반복적으로 발생합니다.

| 비교 항목 | 기존 수동 처리 방식 | 웹 체이닝 자동화 | 개선 포인트 |
|---|---|---|---|
| 작업 흐름 | 단계마다 수동 저장·재업로드 | 웹 파이프라인 일괄 연결 | 반복 작업 축소 |
| 파일 보관 정책 | 보관 기간 불명확 | HTTPS 전송 · ~1시간 후 삭제 | 자동 정리 정책 |

## 2. 단계별 웹 파이프라인 세팅 가이드 및 실전 팁
전용 딥링크로 접속하면 모든 체이닝 노드가 즉시 자동 구성되며, 파일을 드래그앤드롭하는 즉시 고화질 결과물을 얻을 수 있습니다.`;

/**
 * SNAP CUT 애드센스 프리미엄 원고 & 로열티 백링크 스튜디오
 * - 6종 구글 애드센스 HCU 통과형 아키타입 선택 그리드
 * - 2단계 스마트 게이트 (광장 공식 발행 +100 P ➔ 50 P 원고 & 백링크 영구 해금)
 * - 미해금 시 도입부 티저 + 물리적 블러 보호막 (무단 복사 효과적 예방)
 * - 전용 파이프라인 공유 링크 허브 및 MD/HTML/.md 다운로드/SNS 공유 완비
 */
export function AdSenseManuscriptStudio() {
  const navigate = useNavigate();

  const managedPipelines = useCommunityStore((s) => s.managedPipelines);
  const unlockManagedArticle = useCommunityStore((s) => s.unlockManagedArticle);
  const openSubmitWithData = useCommunityStore((s) => s.openSubmitModalWithData);
  const presets = useCommunityStore((s) => s.presets);

  const points = useWalletStore((s) => s.points);
  const spendPoints = useWalletStore((s) => s.spendPoints);

  const selectedPipelineId = usePipelinesWorkspaceStore((s) => s.selectedPipelineId);
  const setSelectedPipelineId = usePipelinesWorkspaceStore((s) => s.setSelectedPipelineId);
  const archetype = usePipelinesWorkspaceStore((s) => s.archetype);
  const setArchetype = usePipelinesWorkspaceStore((s) => s.setArchetype);
  const articleSeed = usePipelinesWorkspaceStore((s) => s.articleSeed);
  const rerollArticleSeed = usePipelinesWorkspaceStore((s) => s.rerollArticleSeed);

  const [previewMode, setPreviewMode] = useState<"markdown" | "rendered">("markdown");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // ── 스마트 파이프라인 셀렉터 팝오버 상태 (방안 1) ──
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [pipelineSearchQuery, setPipelineSearchQuery] = useState("");
  const [pipelineStatusFilter, setPipelineStatusFilter] = useState<"all" | "unlocked" | "published" | "local">("all");
  const selectorRef = useRef<HTMLDivElement>(null);

  // 외부 클릭 및 ESC 키 이벤트
  useEffect(() => {
    if (!selectorOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (selectorRef.current && !selectorRef.current.contains(e.target as Node)) {
        setSelectorOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectorOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectorOpen]);

  // 필터링 및 검색된 파이프라인 목록
  const filteredPipelines = useMemo(() => {
    let list = managedPipelines;
    if (pipelineStatusFilter === "unlocked") {
      list = list.filter((p) => !!p.isArticleUnlocked);
    } else if (pipelineStatusFilter === "published") {
      list = list.filter((p) => !!p.publishedPresetId && !p.isArticleUnlocked);
    } else if (pipelineStatusFilter === "local") {
      list = list.filter((p) => !p.publishedPresetId && !p.isArticleUnlocked);
    }
    if (pipelineSearchQuery.trim()) {
      const q = pipelineSearchQuery.toLowerCase().trim();
      list = list.filter((p) => {
        const nameMatch = p.name.toLowerCase().includes(q);
        const stepsMatch = p.steps.some((s) => {
          const label = TOOL_LABELS_KO[s.toolId] || s.toolId;
          return label.toLowerCase().includes(q);
        });
        return nameMatch || stepsMatch;
      });
    }
    return list;
  }, [managedPipelines, pipelineStatusFilter, pipelineSearchQuery]);

  const unlockedCount = useMemo(() => managedPipelines.filter((p) => !!p.isArticleUnlocked).length, [managedPipelines]);
  const publishedCount = useMemo(() => managedPipelines.filter((p) => !!p.publishedPresetId && !p.isArticleUnlocked).length, [managedPipelines]);
  const localCount = useMemo(() => managedPipelines.filter((p) => !p.publishedPresetId && !p.isArticleUnlocked).length, [managedPipelines]);

  // 현재 선택된 대상 파이프라인 (없으면 첫 번째 파이프라인 자동 선택)
  const activePipeline: ManagedPipeline | null = useMemo(() => {
    if (managedPipelines.length === 0) return null;
    if (selectedPipelineId) {
      const found = managedPipelines.find((m) => m.id === selectedPipelineId);
      if (found) return found;
    }
    return managedPipelines[0];
  }, [managedPipelines, selectedPipelineId]);

  const isPublished = !!activePipeline?.publishedPresetId;
  const isUnlocked = !!activePipeline?.isArticleUnlocked;
  const isFullyUnlocked = isPublished && isUnlocked;

  const siteUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  const pipelineDeepLink = useMemo(() => {
    if (activePipeline?.publishedPresetId) {
      return `${siteUrl}/community?preset=${encodeURIComponent(activePipeline.publishedPresetId)}&ref=creator_pipeline`;
    }
    return `${siteUrl}/automate`;
  }, [siteUrl, activePipeline]);

  // 듀얼 트랙 발행 자격 사전 체크 (최소 2단계 여부 등)
  const validation = useMemo(() => {
    if (!activePipeline) {
      return {
        isValid: true,
        track: "NEW_COMBINATION" as const,
        rewardPoints: 100,
        reasonCode: "OK" as const,
        userMessage: "",
      };
    }
    return validatePipelineSubmission(
      activePipeline.steps,
      presets,
      undefined,
      activePipeline.publishedPresetId,
    );
  }, [activePipeline, presets]);

  // 원고 실시간 생성
  const articleResult = useMemo(() => {
    if (!activePipeline) return null;
    return generateAdSenseCompliantArticle({
      pipelineTitle: sanitizeTitle(activePipeline.name),
      steps: activePipeline.steps,
      pipelineDeepLink,
      isPublished,
      publishedPresetId: activePipeline.publishedPresetId,
      userPoints: points,
      isUnlocked: isFullyUnlocked,
      archetype,
      customSeed: articleSeed,
    });
  }, [
    activePipeline,
    pipelineDeepLink,
    isPublished,
    points,
    isFullyUnlocked,
    archetype,
    articleSeed,
  ]);

  // 미해금 상태일 때는 도입부 6줄 티저만 추출 (본문 전체 DOM 노출 효과적 예방)
  const teaserMarkdown = useMemo(() => {
    if (!articleResult) return "";
    const lines = articleResult.markdown
      .split("\n")
      .filter((line) => !line.startsWith("<!--"));
    return lines.slice(0, 7).join("\n");
  }, [articleResult]);

  const handlePublishInPlace = (pipeline: ManagedPipeline) => {
    if (!pipeline.publishedPresetId && !validation.isValid) {
      toast.error(validation.userMessage, { duration: 5000 });
      return;
    }
    openSubmitWithData({
      title: sanitizeTitle(pipeline.name),
      description:
        pipeline.description ||
        `${sanitizeTitle(pipeline.name)} 커스텀 웹 파이프라인`,
      steps: pipeline.steps.map((step, idx) => ({
        step: idx + 1,
        toolId: step.toolId,
        settings: step.settings || {},
      })),
      managedId: pipeline.id,
    });
  };

  const handleUnlockArticle = (pipeline: ManagedPipeline) => {
    if (!pipeline.publishedPresetId) {
      toast.warning("먼저 광장 공식 발행(+100 P)을 완료해야 고유 로열티 백링크가 발급됩니다.");
      return;
    }
    if (points < 50) {
      toast.error(
        `보유 포인트가 부족합니다. (현재 ${points.toLocaleString()} P / 필요 50 P)\n새 파이프라인을 광장에 발행(+100 P)해 보세요.`,
      );
      return;
    }
    const success = spendPoints(
      50,
      `📝 [${sanitizeTitle(pipeline.name)}] 애드센스 고단가 맞춤형 원고 & 백링크 확정 발행`,
      "article",
      pipeline.publishedPresetId,
    );
    if (success) {
      unlockManagedArticle(pipeline.id);
      trackRevenueTelemetry({
        stream_type: "point_redeem",
        slot_id: "manuscript-unlock-50p",
        amount_usd: 0,
        amount_krw: 0,
        meta: {
          voucher: "article_50p",
          cost: 50,
          presetId: pipeline.publishedPresetId,
          nonBillable: true,
        },
      });
      toast.success("50 P가 차감되고 6종 애드센스 원고와 고유 로열티 백링크가 해금되었습니다!");
    }
  };

  const handleRerollSeed = () => {
    if (!activePipeline) return;
    if (!isFullyUnlocked) {
      rerollArticleSeed();
      toast.info("새로운 문장 조합의 초안 티저를 불러왔습니다. (해금 전 무료)");
      return;
    }
    if (points < 10) {
      toast.error(`문장 재추첨 포인트가 부족합니다. (현재 ${points.toLocaleString()} P / 필요 10 P)`);
      return;
    }
    const ok = spendPoints(
      10,
      `🔄 [${sanitizeTitle(activePipeline.name)}] 애드센스 원고 문장 패턴 재추첨`,
      "article",
      activePipeline.publishedPresetId,
    );
    if (ok) {
      rerollArticleSeed();
      trackRevenueTelemetry({
        stream_type: "point_redeem",
        slot_id: "manuscript-reroll-10p",
        amount_usd: 0,
        amount_krw: 0,
        meta: {
          voucher: "article_reroll_10p",
          cost: 10,
          presetId: activePipeline.publishedPresetId,
          nonBillable: true,
        },
      });
      toast.success("10 P가 차감되고 새로운 도입부·비교표·FAQ 조합으로 재생성되었습니다!");
    }
  };

  const handleCopyGuarded = (content: string, key: string, successMsg: string) => {
    if (!isPublished) {
      toast.warning("먼저 [1단계: 광장 공식 발행 (+100 P)]을 완료해 주세요.");
      return;
    }
    if (!isUnlocked) {
      toast.warning("[2단계: 50 P로 원고 & 백링크 해금] 완료 후 복사할 수 있습니다.");
      return;
    }
    navigator.clipboard.writeText(content);
    setCopiedKey(key);
    toast.success(successMsg);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const handleDownloadMarkdown = () => {
    if (!activePipeline || !articleResult) return;
    if (!isPublished) {
      toast.warning("먼저 [1단계: 광장 공식 발행 (+100 P)]을 완료해 주세요.");
      return;
    }
    if (!isUnlocked) {
      toast.warning("[2단계: 50 P로 원고 & 백링크 해금] 완료 후 다운로드할 수 있습니다.");
      return;
    }
    const blob = new Blob([articleResult.markdown], {
      type: "text/markdown;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = sanitizeTitle(activePipeline.name).replace(
      /[^a-zA-Z0-9가-힣_-]/g,
      "_",
    );
    a.download = `${safeName || "snapcut_pipeline"}_adsense_article.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("마크다운(.md) 원고 파일이 다운로드되었습니다.");
  };

  const handleShareX = () => {
    if (!activePipeline) return;
    if (!isFullyUnlocked) {
      toast.warning("광장 발행 및 50 P 해금 완료 후 로열티 백링크 공유가 활성화됩니다.");
      return;
    }
    const cleanName = sanitizeTitle(activePipeline.name);
    const shareText = `브라우저에서 설치 없이 바로 실행하는 [${cleanName}] 웹 자동화 파이프라인!\n\n아래 작업실 링크에서 바로 실행해 보세요.\n${pipelineDeepLink}`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  /* ── 파이프라인이 0개인 경우 빈 상태 온보딩 ── */
  if (!activePipeline || !articleResult) {
    return (
      <div className="w-full h-full overflow-y-auto p-6 select-none space-y-6 bg-white dark:bg-[#1a1b1e]">
        <div className="p-8 rounded-2xl border-2 border-dashed border-slate-200 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227]/50 flex flex-col items-center text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shadow-2xs">
            <FileText className="w-6 h-6" />
          </div>
          <div className="space-y-1.5 max-w-md">
            <h3 className="text-base font-bold text-foreground">
              원고를 생성할 파이프라인이 아직 없습니다
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              자동화 빌더에서 나만의 도구 체인을 조립해 저장한 뒤 이곳으로 전송하면,{" "}
              <strong className="text-foreground font-bold">
                6종 구글 애드센스 최적화 원고
              </strong>
              와{" "}
              <strong className="text-[#FF4200] font-bold">
                파이프라인 공유 링크
              </strong>
              를 즉시 발급받을 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/automate")}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#FF4200] hover:bg-[#e03a00] text-white transition-all flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-[0.99]"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>자동화 빌더에서 첫 파이프라인 조립하기</span>
          </button>
        </div>

        {/* 지원되는 6종 프리미엄 포맷 미리보기 */}
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 px-1 block">
            지원되는 6종 구글 애드센스 프리미엄 원고 형식
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ARCHETYPE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold text-foreground truncate">
                        {card.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 shrink-0">
                      {card.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-white dark:bg-[#1a1b1e]">
      <div className="flex-1 min-h-0 overflow-y-auto p-6 lg:p-7 select-none space-y-8 lg:space-y-9">
        {/* ── STEP 1: 원고 생성 대상 파이프라인 선택 & 2단계 스마트 해금 배너 ── */}
        <div className="p-4 rounded-2xl bg-[#FCFCFD] dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 space-y-3.5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Workflow className="w-4 h-4 text-[#FF4200]" />
              <span className="text-xs font-bold text-foreground">
                1. 홍보할 내 파이프라인 선택
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                ({managedPipelines.length}개 중 선택)
              </span>
            </div>
            <span className="text-[11px] text-muted-foreground">
              체이닝 구성:{" "}
              <strong className="text-foreground font-semibold">
                {activePipeline.steps
                  .map((s) => TOOL_LABELS_KO[s.toolId]?.split(" (")[0] || s.toolId)
                  .join(" › ")}
              </strong>
            </span>
          </div>

          {/* 🌟 방안 1: 스마트 셀렉터 드롭다운 바 (수십 개 파이프라인도 단 1줄로 완벽 대응) */}
          <div className="relative" ref={selectorRef}>
            <button
              type="button"
              data-testid="pipeline-selector-trigger"
              onClick={() => setSelectorOpen((prev) => !prev)}
              className={cn(
                "w-full px-4 py-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 shadow-2xs group",
                selectorOpen
                  ? "border-[#FF4200] ring-2 ring-[#FF4200]/15 bg-white dark:bg-[#1a1b1e]"
                  : "bg-white dark:bg-[#1a1b1e] border-slate-200/90 dark:border-white/10 hover:border-[#FF4200]/50 hover:shadow-xs"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center shrink-0 border border-[#FF4200]/20">
                  <Workflow className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-foreground group-hover:text-[#FF4200] transition-colors truncate max-w-[220px] sm:max-w-[360px]">
                      {sanitizeTitle(activePipeline.name)}
                    </span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums border shrink-0",
                        isFullyUnlocked
                          ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                          : isPublished
                            ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent"
                            : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 border-slate-200/70 dark:border-white/10"
                      )}
                    >
                      {isFullyUnlocked ? "원고 해금됨" : isPublished ? "공개됨 · 50P 대기" : "로컬 미공개"}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate font-mono mt-0.5">
                    {activePipeline.steps.length}단계 체인: {activePipeline.steps.map((s) => TOOL_LABELS_KO[s.toolId]?.split(" (")[0] || s.toolId).join(" › ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="hidden sm:inline-block text-[11px] font-medium text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  파이프라인 변경 ({managedPipelines.length}개)
                </span>
                <div
                  className={cn(
                    "w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-[#FF4200] transition-transform duration-200",
                    selectorOpen && "rotate-180 bg-orange-50 text-[#FF4200]"
                  )}
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>

            {/* 드롭다운 팝오버 (검색 + 상태 필터 탭 + 세로 스크롤 리스트) */}
            <AnimatePresence>
              {selectorOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.995 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.995 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#202227] border border-slate-200/90 dark:border-white/10 rounded-2xl shadow-xl z-50 overflow-hidden"
                >
                  {/* 검색창 & 필터 탭 헤더 */}
                  <div className="p-3 bg-[#FCFCFD] dark:bg-[#1a1b1e] border-b border-slate-200/70 dark:border-white/10 space-y-2.5">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={pipelineSearchQuery}
                        onChange={(e) => setPipelineSearchQuery(e.target.value)}
                        placeholder="파이프라인 이름 또는 도구(크롭, 리사이즈...) 검색"
                        className="w-full pl-8.5 pr-8 py-1.5 rounded-lg text-xs bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-[#FF4200] focus:ring-1 focus:ring-[#FF4200]/20"
                        autoFocus
                      />
                      {pipelineSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setPipelineSearchQuery("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {/* 상태 필터 탭 */}
                    <div className="flex items-center gap-1 overflow-x-auto text-[11px] font-medium pb-0.5">
                      <button
                        type="button"
                        onClick={() => setPipelineStatusFilter("all")}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap",
                          pipelineStatusFilter === "all"
                            ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                            : "text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                        )}
                      >
                        전체 ({managedPipelines.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setPipelineStatusFilter("unlocked")}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap",
                          pipelineStatusFilter === "unlocked"
                            ? "bg-[#FF4200] text-white font-bold"
                            : "text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                        )}
                      >
                        원고 해금됨 ({unlockedCount})
                      </button>
                      <button
                        type="button"
                        onClick={() => setPipelineStatusFilter("published")}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap",
                          pipelineStatusFilter === "published"
                            ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                            : "text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                        )}
                      >
                        공개됨 ({publishedCount})
                      </button>
                      <button
                        type="button"
                        onClick={() => setPipelineStatusFilter("local")}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition-all cursor-pointer whitespace-nowrap",
                          pipelineStatusFilter === "local"
                            ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold"
                            : "text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                        )}
                      >
                        로컬 미공개 ({localCount})
                      </button>
                    </div>
                  </div>

                  {/* 세로 스크롤 목록 (max-h-60 = 240px) */}
                  <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5 p-1">
                    {filteredPipelines.length === 0 ? (
                      <div className="py-8 text-center text-xs text-muted-foreground">
                        일치하는 파이프라인이 없습니다.
                      </div>
                    ) : (
                      filteredPipelines.map((item) => {
                        const isCurrent = item.id === activePipeline.id;
                        const itemPub = !!item.publishedPresetId;
                        const itemUnl = !!item.isArticleUnlocked;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSelectedPipelineId(item.id);
                              setSelectorOpen(false);
                            }}
                            className={cn(
                              "w-full p-2.5 rounded-xl text-left transition-all cursor-pointer flex items-center justify-between gap-3 group",
                              isCurrent
                                ? "bg-orange-50/70 dark:bg-orange-950/30"
                                : "hover:bg-slate-50 dark:hover:bg-white/5"
                            )}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className={cn(
                                  "w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-xs",
                                  isCurrent
                                    ? "bg-[#FF4200] text-white"
                                    : "bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-[#FF4200]"
                                )}
                              >
                                {isCurrent ? <Check className="w-3 h-3 stroke-[3]" /> : <Workflow className="w-3 h-3" />}
                              </div>
                              <div className="min-w-0">
                                <span
                                  className={cn(
                                    "text-xs font-bold block truncate max-w-[280px] sm:max-w-[420px]",
                                    isCurrent ? "text-[#FF4200]" : "text-foreground group-hover:text-[#FF4200]"
                                  )}
                                >
                                  {sanitizeTitle(item.name)}
                                </span>
                                <span className="text-[10.5px] text-muted-foreground block truncate font-mono">
                                  {item.steps.length}단계: {item.steps.map((s) => TOOL_LABELS_KO[s.toolId]?.split(" (")[0] || s.toolId).join(" › ")}
                                </span>
                              </div>
                            </div>

                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums border shrink-0",
                                itemUnl
                                  ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                                  : itemPub
                                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent"
                                    : "bg-slate-100 dark:bg-white/10 text-slate-500 dark:text-slate-400 border-slate-200/70 dark:border-white/10"
                              )}
                            >
                              {itemUnl ? "원고 해금됨" : itemPub ? "공개됨" : "로컬 미공개"}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* 하단 푸터 액션 */}
                  <div className="p-2.5 bg-[#FCFCFD] dark:bg-[#1a1b1e] border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-muted-foreground">
                      총 {managedPipelines.length}개 보관 중
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate("/automate")}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold text-[#FF4200] hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>새 파이프라인 조립</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 상태별 원클릭 진행 게이트 */}
          {!isPublished ? (
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#FF4200] shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <strong className="font-bold text-foreground block">
                    광장 공식 발행 후 고유 파이프라인 공유 링크가 발급됩니다
                  </strong>
                  <span className="text-muted-foreground block">
                    지금 바로 크리에이터 광장에 공개하면{" "}
                    <strong className="text-[#FF4200] font-bold">+100 P</strong>가 즉시 지급되며, 그 포인트로 원고를 바로 해금할 수 있습니다.
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handlePublishInPlace(activePipeline)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold tabular-nums bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#FF4200] dark:hover:bg-[#FF4200] dark:hover:text-white transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer shadow-2xs"
              >
                <span>광장 공식 발행 (+100 P)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : !isUnlocked ? (
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#1a1b1e] border border-[#FF4200]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-start gap-2.5">
                <Coins className="w-4 h-4 text-[#FF4200] shrink-0 mt-0.5" />
                <div className="text-xs space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <strong className="font-bold text-foreground">
                      50 P로 6종 애드센스 프리미엄 원고 & 로열티 백링크 해금
                    </strong>
                    <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200]">
                      현재 보유 {points.toLocaleString()} P
                    </span>
                  </div>
                  <span className="text-muted-foreground block">
                    아래 6가지 원고 포맷을 미리 눌러보신 뒤 해금하세요. 1회 해금 시 6종 전체가 보관됩니다.
                  </span>
                </div>
              </div>
              <button
                type="button"
                disabled={points < 50}
                onClick={() => handleUnlockArticle(activePipeline)}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-xs font-bold tabular-nums transition-all flex items-center justify-center gap-1.5 shrink-0",
                  points >= 50
                    ? "bg-[#FF4200] hover:bg-[#e03a00] text-white cursor-pointer shadow-2xs active:scale-[0.99]"
                    : "bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed",
                )}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>50 P로 전체 해금하기</span>
              </button>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#FF4200] shrink-0" />
                <div>
                  <strong className="font-bold text-foreground">
                    프리미엄 원고 & 로열티 백링크 해금 완료
                  </strong>
                  <span className="text-muted-foreground ml-2">
                    6종 포맷을 자유롭게 전환하여 블로그·SNS에 게시하고 나만의 파이프라인 활용 가이드를 공유해 보세요.
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/community?preset=${encodeURIComponent(activePipeline.publishedPresetId!)}`,
                  )
                }
                className="px-3 py-1.5 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-[#FF4200] hover:border-[#FF4200]/40 transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <span>광장 게시물 보기</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* ── STEP 2: 구글 애드센스 6종 프리미엄 원고 포맷 선택 그리드 ── */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-1 flex-wrap">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-[#FF4200]" />
              <span className="text-xs font-bold text-foreground">
                2. 구글 애드센스 프리미엄 원고 형식 선택 (6종)
              </span>
            </div>
            <button
              type="button"
              onClick={handleRerollSeed}
              className="px-2.5 py-1 rounded-lg text-xs font-bold tabular-nums bg-white dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-[#FF4200] hover:border-[#FF4200]/40 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <RefreshCw className="w-3 h-3 text-[#FF4200]" />
              <span>{isFullyUnlocked ? "문장 조합 재추첨 (10 P)" : "초안 조합 셔플 (무료)"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {ARCHETYPE_CARDS.map((card) => {
              const Icon = card.icon;
              const selected = archetype === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setArchetype(card.id)}
                  className={cn(
                    "p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2",
                    selected
                      ? SNAP_CARD_ACTIVE_CLASS
                      : cn(
                          "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/10 shadow-2xs",
                          SNAP_CARD_HOVER_CLASS,
                        ),
                  )}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={cn(
                          "w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                          selected
                            ? "bg-[#FF4200] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-[#FF4200]",
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span
                        className={cn(
                          "text-xs font-bold truncate",
                          selected ? "text-[#FF4200]" : "text-foreground",
                        )}
                      >
                        {card.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 border",
                        selected
                          ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                          : "bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 border-slate-200/70 dark:border-white/10",
                      )}
                    >
                      {card.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                    {card.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── STEP 3: 전용 파이프라인 공유 링크 허브 ── */}
        <div className="p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#202227] space-y-3 shadow-2xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4 text-[#FF4200]" />
              <span className="text-xs font-bold text-foreground">
                3. 내 파이프라인 전용 로열티 백링크 (본문 자동 삽입됨)
              </span>
            </div>
            <span
              className={cn(
                "px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums border flex items-center gap-1",
                isFullyUnlocked
                  ? "bg-[#FF4200]/10 text-[#FF4200] border-[#FF4200]/20"
                  : "bg-slate-100 dark:bg-white/10 text-slate-500 border-slate-200/80 dark:border-white/10",
              )}
            >
              {!isFullyUnlocked && <Lock className="w-2.5 h-2.5" />}
              <span>
                {isFullyUnlocked
                  ? "고유 파이프라인 공유 링크 활성화됨"
                  : isPublished
                    ? "50 P 해금 시 고유 백링크 활성화"
                    : "광장 발행 후 고유 백링크 생성"}
              </span>
            </span>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            아래 원고 본문 하단에 이 백링크가 자동 매립되어 있습니다. 블로그·유튜브 설명란·SNS에 함께 걸어두면 독자가 클릭해 실행할 때마다 내 지갑으로{" "}
            <strong className="text-foreground font-bold">파이프라인 공유 링크</strong>로 바로 연결됩니다.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div
              className={cn(
                "flex-1 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#1a1b1e] border border-slate-200/80 dark:border-white/10 text-xs font-mono truncate",
                isFullyUnlocked
                  ? "text-slate-800 dark:text-slate-200 select-all"
                  : "text-slate-400 dark:text-slate-500 select-none",
              )}
            >
              {isFullyUnlocked
                ? pipelineDeepLink
                : `${siteUrl}/community?preset=🔒_광장발행_및_50P_해금_후_전용_로열티_백링크_발급`}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  handleCopyGuarded(
                    pipelineDeepLink,
                    "backlink",
                    "전용 로열티 백링크 주소가 복사되었습니다!",
                  )
                }
                className={cn(
                  "px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer",
                  isFullyUnlocked
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#FF4200] dark:hover:bg-[#FF4200] dark:hover:text-white shadow-2xs"
                    : "bg-slate-100 dark:bg-white/5 text-slate-500 border border-slate-200/80 dark:border-white/10",
                )}
              >
                {!isFullyUnlocked ? (
                  <Lock className="w-3.5 h-3.5" />
                ) : copiedKey === "backlink" ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === "backlink" ? "복사 완료" : "백링크만 복사"}</span>
              </button>

              <button
                type="button"
                onClick={handleShareX}
                className={cn(
                  "px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border",
                  isFullyUnlocked
                    ? "bg-white dark:bg-[#1a1b1e] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40 hover:text-[#FF4200] shadow-2xs"
                    : "bg-slate-100 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-400",
                )}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>X 공유</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── STEP 4: 애드센스 최적화 원고 미리보기 & 4대 품질 배지 & 내보내기 ── */}
        <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#202227] overflow-hidden shadow-2xs">
          {/* 상단 품질 인디케이터 & 뷰 토글 헤더 */}
          <div className="px-4 py-3 bg-[#FCFCFD] dark:bg-slate-900/40 border-b border-slate-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <FileText className="w-4 h-4 text-[#FF4200]" />
              <span className="text-xs font-bold text-foreground">
                4. 애드센스 HCU 통과형 원고 결과물
              </span>

              {/* 4대 구글 애드센스 품질 실측 배지 */}
              <div className="flex items-center gap-1.5 flex-wrap tabular-nums">
                <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                  ✓ {articleResult.charCount.toLocaleString()}자
                </span>
                <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                  ✓ 소제목 {articleResult.headingsCount}개
                </span>
                {articleResult.hasTable && (
                  <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                    ✓ 4열 실측 비교표
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md text-[10.5px] font-bold bg-[#FF4200]/10 text-[#FF4200]">
                  ✓ AdSense 슬롯 {articleResult.adsenseSlotsCount}개
                </span>
              </div>
            </div>

            {isFullyUnlocked && (
              <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setPreviewMode("markdown")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer",
                    previewMode === "markdown"
                      ? "bg-white dark:bg-[#1a1b1e] text-[#FF4200] shadow-2xs"
                      : "text-slate-500 hover:text-foreground",
                  )}
                >
                  마크다운 원문
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("rendered")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer",
                    previewMode === "rendered"
                      ? "bg-white dark:bg-[#1a1b1e] text-[#FF4200] shadow-2xs"
                      : "text-slate-500 hover:text-foreground",
                  )}
                >
                  블로그 서식 미리보기
                </button>
              </div>
            )}
          </div>

          {/* 3종 원클릭 내보내기 버튼 바 */}
          <div className="p-3.5 border-b border-slate-100 dark:border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white dark:bg-[#1a1b1e]">
            <button
              type="button"
              onClick={() =>
                handleCopyGuarded(
                  articleResult.markdown,
                  "copy-md",
                  "티스토리·벨로그·노션용 마크다운 원고가 복사되었습니다!",
                )
              }
              className={cn(
                "py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                isFullyUnlocked
                  ? "bg-[#FF4200] hover:bg-[#e03a00] text-white shadow-2xs"
                  : "bg-slate-100 dark:bg-white/5 text-slate-500 border border-slate-200/80 dark:border-white/10",
              )}
            >
              {!isFullyUnlocked ? (
                <Lock className="w-3.5 h-3.5" />
              ) : copiedKey === "copy-md" ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>마크다운(.md) 전체 복사</span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleCopyGuarded(
                  articleResult.html,
                  "copy-html",
                  "네이버 블로그·워드프레스용 클린 HTML 서식이 복사되었습니다!",
                )
              }
              className={cn(
                "py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                isFullyUnlocked
                  ? "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/10 text-foreground hover:border-[#FF4200]/40 hover:text-[#FF4200] shadow-2xs"
                  : "bg-slate-100 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-500",
              )}
            >
              {!isFullyUnlocked ? (
                <Lock className="w-3.5 h-3.5" />
              ) : copiedKey === "copy-html" ? (
                <Check className="w-3.5 h-3.5 text-[#FF4200]" />
              ) : (
                <FileCode className="w-3.5 h-3.5 text-[#FF4200]" />
              )}
              <span>네이버·워드프레스 HTML 복사</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className={cn(
                "py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                isFullyUnlocked
                  ? "bg-white dark:bg-[#202227] border-slate-200/80 dark:border-white/10 text-foreground hover:border-[#FF4200]/40 hover:text-[#FF4200] shadow-2xs"
                  : "bg-slate-100 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-500",
              )}
            >
              {!isFullyUnlocked ? (
                <Lock className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5 text-[#FF4200]" />
              )}
              <span>.md 원고 파일 다운로드</span>
            </button>
          </div>

          {/* 본문 리더 영역 (해금 여부에 따른 2단 보안 게이트) */}
          <div className="p-4 bg-[#FCFCFD] dark:bg-[#16171a]">
            {isFullyUnlocked ? (
              previewMode === "markdown" ? (
                <div className="p-4 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] max-h-[440px] overflow-y-auto text-xs text-slate-700 dark:text-slate-200 whitespace-pre-wrap leading-relaxed select-text">
                  {articleResult.markdown}
                </div>
              ) : (
                <div
                  className="p-5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white max-h-[440px] overflow-y-auto select-text"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml: 결정론적 로컬 템플릿으로 생성된 안전한 클린 HTML 미리보기
                  dangerouslySetInnerHTML={{ __html: articleResult.html }}
                />
              )
            ) : (
              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] overflow-hidden">
                {/* 상단 무료 공개 티저 (포맷 전환 시 제목과 도입부가 실시간 변경됨을 체감) */}
                <div className="p-4 border-b border-dashed border-slate-200 dark:border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-[#FF4200]">
                      도입부 무료 미리보기 (위 6종 포맷 클릭 시 실시간 변경)
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                      전체 분량 약 {articleResult.charCount.toLocaleString()}자 중 일부
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed select-none">
                    {teaserMarkdown}
                  </div>
                </div>

                {/* 하단 물리적 블러 보호막 + 원클릭 해금 카드 */}
                <div className="relative p-6 min-h-[210px] flex items-center justify-center overflow-hidden bg-slate-50/70 dark:bg-white/[0.02]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 p-4 text-xs text-slate-400 whitespace-pre-wrap leading-relaxed blur-[5px] opacity-60 select-none pointer-events-none"
                  >
                    {REDACTED_BLUR_PLACEHOLDER}
                  </div>

                  <div className="relative z-10 max-w-md w-full p-5 rounded-2xl bg-white/95 dark:bg-[#1a1b1e]/95 backdrop-blur-xs border border-slate-200/90 dark:border-white/15 shadow-sm text-center space-y-3">
                    <div className="w-9 h-9 mx-auto rounded-xl bg-[#FF4200]/10 text-[#FF4200] flex items-center justify-center">
                      <Lock className="w-4 h-4" />
                    </div>
                    {!isPublished ? (
                      <>
                        <div className="space-y-1">
                          <h5 className="text-sm font-bold text-foreground">
                            1단계 · 광장 공식 발행 후 전체 원고가 활성화됩니다
                          </h5>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            광장에 먼저 발행하면{" "}
                            <strong className="text-[#FF4200] font-bold">+100 P</strong>가 즉시 지급되며, 원고 내 전용 로열티 백링크가 연결됩니다.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handlePublishInPlace(activePipeline)}
                          className="w-full py-2.5 px-4 rounded-xl text-xs font-bold tabular-nums bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#FF4200] dark:hover:bg-[#FF4200] dark:hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>광장 공식 발행하고 +100 P 받기</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="space-y-1">
                          <h5 className="text-sm font-bold text-foreground">
                            50 P로 본문 전체({articleResult.charCount.toLocaleString()}자) & 로열티 백링크 해금
                          </h5>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            비교표, 전문가 인용구, FAQ, 고유 백링크가 포함된 6종 원고 전체를 소장합니다.
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={points < 50}
                          onClick={() => handleUnlockArticle(activePipeline)}
                          className={cn(
                            "w-full py-2.5 px-4 rounded-xl text-xs font-bold tabular-nums transition-all flex items-center justify-center gap-1.5",
                            points >= 50
                              ? "bg-[#FF4200] hover:bg-[#e03a00] text-white cursor-pointer shadow-2xs"
                              : "bg-slate-100 dark:bg-white/5 text-slate-400 cursor-not-allowed",
                          )}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            50 P로 전체 해금하기 (보유 {points.toLocaleString()} P)
                          </span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 백링크 & 애드센스 원고 프리셋 공유 4단계 수익화 가이드 뷰
 */
export function PipelineRoyaltyGuide() {
  const navigate = useNavigate();
  const setActiveWorkspaceTab = usePipelinesWorkspaceStore(
    (s) => s.setActiveWorkspaceTab,
  );

  const steps = [
    {
      step: "01",
      title: "자동화 빌더에서 나만의 체인 조립 & 전송",
      badge: "기초 세팅",
      desc: "크롭·리사이즈·압축·누끼 등 2개 이상의 도구를 조합해 저장한 뒤 [파이프라인 관리로 전송]을 누릅니다.",
      cta: "자동화 빌더 열기",
      onClick: () => navigate("/automate"),
      icon: Workflow,
    },
    {
      step: "02",
      title: "크리에이터 광장 공식 발행 (+100 P 즉시 적립)",
      badge: "+100 P 보상",
      desc: "전송된 체인을 광장에 공개하면 가입·발행 보상으로 100 P가 지갑에 즉시 적립되고 고유 프리셋 ID가 발급됩니다.",
      cta: "내 파이프라인 체인 보기",
      onClick: () => setActiveWorkspaceTab("pipelines"),
      icon: Globe,
    },
    {
      step: "03",
      title: "50 P로 6종 애드센스 프리미엄 원고 & 백링크 해금",
      badge: "50 P 소장",
      desc: "획득한 포인트 중 50 P를 사용해 실측 비교표·소제목·FAQ·전용 백링크가 매립된 6종 고단가 블로그 원고를 해금합니다.",
      cta: "애드센스 원고 스튜디오 열기",
      onClick: () => setActiveWorkspaceTab("manuscript"),
      icon: FileText,
    },
    {
      step: "04",
      title: "블로그·SNS 게시 및 파이프라인 공유",
      badge: "공유 링크 연결",
      desc: "복사한 원고를 티스토리·네이버·워드프레스에 게시하면, 애드센스 광고 수익은 물론 방문자가 공유 링크를 통해 해당 파이프라인을 바로 실행할 수 있습니다.",
      cta: "내 로열티 원장 확인",
      onClick: () => navigate("/wallet?tab=ledger"),
      icon: TrendingUp,
    },
  ];

  return (
    <div className="w-full h-full overflow-y-auto p-6 select-none space-y-5 bg-white dark:bg-[#1a1b1e]">
      <div className="p-5 rounded-2xl bg-[#FCFCFD] dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 space-y-1.5 shadow-2xs">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
          크리에이터 워크플로 공유 안내
        </span>
        <h3 className="text-base font-bold text-foreground">
          블로그 애드센스 수익과 스냅컷 포인트 로열티를 동시에 쌓는 4단계 루틴
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          직접 만든 파이프라인 1개만 발행해도 +100 P가 적립되므로, 별도 결제 없이 50 P 프리미엄 원고를 즉시 해금하고 프리셋 공유 링크로 독자에게 바로 실행 가능한 작업 흐름을 제공할 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className={cn(
                "p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#202227] flex flex-col justify-between gap-4 shadow-2xs",
                SNAP_CARD_HOVER_CLASS,
              )}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#FF4200] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-extrabold tabular-nums text-slate-400">
                      STEP {item.step}
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tabular-nums bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/20">
                    {item.badge}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-foreground leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={item.onClick}
                className="w-full py-2 px-3 rounded-xl text-xs font-bold border border-slate-200/80 dark:border-white/10 bg-[#FCFCFD] dark:bg-[#1a1b1e] text-slate-700 dark:text-slate-200 hover:border-[#FF4200]/40 hover:text-[#FF4200] transition-colors flex items-center justify-between cursor-pointer"
              >
                <span>{item.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

