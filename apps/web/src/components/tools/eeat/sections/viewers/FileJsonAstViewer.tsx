import React from 'react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';
import { Braces, Terminal } from 'lucide-react';

export const FileJsonAstViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] p-4 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 아카이브 마스터 배경 */}
      <SnapCutArchiveMotionBackground mode="ast" />

      {/* 2. 전면 JSON AST 툴바 */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/20 text-sky-400 border border-sky-500/30">
            <Braces className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-bold text-white tracking-wide">
            JSON AST TREE <span className="text-sky-400 font-normal">[RFC 8259]</span>
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"></span>
          <span>STRICT TYPE-CAST</span>
        </div>
      </div>

      {/* 3. JSON 코드 에디터 뷰 */}
      <div className="relative z-10 flex-1 my-2 overflow-hidden rounded-xl border border-white/10 bg-black/50 p-3 font-mono text-[11px] leading-relaxed backdrop-blur-md">
        <div className="text-white/40">// Auto-Nested Dot-Notation Ast Structure</div>
        <div className="text-white">
          <span className="text-sky-400 font-bold">&#123;</span>
        </div>
        <div className="pl-4">
          <span className="text-emerald-400">"apiVersion"</span>: <span className="text-amber-300">"2026-v2"</span>,
        </div>
        <div className="pl-4">
          <span className="text-emerald-400">"httpsEncrypted"</span>: <span className="text-purple-400 font-bold">true</span>,
        </div>
        <div className="pl-4">
          <span className="text-emerald-400">"cluster"</span>: <span className="text-sky-400 font-bold">&#123;</span>
        </div>
        <div className="pl-8">
          <span className="text-emerald-400">"region"</span>: <span className="text-amber-300">"ap-northeast-2"</span>,
        </div>
        <div className="pl-8">
          <span className="text-emerald-400">"workers"</span>: <span className="text-rose-400 font-bold">4</span>,
        </div>
        <div className="pl-8">
          <span className="text-emerald-400">"throughputMbps"</span>: <span className="text-rose-400 font-bold">840.5</span>
        </div>
        <div className="pl-4">
          <span className="text-sky-400 font-bold">&#125;</span>,
        </div>
        <div className="pl-4">
          <span className="text-emerald-400">"checksumSha256"</span>: <span className="text-amber-300">"e3b0c44298fc1c149afb..."</span>
        </div>
        <div className="text-sky-400 font-bold">&#125;</div>
      </div>

      {/* 4. 하단 텔레메트리 바 */}
      <div className="relative z-10 flex items-center justify-between pt-1 text-white/50 font-mono text-[10px]">
        <span className="flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-sky-400" />
          <span>STRICT JSON AST // HTTPS AUTO-DELETE ~1H</span>
        </span>
        <span className="text-sky-400 font-bold">2.4 KB BUFFER</span>
      </div>
    </div>
  );
};
