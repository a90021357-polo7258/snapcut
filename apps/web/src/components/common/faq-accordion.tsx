import { CheckCircle2, ChevronDown, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import clsx from "clsx";

export interface FaqItem {
  question: string;
  answer: string;
  tags?: string[];
}

export const HOME_DEFAULT_FAQS: FaqItem[] = [
  {
    question: "SNAP CUT은 정말로 모든 기능을 무료로 제공하나요?",
    answer:
      "네, 255종의 미디어 변환, AI 누끼따기, PDF 편집, 노드 자동화 도구를 회원가입 없이 무료로 시작할 수 있습니다. 플랜별 일일 사용 한도는 요금제 안내에서 확인할 수 있습니다.",
    tags: ["무료 시작", "회원가입 불필요", "워터마크 없음"],
  },
  {
    question: "업로드한 파일은 어디에서 처리되고 얼마나 보관되나요?",
    answer:
      "대부분의 도구는 파일을 HTTPS로 암호화 전송해 SNAP CUT 서버에서 처리하며, 업로드 및 결과 파일은 약 1시간 보관 후 순차적으로 자동 삭제됩니다. 원근 보정·QR 생성·PDF 서명 3개 도구는 브라우저 안에서만 처리됩니다.",
    tags: ["HTTPS 암호화 전송", "약 1시간 후 자동 삭제", "일부 도구 브라우저 처리"],
  },
  {
    question: "모바일 스마트폰이나 태블릿에서도 사용할 수 있나요?",
    answer:
      "네, iOS Safari 및 안드로이드 Chrome을 포함한 주요 모바일 웹 브라우저에서 반응형으로 지원합니다. 별도의 앱 설치 없이 바로 파일을 변환하고 다운로드할 수 있습니다.",
    tags: ["iOS Safari 지원", "안드로이드 Chrome 지원", "별도 앱 설치 불필요"],
  },
  {
    question: "대용량 파일이나 여러 파일의 일괄 처리(Batch)도 가능한가요?",
    answer:
      "네, 파이프라인 자동화(/automate) 메뉴를 통해 수십 장의 이미지를 한 번에 크기 조절하거나 포맷을 일괄 변경할 수 있습니다. 9단계 노드 체이닝을 통해 반복 작업을 원클릭으로 자동화하세요.",
    tags: ["최대 50장 일괄 처리", "9단계 노드 체이닝", "원클릭 일괄 다운로드"],
  },
  {
    question: "구글 애드센스 광고가 왜 표시되나요?",
    answer:
      "SNAP CUT은 전 세계 사용자에게 웹 미디어 도구의 기본 무료 이용을 유지하기 위해 비간섭형 스폰서 광고를 게재하고 있습니다. 작업에 방해되지 않도록 32px 안전 여백과 3초 대기 가치 교환 방식을 준수합니다.",
    tags: ["32px 안전 여백 준수", "비간섭형 스폰서", "유저 경험 최우선"],
  },
];

/**
 * FAQ 문장에서 첫 결론 문장(BLUF)과 부연 설명을 지능적으로 분리
 */
function parseAnswer(ans: string): { lead: string; rest: string } {
  // 온점+공백("네, " 또는 "절대 " 등으로 시작하는 첫 문장 분리)
  const dotIndex = ans.indexOf(". ");
  if (dotIndex !== -1 && dotIndex < 120) {
    return {
      lead: ans.slice(0, dotIndex + 1),
      rest: ans.slice(dotIndex + 2),
    };
  }
  return { lead: ans, rest: "" };
}

/**
 * FAQ 내용에 부합하는 신뢰 마이크로 칩 자동 추론 (tags가 없을 경우 Fallback)
 */
function getSmartTrustTags(question: string, answer: string, customTags?: string[], locale: string = "ko"): string[] {
  if (customTags && customTags.length > 0) {
    return customTags;
  }

  if (locale === "ja") {
    return ["商用利用に対応", "HTTPS・約1時間自動削除", "高画質出力"];
  }
  if (locale === "en") {
    return ["Commercial Use Ready", "HTTPS · 1h Auto-Delete", "High-Resolution Output"];
  }
  if (locale === "zh-CN") {
    return ["支持商用输出", "HTTPS · 1小时自动删除", "高分辨率输出"];
  }
  if (locale === "es") {
    return ["Apto para Uso Comercial", "HTTPS · Borrado en 1h", "Salida en Alta Resolución"];
  }

  const combined = `${question} ${answer}`;

  if (combined.includes("상업") || combined.includes("스마트스토어") || combined.includes("쿠팡") || combined.includes("쇼핑몰")) {
    return ["상업적 활용 지원", "워터마크 없음", "간편 다운로드"];
  }
  if (combined.includes("서버") || combined.includes("유출") || combined.includes("보안") || combined.includes("저장") || combined.includes("자동 삭제")) {
    return ["HTTPS 암호화 전송", "약 1시간 후 자동 삭제", "원본 미보관"];
  }
  if (combined.includes("머리카락") || combined.includes("털") || combined.includes("알파") || combined.includes("디테일") || combined.includes("품질")) {
    return ["서브픽셀 알파 매팅", "미세 잔머리 정밀 분리", "경계선 자연 보정"];
  }
  if (combined.includes("4K") || combined.includes("해상도") || combined.includes("원본") || combined.includes("크기")) {
    return ["고해상도 4K 지원", "해상도 유지 출력", "고화질 출력"];
  }
  if (combined.includes("모바일") || combined.includes("스마트폰") || combined.includes("태블릿") || combined.includes("iOS")) {
    return ["모바일 반응형", "별도 앱 설치 불필요", "원클릭 모바일 저장"];
  }
  if (combined.includes("일괄") || combined.includes("자동화") || combined.includes("Batch") || combined.includes("체이닝")) {
    return ["최대 50장 일괄 변환", "노드 체이닝 자동화", "빠른 웹 처리"];
  }
  if (combined.includes("광고") || combined.includes("스폰서") || combined.includes("애드센스")) {
    return ["32px 안전 여백 준수", "비간섭형 스폰서", "유저 친화적 UX"];
  }
  if (combined.includes("무료") || combined.includes("회원가입") || combined.includes("카드")) {
    return ["가입 없이 시작", "일일 무료 한도 제공", "워터마크 없음"];
  }

  return ["설치 없는 웹 처리", "고품질 출력", "HTTPS 보안 전송"];
}

export function FaqAccordion({ faqs = HOME_DEFAULT_FAQS }: { faqs?: FaqItem[] }) {
  const { locale } = useTranslation();
  // 열린 항목들의 인덱스 Set (기본값: 0번 항목만 열림)
  const [openSet, setOpenSet] = useState<Set<number>>(new Set([0]));

  const faqCountText = (() => {
    switch (locale) {
      case "ja": return <>よくある質問 <strong className="text-slate-800 font-bold">{faqs.length}件</strong></>;
      case "en": return <><strong className="text-slate-800 font-bold">{faqs.length}</strong> Frequently Asked Questions</>;
      case "zh-CN": return <>常见问题 <strong className="text-slate-800 font-bold">{faqs.length}项</strong></>;
      case "es": return <><strong className="text-slate-800 font-bold">{faqs.length}</strong> Preguntas frecuentes</>;
      default: return <>자주 묻는 질문 <strong className="text-slate-800 font-bold">{faqs.length}개</strong></>;
    }
  })();

  const toggleFaq = (idx: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  const isAllOpen = openSet.size === faqs.length;

  const toggleAll = () => {
    if (isAllOpen) {
      setOpenSet(new Set()); // 모두 접기
    } else {
      setOpenSet(new Set(faqs.map((_, i) => i))); // 모두 펼치기
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {/* 상단 개폐 컨트롤 바 (모두 펼치기 / 모두 접기) */}
      <div className="flex items-center justify-between px-1 pb-1">
        <span className="text-xs text-slate-500 font-medium">
          {faqCountText}
        </span>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-950 font-bold text-xs shadow-2xs transition-all cursor-pointer select-none active:scale-95"
        >
          <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
          <span>{isAllOpen ? (locale === "ja" ? "すべて閉じる" : locale === "en" ? "Collapse All" : locale === "zh-CN" ? "全部折叠" : locale === "es" ? "Contraer todo" : "모두 접기") : (locale === "ja" ? "すべて開く" : locale === "en" ? "Expand All" : locale === "zh-CN" ? "全部展开" : locale === "es" ? "Expandir todo" : "모두 펼치기")}</span>
          <span className="text-[10.5px] font-mono text-slate-400">
            ({openSet.size}/{faqs.length})
          </span>
        </button>
      </div>

      {/* 아코디언 리스트 */}
      {faqs.map((faq, idx) => {
        const isOpen = openSet.has(idx);
        const { lead, rest } = parseAnswer(faq.answer);
        const trustTags = getSmartTrustTags(faq.question, faq.answer, faq.tags, locale);

        return (
          <div
            key={idx}
            className={clsx(
              "group rounded-2xl border transition-all duration-200 cursor-pointer select-none overflow-hidden outline-none",
              isOpen
                ? "bg-white border-[#FF4200]/40 shadow-[0_2px_12px_rgba(255,66,0,0.12)] ring-1 ring-[#FF4200]/25"
                : "bg-white border-slate-200/80 hover:border-[#FF4200]/40 hover:ring-1 hover:ring-[#FF4200]/25 hover:shadow-[0_2px_12px_rgba(255,66,0,0.08)] shadow-2xs active:border-[#FF4200]/50"
            )}
          >
            {/* Header / Click Trigger */}
            <div
              onClick={() => toggleFaq(idx)}
              className="p-4 sm:p-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={clsx(
                    "font-mono text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 transition-colors duration-200 tracking-wider",
                    isOpen
                      ? "bg-[#FF4200] text-white shadow-xs"
                      : "bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700"
                  )}
                >
                  Q.{String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={clsx(
                    "font-bold text-sm sm:text-base tracking-tight transition-colors duration-200",
                    isOpen ? "text-slate-950 font-extrabold" : "text-slate-800 group-hover:text-slate-950"
                  )}
                >
                  {faq.question}
                </span>
              </div>

              <div
                className={clsx(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200",
                  isOpen
                    ? "bg-orange-100/80 text-[#FF4200]"
                    : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600"
                )}
              >
                <ChevronDown
                  className={clsx(
                    "h-4 w-4 transition-transform duration-300 ease-out",
                    isOpen && "rotate-180 text-[#FF4200]"
                  )}
                />
              </div>
            </div>

            {/* 정밀 60FPS CSS Grid 높이 슬라이드 (닫혔을 때 0px 완벽 밀폐) */}
            <div
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                transition: "grid-template-rows 280ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <div style={{ minHeight: 0, overflow: "hidden" }}>
                <div className="px-4 sm:px-5 pb-4.5 pt-0">
                  {/* 이중 레이어 인셋 답변 패널 */}
                  <div className="p-4 sm:p-4.5 rounded-xl bg-slate-50/90 border border-slate-200/80 shadow-2xs">
                    <div className="flex items-start gap-3">
                      {/* 답변 A 배지 */}
                      <span className="font-mono text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-slate-200/90 text-slate-700 tracking-wider shrink-0 mt-0.5 select-none shadow-2xs">
                        A
                      </span>

                      {/* 본문 텍스트 (BLUF 구조: 첫 문장 볼드 강조 + 상세 설명) */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug tracking-tight">
                          {lead}
                        </p>
                        {rest && (
                          <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed tracking-tight mt-1.5">
                            {rest}
                          </p>
                        )}

                        {/* 신뢰 마이크로 칩스 바 */}
                        {trustTags.length > 0 && (
                          <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-1.5 sm:gap-2">
                            {trustTags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white border border-slate-200/90 text-slate-700 shadow-2xs"
                              >
                                <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                                <span>{tag}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

