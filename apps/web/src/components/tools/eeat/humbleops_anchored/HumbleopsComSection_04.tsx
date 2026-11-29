// @ts-nocheck
// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [humbleops_anchored/HumbleopsComSection_04.tsx]
// ⚠️ ZERO-HANDWRITTEN-JSX COMPLIANT: DO NOT MODIFY SKELETON MANUALLY
// Injected by: nexus_lego_composer guard_backfill | Timestamp: 2026-09-16T08:46:11.166499
// ============================================================================
import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import './humbleops_com.scoped.css';
import { WebGPUScanningMaskViewer } from './viewers/WebGPUScanningMaskViewer';
import { RefractionShadowComparisonViewer } from './viewers/RefractionShadowComparisonViewer';
import { StampVectorExtractViewer } from './viewers/StampVectorExtractViewer';
import { BatchQueueSimulationViewer } from './viewers/BatchQueueSimulationViewer';
import { WebGpuSdkTerminalViewer } from './viewers/WebGpuSdkTerminalViewer';
import { VideoLocalMountViewer } from './viewers/VideoLocalMountViewer';
import { VideoKeyframeIndexViewer } from './viewers/VideoKeyframeIndexViewer';
import { VideoAccurateScrubberViewer } from './viewers/VideoAccurateScrubberViewer';
import { VideoStreamCopyViewer } from './viewers/VideoStreamCopyViewer';
import { VideoInstantExportViewer } from './viewers/VideoInstantExportViewer';
import {
  TrimVideoViewer0,
  TrimVideoViewer1,
  TrimVideoViewer2,
  TrimVideoViewer3,
  TrimVideoViewer4,
} from './viewers/TrimVideoViewers';
import {
  CropVideoViewer0,
  CropVideoViewer1,
  CropVideoViewer2,
  CropVideoViewer3,
  CropVideoViewer4,
} from './viewers/CropVideoViewers';
import {
  ResizeVideoViewer0,
  ResizeVideoViewer1,
  ResizeVideoViewer2,
  ResizeVideoViewer3,
  ResizeVideoViewer4,
} from './viewers/ResizeVideoViewers';
import {
  RotateVideoViewer0,
  RotateVideoViewer1,
  RotateVideoViewer2,
  RotateVideoViewer3,
  RotateVideoViewer4,
} from './viewers/RotateVideoViewers';
import {
  MuteVideoViewer0,
  MuteVideoViewer1,
  MuteVideoViewer2,
  MuteVideoViewer3,
  MuteVideoViewer4,
} from './viewers/MuteVideoViewers';
import {
  VideoSpeedViewer0,
  VideoSpeedViewer1,
  VideoSpeedViewer2,
  VideoSpeedViewer3,
  VideoSpeedViewer4,
} from './viewers/VideoSpeedViewers';
import {
  ChangeFpsViewer0,
  ChangeFpsViewer1,
  ChangeFpsViewer2,
  ChangeFpsViewer3,
  ChangeFpsViewer4,
} from './viewers/ChangeFpsViewers';
import {
  ReverseVideoViewer0,
  ReverseVideoViewer1,
  ReverseVideoViewer2,
  ReverseVideoViewer3,
  ReverseVideoViewer4,
} from './viewers/ReverseVideoViewers';
import {
  LoopVideoViewer0,
  LoopVideoViewer1,
  LoopVideoViewer2,
  LoopVideoViewer3,
  LoopVideoViewer4,
} from './viewers/LoopVideoViewers';
import {
  VideoColorViewer0,
  VideoColorViewer1,
  VideoColorViewer2,
  VideoColorViewer3,
  VideoColorViewer4,
} from './viewers/VideoColorViewers';
import {
  VideoLoudnormViewer0,
  VideoLoudnormViewer1,
  VideoLoudnormViewer2,
  VideoLoudnormViewer3,
  VideoLoudnormViewer4,
} from './viewers/VideoLoudnormViewers';
import {
  ConvertVideoViewer0,
  ConvertVideoViewer1,
  ConvertVideoViewer2,
  ConvertVideoViewer3,
  ConvertVideoViewer4,
} from './viewers/ConvertVideoViewers';
import {
  CompressVideoViewer0,
  CompressVideoViewer1,
  CompressVideoViewer2,
  CompressVideoViewer3,
  CompressVideoViewer4,
} from './viewers/CompressVideoViewers';
import {
  VideoToGifViewer0,
  VideoToGifViewer1,
  VideoToGifViewer2,
  VideoToGifViewer3,
  VideoToGifViewer4,
} from './viewers/VideoToGifViewers';
import {
  GifToVideoViewer0,
  GifToVideoViewer1,
  GifToVideoViewer2,
  GifToVideoViewer3,
  GifToVideoViewer4,
} from './viewers/GifToVideoViewers';
import {
  VideoToWebpViewer0,
  VideoToWebpViewer1,
  VideoToWebpViewer2,
  VideoToWebpViewer3,
  VideoToWebpViewer4,
} from './viewers/VideoToWebpViewers';
import {
  VideoToFramesViewer0,
  VideoToFramesViewer1,
  VideoToFramesViewer2,
  VideoToFramesViewer3,
  VideoToFramesViewer4,
} from './viewers/VideoToFramesViewers';
import {
  AspectPadViewer0,
  AspectPadViewer1,
  AspectPadViewer2,
  AspectPadViewer3,
  AspectPadViewer4,
} from './viewers/AspectPadViewers';
import {
  BlurPadViewer0,
  BlurPadViewer1,
  BlurPadViewer2,
  BlurPadViewer3,
  BlurPadViewer4,
} from './viewers/BlurPadViewers';
import {
  WatermarkVideoViewer0,
  WatermarkVideoViewer1,
  WatermarkVideoViewer2,
  WatermarkVideoViewer3,
  WatermarkVideoViewer4,
} from './viewers/WatermarkVideoViewers';
import {
  StabilizeVideoViewer0,
  StabilizeVideoViewer1,
  StabilizeVideoViewer2,
  StabilizeVideoViewer3,
  StabilizeVideoViewer4,
} from './viewers/StabilizeVideoViewers';
import {
  MergeVideosViewer0,
  MergeVideosViewer1,
  MergeVideosViewer2,
  MergeVideosViewer3,
  MergeVideosViewer4,
} from './viewers/MergeVideosViewers';
import {
  ReplaceAudioViewer0,
  ReplaceAudioViewer1,
  ReplaceAudioViewer2,
  ReplaceAudioViewer3,
  ReplaceAudioViewer4,
} from './viewers/ReplaceAudioViewers';
import {
  ImagesToVideoViewer0,
  ImagesToVideoViewer1,
  ImagesToVideoViewer2,
  ImagesToVideoViewer3,
  ImagesToVideoViewer4,
} from './viewers/ImagesToVideoViewers';
import {
  AutoSubtitlesViewer0,
  AutoSubtitlesViewer1,
  AutoSubtitlesViewer2,
  AutoSubtitlesViewer3,
  AutoSubtitlesViewer4,
} from './viewers/AutoSubtitlesViewers';
import {
  BurnSubtitlesViewer0,
  BurnSubtitlesViewer1,
  BurnSubtitlesViewer2,
  BurnSubtitlesViewer3,
  BurnSubtitlesViewer4,
} from './viewers/BurnSubtitlesViewers';
import {
  EmbedSubtitlesViewer0,
  EmbedSubtitlesViewer1,
  EmbedSubtitlesViewer2,
  EmbedSubtitlesViewer3,
  EmbedSubtitlesViewer4,
} from './viewers/EmbedSubtitlesViewers';
import {
  ExtractSubtitlesViewer0,
  ExtractSubtitlesViewer1,
  ExtractSubtitlesViewer2,
  ExtractSubtitlesViewer3,
  ExtractSubtitlesViewer4,
} from './viewers/ExtractSubtitlesViewers';
import {
  VideoMetadataViewer0,
  VideoMetadataViewer1,
  VideoMetadataViewer2,
  VideoMetadataViewer3,
  VideoMetadataViewer4,
} from './viewers/VideoMetadataViewers';
import {
  TrimAudioViewer0,
  TrimAudioViewer1,
  TrimAudioViewer2,
  TrimAudioViewer3,
  TrimAudioViewer4,
} from './viewers/TrimAudioViewers';
import {
  ExtractAudioViewer0,
  ExtractAudioViewer1,
  ExtractAudioViewer2,
  ExtractAudioViewer3,
  ExtractAudioViewer4,
} from './viewers/ExtractAudioViewers';
import {
  VolumeAdjustViewer0,
  VolumeAdjustViewer1,
  VolumeAdjustViewer2,
  VolumeAdjustViewer3,
  VolumeAdjustViewer4,
} from './viewers/VolumeAdjustViewers';
import {
  NormalizeAudioViewer0,
  NormalizeAudioViewer1,
  NormalizeAudioViewer2,
  NormalizeAudioViewer3,
  NormalizeAudioViewer4,
} from './viewers/NormalizeAudioViewers';
import {
  FadeAudioViewer0,
  FadeAudioViewer1,
  FadeAudioViewer2,
  FadeAudioViewer3,
  FadeAudioViewer4,
} from './viewers/FadeAudioViewers';
import {
  AudioSpeedViewer0,
  AudioSpeedViewer1,
  AudioSpeedViewer2,
  AudioSpeedViewer3,
  AudioSpeedViewer4,
} from './viewers/AudioSpeedViewers';
import {
  PitchShiftViewer0,
  PitchShiftViewer1,
  PitchShiftViewer2,
  PitchShiftViewer3,
  PitchShiftViewer4,
} from './viewers/PitchShiftViewers';
import {
  ReverseAudioViewer0,
  ReverseAudioViewer1,
  ReverseAudioViewer2,
  ReverseAudioViewer3,
  ReverseAudioViewer4,
} from './viewers/ReverseAudioViewers';
import {
  AudioChannelsViewer0,
  AudioChannelsViewer1,
  AudioChannelsViewer2,
  AudioChannelsViewer3,
  AudioChannelsViewer4,
} from './viewers/AudioChannelsViewers';
import {
  SilenceRemovalViewer0,
  SilenceRemovalViewer1,
  SilenceRemovalViewer2,
  SilenceRemovalViewer3,
  SilenceRemovalViewer4,
} from './viewers/SilenceRemovalViewers';
import {
  AudioNoiseReductionViewer0,
  AudioNoiseReductionViewer1,
  AudioNoiseReductionViewer2,
  AudioNoiseReductionViewer3,
  AudioNoiseReductionViewer4,
} from './viewers/AudioNoiseReductionViewers';
import {
  ConvertAudioViewer0,
  ConvertAudioViewer1,
  ConvertAudioViewer2,
  ConvertAudioViewer3,
  ConvertAudioViewer4,
} from './viewers/ConvertAudioViewers';
import {
  RingtoneMakerViewer0,
  RingtoneMakerViewer1,
  RingtoneMakerViewer2,
  RingtoneMakerViewer3,
  RingtoneMakerViewer4,
} from './viewers/RingtoneMakerViewers';
import {
  TranscribeAudioViewer0,
  TranscribeAudioViewer1,
  TranscribeAudioViewer2,
  TranscribeAudioViewer3,
  TranscribeAudioViewer4,
} from './viewers/TranscribeAudioViewers';
import {
  MergeAudioViewer0,
  MergeAudioViewer1,
  MergeAudioViewer2,
  MergeAudioViewer3,
  MergeAudioViewer4,
} from './viewers/MergeAudioViewers';
import {
  SplitAudioViewer0,
  SplitAudioViewer1,
  SplitAudioViewer2,
  SplitAudioViewer3,
  SplitAudioViewer4,
} from './viewers/SplitAudioViewers';
import {
  WaveformImageViewer0,
  WaveformImageViewer1,
  WaveformImageViewer2,
  WaveformImageViewer3,
  WaveformImageViewer4,
} from './viewers/WaveformImageViewers';
import {
  AudioMetadataViewer0,
  AudioMetadataViewer1,
  AudioMetadataViewer2,
  AudioMetadataViewer3,
  AudioMetadataViewer4,
} from './viewers/AudioMetadataViewers';
import {
  CsvExcelViewer0,
  CsvExcelViewer1,
  CsvExcelViewer2,
  CsvExcelViewer3,
  CsvExcelViewer4,
} from './viewers/CsvExcelViewers';
import {
  CsvJsonViewer0,
  CsvJsonViewer1,
  CsvJsonViewer2,
  CsvJsonViewer3,
  CsvJsonViewer4,
} from './viewers/CsvJsonViewers';
import {
  JsonXmlViewer0,
  JsonXmlViewer1,
  JsonXmlViewer2,
  JsonXmlViewer3,
  JsonXmlViewer4,
} from './viewers/JsonXmlViewers';
import {
  XmlToCsvViewer0,
  XmlToCsvViewer1,
  XmlToCsvViewer2,
  XmlToCsvViewer3,
  XmlToCsvViewer4,
} from './viewers/XmlToCsvViewers';
import {
  YamlJsonViewer0,
  YamlJsonViewer1,
  YamlJsonViewer2,
  YamlJsonViewer3,
  YamlJsonViewer4,
} from './viewers/YamlJsonViewers';
import {
  SplitCsvViewer0,
  SplitCsvViewer1,
  SplitCsvViewer2,
  SplitCsvViewer3,
  SplitCsvViewer4,
} from './viewers/SplitCsvViewers';
import {
  MergeCsvsViewer0,
  MergeCsvsViewer1,
  MergeCsvsViewer2,
  MergeCsvsViewer3,
  MergeCsvsViewer4,
} from './viewers/MergeCsvsViewers';
import {
  ChartMakerViewer0,
  ChartMakerViewer1,
  ChartMakerViewer2,
  ChartMakerViewer3,
  ChartMakerViewer4,
} from './viewers/ChartMakerViewers';
import {
  ZipFilesViewer0,
  ZipFilesViewer1,
  ZipFilesViewer2,
  ZipFilesViewer3,
  ZipFilesViewer4,
} from './viewers/ZipFilesViewers';
import {
  UnzipFilesViewer0,
  UnzipFilesViewer1,
  UnzipFilesViewer2,
  UnzipFilesViewer3,
  UnzipFilesViewer4,
} from './viewers/UnzipFilesViewers';
import { AudioPcmDecodeViewer } from './viewers/AudioPcmDecodeViewer';
import { AudioFftSpectrumViewer } from './viewers/AudioFftSpectrumViewer';
import { AudioCodecTranscodeViewer } from './viewers/AudioCodecTranscodeViewer';
import { AudioLoudnormViewer } from './viewers/AudioLoudnormViewer';
import { AudioMetadataExportViewer } from './viewers/AudioMetadataExportViewer';
import { PdfAirgapSandboxViewer } from './viewers/PdfAirgapSandboxViewer';
import { PdfPageOrganizerViewer } from './viewers/PdfPageOrganizerViewer';
import { PdfOfficialSealViewer } from './viewers/PdfOfficialSealViewer';
import { PdfSecureCompressViewer } from './viewers/PdfSecureCompressViewer';
import { PdfIsoExportViewer } from './viewers/PdfIsoExportViewer';
import { FileCsvSpreadsheetViewer } from './viewers/FileCsvSpreadsheetViewer';
import { FileJsonAstViewer } from './viewers/FileJsonAstViewer';
import { FileChunkSlicerViewer } from './viewers/FileChunkSlicerViewer';
import { FileDeflateCompressViewer } from './viewers/FileDeflateCompressViewer';
import { FileArchiveTreeViewer } from './viewers/FileArchiveTreeViewer';
import {
  EpsLoadMountViewer,
  EpsPaperMappingViewer,
  EpsBitstreamBindViewer,
  EpsCatalogBuildViewer,
  EpsInstantExportViewer,
} from './viewers/EpsToPdfViewers';
import {
  PerspectivePinLoupeViewer,
  PerspectiveHomographyViewer,
  PerspectiveMagicScanViewer,
  PerspectiveRatioPresetsViewer,
  PerspectiveInstantExportViewer,
} from './viewers/PerspectiveCropViewers';
import {
  RemoveBgLoadViewer,
  RemoveBgDetectViewer,
  RemoveBgMattingViewer,
  RemoveBgPackingViewer,
  RemoveBgExportViewer,
} from './viewers/RemoveBgViewers';
import {
  UpscaleTilingViewer,
  UpscaleFeatureViewer,
  UpscalePixelSynthViewer,
  UpscalePrintDpiViewer,
  UpscaleExportViewer,
} from './viewers/ImageUpscaleViewers';
import {
  CropRatioSnapViewer,
  CropRuleOfThirdsViewer,
  CropStraightenViewer,
  CropLosslessCutViewer,
  CropInstantExportViewer,
} from './viewers/CropImageViewers';
import {
  ResizeRatioLockViewer,
  ResizeLanczos3Viewer,
  ResizeSharpeningViewer,
  ResizeDpiPrintViewer,
  ResizeLosslessExportViewer,
} from './viewers/ResizeImageViewers';
import {
  CompressBufferAnalyzeViewer,
  CompressHvsQuantViewer,
  CompressMetaStripViewer,
  CompressWebpAvifPackViewer,
  CompressInstantExportViewer,
} from './viewers/ImageCompressViewers';
import {
  AdjustRawUnpackViewer,
  AdjustWebGpuShadersViewer,
  AdjustZeroLagTuningViewer,
  AdjustWideGamutViewer,
  AdjustHdrExportViewer,
} from './viewers/AdjustColorsViewers';
import {
  SharpenMountViewer,
  SharpenUnsharpMaskViewer,
  SharpenDeHaloViewer,
  SharpenSplitLoupeViewer,
  SharpenExportViewer,
} from './viewers/SharpeningViewers';
import {
  ReplaceColorEyedropperViewer,
  ReplaceColorDeltaEMaskViewer,
  ReplaceColorRecolorViewer,
  ReplaceColorEdgeBlendViewer,
  ReplaceColorExportViewer,
} from './viewers/ReplaceColorViewers';
import {
  ColorBlindLmsConvertViewer,
  ColorBlindDeficiencyMatrixViewer,
  ColorBlindRgbSynthViewer,
  ColorBlindContrastAuditViewer,
  ColorBlindAuditExportViewer,
} from './viewers/ColorBlindnessViewers';
import {
  DuotoneLumaExtractViewer,
  DuotonePalettePairViewer,
  DuotoneGradientMapViewer,
  DuotoneIntensityBlendViewer,
  DuotoneInstantExportViewer,
} from './viewers/DuotoneViewers';
import {
  PixelateMountViewer,
  PixelateGridSamplingViewer,
  PixelateDownsampleViewer,
  PixelateEdgeBlendViewer,
  PixelateSafeExportViewer,
} from './viewers/PixelateViewers';
import {
  VignetteCenterViewer,
  VignetteShapeRadiusViewer,
  VignetteFalloffCurveViewer,
  VignetteTintBlendViewer,
  VignetteExportViewer,
} from './viewers/VignetteViewers';
import {
  NoiseRemovalScanViewer,
  NoiseRemovalProtectViewer,
  NoiseRemovalBilateralViewer,
  NoiseRemovalSplitViewer,
  NoiseRemovalExportViewer,
} from './viewers/NoiseRemovalViewers';
import {
  SmartCropMountViewer,
  SmartCropAttentionViewer,
  SmartCropCompositionViewer,
  SmartCropSubpixelCutViewer,
  SmartCropExportViewer,
} from './viewers/SmartCropViewers';
import {
  RemoveGifUnpackViewer,
  RemoveGifTrackViewer,
  RemoveGifAlphaViewer,
  RemoveGifLoopViewer,
  RemoveGifSaveViewer,
} from './viewers/RemoveGifBackgroundViewers';
import {
  EraseBrushMaskingViewer,
  EraseContextAnalysisViewer,
  EraseNeuralInpaintViewer,
  EraseSeamlessBlendViewer,
  EraseLosslessExportViewer,
} from './viewers/EraseObjectViewers';
import {
  BlurFacesDetectViewer,
  BlurFacesSelectionViewer,
  BlurFacesStyleViewer,
  BlurFacesPreviewViewer,
  BlurFacesExportViewer,
} from './viewers/BlurFacesViewers';
import {
  BgReplaceMattingViewer,
  BgReplaceCompositingViewer,
  BgReplaceExportViewer,
} from './viewers/BackgroundReplaceViewers';
import {
  TransparencyGridDetectViewer,
  TransparencyAlphaMaskViewer,
  TransparencyDefringeViewer,
  TransparencyEdgeFeatherViewer,
  TransparencyExportViewer,
} from './viewers/TransparencyFixerViewers';
import {
  ContentAwareEnergyMapViewer,
  ContentAwareSeamPathViewer,
  ContentAwareCarvingViewer,
  ContentAwareBlendingViewer,
  ContentAwareExportViewer,
} from './viewers/ContentAwareResizeViewers';
import {
  CanvasExpandScanViewer,
  CanvasExpandPaddingViewer,
  CanvasExpandPatternSynthViewer,
  CanvasExpandBlendingViewer,
  CanvasExpandExportViewer,
} from './viewers/AiCanvasExpandViewers';
import {
  EnhanceExposureScanViewer,
  EnhanceToneMappingViewer,
  EnhanceMicroSharpenViewer,
  EnhanceVibranceBoostViewer,
  EnhanceClarityExportViewer,
} from './viewers/EnhancePhotoViewers';
import {
  EnhanceFaceLandmarkViewer,
  EnhanceFaceFreqSepViewer,
  EnhanceFaceSpotInpaintViewer,
  EnhanceFaceEyesLipViewer,
  EnhanceFacePortraitExportViewer,
} from './viewers/EnhanceFacesViewers';
import {
  ColorizeLumaDecomposeViewer,
  ColorizeSemanticParserViewer,
  ColorizeChromaTensorViewer,
  ColorizeToneBalancerViewer,
  ColorizeHiResExportViewer,
} from './viewers/ColorizeViewers';
import {
  RedEyePupilDetectViewer,
  RedEyeChromaMaskViewer,
  RedEyeMelaninSynthViewer,
  RedEyeCatchlightViewer,
  RedEyeInstantSaveViewer,
} from './viewers/RedEyeRemovalViewers';
import {
  RestoreDamageDetectViewer,
  RestorePatchInpaintViewer,
  RestoreDeYellowingViewer,
  RestoreGrainControlViewer,
  RestoreArchiveExportViewer,
} from './viewers/RestorePhotoViewers';
import {
  BlurBgMountBufferViewer,
  BlurBgDepthSegmentViewer,
  BlurBgOpticBokehViewer,
  BlurBgPreviewInteractiveViewer,
  BlurBgInstantExportViewer,
} from './viewers/BlurBackgroundViewers';
import {
  PadRatioAnalyzeViewer,
  PadTargetFrameViewer,
  PadBgStyleViewer,
  PadCanvasBuildViewer,
  PadInstantExportViewer,
} from './viewers/ImagePadViewers';
import {
  SplitResolutionParseViewer,
  SplitModeConfigViewer,
  SplitLiveGridViewer,
  SplitTurboSliceViewer,
  SplitZipPackageViewer,
} from './viewers/SplitImageViewers';
import {
  BorderCanvasExpandViewer,
  BorderStrokeColorViewer,
  BorderRoundRadiusViewer,
  BorderDropShadowViewer,
  BorderInstantExportViewer,
} from './viewers/BorderImageViewers';
import {
  RotateExifDetectViewer,
  RotateTransformFlipViewer,
  RotateHorizonDialViewer,
  RotatePreview60fpsViewer,
  RotateLosslessExportViewer,
} from './viewers/RotateViewers';
import {
  BeautifyCanvasSetupViewer,
  BeautifyGradientMeshViewer,
  BeautifySoftShadowViewer,
  BeautifyWindowFrameViewer,
  BeautifyViralExportViewer,
} from './viewers/BeautifyViewers';
import {
  CircleCropMeasureViewer,
  CircleCropZoomFrameViewer,
  CircleCropMaskViewer,
  CircleCropRingViewer,
  CircleCropExportViewer,
} from './viewers/CircleCropViewers';
import {
  CollageLoadViewer,
  CollageGridLayoutViewer,
  CollageStylingViewer,
  CollageCompileViewer,
  CollageInstantExportViewer,
} from './viewers/CollageViewers';
import {
  StitchOrderViewer,
  StitchDirectionViewer,
  StitchAlignViewer,
  StitchCompileViewer,
  StitchInstantExportViewer,
} from './viewers/StitchViewers';
import {
  SpriteIndexViewer,
  SpritePackViewer,
  SpriteMapViewer,
  SpriteSynthViewer,
  SpriteExportViewer,
} from './viewers/SpriteSheetViewers';
import {
  PassportAlignViewer,
  PassportCropGuideViewer,
  PassportBgCleanupViewer,
  PassportSheetGridViewer,
  PassportInstantExportViewer,
} from './viewers/PassportPhotoViewers';
import {
  FaviconAnalyzeViewer,
  FaviconRescaleViewer,
  FaviconIcoPackViewer,
  FaviconManifestViewer,
  FaviconInstantExportViewer,
} from './viewers/FaviconViewers';
import {
  VectorBinarizeViewer,
  VectorTracePathViewer,
  VectorBezierSmoothViewer,
  VectorXmlAssemblyViewer,
  VectorInstantExportViewer,
} from './viewers/VectorizeViewers';
import {
  CompareDualLoadViewer,
  CompareCurtainSliderViewer,
  ComparePixelDiffViewer,
  CompareSyncZoomViewer,
  CompareInstantExportViewer,
} from './viewers/CompareViewers';
import {
  QrPayloadEncodeViewer,
  QrErrorCorrectionViewer,
  QrModuleCustomViewer,
  QrLogoInjectViewer,
  QrInstantExportViewer,
} from './viewers/QrGenerateViewers';
import {
  BarcodeCaptureViewer,
  BarcodeScanZoneViewer,
  BarcodePatternDecodeViewer,
  BarcodePayloadParseViewer,
  BarcodeActionCopyViewer,
} from './viewers/BarcodeReadViewers';
import {
  BarcodeChecksumViewer,
  BarcodeBitMappingViewer,
  BarcodeTypoAlignViewer,
  BarcodeVectorBakeViewer,
  BarcodeInstantExportViewer,
} from './viewers/BarcodeGenerateViewers';
import {
  PalettePixelScanViewer,
  PaletteKMeansClusterViewer,
  PalettePantoneHarmonizeViewer,
  PaletteCardAssemblyViewer,
  PaletteInstantExportViewer,
} from './viewers/ColorPaletteViewers';
import {
  InfoHeaderScanViewer,
  InfoExposureTriangleViewer,
  InfoGpsMapLocateViewer,
  InfoPrivacySanitizeViewer,
  InfoInstantExportViewer,
} from './viewers/ImageInfoViewers';
import {
  DuplicatesBatchLoadViewer,
  DuplicatesPhashGenViewer,
  DuplicatesClusterMatrixViewer,
  DuplicatesSideBySideViewer,
  DuplicatesCleanupExportViewer,
} from './viewers/FindDuplicatesViewers';
import {
  HtmlDomParseViewer,
  HtmlAssetInlineViewer,
  HtmlSvgForeignObjectViewer,
  HtmlRasterizeRetinaViewer,
  HtmlInstantExportViewer,
} from './viewers/HtmlToImageViewers';
import {
  Base64BinaryReadViewer,
  Base64WasmEncodeViewer,
  Base64FormatPresetViewer,
  Base64LivePreviewViewer,
  Base64ActionCopyViewer,
} from './viewers/ImageToBase64Viewers';
import {
  HistogramPixelScanViewer,
  HistogramChannelBinViewer,
  HistogramClippingAlertViewer,
  HistogramDynamicRangeViewer,
  HistogramInstantExportViewer,
} from './viewers/HistogramViewers';
import {
  LqipAspectAnalyzeViewer,
  LqipNanoDownsampleViewer,
  LqipGaussianSmoothViewer,
  LqipBase64EncodeViewer,
  LqipInstantExportViewer,
} from './viewers/LqipPlaceholderViewers';
import {
  WatermarkImageMountViewer,
  WatermarkImageAnchorViewer,
  WatermarkImageOpacityViewer,
  WatermarkImagePreviewViewer,
  WatermarkImageExportViewer,
} from './viewers/WatermarkImageViewers';
import {
  WatermarkTextCanvasLoadViewer,
  WatermarkTextDesignViewer,
  WatermarkTextTilingViewer,
  WatermarkTextAlphaBlendViewer,
  WatermarkTextExportViewer,
} from './viewers/WatermarkTextViewers';
import {
  TextOverlayCanvasLoadViewer,
  TextOverlayTypoStyleViewer,
  TextOverlayReadabilityEffectViewer,
  TextOverlayTransformAlignViewer,
  TextOverlayInstantExportViewer,
} from './viewers/TextOverlayViewers';
import {
  ComposeLayerMountViewer,
  ComposeTransformBoxViewer,
  ComposeBlendModesViewer,
  ComposeGpuRasterViewer,
  ComposeInstantExportViewer,
} from './viewers/ComposeViewers';
import {
  MemeTemplateLoadViewer,
  MemeTypoOutlineViewer,
  MemeSmartFitResizeViewer,
  MemeCanvasBakeViewer,
  MemeInstantExportViewer,
} from './viewers/MemeGeneratorViewers';
import {
  OptimizeWebAnalyzeViewer,
  OptimizeWebNextGenTranscodeViewer,
  OptimizeWebSsimTuningViewer,
  OptimizeWebStripMetaViewer,
  OptimizeWebExportViewer,
} from './viewers/OptimizeForWebViewers';
import {
  StripMetaHeaderScanViewer,
  StripMetaPrivacyPurgeViewer,
  StripMetaStreamRebuildViewer,
  StripMetaColorLockViewer,
  StripMetaInstantExportViewer,
} from './viewers/StripMetadataViewers';
import {
  EditMetaHeaderScanViewer,
  EditMetaFieldModifyViewer,
  EditMetaGpsShieldViewer,
  EditMetaLosslessPackViewer,
  EditMetaInstantExportViewer,
} from './viewers/EditMetadataViewers';
import {
  BulkRenameQueueLoadViewer,
  BulkRenameRuleEngineViewer,
  BulkRenameLivePreviewViewer,
  BulkRenameInstantBakeViewer,
  BulkRenameZipExportViewer,
} from './viewers/BulkRenameViewers';
import {
  ImageToPdfBitmapDecodeViewer,
  ImageToPdfPageLayoutViewer,
  ImageToPdfPageReorderViewer,
  ImageToPdfCompileViewer,
  ImageToPdfInstantExportViewer,
} from './viewers/ImageToPdfViewers';
import {
  ConvertMountViewer,
  ConvertTargetFormatViewer,
  ConvertResampleViewer,
  ConvertQualityInspectViewer,
  ConvertInstantExportViewer,
} from './viewers/ConvertViewers';
import {
  GifWebpFrameScanViewer,
  GifWebpColorRestoreViewer,
  GifWebpEncodeViewer,
  GifWebpPreviewSyncViewer,
  GifWebpInstantExportViewer,
} from './viewers/GifToWebViewers';
import {
  SvgRasterXmlParseViewer,
  SvgRasterScaleViewer,
  SvgRasterGpuBakeViewer,
  SvgRasterEncodeViewer,
  SvgRasterInstantExportViewer,
} from './viewers/SvgToRasterViewers';
import {
  GifToolsFrameDecodeViewer,
  GifToolsTimelineEditViewer,
  GifToolsCanvasTransformViewer,
  GifToolsDitherCompressViewer,
  GifToolsInstantExportViewer,
} from './viewers/GifToolsViewers';
import {
  MergePdfMultiMountViewer,
  MergePdfSequenceSortViewer,
  MergePdfTocConsolidateViewer,
  MergePdfCrossrefRebuildViewer,
  MergePdfInstantExportViewer,
} from './viewers/MergePdfViewers';
import {
  SplitPdfDocumentInspectViewer,
  SplitPdfRangeSelectorViewer,
  SplitPdfPageExtractViewer,
  SplitPdfLosslessSliceViewer,
  SplitPdfInstantExportViewer,
} from './viewers/SplitPdfViewers';
import {
  ExtractPagesDocumentMountViewer,
  ExtractPagesInteractivePickerViewer,
  ExtractPagesStreamIsolateViewer,
  ExtractPagesFontDedupeViewer,
  ExtractPagesInstantExportViewer,
} from './viewers/ExtractPagesViewers';
import {
  RemovePagesDocumentScanViewer,
  RemovePagesInteractiveShredViewer,
  RemovePagesPageRechainViewer,
  RemovePagesPurgeCompressViewer,
  RemovePagesInstantExportViewer,
} from './viewers/RemovePagesViewers';
import {
  OrganizePdfDocumentMountViewer,
  OrganizePdfInteractiveSortViewer,
  OrganizePdfPageRotateViewer,
  OrganizePdfTocReindexViewer,
  OrganizePdfInstantExportViewer,
} from './viewers/OrganizePdfViewers';
import {
  PdfToImagePageScanViewer,
  PdfToImageFormatSelectViewer,
  PdfToImageCanvasRenderViewer,
  PdfToImageZipPackageViewer,
  PdfToImageInstantExportViewer,
} from './viewers/PdfToImageViewers';
import {
  RotatePdfScanOrientationViewer,
  RotatePdfAngleControlViewer,
  RotatePdfBoxAlignmentViewer,
  RotatePdfLosslessTransformViewer,
  RotatePdfInstantExportViewer,
} from './viewers/RotatePdfViewers';
import {
  WatermarkPdfDocumentMountViewer,
  WatermarkPdfStyleConfigViewer,
  WatermarkPdfAlphaBlendViewer,
  WatermarkPdfStreamEmbedViewer,
  WatermarkPdfInstantExportViewer,
} from './viewers/WatermarkPdfViewers';
import {
  PdfPageNumbersInspectViewer,
  PdfPageNumbersFormatPickerViewer,
  PdfPageNumbersTypoRenderViewer,
  PdfPageNumbersLosslessOverlayViewer,
  PdfPageNumbersInstantExportViewer,
} from './viewers/PdfPageNumbersViewers';
import {
  FlattenPdfFormDetectViewer,
  FlattenPdfInteractiveLayersViewer,
  FlattenPdfVectorBakeViewer,
  FlattenPdfFieldPurgeViewer,
  FlattenPdfInstantExportViewer,
} from './viewers/FlattenPdfViewers';
import {
  RedactPdfPatternScanViewer,
  RedactPdfInteractiveBoxViewer,
  RedactPdfUnderlyingPurgeViewer,
  RedactPdfMetadataCleanViewer,
  RedactPdfInstantExportViewer,
} from './viewers/RedactPdfViewers';
import {
  SignPdfCanvasMountViewer,
  SignPdfStampVectorGenViewer,
  SignPdfHashSealViewer,
  SignPdfIncrementalEmbedViewer,
  SignPdfInstantExportViewer,
} from './viewers/SignPdfViewers';
import {
  ComparePdfDualMountViewer,
  ComparePdfDiffMatrixViewer,
  ComparePdfSplitSynchronizerViewer,
  ComparePdfChangeSummaryViewer,
  ComparePdfInstantExportViewer,
} from './viewers/ComparePdfViewers';
import {
  ProtectPdfMountInspectViewer,
  ProtectPdfCipherConfigViewer,
  ProtectPdfPermissionGateViewer,
  ProtectPdfCryptoStreamViewer,
  ProtectPdfInstantExportViewer,
} from './viewers/ProtectPdfViewers';
import {
  UnlockPdfChallengeScanViewer,
  UnlockPdfKeyAuthViewer,
  UnlockPdfStripSecurityViewer,
  UnlockPdfLosslessStreamViewer,
  UnlockPdfInstantExportViewer,
} from './viewers/UnlockPdfViewers';
import {
  CompressPdfBloatScanViewer,
  CompressPdfQualitySliderViewer,
  CompressPdfDpiDownsampleViewer,
  CompressPdfFlateOptimizeViewer,
  CompressPdfInstantExportViewer,
} from './viewers/CompressPdfViewers';
import {
  RepairPdfCorruptInspectViewer,
  RepairPdfXrefRebuildViewer,
  RepairPdfStreamHealViewer,
  RepairPdfTrailerFixViewer,
  RepairPdfInstantExportViewer,
} from './viewers/RepairPdfViewers';
import {
  LinearizePdfStreamInspectViewer,
  LinearizePdfPrimaryHintTableViewer,
  LinearizePdfByteRangeServeViewer,
  LinearizePdfFastWebViewViewer,
  LinearizePdfInstantExportViewer,
} from './viewers/LinearizePdfViewers';
import {
  GrayscalePdfColorDetectViewer,
  GrayscalePdfLuminanceCurveViewer,
  GrayscalePdfSeparationViewer,
  GrayscalePdfTonerSavingViewer,
  GrayscalePdfInstantExportViewer,
} from './viewers/GrayscalePdfViewers';
import {
  PdfaComplianceAuditViewer,
  PdfaFontEmbedMatrixViewer,
  PdfaColorProfileSealViewer,
  PdfaXmpMetadataViewer,
  PdfaInstantExportViewer,
} from './viewers/PdfaConvertViewers';
import {
  CropPdfMarginInspectViewer,
  CropPdfBoxGizmoViewer,
  CropPdfCropBoxApplyViewer,
  CropPdfZoomOptimizeViewer,
  CropPdfInstantExportViewer,
} from './viewers/CropPdfViewers';
import {
  NupPdfSlideInspectViewer,
  NupPdfGridSelectorViewer,
  NupPdfMatrixTransformViewer,
  NupPdfPaperSavingViewer,
  NupPdfInstantExportViewer,
} from './viewers/NupPdfViewers';
import {
  BookletPdfSequentialInspectViewer,
  BookletPdfSpreadImpositionViewer,
  BookletPdfFoldCreaseViewer,
  BookletPdfDuplexBakeViewer,
  BookletPdfInstantExportViewer,
} from './viewers/BookletPdfViewers';
import {
  OcrBinarizeDeskewViewer,
  OcrSegmentLayoutViewer,
  OcrNeuralDecodeViewer,
  OcrFormatPolishViewer,
  OcrInstantExportViewer,
} from './viewers/OcrViewers';
import {
  OcrPdfDeskewInspectViewer,
  OcrPdfNeuralInferViewer,
  OcrPdfLayerSynthesisViewer,
  OcrPdfDiffReviewViewer,
  OcrPdfInstantExportViewer,
} from './viewers/OcrPdfViewers';
import {
  WordToPdfXmlParseViewer,
  WordToPdfFontTypoViewer,
  WordToPdfVectorRenderViewer,
  WordToPdfLinkAnchorViewer,
  WordToPdfInstantExportViewer,
} from './viewers/WordToPdfViewers';
import {
  PdfToWordObjectParseViewer,
  PdfToWordTableRebuildViewer,
  PdfToWordParagraphFlowViewer,
  PdfToWordImageAnchorViewer,
  PdfToWordInstantExportViewer,
} from './viewers/PdfToWordViewers';
import {
  ExcelToPdfSheetParseViewer,
  ExcelToPdfFitPageScaleViewer,
  ExcelToPdfGridlineRenderViewer,
  ExcelToPdfHeaderRepeatViewer,
  ExcelToPdfInstantExportViewer,
} from './viewers/ExcelToPdfViewers';
import {
  PdfToExcelBorderDetectViewer,
  PdfToExcelTextBindViewer,
  PdfToExcelMergeRebuildViewer,
  PdfToExcelNumericCastViewer,
  PdfToExcelInstantExportViewer,
} from './viewers/PdfToExcelViewers';
import {
  PptToPdfRatioParseViewer,
  PptToPdfVectorPathViewer,
  PptToPdfFontEmbedViewer,
  PptToPdfNoteCleanViewer,
  PptToPdfInstantExportViewer,
} from './viewers/PptToPdfViewers';
import {
  PdfToPptLayerSplitViewer,
  PdfToPptTextFrameViewer,
  PdfToPptShapeVectorViewer,
  PdfToPptSlideThemeViewer,
  PdfToPptInstantExportViewer,
} from './viewers/PdfToPptViewers';
import {
  HtmlToPdfDomParseViewer,
  HtmlToPdfMediaPrintViewer,
  HtmlToPdfVectorPrintViewer,
  HtmlToPdfHyperlinkAnchorViewer,
  HtmlToPdfInstantExportViewer,
} from './viewers/HtmlToPdfViewers';
import {
  PdfToHtmlViewer0,
  PdfToHtmlViewer1,
  PdfToHtmlViewer2,
  PdfToHtmlViewer3,
  PdfToHtmlViewer4,
} from './viewers/PdfToHtmlViewers';
import {
  TxtToPdfViewer0,
  TxtToPdfViewer1,
  TxtToPdfViewer2,
  TxtToPdfViewer3,
  TxtToPdfViewer4,
} from './viewers/TxtToPdfViewers';
import {
  PdfToTextViewer0,
  PdfToTextViewer1,
  PdfToTextViewer2,
  PdfToTextViewer3,
  PdfToTextViewer4,
} from './viewers/PdfToTextViewers';
import {
  MarkdownToPdfViewer0,
  MarkdownToPdfViewer1,
  MarkdownToPdfViewer2,
  MarkdownToPdfViewer3,
  MarkdownToPdfViewer4,
} from './viewers/MarkdownToPdfViewers';
import {
  MarkdownToDocxViewer0,
  MarkdownToDocxViewer1,
  MarkdownToDocxViewer2,
  MarkdownToDocxViewer3,
  MarkdownToDocxViewer4,
} from './viewers/MarkdownToDocxViewers';
import {
  MarkdownToHtmlViewer0,
  MarkdownToHtmlViewer1,
  MarkdownToHtmlViewer2,
  MarkdownToHtmlViewer3,
  MarkdownToHtmlViewer4,
} from './viewers/MarkdownToHtmlViewers';
import {
  EpubConvertViewer0,
  EpubConvertViewer1,
  EpubConvertViewer2,
  EpubConvertViewer3,
  EpubConvertViewer4,
} from './viewers/EpubConvertViewers';
import {
  ToEpubViewer0,
  ToEpubViewer1,
  ToEpubViewer2,
  ToEpubViewer3,
  ToEpubViewer4,
} from './viewers/ToEpubViewers';
import type { ToolPrecisionSpec } from '@/lib/tools_spec_registry';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const TAB_DRAWER_DATA = [
  {
    badge: 'ALPHA 4K',
    badgeBg: 'bg-[#FF4200]/15 text-[#FF4200] border-[#FF4200]/30',
    title: '서브픽셀 엣지 디텍션',
    desc: '머리카락과 외곽선 경계를 세밀하게 분리',
    actionText: '초정밀 마스크',
    stat: 'PNG · WebP 출력'
  },
  {
    badge: 'REFRACT AI',
    badgeBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    title: '유리 굴절 & 입체 섀도우',
    desc: '투명 유리병 반사면 보존 및 자동 접촉 그림자',
    actionText: '소프트 섀도우',
    stat: '투명 배경 · 그림자'
  },
  {
    badge: 'VECTOR 300DPI',
    badgeBg: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
    title: '종이 배경·음영 깔끔 정리',
    desc: '문서 음영·격자선 자동 제거, 붉은 인감 선명 추출',
    actionText: '전자계약 직인',
    stat: '투명 PNG 저장'
  },
  {
    badge: 'PARALLEL 4X',
    badgeBg: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
    title: '멀티스레드 병렬 배치 큐',
    desc: '여러 장을 한 번에 올려 순서대로 일괄 처리',
    actionText: 'ZIP 일괄 다운',
    stat: '일괄 ZIP 저장'
  },
  {
    badge: 'HTTPS SECURED',
    badgeBg: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    title: 'HTTPS 전송 · 자동 삭제',
    desc: 'WebGPU 우선 처리, 서버 처리 파일은 약 1시간 후 자동 삭제',
    actionText: 'HTTPS 전송',
    stat: '1시간 후 자동 삭제'
  }
];

