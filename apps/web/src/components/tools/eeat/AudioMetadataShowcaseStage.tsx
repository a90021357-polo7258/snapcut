import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Disc,
  Music,
  User,
  Folder,
  Calendar,
  Hash,
  Tag,
  FileText,
  Upload,
  Download,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Image as ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

interface AudioMetadataShowcaseStageProps {
  spec: ToolPrecisionSpec;
}

export function AudioMetadataShowcaseStage({ spec }: AudioMetadataShowcaseStageProps) {
  // 메타데이터 상태 관리
  const [title, setTitle] = useState<string>('Midnight Cyber Highway (Original Mix)');
  const [artist, setArtist] = useState<string>('Antigravity Sound Lab ft. Nexus');
  const [album, setAlbum] = useState<string>('Neon Horizon 2026');
  const [trackNumber, setTrackNumber] = useState<string>('01/12');
  const [year, setYear] = useState<string>('2026');
  const [genre, setGenre] = useState<string>('Synthwave / Electronic');
  const [composer, setComposer] = useState<string>('DeepMind Sound Team');
  const [lyrics, setLyrics] = useState<string>(
    'Neon lights reflecting on the chrome\nGravity fades away as we roam\nThrough the digital sky\nAntigravity high'
  );

  const [isCoverHovered, setIsCoverHovered] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const handleReset = () => {
    setTitle('Midnight Cyber Highway (Original Mix)');
    setArtist('Antigravity Sound Lab ft. Nexus');
    setAlbum('Neon Horizon 2026');
    setTrackNumber('01/12');
    setYear('2026');
    setGenre('Synthwave / Electronic');
    setComposer('DeepMind Sound Team');
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6">
      {/* 1. 단 1줄 컴팩트 툴바 (오렌지 테두리 스마트 바 규격) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-orange-50/50 dark:bg-orange-950/20 border border-[#FF4200]/40 ring-1 ring-[#FF4200]/25 shadow-[0_2px_12px_rgba(255,66,0,0.12)]">
        {/* 좌측: 아이콘 + 도구 뱃지 */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF4200] text-white flex items-center justify-center shadow-sm">
            <Disc className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-wider text-slate-800 dark:text-slate-100 uppercase font-mono">
              ID3v2.4 TAGGER
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4200]/15 text-[#FF4200] border border-[#FF4200]/30 font-mono">
              빠른 헤더 메타데이터 Muxing
            </span>
          </div>
        </div>

        {/* 중앙: 오디오 스펙 메트릭 */}
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
          <span className="font-bold text-slate-700 dark:text-slate-200">MP3 320 kbps</span>
          <span>•</span>
          <span>48 kHz Stereo</span>
          <span>•</span>
          <span className="text-[#FF4200] font-bold">8.42 MB</span>
        </div>

        {/* 우측: 초기화 + 저장 버튼 */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all shadow-xs cursor-pointer"
            title="원본 태그로 되돌리기"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>초기화</span>
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FF4200] text-white hover:bg-[#E03A00] transition-all shadow-sm disabled:opacity-60 cursor-pointer"
          >
            {isSaving ? (
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            ) : saveSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{isSaving ? '태그 주입 중...' : saveSuccess ? '태그 저장 완료!' : 'ID3 태그 적용 및 저장'}</span>
          </button>
        </div>
      </div>

      {/* 2. 중앙 듀얼 워크벤치 (앨범 커버 + ID3 메타데이터 필드 그리드) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 좌측 (4 cols): 앨범 커버 아트 워크벤치 */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 font-mono uppercase">
            <span className="flex items-center gap-1.5">
              <ImageIcon className="w-3.5 h-3.5 text-orange-500" />
              <span>앨범 커버 아트</span>
            </span>
            <span className="text-[10px] text-slate-400">Front Cover (0x03)</span>
          </div>

          {/* 바이닐 커버 시뮬레이터 카드 */}
          <div
            onMouseEnter={() => setIsCoverHovered(true)}
            onMouseLeave={() => setIsCoverHovered(false)}
            className="relative aspect-square rounded-xl bg-gradient-to-tr from-slate-900 to-slate-800 border border-slate-700 overflow-hidden shadow-2xl group cursor-pointer flex items-center justify-center"
          >
            {/* 배경 커버 일러스트 (홀로그램 아트) */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF4200] via-purple-700 to-indigo-900 flex flex-col justify-end p-5 text-white">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-3 border border-white/30">
                <Music className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-black tracking-tight leading-tight drop-shadow-md">
                {album}
              </h3>
              <p className="text-xs text-white/80 font-mono mt-0.5 drop-shadow">
                {artist}
              </p>
            </div>

            {/* 비닐 레코드(LP) 살짝 튀어나오는 시각 효과 */}
            <motion.div
              animate={{ x: isCoverHovered ? 45 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="absolute -right-16 w-44 h-44 rounded-full bg-slate-950 border-4 border-slate-800 shadow-2xl flex items-center justify-center pointer-events-none opacity-80"
            >
              {/* LP 홈 그루브 링 */}
              <div className="w-36 h-36 rounded-full border border-slate-800/80 flex items-center justify-center">
                <div className="w-28 h-28 rounded-full border border-slate-800/80 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-orange-600 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-slate-950" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 호버 시 커버 교체 오버레이 */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white">
              <Upload className="w-6 h-6 text-orange-400" />
              <span className="text-xs font-bold">커버 이미지 교체</span>
              <span className="text-[10px] text-slate-300">JPG, PNG 최대 3000x3000px</span>
            </div>
          </div>

          {/* 커버 메타 정보 및 내보내기 버튼 */}
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
            <span>1400 x 1400 • 1.2 MB</span>
            <button className="text-[#FF4200] font-bold hover:underline flex items-center gap-1">
              <Download className="w-3 h-3" />
              <span>커버 추출</span>
            </button>
          </div>
        </div>

        {/* 우측 (8 cols): ID3 메타데이터 필드 그리드 */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200 font-mono uppercase">
            <span className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-orange-500" />
              <span>ID3v2.4 태그 정보</span>
            </span>
            <span className="text-[11px] text-slate-400">UTF-8 유니코드 인코딩 지원</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* 곡 제목 */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <Music className="w-3 h-3 text-slate-400" />
                <span>곡 제목 (Title)</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#FF4200]"
              />
            </div>

            {/* 아티스트 */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <User className="w-3 h-3 text-slate-400" />
                <span>아티스트 (Artist)</span>
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#FF4200]"
              />
            </div>

            {/* 앨범명 */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <Folder className="w-3 h-3 text-slate-400" />
                <span>앨범명 (Album)</span>
              </label>
              <input
                type="text"
                value={album}
                onChange={(e) => setAlbum(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#FF4200]"
              />
            </div>

            {/* 장르 */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <Tag className="w-3 h-3 text-slate-400" />
                <span>음악 장르 (Genre)</span>
              </label>
              <input
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#FF4200]"
              />
            </div>

            {/* 트랙 번호 */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <Hash className="w-3 h-3 text-slate-400" />
                <span>트랙 번호 (Track No.)</span>
              </label>
              <input
                type="text"
                value={trackNumber}
                onChange={(e) => setTrackNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#FF4200]"
              />
            </div>

            {/* 발매 연도 */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                <span>발매 연도 (Year)</span>
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#FF4200]"
              />
            </div>
          </div>

          {/* 가사 (Lyrics) */}
          <div className="space-y-1 pt-1">
            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-1">
              <FileText className="w-3 h-3 text-slate-400" />
              <span>동기화 가사 (USLT Lyrics)</span>
            </label>
            <textarea
              rows={3}
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-xs font-mono bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:border-[#FF4200] resize-none"
            />
          </div>
        </div>
      </div>

      {/* 3. 하단 텔레메트리 스마트 바 (단일 오렌지 테두리 토큰) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-[#FF4200]/30 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>
            음원 스트림을 유지하는 <strong>고속 헤더 Muxing</strong> (음질 저하 최소화)
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500">
          <span>호환 규격: <strong>주요 음악 플레이어 폭넓은 호환</strong></span>
          <span>메모리 보안: <strong>브라우저 우선</strong></span>
        </div>
      </div>
    </div>
  );
}
