import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}
import {
  ShieldCheck,
  ShieldAlert,
  MapPin,
  Camera,
  Calendar,
  User,
  Sparkles,
  Zap,
  Play,
  Pause,
  RotateCw,
  Scissors,
  Music,
  Volume2,
  VolumeX,
  FileText,
  Archive,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  ArrowRight,
  Sliders,
  Copy,
  Check,
  Code,
  FileCode,
  Trash2,
  Crown,
  Fingerprint,
  Layers,
  Download,
  CheckSquare,
  Square,
  RefreshCw,
  FolderDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ToolPrecisionSpec } from '@/lib/tools_spec_registry';
import { VideoCanvasView, AudioCanvasView, SAMPLE_VIDEOS } from '@/components/home/PreviewsCardGrid';
import { SyncMotionCanvas } from './SyncMotionCanvas';
import { FaviconShowcaseStage } from './FaviconShowcaseStage';
import { ImageToPdfShowcaseStage } from './ImageToPdfShowcaseStage';
import { WatermarkImageShowcaseStage } from './WatermarkImageShowcaseStage';
import { ComposeShowcaseStage } from './ComposeShowcaseStage';
import { PdfMergeShowcaseStage } from './PdfMergeShowcaseStage';
import { PdfSplitShowcaseStage } from './PdfSplitShowcaseStage';
import { PdfOrganizeShowcaseStage } from './PdfOrganizeShowcaseStage';
import { PdfToImageShowcaseStage } from './PdfToImageShowcaseStage';
import { PdfToPngShowcaseStage } from './PdfToPngShowcaseStage';
import { PdfToJpgShowcaseStage } from './PdfToJpgShowcaseStage';
import { PdfToTiffShowcaseStage } from './PdfToTiffShowcaseStage';
import { PdfRotateShowcaseStage } from './PdfRotateShowcaseStage';
import { PdfWatermarkShowcaseStage } from './PdfWatermarkShowcaseStage';
import { PdfNumberingShowcaseStage } from './PdfNumberingShowcaseStage';
import { PdfFlattenShowcaseStage } from './PdfFlattenShowcaseStage';
import { PdfRedactShowcaseStage } from './PdfRedactShowcaseStage';
import { PdfCompareShowcaseStage } from './PdfCompareShowcaseStage';
import { PdfProtectShowcaseStage } from './PdfProtectShowcaseStage';
import { PdfUnlockShowcaseStage } from './PdfUnlockShowcaseStage';
import { PdfCompressShowcaseStage } from './PdfCompressShowcaseStage';
import { PdfRepairShowcaseStage } from './PdfRepairShowcaseStage';
import { PdfLinearizeShowcaseStage } from './PdfLinearizeShowcaseStage';
import { PdfGrayscaleShowcaseStage } from './PdfGrayscaleShowcaseStage';
import { PdfPdfaShowcaseStage } from './PdfPdfaShowcaseStage';
import { PdfCropShowcaseStage } from './PdfCropShowcaseStage';
import { PdfNupShowcaseStage } from './PdfNupShowcaseStage';
import { PdfBookletShowcaseStage } from './PdfBookletShowcaseStage';
import { PdfOcrShowcaseStage } from './PdfOcrShowcaseStage';
import { PdfWordToPdfShowcaseStage } from './PdfWordToPdfShowcaseStage';
import { PdfToWordShowcaseStage } from './PdfToWordShowcaseStage';
import { PdfExcelToPdfShowcaseStage } from './PdfExcelToPdfShowcaseStage';
import { PdfToExcelShowcaseStage } from './PdfToExcelShowcaseStage';
import { PdfPptToPdfShowcaseStage } from './PdfPptToPdfShowcaseStage';
import { PdfToPptShowcaseStage } from './PdfToPptShowcaseStage';
import { PdfHtmlToPdfShowcaseStage } from './PdfHtmlToPdfShowcaseStage';
import { PdfToHtmlShowcaseStage } from './PdfToHtmlShowcaseStage';
import { PdfTxtToPdfShowcaseStage } from './PdfTxtToPdfShowcaseStage';
import { PdfToTextShowcaseStage } from './PdfToTextShowcaseStage';
import { PdfMarkdownToPdfShowcaseStage } from './PdfMarkdownToPdfShowcaseStage';
import { PdfMarkdownToDocxShowcaseStage } from './PdfMarkdownToDocxShowcaseStage';
import { PdfMarkdownToHtmlShowcaseStage } from './PdfMarkdownToHtmlShowcaseStage';
import { PdfEpubConvertShowcaseStage } from './PdfEpubConvertShowcaseStage';
import { PdfToEpubShowcaseStage } from './PdfToEpubShowcaseStage';
import { VideoTrimShowcaseStage } from './VideoTrimShowcaseStage';
import { VideoCropShowcaseStage } from './VideoCropShowcaseStage';
import { VideoResizeShowcaseStage } from './VideoResizeShowcaseStage';
import { VideoRotateShowcaseStage } from './VideoRotateShowcaseStage';
import { VideoMuteShowcaseStage } from './VideoMuteShowcaseStage';
import { VideoSpeedShowcaseStage } from './VideoSpeedShowcaseStage';
import { VideoChangeFpsShowcaseStage } from './VideoChangeFpsShowcaseStage';
import { VideoReverseShowcaseStage } from './VideoReverseShowcaseStage';
import { VideoLoopShowcaseStage } from './VideoLoopShowcaseStage';
import { VideoColorShowcaseStage } from './VideoColorShowcaseStage';
import { VideoLoudnormShowcaseStage } from './VideoLoudnormShowcaseStage';
import { VideoConvertShowcaseStage } from './VideoConvertShowcaseStage';
import { VideoCompressShowcaseStage } from './VideoCompressShowcaseStage';
import { VideoToGifShowcaseStage } from './VideoToGifShowcaseStage';
import { GifToVideoShowcaseStage } from './GifToVideoShowcaseStage';
import { VideoToWebpShowcaseStage } from './VideoToWebpShowcaseStage';
import { VideoToFramesShowcaseStage } from './VideoToFramesShowcaseStage';
import { VideoAspectPadShowcaseStage } from './VideoAspectPadShowcaseStage';
import { VideoBlurPadShowcaseStage } from './VideoBlurPadShowcaseStage';
import { VideoWatermarkShowcaseStage } from './VideoWatermarkShowcaseStage';
import { VideoStabilizeShowcaseStage } from './VideoStabilizeShowcaseStage';
import { VideoMergeShowcaseStage } from './VideoMergeShowcaseStage';
import { VideoReplaceAudioShowcaseStage } from './VideoReplaceAudioShowcaseStage';
import { VideoImagesToVideoShowcaseStage } from './VideoImagesToVideoShowcaseStage';
import { VideoAutoSubtitlesShowcaseStage } from './VideoAutoSubtitlesShowcaseStage';
import { VideoBurnSubtitlesShowcaseStage } from './VideoBurnSubtitlesShowcaseStage';
import { VideoEmbedSubtitlesShowcaseStage } from './VideoEmbedSubtitlesShowcaseStage';
import { VideoExtractSubtitlesShowcaseStage } from './VideoExtractSubtitlesShowcaseStage';
import { VideoMetadataShowcaseStage } from './VideoMetadataShowcaseStage';
import { AudioTrimShowcaseStage } from './AudioTrimShowcaseStage';
import { AudioExtractShowcaseStage } from './AudioExtractShowcaseStage';
import { AudioVolumeShowcaseStage } from './AudioVolumeShowcaseStage';
import { AudioNormalizeShowcaseStage } from './AudioNormalizeShowcaseStage';
import { AudioFadeShowcaseStage } from './AudioFadeShowcaseStage';
import { AudioSpeedShowcaseStage } from './AudioSpeedShowcaseStage';
import { AudioPitchShowcaseStage } from './AudioPitchShowcaseStage';
import { AudioReverseShowcaseStage } from './AudioReverseShowcaseStage';
import { AudioChannelsShowcaseStage } from './AudioChannelsShowcaseStage';
import { AudioSilenceShowcaseStage } from './AudioSilenceShowcaseStage';
import { AudioNoiseShowcaseStage } from './AudioNoiseShowcaseStage';
import { AudioConvertShowcaseStage } from './AudioConvertShowcaseStage';
import { AudioRingtoneShowcaseStage } from './AudioRingtoneShowcaseStage';
import { AudioTranscribeShowcaseStage } from './AudioTranscribeShowcaseStage';
import { AudioMergeShowcaseStage } from './AudioMergeShowcaseStage';
import { AudioSplitShowcaseStage } from './AudioSplitShowcaseStage';
import { AudioWaveformImageShowcaseStage } from './AudioWaveformImageShowcaseStage';
import { AudioMetadataShowcaseStage } from './AudioMetadataShowcaseStage';
import { CsvExcelShowcaseStage } from './CsvExcelShowcaseStage';
import { CsvJsonShowcaseStage } from './CsvJsonShowcaseStage';
import { JsonXmlShowcaseStage } from './JsonXmlShowcaseStage';
import { XmlCsvShowcaseStage } from './XmlCsvShowcaseStage';
import { YamlJsonShowcaseStage } from './YamlJsonShowcaseStage';
import { CsvSplitShowcaseStage } from './CsvSplitShowcaseStage';
import { CsvMergeShowcaseStage } from './CsvMergeShowcaseStage';
import { CsvChartMakerShowcaseStage } from './CsvChartMakerShowcaseStage';
import { ZipFilesShowcaseStage } from './ZipFilesShowcaseStage';
import { UnzipFilesShowcaseStage } from './UnzipFilesShowcaseStage';
import { SnapCutVideoMotionBackground } from './humbleops_anchored/viewers/SnapCutVideoMotionBackground';
import { SnapCutAudioMotionBackground } from './humbleops_anchored/viewers/SnapCutAudioMotionBackground';
import { SnapCutPdfMotionBackground } from './humbleops_anchored/viewers/SnapCutPdfMotionBackground';
import { SnapCutImageMotionBackground } from './humbleops_anchored/viewers/SnapCutImageMotionBackground';
import { SnapCutArchiveMotionBackground } from './humbleops_anchored/viewers/SnapCutArchiveMotionBackground';

interface UniversalShowcaseHarnessProps {
  spec: ToolPrecisionSpec;
  toolName: string;
  locale?: string;
}

/**
 * 2줄 스마트 타이포그래피 정렬 헬퍼
 * ' 및 ', ' & ', ' · ', ' ↔ ' 등의 자연스러운 어절 구분자를 기준으로
 * 1행과 2행으로 완벽하게 분리하여 가독성을 극대화합니다.
 */
function formatTwoLineTitle(title: string): [string, string] {
  // 0. 명시적 개행 (\n)
  if (title.includes('\n')) {
    const parts = title.split('\n');
    return [parts[0].trim(), parts.slice(1).join(' ').trim()];
  }

  // 1. ' 및 ' 기준 (노란줄 위의 '및' 텍스트 기준 최우선 분할)
  if (title.includes(' 및 ')) {
    const idx = title.indexOf(' 및 ');
    const left = title.slice(0, idx).trim();
    const right = title.slice(idx + 3).trim();

    // left가 너무 짧고 right가 긴 경우 (예: '아이폰 및 안드로이드 맞춤형 스마트폰 벨소리 제작')
    if (left.length <= 5 && right.includes(' ')) {
      const words = right.split(' ');
      if (words.length >= 2) {
        return [`${left} 및 ${words.slice(0, 2).join(' ')}`, words.slice(2).join(' ')];
      }
    }
    return [`${left} 및`, right];
  }

  // 2. ' & ' 기준
  if (title.includes(' & ')) {
    const idx = title.indexOf(' & ');
    const left = title.slice(0, idx).trim();
    const right = title.slice(idx + 3).trim();
    if (left.length <= 5 && right.includes(' ')) {
      const words = right.split(' ');
      if (words.length >= 2) {
        return [`${left} & ${words.slice(0, 2).join(' ')}`, words.slice(2).join(' ')];
      }
    }
    return [`${left} &`, right];
  }

  // 3. ' · ' (가운데점) 기준
  if (title.includes(' · ')) {
    const idx = title.indexOf(' · ');
    return [title.slice(0, idx).trim(), title.slice(idx + 3).trim()];
  }

  // 4. ' ↔ ' 기준 (예: CSV ↔ JSON 양방향 상호 변환기)
  if (title.includes(' ↔ ')) {
    const idx = title.indexOf(' ↔ ');
    const left = title.slice(0, idx).trim();
    const right = title.slice(idx + 3).trim();
    const words = right.split(' ');
    if (words.length > 1) {
      return [`${left} ↔ ${words[0]}`, words.slice(1).join(' ')];
    }
    return [`${left} ↔`, right];
  }

  // 5. 어절 단위 균형 분할 (긴 제목 Fallback)
  const words = title.split(' ');
  if (words.length >= 4) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
  }

  return [title, ''];
}

function renderStructuredTitle(title: string, highlight?: string) {
  const [line1, line2] = formatTwoLineTitle(title);

  const renderHighlightedText = (text: string) => {
    if (!highlight || !text.includes(highlight)) {
      return text;
    }
    const [before, ...rest] = text.split(highlight);
    const after = rest.join(highlight);
    return (
      <>
        {before}
        <span className="text-[#FF4200]">{highlight}</span>
        {after}
      </>
    );
  };

  if (!line2) {
    return <span className="block whitespace-normal md:whitespace-nowrap">{renderHighlightedText(line1)}</span>;
  }

  return (
    <>
      <span className="block whitespace-normal md:whitespace-nowrap">{renderHighlightedText(line1)}</span>
      <span className="block mt-1 sm:mt-1.5 whitespace-normal md:whitespace-nowrap">{renderHighlightedText(line2)}</span>
    </>
  );
}

function renderCategoryMasterStage(category: string, toolId: string) {
  if (category === 'video') {
    let mode: 'mount' | 'keyframe' | 'scrubber' | 'stream' | 'export' = 'mount';
    if (toolId.includes('trim') || toolId.includes('cut') || toolId.includes('speed') || toolId.includes('fps')) {
      mode = 'scrubber';
    } else if (toolId.includes('keyframe') || toolId.includes('frame') || toolId.includes('gif')) {
      mode = 'keyframe';
    } else if (toolId.includes('convert') || toolId.includes('compress') || toolId.includes('export')) {
      mode = 'export';
    } else if (toolId.includes('merge') || toolId.includes('stream') || toolId.includes('concat')) {
      mode = 'stream';
    }
    return <SnapCutVideoMotionBackground mode={mode} className="w-full h-full" />;
  }

  if (category === 'audio') {
    let mode: 'decode' | 'spectrum' | 'codec' | 'loudnorm' | 'export' = 'decode';
    if (toolId.includes('trim') || toolId.includes('cut') || toolId.includes('pitch')) {
      mode = 'decode';
    } else if (toolId.includes('spectrum') || toolId.includes('freq') || toolId.includes('noise')) {
      mode = 'spectrum';
    } else if (toolId.includes('convert') || toolId.includes('codec')) {
      mode = 'codec';
    } else if (toolId.includes('loudnorm') || toolId.includes('normalize') || toolId.includes('volume')) {
      mode = 'loudnorm';
    } else if (toolId.includes('metadata') || toolId.includes('tag') || toolId.includes('export')) {
      mode = 'export';
    }
    return <SnapCutAudioMotionBackground mode={mode} className="w-full h-full" />;
  }

  if (category === 'pdf') {
    let mode: 'sandbox' | 'organize' | 'seal' | 'compress' | 'export' = 'sandbox';
    if (toolId.includes('merge') || toolId.includes('organize') || toolId.includes('split') || toolId.includes('reorder')) {
      mode = 'organize';
    } else if (toolId.includes('sign') || toolId.includes('seal') || toolId.includes('protect') || toolId.includes('redact')) {
      mode = 'seal';
    } else if (toolId.includes('compress') || toolId.includes('shrink') || toolId.includes('linearize')) {
      mode = 'compress';
    } else if (toolId.includes('pdfa') || toolId.includes('export') || toolId.includes('convert')) {
      mode = 'export';
    }
    return <SnapCutPdfMotionBackground mode={mode} className="w-full h-full" />;
  }

  if (category === 'files') {
    let mode: 'spreadsheet' | 'ast' | 'chunk' | 'deflate' | 'vault' = 'spreadsheet';
    if (toolId.includes('csv') || toolId.includes('excel') || toolId.includes('sheet')) {
      mode = 'spreadsheet';
    } else if (toolId.includes('json') || toolId.includes('ast') || toolId.includes('xml') || toolId.includes('yaml')) {
      mode = 'ast';
    } else if (toolId.includes('split') || toolId.includes('chunk')) {
      mode = 'chunk';
    } else if (toolId.includes('zip') || toolId.includes('compress') || toolId.includes('deflate')) {
      mode = 'deflate';
    } else if (toolId.includes('unzip') || toolId.includes('extract') || toolId.includes('vault')) {
      mode = 'vault';
    }
    return <SnapCutArchiveMotionBackground mode={mode} className="w-full h-full" />;
  }

  // default: image
  let mode: 'alpha' | 'product' | 'stamp' | 'batch' | 'sdk' = 'alpha';
  if (toolId.includes('remove-bg') || toolId.includes('cutout') || toolId.includes('crop') || toolId.includes('hair')) {
    mode = 'alpha';
  } else if (toolId.includes('shadow') || toolId.includes('product') || toolId.includes('commerce') || toolId.includes('resize')) {
    mode = 'product';
  } else if (toolId.includes('stamp') || toolId.includes('vector') || toolId.includes('svg') || toolId.includes('watermark')) {
    mode = 'stamp';
  } else if (toolId.includes('batch') || toolId.includes('bulk') || toolId.includes('compress')) {
    mode = 'batch';
  }
  return <SnapCutImageMotionBackground mode={mode} className="w-full h-full" />;
}

