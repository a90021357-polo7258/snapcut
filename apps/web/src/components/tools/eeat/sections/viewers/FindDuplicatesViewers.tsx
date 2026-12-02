// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/FindDuplicatesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR find-duplicates
// Injected by: Antigravity 64-bit pHash Perceptual Image Deduplication Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Copy, 
  FolderSearch, 
  Binary, 
  GitFork, 
  SplitSquareVertical, 
  Trash2, 
  CheckCircle2, 
  ShieldCheck, 
  FileCheck, 
  Sparkles,
  Zap,
  ArrowRight,
  HardDrive
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_IMG_ORIGINAL = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80';

/**
 * [STEP 01] DuplicatesBatchLoadViewer
 * - 텍스트: 수백 장의 이미지 일괄 인메모리 인덱싱
 * - 시각화: 12장 인메모리 썸네일 그리드 스캔 & 124 Files Indexed / 1.42 GB In-Memory 로딩 뷰
 */
export const DuplicatesBatchLoadViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BATCH MEMORY INDEXER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          124 ASSETS MOUNTED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 다중 썸네일 매트릭스 인덱싱 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 폴더 메타 정보 바 */}
          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-900/90 border border-white/10">
            <div className="flex items-center gap-2">
              <FolderSearch className="w-4 h-4 text-cyan-400" />
              <span className="font-mono text-xs text-white font-bold tracking-tight">/Photos/2026_Product_Catalog/</span>
            </div>
            <span className="font-mono text-[9px] text-cyan-300 font-bold bg-cyan-500/20 px-2 py-0.5 rounded-full">
              HTTPS · SERVER ENGINE
            </span>
          </div>

          {/* 인메모리 썸네일 스트림 그리드 (8개 카드) */}
          <div className="grid grid-cols-4 gap-2 my-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="relative aspect-square rounded-lg overflow-hidden border border-white/15 bg-slate-900 group/thumb"
              >
                <img
                  src={SAMPLE_IMG_ORIGINAL}
                  alt="Thumb"
                  className="w-full h-full object-cover brightness-90 group-hover/thumb:scale-105 transition-transform"
                />
                <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/70 font-mono text-[7px] text-white/90">
                  #{item}
                </div>
                {item <= 3 && (
                  <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-cyan-400 ring-2 ring-black" />
                )}
              </motion.div>
            ))}
          </div>

          {/* 인덱싱 진행률 바 */}
          <div className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[9px] text-slate-300">
              <span className="flex items-center gap-1.5">
                <HardDrive className="w-3 h-3 text-cyan-400" />
                <span>124/124 Files Analyzed · 1.42 GB Processed</span>
              </span>
              <span className="text-cyan-400 font-bold">100% COMPLETE</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">INDEX SPEED</span>
          <span className="font-mono text-xs font-bold text-white">500 IMG/SEC</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SERVER UPLOAD</span>
          <span className="font-mono text-xs font-bold text-cyan-400">NO PERMANENT STORAGE</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">FORMAT SUPPORT</span>
          <span className="font-mono text-xs font-bold text-white">JPG / PNG / WEBP</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] DuplicatesPhashGenViewer
 * - 텍스트: 이산 코사인 변환(DCT) 기반 지각적 해시 계산
 * - 시각화: 8x8 저주파 DCT 매트릭스 도트 그리드 & 64비트 정수 시각 지문 연산
 */
export const DuplicatesPhashGenViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            2D-DCT PHASH GENERATOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide">
          64-BIT FINGERPRINT
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 8x8 저주파 도트 매트릭스 & 64-bit Hash */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="grid grid-cols-2 gap-3 h-full items-center">
            {/* 좌측: 원본 사진 ➔ 32x32 DCT 저주파 분해 */}
            <div className="flex flex-col items-center justify-center h-full p-2 rounded-xl bg-slate-950/80 border border-white/10 relative">
              <div className="relative w-28 h-24 rounded-lg overflow-hidden border border-indigo-400/30">
                <img
                  src={SAMPLE_IMG_ORIGINAL}
                  alt="Asset"
                  className="w-full h-full object-cover filter contrast-125 brightness-90"
                />
                {/* 8x8 스캔 오버레이 그리드 */}
                <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 border border-indigo-500/40 opacity-70">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className={`border-[0.5px] border-indigo-500/30 ${
                        i % 5 === 0 ? 'bg-indigo-500/30' : i % 3 === 0 ? 'bg-cyan-500/20' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
              <span className="mt-1 font-mono text-[8px] text-indigo-300 font-bold">
                8×8 LOW-FREQ DCT MATRIX
              </span>
            </div>

            {/* 우측: 64-bit 바이너리 해시 스트림 */}
            <div className="flex flex-col justify-between h-full p-2.5 rounded-xl bg-slate-900/90 border border-white/10 font-mono">
              <div className="flex items-center justify-between text-[9px] text-slate-300 border-b border-white/10 pb-1">
                <span className="flex items-center gap-1 text-indigo-300 font-bold">
                  <Binary className="w-3 h-3" />
                  <span>pHash Vector</span>
                </span>
                <span className="text-[8px] text-emerald-400">HASH: 64-BIT</span>
              </div>

              {/* 64비트 바이너리 덤프 (4줄) */}
              <div className="py-1 text-[8px] leading-relaxed text-indigo-200/90 space-y-0.5 bg-black/40 p-1.5 rounded-lg border border-indigo-500/20">
                <div>10110010 11010001</div>
                <div>00101110 01101100</div>
                <div>11000101 10100111</div>
                <div>01011001 11100010</div>
              </div>

              {/* 16진수 체크섬 라벨 */}
              <div className="pt-1 border-t border-white/10 flex items-center justify-between text-[9px]">
                <span className="text-slate-400">HEX DIGEST:</span>
                <span className="text-indigo-400 font-black">0xB2D12E6CC5A759E2</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ALGORITHM</span>
          <span className="font-mono text-xs font-bold text-white">DCT 2D TRANSFORM</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SCALE ROBUSTNESS</span>
          <span className="font-mono text-xs font-bold text-indigo-400">HASH INVARIANT</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">COLLISION RATE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">&lt; 0.0001% (SAFE)</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] DuplicatesClusterMatrixViewer
 * - 텍스트: 해밍 거리(Hamming Distance) 매트릭스 군집화
 * - 시각화: 군집 A(유사도 99.4% 중복 3장), 군집 B(유사도 96.2% 연사 2장) 군집 카드
 */
export const DuplicatesClusterMatrixViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            HAMMING DISTANCE CLUSTERING
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          2 CLUSTERS FOUND
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 군집 매칭 카드 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          {/* 군집 1: 완전 동일 중복 (유사도 99.4%) */}
          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-amber-500/40 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/20">
                <img src={SAMPLE_IMG_ORIGINAL} alt="C1" className="w-full h-full object-cover" />
                <span className="absolute bottom-0 inset-x-0 bg-red-600/90 text-center font-mono text-[6px] text-white font-bold">
                  3 COPIES
                </span>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.2 rounded bg-amber-500/30 text-amber-300 font-mono text-[8px] font-bold">
                    CLUSTER #01
                  </span>
                  <span className="text-[10px] text-white font-bold">완전 중복 사본 그룹</span>
                </div>
                <div className="font-mono text-[8px] text-slate-300">
                  해밍 거리: <span className="text-amber-400 font-bold">1 Bit (99.4% 일치)</span>
                </div>
                <div className="font-mono text-[7px] text-slate-400">
                  4032×3024 (8.4MB) vs 1920×1440 (1.2MB)
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2 py-1 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30 font-mono text-[9px] font-bold">
                -9.6 MB 절감
              </span>
            </div>
          </div>

          {/* 군집 2: 유사 연사 컷 (유사도 96.2%) */}
          <div className="p-2.5 rounded-xl bg-slate-950/90 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/20">
                <img src={SAMPLE_IMG_ORIGINAL} alt="C2" className="w-full h-full object-cover filter brightness-95" />
                <span className="absolute bottom-0 inset-x-0 bg-blue-600/90 text-center font-mono text-[6px] text-white font-bold">
                  2 BURST
                </span>
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.2 rounded bg-blue-500/30 text-blue-300 font-mono text-[8px] font-bold">
                    CLUSTER #02
                  </span>
                  <span className="text-[10px] text-white font-bold">비슷한 구도 연사 컷</span>
                </div>
                <div className="font-mono text-[8px] text-slate-300">
                  해밍 거리: <span className="text-blue-400 font-bold">3 Bits (96.2% 유사)</span>
                </div>
                <div className="font-mono text-[7px] text-slate-400">
                  동일 피사체 미세 각도 차이 (0.2s 연속 촬영)
                </div>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2 py-1 rounded-lg bg-slate-800 text-slate-300 font-mono text-[9px] font-bold">
                검토 권장
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">HAMMING THRESHOLD</span>
          <span className="font-mono text-xs font-bold text-white">&le; 4 BITS (CUSTOM)</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">CLUSTER ACCURACY</span>
          <span className="font-mono text-xs font-bold text-amber-400">99.8% PRECISION</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">DUPLICATE COPIES</span>
          <span className="font-mono text-xs font-bold text-white">5 ASSETS DETECTED</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] DuplicatesSideBySideViewer
 * - 텍스트: 고화질 듀얼 뷰어 및 해상도·용량 비교
 * - 시각화: 원본 유지(KEEP: 4032x3024 8.4MB) vs 삭제 사본(DELETE: 1920x1440 1.2MB) 나란히 비교
 */
