// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/BatchQueueSimulationViewer.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useState, useEffect } from 'react';

interface BatchItem {
  id: number;
  name: string;
  size: string;
  progress: number;
  status: 'pending' | 'processing' | 'completed';
  latency: string;
  thumb: string;
  workerId: number;
}

const INITIAL_ITEMS: BatchItem[] = [
  { id: 1, name: 'sneaker_product_white.jpg', size: '3.4 MB', progress: 0, status: 'pending', latency: 'Queued', thumb: '/assets/showcase/sneaker_product_after.png', workerId: 1 },
  { id: 2, name: 'model_hair_portrait.jpg', size: '4.8 MB', progress: 0, status: 'pending', latency: 'Queued', thumb: '/assets/showcase/hair_model_after.png', workerId: 2 },
  { id: 3, name: 'fluffy_pet_pomeranian.jpg', size: '2.9 MB', progress: 0, status: 'pending', latency: 'Queued', thumb: '/assets/showcase/pet_fluffy_after.png', workerId: 3 },
  { id: 4, name: 'perfume_glass_luxury.jpg', size: '3.1 MB', progress: 0, status: 'pending', latency: 'Queued', thumb: '/assets/showcase/sneaker_product_after.png', workerId: 4 },
  { id: 5, name: 'official_stamp_contract.pdf', size: '1.2 MB', progress: 0, status: 'pending', latency: 'Queued', thumb: '/assets/showcase/portrait_after.png', workerId: 1 },
  { id: 6, name: 'vintage_leather_bag.jpg', size: '4.2 MB', progress: 0, status: 'pending', latency: 'Queued', thumb: '/assets/showcase/model_cutout_test.png', workerId: 2 }
];

/**
 * BatchQueueSimulationViewer
 * [구간 3] 대량배치 자동화 인터랙티브 뷰어
 * - 브라우저 온디바이스 4개 WebGPU 워커 스레드의 실시간 병렬 누끼 처리 시뮬레이션
 * - 6개 상품 리스트 적재 ➔ 실시간 프로그레스 바 ➔ 6/6 완료 및 일괄 ZIP 압축 다운로드
 * - 원본 미보관 안전 처리, 기기 분산 처리 텔레메트리 HUD
 */
export const BatchQueueSimulationViewer: React.FC = () => {
  const [items, setItems] = useState<BatchItem[]>(INITIAL_ITEMS);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [downloadTriggered, setDownloadTriggered] = useState<boolean>(false);

  // 시뮬레이션 루프
  const runSimulation = () => {
    setIsDone(false);
    setDownloadTriggered(false);
    setItems(INITIAL_ITEMS.map(it => ({ ...it, progress: 0, status: 'pending' })));

    // 각 아이템별 시차를 두고 병렬 진행
    INITIAL_ITEMS.forEach((item, idx) => {
      const startDelay = idx * 180;
      setTimeout(() => {
        setItems(prev => prev.map(it => it.id === item.id ? { ...it, status: 'processing' } : it));
        
        let p = 0;
        const interval = setInterval(() => {
          p += Math.floor(Math.random() * 25) + 15;
          if (p >= 100) {
            p = 100;
            clearInterval(interval);
            setItems(prev => prev.map(it => it.id === item.id ? { ...it, progress: 100, status: 'completed' } : it));
            
            if (idx === INITIAL_ITEMS.length - 1) {
              setTimeout(() => setIsDone(true), 400);
            }
          } else {
            setItems(prev => prev.map(it => it.id === item.id ? { ...it, progress: p } : it));
          }
        }, 80);
      }, startDelay);
    });
  };

  useEffect(() => {
    runSimulation();
    // 12초마다 자동 리플레이 (사용자가 조작 안 할 때)
    const autoReplay = setInterval(runSimulation, 12000);
    return () => clearInterval(autoReplay);
  }, []);

  const completedCount = items.filter(i => i.status === 'completed').length;
  const overallProgress = Math.round((completedCount / items.length) * 100);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadTriggered(true);
    setTimeout(() => setDownloadTriggered(false), 2500);
  };

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#0c0d10] p-4 pb-18 flex flex-col justify-between"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      {/* 1. 상단 배치 파이프라인 헤더 HUD */}
      <div className="flex items-center justify-between px-2 pt-1 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF4000] animate-pulse" />
          <span className="font-mono text-[11px] font-extrabold text-white tracking-wider">
            BATCH ENGINE <span className="text-[#FF4000] font-normal">[4 THREADS]</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-white/60">
            {completedCount}/{items.length} COMPLETED ({overallProgress}%)
          </span>
          <button
            onClick={runSimulation}
            className="p-1 rounded bg-white/10 hover:bg-white/20 text-white/80 transition-colors"
            title="큐 다시 실행"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>

      {/* 2. 대량 적재 리스트 그리드 (2열 x 3행) */}
      <div className="grid grid-cols-2 gap-2 my-auto py-1">
        {items.map((item) => {
          const isItemDone = item.status === 'completed';
          return (
            <div
              key={item.id}
              className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center gap-2.5 ${
                isItemDone 
                  ? 'bg-[#14171d] border-[#FF4000]/30 shadow-[0_4px_12px_rgba(0,0,0,0.3)]' 
                  : 'bg-[#101216] border-white/5 opacity-80'
              }`}
            >
              {/* 썸네일 & 체커보드 투명 미리보기 */}
              <div 
                className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 relative border border-white/10 flex items-center justify-center"
                style={{
                  backgroundImage: isItemDone ? `
                    linear-gradient(45deg, #1f232b 25%, transparent 25%), 
                    linear-gradient(-45deg, #1f232b 25%, transparent 25%), 
                    linear-gradient(45deg, transparent 75%, #1f232b 75%), 
                    linear-gradient(-45deg, transparent 75%, #1f232b 75%)
                  ` : undefined,
                  backgroundSize: '8px 8px',
                  backgroundColor: '#16191f'
                }}
              >
                <img
                  src={item.thumb}
                  alt={item.name}
                  className={`w-full h-full object-contain transition-opacity duration-300 ${
                    isItemDone ? 'opacity-100' : 'opacity-30 blur-[1px]'
                  }`}
                />
                {!isItemDone && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <span className="font-mono text-[8px] font-bold text-white/70">{item.progress}%</span>
                  </div>
                )}
              </div>

              {/* 파일 메타데이터 및 프로그레스 바 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <p className="text-[10px] font-mono font-medium text-white/90 truncate">
                    {item.name}
                  </p>
                  <span className="text-[8px] font-mono text-[#FF4000] flex-shrink-0">
                    {isItemDone ? item.latency : `T${item.workerId}`}
                  </span>
                </div>

                {/* 미니 프로그레스 바 */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mt-1.5 relative">
                  <div
                    className={`h-full transition-all duration-150 rounded-full ${
                      isItemDone ? 'bg-[#FF4000]' : 'bg-gradient-to-r from-orange-500 to-[#FF4000]'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[8px] font-mono text-white/40 mt-1">
                  <span>{item.size}</span>
                  <span className={isItemDone ? 'text-green-400 font-bold' : 'text-white/50'}>
                    {isItemDone ? 'DONE' : 'QUEUED'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BatchQueueSimulationViewer;
