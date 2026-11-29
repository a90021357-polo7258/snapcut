import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  Film,
  HardDrive,
  Info,
  Layers,
  Music,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Sliders,
  Sparkles,
  Volume2,
} from "lucide-react";
import React, { useState } from "react";
import { useTranslation } from "@/contexts/i18n-context";
import { getCustomI18n } from "@/lib/custom-i18n";
import { cn } from "@/lib/utils";

export type AdvancedSettingsType = "video" | "audio" | "image" | "pdf";

export interface VideoAdvancedValues {
  codec: "h264" | "vp9" | "copy";
  crf: number; // 18 (ultra) to 33 (light)
  fps: "original" | "60" | "30" | "24";
  resolution: "original" | "1080p" | "720p" | "480p";
  audioChannels: "stereo" | "mono";
}

export interface AudioAdvancedValues {
  bitrate: "320k" | "256k" | "192k" | "128k";
  sampleRate: "48000" | "44100";
  channels: "stereo" | "mono";
  normalize: boolean;
}

export interface ImagePdfAdvancedValues {
  dpi: "300" | "150" | "72";
  quality: number; // 1 ~ 100
  stripMetadata: boolean;
  lossless: boolean;
}

interface AdvancedSettingsAccordionProps {
  type: AdvancedSettingsType;
  title?: string;
  defaultOpen?: boolean;
  // Video callbacks & values
  videoValues?: Partial<VideoAdvancedValues>;
  onVideoChange?: (values: VideoAdvancedValues) => void;
  // Audio callbacks & values
  audioValues?: Partial<AudioAdvancedValues>;
  onAudioChange?: (values: AudioAdvancedValues) => void;
  // Image/PDF callbacks & values
  imagePdfValues?: Partial<ImagePdfAdvancedValues>;
  onImagePdfChange?: (values: ImagePdfAdvancedValues) => void;
  className?: string;
}

