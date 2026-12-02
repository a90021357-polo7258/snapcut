// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/RemovePagesViewers.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: 1:1 VISUAL PROOF FOR remove-pages
// Injected by: Antigravity Universal PDF Precision Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Trash2, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Download, 
  AlertTriangle, 
  Cpu, 
  Link2, 
  ShieldAlert,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { SnapCutPdfMotionBackground } from './SnapCutPdfMotionBackground';

/**
 * [STEP 01] RemovePagesDocumentScanViewer
 * - 텍스트: 원본 문서 페이지 스캔 & 빈 백지(Blank Page) 자동 감지.
 * - 시각화: 30페이지 계약서 스캔본(14.2 MB) 0.04s 스캔 및 공백률 99.8% 백지/파본 3장 AI 감지
 */
export const RemovePagesDocumentScanViewer: React.FC = () => {
  const samplePages = [
    { p: 1, type: 'valid', label: '계약서 표지', status: '정상 유효' },
    { p: 2, type: 'valid', label: '제1조 총칙', status: '정상 유효' },
    { p: 3, type: 'valid', label: '제2조 의무', status: '정상 유효' },
    { p: 4, type: 'blank', label: '빈 백지 (99.8%)', status: '삭제 추천' },
    { p: 5, type: 'valid', label: '제3조 대금', status: '정상 유효' },
    { p: 17, type: 'blank', label: '스캔 뒷면 공백', status: '삭제 추천' },
    { p: 21, type: 'valid', label: '특약 사항', status: '정상 유효' },
    { p: 22, type: 'corrupt', label: '기계 파본 오염', status: '삭제 추천' },
  ];

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="sandbox" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            BLANK & DEFECT DETECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          3 UNWANTED PAGES FLAGGED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-rose-400" />
              2026_계약서_스캔본_30Pages.pdf
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              AI SCAN COMPLETE
            </span>
          </div>

          {/* 8장 대표 그리드 */}
          <div className="grid grid-cols-4 gap-2 py-1">
            {samplePages.map((item, idx) => {
              const isBad = item.type !== 'valid';
              return (
                <motion.div
                  key={item.p}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.03 * idx, duration: 0.2 }}
                  className={`p-1.5 rounded-lg border flex flex-col items-center justify-between h-[64px] ${
                    isBad 
                      ? 'border-rose-500/60 bg-rose-500/20 shadow-md' 
                      : 'border-white/10 bg-white/5'
                  }`}
                >
                  <div className="w-full flex items-center justify-between">
                    <span className="font-mono text-[8px] font-bold text-slate-400">P.{item.p}</span>
                    <span className={`font-mono text-[7px] px-1 rounded font-semibold ${
                      isBad ? 'bg-rose-500/30 text-rose-300' : 'bg-white/10 text-emerald-300'
                    }`}>
                      {isBad ? 'DEFECT' : 'OK'}
                    </span>
                  </div>
                  
                  {isBad ? (
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                  ) : (
                    <div className="w-full space-y-0.5 px-0.5">
                      <div className="h-1 rounded bg-white/20 w-4/5" />
                      <div className="h-1 rounded bg-white/10 w-full" />
                    </div>
                  )}

                  <span className={`text-[8px] truncate w-full text-center ${
                    isBad ? 'text-rose-300 font-bold' : 'text-slate-300'
                  }`}>
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>불필요한 공백·오염 페이지 3장 식별 (P.4, 17, 22)</span>
            <span className="text-rose-400 font-bold">READY TO PURGE</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">총 페이지 수</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">30 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-rose-300">삭제 권고 페이지</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">3 PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">정제 후 페이지</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">27 PAGES</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] RemovePagesInteractiveShredViewer
 * - 텍스트: 파쇄기 애니메이션 & 삭제 대상 페이지 원클릭 토글.
 * - 시각화: [P.4 빈 백지], [P.17 뒷면 공백], [P.22 스캔 오염] 파쇄선 및 영구 삭제 토글
 */
export const RemovePagesInteractiveShredViewer: React.FC = () => {
  const [shredList, setShredList] = useState<number[]>([4, 17, 22]);

  const targetDefs = [
    { page: 4, name: '빈 백지 페이지 (공백률 99.8%)', reason: '불필요한 인쇄 낭비' },
    { page: 17, name: '양면 스캔 뒷면 백지', reason: '텍스트 부재 0글자' },
    { page: 22, name: '복사기 피더 잼 파본', reason: '사선 노이즈 오염' },
  ];

  const toggleShred = (p: number) => {
    setShredList(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="organize" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Trash2 className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE SHREDDER CONTROLLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {shredList.length} PAGES TO BE SHREDDED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Trash2 className="w-3.5 h-3.5 text-amber-400" />
              삭제 대상 파쇄선 락온 (클릭하여 제외/포함)
            </span>
            <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
              SHRED QUEUE
            </span>
          </div>

          {/* 파쇄 큐 리스트 */}
          <div className="space-y-1.5 py-1">
            {targetDefs.map((item) => {
              const isMarked = shredList.includes(item.page);
              return (
                <div
                  key={item.page}
                  onClick={() => toggleShred(item.page)}
                  className={`flex items-center justify-between p-2 rounded-xl border cursor-pointer transition-all ${
                    isMarked 
                      ? 'border-rose-500/50 bg-rose-500/15 shadow-md' 
                      : 'border-white/10 bg-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center border font-mono text-[10px] font-bold ${
                      isMarked ? 'bg-rose-500 text-white border-rose-400' : 'bg-white/10 text-slate-400 border-white/20'
                    }`}>
                      {isMarked ? <Trash2 className="w-3.5 h-3.5" /> : `P.${item.page}`}
                    </div>
                    <div>
                      <div className={`text-xs font-bold ${isMarked ? 'line-through text-rose-300' : 'text-white'}`}>
                        P.{item.page} - {item.name}
                      </div>
                      <span className="text-[9px] font-mono text-slate-400">{item.reason}</span>
                    </div>
                  </div>

                  <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded ${
                    isMarked ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-white/5 text-emerald-400'
                  }`}>
                    {isMarked ? 'SHRED' : 'KEEP'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>선택된 3개 페이지만 비가역 파쇄 실행</span>
            <span className="text-amber-400 font-bold">READY TO RECHAIN</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">파쇄 대상</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">{shredList.length} PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-amber-300">유효 페이지</div>
          <div className="text-xs font-black font-mono text-amber-400 mt-0.5">{30 - shredList.length} PAGES</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">삭제 무결성</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">CLEANED</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] RemovePagesPageRechainViewer
 * - 텍스트: 남은 유효 페이지 순서 자동 재결속 & 페이지 번호 연속성 복구.
 * - 시각화: 27개 유효 페이지가 자석처럼 결속되어 순차 재배열 (1-2-3-4...)
 */
export const RemovePagesPageRechainViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="seal" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <Link2 className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PAGE RECHAINING MATRIX
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          27 PAGES CONTINUOUS SNAP
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-cyan-400" />
              구멍 난 페이지 링크 자동 재결속
            </span>
            <span className="font-mono text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
              GAP HEALED
            </span>
          </div>

          {/* 자석 재결속 전후 비교 뷰 */}
          <div className="space-y-2 py-1">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">삭제 전 불연속 번호</span>
                <div className="text-xs font-mono font-bold text-slate-300 mt-0.5">
                  1, 2, 3, <span className="text-rose-400 line-through">4(삭제)</span>, 5 ... 16, <span className="text-rose-400 line-through">17(삭제)</span>, 18
                </div>
              </div>
              <span className="font-mono text-[9px] text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                GAPPED
              </span>
            </div>

            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-cyan-300">정제 후 연속 페이지 번호</span>
                <div className="text-xs font-mono font-bold text-white mt-0.5">
                  1, 2, 3, 4, 5, 6, 7 ... 27 (빈틈없는 1:1 순차 결속)
                </div>
              </div>
              <span className="font-mono text-[9px] text-cyan-300 bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30 font-bold">
                HEALED
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>목차(TOC) 하이퍼링크 오프셋 자동 일괄 보정</span>
            <span className="text-cyan-400 font-bold">TOC AUTO-SHIFT</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">결속 정합성</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">27/27 CONTINUOUS</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-cyan-300">오프셋 보정</div>
          <div className="text-xs font-black font-mono text-cyan-400 mt-0.5">AUTO REINDEXED</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">목차 링크</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">INTACT (0 BROKEN)</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] RemovePagesPurgeCompressViewer
 * - 텍스트: 삭제된 페이지 완전 바이너리 소거 & 개인정보 유출 방지.
 * - 시각화: 고스트 데이터 0% 영구 퍼지 (Forensic Clean) 및 -2.9 MB 압축
 */
export const RemovePagesPurgeCompressViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="compress" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FORENSIC PURGE & COMPRESS
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 font-mono text-[10px] font-black tracking-wide">
          GHOST DATA 0% WIPED
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-rose-500/30 bg-black/85 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-rose-400" />
              불필요한 xref 참조 스트림 정리
            </span>
            <span className="font-mono text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
              CLEAN XREF
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 py-1">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">정제 전 원본 (30p)</span>
                <div className="text-sm font-black font-mono text-slate-300 mt-1">14.20 MB</div>
              </div>
              <div className="text-[10px] text-rose-400/80 font-mono mt-2">
                미사용 백지 스트림<br />파본 객체 3벌 유지
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-rose-300">정제본 (27p)</span>
                  <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-rose-500/30 text-rose-300 font-mono">-20.4%</span>
                </div>
                <div className="text-sm font-black font-mono text-rose-400 mt-1">11.30 MB</div>
              </div>
              <div className="text-[10px] text-emerald-300 font-mono mt-2">
                포렌식 완전 파쇄<br />단일 xref 재구축 완료
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 border-t border-white/10 text-[10px] font-mono text-slate-400">
            <span>군사급 포렌식 완전 소거 (사후 데이터 복구 0% 불가)</span>
            <span className="text-rose-400 font-bold">MIL-SPEC WIPED</span>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">용량 절감</div>
          <div className="text-xs font-black font-mono text-rose-400 mt-0.5">-2.90 MB</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">잔류 데이터</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">0.00% GHOST</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보안 규격</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">DoD 5220.22-M</div>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] RemovePagesInstantExportViewer
 * - 텍스트: 정제된 클린 PDF 즉시 사출 & 다운로드.
 * - 시각화: 정제본_계약서_스캔_27Pages.pdf (11.3 MB) 즉각 사출
 */
export const RemovePagesInstantExportViewer: React.FC = () => {
  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutPdfMotionBackground mode="export" />

      {/* 상단 1줄 컴팩트 툴바 */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            PURGE & REFINE COMPLETE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CLEAN PDF READY TO DOWNLOAD
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex flex-col items-center justify-center shadow-inner">
                <FileText className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <span className="text-sm font-bold text-white tracking-tight">정제본_계약서_스캔_27Pages.pdf</span>
                <div className="text-[10px] font-mono text-emerald-300">27 Clean Pages · 11.30 MB · No Blanks</div>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              CLEAN PDF
            </span>
          </div>

          <div className="space-y-1.5 py-1">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                백지·파본 완전 제거 보증
              </span>
              <span className="font-mono font-bold text-emerald-400">3 PAGES REMOVED</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Link2 className="w-3.5 h-3.5 text-cyan-400" />
                페이지 연속성 결속
              </span>
              <span className="font-mono font-bold text-cyan-400">P.1 ~ P.27 INTACT</span>
            </div>
          </div>

          <div className="pt-2">
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Download className="w-4 h-4" />
              정제된 클린 PDF 다운로드
            </button>
          </div>
        </div>
      </div>

      {/* 하단 3대 실측 텔레메트리 캡슐 */}
      <div className="absolute bottom-3 inset-x-4 z-30 grid grid-cols-3 gap-2">
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-slate-400">정제 소요</div>
          <div className="text-xs font-black font-mono text-white mt-0.5">HTTPS · ~1H</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-emerald-300">보관 정책</div>
          <div className="text-xs font-black font-mono text-emerald-400 mt-0.5">~1시간 후 삭제</div>
        </div>
        <div className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 text-center shadow-lg">
          <div className="text-[9px] font-mono text-blue-300">보안성</div>
          <div className="text-xs font-black font-mono text-blue-400 mt-0.5">HTTPS · 1H DELETE</div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 🧱 ALIAS EXPORTS FOR RUNTIME RESILIENCE
// ============================================================================
export const RemovePagesExportViewer = RemovePagesInstantExportViewer;
export const RemovePagesScanViewer = RemovePagesDocumentScanViewer;
export const RemovePagesShredViewer = RemovePagesInteractiveShredViewer;
export const RemovePagesRechainViewer = RemovePagesPageRechainViewer;
export const RemovePagesPurgeViewer = RemovePagesPurgeCompressViewer;