const ROLE_TABS = [
  {
    id: 0,
    name: '인물·헤어 초정밀 누끼',
    headlinePrefix: '인물과 머리카락 경계를 자연스럽게 분리하는',
    highlight: '초정밀 알파 마스크',
    headlineSuffix: '.',
    subtitle: 'WebGPU 지원 시 브라우저 우선, 미지원 시 서버에서 처리합니다.',
    row1Title: '가닥별 서브픽셀 엣지 디텍션',
    row1Desc: '복잡한 배경에서도 모델의 흩날리는 머리카락과 얇은 의류 레이스를 뭉개짐 없이 선명하게 보존합니다.',
    row2Title: '이커머스·프로필 즉시 활용',
    row2Desc: '추가 보정 작업 없이 쇼핑몰 썸네일, 증명사진, SNS 프로필에 바로 쓸 수 있는 투명 PNG를 내보냅니다.',
    videoSrc: '/assets/humbleops_com/H2DOHT16v4ULLoNid98xP8upA.mp4',
    videoWebm: '/assets/humbleops_com/yXfQ9hDNs8FsbMHWg3Zn0ZH5Uok.webm',
    poster: '/assets/humbleops_com/QOQZijE5xauwgXn3evzfi3jJWw4.jpg',
    tag: 'PORTRAIT_ALPHA_V2',
    fps: 'PNG',
    latency: '투명 출력'
  },
  {
    id: 1,
    name: '이커머스 제품·상품 누끼',
    headlinePrefix: '투명 유리병과 메탈 반사면도',
    highlight: '굴절 없이 깔끔하게',
    headlineSuffix: '.',
    subtitle: '스마트스토어, 쿠팡, 아마존 규격에 맞춘 4K 초고해상도 지원.',
    row1Title: '반사광 및 굴절 경계면 완전 보정',
    row1Desc: '빛 반사가 심한 화장품 용기, 보석, 안경 렌즈의 투명 영역을 인공지능이 감지해 자연스러운 알파값을 계산합니다.',
    row2Title: '그림자 자동 생성 및 합성',
    row2Desc: '배경 분리 후 자연스러운 바닥 그림자를 함께 적용해 상품이 자연스럽게 어우러지도록 표현합니다.',
    videoSrc: '/assets/humbleops_com/NoGsCRR8RV9qqy8FUN86YCws0Q.mp4',
    poster: '/assets/humbleops_com/poster_tab1.jpg',
    tag: 'COMMERCE_REFRACT_AI',
    fps: 'PNG',
    latency: '그림자 합성'
  },
  {
    id: 2,
    name: '전자 서명·직인 투명화',
    headlinePrefix: '종이에 찍힌 인감과 사인을 간편하게',
    highlight: '깔끔한 벡터급 투명본',
    headlineSuffix: '으로.',
    subtitle: '스캔 문서의 배경 음영과 격자선을 깔끔하게 정리합니다.',
    row1Title: '문서 배경 노이즈 완전 제거',
    row1Desc: '어두운 조명이나 스마트폰으로 촬영한 종이 문서의 구김, 음영을 자동으로 걸러내고 붉은 인감만 추출합니다.',
    row2Title: '전자 계약 및 공문서 즉시 삽입',
    row2Desc: 'PDF 전자 계약서, 견적서, 전자 결재 시스템에 즉시 삽입 가능한 300DPI 고해상도 투명 서명을 생성합니다.',
    videoSrc: '/assets/humbleops_com/O0alr5uogDtial2rExmABCfkdE.mp4',
    poster: '/assets/humbleops_com/poster_tab2.jpg',
    tag: 'STAMP_VECTOR_EXTRACT',
    fps: 'PNG',
    latency: '투명 PNG'
  },
  {
    id: 3,
    name: '대량 배치(Batch) 자동화',
    headlinePrefix: '수백 장의 신상품 사진을',
    highlight: '웹에서 한 번에 일괄 처리',
    headlineSuffix: '.',
    subtitle: '여러 이미지를 한 번에 올려 순서대로 처리하고 ZIP으로 받습니다.',
    row1Title: '멀티스레드 병렬 파이프라인',
    row1Desc: '폴더 전체를 드래그 앤 드롭하면 큐에 적재된 이미지가 병렬로 처리되어 압축 ZIP 파일로 한 번에 다운로드됩니다.',
    row2Title: '처리 후 약 1시간 뒤 자동 삭제',
    row2Desc: '서버에서 처리된 업로드·결과 파일은 다운로드 제공을 위해 약 1시간 보관 후 순차 삭제됩니다.',
    videoSrc: '/assets/humbleops_com/PLKU49YW8UVObdQXIgzEYj95Og.mp4',
    poster: '/assets/humbleops_com/poster_tab3.jpg',
    tag: 'MULTI_THREAD_BATCH_Q',
    fps: 'PNG',
    latency: '일괄 ZIP'
  },
  {
    id: 4,
    name: '암호화 전송 및 자동 삭제',
    headlinePrefix: '별도 설치 없이 브라우저에서',
    highlight: '간편하게 처리하고 정리',
    headlineSuffix: '.',
    subtitle: '파일은 HTTPS로 암호화 전송해 처리하며, 약 1시간 보관 후 순차 자동 삭제됩니다.',
    row1Title: 'HTTPS 암호화 전송 구간 적용',
    row1Desc: '업로드와 다운로드 전 구간에 HTTPS 암호화 통신을 적용하며, 처리 파일은 약 1시간 후 자동 삭제됩니다.',
    row2Title: '설치 없이 웹에서 바로 사용',
    row2Desc: '별도 프로그램 설치 없이 PC·모바일 브라우저에서 바로 파일을 올려 처리할 수 있습니다.',
    videoSrc: '/assets/humbleops_com/WKqXnAp7fDoDTKx0djstyV3A.mp4',
    poster: '/assets/humbleops_com/poster_tab4.jpg',
    tag: 'HTTPS_AUTO_DELETE',
    fps: 'PNG',
    latency: '1시간 삭제'
  }
];

