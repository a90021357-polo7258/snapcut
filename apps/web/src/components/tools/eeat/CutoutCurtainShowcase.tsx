// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [eeat/CutoutCurtainShowcase.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sliders,
  Dog,
  User,
  ShoppingBag,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { StaggeredMaskHeadline } from "./motion/StaggeredMaskHeadline";
import type { ToolPrecisionSpec } from "@/lib/tools_spec_registry";
import { ScrubbingTextFill } from "./motion/ScrubbingTextFill";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CutoutCurtainShowcaseProps {
  toolName?: string;
  spec?: ToolPrecisionSpec;
  locale?: string;
}

type ShowcaseMode = "hair" | "product" | "pet";

export function CutoutCurtainShowcase({ toolName = "AI 배경 제거", spec, locale = "ko" }: CutoutCurtainShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const curtainHeaderRef = useRef<HTMLDivElement>(null);
  const curtainCardRef = useRef<HTMLDivElement>(null);

  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeMode, setActiveMode] = useState<ShowcaseMode>("pet");
  const sweepTweenRef = useRef<gsap.core.Tween | null>(null);

  // GSAP Awwwards SOTD급 시네마틱 스크롤 모션 (헤더 솟아오름 -> 모달 부양 -> 커튼 자동 스윕)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollerEl = document.getElementById('main-content') || window;

      // Pre-Paint 초기 세팅
      if (curtainHeaderRef.current) {
        gsap.set(curtainHeaderRef.current, { y: 30, opacity: 0 });
      }
      if (curtainCardRef.current) {
        gsap.set(curtainCardRef.current, { y: 28, scale: 0.97, opacity: 0, transformOrigin: "center top" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scrollerEl,
          start: "top 82%",
          toggleActions: "play none none none",
        },
        defaults: { ease: "power3.out" },
        onComplete: () => {
          // 96.0px 간격 유지
          if (curtainHeaderRef.current && curtainCardRef.current) {
            gsap.set([curtainHeaderRef.current, curtainCardRef.current], {
              clearProps: "transform,opacity",
            });
          }
        },
      });

      // 1. 헤더 텍스트 솟아오름
      if (curtainHeaderRef.current) {
        tl.to(curtainHeaderRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8,
        });
      }

      // 2. 캔버스 모달 시네마틱 스케일 오버랩 부양
      if (curtainCardRef.current) {
        tl.to(
          curtainCardRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
          },
          "-=0.5"
        );
      }

      // 3. 컷아웃 커튼 자동 스윕 시연 (20% -> 50%)
      const sweepObj = { pos: 20 };
      setSliderPosition(20);
      const sweepTween = gsap.to(
        sweepObj,
        {
          pos: 50,
          duration: 1.1,
          ease: "power2.out",
          onUpdate: () => {
            setSliderPosition(sweepObj.pos);
          },
        }
      );
      sweepTweenRef.current = sweepTween;
      tl.add(sweepTween, "-=0.2");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 50% 중앙 정밀 마그네틱 스냅 반경 (48.2% ~ 51.8% 진입 시 50.0%로 스냅)
  const SNAP_CENTER = 50;
  const SNAP_THRESHOLD = 1.8;

  // 마우스/터치 좌표를 슬라이더 백분율(3%~97%)로 변환 및 마그네틱 인력 필드 적용
  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    let percent = Math.max(3, Math.min(97, (x / rect.width) * 100));

    // 중앙 50% 정밀 마그네틱 스냅
    if (Math.abs(percent - SNAP_CENTER) <= SNAP_THRESHOLD) {
      percent = SNAP_CENTER;
    }

    setSliderPosition(percent);
  }, []);

  // 사용자 인터랙션 시작 시 진행 중인 GSAP 스윕 애니메이션 즉각 인터럽트 처리
  const interruptSweep = useCallback(() => {
    if (sweepTweenRef.current) {
      sweepTweenRef.current.kill();
      sweepTweenRef.current = null;
    }
  }, []);

  // 윈도우 전역 드래그 이벤트 바인딩
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updatePosition(e.clientX);
      }
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches[0]) {
        updatePosition(e.touches[0].clientX);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleGlobalMouseMove);
      window.addEventListener("touchmove", handleGlobalTouchMove);
      window.addEventListener("mouseup", handleGlobalMouseUp);
      window.addEventListener("touchend", handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("touchmove", handleGlobalTouchMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, [isDragging, updatePosition]);


  // 다국어 로케일 사전 (ko, en, ja, zh-CN, es)
  const i18nMeta: Record<string, any> = {
    ko: {
      headline: { prefix: "머리카락 한 올까지 ", highlight: "정밀 분리하는 ", suffix: "초고속 누끼 엔진" },
      subtitle: "지원 브라우저(WebGPU)에서는 기기에서 처리하며, 미지원 환경·고품질 옵션·시간 초과 시 SNAP CUT 서버로 암호화 전송되어 처리됩니다.",
      modes: { pet: "반려동물 미세 털", hair: "인물·잔머리 누끼", product: "이커머스 제품" },
      labels: {
        hair: { before: "RAW ORIGINAL · 야외 카페 배경", after: "ALPHA MATTE · 머리카락 정밀 분리", res: "예시 · PNG·WebP·AVIF 출력 지원", strands: "미세 머리카락 경계 분리 (예시)" },
        product: { before: "RAW ORIGINAL · 벽돌 & 식물 배경", after: "ALPHA MATTE · 선명한 외곽선 분리", res: "예시 · PNG·WebP·AVIF 출력 지원", strands: "선명한 제품 외곽선 유지 (예시)" },
        pet: { before: "RAW ORIGINAL · 공원 잔디 배경", after: "ALPHA MATTE · 솜털 가닥 정밀 분리", res: "예시 · PNG·WebP·AVIF 출력 지원", strands: "미세 솜털 경계 분리 (예시)" },
      }
    },
    ja: {
      headline: { prefix: "髪の毛一本まで ", highlight: "精密に切り抜く ", suffix: "AI背景透過エンジン" },
      subtitle: "WebGPU対応ブラウザでは端末内で処理し、非対応環境・高品質オプション・タイムアウト時はSNAP CUTサーバーへ暗号化送信して処理します。",
      modes: { pet: "ペットの細部毛並み", hair: "人物・後れ毛切り抜き", product: "EC商品・プロダクト" },
      labels: {
        hair: { before: "RAW ORIGINAL · 屋外カフェ背景", after: "ALPHA MATTE · 髪の毛精密分離", res: "例 · PNG・WebP・AVIF出力対応", strands: "微細な髪の境界を分離（例）" },
        product: { before: "RAW ORIGINAL · レンガ＆植物背景", after: "ALPHA MATTE · くっきり輪郭分離", res: "例 · PNG・WebP・AVIF出力対応", strands: "くっきりした輪郭を維持（例）" },
        pet: { before: "RAW ORIGINAL · 芝生背景", after: "ALPHA MATTE · 産毛・毛並み分離", res: "例 · PNG・WebP・AVIF出力対応", strands: "微細な毛並みを分離（例）" },
      }
    },
    en: {
      headline: { prefix: "Precisely Isolating Down to ", highlight: "Fine Edge Details ", suffix: "AI Cutout Engine" },
      subtitle: "Processed in-browser on WebGPU-capable devices; unsupported environments, high-quality options, or timeouts fall back to encrypted SNAP CUT servers.",
      modes: { pet: "Pet Fine Fur", hair: "Portrait & Strands", product: "E-Commerce Products" },
      labels: {
        hair: { before: "RAW ORIGINAL · Outdoor Cafe", after: "ALPHA MATTE · Hair Strands Isolated", res: "Sample · PNG, WebP & AVIF Output", strands: "Fine Hair Edge Separation (Sample)" },
        product: { before: "RAW ORIGINAL · Brick & Foliage", after: "ALPHA MATTE · Crisp Edge Cutout", res: "Sample · PNG, WebP & AVIF Output", strands: "Crisp Product Edge Retained (Sample)" },
        pet: { before: "RAW ORIGINAL · Park Grass", after: "ALPHA MATTE · Fine Fur Segmentation", res: "Sample · PNG, WebP & AVIF Output", strands: "Soft Fur Edge Separation (Sample)" },
      }
    },
    "zh-CN": {
      headline: { prefix: "发丝分明 ", highlight: "精细分离 ", suffix: "智能抠图引擎" },
      subtitle: "在支持 WebGPU 的浏览器中优先于本地处理；不支持环境、高质量选项或超时时将通过加密连接由 SNAP CUT 服务器处理。",
      modes: { pet: "宠物细软绒毛", hair: "人物碎发抠图", product: "电商商品产品" },
      labels: {
        hair: { before: "RAW ORIGINAL · 户外咖啡馆背景", after: "ALPHA MATTE · 发丝精细分离", res: "示例 · 支持 PNG/WebP/AVIF 输出", strands: "细微发丝边缘分离（示例）" },
        product: { before: "RAW ORIGINAL · 砖墙与绿植背景", after: "ALPHA MATTE · 清晰轮廓分离", res: "示例 · 支持 PNG/WebP/AVIF 输出", strands: "清晰保留产品轮廓边缘（示例）" },
        pet: { before: "RAW ORIGINAL · 草地背景", after: "ALPHA MATTE · 细密绒毛分离", res: "示例 · 支持 PNG/WebP/AVIF 输出", strands: "微细软毛边缘分离（示例）" },
      }
    },
    es: {
      headline: { prefix: "Recorte preciso de ", highlight: "bordes finos ", suffix: "Motor de recorte IA" },
      subtitle: "Se procesa en el navegador en dispositivos con WebGPU; en entornos no compatibles, opciones de alta calidad o tiempo agotado, se procesa de forma cifrada en servidores de SNAP CUT.",
      modes: { pet: "Pelaje fino de mascota", hair: "Retrato y cabello fino", product: "Productos de E-Commerce" },
      labels: {
        hair: { before: "RAW ORIGINAL · Cafetería al aire libre", after: "ALPHA MATTE · Cabello aislado con precisión", res: "Ejemplo · Salida PNG, WebP y AVIF", strands: "Separación de cabello fino (Ejemplo)" },
        product: { before: "RAW ORIGINAL · Ladrillo y follaje", after: "ALPHA MATTE · Borde nítido", res: "Ejemplo · Salida PNG, WebP y AVIF", strands: "Borde nítido conservado (Ejemplo)" },
        pet: { before: "RAW ORIGINAL · Césped de parque", after: "ALPHA MATTE · Pelaje fino aislado", res: "Ejemplo · Salida PNG, WebP y AVIF", strands: "Separación de pelaje suave (Ejemplo)" },
      }
    }
  };

  const currentI18n = i18nMeta[locale] || i18nMeta["en"] || i18nMeta["ko"];

  // 모드별 이미지 및 라벨 메타데이터 (다국어 연동)
  const currentConfig = {
    hair: {
      beforeSrc: "/assets/showcase/hair_model_before.jpg",
      afterSrc: "/assets/showcase/hair_model_after.png",
      beforeLabel: currentI18n.labels.hair.before,
      afterLabel: currentI18n.labels.hair.after,
      resolution: currentI18n.labels.hair.res,
      fidelity: "예시 비교",
      latency: "PNG·WebP·AVIF",
      strands: currentI18n.labels.hair.strands,
      halo: "투명 알파 마스크",
    },
    product: {
      beforeSrc: "/assets/showcase/sneaker_product_before.jpg",
      afterSrc: "/assets/showcase/sneaker_product_after.png",
      beforeLabel: currentI18n.labels.product.before,
      afterLabel: currentI18n.labels.product.after,
      resolution: currentI18n.labels.product.res,
      fidelity: "예시 비교",
      latency: "PNG·WebP·AVIF",
      strands: currentI18n.labels.product.strands,
      halo: "투명 알파 마스크",
    },
    pet: {
      beforeSrc: "/assets/showcase/pet_fluffy_before.jpg",
      afterSrc: "/assets/showcase/pet_fluffy_after.png",
      beforeLabel: currentI18n.labels.pet.before,
      afterLabel: currentI18n.labels.pet.after,
      resolution: currentI18n.labels.pet.res,
      fidelity: "예시 비교",
      latency: "PNG·WebP·AVIF",
      strands: currentI18n.labels.pet.strands,
      halo: "투명 알파 마스크",
    },
  }[activeMode];

  return (
    <section
      ref={sectionRef}
      data-module-id="omnisnap-cutoutcurtain-v1"
      className="w-full relative py-0"
      style={{
        overflowX: "clip",
        overflowY: "visible",
        fontFamily: '"Geist", "Pretendard Variable", sans-serif',
      }}
    >
      {/* 1. Humbleops 헤더: Bricolage Grotesque 대형 타이포 */}
      <div 
        ref={curtainHeaderRef}
        className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-6 max-w-6xl mx-auto will-change-[transform,opacity]"
      >
        <div className="max-w-2xl">
          <StaggeredMaskHeadline
            titlePrefix={currentI18n.headline.prefix}
            highlight={currentI18n.headline.highlight}
            titleSuffix={currentI18n.headline.suffix}
            className="text-2xl sm:text-3xl md:text-4xl text-slate-900"
            highlightColor="#FF4200"
          />

          <ScrubbingTextFill
            text={spec?.subtitle || currentI18n.subtitle}
            className="text-xs sm:text-sm mt-2.5"
            highlightWords={["WebGPU", "BiRefNet"]}
          />
        </div>

        {/* 3-Mode 세그먼트 스위처 (Apple / Humbleops 하이브리드) */}
        <div
          className="flex items-center gap-1 p-1 rounded-2xl self-start lg:self-end bg-slate-100/80 border border-slate-200/90 shadow-2xs"
        >
          <button
            onClick={() => setActiveMode("pet")}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeMode === "pet"
                ? "bg-white text-[#FF4200] shadow-sm border border-[#FF4200]/25"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Dog className="w-3.5 h-3.5" />
            <span>{currentI18n.modes.pet}</span>
          </button>
          <button
            onClick={() => setActiveMode("hair")}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeMode === "hair"
                ? "bg-white text-[#FF4200] shadow-sm border border-[#FF4200]/25"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>{currentI18n.modes.hair}</span>
          </button>
          <button
            onClick={() => setActiveMode("product")}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
              activeMode === "product"
                ? "bg-white text-[#FF4200] shadow-sm border border-[#FF4200]/25"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{currentI18n.modes.product}</span>
          </button>
        </div>
      </div>

      {/* 2. Studio Viewport Container (Humbleops & SnapOtter 클린 라이트 테마) */}
      <div 
        ref={curtainCardRef}
        className="max-w-6xl mx-auto will-change-[transform,opacity] origin-top"
      >
        <div
          className="relative w-full rounded-2xl overflow-hidden bg-white border border-zinc-200/90 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.07),0_0_0_1px_rgba(0,0,0,0.03)]"
        >
          {/* Before / After Split Slider Stage */}
          {(() => {
            const isSnapped = Math.abs(sliderPosition - 50) < 0.1;
            return (
              <div
                ref={containerRef}
                onMouseDown={(e) => {
                  interruptSweep();
                  setIsDragging(true);
                  updatePosition(e.clientX);
                }}
                onTouchStart={(e) => {
                  interruptSweep();
                  setIsDragging(true);
                  if (e.touches[0]) updatePosition(e.touches[0].clientX);
                }}
                className="relative w-full aspect-[16/9] sm:aspect-[21/9] min-h-[380px] max-h-[620px] overflow-hidden select-none cursor-col-resize group"
              >
                {/* Layer 1: AFTER (머리카락 한 올까지 따진 투명 PNG + 체커보드 배경) */}
                <div
                  className="absolute inset-0 w-full h-full overflow-hidden bg-[#f8fafc]"
                >
                  <div
                    className="absolute inset-0 opacity-65"
                    style={{
                      backgroundImage: `
                        linear-gradient(45deg, #cbd5e1 25%, transparent 25%),
                        linear-gradient(-45deg, #cbd5e1 25%, transparent 25%),
                        linear-gradient(45deg, transparent 75%, #cbd5e1 75%),
                        linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)
                      `,
                      backgroundSize: "20px 20px",
                      backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
                    }}
                  />

                  <img
                    src={currentConfig.afterSrc}
                    alt={currentConfig.afterLabel}
                    className="relative z-10 w-full h-full object-cover object-center pointer-events-none select-none transition-all duration-300"
                    draggable={false}
                  />

                  {/* Floating Status Tag: AFTER (우측 상단 안전 배치 - 프로젝트 클린 글래스) */}
                  <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-black/10 text-zinc-900 text-[11px] font-mono font-bold tracking-wider uppercase shadow-md pointer-events-none whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping shrink-0" />
                    <span>{currentConfig.afterLabel}</span>
                  </div>
                </div>

                {/* Layer 2: BEFORE (복잡한 원본 배경 사진 - Clip Path 슬라이스) */}
                <div
                  className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none transition-none z-20"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img
                    src={currentConfig.beforeSrc}
                    alt={currentConfig.beforeLabel}
                    className="w-full h-full object-cover object-center pointer-events-none select-none"
                    draggable={false}
                  />

                  {/* Floating Status Tag: BEFORE (좌측 상단 안전 배치 - 프로젝트 클린 글래스) */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-black/10 text-zinc-900 text-[11px] font-mono font-bold tracking-wider uppercase shadow-md pointer-events-none whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{currentConfig.beforeLabel}</span>
                  </div>
                </div>

                {/* Divider Split Line (트랙 A 시그니처 오렌지 림라이트 글로우) */}
                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none z-30 transition-none"
                  style={{
                    left: `${sliderPosition}%`,
                    boxShadow: isSnapped && isDragging
                      ? "0 0 14px rgba(255, 66, 0, 0.9), 0 0 24px rgba(255, 66, 0, 0.7), 0 0 36px rgba(255, 66, 0, 0.5)"
                      : "0 0 10px rgba(0,0,0,0.3), 0 0 16px rgba(255, 66, 0, 0.7), 0 0 24px rgba(255, 66, 0, 0.35)",
                  }}
                />

                {/* Center Handle (트랙 A 마그네틱 쉬머 핸들 물리 엔진) */}
                <div
                  className="absolute top-1/2 z-40 -translate-y-1/2 -translate-x-1/2 pointer-events-none transition-transform duration-150 group-hover:scale-110"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center cursor-col-resize shadow-[0_8px_24px_rgba(0,0,0,0.18)] border-2 border-white transition-all ${
                      isDragging
                        ? isSnapped
                          ? "scale-105 ring-4 ring-[#FF4200] shadow-[0_0_24px_rgba(255,66,0,0.6)]"
                          : "scale-95 ring-4 ring-[#FF4200]/40 shadow-[0_4px_20px_rgba(255,66,0,0.4)]"
                        : "ring-2 ring-black/10"
                    }`}
                  >
                    <div className="flex items-center gap-0.5 pointer-events-none select-none">
                      <ChevronLeft className={`w-4 h-4 stroke-[2.5] transition-colors ${isSnapped && isDragging ? "text-[#FF4200]" : "text-zinc-800"}`} />
                      <ChevronRight className="w-4 h-4 text-[#FF4200] stroke-[2.5]" />
                    </div>
                  </div>
                </div>

                {/* 하단 중앙 가이드 캡슐 (클린 글래스모피즘 + 50:50 스냅 인디케이터) */}
                <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full backdrop-blur-md text-[11px] font-mono font-semibold pointer-events-none z-30 flex items-center gap-1.5 shadow-md transition-all duration-200 ${
                  isSnapped && isDragging
                    ? "bg-white text-[#FF4200] border border-[#FF4200]/40 shadow-[0_4px_16px_rgba(255,66,0,0.25)] scale-105"
                    : "bg-white/95 border border-black/10 text-zinc-800 opacity-90 group-hover:opacity-100"
                }`}>
                  <Sliders className={`w-3 h-3 ${isSnapped && isDragging ? "text-[#FF4200] animate-spin" : "text-[#FF4200]"}`} />
                  <span>{isSnapped && isDragging ? "50:50 원본·누끼 정밀 분할 스냅" : "좌우로 드래그하여 투명 분리 퀄리티 확인"}</span>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