export function UniversalShowcaseHarness({ spec, toolName, locale = 'ko' }: UniversalShowcaseHarnessProps) {
  return (
    <div className="w-full relative py-8 sm:py-12 space-y-8">
      {/* ── Section Header with Unified Swiss Typography & Signature Orange Highlight ── */}
      <div className="max-w-5xl mx-auto text-center space-y-3 px-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-[#FF4200] backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-wider uppercase">
            {spec.badge} · LIVE SHOWCASE
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[38px] xl:text-[42px] font-black text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.25] break-keep">
          {renderStructuredTitle(spec.title, spec.differentiatorsHeadline?.highlight)}
        </h2>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed mt-2.5">
          {spec.subtitle}
        </p>
      </div>

      {/* ── Category Specific Interactive Archetype Stage ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/90 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden">
          {/* 🏛️ 스위스 인더스트리얼 미니멀리즘 5대 카테고리 마스터 테크니컬 앰비언트 스테이지 */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-25">
            {renderCategoryMasterStage(spec.category, spec.toolId)}
          </div>

          <div className="relative z-10">
          {spec.toolId === 'find-duplicates' ? (
            <FindDuplicatesShowcaseStage spec={spec} />
          ) : spec.toolId === 'html-to-image' ? (
            <HtmlToImageShowcaseStage spec={spec} />
          ) : spec.toolId === 'image-to-base64' ? (
            <ImageToBase64ShowcaseStage spec={spec} />
          ) : spec.toolId === 'histogram' ? (
            <HistogramShowcaseStage spec={spec} />
          ) : spec.toolId === 'lqip-placeholder' ? (
            <LqipPlaceholderShowcaseStage spec={spec} />
          ) : (spec.toolId === 'merge-pdf' || spec.toolId === 'pdf-merge' || spec.toolId === 'combine-pdf') ? (
            <PdfMergeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'split-pdf' || spec.toolId === 'pdf-split' || spec.toolId === 'extract-pdf' || spec.toolId === 'extract-pages' || spec.toolId === 'remove-pages') ? (
            <PdfSplitShowcaseStage spec={spec} />
          ) : (spec.toolId === 'organize-pdf' || spec.toolId === 'reorder-pdf') ? (
            <PdfOrganizeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-png') ? (
            <PdfToPngShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-jpg') ? (
            <PdfToJpgShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-tiff') ? (
            <PdfToTiffShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-image' || spec.toolId === 'extract-images-from-pdf') ? (
            <PdfToImageShowcaseStage spec={spec} />
          ) : (spec.toolId === 'rotate-pdf' || spec.toolId === 'pdf-rotate') ? (
            <PdfRotateShowcaseStage spec={spec} />
          ) : (spec.toolId === 'watermark-pdf' || spec.toolId === 'pdf-watermark') ? (
            <PdfWatermarkShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-page-numbers' || spec.toolId === 'page-numbers-pdf') ? (
            <PdfNumberingShowcaseStage spec={spec} />
          ) : (spec.toolId === 'flatten-pdf' || spec.toolId === 'pdf-flatten') ? (
            <PdfFlattenShowcaseStage spec={spec} />
          ) : (spec.toolId === 'redact-pdf' || spec.toolId === 'pdf-redact') ? (
            <PdfRedactShowcaseStage spec={spec} />
          ) : (spec.toolId === 'compare-pdf' || spec.toolId === 'pdf-compare') ? (
            <PdfCompareShowcaseStage spec={spec} />
          ) : (spec.toolId === 'protect-pdf' || spec.toolId === 'pdf-protect' || spec.toolId === 'encrypt-pdf') ? (
            <PdfProtectShowcaseStage spec={spec} />
          ) : (spec.toolId === 'unlock-pdf' || spec.toolId === 'pdf-unlock' || spec.toolId === 'decrypt-pdf') ? (
            <PdfUnlockShowcaseStage spec={spec} />
          ) : (spec.toolId === 'compress-pdf' || spec.toolId === 'pdf-compress') ? (
            <PdfCompressShowcaseStage spec={spec} />
          ) : (spec.toolId === 'repair-pdf' || spec.toolId === 'pdf-repair') ? (
            <PdfRepairShowcaseStage spec={spec} />
          ) : (spec.toolId === 'linearize-pdf' || spec.toolId === 'pdf-linearize') ? (
            <PdfLinearizeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'grayscale-pdf' || spec.toolId === 'pdf-grayscale') ? (
            <PdfGrayscaleShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdfa-convert' || spec.toolId === 'pdf-pdfa' || spec.toolId === 'convert-pdfa') ? (
            <PdfPdfaShowcaseStage spec={spec} />
          ) : (spec.toolId === 'crop-pdf' || spec.toolId === 'pdf-crop') ? (
            <PdfCropShowcaseStage spec={spec} />
          ) : (spec.toolId === 'nup-pdf' || spec.toolId === 'pdf-nup') ? (
            <PdfNupShowcaseStage spec={spec} />
          ) : (spec.toolId === 'booklet-pdf' || spec.toolId === 'pdf-booklet') ? (
            <PdfBookletShowcaseStage spec={spec} />
          ) : (spec.toolId === 'ocr-pdf' || spec.toolId === 'pdf-ocr') ? (
            <PdfOcrShowcaseStage spec={spec} />
          ) : (spec.toolId === 'word-to-pdf' || spec.toolId === 'docx-to-pdf') ? (
            <PdfWordToPdfShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-word' || spec.toolId === 'pdf-docx') ? (
            <PdfToWordShowcaseStage spec={spec} />
          ) : (spec.toolId === 'excel-to-pdf' || spec.toolId === 'xlsx-to-pdf') ? (
            <PdfExcelToPdfShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-excel' || spec.toolId === 'pdf-xlsx') ? (
            <PdfToExcelShowcaseStage spec={spec} />
          ) : (spec.toolId === 'ppt-to-pdf' || spec.toolId === 'pptx-to-pdf') ? (
            <PdfPptToPdfShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-ppt' || spec.toolId === 'pdf-pptx') ? (
            <PdfToPptShowcaseStage spec={spec} />
          ) : (spec.toolId === 'html-to-pdf' || spec.toolId === 'web-to-pdf') ? (
            <PdfHtmlToPdfShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-html' || spec.toolId === 'pdf-html') ? (
            <PdfToHtmlShowcaseStage spec={spec} />
          ) : (spec.toolId === 'txt-to-pdf' || spec.toolId === 'text-to-pdf') ? (
            <PdfTxtToPdfShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pdf-to-text' || spec.toolId === 'pdf-txt') ? (
            <PdfToTextShowcaseStage spec={spec} />
          ) : (spec.toolId === 'markdown-to-pdf' || spec.toolId === 'md-to-pdf') ? (
            <PdfMarkdownToPdfShowcaseStage spec={spec} />
          ) : (spec.toolId === 'markdown-to-docx' || spec.toolId === 'md-to-docx' || spec.toolId === 'markdown-to-word') ? (
            <PdfMarkdownToDocxShowcaseStage spec={spec} />
          ) : (spec.toolId === 'markdown-to-html' || spec.toolId === 'md-to-html') ? (
            <PdfMarkdownToHtmlShowcaseStage spec={spec} />
          ) : (spec.toolId === 'epub-convert' || spec.toolId === 'epub-to-pdf') ? (
            <PdfEpubConvertShowcaseStage spec={spec} />
          ) : (spec.toolId === 'to-epub' || spec.toolId === 'pdf-to-epub') ? (
            <PdfToEpubShowcaseStage spec={spec} />
          ) : (spec.toolId === 'trim-video' || spec.toolId === 'video-trim') ? (
            <VideoTrimShowcaseStage spec={spec} />
          ) : (spec.toolId === 'crop-video' || spec.toolId === 'video-crop') ? (
            <VideoCropShowcaseStage spec={spec} />
          ) : (spec.toolId === 'resize-video' || spec.toolId === 'video-resize') ? (
            <VideoResizeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'rotate-video' || spec.toolId === 'video-rotate') ? (
            <VideoRotateShowcaseStage spec={spec} />
          ) : (spec.toolId === 'mute-video' || spec.toolId === 'video-mute') ? (
            <VideoMuteShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-speed' || spec.toolId === 'speed-video') ? (
            <VideoSpeedShowcaseStage spec={spec} />
          ) : (spec.toolId === 'change-fps' || spec.toolId === 'video-fps' || spec.toolId === 'fps-change') ? (
            <VideoChangeFpsShowcaseStage spec={spec} />
          ) : (spec.toolId === 'reverse-video' || spec.toolId === 'video-reverse') ? (
            <VideoReverseShowcaseStage spec={spec} />
          ) : (spec.toolId === 'loop-video' || spec.toolId === 'video-loop' || spec.toolId === 'infinite-video') ? (
            <VideoLoopShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-color' || spec.toolId === 'color-video' || spec.toolId === 'video-filters' || spec.toolId === 'video-filter' || spec.toolId === 'filter-video') ? (
            <VideoColorShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-loudnorm' || spec.toolId === 'loudnorm-video' || spec.toolId === 'audio-loudnorm') ? (
            <VideoLoudnormShowcaseStage spec={spec} />
          ) : (spec.toolId === 'convert-video' || spec.toolId === 'video-convert' || spec.toolId === 'video-to-mp4') ? (
            <VideoConvertShowcaseStage spec={spec} />
          ) : (spec.toolId === 'compress-video' || spec.toolId === 'video-compress') ? (
            <VideoCompressShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-to-gif' || spec.toolId === 'gif-video' || spec.toolId === 'video-gif') ? (
            <VideoToGifShowcaseStage spec={spec} />
          ) : (spec.toolId === 'gif-to-video' || spec.toolId === 'gif-video-convert') ? (
            <GifToVideoShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-to-webp' || spec.toolId === 'video-webp') ? (
            <VideoToWebpShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-to-frames' || spec.toolId === 'extract-frames' || spec.toolId === 'video-frames') ? (
            <VideoToFramesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'aspect-pad' || spec.toolId === 'video-pad' || spec.toolId === 'pad-video') ? (
            <VideoAspectPadShowcaseStage spec={spec} />
          ) : (spec.toolId === 'blur-pad' || spec.toolId === 'video-blur-pad') ? (
            <VideoBlurPadShowcaseStage spec={spec} />
          ) : (spec.toolId === 'watermark-video' || spec.toolId === 'video-watermark') ? (
            <VideoWatermarkShowcaseStage spec={spec} />
          ) : (spec.toolId === 'stabilize-video' || spec.toolId === 'video-stabilize' || spec.toolId === 'video-stabilizer') ? (
            <VideoStabilizeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'merge-videos' || spec.toolId === 'video-merge' || spec.toolId === 'concat-videos') ? (
            <VideoMergeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'replace-audio' || spec.toolId === 'video-replace-audio' || spec.toolId === 'video-bgm') ? (
            <VideoReplaceAudioShowcaseStage spec={spec} />
          ) : (spec.toolId === 'images-to-video' || spec.toolId === 'image-to-video' || spec.toolId === 'photo-to-video' || spec.toolId === 'timelapse-video') ? (
            <VideoImagesToVideoShowcaseStage spec={spec} />
          ) : (spec.toolId === 'auto-subtitles' || spec.toolId === 'video-subtitles' || spec.toolId === 'ai-subtitles') ? (
            <VideoAutoSubtitlesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'burn-subtitles' || spec.toolId === 'hardsub-video' || spec.toolId === 'video-burn-subtitles') ? (
            <VideoBurnSubtitlesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'embed-subtitles' || spec.toolId === 'video-embed-subtitles' || spec.toolId === 'soft-subtitles') ? (
            <VideoEmbedSubtitlesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'extract-subtitles' || spec.toolId === 'video-extract-subtitles' || spec.toolId === 'demux-subtitles') ? (
            <VideoExtractSubtitlesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'video-metadata' || spec.toolId === 'strip-metadata' || spec.toolId === 'clean-metadata') ? (
            <VideoMetadataShowcaseStage spec={spec} />
          ) : (spec.toolId === 'trim-audio' || spec.toolId === 'audio-trim' || spec.toolId === 'cut-audio') ? (
            <AudioTrimShowcaseStage spec={spec} />
          ) : (spec.toolId === 'extract-audio' || spec.toolId === 'audio-extract' || spec.toolId === 'video-to-mp3') ? (
            <AudioExtractShowcaseStage spec={spec} />
          ) : (spec.toolId === 'volume-adjust' || spec.toolId === 'audio-volume' || spec.toolId === 'adjust-volume') ? (
            <AudioVolumeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'normalize-audio' || spec.toolId === 'audio-normalize' || spec.toolId === 'audio-loudnorm') ? (
            <AudioNormalizeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'fade-audio' || spec.toolId === 'audio-fade' || spec.toolId === 'fade-in-out') ? (
            <AudioFadeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'audio-speed' || spec.toolId === 'change-audio-speed' || spec.toolId === 'speed-audio') ? (
            <AudioSpeedShowcaseStage spec={spec} />
          ) : (spec.toolId === 'pitch-shift' || spec.toolId === 'change-pitch' || spec.toolId === 'audio-pitch') ? (
            <AudioPitchShowcaseStage spec={spec} />
          ) : (spec.toolId === 'reverse-audio' || spec.toolId === 'audio-reverse' || spec.toolId === 'backmask-audio') ? (
            <AudioReverseShowcaseStage spec={spec} />
          ) : (spec.toolId === 'audio-channels' || spec.toolId === 'stereo-to-mono' || spec.toolId === 'channel-pan') ? (
            <AudioChannelsShowcaseStage spec={spec} />
          ) : (spec.toolId === 'silence-removal' || spec.toolId === 'remove-silence' || spec.toolId === 'cut-silence') ? (
            <AudioSilenceShowcaseStage spec={spec} />
          ) : (spec.toolId === 'noise-reduction' || spec.toolId === 'denoise-audio' || spec.toolId === 'reduce-noise') ? (
            <AudioNoiseShowcaseStage spec={spec} />
          ) : (spec.toolId === 'convert-audio' || spec.toolId === 'audio-convert' || spec.toolId === 'convert') ? (
            <AudioConvertShowcaseStage spec={spec} />
          ) : (spec.toolId === 'ringtone-maker' || spec.toolId === 'make-ringtone' || spec.toolId === 'ringtone') ? (
            <AudioRingtoneShowcaseStage spec={spec} />
          ) : (spec.toolId === 'transcribe-audio' || spec.toolId === 'audio-transcribe' || spec.toolId === 'speech-to-text' || spec.toolId === 'stt') ? (
            <AudioTranscribeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'merge-audio' || spec.toolId === 'audio-merge' || spec.toolId === 'combine-audio' || spec.toolId === 'join-audio') ? (
            <AudioMergeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'split-audio' || spec.toolId === 'audio-split' || spec.toolId === 'cut-audio' || spec.toolId === 'slice-audio') ? (
            <AudioSplitShowcaseStage spec={spec} />
          ) : (spec.toolId === 'waveform-image' || spec.toolId === 'audio-waveform-image' || spec.toolId === 'audio-waveform' || spec.toolId === 'soundwave-image') ? (
            <AudioWaveformImageShowcaseStage spec={spec} />
          ) : (spec.toolId === 'audio-metadata' || spec.toolId === 'music-metadata' || spec.toolId === 'id3-tag' || spec.toolId === 'edit-id3') ? (
            <AudioMetadataShowcaseStage spec={spec} />
          ) : (spec.toolId === 'csv-excel' || spec.toolId === 'excel-csv' || spec.toolId === 'csv-to-excel' || spec.toolId === 'excel-to-csv') ? (
            <CsvExcelShowcaseStage spec={spec} />
          ) : (spec.toolId === 'csv-json' || spec.toolId === 'csv-to-json' || spec.toolId === 'json-csv') ? (
            <CsvJsonShowcaseStage spec={spec} />
          ) : (spec.toolId === 'json-xml' || spec.toolId === 'json-to-xml' || spec.toolId === 'xml-json' || spec.toolId === 'xml-to-json') ? (
            <JsonXmlShowcaseStage spec={spec} />
          ) : (spec.toolId === 'xml-to-csv' || spec.toolId === 'xml-csv' || spec.toolId === 'flatten-xml') ? (
            <XmlCsvShowcaseStage spec={spec} />
          ) : (spec.toolId === 'yaml-json' || spec.toolId === 'yaml-to-json' || spec.toolId === 'json-yaml' || spec.toolId === 'json-to-yaml') ? (
            <YamlJsonShowcaseStage spec={spec} />
          ) : (spec.toolId === 'split-csv' || spec.toolId === 'csv-split' || spec.toolId === 'chunk-csv') ? (
            <CsvSplitShowcaseStage spec={spec} />
          ) : (spec.toolId === 'merge-csvs' || spec.toolId === 'csv-merge' || spec.toolId === 'combine-csv') ? (
            <CsvMergeShowcaseStage spec={spec} />
          ) : (spec.toolId === 'chart-maker' || spec.toolId === 'csv-chart' || spec.toolId === 'create-chart') ? (
            <CsvChartMakerShowcaseStage spec={spec} />
          ) : (spec.toolId === 'zip-files' || spec.toolId === 'create-zip' || spec.toolId === 'zip' || spec.toolId === 'compress-zip' || spec.toolId === 'zip-compress') ? (
            <ZipFilesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'unzip-files' || spec.toolId === 'extract-zip' || spec.toolId === 'unzip' || spec.toolId === 'uncompress-zip' || spec.toolId === 'decompress-zip') ? (
            <UnzipFilesShowcaseStage spec={spec} />
          ) : (spec.toolId === 'image-to-pdf' || spec.toolId.endsWith('-to-pdf')) ? (
            <ImageToPdfShowcaseStage spec={spec} />
          ) : spec.archetype === 'image-slider' ? (
            <ImageSliderStage spec={spec} />
          ) : spec.archetype === 'video-player' ? (
            <VideoPlayerStage spec={spec} />
          ) : spec.archetype === 'audio-wave' ? (
            <AudioWaveStage spec={spec} />
          ) : spec.archetype === 'pdf-doc' ? (
            <PdfDocStage spec={spec} />
          ) : spec.archetype === 'file-diff' ? (
            <FileDiffStage spec={spec} />
          ) : null}
          </div>

          {/* Bottom Telemetry Footer */}
          <div className="hidden px-6 py-4 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>
                {!locale || locale === 'ko' || locale.startsWith('ko-')
                  ? 'HTTPS 전송 처리 (약 1시간 후 자동 삭제)'
                  : spec.engineBadge}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-md bg-orange-50 dark:bg-orange-950/50 border border-orange-200/60 dark:border-orange-800/40 text-[#FF4200] font-mono text-[11px] font-bold">
                {spec.showcase.metricTag}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                {spec.engineBadge}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 1. Image Slider Stage (adjust-colors 등: remove-background 플래그십 수준 100% 무결 승격) ──
function ImageSliderStage({ spec }: { spec: ToolPrecisionSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(4);
  const [isDragging, setIsDragging] = useState(false);
  const sweepTweenRef = useRef<gsap.core.Tween | null>(null);
  const hasSweptRef = useRef(false);

  // 사용자 인터랙션 시작 시 진행 중인 GSAP 스윕 애니메이션 즉각 인터럽트 처리
  const interruptSweep = useCallback(() => {
    if (sweepTweenRef.current) {
      sweepTweenRef.current.kill();
      sweepTweenRef.current = null;
    }
  }, []);

  // 4% 극단 좌측에서 50% 중앙으로 시원하게 펼쳐지는 GSAP 시네마틱 스윕
  const triggerSweep = useCallback(() => {
    if (hasSweptRef.current) return;
    hasSweptRef.current = true;

    setSliderPos(3);
    const sweepObj = { pos: 3 };
    const sweepTween = gsap.to(sweepObj, {
      pos: 50,
      duration: 1.35,
      delay: 0.15,
      ease: 'power2.out',
      onUpdate: () => {
        setSliderPos(sweepObj.pos);
      },
    });
    sweepTweenRef.current = sweepTween;
  }, []);

  // 소비자가 해당 쇼케이스 영역에 시선/스크롤이 도달한 바로 그 순간에 3% -> 50% 자동 스윕 발동
  useEffect(() => {
    hasSweptRef.current = false;
    setSliderPos(3);

    if (!containerRef.current) return;

    const scrollerEl = document.getElementById('main-content') || window;
    let st: ScrollTrigger | null = null;

    try {
      st = ScrollTrigger.create({
        trigger: containerRef.current,
        scroller: scrollerEl,
        start: 'top 85%',
        onEnter: () => {
          triggerSweep();
        },
      });
    } catch {
      // ignore
    }

    // ScrollTrigger와 함께 뷰포트 가시화 100% 보장을 위한 IntersectionObserver 이중 바인딩
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerSweep();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);

    return () => {
      st?.kill();
      observer.disconnect();
      if (sweepTweenRef.current) {
        sweepTweenRef.current.kill();
      }
    };
  }, [spec.toolId, triggerSweep]);

  // 50% 중앙 정밀 마그네틱 스냅 반경 (48.0% ~ 52.0% 진입 시 50.0%로 스냅)
  const SNAP_CENTER = 50;
  const SNAP_THRESHOLD = 2.0;
  const isSnapped = Math.abs(sliderPos - SNAP_CENTER) <= 0.2;

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    let percent = Math.max(2, Math.min(98, (x / rect.width) * 100));

    // 중앙 50% 정밀 마그네틱 스냅
    if (Math.abs(percent - SNAP_CENTER) <= SNAP_THRESHOLD) {
      percent = SNAP_CENTER;
    }
    setSliderPos(percent);
  }, []);

  // 윈도우 전역 드래그 리스너 바인딩
  useEffect(() => {
    const handleGlobalPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0]?.clientX : (e as MouseEvent).clientX;
      if (typeof clientX === 'number') {
        updatePosition(clientX);
      }
    };

    const handleGlobalPointerUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleGlobalPointerMove);
      window.addEventListener('mouseup', handleGlobalPointerUp);
      window.addEventListener('touchmove', handleGlobalPointerMove);
      window.addEventListener('touchend', handleGlobalPointerUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleGlobalPointerMove);
      window.removeEventListener('mouseup', handleGlobalPointerUp);
      window.removeEventListener('touchmove', handleGlobalPointerMove);
      window.removeEventListener('touchend', handleGlobalPointerUp);
    };
  }, [isDragging, updatePosition]);

  const isToPngTool = spec.toolId.endsWith('-to-png') || spec.toolId === 'image-to-png';
  const isToJpgTool = spec.toolId.endsWith('-to-jpg') || spec.toolId === 'image-to-jpg';
  const isToWebpAvifTool = spec.toolId.endsWith('-to-webp') || spec.toolId.endsWith('-to-avif') || spec.toolId === 'convert' || spec.toolId === 'image-convert';

  const defaultBeforeImg = isToPngTool
    ? '/assets/showcase/sneaker_product_before.jpg'
    : isToJpgTool
    ? '/assets/showcase/sneaker_product_after.png'
    : 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80';

  const defaultAfterImg = isToPngTool
    ? '/assets/showcase/sneaker_product_after.png'
    : isToJpgTool
    ? '/assets/showcase/sneaker_product_before.jpg'
    : defaultBeforeImg;

  const beforeImg = spec.showcase.beforeImg || defaultBeforeImg;
  const afterImg = spec.showcase.afterImg || defaultAfterImg;

  const isRemoveBgTool = spec.toolId === 'remove-bg' || spec.toolId === 'remove-background' || spec.toolId === 'bg-remove';
  const isRemoveGifBgTool = spec.toolId === 'remove-gif-background' || spec.toolId.includes('remove-gif');
  const isRotateTool = spec.toolId === 'rotate' || spec.toolId.includes('rotate') || spec.toolId.includes('mirror') || spec.toolId.includes('flip');
  const isPadTool = spec.toolId === 'image-pad' || spec.toolId.includes('pad');
  const isSplitTool = spec.toolId === 'split' || spec.toolId.includes('slice') || spec.toolId.includes('grid-split');
  const isCompressTool = spec.toolId === 'compress' || spec.toolId === 'image-compress' || spec.toolId.includes('compress');
  const isConvertTool = spec.toolId === 'convert' || spec.toolId === 'image-convert' || spec.toolId.includes('convert-image') || spec.toolId.includes('transcode');
  const isPixelateTool = spec.toolId === 'pixelate' || spec.toolId.includes('pixelate') || spec.toolId.includes('mosaic');
  const isVignetteTool = spec.toolId === 'vignette' || spec.toolId.includes('vignette');
  const isSharpenTool = spec.toolId === 'sharpening' || spec.toolId.includes('sharpen');
  const isNoiseRemovalTool = spec.toolId === 'noise-removal' || spec.toolId.includes('denoise');
  const isReplaceColorTool = spec.toolId === 'replace-color' || spec.toolId.includes('replace-color');
  const isColorBlindTool = spec.toolId === 'color-blindness' || spec.toolId.includes('color-blind');
  const isDuotoneTool = spec.toolId === 'duotone' || spec.toolId.includes('duotone');
  const isRestorePhotoTool = spec.toolId === 'restore-photo' || spec.toolId.includes('restore-photo');
  const isColorizeTool = spec.toolId === 'colorize' || spec.toolId.includes('colorize');
  const isBlurFacesTool = spec.toolId === 'blur-faces' || spec.toolId === 'face-blur' || spec.toolId.includes('blur-face');
  const isBlurBgTool = spec.toolId === 'blur-background' || spec.toolId.includes('blur-back');
  const isEraseObjTool = spec.toolId === 'erase-object' || spec.toolId.includes('object-removal') || spec.toolId.includes('erase-obj');
  const isEnhanceFacesTool = spec.toolId === 'enhance-faces' || spec.toolId.includes('enhance-face');
  const isBeautifyTool = spec.toolId === 'beautify' || spec.toolId.includes('beautify');
  const isRedEyeTool = spec.toolId === 'red-eye-removal' || spec.toolId.includes('red-eye');
  const isBgReplaceTool = spec.toolId === 'background-replace' || spec.toolId === 'bg-replace';
  const isWatermarkTextTool = spec.toolId === 'watermark-text';
  const isTextOverlayTool = spec.toolId === 'text-overlay';
  const isComposeTool = spec.toolId === 'compose' || spec.toolId.includes('blend');
  const isMemeTool = spec.toolId === 'meme-generator' || spec.toolId.includes('meme');
  const isTransparencyFixerTool = spec.toolId === 'transparency-fixer' || spec.toolId.includes('transparency');
  const isPassportTool = spec.toolId === 'passport-photo' || spec.toolId.includes('passport');
  const isFaviconTool = spec.toolId === 'favicon' || spec.toolId.includes('favicon');
  const isVectorizeTool = spec.toolId === 'vectorize' || spec.toolId.includes('vector') || spec.toolId.endsWith('-to-svg');
  const isPdfToImgTool = spec.toolId.startsWith('pdf-to-');
  const isOcrTool = spec.toolId === 'ocr' || spec.toolId.includes('ocr');
  const isOutpaintTool = spec.toolId === 'ai-canvas-expand' || spec.toolId.includes('outpaint') || spec.toolId.includes('expand');
  const isContentAwareTool = spec.toolId === 'content-aware-resize' || spec.toolId.includes('content-aware') || spec.toolId.includes('seam-carv');
  const isCompareTool = spec.toolId === 'compare' || spec.toolId.includes('diff');
  const isCollageTool = spec.toolId === 'collage' || spec.toolId.includes('collage');
  const isStitchTool = spec.toolId === 'stitch' || spec.toolId.includes('stitch');
  const isBorderTool = spec.toolId === 'border' || spec.toolId.includes('frame');
  const isRoundedCornersTool = spec.toolId === 'rounded-corners' || spec.toolId.includes('rounded-corners') || spec.toolId.includes('round-corners');
  const isCircleCropTool = spec.toolId === 'circle-crop' || spec.toolId.includes('circle-crop');
  const isSmartCropTool = spec.toolId === 'smart-crop' || spec.toolId.includes('smart-crop');
  const isSpriteSheetTool = spec.toolId === 'sprite-sheet' || spec.toolId.includes('sprite');
  const isQrGenerateTool = spec.toolId === 'qr-generate' || spec.toolId.includes('qr-gen');
  const isBarcodeReadTool = spec.toolId === 'barcode-read' || spec.toolId.includes('barcode-read');
  const isBarcodeGenerateTool = spec.toolId === 'barcode-generate' || spec.toolId.includes('barcode-gen');
  const isColorPaletteTool = spec.toolId === 'color-picker' || spec.toolId === 'color-palette' || spec.toolId.includes('palette') || spec.toolId.includes('color-picker');
  const isWatermarkImageTool = spec.toolId === 'watermark-image' || spec.toolId.includes('watermark-img') || spec.toolId.includes('watermark-image');
  const isInfoTool = spec.toolId === 'info' || spec.toolId.includes('info');
  const isOptimizeForWebTool = spec.toolId === 'optimize-for-web' || spec.toolId.includes('optimize-for-web');
  const isStripMetadataTool = spec.toolId === 'strip-metadata' || spec.toolId.includes('strip-meta') || spec.toolId.includes('remove-meta');
  const isEditMetadataTool = spec.toolId === 'edit-metadata' || spec.toolId.includes('edit-meta');
  const isBulkRenameTool = spec.toolId === 'bulk-rename' || spec.toolId.includes('bulk-rename');
  const isImageToPdfTool = spec.toolId === 'image-to-pdf' || spec.toolId.includes('image-to-pdf') || spec.toolId.includes('images-to-pdf') || spec.toolId.includes('jpg-to-pdf') || spec.toolId.endsWith('-to-pdf');
  const isGifWebpTool = spec.toolId === 'gif-webp' || spec.toolId.includes('gif-to-webp');
  const isSvgToRasterTool = spec.toolId === 'svg-to-raster' || spec.toolId.includes('svg-to-raster') || spec.toolId.endsWith('-to-raster');
  const isGifToolsTool = spec.toolId === 'gif-tools' || spec.toolId.includes('gif-tools');

  if (isFaviconTool) {
    return <FaviconShowcaseStage />;
  }
  if (isStripMetadataTool) {
    return <StripMetadataShowcaseStage spec={spec} />;
  }
  if (isEditMetadataTool) {
    return <EditMetadataShowcaseStage spec={spec} />;
  }
  if (isBulkRenameTool) {
    return <BulkRenameShowcaseStage spec={spec} />;
  }

  const showCheckerboard = spec.showcase.hasCheckerboard || isRemoveBgTool || isRemoveGifBgTool || isRoundedCornersTool || isCircleCropTool || isToPngTool || isToJpgTool || isSpriteSheetTool || isSvgToRasterTool;

  return (
    <div
      ref={containerRef}
      onMouseDown={(e) => {
        interruptSweep();
        setIsDragging(true);
        updatePosition(e.clientX);
      }}
      onTouchStart={(e) => {
        interruptSweep();
        setIsDragging(true);
        if (e.touches[0]) updatePosition(e.touches[0].clientX);
      }}
      className={cn(
        "relative w-full h-[360px] sm:h-[460px] md:h-[540px] overflow-hidden select-none cursor-col-resize group",
        showCheckerboard ? "bg-[#0b0f17]" : "bg-slate-900"
      )}
      style={
        showCheckerboard
          ? {
              backgroundImage:
                "repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%)",
              backgroundSize: "20px 20px",
            }
          : undefined
      }
    >
      {/* 🏛️ 스위스 인더스트리얼 이미지 테크니컬 마스터 배경 엔진 상속 */}
      <SnapCutImageMotionBackground
        mode={
          isRemoveBgTool || isRemoveGifBgTool
            ? 'alpha'
            : isPadTool || isRotateTool
            ? 'product'
            : isSplitTool || isCompressTool
            ? 'batch'
            : 'alpha'
        }
        className="opacity-40 pointer-events-none"
      />
      {/* 42. 움직이는 GIF 배경 제거기 (remove-gif-background): 타임라인 키프레임 인디케이터 */}
      <style>{`
        @keyframes gifTimelineBar {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        .animate-gif-timeline {
          animation: gifTimelineBar 2.4s linear infinite;
        }
      `}</style>

      {/* Layer 1: AFTER (기능 특화 결과 레이어 - Base) */}
      {/* 패딩 도구 전용: 감성 블러 캔버스 배경 레이어 */}
      {isPadTool && (
        <img
          src={afterImg}
          alt="Blur Canvas Background"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-50"
          draggable={false}
        />
      )}

      {/* 움직이는 GIF 도구: 상단 타임라인 2.4s 루프 인디케이터 바 */}
      {(isRemoveGifBgTool || isGifToolsTool) && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-25 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-amber-500 via-[#FF4200] to-sky-400 animate-gif-timeline" />
        </div>
      )}

      {/* 움직이는 GIF 배경 제거기 전용: 프레임 1:1 완벽 동기화 단일 캔버스 모션 엔진 */}
      {isRemoveGifBgTool && (
        <SyncMotionCanvas sliderPos={sliderPos} />
      )}

      {/* 움직이는 GIF 배경 제거기: AI 모션 트래킹 락온 박스 (24 FPS 지능형 바운딩) */}
      {isRemoveGifBgTool && (
        <div className="absolute inset-0 pointer-events-none z-15 flex items-center justify-center p-6 sm:p-10">
          <div className="w-[56%] sm:w-[42%] h-[74%] border border-dashed border-emerald-400/40 rounded-2xl relative">
            <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-emerald-400" />
            <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-emerald-400" />
            <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-emerald-400" />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-emerald-400" />
            <div className="absolute -top-3 left-4 px-2 py-0.5 rounded bg-black/85 border border-emerald-400/50 text-emerald-300 text-[9px] font-mono font-bold flex items-center gap-1 shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>TEMPORAL MATTING · FRAME PREVIEW</span>
            </div>
          </div>
        </div>
      )}
      {/* PNG to JPG 전용: After는 순백 무광 스튜디오 배경 백드롭 */}
      {isToJpgTool && (
        <div className="absolute inset-0 bg-white z-0 pointer-events-none" />
      )}
      {/* 배경 교체 전용: After 피사체 뒤에 깔리는 5600K 앰비언트 모던 스튜디오 백드롭 */}
      {isBgReplaceTool && (
        <div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 40%, #334155 0%, #1e293b 45%, #090d16 100%)',
          }}
        >
          {/* 스튜디오 하단 대리석 바닥 반사 그림자 그라데이션 */}
          <div 
            className="absolute bottom-0 inset-x-0 h-1/2 opacity-75"
            style={{
              background: 'linear-gradient(to top, #020617 0%, rgba(15,23,42,0.85) 50%, transparent 100%)',
            }}
          />
          {/* 스튜디오 인더스트리얼 격자 텍스처 */}
          <div 
            className="absolute inset-0 opacity-25 mix-blend-overlay"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
        </div>
      )}
      {/* 배경 흐리기 (blur-background): F/1.4 대구경 광학 보케 전용 배경 레이어 장착 후 전경에 인물 누끼 배치 */}
      {isBlurBgTool && (
        <img
          src="/assets/showcase/portrait_wide_bokeh_bg.jpg"
          alt="DSLR F/1.4 광학 보케 배경"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          draggable={false}
        />
      )}
      {!isRemoveGifBgTool && (
        <img
          src={afterImg}
          alt={spec.showcase.afterLabel}
          className={cn(
            "absolute inset-0 w-full h-full transition-transform duration-500",
            isBlurBgTool
            ? "object-cover relative z-2"
            : isTransparencyFixerTool
            ? "object-contain p-8 sm:p-14 filter drop-shadow-[0_25px_45px_rgba(0,0,0,0.7)] group-hover:scale-102"
            : (isToPngTool || isToJpgTool || isSvgToRasterTool)
            ? "object-contain p-6 sm:p-10 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)] group-hover:scale-102 relative z-10"
            : isBgReplaceTool
            ? "object-cover group-hover:scale-101 relative z-1 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.75)]"
            : isPadTool
            ? "scale-[0.80] object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
            : isBorderTool
            ? "scale-[0.82] object-cover drop-shadow-[0_25px_50px_rgba(0,0,0,0.55)] rounded-lg"
            : isRoundedCornersTool
            ? "scale-[0.85] object-cover drop-shadow-[0_25px_50px_rgba(0,0,0,0.55)] rounded-[36px]"
            : isCircleCropTool
            ? "scale-[0.80] object-cover drop-shadow-[0_25px_50px_rgba(0,0,0,0.55)] rounded-full aspect-square mx-auto"
            : isCollageTool
            ? "scale-[0.92] object-cover rounded-xl"
            : "object-cover group-hover:scale-101"
        )}
        style={{
          filter: spec.showcase.afterFilter || (spec.toolId === 'adjust-colors'
            ? 'contrast(1.08) saturate(1.18) brightness(1.02)'
            : isSharpenTool
            ? 'contrast(1.18) brightness(1.04)'
            : isReplaceColorTool
            ? 'hue-rotate(180deg) saturate(1.35)'
            : isColorBlindTool
            ? 'sepia(0.85) hue-rotate(160deg) saturate(0.65)'
            : isDuotoneTool
            ? 'sepia(100%) hue-rotate(190deg) saturate(320%) contrast(1.2)'
            : isRestorePhotoTool
            ? 'contrast(1.12) brightness(1.04)'
            : isEnhanceFacesTool
            ? 'contrast(1.12) brightness(1.05) saturate(1.08)'
            : isBgReplaceTool
            ? 'brightness(1.05) contrast(1.08) saturate(1.06)'
            : isPassportTool
            ? 'contrast(1.06) brightness(1.04) saturate(1.05)'
            : isVectorizeTool
            ? 'contrast(1.15) saturate(1.1)'
            : isOcrTool
            ? 'contrast(1.04) brightness(1.02)'
            : isOutpaintTool
            ? 'contrast(1.05) brightness(1.03)'
            : isFaviconTool
            ? 'contrast(1.12) saturate(1.2)'
            : isContentAwareTool
            ? 'contrast(1.04) brightness(1.02)'
            : isCompareTool
            ? 'contrast(1.12) saturate(1.18) brightness(1.04)'
            : isStitchTool
            ? 'contrast(1.06) brightness(1.03)'
            : undefined),
          imageRendering: (isPixelateTool || isBlurFacesTool) ? 'pixelated' : undefined,
        }}
        draggable={false}
      />
      )}

      {/* ── AFTER 특화 시각 오버레이 ── */}
      {/* 1. 패딩 확장기 (image-pad): 확장된 캔버스 패딩 가이드라인 */}
      {isPadTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-[84%] h-[84%] border-2 border-dashed border-emerald-400/90 rounded-2xl shadow-[0_0_24px_rgba(52,211,153,0.35)] flex flex-col justify-between p-3 bg-emerald-500/5">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-1 rounded-md self-start border border-emerald-400/30">
              CANVAS EXPANDED · 여백 확장 프리뷰
            </span>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-semibold text-zinc-300 bg-black/70 px-2 py-0.5 rounded">
                여백 추가 캔버스 프리뷰
              </span>
              <span className="text-[10px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md uppercase tracking-wider">
                ✓ 원본 비율 유지 여백 추가
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. 회전/반전 (rotate): 순수 회전 각도 바른 정렬 완료 (하단 중복 알약 제거) */}

      {/* 3. 그리드 분할 (split): 3x3 인스타그램 타일 분할 가이드 오버레이 */}
      {isSplitTool && (
        <div className="absolute inset-0 pointer-events-none z-10 p-4 sm:p-6">
          <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-2">
            {['01', '02', '03', '04', '05', '06', '07', '08', '09'].map((num) => (
              <div 
                key={num} 
                className="relative border-2 border-white/70 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.4)] flex items-start justify-end p-2 bg-black/15 backdrop-blur-[1px]"
              >
                <span className="text-[9px] font-mono font-black text-white bg-[#FF4200] px-1.5 py-0.5 rounded shadow">
                  TILE #{num}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. 스크린샷 뷰티 프레임 (beautify): 브라우저 윈도우 프레임 & 3D 섀도우 미화 렌더러 */}
      {isBeautifyTool && (
        <div className="absolute inset-4 sm:inset-8 border border-white/30 rounded-2xl pointer-events-none z-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-start p-3 bg-gradient-to-b from-white/10 to-transparent">
          <div className="flex items-center gap-1.5 pb-2 border-b border-white/15">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/90 shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90 shadow-sm" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 shadow-sm" />
            <span className="ml-2 text-[9px] font-mono font-bold text-white/70">beautified-capture.png</span>
          </div>
        </div>
      )}

      {/* 5. 비네팅 (vignette): 래디얼 섀도우 마스크 (하단 중복 알약 제거) */}
      {isVignetteTool && (
        <div 
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'radial-gradient(circle at center, transparent 38%, rgba(0,0,0,0.85) 100%)',
          }}
        />
      )}

      {/* 6. 모자이크 픽셀화 (pixelate): 16px 비식별화 격자 오버레이 (하단 중복 알약 제거) */}
      {isPixelateTool && (
        <div 
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.8) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />
      )}

      {/* 13. 흑백 컬러 복원 (colorize): 풀컬러 신경망 복원 HUD */}
      {isColorizeTool && (
        <div className="absolute top-16 right-4 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-sky-400/30 text-sky-300 text-[9px] font-mono font-bold shadow">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          <span>NEURAL CHROMATIC · Lab a*b* 텐서 채색</span>
        </div>
      )}

      {/* 14. 안면 인식 모자이크 (blur-faces): 두 인물 정밀 좌표 16px 가우시안 블러 및 모자이크 실드 */}
      {isBlurFacesTool && (
        <>
          {/* Face 01 (중앙 여성) 실제 모자이크/블러 */}
          <div 
            className="absolute pointer-events-none z-10 flex flex-col justify-between p-1.5 rounded-2xl border border-emerald-400/80 shadow-[0_0_24px_rgba(52,211,153,0.4)] overflow-hidden"
            style={{ 
              left: '49%', 
              top: '16%', 
              width: '10.5%', 
              height: '19%',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              background: 'rgba(16, 185, 129, 0.08)',
            }}
          >
            {/* 픽셀 모자이크 격자 오버레이 */}
            <div 
              className="absolute inset-0 opacity-40 mix-blend-overlay"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.8) 2px, transparent 2px), linear-gradient(to bottom, rgba(0,0,0,0.8) 2px, transparent 2px)',
                backgroundSize: '8px 8px',
              }}
            />
            <span className="text-[8px] font-mono font-black text-white bg-emerald-600 px-1.5 py-0.5 rounded self-start relative z-10 shadow">
              BLURRED
            </span>
            <span className="text-[7px] font-mono font-bold text-emerald-200 bg-black/80 px-1 py-0.5 rounded self-end relative z-10">
              초상권 보호
            </span>
          </div>

          {/* Face 02 (우측 안경 인물) 실제 모자이크/블러 */}
          <div 
            className="absolute pointer-events-none z-10 flex flex-col justify-between p-1.5 rounded-2xl border border-emerald-400/80 shadow-[0_0_24px_rgba(52,211,153,0.4)] overflow-hidden"
            style={{ 
              left: '68%', 
              top: '20%', 
              width: '10.5%', 
              height: '20%',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              background: 'rgba(16, 185, 129, 0.08)',
            }}
          >
            {/* 픽셀 모자이크 격자 오버레이 */}
            <div 
              className="absolute inset-0 opacity-40 mix-blend-overlay"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.8) 2px, transparent 2px), linear-gradient(to bottom, rgba(0,0,0,0.8) 2px, transparent 2px)',
                backgroundSize: '8px 8px',
              }}
            />
            <span className="text-[8px] font-mono font-black text-white bg-emerald-600 px-1.5 py-0.5 rounded self-start relative z-10 shadow">
              BLURRED
            </span>
            <span className="text-[7px] font-mono font-bold text-emerald-200 bg-black/80 px-1 py-0.5 rounded self-end relative z-10">
              초상권 보호
            </span>
          </div>
        </>
      )}

      {/* 15. 배경 보케 (blur-background): DSLR F/1.4 광학 보케 & 피사체 락온 HUD */}
      {isBlurBgTool && (
        <div className="absolute top-16 right-4 pointer-events-none z-15 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-400/40 text-amber-300 text-[9px] font-mono font-bold shadow">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span>OPTICAL BOKEH · F/1.4 대구경 시네마틱 심도</span>
        </div>
      )}

      {/* 16. 객체 지우개 (erase-object): LaMa AI 인페인팅 */}

      {/* 17. 안면 디테일 리터칭 (enhance-faces): 극상 피부결 복원 */}

      {/* 18. 적목 제거 (red-eye-removal): 자연 동공 딥 블랙 복원 HUD */}
      {isRedEyeTool && (
        <div className="absolute top-16 right-4 pointer-events-none z-15 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-emerald-400/30 text-emerald-300 text-[9px] font-mono font-bold shadow">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>AI PUPIL RESTORE · 딥 블랙 & 캐치라이트 복원</span>
        </div>
      )}

      {/* 12. 오래된 사진 복원 (restore-photo): 결함 무손실 복원 HUD */}
      {isRestorePhotoTool && (
        <div className="absolute top-16 right-4 pointer-events-none z-15 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[9px] font-mono font-bold shadow">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span>PHOTO RESTORE · 스크래치·노이즈 보정 프리뷰</span>
        </div>
      )}

      {/* 19. 배경 교체 (background-replace): 럭셔리 모던 스튜디오 백드롭 합성 */}
      {isBgReplaceTool && (
        <>
          {/* 스튜디오 하이라이트 소프트 림라이트 (피사체 상단 앰비언트 글로우) */}
          <div 
            className="absolute inset-0 pointer-events-none z-5 opacity-40 mix-blend-screen"
            style={{
              background: 'radial-gradient(ellipse at 50% 15%, rgba(251, 191, 36, 0.25) 0%, transparent 65%)',
            }}
          />
          {/* 우측 상단 스튜디오 라이트 HUD 태그 */}
          <div className="absolute top-16 right-4 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-amber-400/30 text-amber-300 text-[9px] font-mono font-bold shadow">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span>STUDIO LIGHTING · 5600K 앰비언트</span>
          </div>
        </>
      )}

      {/* 20. 텍스트 워터마크 (watermark-text): 45도 반투명 보안 텍스트 매트릭스 */}
      {isWatermarkTextTool && (
        <div 
          className="absolute inset-0 pointer-events-none select-none flex flex-wrap items-center justify-around gap-10 p-8 overflow-hidden z-5"
          style={{ transform: 'rotate(-25deg) scale(1.3)' }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <span 
              key={i} 
              className="text-white/40 dark:text-white/30 font-mono font-black text-xs sm:text-sm tracking-widest uppercase border border-white/20 px-3 py-1.5 rounded-lg shadow-sm whitespace-nowrap"
            >
              CONFIDENTIAL · © SNAP OTTER
            </span>
          ))}
        </div>
      )}

      {/* 20.5 이미지 로고 워터마크 (watermark-image): 우측 하단 골드/화이트 엠블럼 로고 인장 */}
      {isWatermarkImageTool && (
        <div className="absolute bottom-6 right-6 pointer-events-none z-5">
          <div className="px-4 py-2.5 rounded-2xl bg-black/70 backdrop-blur-md border border-amber-400/40 shadow-2xl flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-black font-black text-xs">
              SO
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-mono font-black text-white tracking-widest uppercase">
                SNAP OTTER OFFICIAL
              </span>
              <span className="text-[8px] font-mono text-amber-300/80">
                ALL RIGHTS RESERVED · 2026
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 21. 감성 타이포그래피 (text-overlay): 하단 시네마틱 반투명 캡션 박스 & 서브픽셀 자막 */}
      {isTextOverlayTool && (
        <div className="absolute inset-0 pointer-events-none z-5 flex flex-col justify-end p-6 sm:p-10">
          <div className="max-w-xl mx-auto w-full bg-black/60 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-center shadow-2xl space-y-1">
            <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-amber-400 uppercase">
              CINEMATIC TRAVEL DIARY · 2026
            </span>
            <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              INTO THE UNKNOWN
            </h3>
            <p className="text-[11px] sm:text-xs font-medium text-white/80 tracking-wide">
              Every moment is a fresh beginning · Captured on 35mm
            </p>
          </div>
        </div>
      )}

      {/* 22. 멀티 레이어 합성 (compose): 32-bit Screen 골든 렌즈 플레어 & 네온 오로라 융합 */}
      {isComposeTool && (
        <>
          <div 
            className="absolute inset-0 pointer-events-none z-5 mix-blend-screen opacity-90"
            style={{
              background: 'radial-gradient(circle at 75% 25%, rgba(251, 191, 36, 0.95) 0%, rgba(245, 158, 11, 0.6) 30%, transparent 65%), radial-gradient(circle at 25% 75%, rgba(6, 182, 212, 0.8) 0%, rgba(147, 51, 234, 0.5) 40%, transparent 60%)',
            }}
          />
          <div 
            className="absolute inset-0 pointer-events-none z-6 mix-blend-color-dodge opacity-45"
            style={{
              background: 'linear-gradient(135deg, transparent 35%, rgba(255, 255, 255, 0.8) 50%, transparent 65%)',
            }}
          />
        </>
      )}

      {/* 23. 밈 짤방 생성기 (meme-generator): 클래식 Impact 볼드 자막 */}
      {isMemeTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 sm:p-8 text-center select-none">
          <h2 
            className="text-xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-wider leading-tight"
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 4px 10px rgba(0,0,0,0.9)',
            }}
          >
            WHEN CODE COMPILES ON FIRST TRY
          </h2>
          <h2 
            className="text-xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-wider leading-tight"
            style={{
              fontFamily: 'Impact, "Arial Black", sans-serif',
              textShadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 4px 10px rgba(0,0,0,0.9)',
            }}
          >
            BUT YOU HAVE NO IDEA WHY
          </h2>
        </div>
      )}

      {/* 24. 웹 맞춤형 원스톱 최적화 (optimize-for-web): PageSpeed 100점 & 85% 절감 HUD */}
      {isOptimizeForWebTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              NEXTGEN WEBP / AVIF · 예시 용량 비교
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              예시 · 웹 속도 최적화
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              웹 최적화 포맷 변환 프리뷰
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              1.2 MB · WEB OPTIMIZED
            </span>
          </div>
        </div>
      )}

      {/* 25. EXIF/GPS 개인정보 완전 삭제 (strip-metadata): 100% 프라이버시 안심 실드 HUD */}
      {isStripMetadataTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              개인정보 보호 · EXIF 메타데이터 삭제
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              ✓ EXIF 제거 완료
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              GPS 위치·기기 시리얼·촬영 일시 제거
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              EXIF METADATA REMOVED
            </span>
          </div>
        </div>
      )}

      {/* 26. 다중 이미지 PDF 묶음 변환 (image-to-pdf): A4 바인딩 고해상도 인쇄용 문서 락온 */}
      {isImageToPdfTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-rose-300 bg-black/85 px-3 py-1 rounded-full border border-rose-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
              ✓ COMPILED SINGLE PDF · A4 300 DPI
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-rose-600 px-2.5 py-1 rounded-md shadow">
              PRINT READY
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              3-PAGE BINDER · 여백 자동 정렬
            </span>
            <span className="text-[9px] font-mono font-bold text-rose-200 bg-black/80 px-2.5 py-0.5 rounded border border-rose-400/30">
              BATCH PACKAGING
            </span>
          </div>
        </div>
      )}

      {/* 27. 이미지 만능 상호 변환기 (convert): 차세대 AVIF/WebP 초고속 트랜스코딩 HUD */}
      {isConvertTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              TRANSCODED · NEXTGEN AVIF
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              예시 · 용량 최적화
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              투명 배경 알파 채널 유지
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              예시 · 420 KB 웹 최적화
            </span>
          </div>
        </div>
      )}

      {/* 28. GIF to WebP 초경량 변환 (gif-webp): 24 FPS 32-bit 애니메이션 HUD */}
      {isGifWebpTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-sky-300 bg-black/85 px-3 py-1 rounded-full border border-sky-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              32-BIT TRUECOLOR ANIMATED WEBP
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-sky-600 px-2.5 py-1 rounded-md shadow">
              예시 · 경량 WebP
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              애니메이션 재생 프리뷰 · 2.1 MB
            </span>
            <span className="text-[9px] font-mono font-bold text-sky-200 bg-black/80 px-2.5 py-0.5 rounded border border-sky-400/30">
              SMOOTH MOTION
            </span>
          </div>
        </div>
      )}

      {/* 29. SVG 벡터 래스터라이즈 (svg-to-raster): 300 DPI 서브픽셀 안티앨리어싱 & 4K 렌더링 HUD */}
      {isSvgToRasterTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              300 DPI SUBPIXEL RASTERIZED · 4K PNG
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              ✓ 표준 포맷 호환
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              32-BIT ALPHA TRANSPARENT · 서브픽셀 스무딩
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              HIGH-RES RASTER
            </span>
          </div>
        </div>
      )}

      {/* 30. 올인원 GIF 툴킷 (gif-tools): 속도 조절 & 60 FPS 스무스 타임라인 HUD */}
      {isGifToolsTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-sky-300 bg-black/85 px-3 py-1 rounded-full border border-sky-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              0.5x~2.0x SPEED & TIMELINE CONTROL
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-sky-600 px-2.5 py-1 rounded-md shadow">
              예시 · 2.8 MB 최적화
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              프레임 분할 및 딜레이 설정
            </span>
            <span className="text-[9px] font-mono font-bold text-sky-200 bg-black/80 px-2.5 py-0.5 rounded border border-sky-400/30">
              SMOOTH MOTION PREVIEW
            </span>
          </div>
        </div>
      )}

      {/* 기존 오버레이 유지 (seal, viewfinder, crop-box) */}
      {spec.showcase.afterOverlayType === 'seal' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="px-4 py-2 rounded-2xl bg-black/60 backdrop-blur-md border border-white/40 shadow-2xl flex items-center gap-2 rotate-[-8deg]">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="text-xs font-mono font-black text-white tracking-widest uppercase">
              SNAP OTTER · SEAL
            </span>
          </div>
        </div>
      )}

      {spec.showcase.afterOverlayType === 'viewfinder' && !isPadTool && !isRotateTool && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-48 h-48 sm:w-64 sm:h-64 border-2 border-dashed border-amber-400 rounded-xl shadow-[0_0_24px_rgba(251,191,36,0.35)] flex flex-col justify-between p-2 bg-amber-500/10 backdrop-blur-[1px]">
            <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/80 px-2 py-0.5 rounded self-start">
              1080 × 1080
            </span>
            <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/80 px-2 py-0.5 rounded self-end">
              1:1 SQUARE
            </span>
          </div>
        </div>
      )}

      {spec.showcase.afterOverlayType === 'crop-box' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="w-52 h-64 sm:w-72 sm:h-80 border-2 border-[#FF4200] rounded-2xl shadow-[0_0_30px_rgba(255,66,0,0.3)] flex flex-col justify-between p-3 bg-orange-500/10">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-black text-white bg-[#FF4200] px-2 py-0.5 rounded-md uppercase tracking-wider">
                AI FACE
              </span>
              <span className="text-[9px] font-mono font-bold text-orange-200 bg-black/80 px-2 py-0.5 rounded-md">
                3-GRID LOCK
              </span>
            </div>
            <div className="w-full flex justify-center">
              <span className="text-[10px] font-mono font-bold text-white bg-black/70 px-3 py-1 rounded-full border border-white/20">
                GOLDEN RATIO COMPOSITION
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 24. 여권 증명사진 (passport-photo): 외교부/ICAO 표준 3.5x4.5cm 뷰파인더 락온 */}
      {isPassportTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-56 h-72 sm:w-64 sm:h-80 border-2 border-emerald-400 rounded-2xl shadow-[0_0_30px_rgba(52,211,153,0.35)] flex flex-col justify-between p-3.5 bg-emerald-500/5 backdrop-blur-[0.5px]">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                ICAO 9303 규격
              </span>
              <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/85 px-2.5 py-1 rounded-md border border-emerald-400/30">
                3.5 × 4.5 cm
              </span>
            </div>
            {/* 정수리선 가이드 */}
            <div className="w-full border-t border-dashed border-emerald-400/60 relative my-auto">
              <span className="absolute -top-3 left-1 text-[8px] font-mono text-emerald-300 bg-black/80 px-1.5 py-0.5 rounded">
                TOP OF HEAD (정수리선)
              </span>
            </div>
            {/* 턱선 가이드 */}
            <div className="w-full border-t border-dashed border-emerald-400/60 relative mb-4">
              <span className="absolute -top-3 left-1 text-[8px] font-mono text-emerald-300 bg-black/80 px-1.5 py-0.5 rounded">
                CHIN LEVEL (3.2~3.6cm)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/75 px-2 py-0.5 rounded">
                단색 화이트 배경 분리
              </span>
              <span className="text-[9px] font-mono font-black text-emerald-300 bg-emerald-950/90 border border-emerald-500/40 px-2 py-0.5 rounded">
                ✓ 여권 규격 가이드 적용
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 25. 파비콘 패키지 (favicon): 크롬 브라우저 탭 프리뷰 & 멀티 규격 덱 */}
      {isFaviconTool && (
        <div className="absolute inset-4 sm:inset-8 pointer-events-none z-10 flex flex-col justify-between">
          <div className="w-full max-w-md mx-auto bg-slate-900/90 backdrop-blur-md border border-white/20 rounded-xl shadow-2xl p-2.5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 pl-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
              </div>
              <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-t-lg border-t border-x border-white/20 shadow-sm ml-2">
                <img src={afterImg} alt="fav" className="w-4 h-4 rounded-sm object-cover" />
                <span className="text-[10px] font-mono font-bold text-white truncate max-w-[120px]">
                  SNAP OTTER · Live
                </span>
                <span className="text-white/40 text-[10px] ml-1">×</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-black/50 px-3 py-1 rounded-md text-[9px] font-mono text-slate-300 border border-white/10">
              <span className="text-emerald-400">🔒</span>
              <span className="text-zinc-400">https://snapcut.ai/</span>
              <span className="text-white font-bold">favicon.ico</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 flex-wrap">
            {['16×16 TAB', '32×32 BOOKMARK', '48×48 DESKTOP', '180×180 APPLE'].map((size) => (
              <span key={size} className="text-[9px] font-mono font-bold text-white bg-black/80 border border-white/20 px-2.5 py-1 rounded-md shadow-md">
                {size}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 26. 벡터 변환 (vectorize): 베지어 곡선 벡터 패스 & 앵커 포인트 노드 오버레이 */}
      {isVectorizeTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 border border-orange-500/40 rounded-2xl flex items-center justify-center">
            <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 100 100">
              <path 
                d="M 20 80 Q 50 15 80 80 T 20 80" 
                fill="rgba(255, 66, 0, 0.08)" 
                stroke="#FF4200" 
                strokeWidth="1.2" 
                strokeDasharray="2 2"
              />
              <circle cx="20" cy="80" r="2.5" fill="#fff" stroke="#FF4200" strokeWidth="1.5" />
              <circle cx="50" cy="15" r="2.5" fill="#fff" stroke="#FF4200" strokeWidth="1.5" />
              <circle cx="80" cy="80" r="2.5" fill="#fff" stroke="#FF4200" strokeWidth="1.5" />
              <line x1="20" y1="80" x2="35" y2="45" stroke="#FF4200" strokeWidth="0.8" opacity="0.6" />
              <circle cx="35" cy="45" r="1.5" fill="#FF4200" />
            </svg>
            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/85 px-2.5 py-1 rounded-md border border-orange-500/40">
              <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping" />
              <span className="text-[9px] font-mono font-bold text-orange-200">
                SVG VECTOR PATH · 벡터 경로 변환
              </span>
            </div>
            <div className="absolute bottom-3 right-3 bg-orange-600 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded shadow">
              SVG VECTOR OUTPUT
            </div>
          </div>
        </div>
      )}

      {/* 27. 광학 문자 인식 (ocr): 실시간 AI 텍스트 바운딩 박스 락온 & 추출본 */}
      {isOcrTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              OCR · 텍스트 영역 추출 프리뷰
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              ✓ 텍스트 복사 가능
            </span>
          </div>

          <div className="w-full max-w-lg mx-auto space-y-3 my-auto">
            {[
              { text: 'TAX INVOICE / OFFICIAL RECEIPT', conf: 'SAMPLE' },
              { text: 'TOTAL AMOUNT: ₩148,000 (VAT INCLUDED)', conf: 'SAMPLE' },
              { text: 'MERCHANT ID: SNAP-CUT-SAMPLE-2026', conf: 'SAMPLE' },
              { text: 'APPROVAL CODE: 84920482910 · SAMPLE', conf: 'SAMPLE' },
            ].map((line, i) => (
              <div 
                key={i} 
                className="border-2 border-emerald-400/90 rounded-lg p-2 bg-emerald-500/15 backdrop-blur-[1px] shadow-[0_0_15px_rgba(52,211,153,0.3)] flex items-center justify-between"
              >
                <span className="text-[11px] sm:text-xs font-mono font-bold text-white bg-black/80 px-2 py-0.5 rounded">
                  {line.text}
                </span>
                <span className="text-[8px] font-mono font-black text-emerald-300 bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-400/30">
                  {line.conf}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <span className="text-[10px] font-mono font-bold text-zinc-300 bg-black/80 px-3 py-1 rounded-md border border-white/20">
              텍스트 드래그 및 원클릭 클립보드 복사 가능
            </span>
          </div>
        </div>
      )}

      {/* 28. 캔버스 확장 (ai-canvas-expand): 16:9 와이드 아웃페인팅 확장 가이드 */}
      {isOutpaintTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-[54%] h-[82%] border-2 border-dashed border-amber-400/90 rounded-xl flex flex-col justify-between p-2.5 bg-black/10 shadow-[0_0_20px_rgba(251,191,36,0.25)]">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/80 px-2 py-0.5 rounded border border-amber-400/40">
                ORIGINAL FRAME · 4:3
              </span>
              <span className="text-[8px] font-mono text-zinc-300 bg-black/70 px-1.5 py-0.5 rounded">
                중앙 원본 보존
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-amber-200 bg-black/80 px-2 py-0.5 rounded">
                예시 · 좌우 캔버스 확장
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-[#FF4200] px-2 py-0.5 rounded">
                AI OUTPAINT 4K
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 29. 내용 인식 리사이즈 (content-aware-resize): Seam Carving 최소 에너지 경로 렌더러 (중복 알약 제거) */}
      {isContentAwareTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 sm:p-10">
          {/* 중앙 인물 피사체 1:1 보존 안전 구역 (Safe Zone) */}
          <div className="w-[42%] h-[82%] border border-cyan-400/40 rounded-2xl bg-cyan-400/5 shadow-[0_0_25px_rgba(6,182,212,0.15)] flex flex-col justify-between p-3">
            <span className="text-[9px] font-mono font-bold text-cyan-300 bg-black/80 px-2 py-0.5 rounded self-start border border-cyan-400/30">
              PROTECTED REGION · 1:1
            </span>
            <span className="text-[8px] font-mono text-cyan-200/80 bg-black/70 px-1.5 py-0.5 rounded self-end">
              PERSPECTIVE ALIGNED
            </span>
          </div>

          {/* 배경 영역만 통과하는 Seam Carving 최소 에너지 경로 대시 빔 */}
          <div className="w-full h-full absolute inset-0 pointer-events-none flex justify-around px-8 opacity-45">
            {[14, 24, 76, 86].map((pos) => (
              <div 
                key={pos} 
                className="h-full border-r border-dashed border-cyan-400/80 shadow-[0_0_8px_rgba(6,182,212,0.6)]" 
                style={{ left: `${pos}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {/* 30. 정밀 이미지 비교 (compare): 서브픽셀 정밀 Diff 히트맵 오버레이 (중복 알약 제거) */}
      {isCompareTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center p-6 sm:p-10">
          <div className="w-44 h-44 sm:w-56 sm:h-56 border-2 border-fuchsia-400/80 rounded-2xl p-3 flex flex-col justify-between bg-fuchsia-500/10 backdrop-blur-[0.5px] shadow-[0_0_35px_rgba(217,70,239,0.35)] relative">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono font-bold text-fuchsia-200 bg-black/85 px-1.5 py-0.5 rounded border border-fuchsia-400/30">
                DIFF SCAN · ΔE 0.04
              </span>
              <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping" />
            </div>
            <div className="text-center">
              <span className="text-[9px] font-mono font-black text-white bg-fuchsia-950/90 border border-fuchsia-400/50 px-2.5 py-1 rounded-full shadow">
                EDGE PREVIEW
              </span>
            </div>
            <span className="text-[8px] font-mono font-bold text-fuchsia-300 bg-black/85 px-1.5 py-0.5 rounded self-end border border-fuchsia-400/20">
              1-PX PRECISION
            </span>
          </div>
        </div>
      )}

      {/* 31. 감성 콜라주 (collage): 4컷 감성 폴라로이드 레이아웃 (중복 알약 제거) */}
      {isCollageTool && (
        <div className="absolute inset-6 sm:inset-10 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-full max-w-xs sm:max-w-sm aspect-square grid grid-cols-2 grid-rows-2 gap-2.5 p-3 rounded-2xl bg-white/10 backdrop-blur-[2px] border border-white/30 shadow-2xl">
            {['#01', '#02', '#03', '#04'].map((num) => (
              <div 
                key={num} 
                className="border-2 border-white/80 rounded-xl bg-black/25 flex items-start justify-end p-1.5 shadow-sm"
              >
                <span className="text-[8px] font-mono font-bold text-white bg-black/75 px-1.5 py-0.5 rounded">
                  FRAME {num}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 32. 파노라마 스티칭 (stitch): 무이음 수평 연결선 (중복 알약 제거) */}
      {isStitchTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_rgba(52,211,153,0.9)] flex items-center justify-center">
            <div className="bg-black/90 border border-emerald-400/80 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold text-emerald-300 shadow-xl whitespace-nowrap flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>STITCH SEAM · ALIGNED PREVIEW</span>
            </div>
          </div>
        </div>
      )}

      {/* 33. 액자 및 테두리 (border): 순수 미술관 24px 화이트 매트 보드 프레임 (중복 알약 전면 철거) */}
      {isBorderTool && (
        <div className="absolute inset-4 sm:inset-8 border-[18px] sm:border-[26px] border-white/95 rounded-2xl pointer-events-none z-10 shadow-[inset_0_0_15px_rgba(0,0,0,0.3),0_20px_45px_rgba(0,0,0,0.6)]" />
      )}


      {/* 34. 둥근 모서리 (rounded-corners): 36px 곡률 반경 시각 가이드 */}
      {isRoundedCornersTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-[85%] h-[85%] border-2 border-dashed border-sky-400/80 rounded-[36px] flex flex-col justify-between p-3.5 bg-sky-500/5 shadow-[0_0_25px_rgba(56,189,248,0.25)]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-sky-300 bg-black/85 px-3 py-1 rounded-full border border-sky-400/30 flex items-center gap-1.5 shadow">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                BORDER RADIUS · 36PX
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-sky-600 px-2.5 py-1 rounded-md shadow">
                ✓ 앤티에일리어싱 곡면
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                투명 알파 코너 마스킹
              </span>
              <span className="text-[9px] font-mono font-bold text-sky-200 bg-black/80 px-2.5 py-0.5 rounded border border-sky-400/30">
                SMOOTH CORNERS PREVIEW
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 35. 원형 크롭 (circle-crop): 1:1 정원형 마스킹 & SNS 아바타 가이드 */}
      {isCircleCropTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-[80%] aspect-square max-h-[85%] border-2 border-emerald-400 rounded-full flex flex-col justify-between p-4 bg-emerald-500/5 shadow-[0_0_30px_rgba(52,211,153,0.3)]">
            <div className="flex items-center justify-center">
              <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/30 flex items-center gap-1.5 shadow">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                1:1 CIRCLE CROP · SNS AVATAR
              </span>
            </div>
            <div className="flex items-center justify-between px-2">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                외곽 투명 알파 출력
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
                1:1 CIRCLE CROP
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 36. 이미지 압축 (image-compress): 90% 용량 절감 & 시각 무손실 수치 증명 */}
      {isCompressTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              WEBP OPTIMIZED · 웹 이미지 압축
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              예시 · 480 KB 압축본
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              예시 · 화질 유지 압축
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              WEB OPTIMIZED OUTPUT
            </span>
          </div>
        </div>
      )}

      {/* 37. 초해상도 AI 업스케일 (image-upscale): 4X 해상도 복원 가이드 */}
      {(spec.toolId.includes('upscale')) && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              AI SUPER RESOLUTION · 4X UPSCALE
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-[#FF4200] px-2.5 py-1 rounded-md shadow">
              3840×2160 UHD
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              신경망 픽셀 초정밀 보간
            </span>
            <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/80 px-2.5 py-0.5 rounded border border-amber-400/30">
              CRYSTAL CLEAR 300 DPI
            </span>
          </div>
        </div>
      )}

      {/* 37.5 배경 제거 누끼 (remove-bg): 32-bit 알파 채널 투명 분리 수치 배지 */}
      {isRemoveBgTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-end p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              AI 배경 분리 외곽선 프리뷰
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              32-BIT ALPHA TRANSPARENT
            </span>
          </div>
        </div>
      )}

      {/* 37.6 야간 노이즈 제거 (noise-removal): 실크 스무스 AI 디노이즈 복원 수치 배지 */}
      {isNoiseRemovalTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-end p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              외곽선 유지 · 노이즈 감소 프리뷰
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-300 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              SILK SMOOTH · AI DENOISE
            </span>
          </div>
        </div>
      )}

      {/* 37.7 스마트 크롭 (smart-crop): AI 피사체 주의 집중(Attention) 락온 뷰파인더 */}
      {isSmartCropTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-[72%] h-[82%] border-2 border-dashed border-[#FF4200] rounded-2xl flex flex-col justify-between p-3.5 bg-orange-500/10 shadow-[0_0_30px_rgba(255,66,0,0.35)]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-orange-200 bg-black/85 px-3 py-1 rounded-full border border-orange-400/40 flex items-center gap-1.5 shadow">
                <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping" />
                AI ATTENTION LOCK · 황금비율 중심 정렬
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-[#FF4200] px-2.5 py-1 rounded-md shadow">
                1:1 OPTIMIZED
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                주요 피사체 중심 유지 크롭
              </span>
              <span className="text-[9px] font-mono font-bold text-orange-300 bg-black/80 px-2.5 py-0.5 rounded border border-orange-400/30">
                SMART CROP PREVIEW
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 45. 게임용 스프라이트 시트 결합 (sprite-sheet): 2D Bin Packing 아틀라스 그리드 선 & JSON 좌표 메타데이터 */}
      {isSpriteSheetTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              2D BIN PACKING · ATLAS GRID 4×3 (12 FRAMES)
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2.5 py-1 rounded-md shadow">
              JSON & CSS READY
            </span>
          </div>

          {/* 우측 상단 여유 영역에 배치된 실시간 12 FPS 스프라이트 애니메이션 미니 프리뷰 위젯 */}
          <style>{`
            @keyframes runnerCycle {
              0% { background-position: 0 0; }
              100% { background-position: -720px 0; }
            }
          `}</style>
          <div className="absolute right-4 sm:right-6 top-16 hidden sm:flex items-center gap-2.5 bg-black/90 border border-emerald-500/40 px-3 py-1.5 rounded-xl shadow-2xl backdrop-blur-md">
            <div
              className="w-[60px] h-[40px] overflow-hidden rounded-lg bg-zinc-950 border border-emerald-400/40"
              style={{
                backgroundImage: "url('/assets/showcase/cyber_runner_strip.png')",
                backgroundSize: '720px 40px',
                animation: 'runnerCycle 1s steps(12) infinite',
              }}
            />
            <div className="flex flex-col text-left">
              <span className="text-[9px] font-mono font-black text-emerald-300 tracking-wider">
                LIVE RUNNER
              </span>
              <span className="text-[8px] font-mono text-zinc-400 font-semibold">
                SPRITE RUN CYCLE
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              DRAWCALL: 12 ➔ 1 (-91.7%)
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-200 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              MEMORY SAVING PREVIEW
            </span>
          </div>
        </div>
      )}

      {/* 46. 커스텀 QR 생성 (qr-generate): Reed-Solomon 오류 복원 & 중앙 로고 앵커 HUD */}
      {isQrGenerateTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-cyan-300 bg-black/85 px-3 py-1 rounded-full border border-cyan-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              REED-SOLOMON LEVEL H · 30% ERROR CORRECTION
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-cyan-600 px-2.5 py-1 rounded-md shadow">
              VECTOR SVG OUTPUT
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              중앙 브랜드 로고 결속 앵커
            </span>
            <span className="text-[9px] font-mono font-bold text-cyan-200 bg-black/80 px-2.5 py-0.5 rounded border border-cyan-400/30">
              INSTANT CAMERA SCAN
            </span>
          </div>
        </div>
      )}

      {/* 47. 바코드 및 QR 판독기 (barcode-read): 레이저 스캔 빔 & 디코딩 텍스트 HUD */}
      {isBarcodeReadTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              OPTICAL LASER SCAN · EAN-13 / QR / CODE-128
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
              DECODED · SAMPLE
            </span>
          </div>
          {/* 바코드 중심 레이저 스캔 가이드 빔 */}
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.9)] flex items-center justify-center">
            <span className="bg-black/90 text-red-400 text-[8px] font-mono font-bold px-2 py-0.5 rounded border border-red-500/40 -translate-y-3">
              BARCODE LASER 650nm
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              1D/2D 멀티 포맷 자동 인식
            </span>
            <span className="text-[9px] font-mono font-bold text-amber-200 bg-black/80 px-2.5 py-0.5 rounded border border-amber-400/30">
              TEXT EXTRACTION PREVIEW
            </span>
          </div>
        </div>
      )}

      {/* 48. 산업 규격 바코드 생성기 (barcode-generate): GS1 체크섬 & 벡터 규격 HUD */}
      {isBarcodeGenerateTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-black/85 px-3 py-1 rounded-full border border-emerald-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              GS1 MODULO-10 CHECKSUM PASS
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-blue-600 px-2.5 py-1 rounded-md shadow">
              EAN-13 / CODE 128
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              인쇄소 및 POS 리테일 즉시 호환
            </span>
            <span className="text-[9px] font-mono font-bold text-emerald-200 bg-black/80 px-2.5 py-0.5 rounded border border-emerald-400/30">
              VECTOR SVG · 300 DPI
            </span>
          </div>
        </div>
      )}

      {/* 49. 컬러 팔레트 추출기 (color-palette / color-picker): K-Means 5색 & 스포이드 HUD */}
      {isColorPaletteTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-pink-300 bg-black/85 px-3 py-1 rounded-full border border-pink-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
              K-MEANS CLUSTERING · 5 DOMINANT COLORS
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-purple-600 px-2.5 py-1 rounded-md shadow">
              1-PIXEL LOCK
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              WCAG 명도 대비 확인 프리뷰
            </span>
            <span className="text-[9px] font-mono font-bold text-pink-200 bg-black/80 px-2.5 py-0.5 rounded border border-pink-400/30">
              HEX · RGB · HSL EXPORT
            </span>
          </div>
        </div>
      )}

      {/* 50. 이미지 기술 정보 인스펙터 (info): 바이너리 매직바이트 & EXIF 메타데이터 HUD */}
      {isInfoTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-sky-300 bg-black/85 px-3 py-1 rounded-full border border-sky-400/40 shadow-lg flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              MAGIC BYTE HEADER PARSER
            </span>
            <span className="text-[9px] font-mono font-black text-white bg-sky-600 px-2.5 py-1 rounded-md shadow">
              15+ TECHNICAL METRICS
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              EXIF · GPS · COLOR SPACE · BIT DEPTH
            </span>
            <span className="text-[9px] font-mono font-bold text-sky-200 bg-black/80 px-2.5 py-0.5 rounded border border-sky-400/30">
              ORIGINAL QUALITY PREVIEW
            </span>
          </div>
        </div>
      )}
      {isPdfToImgTool && (
        <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-end p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
              벡터 폰트 래스터 픽셀 변환
            </span>
            <span className="text-[9px] font-mono font-bold text-purple-200 bg-black/80 px-2.5 py-0.5 rounded border border-purple-400/30">
              PRINT READY
            </span>
          </div>
        </div>
      )}

      {/* Floating Status Tag: AFTER (우측 상단 안전 배치 - 슬라이더 바 접촉 시 clipPath로 자동 은폐) */}
      <div
        className="absolute inset-0 pointer-events-none z-20"
        style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
      >
        <div className="absolute top-4 right-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-black/10 text-zinc-900 text-[11px] font-mono font-bold tracking-wider uppercase shadow-md pointer-events-none whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-[#FF4200] animate-ping shrink-0" />
          <span>{spec.showcase.afterLabel}</span>
        </div>


        {spec.showcase.resolution && (
          <div className="absolute bottom-4 right-4 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-white/15 text-white text-[10px] font-mono font-semibold tracking-wider shadow-md pointer-events-none whitespace-nowrap max-w-[420px] z-20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span className="shrink-0">{spec.showcase.resolution}</span>
            {spec.showcase.metricTag && (
              <span className="px-1.5 py-0.5 rounded bg-[#FF4200] text-[9px] font-black uppercase text-white tracking-wider shrink-0">
                {spec.showcase.metricTag}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Layer 2: BEFORE (무보정 RAW 톤/블러/노이즈/회전/크롭 - Clip Path 정밀 슬라이스) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none transition-none z-10"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        {/* 가짜 투명 PNG 복원 도구: 신발 뒤에 인쇄 시 찍혀 나오는 불투명 가짜 체커보드(바둑판 격자) 레이어 */}
        {isTransparencyFixerTool && (
          <div
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              backgroundImage: "repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%)",
              backgroundSize: "22px 22px",
            }}
          />
        )}
        {/* 투명 PNG 변환 도구: 변환 전 원본은 100% 불투명 순백 스튜디오 사각 캔버스 */}
        {isToPngTool && (
          <div className="absolute inset-0 z-0 bg-white pointer-events-none" />
        )}
        {/* 움직이는 GIF 배경 제거기는 SyncMotionCanvas가 100% 단일 캔버스에서 1:1 동기화하여 처리 */}
        {!isRemoveGifBgTool && (
          <img
            src={beforeImg}
            alt={spec.showcase.beforeLabel}
            className={cn(
              "w-full h-full transition-transform duration-500",
              isTransparencyFixerTool
                ? "object-contain p-8 sm:p-14 relative z-10 group-hover:scale-102"
                : isToPngTool
                ? "object-contain p-6 sm:p-10 relative z-10 bg-white"
                : (isToJpgTool || isSvgToRasterTool)
                ? "object-contain p-6 sm:p-10 relative z-10"
                : isPadTool
                ? "scale-[0.80] object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
                : isRoundedCornersTool
                ? "scale-[0.85] object-cover rounded-none"
                : isCircleCropTool
                ? "scale-[0.80] object-cover rounded-none"
                : isBorderTool
                ? "scale-[0.82] object-cover rounded-none"
                : "object-cover group-hover:scale-101"
            )}
            style={{
              filter: spec.showcase.beforeFilter || (spec.toolId === 'adjust-colors'
                ? 'brightness(0.82) contrast(0.85) saturate(0.55)'
                : isSharpenTool
                ? 'blur(1.8px) contrast(0.9)'
                : isColorizeTool
                ? 'grayscale(100%) contrast(0.95)'
                : isRestorePhotoTool
                ? 'sepia(0.55) contrast(0.85) brightness(0.9)'
                : isEnhanceFacesTool
                ? 'brightness(0.85) contrast(0.88) blur(0.8px)'
                : isOptimizeForWebTool
                ? 'blur(1.6px) contrast(0.85) brightness(0.92)'
                : isConvertTool
                ? 'contrast(0.85) brightness(0.88) saturate(0.65) blur(0.8px)'
                : isGifWebpTool
                ? 'contrast(0.88) saturate(0.75)'
                : isToWebpAvifTool
                ? 'contrast(0.92) brightness(0.95)'
                : undefined),
              imageRendering: (spec.toolId === 'image-upscale' || spec.toolId === 'upscale-image' || isVectorizeTool)
                ? 'pixelated'
                : undefined,
              transform: isRotateTool
                ? 'rotate(-90deg) scale(0.82)'
                : isPadTool
                ? 'scale(1.42)'
                : isVectorizeTool
                ? 'scale(1.3)'
                : isContentAwareTool
                ? 'scaleX(0.72) scaleY(1.02)'
                : undefined,
            }}
            draggable={false}
          />
        )}

        {/* 24. 웹 맞춤형 원스톱 최적화 (optimize-for-web): Before 고용량 로딩 지연 경고 HUD */}
        {isOptimizeForWebTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                8.4 MB RAW · UNOPTIMIZED
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
                대용량 원본 예시
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                4096×2730 대용량 원본
              </span>
              <span className="text-[9px] font-mono font-bold text-rose-300 bg-black/80 px-2.5 py-0.5 rounded border border-rose-400/30">
                예시 · 대용량 지연
              </span>
            </div>
          </div>
        )}

        {/* 25. EXIF/GPS 개인정보 완전 삭제 (strip-metadata): Before 사생활 유출 경고 HUD */}
        {isStripMetadataTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-rose-300 bg-black/85 px-3 py-1 rounded-full border border-rose-400/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                GPS 위성 좌표 33.248° N, 126.412° E
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-rose-600 px-2.5 py-1 rounded-md shadow">
                ⚠ 사생활 노출 위험
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                Sony α7R V · 시리얼 8492019 포함
              </span>
              <span className="text-[9px] font-mono font-bold text-rose-300 bg-black/80 px-2.5 py-0.5 rounded border border-rose-400/30">
                2026-08-15 14:22:10 EXIF
              </span>
            </div>
          </div>
        )}

        {/* 26. 다중 이미지 PDF 묶음 변환 (image-to-pdf): Before 낱장 이미지 분산 경고 HUD */}
        {isImageToPdfTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                UNBOUND RAW IMAGES · 낱장 3개 분산
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
                미통합 상태
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                용지 규격 미지정 · 규격 불일치
              </span>
              <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/80 px-2.5 py-0.5 rounded border border-amber-400/30">
                RAW DISPERSED
              </span>
            </div>
          </div>
        )}

        {/* 27. 이미지 만능 상호 변환기 (convert): Before 웹 비호환 구형 포맷 경고 HUD */}
        {isConvertTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                INCOMPATIBLE RAW TIFF · 12.8 MB
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
                웹 렌더링 불가
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                구형 포맷으로 인한 로딩 지연
              </span>
              <span className="text-[9px] font-mono font-bold text-rose-300 bg-black/80 px-2.5 py-0.5 rounded border border-rose-400/30">
                HEAVY UNOPTIMIZED
              </span>
            </div>
          </div>
        )}

        {/* 28. GIF to WebP 초경량 변환 (gif-webp): Before 고용량 GIF 경고 HUD */}
        {isGifWebpTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                GIF 256 COLORS · 12.4 MB HEAVY
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
                대용량 원본 예시
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                256색 제한 색상 밴딩
              </span>
              <span className="text-[9px] font-mono font-bold text-rose-300 bg-black/80 px-2.5 py-0.5 rounded border border-rose-400/30">
                HIGH BANDWIDTH
              </span>
            </div>
          </div>
        )}



        {/* 29. SVG 벡터 래스터라이즈 (svg-to-raster): 벡터 패스 및 베지어 와이어프레임 그리드 HUD */}
        {isSvgToRasterTool && (
          <>
            <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  RAW VECTOR SVG · XML PATHS & NODES
                </span>
                <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
                  비래스터 원본
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                  일반 SNS/뷰어 미지원 · 좌표 연산 전용
                </span>
                <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/80 px-2.5 py-0.5 rounded border border-amber-400/30">
                  VECTOR DOM
                </span>
              </div>
            </div>
            {/* 베지어 벡터 조절점 및 와이어프레임 가이드 레이어 */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(251,191,36,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,0.6) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />
          </>
        )}

        {/* 30. 올인원 GIF 툴킷 (gif-tools): Before 고용량 및 불규칙 딜레이 경고 HUD */}
        {isGifToolsTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-amber-300 bg-black/85 px-3 py-1 rounded-full border border-amber-400/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                RAW GIF 12.4 MB · IRREGULAR FRAME DELAYS
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-amber-600 px-2.5 py-1 rounded-md shadow">
                속도 제어 불가
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                256색 고용량 대역폭 과소비
              </span>
              <span className="text-[9px] font-mono font-bold text-rose-300 bg-black/80 px-2.5 py-0.5 rounded border border-rose-400/30">
                UNOPTIMIZED GIF
              </span>
            </div>
          </div>
        )}

        {/* 배경 흐리기 (blur-background): 팬포커스 스마트폰 원본 배경 어수선함 감지 HUD */}
        {isBlurBgTool && (
          <div className="absolute bottom-4 left-4 pointer-events-none z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/30 text-amber-200 text-[10px] font-mono font-bold shadow-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping shrink-0" />
            <span>PAN-FOCUS · 카페 메뉴판 & 손님 배경 분산</span>
          </div>
        )}

        {/* 42. 움직이는 GIF 배경 제거기 (remove-gif-background): 원본 프레임 시퀀스 버퍼 HUD (좌측 하단 단독 배치) */}
        {isRemoveGifBgTool && (
          <div className="absolute bottom-4 left-4 pointer-events-none z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/30 text-amber-200 text-[10px] font-mono font-bold shadow-md">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
            <span>TIMELINE PREVIEW · 00:01:14 (FRAME 18/48)</span>
          </div>
        )}

        {/* 야간 노이즈 제거 (noise-removal): ISO 12800 고감도 그레인 노이즈 물리 레이어 */}
        {isNoiseRemovalTool && (
          <div 
            className="absolute inset-0 pointer-events-none opacity-55 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        )}

        {/* 스마트 크롭 (smart-crop): 구도 불안정 와이드 경고 가이드 */}
        {isSmartCropTool && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="px-3.5 py-1.5 rounded-full bg-red-600/90 backdrop-blur-md border border-red-300/40 text-white text-[11px] font-mono font-bold tracking-wider shadow-2xl flex items-center gap-2">
              <span className="text-sm">⚠</span>
              <span>피사체 우측 치우침 · 구도 불안정 원본</span>
            </div>
          </div>
        )}

        {/* 회전 도구: 삐딱하게 누운 경고 HUD */}
        {isRotateTool && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="px-3.5 py-1.5 rounded-full bg-red-600/90 backdrop-blur-md border border-red-300/40 text-white text-[11px] font-mono font-bold tracking-wider shadow-2xl flex items-center gap-2">
              <span className="text-sm">⟲</span>
              <span>EXIF -90° 삐딱하게 누운 각도</span>
            </div>
          </div>
        )}

        {/* 객체 지우개 (erase-object): 제거 대상 방해물에 AI 라마 브러시 스트로크 마스크 락온 */}
        {isEraseObjTool && (
          <div 
            className="absolute pointer-events-none z-20 flex flex-col items-center"
            style={{
              left: '10.5%',
              top: '56%',
              width: '10.5%',
              height: '37%',
            }}
          >
            {/* 네온 브러시 마스크 영역 (AI Inpainting Brush Stroke) */}
            <div className="w-full h-full rounded-2xl border-2 border-dashed border-amber-400 bg-amber-500/35 backdrop-blur-[1px] animate-pulse shadow-[0_0_20px_rgba(245,158,11,0.5)] flex items-center justify-center relative">
              <span className="text-[9px] font-mono font-bold text-amber-300 bg-black/85 px-2 py-0.5 rounded border border-amber-400/40 shadow absolute -top-3 whitespace-nowrap">
                LAMA MASK · 방해물 락온
              </span>
              <div className="w-4/5 h-4/5 rounded-xl bg-amber-400/25 border border-amber-300/40" />
            </div>
          </div>
        )}

        {/* 안면 인식 모자이크 (blur-faces): Before 레이어 두 얼굴에 AI FaceMesh 락온 뷰파인더 박스 */}
        {isBlurFacesTool && (
          <>
            {/* Face 01 Lock (중앙 여성) */}
            <div 
              className="absolute pointer-events-none z-20 flex flex-col justify-between p-1 rounded-xl border-2 border-emerald-400 bg-emerald-500/10 shadow-[0_0_16px_rgba(52,211,153,0.4)]"
              style={{ left: '49%', top: '16%', width: '10.5%', height: '19%' }}
            >
              <span className="text-[8px] font-mono font-bold text-emerald-300 bg-black/85 px-1.5 py-0.5 rounded self-start border border-emerald-400/40 whitespace-nowrap">
                FACE #01 · DETECTED
              </span>
              <span className="text-[8px] font-mono font-bold text-zinc-300 bg-black/70 px-1 py-0.5 rounded self-end whitespace-nowrap">
                68-PTS MESH
              </span>
            </div>
            {/* Face 02 Lock (우측 안경 인물) */}
            <div 
              className="absolute pointer-events-none z-20 flex flex-col justify-between p-1 rounded-xl border-2 border-emerald-400 bg-emerald-500/10 shadow-[0_0_16px_rgba(52,211,153,0.4)]"
              style={{ left: '68%', top: '20%', width: '10.5%', height: '20%' }}
            >
              <span className="text-[8px] font-mono font-bold text-emerald-300 bg-black/85 px-1.5 py-0.5 rounded self-start border border-emerald-400/40 whitespace-nowrap">
                FACE #02 · DETECTED
              </span>
              <span className="text-[8px] font-mono font-bold text-zinc-300 bg-black/70 px-1 py-0.5 rounded self-end whitespace-nowrap">
                68-PTS MESH
              </span>
            </div>
          </>
        )}

        {/* 패딩 도구: 강제로 잘려나간 크롭 영역 붉은 점선 안내 */}
        {isPadTool && (
          <div className="absolute inset-4 sm:inset-8 border-2 border-dashed border-red-500/80 rounded-xl pointer-events-none z-10 flex flex-col justify-between p-3 bg-red-500/10">
            <span className="text-[10px] font-mono font-bold bg-red-600 text-white px-2.5 py-1 rounded-md self-start shadow">
              피드 규격으로 잘려나간 외곽 손실 영역
            </span>
            <span className="text-[10px] font-mono font-black text-red-200 bg-black/80 px-2.5 py-1 rounded-md self-end border border-red-500/40">
              외곽 피사체 손실 발생
            </span>
          </div>
        )}

        {/* 26. 벡터 변환 (vectorize): 저해상도 비트맵 픽셀 계단 깨짐 모눈 격자 오버레이 */}
        {isVectorizeTool && (
          <div 
            className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.7) 1px, transparent 1px)',
              backgroundSize: '10px 10px',
            }}
          />
        )}

        {/* 28. 캔버스 확장 (ai-canvas-expand): 좁은 화각 원본 경계 안내 */}
        {isOutpaintTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div className="w-[58%] h-[80%] border-2 border-dashed border-red-500/80 rounded-xl bg-red-500/10 flex flex-col justify-between p-2.5">
              <span className="text-[9px] font-mono font-bold bg-red-600 text-white px-2 py-0.5 rounded self-start shadow">
                TIGHT 4:3 · 여백 부족 원본
              </span>
              <span className="text-[9px] font-mono font-black text-red-200 bg-black/80 px-2 py-0.5 rounded self-end border border-red-500/40">
                좌우 배경 절단 발생
              </span>
            </div>
          </div>
        )}

        {/* 29. 내용 인식 리사이즈 (content-aware-resize): 단순 압축으로 피사체 왜곡 발생 경고 */}
        {isContentAwareTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div className="px-3.5 py-1.5 rounded-full bg-red-600/90 backdrop-blur-md border border-red-300/40 text-white text-[10px] font-mono font-bold shadow-2xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
              <span>DISTORTED SQUASH · 단순 압축으로 피사체 찌그러짐 발생</span>
            </div>
          </div>
        )}

        {/* 32. 파노라마 스티칭 (stitch): 분할 촬영 경계선 단차 경고 */}
        {isStitchTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div className="w-full h-full border-r-2 border-dashed border-red-500/80 relative flex items-center justify-center">
              <div className="px-3 py-1 rounded-full bg-red-600/90 backdrop-blur-md border border-red-300/40 text-white text-[10px] font-mono font-bold shadow-xl">
                ⚠️ 2.4px VERTICAL MISALIGN · 분할 단차 발생
              </div>
            </div>
          </div>
        )}

        {/* 12. 오래된 사진 복원: 실제 아날로그 스크래치, 접힌 자국(Fold Crease), 먼지 결함 텍스처 & HUD */}
        {isRestorePhotoTool && (
          <>
            {/* 좌상단 결함 감지 HUD */}
            <div className="absolute top-16 left-4 pointer-events-none z-15 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-red-500/40 text-red-300 text-[9px] font-mono font-bold shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              <span>DEFECT SCAN · 접힘선 및 스크래치 14개소 감지</span>
            </div>
            {/* 불규칙 세로 접힘선 (Fold Crease Line) */}
            <div 
              className="absolute pointer-events-none z-10 opacity-70"
              style={{
                top: 0,
                bottom: 0,
                left: '38%',
                width: '3px',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.95) 45%, rgba(200,200,200,0.5) 70%, rgba(255,255,255,0.85) 100%)',
                filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.8))',
                transform: 'rotate(-1.2deg)',
              }}
            />
            {/* 보조 사선 크리즈 */}
            <div 
              className="absolute pointer-events-none z-10 opacity-60"
              style={{
                top: '15%',
                height: '45%',
                left: '60%',
                width: '2px',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(240,240,240,0.3))',
                filter: 'drop-shadow(0 0 1px rgba(0,0,0,0.7))',
                transform: 'rotate(24deg)',
              }}
            />
            {/* 아날로그 미세 스크래치 & 먼지 노이즈 */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-50 mix-blend-screen"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(78deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 85px),
                  repeating-linear-gradient(-62deg, rgba(255,255,255,0.3) 0px, rgba(255,255,255,0.3) 1px, transparent 1px, transparent 110px),
                  radial-gradient(circle at 25% 35%, rgba(255,255,255,0.8) 0px, transparent 2px),
                  radial-gradient(circle at 45% 75%, rgba(255,255,255,0.9) 0px, transparent 2.5px),
                  radial-gradient(circle at 72% 20%, rgba(255,255,255,0.8) 0px, transparent 2px),
                  radial-gradient(circle at 80% 65%, rgba(255,255,255,0.85) 0px, transparent 3px)
                `,
              }}
            />
          </>
        )}

        {/* 13. 흑백 컬러 복원: 100% 모노크롬 톤 유지 및 휘도 계조 HUD */}
        {isColorizeTool && (
          <div className="absolute top-16 left-4 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-zinc-500/30 text-zinc-300 text-[9px] font-mono font-bold shadow">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
            <span>MONO L-CHANNEL · 휘도 계조 보존</span>
          </div>
        )}

        {/* 14. 안면 인식 모자이크: 무방비 노출 원본 유지 (하단 중복 알약 제거) */}

        {/* 15. 배경 보케: 플랫한 스마트폰 팬포커스 심도 HUD */}
        {isBlurBgTool && (
          <div className="absolute top-16 left-4 pointer-events-none z-15 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-zinc-500/30 text-zinc-300 text-[9px] font-mono font-bold shadow">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
            <span>PAN-FOCUS · 전경 및 배경 동일 심도</span>
          </div>
        )}

        {/* 16. 객체 지우개: 실제 방해 행인/객체 위치에 AI 붉은 인페인팅 브러시 마킹 락온 */}
        {isEraseObjTool && (
          <div className="absolute top-[22%] right-[18%] w-36 h-60 pointer-events-none z-15 flex flex-col justify-between p-2 border-2 border-dashed border-red-500 rounded-2xl bg-red-500/25 backdrop-blur-[0.5px] shadow-[0_0_30px_rgba(239,68,68,0.5)]">
            <span className="text-[9px] font-mono font-black text-white bg-red-600 px-2 py-0.5 rounded shadow self-start">
              AI BRUSH MASK · 락온
            </span>
            <div className="text-center">
              <span className="text-[10px] font-mono font-black text-red-200 bg-black/85 px-2.5 py-1 rounded-md border border-red-500/40">
                지나가는 행인 (방해 요소)
              </span>
            </div>
            <span className="text-[9px] font-mono font-bold text-white bg-red-700 px-2 py-0.5 rounded self-end">
              REMOVE TARGET
            </span>
          </div>
        )}

        {/* 17. 안면 디테일 리터칭: 68점 안면 랜드마크 정밀 추적 락온 박스 */}
        {isEnhanceFacesTool && (
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-44 h-52 sm:w-52 sm:h-60 border-2 border-dashed border-amber-400/80 rounded-3xl pointer-events-none z-15 flex flex-col justify-between p-2.5 bg-amber-500/10 shadow-[0_0_24px_rgba(245,158,11,0.25)]">
            <span className="text-[9px] font-mono font-black text-amber-200 bg-black/80 px-2 py-0.5 rounded shadow self-start border border-amber-400/40">
              FACIAL LANDMARKS · 68 PTS
            </span>
            <div className="flex justify-between items-center text-[9px] font-mono font-semibold text-amber-300 bg-black/60 px-2 py-0.5 rounded">
              <span>눈·코·입 68점 분석 중</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
            </div>
          </div>
        )}

        {/* 18. 적목 제거: AI 양안 동공 정밀 락온 뷰파인더 (실측 좌표 1:1 완벽 일치) */}
        {isRedEyeTool && (
          <>
            {/* 좌하단 상태 HUD */}
            <div className="absolute bottom-14 left-4 pointer-events-none z-15 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-red-500/40 text-red-300 text-[9px] font-mono font-bold shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              <span>FLASH RED-EYE DETECTED · 양안 동공 붉은빛 감지</span>
            </div>

            {/* 좌측 눈 정밀 타겟팅 뷰파인더 HUD (실측 좌표: left 45.8%, top 38.9%) */}
            <div 
              className="absolute pointer-events-none z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
              style={{ left: '45.8%', top: '38.9%' }}
            >
              <div className="w-7 h-7 border border-red-500/90 rounded-full animate-pulse flex items-center justify-center shadow-[0_0_12px_rgba(239,68,68,0.7)]">
                <div className="w-1 h-1 bg-red-400 rounded-full" />
              </div>
              <span className="text-[7px] font-mono font-bold text-red-200 bg-black/90 px-1 py-0.2 rounded mt-0.5 border border-red-500/50 whitespace-nowrap shadow">
                PUPIL LOCK · LEFT
              </span>
            </div>

            {/* 우측 눈 정밀 타겟팅 뷰파인더 HUD (실측 좌표: left 55.1%, top 38.4%) */}
            <div 
              className="absolute pointer-events-none z-20 flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
              style={{ left: '55.1%', top: '38.4%' }}
            >
              <div className="w-7 h-7 border border-red-500/90 rounded-full animate-pulse flex items-center justify-center shadow-[0_0_12px_rgba(239,68,68,0.7)]">
                <div className="w-1 h-1 bg-red-400 rounded-full" />
              </div>
              <span className="text-[7px] font-mono font-bold text-red-200 bg-black/90 px-1 py-0.2 rounded mt-0.5 border border-red-500/50 whitespace-nowrap shadow">
                PUPIL LOCK · RIGHT
              </span>
            </div>
          </>
        )}

        {/* 34. 둥근 모서리 (rounded-corners): 직각 90도 코너 경고 가이드 */}
        {isRoundedCornersTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div className="w-[85%] h-[85%] border-2 border-red-500/80 rounded-none flex flex-col justify-between p-3.5 bg-red-500/10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-white bg-red-600 px-3 py-1 rounded-md shadow flex items-center gap-1.5">
                  SHARP 90° CORNER
                </span>
                <span className="text-[9px] font-mono font-black text-red-200 bg-black/80 px-2.5 py-1 rounded-md border border-red-500/40">
                  날카로운 직각 원본
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold text-zinc-300 bg-black/80 px-2.5 py-0.5 rounded">
                  곡률 0px (단단한 사각)
                </span>
                <span className="text-[9px] font-mono font-bold text-red-300 bg-black/80 px-2.5 py-0.5 rounded border border-red-500/30">
                  RADIUS: 0PX
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 35. 원형 크롭 (circle-crop): 직사각형 원본 및 원형 절단 가이드 */}
        {isCircleCropTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div className="w-[80%] h-[80%] border-2 border-dashed border-red-500/80 rounded-lg flex flex-col justify-between p-3 bg-red-500/10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-white bg-red-600 px-3 py-1 rounded-md shadow">
                  RECTANGLE RAW · 직사각형 원본
                </span>
                <span className="text-[9px] font-mono font-black text-red-200 bg-black/80 px-2.5 py-1 rounded-md border border-red-500/40">
                  사각 코너 손실 예정
                </span>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-full border-2 border-dashed border-white/70 flex items-center justify-center bg-black/20">
                  <span className="text-[9px] font-mono font-bold text-white bg-black/80 px-2 py-0.5 rounded">
                    원형 크롭 영역
                  </span>
                </div>
              </div>
              <div className="text-center">
                <span className="text-[9px] font-mono font-bold text-red-300 bg-black/80 px-2.5 py-0.5 rounded border border-red-500/30">
                  바깥 영역은 투명 처리됩니다
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 36. 이미지 압축 (image-compress): 4.8MB 고용량 경고 가이드 */}
        {isCompressTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-red-300 bg-black/85 px-3 py-1 rounded-full border border-red-500/40 shadow-lg flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                UNCOMPRESSED · 비압축 원본
              </span>
              <span className="text-[9px] font-mono font-black text-white bg-red-600 px-2.5 py-1 rounded-md shadow">
                4.8 MB (고용량 원본 예시)
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-red-200 bg-black/80 px-2.5 py-0.5 rounded border border-red-500/30">
                웹 로딩 속도 저하 발생
              </span>
              <span className="text-[9px] font-mono font-bold text-zinc-400 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                RAW HIGH BITRATE
              </span>
            </div>
          </div>
        )}



        {/* 41. PDF 문서 이미지화 (pdf-to-*): 고정된 벡터 PDF 제약 경고 */}
        {isPdfToImgTool && (
          <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-end p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono font-bold text-zinc-400 bg-black/80 px-2.5 py-0.5 rounded">
                SNS 및 웹 인라인 삽입 제약
              </span>
              <span className="text-[9px] font-mono font-bold text-zinc-400 bg-black/80 px-2.5 py-0.5 rounded border border-white/10">
                DOCUMENT ONLY
              </span>
            </div>
          </div>
        )}
        {(spec.toolId.includes('upscale')) && (
          <div 
            className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.6) 1px, transparent 1px)',
              backgroundSize: '10px 10px',
            }}
          />
        )}

        {/* 노이즈 제거 전용: 고감도 ISO 거친 노이즈 입자 질감 (Film Grain Matrix) */}
        {(spec.toolId.includes('noise') || spec.toolId.includes('denoise')) && (
          <div 
            className="absolute inset-0 pointer-events-none opacity-30 mix-blend-hard-light"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 1px, transparent 1px), radial-gradient(circle at 20% 30%, rgba(0,0,0,0.4) 1px, transparent 1px)`,
              backgroundSize: '4px 4px, 6px 6px',
            }}
          />
        )}

        {/* Floating Status Tag: BEFORE (좌측 상단 안전 배치 - 슬라이더 바 접촉 시 clipPath로 자동 은폐) */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-black/10 text-zinc-900 text-[11px] font-mono font-bold tracking-wider uppercase shadow-md pointer-events-none whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
          <span>{spec.showcase.beforeLabel}</span>
        </div>

        {/* Floating Status Tag: BEFORE Resolution (좌측 하단 안전 배치) */}
        {spec.showcase.beforeBadge && !isRemoveGifBgTool && (
          <div className="absolute bottom-4 left-4 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-zinc-300 text-[10px] font-mono font-semibold tracking-wider shadow-md pointer-events-none whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
            <span>{spec.showcase.beforeBadge.includes('원본') ? spec.showcase.beforeBadge : `${spec.showcase.beforeBadge} · 원본`}</span>
          </div>
        )}
      </div>

      {/* 우측 레이어 특화 오버레이 (워터마크 씰, 스마트크롭 락온, 리사이즈 뷰파인더) */}
      <div
        className="absolute inset-0 pointer-events-none z-15 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
      >
        {/* 워터마크 전용: 대각선 45도 반투명 워터마크 패턴 + SNAP OTTER 공식 인증 홀로그램 글래스 씰 날인 */}
        {spec.toolId.includes('watermark') && (
          <>
            <div 
              className="absolute inset-0 opacity-20 pointer-events-none select-none flex flex-wrap items-center justify-around gap-10 p-6 overflow-hidden"
              style={{
                transform: 'rotate(-25deg) scale(1.2)',
              }}
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className="text-white/80 font-mono font-black text-[11px] tracking-widest uppercase border border-white/30 px-3 py-1 rounded">
                  SNAP OTTER · DO NOT COPY
                </span>
              ))}
            </div>
            <div className="absolute bottom-12 right-12 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-black/80 backdrop-blur-xl border border-amber-400/60 shadow-[0_8px_32px_rgba(245,158,11,0.35)] text-amber-300 text-xs font-mono font-bold tracking-wider">
              <div className="w-6 h-6 rounded-full bg-amber-400/20 border border-amber-400/60 flex items-center justify-center">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div>
                <div className="text-[9px] text-amber-200/80 uppercase tracking-widest">Verified Digital Seal</div>
                <div className="text-[11px] font-black text-amber-300">SNAP OTTER · PROTECTED</div>
              </div>
            </div>
          </>
        )}

        {/* 스마트 크롭 전용: AI 피사체 3분할 락온 타겟 박스 (Golden Ratio Focus) */}
        {spec.toolId.includes('crop') && !isCircleCropTool && (
          <div className="absolute inset-8 sm:inset-12 border-2 border-dashed border-[#FF4200]/80 rounded-2xl pointer-events-none">
            <div className="absolute -top-3 left-4 px-2.5 py-0.5 rounded bg-[#FF4200] text-white text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              <span>AI Target Locked · 1:1 Square</span>
            </div>
            {/* 십자선 가이드라인 */}
            <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-[#FF4200]/30" />
            <div className="absolute top-2/3 left-0 right-0 h-[1px] bg-[#FF4200]/30" />
            <div className="absolute top-0 bottom-0 left-1/3 w-[1px] bg-[#FF4200]/30" />
            <div className="absolute top-0 bottom-0 left-2/3 w-[1px] bg-[#FF4200]/30" />
          </div>
        )}

        {/* 리사이즈 전용: 뷰파인더 십자선 및 정방형 규격 오버레이 */}
        {spec.toolId.includes('resize') && (
          <div className="absolute inset-10 border border-white/40 rounded-xl pointer-events-none flex items-center justify-center">
            <div className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold tracking-widest uppercase">
              1080 × 1080 · Social Fit
            </div>
          </div>
        )}
      </div>

      {/* Divider Split Line (트랙 A 시그니처 오렌지 림라이트 글로우) */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none z-30 transition-none -translate-x-1/2"
        style={{
          left: `${sliderPos}%`,
          boxShadow: isSnapped && isDragging
            ? "0 0 14px rgba(255, 66, 0, 0.9), 0 0 24px rgba(255, 66, 0, 0.7), 0 0 36px rgba(255, 66, 0, 0.5)"
            : "0 0 10px rgba(0,0,0,0.3), 0 0 16px rgba(255, 66, 0, 0.7), 0 0 24px rgba(255, 66, 0, 0.35)",
        }}
      />

      {/* Center Handle (트랙 A 마그네틱 쉬머 핸들 물리 엔진) */}
      <div
        className="absolute top-1/2 z-40 -translate-y-1/2 -translate-x-1/2 pointer-events-none transition-transform duration-150 group-hover:scale-110"
        style={{ left: `${sliderPos}%` }}
      >
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center cursor-ew-resize shadow-[0_8px_24px_rgba(0,0,0,0.18)] border-2 border-white transition-all ${
            isDragging
              ? isSnapped
                ? "scale-105 ring-4 ring-[#FF4200] shadow-[0_0_24px_rgba(255,66,0,0.6)]"
                : "scale-95 ring-4 ring-[#FF4200]/40 shadow-[0_4px_20px_rgba(255,66,0,0.4)]"
              : "ring-2 ring-black/10"
          }`}
        >
          <div className="flex items-center gap-0.5 pointer-events-none select-none">
            <ChevronLeft className={`w-4 h-4 stroke-[2.5] transition-colors ${isSnapped && isDragging ? "text-[#FF4200]" : "text-zinc-800"}`} />
            <ChevronRight className="w-4 h-4 text-[#FF4200] stroke-[2.5]" />
          </div>
        </div>
      </div>

      {/* 하단 중앙 가이드 캡슐 (스위스 클린 글래스 + 50:50 정밀 스냅 인디케이터 - 도구 기능별 1:1 동적 바인딩) */}
      <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full backdrop-blur-md text-[11px] font-mono font-semibold pointer-events-none z-30 hidden md:flex items-center gap-1.5 shadow-md transition-all duration-200 max-w-[calc(100%-480px)] truncate ${
        isSnapped && isDragging
          ? "bg-white text-[#FF4200] border border-[#FF4200]/40 shadow-[0_4px_16px_rgba(255,66,0,0.25)] scale-105"
          : "bg-white/95 border border-black/10 text-zinc-800 opacity-90 group-hover:opacity-100"
      }`}>
        <Sliders className={`w-3 h-3 shrink-0 ${isSnapped && isDragging ? "text-[#FF4200] animate-spin" : "text-[#FF4200]"}`} />
        <span className="truncate">
          {isSnapped && isDragging
            ? `50:50 ${spec.showcase.beforeBadge || '원본'} ↔ ${spec.showcase.afterLabel} 정밀 분할 스냅`
            : isTransparencyFixerTool
            ? `좌우 드래그: 가짜 격자 소거 비교`
            : isRemoveGifBgTool
            ? `좌우 드래그: 투명 움짤 누끼 분리 비교`
            : isToPngTool
            ? `좌우 드래그: 투명 알파 분리 비교`
            : isToJpgTool
            ? `좌우 드래그: 스튜디오 배경 합성 비교`
            : `좌우 드래그: 실시간 전후 비교`}
        </span>
      </div>
    </div>
  );
}

// ── 2. Video Player Stage (trim-video 등: 홈 화면 기개발 비디오 엔진 100% 직결 승계) ──
function VideoPlayerStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  // 마우스 커서가 닿았을 때(호버) 또는 클릭 시 모션 활성화
  const isPlaying = isHovered || isPinned;

  // 도구별 타입 매핑
  const videoType = ((): "trim" | "convert" | "compress" | "gif" | "extract-audio" | "mute" | "rotate" | "stabilize" => {
    const id = spec.toolId;
    if (id.includes("convert")) return "convert";
    if (id.includes("compress")) return "compress";
    if (id.includes("gif")) return "gif";
    if (id.includes("extract") || id.includes("audio")) return "extract-audio";
    if (id.includes("mute")) return "mute";
    if (id.includes("rotate")) return "rotate";
    if (id.includes("stabilize")) return "stabilize";
    return "trim";
  })();

  const thumbnail = ((): string => {
    switch (videoType) {
      case "convert": return SAMPLE_VIDEOS.drone;
      case "compress": return SAMPLE_VIDEOS.city;
      case "gif": return SAMPLE_VIDEOS.hiker;
      case "extract-audio": return SAMPLE_VIDEOS.ocean;
      case "mute": return SAMPLE_VIDEOS.campfire;
      case "rotate": return SAMPLE_VIDEOS.skater;
      case "stabilize": return SAMPLE_VIDEOS.surfer;
      default: return SAMPLE_VIDEOS.mountain;
    }
  })();

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsPinned((prev) => !prev)}
      className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-lg cursor-pointer group select-none"
    >
      <VideoCanvasView
        title={spec.title}
        thumbnail={thumbnail}
        badge={spec.badge || "TRIM CUT"}
        duration="0:42"
        type={videoType}
        isPlaying={isPlaying}
        isInteractiveStage={false}
        className="h-[360px] sm:h-[460px] md:h-[520px]"
      />

      {/* Helper Pill (마우스 커서 호버 / 클릭 안내) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white/90 text-xs font-mono pointer-events-none transition-opacity duration-300 flex items-center gap-1.5 shadow-md">
        <Play className={cn("w-3 h-3 text-rose-500 fill-current transition-transform duration-300", isPlaying ? "scale-110" : "")} />
        <span>{isPlaying ? "마우스 커서를 떼거나 클릭하여 정지" : "마우스 커서를 올리거나 클릭하여 기능 모션 시연"}</span>
      </div>
    </div>
  );
}

// ── 3. Audio Wave Stage (convert-audio 등: 홈 화면 기개발 오디오 엔진 100% 직결 승계) ──
function AudioWaveStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);

  // 마우스 커서가 닿았을 때(호버) 또는 클릭 시 모션 활성화
  const isPlaying = isHovered || isPinned;

  // 도구별 오디오 타입 스마트 매핑
  const audioType = ((): "converter" | "cutter" | "normalize" | "fade" | "gain" | "speed" | "pitch" | "channels" | "default" => {
    const id = spec.toolId;
    if (id.includes("convert")) return "converter";
    if (id.includes("cutter") || id.includes("trim")) return "cutter";
    if (id.includes("normalize")) return "normalize";
    if (id.includes("fade")) return "fade";
    if (id.includes("volume") || id.includes("gain")) return "gain";
    if (id.includes("speed")) return "speed";
    if (id.includes("pitch")) return "pitch";
    if (id.includes("channels")) return "channels";
    return "converter";
  })();

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsPinned((prev) => !prev)}
      className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 shadow-lg cursor-pointer group select-none"
    >
      <AudioCanvasView
        type={audioType}
        badge={spec.badge || "HI-FI CODEC"}
        bitrate={spec.showcase.bitrate || "320 kbps"}
        isPlaying={isPlaying}
        isStage={true}
        className="min-h-[360px] sm:min-h-[460px] md:min-h-[520px]"
      />

      {/* Helper Pill (마우스 커서 호버 / 클릭 안내) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white/90 text-xs font-mono pointer-events-none transition-opacity duration-300 flex items-center gap-1.5 shadow-md">
        <Play className={cn("w-3 h-3 text-indigo-500 fill-current transition-transform duration-300", isPlaying ? "scale-110" : "")} />
        <span>{isPlaying ? "마우스 커서를 떼거나 클릭하여 정지" : "마우스 커서를 올리거나 클릭하여 기능 모션 시연"}</span>
      </div>
    </div>
  );
}

// ── 4. PDF Doc Stage (sign-pdf 등: 스냅컷 시그니처 디자인 철학 & 색감 일체화) ──
function PdfDocStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [hasSigned, setHasSigned] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full bg-slate-50/90 dark:bg-slate-900/90 p-4 sm:p-6 md:p-8 space-y-6 select-none overflow-hidden"
    >
      {/* ── Top Telemetry & SnapCut Signature Hub ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-blue-600 animate-pulse shadow-[0_0_12px_rgba(37,99,235,0.8)]" />
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-slate-900 dark:text-white tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-blue-600" />
                PDF DOCUMENT STUDIO (PDF 편집 및 서명·도장)
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-xs">
                OFFICIAL SEAL
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
              {hasSigned
                ? "PDF 처리 완료 · 결과 파일 다운로드 준비"
                : "서명 대기 상태. 도장 영역을 클릭하면 전자 도장 삽입 예시를 확인할 수 있습니다."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/40 text-xs font-mono font-bold text-blue-700 dark:text-blue-300">
            <Lock className="w-3.5 h-3.5" />
            <span>전자서명 날인 완료</span>
          </div>
          <button
            type="button"
            onClick={() => setHasSigned((prev) => !prev)}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-md",
              hasSigned
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25 hover:opacity-95"
                : "bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
            )}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{hasSigned ? "서명 날인 완료 뷰" : "서명 대기 뷰"}</span>
          </button>
        </div>
      </div>

      {/* ── Main Stage: SnapCut Signature A4 Contract Sheet ── */}
      <div className="relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden">
        {/* Subtle Background Grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(15,23,42,0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Source File Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/80 backdrop-blur-md border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-300 text-[11px] font-mono flex items-center gap-1.5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
            <span>문서: 표준_전자_용역_계약서.pdf</span>
          </span>
        </div>

        {/* A4 Document Sheet Frame */}
        <div className={cn(
          "relative w-full max-w-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700 p-6 sm:p-8 space-y-4 select-none transition-all duration-300",
          isHovered && "shadow-2xl translate-y-[-2px]"
        )}>
          {/* Document Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                  표준 전자 용역 계약서 (NDA)
                </span>
                <div className="text-[10px] font-mono text-slate-400">DOCX-2026-SEAL</div>
              </div>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200/60 dark:border-blue-800/40">
              OFFICIAL CONTRACT
            </span>
          </div>

          {/* Dummy Contract Paragraphs */}
          <div className="space-y-2 opacity-70 py-1">
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-full" />
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-5/6" />
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded w-4/6" />
          </div>

          {/* Signature Signing Box */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">서명 날인자</div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                대표이사 홍길동 (샘플) <span className="text-xs font-normal text-slate-400">(전자 도장)</span>
              </div>
              <div className="text-[10px] font-mono text-blue-600 dark:text-blue-400 mt-1 flex items-center gap-1 font-bold">
                <CheckCircle2 className="w-3 h-3" />
                <span>e-Signature Verified</span>
              </div>
            </div>

            {/* Electronic Stamp Signature */}
            <div
              onClick={() => setHasSigned(!hasSigned)}
              className="cursor-pointer group relative"
            >
              {hasSigned ? (
                <motion.div
                  initial={{ scale: 1.25, rotate: -12, opacity: 0 }}
                  animate={{ scale: 1, rotate: -4, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="w-20 h-20 rounded-full border-2 border-red-600 text-red-600 flex flex-col items-center justify-center shadow-lg bg-red-50/40 dark:bg-red-950/20 backdrop-blur-xs ring-4 ring-red-500/10"
                >
                  <span className="text-[8.5px] font-bold">전자계약</span>
                  <span className="text-xs font-extrabold tracking-widest my-0.5">인감</span>
                  <span className="text-[7px] font-mono">300 DPI</span>
                </motion.div>
              ) : (
                <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-xs text-slate-400 group-hover:border-red-400 group-hover:text-red-500 transition-colors bg-slate-50 dark:bg-slate-800/40">
                  <span className="text-[10px] font-bold">서명 날인</span>
                  <span className="text-[8px] font-mono text-slate-400 mt-0.5">클릭</span>
                </div>
              )}
            </div>
          </div>

          {/* Security Hash Stamp Tag */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>SHA-256: e3b0c44298fc1c149af...</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>서명 날인 완료</span>
            </span>
          </div>
        </div>

        {/* Output Target Summary Frame */}
        <div className="w-full max-w-lg mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono z-20 shadow-2xs">
          <div className="flex items-center gap-2">
            <FolderDown className="w-4 h-4 text-blue-600" />
            <span className="text-slate-800 dark:text-white font-bold">결과 파일:</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">표준_전자_용역_계약서_날인본.pdf</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">인감 각인 완료</span>
            <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-[10px] font-black">
              PDF READY
            </span>
          </div>
        </div>

        {/* Bottom Floating Helper Pill */}
        <div className="mt-3 z-20">
          <span className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-white/10 text-[11px] font-mono text-slate-500 flex items-center gap-2 shadow-xs">
            <span>💡 도장 영역을 클릭하면 전자 도장 삽입·해제 예시를 확인할 수 있습니다</span>
          </span>
        </div>
      </div>
    </div>
  );
}

// ── 5. File Diff Stage (create-zip 등) ────────────────────────────────
function FileDiffStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [progress, setProgress] = useState(68);

  return (
    <div className="relative w-full h-[360px] sm:h-[460px] md:h-[520px] bg-slate-950 flex flex-col justify-between p-6 sm:p-8 overflow-hidden text-white">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <Archive className="w-5 h-5 text-amber-400" />
          <span className="font-mono text-sm font-bold">ZIP-64 MULTI-THREAD ARCHIVE</span>
        </div>
        <span className="text-xs font-mono text-emerald-400 font-bold">
          48개 파일 스트리밍 압축 완료
        </span>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-auto">
        {/* Left: Raw Directory */}
        <div className="bg-slate-900/80 rounded-2xl p-5 border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>비압축 원본 폴더</span>
            <span className="text-amber-400 font-bold">1,240 MB</span>
          </div>
          <div className="space-y-1.5 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2">📁 /project-assets (24 files)</div>
            <div className="flex items-center gap-2">📁 /raw-video-4k (12 files)</div>
            <div className="flex items-center gap-2">📁 /documents-pdf (12 files)</div>
          </div>
        </div>

        {/* Right: Compressed Archive */}
        <div className="bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 rounded-2xl p-5 border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>단일 패키지 ZIP 아카이브</span>
            <span className="text-[#FF4200] font-bold text-sm">384 MB (-69%)</span>
          </div>
          <div className="space-y-2">
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500 to-[#FF4200] h-full rounded-full" style={{ width: '69%' }} />
            </div>
            <div className="text-[11px] font-mono text-emerald-400 flex items-center justify-between">
              <span>압축 알고리즘: Deflate v2.4</span>
              <span>예시 · 압축 결과: 856 MB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status */}
      <div className="bg-slate-900/90 rounded-xl p-3.5 border border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
        <span>UTF-8 한글 파일명 인코딩 지원</span>
        <span className="text-[#FF4200] font-bold">단일 ZIP 패키징</span>
      </div>
    </div>
  );
}

// ── 5.5 Strip Metadata Showcase Stage (EXIF/GPS 메타데이터 완전 소거 인스펙터 대시보드 뷰) ──
function StripMetadataShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [isStripped, setIsStripped] = useState(true);

  const sampleExifTags = [
    { label: 'GPS 위성 좌표', raw: '33.2482° N, 126.4124° E', clean: 'NULL (소거됨)', icon: MapPin, risk: 'HIGH RISK · 사내/자택 위치 특정' },
    { label: '촬영 기기 모델', raw: 'Sony Alpha 7R V (ILCE-7RM5)', clean: 'NULL (소거됨)', icon: Camera, risk: 'MEDIUM · 고유 기기 모델 노출' },
    { label: '카메라 고유 시리얼', raw: 'SN: 8492019482', clean: 'NULL (소거됨)', icon: Fingerprint, risk: 'HIGH RISK · 기기 추적 가능' },
    { label: '촬영 일시', raw: '2026-08-15 14:22:10 KST', clean: 'NULL (소거됨)', icon: Calendar, risk: 'LOW · 이동 타임라인 노출' },
    { label: '소유자 / 작성자', raw: 'Hong Gildong (MacBook-Pro)', clean: 'NULL (소거됨)', icon: User, risk: 'HIGH RISK · 실명 및 계정명 노출' },
    { label: '소프트웨어 메타', raw: 'Adobe Lightroom Classic 13.2', clean: 'NULL (소거됨)', icon: FileCode, risk: 'LOW · 편집 소프트웨어 노출' },
  ];

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none rounded-2xl border border-slate-800 shadow-2xl">
      {/* ── Top Telemetry & Control Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-3.5 h-3.5 rounded-full animate-pulse",
            isStripped ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" : "bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.9)]"
          )} />
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
              {isStripped ? <ShieldCheck className="w-4 h-4 text-emerald-400" /> : <ShieldAlert className="w-4 h-4 text-rose-500" />}
              {isStripped ? "EXIF 메타데이터 삭제 완료" : "EXIF METADATA DETECTED (촬영 위치·기기 정보 포함)"}
            </span>
            <p className="text-[11px] text-slate-400 font-mono">
              {isStripped ? "EXIF/GPS 메타데이터 제거 완료 · 원본 이미지 해상도 유지" : "사진 파일 내부에 촬영 위치 및 기기 정보 메타데이터가 포함되어 있습니다."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
            <span>예시 · 메타데이터 제거: -142 KB</span>
          </div>
          <button
            type="button"
            onClick={() => setIsStripped(!isStripped)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg",
              isStripped
                ? "bg-emerald-600 text-white shadow-emerald-600/25 hover:bg-emerald-500"
                : "bg-rose-600 text-white shadow-rose-600/25 hover:bg-rose-500"
            )}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {isStripped ? "소거 완료 상태 (안전)" : "소거 전 원본 상태 (위험)"}
          </button>
        </div>
      </div>

      {/* ── Visual Comparison Grid (Before vs After) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
        {/* Card 1: 원본 사진 + 메타데이터 분석 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-xs font-mono font-bold text-slate-200">원본 사진 (메타데이터 포함)</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold">
              6개 항목 노출 중
            </span>
          </div>

          {/* Photo Thumbnail */}
          <div className="relative h-44 rounded-xl overflow-hidden border border-slate-800 group">
            <img 
              src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1200&q=80" 
              alt="Raw Metadata Photo" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
              <span className="text-[10px] font-mono text-zinc-300">RAW EXIF FILE · 8.4 MB (4096×2730)</span>
            </div>
          </div>

          {/* Tags Table */}
          <div className="space-y-2">
            {sampleExifTags.map((tag) => {
              const Icon = tag.icon;
              return (
                <div key={tag.label} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Icon className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span>{tag.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-rose-400 font-bold">{tag.raw}</span>
                    <span className="block text-[9px] text-rose-300/70">{tag.risk}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 2: 100% 소거된 안전 사진 */}
        <div className="rounded-2xl border-2 border-emerald-500/60 bg-slate-900/90 p-5 space-y-4 shadow-[0_15px_35px_rgba(16,185,129,0.1)]">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-500/30">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono font-bold text-white">메타데이터 제거 완료본</span>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-black">
              ✓ HTTPS 암호화 전송
            </span>
          </div>

          {/* Photo Thumbnail */}
          <div className="relative h-44 rounded-xl overflow-hidden border border-emerald-500/40 group shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1200&q=80" 
              alt="Purged Clean Photo" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-between p-3">
              <span className="text-[10px] font-mono text-emerald-300 font-bold">원본 해상도 유지 · 8.26 MB</span>
              <span className="text-[9px] font-mono font-black text-white bg-emerald-600 px-2 py-0.5 rounded shadow">
                CLEANED
              </span>
            </div>
          </div>

          {/* Cleaned Tags Table */}
          <div className="space-y-2">
            {sampleExifTags.map((tag) => {
              const Icon = tag.icon;
              return (
                <div key={tag.label} className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-emerald-200">
                    <Icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{tag.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-400 font-black tracking-wider">NULL (소거 완료)</span>
                    <span className="block text-[9px] text-emerald-300/80">EXIF 제거 완료</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Bottom Trust Guarantee Banner ── */}
      <div className="bg-slate-900/90 rounded-2xl p-4 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>메타데이터 제거 안내: 이미지 해상도를 유지한 채 EXIF/GPS 태그를 제거하며, 서버 처리 파일은 약 1시간 후 자동 삭제됩니다.</span>
        </div>
        <span className="text-emerald-400 font-bold">HTTPS 전송 · 1시간 후 삭제</span>
      </div>
    </div>
  );
}

// ── 5.6 Edit Metadata Showcase Stage (EXIF/IPTC 저작권 주입 인스펙터 대시보드 뷰) ──
function EditMetadataShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [isEmbedded, setIsEmbedded] = useState(true);

  const copyrightTags = [
    { label: '저작권 고지 (Copyright)', raw: 'UNSET / 미등록 (도용 취약)', embedded: '© 2026 SNAP OTTER. All rights reserved.', icon: ShieldCheck, status: '저작권 표기 적용 완료' },
    { label: '원작자 / 아티스트', raw: 'UNKNOWN (미기재)', embedded: 'Studio Otter · Master Kim (샘플)', icon: User, status: '창작자 메타데이터 저장' },
    { label: '라이선스 조건', raw: 'ALL RIGHTS UNKNOWN', embedded: 'Commercial Protected (상업적 이용 승인)', icon: Lock, status: '무단 불펌 및 도용 방지' },
    { label: '작품 제목 및 캡션', raw: 'EMPTY (정보 없음)', embedded: '2026 Seoul Cityscape Editorial Series #01', icon: FileText, status: 'IPTC 검색 키워드 인덱싱' },
    { label: '제작 소프트웨어', raw: 'DEFAULT CAMERA RAW', embedded: 'SnapCut Professional Engine v2.4', icon: FileCode, status: '전문가 워크플로우 메타' },
  ];

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none rounded-2xl border border-slate-800 shadow-2xl">
      {/* ── Top Telemetry & Control Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-3.5 h-3.5 rounded-full animate-pulse",
            isEmbedded ? "bg-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.9)]" : "bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.9)]"
          )} />
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
              <Crown className="w-4 h-4 text-purple-400" />
              {isEmbedded ? "IPTC & EXIF COPYRIGHT EMBEDDED (저작권 보호 활성)" : "UNPROTECTED ASSET (저작권 미등록 상태)"}
            </span>
            <p className="text-[11px] text-slate-400 font-mono">
              {isEmbedded ? "사진 파일에 입력한 작성자·저작권 메타데이터 태그가 저장되었습니다." : "저작권 메타데이터가 비어 있어 작성자 정보를 추가할 수 있습니다."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsEmbedded(!isEmbedded)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer shadow-lg",
              isEmbedded
                ? "bg-purple-600 text-white shadow-purple-600/25 hover:bg-purple-500"
                : "bg-amber-600 text-white shadow-amber-600/25 hover:bg-amber-500"
            )}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {isEmbedded ? "저작권 주입 완료 (보호됨)" : "주입 전 원본 (무방비)"}
          </button>
        </div>
      </div>

      {/* ── Visual Comparison Grid (Before vs After) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
        {/* Card 1: 주입 전 무방비 상태 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs font-mono font-bold text-slate-200">주입 전 원본 사진 (저작권 정보 없음)</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">
              도용 취약
            </span>
          </div>

          {/* Photo Thumbnail */}
          <div className="relative h-44 rounded-xl overflow-hidden border border-slate-800 group">
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" 
              alt="Unprotected Photo" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
              <span className="text-[10px] font-mono text-zinc-300">RAW IMAGE · 4.8 MB (NO COPYRIGHT TAG)</span>
            </div>
          </div>

          {/* Tags Table */}
          <div className="space-y-2">
            {copyrightTags.map((tag) => {
              const Icon = tag.icon;
              return (
                <div key={tag.label} className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Icon className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{tag.label}</span>
                  </div>
                  <span className="text-amber-400 font-bold text-[11px]">{tag.raw}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 2: 저작권 각인 완료본 */}
        <div className="rounded-2xl border-2 border-purple-500/60 bg-slate-900/90 p-5 space-y-4 shadow-[0_15px_35px_rgba(168,85,247,0.15)]">
          <div className="flex items-center justify-between pb-3 border-b border-purple-500/30">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
              <span className="text-xs font-mono font-bold text-white">저작권 메타데이터 각인 완료본</span>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-300 font-black">
              ✓ COPYRIGHT PROTECTED
            </span>
          </div>

          {/* Photo Thumbnail */}
          <div className="relative h-44 rounded-xl overflow-hidden border border-purple-500/40 group shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" 
              alt="Protected Photo" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-between p-3">
              <span className="text-[10px] font-mono text-purple-200 font-bold">원본 해상도 유지 · 4.8 MB</span>
              <span className="text-[9px] font-mono font-black text-white bg-purple-600 px-2 py-0.5 rounded shadow">
                IPTC 각인됨
              </span>
            </div>
          </div>

          {/* Cleaned Tags Table */}
          <div className="space-y-2">
            {copyrightTags.map((tag) => {
              const Icon = tag.icon;
              return (
                <div key={tag.label} className="p-2.5 rounded-lg bg-purple-950/20 border border-purple-500/30 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2 text-purple-200">
                    <Icon className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>{tag.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-purple-300 font-bold text-[11px] block">{tag.embedded}</span>
                    <span className="text-[9px] text-purple-400/80">{tag.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Bottom Trust Guarantee Banner ── */}
      <div className="bg-slate-900/90 rounded-2xl p-4 border border-purple-500/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <Crown className="w-4 h-4 text-purple-400" />
          <span>EXIF/IPTC 표준 태그 저장: 주요 이미지 뷰어와 편집 프로그램에서 저장된 메타데이터 정보를 확인할 수 있습니다.</span>
        </div>
        <span className="text-purple-400 font-bold">EXIF·IPTC 태그 편집</span>
      </div>
    </div>
  );
}

// ── 5.7 Bulk Rename Showcase Stage (다중 파일 일괄 규칙명 변경 라이브 시뮬레이터 뷰) ──
function BulkRenameShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [activePreset, setActivePreset] = useState<'project' | 'date' | 'hyphen'>('project');

  const rawFiles = [
    { original: 'IMG_20260815_091244.jpg', size: '2.4 MB' },
    { original: 'KakaoTalk_Photo_2026-08-15-14-22-10_01.png', size: '4.1 MB' },
    { original: '다운로드 (11).jpeg', size: '1.8 MB' },
    { original: '스크린샷 2026-08-15 174201.png', size: '850 KB' },
    { original: 'DSC08492.ARW', size: '24.5 MB' },
  ];

  const renamedFiles = rawFiles.map((file, idx) => {
    const ext = file.original.slice(file.original.lastIndexOf('.'));
    const pad = String(idx + 1).padStart(3, '0');
    let newName = '';
    if (activePreset === 'project') {
      newName = `PROJECT_SEOUL_20261010_${pad}${ext.toLowerCase()}`;
    } else if (activePreset === 'date') {
      newName = `2026-10-10_EDITORIAL_${pad}${ext.toLowerCase()}`;
    } else {
      newName = `snap-photo-2026-${pad}${ext.toLowerCase()}`;
    }
    return { ...file, renamed: newName };
  });

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none rounded-2xl border border-slate-800 shadow-2xl">
      {/* ── Top Telemetry & Control Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-sky-400 animate-pulse shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sky-400" />
              BATCH REGEX SEQUENTIAL RENAMER (다중 파일 일괄 규칙명 엔진)
            </span>
            <p className="text-[11px] text-slate-400 font-mono">
              규칙 기반 일괄 이름 변경 · UTF-8 한글 파일명 지원 · 순차 번호 자동 패딩
            </p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActivePreset('project')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
              activePreset === 'project' ? "bg-sky-600 text-white shadow" : "text-slate-400 hover:text-white"
            )}
          >
            [프로젝트명_날짜_001]
          </button>
          <button
            type="button"
            onClick={() => setActivePreset('date')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
              activePreset === 'date' ? "bg-sky-600 text-white shadow" : "text-slate-400 hover:text-white"
            )}
          >
            [날짜_카테고리_시퀀스]
          </button>
          <button
            type="button"
            onClick={() => setActivePreset('hyphen')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
              activePreset === 'hyphen' ? "bg-sky-600 text-white shadow" : "text-slate-400 hover:text-white"
            )}
          >
            [소문자-하이픈-시퀀스]
          </button>
        </div>
      </div>

      {/* ── Visual Comparison Grid (Before vs After) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
        {/* Left Card: 난수 파일명 목록 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-xs font-mono font-bold text-slate-200">변경 전 (뒤죽박죽 불규칙 파일명)</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold">
              5개 파일 (정돈 필요)
            </span>
          </div>

          <div className="space-y-2.5">
            {rawFiles.map((f, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-md bg-slate-800 text-slate-400 text-[10px] font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-rose-400 truncate max-w-[220px] font-medium">{f.original}</span>
                </div>
                <span className="text-slate-500 text-[11px] shrink-0">{f.size}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card: 규칙명 일괄 변경 완료 */}
        <div className="rounded-2xl border-2 border-sky-500/60 bg-slate-900/90 p-5 space-y-4 shadow-[0_15px_35px_rgba(56,189,248,0.15)]">
          <div className="flex items-center justify-between pb-3 border-b border-sky-500/30">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              <span className="text-xs font-mono font-bold text-white">규칙명 일괄 변경 완료 (정돈 완료)</span>
            </div>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 font-black">
              ✓ BATCH RENAMED
            </span>
          </div>

          <div className="space-y-2.5">
            {renamedFiles.map((f, i) => (
              <div key={i} className="p-3 rounded-xl bg-sky-950/20 border border-sky-500/30 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-5 h-5 rounded-md bg-sky-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sky-300 truncate max-w-[220px] font-bold">{f.renamed}</span>
                </div>
                <span className="text-emerald-400 text-[11px] shrink-0 font-bold">준비 완료</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Trust Guarantee Banner ── */}
      <div className="bg-slate-900/90 rounded-2xl p-4 border border-sky-500/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-300">
          <CheckCircle2 className="w-4 h-4 text-sky-400" />
          <span>ZIP 단일 묶음 다운로드: 변경된 규칙명 파일들이 깨짐 없이 압축되어 1번의 클릭으로 다운로드됩니다.</span>
        </div>
        <span className="text-sky-400 font-bold">웹 기반 일괄 처리</span>
      </div>
    </div>
  );
}

// ── 6. Find Duplicates Showcase Stage (중복 찾기: 64-bit DCT pHash 지문 매트릭스 & 중복 군집화) ──
const SAMPLE_PHASH_BITS = [
  1, 0, 0, 1, 1, 1, 1, 0,
  0, 1, 1, 1, 1, 0, 1, 0,
  0, 1, 0, 0, 1, 1, 0, 0,
  0, 0, 1, 0, 1, 1, 1, 0,
  0, 0, 0, 1, 1, 1, 1, 1,
  0, 0, 0, 0, 1, 0, 0, 0,
  1, 1, 1, 0, 0, 1, 0, 0,
  1, 1, 0, 1, 0, 0, 1, 0,
];

function FindDuplicatesShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [similarity, setSimilarity] = useState(99.8);
  const [markedForDelete, setMarkedForDelete] = useState(true);

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none">
      {/* ── Top Telemetry & Control Bar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <div className="space-y-0.5">
            <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
              <Fingerprint className="w-3.5 h-3.5 text-emerald-400" />
              64-BIT DCT PERCEPTUAL HASH SCANNER
            </span>
            <p className="text-[11px] text-slate-400 font-mono">
              이미지 유사도 비교 · 중복 파일 목록 자동 분류
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/30 text-xs font-mono font-bold text-[#FF4200] flex items-center gap-1.5">
            <Trash2 className="w-3.5 h-3.5" />
            <span>예시 · 중복 용량: 12.4 MB</span>
          </div>
          <button
            type="button"
            onClick={() => setMarkedForDelete(!markedForDelete)}
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer",
              markedForDelete
                ? "bg-rose-500 text-white shadow-lg shadow-rose-500/25"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            )}
          >
            {markedForDelete ? <CheckSquare className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
            사본 파일 자동 선택 {markedForDelete ? "(활성)" : "(해제)"}
          </button>
        </div>
      </div>

      {/* ── Visual Comparison Grid (Best vs Duplicate) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 relative">
        {/* Connection Center Badge */}
        <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex-col items-center gap-1">
          <div className="px-3 py-1.5 rounded-full bg-slate-900 border-2 border-emerald-400/80 shadow-[0_0_20px_rgba(52,211,153,0.4)] text-[11px] font-mono font-black text-emerald-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{similarity}% MATCH</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 bg-black/80 px-2 py-0.5 rounded">
            Distance: 0
          </span>
        </div>

        {/* Card 1: Original Best Asset */}
        <div className="rounded-2xl border-2 border-emerald-500/60 bg-slate-900/80 p-4.5 space-y-4 shadow-[0_15px_35px_rgba(16,185,129,0.1)] relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
              <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>KEEP BEST · 최고 화질 원본</span>
            </div>
            <span className="text-xs font-mono text-slate-400">IMG_2026_RAW_01.jpg</span>
          </div>

          <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden bg-black/60 border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
              alt="최고 화질 원본"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-2">
              <span>4032 × 3024</span>
              <span className="text-emerald-400 font-bold">8.4 MB (원본 유지)</span>
            </div>
          </div>

          {/* pHash 8x8 Fingerprint Matrix */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                시각 지문 (64-bit DCT Hash)
              </span>
              <p className="text-[10px] font-mono text-emerald-400">0x9E7A4C2E1F08E4D2</p>
            </div>
            <div className="grid grid-cols-8 gap-0.5 p-1 bg-black/90 rounded border border-white/10">
              {SAMPLE_PHASH_BITS.map((bit, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "w-1.5 h-1.5 rounded-[1px]",
                    bit === 1 ? "bg-emerald-400 shadow-[0_0_4px_rgba(52,211,153,0.9)]" : "bg-slate-800"
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: Detected Duplicate Copy */}
        <div
          className={cn(
            "rounded-2xl border-2 transition-all bg-slate-900/80 p-4.5 space-y-4 relative overflow-hidden",
            markedForDelete
              ? "border-rose-500/80 shadow-[0_15px_35px_rgba(244,63,94,0.15)] ring-2 ring-rose-500/20"
              : "border-slate-800"
          )}
        >
          <div className="flex items-center justify-between">
            <div
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold",
                markedForDelete
                  ? "bg-rose-500/20 text-rose-400 border border-rose-500/40"
                  : "bg-slate-800 text-slate-300"
              )}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{markedForDelete ? "DELETE TARGET · 중복 사본" : "DUPLICATE FOUND"}</span>
            </div>
            <span className="text-xs font-mono text-slate-400">IMG_2026_copy.webp</span>
          </div>

          <div className="relative h-48 sm:h-56 rounded-xl overflow-hidden bg-black/60 border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
              alt="중복 검출된 사본"
              className={cn(
                "w-full h-full object-cover transition-opacity",
                markedForDelete ? "opacity-60" : "opacity-100"
              )}
            />
            {markedForDelete && (
              <div className="absolute inset-0 bg-rose-950/40 flex items-center justify-center pointer-events-none">
                <span className="px-4 py-2 rounded-xl bg-rose-600 text-white font-mono font-bold text-xs shadow-xl tracking-wider">
                  ✓ 정리 대상 선택됨 (-1.2 MB)
                </span>
              </div>
            )}
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-2">
              <span>1920 × 1440</span>
              <span className="text-rose-400 font-bold">1.2 MB (불필요 중복)</span>
            </div>
          </div>

          {/* pHash 8x8 Fingerprint Matrix */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                시각 지문 (동일한 DCT 에너지)
              </span>
              <p className="text-[10px] font-mono text-emerald-400">0x9E7A4C2E1F08E4D2</p>
            </div>
            <div className="grid grid-cols-8 gap-0.5 p-1 bg-black/90 rounded border border-white/10">
              {SAMPLE_PHASH_BITS.map((bit, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "w-1.5 h-1.5 rounded-[1px]",
                    bit === 1 ? "bg-emerald-400 shadow-[0_0_4px_rgba(52,211,153,0.9)]" : "bg-slate-800"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Interactive Scan Threshold Controller ── */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sliders className="w-4 h-4 text-orange-400" />
          <span className="text-xs font-mono font-bold text-slate-300">
            유사도 매칭 임계치: {similarity}%
          </span>
          <span className="text-[11px] font-mono text-slate-500">
            (쌍둥이 복사본부터 연속 촬영 컷까지 정밀 탐색)
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>HTTPS 전송 처리 · 약 1시간 보관 후 순차 자동 삭제</span>
        </div>
      </div>
    </div>
  );
}

// ── 7. HTML to Image Showcase Stage (HTML을 이미지로: 실시간 DOM 래스터화 & 2x 레티나 캡처) ──
const HTML_TEMPLATES_DEMO = [
  {
    id: 'saas-card',
    name: 'SaaS Pro Card',
    code: `<div class="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white shadow-2xl">
  <div class="flex items-center justify-between">
    <span class="px-2.5 py-1 rounded-full bg-white/20 text-xs font-bold tracking-wider">ENTERPRISE</span>
    <span class="font-mono text-lg font-black">$79/mo</span>
  </div>
  <h3 class="text-2xl font-black mt-4">Next-Gen Media Engine</h3>
  <p class="text-xs text-white/80 mt-1">Web Rendering Preview</p>
  <button class="w-full mt-6 py-2.5 bg-white text-indigo-700 font-bold rounded-xl text-sm shadow-lg">
    Instant Deploy
  </button>
</div>`,
  },
  {
    id: 'voucher',
    name: 'VIP Ticket Badge',
    code: `<div class="p-6 rounded-2xl bg-slate-900 border-2 border-amber-400 text-amber-300 shadow-2xl">
  <div class="text-center space-y-2">
    <span class="text-[10px] font-mono tracking-widest uppercase">EXCLUSIVE ACCESS</span>
    <h2 class="text-3xl font-black text-white">VIP SUMMIT 2026</h2>
    <div class="h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-3"></div>
    <p class="text-xs font-mono text-slate-400">TICKET #0482-991A · SEOUL</p>
  </div>
</div>`,
  },
];

function HtmlToImageShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const currentTpl = HTML_TEMPLATES_DEMO[selectedTemplate];

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none">
      {/* ── Top Header Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
            <FileCode className="w-4 h-4 text-indigo-400" />
            DOM RASTER ENGINE · 4K RETINA CAPTURE
          </span>
        </div>

        {/* Template Selector Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
          {HTML_TEMPLATES_DEMO.map((tpl, idx) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedTemplate(idx)}
              className={cn(
                "px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer",
                selectedTemplate === idx
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              {tpl.name}
            </button>
          ))}
        </div>
      </div>

      {/* ── Split Studio: RAW Code vs 2x Retina Rendered Image ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
        {/* Left: Raw HTML/CSS Code Editor */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Code className="w-3.5 h-3.5 text-indigo-400" />
              template.html (마크업 코드)
            </span>
            <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
              HTML5 / Tailwind CSS
            </span>
          </div>

          <pre className="p-3.5 rounded-xl bg-slate-950 font-mono text-[11px] sm:text-xs text-indigo-200 leading-relaxed overflow-x-auto border border-slate-800/80 flex-1">
            <code>{currentTpl.code}</code>
          </pre>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-1">
            <span>웹폰트 자동 인라인 Base64 번들링</span>
            <span className="text-emerald-400 font-bold">✓ 웹 폰트 렌더링 지원</span>
          </div>
        </div>

        {/* Right: 2x Retina Pixel Rasterized Graphic Output */}
        <div className="rounded-2xl border-2 border-indigo-500/50 bg-slate-900/80 p-4 space-y-3 flex flex-col justify-between shadow-[0_15px_35px_rgba(99,102,241,0.15)] relative">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              2x RETINA RASTERIZED IMAGE
            </span>
            <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded font-bold">
              PNG · 2048 × 1536 · 300 DPI
            </span>
          </div>

          {/* Checkerboard Preview Stage */}
          <div
            className="flex-1 min-h-[220px] rounded-xl p-6 flex items-center justify-center relative overflow-hidden border border-slate-800"
            style={{
              backgroundImage: 'repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%)',
              backgroundSize: '20px 20px',
            }}
          >
            {selectedTemplate === 0 ? (
              <div className="w-full max-w-sm p-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white shadow-2xl transform hover:scale-102 transition-transform">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white/20 text-xs font-bold tracking-wider">
                    ENTERPRISE
                  </span>
                  <span className="font-mono text-lg font-black">$79/mo</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black mt-3">Next-Gen Media Engine</h3>
                <p className="text-xs text-white/80 mt-1">Web Rendering Preview</p>
                <div className="w-full mt-4 py-2 bg-white text-indigo-700 font-bold rounded-xl text-center text-xs shadow-lg">
                  Instant Deploy
                </div>
              </div>
            ) : (
              <div className="w-full max-w-sm p-6 rounded-2xl bg-slate-900 border-2 border-amber-400 text-amber-300 shadow-2xl text-center space-y-2 transform hover:scale-102 transition-transform">
                <span className="text-[10px] font-mono tracking-widest uppercase">EXCLUSIVE ACCESS</span>
                <h2 className="text-2xl font-black text-white">VIP SUMMIT 2026</h2>
                <div className="h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-2" />
                <p className="text-xs font-mono text-slate-400">TICKET #0482-991A · SEOUL</p>
              </div>
            )}

            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-emerald-400 border border-emerald-400/30">
              DOM RASTERIZED
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">투명 알파 채널 유지</span>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              PNG 다운로드
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 8. Image to Base64 Showcase Stage (이미지를 Base64로: Data URI 인라인 변환 & 6대 포맷 스니펫) ──
const BASE64_SAMPLE_STR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAAC80lEQVR4nO2bv2sUQRTHP7MXoxGjoI...";

function ImageToBase64ShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [activeTab, setActiveTab] = useState<'datauri' | 'html' | 'css' | 'json' | 'markdown'>('datauri');
  const [copied, setCopied] = useState(false);

  const getCodeSnippet = () => {
    switch (activeTab) {
      case 'datauri':
        return BASE64_SAMPLE_STR;
      case 'html':
        return `<img src="${BASE64_SAMPLE_STR}" alt="App Logo" width="96" height="96" />`;
      case 'css':
        return `.app-icon {\n  background-image: url("${BASE64_SAMPLE_STR}");\n  background-size: contain;\n}`;
      case 'json':
        return `{\n  "icon": "${BASE64_SAMPLE_STR}",\n  "format": "png",\n  "size": "14.2KB"\n}`;
      case 'markdown':
        return `![App Logo](${BASE64_SAMPLE_STR})`;
      default:
        return BASE64_SAMPLE_STR;
    }
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none">
      {/* ── Top Header Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-amber-400 animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.8)]" />
          <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
            <Code className="w-4 h-4 text-amber-400" />
            DATA URI INLINE ENCODER (RFC 2397)
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold">
            HTTPS 전송 · 약 1시간 후 삭제
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold">
            Base64 인코딩 완료
          </span>
        </div>
      </div>

      {/* ── Split Studio: Original Image vs Base64 Code Snippet ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Original Image Preview (4 cols) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4.5 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="text-slate-300 font-bold">원본 이미지 파일</span>
            <span className="text-amber-400 font-mono">14.2 KB</span>
          </div>

          <div
            className="h-44 rounded-xl flex items-center justify-center p-4 border border-slate-800 relative overflow-hidden"
            style={{
              backgroundImage: 'repeating-conic-gradient(#1e293b 0% 25%, #0f172a 0% 50%)',
              backgroundSize: '16px 16px',
            }}
          >
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-amber-500 via-[#FF4200] to-rose-500 flex items-center justify-center shadow-2xl shadow-orange-500/30 border border-white/20">
              <Sparkles className="w-12 h-12 text-white animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-slate-300">
              app_icon.png (96×96)
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-mono text-slate-400">
            <div className="flex justify-between">
              <span>MIME 타입:</span>
              <span className="text-white font-bold">image/png</span>
            </div>
            <div className="flex justify-between">
              <span>인코딩 팽창률:</span>
              <span className="text-amber-400 font-bold">약 +33% (18.9 KB)</span>
            </div>
          </div>
        </div>

        {/* Right: Base64 String & Code Snippet Box (8 cols) */}
        <div className="lg:col-span-8 rounded-2xl border-2 border-amber-500/50 bg-slate-900/80 p-4.5 space-y-3 flex flex-col justify-between shadow-[0_15px_35px_rgba(245,158,11,0.12)]">
          {/* Format Tabs & Copy Button */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
              {(['datauri', 'html', 'css', 'json', 'markdown'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer uppercase",
                    activeTab === tab
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {tab === 'datauri' ? 'Data URI' : tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md",
                copied
                  ? "bg-emerald-500 text-white shadow-emerald-500/30"
                  : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30"
              )}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "복사 완료! ✓" : "COPY CODE"}
            </button>
          </div>

          {/* Snippet Code Window */}
          <pre className="p-4 rounded-xl bg-slate-950 font-mono text-[11px] sm:text-xs text-amber-200 leading-relaxed overflow-x-auto border border-slate-800/80 flex-1 whitespace-pre-wrap break-all max-h-[180px]">
            <code>{getCodeSnippet()}</code>
          </pre>

          <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
            <span>HTML img src나 CSS background에 즉시 붙여넣기 가능</span>
            <span className="text-emerald-400 font-bold">HTTPS 전송 · 약 1시간 후 삭제</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 9. Histogram Showcase Stage (RGB 및 휘도 히스토그램 256-Bin 실시간 분석기) ──
function generateHistogramPath(seed: number, offset: number, peak: number): string {
  const points: [number, number][] = [];
  const width = 480;
  const height = 180;
  
  for (let i = 0; i <= 64; i++) {
    const x = (i / 64) * width;
    const normX = i / 64;
    // Bell-curve with slight noise for natural photographic waveform
    const dist = Math.abs(normX - offset);
    const curve = Math.exp(-Math.pow(dist * 3.5, 2)) * peak;
    const noise = (Math.sin(i * seed * 1.5) * 0.15 + 0.15) * curve;
    const y = height - Math.max(4, Math.min(height - 10, (curve + noise) * height));
    points.push([x, y]);
  }
  
  // Close the SVG path to bottom
  const d = `M 0 ${height} ` + points.map(([x, y]) => `L ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ` L ${width} ${height} Z`;
  return d;
}

function HistogramShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [activeChannel, setActiveChannel] = useState<'rgb' | 'r' | 'g' | 'b' | 'luma'>('rgb');
  const [scaleMode, setScaleMode] = useState<'linear' | 'log'>('linear');

  const rPath = generateHistogramPath(1.2, 0.42, 0.78);
  const gPath = generateHistogramPath(1.7, 0.48, 0.85);
  const bPath = generateHistogramPath(2.1, 0.58, 0.92);
  const lumaPath = generateHistogramPath(1.5, 0.49, 0.82);

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none">
      {/* ── Top Header Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
          <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            256-BIN RGB & LUMINANCE WAVEFORM SPECTRUM
          </span>
        </div>

        {/* Channel & Scale Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
            {(['rgb', 'r', 'g', 'b', 'luma'] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setActiveChannel(ch)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer uppercase",
                  activeChannel === ch
                    ? ch === 'r'
                      ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
                      : ch === 'g'
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                      : ch === 'b'
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : ch === 'luma'
                      ? "bg-slate-200 text-slate-950 shadow-md"
                      : "bg-cyan-600 text-white shadow-md shadow-cyan-600/30"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                {ch === 'rgb' ? 'RGB 복합' : ch === 'luma' ? 'Luma 휘도' : ch.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
            <button
              type="button"
              onClick={() => setScaleMode('linear')}
              className={cn(
                "px-2.5 py-1 rounded-lg transition-all cursor-pointer",
                scaleMode === 'linear' ? "bg-slate-800 text-white font-bold" : "text-slate-400"
              )}
            >
              선형
            </button>
            <button
              type="button"
              onClick={() => setScaleMode('log')}
              className={cn(
                "px-2.5 py-1 rounded-lg transition-all cursor-pointer",
                scaleMode === 'log' ? "bg-slate-800 text-white font-bold" : "text-slate-400"
              )}
            >
              로그 (Log)
            </button>
          </div>
        </div>
      </div>

      {/* ── Split Studio: Image Telemetry vs 256-Bin Waveform ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: HDR Source Image & Clipping Telemetry (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-4.5 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="text-slate-300 font-bold">노출 분석 원본 (HDR)</span>
            <span className="text-cyan-400 font-mono">4032 × 3024 · 32-bit Float</span>
          </div>

          <div className="relative h-44 rounded-xl overflow-hidden bg-black/60 border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
              alt="히스토그램 분석 대상"
              className="w-full h-full object-cover"
            />
            {/* Telemetry Overlays */}
            <div className="absolute top-2 left-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-emerald-400 border border-emerald-400/30">
              ✓ SHADOW CLIPPING: 0.12% (양호)
            </div>
            <div className="absolute top-2 right-2 px-2 py-1 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-cyan-400 border border-cyan-400/30">
              ✓ HIGHLIGHT CLIPPING: 0.04%
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
              <span className="text-[10px] text-slate-400">평균 휘도 (Mean)</span>
              <p className="text-white font-bold text-sm">118.4 / 255</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-0.5">
              <span className="text-[10px] text-slate-400">동적 범위 (DR)</span>
              <p className="text-emerald-400 font-bold text-sm">11.8 EV</p>
            </div>
          </div>
        </div>

        {/* Right: 256-Bin Waveform Chart (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-cyan-500/50 bg-slate-900/80 p-4.5 space-y-3 flex flex-col justify-between shadow-[0_15px_35px_rgba(6,182,212,0.12)]">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="text-cyan-300 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              256-BIN REALTIME HISTOGRAM GRAPH
            </span>
            <span className="text-[10px] bg-cyan-500/15 text-cyan-400 px-2 py-0.5 rounded font-bold">
              0 (암부) ➔ 255 (명부)
            </span>
          </div>

          {/* SVG Waveform Canvas */}
          <div className="relative w-full h-[180px] bg-slate-950 rounded-xl p-2 border border-slate-800/80 overflow-hidden flex items-end">
            {/* Grid Lines */}
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 pointer-events-none opacity-20">
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-r border-b border-white" />
              <div className="border-b border-white" />
              <div className="border-r border-white" />
              <div className="border-r border-white" />
              <div className="border-r border-white" />
              <div />
            </div>

            <svg viewBox="0 0 480 180" className="w-full h-full preserve-3d" preserveAspectRatio="none">
              <defs>
                <linearGradient id="gradRed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="gradGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="gradLuma" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {(activeChannel === 'rgb' || activeChannel === 'r') && (
                <path d={rPath} fill="url(#gradRed)" stroke="#f43f5e" strokeWidth="1.5" className="transition-all" />
              )}
              {(activeChannel === 'rgb' || activeChannel === 'g') && (
                <path d={gPath} fill="url(#gradGreen)" stroke="#10b981" strokeWidth="1.5" className="transition-all" />
              )}
              {(activeChannel === 'rgb' || activeChannel === 'b') && (
                <path d={bPath} fill="url(#gradBlue)" stroke="#3b82f6" strokeWidth="1.5" className="transition-all" />
              )}
              {activeChannel === 'luma' && (
                <path d={lumaPath} fill="url(#gradLuma)" stroke="#f8fafc" strokeWidth="1.5" className="transition-all" />
              )}
            </svg>
          </div>

          {/* Scale Labels & Tone Zones */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-1 pt-0.5">
            <span className="text-slate-500">0 (Shadows)</span>
            <span className="text-cyan-400">128 (Midtones)</span>
            <span className="text-slate-500">255 (Highlights)</span>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800">
            <span>총 분석 픽셀: 4,032,000 px</span>
            <span className="text-emerald-400 font-bold">이미지 히스토그램 프리뷰</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 10. LQIP Placeholder Showcase Stage (초경량 블러 프리뷰: 점진적 블러업 & Data URI) ──
const LQIP_BASE64_SAMPLE = "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAwAPxF8tlGsJ6QjBAFAAAByiWUAAM3P7rYAP77t+V4d3P8q0AAAAA==";

function LqipPlaceholderShowcaseStage({ spec }: { spec: ToolPrecisionSpec }) {
  const [loadStage, setLoadStage] = useState<'lqip' | 'blur' | 'full'>('full');
  const [copied, setCopied] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<'datauri' | 'nextjs' | 'html' | 'svg'>('datauri');

  const triggerSimulation = () => {
    setLoadStage('lqip');
    setTimeout(() => {
      setLoadStage('blur');
    }, 700);
    setTimeout(() => {
      setLoadStage('full');
    }, 1800);
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCodeSnippet = () => {
    switch (activeCodeTab) {
      case 'datauri':
        return LQIP_BASE64_SAMPLE;
      case 'nextjs':
        return `<Image\n  src="/hero.jpg"\n  alt="Hero Image"\n  width={1200}\n  height={800}\n  placeholder="blur"\n  blurDataURL="${LQIP_BASE64_SAMPLE}"\n/>`;
      case 'html':
        return `<div class="image-wrapper" style="background-image: url('${LQIP_BASE64_SAMPLE}'); background-size: cover; filter: blur(20px);">\n  <img src="/hero.jpg" loading="lazy" onload="this.parentElement.style.filter='none'" />\n</div>`;
      case 'svg':
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 12">\n  <filter id="b" color-interpolation-filters="sRGB">\n    <feGaussianBlur stdDeviation="1" />\n  </filter>\n  <image preserveAspectRatio="none" filter="url(#b)" href="${LQIP_BASE64_SAMPLE}" width="100%" height="100%"/>\n</svg>`;
      default:
        return LQIP_BASE64_SAMPLE;
    }
  };

  return (
    <div className="w-full bg-slate-950 p-4 sm:p-6 md:p-8 space-y-6 select-none">
      {/* ── Top Header Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <span className="text-xs font-mono font-bold text-white tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            LOW QUALITY IMAGE PLACEHOLDER (LQIP) ENGINE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            레이아웃 이동 방지용 저용량 프리뷰
          </span>
          <button
            type="button"
            onClick={triggerSimulation}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow"
          >
            <RefreshCw className="w-3.5 h-3.5 text-orange-400 animate-spin" style={{ animationDuration: '4s' }} />
            점진적 로딩 시뮬레이션
          </button>
        </div>
      </div>

      {/* ── Split Studio: Progressive Blur-up Simulator vs Inline Code Snippets ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Progressive Blur-Up Simulator (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-4.5 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-2">
            <span className="text-slate-300 font-bold">점진적 블러업 (Progressive Blur-Up)</span>
            <span className="text-emerald-400 font-bold">
              {loadStage === 'lqip' ? '1단계: 나노 Data URI' : loadStage === 'blur' ? '2단계: 가우시안 확장' : '3단계: 고화질 완료'}
            </span>
          </div>

          {/* Interactive Simulation Frame */}
          <div className="relative h-48 rounded-xl overflow-hidden bg-black/80 border border-slate-800 flex items-center justify-center">
            {/* 16x16 Nano Canvas Simulation */}
            {loadStage === 'lqip' && (
              <div className="w-full h-full flex flex-col items-center justify-center space-y-2 bg-slate-900">
                <div className="w-16 h-12 rounded border border-white/20 bg-gradient-to-tr from-amber-700 to-indigo-800 pixelated animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-400 bg-black/80 px-2 py-0.5 rounded">
                  16×16 px · 경량 인라인 프리뷰
                </span>
              </div>
            )}

            {/* Blurred Progressive State */}
            {loadStage === 'blur' && (
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=120&q=40"
                  alt="LQIP 블러 단계"
                  className="w-full h-full object-cover scale-110 filter blur-xl"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[11px] font-mono text-white border border-white/20">
                    레이아웃 공간 사전 확보 프리뷰
                  </span>
                </div>
              </div>
            )}

            {/* Full High-Resolution Loaded State */}
            {loadStage === 'full' && (
              <div className="relative w-full h-full transition-opacity duration-700">
                <img
                  src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80"
                  alt="고화질 완료"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>4K 풀컬러 렌더링 완료</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-1">
            <span>저용량 플레이스홀더 예시</span>
            <span className="text-emerald-400 font-bold">빠른 초기 화면 표시용</span>
          </div>
        </div>

        {/* Right: Inline LQIP Code Snippets (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-emerald-500/50 bg-slate-900/80 p-4.5 space-y-3 flex flex-col justify-between shadow-[0_15px_35px_rgba(16,185,129,0.12)]">
          {/* Format Tabs & Copy */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800">
              {(['datauri', 'nextjs', 'html', 'svg'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCodeTab(tab)}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer uppercase",
                    activeCodeTab === tab
                      ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  )}
                >
                  {tab === 'datauri' ? 'Data URI' : tab === 'nextjs' ? 'Next.js' : tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-md",
                copied
                  ? "bg-emerald-500 text-white shadow-emerald-500/30"
                  : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30"
              )}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "복사 완료! ✓" : "COPY CODE"}
            </button>
          </div>

          {/* Snippet Code Window */}
          <pre className="p-4 rounded-xl bg-slate-950 font-mono text-[11px] sm:text-xs text-emerald-200 leading-relaxed overflow-x-auto border border-slate-800/80 flex-1 whitespace-pre-wrap break-all max-h-[180px]">
            <code>{getCodeSnippet()}</code>
          </pre>

          <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
            <span>Next.js Image placeholder="blur" 바로 사용 가능</span>
            <span className="text-emerald-400 font-bold">HTTPS 전송 · 약 1시간 후 삭제</span>
          </div>
        </div>
      </div>
    </div>
  );
}