export interface HumbleopsComSection_04Props {
  spec?: ToolPrecisionSpec;
}

/**
 * HumbleopsComSection_04
 * ID: humbleopscomsection_04 | Class: ['framer-920cbv']
 * Interactive 5-Role Tab Slider with Real Video & Floor Operation Mockups
 * Data-Driven Architecture: Accepts spec prop and dynamically binds pipeline steps
 */
export function HumbleopsComSection_04({ spec }: HumbleopsComSection_04Props) {
  const sectionRef = useRef(null);
  const tabsHeaderRef = useRef(null);
  const roleCardRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);

  const isRemoveBg = !spec || spec.toolId === 'remove-background' || spec.toolId === 'remove-bg';

  const roleTabs = useMemo(() => {
    if (spec?.pipeline && spec.pipeline.length > 0) {
      return spec.pipeline.map((step, idx) => {
        const fallback = ROLE_TABS[idx] || ROLE_TABS[0];
        return {
          id: idx,
          name: step.name || fallback.name,
          headlinePrefix: step.headlinePrefix || fallback.headlinePrefix,
          highlight: step.highlight || fallback.highlight,
          headlineSuffix: step.headlineSuffix || fallback.headlineSuffix || '.',
          subtitle: step.subtitle || fallback.subtitle,
          row1Title: step.row1Title || fallback.row1Title,
          row1Desc: step.row1Desc || fallback.row1Desc,
          row2Title: step.row2Title || fallback.row2Title,
          row2Desc: step.row2Desc || fallback.row2Desc,
          videoSrc: fallback.videoSrc,
          videoWebm: fallback.videoWebm,
          poster: fallback.poster,
          tag: fallback.tag,
          fps: fallback.fps,
          latency: step.stat || fallback.latency,
        };
      });
    }
    if (isRemoveBg || !spec?.pipeline || spec.pipeline.length < 5) {
      return ROLE_TABS;
    }
    return spec.pipeline.map((step, idx) => {
      const fallback = ROLE_TABS[idx] || ROLE_TABS[0];

      // 고유 문구가 없을 때의 스마트 분리 폴백 (동일 문구 2회 반복 물리적 차단)
      let defaultPrefix = step.headlinePrefix;
      let defaultHighlight = step.highlight;
      let defaultSuffix = step.headlineSuffix || '.';

      if (!defaultPrefix || !defaultHighlight) {
        const titleStr = step.title || '';
        // " 및 " 또는 조사 기준으로 분리 시도
        if (titleStr.includes(' 및 ')) {
          const parts = titleStr.split(' 및 ');
          defaultPrefix = defaultPrefix || `${parts[0]} 작업을 지원하는`;
          defaultHighlight = defaultHighlight || parts[1];
        } else {
          const words = titleStr.trim().split(/\s+/);
          if (words.length >= 3) {
            defaultPrefix = defaultPrefix || `${words.slice(0, -2).join(' ')}을 위한`;
            defaultHighlight = defaultHighlight || words.slice(-2).join(' ');
          } else if (words.length === 2) {
            defaultPrefix = defaultPrefix || `${words[0]}을 위한`;
            defaultHighlight = defaultHighlight || words[1];
          } else {
            defaultPrefix = defaultPrefix || `${step.name || '스마트 기능'} 최적화를 위한`;
            defaultHighlight = defaultHighlight || titleStr;
          }
        }
      }

      return {
        id: idx,
        name: step.name || step.title,
        headlinePrefix: defaultPrefix,
        highlight: defaultHighlight,
        headlineSuffix: defaultSuffix,
        subtitle: step.subtitle || step.desc,
        row1Title: step.row1Title || `${step.name || step.title} 기술 사양`,
        row1Desc: step.row1Desc || step.desc,
        row2Title: step.row2Title || 'HTTPS 전송 · 자동 삭제',
        row2Desc: step.row2Desc || '설치 없이 웹에서 바로 처리하며, 서버 처리 파일은 약 1시간 후 자동 삭제됩니다.',
        videoSrc: fallback.videoSrc,
        videoWebm: fallback.videoWebm,
        poster: fallback.poster,
        tag: step.badge || fallback.tag,
        fps: 'PNG',
        latency: step.stat || '웹 기반 처리',
      };
    });
  }, [spec, isRemoveBg]);

  const drawers = useMemo(() => {
    if (isRemoveBg || !spec?.pipeline || spec.pipeline.length < 5) {
      return TAB_DRAWER_DATA;
    }
    const colorBgs = [
      'bg-[#FF4200]/15 text-[#FF4200] border-[#FF4200]/30',
      'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
      'bg-rose-500/20 text-rose-400 border-rose-500/40',
      'bg-blue-500/20 text-blue-400 border-blue-500/40',
      'bg-amber-500/20 text-amber-400 border-amber-500/40',
    ];
    return spec.pipeline.map((step, idx) => ({
      badge: step.badge || `STEP 0${idx + 1}`,
      badgeBg: step.badgeBg || colorBgs[idx % colorBgs.length],
      title: step.title,
      desc: step.desc,
      actionText: step.actionText || '웹 기반 처리',
      stat: step.stat || 'HTTPS · 1시간 삭제',
    }));
  }, [spec, isRemoveBg]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollerEl = document.getElementById('main-content') || window;

      // Pre-Paint Zero-FOUC
      if (tabsHeaderRef.current) {
        gsap.set(tabsHeaderRef.current, { y: 30, opacity: 0 });
      }
      if (roleCardRef.current) {
        gsap.set(roleCardRef.current, { y: 32, scale: 0.97, opacity: 0, transformOrigin: "center top" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          scroller: scrollerEl,
          start: 'top 82%',
          toggleActions: 'play none none none'
        },
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          // 96.0px 황금비 간격 100% 무결 사수
          if (tabsHeaderRef.current && roleCardRef.current) {
            gsap.set([tabsHeaderRef.current, roleCardRef.current], {
              clearProps: 'transform,opacity'
            });
          }
        }
      });

      // 1. 5-Role 탭 헤더 솟아오름
      if (tabsHeaderRef.current) {
        tl.to(tabsHeaderRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.8
        });
      }

      // 2. 비디오 텔레메트리 모달 카드 부양
      if (roleCardRef.current) {
        tl.to(
          roleCardRef.current,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85
          },
          "-=0.5"
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentRole = roleTabs[activeTab] || roleTabs[0];
  const currentDrawer = drawers[activeTab] || drawers[0];

  return (
    <div ref={sectionRef} className="w-full relative" data-module-id="humbleopscomsection_04">
      <section className="framer-920cbv" data-framer-name="System">
        <div className="ssr-variant w-full">
          <div className="framer-8cfjjl-container">
            <div className="framer-QBN3R framer-15b764w framer-v-15b764w" data-framer-name="Desktop • 1" style={{ maxWidth: '100%', width: '100%', opacity: '1' }}>
              <div ref={tabsHeaderRef} className="framer-a6tfuq will-change-[transform,opacity]" data-framer-name="Tabs" style={{ opacity: '1' }}>
                <div className="framer-1he98p5" style={{ opacity: '1' }}>
                  <div className="framer-hwc1h3" data-framer-name="Tabs" style={{ opacity: '1' }}>
                    <div className="framer-x7r05z" data-framer-name="Tab Container" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '16px', width: '100%', maxWidth: '1080px', margin: '0 auto', opacity: '1' }}>
                      {roleTabs.map((tab, idx) => {
                        const isActive = activeTab === idx;
                        return (
                          <div 
                            key={`${tab.name}-${idx}`}
                            className="framer-1xwa32b-container cursor-pointer group" 
                            style={{ flex: '1 1 0px', minWidth: '0', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', opacity: '1' }}
                            onClick={() => setActiveTab(idx)}
                          >
                            <div 
                              className={`framer-8Baxq framer-a7oqyh ${isActive ? 'framer-v-a7oqyh' : 'framer-v-1nim0lj'}`} 
                              data-framer-name={isActive ? 'Active' : 'Inactive'} 
                              data-highlight="true" 
                              tabIndex="0" 
                              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', paddingBottom: '4px', opacity: '1' }}
                            >
                              <div className={isActive ? 'framer-jh73tw' : 'framer-fusc4w'} data-framer-name={isActive ? 'Text Active' : 'Text InActvie'} style={{ width: '100%', opacity: '1' }}>
                                <div className="framer-1kkfhld" data-framer-name={isActive ? 'Text Active' : 'Text InActvie'} data-framer-component-type="RichTextContainer" style={{ width: '100%', textAlign: 'center', opacity: '1' }}>
                                  <p className="framer-text" style={{ 
                                    whiteSpace: 'nowrap', 
                                    width: '100%', 
                                    textAlign: 'center', 
                                    fontSize: '14px', 
                                    fontWeight: isActive ? '800' : '700', 
                                    letterSpacing: '-0.02em', 
                                    color: isActive ? '#111111' : 'rgba(0, 0, 0, 0.68)', 
                                    transition: 'color 0.2s ease, font-weight 0.2s ease' 
                                  }}>
                                    {tab.name}
                                  </p>
                                </div>
                              </div>
                              <div className={isActive ? 'framer-mqfrfm' : 'framer-4gqvqw'} data-framer-name={isActive ? 'loadbar 2' : 'loadbarStop'} style={{ width: '100%', height: '3px', backgroundColor: isActive ? 'rgba(255, 66, 0, 0.15)' : 'rgba(0, 0, 0, 0.08)', position: 'relative', marginTop: '12px', borderRadius: '2px', opacity: '1', transition: 'background-color 0.2s ease' }}>
                                {isActive && <div className="framer-v21fwl" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', backgroundColor: 'rgb(255, 66, 0)', borderRadius: '2px', opacity: '1' }}></div>}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Content Panel */}
              <div 
                ref={roleCardRef}
                className="framer-1d1x0hm will-change-[transform,opacity] origin-top" 
                data-framer-name="Content" 
                style={{ width: '100%', maxWidth: '1120px', margin: '36px auto 0 auto', display: 'block', opacity: '1' }}
              >
                <div className="framer-1wkg473" data-framer-name="Content" style={{ backgroundColor: 'rgb(236, 235, 232)', borderRadius: '24px', padding: '36px', width: '100%', opacity: '1' }}>
                  <div className="framer-1921pes-container" data-framer-name="1" name="1" style={{ width: '100%', opacity: '1', transform: 'none' }}>
                    <div name="1" className="framer-Kud1n framer-0uCAw framer-4eGvY framer-oygs0 framer-HnL4P framer-1k1bbam framer-v-1k1bbam" data-border="true" data-framer-name="Desktop" style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', justifyContent: 'space-between', gap: '40px', width: '100%', maxWidth: '1080px', margin: '0 auto', backgroundColor: 'rgb(255, 255, 255)', borderRadius: '20px', padding: '44px 40px', boxShadow: 'rgba(0, 0, 0, 0.04) 0px 20px 40px -10px', opacity: '1', boxSizing: 'border-box' }}>
                      <div className="framer-ce7klm" data-border="true" data-framer-name="Content" style={{ flex: '0 0 460px', width: '460px', minWidth: '420px', maxWidth: '480px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '20px', opacity: '1', boxSizing: 'border-box' }}>
                        {/* Step Micro Tag */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4200]/10 border border-[#FF4200]/25 text-[#FF4200] self-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4200] animate-pulse"></span>
                          <span className="text-[11px] font-mono font-bold tracking-wider uppercase">
                            STEP 0{activeTab + 1} · {currentRole.name}
                          </span>
                        </div>

                        {/* Headline & Subtitle */}
                        <div className="framer-1824viv space-y-2.5" data-framer-name="Text" style={{ opacity: '1' }}>
                          <div className="framer-qq01r6" data-framer-component-type="RichTextContainer" style={{ transform: 'none', opacity: '1' }}>
                            <h3 className="framer-text framer-styles-preset-1dikhoh" data-styles-preset="rkLdNH3dB" style={{ fontSize: '26px', fontWeight: '800', lineHeight: '1.3', color: '#111111', wordBreak: 'normal', overflowWrap: 'break-word', letterSpacing: '-0.02em' }}>
                              {currentRole.headlinePrefix}{' '}
                              <span style={{ color: '#FF4200' }}>{currentRole.highlight}</span>
                              {currentRole.headlineSuffix}
                            </h3>
                          </div>
                          <div className="framer-1nvljnc" data-framer-component-type="RichTextContainer" style={{ transform: 'none', opacity: '1' }}>
                            <p className="framer-text framer-styles-preset-18romo" data-styles-preset="Xazazavdq" style={{ fontSize: '14.5px', color: 'rgba(0,0,0,0.6)', fontWeight: '500', lineHeight: '1.5' }}>{currentRole.subtitle}</p>
                          </div>
                        </div>

                        {/* Technical Specifications Bento Box (Fills Empty Void with High Visual Density) */}
                        <div className="bg-zinc-50/90 border border-zinc-200/80 rounded-2xl p-4 sm:p-4.5 space-y-3 shadow-2xs">
                          {/* Row 1: Core Technology Spec */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#FF4200] shrink-0"></span>
                              <span className="text-[13.5px] font-bold text-zinc-900 tracking-tight">{currentRole.row1Title}</span>
                            </div>
                            <p className="text-[12.5px] text-zinc-600 leading-relaxed pl-4 font-normal">{currentRole.row1Desc}</p>
                          </div>

                          <div className="border-t border-zinc-200/60 my-1"></div>

                          {/* Row 2: Hardware Acceleration & Reliability */}
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                              <span className="text-[13.5px] font-bold text-zinc-900 tracking-tight">{currentRole.row2Title}</span>
                            </div>
                            <p className="text-[12.5px] text-zinc-600 leading-relaxed pl-4 font-normal">{currentRole.row2Desc}</p>
                          </div>
                        </div>

                        {/* Hardware Telemetry Badge Pill Bar */}
                        <div className="flex items-center justify-between text-xs text-zinc-500 px-1 pt-1">
                          <span className="font-mono text-[11px] font-bold text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded-md border border-zinc-200">
                            {currentRole.tag}
                          </span>
                          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            <span>{currentRole.fps} · {currentRole.latency}</span>
                          </div>
                        </div>
                      </div>

                      {/* Visual Media Showcase with Aspect-Ratio Lockbox & High-End Interactive Viewers */}
                      <div 
                        className="framer-18qtnn relative" 
                        data-border="true" 
                        data-framer-name="Visual" 
                        style={{ 
                          flex: '1 1 540px', 
                          width: '100%', 
                          minWidth: '480px', 
                          maxWidth: '560px', 
                          minHeight: '410px', 
                          display: 'flex', 
                          flexDirection: 'column', 
                          justifyContent: 'center', 
                          opacity: '1', 
                          boxSizing: 'border-box', 
                          overflow: 'visible'
                        }}
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`viewer-card-${currentRole.id}`}
                            initial={{ opacity: 0, y: 18, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.985 }}
                            transition={{ type: "spring", stiffness: 320, damping: 25, mass: 0.8 }}
                            whileHover={{ y: -6, transition: { type: "spring", stiffness: 400, damping: 24 } }}
                            className="group relative w-full h-full min-h-[410px] rounded-2xl overflow-hidden border border-black/10 bg-[#fdfef8] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)]"
                            style={{ boxSizing: 'border-box' }}
                          >
                            {/* Aspect-Ratio Lockbox Container */}
                            <div style={{ width: '100%', height: '100%', minHeight: '410px', position: 'relative', overflow: 'hidden' }}>
                              {spec?.toolId === 'eps-to-pdf' ? (
                                currentRole.id === 0 ? (
                                  /* [EPS 구간 0] 인메모리 EPS 버퍼 디코딩 및 규격 분석 */
                                  <EpsLoadMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [EPS 구간 1] A4·US-Letter 용지 맞춤 및 여백 정렬 */
                                  <EpsPaperMappingViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [EPS 구간 2] 재인코딩 없는 원본 픽셀 무손실 패키징 */
                                  <EpsBitstreamBindViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [EPS 구간 3] 다중 페이지 스트림 조립 및 메타데이터 정돈 */
                                  <EpsCatalogBuildViewer />
                                ) : (
                                  /* [EPS 구간 4] 단일 문서 완성 PDF 원클릭 저장 */
                                  <EpsInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'perspective-crop' || spec?.toolId === 'perspective-warp') ? (
                                currentRole.id === 0 ? (
                                  /* [원근 구간 0] 4점 원근 핀 조준 & 2.4X 루페 돋보기 */
                                  <PerspectivePinLoupeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [원근 구간 1] 3×3 호모그래피 평탄화 & 양선형 보간 */
                                  <PerspectiveHomographyViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [원근 구간 2] 조명 그림자 제거 & 매직 스캔 미백 */
                                  <PerspectiveMagicScanViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [원근 구간 3] A4·신분증·영수증 국제 표준 규격 스냅 */
                                  <PerspectiveRatioPresetsViewer />
                                ) : (
                                  /* [원근 구간 4] 브라우저 우선 보안 격리 보안 즉시 사출 */
                                  <PerspectiveInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'remove-bg' || spec?.toolId === 'remove-background') ? (
                                currentRole.id === 0 ? (
                                  /* [누끼 구간 0] 인메모리 로드 */
                                  <RemoveBgLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [누끼 구간 1] 피사체 감지 */
                                  <RemoveBgDetectViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [누끼 구간 2] 알파 매팅 */
                                  <RemoveBgMattingViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [누끼 구간 3] 투명 PNG 패킹 */
                                  <RemoveBgPackingViewer />
                                ) : (
                                  /* [누끼 구간 4] 원클릭 다운로드 */
                                  <RemoveBgExportViewer />
                                )
                              ) : spec?.toolId === 'image-upscale' ? (
                                currentRole.id === 0 ? (
                                  /* [업스케일 구간 0] 타일링 분할 스캔 */
                                  <UpscaleTilingViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [업스케일 구간 1] 신경망 특징 추출 */
                                  <UpscaleFeatureViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [업스케일 구간 2] 초해상도 픽셀 합성 */
                                  <UpscalePixelSynthViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [업스케일 구간 3] 300 DPI 규격 보정 */
                                  <UpscalePrintDpiViewer />
                                ) : (
                                  /* [업스케일 구간 4] 초고화질 무손실 출력 */
                                  <UpscaleExportViewer />
                                )
                              ) : (spec?.toolId === 'crop-image' || spec?.toolId === 'crop') ? (
                                currentRole.id === 0 ? (
                                  /* [크롭 구간 0] 플랫폼 프리셋 스냅 */
                                  <CropRatioSnapViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [크롭 구간 1] 3x3 황금분할 가이드 */
                                  <CropRuleOfThirdsViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [크롭 구간 2] 미세 각도 수평 보정 */
                                  <CropStraightenViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [크롭 구간 3] 비파괴 무손실 렌더 */
                                  <CropLosslessCutViewer />
                                ) : (
                                  /* [크롭 구간 4] 고화질 원클릭 사출 */
                                  <CropInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'resize-image' || spec?.toolId === 'resize') ? (
                                currentRole.id === 0 ? (
                                  /* [리사이즈 구간 0] 비율 락 종횡비 계산 */
                                  <ResizeRatioLockViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [리사이즈 구간 1] Lanczos-3 리샘플링 */
                                  <ResizeLanczos3Viewer />
                                ) : currentRole.id === 2 ? (
                                  /* [리사이즈 구간 2] 샤프닝 경계선 강조 */
                                  <ResizeSharpeningViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [리사이즈 구간 3] DPI 인쇄 규격 보정 */
                                  <ResizeDpiPrintViewer />
                                ) : (
                                  /* [리사이즈 구간 4] 무손실 최적화 사출 */
                                  <ResizeLosslessExportViewer />
                                )
                              ) : (spec?.toolId === 'image-compress' || spec?.toolId === 'compress') ? (
                                currentRole.id === 0 ? (
                                  /* [압축 구간 0] 스마트 이미지 버퍼 분석 */
                                  <CompressBufferAnalyzeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [압축 구간 1] HVS 지능형 픽셀 양자화 */
                                  <CompressHvsQuantViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [압축 구간 2] 불필요 메타데이터 스트립 */
                                  <CompressMetaStripViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [압축 구간 3] 차세대 WebP/AVIF 인코딩 */
                                  <CompressWebpAvifPackViewer />
                                ) : (
                                  /* [압축 구간 4] 압축 이미지 초고속 사출 */
                                  <CompressInstantExportViewer />
                                )
                              ) : spec?.toolId === 'adjust-colors' ? (
                                currentRole.id === 0 ? (
                                  /* [색상보정 구간 0] 무손실 디코딩 & RAM 언팩 */
                                  <AdjustRawUnpackViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [색상보정 구간 1] WebGPU 32-bit 부동소수점 연산 */
                                  <AdjustWebGpuShadersViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [색상보정 구간 2] 동적 커브 60fps 무지연 튜닝 */
                                  <AdjustZeroLagTuningViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [색상보정 구간 3] 광색역 DCI-P3 톤 매핑 */
                                  <AdjustWideGamutViewer />
                                ) : (
                                  /* [색상보정 구간 4] 무손실 초고속 로컬 저장 */
                                  <AdjustHdrExportViewer />
                                )
                              ) : (spec?.toolId === 'sharpening' || spec?.toolId === 'sharpen') ? (
                                currentRole.id === 0 ? (
                                  /* [선명화 구간 0] 픽셀 버퍼 마운트 & 휘도 Y 분리 */
                                  <SharpenMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [선명화 구간 1] 언샤프 마스크 고주파 부각 */
                                  <SharpenUnsharpMaskViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [선명화 구간 2] 하얀 테두리 번짐(Halo) 억제 */
                                  <SharpenDeHaloViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [선명화 구간 3] 60fps 스플릿 & 2.5X 루페 돋보기 */
                                  <SharpenSplitLoupeViewer />
                                ) : (
                                  /* [선명화 구간 4] 칼같은 초점 무손실 사출 */
                                  <SharpenExportViewer />
                                )
                              ) : spec?.toolId === 'replace-color' ? (
                                currentRole.id === 0 ? (
                                  /* [색상교체 구간 0] 3x3 안티에일리어싱 스포이드 샘플링 */
                                  <ReplaceColorEyedropperViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [색상교체 구간 1] 델타-E(ΔE) 허용오차 유사 색역 마스킹 */
                                  <ReplaceColorDeltaEMaskViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [색상교체 구간 2] 명암비 보존 HSL 색조 리컬러링 */
                                  <ReplaceColorRecolorViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [색상교체 구간 3] 경계면 앤티에일리어싱 & 디프린지 블렌딩 */
                                  <ReplaceColorEdgeBlendViewer />
                                ) : (
                                  /* [색상교체 구간 4] 원본 해상도 유지 무손실 저장 */
                                  <ReplaceColorExportViewer />
                                )
                              ) : (spec?.toolId === 'color-blindness' || spec?.toolId === 'color-blind') ? (
                                currentRole.id === 0 ? (
                                  /* [색약 구간 0] sRGB ➔ LMS 원추세포 색공간 투영 */
                                  <ColorBlindLmsConvertViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [색약 구간 1] 제1·제2·제3 색각 결손 매트릭스 */
                                  <ColorBlindDeficiencyMatrixViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [색약 구간 2] 감마 2.2 역변환 Side-by-Side 스플릿 */
                                  <ColorBlindRgbSynthViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [색약 구간 3] WCAG 2.2 대비율 판정 및 접근성 감사 */
                                  <ColorBlindContrastAuditViewer />
                                ) : (
                                  /* [색약 구간 4] 접근성 인증 리포트 고화질 저장 */
                                  <ColorBlindAuditExportViewer />
                                )
                              ) : spec?.toolId === 'duotone' ? (
                                currentRole.id === 0 ? (
                                  /* [듀오톤 구간 0] Rec.709 휘도(Luma) 뼈대 추출 */
                                  <DuotoneLumaExtractViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [듀오톤 구간 1] 그림자 & 하이라이트 2색 팔레트 지정 */
                                  <DuotonePalettePairViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [듀오톤 구간 2] 256단계 LUT 선형 그라디언트 매핑 */
                                  <DuotoneGradientMapViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [듀오톤 구간 3] 60fps 강도(Intensity) 블렌딩 */
                                  <DuotoneIntensityBlendViewer />
                                ) : (
                                  /* [듀오톤 구간 4] 고해상도 듀오톤 포스터 즉시 사출 */
                                  <DuotoneInstantExportViewer />
                                )
                              ) : spec?.toolId === 'pixelate' ? (
                                currentRole.id === 0 ? (
                                  /* [모자이크 구간 0] 비식별화 메모리 격리 마운트 */
                                  <PixelateMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [모자이크 구간 1] 가변 2px~64px 그리드 샘플링 */
                                  <PixelateGridSamplingViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [모자이크 구간 2] 픽셀 평균 색상 다운샘플링 */
                                  <PixelateDownsampleViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [모자이크 구간 3] 가장자리 소프트 페더 블렌딩 */
                                  <PixelateEdgeBlendViewer />
                                ) : (
                                  /* [모자이크 구간 4] GPS 메타데이터 삭제 및 안전 저장 */
                                  <PixelateSafeExportViewer />
                                )
                              ) : spec?.toolId === 'vignette' ? (
                                currentRole.id === 0 ? (
                                  /* [비네팅 구간 0] 피사체 비대칭 중심점 좌표 락온 */
                                  <VignetteCenterViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [비네팅 구간 1] 타원/원형 반경 및 안쪽 보호 구역 */
                                  <VignetteShapeRadiusViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [비네팅 구간 2] 디더링 감쇠 곡선 밴딩 억제 */
                                  <VignetteFalloffCurveViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [비네팅 구간 3] 블랙/화이트 하이키 컬러 틴트 합성 */
                                  <VignetteTintBlendViewer />
                                ) : (
                                  /* [비네팅 구간 4] 원본 해상도 무손실 사출 */
                                  <VignetteExportViewer />
                                )
                              ) : spec?.toolId === 'noise-removal' ? (
                                currentRole.id === 0 ? (
                                  /* [노이즈제거 구간 0] 고주파 노이즈 스캔 & 암부 분리 */
                                  <NoiseRemovalScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [노이즈제거 구간 1] Canny 엣지 보호 & 텍스처 락온 */
                                  <NoiseRemovalProtectViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [노이즈제거 구간 2] WebGPU 바이레터럴 적응형 평활화 */
                                  <NoiseRemovalBilateralViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [노이즈제거 구간 3] 60fps A/B 스플릿 & 200% 루페 뷰어 */
                                  <NoiseRemovalSplitViewer />
                                ) : (
                                  /* [노이즈제거 구간 4] 클린 완성본 초고속 무손실 저장 */
                                  <NoiseRemovalExportViewer />
                                )
                              ) : spec?.toolId === 'smart-crop' ? (
                                currentRole.id === 0 ? (
                                  /* [스마트크롭 구간 0] 원본 16:9 와이드 인메모리 마운트 */
                                  <SmartCropMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [스마트크롭 구간 1] AI 피사체 탐지 & 스마트 헤드룸 락온 */
                                  <SmartCropAttentionViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [스마트크롭 구간 2] 황금비율 3분할 SNS 구도 계산 */
                                  <SmartCropCompositionViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [스마트크롭 구간 3] WebGPU 32비트 서브픽셀 정밀 절단 */
                                  <SmartCropSubpixelCutViewer />
                                ) : (
                                  /* [스마트크롭 구간 4] 완성본 원클릭 초고속 사출 */
                                  <SmartCropExportViewer />
                                )
                              ) : (spec?.toolId === 'remove-gif-background' || spec?.toolId === 'gif-remove-bg') ? (
                                currentRole.id === 0 ? (
                                  /* [움짤누끼 구간 0] 24 FPS 다중 프레임 시퀀스 전개 */
                                  <RemoveGifUnpackViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [움짤누끼 구간 1] 시간적 연속성 기반 모션 오브젝트 추적 */
                                  <RemoveGifTrackViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [움짤누끼 구간 2] 32비트 투명 알파 바둑판 채널 합성 */
                                  <RemoveGifAlphaViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [움짤누끼 구간 3] 256색 투명 팔레트 양자화 & 루프 검증 */
                                  <RemoveGifLoopViewer />
                                ) : (
                                  /* [움짤누끼 구간 4] 투명 스티커 움짤 초고속 로컬 저장 */
                                  <RemoveGifSaveViewer />
                                )
                              ) : (spec?.toolId === 'erase-object' || spec?.toolId === 'object-eraser' || spec?.toolId === 'erase') ? (
                                currentRole.id === 0 ? (
                                  /* [객체지우개 구간 0] 스마트 브러시 가변 터치 마스킹 */
                                  <EraseBrushMaskingViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [객체지우개 구간 1] LaMa 주변 컨텍스트 & 기하학 에지 분석 */
                                  <EraseContextAnalysisViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [객체지우개 구간 2] 신경망 픽셀 텍스처 실시간 재합성 */
                                  <EraseNeuralInpaintViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [객체지우개 구간 3] 포아송 그래디언트 경계선 심리스 블렌딩 */
                                  <EraseSeamlessBlendViewer />
                                ) : (
                                  /* [객체지우개 구간 4] 4K 300DPI 무손실 인생샷 사출 */
                                  <EraseLosslessExportViewer />
                                )
                              ) : (spec?.toolId === 'blur-faces' || spec?.toolId === 'face-blur' || spec?.toolId === 'blur-face') ? (
                                currentRole.id === 0 ? (
                                  /* [얼굴블러 구간 0] MediaPipe 안면 랜드마크 자동 탐지 */
                                  <BlurFacesDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [얼굴블러 구간 1] 선택적 블러 토글 (나만 제외/타인 가림) */
                                  <BlurFacesSelectionViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [얼굴블러 구간 2] 가우시안 / 픽셀 모자이크 스타일 */
                                  <BlurFacesStyleViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [얼굴블러 구간 3] 60fps 무지연 캔버스 실시간 프리뷰 */
                                  <BlurFacesPreviewViewer />
                                ) : (
                                  /* [얼굴블러 구간 4] EXIF GPS 파기 및 안심 사출 */
                                  <BlurFacesExportViewer />
                                )
                              ) : (spec?.toolId === 'background-replace' || spec?.toolId === 'replace-bg') ? (
                                currentRole.id === 0 ? (
                                  /* [배경교체 구간 0] 초정밀 0.1px 제품 외곽선 알파 매팅 */
                                  <BgReplaceMattingViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [배경교체 구간 1] 5600K 대리석 스튜디오 씬 합성 */
                                  <BgReplaceCompositingViewer />
                                ) : (
                                  /* [배경교체 구간 2] 쇼핑몰 즉시 등록용 고화질 카탈로그 사출 */
                                  <BgReplaceExportViewer />
                                )
                              ) : (spec?.toolId === 'transparency-fixer' || spec?.toolId === 'fix-transparency') ? (
                                currentRole.id === 0 ? (
                                  /* [가짜투명제거 구간 0] 2D 공간 주파수 푸리에 체커보드 탐지 */
                                  <TransparencyGridDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [가짜투명제거 구간 1] 격자 영역 알파 채널 0 투명화 소거 */
                                  <TransparencyAlphaMaskViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [가짜투명제거 구간 2] 외곽 1~2px 헤일로 디프린지 정돈 */
                                  <TransparencyDefringeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [가짜투명제거 구간 3] 자연스러운 서브픽셀 에지 페더 보간 */
                                  <TransparencyEdgeFeatherViewer />
                                ) : (
                                  /* [가짜투명제거 구간 4] 32비트 RGBA 진짜 투명 PNG 사출 */
                                  <TransparencyExportViewer />
                                )
                              ) : (spec?.toolId === 'content-aware-resize' || spec?.toolId === 'seam-carving') ? (
                                currentRole.id === 0 ? (
                                  /* [심카빙 구간 0] 소벨 그래디언트 에너지 맵 산출 */
                                  <ContentAwareEnergyMapViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [심카빙 구간 1] DP 최소 에너지 심 경로 탐색 */
                                  <ContentAwareSeamPathViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [심카빙 구간 2] 비중요 배경 심 순차 제거 & 폭 축소 */
                                  <ContentAwareCarvingViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [심카빙 구간 3] 서브픽셀 텍스처 무결성 융합 */
                                  <ContentAwareBlendingViewer />
                                ) : (
                                  /* [심카빙 구간 4] SNS 숏폼/피드 타겟 규격 사출 */
                                  <ContentAwareExportViewer />
                                )
                              ) : (spec?.toolId === 'ai-canvas-expand' || spec?.toolId === 'canvas-expand') ? (
                                currentRole.id === 0 ? (
                                  /* [캔버스확장 구간 0] 4방위 가장자리 맥락 스캔 */
                                  <CanvasExpandScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [캔버스확장 구간 1] 타겟 캔버스 패딩 버퍼링 */
                                  <CanvasExpandPaddingViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [캔버스확장 구간 2] 심리스 텍스처 인페인팅 합성 */
                                  <CanvasExpandPatternSynthViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [캔버스확장 구간 3] 켈빈 색온도 동기화 & 스무딩 */
                                  <CanvasExpandBlendingViewer />
                                ) : (
                                  /* [캔버스확장 구간 4] 와이드 고해상도 마스터 사출 */
                                  <CanvasExpandExportViewer />
                                )
                              ) : (spec?.toolId === 'image-enhancement' || spec?.toolId === 'enhance-image' || spec?.toolId === 'photo-enhance') ? (
                                currentRole.id === 0 ? (
                                  /* [화질개선 구간 0] 씬 다이내믹 레인지 및 암부 진단 */
                                  <EnhanceExposureScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [화질개선 구간 1] 로컬 HDR 톤 매핑 암부 리프트 */
                                  <EnhanceToneMappingViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [화질개선 구간 2] 적응형 언샵 마스크 엣지 강화 */
                                  <EnhanceMicroSharpenViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [화질개선 구간 3] 스마트 바이브런스 색채 튜닝 */
                                  <EnhanceVibranceBoostViewer />
                                ) : (
                                  /* [화질개선 구간 4] 4K 고화질 무손실 사출 */
                                  <EnhanceClarityExportViewer />
                                )
                              ) : (spec?.toolId === 'enhance-faces' || spec?.toolId === 'face-enhance') ? (
                                currentRole.id === 0 ? (
                                  /* [얼굴복원 구간 0] 68포인트 안면 랜드마크 정렬 */
                                  <EnhanceFaceLandmarkViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [얼굴복원 구간 1] 주파수 분리 피부 텍스처 추출 */
                                  <EnhanceFaceFreqSepViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [얼굴복원 구간 2] 스마트 스팟 인페인팅 잡티 치유 */
                                  <EnhanceFaceSpotInpaintViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [얼굴복원 구간 3] 눈동자 캐치라이트 & 입술 림라이트 */
                                  <EnhanceFaceEyesLipViewer />
                                ) : (
                                  /* [얼굴복원 구간 4] 여권/이력서 규격 무손실 출력 */
                                  <EnhanceFacePortraitExportViewer />
                                )
                              ) : (spec?.toolId === 'colorize' || spec?.toolId === 'colorizer') ? (
                                currentRole.id === 0 ? (
                                  /* [흑백채색 구간 0] CIELAB Luma 휘도 분해 */
                                  <ColorizeLumaDecomposeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [흑백채색 구간 1] 시맨틱 영역 구획 및 번짐 방어 */
                                  <ColorizeSemanticParserViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [흑백채색 구간 2] WebGPU ab 크로마 텐서 추론 */
                                  <ColorizeChromaTensorViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [흑백채색 구간 3] 히스토그램 다이내믹 톤 밸런서 */
                                  <ColorizeToneBalancerViewer />
                                ) : (
                                  /* [흑백채색 구간 4] 32-bit sRGB 무손실 사출 */
                                  <ColorizeHiResExportViewer />
                                )
                              ) : (spec?.toolId === 'red-eye-removal' || spec?.toolId === 'fix-redeye' || spec?.toolId === 'redeye') ? (
                                currentRole.id === 0 ? (
                                  /* [적목제거 구간 0] 안면 랜드마크 스캔 및 동공 락온 */
                                  <RedEyePupilDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [적목제거 구간 1] 망막 모세혈관 적색비 픽셀 마스킹 */
                                  <RedEyeChromaMaskViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [적목제거 구간 2] 자연스러운 멜라닌 딥블랙 톤 재합성 */
                                  <RedEyeMelaninSynthViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [적목제거 구간 3] 눈빛 반사광 캐치라이트 복원 */
                                  <RedEyeCatchlightViewer />
                                ) : (
                                  /* [적목제거 구간 4] 4K 무손실 자연 동공 사출 */
                                  <RedEyeInstantSaveViewer />
                                )
                              ) : (spec?.toolId === 'restore-photo' || spec?.toolId === 'photo-restoration') ? (
                                currentRole.id === 0 ? (
                                  /* [사진복원 구간 0] 스크래치·먼지 결함 엣지 마스킹 */
                                  <RestoreDamageDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [사진복원 구간 1] 주변 정상 텍스처 패치 확산 복원 */
                                  <RestorePatchInpaintViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [사진복원 구간 2] 인화지 산화 노란색 변색 뉴트럴라이징 */
                                  <RestoreDeYellowingViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [사진복원 구간 3] 필름 그레인 정돈 및 마이크로 샤프닝 */
                                  <RestoreGrainControlViewer />
                                ) : (
                                  /* [사진복원 구간 4] 디지털 아카이브용 영구 보존 저장 */
                                  <RestoreArchiveExportViewer />
                                )
                              ) : (spec?.toolId === 'blur-background' || spec?.toolId === 'bg-blur') ? (
                                currentRole.id === 0 ? (
                                  /* [배경블러 구간 0] 고해상도 이미지 디코딩 & RGB 버퍼 마운트 */
                                  <BlurBgMountBufferViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [배경블러 구간 1] 온디바이스 AI 거리 심도 맵 추출 */
                                  <BlurBgDepthSegmentViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [배경블러 구간 2] DSLR F/1.4 가상 광학 보케 시뮬레이션 */
                                  <BlurBgOpticBokehViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [배경블러 구간 3] 실시간 60fps 심도 조율 프리뷰 */
                                  <BlurBgPreviewInteractiveViewer />
                                ) : (
                                  /* [배경블러 구간 4] 스튜디오 아웃포커스 인생샷 사출 */
                                  <BlurBgInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'image-pad' || spec?.toolId === 'aspect-pad' || spec?.toolId === 'pad') ? (
                                currentRole.id === 0 ? (
                                  /* [캔버스패딩 구간 0] 인메모리 원본 비트맵 종횡비 자동 분석 */
                                  <PadRatioAnalyzeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [캔버스패딩 구간 1] 인스타 1:1, 스토리 9:16, 유튜브 16:9 타깃 프레임 지정 */
                                  <PadTargetFrameViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [캔버스패딩 구간 2] 단색 컬러 패딩 또는 원본 감성 블러 배경 채우기 */
                                  <PadBgStyleViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [캔버스패딩 구간 3] GPU 가속 2D 캔버스 서브픽셀 무손실 래스터 어셈블리 */
                                  <PadCanvasBuildViewer />
                                ) : (
                                  /* [캔버스패딩 구간 4] 잘림 없이 온전한 고화질 확장 이미지 즉시 저장 */
                                  <PadInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'split' || spec?.toolId === 'split-image') ? (
                                currentRole.id === 0 ? (
                                  /* [이미지분할 구간 0] 인메모리 원본 비트맵 픽셀 치수 정밀 산출 */
                                  <SplitResolutionParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [이미지분할 구간 1] 그리드(N x M) 분할 또는 픽셀 단위 슬라이스 모드 지정 */
                                  <SplitModeConfigViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [이미지분할 구간 2] 절단선 오버레이 및 타일별 순서 번호 프리뷰 */
                                  <SplitLiveGridViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [이미지분할 구간 3] Canvas Web Worker 기반 타일 조각 초고속 병렬 추출 */
                                  <SplitTurboSliceViewer />
                                ) : (
                                  /* [이미지분할 구간 4] 모든 분할 조각이 순서대로 담긴 단일 ZIP 아카이브 저장 */
                                  <SplitZipPackageViewer />
                                )
                              ) : (spec?.toolId === 'border' || spec?.toolId === 'add-border' || spec?.toolId === 'frame') ? (
                                currentRole.id === 0 ? (
                                  /* [액자테두리 구간 0] 원본 비율 유지 캔버스 확장 */
                                  <BorderCanvasExpandViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [액자테두리 구간 1] HEX 컬러 정밀 테두리 채움 */
                                  <BorderStrokeColorViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [액자테두리 구간 2] 안티앨리어싱 둥근 모서리 */
                                  <BorderRoundRadiusViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [액자테두리 구간 3] 가우시안 블러 드롭 섀도 */
                                  <BorderDropShadowViewer />
                                ) : (
                                  /* [액자테두리 구간 4] 투명 배경 프레임 PNG 저장 */
                                  <BorderInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'rotate' || spec?.toolId === 'rotate-image') ? (
                                currentRole.id === 0 ? (
                                  /* [회전반전 구간 0] 이미지 마운트 & EXIF 방향 감지 */
                                  <RotateExifDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [회전반전 구간 1] 90도 회전 & 좌우/상하 반전 */
                                  <RotateTransformFlipViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [회전반전 구간 2] 미세 수평 기울기 보정 (0.1° 다이얼) */
                                  <RotateHorizonDialViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [회전반전 구간 3] 실시간 고해상도 무지연 프리뷰 */
                                  <RotatePreview60fpsViewer />
                                ) : (
                                  /* [회전반전 구간 4] 무손실 고속 로컬 저장 */
                                  <RotateLosslessExportViewer />
                                )
                              ) : (spec?.toolId === 'beautify' || spec?.toolId === 'beautify-screenshot') ? (
                                currentRole.id === 0 ? (
                                  /* [스크린샷미화 구간 0] 캔버스 로드 & 황금비율 패딩 계산 */
                                  <BeautifyCanvasSetupViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [스크린샷미화 구간 1] 트렌디 메시 그라데이션 및 글래스 배경 렌더 */
                                  <BeautifyGradientMeshViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [스크린샷미화 구간 2] 부드러운 다중 레이어 소프트 섀도우 투영 */
                                  <BeautifySoftShadowViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [스크린샷미화 구간 3] 맥OS 윈도우 타이틀바 & 둥근 모서리 연출 */
                                  <BeautifyWindowFrameViewer />
                                ) : (
                                  /* [스크린샷미화 구간 4] SNS 카드 규격 최적화 초고화질 이미지 저장 */
                                  <BeautifyViralExportViewer />
                                )
                              ) : (spec?.toolId === 'circle-crop' || spec?.toolId === 'round-crop' || spec?.toolId === 'circle') ? (
                                currentRole.id === 0 ? (
                                  /* [원형크롭 구간 0] 가로세로 비율 자동 정사각 측정 */
                                  <CircleCropMeasureViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [원형크롭 구간 1] 확대 슬라이더 얼굴 중앙 정렬 */
                                  <CircleCropZoomFrameViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [원형크롭 구간 2] 안티앨리어싱 원형 알파 마스크 */
                                  <CircleCropMaskViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [원형크롭 구간 3] 원형 링 테두리 정밀 합성 */
                                  <CircleCropRingViewer />
                                ) : (
                                  /* [원형크롭 구간 4] 프로필 이미지 저장 */
                                  <CircleCropExportViewer />
                                )
                              ) : (spec?.toolId === 'collage' || spec?.toolId === 'photo-collage' || spec?.toolId === 'grid-collage') ? (
                                currentRole.id === 0 ? (
                                  /* [콜라주 구간 0] 인메모리 다중 사진 픽셀 매트릭스 동시 로드 */
                                  <CollageLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [콜라주 구간 1] 반응형 2x2/3x3 오토 타일링 그리드 분할 엔진 */
                                  <CollageGridLayoutViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [콜라주 구간 2] 보더 간격/라운딩 섀도우 인스턴트 스타일링 */
                                  <CollageStylingViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [콜라주 구간 3] 제로 픽셀 유실 4K 캔버스 하드웨어 가속 컴파일 */
                                  <CollageCompileViewer />
                                ) : (
                                  /* [콜라주 구간 4] 무압축 JPG/PNG 인스턴트 내보내기 */
                                  <CollageInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'stitch' || spec?.toolId === 'image-stitch' || spec?.toolId === 'merge-images' || spec?.toolId === 'panorama-stitch') ? (
                                currentRole.id === 0 ? (
                                  /* [사진이어붙이기 구간 0] 가로/세로 순차 파일 시퀀스 자동 정렬 */
                                  <StitchOrderViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [사진이어붙이기 구간 1] 방향성(가로/세로) 스왑 및 캔버스 축 리사이징 */
                                  <StitchDirectionViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [사진이어붙이기 구간 2] 너비/높이 불일치 사진 서브픽셀 오토 스케일링 */
                                  <StitchAlignViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [사진이어붙이기 구간 3] 경계선 이음새 블렌딩 및 무결점 병합 렌더링 */
                                  <StitchCompileViewer />
                                ) : (
                                  /* [사진이어붙이기 구간 4] 초장축 파노라마 무손실 포맷 인스턴트 다운로드 */
                                  <StitchInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'sprite-sheet' || spec?.toolId === 'spritesheet' || spec?.toolId === 'css-sprite') ? (
                                currentRole.id === 0 ? (
                                  /* [스프라이트시트 구간 0] 프레임 시퀀스/스프라이트 자산 인덱싱 */
                                  <SpriteIndexViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [스프라이트시트 구간 1] 2D 빈 패킹(Bin Packing) 알고리즘 압축 배치 */
                                  <SpritePackViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [스프라이트시트 구간 2] CSS 좌표계 및 JSON 아틀라스(Atlas) 맵 자동 생성 */
                                  <SpriteMapViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [스프라이트시트 구간 3] 하드웨어 가속 단일 텍스처 아틀라스 합성 */
                                  <SpriteSynthViewer />
                                ) : (
                                  /* [스프라이트시트 구간 4] 고해상도 스프라이트 PNG 및 CSS/JSON 동시 다운로드 */
                                  <SpriteExportViewer />
                                )
                              ) : (spec?.toolId === 'passport-photo' || spec?.toolId === 'id-photo' || spec?.toolId === 'visa-photo') ? (
                                currentRole.id === 0 ? (
                                  /* [여권사진 구간 0] 인메모리 안면 랜드마크 분석 및 눈높이 수평 정렬 */
                                  <PassportAlignViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [여권사진 구간 1] 외교부 표준 여권 비율(두부 75%) 가이드 매핑 */
                                  <PassportCropGuideViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [여권사진 구간 2] 단색 화이트/소프트 그레이 규격 배경 전환 */
                                  <PassportBgCleanupViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [여권사진 구간 3] 4x6인치 인화지 8구 그리드 자동 배열 */
                                  <PassportSheetGridViewer />
                                ) : (
                                  /* [여권사진 구간 4] 300DPI 초고해상도 인쇄용 이미지 즉시 저장 */
                                  <PassportInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'favicon' || spec?.toolId === 'favicon-generator' || spec?.toolId === 'app-icon') ? (
                                currentRole.id === 0 ? (
                                  /* [파비콘 구간 0] 인메모리 원본 벡터/비트맵 알파 투명도 분석 */
                                  <FaviconAnalyzeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [파비콘 구간 1] 란초스(Lanczos-3) 고품질 서브픽셀 다운샘플링 */
                                  <FaviconRescaleViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [파비콘 구간 2] 단일 .ico 파일 내 다중 레이어 비트맵 임베딩 */
                                  <FaviconIcoPackViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [파비콘 구간 3] PWA manifest.json 및 HTML head 메타태그 자동 생성 */
                                  <FaviconManifestViewer />
                                ) : (
                                  /* [파비콘 구간 4] 올인원 파비콘 패키지 파일 즉시 저장 */
                                  <FaviconInstantExportViewer />
                                )
                              ) : (
                                spec?.toolId === 'vectorize' || spec?.toolId === 'image-to-svg' || spec?.toolId === 'bitmap-to-vector' || spec?.toolId === 'potrace' ||
                                spec?.toolId === 'png-to-svg' || spec?.toolId === 'jpg-to-svg' || spec?.toolId === 'tiff-to-svg' || spec?.toolId === 'psd-to-svg' ||
                                spec?.toolId === 'eps-to-svg' || spec?.toolId === 'png-to-eps' || spec?.toolId === 'jpg-to-eps' || spec?.toolId === 'eps-to-png' ||
                                spec?.toolId === 'eps-to-jpg'
                              ) ? (
                                currentRole.id === 0 ? (
                                  /* [벡터화 구간 0] 인메모리 휘도 분석 및 적응형 임계값 에지 검출 */
                                  <VectorBinarizeViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  /* [벡터화 구간 1] 포트레이스(Potrace) 알고리즘 기반 폐곡선 경로 감지 */
                                  <VectorTracePathViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  /* [벡터화 구간 2] 3차 베지어 곡선 피팅 및 제어점(Control Point) 최적화 */
                                  <VectorBezierSmoothViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  /* [벡터화 구간 3] 표준 <path d="..."> 벡터 XML 마크업 빌드 */
                                  <VectorXmlAssemblyViewer toolId={spec?.toolId} />
                                ) : (
                                  /* [벡터화 구간 4] 1000% 무한 확대해도 깨짐 없는 벡터 SVG 즉시 저장 */
                                  <VectorInstantExportViewer toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'compare' || spec?.toolId === 'image-diff' || spec?.toolId === 'diff') ? (
                                currentRole.id === 0 ? (
                                  /* [비교 구간 0] 인메모리 원본(A) 및 비교본(B) 픽셀 매트릭스 적재 */
                                  <CompareDualLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [비교 구간 1] 중앙 0px 쉐브론 서클 핸들 인터랙티브 커튼 분할 */
                                  <CompareCurtainSliderViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [비교 구간 2] RGBA 델타 차이값 계산 및 픽셀 히트맵 하이라이트 */
                                  <ComparePixelDiffViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [비교 구간 3] 최대 800% 픽셀 레벨 동기화 확대 및 시점 동기 팬 */
                                  <CompareSyncZoomViewer />
                                ) : (
                                  /* [비교 구간 4] Before/After 대조 스플릿 샷 단일 이미지 캡처 저장 */
                                  <CompareInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'qr-generate' || spec?.toolId === 'qr-generator' || spec?.toolId === 'qrcode') ? (
                                currentRole.id === 0 ? (
                                  /* [QR생성 구간 0] URL 및 텍스트 데이터의 바이트 인메모리 인코딩 */
                                  <QrPayloadEncodeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [QR생성 구간 1] 리드 솔로몬(Reed-Solomon) 오류 복원 레벨(L/M/Q/H) 적용 */
                                  <QrErrorCorrectionViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [QR생성 구간 2] 도트/라운드/다이아몬드 모듈 및 그라데이션 커스텀 스타일링 */
                                  <QrModuleCustomViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [QR생성 구간 3] 중앙 로고 임베딩 및 마진 안전 영역(Quiet Zone) 보호 */
                                  <QrLogoInjectViewer />
                                ) : (
                                  /* [QR생성 구간 4] 인쇄용 무손실 벡터 SVG 및 초고해상도 4K PNG 즉시 사출 */
                                  <QrInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'barcode-read' || spec?.toolId === 'qr-scanner' || spec?.toolId === 'barcode-scanner') ? (
                                currentRole.id === 0 ? (
                                  /* [바코드판독 구간 0] 이미지 로드 및 실시간 카메라 비디오 스트림 캡처 */
                                  <BarcodeCaptureViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [바코드판독 구간 1] 1D 선형 및 2D 매트릭스 자동 탐지 스캔 존(Zone) 락온 */
                                  <BarcodeScanZoneViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [바코드판독 구간 2] 바(Bar) 폭 비율 및 타이밍 패턴 디지털 이진 디코딩 */
                                  <BarcodePatternDecodeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [바코드판독 구간 3] 원시 데이터 파싱 (URL, 연락처, Wi-Fi, 상품 GTIN/EAN) */
                                  <BarcodePayloadParseViewer />
                                ) : (
                                  /* [바코드판독 구간 4] 원클릭 링크 열기, 클립보드 복사 및 JSON 내보내기 */
                                  <BarcodeActionCopyViewer />
                                )
                              ) : (spec?.toolId === 'barcode-generate' || spec?.toolId === 'barcode-generator' || spec?.toolId === 'barcode') ? (
                                currentRole.id === 0 ? (
                                  /* [바코드생성 구간 0] 인메모리 GS1 모듈로-10 검증 번호 자동 산출 */
                                  <BarcodeChecksumViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [바코드생성 구간 1] 1D 광학 반사율 바(Bar)와 공백(Space) 이진화 */
                                  <BarcodeBitMappingViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [바코드생성 구간 2] OCR-B 표준 글꼴 기반 하단 식별 숫자 렌더링 */
                                  <BarcodeTypoAlignViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [바코드생성 구간 3] 인쇄소 규격 무손실 SVG 및 300DPI 래스터 생성 */
                                  <BarcodeVectorBakeViewer />
                                ) : (
                                  /* [바코드생성 구간 4] 상품 라벨 인쇄용 바코드 파일 즉시 저장 */
                                  <BarcodeInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'color-palette' || spec?.toolId === 'palette' || spec?.toolId === 'color-extract' || spec?.toolId === 'color-picker') ? (
                                currentRole.id === 0 ? (
                                  /* [팔레트 구간 0] 이미지 픽셀 컬러 공간 인메모리 RGB 샘플링 */
                                  <PalettePixelScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [팔레트 구간 1] K-Means 클러스터링 기반 지배적 대표 색상 군집화 */
                                  <PaletteKMeansClusterViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [팔레트 구간 2] 팬톤(Pantone) 매칭 및 명도/채도 하모니 분석 */
                                  <PalettePantoneHarmonizeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [팔레트 구간 3] 디자인 무드보드 및 CSS/Tailwind 팔레트 조판 */
                                  <PaletteCardAssemblyViewer />
                                ) : (
                                  /* [팔레트 구간 4] 무드보드 이미지 캡처 및 ASE/JSON 코드 즉시 저장 */
                                  <PaletteInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'info' || spec?.toolId === 'edit-metadata' || spec?.toolId === 'exif' || spec?.toolId === 'metadata') ? (
                                currentRole.id === 0 ? (
                                  /* [정보/EXIF 구간 0] 인메모리 바이너리 EXIF·IPTC·XMP 헤더 태그 스캔 */
                                  <InfoHeaderScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [정보/EXIF 구간 1] 조리개·셔터스피드·ISO·초점거리 노출 삼각계 분석 */
                                  <InfoExposureTriangleViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [정보/EXIF 구간 2] GPS 위도/경도 지도 핀 연동 및 고도 데이터 시각화 */
                                  <InfoGpsMapLocateViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [정보/EXIF 구간 3] 원클릭 GPS 소거 및 민감 사생활 메타데이터 정돈 */
                                  <InfoPrivacySanitizeViewer />
                                ) : (
                                  /* [정보/EXIF 구간 4] 메타데이터 정돈 안심 사진 및 JSON 리포트 저장 */
                                  <InfoInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'find-duplicates' || spec?.toolId === 'duplicate-finder' || spec?.toolId === 'dedupe') ? (
                                currentRole.id === 0 ? (
                                  /* [중복탐색 구간 0] 수백 장의 이미지 일괄 인메모리 인덱싱 */
                                  <DuplicatesBatchLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [중복탐색 구간 1] 이산 코사인 변환(DCT) 기반 지각적 해시 계산 */
                                  <DuplicatesPhashGenViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [중복탐색 구간 2] 해밍 거리(Hamming Distance) 매트릭스 군집화 */
                                  <DuplicatesClusterMatrixViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [중복탐색 구간 3] 고화질 듀얼 뷰어 및 해상도·용량 비교 */
                                  <DuplicatesSideBySideViewer />
                                ) : (
                                  /* [중복탐색 구간 4] 선별된 중복 파일 정리 목록 내보내기 */
                                  <DuplicatesCleanupExportViewer />
                                )
                              ) : (spec?.toolId === 'html-to-image' || spec?.toolId === 'html-to-png' || spec?.toolId === 'dom-to-image') ? (
                                currentRole.id === 0 ? (
                                  /* [HTML이미지 구간 0] HTML 마크업 및 인라인 CSS 스타일 트리 구축 */
                                  <HtmlDomParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [HTML이미지 구간 1] 웹폰트 및 외부 이미지의 Base64 데이터 변환 */
                                  <HtmlAssetInlineViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [HTML이미지 구간 2] ForeignObject를 활용한 가상 벡터 스냅샷 */
                                  <HtmlSvgForeignObjectViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [HTML이미지 구간 3] Canvas 2D 컨텍스트 고해상도 픽셀 드로잉 */
                                  <HtmlRasterizeRetinaViewer />
                                ) : (
                                  /* [HTML이미지 구간 4] PNG, JPG, WebP 및 SVG 다중 포맷 출력 */
                                  <HtmlInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'image-to-base64' || spec?.toolId === 'base64-image' || spec?.toolId === 'base64') ? (
                                currentRole.id === 0 ? (
                                  /* [Base64변환 구간 0] 인메모리 원본 이미지 ArrayBuffer 스트림 적재 */
                                  <Base64BinaryReadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [Base64변환 구간 1] 64진법 ASCII 문자열 변환 WebAssembly 가속 */
                                  <Base64WasmEncodeViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [Base64변환 구간 2] HTML·CSS·JS·Markdown 전용 Data URI 서식 생성 */
                                  <Base64FormatPresetViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [Base64변환 구간 3] 디코딩 검증 렌더링을 통한 텍스트 무결성 확인 */
                                  <Base64LivePreviewViewer />
                                ) : (
                                  /* [Base64변환 구간 4] 클립보드 즉시 복사 및 .txt 파일 다운로드 */
                                  <Base64ActionCopyViewer />
                                )
                              ) : (spec?.toolId === 'histogram' || spec?.toolId === 'image-histogram' || spec?.toolId === 'color-histogram') ? (
                                currentRole.id === 0 ? (
                                  /* [히스토그램 구간 0] RGBA 32비트 픽셀 스트림 버퍼 추출 */
                                  <HistogramPixelScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [히스토그램 구간 1] R·G·B 및 Luminance 256-Bin 카운팅 */
                                  <HistogramChannelBinViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [히스토그램 구간 2] 암부 섀도우 및 명부 하이라이트 손실 감지 */
                                  <HistogramClippingAlertViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [히스토그램 구간 3] 다이내믹 레인지(DR) 및 대비 지표 리포트 */
                                  <HistogramDynamicRangeViewer />
                                ) : (
                                  /* [히스토그램 구간 4] 인터랙티브 SVG 차트 및 데이터 익스포트 */
                                  <HistogramInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'lqip-placeholder' || spec?.toolId === 'lqip' || spec?.toolId === 'blur-placeholder') ? (
                                currentRole.id === 0 ? (
                                  /* [LQIP 구간 0] 이미지 종횡비 및 주요 색상 팔레트 추출 */
                                  <LqipAspectAnalyzeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [LQIP 구간 1] 16px~32px 극소형 나노 해상도 다운샘플링 */
                                  <LqipNanoDownsampleViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [LQIP 구간 2] 픽셀화 방지 및 부드러운 그러데이션 스무딩 */
                                  <LqipGaussianSmoothViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [LQIP 구간 3] 인라인 Data URI 및 Next.js blurDataURL 생성 */
                                  <LqipBase64EncodeViewer />
                                ) : (
                                  /* [LQIP 구간 4] 웹 프레임워크별 최적화 코드 원클릭 클립보드 복사 */
                                  <LqipInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'watermark-image' || spec?.toolId === 'watermark') ? (
                                currentRole.id === 0 ? (
                                  /* [워터마크이미지 구간 0] 투명 PNG 로고 및 브랜드 서명 마운트 */
                                  <WatermarkImageMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [워터마크이미지 구간 1] 9방위 앵커 포인트 및 여백(Padding) 락온 */
                                  <WatermarkImageAnchorViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [워터마크이미지 구간 2] 서브픽셀 알파 블렌딩 및 투명도(Opacity) 조율 */
                                  <WatermarkImageOpacityViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [워터마크이미지 구간 3] 원본 대조 실시간 렌더링 검증 */
                                  <WatermarkImagePreviewViewer />
                                ) : (
                                  /* [워터마크이미지 구간 4] ICC 색상 프로파일 보존 및 300DPI 래스터 사출 */
                                  <WatermarkImageExportViewer />
                                )
                              ) : (spec?.toolId === 'watermark-text' || spec?.toolId === 'text-watermark') ? (
                                currentRole.id === 0 ? (
                                  /* [워터마크텍스트 구간 0] 인메모리 원본 포트레이트 픽셀 매핑 및 32비트 버퍼 초기화 */
                                  <WatermarkTextCanvasLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [워터마크텍스트 구간 1] 문구, 산세리프 폰트, 자간, 화이트/40% 알파 조율 */
                                  <WatermarkTextDesignViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [워터마크텍스트 구간 2] -45° 사선 대각선 전면 바둑판 반복 타일 패턴 vs 중앙 배치 */
                                  <WatermarkTextTilingViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [워터마크텍스트 구간 3] WebGPU 셰이더 하드웨어 가속 서브픽셀 알파 블렌딩 */
                                  <WatermarkTextAlphaBlendViewer />
                                ) : (
                                  /* [워터마크텍스트 구간 4] 도용 방지 텍스트 워터마크 각인 완성본 즉시 다운로드 HUD */
                                  <WatermarkTextExportViewer />
                                )
                              ) : (spec?.toolId === 'text-overlay' || spec?.toolId === 'text_overlay') ? (
                                currentRole.id === 0 ? (
                                  /* [텍스트오버레이 구간 0] 인메모리 원본 비트맵 로드 및 텍스트 레이어 생성 */
                                  <TextOverlayCanvasLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [텍스트오버레이 구간 1] 폰트 패밀리·글자 크기·자간 및 행간 미세 조율 */
                                  <TextOverlayTypoStyleViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [텍스트오버레이 구간 2] 소프트 그림자(Drop Shadow) 및 반투명 배경 박스 적용 */
                                  <TextOverlayReadabilityEffectViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [텍스트오버레이 구간 3] 캔버스 위 마우스 드래그 이동 및 회전 앵커 조율 */
                                  <TextOverlayTransformAlignViewer />
                                ) : (
                                  /* [텍스트오버레이 구간 4] 텍스트가 선명하게 각인된 고화질 파일 즉시 저장 */
                                  <TextOverlayInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'compose' || spec?.toolId === 'layer-compose' || spec?.toolId === 'blend-images') ? (
                                currentRole.id === 0 ? (
                                  /* [합성 구간 0] 인메모리 배경(Base) 및 오버레이(Top) 픽셀 맵 로드 */
                                  <ComposeLayerMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [합성 구간 1] 인터랙티브 바운딩 박스 기반 위치·크기·회전 조율 */
                                  <ComposeTransformBoxViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [합성 구간 2] Multiply·Screen·Overlay 등 16종 포토샵급 합성 연산 */
                                  <ComposeBlendModesViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [합성 구간 3] 하드웨어 가속 2D 캔버스 서브픽셀 컬러 믹싱 컴파일 */
                                  <ComposeGpuRasterViewer />
                                ) : (
                                  /* [합성 구간 4] 합성 완료된 고화질 그래픽 파일 즉시 저장 */
                                  <ComposeInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'meme-generator' || spec?.toolId === 'meme' || spec?.toolId === 'meme_generator') ? (
                                currentRole.id === 0 ? (
                                  /* [밈 구간 0] 인메모리 밈 이미지 캔버스 매핑 및 프리셋 선택 */
                                  <MemeTemplateLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [밈 구간 1] 클래식 Impact 글꼴 및 고대비 외곽선 렌더링 */
                                  <MemeTypoOutlineViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [밈 구간 2] 문장 길이에 따른 텍스트 폰트 크기 자동 조절 */
                                  <MemeSmartFitResizeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [밈 구간 3] 하드웨어 가속 2D 캔버스 서브픽셀 래스터라이즈 */
                                  <MemeCanvasBakeViewer />
                                ) : (
                                  /* [밈 구간 4] 커뮤니티 및 메신저 공유용 짤방 파일 즉시 저장 */
                                  <MemeInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'optimize-for-web' || spec?.toolId === 'web-optimizer' || spec?.toolId === 'optimize_for_web') ? (
                                currentRole.id === 0 ? (
                                  /* [웹최적화 구간 0] 원본 인코딩 프로파일 및 색상 공간 정밀 분석 */
                                  <OptimizeWebAnalyzeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [웹최적화 구간 1] WebP / AVIF 차세대 포맷 선택 및 크로마 서브샘플링 */
                                  <OptimizeWebNextGenTranscodeViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [웹최적화 구간 2] SSIM 0.98 이상 육안 무손실 유지 미세 압축 */
                                  <OptimizeWebSsimTuningViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [웹최적화 구간 3] EXIF/XMP 메타데이터 소거 및 컬러 프로파일 최적화 */
                                  <OptimizeWebStripMetaViewer />
                                ) : (
                                  /* [웹최적화 구간 4] 로딩 속도 90% 단축된 웹 표준 그래픽 즉시 저장 */
                                  <OptimizeWebExportViewer />
                                )
                              ) : (spec?.toolId === 'strip-metadata' || spec?.toolId === 'strip_exif' || spec?.toolId === 'strip_metadata') ? (
                                currentRole.id === 0 ? (
                                  /* [메타소거 구간 0] 인메모리 EXIF/IPTC/XMP 64종 메타데이터 헤더 감지 */
                                  <StripMetaHeaderScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [메타소거 구간 1] 촬영 위치(GPS 좌표), 기기 시리얼, 작성자 정보 100% 파기 */
                                  <StripMetaPrivacyPurgeViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [메타소거 구간 2] 순수 이미지 픽셀 데이터만 추출 및 무손실 재배열 */
                                  <StripMetaStreamRebuildViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [메타소거 구간 3] sRGB/Display-P3 표준 컬러 매트릭스 고정 (색감 변형 0%) */
                                  <StripMetaColorLockViewer />
                                ) : (
                                  /* [메타소거 구간 4] 추적 불가능한 클린 이미지 파일 원클릭 다운로드 & 소거 감사 리포트 */
                                  <StripMetaInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'edit-metadata' || spec?.toolId === 'edit_metadata' || spec?.toolId === 'exif-editor') ? (
                                currentRole.id === 0 ? (
                                  /* [메타편집 구간 0] 인메모리 바이너리 EXIF·IPTC·XMP 태그 맵 추출 */
                                  <EditMetaHeaderScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [메타편집 구간 1] 촬영 일시·작성자·저작권 문구 직관적 수정 */
                                  <EditMetaFieldModifyViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [메타편집 구간 2] 위치 좌표 완전 삭제 또는 가상 좌표로 안전 치환 */
                                  <EditMetaGpsShieldViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [메타편집 구간 3] 이미지 픽셀 재인코딩 없는 헤더 바이트 교체 조립 */
                                  <EditMetaLosslessPackViewer />
                                ) : (
                                  /* [메타편집 구간 4] 메타데이터가 안전하게 정돈된 사진 파일 즉시 저장 */
                                  <EditMetaInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'bulk-rename' || spec?.toolId === 'bulk_rename' || spec?.toolId === 'batch-rename') ? (
                                currentRole.id === 0 ? (
                                  /* [일괄리네임 구간 0] 인메모리 다중 파일 리스트 및 메타데이터 일괄 로드 */
                                  <BulkRenameQueueLoadViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [일괄리네임 구간 1] 접두사·접미사·시퀀스 번호·찾기/바꾸기 패턴 빌드 */
                                  <BulkRenameRuleEngineViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [일괄리네임 구간 2] 변경 전 ➔ 변경 후 파일명 1:1 대조 테이블 시각화 */
                                  <BulkRenameLivePreviewViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [일괄리네임 구간 3] 파일 바이너리 무재압축 초고속 메타데이터 리네임 */
                                  <BulkRenameInstantBakeViewer />
                                ) : (
                                  /* [일괄리네임 구간 4] 새 이름이 적용된 정돈된 파일 묶음 단일 ZIP 저장 */
                                  <BulkRenameZipExportViewer />
                                )
                              ) : (
                                spec?.toolId === 'image-to-pdf' || spec?.toolId === 'image_to_pdf' || spec?.toolId === 'img-to-pdf' ||
                                spec?.toolId === 'jpg-to-pdf' || spec?.toolId === 'png-to-pdf' || spec?.toolId === 'heic-to-pdf' ||
                                spec?.toolId === 'tiff-to-pdf' || spec?.toolId === 'webp-to-pdf' || spec?.toolId === 'gif-to-pdf' ||
                                spec?.toolId === 'eps-to-pdf' || (spec?.toolId && spec.toolId.endsWith('-to-pdf'))
                              ) ? (
                                currentRole.id === 0 ? (
                                  /* [이미지PDF 구간 0] 인메모리 다중 이미지 픽셀 매트릭스 디코딩 */
                                  <ImageToPdfBitmapDecodeViewer spec={spec} />
                                ) : currentRole.id === 1 ? (
                                  /* [이미지PDF 구간 1] A4·Letter 용지 여백 및 가로세로 비율 맞춤 */
                                  <ImageToPdfPageLayoutViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [이미지PDF 구간 2] 드래그 앤 드롭 기반 페이지 순서 직관적 재배치 */
                                  <ImageToPdfPageReorderViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [이미지PDF 구간 3] 고압축 무손실 스트림 벡터 PDF 빌드 어셈블리 */
                                  <ImageToPdfCompileViewer />
                                ) : (
                                  /* [이미지PDF 구간 4] 합쳐진 단일 PDF 문서 브라우저 직접 저장 */
                                  <ImageToPdfInstantExportViewer />
                                )
                              ) : (
                                spec?.toolId === 'convert' || spec?.toolId === 'image-convert' || spec?.toolId === 'image_convert' ||
                                spec?.toolId === 'jpg-to-png' || spec?.toolId === 'png-to-jpg' || spec?.toolId === 'jpg-to-webp' ||
                                spec?.toolId === 'png-to-webp' || spec?.toolId === 'webp-to-jpg' || spec?.toolId === 'webp-to-png' ||
                                spec?.toolId === 'jpg-to-avif' || spec?.toolId === 'png-to-avif' || spec?.toolId === 'webp-to-avif' ||
                                spec?.toolId === 'heic-to-jpg' || spec?.toolId === 'heic-to-png' || spec?.toolId === 'heic-to-avif' ||
                                spec?.toolId === 'jpg-to-tiff' || spec?.toolId === 'png-to-tiff' || spec?.toolId === 'tiff-to-jpg' ||
                                spec?.toolId === 'tiff-to-png' || spec?.toolId === 'psd-to-jpg' || spec?.toolId === 'psd-to-png' ||
                                 spec?.toolId === 'raw-to-jpg' || spec?.toolId === 'raw-to-png' || spec?.toolId === 'ico-to-png'
                              ) ? (
                                currentRole.id === 0 ? (
                                  /* [변환 구간 0] 대용량 그래픽 포맷 즉각 언팩 */
                                  <ConvertMountViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  /* [변환 구간 1] WebP, AVIF, PNG, JPG 자유 선택 */
                                  <ConvertTargetFormatViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  /* [변환 구간 2] 300DPI 인쇄 규격 및 웹 최적화 */
                                  <ConvertResampleViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  /* [변환 구간 3] 변환 전후 1:1 확대 비교 검수 */
                                  <ConvertQualityInspectViewer toolId={spec?.toolId} />
                                ) : (
                                  /* [변환 구간 4] 대량 일괄 변환 및 단일/ZIP 저장 */
                                  <ConvertInstantExportViewer toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'gif-webp' || spec?.toolId === 'gif_webp' || spec?.toolId === 'gif-to-webp') ? (
                                currentRole.id === 0 ? (
                                  /* [움짤변환 구간 0] 애니메이션 프레임 스트림 파싱 및 타임테이블 검증 */
                                  <GifWebpFrameScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [움짤변환 구간 1] 256색 인덱스 컬러의 24비트 트루컬러 확장 */
                                  <GifWebpColorRestoreViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [움짤변환 구간 2] VP8X 확장 컨테이너 기반 고효율 모션 압축 */
                                  <GifWebpEncodeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [움짤변환 구간 3] 변환 전후 용량 비교 및 모션 동기화 확인 */
                                  <GifWebpPreviewSyncViewer />
                                ) : (
                                  /* [움짤변환 구간 4] 모바일 웹 친화적 애니메이션 파일 익스포트 */
                                  <GifWebpInstantExportViewer />
                                )
                              ) : (
                                spec?.toolId === 'svg-to-raster' || spec?.toolId === 'svg_to_raster' || spec?.toolId === 'svg-raster' ||
                                spec?.toolId === 'svg-to-png' || spec?.toolId === 'svg-to-jpg'
                              ) ? (
                                currentRole.id === 0 ? (
                                  /* [SVG 래스터 0] XML DOM 파싱 & viewBox 무손실 추출 */
                                  <SvgRasterXmlParseViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  /* [SVG 래스터 1] 1X~16X(8K) 캔버스 슈퍼스케일링 */
                                  <SvgRasterScaleViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  /* [SVG 래스터 2] MSAA 안티에일리어싱 서브픽셀 래스터 베이크 */
                                  <SvgRasterGpuBakeViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  /* [SVG 래스터 3] 32-bit 알파 채널 무손실 인코딩 */
                                  <SvgRasterEncodeViewer toolId={spec?.toolId} />
                                ) : (
                                  /* [SVG 래스터 4] 고해상도 래스터 이미지 원클릭 다운로드 */
                                  <SvgRasterInstantExportViewer toolId={spec?.toolId} />
                                )
                              ) : (
                                spec?.toolId === 'gif-tools' || spec?.toolId === 'gif_tools' || spec?.toolId === 'gif-editor' ||
                                spec?.toolId === 'jpg-to-gif' || spec?.toolId === 'png-to-gif' || spec?.toolId === 'gif-to-jpg' ||
                                spec?.toolId === 'gif-to-png' || spec?.toolId === 'webp-to-gif'
                              ) ? (
                                currentRole.id === 0 ? (
                                  /* [GIF 도구 0] 24 FPS 프레임 분해 & 딜레이 타임테이블 */
                                  <GifToolsFrameDecodeViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  /* [GIF 도구 1] 프레임 순서/속도 제어 & 핑퐁 루프 */
                                  <GifToolsTimelineEditViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  /* [GIF 도구 2] 캔버스 리사이즈 & 90도 회전 변환 */
                                  <GifToolsCanvasTransformViewer toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  /* [GIF 도구 3] 256색 팔레트 최적화 & 차분 압축 */
                                  <GifToolsDitherCompressViewer toolId={spec?.toolId} />
                                ) : (
                                  /* [GIF 도구 4] 고효율 애니메이션 GIF 사출 */
                                  <GifToolsInstantExportViewer toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'trim-video' || spec?.toolId === 'trim_video' || spec?.toolId === 'video-trim') ? (
                                 currentRole.id === 0 ? (
                                   <TrimVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <TrimVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <TrimVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <TrimVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <TrimVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'crop-video' || spec?.toolId === 'crop_video' || spec?.toolId === 'video-crop') ? (
                                 currentRole.id === 0 ? (
                                   <CropVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <CropVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <CropVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <CropVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <CropVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'resize-video' || spec?.toolId === 'resize_video' || spec?.toolId === 'video-resize') ? (
                                 currentRole.id === 0 ? (
                                   <ResizeVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <ResizeVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <ResizeVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <ResizeVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <ResizeVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'rotate-video' || spec?.toolId === 'rotate_video' || spec?.toolId === 'video-rotate') ? (
                                 currentRole.id === 0 ? (
                                   <RotateVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <RotateVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <RotateVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <RotateVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <RotateVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'mute-video' || spec?.toolId === 'mute_video' || spec?.toolId === 'video-mute') ? (
                                 currentRole.id === 0 ? (
                                   <MuteVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <MuteVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <MuteVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <MuteVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <MuteVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'video-speed' || spec?.toolId === 'video_speed' || spec?.toolId === 'speed-video') ? (
                                 currentRole.id === 0 ? (
                                   <VideoSpeedViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <VideoSpeedViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <VideoSpeedViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <VideoSpeedViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <VideoSpeedViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'change-fps' || spec?.toolId === 'change_fps' || spec?.toolId === 'fps-change') ? (
                                 currentRole.id === 0 ? (
                                   <ChangeFpsViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <ChangeFpsViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <ChangeFpsViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <ChangeFpsViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <ChangeFpsViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'reverse-video' || spec?.toolId === 'reverse_video' || spec?.toolId === 'video-reverse') ? (
                                 currentRole.id === 0 ? (
                                   <ReverseVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <ReverseVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <ReverseVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <ReverseVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <ReverseVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'loop-video' || spec?.toolId === 'loop_video' || spec?.toolId === 'video-loop') ? (
                                 currentRole.id === 0 ? (
                                   <LoopVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <LoopVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <LoopVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <LoopVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <LoopVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'video-color' || spec?.toolId === 'video_color' || spec?.toolId === 'color-video') ? (
                                 currentRole.id === 0 ? (
                                   <VideoColorViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <VideoColorViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <VideoColorViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <VideoColorViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <VideoColorViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'video-loudnorm' || spec?.toolId === 'video_loudnorm' || spec?.toolId === 'loudnorm-video') ? (
                                 currentRole.id === 0 ? (
                                   <VideoLoudnormViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <VideoLoudnormViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <VideoLoudnormViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <VideoLoudnormViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <VideoLoudnormViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'convert-video' || spec?.toolId === 'convert_video' || spec?.toolId === 'video-convert' || spec?.toolId === 'mkv-to-mov' || spec?.toolId === 'mkv-to-mp4' || spec?.toolId === 'mp4-to-mov' || spec?.toolId === 'mov-to-mp4' || spec?.toolId === 'avi-to-mp4' || spec?.toolId === 'webm-to-mp4' || spec?.toolId === 'mkv-to-avi' || spec?.toolId === 'mov-to-avi' || spec?.toolId === 'mp4-to-avi' || spec?.toolId === 'avi-to-mkv' || spec?.toolId === 'webm-to-mov' || spec?.toolId === 'avi-to-mov' || spec?.toolId === 'mp4-to-webm') ? (
                                 currentRole.id === 0 ? (
                                   <ConvertVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <ConvertVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <ConvertVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <ConvertVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <ConvertVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'compress-video' || spec?.toolId === 'compress_video' || spec?.toolId === 'video-compress') ? (
                                 currentRole.id === 0 ? (
                                   <CompressVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <CompressVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <CompressVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <CompressVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <CompressVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'video-to-gif' || spec?.toolId === 'mp4-to-gif' || spec?.toolId === 'mov-to-gif' || spec?.toolId === 'avi-to-gif' || spec?.toolId === 'mkv-to-gif') ? (
                                 currentRole.id === 0 ? (
                                   <VideoToGifViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <VideoToGifViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <VideoToGifViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <VideoToGifViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <VideoToGifViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'gif-to-video' || spec?.toolId === 'gif-to-mp4' || spec?.toolId === 'gif-to-mov' || spec?.toolId === 'gif-to-webm') ? (
                                 currentRole.id === 0 ? (
                                   <GifToVideoViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <GifToVideoViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <GifToVideoViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <GifToVideoViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <GifToVideoViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'video-to-webp' || spec?.toolId === 'video-to-animated-webp') ? (
                                 currentRole.id === 0 ? (
                                   <VideoToWebpViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <VideoToWebpViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <VideoToWebpViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <VideoToWebpViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <VideoToWebpViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'video-to-frames' || spec?.toolId === 'video-to-images' || spec?.toolId === 'extract-frames') ? (
                                 currentRole.id === 0 ? (
                                   <VideoToFramesViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <VideoToFramesViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <VideoToFramesViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <VideoToFramesViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <VideoToFramesViewer4 toolId={spec?.toolId} />
                                 )
                                ) : (spec?.toolId === 'aspect-pad' || spec?.toolId === 'pad-video' || spec?.toolId === 'letterbox-video' || spec?.toolId === 'pillarbox-video') ? (
                                  currentRole.id === 0 ? (
                                    <AspectPadViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <AspectPadViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <AspectPadViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <AspectPadViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <AspectPadViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'blur-pad' || spec?.toolId === 'video-blur-pad' || spec?.toolId === 'blur-background-video') ? (
                                  currentRole.id === 0 ? (
                                    <BlurPadViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <BlurPadViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <BlurPadViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <BlurPadViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <BlurPadViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'watermark-video' || spec?.toolId === 'video-watermark' || spec?.toolId === 'add-watermark-video') ? (
                                  currentRole.id === 0 ? (
                                    <WatermarkVideoViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <WatermarkVideoViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <WatermarkVideoViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <WatermarkVideoViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <WatermarkVideoViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'stabilize-video' || spec?.toolId === 'video-stabilize' || spec?.toolId === 'deshake-video') ? (
                                  currentRole.id === 0 ? (
                                    <StabilizeVideoViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <StabilizeVideoViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <StabilizeVideoViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <StabilizeVideoViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <StabilizeVideoViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'merge-videos' || spec?.toolId === 'video-merge' || spec?.toolId === 'combine-videos' || spec?.toolId === 'concat-videos') ? (
                                  currentRole.id === 0 ? (
                                    <MergeVideosViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <MergeVideosViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <MergeVideosViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <MergeVideosViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <MergeVideosViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'replace-audio' || spec?.toolId === 'replace-video-audio' || spec?.toolId === 'change-video-audio' || spec?.toolId === 'add-music-to-video') ? (
                                  currentRole.id === 0 ? (
                                    <ReplaceAudioViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <ReplaceAudioViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <ReplaceAudioViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <ReplaceAudioViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <ReplaceAudioViewer4 toolId={spec?.toolId} />
                                  )

                                ) : (spec?.toolId === 'images-to-video' || spec?.toolId === 'image-to-video' || spec?.toolId === 'photos-to-video') ? (
                                  currentRole.id === 0 ? (
                                    <ImagesToVideoViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <ImagesToVideoViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <ImagesToVideoViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <ImagesToVideoViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <ImagesToVideoViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'auto-subtitles' || spec?.toolId === 'ai-subtitles' || spec?.toolId === 'generate-subtitles') ? (
                                  currentRole.id === 0 ? (
                                    <AutoSubtitlesViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <AutoSubtitlesViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <AutoSubtitlesViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <AutoSubtitlesViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <AutoSubtitlesViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'burn-subtitles' || spec?.toolId === 'hardcode-subtitles') ? (
                                  currentRole.id === 0 ? (
                                    <BurnSubtitlesViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <BurnSubtitlesViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <BurnSubtitlesViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <BurnSubtitlesViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <BurnSubtitlesViewer4 toolId={spec?.toolId} />
                                  )

                                ) : (spec?.toolId === 'embed-subtitles' || spec?.toolId === 'soft-subtitles' || spec?.toolId === 'add-subtitles') ? (
                                  currentRole.id === 0 ? (
                                    <EmbedSubtitlesViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <EmbedSubtitlesViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <EmbedSubtitlesViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <EmbedSubtitlesViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <EmbedSubtitlesViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'extract-subtitles' || spec?.toolId === 'rip-subtitles' || spec?.toolId === 'get-subtitles') ? (
                                  currentRole.id === 0 ? (
                                    <ExtractSubtitlesViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <ExtractSubtitlesViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <ExtractSubtitlesViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <ExtractSubtitlesViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <ExtractSubtitlesViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'video-metadata' || spec?.toolId === 'strip-metadata' || spec?.toolId === 'clear-video-metadata') ? (
                                  currentRole.id === 0 ? (
                                    <VideoMetadataViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <VideoMetadataViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <VideoMetadataViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <VideoMetadataViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <VideoMetadataViewer4 toolId={spec?.toolId} />
                                  )

                               ) : spec?.category === 'video' ? (
                                currentRole.id === 0 ? (
                                  /* [비디오 구간 0] 로컬 비디오 즉시 마운트 (Privacy-First & 0.05s 메모리 버퍼) */
                                  <VideoLocalMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [비디오 구간 1] I-프레임 키프레임 인덱싱 & 버퍼링 뷰어 */
                                  <VideoKeyframeIndexViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [비디오 구간 2] 밀리초 단위 실시간 타임라인 스크러버 & 듀얼 마커 */
                                  <VideoAccurateScrubberViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [비디오 구간 3] 스트림 무재인코딩 분할 (Stream Copy) 뷰어 */
                                  <VideoStreamCopyViewer />
                                ) : (
                                  /* [비디오 구간 4] MP4 / WebM 고속 내보내기 & 파이프라인 뷰어 */
                                  <VideoInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'trim-audio' || spec?.toolId === 'audio-trim' || spec?.toolId === 'cut-audio') ? (
                                currentRole.id === 0 ? (
                                  <TrimAudioViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <TrimAudioViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <TrimAudioViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <TrimAudioViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <TrimAudioViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'extract-audio' || spec?.toolId === 'audio-extract') ? (
                                currentRole.id === 0 ? (
                                  <ExtractAudioViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <ExtractAudioViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <ExtractAudioViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <ExtractAudioViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <ExtractAudioViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'volume-adjust' || spec?.toolId === 'audio-volume' || spec?.toolId === 'volume-booster' || spec?.toolId === 'adjust-volume') ? (
                                currentRole.id === 0 ? (
                                  <VolumeAdjustViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <VolumeAdjustViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <VolumeAdjustViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <VolumeAdjustViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <VolumeAdjustViewer4 toolId={spec?.toolId} />
                                )

                               ) : (spec?.toolId === 'normalize-audio' || spec?.toolId === 'audio-normalize' || spec?.toolId === 'loudnorm-audio') ? (
                                 currentRole.id === 0 ? (
                                   <NormalizeAudioViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <NormalizeAudioViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <NormalizeAudioViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <NormalizeAudioViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <NormalizeAudioViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'fade-audio' || spec?.toolId === 'audio-fade') ? (
                                 currentRole.id === 0 ? (
                                   <FadeAudioViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <FadeAudioViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <FadeAudioViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <FadeAudioViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <FadeAudioViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'audio-speed' || spec?.toolId === 'speed-audio' || spec?.toolId === 'change-audio-speed') ? (
                                 currentRole.id === 0 ? (
                                   <AudioSpeedViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <AudioSpeedViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <AudioSpeedViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <AudioSpeedViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <AudioSpeedViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'pitch-shift' || spec?.toolId === 'audio-pitch' || spec?.toolId === 'change-pitch') ? (
                                 currentRole.id === 0 ? (
                                   <PitchShiftViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <PitchShiftViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <PitchShiftViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <PitchShiftViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <PitchShiftViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'reverse-audio' || spec?.toolId === 'audio-reverse') ? (
                                 currentRole.id === 0 ? (
                                   <ReverseAudioViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <ReverseAudioViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <ReverseAudioViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <ReverseAudioViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <ReverseAudioViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'audio-channels' || spec?.toolId === 'channel-swap' || spec?.toolId === 'channels-audio') ? (
                                 currentRole.id === 0 ? (
                                   <AudioChannelsViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <AudioChannelsViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <AudioChannelsViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <AudioChannelsViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <AudioChannelsViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'silence-removal' || spec?.toolId === 'cut-silence' || spec?.toolId === 'remove-silence') ? (
                                 currentRole.id === 0 ? (
                                   <SilenceRemovalViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <SilenceRemovalViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <SilenceRemovalViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <SilenceRemovalViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <SilenceRemovalViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'noise-reduction' || spec?.toolId === 'denoise-audio' || spec?.toolId === 'audio-noise') ? (
                                 currentRole.id === 0 ? (
                                   <AudioNoiseReductionViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <AudioNoiseReductionViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <AudioNoiseReductionViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <AudioNoiseReductionViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <AudioNoiseReductionViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'convert-audio' || spec?.toolId === 'audio-convert') ? (
                                 currentRole.id === 0 ? (
                                   <ConvertAudioViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <ConvertAudioViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <ConvertAudioViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <ConvertAudioViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <ConvertAudioViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'ringtone-maker' || spec?.toolId === 'make-ringtone' || spec?.toolId === 'ringtone') ? (
                                 currentRole.id === 0 ? (
                                   <RingtoneMakerViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <RingtoneMakerViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <RingtoneMakerViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <RingtoneMakerViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <RingtoneMakerViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'transcribe-audio' || spec?.toolId === 'audio-transcribe' || spec?.toolId === 'speech-to-text' || spec?.toolId === 'stt') ? (
                                 currentRole.id === 0 ? (
                                   <TranscribeAudioViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <TranscribeAudioViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <TranscribeAudioViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <TranscribeAudioViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <TranscribeAudioViewer4 toolId={spec?.toolId} />
                                 )
                               ) : (spec?.toolId === 'merge-audio' || spec?.toolId === 'audio-merge') ? (
                                 currentRole.id === 0 ? (
                                   <MergeAudioViewer0 toolId={spec?.toolId} />
                                 ) : currentRole.id === 1 ? (
                                   <MergeAudioViewer1 toolId={spec?.toolId} />
                                 ) : currentRole.id === 2 ? (
                                   <MergeAudioViewer2 toolId={spec?.toolId} />
                                 ) : currentRole.id === 3 ? (
                                   <MergeAudioViewer3 toolId={spec?.toolId} />
                                 ) : (
                                   <MergeAudioViewer4 toolId={spec?.toolId} />                                  )
                                ) : (spec?.toolId === 'split-audio' || spec?.toolId === 'audio-split') ? (
                                  currentRole.id === 0 ? (
                                    <SplitAudioViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <SplitAudioViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <SplitAudioViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <SplitAudioViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <SplitAudioViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'waveform-image' || spec?.toolId === 'audio-waveform' || spec?.toolId === 'waveform') ? (
                                  currentRole.id === 0 ? (
                                    <WaveformImageViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <WaveformImageViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <WaveformImageViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <WaveformImageViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <WaveformImageViewer4 toolId={spec?.toolId} />
                                  )
                                ) : (spec?.toolId === 'audio-metadata' || spec?.toolId === 'tag-editor' || spec?.toolId === 'music-metadata') ? (
                                  currentRole.id === 0 ? (
                                    <AudioMetadataViewer0 toolId={spec?.toolId} />
                                  ) : currentRole.id === 1 ? (
                                    <AudioMetadataViewer1 toolId={spec?.toolId} />
                                  ) : currentRole.id === 2 ? (
                                    <AudioMetadataViewer2 toolId={spec?.toolId} />
                                  ) : currentRole.id === 3 ? (
                                    <AudioMetadataViewer3 toolId={spec?.toolId} />
                                  ) : (
                                    <AudioMetadataViewer4 toolId={spec?.toolId} />
                                  )
                               ) : spec?.category === 'audio' ? (
                                currentRole.id === 0 ? (
                                  /* [오디오 구간 0] 24-bit 비압축 오디오 디코딩 및 메모리 언팩 */
                                  <AudioPcmDecodeViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [오디오 구간 1] 20Hz~20kHz 정밀 주파수 분석 (FFT 스펙트로그램) */
                                  <AudioFftSpectrumViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [오디오 구간 2] 스마트 오디오 코덱 트랜스코딩 */
                                  <AudioCodecTranscodeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [오디오 구간 3] EBU R128 (-14 LUFS) 노멀라이즈 & 클리핑 방지 */
                                  <AudioLoudnormViewer />
                                ) : (
                                  /* [오디오 구간 4] ID3v2 메타데이터 보존 초고속 저장 */
                                  <AudioMetadataExportViewer />
                                )
                              ) : (spec?.toolId === 'merge-pdf' || spec?.toolId === 'merge_pdf' || spec?.toolId === 'merge') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 병합 0] 다중 독립 PDF 3종 로컬 샌드박스 인덱싱 */
                                  <MergePdfMultiMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 병합 1] 문서 결합 순서 드래그 큐 & 오프셋 동기화 */
                                  <MergePdfSequenceSortViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 병합 2] 목차(TOC) 및 북마크 아웃라인 무손실 통합 */
                                  <MergePdfTocConsolidateViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 병합 3] 교차 참조 테이블(xref) & 폰트 서브셋 재구축 */
                                  <MergePdfCrossrefRebuildViewer />
                                ) : (
                                  /* [PDF 병합 4] 통합 단일 A4 PDF 무손실 사출 */
                                  <MergePdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'split-pdf' || spec?.toolId === 'split_pdf' || spec?.toolId === 'split') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 분할 0] 50페이지 다중 페이지 매트릭스 그리드 스캔 */
                                  <SplitPdfDocumentInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 분할 1] 가위 절취선 범위 지정 & 스마트 프리셋 */
                                  <SplitPdfRangeSelectorViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 분할 2] 타겟 페이지 락온 & 300 DPI 벡터 프리뷰 */
                                  <SplitPdfPageExtractViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 분할 3] 무손실 스트림 슬라이싱 & 폰트 서브셋 분리 */
                                  <SplitPdfLosslessSliceViewer />
                                ) : (
                                  /* [PDF 분할 4] 분할된 개별 PDF & ZIP 일괄 다운로드 */
                                  <SplitPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'extract-pages' || spec?.toolId === 'extract_pages' || spec?.toolId === 'extract') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 추출 0] 60페이지 기술사양서 인메모리 파싱 & 그리드 스캔 */
                                  <ExtractPagesDocumentMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 추출 1] 인터랙티브 다중 페이지 선택 & 체크마크 락온 */
                                  <ExtractPagesInteractivePickerViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 추출 2] 선택된 페이지 3D 독립 스트림 분리 & 300 DPI 벡터 프리뷰 */
                                  <ExtractPagesStreamIsolateViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 추출 3] 불필요 페이지 객체 제거 & 폰트 서브셋 경량화 */
                                  <ExtractPagesFontDedupeViewer />
                                ) : (
                                  /* [PDF 추출 4] 추출된 맞춤형 새 PDF 사출 & 원클릭 다운로드 */
                                  <ExtractPagesInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'remove-pages' || spec?.toolId === 'remove_pages' || spec?.toolId === 'remove') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 삭제 0] 원본 문서 페이지 스캔 & 빈 백지 자동 감지 */
                                  <RemovePagesDocumentScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 삭제 1] 파쇄기 애니메이션 & 삭제 대상 페이지 원클릭 토글 */
                                  <RemovePagesInteractiveShredViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 삭제 2] 남은 유효 페이지 순서 자동 재결속 & 연속성 복구 */
                                  <RemovePagesPageRechainViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 삭제 3] 삭제된 페이지 완전 바이너리 소거 & 고스트 데이터 영구 퍼지 */
                                  <RemovePagesPurgeCompressViewer />
                                ) : (
                                  /* [PDF 삭제 4] 정제된 클린 PDF 즉시 사출 & 다운로드 */
                                  <RemovePagesInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'organize-pdf' || spec?.toolId === 'organize_pdf' || spec?.toolId === 'organize') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 재배열 0] 뒤섞인 다중 페이지 문서 샌드박스 인덱싱 */
                                  <OrganizePdfDocumentMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 재배열 1] 시각적 드래그 앤 드롭 재정렬 & 스왑 애니메이션 */
                                  <OrganizePdfInteractiveSortViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 재배열 2] 가로/세로 삐딱한 페이지 90° 원클릭 보정 락온 */
                                  <OrganizePdfPageRotateViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 재배열 3] 재배열된 순서 기반 목차 및 북마크 자동 오프셋 재계산 */
                                  <OrganizePdfTocReindexViewer />
                                ) : (
                                  /* [PDF 재배열 4] 정순 재배열 완결 단일 A4 PDF 즉시 사출 */
                                  <OrganizePdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdf-to-image' || spec?.toolId === 'pdf_to_image' || spec?.toolId === 'pdf-to-img' || spec?.toolId === 'pdf-to-jpg' || spec?.toolId === 'pdf-to-png') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 이미지화 0] PDF.js 래스터 엔진 초기화 & 벡터 페이지 해상도 분석 */
                                  <PdfToImagePageScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 이미지화 1] PNG 무손실 / JPG 95% 웹 최적화 포맷 & 300 DPI 설정 */
                                  <PdfToImageFormatSelectViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 이미지화 2] GPU 하드웨어 가속 2D Canvas 래스터 베이킹 뷰어 */
                                  <PdfToImageCanvasRenderViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 이미지화 3] 다중 낱장 이미지 일괄 패키징 & ZIP 아카이브 압축 */
                                  <PdfToImageZipPackageViewer />
                                ) : (
                                  /* [PDF 이미지화 4] 낱장 개별 다운로드 및 ZIP 원클릭 일괄 사출 */
                                  <PdfToImageInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'rotate-pdf' || spec?.toolId === 'rotate_pdf' || spec?.toolId === 'rotate') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 회전 0] 문서 페이지 각도 스캐너 & 비정상 회전 감지 */
                                  <RotatePdfScanOrientationViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 회전 1] 90°/180°/270° 회전 컨트롤러 & 시각적 자이로 회전 */
                                  <RotatePdfAngleControlViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 회전 2] MediaBox / CropBox 지오메트리 좌표계 무손실 정렬 */
                                  <RotatePdfBoxAlignmentViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 회전 3] 재인코딩 없는 순수 메타데이터 회전 플래그 주입 */
                                  <RotatePdfLosslessTransformViewer />
                                ) : (
                                  /* [PDF 회전 4] 정방향 수평 보정 완결 PDF 즉시 사출 & 다운로드 */
                                  <RotatePdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'watermark-pdf' || spec?.toolId === 'watermark_pdf' || spec?.toolId === 'watermark') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 워터마크 0] 원본 문서 샌드박스 마운트 & 텍스트/이미지 레이어 분리 */
                                  <WatermarkPdfDocumentMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 워터마크 1] 45° 사선 타일링 / 투명도 / 서체 / 컬러 실시간 조절 */
                                  <WatermarkPdfStyleConfigViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 워터마크 2] 본문 가독성 보존 알파 블렌딩 & 벡터 오버레이 뷰어 */
                                  <WatermarkPdfAlphaBlendViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 워터마크 3] 무손실 PDF Form XObject 벡터 레이어 영구 각인 */
                                  <WatermarkPdfStreamEmbedViewer />
                                ) : (
                                  /* [PDF 워터마크 4] 보안 각인 완결 보호 문서 즉시 사출 */
                                  <WatermarkPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdf-page-numbers' || spec?.toolId === 'pdf_page_numbers' || spec?.toolId === 'page-numbers' || spec?.toolId === 'page_numbers') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 넘버링 0] 문서 페이지 레이아웃 스캔 & 여백(Margin) 여유도 계측 */
                                  <PdfPageNumbersInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 넘버링 1] 6대 번호 표기 포맷 & 위치 9방위 선택 */
                                  <PdfPageNumbersFormatPickerViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 넘버링 2] 300 DPI 헬베티카 벡터 폰트 각인 프리뷰 */
                                  <PdfPageNumbersTypoRenderViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 넘버링 3] 기존 본문 손상 0% 순수 상위 어노테이션 레이어 병합 */
                                  <PdfPageNumbersLosslessOverlayViewer />
                                ) : (
                                  /* [PDF 넘버링 4] 페이지 번호 인덱싱 완결 문서 즉시 사출 */
                                  <PdfPageNumbersInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'flatten-pdf' || spec?.toolId === 'flatten_pdf' || spec?.toolId === 'flatten') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 평탄화 0] 대화형 AcroForm 필드 및 서명 위젯 구조 스캐너 */
                                  <FlattenPdfFormDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 평탄화 1] 편집 가능 폼 레이어 vs 배경 벡터 레이어 비교 분석 */
                                  <FlattenPdfInteractiveLayersViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 평탄화 2] 300 DPI 벡터 서체/그래픽 비가역 베이크 엔진 */
                                  <FlattenPdfVectorBakeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 평탄화 3] /AcroForm 및 /Annots 딕셔너리 바이너리 영구 제거 */
                                  <FlattenPdfFieldPurgeViewer />
                                ) : (
                                  /* [PDF 평탄화 4] 법원/관공서 제출용 단일 레이어 평탄화 PDF 즉시 사출 */
                                  <FlattenPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'redact-pdf' || spec?.toolId === 'redact_pdf' || spec?.toolId === 'redact') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 블랙아웃 0] 민감 개인정보/금융 데이터 정규식 패턴 자동 스캐너 */
                                  <RedactPdfPatternScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 블랙아웃 1] 인터랙티브 블랙아웃 마스킹 드래그 박스 지정 및 프리뷰 */
                                  <RedactPdfInteractiveBoxViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 블랙아웃 2] 하부 실제 텍스트 글리프 바이너리 스트림 100% 영구 파괴 증명 */
                                  <RedactPdfUnderlyingPurgeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 블랙아웃 3] 이전 수정 히스토리 및 주석/메타데이터 포렌식 세척 */
                                  <RedactPdfMetadataCleanViewer />
                                ) : (
                                  /* [PDF 블랙아웃 4] GDPR/개인정보보호법 완벽 준수 무결점 비식별화 PDF 즉시 사출 */
                                  <RedactPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'sign-pdf' || spec?.toolId === 'sign_pdf' || spec?.toolId === 'sign') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 전자서명 0] 표준 계약서 서명 앵커 슬롯 자동 감지 및 캔버스 마운트 */
                                  <SignPdfCanvasMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 전자서명 1] 300 DPI 붉은 인감 도장 및 부드러운 베지에 자필 서명 벡터 생성 */
                                  <SignPdfStampVectorGenViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 전자서명 2] SHA-256 전자서명 해시 결속 및 공인 타임스탬프(TSA) 각인 */
                                  <SignPdfHashSealViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 전자서명 3] 원본 본문 손상 0% /ByteRange 무결성 보존 및 증분 저장 */
                                  <SignPdfIncrementalEmbedViewer />
                                ) : (
                                  /* [PDF 전자서명 4] 법적 효력 보증 전자서명 날인 완결 PDF 즉시 사출 */
                                  <SignPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'compare-pdf' || spec?.toolId === 'compare_pdf' || spec?.toolId === 'compare') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 텍스트 비교 0] 원본(v1.0) 및 개정본(v2.0) 듀얼 문서 동시 마운트 */
                                  <ComparePdfDualMountViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 텍스트 비교 1] 실시간 컬러 Diff 대조 (삭제/추가/수정 하이라이트) */
                                  <ComparePdfDiffMatrixViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 텍스트 비교 2] 좌/우 듀얼 뷰포트 실시간 동기화 스크롤 & 지오메트리 락 */
                                  <ComparePdfSplitSynchronizerViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 텍스트 비교 3] 조항별 변경 이력 감사 리포트 (Audit Diff Report) 자동 생성 */
                                  <ComparePdfChangeSummaryViewer />
                                ) : (
                                  /* [PDF 텍스트 비교 4] 차이점 하이라이트 각인 비교 검토 보고서 PDF 즉시 사출 */
                                  <ComparePdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'protect-pdf' || spec?.toolId === 'protect_pdf' || spec?.toolId === 'protect') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 보안암호 0] 무방비 노출 원본 PDF 보안 격리 마운트 및 보안 취약점 진단 */
                                  <ProtectPdfMountInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 보안암호 1] 군사급 256-bit AES 알고리즘 및 듀얼 비밀번호 설정 */
                                  <ProtectPdfCipherConfigViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 보안암호 2] 접근 권한 세부 제어 (인쇄/복사/수정 차단 매트릭스) */
                                  <ProtectPdfPermissionGateViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 보안암호 3] /Encrypt 표준 딕셔너리 바이너리 인코딩 및 스트림 암호화 검증 */
                                  <ProtectPdfCryptoStreamViewer />
                                ) : (
                                  /* [PDF 보안암호 4] 256-bit AES 암호화 및 권한 잠금 완결 PDF 즉시 사출 */
                                  <ProtectPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'unlock-pdf' || spec?.toolId === 'unlock_pdf' || spec?.toolId === 'unlock') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 잠금해제 0] 암호화된 PDF 파일 보안 격리 마운트 및 /Encrypt 딕셔너리 감지 */
                                  <UnlockPdfChallengeScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 잠금해제 1] 사용자 암호 입력 및 로컬 보안 격리 즉시 검증 (원본 비보관 처리) */
                                  <UnlockPdfKeyAuthViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 잠금해제 2] /Encrypt 딕셔너리 및 보안 핸들러 스트립(Strip), 모든 제약 해제 */
                                  <UnlockPdfStripSecurityViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 잠금해제 3] 원본 텍스트/이미지 스트림 무손실 복원 및 무결성 검증 */
                                  <UnlockPdfLosslessStreamViewer />
                                ) : (
                                  /* [PDF 잠금해제 4] 암호 및 권한 제한이 영구 해제된 클린 PDF 즉시 사출 */
                                  <UnlockPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'compress-pdf' || spec?.toolId === 'compress_pdf' || spec?.toolId === 'compress') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 용량압축 0] 대용량 PDF 보안 격리 마운트 및 비대한 이미지/폰트 바이트 분석 */
                                  <CompressPdfBloatScanViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 용량압축 1] 3대 압축 프리셋 선택 및 화질/용량 최적 밸런스 설정 */
                                  <CompressPdfQualitySliderViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 용량압축 2] 고해상도 이미지 리샘플링 & 텍스트 벡터 글리프 100% 무손실 보존 */
                                  <CompressPdfDpiDownsampleViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 용량압축 3] FlateDecode 재압축 및 미사용 고스트 객체 영구 제거 */
                                  <CompressPdfFlateOptimizeViewer />
                                ) : (
                                  /* [PDF 용량압축 4] 48.6 MB ➔ 4.2 MB (-91.3%) 초경량 무손실 압축 완결 PDF 즉시 사출 */
                                  <CompressPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'repair-pdf' || spec?.toolId === 'repair_pdf' || spec?.toolId === 'repair') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 파일복구 0] 열리지 않는 손상된 PDF 파일 바이트 스캔 및 손상 노드 감지 */
                                  <RepairPdfCorruptInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 파일복구 1] 바이트 오프셋 전수 조사 및 크로스 레퍼런스(xref) 테이블 가상 재구축 */
                                  <RepairPdfXrefRebuildViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 파일복구 2] 손상된 /Contents 압축 스트림(Deflate) 및 유실 블록 보정 */
                                  <RepairPdfStreamHealViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 파일복구 3] 누락된 trailer 및 /Root 카탈로그 딕셔너리 재연결 & 파일 구조 정상화 */
                                  <RepairPdfTrailerFixViewer />
                                ) : (
                                  /* [PDF 파일복구 4] 100% 복구 완료된 정상 A4 PDF 즉시 사출 */
                                  <RepairPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'linearize-pdf' || spec?.toolId === 'linearize_pdf' || spec?.toolId === 'linearize') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 웹선형화 0] 일반 비선형화 대용량 PDF 구조 분석 및 웹 스트리밍 지연 감지 */
                                  <LinearizePdfStreamInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 웹선형화 1] 힌트 테이블(Primary Hint Table) 생성 및 첫 페이지 객체 선두 재배치 */
                                  <LinearizePdfPrimaryHintTableViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 웹선형화 2] HTTP Range Requests (206 Partial Content) 바이트 레인지 스트리밍 가속 */
                                  <LinearizePdfByteRangeServeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 웹선형화 3] Fast Web View 표준 플래그(/Linearized 1.0) 주입 및 스트리밍 바이트 재정렬 */
                                  <LinearizePdfFastWebViewViewer />
                                ) : (
                                  /* [PDF 웹선형화 4] 웹 스트리밍 초고속 선형화 완결 PDF 즉시 사출 */
                                  <LinearizePdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'grayscale-pdf' || spec?.toolId === 'grayscale_pdf' || spec?.toolId === 'grayscale') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 흑백변환 0] 컬러 PDF 문서 보안 격리 마운트 및 CMYK/RGB 4색 객체 스캔 */
                                  <GrayscalePdfColorDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 흑백변환 1] ITU-R BT.709 표준 휘도 공식 기반 K-100% 모노크롬 톤 맵핑 */
                                  <GrayscalePdfLuminanceCurveViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 흑백변환 2] DeviceCMYK ➔ DeviceGray 단일 채널 변환 시각화 */
                                  <GrayscalePdfSeparationViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 흑백변환 3] 인쇄 토너 소모량 80% 절감 및 문서 용량 -42% 경량화 */
                                  <GrayscalePdfTonerSavingViewer />
                                ) : (
                                  /* [PDF 흑백변환 4] 인쇄 최적화 K-100% 모노크롬 PDF 즉시 사출 */
                                  <GrayscalePdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdfa-convert' || spec?.toolId === 'pdfa_convert' || spec?.toolId === 'pdfa') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF/A 변환 0] 일반 PDF 문서 보안 격리 마운트 및 ISO 19005-1 규격 위반 요소 감사 */
                                  <PdfaComplianceAuditViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF/A 변환 1] 미임베디드 서체 100% 임베딩 및 ToUnicode CMap 맵핑 */
                                  <PdfaFontEmbedMatrixViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF/A 변환 2] 장치 독립적 sRGB / Fogra39 ICC Output Intent 컬러 각인 */
                                  <PdfaColorProfileSealViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF/A 변환 3] ISO 19005-1 필수 XMP 메타데이터 스키마 및 검증 플래그 주입 */
                                  <PdfaXmpMetadataViewer />
                                ) : (
                                  /* [PDF/A 변환 4] 공공기관/법원 영구 보관용 ISO 19005-1 공인 PDF/A-1b 문서 즉시 사출 */
                                  <PdfaInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'crop-pdf' || spec?.toolId === 'crop_pdf' || spec?.toolId === 'crop') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 여백자르기 0] 불필요한 스캔 여백 및 낭비 영역 보안 격리 스캔 */
                                  <CropPdfMarginInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 여백자르기 1] 인터랙티브 크롭 기즈모 및 오토 크롭(Auto-Crop) 맞춤 */
                                  <CropPdfBoxGizmoViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 여백자르기 2] 원본 래스터 손상 0% /CropBox 지오메트리 뷰포트 무손실 트리밍 */
                                  <CropPdfCropBoxApplyViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 여백자르기 3] 태블릿/이북 리더 가독 면적 +38% 확대 및 한 화면 꽉 찬 뷰 */
                                  <CropPdfZoomOptimizeViewer />
                                ) : (
                                  /* [PDF 여백자르기 4] 여백 완전 정리 완결 깔끔한 단일 A4 PDF 즉시 사출 */
                                  <CropPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'nup-pdf' || spec?.toolId === 'nup_pdf' || spec?.toolId === 'nup') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 모아찍기 0] 대량 슬라이드 문서 보안 격리 마운트 및 낱장 인쇄 시 용지 낭비 분석 */
                                  <NupPdfSlideInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 모아찍기 1] N-up 레이아웃 그리드 선택 (2-up, 4-up, 9-up, 16-up) */
                                  <NupPdfGridSelectorViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 모아찍기 2] PDF Form XObject 기반 아핀 변환 행렬(Affine Transform) 무손실 타일링 */
                                  <NupPdfMatrixTransformViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 모아찍기 3] 48장 ➔ 12장 종이 75% 절감 및 인쇄 비용 다이어트 */
                                  <NupPdfPaperSavingViewer />
                                ) : (
                                  /* [PDF 모아찍기 4] 완벽 타일링된 4-in-1 모아찍기 인쇄용 PDF 즉시 사출 */
                                  <NupPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'booklet-pdf' || spec?.toolId === 'booklet_pdf' || spec?.toolId === 'booklet') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 소책자 0] 순차 페이지 원고 보안 격리 마운트 및 소책자 중철 배장 분석 */
                                  <BookletPdfSequentialInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 소책자 1] 마주보는 스프레드 배장(Imposition) 매핑 [16p+1p, 2p+15p...] */
                                  <BookletPdfSpreadImpositionViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 소책자 2] 중앙 접지선(Spine Crease) 및 크립(Creep) 여백 보정 */
                                  <BookletPdfFoldCreaseViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 소책자 3] A4 용지 1장에 4개 페이지(앞면 2p, 뒷면 2p) 단축 중철 바이트 스트림 합성 */
                                  <BookletPdfDuplexBakeViewer />
                                ) : (
                                  /* [PDF 소책자 4] 접어서 가운데 철심만 박으면 즉시 책이 되는 중철 소책자 완결 PDF 즉시 사출 */
                                  <BookletPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'ocr') ? (
                                currentRole.id === 0 ? (
                                  /* [OCR 0] 인메모리 바이레터럴 필터링 및 적응형 이진화 */
                                  <OcrBinarizeDeskewViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [OCR 1] 텍스트 라인 및 문단(Paragraph) 경계선 감지 */
                                  <OcrSegmentLayoutViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [OCR 2] Tesseract LSTM 신경망 기반 한글·영문 글자 디코딩 */
                                  <OcrNeuralDecodeViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [OCR 3] 문맥 기반 띄어쓰기 및 개행(줄바꿈) 자연스러운 정돈 */
                                  <OcrFormatPolishViewer />
                                ) : (
                                  /* [OCR 4] 추출 텍스트 원클릭 복사 및 .txt/.docx 저장 */
                                  <OcrInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'ocr-pdf' || spec?.toolId === 'ocr_pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [Searchable PDF 0] 인메모리 기울기 보정(Deskew) 및 노이즈 이진화 */
                                  <OcrPdfDeskewInspectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [Searchable PDF 1] WebAssembly Tesseract 신경망 엔진 다국어 글리프 추론 */
                                  <OcrPdfNeuralInferViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [Searchable PDF 2] 원본 스캔 이미지 위에 검색 가능한 투명 텍스트 레이어 합성 */
                                  <OcrPdfLayerSynthesisViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [Searchable PDF 3] 화면 분할 뷰에서 인식된 텍스트 실시간 검수 및 교정 */
                                  <OcrPdfDiffReviewViewer />
                                ) : (
                                  /* [Searchable PDF 4] 검색 및 복사가 완벽 지원되는 스마트 PDF 내보내기 */
                                  <OcrPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'word-to-pdf' || spec?.toolId === 'word_to_pdf' || spec?.toolId === 'docx-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [Word to PDF 0] 인메모리 XML 패키지 및 스타일 시트 파싱 */
                                  <WordToPdfXmlParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [Word to PDF 1] 글꼴 메트릭스 계산 및 시스템 대체 폰트 정합 */
                                  <WordToPdfFontTypoViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [Word to PDF 2] Skia/PDFkit 기반 서브픽셀 벡터 캔버스 인쇄 */
                                  <WordToPdfVectorRenderViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [Word to PDF 3] URL 링크 및 책갈피(Bookmark) 목차 생성 */
                                  <WordToPdfLinkAnchorViewer />
                                ) : (
                                  /* [Word to PDF 4] 인쇄용 표준 PDF 문서 즉시 다운로드 */
                                  <WordToPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdf-to-word' || spec?.toolId === 'pdf_to_word' || spec?.toolId === 'pdf-to-docx') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF to Word 0] PDF 객체 트리 분석 및 콘텐츠 분해 */
                                  <PdfToWordObjectParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF to Word 1] 네이티브 워드 표(Table) 그리드 복원 */
                                  <PdfToWordTableRebuildViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF to Word 2] 문맥 기반 단락(Paragraph) 텍스트 흐름 복원 */
                                  <PdfToWordParagraphFlowViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF to Word 3] 원본 이미지 및 인라인 그래픽 레이아웃 앵커링 */
                                  <PdfToWordImageAnchorViewer />
                                ) : (
                                  /* [PDF to Word 4] 편집 가능한 순수 MS Word (.docx) 즉시 사출 */
                                  <PdfToWordInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'excel-to-pdf' || spec?.toolId === 'excel_to_pdf' || spec?.toolId === 'xlsx-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [Excel to PDF 0] 인메모리 스프레드시트 구조 및 스타일 데이터베이스 파싱 */
                                  <ExcelToPdfSheetParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [Excel to PDF 1] 열 너비 합산 및 A4 인쇄 폭 자동 맞춤 */
                                  <ExcelToPdfFitPageScaleViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [Excel to PDF 2] 셀 테두리 선 및 회계 서식 서브픽셀 캔버스 인쇄 */
                                  <ExcelToPdfGridlineRenderViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [Excel to PDF 3] 시트 분할 및 헤더 반복 인쇄 고정 */
                                  <ExcelToPdfHeaderRepeatViewer />
                                ) : (
                                  /* [Excel to PDF 4] 열 잘림 0% A4 맞춤형 클린 벡터 PDF 즉시 사출 */
                                  <ExcelToPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdf-to-excel' || spec?.toolId === 'pdf_to_excel' || spec?.toolId === 'pdf-to-xlsx') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF to Excel 0] 표 경계선 및 교차점 좌표 감지 */
                                  <PdfToExcelBorderDetectViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF to Excel 1] 2D 바운딩 박스 기반 셀 텍스트 매핑 */
                                  <PdfToExcelTextBindViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF to Excel 2] 셀 병합(Merge Cells) 및 계층 구조 복원 */
                                  <PdfToExcelMergeRebuildViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF to Excel 3] 수치 데이터 자동 타입 캐스팅 */
                                  <PdfToExcelNumericCastViewer />
                                ) : (
                                  /* [PDF to Excel 4] =SUM 등 실시간 수식 연산 가능한 네이티브 XLSX 스프레드시트 즉시 사출 */
                                  <PdfToExcelInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'ppt-to-pdf' || spec?.toolId === 'ppt_to_pdf' || spec?.toolId === 'pptx-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [PPT to PDF 0] 슬라이드 캔버스 지오메트리 파싱 */
                                  <PptToPdfRatioParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PPT to PDF 1] 벡터 일러스트레이션 & 도형(Shape) 변환 */
                                  <PptToPdfVectorPathViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PPT to PDF 2] 글꼴(Font) 100% 임베딩 및 자간 정합 */
                                  <PptToPdfFontEmbedViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PPT to PDF 3] 슬라이드 노트 및 발표자 메타데이터 정돈 */
                                  <PptToPdfNoteCleanViewer />
                                ) : (
                                  /* [PPT to PDF 4] 슬라이드 왜곡 0% 16:9 발표 표준 벡터 PDF 즉시 사출 */
                                  <PptToPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdf-to-ppt' || spec?.toolId === 'pdf_to_ppt' || spec?.toolId === 'pdf-to-pptx') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF to PPT 0] PDF 플랫 그래픽 레이어 분리 및 오브젝트 해석 */
                                  <PdfToPptLayerSplitViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF to PPT 1] 슬라이드 텍스트 상자화(Text Frame) 및 서식 복원 */
                                  <PdfToPptTextFrameViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF to PPT 2] 벡터 도형을 파워포인트 오토셰이프로 변환 */
                                  <PdfToPptShapeVectorViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF to PPT 3] 마스터 슬라이드 테마 및 배경 서식 동기화 */
                                  <PdfToPptSlideThemeViewer />
                                ) : (
                                  /* [PDF to PPT 4] 개별 슬라이드가 분해되어 발표 수정 가능한 순수 PPTX 즉시 사출 */
                                  <PdfToPptInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'html-to-pdf' || spec?.toolId === 'html_to_pdf' || spec?.toolId === 'url-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [HTML to PDF 0] 인메모리 HTML5 시맨틱 트리 및 인라인 CSS 파싱 */
                                  <HtmlToPdfDomParseViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [HTML to PDF 1] @media print 스타일 조판 및 Flex/Grid 레이아웃 A4 분할 */
                                  <HtmlToPdfMediaPrintViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [HTML to PDF 2] 서브픽셀 벡터 인쇄 래스터화 */
                                  <HtmlToPdfVectorPrintViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [HTML to PDF 3] 웹 하이퍼링크(<a>) 및 앵커 1:1 보존 */
                                  <HtmlToPdfHyperlinkAnchorViewer />
                                ) : (
                                  /* [HTML to PDF 4] 웹 화면 그대로 A4 규격에 인쇄된 무결점 벡터 PDF 즉시 사출 */
                                  <HtmlToPdfInstantExportViewer />
                                )
                              ) : (spec?.toolId === 'pdf-to-html' || spec?.toolId === 'pdf_to_html') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF to HTML 0] 고정 PDF ➔ DOM 트리 분석 뷰어 */
                                  <PdfToHtmlViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF to HTML 1] 리플로우 반응형 유동 뷰어 */
                                  <PdfToHtmlViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF to HTML 2] CSS 및 스타일 인스펙터 뷰어 */
                                  <PdfToHtmlViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF to HTML 3] 웹 접근성(a11y) 및 SEO 메타 검증기 */
                                  <PdfToHtmlViewer3 />
                                ) : (
                                  /* [PDF to HTML 4] 최종 사출 및 원클릭 다운로드 뷰어 */
                                  <PdfToHtmlViewer4 />
                                )
                              ) : (spec?.toolId === 'txt-to-pdf' || spec?.toolId === 'txt_to_pdf' || spec?.toolId === 'text-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [TXT to PDF 0] 원본 텍스트 인코딩 및 개행 정규화 */
                                  <TxtToPdfViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [TXT to PDF 1] A4 정밀 인쇄 조판 및 서체 파라미터 */
                                  <TxtToPdfViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [TXT to PDF 2] 소스코드 및 라인 넘버링 (Line Numbers) 인쇄 */
                                  <TxtToPdfViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [TXT to PDF 3] 페이지 머리글/바닥글 및 자동 쪽 번호 */
                                  <TxtToPdfViewer3 />
                                ) : (
                                  /* [TXT to PDF 4] 클린 조판 완결 A4 벡터 PDF 사출 */
                                  <TxtToPdfViewer4 />
                                )
                              ) : (spec?.toolId === 'pdf-to-text' || spec?.toolId === 'pdf_to_text' || spec?.toolId === 'pdf-to-txt') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF to Text 0] PDF 텍스트 스트림 및 폰트 디코딩 */
                                  <PdfToTextViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF to Text 1] 머리글/바닥글 노이즈 필터링 */
                                  <PdfToTextViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF to Text 2] 하드 개행 ➔ 자연스러운 문맥 단락 복원 */
                                  <PdfToTextViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF to Text 3] 테이블 데이터 정렬 (TSV) */
                                  <PdfToTextViewer3 />
                                ) : (
                                  /* [PDF to Text 4] 클린 UTF-8 순수 텍스트 파일 (.txt) 사출 */
                                  <PdfToTextViewer4 />
                                )
                              ) : (spec?.toolId === 'markdown-to-pdf' || spec?.toolId === 'markdown_to_pdf' || spec?.toolId === 'md-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [Markdown to PDF 0] GFM 마크다운 AST 파싱 및 헤딩 위계 트리 */
                                  <MarkdownToPdfViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [Markdown to PDF 1] 스위스 인터내셔널 스타일 A4 조판 렌더러 */
                                  <MarkdownToPdfViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [Markdown to PDF 2] Shiki/Prism 기반 다크 테마 신택스 하이라이팅 */
                                  <MarkdownToPdfViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [Markdown to PDF 3] GFM 확장 문법 (체크리스트, 표, 블록쿼트) */
                                  <MarkdownToPdfViewer3 />
                                ) : (
                                  /* [Markdown to PDF 4] 출판물 수준 A4 규격 마크다운 PDF 사출 */
                                  <MarkdownToPdfViewer4 />
                                )
                              ) : (spec?.toolId === 'markdown-to-docx' || spec?.toolId === 'markdown_to_docx' || spec?.toolId === 'md-to-docx') ? (
                                currentRole.id === 0 ? (
                                  /* [Markdown to Docx 0] OpenXML WordprocessingML 스키마 변환 */
                                  <MarkdownToDocxViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [Markdown to Docx 1] Word 네이티브 스타일 및 탐색 창 개요 트리 */
                                  <MarkdownToDocxViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [Markdown to Docx 2] Word 네이티브 그리드 표 및 셀 음영 복원 */
                                  <MarkdownToDocxViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [Markdown to Docx 3] 순서형/비순서형 목록 및 탭 들여쓰기 */
                                  <MarkdownToDocxViewer3 />
                                ) : (
                                  /* [Markdown to Docx 4] 재편집 가능한 순수 MS Word (.docx) 사출 */
                                  <MarkdownToDocxViewer4 />
                                )
                              ) : (spec?.toolId === 'markdown-to-html' || spec?.toolId === 'markdown_to_html' || spec?.toolId === 'md-to-html') ? (
                                currentRole.id === 0 ? (
                                  /* [Markdown to HTML 0] 시맨틱 HTML5 컴파일 및 XSS 새니타이징 */
                                  <MarkdownToHtmlViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [Markdown to HTML 1] 모던 웹 CSS 테마 선택 및 라이브 프리뷰 */
                                  <MarkdownToHtmlViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [Markdown to HTML 2] 신택스 강조 코드 블록 & 원클릭 복사 버튼 */
                                  <MarkdownToHtmlViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [Markdown to HTML 3] 헤딩 앵커 자동 목차 (Table of Contents) */
                                  <MarkdownToHtmlViewer3 />
                                ) : (
                                  /* [Markdown to HTML 4] 클린 HTML5 스니펫 / 웹페이지 사출 */
                                  <MarkdownToHtmlViewer4 />
                                )
                              ) : (spec?.toolId === 'epub-convert' || spec?.toolId === 'epub_convert' || spec?.toolId === 'epub-to-pdf') ? (
                                currentRole.id === 0 ? (
                                  /* [EPUB to PDF 0] EPUB OEBPS 패키지 및 Spine 파싱 */
                                  <EpubConvertViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [EPUB to PDF 1] 목차(TOC) 트리 및 챕터별 페이지 분할 */
                                  <EpubConvertViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [EPUB to PDF 2] 단행본 도서 출판 조판 엔진 */
                                  <EpubConvertViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [EPUB to PDF 3] 표지 및 인라인 삽화 300 DPI 최적화 */
                                  <EpubConvertViewer3 />
                                ) : (
                                  /* [EPUB to PDF 4] 단행본 출판 조판 완결 벡터 PDF 사출 */
                                  <EpubConvertViewer4 />
                                )
                              ) : (spec?.toolId === 'to-epub' || spec?.toolId === 'to_epub' || spec?.toolId === 'pdf-to-epub') ? (
                                currentRole.id === 0 ? (
                                  /* [PDF to EPUB 0] PDF 고정 레이아웃 해체 및 텍스트/이미지 추출 */
                                  <ToEpubViewer0 />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF to EPUB 1] EPUB 3.0 시맨틱 XHTML 구조화 */
                                  <ToEpubViewer1 />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF to EPUB 2] Dublin Core 도서 메타데이터 설정 */
                                  <ToEpubViewer2 />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF to EPUB 3] e-Reader 리더 디바이스 시뮬레이션 */
                                  <ToEpubViewer3 />
                                ) : (
                                  /* [PDF to EPUB 4] EpubCheck 검증 통과 표준 .epub 사출 */
                                  <ToEpubViewer4 />
                                )
                              ) : spec?.category === 'pdf' ? (
                                currentRole.id === 0 ? (
                                  /* [PDF 구간 0] 보안 격리 로컬 샌드박스 격리 마운트 */
                                  <PdfAirgapSandboxViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [PDF 구간 1] 스마트 페이지 재배열 & 바인더 스택 */
                                  <PdfPageOrganizerViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [PDF 구간 2] 300 DPI 법적 효력 공인 서명 & 붉은 인감 직인 락온 */
                                  <PdfOfficialSealViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [PDF 구간 3] 군사급 256-bit AES 암호화 & 초고속 무손실 압축/선형화 */
                                  <PdfSecureCompressViewer />
                                ) : (
                                  /* [PDF 구간 4] ISO 19005-1 (PDF/A) 공공기관 제출 표준 벡터 사출 */
                                  <PdfIsoExportViewer />
                                )
                                                            ) : (spec?.toolId === 'csv-excel' || spec?.toolId === 'excel-csv' || spec?.toolId === 'csv-to-excel') ? (
                                currentRole.id === 0 ? (
                                  <CsvExcelViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <CsvExcelViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <CsvExcelViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <CsvExcelViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <CsvExcelViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'csv-json' || spec?.toolId === 'json-csv' || spec?.toolId === 'csv-to-json' || spec?.toolId === 'json-to-csv') ? (
                                currentRole.id === 0 ? (
                                  <CsvJsonViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <CsvJsonViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <CsvJsonViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <CsvJsonViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <CsvJsonViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'json-xml' || spec?.toolId === 'xml-json') ? (
                                currentRole.id === 0 ? (
                                  <JsonXmlViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <JsonXmlViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <JsonXmlViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <JsonXmlViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <JsonXmlViewer4 toolId={spec?.toolId} />
                                )
                                                            ) : (spec?.toolId === 'xml-to-csv' || spec?.toolId === 'xml-csv') ? (
                                currentRole.id === 0 ? (
                                  <XmlToCsvViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <XmlToCsvViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <XmlToCsvViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <XmlToCsvViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <XmlToCsvViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'yaml-json' || spec?.toolId === 'json-yaml') ? (
                                currentRole.id === 0 ? (
                                  <YamlJsonViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <YamlJsonViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <YamlJsonViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <YamlJsonViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <YamlJsonViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'split-csv' || spec?.toolId === 'csv-split') ? (
                                currentRole.id === 0 ? (
                                  <SplitCsvViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <SplitCsvViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <SplitCsvViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <SplitCsvViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <SplitCsvViewer4 toolId={spec?.toolId} />
                                )
                                                            ) : (spec?.toolId === 'merge-csvs' || spec?.toolId === 'combine-csv' || spec?.toolId === 'csv-merge') ? (
                                currentRole.id === 0 ? (
                                  <MergeCsvsViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <MergeCsvsViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <MergeCsvsViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <MergeCsvsViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <MergeCsvsViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'chart-maker') ? (
                                currentRole.id === 0 ? (
                                  <ChartMakerViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <ChartMakerViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <ChartMakerViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <ChartMakerViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <ChartMakerViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'create-zip' || spec?.toolId === 'zip-files' || spec?.toolId === 'zip-create') ? (
                                currentRole.id === 0 ? (
                                  <ZipFilesViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <ZipFilesViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <ZipFilesViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <ZipFilesViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <ZipFilesViewer4 toolId={spec?.toolId} />
                                )
                              ) : (spec?.toolId === 'extract-zip' || spec?.toolId === 'unzip-files' || spec?.toolId === 'zip-extract') ? (
                                currentRole.id === 0 ? (
                                  <UnzipFilesViewer0 toolId={spec?.toolId} />
                                ) : currentRole.id === 1 ? (
                                  <UnzipFilesViewer1 toolId={spec?.toolId} />
                                ) : currentRole.id === 2 ? (
                                  <UnzipFilesViewer2 toolId={spec?.toolId} />
                                ) : currentRole.id === 3 ? (
                                  <UnzipFilesViewer3 toolId={spec?.toolId} />
                                ) : (
                                  <UnzipFilesViewer4 toolId={spec?.toolId} />
                                )
                              ) : spec?.category === 'files' ? (
                                currentRole.id === 0 ? (
                                  /* [파일 구간 0] MS Excel 스프레드시트 & CSV 양방향 변환 */
                                  <FileCsvSpreadsheetViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [파일 구간 1] JSON AST 구조화 트리 & 타입 캐스팅 */
                                  <FileJsonAstViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [파일 구간 2] 대용량 CSV 청크 분할 슬라이서 */
                                  <FileChunkSlicerViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [파일 구간 3] Deflate LZMA 초고속 압축 엔진 */
                                  <FileDeflateCompressViewer />
                                ) : (
                                  /* [파일 구간 4] AES-256 보안 격리 볼트 및 ZIP 아카이브 */
                                  <FileArchiveTreeViewer />
                                )
                              ) : (
                                currentRole.id === 0 ? (
                                  /* [구간 0] 인물·헤어 잔머리 초정밀 알파마스크 WebGPU 스캐닝 뷰어 */
                                  <WebGPUScanningMaskViewer />
                                ) : currentRole.id === 1 ? (
                                  /* [구간 1] 투명 유리 세럼병 및 제품 드롭섀도우 Before/After 비교 뷰어 */
                                  <RefractionShadowComparisonViewer />
                                ) : currentRole.id === 2 ? (
                                  /* [구간 2] 전자 서명·직인 투명화 300DPI 벡터 추출 뷰어 */
                                  <StampVectorExtractViewer />
                                ) : currentRole.id === 3 ? (
                                  /* [구간 3] 대량 배치 자동화 4스레드 병렬 큐 시뮬레이터 뷰어 */
                                  <BatchQueueSimulationViewer />
                                ) : (
                                  /* [구간 4] 엔터프라이즈 WebGPU SDK & 사내망 보안 감사 터미널 뷰어 */
                                  <WebGpuSdkTerminalViewer />
                                )
                              )}
                            </div>

                              {/* 해바라기 모듈 스타일 하단 글래스모피즘 인포 드로어 (Slide-Up Reveal) - 뷰어 컨텐츠 가림 방지 위해 hidden */}
                              <motion.div
                                initial={{ y: 24, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.12, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                className="hidden absolute inset-x-3.5 bottom-3.5 p-3 rounded-2xl bg-[#0c1017]/90 backdrop-blur-xl border border-white/20 text-white shadow-[0_12px_32px_rgba(0,0,0,0.35)] z-30 pointer-events-auto transition-all duration-300 group-hover:border-white/35 group-hover:bg-[#0c1017]/95"
                              >
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <div className="flex items-center gap-2">
                                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider border uppercase ${currentDrawer.badgeBg}`}>
                                    {currentDrawer.badge}
                                  </span>
                                  <span className="text-[13px] font-bold text-white/95 tracking-tight">
                                    {currentDrawer.title}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400/90 font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                  <span>{currentDrawer.stat}</span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between gap-3 pt-1 border-t border-white/10">
                                <p className="text-[12px] text-white/75 font-medium leading-snug line-clamp-1">
                                  {currentDrawer.desc}
                                </p>
                                <div className="shrink-0 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-semibold text-white/90 transition-colors flex items-center gap-1 cursor-default">
                                  <span>{currentDrawer.actionText}</span>
                                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-75">
                                    <path d="M5 12h14M12 5l7 7-7 7"/>
                                  </svg>
                                </div>
                              </div>
                            </motion.div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


export default HumbleopsComSection_04;