export const DuplicatesSideBySideViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            SIDE-BY-SIDE RESOLUTION INSPECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          BEST SHOT RECOMMENDED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 듀얼 비교 뷰 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex items-center justify-between backdrop-blur-md gap-2">
          
          {/* 좌측: 원본 최고 화질 (유지 권장) */}
          <div className="flex-1 h-full rounded-xl overflow-hidden border-2 border-emerald-500/60 bg-slate-900 flex flex-col relative group/left">
            <div className="relative flex-1 overflow-hidden">
              <img src={SAMPLE_IMG_ORIGINAL} alt="Best" className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-emerald-500 text-black font-mono text-[8px] font-black">
                KEEP (최고화질)
              </div>
            </div>
            <div className="p-2 bg-slate-950 font-mono text-[8px] space-y-0.5">
              <div className="text-white font-bold truncate">IMG_2026_Master.jpg</div>
              <div className="flex justify-between text-slate-400">
                <span>해상도: 4032×3024</span>
                <span className="text-emerald-400 font-bold">8.4 MB</span>
              </div>
            </div>
          </div>

          {/* 중앙 화살표 구분자 */}
          <div className="flex flex-col items-center gap-1 font-mono text-[7px] text-slate-500">
            <span className="w-px h-10 bg-white/20" />
            <span className="px-1 py-0.5 rounded bg-white/10 text-white font-bold">VS</span>
            <span className="w-px h-10 bg-white/20" />
          </div>

          {/* 우측: 중복 저화질 사본 (삭제 권장) */}
          <div className="flex-1 h-full rounded-xl overflow-hidden border border-red-500/40 bg-slate-900 flex flex-col relative group/right opacity-85">
            <div className="relative flex-1 overflow-hidden">
              <img src={SAMPLE_IMG_ORIGINAL} alt="Dup" className="w-full h-full object-cover filter brightness-90" />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-red-500/80 text-white font-mono text-[8px] font-bold">
                DELETE (사본)
              </div>
            </div>
            <div className="p-2 bg-slate-950 font-mono text-[8px] space-y-0.5">
              <div className="text-slate-300 font-bold truncate">IMG_2026_Copy_thumb.jpg</div>
              <div className="flex justify-between text-slate-400">
                <span>해상도: 1920×1440</span>
                <span className="text-red-400 font-bold">1.2 MB</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">AUTO-PICK CRITERIA</span>
          <span className="font-mono text-xs font-bold text-white">MAX RESOLUTION</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SPACE SAVINGS</span>
          <span className="font-mono text-xs font-bold text-emerald-400">428.6 MB FREED</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SAFETY SHIELD</span>
          <span className="font-mono text-xs font-bold text-white">RECYCLE BIN ONLY</span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] DuplicatesCleanupExportViewer
 * - 텍스트: 선별된 중복 파일 정리 목록 내보내기
 * - 시각화: 38개 중복 파일 선별 완료 & 428.6 MB 확보 완료 리포트 및 정리 실행 버튼
 */
export const DuplicatesCleanupExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="alpha" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CLEANUP AUDIT COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          MATCH CHECKED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더: 완료 보고 및 원클릭 사출 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/40 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          {/* 완료 인포 헤더 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>중복 이미지 38개 선별 완료</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[8px] font-bold">
                  SAFE DEDUPE
                </span>
              </div>
              <p className="font-mono text-[9px] text-slate-400">
                디스크 여유 공간: <span className="text-emerald-400 font-bold">428.6 MB 확보 예정</span>
              </p>
            </div>
          </div>

          {/* 선별 요약 배지 그리드 */}
          <div className="grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-900/80 border border-white/10 font-mono text-[8px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>원본 보존 파일:</span>
              <span className="text-white font-bold">86개 (Keep)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>삭제 권장 사본:</span>
              <span className="text-red-400 font-bold">38개 (Trash)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>해밍 오차 한계:</span>
              <span className="text-cyan-400 font-bold">&le; 2 Bits (Exact)</span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>복구 가능 여부:</span>
              <span className="text-emerald-400 font-bold">휴지통 안전 이동</span>
            </div>
          </div>

          {/* 사출 조작 버튼군 */}
          <div className="flex items-center gap-2">
            <button className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-emerald-500/20">
              <Trash2 className="w-3.5 h-3.5" />
              <span>중복 38개 일괄 정리</span>
            </button>
            <button className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-[10px] font-bold border border-white/10 flex items-center gap-1 transition-colors">
              <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>JSON 리포트</span>
            </button>
          </div>

        </div>
      </div>

      {/* 하단 3-Deck 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 left-4 right-4 z-30 grid grid-cols-3 gap-2">
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">SAVED DISK SPACE</span>
          <span className="font-mono text-xs font-bold text-emerald-400">+428.6 MB</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">BACKUP ARCHIVE</span>
          <span className="font-mono text-xs font-bold text-white">ZIP ISOLATION</span>
        </div>
        <div className="px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex flex-col">
          <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">ORIGINAL QUALITY</span>
          <span className="font-mono text-xs font-bold text-cyan-400">ORIGINALS PRESERVED</span>
        </div>
      </div>
    </div>
  );
};
