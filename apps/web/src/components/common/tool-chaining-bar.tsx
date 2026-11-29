/**
 * SNAP CUT Tool Chaining Bar
 * ---------------------------------------------------------------------------
 * 변환 완료 후, 사용자가 파일을 다시 업로드할 필요 없이
 * 다음 작업으로 자연스럽게 이어갈 수 있도록 연관 추천 도구를 노출하는 바.
 * (iLovePDF & Smallpdf 벤치마킹 핵심 차별화 0초 실물 파일 토스 UX)
 *
 * [2단계 계층형 스마트 매칭 엔진]
 * 1순위: 현재 도구별 1:1 맞춤형 체이닝 (SPECIFIC_CHAINING_MAP)
 * 2순위: 미정의 도구 대상 상위 카테고리 공통 폴백 (CHAINING_MAP)
 * ---------------------------------------------------------------------------
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Repeat,
  Maximize2,
  FileArchive,
  FileImage,
  PenTool,
  ShieldCheck,
  Scissors,
  Minimize2,
  RefreshCw,
  Film,
  Music,
  FileVideo,
  Layers,
  Crop,
  SlidersHorizontal,
  FolderArchive,
  VolumeX,
  Palette,
  Loader2,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";
import { useFileStore } from "@/stores/file-store";
import { cn } from "@/lib/utils";

interface ToolChainingBarProps {
  currentToolId: string;
  fileType?: string;
  downloadUrl?: string | null;
  filename?: string | null;
  variant?: "bento-grid" | "compact-list";
  className?: string;
}

interface ChainedTool {
  id: string;
  section: string;
  name: string;
  Icon: LucideIcon;
  description: string;
  badge?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. 도구별 1:1 지능형 특화 체이닝 맵 (1순위: Specific Affinity Chaining)
// 각각의 기능과 작업 목적(User Task Intent)에 칼같이 부합하는 후속 4대 파이프라인
// ─────────────────────────────────────────────────────────────────────────────
const SPECIFIC_CHAINING_MAP: Record<string, ChainedTool[]> = {
  // ① 색각 시뮬레이션: 웹 접근성/시각 검수 완료 후 ➔ 색상 보정, 에디터 수정, 4K 복원, 압축
  "color-blindness": [
    {
      id: "color-adjust",
      section: "image",
      name: "색상 보정 & 리터칭",
      Icon: SlidersHorizontal,
      description: "시뮬레이션 기반 대비 및 색조 정밀 재조정",
      badge: "보정",
    },
    {
      id: "photo-editor",
      section: "image",
      name: "캔버스 포토 에디터",
      Icon: Palette,
      description: "전문가용 레이어 기반 그래픽 즉시 수정",
      badge: "추천",
    },
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "검수 완료된 시안 고화질 확대 보정",
    },
    {
      id: "compress-image",
      section: "image",
      name: "이미지 초경량 압축",
      Icon: Minimize2,
      description: "웹 게시 최적화 화질 보존 -85% 다이어트",
      badge: "초경량",
    },
  ],

  // ② AI 배경 투명화: 누끼 완료 후 ➔ 4K 복원, 스토어 규격 자르기, 배경 합성, 웹 압축
  "remove-background": [
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "누끼 딴 피사체 머리카락 고화질 확대 보정",
      badge: "추천",
    },
    {
      id: "crop-image",
      section: "image",
      name: "스토어 규격 자르기",
      Icon: Crop,
      description: "1000×1000 스마트스토어/쿠팡 정사각형 크롭",
      badge: "스토어",
    },
    {
      id: "photo-editor",
      section: "image",
      name: "캔버스 포토 에디터",
      Icon: Layers,
      description: "새로운 배경 합성 및 텍스트/그림자 그래픽 추가",
      badge: "합성",
    },
    {
      id: "compress-image",
      section: "image",
      name: "이미지 초경량 압축",
      Icon: Minimize2,
      description: "상세페이지 로딩 최적화 웹 다이어트",
      badge: "초경량",
    },
  ],
  "remove-bg": [
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "누끼 딴 피사체 머리카락 고화질 확대 보정",
      badge: "추천",
    },
    {
      id: "crop-image",
      section: "image",
      name: "스토어 규격 자르기",
      Icon: Crop,
      description: "1000×1000 스마트스토어/쿠팡 정사각형 크롭",
      badge: "스토어",
    },
    {
      id: "photo-editor",
      section: "image",
      name: "캔버스 포토 에디터",
      Icon: Layers,
      description: "새로운 배경 합성 및 텍스트/그림자 그래픽 추가",
      badge: "합성",
    },
    {
      id: "compress-image",
      section: "image",
      name: "이미지 초경량 압축",
      Icon: Minimize2,
      description: "상세페이지 로딩 최적화 웹 다이어트",
      badge: "초경량",
    },
  ],

  // ③-0 공공·증명사진 제출 다음 단계 체이닝 (P2-3)
  "passport-photo": [
    {
      id: "jpg-to-pdf",
      section: "pdf",
      name: "PDF로 묶기",
      Icon: FileImage,
      description: "증명사진·신분증·첨부 서류를 하나의 PDF 제출 파일로 병합",
      badge: "제출 추천",
    },
    {
      id: "compress-image",
      section: "image",
      name: "용량 더 줄이기",
      Icon: Minimize2,
      description: "기관 제한(200KB·500KB 이하)에 맞춰 추가 용량 절감",
      badge: "인기",
    },
    {
      id: "crop-image",
      section: "image",
      name: "비율 정밀 자르기",
      Icon: Crop,
      description: "3.5×4.5cm 증명사진 비율에 맞춰 깔끔하게 트리밍",
    },
    {
      id: "strip-metadata",
      section: "image",
      name: "개인정보(EXIF) 제거",
      Icon: ShieldCheck,
      description: "사진 속 촬영 기기·GPS 위치 정보 삭제 후 안전 제출",
    },
  ],
  "id-photo": [
    {
      id: "jpg-to-pdf",
      section: "pdf",
      name: "PDF로 묶기",
      Icon: FileImage,
      description: "증명사진과 제출 서류를 단일 PDF 문서로 정리",
      badge: "제출 추천",
    },
    {
      id: "compress-image",
      section: "image",
      name: "용량 더 줄이기",
      Icon: Minimize2,
      description: "원서·이력서 첨부 기준(200KB~500KB 이하) 맞춤 압축",
      badge: "인기",
    },
    {
      id: "crop-image",
      section: "image",
      name: "비율 정밀 자르기",
      Icon: Crop,
      description: "3.5×4.5cm / 3×4cm 증명사진 비율 맞춤",
    },
    {
      id: "strip-metadata",
      section: "image",
      name: "개인정보(EXIF) 제거",
      Icon: ShieldCheck,
      description: "촬영 위치·기기 메타데이터 제거",
    },
  ],

  // ③ 이미지 리사이즈: 크기 조절 후 ➔ 용량 압축, 비율 정밀 크롭, 4K 복원, 포맷 변환
  "resize-image": [
    {
      id: "compress-image",
      section: "image",
      name: "이미지 초경량 압축",
      Icon: Minimize2,
      description: "리사이즈 후 웹 표준 -85% 추가 용량 절감",
      badge: "인기",
    },
    {
      id: "crop-image",
      section: "image",
      name: "정밀 비율 자르기",
      Icon: Crop,
      description: "SNS/스토어 규격별 1:1, 16:9 캔버스 컷",
      badge: "스토어",
    },
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "확대 시 화질 손실 방지 400% 인공지능 복원",
      badge: "추천",
    },
    {
      id: "color-adjust",
      section: "image",
      name: "색상 보정 & 리터칭",
      Icon: SlidersHorizontal,
      description: "밝기 및 대비 톤 밸런스 정밀 조절",
    },
  ],
  resize: [
    {
      id: "compress-image",
      section: "image",
      name: "이미지 초경량 압축",
      Icon: Minimize2,
      description: "리사이즈 후 웹 표준 -85% 추가 용량 절감",
      badge: "인기",
    },
    {
      id: "crop-image",
      section: "image",
      name: "정밀 비율 자르기",
      Icon: Crop,
      description: "SNS/스토어 규격별 1:1, 16:9 캔버스 컷",
      badge: "스토어",
    },
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "확대 시 화질 손실 방지 400% 인공지능 복원",
      badge: "추천",
    },
    {
      id: "color-adjust",
      section: "image",
      name: "색상 보정 & 리터칭",
      Icon: SlidersHorizontal,
      description: "밝기 및 대비 톤 밸런스 정밀 조절",
    },
  ],

  // ④ 이미지 압축: 용량 다이어트 후 ➔ ZIP 묶음 아카이빙, 리사이즈, 4K 복원, 비율 크롭
  "compress-image": [
    {
      id: "create-zip",
      section: "file",
      name: "ZIP 압축 파일 생성",
      Icon: FolderArchive,
      description: "압축 완료된 이미지들을 단일 아카이브로 패킹",
      badge: "패키징",
    },
    {
      id: "resize-image",
      section: "image",
      name: "이미지 리사이즈",
      Icon: SlidersHorizontal,
      description: "웹 표준 규격으로 픽셀 해상도 추가 조절",
    },
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "필요 시 선명도를 높이는 4K 신경망 복원",
      badge: "추천",
    },
    {
      id: "crop-image",
      section: "image",
      name: "정밀 비율 자르기",
      Icon: Crop,
      description: "SNS 썸네일 규격 캔버스 컷",
    },
  ],

  // ⑤ PDF 전자서명: 날인 완료 후 ➔ 문서 압축, 비밀번호 암호화, 이미지 추출, ZIP 묶기
  "sign-pdf": [
    {
      id: "compress-pdf",
      section: "pdf",
      name: "PDF 압축",
      Icon: FileArchive,
      description: "서명 날인된 고용량 문서 최대 80% 용량 축소",
      badge: "인기",
    },
    {
      id: "protect-pdf",
      section: "pdf",
      name: "비밀번호 암호화",
      Icon: ShieldCheck,
      description: "위변조 방지 256-bit AES 암호화 보안 설정",
      badge: "보안",
    },
    {
      id: "pdf-to-image",
      section: "pdf",
      name: "PDF 이미지 변환",
      Icon: FileImage,
      description: "모바일 제출용 고화질 이미지화",
      badge: "HD",
    },
    {
      id: "create-zip",
      section: "file",
      name: "ZIP 압축 파일 생성",
      Icon: FolderArchive,
      description: "계약서 및 첨부 서류 일괄 패키징",
    },
  ],

  // ⑥ PDF 압축: 용량 축소 후 ➔ 서명 날인, 비밀번호 암호화, 이미지 변환, 페이지 병합
  "compress-pdf": [
    {
      id: "sign-pdf",
      section: "pdf",
      name: "전자서명 날인",
      Icon: PenTool,
      description: "결재 서류 마우스 필기 서명 또는 인감 날인",
      badge: "공문서",
    },
    {
      id: "protect-pdf",
      section: "pdf",
      name: "비밀번호 암호화",
      Icon: ShieldCheck,
      description: "열람 제한 256-bit AES 암호화 보안",
      badge: "보안",
    },
    {
      id: "pdf-to-image",
      section: "pdf",
      name: "PDF 이미지 변환",
      Icon: FileImage,
      description: "문서 각 페이지를 고화질 이미지로 추출",
      badge: "HD",
    },
    {
      id: "merge-pdf",
      section: "pdf",
      name: "PDF 페이지 병합",
      Icon: Layers,
      description: "여러 PDF 문서를 순서대로 한 권으로 합치기",
    },
  ],

  // ⑦ 비디오 ➔ GIF 변환: 움짤 생성 후 ➔ 용량 압축, 화면 자르기, 리사이즈, 오디오 추출
  "video-to-gif": [
    {
      id: "compress-image",
      section: "image",
      name: "GIF 초경량 압축",
      Icon: Minimize2,
      description: "대용량 움직이는 GIF 파일 용량 80% 다이어트",
      badge: "필수",
    },
    {
      id: "crop-image",
      section: "image",
      name: "화면 비율 자르기",
      Icon: Crop,
      description: "불필요한 외곽 블랙바/여백 정밀 잘라내기",
    },
    {
      id: "resize-image",
      section: "image",
      name: "움짤 규격 리사이즈",
      Icon: SlidersHorizontal,
      description: "블로그/커뮤니티 업로드 최적 가로폭 맞춤",
    },
    {
      id: "extract-audio",
      section: "video",
      name: "오디오 MP3 추출",
      Icon: Music,
      description: "영상 사운드만 별도 고음질 음원으로 추출",
    },
  ],

  // ⑧ 오디오 추출: MP3 분리 후 ➔ 정밀 자르기, 포맷 변환, 음원 압축, ZIP 묶기
  "extract-audio": [
    {
      id: "audio-trim",
      section: "audio",
      name: "오디오 정밀 자르기",
      Icon: Scissors,
      description: "추출된 음원 파형을 보며 하이라이트/벨소리 컷",
      badge: "정밀",
    },
    {
      id: "audio-converter",
      section: "audio",
      name: "오디오 포맷 변환",
      Icon: RefreshCw,
      description: "WAV, FLAC, M4A 등 상호 포맷 변환",
    },
    {
      id: "compress-audio",
      section: "audio",
      name: "오디오 용량 압축",
      Icon: Minimize2,
      description: "음질 손실 최소화 음원 용량 축소",
    },
    {
      id: "create-zip",
      section: "file",
      name: "ZIP 압축 파일 생성",
      Icon: FolderArchive,
      description: "추출된 음원 파일들을 단일 아카이브로 패킹",
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. 상위 카테고리별 공통 폴백 맵 (2순위: Category Fallback)
// 특화 매핑이 아직 정의되지 않은 마이너 도구들을 위한 안전장치
// ─────────────────────────────────────────────────────────────────────────────
const CHAINING_MAP: Record<string, ChainedTool[]> = {
  pdf: [
    {
      id: "compress-pdf",
      section: "pdf",
      name: "PDF 압축",
      Icon: FileArchive,
      description: "화질 유지하며 용량 최대 80% 축소",
      badge: "인기",
    },
    {
      id: "sign-pdf",
      section: "pdf",
      name: "전자서명 날인",
      Icon: PenTool,
      description: "마우스/터치 필기 서명 또는 인감 날인",
      badge: "공문서",
    },
    {
      id: "protect-pdf",
      section: "pdf",
      name: "비밀번호 암호화",
      Icon: ShieldCheck,
      description: "열람 제한 256-bit AES 암호화 보안",
    },
    {
      id: "pdf-to-image",
      section: "pdf",
      name: "PDF 이미지 변환",
      Icon: FileImage,
      description: "문서 각 페이지를 고화질 이미지로",
      badge: "HD",
    },
    {
      id: "merge-pdf",
      section: "pdf",
      name: "PDF 페이지 병합",
      Icon: Layers,
      description: "여러 PDF 문서를 순서대로 한 권으로 합치기",
    },
  ],
  image: [
    {
      id: "remove-background",
      section: "image",
      name: "AI 배경 투명화",
      Icon: Scissors,
      description: "인물/제품 머리카락까지 0.01px 누끼 분리",
      badge: "AI 가속",
    },
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "저화질 사진 고화질 확대 보정",
      badge: "추천",
    },
    {
      id: "crop-image",
      section: "image",
      name: "정밀 비율 자르기",
      Icon: Crop,
      description: "SNS/스토어 규격별 1:1, 16:9 캔버스 크롭",
      badge: "스토어",
    },
    {
      id: "resize-image",
      section: "image",
      name: "이미지 리사이즈",
      Icon: SlidersHorizontal,
      description: "원하는 픽셀 규격 및 비율 정밀 조절",
    },
    {
      id: "compress-image",
      section: "image",
      name: "이미지 초경량 압축",
      Icon: Minimize2,
      description: "웹 최적화 화질 보존 -85% 다이어트",
      badge: "초경량",
    },
  ],
  video: [
    {
      id: "video-to-gif",
      section: "video",
      name: "GIF 움짤 변환",
      Icon: Film,
      description: "원하는 구간을 고화질 애니메이션 GIF로",
      badge: "인기",
    },
    {
      id: "extract-audio",
      section: "video",
      name: "오디오 MP3 추출",
      Icon: Music,
      description: "영상에서 320kbps 고음질 음원만 추출",
      badge: "추천",
    },
    {
      id: "compress-video",
      section: "video",
      name: "비디오 초경량 압축",
      Icon: FileVideo,
      description: "화질 저하 없이 웹/SNS 업로드 최적화",
    },
    {
      id: "video-trim",
      section: "video",
      name: "비디오 구간 자르기",
      Icon: Scissors,
      description: "불필요한 앞뒤 프레임 1프레임 단위 컷",
    },
    {
      id: "video-mute",
      section: "video",
      name: "비디오 음소거 제거",
      Icon: VolumeX,
      description: "잡음 오디오 트랙 완전 제거 무음화",
    },
  ],
  audio: [
    {
      id: "audio-trim",
      section: "audio",
      name: "오디오 정밀 자르기",
      Icon: Scissors,
      description: "파형을 보며 밀리초 단위 벨소리/하이라이트 컷",
      badge: "정밀",
    },
    {
      id: "audio-converter",
      section: "audio",
      name: "오디오 포맷 변환",
      Icon: RefreshCw,
      description: "MP3, WAV, FLAC, M4A 상호 변환",
    },
    {
      id: "compress-audio",
      section: "audio",
      name: "오디오 용량 압축",
      Icon: Minimize2,
      description: "음질 손실 최소화 음원 용량 축소",
    },
    {
      id: "audio-normalize",
      section: "audio",
      name: "음량 노멀라이즈",
      Icon: SlidersHorizontal,
      description: "들쑥날쑥한 오디오 볼륨을 일정한 표준 규격으로",
    },
  ],
  default: [
    {
      id: "remove-background",
      section: "image",
      name: "AI 배경 투명화",
      Icon: Scissors,
      description: "AI 배경 제거 (WebGPU 우선 · 서버 폴백)",
      badge: "추천",
    },
    {
      id: "compress-pdf",
      section: "pdf",
      name: "PDF 압축",
      Icon: FileArchive,
      description: "용량 초슬림 웹 최적화",
    },
    {
      id: "image-upscale",
      section: "image",
      name: "AI 4K 초해상도",
      Icon: Maximize2,
      description: "저화질 사진 확대 보정",
      badge: "AI",
    },
    {
      id: "create-zip",
      section: "file",
      name: "ZIP 압축 파일 생성",
      Icon: FolderArchive,
      description: "여러 파일을 단일 아카이브로 패킹",
    },
    {
      id: "resize-image",
      section: "image",
      name: "이미지 리사이즈",
      Icon: SlidersHorizontal,
      description: "원하는 픽셀 규격 정밀 조절",
    },
  ],
};

export function ToolChainingBar({
  currentToolId,
  fileType,
  downloadUrl,
  filename,
  variant = "bento-grid",
  className,
}: ToolChainingBarProps) {
  const navigate = useNavigate();
  const [loadingToolId, setLoadingToolId] = useState<string | null>(null);

  // 현재 도구의 성격 추론 (스마트 도메인 앵커링)
  const toolIdLower = (currentToolId || "").toLowerCase();
  const fileTypeLower = (fileType || "").toLowerCase();

  const isPdf =
    toolIdLower.includes("pdf") ||
    fileTypeLower.includes("pdf");

  const isVideo =
    toolIdLower.includes("video") ||
    toolIdLower.includes("mp4") ||
    toolIdLower.includes("gif-to-video") ||
    Boolean(fileTypeLower.match(/(mp4|webm|mov|mkv|avi)/));

  const isAudio =
    toolIdLower.includes("audio") ||
    toolIdLower.includes("mp3") ||
    toolIdLower.includes("sound") ||
    toolIdLower.includes("wav") ||
    Boolean(fileTypeLower.match(/(mp3|wav|ogg|aac|m4a|flac)/));

  const isImage =
    toolIdLower.includes("image") ||
    toolIdLower.includes("bg") ||
    toolIdLower.includes("photo") ||
    toolIdLower.includes("crop") ||
    toolIdLower.includes("upscale") ||
    toolIdLower.includes("watermark") ||
    toolIdLower.includes("filter") ||
    toolIdLower.includes("color") ||
    toolIdLower.includes("blind") ||
    toolIdLower.includes("svg") ||
    toolIdLower.includes("ico") ||
    Boolean(fileTypeLower.match(/(png|jpg|jpeg|webp|gif|avif|bmp|tiff|svg)/));

  const targetCategory = isPdf
    ? "pdf"
    : isVideo
      ? "video"
      : isAudio
        ? "audio"
        : isImage
          ? "image"
          : "default";

  // ─────────────────────────────────────────────────────────────────────────
  // 🌟 [2단계 계층형 추천 판별기]
  // 1순위: 현재 도구의 1:1 맞춤형 특화 매핑(SPECIFIC_CHAINING_MAP) 우선 적용
  // 2순위: 특화 매핑이 없으면 상위 카테고리(CHAINING_MAP)에서 본인 제외 후 폴백
  // ─────────────────────────────────────────────────────────────────────────
  const specificList = SPECIFIC_CHAINING_MAP[currentToolId] || SPECIFIC_CHAINING_MAP[toolIdLower];

  const chainedTools =
    specificList && specificList.length > 0
      ? specificList.slice(0, 4)
      : (CHAINING_MAP[targetCategory] || CHAINING_MAP.default)
          .filter((t) => {
            if (t.id === currentToolId) return false;
            if (
              (t.id === "remove-bg" && currentToolId === "remove-background") ||
              (t.id === "remove-background" && currentToolId === "remove-bg")
            ) {
              return false;
            }
            return true;
          })
          .slice(0, 4);

  // 0초 실물 파일 토스 파이프라인 핸들러
  const handleChainingHandoff = async (t: ChainedTool) => {
    if (loadingToolId) return;
    setLoadingToolId(t.id);

    try {
      const fileStore = useFileStore.getState();
      const targetSourceUrl = downloadUrl || fileStore.processedUrl || fileStore.originalBlobUrl;
      const currentName = filename || fileStore.selectedFileName || "chained_asset";

      if (targetSourceUrl) {
        // 1. 현재 완료된 결과물 Blob 비동기 취득
        const res = await fetch(targetSourceUrl);
        const blob = await res.blob();

        // 2. 새 File 인스턴스로 감싸서 메타데이터 보존
        const effectiveName = currentName.includes(".") ? currentName : `${currentName}.bin`;
        const chainedFile = new File([blob], effectiveName, {
          type: blob.type || "application/octet-stream",
          lastModified: Date.now(),
        });

        // 3. 이전 작업 스튜디오 초기화 및 새 파일 전역 스토어 즉시 주입
        fileStore.reset();
        fileStore.setFiles([chainedFile]);
      }

      // 4. 인라인 스튜디오 워크스페이스(/?tool={id})로 모션 이동
      navigate(`/?tool=${t.id}`);
    } catch (err) {
      console.error("Chaining file handoff failed:", err);
      navigate(`/?tool=${t.id}`);
    } finally {
      setLoadingToolId(null);
    }
  };

  // 1. 우측 메인 뷰포트용: 스위스 벤토 4열 그리드 (bento-grid)
  if (variant === "bento-grid") {
    return (
      <motion.div
        data-testid="tool-chaining-bento-grid"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "w-full bg-white dark:bg-slate-900 rounded-[28px] border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 shadow-sm text-left select-none",
          className
        )}
      >
        {/* 헤더 바: Lucide SVG 아이콘 + 스위스 타이포그래피 + 우측 파란색 칸 '전체 254개 도구 허브' */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-[#FF4200] shrink-0">
              <Repeat className="w-4 h-4" strokeWidth={2} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white tracking-tight">
                  이어서 다음 작업 진행하기
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-orange-50 dark:bg-orange-950/40 text-[#FF4200] border border-orange-200/70 dark:border-orange-500/20">
                  다음 도구로 바로 전달
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                완료된 결과물을 다시 내려받지 않고 다음 도구로 바로 이어서 연결합니다.
              </p>
            </div>
          </div>

          {/* 파란색 칸: 전체 254개 도구 허브 바로가기 버튼 */}
          <button
            type="button"
            data-testid="btn-all-tools-hub"
            onClick={() => {
              try {
                localStorage.setItem("snapotter-view-mode", "index");
              } catch {}
              navigate("/?mode=index");
              window.scrollTo({ top: 0, behavior: "instant" });
              const mainEl = document.getElementById("main-content");
              if (mainEl) mainEl.scrollTop = 0;
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-slate-800/80 hover:border-[#FF4200]/50 hover:bg-orange-50/50 dark:hover:bg-orange-950/20 text-slate-700 dark:text-slate-200 hover:text-[#FF4200] text-xs font-bold transition-all group shrink-0 shadow-2xs cursor-pointer active:scale-[0.98]"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] transition-colors" />
            <span>전체 254개 도구 허브</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#FF4200] transition-transform" />
          </button>
        </div>

        {/* 4대 추천 도구 스위스 벤토 카드 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {chainedTools.map((toolItem) => {
            const isLoading = loadingToolId === toolItem.id;
            const ItemIcon = toolItem.Icon;

            return (
              <button
                key={toolItem.id}
                type="button"
                onClick={() => handleChainingHandoff(toolItem)}
                disabled={isLoading}
                className={cn(
                  "group relative flex flex-col justify-between p-4 rounded-2xl border text-left transition-all duration-200",
                  "bg-slate-50/70 hover:bg-orange-50/40 dark:bg-slate-800/40 dark:hover:bg-slate-800/80",
                  "border-slate-200/80 hover:border-orange-500/40 dark:border-white/5 dark:hover:border-orange-500/30",
                  "hover:shadow-[0_8px_20px_rgba(255,66,0,0.08)] cursor-pointer active:scale-[0.98]",
                  isLoading && "opacity-60 pointer-events-none"
                )}
              >
                {/* 상단: 아이콘 + 뱃지 */}
                <div className="flex items-start justify-between w-full mb-3">
                  <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:text-[#FF4200] group-hover:border-orange-500/30 shadow-xs transition-colors">
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#FF4200]" />
                    ) : (
                      <ItemIcon className="w-4 h-4" strokeWidth={2} />
                    )}
                  </div>
                  {toolItem.badge && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold tracking-tight bg-orange-100/70 dark:bg-orange-950/50 text-[#FF4200] border border-orange-200 dark:border-orange-800/40">
                      {toolItem.badge}
                    </span>
                  )}
                </div>

                {/* 중앙: 도구명 + 설명 */}
                <div className="flex-1 min-w-0 mb-3">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#FF4200] transition-colors truncate">
                    {toolItem.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {toolItem.description}
                  </p>
                </div>

                {/* 하단: 액션 화살표 및 즉시 연결 텍스트 */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-white/5 text-[10px] font-medium text-slate-400 group-hover:text-[#FF4200] transition-colors">
                  <span>즉시 파일 연결</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // 2. 컴팩트 리스트 뷰 (모바일 바텀시트 또는 사이드바용 옵션)
  return (
    <div className={cn("space-y-2 select-none", className)}>
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
          <Repeat className="w-3.5 h-3.5 text-[#FF4200]" />
          <span>이어서 다음 작업 진행하기</span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">0초 토스</span>
      </div>

      <div className="space-y-1.5">
        {chainedTools.map((toolItem) => {
          const isLoading = loadingToolId === toolItem.id;
          const ItemIcon = toolItem.Icon;

          return (
            <button
              key={toolItem.id}
              type="button"
              onClick={() => handleChainingHandoff(toolItem)}
              disabled={isLoading}
              className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/50 hover:bg-orange-50/40 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 transition-all text-left group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 group-hover:text-[#FF4200] shrink-0">
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#FF4200]" />
                  ) : (
                    <ItemIcon className="w-3.5 h-3.5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-[#FF4200]">
                    {toolItem.name}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {toolItem.description}
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF4200] shrink-0 ml-2" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
