import React, { useState } from 'react';
import { SnapCutArchiveMotionBackground } from './SnapCutArchiveMotionBackground';
import { Layers, Scissors, Download } from 'lucide-react';

export const FileChunkSlicerViewer: React.FC = () => {
  const [chunkSize, setChunkSize] = useState<number>(25000);

  const chunks = [
    { id: 'part_01.csv', range: 'Rows 1 ~ 25,000', size: '12.1 MB', status: 'READY' },
    { id: 'part_02.csv', range: 'Rows 25,001 ~ 50,000', size: '12.1 MB', status: 'READY' },
    { id: 'part_03.csv', range: 'Rows 50,001 ~ 75,000', size: '12.2 MB', status: 'READY' },
    { id: 'part_04.csv', range: 'Rows 75,001 ~ 100,000', size: '12.1 MB', status: 'READY' },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#06080d] p-4 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 스위스 인더스트리얼 미니멀리즘 아카이브 마스터 배경 */}
      <SnapCutArchiveMotionBackground mode="chunk" />

      {/* 2. 전면 청크 슬라이서 툴바 */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Scissors className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-xs font-bold text-white tracking-wide">
            BIG DATA CHUNK SLICER <span className="text-amber-400 font-normal">[100,000 ROWS]</span>
          </span>
        </div>
        <div className="flex items-center gap-1 bg-black/40 p-0.5 rounded-lg border border-white/10">
          {[10000, 25000, 50000].map((size) => (
            <button
              key={size}
              onClick={() => setChunkSize(size)}
              className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold transition-all ${
                chunkSize === size
                  ? 'bg-amber-500 text-black shadow-xs'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {size.toLocaleString()} ROWS
            </button>
          ))}
        </div>
      </div>

      {/* 3. 청크 분할 시각 덱 */}
      <div className="relative z-10 grid grid-cols-2 gap-2 my-auto py-1">
        {chunks.map((c) => (
          <div
            key={c.id}
            className="rounded-xl border border-white/10 bg-black/40 p-2.5 backdrop-blur-md flex items-center justify-between hover:border-amber-400/40 transition-colors"
          >
            <div>
              <div className="font-mono text-[11px] font-bold text-white flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                {c.id}
              </div>
              <div className="font-mono text-[9.5px] text-white/50">{c.range}</div>
              <div className="font-mono text-[9px] text-amber-400/90 mt-0.5">{c.size} · HEADER COPIED</div>
            </div>
            <button className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-white/80 hover:bg-amber-500 hover:text-black transition-all">
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* 4. 하단 텔레메트리 바 */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-white/50 font-mono text-[10px]">
        <span className="flex items-center gap-1.5">
          <Layers className="h-3 w-3 text-amber-400" />
          <span>CHUNKED STREAM PIPELINE</span>
        </span>
        <span className="text-amber-400 font-bold">48.5 MB SPLIT</span>
      </div>
    </div>
  );
};
