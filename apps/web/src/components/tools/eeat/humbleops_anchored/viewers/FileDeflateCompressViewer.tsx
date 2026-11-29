import React from 'react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';
import { Archive, FolderArchive, ArrowDown } from 'lucide-react';

export const FileDeflateCompressViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] p-4 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 아카이브 마스터 배경 */}
      <SnapCutArchiveMotionBackground mode="deflate" />

      {/* 2. 전면 디플레이트 툴바 */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <Archive className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-bold text-white tracking-wide">
            DEFLATE LZMA ARCHIVER <span className="text-purple-400 font-normal">[LEVEL 9 MAX]</span>
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span>
          <span>SERVER ENGINE</span>
        </div>
      </div>

      {/* 3. 압축률 시뮬레이션 카드 */}
      <div className="relative z-10 my-auto rounded-xl border border-white/10 bg-black/50 p-3.5 backdrop-blur-md space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FolderArchive className="h-4 w-4 text-purple-400" />
            <span className="font-mono text-xs font-bold text-white">release_package_2026.zip</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
            -66.5% SHRINK
          </span>
        </div>

        {/* 바이트 용량 비교 게이지 */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px] text-white/60">
            <span>RAW: 24.5 MB</span>
            <span className="text-purple-300 font-bold">COMPRESSED: 8.2 MB</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[33.5%] rounded-full bg-linear-to-r from-purple-500 to-emerald-400 shadow-[0_0_12px_rgba(168,85,247,0.5)]"></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[9.5px] text-white/50 border-t border-white/10">
          <div>ALGORITHM: DEFLATE</div>
          <div className="text-center">FILES: 48 ITEMS</div>
          <div className="text-right text-purple-400">SPEED: 180 MB/s</div>
        </div>
      </div>

      {/* 4. 하단 텔레메트리 바 */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-white/50 font-mono text-[10px]">
        <span className="flex items-center gap-1.5">
          <ArrowDown className="h-3 w-3 text-purple-400" />
          <span>HTTPS ENCRYPTED // AUTO-DELETE ~1H</span>
        </span>
        <span className="text-purple-400 font-bold">0.14s EXPORTED</span>
      </div>
    </div>
  );
};
