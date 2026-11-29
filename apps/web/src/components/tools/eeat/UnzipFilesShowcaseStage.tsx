import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PackageOpen,
  FolderOpen,
  Download,
  FileText,
  FileCode,
  FileSpreadsheet,
  Image as ImageIcon,
  Folder,
  ShieldCheck,
  Cpu,
  Layers,
  ChevronRight,
  ChevronDown,
  Eye,
  CheckCircle2,
  Sparkles,
  FileCheck,
  HardDrive,
  Hash,
  Calendar,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface UnzipFilesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface ZipEntry {
  id: string;
  name: string;
  folder: string;
  originalSize: string;
  compressedSize: string;
  ratio: string;
  crc32: string;
  modified: string;
  type: 'image' | 'code' | 'doc' | 'sheet';
  previewSnippet?: string;
  previewImage?: string;
}

export function UnzipFilesShowcaseStage({ spec }: UnzipFilesShowcaseStageProps) {
  const [selectedEntryId, setSelectedEntryId] = useState<string>('d1');
  const [isExtractingAll, setIsExtractingAll] = useState<boolean>(false);
  const [extractAllSuccess, setExtractAllSuccess] = useState<boolean>(false);
  const [isExtractingSingle, setIsExtractingSingle] = useState<boolean>(false);
  const [extractSingleSuccess, setExtractSingleSuccess] = useState<boolean>(false);

  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'src': true,
    'docs': true,
    'assets': true,
  });

  const zipEntries: ZipEntry[] = [
    {
      id: 's1',
      name: 'index.tsx',
      folder: 'src',
      originalSize: '14.2 KB',
      compressedSize: '3.8 KB',
      ratio: '-73.2%',
      crc32: '8F2B104A',
      modified: '2026-10-18 14:20',
      type: 'code',
      previewSnippet: `import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport { App } from './App';\n\nconst container = document.getElementById('root');\nconst root = createRoot(container!);\nroot.render(<App />);`,
    },
    {
      id: 's2',
      name: 'api_client.ts',
      folder: 'src',
      originalSize: '32.5 KB',
      compressedSize: '7.1 KB',
      ratio: '-78.1%',
      crc32: '5C49E10D',
      modified: '2026-10-18 15:45',
      type: 'code',
      previewSnippet: `export class FastZipClient {\n  async extractStream(blob: Blob): Promise<ZipArchive> {\n    // Stream Archive Decompressor\n    return await inflateArchive(blob);\n  }\n}`,
    },
    {
      id: 'd1',
      name: '2026_개발계획서_최종본.docx',
      folder: 'docs',
      originalSize: '1.8 MB',
      compressedSize: '540 KB',
      ratio: '-70.0%',
      crc32: 'A1B2C3D4',
      modified: '2026-10-18 16:10',
      type: 'doc',
      previewSnippet: `[SNAP CUT 미디어 도구 안내서]\n\n1. 개요: 설치 없는 웹 아카이브 변환 도구\n2. 지원 포맷: ZIP, TAR, GZ, 7Z 압축 해제\n3. 보관 정책: HTTPS 암호화 전송 · 약 1시간 후 자동 삭제`,
    },
    {
      id: 'd2',
      name: 'architecture_spec.pdf',
      folder: 'docs',
      originalSize: '12.4 MB',
      compressedSize: '4.2 MB',
      ratio: '-66.1%',
      crc32: '99EE00AA',
      modified: '2026-10-18 12:00',
      type: 'doc',
      previewSnippet: `PDF Document [12 Pages]\nTitle: Micro-SaaS Precision Spec v2.4\nProducer: SnapCut Vector Engine\nEncrypted: No`,
    },
    {
      id: 'a1',
      name: 'hero_graphic.png',
      folder: 'assets',
      originalSize: '4.2 MB',
      compressedSize: '3.9 MB',
      ratio: '-7.1%',
      crc32: '3F1A7C20',
      modified: '2026-10-18 09:30',
      type: 'image',
      previewImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'a2',
      name: 'sample_orders.csv',
      folder: 'assets',
      originalSize: '29.8 MB',
      compressedSize: '6.1 MB',
      ratio: '-79.5%',
      crc32: '77BB22CC',
      modified: '2026-10-18 11:15',
      type: 'sheet',
      previewSnippet: `order_id,client,date,amount,status\nORD-2026-001,안티그래비티,2026-10-18,₩15,000,000,PAID\nORD-2026-002,넥서스스튜디오,2026-10-18,₩42,500,000,PAID`,
    },
  ];

  const selectedEntry = zipEntries.find(e => e.id === selectedEntryId) || zipEntries[0];

  const toggleFolder = (folderName: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  const handleExtractAll = () => {
    setIsExtractingAll(true);
    setTimeout(() => {
      setIsExtractingAll(false);
      setExtractAllSuccess(true);
      setTimeout(() => setExtractAllSuccess(false), 3000);
    }, 1200);
  };

  const handleExtractSingle = () => {
    setIsExtractingSingle(true);
    setTimeout(() => {
      setIsExtractingSingle(false);
      setExtractSingleSuccess(true);
      setTimeout(() => setExtractSingleSuccess(false), 2500);
    }, 600);
  };

  const getFileIcon = (type: ZipEntry['type']) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="w-3.5 h-3.5 text-blue-500" />;
      case 'sheet':
        return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />;
      case 'code':
        return <FileCode className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <FileText className="w-3.5 h-3.5 text-rose-500" />;
    }
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <PackageOpen className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              UNZIP EXTRACTOR
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              project_release_v2.4.zip (18.6 MB)
            </span>
          </div>
        </div>

        {/* 중앙: 한글 인코딩 자동 보정 & 필터 안내 */}
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5 font-mono">
            <CheckCircle2 className="w-3 h-3" />
            UTF-8 / CP949 한글 자모분리 방지
          </span>
          <span className="text-[11px] font-mono text-slate-500 hidden md:inline-block">
            총 6개 파일 계층 탐색 완료
          </span>
        </div>

        {/* 우측: 전체 파일 압축 풀기 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleExtractAll}
            disabled={isExtractingAll}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isExtractingAll ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : extractAllSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>
              {isExtractingAll
                ? '압축 푸는 중...'
                : extractAllSuccess
                ? '해제 완료!'
                : '전체 압축 풀기 (48.2 MB)'}
            </span>
          </button>
        </div>
      </div>

      {/* 2. 메인 워크벤치: 2열 비대칭 캔버스 (좌측: 아카이브 폴더 트리 / 우측: 선택 파일 퀵 뷰 & 개별 추출) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 좌측 (7열): ZIP 내부 계층 디렉토리 트리 뷰어 */}
        <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200/90 dark:border-slate-800/80 p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FolderOpen className="w-4 h-4 text-[#FF4200]" />
              <span className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                ZIP ARCHIVE CONTENTS (내부 파일 구조)
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              클릭 시 개별 퀵 뷰 & 추출
            </span>
          </div>

          {/* 폴더별 계층 리스트 */}
          <div className="space-y-2 text-xs font-mono">
            {['docs', 'src', 'assets'].map(folderName => {
              const entriesInFolder = zipEntries.filter(e => e.folder === folderName);
              const isExpanded = expandedFolders[folderName];

              return (
                <div
                  key={folderName}
                  className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                >
                  {/* 폴더 헤더 */}
                  <div
                    onClick={() => toggleFolder(folderName)}
                    className="flex items-center justify-between px-3 py-2 bg-slate-100/60 dark:bg-slate-800/50 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold">
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      {isExpanded ? (
                        <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
                      ) : (
                        <Folder className="w-3.5 h-3.5 text-amber-500" />
                      )}
                      <span>{folderName}/</span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      {entriesInFolder.length}개 파일
                    </span>
                  </div>

                  {/* 폴더 내부 파일 목록 */}
                  {isExpanded && (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/60 pl-6 pr-3 py-1">
                      {entriesInFolder.map(entry => {
                        const isSelected = entry.id === selectedEntryId;

                        return (
                          <div
                            key={entry.id}
                            onClick={() => setSelectedEntryId(entry.id)}
                            className={cn(
                              'flex items-center justify-between py-2 px-2 rounded cursor-pointer transition-colors',
                              isSelected
                                ? 'bg-orange-50 dark:bg-orange-950/30 text-[#FF4200] font-bold'
                                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                            )}
                          >
                            <div className="flex items-center gap-2">
                              {getFileIcon(entry.type)}
                              <span className="font-medium">{entry.name}</span>
                              {entry.name.includes('한글') && (
                                <span className="px-1.5 py-0.2 rounded text-[9px] bg-emerald-500/10 text-emerald-600 font-bold">
                                  NFC 정상
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2.5 text-[11px]">
                              <span className="text-slate-400 dark:text-slate-500">{entry.originalSize}</span>
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{entry.ratio}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 하단 메모리 보안 격리 안전성 바 */}
          <div className="p-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              HTTPS 암호화 전송으로 압축을 해제하며, 업로드 및 결과 파일은 약 1시간 후 순차 자동 삭제됩니다.
            </span>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              브라우저 우선 프라이버시
            </span>
          </div>
        </div>

        {/* 우측 (5열): 선택 파일 퀵 뷰 & 개별 추출 워크벤치 */}
        <div className="lg:col-span-5 space-y-4">
          {/* 선택 파일 메타데이터 카드 */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-[#FF4200]" />
                FILE INSPECTOR (선택 파일)
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30">
                {selectedEntry.ratio} 압축됨
              </span>
            </div>

            {/* 파일 상세 정보 */}
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-100 break-all">
                {getFileIcon(selectedEntry.type)}
                <span>{selectedEntry.name}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-500 pt-1">
                <div>
                  <span className="block text-[10px] text-slate-400">원본 용량</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{selectedEntry.originalSize}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">압축 용량</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{selectedEntry.compressedSize}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">CRC-32 체크섬</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{selectedEntry.crc32}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">최종 수정일</span>
                  <span className="font-bold text-slate-700 dark:text-slate-300">{selectedEntry.modified}</span>
                </div>
              </div>
            </div>

            {/* 퀵 뷰 캔버스 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3 text-slate-400" />
                  라이브 퀵 프리뷰
                </span>
                <span className="text-[10px] text-emerald-600 font-bold">HTTPS 서버 디코딩</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-mono max-h-36 overflow-y-auto">
                {selectedEntry.previewImage ? (
                  <div className="w-full flex flex-col items-center gap-2">
                    <img
                      src={selectedEntry.previewImage}
                      alt={selectedEntry.name}
                      className="w-full h-24 object-cover rounded border border-slate-700"
                    />
                    <span className="text-[10px] text-slate-400">PNG 광색역 썸네일 미리보기</span>
                  </div>
                ) : (
                  <pre className="whitespace-pre-wrap leading-relaxed text-[11px]">
                    {selectedEntry.previewSnippet}
                  </pre>
                )}
              </div>
            </div>

            {/* 개별 파일 단독 추출 버튼 */}
            <button
              onClick={handleExtractSingle}
              disabled={isExtractingSingle}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#FF4200] hover:text-[#FF4200] transition-all cursor-pointer shadow-sm disabled:opacity-60"
            >
              {isExtractingSingle ? (
                <Sparkles className="w-3.5 h-3.5 animate-spin text-[#FF4200]" />
              ) : extractSingleSuccess ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>
                {isExtractingSingle
                  ? '단독 추출 중...'
                  : extractSingleSuccess
                  ? '추출 완료!'
                  : `이 파일만 단독 추출 (${selectedEntry.originalSize})`}
              </span>
            </button>
          </div>

          {/* 핵심 기술 스펙 칩 */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="p-2.5 rounded-lg bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#FF4200]" />
              <span className="text-slate-700 dark:text-slate-300">Server Archive 엔진</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-slate-700 dark:text-slate-300">SHA-256 무결성 검증</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
