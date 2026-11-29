import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Archive,
  FolderArchive,
  Download,
  Lock,
  Unlock,
  CheckCircle2,
  Sparkles,
  FileText,
  FileCode,
  FileSpreadsheet,
  Image as ImageIcon,
  Folder,
  FolderOpen,
  ShieldCheck,
  Cpu,
  Layers,
  ChevronRight,
  ChevronDown,
  Gauge,
  KeyRound,
  FileArchive,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface ZipFilesShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

interface FileItem {
  id: string;
  name: string;
  sizeBytes: number;
  sizeFormatted: string;
  type: 'image' | 'code' | 'doc' | 'sheet';
  folder?: string;
}

export function ZipFilesShowcaseStage({ spec }: ZipFilesShowcaseStageProps) {
  // 압축 레벨: 'store' (0단계 무압축), 'standard' (6단계 표준), 'maximum' (9단계 극대화)
  const [compressionLevel, setCompressionLevel] = useState<'store' | 'standard' | 'maximum'>('standard');
  const [isEncrypted, setIsEncrypted] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('antigravity2026!');
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const [compressSuccess, setCompressSuccess] = useState<boolean>(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    'assets': true,
    'data': true,
  });

  const files: FileItem[] = [
    { id: '1', name: 'hero_banner_4k.png', sizeBytes: 4800000, sizeFormatted: '4.8 MB', type: 'image', folder: 'assets' },
    { id: '2', name: 'brand_identity_guide.pdf', sizeBytes: 12400000, sizeFormatted: '12.4 MB', type: 'doc', folder: 'assets' },
    { id: '3', name: 'logo_vector_mark.svg', sizeBytes: 320000, sizeFormatted: '320 KB', type: 'code', folder: 'assets' },
    { id: '4', name: '2026_q1_financial_master.xlsx', sizeBytes: 6200000, sizeFormatted: '6.2 MB', type: 'sheet', folder: 'data' },
    { id: '5', name: 'korean_readme_한글보고서.md', sizeBytes: 780000, sizeFormatted: '780 KB', type: 'doc', folder: 'data' },
  ];

  const totalRawBytes = files.reduce((acc, f) => acc + f.sizeBytes, 0); // 24.5 MB
  const totalRawFormatted = '24.5 MB';

  // 압축률 계산
  const compressionRatio =
    compressionLevel === 'store' ? 1.0 : compressionLevel === 'standard' ? 0.335 : 0.258;
  const compressedBytes = Math.round(totalRawBytes * compressionRatio);
  const compressedFormatted =
    compressionLevel === 'store' ? '24.5 MB' : compressionLevel === 'standard' ? '8.2 MB' : '6.3 MB';
  const savedPercentage =
    compressionLevel === 'store' ? '0.0%' : compressionLevel === 'standard' ? '-66.5%' : '-74.2%';
  const savedFormatted =
    compressionLevel === 'store' ? '0.0 MB' : compressionLevel === 'standard' ? '16.3 MB' : '18.2 MB';

  const toggleFolder = (folderName: string) => {
    setExpandedFolders(prev => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  const handleCompress = () => {
    setIsCompressing(true);
    setTimeout(() => {
      setIsCompressing(false);
      setCompressSuccess(true);
      setTimeout(() => setCompressSuccess(false), 3000);
    }, 1200);
  };

  const getFileIcon = (type: FileItem['type']) => {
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
            <Archive className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              ZIP ARCHIVER
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              5개 파일 · {totalRawFormatted}
            </span>
          </div>
        </div>

        {/* 중앙: 압축 레벨 선택 & 암호화 토글 */}
        <div className="flex items-center gap-2">
          {/* 압축 알고리즘 토글 */}
          <div className="flex items-center bg-white dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setCompressionLevel('store')}
              className={cn(
                'px-2 py-1 text-[11px] font-bold rounded transition-all cursor-pointer',
                compressionLevel === 'store'
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              무압축 (Store)
            </button>
            <button
              onClick={() => setCompressionLevel('standard')}
              className={cn(
                'px-2 py-1 text-[11px] font-bold rounded transition-all cursor-pointer',
                compressionLevel === 'standard'
                  ? 'bg-[#FF4200] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              표준 Deflate (-66.5%)
            </button>
            <button
              onClick={() => setCompressionLevel('maximum')}
              className={cn(
                'px-2 py-1 text-[11px] font-bold rounded transition-all cursor-pointer',
                compressionLevel === 'maximum'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              최대 압축 (-74.2%)
            </button>
          </div>

          {/* AES-256 암호화 토글 */}
          <button
            onClick={() => setIsEncrypted(!isEncrypted)}
            className={cn(
              'px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-all flex items-center gap-1.5 cursor-pointer',
              isEncrypted
                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/40'
                : 'bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            )}
          >
            {isEncrypted ? <Lock className="w-3 h-3 text-amber-500" /> : <Unlock className="w-3 h-3" />}
            <span>{isEncrypted ? 'AES-256 암호화 켬' : '암호화 없음'}</span>
          </button>
        </div>

        {/* 우측: ZIP 생성 및 다운로드 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCompress}
            disabled={isCompressing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isCompressing ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : compressSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>
              {isCompressing
                ? 'ZIP 압축 중...'
                : compressSuccess
                ? '저장 완료!'
                : `ZIP 압축 다운로드 (${compressedFormatted})`}
            </span>
          </button>
        </div>
      </div>

      {/* 2. 메인 워크벤치: 2열 비대칭 캔버스 (좌측: 파일 계층 트리 / 우측: 실시간 압축 텔레메트리) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 좌측 (7열): 입력 파일 덱 & 디렉토리 트리 뷰어 */}
        <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-950/70 rounded-xl border border-slate-200/90 dark:border-slate-800/80 p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FolderArchive className="w-4 h-4 text-[#FF4200]" />
              <span className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                ARCHIVE FILE TREE (로컬 폴더 계층)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                UTF-8 / NFC 한글 정규화
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                ZIP-64 지원
              </span>
            </div>
          </div>

          {/* 폴더 계층 리스트 */}
          <div className="space-y-2 text-xs font-mono">
            {/* Folder 1: assets */}
            <div className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div
                onClick={() => toggleFolder('assets')}
                className="flex items-center justify-between px-3 py-2 bg-slate-100/60 dark:bg-slate-800/50 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold">
                  {expandedFolders['assets'] ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  {expandedFolders['assets'] ? (
                    <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  <span>assets/</span>
                </div>
                <span className="text-[11px] text-slate-500">3개 파일 (17.5 MB)</span>
              </div>

              {expandedFolders['assets'] && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800/60 pl-6 pr-3 py-1">
                  {files
                    .filter(f => f.folder === 'assets')
                    .map(file => (
                      <div key={file.id} className="flex items-center justify-between py-2 text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          {getFileIcon(file.type)}
                          <span className="font-medium">{file.name}</span>
                        </div>
                        <span className="text-slate-400 dark:text-slate-500 text-[11px]">{file.sizeFormatted}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Folder 2: data */}
            <div className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div
                onClick={() => toggleFolder('data')}
                className="flex items-center justify-between px-3 py-2 bg-slate-100/60 dark:bg-slate-800/50 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold">
                  {expandedFolders['data'] ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  )}
                  {expandedFolders['data'] ? (
                    <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-amber-500" />
                  )}
                  <span>data/</span>
                </div>
                <span className="text-[11px] text-slate-500">2개 파일 (7.0 MB)</span>
              </div>

              {expandedFolders['data'] && (
                <div className="divide-y divide-slate-100 dark:divide-slate-800/60 pl-6 pr-3 py-1">
                  {files
                    .filter(f => f.folder === 'data')
                    .map(file => (
                      <div key={file.id} className="flex items-center justify-between py-2 text-slate-600 dark:text-slate-300">
                        <div className="flex items-center gap-2">
                          {getFileIcon(file.type)}
                          <span className="font-medium">{file.name}</span>
                          {file.name.includes('한글') && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/10 text-emerald-600 font-bold">
                              NFC 무결성
                            </span>
                          )}
                        </div>
                        <span className="text-slate-400 dark:text-slate-500 text-[11px]">{file.sizeFormatted}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* 하단 드롭존 안내 바 */}
          <div className="p-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-800 bg-slate-100/40 dark:bg-slate-900/40 flex items-center justify-between">
            <span className="text-[11px] text-slate-500">
              드래그 앤 드롭으로 파일 및 하위 폴더를 자유롭게 추가할 수 있습니다.
            </span>
            <span className="text-[10px] font-mono text-[#FF4200] font-bold">HTTPS 전송 · 약 1시간 후 자동 삭제</span>
          </div>
        </div>

        {/* 우측 (5열): 압축 텔레메트리 & 암호화 워크벤치 */}
        <div className="lg:col-span-5 space-y-4">
          {/* 압축률 다이내믹 게이지 카드 */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5 text-[#FF4200]" />
                COMPRESSION METRICS (용량 절감)
              </span>
              <span className="text-xs font-mono font-bold text-[#FF4200]">{savedPercentage}</span>
            </div>

            {/* 비교 미터 바 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>원본 {totalRawFormatted}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  압축 후 {compressedFormatted} (-{savedFormatted})
                </span>
              </div>
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{
                    width:
                      compressionLevel === 'store'
                        ? '100%'
                        : compressionLevel === 'standard'
                        ? '33.5%'
                        : '25.8%',
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#FF4200] to-amber-500 rounded-full"
                />
              </div>
            </div>

            {/* 3대 요약 지표 */}
            <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono">
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-400">절감 용량</div>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-100">{savedFormatted}</div>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-400">압축 속도</div>
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">142 MB/s</div>
              </div>
              <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-400">연산 스레드</div>
                <div className="text-xs font-bold text-purple-600 dark:text-purple-400">8 Core</div>
              </div>
            </div>
          </div>

          {/* AES-256 비트 암호화 패널 */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/90 dark:border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-500" />
                AES-256 SECURITY (암호화 자물쇠)
              </span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded text-[10px] font-mono font-bold',
                  isEncrypted
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                )}
              >
                {isEncrypted ? 'ACTIVE' : 'OFF'}
              </span>
            </div>

            {isEncrypted ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="비밀번호를 입력하세요"
                      className="w-full px-3 py-1.5 text-xs font-mono rounded-lg bg-white dark:bg-slate-900 border border-amber-500/40 focus:outline-none focus:ring-1 focus:ring-amber-500 text-slate-800 dark:text-slate-200"
                    />
                    <Lock className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-amber-500" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span className="text-amber-600 dark:text-amber-400 font-bold">표준 WinZip AES-256 암호화</span>
                  <span>비밀번호 서버 미전송</span>
                </div>
              </div>
            ) : (
              <div className="text-[11px] text-slate-500 py-1">
                비밀번호를 설정하면 외부인이 아카이브를 열람할 수 없도록 군사급 256비트 암호화가 적용됩니다.
              </div>
            )}
          </div>

          {/* 기술 스펙 칩 매트릭스 */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            <div className="p-2.5 rounded-lg bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#FF4200]" />
              <span className="text-slate-700 dark:text-slate-300">Server Deflate</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-slate-700 dark:text-slate-300">HTTPS 암호화 처리</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
