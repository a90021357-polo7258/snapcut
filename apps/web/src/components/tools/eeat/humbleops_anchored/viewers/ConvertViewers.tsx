// ============================================================================
// 🧱 NEXUS LEGO ENGINE FROZEN BLOCK: [viewers/ConvertViewers.tsx]
// ⚠️ FROZEN LAYOUT BLOCK: VISUAL DEMO FOR convert
// Injected by: Antigravity Universal Image Multi-Format Transcoder Engine
// ============================================================================
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  RefreshCw, 
  Layers, 
  Cpu, 
  Download, 
  CheckCircle2, 
  Sliders, 
  Sparkles, 
  Printer, 
  Search, 
  FileCheck2 
} from 'lucide-react';
import { SnapCutImageMotionBackground } from './SnapCutImageMotionBackground';

const SAMPLE_PHOTO_IMG = 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80';

interface ConvertViewerProps {
  toolId?: string;
}

const getConvertConfig = (toolId?: string) => {
  switch (toolId) {
    case 'jpg-to-png':
      return {
        step1Hud: 'JPG 24-BIT RGB DETECTED · 3.2 MB',
        step1Codec: 'Codec: Baseline JPEG / DCT Blocks',
        step1Color: 'Color: sRGB · 24-bit Non-Alpha',
        step1BottomText: 'JPG 픽셀 버퍼 마운트 및 32-bit 알파 채널 승격 준비 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · ALPHA',
        step2Estimated: 'ESTIMATED: 2.1 MB (Deflate)',
        step2AlphaText: '32-BIT ALPHA RESTORATION ACTIVE',
        step3Kernel: 'Lanczos-3 (Subpixel Alpha Fit)',
        step3Sharpness: 'SHARP SERVER ENCODE',
        step3BottomText: '32-bit 투명 알파 및 서브픽셀 엣지 정돈 완료',
        step4ZoomTag: 'PNG',
        step4Edge: 'Crisp Alpha 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '3.2 MB (JPG) ➔ 2.1 MB (32-bit PNG)',
        step4Ssim: '예시: 표준 PNG 포맷 변환',
        step5FileName: 'Converted_Transparent.png (32-bit RGBA)',
        sampleImg: '/assets/showcase/sneaker_product_before.jpg',
      };
    case 'png-to-jpg':
      return {
        step1Hud: 'PNG 32-BIT RGBA DETECTED · 4.1 MB',
        step1Codec: 'Codec: W3C Portable Network Graphics',
        step1Color: 'Color: sRGB · 32-bit Transparent Alpha',
        step1BottomText: 'PNG 투명 알파 언팩 및 순백 스튜디오 백드롭 바인딩 완료',
        step2DefaultFmt: 'jpg' as const,
        step2Hud: 'JPG Q98 · STUDIO BACKDROP',
        step2Estimated: 'ESTIMATED: 580 KB (-85.8%)',
        step2AlphaText: 'PURE WHITE (#FFFFFF) BACKDROP BOUND',
        step3Kernel: 'Lanczos-3 (Backdrop Blend)',
        step3Sharpness: 'NO BLACK HALO · STUDIO QUALITY',
        step3BottomText: '순백 스튜디오 백드롭 합성 및 300DPI 인쇄 규격 정합 완료',
        step4ZoomTag: 'JPG',
        step4Edge: 'Studio Backdrop 1:1',
        step4Loss: 'Format: Alpha Supported',
        step4Savings: '4.1 MB (PNG) ➔ 580 KB (Q98 JPG)',
        step4Ssim: 'SSIM 0.995 STUDIO-GRADE BLEND',
        step5FileName: 'Studio_Backdrop.jpg (580 KB · Q98)',
        sampleImg: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80',
      };
    case 'jpg-to-webp':
      return {
        step1Hud: 'LEGACY JPG DETECTED · 4.8 MB',
        step1Codec: 'Codec: Baseline JPEG / 8x8 DCT',
        step1Color: 'Color: sRGB Standard ICC Profile',
        step1BottomText: '레거시 JPG 스트림 파싱 및 구글 VP8 인코딩 준비 완료',
        step2DefaultFmt: 'webp' as const,
        step2Hud: 'WEBP VP8 · -85% SAVINGS',
        step2Estimated: 'ESTIMATED: 680 KB (-85.8%)',
        step2AlphaText: 'GOOGLE VP8 INTRA-PREDICTION ACTIVE',
        step3Kernel: 'Lanczos-3 (Web Vitals LCP)',
        step3Sharpness: 'ULTRA FAST LCP COMPLIANT',
        step3BottomText: 'VP8 예측 부호화 압축 및 웹 코어 바이탈 LCP 최적화 완료',
        step4ZoomTag: 'WEBP',
        step4Edge: 'VP8 Sharp 1:1',
        step4Loss: 'Quality: 1~100 Adjustable',
        step4Savings: '4.8 MB (JPG) ➔ 680 KB (WebP)',
        step4Ssim: 'SSIM 0.992 PERCEPTUALLY IDENTICAL',
        step5FileName: 'Optimized_Asset.webp (680 KB · -85.8%)',
        sampleImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      };
    case 'png-to-webp':
      return {
        step1Hud: 'PNG 32-BIT RGBA DETECTED · 3.8 MB',
        step1Codec: 'Codec: W3C Portable Network Graphics',
        step1Color: 'Color: sRGB · 32-bit Transparent Alpha',
        step1BottomText: '32-bit 투명 알파 언팩 및 구글 WebP 알파 청크 바인딩 완료',
        step2DefaultFmt: 'webp' as const,
        step2Hud: 'WEBP · ALPHA SUPPORT',
        step2Estimated: 'ESTIMATED: 580 KB (-84.7%)',
        step2AlphaText: 'ALPHA CHANNEL SUPPORT',
        step3Kernel: 'Lanczos-3 (Alpha Subpixel)',
        step3Sharpness: 'ALPHA CHANNEL SUPPORT',
        step3BottomText: '투명 알파 채널 지원 및 WebP 포맷 변환 완료 (예시)',
        step4ZoomTag: 'WEBP',
        step4Edge: 'Alpha Preserved 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '3.8 MB (PNG) ➔ 580 KB (WebP)',
        step4Ssim: '예시: WebP 투명 배경 변환',
        step5FileName: 'Transparent_WebP.webp (580 KB · -84.7%)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'webp-to-jpg':
      return {
        step1Hud: 'WEBP RIFF DETECTED · 680 KB',
        step1Codec: 'Codec: Google WebP / VP8 RIFF Container',
        step1Color: 'Color: sRGB Color Space · Standard',
        step1BottomText: 'WebP VP8 비트스트림 언팩 및 순백 스튜디오 백드롭 합성 준비 완료',
        step2DefaultFmt: 'jpg' as const,
        step2Hud: 'JPG Q98 · UNIVERSAL COMPATIBLE',
        step2Estimated: 'ESTIMATED: 920 KB (Q98 Quality)',
        step2AlphaText: 'STUDIO BACKDROP (#FFFFFF) BOUND',
        step3Kernel: 'Lanczos-3 (DPI Upscale)',
        step3Sharpness: 'CRYSTAL CLEAR UNIVERSAL JPEG',
        step3BottomText: '300DPI 상업 인쇄 및 전 플랫폼 호환 Q98 인코딩 완료',
        step4ZoomTag: 'JPG',
        step4Edge: 'Universal JPEG 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '680 KB (WebP) ➔ 920 KB (Q98 JPG)',
        step4Ssim: 'SSIM 0.996 STUDIO GRADE ACCURACY',
        step5FileName: 'Universal_Asset.jpg (920 KB · Q98)',
        sampleImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      };
    case 'webp-to-png':
      return {
        step1Hud: 'WEBP RIFF DETECTED · 580 KB',
        step1Codec: 'Codec: Google WebP (Alpha)',
        step1Color: 'Color: sRGB · Transparent Alpha Chunks',
        step1BottomText: 'WebP 알파 청크 파싱 및 32-bit RGBA 부동소수점 버퍼 전개 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · FIGMA READY',
        step2Estimated: '예시: 3.8 MB (PNG 출력)',
        step2AlphaText: '32-BIT RGBA PNG OUTPUT',
        step3Kernel: 'Lanczos-3 (Deflate Packing)',
        step3Sharpness: '32-BIT ALPHA SUPPORT',
        step3BottomText: 'PNG 표준 포맷 인코딩 및 투명 배경 출력 완료 (예시)',
        step4ZoomTag: 'PNG',
        step4Edge: 'Pure 32-bit Alpha 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '예시: WebP ➔ PNG 변환',
        step4Ssim: '예시: 표준 PNG 포맷 변환',
        step5FileName: 'Restored_Layer.png (32-bit RGBA)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'jpg-to-avif':
      return {
        step1Hud: 'LEGACY JPG DETECTED · 4.8 MB',
        step1Codec: 'Codec: Baseline JPEG / DCT Blocks',
        step1Color: 'Color: sRGB / DCI-P3 · 24-bit Non-Alpha',
        step1BottomText: 'JPG 픽셀 스트림 디코딩 및 AOMedia AV1 인코더 바인딩 완료',
        step2DefaultFmt: 'avif' as const,
        step2Hud: 'AVIF AV1 · -92% SAVINGS',
        step2Estimated: '예시: 품질 1~100 조절 가능',
        step2AlphaText: '10-BIT HDR PRECISION ACTIVE',
        step3Kernel: 'Lanczos-3 (AOM AV1 Core)',
        step3Sharpness: 'AVIF QUALITY 1~100',
        step3BottomText: 'AV1 이산 코사인 변환 및 적응형 양자화 압축 완료',
        step4ZoomTag: 'AVIF',
        step4Edge: 'AV1 Super-Sharp 1:1',
        step4Loss: 'Quality: 1~100 Adjustable',
        step4Savings: '4.8 MB (JPG) ➔ 380 KB (AVIF)',
        step4Ssim: 'SSIM 0.995 PERCEPTUALLY IDENTICAL',
        step5FileName: 'Sample_Converted.avif (예시 결과)',
        sampleImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      };
    case 'png-to-avif':
      return {
        step1Hud: 'PNG 32-BIT RGBA DETECTED · 3.8 MB',
        step1Codec: 'Codec: W3C Portable Network Graphics',
        step1Color: 'Color: sRGB · 32-bit Transparent Alpha',
        step1BottomText: '32-bit 투명 알파 언팩 및 AV1 알파 평면(Auxiliary Plane) 바인딩 완료',
        step2DefaultFmt: 'avif' as const,
        step2Hud: 'AVIF AV1 · ALPHA PRESERVED',
        step2Estimated: 'ESTIMATED: 420 KB (-88.9%)',
        step2AlphaText: '10-BIT TRANSPARENT AUX PLANE BOUND',
        step3Kernel: 'Lanczos-3 (Subpixel Alpha Fit)',
        step3Sharpness: 'ALPHA CHANNEL SUPPORT',
        step3BottomText: 'AV1 보조 알파 플레인 인코딩 및 -89% 초경량 다이어트 완료',
        step4ZoomTag: 'AVIF',
        step4Edge: 'Alpha Preserved 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '3.8 MB (PNG) ➔ 420 KB (AVIF)',
        step4Ssim: '예시: 투명 배경 유지 변환',
        step5FileName: 'Transparent_Asset.avif (420 KB · -88.9%)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'webp-to-avif':
      return {
        step1Hud: 'WEBP RIFF DETECTED · 680 KB',
        step1Codec: 'Codec: Google WebP / VP8 RIFF Stream',
        step1Color: 'Color: sRGB Standard ICC Profile',
        step1BottomText: '1세대 WebP 언패킹 및 2세대 AV1 트랜스코딩 엔진 준비 완료',
        step2DefaultFmt: 'avif' as const,
        step2Hud: 'AVIF AV1 · -44% EXTRA SAVED',
        step2Estimated: 'ESTIMATED: 380 KB (-44.1%)',
        step2AlphaText: 'NEXT-GEN AV1 TRANSCODING ACTIVE',
        step3Kernel: 'Lanczos-3 (AOM Recode)',
        step3Sharpness: '10-BIT HDR DEPTH EXPANDED',
        step3BottomText: '차세대 AV1 매크로블록 재압축 및 광색역 10-bit 최적화 완료',
        step4ZoomTag: 'AVIF',
        step4Edge: 'AV1 Crisp 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '680 KB (WebP) ➔ 380 KB (AVIF)',
        step4Ssim: 'SSIM 0.996 STUDIO GRADE ACCURACY',
        step5FileName: 'Transcoded_Modern.avif (380 KB · -44.1%)',
        sampleImg: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      };
    case 'heic-to-jpg':
      return {
        step1Hud: 'APPLE HEIC DETECTED · 3.2 MB',
        step1Codec: 'Codec: Apple HEIF / H.265 HEVC Intra',
        step1Color: 'Color: Apple Display P3 · EXIF Orientation Active',
        step1BottomText: '서버 HEIC 디코딩 및 표준 JPG 변환 준비 완료',
        step2DefaultFmt: 'jpg' as const,
        step2Hud: 'JPG QUALITY 1~100 (DEFAULT 85)',
        step2Estimated: 'ESTIMATED: 1.1 MB (Q98 Quality)',
        step2AlphaText: 'EXIF ROTATION & sRGB CALIBRATED',
        step3Kernel: 'Lanczos-3 (Color Calibrated)',
        step3Sharpness: 'CRYSTAL CLEAR UNIVERSAL JPEG',
        step3BottomText: 'EXIF 자동 회전 보정 및 300DPI 상업 인쇄 표준 정합 완료',
        step4ZoomTag: 'JPG',
        step4Edge: 'Universal JPEG 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '3.2 MB (HEIC) ➔ 1.1 MB (Q98 JPG)',
        step4Ssim: 'SSIM 0.996 STUDIO GRADE ACCURACY',
        step5FileName: 'Converted_Universal.jpg (1.1 MB · Q98)',
        sampleImg: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80',
      };
    case 'heic-to-png':
      return {
        step1Hud: 'APPLE HEIC DETECTED · 3.2 MB',
        step1Codec: 'Codec: Apple HEIF / H.265 + Alpha Mask',
        step1Color: 'Color: Display P3 · 32-bit Transparent Depth',
        step1BottomText: '아이폰 심도/알파 채널 파싱 및 32-bit RGBA 부동소수점 버퍼 전개 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · FIGMA READY',
        step2Estimated: '예시: 3.8 MB (PNG 출력)',
        step2AlphaText: '32-BIT RGBA PNG OUTPUT',
        step3Kernel: 'Lanczos-3 (Deflate Packing)',
        step3Sharpness: '32-BIT ALPHA SUPPORT',
        step3BottomText: 'PNG 표준 포맷 인코딩 및 투명 배경 출력 완료 (예시)',
        step4ZoomTag: 'PNG',
        step4Edge: 'Pure 32-bit Alpha 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '예시: HEIC ➔ PNG 변환',
        step4Ssim: '예시: 표준 PNG 포맷 변환',
        step5FileName: 'Restored_Layer.png (32-bit RGBA)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'heic-to-avif':
      return {
        step1Hud: 'APPLE HEIC DETECTED · 3.2 MB',
        step1Codec: 'Codec: Apple HEIF / H.265 Intra Frame',
        step1Color: 'Color: Apple Display P3 Wide Gamut',
        step1BottomText: '폐쇄형 HEIC 언팩 및 W3C 오픈 웹 표준 차세대 AVIF 인코더 결속 완료',
        step2DefaultFmt: 'avif' as const,
        step2Hud: 'AVIF AV1 · -91% SAVINGS',
        step2Estimated: 'ESTIMATED: 290 KB (-90.9%)',
        step2AlphaText: '10-BIT HDR COLOR PRESERVED',
        step3Kernel: 'Lanczos-3 (AOM AV1 Core)',
        step3Sharpness: 'AVIF QUALITY 1~100',
        step3BottomText: 'AV1 차세대 슈퍼블록 압축 및 오픈 웹 표준 10-bit HDR 최적화 완료',
        step4ZoomTag: 'AVIF',
        step4Edge: 'AV1 Super-Sharp 1:1',
        step4Loss: 'Quality: 1~100 Adjustable',
        step4Savings: '3.2 MB (HEIC) ➔ 290 KB (AVIF)',
        step4Ssim: 'SSIM 0.995 PERCEPTUALLY IDENTICAL',
        step5FileName: 'OpenStandard.avif (290 KB · -90.9%)',
        sampleImg: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80',
      };
    case 'jpg-to-tiff':
      return {
        step1Hud: 'JPG 24-BIT DETECTED · 3.2 MB',
        step1Codec: 'Codec: Baseline JPEG / DCT Blocks',
        step1Color: 'Color: sRGB / DCI-P3 · 72 DPI Web Resolution',
        step1BottomText: 'JPG 픽셀 스트림 디코딩 및 300DPI 오프셋 인쇄 TIFF 패키징 준비 완료',
        step2DefaultFmt: 'tiff' as const,
        step2Hud: 'TIFF LZW · 300 DPI OFFSET',
        step2Estimated: '예시: 14.8 MB (TIFF 출력)',
        step2AlphaText: 'OFFSET PRINT 300 DPI BOUND',
        step3Kernel: 'Lanczos-3 (300 DPI Resample)',
        step3Sharpness: 'CRYSTAL CLEAR OFFSET SHARP',
        step3BottomText: 'TIFF 포맷 인코딩 및 서버 변환 완료 (예시)',
        step4ZoomTag: 'TIFF',
        step4Edge: 'Offset Print 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '3.2 MB (JPG) ➔ 14.8 MB (Print TIFF)',
        step4Ssim: '예시: TIFF 표준 포맷 변환',
        step5FileName: 'Offset_Print_Ready.tiff (300 DPI · LZW)',
        sampleImg: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
      };
    case 'png-to-tiff':
      return {
        step1Hud: 'PNG 32-BIT RGBA DETECTED · 3.8 MB',
        step1Codec: 'Codec: W3C Portable Network Graphics',
        step1Color: 'Color: sRGB · 32-bit Transparent Alpha',
        step1BottomText: '32-bit 투명 알파 언팩 및 실크스크린/레이어 인쇄용 TIFF 결속 완료',
        step2DefaultFmt: 'tiff' as const,
        step2Hud: 'TIFF 32-BIT · ALPHA OFFSET',
        step2Estimated: '예시: 16.2 MB (TIFF 출력)',
        step2AlphaText: '32-BIT ALPHA CHANNEL RETAINED',
        step3Kernel: 'Lanczos-3 (Alpha Subpixel)',
        step3Sharpness: 'TIFF SERVER ENCODE',
        step3BottomText: '투명 알파 지원 TIFF 포맷 변환 완료 (예시)',
        step4ZoomTag: 'TIFF',
        step4Edge: 'Pure Alpha Print 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '3.8 MB (PNG) ➔ 16.2 MB (Alpha TIFF)',
        step4Ssim: '예시: 투명 채널 지원 변환',
        step5FileName: 'Layer_Print_Ready.tiff (32-bit · LZW)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'tiff-to-jpg':
      return {
        step1Hud: 'PRINT TIFF DETECTED · 16.8 MB',
        step1Codec: 'Codec: Tagged Image File Format / LZW',
        step1Color: 'Color: Adobe RGB / CMYK · 300 DPI',
        step1BottomText: '대용량 인쇄용 TIFF 언팩 및 초고화질 Q98 웹 표준 JPG 변환 준비 완료',
        step2DefaultFmt: 'jpg' as const,
        step2Hud: 'JPG Q98 · -91% SAVINGS',
        step2Estimated: 'ESTIMATED: 1.4 MB (-91.6%)',
        step2AlphaText: 'STANDARD sRGB D65 CONVERTED',
        step3Kernel: 'Lanczos-3 (Web Downscale)',
        step3Sharpness: 'QUALITY 1~100 ENCODE',
        step3BottomText: 'sRGB 색역 정합 및 8x8 DCT 양자화 Q98 인코딩 완료',
        step4ZoomTag: 'JPG',
        step4Edge: 'Web JPG Sharp 1:1',
        step4Loss: 'Quality: 1~100 Adjustable',
        step4Savings: '16.8 MB (TIFF) ➔ 1.4 MB (Q98 JPG)',
        step4Ssim: 'SSIM 0.996 PERCEPTUALLY IDENTICAL',
        step5FileName: 'Converted_Web.jpg (1.4 MB · -91.6%)',
        sampleImg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      };
    case 'tiff-to-png':
      return {
        step1Hud: 'PRINT TIFF DETECTED · 16.2 MB',
        step1Codec: 'Codec: Tagged Image File Format / LZW 32-bit',
        step1Color: 'Color: Adobe RGB · Transparent Alpha Mask',
        step1BottomText: '인쇄용 대용량 TIFF 파싱 및 32-bit RGBA 부동소수점 버퍼 전개 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · FIGMA READY',
        step2Estimated: '예시: 3.8 MB (PNG 출력)',
        step2AlphaText: '32-BIT RGBA PNG OUTPUT',
        step3Kernel: 'Lanczos-3 (Deflate Packing)',
        step3Sharpness: '32-BIT ALPHA SUPPORT',
        step3BottomText: 'PNG 표준 포맷 인코딩 및 투명 배경 출력 완료 (예시)',
        step4ZoomTag: 'PNG',
        step4Edge: 'Pure 32-bit Alpha 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '예시: TIFF ➔ PNG 변환',
        step4Ssim: '예시: 표준 PNG 포맷 변환',
        step5FileName: 'Design_Ready.png (32-bit RGBA)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'psd-to-jpg':
      return {
        step1Hud: 'PHOTOSHOP PSD DETECTED · 48.5 MB',
        step1Codec: 'Codec: Adobe Photoshop Document / RLE Layers',
        step1Color: 'Color: Adobe RGB 1998 · 16-bit Depth',
        step1BottomText: '별도 프로그램 없이 PSD 레이어 합성 및 고화질 JPG 변환 준비 완료',
        step2DefaultFmt: 'jpg' as const,
        step2Hud: 'JPG Q98 · INSTALL-FREE',
        step2Estimated: 'ESTIMATED: 1.6 MB (-96.7%)',
        step2AlphaText: 'ALL LAYERS FLATTENED & sRGB CALIBRATED',
        step3Kernel: 'Lanczos-3 (Studio Downscale)',
        step3Sharpness: 'CRYSTAL CLEAR UNIVERSAL JPEG',
        step3BottomText: '레이어 블렌딩 합성 및 8x8 DCT 양자화 Q98 인코딩 완료',
        step4ZoomTag: 'JPG',
        step4Edge: 'PSD Layer Preserved',
        step4Loss: 'Format: Standard Output',
        step4Savings: '48.5 MB (PSD) ➔ 1.6 MB (Q98 JPG)',
        step4Ssim: 'SSIM 0.997 STUDIO GRADE ACCURACY',
        step5FileName: 'Flattened_Preview.jpg (1.6 MB · Q98)',
        sampleImg: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
      };
    case 'psd-to-png':
      return {
        step1Hud: 'PHOTOSHOP PSD DETECTED · 52.1 MB',
        step1Codec: 'Codec: Adobe Photoshop Document / Multi-Layer RLE',
        step1Color: 'Color: sRGB / P3 · 32-bit Transparent Layers',
        step1BottomText: 'PSD 레이어 투명 알파 마스크 파싱 및 32-bit RGBA 선형 버퍼 전개 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · FIGMA READY',
        step2Estimated: '예시: 4.2 MB (PNG 출력)',
        step2AlphaText: 'ALPHA TRANSPARENCY SUPPORT',
        step3Kernel: 'Lanczos-3 (Subpixel Alpha Fit)',
        step3Sharpness: 'SHARP SERVER ENCODE',
        step3BottomText: '투명 배경 지원 PNG 포맷 변환 완료 (예시)',
        step4ZoomTag: 'PNG',
        step4Edge: 'Pure 32-bit Alpha 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '예시: PSD ➔ PNG 변환',
        step4Ssim: '예시: 투명 채널 지원 변환',
        step5FileName: 'Extracted_Layer.png (32-bit RGBA)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'raw-to-jpg':
      return {
        step1Hud: 'CAMERA RAW (.CR2/.NEF/.ARW) · 42.4 MB',
        step1Codec: 'Codec: 14-bit Uncompressed Sensor Raw / Bayer Pattern',
        step1Color: 'Color: Wide Dynamic Range · Linear RAW Buffer',
        step1BottomText: '디지털 카메라 RAW 바이엘 센서 데이터 언팩 및 디모자이킹 준비 완료',
        step2DefaultFmt: 'jpg' as const,
        step2Hud: 'JPG Q98 · -95.7% SLIMMED',
        step2Estimated: 'ESTIMATED: 1.8 MB (-95.7%)',
        step2AlphaText: 'sRGB D65 TONE-MAPPED & 8x8 DCT ENCODED',
        step3Kernel: 'Lanczos-3 (AHD Demosaic)',
        step3Sharpness: '14-BIT DYNAMIC RANGE TONE-MAPPED',
        step3BottomText: 'AHD 디모자이킹 및 sRGB 감마 톤매핑 Q98 웹 표준 JPG 사출 완료',
        step4ZoomTag: 'JPG',
        step4Edge: 'Camera Raw Clarity 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '42.4 MB (RAW) ➔ 1.8 MB (Q98 JPG)',
        step4Ssim: 'SSIM 0.996 STUDIO GRADE ACCURACY',
        step5FileName: 'Developed_Photo.jpg (1.8 MB · Q98)',
        sampleImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
      };
    case 'raw-to-png':
      return {
        step1Hud: 'CAMERA RAW (.CR2/.NEF/.ARW) · 45.2 MB',
        step1Codec: 'Codec: 14-bit Uncompressed Sensor Raw / Bayer Pattern',
        step1Color: 'Color: Wide Dynamic Range · 16-bit Linear Channel',
        step1BottomText: '서버 RAW 이미지 디코딩 및 포맷 변환 준비 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · STANDARD',
        step2Estimated: '예시: 5.4 MB (PNG 출력)',
        step2AlphaText: 'SERVER RAW DECODE OUTPUT',
        step3Kernel: 'Lanczos-3 (Pure Demosaic)',
        step3Sharpness: 'SERVER RAW DECODE',
        step3BottomText: '서버 디코딩 후 표준 포맷 패키징 완료 (예시)',
        step4ZoomTag: 'PNG',
        step4Edge: 'Pure Sensor Detail 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '예시: RAW ➔ PNG 변환',
        step4Ssim: '예시: 표준 PNG 포맷 변환',
        step5FileName: 'Sensor_Lossless.png (32-bit RGBA)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    case 'ico-to-png':
      return {
        step1Hud: 'WINDOWS ICO DETECTED · 320 KB',
        step1Codec: 'Codec: Microsoft Windows Icon / Multi-Layer BMP/PNG',
        step1Color: 'Color: 32-bit RGBA Transparent Alpha · Multi-Resolution',
        step1BottomText: 'ICO 다중 해상도(16/32/48/256px) 디렉토리 파싱 및 32-bit 알파 마운트 완료',
        step2DefaultFmt: 'png' as const,
        step2Hud: 'PNG 32-BIT · HIGH-RES UNPACK',
        step2Estimated: 'ESTIMATED: 180 KB (256x256 Full HD)',
        step2AlphaText: 'TRANSPARENT ALPHA SUPPORT',
        step3Kernel: 'Lanczos-3 (Vector Subpixel)',
        step3Sharpness: 'CRISP ICON 256x256 RESTORED',
        step3BottomText: '아이콘 해상도 추출 및 투명 PNG 변환 완료 (예시)',
        step4ZoomTag: 'PNG',
        step4Edge: 'Crisp 256px Icon 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '예시: ICO ➔ PNG 변환',
        step4Ssim: '예시: 투명 채널 지원 변환',
        step5FileName: 'Extracted_AppIcon.png (256x256 · 32-bit)',
        sampleImg: '/assets/showcase/sneaker_product_after.png',
      };
    default:
      return {
        step1Hud: 'TIFF 16-BIT DETECTED · 12.8 MB',
        step1Codec: 'Codec: Baseline TIFF / LZW Compressed',
        step1Color: 'Color: Display P3 · 16-bit Floating Point',
        step1BottomText: '대용량 그래픽 포맷 즉각 언팩 및 프로파일 파싱 완료',
        step2DefaultFmt: 'avif' as const,
        step2Hud: 'AVIF · Q:85%',
        step2Estimated: 'ESTIMATED: 420 KB (-96.7%)',
        step2AlphaText: '8-BIT TRANSPARENCY RETAINED',
        step3Kernel: 'Lanczos-3 (Sinc 3-Lobe)',
        step3Sharpness: 'CRYSTAL CLEAR TEXT PASS',
        step3BottomText: '300DPI 상업 인쇄 규격 및 웹 최적화 리샘플링 완료',
        step4ZoomTag: 'AVIF',
        step4Edge: 'Crisp Edge 1:1',
        step4Loss: 'Format: Standard Output',
        step4Savings: '12.8 MB (TIFF) ➔ 420 KB (AVIF)',
        step4Ssim: 'SSIM 0.994 PERCEPTUALLY IDENTICAL',
        step5FileName: 'Target_Converted.avif (420 KB · -96.7% Saved)',
        sampleImg: SAMPLE_PHOTO_IMG,
      };
  }
};

/**
 * [STEP 01] ConvertMountViewer
 * - 텍스트: 대용량 그래픽 포맷 즉각 언팩.
 * - 시각화: HEIC, TIFF, RAW 등 다양한 입력 포맷 서버 디코딩 예시
 */
export const ConvertMountViewer: React.FC<ConvertViewerProps> = ({ toolId }) => {
  const config = getConvertConfig(toolId);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            FORMAT UNPACKER CORE
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono text-[10px] font-black tracking-wide">
          {config.step1Hud}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-cyan-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={config.sampleImg} alt="Raw Input" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* 레이더 스캐닝 라인 */}
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee]"
            />

            {/* 메타데이터 정보 칩 */}
            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
              <div className="px-2 py-0.5 rounded bg-black/80 border border-cyan-500/40 font-mono text-[9px] text-cyan-300 backdrop-blur-sm">
                {config.step1Codec}
              </div>
              <div className="px-2 py-0.5 rounded bg-black/80 border border-cyan-500/40 font-mono text-[9px] text-cyan-300 backdrop-blur-sm">
                {config.step1Color}
              </div>
            </div>

            <div className="absolute bottom-2.5 right-2.5 px-2 py-1 rounded-lg bg-black/85 border border-white/20 font-mono text-[10px] text-emerald-400 font-bold">
              SERVER DECODED
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">COLOR SPACE:</span>
            <span className="text-cyan-400 font-bold flex items-center gap-1">
              <Layers className="w-3 h-3" /> WIDE-GAMUT DCI-P3 IDENTIFIED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-cyan-400" />
          <span className="text-xs font-semibold text-white/90">
            {config.step1BottomText}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold border border-cyan-500/30">
            MOUNTED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 02] ConvertTargetFormatViewer
 * - 텍스트: WebP, AVIF, PNG, JPG 자유 선택.
 * - 시각화: 4대 포맷 탭(AVIF, WebP, PNG, JPG) 스위칭 & 1% 퀄리티 슬라이더 제어 콘솔
 */
export const ConvertTargetFormatViewer: React.FC<ConvertViewerProps> = ({ toolId }) => {
  const config = getConvertConfig(toolId);
  const [format, setFormat] = useState<'avif' | 'webp' | 'png' | 'jpg' | 'tiff'>(config.step2DefaultFmt);
  const [quality, setQuality] = useState(85);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            TARGET FORMAT SELECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 font-mono text-[10px] font-black tracking-wide uppercase">
          {format} · Q:{quality}%
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-indigo-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
              <span className="text-indigo-400 font-bold">NEXT-GEN CODEC SUITE</span>
              <span>{config.step2Estimated}</span>
            </div>

            {/* 포맷 선택 칩 */}
            <div className={`grid ${config.step2DefaultFmt === 'tiff' ? 'grid-cols-5' : 'grid-cols-4'} gap-1.5`}>
              {(config.step2DefaultFmt === 'tiff'
                ? (['tiff', 'png', 'jpg', 'webp', 'avif'] as const)
                : (['avif', 'webp', 'png', 'jpg'] as const)
              ).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setFormat(fmt)}
                  className={`py-2 px-1 rounded-xl font-mono text-xs font-bold uppercase transition-all flex flex-col items-center justify-center gap-1 ${
                    format === fmt 
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 border border-indigo-400' 
                      : 'bg-white/[0.04] text-white/60 border border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  <span>{fmt}</span>
                  <span className="text-[8px] opacity-75 font-normal">
                    {fmt === 'tiff' ? 'Print' : fmt === 'avif' ? 'Modern' : fmt === 'webp' ? 'Web' : fmt === 'png' ? 'Alpha' : 'Standard'}
                  </span>
                </button>
              ))}
            </div>

            {/* 퀄리티 제어 슬라이더 */}
            <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 space-y-1 font-mono text-[10px]">
              <div className="flex items-center justify-between text-white/70">
                <span>Quality Level:</span>
                <span className="text-indigo-300 font-bold">{quality}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                aria-label="Quality Level"
                className="w-full h-1 bg-white/20 rounded-lg accent-indigo-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">ALPHA PRESERVED:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 8-BIT TRANSPARENCY RETAINED
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-white/90">
            WebP, AVIF, PNG, JPG 자유 선택 및 1% 정밀 압축률 설정
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-500/30 uppercase">
            {format} READY
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 03] ConvertResampleViewer
 * - 텍스트: 300DPI 인쇄 규격 및 웹 최적화.
 * - 시각화: Lanczos-3 서브픽셀 보간 커널 및 72DPI 웹 ↔ 300DPI 상업 인쇄 해상도 리샘플링
 */
/**
 * [STEP 03] ConvertResampleViewer
 * - 텍스트: 300DPI 인쇄 규격 및 웹 최적화.
 * - 시각화: Lanczos-3 서브픽셀 보간 커널 및 72DPI 웹 ↔ 300DPI 상업 인쇄 해상도 리샘플링
 */
export const ConvertResampleViewer: React.FC<ConvertViewerProps> = ({ toolId }) => {
  const config = getConvertConfig(toolId);
  const [dpiMode, setDpiMode] = useState<300 | 72>(300);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            LANCZOS-3 RESAMPLER
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono text-[10px] font-black tracking-wide">
          {dpiMode} DPI PRINT GRADE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-amber-500/30 bg-black/90 shadow-2xl p-3 flex flex-col justify-between backdrop-blur-md">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white/60">KERNEL DENSITY CONTROL</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setDpiMode(300)}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                    dpiMode === 300 ? 'bg-amber-500 text-black shadow-md' : 'bg-white/10 text-white/50'
                  }`}
                >
                  300 DPI 인쇄
                </button>
                <button
                  onClick={() => setDpiMode(72)}
                  className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold transition-all ${
                    dpiMode === 72 ? 'bg-cyan-500 text-black shadow-md' : 'bg-white/10 text-white/50'
                  }`}
                >
                  72 DPI 웹 최적화
                </button>
              </div>
            </div>

            {/* 리샘플링 세부 사양 */}
            <div className="p-3 rounded-xl bg-black/80 border border-white/10 space-y-1.5 font-mono text-[10px]">
              <div className="flex items-center justify-between">
                <span className="text-white/50">INTERPOLATION:</span>
                <span className="text-amber-300 font-bold">{config.step3Kernel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">OUTPUT DENSITY:</span>
                <span className="text-emerald-400 font-bold">{dpiMode} Pixels Per Inch</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/50">EDGE ARTIFACTS:</span>
                <span className="text-cyan-400 font-bold">{config.step3Sharpness}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">PRINT SHARPNESS:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <Printer className="w-3 h-3" /> {config.step3Sharpness}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Printer className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-semibold text-white/90">
            {config.step3BottomText}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/30">
            {dpiMode} DPI
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 04] ConvertQualityInspectViewer
 * - 텍스트: 변환 전후 1:1 확대 비교 검수.
 * - 시각화: 변환 전후 품질 비교 예시 뷰포트
 */
export const ConvertQualityInspectViewer: React.FC<ConvertViewerProps> = ({ toolId }) => {
  const config = getConvertConfig(toolId);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            400% LOUPE INSPECTOR
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          {config.step4Loss}
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/85 shadow-2xl p-2.5 flex flex-col justify-between backdrop-blur-md">
          
          <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <img src={config.sampleImg} alt="Inspected Output" className="w-full h-full object-cover" />
            
            {/* 400% 확대 돋보기 루페 박스 */}
            <div className="absolute top-2 right-2 w-32 h-24 rounded-xl border-2 border-emerald-400 bg-black/90 shadow-2xl p-1.5 flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[8px] text-emerald-300">
                <span className="flex items-center gap-1">
                  <Search className="w-2.5 h-2.5" /> 400% ZOOM
                </span>
                <span className="text-white/60">{config.step4ZoomTag}</span>
              </div>
              <div className="text-center font-mono text-[11px] font-bold text-white my-auto">
                {config.step4Edge}
              </div>
              <div className="text-[7px] font-mono text-emerald-400 text-center">
                {config.step4Loss}
              </div>
            </div>

            {/* 절감률 배지 */}
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/85 border border-emerald-500/40 text-[9px] font-mono text-emerald-300">
              {config.step4Savings}
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono px-1">
            <span className="text-white/60">SSIM QUALITY:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> {config.step4Ssim}
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            변환 전후 1:1 확대 비교 검수 및 실시간 무결성 검증
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            VERIFIED
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * [STEP 05] ConvertInstantExportViewer
 * - 텍스트: 대량 일괄 변환 및 단일/ZIP 저장.
 * - 시각화: 변환 완료된 차세대 파일 원클릭 즉시 다운로드 콘솔
 */
export const ConvertInstantExportViewer: React.FC<ConvertViewerProps> = ({ toolId }) => {
  const config = getConvertConfig(toolId);

  return (
    <div
      className="w-full h-full min-h-[380px] aspect-[4/3] relative overflow-hidden isolate select-none rounded-[24px] bg-[#07090e] group"
      style={{
        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.6)',
      }}
    >
      <SnapCutImageMotionBackground mode="stamp" />

      {/* 상단 Telemetry HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-30 pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-[10px] font-extrabold tracking-wider text-white uppercase">
            CONVERTED ASSET READY
          </span>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-black tracking-wide">
          CONVERT COMPLETE
        </div>
      </div>

      {/* 중앙 시각 증명 뷰파인더 */}
      <div className="absolute top-14 bottom-[84px] inset-x-4 z-20 flex flex-col items-center justify-center">
        <div className="relative w-full max-w-[420px] h-[215px] rounded-2xl overflow-hidden border border-emerald-500/30 bg-black/90 shadow-2xl p-4 flex flex-col justify-between backdrop-blur-md">
          
          <div className="text-center space-y-2">
            <div className="inline-flex p-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center justify-center gap-1.5">
                Target Image Ready
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              </h4>
              <p className="text-[11px] font-mono text-emerald-300/80 mt-0.5">
                {config.step5FileName}
              </p>
            </div>
          </div>

          {/* 변환 감사 사양표 */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">SERVER TRACE:</span>
              <span className="text-emerald-400 font-bold">NO PERMANENT STORAGE</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/10 flex items-center justify-between">
              <span className="text-white/50">COMPATIBILITY:</span>
              <span className="text-emerald-400 font-bold">MODERN BROWSERS</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span className="text-white/60">SERVER PIPELINE:</span>
            <span className="text-emerald-400 font-extrabold flex items-center gap-1">
              <FileCheck2 className="w-3 h-3" /> HTTPS · 1H AUTO DELETE
            </span>
          </div>
        </div>
      </div>

      {/* 하단 제어 및 상태 바 */}
      <div className="absolute bottom-4 inset-x-4 h-12 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold text-white/90">
            초고속 일괄 스트리밍 변환 및 즉시 다운로드 완료
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
            DOWNLOAD
          </span>
        </div>
      </div>
    </div>
  );
};

// Aliases for bulletproof compatibility
export const ConvertExportViewer = ConvertInstantExportViewer;
export const ConvertFormatViewer = ConvertTargetFormatViewer;
export const ConvertInspectViewer = ConvertQualityInspectViewer;
