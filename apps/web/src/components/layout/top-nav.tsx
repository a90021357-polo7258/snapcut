import {
  Archive,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileCheck2,
  FileText,
  Files,
  Flame,
  FolderKanban,
  FolderOpen,
  Globe,
  Heart,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Lock,
  Menu,
  MessageSquare,
  Moon,
  Music,
  PenTool,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Video,
  Wand2,
  Workflow,
  X,
  Crown,
} from "lucide-react";
import { ANALYTICS_EVENTS } from "@snapotter/shared";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/contexts/i18n-context";
import { useMobile } from "@/hooks/use-mobile";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { SnapCutFormatLogo } from "@/components/brand/SnapCutFormatLogo";
import { ImageEditIcon } from "../common/image-edit-icon";
import { AvatarDropdown } from "./avatar-dropdown.js";
import { ProUpgradeModal } from "@/components/monetization/pro-upgrade-modal";
import { AdLoadingModal } from "@/components/monetization/ad-loading-modal";
import { DailyQuotaModal } from "@/components/monetization/daily-quota-modal";
import { PaymentCheckoutModal } from "@/components/monetization/payment-checkout-modal";
import { QuotaIndicatorBadge } from "./quota-indicator-badge";
import { SNAP_POPOVER_EXIT, SNAP_POPOVER_SPRING } from "@/lib/motion-tokens";
import { usePlanStore } from "@/stores/plan-store";
import { useCommonDict } from "@/i18n/use-common-dict";

interface TopNavProps {
  variant?: "light" | "dark";
  breadcrumb?: { modality?: string; modalityTab?: string; toolName?: string };
  onHelpClick: () => void;
  onFeedbackClick?: () => void;
  onSettingsClick: () => void;
}

interface NavLinkItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

function useNavLinks(): NavLinkItem[] {
  const { t } = useTranslation();
  return [
    { label: t.sidebar.tools, href: "/", icon: LayoutGrid },
    { label: "커뮤니티 광장", href: "/community", icon: Flame, badge: "HOT" },
    { label: "254+ 가이드", href: "/guide", icon: FileCheck2 },
    { label: t.sidebar.automate, href: "/automate", icon: Workflow },
    { label: t.sidebar.editor, href: "/editor", icon: PenTool, badge: "Beta" },
    { label: t.sidebar.files, href: "/vault", icon: FolderOpen },
  ];
}

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/vault") return pathname === "/vault" || pathname === "/files";
  return pathname.startsWith(href);
}

interface SignatureToolCard {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  themeColor: string;
  bgGradient: string;
  icon: React.ComponentType<{ className?: string }>;
  to?: string;
  category?: string;
}

const SIGNATURE_CARDS: SignatureToolCard[] = [
  {
    id: "cat-image",
    title: "Image (이미지)",
    subtitle: "AI 배경 누끼 제거 · 캔버스 포토 에디터 · 용량 압축",
    badge: "106 TOOLS",
    themeColor: "#FF4200",
    bgGradient: "from-[#FF4200] to-[#E03A00]",
    icon: ImageIcon,
    category: "image",
  },
  {
    id: "cat-video",
    title: "Video (동영상)",
    subtitle: "초고속 컷편집 · MP4/WebM/GIF 변환 · 프레임 추출",
    badge: "57 TOOLS",
    themeColor: "#EA580C",
    bgGradient: "from-[#EA580C] to-[#C2410C]",
    icon: Video,
    category: "video",
  },
  {
    id: "cat-audio",
    title: "Audio (오디오)",
    subtitle: "Demucs AI 음원 분리 · 보컬/BGM 추출 · 노이즈 제거",
    badge: "27 TOOLS",
    themeColor: "#7C3AED",
    bgGradient: "from-[#7C3AED] to-[#6D28D9]",
    icon: Music,
    category: "audio",
  },
  {
    id: "cat-pdf",
    title: "PDF (문서)",
    subtitle: "암호 해제 · 병합/분할 · 전자서명 · HTTPS 보안",
    badge: "29 TOOLS",
    themeColor: "#0D9488",
    bgGradient: "from-[#0D9488] to-[#0F766E]",
    icon: FileText,
    category: "pdf",
  },
  {
    id: "cat-files",
    title: "파일 (Files)",
    subtitle: "개인정보 EXIF 파쇄 · 대용량 ZIP/TAR 압축 · 아카이브 도구",
    badge: "23 TOOLS",
    themeColor: "#2563EB",
    bgGradient: "from-[#2563EB] to-[#1D4ED8]",
    icon: Files,
    category: "files",
  },
  {
    id: "cat-all",
    title: "전체 (All Tools)",
    subtitle: "SNAP CUT 미디어 도구 전체 카탈로그 탐색",
    badge: "254+ ALL",
    themeColor: "#475569",
    bgGradient: "from-[#475569] to-[#334155]",
    icon: LayoutGrid,
    category: "all",
  },
];

