// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/WebGpuSdkTerminalViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState, useEffect, useMemo } from 'react';

interface CodeToken {
  text: string;
  color: string;
}

interface CodeLine {
  indent?: number;
  tokens: CodeToken[];
}

const CODE_LINES: CodeLine[] = [
  {
    tokens: [
      { text: 'const ', color: 'text-purple-400 font-bold' },
      { text: 'API_BASE ', color: 'text-white/90' },
      { text: '= ', color: 'text-purple-400 font-bold' },
      { text: "'/api/v1/tools/image/remove-background';", color: 'text-green-300' }
    ]
  },
  {
    tokens: [
      { text: '// HTTPS 암호화 전송 및 약 1시간 후 자동 삭제 파이프라인', color: 'text-white/35 italic' }
    ]
  },
  {
    tokens: [
      { text: 'const ', color: 'text-blue-400 font-bold' },
      { text: 'engine = ', color: 'text-white/90' },
      { text: 'await ', color: 'text-purple-400 font-bold' },
      { text: 'SnapCutPipeline.', color: 'text-white/90' },
      { text: 'init', color: 'text-yellow-300 font-semibold' },
      { text: '({', color: 'text-white/90' }
    ]
  },
  {
    indent: 2,
    tokens: [
      { text: 'device: ', color: 'text-white/70' },
      { text: "'hybrid-ai-v2',", color: 'text-green-300' }
    ]
  },
  {
    indent: 2,
    tokens: [
      { text: 'networkPolicy: ', color: 'text-white/70' },
      { text: "'auto-cleanup-mode',", color: 'text-[#FF4000] font-bold' },
      { text: ' // HTTPS · ~1h TTL', color: 'text-white/30 text-[9px]' }
    ]
  },
  {
    indent: 2,
    tokens: [
      { text: 'precision: ', color: 'text-white/70' },
      { text: "'fp16',", color: 'text-green-300' }
    ]
  },
  {
    indent: 2,
    tokens: [
      { text: 'fallback: ', color: 'text-white/70' },
      { text: "'on-premise-cluster'", color: 'text-green-300' }
    ]
  },
  {
    tokens: [
      { text: '});', color: 'text-white/90' }
    ]
  },
  {
    tokens: [
      { text: '// 미공개 제품 및 임원 서명 안전 누끼 추출', color: 'text-white/35 italic' }
    ]
  },
  {
    tokens: [
      { text: 'const ', color: 'text-blue-400 font-bold' },
      { text: 'result = ', color: 'text-white/90' },
      { text: 'await ', color: 'text-purple-400 font-bold' },
      { text: 'engine.', color: 'text-white/90' },
      { text: 'cutout', color: 'text-yellow-300 font-semibold' },
      { text: '(confidentialAsset);', color: 'text-white/90' }
    ]
  },
  {
    tokens: [
      { text: 'console.', color: 'text-white/90' },
      { text: 'log', color: 'text-yellow-300' },
      { text: '(result.metrics);', color: 'text-white/90' }
    ]
  },
  {
    tokens: [
      { text: "// { protocol: 'HTTPS', autoDelete: '~1h', status: 'READY' }", color: 'text-white/40' }
    ]
  }
];

const FULL_PLAIN_CODE = CODE_LINES.map(line => 
  (line.indent ? ' '.repeat(line.indent) : '') + line.tokens.map(t => t.text).join('')
).join('\n');

/**
 * WebGpuSdkTerminalViewer
 * [구간 4] 엔터프라이즈 WebGPU SDK 인터랙티브 뷰어
 * - 대량 배치 큐와 동일한 라이브 시뮬레이션 방식: 실제 타이핑하듯 한 글자씩 써내려가는 타자기 효과
 * - 스크롤바 100% 제거 & 깜빡이는 오렌지 커서
 * - 다크 글래스 Mac 스타일 코드 터미널 & 사내망 보안 격리 보안 감사 로그
 */
export const WebGpuSdkTerminalViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'code' | 'audit'>('code');
  const [copied, setCopied] = useState<boolean>(false);
  const [charCount, setCharCount] = useState<number>(0);
  const [logIndex, setLogIndex] = useState<number>(3);

  // 총 글자 수 계산
  const totalChars = useMemo(() => {
    return CODE_LINES.reduce((acc, line) => {
      const lineLen = (line.indent || 0) + line.tokens.reduce((tAcc, tok) => tAcc + tok.text.length, 0);
      return acc + lineLen + 1; // +1 for newline
    }, 0);
  }, []);

  // 실제 타자기처럼 한 글자씩 써내려가는 타이핑 애니메이션 루프
  useEffect(() => {
    if (activeTab !== 'code') return;

    let timer: NodeJS.Timeout;
    let isMounted = true;

    const startTyping = () => {
      setCharCount(0);
      let current = 0;

      const step = () => {
        if (!isMounted) return;
        // 타이핑 속도: 타자기 리듬 (한 번에 1~2자씩 빠르게)
        current += Math.random() > 0.3 ? 2 : 1;
        if (current >= totalChars) {
          setCharCount(totalChars);
          // 다 써진 후 3.5초간 완성 상태 유지 후 리플레이
          timer = setTimeout(() => {
            if (isMounted) startTyping();
          }, 3500);
        } else {
          setCharCount(current);
          timer = setTimeout(step, 24);
        }
      };

      timer = setTimeout(step, 400);
    };

    startTyping();

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [activeTab, totalChars]);

  const LOG_ENTRIES = [
    { time: '14:02:01.102', tag: 'INIT', text: 'Hybrid AI Pipeline v2.4 initialized. Ready for inference.', color: 'text-white/70' },
    { time: '14:02:01.144', tag: 'SECURITY', text: 'HTTPS Encrypted Transfer Active: Auto-delete scheduled (~1h).', color: 'text-green-400' },
    { time: '14:02:01.188', tag: 'PIPELINE', text: '4K UltraHD (3840x2160) media stream queued for server processing.', color: 'text-[#FF4000]' },
    { time: '14:02:01.204', tag: 'RETENTION', text: 'Temporary workspace allocated. Auto-delete scheduled (~1h).', color: 'text-sky-400' },
    { time: '14:02:01.250', tag: 'STATUS', text: 'Encrypted HTTPS delivery ready. No permanent file storage.', color: 'text-amber-300' }
  ];

  // 로그 탭 스트리밍
  useEffect(() => {
    if (activeTab === 'audit') {
      const interval = setInterval(() => {
        setLogIndex(prev => (prev < LOG_ENTRIES.length ? prev + 1 : 1));
      }, 1400);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText?.(FULL_PLAIN_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 현재 charCount까지 타이핑된 라인 렌더링
  let remainingChars = charCount;

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#0c0d10] p-4 pb-18 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. Mac 스타일 윈도우 타이틀바 & 탭 컨트롤 */}
      <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
        <div className="flex items-center gap-2">
          {/* macOS 윈도우 점 */}
          <div className="flex items-center gap-1.5 mr-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-black/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-black/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-black/20" />
          </div>

          {/* 탭 버튼 */}
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/40 border border-white/10">
            <button
              onClick={() => setActiveTab('code')}
              className={`px-2.5 py-1 rounded-md text-[9px] font-mono font-bold transition-all ${
                activeTab === 'code' ? 'bg-[#FF4000] text-white shadow-sm' : 'text-white/50 hover:text-white'
              }`}
            >
              SDK-INTEGRATION.TS
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`px-2.5 py-1 rounded-md text-[9px] font-mono font-bold transition-all ${
                activeTab === 'audit' ? 'bg-[#FF4000] text-white shadow-sm' : 'text-white/50 hover:text-white'
              }`}
            >
              SECURITY-AUDIT.LOG
            </button>
          </div>
        </div>

        {/* 우측 코드 복사 / 상태 버튼 */}
        {activeTab === 'code' ? (
          <button
            onClick={handleCopy}
            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-mono text-[9px] font-bold transition-all flex items-center gap-1"
          >
            {copied ? (
              <>
                <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>COPY CODE</span>
              </>
            )}
          </button>
        ) : (
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono text-[9px] font-bold text-green-400">ISOLATION ACTIVE</span>
          </div>
        )}
      </div>

      {/* 2. 메인 터미널 뷰어 (스크롤바 완전 제거 & 컴팩트 레이아웃) */}
      <div className="flex-1 my-2 p-3 rounded-xl bg-[#08090b] border border-white/5 font-mono text-[10px] overflow-hidden relative flex flex-col justify-center">
        {activeTab === 'code' ? (
          /* 실제 타이핑되듯 한 글자씩 써내려가는 TypeScript SDK 코드 뷰어 */
          <div className="leading-[1.48] text-white/80 space-y-0.5 select-text overflow-hidden">
            {CODE_LINES.map((line, lineIdx) => {
              if (remainingChars <= 0) return null;

              const indentSpaces = line.indent || 0;
              let lineIndent = '';
              if (remainingChars > 0 && indentSpaces > 0) {
                const takeIndent = Math.min(indentSpaces, remainingChars);
                lineIndent = '\u00A0'.repeat(takeIndent * 2);
                remainingChars -= takeIndent;
              }

              let lineIsActive = false;

              return (
                <div key={lineIdx} className="flex items-baseline whitespace-pre">
                  {lineIndent && <span>{lineIndent}</span>}
                  {line.tokens.map((token, tokIdx) => {
                    if (remainingChars <= 0) return null;
                    const tokenLen = token.text.length;
                    const take = Math.min(tokenLen, remainingChars);
                    const rendered = token.text.slice(0, take);
                    remainingChars -= take;

                    if (take < tokenLen || remainingChars === 0) {
                      lineIsActive = true;
                    }

                    return (
                      <span key={tokIdx} className={token.color}>
                        {rendered}
                      </span>
                    );
                  })}
                  {/* 현재 타이핑 중인 줄 끝에 깜빡이는 오렌지 커서 */}
                  {lineIsActive && (
                    <span className="w-1.5 h-3 bg-[#FF4000] inline-block animate-pulse ml-0.5 align-middle shadow-[0_0_8px_#FF4000]" />
                  )}
                </div>
              );
            })}
            {/* 타이핑 완료 시 마지막 깜빡이는 커서 */}
            {charCount >= totalChars && (
              <span className="w-1.5 h-3 bg-[#FF4000] inline-block animate-pulse ml-0.5 align-middle shadow-[0_0_8px_#FF4000]" />
            )}
          </div>
        ) : (
          /* 실시간 보안 관제 로그 스트림 */
          <div className="space-y-1.5 select-text overflow-hidden">
            {LOG_ENTRIES.slice(0, logIndex).map((log, i) => (
              <div key={i} className="flex items-start gap-2 leading-tight">
                <span className="text-white/30 text-[8.5px] flex-shrink-0">{log.time}</span>
                <span className="px-1 py-0.2 rounded bg-white/10 text-[8px] font-bold text-white/70 flex-shrink-0">
                  [{log.tag}]
                </span>
                <span className={`text-[9.5px] ${log.color}`}>
                  {log.text}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-1 text-[#FF4000] animate-pulse">
              <span className="text-[9px]">▶</span>
              <span className="w-1.5 h-3 bg-[#FF4000] inline-block" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WebGpuSdkTerminalViewer;
