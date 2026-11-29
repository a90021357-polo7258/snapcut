/**
 * SNAP CUT C2C 크리에이터 광장 · 메인 페이지 (/community)
 * ---------------------------------------------------------------------------
 * 디자인 헌법: Swiss White Bento 3-Deck Studio Architecture
 * [CARD 1: 광장 탐색기] | [CARD 2: 실전 파이프라인 목록] | [CARD 3: 노하우 인스펙터]
 * ---------------------------------------------------------------------------
 */

import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AppLayout } from "@/components/layout/app-layout";
import { CommunitySidebarNav } from "@/components/community/community-sidebar-nav";
import { CommunityCenterFeed } from "@/components/community/community-center-feed";
import { CommunityInspector } from "@/components/community/community-inspector";
import { PresetDetailModal } from "@/components/community/preset-detail-modal";
import { PresetSubmitModal } from "@/components/community/preset-submit-modal";
import { useCommunityStore } from "@/stores/community-store";
import { usePageTitle } from "@/hooks/use-page-title";
import { useTranslation } from "@/contexts/i18n-context";
import { useCommonDict } from "@/i18n/use-common-dict";
import { useMobile } from "@/hooks/use-mobile";
import { getAllPresetsCombined } from "@/lib/community/seed-loader";

export function CommunityPage() {
  const { locale } = useTranslation();
  const isKo = !locale || locale === "ko" || locale.startsWith("ko-");
  const cd = useCommonDict().community;
  usePageTitle(isKo ? "크리에이터 광장 | SNAP CUT" : (cd?.pageTitle || "Creator Plaza | SNAP CUT"));
  const navigate = useNavigate();
  const reloadPresets = useCommunityStore((s) => s.reloadPresets);
  const setActivePresetId = useCommunityStore((s) => s.setActivePresetId);
  const openDetailModal = useCommunityStore((s) => s.openDetailModal);
  const isMobile = useMobile();
  const [mobileTab, setMobileTab] = useState<"list" | "inspector">("list");
  const [searchParams] = useSearchParams();
  const { presetId: routePresetId } = useParams<{ presetId?: string }>();
  const deepLinkHandledRef = useRef(false);

  useEffect(() => {
    reloadPresets();
  }, [reloadPresets]);

  // Deep Link Auto-Handler: ?preset=... or /community/:presetId
  useEffect(() => {
    if (deepLinkHandledRef.current) return;
    const targetPresetId = searchParams.get("preset") || searchParams.get("presetId") || routePresetId;
    if (!targetPresetId) return;

    deepLinkHandledRef.current = true;
    const allPresets = getAllPresetsCombined();
    const matched = allPresets.find((p) => p.id === targetPresetId);

    if (matched) {
      setActivePresetId(matched.id);
      openDetailModal(matched);
      if (isMobile) {
        setMobileTab("inspector");
      }
    }
  }, [searchParams, routePresetId, setActivePresetId, openDetailModal, isMobile]);

  // Redirect to /pipelines if ?openManager=true
  useEffect(() => {
    if (searchParams.get("openManager") === "true") {
      navigate("/pipelines", { replace: true });
    }
  }, [searchParams, navigate]);

  // Mobile Layout
  if (isMobile) {
    return (
      <AppLayout>
        <h1 className="sr-only">
          {isKo ? "크리에이터 광장 | SNAP CUT" : (cd?.pageTitle || "Creator Plaza | SNAP CUT")}
        </h1>
        <div className="flex flex-col h-full w-full overflow-hidden bg-[#FAFAFA] dark:bg-[#16171a]">
          {/* Mobile Top Tabs */}
          <div className="flex border-b border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#1a1b1e] shrink-0">
            <button
              type="button"
              onClick={() => setMobileTab("list")}
              className={`flex-1 min-h-[44px] py-2.5 text-xs font-bold text-center transition-colors cursor-pointer flex items-center justify-center ${
                mobileTab === "list"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-slate-500"
              }`}
            >
              {isKo ? "파이프라인 목록" : (cd?.feedTitles?.default || "Production Pipelines")}
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("inspector")}
              className={`flex-1 min-h-[44px] py-2.5 text-xs font-bold text-center transition-colors cursor-pointer flex items-center justify-center ${
                mobileTab === "inspector"
                  ? "text-[#FF4200] border-b-2 border-[#FF4200]"
                  : "text-slate-500"
              }`}
            >
              {isKo ? "노하우 인스펙터" : (cd?.viewInspector || "Inspector")}
            </button>
            <button
              type="button"
              onClick={() => navigate("/wallet")}
              className="flex-1 min-h-[44px] py-2.5 text-xs font-bold text-center transition-colors cursor-pointer flex items-center justify-center text-slate-500 hover:text-[#FF4200]"
            >
              {isKo ? "크리에이터 지갑" : (cd?.walletTitle || "Creator Wallet")}
            </button>
          </div>

          <div className="flex-1 min-h-0 p-3 overflow-hidden flex flex-col">
            {mobileTab === "list" ? (
              <CommunityCenterFeed />
            ) : (
              <CommunityInspector />
            )}
          </div>
        </div>

        {/* Modals Mounting */}
        <PresetDetailModal />
        <PresetSubmitModal />
      </AppLayout>
    );
  }

  // Desktop Layout: 3-Deck Swiss White Bento Workspace
  return (
    <AppLayout>
      <h1 className="sr-only">
        {isKo ? "크리에이터 광장 | SNAP CUT" : (cd?.pageTitle || "Creator Plaza | SNAP CUT")}
      </h1>
      {/* Desktop Layout: 3-Deck Swiss White Bento Workspace (스튜디오 스위트 3종과 100% 동일 규격: p-3 sm:p-4 gap-3 sm:gap-4) */}
      <div className="flex h-full w-full p-3 sm:p-4 gap-3 sm:gap-4 bg-[#FAFAFA] dark:bg-[#16171a] overflow-hidden select-none">
        {/* CARD 1 (Left): 광장 탐색기 & 필터 카드 (w-64) */}
        <CommunitySidebarNav />

        {/* CARD 2 (Center): 실전 파이프라인 목록 카드 (flex-1 min-w-[360px]) */}
        <CommunityCenterFeed />

        {/* CARD 3 (Right): 노하우 인스펙터 카드 (w-80 xl:w-96) */}
        <CommunityInspector />
      </div>

      {/* Modals Mounting */}
      <PresetDetailModal />
      <PresetSubmitModal />
    </AppLayout>
  );
}

export default CommunityPage;
