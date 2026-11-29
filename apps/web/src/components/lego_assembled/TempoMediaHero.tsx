// @ts-nocheck
// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [tempo-wireframe-hero-v1]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer v3.5 | Timestamp: 2026-09-16T11:13:48.838258
// ============================================================================

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * 🧱 NEXUS LEGO BRICK: Tempo 3D Wireframe Interactive Hero
 * Source: Track A Daily Hunter (Tempo.xyz)
 * - 라이트 테마 적용 (White background, Black text)
 * - 우측 영역에 스크롤과 연동되는 선형 3D 오브젝트(Wireframe) 회전 애니메이션 효과 반영
 * - 스크롤 다운 시 텍스트 및 로고 그리드의 부드러운 Slide-up & Fade-in 모션 적용
 * - 8pt Grid 시스템 검수 (간격 16px, 32px 등 수학적 정렬)
 */
export default function TempoHero() {
  const { scrollYProgress } = useScroll();
  
  // 우측 와이어프레임 3D 그래픽의 회전(Rotate) 및 스케일 모션 (스크롤에 반응)
  const graphicRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const graphicScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <main className="w-full bg-white text-black font-sans min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center p-[32px] md:p-[64px] overflow-hidden">
        <div className="max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[64px] items-center">
          
          {/* 좌측 텍스트 영역 (부드러운 Slide-up) */}
          <motion.div 
            className="flex flex-col space-y-[32px]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              HTTPS 암호화 전송 · 약 1시간 후 자동 삭제<br />설치 없는 웹 미디어 처리 엔진
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-[480px]">
              스냅컷(SnapCut)은 250개 이상의 이미지, 비디오, 오디오, PDF 도구를 HTTPS 암호화 전송 및 약 1시간 후 자동 삭제 정책으로 웹에서 간편하게 제공합니다.
            </p>
            <div className="flex items-center gap-[16px] pt-[16px]">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-[24px] py-[12px] bg-black text-white font-medium rounded-md transition-colors"
              >
                웹 도구 시작하기
              </motion.button>
              <a href="#" className="font-medium hover:underline flex items-center gap-[8px]">
                처리 방식 및 보안 정책 보기 <span>→</span>
              </a>
            </div>
          </motion.div>
          
          {/* 우측 3D/와이어프레임 그래픽 영역 (스크롤 연동 회전 모션) */}
          <motion.div 
            className="relative h-full min-h-[400px] flex items-center justify-center"
            style={{ rotate: graphicRotate, scale: graphicScale }}
          >
            <div className="absolute inset-0 rounded-full border border-gray-200 opacity-50 blur-[2px]" style={{ transform: 'rotateX(60deg) rotateY(20deg)' }} />
            <div className="absolute inset-0 rounded-full border border-gray-300 opacity-70" style={{ transform: 'rotateX(50deg) rotateY(40deg)' }} />
            <div className="absolute inset-[24px] rounded-full border border-gray-400 opacity-80" style={{ transform: 'rotateX(70deg) rotateY(10deg)' }} />
            <div className="absolute inset-[48px] rounded-full border border-black opacity-90" style={{ transform: 'rotateX(40deg) rotateY(30deg)' }} />
          </motion.div>

        </div>
      </section>

      {/* Logos Section */}
      <section className="w-full py-[120px] px-[32px] md:px-[64px] bg-gray-50">
        <motion.div 
          className="max-w-[1280px] mx-auto flex flex-col space-y-[48px]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl font-bold">전 세계 크리에이터 및<br />엔지니어가 신뢰하는 미디어 코어</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-[32px] items-center opacity-70">
            <div className="h-[48px] bg-gray-200 rounded-md"></div>
            <div className="h-[48px] bg-gray-200 rounded-md"></div>
            <div className="h-[48px] bg-gray-200 rounded-md"></div>
            <div className="h-[48px] bg-gray-200 rounded-md"></div>
            <div className="h-[48px] bg-gray-200 rounded-md"></div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