export function AdvancedSettingsAccordion({
  type,
  title,
  defaultOpen = false,
  videoValues,
  onVideoChange,
  audioValues,
  onAudioChange,
  imagePdfValues,
  onImagePdfChange,
  className,
}: AdvancedSettingsAccordionProps) {
  const { locale } = useTranslation();
  const i18n = getCustomI18n(locale).advancedSettings;
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const displayTitle = title || i18n.title;

  // Local state for Video
  const [vState, setVState] = useState<VideoAdvancedValues>({
    codec: videoValues?.codec ?? "h264",
    crf: videoValues?.crf ?? 28,
    fps: videoValues?.fps ?? "original",
    resolution: videoValues?.resolution ?? "original",
    audioChannels: videoValues?.audioChannels ?? "stereo",
  });

  // Local state for Audio
  const [aState, setAState] = useState<AudioAdvancedValues>({
    bitrate: audioValues?.bitrate ?? "192k",
    sampleRate: audioValues?.sampleRate ?? "48000",
    channels: audioValues?.channels ?? "stereo",
    normalize: audioValues?.normalize ?? false,
  });

  // Local state for Image/PDF
  const [iState, setIState] = useState<ImagePdfAdvancedValues>({
    dpi: imagePdfValues?.dpi ?? "150",
    quality: imagePdfValues?.quality ?? 80,
    stripMetadata: imagePdfValues?.stripMetadata ?? true,
    lossless: imagePdfValues?.lossless ?? false,
  });

  const updateVideo = (patch: Partial<VideoAdvancedValues>) => {
    const next = { ...vState, ...patch };
    setVState(next);
    onVideoChange?.(next);
  };

  const updateAudio = (patch: Partial<AudioAdvancedValues>) => {
    const next = { ...aState, ...patch };
    setAState(next);
    onAudioChange?.(next);
  };

  const updateImagePdf = (patch: Partial<ImagePdfAdvancedValues>) => {
    const next = { ...iState, ...patch };
    setIState(next);
    onImagePdfChange?.(next);
  };

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/90 bg-white shadow-2xs overflow-hidden transition-all",
        className
      )}
    >
      {/* ── 아코디언 헤더 바 ── */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between p-3.5 text-start hover:bg-slate-50/80 transition-colors select-none cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors",
              isOpen
                ? "bg-amber-500 text-white border-amber-500 shadow-2xs"
                : "bg-slate-100 text-slate-600 border-slate-200"
            )}
          >
            <Settings2 className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-slate-800 tracking-tight">{displayTitle}</span>
              <span className="rounded bg-amber-500/10 border border-amber-500/25 px-1.5 py-0.2 text-[9px] font-mono font-bold text-amber-700">
                {i18n.badge}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 truncate">
              {type === "video" && i18n.videoSubtitle}
              {type === "audio" && i18n.audioSubtitle}
              {(type === "image" || type === "pdf") && i18n.imagePdfSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <span className="text-[11px] font-medium text-amber-600 hidden sm:inline">
            {isOpen ? i18n.collapse : i18n.expand}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-slate-400 transition-transform duration-200",
              isOpen && "rotate-180 text-amber-600"
            )}
          />
        </div>
      </button>

      {/* ── 아코디언 내용 펼침 영역 ── */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-100 bg-slate-50/40 p-3.5 space-y-3.5"
          >
            {/* 1. 비디오 전문가 컨트롤러 */}
            {type === "video" && (
              <div className="space-y-3 text-xs">
                {/* 코덱 & 해상도 분할 */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1 truncate">
                      <Film className="h-3 w-3 text-amber-600 shrink-0" />
                      <span>{i18n.videoCodec}</span>
                    </label>
                    <select
                      value={vState.codec}
                      onChange={(e) => updateVideo({ codec: e.target.value as any })}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-700 shadow-2xs truncate"
                    >
                      <option value="h264">{i18n.codecH264}</option>
                      <option value="vp9">{i18n.codecVP9}</option>
                      <option value="copy">{i18n.codecCopy}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1 truncate">
                      <Sliders className="h-3 w-3 text-amber-600 shrink-0" />
                      <span>{i18n.targetResolution}</span>
                    </label>
                    <select
                      value={vState.resolution}
                      onChange={(e) => updateVideo({ resolution: e.target.value as any })}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-700 shadow-2xs truncate"
                    >
                      <option value="original">{i18n.resOriginal}</option>
                      <option value="1080p">{i18n.res1080p}</option>
                      <option value="720p">{i18n.res720p}</option>
                      <option value="480p">{i18n.res480p}</option>
                    </select>
                  </div>
                </div>

                {/* CRF 비트레이트 정밀 슬라이더 */}
                <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700 flex items-center gap-1 truncate">
                      <HardDrive className="h-3 w-3 text-slate-400 shrink-0" />
                      <span>{i18n.crfQuality}</span>
                    </span>
                    <span className="font-mono text-amber-700 font-bold bg-amber-500/15 px-2 py-0.5 rounded text-[10px] shrink-0">
                      CRF {vState.crf} ·{" "}
                      {vState.crf <= 18
                        ? i18n.crfUltra
                        : vState.crf <= 23
                        ? i18n.crfHigh
                        : vState.crf <= 28
                        ? i18n.crfStandard
                        : i18n.crfLight}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={18}
                    max={33}
                    step={1}
                    value={vState.crf}
                    onChange={(e) => updateVideo({ crf: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 px-0.5">
                    <span>18 최고화질</span>
                    <span className="text-amber-600 font-semibold">23 권장</span>
                    <span>33 초경량</span>
                  </div>
                  <p className="text-[10px] text-slate-400 pt-0.5 truncate">
                    {i18n.crfHint}
                  </p>
                </div>

                {/* 프레임레이트(FPS) & 오디오 채널 (상하 분리 구조로 글자 깨짐 0%) */}
                <div className="space-y-2.5 pt-0.5">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 mb-1 block">
                      {i18n.fpsLimit}
                    </label>
                    <div className="grid grid-cols-4 gap-1 bg-slate-100 p-1 rounded-lg">
                      {(["original", "60", "30", "24"] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => updateVideo({ fps: f })}
                          className={cn(
                            "py-1 text-[11px] font-mono font-medium rounded transition-all text-center",
                            vState.fps === f
                              ? "bg-white text-slate-900 shadow-2xs font-bold"
                              : "text-slate-500 hover:text-slate-800"
                          )}
                        >
                          {f === "original" ? i18n.fpsOriginal : `${f}fps`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1">
                      <Volume2 className="h-3 w-3 text-slate-400" />
                      <span>{i18n.audioChannels}</span>
                    </label>
                    <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-lg">
                      {(["stereo", "mono"] as const).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => updateVideo({ audioChannels: c })}
                          className={cn(
                            "py-1 text-[11px] font-medium rounded transition-all text-center",
                            vState.audioChannels === c
                              ? "bg-white text-slate-900 shadow-2xs font-bold"
                              : "text-slate-500 hover:text-slate-800"
                          )}
                        >
                          {c === "stereo" ? i18n.stereo : i18n.mono}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. 오디오 전문가 컨트롤러 */}
            {type === "audio" && (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1 truncate">
                      <Music className="h-3 w-3 text-amber-600 shrink-0" />
                      <span>{i18n.audioBitrate}</span>
                    </label>
                    <select
                      value={aState.bitrate}
                      onChange={(e) => updateAudio({ bitrate: e.target.value as any })}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-700 shadow-2xs truncate"
                    >
                      <option value="320k">{i18n.bitrate320k}</option>
                      <option value="256k">{i18n.bitrate256k}</option>
                      <option value="192k">{i18n.bitrate192k}</option>
                      <option value="128k">{i18n.bitrate128k}</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1 truncate">
                      <Sliders className="h-3 w-3 text-amber-600 shrink-0" />
                      <span>{i18n.sampleRate}</span>
                    </label>
                    <select
                      value={aState.sampleRate}
                      onChange={(e) => updateAudio({ sampleRate: e.target.value as any })}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-700 shadow-2xs truncate"
                    >
                      <option value="48000">48,000 Hz</option>
                      <option value="44100">44,100 Hz</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-700 block truncate">
                        {i18n.loudnormTitle}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate block">
                        {i18n.loudnormDesc}
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={aState.normalize}
                    onChange={(e) => updateAudio({ normalize: e.target.checked })}
                    className="h-4 w-4 rounded accent-amber-500 cursor-pointer shrink-0"
                  />
                </div>
              </div>
            )}

            {/* 3. 이미지 / PDF 전문가 컨트롤러 */}
            {(type === "image" || type === "pdf") && (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[11px] font-semibold text-slate-600 mb-1 flex items-center gap-1 truncate">
                    <Layers className="h-3 w-3 text-amber-600 shrink-0" />
                    <span>{i18n.printDpi}</span>
                  </label>
                  <select
                    value={iState.dpi}
                    onChange={(e) => updateImagePdf({ dpi: e.target.value as any })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono text-slate-700 shadow-2xs truncate"
                  >
                    <option value="300">{i18n.dpi300}</option>
                    <option value="150">{i18n.dpi150}</option>
                    <option value="72">{i18n.dpi72}</option>
                  </select>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700 flex items-center gap-1 truncate">
                      <Sliders className="h-3 w-3 text-slate-400 shrink-0" />
                      <span>{i18n.qualitySlider}</span>
                    </span>
                    <span className="font-mono text-amber-700 font-bold bg-amber-500/15 px-2 py-0.5 rounded text-[10px] shrink-0">
                      {iState.quality}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={iState.quality}
                    onChange={(e) => updateImagePdf({ quality: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-400 pt-0.5 truncate">
                    {i18n.qualityHint}
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-700 block truncate">
                        {i18n.stripExifTitle}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate block">
                        {i18n.stripExifDesc}
                      </span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={iState.stripMetadata}
                    onChange={(e) => updateImagePdf({ stripMetadata: e.target.checked })}
                    className="h-4 w-4 rounded accent-emerald-500 cursor-pointer shrink-0"
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