export function TopNav({
  variant = "light",
  breadcrumb,
  onHelpClick,
  onFeedbackClick,
  onSettingsClick,
}: TopNavProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMobile();
  const { t } = useTranslation();
  const dict = useCommonDict();
  const navLinks = useNavLinks();

  const isDark = variant === "dark";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const proModalOpen = usePlanStore((s) => s.proModalOpen);
  const setProModalOpen = usePlanStore((s) => s.setProModalOpen);
  const paymentModalOpen = usePlanStore((s) => s.paymentModalOpen);
  const selectedPlanId = usePlanStore((s) => s.selectedPlanId);
  const setPaymentModalOpen = usePlanStore((s) => s.setPaymentModalOpen);
  const [adModalOpen, setAdModalOpen] = useState(false);

  const handleMobileViewClick = (viewName: "about" | "architecture" | "guide" | "faq" | "contact" | "privacy" | "terms" | "cookies") => {
    setMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate(`/?view=${viewName}`);
      return;
    }
    window.dispatchEvent(
      new CustomEvent("snapotter-select-view", { detail: { view: viewName } }),
    );
  };

  // Mobile layout
  if (isMobile) {
    return (
      <>
        <header
          className={cn(
            "flex items-center h-12 px-2.5 sm:px-4 border-b shrink-0 z-40 relative",
            isDark ? "bg-[#222] border-[#333]" : "bg-background border-border",
          )}
        >
          {breadcrumb ? (
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Link
                to="/"
                className={cn(
                  "shrink-0",
                  isDark
                    ? "text-[#aaa] hover:text-[#e0e0e0]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <ChevronLeft className="h-5 w-5" />
              </Link>
              <span className={cn("text-sm truncate", isDark ? "text-[#e0e0e0]" : "text-foreground")}>
                {breadcrumb.modality && (
                  <span className={isDark ? "text-[#aaa]" : "text-muted-foreground"}>
                    {breadcrumb.modalityTab ? (
                      <Link to={`/?section=${breadcrumb.modalityTab}`} className="hover:underline">
                        {breadcrumb.modality}
                      </Link>
                    ) : (
                      breadcrumb.modality
                    )}
                    {" / "}
                  </span>
                )}
                <span className="font-medium">{breadcrumb.toolName}</span>
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/" className="shrink-0 flex items-center gap-1.5" aria-label="SNAP CUT Home">
                <SnapCutFormatLogo size="sm" showBadge={false} />
              </Link>
            </div>
          )}

          <div className="flex-1" />

          {/* 모바일 햄버거 토글 버튼 */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              "p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors mr-1 shrink-0 cursor-pointer",
              isDark && "text-slate-300 hover:bg-[#333]",
            )}
            aria-label={dict.navDropdown?.openMenu || "메뉴 열기"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5 text-[#FF4200]" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="mr-1 shrink-0">
            <AvatarDropdown
              onSettingsClick={onSettingsClick}
              variant={isDark ? "dark" : "light"}
              compact
            />
          </div>

          <button
            type="button"
            onClick={() => setProModalOpen(true)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#FF4200]/30 bg-[#FF4200]/10 text-[#FF4200] text-[11px] font-bold shadow-2xs mr-1 shrink-0 whitespace-nowrap cursor-pointer active:scale-95 transition-all"
          >
            <Crown className="w-3 h-3 text-[#FF4200]" />
            <span>PRO</span>
          </button>

          {onFeedbackClick && (
            <button
              type="button"
              onClick={onFeedbackClick}
              className={cn(
                "p-1.5 rounded-md transition-colors",
                isDark
                  ? "text-[#aaa] hover:text-[#e0e0e0] hover:bg-[#333]"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
              aria-label={t.feedback.navLabel}
            >
              <MessageSquare className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onHelpClick}
            className={cn(
              "p-1.5 rounded-md transition-colors",
              isDark
                ? "text-[#aaa] hover:text-[#e0e0e0] hover:bg-[#333]"
                : "text-muted-foreground hover:text-foreground hover:bg-muted",
            )}
            aria-label={t.sidebar.help}
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </header>

        {/* 모바일 메가 드로어 오버레이 */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              data-lenis-prevent="true"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, transition: SNAP_POPOVER_SPRING }}
              exit={{ opacity: 0, y: -6, transition: SNAP_POPOVER_EXIT }}
              className="fixed inset-0 top-12 z-50 bg-white/98 dark:bg-[#18191d]/98 backdrop-blur-md overflow-y-auto p-5 flex flex-col justify-between"
            >
              <div className="space-y-6">
              {/* 스튜디오 스위트 */}
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF4200] block mb-2">
                  {dict.navDropdown?.studioBadge || "STUDIO SUITES · 워크스페이스"}
                </span>
                <div className="grid grid-cols-1 gap-2">
                  <Link
                    to="/community"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-orange-200/80 dark:border-orange-800/40 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-[#FF4200] flex items-center justify-center">
                        <Flame className="w-4 h-4 fill-orange-500/20" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {dict.navDropdown?.communityTitle || "크리에이터 광장"}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FF4200] text-white">HOT</span>
                        </div>
                        <p className="text-[10px] text-slate-500">
                          {dict.navDropdown?.communityDesc || "실전 파이프라인 원클릭 복제 & 공유"}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#FF4200]" />
                  </Link>

                  <Link
                    to="/automate"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 flex items-center justify-center">
                        <Workflow className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {dict.navDropdown?.automateTitle || "파이프라인 자동화"}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">PRO</span>
                        </div>
                        <p className="text-[10px] text-slate-500">
                          {dict.navDropdown?.automateSub || "4-Step 미디어 일괄 체이닝"}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>

                  <Link
                    to="/editor"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 flex items-center justify-center">
                        <PenTool className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {dict.navDropdown?.editorTitle || "캔버스 포토 에디터"}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">BETA</span>
                        </div>
                        <p className="text-[10px] text-slate-500">
                          {dict.navDropdown?.editorSub || "웹 기반 레이어 그래픽 편집기"}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>

                  <Link
                    to="/vault"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-[#202227] border border-slate-200/80 dark:border-white/10 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 flex items-center justify-center">
                        <FolderOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {dict.navDropdown?.vaultTitle || "오프라인 파일 보관함"}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">VAULT</span>
                        </div>
                        <p className="text-[10px] text-slate-500">
                          {dict.navDropdown?.vaultSub || "브라우저 우선 로컬 볼트"}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </div>
              </div>

              {/* 파일 보안 요약 */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600 block mb-1.5">
                  FILE PRIVACY & SECURITY
                </span>
                <p className="text-xs text-slate-700 font-semibold mb-1">
                  {dict.navDropdown?.secCardTitle || "HTTPS 암호화 전송 · 약 1시간 후 자동 삭제"}
                </p>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {dict.navDropdown?.secCardDesc || "대부분의 도구는 HTTPS로 전송해 서버에서 처리하며, 업로드·결과 파일은 약 1시간 후 순차적으로 자동 삭제됩니다."}
                </p>
              </div>

              {/* 퀵 링크 */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-2">
                  ABOUT & LEGAL
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("about")}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer"
                  >
                    {dict.navDropdown?.aboutTitle || "서비스 소개"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("architecture")}
                    className="p-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer"
                  >
                    {dict.navDropdown?.archTitle || "파일 보안 및 처리 안내"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("guide")}
                    className="min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span>{dict.navDropdown?.guideTitle || "254+ 공식 가이드"}</span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                      HOT
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("faq")}
                    className="min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center"
                  >
                    {dict.navDropdown?.faqTitle || "자주 묻는 질문 (FAQ)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("contact")}
                    className="min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center"
                  >
                    {dict.navDropdown?.contactTitle || "고객지원 (Contact)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("privacy")}
                    className="min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center"
                  >
                    {dict.header.privacy}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("terms")}
                    className="min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center"
                  >
                    {dict.header.terms}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMobileViewClick("cookies")}
                    className="min-h-[44px] px-3 py-2.5 rounded-lg bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center"
                  >
                    {dict.header.cookies}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setProModalOpen(true);
                  }}
                  className="w-full mt-3 p-2.5 rounded-xl bg-[#FF4200] hover:bg-[#E03A00] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5" />
                  <span>{dict.header.getPro}</span>
                </button>
              </div>
            </div>

              <div className="pt-6 text-center text-xs text-slate-400 font-mono">
                HTTPS Transfer · Auto-Delete (~1h)
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <ProUpgradeModal
          open={proModalOpen}
          onClose={() => setProModalOpen(false)}
          onTriggerAdPreview={() => setAdModalOpen(true)}
        />
        <AdLoadingModal
          open={adModalOpen}
          minDurationMs={3000}
          downloadUrl={null}
          downloadName="snapcut_pro_preview.png"
          onDismiss={() => setAdModalOpen(false)}
        />
        <DailyQuotaModal />
        <PaymentCheckoutModal
          open={paymentModalOpen}
          onClose={() => setPaymentModalOpen(false)}
          defaultPlanId={selectedPlanId}
        />
      </>
    );
  }

  // Desktop layout
  return (
    <header
      className={cn(
        "flex items-center h-14 px-4 sm:px-6 xl:px-8 border-b shrink-0 transition-colors relative z-40",
        isDark ? "bg-[#18181b] border-white/10" : "bg-white border-slate-200/80 shadow-xs",
      )}
    >
      {/* Left: SNAP CUT Logo (노란줄과 빨간줄 사이 w-64 사이드바 영역 정중앙 배치) */}
      <div className="w-auto lg:w-64 shrink-0 flex items-center lg:justify-center">
        <Link to="/" className="flex items-center group" aria-label="SNAP CUT Home">
          <SnapCutFormatLogo size="md" showBadge={false} />
        </Link>
      </div>

      {/* Center-left: Breadcrumb or Canva/Linear Style 3-Value Navigation (빨간줄 오른쪽부터 일치되게 정렬) */}
      {breadcrumb ? (
        <nav className="flex items-center gap-1 text-sm min-w-0 lg:pl-3 xl:pl-4" aria-label={t.a11y.navigationMenu}>
          <Link
            to="/"
            className={cn(
              "hover:underline shrink-0",
              isDark
                ? "text-[#aaa] hover:text-[#e0e0e0]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.sidebar.tools}
          </Link>
          {breadcrumb.modality && (
            <>
              <ChevronRight
                className={cn(
                  "h-3.5 w-3.5 shrink-0",
                  isDark ? "text-[#666]" : "text-muted-foreground/50",
                )}
              />
              {breadcrumb.modalityTab ? (
                <Link
                  to={`/?section=${breadcrumb.modalityTab}`}
                  className={cn(
                    "shrink-0 hover:underline",
                    isDark
                      ? "text-[#aaa] hover:text-[#e0e0e0]"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {breadcrumb.modality}
                </Link>
              ) : (
                <span className={cn("shrink-0", isDark ? "text-[#aaa]" : "text-muted-foreground")}>
                  {breadcrumb.modality}
                </span>
              )}
            </>
          )}
          <ChevronRight
            className={cn(
              "h-3.5 w-3.5 shrink-0",
              isDark ? "text-[#666]" : "text-muted-foreground/50",
            )}
          />
          <span
            className={cn("font-medium truncate", isDark ? "text-[#e0e0e0]" : "text-foreground")}
          >
            {breadcrumb.toolName}
          </span>
        </nav>
      ) : (
        <div className="flex items-center lg:pl-3 xl:pl-4">
          <HeaderValueNav isDark={isDark} />
        </div>
      )}

      {/* Spacer - 여백의 미 (Canva / Linear Clean Layout) */}
      <div className="flex-1" />

      {/* Right: High-End Polished Global Utility Bar (8pt Grid & Glassmorphism) */}
      <div className="flex items-center gap-1.5">
        {/* Group 1: Preferences (Theme + Language) */}
        {!isMobile && (
          <div className="flex items-center gap-1">
            <ThemeToggle isDark={isDark} />
            <LanguageSelector isDark={isDark} />
          </div>
        )}

        {!isMobile && (
          <div
            className={cn(
              "h-3.5 w-px mx-1 shrink-0",
              isDark ? "bg-white/15" : "bg-slate-200",
            )}
            aria-hidden="true"
          />
        )}

        {/* Group 2: Support & Feedback */}
        <div className="flex items-center gap-1">
          {onFeedbackClick && (
            <button
              type="button"
              onClick={onFeedbackClick}
              className={cn(
                "h-8 flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer active:scale-[0.97]",
                isDark
                  ? "text-slate-300 hover:text-white hover:bg-white/10"
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-100",
              )}
              aria-label={t.feedback.navLabel}
              title={t.feedback.navLabel}
            >
              <MessageSquare className="h-3.5 w-3.5 text-slate-500" />
              <span className="hidden lg:inline">{t.feedback.navButtonLabel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onHelpClick}
            className={cn(
              "h-8 w-8 flex items-center justify-center rounded-lg transition-colors duration-150 cursor-pointer active:scale-[0.97]",
              isDark
                ? "text-slate-300 hover:text-white hover:bg-white/10"
                : "text-slate-700 hover:text-slate-900 hover:bg-slate-100",
            )}
            aria-label={t.sidebar.help}
            title={t.sidebar.help}
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>

        {!isMobile && (
          <div
            className={cn(
              "h-3.5 w-px mx-1 shrink-0",
              isDark ? "bg-white/15" : "bg-slate-200",
            )}
            aria-hidden="true"
          />
        )}

        {/* Group 3: Quota Indicator + Sponsor / PRO + Account Profile */}
        <div className="flex items-center gap-2">
          {!isMobile && <QuotaIndicatorBadge isDark={isDark} />}
          <SponsorButton isDark={isDark} onProClick={() => setProModalOpen(true)} />
          {!isMobile && <AvatarDropdown onSettingsClick={onSettingsClick} variant={variant} />}
        </div>
      </div>

      <ProUpgradeModal
        open={proModalOpen}
        onClose={() => setProModalOpen(false)}
        onTriggerAdPreview={() => setAdModalOpen(true)}
      />
      <AdLoadingModal
        open={adModalOpen}
        minDurationMs={3000}
        downloadUrl={null}
        downloadName="snapcut_pro_preview.png"
        onDismiss={() => setAdModalOpen(false)}
      />
      <DailyQuotaModal />
      <PaymentCheckoutModal
        open={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        defaultPlanId={selectedPlanId}
      />
    </header>
  );
}

function SponsorButton({
  isDark,
  compact = false,
  onProClick,
}: {
  isDark: boolean;
  compact?: boolean;
  onProClick?: () => void;
}) {
  const { t } = useTranslation();
  const dict = useCommonDict();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    import("@/lib/analytics").then(({ track }) => {
      track(ANALYTICS_EVENTS.SPONSOR_CLICKED);
    });
    if (onProClick) {
      onProClick();
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={dict.navDropdown?.proTooltip || "PRO 업그레이드 & 후원"}
        title={dict.navDropdown?.proTooltip || "PRO 업그레이드 & 후원"}
        className={cn(
          "h-8 w-8 flex items-center justify-center rounded-lg transition-colors duration-150 cursor-pointer active:scale-[0.97]",
          isDark ? "text-orange-400 hover:bg-white/10" : "text-[#FF4200] hover:bg-orange-50",
        )}
      >
        <Crown className="h-4 w-4 text-[#FF4200]" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "h-8 inline-flex items-center gap-1.5 px-3 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-2xs active:scale-[0.98]",
        isDark
          ? "border border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/[0.08] hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20"
          : "border border-slate-200/90 bg-white text-slate-800 hover:bg-orange-50/20 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/20 hover:shadow-[0_2px_10px_rgba(255,66,0,0.08)]",
      )}
    >
      <Crown className="h-3.5 w-3.5 text-[#FF4200]" aria-hidden="true" />
      <span>{dict.header.getPro}</span>
    </button>
  );
}

function ThemeToggle({ isDark }: { isDark: boolean }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const dict = useCommonDict();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "h-8 w-8 flex items-center justify-center rounded-lg transition-colors duration-150 cursor-pointer active:scale-[0.97]",
        isDark
          ? "text-amber-300 hover:bg-white/10 hover:text-amber-200"
          : "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
      )}
      title={
        resolvedTheme === "dark"
          ? dict.navDropdown?.themeLight || "라이트 모드로 전환"
          : dict.navDropdown?.themeDark || "다크 모드로 전환"
      }
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function LanguageSelector({ isDark }: { isDark: boolean }) {
  const { locale, setLocale, supportedLocales } = useTranslation();
  const dict = useCommonDict();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const current = supportedLocales.find((l) => l.code === locale);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "h-8 flex items-center gap-1.5 px-2.5 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer active:scale-[0.97]",
          open
            ? isDark
              ? "bg-white/15 text-white"
              : "bg-slate-100 text-slate-900"
            : isDark
              ? "text-slate-300 hover:text-white hover:bg-white/10"
              : "text-slate-700 hover:text-slate-900 hover:bg-slate-100",
        )}
        title={dict.navDropdown?.langTitle || "언어 선택 (Language)"}
      >
        <Globe className="h-3.5 w-3.5 text-slate-500" />
        <span>{current?.nativeName ?? "한국어"}</span>
        <ChevronDown
          className={cn("h-3 w-3 opacity-60 transition-transform duration-150", open && "rotate-180 text-[#FF4200] opacity-100")}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: SNAP_POPOVER_SPRING }}
            exit={{ opacity: 0, y: 4, scale: 0.98, transition: SNAP_POPOVER_EXIT }}
            className={cn(
              "absolute top-full mt-2 end-0 w-44 overflow-hidden rounded-2xl border shadow-xl z-50 origin-top-right",
              isDark ? "bg-[#222] border-white/10" : "bg-white border-slate-200/90",
            )}
          >
            <div className="p-1.5 space-y-0.5">
              {supportedLocales.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    setLocale(l.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full text-start px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between cursor-pointer",
                    l.code === locale
                      ? isDark
                        ? "bg-white/15 text-white font-bold"
                        : "bg-orange-50 text-[#FF4200] font-bold"
                      : isDark
                        ? "text-slate-300 hover:bg-white/10 hover:text-white"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
                  )}
                >
                  <span>{l.nativeName}</span>
                  {l.code === locale && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FF4200]" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CANVA / LINEAR STYLE 3-VALUE ANCHOR NAVIGATION (COMPACT PREMIUM POPOVERS)
// ─────────────────────────────────────────────────────────────────────────────

type ValueMenuKey = "studio" | "security" | "about" | null;

function HeaderValueNav({ isDark }: { isDark: boolean }) {
  const dict = useCommonDict();
  const [activeMenu, setActiveMenu] = useState<ValueMenuKey>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleMenuEnter = (key: ValueMenuKey) => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
      menuTimeoutRef.current = null;
    }
    setActiveMenu(key);
  };

  const handleMenuLeave = () => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
    menuTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200); // 200ms 부드러운 호버 브릿지
  };

  // 외부 영역 클릭 또는 ESC 키 입력 시 팝오버 닫기
  useEffect(() => {
    if (!activeMenu) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeMenu]);

  const toggleMenu = (key: "studio" | "security" | "about") => {
    setActiveMenu((prev) => (prev === key ? null : key));
  };

  const handleViewClick = (viewName: "about" | "architecture" | "guide" | "faq" | "contact" | "privacy" | "terms" | "cookies") => {
    setActiveMenu(null);
    if (location.pathname !== "/") {
      navigate(`/?view=${viewName}`);
      return;
    }
    window.dispatchEvent(
      new CustomEvent("snapotter-select-view", { detail: { view: viewName } }),
    );
  };

  const handleAnchorClick = (anchorId: string) => {
    setActiveMenu(null);
    if (location.pathname !== "/") {
      navigate(`/#${anchorId}`);
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return;
    }
    window.dispatchEvent(
      new CustomEvent("snapotter-select-view", { detail: { anchorId } }),
    );
    const el = document.getElementById(anchorId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={navRef} className="flex items-center gap-1" onMouseLeave={handleMenuLeave}>
      {/* 1) 스튜디오 스위트 (Studio Suites) */}
      <div className="relative">
        <button
          type="button"
          onMouseEnter={() => handleMenuEnter("studio")}
          onClick={() => toggleMenu("studio")}
          className={cn(
            "h-8 flex items-center gap-1.5 px-3 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer select-none",
            activeMenu === "studio"
              ? isDark
                ? "bg-white/15 text-white"
                : "bg-slate-100 text-slate-900 shadow-2xs font-bold"
              : isDark
                ? "text-slate-300 hover:text-white hover:bg-white/10"
                : "text-slate-700 hover:text-slate-900 hover:bg-slate-100",
          )}
        >
          <span>{dict.header.studioSuites}</span>
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 transition-transform duration-200",
              activeMenu === "studio" ? "rotate-180 text-[#FF4200]" : "opacity-60",
            )}
          />
        </button>

        <AnimatePresence>
          {activeMenu === "studio" && (
            <motion.div
              data-lenis-prevent="true"
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: SNAP_POPOVER_SPRING }}
              exit={{ opacity: 0, y: 4, scale: 0.99, transition: SNAP_POPOVER_EXIT }}
              onMouseEnter={() => handleMenuEnter("studio")}
              onMouseLeave={handleMenuLeave}
              className={cn(
                "absolute top-full mt-2 left-0 w-[360px] rounded-2xl p-3 border shadow-2xl z-50 overflow-hidden",
                isDark ? "bg-[#222] border-white/10" : "bg-white border-slate-200/90",
              )}
            >
              <div className="px-2.5 py-1.5 border-b border-slate-100 dark:border-white/5 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF4200] uppercase">
                  STUDIO SUITES
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {dict.navDropdown?.creatorPowerBadge || "크리에이터 파워 도구"}
                </span>
              </div>

              <div className="space-y-1">
                <Link
                  to="/automate"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <Workflow className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.automateTitle || "파이프라인 자동화"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                        PRO
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.automateDesc || "4-Step 미디어 일괄 체이닝 & 대량 자동화"}
                    </p>
                  </div>
                </Link>

                <Link
                  to="/editor"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.editorTitle || "캔버스 포토 에디터"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                        BETA
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.editorDesc || "레이어 편집, 필터 & 마스크 웹 그래픽 편집기"}
                    </p>
                  </div>
                </Link>

                <Link
                  to="/vault"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <FolderOpen className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.vaultTitle || "오프라인 파일 보관함"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                        VAULT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.vaultDesc || "브라우저 우선 로컬 암호화 미디어 볼트"}
                    </p>
                  </div>
                </Link>

                <Link
                  to="/community"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <Flame className="w-4 h-4 fill-current" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.communityTitle || "크리에이터 광장"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                        HOT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.communityDesc || "실전 미디어 파이프라인 복제 & 꿀팁 마켓"}
                    </p>
                  </div>
                </Link>

                <Link
                  to="/pipelines"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <FolderKanban className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.pipelinesTitle || "파이프라인 관리"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                        HUB
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.pipelinesDesc || "원고 해금, 실시간 성과 지표 & 원클릭 빌더 연동"}
                    </p>
                  </div>
                </Link>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100 dark:border-white/5 px-2">
                <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center font-medium">
                  {dict.navDropdown?.sidebarHint || "254개 단일 도구 카테고리는 좌측 사이드바에서 탐색하세요"}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2) 파일 보안 (File Security) */}
      <div className="relative">
        <button
          type="button"
          onMouseEnter={() => handleMenuEnter("security")}
          onClick={() => toggleMenu("security")}
          className={cn(
            "h-8 flex items-center gap-1.5 px-3 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer select-none",
            activeMenu === "security"
              ? isDark
                ? "bg-white/15 text-white"
                : "bg-slate-100 text-slate-900 shadow-2xs font-bold"
              : isDark
                ? "text-slate-300 hover:text-white hover:bg-white/10"
                : "text-slate-700 hover:text-slate-900 hover:bg-slate-100",
          )}
        >
          <span>{dict.header.onDeviceSecurity}</span>
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 transition-transform duration-200",
              activeMenu === "security" ? "rotate-180 text-[#FF4200]" : "opacity-60",
            )}
          />
        </button>

        <AnimatePresence>
          {activeMenu === "security" && (
            <motion.div
              data-lenis-prevent="true"
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: SNAP_POPOVER_SPRING }}
              exit={{ opacity: 0, y: 4, scale: 0.99, transition: SNAP_POPOVER_EXIT }}
              onMouseEnter={() => handleMenuEnter("security")}
              onMouseLeave={handleMenuLeave}
              className={cn(
                "absolute top-full mt-2 left-0 w-[380px] rounded-2xl p-3 border shadow-2xl z-50 overflow-hidden",
                isDark ? "bg-[#222] border-white/10" : "bg-white border-slate-200/90",
              )}
            >
              <div className="px-2.5 py-1.5 border-b border-slate-100 dark:border-white/5 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">
                  FILE PRIVACY & SECURITY
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800/40">
                  HTTPS · 1H AUTO-DELETE
                </span>
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleViewClick("architecture")}
                  className="w-full text-left group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.secArchTitle || "파일 보안 및 자동 삭제"}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-md border border-slate-200/80 dark:border-white/10">
                        HTTPS · 1H TTL
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.secArchDesc || "원본 영구 저장 없음 · HTTPS 전송 후 약 1시간 뒤 자동 삭제"}
                    </p>
                  </div>
                </button>

                <div
                  onClick={() => handleAnchorClick("workflow-section")}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.secWasmTitle || "웹 최적화 처리 엔진"}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-md border border-slate-200/80 dark:border-white/10">
                        WEB ENGINE
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.secWasmDesc || "설치 없이 웹에서 빠르게 실행되는 반응형 처리 환경"}
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => handleAnchorClick("tools-catalog")}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.secExifTitle || "EXIF & 메타데이터 파쇄"}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-md border border-slate-200/80 dark:border-white/10">
                        PRIVACY
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.secExifDesc || "위치, 기기, 촬영 일시 등 개인 식별 정보 즉시 제거"}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  onClick={() => setActiveMenu(null)}
                  className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <FileCheck2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.secEntTitle || "엔터프라이즈 보안 감사"}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-md border border-slate-200/80 dark:border-white/10">
                        AUDIT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                      {dict.navDropdown?.secEntDesc || "사내 망분리 환경 및 기업 맞춤 온프레미스 연동"}
                    </p>
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3) About SNAP CUT */}
      <div className="relative">
        <button
          type="button"
          onMouseEnter={() => handleMenuEnter("about")}
          onClick={() => toggleMenu("about")}
          className={cn(
            "h-8 flex items-center gap-1.5 px-3 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer select-none",
            activeMenu === "about"
              ? isDark
                ? "bg-white/15 text-white"
                : "bg-slate-100 text-slate-900 shadow-2xs font-bold"
              : isDark
                ? "text-slate-300 hover:text-white hover:bg-white/10"
                : "text-slate-700 hover:text-slate-900 hover:bg-slate-100",
          )}
        >
          <span>About SNAP CUT</span>
          <ChevronDown
            className={cn(
              "w-3.5 h-3.5 transition-transform duration-200",
              activeMenu === "about" ? "rotate-180 text-[#FF4200]" : "opacity-60",
            )}
          />
        </button>

        <AnimatePresence>
          {activeMenu === "about" && (
            <motion.div
              data-lenis-prevent="true"
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: SNAP_POPOVER_SPRING }}
              exit={{ opacity: 0, y: 4, scale: 0.99, transition: SNAP_POPOVER_EXIT }}
              onMouseEnter={() => handleMenuEnter("about")}
              onMouseLeave={handleMenuLeave}
              className={cn(
                "absolute top-full mt-2 left-0 w-[360px] rounded-2xl p-3 border shadow-2xl z-50 overflow-hidden",
                isDark ? "bg-[#222] border-white/10" : "bg-white border-slate-200/90",
              )}
            >
              <div className="px-2.5 py-1.5 border-b border-slate-100 dark:border-white/5 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                  ABOUT & TRUST
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {dict.navDropdown?.aboutBadge || "서비스 안내 및 신뢰"}
                </span>
              </div>

              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleViewClick("about")}
                  className="w-full text-left group flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                      {dict.navDropdown?.aboutTitle || "서비스 소개 (About Us)"}
                    </span>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1">
                      {dict.navDropdown?.aboutSub || "로컬 미디어 OS 비전과 가치"}
                    </p>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#FF4200] transition-colors" />
                </button>

                <button
                  type="button"
                  onClick={() => handleViewClick("guide")}
                  className="w-full text-left group flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <FileCheck2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                        {dict.navDropdown?.guideTitle || "254+ 공식 가이드 (Guide)"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono bg-[#FF4200]/10 text-[#FF4200] border border-[#FF4200]/25">
                        HOT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1">
                      {dict.navDropdown?.guideSub || "워크플로 가이드 & 4단계 체이닝"}
                    </p>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#FF4200] transition-colors" />
                </button>

                <button
                  type="button"
                  onClick={() => handleViewClick("architecture")}
                  className="w-full text-left group flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                      {dict.navDropdown?.archTitle || "파일 보안 및 처리 안내"}
                    </span>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1">
                      {dict.navDropdown?.archSub || "HTTPS 전송 및 약 1시간 후 자동 삭제"}
                    </p>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#FF4200] transition-colors" />
                </button>

                <button
                  type="button"
                  onClick={() => handleViewClick("faq")}
                  className="w-full text-left group flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                      {dict.navDropdown?.faqTitle || "자주 묻는 질문 (FAQ)"}
                    </span>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1">
                      {dict.navDropdown?.faqSub || "용량 제한, 호환성 및 오프라인 지원"}
                    </p>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#FF4200] transition-colors" />
                </button>

                <button
                  type="button"
                  onClick={() => handleViewClick("contact")}
                  className="w-full text-left group flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#FF4200]/40 group-hover:text-[#FF4200] group-hover:bg-orange-50/50 dark:group-hover:bg-orange-950/20 transition-all shadow-2xs">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#FF4200] transition-colors">
                      {dict.navDropdown?.contactTitle || "문의 및 고객지원 (Contact)"}
                    </span>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 line-clamp-1">
                      {dict.navDropdown?.contactSub || "기능 제안, 버그 리포트 및 협업"}
                    </p>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#FF4200] transition-colors" />
                </button>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100 dark:border-white/5 px-2 flex items-center justify-between text-[10px] text-slate-400">
                <button
                  type="button"
                  onClick={() => handleViewClick("privacy")}
                  className="hover:text-[#FF4200] dark:hover:text-[#FF4200] transition-colors cursor-pointer"
                >
                  {dict.header.privacy}
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => handleViewClick("terms")}
                  className="hover:text-[#FF4200] dark:hover:text-[#FF4200] transition-colors cursor-pointer"
                >
                  {dict.header.terms}
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => handleViewClick("cookies")}
                  className="hover:text-[#FF4200] dark:hover:text-[#FF4200] transition-colors cursor-pointer"
                >
                  {dict.header.cookies}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4) 요금제 (Pricing / PRO) */}
      <button
        type="button"
        onClick={() => handleAnchorClick("pricing")}
        className={cn(
          "h-8 flex items-center gap-1.5 px-3 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer",
          isDark
            ? "text-orange-400 hover:text-white hover:bg-white/10"
            : "text-[#FF4200] hover:text-orange-700 hover:bg-orange-50 font-bold",
        )}
      >
        <span>{dict.header.pricing}</span>
        <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-orange-100 text-[#FF4200] dark:bg-orange-950 dark:text-orange-300 font-bold">
          PRO
        </span>
      </button>
    </div>
  );
}

