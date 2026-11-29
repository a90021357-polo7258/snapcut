// ============================================================================
// 🌐 SNAP CUT GLOBAL 18+ LOCALES DYNAMIC I18N DICTIONARY: [custom-i18n.ts]
// ⚠️ ZERO-HANDWRITTEN-JSX & NATURAL LOCALIZATION INVARIANT
// Custom-developed modules: AdvancedSettingsAccordion, AudioWaveformCutter, 
// and 5-Pipeline Spec Overlays for 18 global languages.
// ============================================================================

export interface AdvancedSettingsI18n {
  title: string;
  badge: string;
  videoSubtitle: string;
  audioSubtitle: string;
  imagePdfSubtitle: string;
  collapse: string;
  expand: string;
  // Video
  videoCodec: string;
  codecH264: string;
  codecVP9: string;
  codecCopy: string;
  targetResolution: string;
  resOriginal: string;
  res1080p: string;
  res720p: string;
  res480p: string;
  crfQuality: string;
  crfUltra: string;
  crfHigh: string;
  crfStandard: string;
  crfLight: string;
  crfHint: string;
  fpsLimit: string;
  fpsOriginal: string;
  audioChannels: string;
  stereo: string;
  mono: string;
  // Audio
  audioBitrate: string;
  bitrate320k: string;
  bitrate256k: string;
  bitrate192k: string;
  bitrate128k: string;
  sampleRate: string;
  loudnormTitle: string;
  loudnormDesc: string;
  // Image / PDF
  printDpi: string;
  dpi300: string;
  dpi150: string;
  dpi72: string;
  qualitySlider: string;
  qualityHint: string;
  stripExifTitle: string;
  stripExifDesc: string;
  losslessTitle: string;
  losslessDesc: string;
}

export interface AudioWaveformI18n {
  loading: string;
  selectionTrim: string;
  loopPlayback: string;
  playSelection: string;
  pause: string;
  playEntire: string;
  startPoint: string;
  endPoint: string;
  duration: string;
  selectedDuration: string;
  presetsTitle: string;
  preset15s: string;
  preset30s: string;
  preset60s: string;
  presetCustom: string;
  nudgeBack: string;
  nudgeForward: string;
  readyMsg: string;
  dragHandleHint: string;
}

export interface PipelineStepI18n {
  name: string;
  title: string;
  desc: string;
  stat: string;
  badge: string;
  highlight: string;
  headlinePrefix: string;
  headlineSuffix: string;
  subtitle: string;
  row1Title: string;
  row1Desc: string;
  row2Title: string;
  row2Desc: string;
  actionText: string;
}

export interface PerspectiveCropSpecI18n {
  title: string;
  subtitle: string;
  badge: string;
  engineBadge: string;
  showcase: {
    beforeBadge: string;
    beforeLabel: string;
    afterBadge: string;
    afterLabel: string;
    metricTag: string;
  };
  differentiatorsHeadline: {
    prefix: string;
    highlight: string;
    description: string;
  };
  differentiators: Array<{
    tabLabel: string;
    title: string;
    desc: string;
    stat: string;
    todayTitle: string;
    todayDesc: string;
    withSnapCutTitle: string;
    withSnapCutDesc: string;
    badge: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export interface ArchitectureTableI18n {
  pill: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  subtitle: string;
  colHeaders: {
    criteria: string;
    snapcut: string;
    cloudApi: string;
    opensource: string;
    manual: string;
  };
  rows: Array<{
    criteria: string;
    snapcutMain: string;
    snapcutSub: string;
    cloudApiMain: string;
    cloudApiSub: string;
    openSourceMain: string;
    openSourceSub: string;
    manualMain: string;
    manualSub: string;
  }>;
}

export interface ProTipsI18n {
  badge: string;
  headlineMain: string;
  headlineHighlight: string;
  headlineSuffix: string;
  subtitle: string;
  quoteTitle: string;
  quoteHighlight: string;
  quoteSuffix: string;
  tips: Array<{
    num: string;
    title: string;
    desc: string;
  }>;
  gear: {
    categoryBadge: string;
    title: string;
    desc: string;
    specs: [string, string, string];
    buttonText: string;
    disclosure: string;
  };
}

export interface FaqSidebarI18n {
  badge: string;
  headerTitle: (name: string) => string;
  headerDesc: string;
  securityBadge: string;
  securityTitle: string;
  securityDesc: string;
  securityChecks: [string, string, string];
  hubBackLink: string;
}

export interface CustomI18nBundle {
  advancedSettings: AdvancedSettingsI18n;
  audioWaveform: AudioWaveformI18n;
  perspectiveCropPipeline: PipelineStepI18n[];
  perspectiveCropSpec: PerspectiveCropSpecI18n;
  architectureTable: ArchitectureTableI18n;
  proTips: ProTipsI18n;
  faqSidebar: FaqSidebarI18n;
}

export const CUSTOM_I18N_RESOURCES: Record<string, CustomI18nBundle> = {
  // ── 한국어 (Korean - Master 원문) ───────────────────────────────────
  ko: {
    advancedSettings: {
      title: "전문가 세부 제어",
      badge: "PRO",
      videoSubtitle: "코덱, CRF 화질, 해상도, FPS 정밀 제어",
      audioSubtitle: "비트레이트, 샘플레이트, 음량 평준화",
      imagePdfSubtitle: "DPI 규격, 품질, 메타데이터 제거",
      collapse: "접기",
      expand: "펼치기",
      videoCodec: "비디오 코덱",
      codecH264: "H.264 / AVC (추천)",
      codecVP9: "VP9 (고압축 WebM)",
      codecCopy: "스트림 복사 (무재인코딩)",
      targetResolution: "해상도",
      resOriginal: "원본 해상도 유지",
      res1080p: "1080p FHD",
      res720p: "720p HD",
      res480p: "480p SD",
      crfQuality: "화질 (CRF)",
      crfUltra: "최고화질",
      crfHigh: "고화질 (권장)",
      crfStandard: "표준",
      crfLight: "초경량",
      crfHint: "낮을수록 선명한 화질, 높을수록 용량 최소화",
      fpsLimit: "프레임레이트",
      fpsOriginal: "원본",
      audioChannels: "오디오 채널",
      stereo: "스테레오 2.0",
      mono: "모노 1.0",
      audioBitrate: "오디오 비트레이트",
      bitrate320k: "320 kbps (스튜디오)",
      bitrate256k: "256 kbps (고품질)",
      bitrate192k: "192 kbps (권장)",
      bitrate128k: "128 kbps (경량)",
      sampleRate: "샘플레이트",
      loudnormTitle: "Loudnorm 음량 평준화",
      loudnormDesc: "들쭉날쭉한 소리를 균일하게 맞춥니다.",
      printDpi: "해상도 규격 (DPI)",
      dpi300: "300 DPI (인쇄용)",
      dpi150: "150 DPI (표준)",
      dpi72: "72 DPI (경량)",
      qualitySlider: "출력 품질",
      qualityHint: "80% 이상 설정 시 화질 손실 없이 용량을 절감합니다.",
      stripExifTitle: "이미지 메타데이터 정리",
      stripExifDesc: "촬영 일시, 위치, 기종 등 개인정보를 삭제합니다.",
      losslessTitle: "고품질 압축",
      losslessDesc: "원본 화질을 최대한 유지하며 파일 크기를 줄입니다.",
    },
    audioWaveform: {
      loading: "오디오 파형 로딩 중...",
      selectionTrim: "선택 구간 트리밍",
      loopPlayback: "구간 반복 재생",
      playSelection: "선택 구간 재생",
      pause: "일시 정지",
      playEntire: "전체 재생",
      startPoint: "시작 지점",
      endPoint: "종료 지점",
      duration: "전체 길이",
      selectedDuration: "선택 길이",
      presetsTitle: "숏폼 프리셋",
      preset15s: "15초 릴스/쇼츠",
      preset30s: "30초 하이라이트",
      preset60s: "60초 풀클립",
      presetCustom: "사용자 지정",
      nudgeBack: "0.5초 뒤로",
      nudgeForward: "0.5초 앞으로",
      readyMsg: "파형 핸들을 드래그하여 자를 구간을 지정하세요.",
      dragHandleHint: "좌우 앰버 핸들을 드래그하거나 가운데 바를 잡고 이동하세요.",
    },
    perspectiveCropPipeline: [
      {
        name: "4점 원근 핀 조준",
        title: "대화형 4점 모서리 핀 트래킹 및 루페 돋보기",
        desc: "확대 돋보기(Loupe)로 모서리 경계를 서브픽셀 단위로 정밀하게 지정합니다.",
        stat: "고정밀 · 서브픽셀",
        badge: "SUBPIXEL PIN LOUPE",
        highlight: "플로팅 루페 돋보기",
        headlinePrefix: "손가락에 가려짐 없는",
        headlineSuffix: " 뷰파인더.",
        subtitle: "터치 및 마우스 드래그 시 상단에 실시간 돋보기가 표시되어 영수증 모서리를 정확히 맞춥니다.",
        row1Title: "자석형 경계 스냅 및 가이드라인",
        row1Desc: "문서 외곽선과 대각선 격자를 실시간 SVG로 투영하여 원근 평면의 일관성을 검증합니다.",
        row2Title: "방향키 0.5% 미세 조정 지원",
        row2Desc: "키보드 Tab과 화살표 키로 0.5% 단위의 정밀한 미세 조작이 가능합니다.",
        actionText: "핀 포인트 정렬",
      },
      {
        name: "3×3 호모그래피 평탄화",
        title: "3×3 Projective 투영 행렬 및 양선형 픽셀 보간",
        desc: "역호모그래피 행렬과 Bilinear Interpolation으로 계단 현상 없는 매끄러운 평탄화를 수행합니다.",
        stat: "브라우저 직접 연산",
        badge: "3×3 HOMOGRAPHY",
        highlight: "3×3 투영 기하 평탄화",
        headlinePrefix: "사다리꼴 왜곡을 지우는",
        headlineSuffix: " 초고속 기하 변환.",
        subtitle: "별도 업로드 없이 브라우저 메모리 안에서 평면 직사각형으로 빠르게 펼쳐냅니다.",
        row1Title: "최적 종횡비 자동 산출",
        row1Desc: "대향변의 유클리드 거리를 기반으로 실제 문서의 자연스러운 해상도를 자동 도출합니다.",
        row2Title: "양선형(Bilinear) 픽셀 리샘플링",
        row2Desc: "회전 및 왜곡 변환 시 발생하는 계단 현상 없이 매끄러운 텍스트 윤곽선을 보존합니다.",
        actionText: "원근 평탄화 연산",
      },
      {
        name: "조명 그림자 제거 & 미백",
        title: "배경 그림자 제거 및 잉크 고대비 스캔 필터링",
        desc: "조명 불균일과 그림자를 미백 처리하고 텍스트 명암비를 극대화하여 실제 스캐너 품질을 만듭니다.",
        stat: "실시간 · 적응형 필터",
        badge: "MAGIC SCAN BLEACH",
        highlight: "조명 그림자 자동 미백",
        headlinePrefix: "어두운 방에서 찍어도 스캐너처럼",
        headlineSuffix: " 깨끗한 문서 완성.",
        subtitle: "종이의 누런 톤을 깔끔하게 제거하고 활자 잉크를 짙게 보정하여 인쇄 및 OCR 인식을 돕습니다.",
        row1Title: "매직 스캔 vs 원본 vs 흑백 복사",
        row1Desc: "스마트폰 색감 유지, 선명한 매직 스캔, 제록스 복사기 스타일 흑백 모드를 지원합니다.",
        row2Title: "+85% 잉크 명암비 극대화",
        row2Desc: "흐릿한 영수증 감열지 활자도 선명한 고대비 블랙으로 자동 부스팅합니다.",
        actionText: "스캔 필터 적용",
      },
      {
        name: "A4·신분증·영수증 규격 스냅",
        title: "국제 표준 종횡비 원클릭 자동 피팅",
        desc: "ISO 216 A4, 신분증(ID-1), 긴 영수증 등 실물 서류 규격 비율에 즉시 맞춥니다.",
        stat: "표준 규격 자동 맞춤",
        badge: "STANDARD RATIO FIT",
        highlight: "국제 표준 규격 원클릭 스냅",
        headlinePrefix: "용도에 맞춰 즉시 맞추는",
        headlineSuffix: " 다목적 문서 규격 프리셋.",
        subtitle: "출력용 A4 문서, 제출용 주민등록증·운전면허증, 정산용 세금계산서·영수증 비율로 즉각 보정합니다.",
        row1Title: "ISO 216 A4 (1:1.414) 프리셋",
        row1Desc: "관공서 및 기업 제출용 표준 A4 크기에 맞추어 왜곡 없는 비율을 유지합니다.",
        row2Title: "신분증 ID-1 (85.6×54mm) 프리셋",
        row2Desc: "신분증 사본 제출 규격에 맞추어 상하좌우 여백을 정확히 정렬합니다.",
        actionText: "규격 비율 맞춤",
      },
      {
        name: "브라우저 내보내기",
        title: "브라우저에서 바로 PNG·PDF 내보내기",
        desc: "원근 보정 결과를 브라우저에서 직접 PNG·PDF 파일로 저장합니다.",
        stat: "브라우저 처리",
        badge: "IN-BROWSER EXPORT",
        highlight: "브라우저 내 직접 처리",
        headlinePrefix: "민감한 개인정보 서류도 안심하는",
        headlineSuffix: " 고화질 직접 다운로드.",
        subtitle: "원근 보정 도구는 브라우저 안에서 직접 처리됩니다.",
        row1Title: "브라우저 내 직접 처리 (원근 보정 전용)",
        row1Desc: "원근 보정 연산은 별도 프로그램 설치 없이 브라우저 안에서 직접 수행됩니다.",
        row2Title: "고화질 PNG 및 다중 서류 번들 PDF",
        row2Desc: "압축 손실 없는 고해상도 PNG 파일 및 인쇄용 단일 PDF로 즉시 다운로드합니다.",
        actionText: "완성본 즉시 저장",
      },
    ],
    perspectiveCropSpec: {
      title: "4점 원근 왜곡 보정 및\n스마트 문서 스캐너",
      subtitle: "스마트폰으로 삐뚤게 찍은 영수증, 계약서, 신분증을 4점 핀으로 평평하게 펴고 매직 스캔 필터로 선명하게 스캔합니다.",
      badge: "4-Point Homography Warp",
      engineBadge: "브라우저 직접 처리",
      showcase: {
        beforeBadge: "비뚤어진 원본",
        beforeLabel: "스마트폰으로 비스듬히 촬영한 영수증",
        afterBadge: "매직 스캔 완료",
        afterLabel: "평탄화 및 매직 스캔 보정 완료본",
        metricTag: "브라우저 직접 보정",
      },
      differentiatorsHeadline: {
        prefix: "삐뚤어진 사진도 스캐너로 뽑은 듯,",
        highlight: "3×3 투영 기하 평탄화",
        description: "사다리꼴로 왜곡된 문서의 4개 모서리를 인식하여 정면에서 스캔한 직사각형 문서로 평평하게 펴고 그림자를 제거합니다.",
      },
      differentiators: [
        {
          tabLabel: "01. 4점 원근 보정",
          title: "3×3 Homography 기하 변환 엔진",
          desc: "삐뚤어진 영수증의 모서리 4점을 지정하면 직사각형 평면으로 보정합니다.",
          stat: "3×3 원근 보정",
          todayTitle: "기존의 단순 회전/크롭",
          todayDesc: "사다리꼴로 기운 문서를 펴지 못해 가장자리가 잘려나가거나 글씨가 기울어져 있습니다.",
          withSnapCutTitle: "SNAP CUT 원근 평탄화",
          withSnapCutDesc: "3×3 Projective Transform으로 정면에서 스캔한 것처럼 완전히 반듯하게 복원합니다.",
          badge: "HOMOGRAPHY",
        },
        {
          tabLabel: "02. 매직 스캔 필터",
          title: "그림자 제거 및 종이 미백 어댑티브 필터",
          desc: "스마트폰으로 촬영할 때 손 그림자나 방 조명으로 어두워진 배경을 깨끗이 지웁니다.",
          stat: "그림자·배경 보정",
          todayTitle: "단순 흑백 변환",
          todayDesc: "그림자가 있는 부분이 시커멓게 뭉개져 영수증 글씨를 읽을 수 없게 됩니다.",
          withSnapCutTitle: "적응형 매직 스캔",
          withSnapCutDesc: "종이 밝기와 잉크 명암을 분리하여 그림자만 제거하고 활자는 또렷하게 살립니다.",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. 브라우저 처리",
          title: "브라우저 내 직접 실행",
          desc: "원근 보정 도구는 브라우저 안에서 직접 처리됩니다.",
          stat: "브라우저 직접 처리",
          todayTitle: "클라우드 업로드 방식",
          todayDesc: "전용 스캐너 앱 설치나 유료 구독이 필요한 경우가 많습니다.",
          withSnapCutTitle: "브라우저 내 직접 처리",
          withSnapCutDesc: "별도 설치 없이 브라우저 안에서 직접 원근 보정 연산을 수행합니다.",
          badge: "PRIVACY-FIRST",
        },
      ],
      faqs: [
        {
          question: "비뚤어진 영수증이나 계약서가 정말 스캐너로 뽑은 것처럼 평평해지나요?",
          answer: "네, 4개의 모서리 핀을 영수증 꼭짓점에 맞추면 3×3 투영 행렬(Homography Matrix) 연산을 통해 사다리꼴 왜곡을 정면 직사각형으로 펼쳐냅니다.",
        },
        {
          question: "손 그림자나 조명 얼룩도 깨끗하게 제거할 수 있나요?",
          answer: "네, 내장된 '매직 스캔(Magic Scan)' 적응형 필터를 켜면 배경의 누런 조명과 손 그림자를 자동으로 미백 처리하고 글씨 잉크 명암비만 +85% 부스팅합니다.",
        },
        {
          question: "주민등록증이나 통장 사본 같은 금융 서류를 올려도 안전한가요?",
          answer: "원근 보정 도구는 브라우저 안에서 직접 처리됩니다. (서버 처리가 필요한 다른 도구는 HTTPS로 전송해 처리하며 약 1시간 후 순차적으로 자동 삭제됩니다.)",
        },
        {
          question: "A4 용지나 신분증 표준 크기로 맞출 수 있나요?",
          answer: "네, ISO 216 A4 비율(1:1.414), 신분증 ID-1(85.6×54mm), 영수증 롱 포맷 등 원클릭 규격 스냅 프리셋을 지원합니다.",
        },
        {
          question: "보정이 끝난 문서는 어떤 포맷으로 저장되나요?",
          answer: "글씨 윤곽선을 선명하게 유지하는 PNG 포맷 또는 출력용 고해상도 단일 PDF 파일로 바로 저장할 수 있습니다.",
        },
        {
          question: "하루 이용 횟수나 크기에 제한이 있나요?",
          answer: "무료로 시작할 수 있으며 플랜별 사용 한도는 요금제 페이지에서 확인하세요. 원근 보정은 브라우저 안에서 직접 처리되므로 고해상도 스마트폰 사진도 기기 사양에 맞춰 간편하게 보정할 수 있습니다.",
        },
        {
          question: "모바일 스마트폰에서도 모서리 핀을 정밀하게 맞출 수 있나요?",
          answer: "네, 손가락으로 화면을 누를 때 가려지는 영역을 확대해 주는 실시간 루페 돋보기가 작동하여 정밀하게 맞출 수 있습니다.",
        },
        {
          question: "완성된 결과물에 워터마크가 찍히나요?",
          answer: "아닙니다. 상업적, 공공기관 제출용 서류로 바로 활용하실 수 있도록 어떠한 워터마크나 광고 표식도 남기지 않습니다.",
        },
      ],
    },
    architectureTable: {
      pill: "기술 스펙 벤치마크",
      titlePrefix: "왜",
      titleHighlight: "SNAP CUT 웹 엔진",
      titleSuffix: "엔진이 기존 방식을 압도하는가",
      subtitle: "별도 프로그램 설치 없이 웹 브라우저에서 바로 미디어 변환과 편집을 시작할 수 있습니다.\n서버 처리 파일은 HTTPS로 전송되며 약 1시간 보관 후 순차적으로 자동 삭제됩니다.",
      colHeaders: {
        criteria: "비교 기준",
        snapcut: "SNAP CUT 웹 엔진",
        cloudApi: "클라우드 유료 API\n(외부 종량제 서비스)",
        opensource: "오픈소스 라이브러리\n(Python rembg)",
        manual: "수작업 펜툴\n(데스크톱 편집기)",
      },
      rows: [
        {
          criteria: "단일 누끼 처리 속도",
          snapcutMain: "빠른 처리",
          snapcutSub: "최적화 웹 파이프라인",
          cloudApiMain: "네트워크 의존",
          cloudApiSub: "네트워크 왕복 대기",
          openSourceMain: "사양 의존",
          openSourceSub: "CPU/GPU 의존",
          manualMain: "5분 ~ 15분",
          manualSub: "디자이너 수작업",
        },
        {
          criteria: "개인정보 및 보안성",
          snapcutMain: "HTTPS · 자동 삭제",
          snapcutSub: "HTTPS 전송 · 약 1시간 후 자동 삭제",
          cloudApiMain: "정책 상이",
          cloudApiSub: "외부 클라우드 전송",
          openSourceMain: "보통",
          openSourceSub: "자체 호스팅 필요",
          manualMain: "높음",
          manualSub: "로컬 PC 수작업",
        },
        {
          criteria: "최대 출력 해상도",
          snapcutMain: "4K UHD",
          snapcutSub: "고해상도 원본 비율 유지",
          cloudApiMain: "제한적",
          cloudApiSub: "고화질 시 추가 과금",
          openSourceMain: "자유",
          openSourceSub: "하드웨어 사양 의존",
          manualMain: "원본 크기 기준",
          manualSub: "원본 캔버스 유지",
        },
        {
          criteria: "잔머리·세부 엣지 보존",
          snapcutMain: "서브픽셀 분리",
          snapcutSub: "머리카락 한 올까지 검출",
          cloudApiMain: "우수",
          cloudApiSub: "서버 AI 모델 연산",
          openSourceMain: "보통",
          openSourceSub: "경계선 뭉개짐 발생",
          manualMain: "최상",
          manualSub: "작업자 숙련도 의존",
        },
        {
          criteria: "투명 유리·반사체 보정",
          snapcutMain: "알파 채널 정밀도",
          snapcutSub: "유리잔/그림자 투명도",
          cloudApiMain: "부분 지원",
          cloudApiSub: "반투명 경계 왜곡",
          openSourceMain: "미흡",
          openSourceSub: "반사체 누락 잦음",
          manualMain: "우수",
          manualSub: "수작업 마스크 분리",
        },
        {
          criteria: "대량 배치 병렬 처리",
          snapcutMain: "다중 파일 지원",
          snapcutSub: "웹 일괄 처리 파이프라인",
          cloudApiMain: "속도 저하",
          cloudApiSub: "API 동시 요청 제한",
          openSourceMain: "가능",
          openSourceSub: "멀티스레드 구현 필요",
          manualMain: "불가",
          manualSub: "1장씩 순차 작업",
        },
        {
          criteria: "설치 및 구동 환경",
          snapcutMain: "즉시 사용",
          snapcutSub: "설치 없는 웹 브라우저 실행",
          cloudApiMain: "가입 필요",
          cloudApiSub: "API 키 발급 및 결제",
          openSourceMain: "복잡",
          openSourceSub: "Python/CUDA 환경 구축",
          manualMain: "무거움",
          manualSub: "전문 소프트웨어 구독",
        },
        {
          criteria: "서버 및 인프라 의존성",
          snapcutMain: "무설치 웹 운영",
          snapcutSub: "HTTPS 전송 · ~1시간 후 삭제",
          cloudApiMain: "의존적",
          cloudApiSub: "서버 장애 시 중단",
          openSourceMain: "의존적",
          openSourceSub: "자체 인프라 서버 비용",
          manualMain: "독립",
          manualSub: "로컬 PC 단독 구동",
        },
        {
          criteria: "이용 요금 및 과금 체계",
          snapcutMain: "일일 무료 한도 제공",
          snapcutSub: "무료 기본 제공 · PRO 확장",
          cloudApiMain: "종량제 과금",
          cloudApiSub: "크레딧·건당 과금",
          openSourceMain: "서버 비용",
          openSourceSub: "호스팅 유지비 발생",
          manualMain: "구독료 발생",
          manualSub: "월 3만원+ 라이선스",
        },
      ],
    },
    proTips: {
      badge: "Pro Image Workflow",
      headlineMain: "전문가가 전하는",
      headlineHighlight: "고해상도 이미지 처리",
      headlineSuffix: "실전 노하우",
      subtitle: "원본 파일 보관, 출력 형식 선택, 결과 확인까지 미디어 작업 전후에 유용한 실전 가이드입니다.",
      quoteTitle: "“작업 전 원본 백업과 출력 형식만 챙겨도,",
      quoteHighlight: "불필요한 재작업 없이 깔끔한 결과물을 얻을 수 있습니다.",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "작업 전 원본 파일 따로 보관하기",
          desc: "편집이나 압축을 여러 번 반복하면 품질이 떨어질 수 있으므로, 원본 파일은 별도 폴더에 보관해 두고 작업하는 것이 안전합니다.",
        },
        {
          num: "02",
          title: "사용 목적에 맞는 출력 형식 선택",
          desc: "웹 업로드용 경량 포맷과 보관·인쇄용 고품질 포맷 등 활용 목적에 맞춰 확장자와 옵션을 고르면 효율적입니다.",
        },
        {
          num: "03",
          title: "다운로드 후 결과 파일 열어 최종 확인",
          desc: "저장이 끝난 파일은 공유하거나 제출하기 전에 해상도, 용량, 재생·서식 상태를 직접 열어 한 번 더 점검합니다.",
        },
      ],
      gear: {
        categoryBadge: "PRO WORKSPACE GEAR",
        title: "고속 외장 NVMe SSD (1TB~2TB)",
        desc: "원본 미디어 파일과 작업 결과물을 별도로 백업하고 여러 기기에서 빠르게 옮길 수 있는 휴대용 외장 SSD입니다.",
        specs: ["USB-C 고속 데이터 전송", "방열 알루미늄 케이스", "PC·모바일 기기 호환"],
        buttonText: "외장 SSD 최저가 확인하기",
        disclosure: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} 자주 묻는 질문`,
      headerDesc: "상업적 이용, 보안 정책, 세부 기능에 대해 가장 많이 주시는 질문들을 모았습니다.",
      securityBadge: "HTTPS · 1h TTL",
      securityTitle: "HTTPS 암호화 전송 · 약 1시간 후 자동 삭제",
      securityDesc: "대부분의 도구는 파일을 서버로 전송해 처리하며, 업로드 및 결과 파일은 다운로드 제공을 위해 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.",
      securityChecks: [
        "HTTPS 암호화 구간 전송",
        "업로드·결과 파일 약 1시간 후 순차 자동 삭제",
        "브라우저 단독 처리: 원근 보정·QR 생성·PDF 서명",
      ],
      hubBackLink: "전체 254+ 미디어 도구 허브 보기",
    },
  },

  // ── English (en - Global Default) ──────────────────────────────────
  en: {
    advancedSettings: {
      title: "Advanced Settings",
      badge: "CONVERTIO PRO",
      videoSubtitle: "Fine-tune codec, CRF bitrate, framerate (FPS), and resolution",
      audioSubtitle: "Adjust bitrate, sample rate (Hz), audio channels, and normalization",
      imagePdfSubtitle: "Print DPI standard, JPEG quality compression, metadata preservation",
      collapse: "Collapse",
      expand: "Expand",
      videoCodec: "Video Codec",
      codecH264: "H.264 / AVC (Maximum Compatibility Standard)",
      codecVP9: "VP9 (YouTube / High Compression WebM)",
      codecCopy: "Stream Copy (No Re-encoding)",
      targetResolution: "Target Resolution",
      resOriginal: "Keep Original Resolution",
      res1080p: "1080p FHD (1920×1080)",
      res720p: "720p HD (1280×720)",
      res480p: "480p SD (854×480)",
      crfQuality: "Compression Quality / Constant Rate Factor (CRF)",
      crfUltra: "Ultra Quality (CRF 18)",
      crfHigh: "High Quality (CRF 23 - Recommended)",
      crfStandard: "Standard Compression (CRF 28)",
      crfLight: "Lightweight Compression (CRF 33)",
      crfHint: "Lower CRF values preserve pristine visual clarity, while higher values significantly shrink file size.",
      fpsLimit: "Framerate (FPS)",
      fpsOriginal: "Keep Original Framerate",
      audioChannels: "Audio Channels",
      stereo: "Stereo 2.0",
      mono: "Mono 1.0",
      audioBitrate: "Audio Bitrate",
      bitrate320k: "320 kbps (Studio Master Quality)",
      bitrate256k: "256 kbps (High Fidelity Standard)",
      bitrate192k: "192 kbps (General Recommended)",
      bitrate128k: "128 kbps (Lightweight Web)",
      sampleRate: "Sample Rate",
      loudnormTitle: "Loudnorm Volume Normalization",
      loudnormDesc: "Balances fluctuating audio volume to EBU R128 international broadcast standards.",
      printDpi: "Print & Display Standards (DPI)",
      dpi300: "300 DPI (High-Quality Print & Publishing)",
      dpi150: "150 DPI (Web & Digital Document Standard)",
      dpi72: "72 DPI (Lightweight Screen Standard)",
      qualitySlider: "Image Output Quality",
      qualityHint: "Keeping quality above 80% reduces file size while preserving clear visual detail.",
      stripExifTitle: "Remove Image Metadata",
      stripExifDesc: "Purges sensitive private data including capture date, GPS coordinates, and camera model.",
      losslessTitle: "High-Quality Compression",
      losslessDesc: "Preserves high visual fidelity while reducing output file size.",
    },
    audioWaveform: {
      loading: "Loading audio waveform...",
      selectionTrim: "Trim Selected Range",
      loopPlayback: "Loop Selected Range",
      playSelection: "Play Selection",
      pause: "Pause",
      playEntire: "Play Entire Audio",
      startPoint: "Start Point",
      endPoint: "End Point",
      duration: "Total Duration",
      selectedDuration: "Selected Length",
      presetsTitle: "Short-form Presets",
      preset15s: "15s Reels / Shorts",
      preset30s: "30s Highlight",
      preset60s: "60s Full Clip",
      presetCustom: "Custom Selection",
      nudgeBack: "Nudge Back 0.5s",
      nudgeForward: "Nudge Forward 0.5s",
      readyMsg: "Drag the handles along the waveform to set your trim range.",
      dragHandleHint: "Drag the amber handles or click and drag the center bar to move.",
    },
    perspectiveCropPipeline: [
      {
        name: "4-Point Corner Tracking",
        title: "Interactive 4-Point Corner Tracking with Floating Loupe",
        desc: "Pinpoint corner boundaries accurately using a floating magnifier loupe.",
        stat: "High-Precision · Subpixel",
        badge: "SUBPIXEL PIN LOUPE",
        highlight: "Floating Magnifier Loupe",
        headlinePrefix: "Unobstructed view with",
        headlineSuffix: " precision viewfinder.",
        subtitle: "A real-time magnifying loupe renders above your touch or cursor for accurate receipt corners.",
        row1Title: "Magnetic Boundary Snap & Guidelines",
        row1Desc: "Projects real-time SVG grid and diagonals to verify planar perspective alignment.",
        row2Title: "Keyboard 0.5% Micro-Nudge",
        row2Desc: "Use Tab and arrow keys for 0.5% incremental micro-adjustments.",
        actionText: "Align Pins",
      },
      {
        name: "3×3 Homography Warp",
        title: "3×3 Projective Transformation Matrix & Bilinear Resampling",
        desc: "Flawlessly unfolds trapezoids into planar rectangles with inverse homography and bilinear interpolation.",
        stat: "In-Browser Warp",
        badge: "3×3 HOMOGRAPHY",
        highlight: "Flawless 3×3 Projective Planarization",
        headlinePrefix: "Eliminate trapezoid distortion with",
        headlineSuffix: " high-speed geometric warping.",
        subtitle: "Unfolds skewed documents into crisp orthogonal rectangles directly in browser memory.",
        row1Title: "Automated Aspect Ratio Derivation",
        row1Desc: "Derives true document proportions based on Euclidean distances of opposing edges.",
        row2Title: "Bilinear Pixel Interpolation",
        row2Desc: "Smooths typography contours and eliminates stair-stepping during geometric rotation.",
        actionText: "Compute Planar Warp",
      },
      {
        name: "Shadow Bleach & Magic Scan",
        title: "Ambient Shadow Removal & High-Contrast Ink Boost",
        desc: "Bleaches uneven ambient lighting shadows and amplifies typography contrast to match true optical scanner quality.",
        stat: "Real-Time · Adaptive Filter",
        badge: "MAGIC SCAN BLEACH",
        highlight: "Automated Shadow Bleaching",
        headlinePrefix: "Scanner-grade clarity even from",
        headlineSuffix: " dimly lit smartphone shots.",
        subtitle: "Purges yellowed paper tones and thickens faded thermal ink for superior printing and OCR readout.",
        row1Title: "Magic Scan vs Original vs B&W Copy",
        row1Desc: "Supports authentic color retention, vibrant Magic Scan, and Xerox-style black-and-white photocopy modes.",
        row2Title: "+85% Ink Contrast Maximization",
        row2Desc: "Automatically boosts faint thermal receipt text into rich, crisp high-contrast black.",
        actionText: "Apply Scan Filter",
      },
      {
        name: "Standard Document Ratio Snap",
        title: "One-Click Fitting for International Paper Standards",
        desc: "Instantly matches official paper standards including ISO 216 A4, ID Cards (ID-1), and thermal receipts.",
        stat: "Standard Ratios Auto-Fit",
        badge: "STANDARD RATIO FIT",
        highlight: "One-Click International Ratio Fit",
        headlinePrefix: "Instantly adapt to",
        headlineSuffix: " versatile document presets.",
        subtitle: "Corrects proportions for official A4 submissions, government ID cards, driver licenses, and tax receipts.",
        row1Title: "ISO 216 A4 (1:1.414) Preset",
        row1Desc: "Maintains standard aspect ratio for corporate, academic, and government document filings.",
        row2Title: "ID-1 Card (85.6×54mm) Preset",
        row2Desc: "Aligns margins precisely to standard national identification and credit card formats.",
        actionText: "Fit Standard Ratio",
      },
      {
        name: "In-Browser Export",
        title: "Instant Privacy-First Client-Side Export",
        desc: "Saves receipts, forms, and scanned pages as high-quality PNG and PDF directly in your browser.",
        stat: "In-Browser Export",
        badge: "IN-BROWSER EXPORT",
        highlight: "Privacy-First Hybrid Security",
        headlinePrefix: "Total peace of mind with",
        headlineSuffix: " direct browser downloads.",
        subtitle: "Perspective Crop runs directly inside your browser without software installation.",
        row1Title: "0-Byte Server Egress (Privacy-First Protection)",
        row1Desc: "Perspective correction runs directly in your browser without software installation.",
        row2Title: "High-Quality PNG & Multi-Document PDF",
        row2Desc: "Export crisp, uncompressed PNG files or compile multipage documents into print-ready PDF bundles.",
        actionText: "Save Final Document",
      },
    ],
    perspectiveCropSpec: {
      title: "4-Point Perspective Warp &\nSmart Document Scanner",
      subtitle: "Straighten skewed receipts, contracts, and IDs shot from an angle using interactive 4-point corner pins and adaptive magic scan bleaching.",
      badge: "4-Point Homography Warp",
      engineBadge: "In-Browser Processing",
      showcase: {
        beforeBadge: "SKEWED ORIGINAL",
        beforeLabel: "Receipt shot from an oblique angle",
        afterBadge: "FLATTENED SCAN",
        afterLabel: "Straightened & Magic Scan Enhanced",
        metricTag: "In-Browser Warp",
      },
      differentiatorsHeadline: {
        prefix: "Like a flatbed scanner from an oblique photo,",
        highlight: "Flawless 3×3 Projective Homography",
        description: "Detects document corners, corrects trapezoidal perspective distortion, and cleans up uneven shadows in your browser.",
      },
      differentiators: [
        {
          tabLabel: "01. 4-Point Warp",
          title: "3×3 Homography Geometric Engine",
          desc: "Pinpoint 4 corners of skewed receipts to restore a mathematically flat rectangular plane.",
          stat: "3×3 Perspective Warp",
          todayTitle: "Legacy Rotate & Crop",
          todayDesc: "Cannot correct trapezoidal skew, clipping borders and leaving tilted text lines.",
          withSnapCutTitle: "SNAP CUT Homography",
          withSnapCutDesc: "Uses 3×3 projective transform to achieve genuine flatbed-scanned alignment.",
          badge: "HOMOGRAPHY",
        },
        {
          tabLabel: "02. Magic Bleach",
          title: "Shadow Removal & Paper Bleaching Filter",
          desc: "Cleanses room lighting shadows and paper yellowness while boosting dark ink contrast.",
          stat: "Shadow Cleanup",
          todayTitle: "Crude Grayscale Conversion",
          todayDesc: "Shadows turn into muddy black smudges, rendering small receipt print illegible.",
          withSnapCutTitle: "Adaptive Magic Scan",
          withSnapCutDesc: "Separates paper luminance from ink density, bleaching shadows while sharpening text.",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. In-Browser Processing",
          title: "Instant In-Browser Execution & Privacy-First Privacy",
          desc: "Confidential financial statements, agreements, and IDs is never permanently stored.",
          stat: "Browser-Only · No Server Upload",
          todayTitle: "Cloud Upload Platforms",
          todayDesc: "Sensitive records are transmitted to third-party servers, posing privacy risks and fees.",
          withSnapCutTitle: "Browser-Only Processing",
          withSnapCutDesc: "Perspective Crop runs directly in your browser with no software installation.",
          badge: "PRIVACY-FIRST",
        },
      ],
      faqs: [
        {
          question: "Can skewed receipts or contracts really become as flat as a physical scanner?",
          answer: "Yes. By aligning 4 corner pins with document corners, our 3×3 Projective Homography engine unrolls trapezoid skews into a flat front-facing rectangle.",
        },
        {
          question: "Can it remove phone shadows and uneven room lights?",
          answer: "Yes. Enabling the built-in 'Magic Scan' adaptive filter automatically bleaches background paper shadows while boosting ink contrast by +85%.",
        },
        {
          question: "Is it safe to scan sensitive personal IDs or banking records?",
          answer: "Most tools upload your file to our server over HTTPS for processing. Uploaded and output files are automatically deleted after about 1 hour.",
        },
        {
          question: "Can I snap documents to standard A4 or ID card dimensions?",
          answer: "Yes. We provide 1-click snap presets for ISO 216 A4 (1:1.414), ID-1 cards (85.6×54mm), and extended receipt rolls.",
        },
        {
          question: "What file formats can I download?",
          answer: "You can download crisp PNG images or multi-page high-resolution print-ready PDF files.",
        },
        {
          question: "Are there daily limits or maximum file sizes?",
          answer: "Perspective Crop runs directly in your browser memory and handles high-resolution smartphone photos without software install.",
        },
        {
          question: "Can I adjust corner pins accurately on mobile touchscreen devices?",
          answer: "Yes. A real-time floating loupe magnifier appears above your fingertip for fine corner adjustments.",
        },
        {
          question: "Is there any watermark on the output?",
          answer: "No. SNAP CUT outputs clean images without watermarks for everyday office and document workflows.",
        },
      ],
    },
    architectureTable: {
      pill: "TECHNICAL BENCHMARK",
      titlePrefix: "Why",
      titleHighlight: "SNAP CUT 웹 엔진",
      titleSuffix: "Outperforms Traditional Solutions",
      subtitle: "Run media conversion and editing directly from your web browser with no software install.\nServer-processed files are transferred over HTTPS and automatically deleted after about 1 hour.",
      colHeaders: {
        criteria: "Comparison Criteria",
        snapcut: "SNAP CUT 웹 엔진",
        cloudApi: "Paid Cloud API\n(remove.bg, etc.)",
        opensource: "Open-Source Libs\n(Python rembg)",
        manual: "Manual Pen Tool\n(Desktop Editor)",
      },
      rows: [
        {
          criteria: "Processing Speed",
          snapcutMain: "Fast Processing",
          snapcutSub: "Optimized Web Pipeline",
          cloudApiMain: "Network-dependent",
          cloudApiSub: "Network Roundtrip Delay",
          openSourceMain: "Hardware-dependent",
          openSourceSub: "CPU/GPU Dependent",
          manualMain: "5m ~ 15m",
          manualSub: "Manual Designer Labor",
        },
        {
          criteria: "Privacy & Security",
          snapcutMain: "HTTPS · Auto-Delete",
          snapcutSub: "HTTPS · Auto-Deleted (~1h)",
          cloudApiMain: "Vulnerable",
          cloudApiSub: "External Cloud Transfer",
          openSourceMain: "Moderate",
          openSourceSub: "Requires Self-Hosting",
          manualMain: "High",
          manualSub: "Desktop Manual Work",
        },
        {
          criteria: "Max Resolution",
          snapcutMain: "4K UHD",
          snapcutSub: "High-Res Original Ratio",
          cloudApiMain: "Restricted",
          cloudApiSub: "Upsell for Full-Res",
          openSourceMain: "Flexible",
          openSourceSub: "Hardware Dependent",
          manualMain: "Original Canvas",
          manualSub: "Original Canvas Maintained",
        },
        {
          criteria: "Hair & Fine Edge Detail",
          snapcutMain: "Subpixel Alpha",
          snapcutSub: "Preserves Stray Hair Strands",
          cloudApiMain: "Excellent",
          cloudApiSub: "Server AI Processing",
          openSourceMain: "Fair",
          openSourceSub: "Occasional Edge Blurring",
          manualMain: "Best",
          manualSub: "Operator Skill Dependent",
        },
        {
          criteria: "Glass & Reflection Alpha",
          snapcutMain: "High Precision",
          snapcutSub: "Translucent Glass Retained",
          cloudApiMain: "Partial",
          cloudApiSub: "Translucent Edge Skew",
          openSourceMain: "Poor",
          openSourceSub: "Reflections Often Erased",
          manualMain: "Good",
          manualSub: "Manual Mask Tuning",
        },
        {
          criteria: "Batch Parallel Execution",
          snapcutMain: "50+ Photos",
          snapcutSub: "Browser Worker Parallelism",
          cloudApiMain: "Throttled",
          cloudApiSub: "Strict API Concurrency Limit",
          openSourceMain: "Capable",
          openSourceSub: "Requires Thread Setup",
          manualMain: "N/A",
          manualSub: "One-by-One Manual Workflow",
        },
        {
          criteria: "Setup & Runtime",
          snapcutMain: "Instant Browser Run",
          snapcutSub: "No-Install Web App",
          cloudApiMain: "Signup Required",
          cloudApiSub: "API Keys & Card Required",
          openSourceMain: "Complex",
          openSourceSub: "Python/CUDA Environment Setup",
          manualMain: "Heavy",
          manualSub: "Desktop Software Subscription",
        },
        {
          criteria: "Server Dependency",
          snapcutMain: "Enterprise Isolated",
          snapcutSub: "HTTPS · Auto-Deleted (~1h)",
          cloudApiMain: "Cloud Dependent",
          cloudApiSub: "Outage Prone",
          openSourceMain: "Self-Hosted",
          openSourceSub: "Hosting Costs Incurred",
          manualMain: "Independent",
          manualSub: "Desktop App Driven",
        },
        {
          criteria: "Pricing & Billing",
          snapcutMain: "Daily Free Quota",
          snapcutSub: "Free Tier + Optional PRO",
          cloudApiMain: "Metered Pay-Per-Image",
          cloudApiSub: "Per-Image Credit Pricing",
          openSourceMain: "Self-Hosting Cost",
          openSourceSub: "Cloud GPU Incurred",
          manualMain: "Costly Subscription",
          manualSub: "$30+/mo Licensing",
        },
      ],
    },
    proTips: {
      badge: "Pro Image Workflow",
      headlineMain: "Professional Guide to",
      headlineHighlight: "Media File Workflow",
      headlineSuffix: "& Practical Tips",
      subtitle: "Practical workflow habits to keep original files safe and choose the right output settings.",
      quoteTitle: "“Keeping a backup and checking output settings",
      quoteHighlight: "helps you avoid unnecessary rework every time.",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "Keep a Separate Copy of Your Original File",
          desc: "Repeated compression or edits can gradually reduce quality, so keeping the original file in a separate folder is always safer.",
        },
        {
          num: "02",
          title: "Choose Formats Matched to Your Destination",
          desc: "Pick lightweight web formats for faster uploads, or standard print and archive formats when preserving detail matters most.",
        },
        {
          num: "03",
          title: "Inspect the Output File Before Sharing",
          desc: "Open the downloaded result to verify file size, resolution, layout, or playback before uploading or sending it.",
        },
      ],
      gear: {
        categoryBadge: "PRO WORKSPACE GEAR",
        title: "Portable External NVMe SSD (1TB–2TB)",
        desc: "A compact external SSD for backing up original media files and moving large project folders smoothly across devices.",
        specs: ["Fast USB-C Data Transfer", "Aluminum Heat-Dissipation Body", "PC & Mobile Compatible"],
        buttonText: "Check Best Price on Amazon",
        disclosure: "* As an Amazon Associate, we earn from qualifying purchases.",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} Frequently Asked Questions`,
      headerDesc: "Curated answers regarding commercial rights, privacy policies, and technical specifications.",
      securityBadge: "HTTPS · 1h TTL",
      securityTitle: "HTTPS Encrypted · Auto-Delete (~1h)",
      securityDesc: "Most tools process files on SNAP CUT servers over HTTPS. Uploaded and output files are stored for approximately 1 hour to provide downloads and then automatically deleted sequentially.",
      securityChecks: [
        "Encrypted transfer over HTTPS",
        "Auto-deleted sequentially after ~1 hour",
        "Browser-only tools: Perspective Crop, QR Generator, Sign PDF",
      ],
      hubBackLink: "Browse All 254+ Media Tools Hub",
    },
  },

  // ── 日本語 (Japanese - ja) ──────────────────────────────────────────
  ja: {
    advancedSettings: {
      title: "エキスパート詳細設定 (Advanced Settings)",
      badge: "CONVERTIO PRO",
      videoSubtitle: "コーデック、CRFビットレート、フレームレート(fps)、解像度の精密調整",
      audioSubtitle: "ビットレート、サンプリングレート(Hz)、オーディオチャンネル、音量均一化",
      imagePdfSubtitle: "DPI印刷規格、JPEG品質圧縮、メタデータ保護",
      collapse: "閉じる",
      expand: "開く",
      videoCodec: "ビデオコーデック (Video Codec)",
      codecH264: "H.264 / AVC (最大互換性標準)",
      codecVP9: "VP9 (YouTube / 高圧縮 WebM)",
      codecCopy: "ストリームコピー (再エンコードなし)",
      targetResolution: "目標解像度 (Resolution)",
      resOriginal: "元の解像度を維持 (Original)",
      res1080p: "1080p FHD (1920×1080)",
      res720p: "720p HD (1280×720)",
      res480p: "480p SD (854×480)",
      crfQuality: "圧縮品質 / 画質係数 (CRF)",
      crfUltra: "最高画質 (CRF 18)",
      crfHigh: "高画質 (CRF 23 - 推奨)",
      crfStandard: "標準圧縮 (CRF 28)",
      crfLight: "超軽量圧縮 (CRF 33)",
      crfHint: "CRF値が低いほど元の画質が忠実に維持され、高いほどファイルサイズが劇的に縮小されます。",
      fpsLimit: "フレームレート (FPS)",
      fpsOriginal: "元のフレームレートを維持",
      audioChannels: "オーディオチャンネル",
      stereo: "ステレオ 2.0 (Stereo)",
      mono: "モノラル 1.0 (Mono)",
      audioBitrate: "音声ビットレート (Bitrate)",
      bitrate320k: "320 kbps (スタジオ最高音質)",
      bitrate256k: "256 kbps (高品位標準)",
      bitrate192k: "192 kbps (一般推奨)",
      bitrate128k: "128 kbps (軽量Web向け)",
      sampleRate: "サンプリングレート (Sample Rate)",
      loudnormTitle: "Loudnorm 音量均一化",
      loudnormDesc: "EBU R128放送規格に準拠し、バラつく音声の音量を一定に整えます。",
      printDpi: "印刷・表示規格 (DPI)",
      dpi300: "300 DPI (高品質印刷・出版規格)",
      dpi150: "150 DPI (Web・デジタル文書標準)",
      dpi72: "72 DPI (軽量画面標準)",
      qualitySlider: "画像出力品質 (Quality)",
      qualityHint: "品質を80%以上に保つことで、見た目の劣化なくファイルサイズを50〜70%削減できます。",
      stripExifTitle: "画像メタデータ整理",
      stripExifDesc: "撮影日時、GPS位置情報、カメラ機種などの個人情報を安全に消去します。",
      losslessTitle: "高品質圧縮",
      losslessDesc: "画質をできるだけ保ちながらファイルサイズを抑えます。",
    },
    audioWaveform: {
      loading: "音声波形を読み込み中...",
      selectionTrim: "選択範囲をトリミング",
      loopPlayback: "選択範囲をループ再生",
      playSelection: "選択範囲を再生",
      pause: "一時停止",
      playEntire: "全体を再生",
      startPoint: "開始位置",
      endPoint: "終了位置",
      duration: "総再生時間",
      selectedDuration: "選択された長さ",
      presetsTitle: "ショート動画プリセット",
      preset15s: "15秒 リール/Shorts",
      preset30s: "30秒 ハイライト",
      preset60s: "60秒 フルクリップ",
      presetCustom: "カスタム指定",
      nudgeBack: "0.5秒 戻す",
      nudgeForward: "0.5秒 進める",
      readyMsg: "波形のハンドルをドラッグしてカット範囲を指定してください。",
      dragHandleHint: "左右のアンバーハンドルをドラッグするか、中央バーを掴んで移動してください。",
    },
    perspectiveCropPipeline: [
      {
        name: "4点コーナー追従ピン",
        title: "対話型4点コーナーピン配置＆フローティング拡大ルーペ",
        desc: "拡大ルーペ（拡大鏡）で書類の四隅を正確に指定します。",
        stat: "高精度 · サブピクセル",
        badge: "SUBPIXEL PIN LOUPE",
        highlight: "フローティング拡大ルーペ",
        headlinePrefix: "指に隠れない快適な",
        headlineSuffix: " 精密ファインダービュー。",
        subtitle: "タッチやドラッグ時に上部にリアルタイム拡大鏡が表示され、領収書の角を正確に捉えます。",
        row1Title: "マグネット式境界スナップ＆ガイドライン",
        row1Desc: "文書の輪郭線と対角グリッドをリアルタイムSVGで投影し、平面の一貫性を検証します。",
        row2Title: "キーボード 0.5% 微調整対応",
        row2Desc: "Tabキーと矢印キーを使って0.5%刻みの精密な位置調整が可能です。",
        actionText: "ピン位置を揃える",
      },
      {
        name: "3×3ホモグラフィ平面化",
        title: "3×3射影変換行列＆バイリニア補間",
        desc: "逆ホモグラフィ行列とバイリニア補間により、ジャギーのない滑らかな平面展開を実行します。",
        stat: "ブラウザ内直接処理",
        badge: "3×3 HOMOGRAPHY",
        highlight: "完璧な3×3射影幾何フラット化",
        headlinePrefix: "台形歪みを消し去る",
        headlineSuffix: " 超高速ジオメトリ変換。",
        subtitle: "外部送信なしで、ブラウザメモリ内で素早く直角の長方形に展開します。",
        row1Title: "最適アスペクト比の自動算出",
        row1Desc: "対辺のユークリッド距離に基づいて書類本来の自然な縦横比を自動導出します。",
        row2Title: "バイリニア(Bilinear)画素リサンプリング",
        row2Desc: "回転や歪み補正時に発生するギザギザを抑え、文字の輪郭をクリアに保ちます。",
        actionText: "平面化演算を実行",
      },
      {
        name: "照明の影除去＆美白",
        title: "影の自動除去＆インク高コントラストスキャンフィルター",
        desc: "不均一な照明の影を美白処理し、文字のコントラストを最大化して実物スキャナー品質に仕上げます。",
        stat: "リアルタイム · 適応フィルター",
        badge: "MAGIC SCAN BLEACH",
        highlight: "照明の影を自動美白",
        headlinePrefix: "暗い部屋で撮ってもスキャナーのように",
        headlineSuffix: " 鮮明な書類を完成。",
        subtitle: "紙の黄ばみをクリアに除去し、薄れた印字を濃く補正して印刷やOCR認識を向上させます。",
        row1Title: "マジックスキャン vs 原本 vs 白黒コピー",
        row1Desc: "スマホの自然な色合い、鮮明なマジックスキャン、コピー機風の白黒モードに対応します。",
        row2Title: "+85% インクコントラスト最大化",
        row2Desc: "薄れたレシート感熱紙の印字もくっきりとした濃いブラックへと自動ブーストします。",
        actionText: "スキャンフィルター適用",
      },
      {
        name: "A4・身分証・レシート規格スナップ",
        title: "国際標準規格アスペクト比のワンクリックスナップ",
        desc: "ISO 216 A4、身分証明書(ID-1)、縦長レシートなど実物書類の比率に即座にフィッティングします。",
        stat: "標準比率オートフィット",
        badge: "STANDARD RATIO FIT",
        highlight: "国際標準規格ワンクリックスナップ",
        headlinePrefix: "用途に合わせて瞬時に合わせる",
        headlineSuffix: " 多目的書類プリセット。",
        subtitle: "提出用A4書類、マイナンバーカードや免許証、経費精算用レシートの比率に即時補正します。",
        row1Title: "ISO 216 A4 (1:1.414) プリセット",
        row1Desc: "公的機関やビジネス提出用の標準A4サイズに合わせて歪みのない比率を保ちます。",
        row2Title: "身分証 ID-1 (85.6×54mm) プリセット",
        row2Desc: "身分証コピー提出規格に合わせて上下左右の余白を正確に整えます。",
        actionText: "規格比率に合わせる",
      },
      {
        name: "ブラウザ内直接保存",
        title: "ブラウザ内でPNG・PDFを直接保存",
        desc: "機密性の高い個人情報や領収書も外部送信なしに端末内で安全にPNG・PDFとして保存します。",
        stat: "高速 · 原本非保存",
        badge: "IN-BROWSER EXPORT",
        highlight: "原本非保存・プライバシー保護",
        headlinePrefix: "機密書類も安心してダウンロードできる",
        headlineSuffix: " ロスレス安全保存。",
        subtitle: "遠近補正ツールはブラウザ内で直接処理されます。",
        row1Title: "原本非保存セキュリティ",
        row1Desc: "遠近補正の演算は別ソフトのインストール不要でブラウザ内で直接実行されます。",
        row2Title: "可逆PNG＆複数書類バンドルPDF",
        row2Desc: "圧縮劣化のない高解像度PNGファイルや印刷用PDFとして即時ダウンロードできます。",
        actionText: "完成書類を保存",
      },
    ],
    perspectiveCropSpec: {
      title: "4点透視歪み補正＆\nスマートドキュメントスキャナー",
      subtitle: "スマホで斜めに撮影したレシート、契約書、身分証の4隅を指定し、フラットな平面に補正してマジックスキャンで鮮明化します。",
      badge: "4-Point Homography Warp",
      engineBadge: "ブラウザ内処理",
      showcase: {
        beforeBadge: "斜めの原本",
        beforeLabel: "スマホで斜めに撮影したレシート",
        afterBadge: "スキャン完了",
        afterLabel: "平面化＆マジックスキャン補正完了",
        metricTag: "ブラウザ内補正",
      },
      differentiatorsHeadline: {
        prefix: "斜め写真もスキャナーのように、",
        highlight: "完璧な3×3射影幾何平面化",
        description: "台形に歪んだ書類の4隅を認識し、正面からスキャンしたような長方形の文書へとまっすぐに伸ばし、照明の影を除去します。",
      },
      differentiators: [
        {
          tabLabel: "01. 4点透視補正",
          title: "3×3 ホモグラフィ幾何変換エンジン",
          desc: "歪んだレシートの4隅を指定すると、完璧な長方形の平面へと復元します。",
          stat: "3×3 遠近補正",
          todayTitle: "従来の単純回転・クロップ",
          todayDesc: "台形に傾いた書類を補正できず、端が切れたり文字が傾いたままになります。",
          withSnapCutTitle: "SNAP CUT 透視平面化",
          withSnapCutDesc: "3×3射影変換により、正面からフラットスキャナーで読み取ったかのように正確に復元します。",
          badge: "HOMOGRAPHY",
        },
        {
          tabLabel: "02. マジックスキャン",
          title: "影除去＆用紙美白アダプティブフィルター",
          desc: "スマホ撮影時に手や室内の照明で暗くなった背景をクリアに白く補正します。",
          stat: "影・背景補正",
          todayTitle: "単純な白黒変換",
          todayDesc: "影のある部分が黒く潰れてしまい、レシートの文字が読めなくなります。",
          withSnapCutTitle: "適応型マジックスキャン",
          withSnapCutDesc: "用紙の明るさとインクのコントラストを分離し、影だけを除去して文字を鮮明に残します。",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. ブラウザ内処理",
          title: "ブラウザ内即時実行＆完全プライバシー保護",
          desc: "通帳のコピー、契約書、身分証明書などの機密書類が外部サーバーに送信されません。",
          stat: "ブラウザ内処理",
          todayTitle: "クラウドアップロード方式",
          todayDesc: "個人情報を含む書類が外部サーバーに保存され、情報漏洩リスクと課金が発生します。",
          withSnapCutTitle: "ブラウザ内処理",
          withSnapCutDesc: "遠近補正はユーザーのブラウザ内で直接処理されるため、インストール不要ですぐに使えます。",
          badge: "PRIVACY-FIRST",
        },
      ],
      faqs: [
        {
          question: "斜めに撮ったレシートや契約書が本当にスキャナーのように真っ直ぐになりますか？",
          answer: "はい。書類の4つの角にピンを合わせると、3×3射影行列（ホモグラフィ）演算によって台形の歪みを正面長方形へと展開します。",
        },
        {
          question: "手の影や室内の照明ムラも綺麗に消せますか？",
          answer: "はい、内蔵の「マジックスキャン（Magic Scan）」フィルターを有効にすると、紙の黄ばみや手の影を自動的に美白し、文字の黒インクコントラストを+85%引き上げます。",
        },
        {
          question: "身分証明書や通帳コピーなどの機密文書をアップロードしても安全ですか？",
          answer: "遠近補正ツールはブラウザ内で直接処理されます（サーバー処理が必要な他のツールはHTTPS通信で処理し、約1時間後に順次自動削除されます）。",
        },
        {
          question: "A4用紙や身分証明書の国際標準サイズに合わせられますか？",
          answer: "はい、ISO 216 A4比率（1:1.414）、運転免許証・マイナンバーカード規格（ID-1: 85.6×54mm）、レシート縦長規格などのワンクリックスナッププリセットを搭載しています。",
        },
        {
          question: "補正後の書類はどのファイル形式で保存できますか？",
          answer: "文字の輪郭が劣化しない可逆PNG形式、または印刷に最適な高解像度PDFファイルとして即座にダウンロードできます。",
        },
        {
          question: "1日の利用回数やファイルサイズに制限はありますか？",
          answer: "遠近補正はブラウザメモリ内で直接動作し、高解像度のスマホ写真もインストール不要で処理できます。",
        },
        {
          question: "スマートフォンの画面でも4隅のピンを正確に指定できますか？",
          answer: "はい、画面をタッチした際に指で隠れる部分を映し出すリアルタイム拡大ルーペが作動し、細かく調整できます。",
        },
        {
          question: "出力された画像に透かし（ウォーターマーク）は入りますか？",
          answer: "いいえ、公的機関やビジネス提出用書類としてそのままご利用いただけるよう、透かしや広告ロゴは一切入りません。",
        },
      ],
    },
    architectureTable: {
      pill: "技術スペックベンチマーク",
      titlePrefix: "なぜ",
      titleHighlight: "SNAP CUT 웹 엔진",
      titleSuffix: "エンジンが従来手法を圧倒するのか",
      subtitle: "ソフトのインストール不要でWebブラウザからすぐに変換・編集できます。\nサーバー処理ファイルはHTTPSで転送され、約1時間保管後に順次自動削除されます。",
      colHeaders: {
        criteria: "比較基準",
        snapcut: "SNAP CUT 웹 엔진",
        cloudApi: "クラウド有料API\n(remove.bgなど)",
        opensource: "オープンソース\n(Python rembg)",
        manual: "手動ペンスケッチ\n(デスクトップ編集)",
      },
      rows: [
        {
          criteria: "処理速度",
          snapcutMain: "高速処理",
          snapcutSub: "最適化Webパイプライン",
          cloudApiMain: "2.5秒〜5秒",
          cloudApiSub: "ネットワーク往復遅延",
          openSourceMain: "1.2秒〜3.5秒",
          openSourceSub: "CPU/GPU性能依存",
          manualMain: "5分〜15分",
          manualSub: "デザイナーの手作業",
        },
        {
          criteria: "プライバシー・セキュリティ",
          snapcutMain: "HTTPS · 自動削除",
          snapcutSub: "約1時間後に順次自動削除",
          cloudApiMain: "脆弱",
          cloudApiSub: "外部クラウド転送必須",
          openSourceMain: "普通",
          openSourceSub: "セルフホスティング必要",
          manualMain: "高い",
          manualSub: "デスクトップ手作業",
        },
        {
          criteria: "最大出力解像度",
          snapcutMain: "4K UHD",
          snapcutSub: "3840×2160 原寸可逆",
          cloudApiMain: "制限あり",
          cloudApiSub: "高解像度は追加課金",
          openSourceMain: "自由",
          openSourceSub: "ハードウェア性能依存",
          manualMain: "無制限",
          manualSub: "原寸キャンバス維持",
        },
        {
          criteria: "微細毛・エッジ保持",
          snapcutMain: "サブピクセル分離",
          snapcutSub: "髪の毛1本まで検出",
          cloudApiMain: "優秀",
          cloudApiSub: "サーバーAIモデル演算",
          openSourceMain: "普通",
          openSourceSub: "境界のぼやけ発生",
          manualMain: "最上級",
          manualSub: "作業者のスキル依存",
        },
        {
          criteria: "透明体・ガラス補正",
          snapcutMain: "アルファチャンネル精度",
          snapcutSub: "グラス/影の半透明維持",
          cloudApiMain: "一部対応",
          cloudApiSub: "半透明境界の歪み",
          openSourceMain: "不十分",
          openSourceSub: "反射体の抜け落ち頻発",
          manualMain: "優秀",
          manualSub: "手動マスク分離",
        },
        {
          criteria: "一括バッチ並行処理",
          snapcutMain: "同時50枚+",
          snapcutSub: "ブラウザWorker並列実行",
          cloudApiMain: "速度低下",
          cloudApiSub: "API同時制限あり",
          openSourceMain: "可能",
          openSourceSub: "マルチスレッド構築必要",
          manualMain: "不可",
          manualSub: "1枚ずつ順次作業",
        },
        {
          criteria: "導入・実行環境",
          snapcutMain: "即時利用",
          snapcutSub: "ブラウザで0秒起動",
          cloudApiMain: "要会員登録",
          cloudApiSub: "APIキー発行・決済",
          openSourceMain: "複雑",
          openSourceSub: "Python/CUDA環境構築",
          manualMain: "高負荷",
          manualSub: "専用ソフトのサブスク",
        },
        {
          criteria: "サーバーインフラ依存",
          snapcutMain: "インストール不要Web実行",
          snapcutSub: "HTTPS転送 · 約1時間後削除",
          cloudApiMain: "依存的",
          cloudApiSub: "障害時に停止",
          openSourceMain: "依存的",
          openSourceSub: "自前サーバー費発生",
          manualMain: "独立",
          manualSub: "デスクトップ単独稼働",
        },
        {
          criteria: "利用料金・課金体系",
          snapcutMain: "日次無料枠あり",
          snapcutSub: "基本機能は無料／PROで回数制限解除",
          cloudApiMain: "従量課金",
          cloudApiSub: "従量課金制",
          openSourceMain: "サーバー費",
          openSourceSub: "クラウド維持費発生",
          manualMain: "サブスク費用",
          manualSub: "月額数千円〜",
        },
      ],
    },
    proTips: {
      badge: "Pro Image Workflow",
      headlineMain: "プロが教える",
      headlineHighlight: "メディア変換・編集",
      headlineSuffix: "実践ノウハウ",
      subtitle: "原本のバックアップや出力形式の選び方など、作業前後に役立つ基本ガイドです。",
      quoteTitle: "“作業前の原本保管と形式選びだけで、",
      quoteHighlight: "やり直しを減らし安定した仕上がりを得られます。",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "作業前に原本ファイルを別フォルダへ保管",
          desc: "圧縮や編集を繰り返すと品質が低下することがあるため、原本ファイルは別に残してから作業すると安心です。",
        },
        {
          num: "02",
          title: "用途に合った出力形式・設定を選ぶ",
          desc: "Web掲載には軽量形式、印刷や保管には標準形式など、目的に合わせて拡張子と品質設定を選びます。",
        },
        {
          num: "03",
          title: "保存後に結果ファイルを開いて最終確認",
          desc: "ダウンロードしたファイルのサイズ、解像度、レイアウトや再生状態を一度確認してから共有・提出します。",
        },
      ],
      gear: {
        categoryBadge: "PRO WORKSPACE GEAR",
        title: "ポータブル外付けNVMe SSD (1TB〜2TB)",
        desc: "原本ファイルや作業データを安全にバックアップし、複数端末間でスムーズに移行できる外付けSSDです。",
        specs: ["USB-C高速データ転送", "放熱アルミボディ", "PC・スマホ対応"],
        buttonText: "Amazonで最安値をチェック",
        disclosure: "* Amazonアソシエイトとして適格販売により収入を得ています。",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} よくある質問`,
      headerDesc: "商用利用、セキュリティポリシー、詳細機能に関してよくいただくご質問をまとめました。",
      securityBadge: "HTTPS · 1h TTL",
      securityTitle: "HTTPS暗号化転送 · 約1時間後に自動削除",
      securityDesc: "多くのツールはファイルをサーバーへ送信して処理します。アップロードおよび結果ファイルはダウンロード提供のため約1時間保管された後、順次自動削除されます。",
      securityChecks: [
        "HTTPS暗号化通信で転送",
        "約1時間保管後に順次自動削除",
        "ブラウザ内完結：遠近補正・QR生成・PDF署名",
      ],
      hubBackLink: "全254+メディアツール一覧へ",
    },
  },

  // ── 简体中文 (Chinese Simplified - zh-CN) ───────────────────────────
  "zh-CN": {
    advancedSettings: {
      title: "专家详细设置 (Advanced Settings)",
      badge: "CONVERTIO PRO",
      videoSubtitle: "精确调节视频编解码器、CRF比特率、帧率(FPS)和分辨率",
      audioSubtitle: "调整音频比特率、采样率(Hz)、声道以及音量标准化",
      imagePdfSubtitle: "DPI打印标准、JPEG质量压缩及元数据保留",
      collapse: "收起",
      expand: "展开",
      videoCodec: "视频编解码器 (Video Codec)",
      codecH264: "H.264 / AVC (最强兼容性标准)",
      codecVP9: "VP9 (YouTube / 高压缩 WebM)",
      codecCopy: "复制源流 (无需重新编码)",
      targetResolution: "目标分辨率 (Resolution)",
      resOriginal: "保持原始分辨率 (Original)",
      res1080p: "1080p 全高清 (1920×1080)",
      res720p: "720p 高清 (1280×720)",
      res480p: "480p 标清 (854×480)",
      crfQuality: "压缩质量 / 恒定速率因子 (CRF)",
      crfUltra: "超高清画质 (CRF 18)",
      crfHigh: "高画质 (CRF 23 - 推荐)",
      crfStandard: "标准压缩 (CRF 28)",
      crfLight: "轻量极致压缩 (CRF 33)",
      crfHint: "CRF数值越低画质越清晰，数值越高文件体积缩减越显著。",
      fpsLimit: "帧率限制 (FPS)",
      fpsOriginal: "保持原始帧率",
      audioChannels: "音频声道 (Audio Channels)",
      stereo: "立体声 2.0 (Stereo)",
      mono: "单声道 1.0 (Mono)",
      audioBitrate: "音频比特率 (Bitrate)",
      bitrate320k: "320 kbps (录音室母带音质)",
      bitrate256k: "256 kbps (高保真标准)",
      bitrate192k: "192 kbps (通用推荐)",
      bitrate128k: "128 kbps (轻量网络)",
      sampleRate: "音频采样率 (Sample Rate)",
      loudnormTitle: "Loudnorm 音量标准化",
      loudnormDesc: "遵循EBU R128国际广播标准，将忽大忽小的声音自动平衡一致。",
      printDpi: "印刷及显示规格 (DPI)",
      dpi300: "300 DPI (高品质印刷出版标准)",
      dpi150: "150 DPI (网页/电子文档标准)",
      dpi72: "72 DPI (轻量屏幕显示标准)",
      qualitySlider: "图像输出质量 (Quality)",
      qualityHint: "保持质量在80%以上可在无感知画质损失的前提下减少50~70%文件大小。",
      stripExifTitle: "清理图像元数据",
      stripExifDesc: "自动擦除拍摄时间、GPS定位、相机型号等敏感个人隐私。",
      losslessTitle: "高质量压缩",
      losslessDesc: "在尽量保留清晰画质的前提下缩减文件体积。",
    },
    audioWaveform: {
      loading: "正在加载音频波形...",
      selectionTrim: "裁剪选中区域",
      loopPlayback: "循环播放选中区域",
      playSelection: "播放选中区域",
      pause: "暂停",
      playEntire: "播放全部音频",
      startPoint: "起始点",
      endPoint: "结束点",
      duration: "音频总时长",
      selectedDuration: "选中区间长度",
      presetsTitle: "短视频预设",
      preset15s: "15秒 Reels / Shorts",
      preset30s: "30秒 高光片段",
      preset60s: "60秒 完整短片",
      presetCustom: "自定义区间",
      nudgeBack: "后退 0.5秒",
      nudgeForward: "前进 0.5秒",
      readyMsg: "拖动波形两端的手柄以选择裁剪区域。",
      dragHandleHint: "拖动左右琥珀色手柄或按住中间区域整体平移。",
    },
    perspectiveCropPipeline: [
      {
        name: "四点透视微调锚点",
        title: "交互式四角锚点追踪与悬浮放大镜",
        desc: "使用悬浮放大镜精准对齐文档边缘。",
        stat: "高精度 · 亚像素",
        badge: "SUBPIXEL PIN LOUPE",
        highlight: "悬浮精准放大镜",
        headlinePrefix: "手指无遮挡的",
        headlineSuffix: " 精密取景器视图。",
        subtitle: "触摸或拖拽时顶部实时显示放大取景器，精准锁定票据每一个转角。",
        row1Title: "磁吸边缘吸附与透视对齐网格",
        row1Desc: "实时投射SVG参考网格与对角线，校验三维透视平面的严密性。",
        row2Title: "键盘 0.5% 步进微调支持",
        row2Desc: "支持Tab键切换与方向键进行0.5%高精度微调对齐。",
        actionText: "校准锚点",
      },
      {
        name: "3×3 单应性矩阵校正",
        title: "3×3 投影几何矩阵与双线性插值算法",
        desc: "通过逆单应性变换矩阵与Bilinear插值将斜拍梯形平滑展开为正投影矩形。",
        stat: "浏览器内直接处理",
        badge: "3×3 HOMOGRAPHY",
        highlight: "极致完美的 3×3 投影几何平展",
        headlinePrefix: "消除梯形畸变的",
        headlineSuffix: " 极速几何变换计算。",
        subtitle: "无需上传云端，在浏览器内存中快速平整为标准正矩形。",
        row1Title: "自适应最佳长宽比推算",
        row1Desc: "基于对边欧几里得距离智能推导真实文档的自然物理尺寸。",
        row2Title: "双线性 (Bilinear) 像素平滑重采样",
        row2Desc: "杜绝旋转拉伸产生的马赛克锯齿，清晰保留文字字形轮廓。",
        actionText: "计算平面变换",
      },
      {
        name: "阴影消除与文档漂白",
        title: "环境光阴影消除与高对比墨水增强滤镜",
        desc: "智能漂白环境光照阴影并极大提升墨水明暗对比度，还原真实光学扫描仪质感。",
        stat: "实时 · 自适应滤镜",
        badge: "MAGIC SCAN BLEACH",
        highlight: "光照阴影自动漂白净化",
        headlinePrefix: "昏暗房间手机随手拍也能呈现",
        headlineSuffix: " 洁白清晰的正式文档。",
        subtitle: "一键清除纸张暗黄泛光，加深淡化字迹，极大提升打印质量与OCR识别率。",
        row1Title: "神奇扫描 vs 原始色彩 vs 黑白复印",
        row1Desc: "支持手机原色保留、鲜亮神奇扫描、施乐复印机风格黑白三种模式。",
        row2Title: "+85% 墨水明暗对比度加深",
        row2Desc: "模糊褪色的小票热敏纸字迹也能自动增强为清晰的深黑字迹。",
        actionText: "应用扫描滤镜",
      },
      {
        name: "A4·证件·小票标准规格吸附",
        title: "国际通用标准长宽比一键自动适配",
        desc: "一键无缝匹配 ISO 216 A4、身份证(ID-1)、加长收据等物理纸张标准。",
        stat: "国际标准比例",
        badge: "STANDARD RATIO FIT",
        highlight: "一键国际标准规格吸附",
        headlinePrefix: "根据实际用途即刻切换的",
        headlineSuffix: " 多用途文档预设。",
        subtitle: "迅速匹配打印A4公文、提交用身份证驾驶证、财务报销发票等标准尺寸。",
        row1Title: "ISO 216 A4 (1:1.414) 标准预设",
        row1Desc: "符合企事业单位和行政机关标准的无畸变A4公文比例。",
        row2Title: "标准证件卡 ID-1 (85.6×54mm) 预设",
        row2Desc: "精确对齐第二代身份证、银行卡复印件规格边缘。",
        actionText: "适配标准比例",
      },
      {
        name: "纯本地离线安全导出",
        title: "浏览器内直接导出 PNG·PDF",
        desc: "即便包含极其敏感的个人隐私与财务发票，也完全在本地设备生成无损PNG与PDF。",
        stat: "高速 · 不留存原图",
        badge: "IN-BROWSER EXPORT",
        highlight: "浏览器本地直接处理",
        headlinePrefix: "商业机密与个人身份证明也能",
        headlineSuffix: " 放心无损安全导出。",
        subtitle: "透视校正工具直接在您的浏览器内完成处理。",
        row1Title: "不永久留存原图的安全处理",
        row1Desc: "原图与计算结果完全不上网，提供极致隐私保护。",
        row2Title: "无损 PNG 与多页合并 PDF",
        row2Desc: "立即导出未经有损压缩的高清图片或适合印刷打印的合并PDF文档。",
        actionText: "导出最终文档",
      },
    ],
    perspectiveCropSpec: {
      title: "4点透视畸变矫正与\n智能文档扫描仪",
      subtitle: "精确定位斜拍收据、合同和证件的4个角，利用3×3投影单应性算法展平并应用魔术扫描滤镜。",
      badge: "4-Point Homography Warp",
      engineBadge: "浏览器内处理",
      showcase: {
        beforeBadge: "倾斜原图",
        beforeLabel: "手机斜角度拍摄的收据",
        afterBadge: "扫描完成",
        afterLabel: "展平与魔术扫描增强效果",
        metricTag: "浏览器内校正",
      },
      differentiatorsHeadline: {
        prefix: "斜拍照秒变扫描仪出品，",
        highlight: "完美的3×3投影几何展平",
        description: "识别梯形畸变文档的四个角点，校正为正面扫描矩形，并智能去除阴影。",
      },
      differentiators: [
        {
          tabLabel: "01. 4点透视校正",
          title: "3×3 单应性几何变换引擎",
          desc: "指定倾斜收据的4个顶点，将其还原为纯正的平整矩形。",
          stat: "3×3 透视校正",
          todayTitle: "传统简单旋转裁剪",
          todayDesc: "无法矫正梯形倾斜，边缘被剪裁且文本仍然倾斜。",
          withSnapCutTitle: "SNAP CUT 透视展平",
          withSnapCutDesc: "采用3×3投影矩阵，还原如真实平板扫描仪般的正视效果。",
          badge: "HOMOGRAPHY",
        },
        {
          tabLabel: "02. 魔术扫描滤镜",
          title: "阴影去除与纸张增白自适应滤镜",
          desc: "自动消除手机拍照时的手影和室内光线不均，提升字迹墨水对比度。",
          stat: "阴影与背景校正",
          todayTitle: "粗糙黑白转换",
          todayDesc: "有阴影区域变成黑块，导致票据字迹完全无法辨识。",
          withSnapCutTitle: "自适应魔术扫描",
          withSnapCutDesc: "分离纸张亮度与墨迹密度，去除阴影的同时锐化文字。",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. 浏览器直接处理",
          title: "浏览器本地即时处理与隐私保护",
          desc: "银行账单、商业合同、身份证件无需上传服务器，减少文件外传风险。",
          stat: "浏览器内处理",
          todayTitle: "云端上传方案",
          todayDesc: "敏感证件上传至第三方服务器，存在泄密隐患且按次收费。",
          withSnapCutTitle: "浏览器内处理",
          withSnapCutDesc: "透视校正工具在浏览器内直接完成处理。",
          badge: "PRIVACY-FIRST",
        },
      ],
      faqs: [
        {
          question: "倾斜拍摄的收据或合同真的能像扫描仪一样平整吗？",
          answer: "是的。将4个角点对准文档角落，通过3×3投影单应性矩阵算法将梯形畸变展开为正面平展的矩形。",
        },
        {
          question: "可以去除手部阴影和房间光斑吗？",
          answer: "可以。启用内置的‘魔术扫描’自适应滤镜，可自动增白泛黄纸张与阴影，同时将墨水对比度增强+85%。",
        },
        {
          question: "上传身份证、银行卡等敏感文件安全吗？",
          answer: "透视校正工具直接在您的浏览器内完成处理；需要服务器处理的其他工具通过 HTTPS 传输，并在保存约 1 小时后按顺序自动删除临时文件。",
        },
        {
          question: "是否支持标准A4纸或证件尺寸吸附？",
          answer: "支持。内置ISO 216 A4比例（1:1.414）、第二代身份证ID-1（85.6×54mm）及长票据规格的一键对齐预设。",
        },
        {
          question: "校正后的文档可以保存为什么格式？",
          answer: "可直接导出无损高清晰度PNG图像，或多页合并的打印级PDF文档。",
        },
        {
          question: "每日使用次数或文件大小有限制吗？",
          answer: "可免费开始使用，各方案使用额度请查看定价页面。透视校正直接在浏览器中处理，高分辨率手机照片也可便捷校正。",
        },
        {
          question: "手机触控屏能精确对齐4个角点吗？",
          answer: "可以。手指按下时会自动弹出实时放大镜，方便精细微调边角位置。",
        },
        {
          question: "导出的文档是否带有水印？",
          answer: "绝无任何水印或广告标识，可直接用于公文呈报与商业签约。",
        },
      ],
    },
    architectureTable: {
      pill: "技术指标横向对比",
      titlePrefix: "为何",
      titleHighlight: "SNAP CUT 웹 엔진",
      titleSuffix: "引擎全方位超越传统方案",
      subtitle: "无需安装软件，直接在网页浏览器中完成媒体转换与编辑。\n服务器处理的文件通过 HTTPS 传输，保存约 1 小时后按顺序自动删除。",
      colHeaders: {
        criteria: "对比维度",
        snapcut: "SNAP CUT 웹 엔진",
        cloudApi: "云端付费API\n(remove.bg 等)",
        opensource: "开源代码库\n(Python rembg)",
        manual: "手动钢笔抠图\n(桌面软件手工作业)",
      },
      rows: [
        {
          criteria: "单张处理耗时",
          snapcutMain: "高速処理",
          snapcutSub: "优化网页管线",
          cloudApiMain: "2.5秒 ~ 5秒",
          cloudApiSub: "网络往返延时",
          openSourceMain: "1.2秒 ~ 3.5秒",
          openSourceSub: "受限于CPU/GPU算力",
          manualMain: "5分钟 ~ 15分钟",
          manualSub: "人工设计师扣图",
        },
        {
          criteria: "隐私与安全性",
          snapcutMain: "HTTPS · 自动删除",
          snapcutSub: "约 1 小时后按顺序自动删除",
          cloudApiMain: "脆弱",
          cloudApiSub: "必须上传第三方云端",
          openSourceMain: "一般",
          openSourceSub: "需自行搭建运维",
          manualMain: "高",
          manualSub: "本地电脑手工处理",
        },
        {
          criteria: "最大输出分辨率",
          snapcutMain: "4K UHD",
          snapcutSub: "3840×2160 原图无损",
          cloudApiMain: "受限",
          cloudApiSub: "高清下载需额外加价",
          openSourceMain: "灵活",
          openSourceSub: "硬件配置决定上限",
          manualMain: "无限制",
          manualSub: "保持原画布尺寸",
        },
        {
          criteria: "发丝及边缘细节",
          snapcutMain: "亚像素级Alpha",
          snapcutSub: "精细保留缕缕发丝",
          cloudApiMain: "优秀",
          cloudApiSub: "云端大模型演算",
          openSourceMain: "一般",
          openSourceSub: "偶尔出现边缘涂抹",
          manualMain: "极佳",
          manualSub: "取决于操作员经验",
        },
        {
          criteria: "透明玻璃反光校正",
          snapcutMain: "高精度Alpha",
          snapcutSub: "保留玻璃半透明度",
          cloudApiMain: "部分支持",
          cloudApiSub: "半透明边界常有瑕疵",
          openSourceMain: "不足",
          openSourceSub: "容易误切高光区域",
          manualMain: "良好",
          manualSub: "手工羽化蒙版调节",
        },
        {
          criteria: "大批量并发处理",
          snapcutMain: "50+ 张同时",
          snapcutSub: "浏览器Worker多线程",
          cloudApiMain: "限流",
          cloudApiSub: "受限于API并发配额",
          openSourceMain: "支持",
          openSourceSub: "需自行编写调度系统",
          manualMain: "不支持",
          manualSub: "只能逐张手工完成",
        },
        {
          criteria: "环境与配置依赖",
          snapcutMain: "即开即用",
          snapcutSub: "网页0秒免安装启动",
          cloudApiMain: "需注册绑卡",
          cloudApiSub: "申请API密钥与付费",
          openSourceMain: "复杂",
          openSourceSub: "配置Python/CUDA环境",
          manualMain: "笨重",
          manualSub: "需安装昂贵专业软件",
        },
        {
          criteria: "服务器依赖度",
          snapcutMain: "免安装网页运行",
          snapcutSub: "HTTPS 传输 · 约1小时自动删除",
          cloudApiMain: "高度依赖",
          cloudApiSub: "宕机即停服",
          openSourceMain: "高度依赖",
          openSourceSub: "需承担云主机租金",
          manualMain: "完全独立",
          manualSub: "本地电脑单机运行",
        },
        {
          criteria: "费用与收费模式",
          snapcutMain: "含每日免费额度",
          snapcutSub: "基础功能免费，PRO 可解除每日限制",
          cloudApiMain: "按张计费",
          cloudApiSub: "每张约1~5元人民币",
          openSourceMain: "自付服务器费",
          openSourceSub: "产生GPU云服务账单",
          manualMain: "高额订阅",
          manualSub: "每月上百元软件授权",
        },
      ],
    },
    proTips: {
      badge: "Pro Image Workflow",
      headlineMain: "专家分享",
      headlineHighlight: "媒体文件处理",
      headlineSuffix: "实战技巧",
      subtitle: "关于原始文件备份、输出格式选择与结果检查的实用工作流指南。",
      quoteTitle: "“处理前做好备份并选对格式，",
      quoteHighlight: "可以有效减少重复返工并保持稳定质量。",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "处理前单独保留原始文件副本",
          desc: "反复压缩或编辑可能会影响画质与排版，建议先将原始文件备份到独立文件夹后再操作。",
        },
        {
          num: "02",
          title: "根据使用场景选择合适的输出格式",
          desc: "网页上传可优先选择轻量格式，存档或打印则使用标准格式，以兼顾体积与清晰度。",
        },
        {
          num: "03",
          title: "下载后打开结果文件做最终核对",
          desc: "分享或提交前请先打开导出文件，确认分辨率、文件大小、版式或播放效果无误。",
        },
      ],
      gear: {
        categoryBadge: "PRO WORKSPACE GEAR",
        title: "便携高速外置 NVMe SSD (1TB–2TB)",
        desc: "便于备份原始媒体素材并在不同设备间快速传输大容量项目文件的移动固态硬盘。",
        specs: ["USB-C 高速传输", "铝合金散热外壳", "兼容电脑与移动设备"],
        buttonText: "查看外置 SSD 优惠",
        disclosure: "* 本站可能从合规推广渠道中获得小额佣金支持运营。",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} 常见问题解答`,
      headerDesc: "精选关于商业授权、数据隐私保护及技术细节的高频问题。",
      securityBadge: "HTTPS · 1h TTL",
      securityTitle: "HTTPS 加密传输 · 约 1 小时后自动删除",
      securityDesc: "大多数工具通过 HTTPS 将文件发送到服务器进行处理。上传文件和结果文件为提供下载会保存约 1 小时，随后按顺序自动删除。",
      securityChecks: [
        "通过 HTTPS 加密传输",
        "保存约 1 小时后按顺序自动删除",
        "仅在浏览器处理：透视校正、二维码生成、PDF 签名",
      ],
      hubBackLink: "浏览全网254+媒体工具中心",
    },
  },

  // ── Español (Spanish - es) ──────────────────────────────────────────
  es: {
    advancedSettings: {
      title: "Opciones Avanzadas (Advanced Settings)",
      badge: "CONVERTIO PRO",
      videoSubtitle: "Ajuste fino de códec, tasa de bits CRF, velocidad de fotogramas (FPS) y resolución",
      audioSubtitle: "Control de tasa de bits, frecuencia de muestreo (Hz), canales y normalización de volumen",
      imagePdfSubtitle: "Estándar de impresión DPI, compresión de calidad JPEG y preservación de metadatos",
      collapse: "Contraer",
      expand: "Expandir",
      videoCodec: "Códec de Video (Video Codec)",
      codecH264: "H.264 / AVC (Máxima Compatibilidad Universal)",
      codecVP9: "VP9 (YouTube / Alta Compresión WebM)",
      codecCopy: "Copia de Flujo (Sin Recodificación)",
      targetResolution: "Resolución de Salida",
      resOriginal: "Mantener Resolución Original",
      res1080p: "1080p FHD (1920×1080)",
      res720p: "720p HD (1280×720)",
      res480p: "480p SD (854×480)",
      crfQuality: "Calidad de Compresión / Factor CRF",
      crfUltra: "Calidad Ultra (CRF 18)",
      crfHigh: "Alta Calidad (CRF 23 - Recomendado)",
      crfStandard: "Compresión Estándar (CRF 28)",
      crfLight: "Compresión Ligera (CRF 33)",
      crfHint: "Valores CRF más bajos preservan la nitidez original; valores más altos reducen drásticamente el peso del archivo.",
      fpsLimit: "Fotogramas por Segundo (FPS)",
      fpsOriginal: "Mantener FPS Originales",
      audioChannels: "Canales de Audio",
      stereo: "Estéreo 2.0 (Stereo)",
      mono: "Mono 1.0 (Mono)",
      audioBitrate: "Tasa de Bits de Audio (Bitrate)",
      bitrate320k: "320 kbps (Calidad de Estudio Máster)",
      bitrate256k: "256 kbps (Estándar de Alta Fidelidad)",
      bitrate192k: "192 kbps (Recomendado General)",
      bitrate128k: "128 kbps (Ligero para Web)",
      sampleRate: "Frecuencia de Muestreo (Sample Rate)",
      loudnormTitle: "Normalización de Volumen Loudnorm",
      loudnormDesc: "Regula niveles de volumen fluctuantes según el estándar internacional de transmisión EBU R128.",
      printDpi: "Estándar de Impresión y Pantalla (DPI)",
      dpi300: "300 DPI (Estándar Imprenta y Publicación)",
      dpi150: "150 DPI (Documentos Web y Digitales)",
      dpi72: "72 DPI (Estándar Pantalla Ligera)",
      qualitySlider: "Calidad de Imagen de Salida",
      qualityHint: "Mantener la calidad sobre el 80% reduce el peso entre un 50% y un 70% sin pérdidas visibles.",
      stripExifTitle: "Limpiar Metadatos de Imagen",
      stripExifDesc: "Borra fecha de captura, ubicación GPS y modelo de cámara para proteger tu privacidad.",
      losslessTitle: "Compresión de Alta Calidad",
      losslessDesc: "Conserva alta nitidez visual mientras reduce el tamaño del archivo.",
    },
    audioWaveform: {
      loading: "Cargando forma de onda de audio...",
      selectionTrim: "Recortar Rango Seleccionado",
      loopPlayback: "Reproducir Rango en Bucle",
      playSelection: "Reproducir Selección",
      pause: "Pausar",
      playEntire: "Reproducir Audio Completo",
      startPoint: "Punto de Inicio",
      endPoint: "Punto Final",
      duration: "Duración Total",
      selectedDuration: "Longitud Seleccionada",
      presetsTitle: "Preajustes de Video Corto",
      preset15s: "15s Reels / Shorts",
      preset30s: "30s Destacado",
      preset60s: "60s Clip Completo",
      presetCustom: "Selección Personalizada",
      nudgeBack: "Retroceder 0.5s",
      nudgeForward: "Avanzar 0.5s",
      readyMsg: "Arrastre los manejadores en la forma de onda para definir el rango de corte.",
      dragHandleHint: "Arrastre los manejadores ámbar o mueva la barra central.",
    },
    perspectiveCropPipeline: [
      {
        name: "Alineación de 4 Puntos",
        title: "Seguimiento Interactivo de 4 Esquinas con Lupa Flotante",
        desc: "Ajuste esquinas con precisión usando una lupa amplificadora flotante.",
        stat: "Alta Precisión · Subpíxel",
        badge: "SUBPIXEL PIN LOUPE",
        highlight: "Lupa de Aumento Flotante",
        headlinePrefix: "Vista despejada con",
        headlineSuffix: " visor de precisión.",
        subtitle: "Una lupa en tiempo real se proyecta sobre su dedo o cursor para un ajuste milimétrico.",
        row1Title: "Ajuste Magnético y Guías SVG",
        row1Desc: "Proyecta guías y diagonales para verificar la consistencia del plano en perspectiva.",
        row2Title: "Microajuste Teclado al 0.5%",
        row2Desc: "Use Tab y flechas de dirección para ajustes precisos del 0.5%.",
        actionText: "Alinear Pines",
      },
      {
        name: "Aplanamiento Homografía 3×3",
        title: "Matriz Proyectiva 3×3 e Interpolación Bilineal",
        desc: "Despliega formas trapezoidales en rectángulos ortogonales mediante homografía inversa e interpolación bilineal.",
        stat: "Procesamiento Directo en Navegador",
        badge: "3×3 HOMOGRAPHY",
        highlight: "Aplanamiento Geométrico Proyectivo 3×3",
        headlinePrefix: "Elimine la distorsión trapezoidal con",
        headlineSuffix: " deformación geométrica ultra rápida.",
        subtitle: "Aplana documentos oblicuos en rectángulos nítidos directamente en la memoria de su navegador.",
        row1Title: "Derivación Automática de Proporción",
        row1Desc: "Calcula las proporciones reales según distancias euclidianas de los bordes opuestos.",
        row2Title: "Remuestreo Bilineal de Píxeles",
        row2Desc: "Suaviza contornos tipográficos eliminando el efecto sierra en giros.",
        actionText: "Calcular Aplanamiento",
      },
      {
        name: "Eliminación de Sombras y Blanqueo",
        title: "Blanqueo de Sombras y Filtro de Tinta de Alto Contraste",
        desc: "Blanquea sombras irregulares e incrementa el contraste tipográfico emulando un escáner óptico real.",
        stat: "Tiempo Real · Filtro Adaptativo",
        badge: "MAGIC SCAN BLEACH",
        highlight: "Blanqueo Automático de Sombras",
        headlinePrefix: "Claridad de escáner incluso desde",
        headlineSuffix: " fotos tomadas con poca luz.",
        subtitle: "Elimina tonos amarillentos y oscurece tintas tenues para una óptima impresión y lectura OCR.",
        row1Title: "Escáner Mágico vs Original vs Copia B&N",
        row1Desc: "Admite retención de color natural, escaneo mágico vívido y fotocopia clásica en blanco y negro.",
        row2Title: "+85% Contraste de Tinta Máximo",
        row2Desc: "Intensifica automáticamente textos tenues de recibos térmicos a negros nítidos.",
        actionText: "Aplicar Filtro",
      },
      {
        name: "Ajuste a Proporción Estándar",
        title: "Ajuste Automático a Normas de Papel Internacionales",
        desc: "Ajuste con un solo clic a proporciones oficiales ISO 216 A4, Documentos de Identidad (ID-1) y recibos.",
        stat: "Proporciones Estándar",
        badge: "STANDARD RATIO FIT",
        highlight: "Ajuste a Estándares Internacionales",
        headlinePrefix: "Adaptación instantánea con",
        headlineSuffix: " preajustes versátiles de documentos.",
        subtitle: "Corrige proporciones para documentos A4, pasaportes, licencias y facturas fiscales.",
        row1Title: "Preajuste ISO 216 A4 (1:1.414)",
        row1Desc: "Conserva la relación estándar para trámites corporativos y gubernamentales.",
        row2Title: "Preajuste Documento ID-1 (85.6×54mm)",
        row2Desc: "Alinea márgenes según especificaciones oficiales de tarjetas plásticas de identificación.",
        actionText: "Ajustar Estándar",
      },
      {
        name: "Exportación Privada en Dispositivo",
        title: "Descarga Directa en Navegador sin Envío a Servidor",
        desc: "Guarde documentos confidenciales, recibos e identificaciones como PNG o PDF de forma segura y privada.",
        stat: "Exportación en navegador",
        badge: "IN-BROWSER EXPORT",
        highlight: "Seguridad de Aislamiento Total sin Servidores",
        headlinePrefix: "Máxima tranquilidad con",
        headlineSuffix: " descargas privadas sin pérdidas.",
        subtitle: "La herramienta de corrección de perspectiva se procesa directamente en su navegador.",
        row1Title: "Procesamiento Directo en el Navegador (Sin Envío a Servidores)",
        row1Desc: "Ni imágenes originales ni resultados tocan redes externas.",
        row2Title: "PNG Sin Pérdidas y PDF Multidocumento",
        row2Desc: "Descargue imágenes nítidas o compile páginas en documentos PDF listos para imprimir.",
        actionText: "Guardar Documento",
      },
    ],
    perspectiveCropSpec: {
      title: "Corrección de Perspectiva 4 Puntos &\nEscáner Inteligente de Documentos",
      subtitle: "Enderece facturas, contratos y documentos de identidad torcidos con 4 pines y filtro de blanqueamiento Magic Scan.",
      badge: "4-Point Homography Warp",
      engineBadge: "En navegador",
      showcase: {
        beforeBadge: "ORIGINAL INCLINADO",
        beforeLabel: "Factura fotografiada en ángulo",
        afterBadge: "ESCANEO PLANO",
        afterLabel: "Rectificado y Realce Magic Scan",
        metricTag: "Corrección en navegador",
      },
      differentiatorsHeadline: {
        prefix: "Como un escáner plano desde una foto oblicua,",
        highlight: "Aplanamiento Geométrico 3×3 Impecable",
        description: "Detecta esquinas de documentos trapezoidales, rectifica la perspectiva y elimina sombras en menos de 50 milisegundos.",
      },
      differentiators: [
        {
          tabLabel: "01. Perspectiva 4 Puntos",
          title: "Motor Geométrico de Homografía 3×3",
          desc: "Fije 4 esquinas de recibos torcidos para devolverles un plano rectangular perfecto.",
          stat: "Homografía 3×3",
          todayTitle: "Giro y Recorte Clásico",
          todayDesc: "Incapaz de aplanar trapecios, corta bordes y deja renglones torcidos.",
          withSnapCutTitle: "SNAP CUT Aplanamiento",
          withSnapCutDesc: "Aplica transformación proyectiva 3×3 para lograr alineación de escáner real.",
          badge: "HOMOGRAPHY",
        },
        {
          tabLabel: "02. Filtro Magic Scan",
          title: "Eliminación de Sombras y Blanqueo Adaptativo",
          desc: "Borra sombras de manos y tonos amarillos de luz ambiente mientras realza la tinta.",
          stat: "Limpieza de sombras",
          todayTitle: "Escala de Grises Simple",
          todayDesc: "Las sombras se oscurecen en manchas negras haciendo ilegible el texto.",
          withSnapCutTitle: "Magic Scan Adaptativo",
          withSnapCutDesc: "Diferencia la luz del papel de la densidad de tinta, blanqueando el fondo.",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. Directo en Navegador",
          title: "Ejecución Inmediata en Navegador y Privacidad Absoluta",
          desc: "Documentos fiscales, contratos y pasaportes nunca se transmiten a servidores externos.",
          stat: "Procesamiento en navegador",
          todayTitle: "Subida a la Nube",
          todayDesc: "Los archivos se cargan en servidores de terceros con riesgo de filtración y cobros.",
          withSnapCutTitle: "Procesamiento en navegador",
          withSnapCutDesc: "Funciona directamente en su navegador sin instalar programas adicionales.",
          badge: "PRIVACY-FIRST",
        },
      ],
      faqs: [
        {
          question: "¿Los recibos o contratos inclinados quedan tan planos como con un escáner real?",
          answer: "Sí. Al alinear los 4 pines en las esquinas, la matriz de homografía 3×3 proyecta el documento en un rectángulo frontal.",
        },
        {
          question: "¿Puede borrar las sombras de la mano o la iluminación desigual?",
          answer: "Sí. Al activar el filtro adaptativo 'Magic Scan', se limpian las sombras y el fondo amarillento, aumentando el contraste de la tinta en un +85%.",
        },
        {
          question: "¿Es seguro procesar pasaportes, identificaciones y documentos bancarios?",
          answer: "La herramienta de corrección de perspectiva se procesa directamente en su navegador. Las herramientas que requieren servidor transfieren archivos mediante HTTPS y los eliminan automáticamente tras aproximadamente 1 hora.",
        },
        {
          question: "¿Puedo ajustar a proporciones estándar como A4 o tarjetas de identidad?",
          answer: "Sí. Dispone de preajustes con un clic para ISO 216 A4 (1:1.414), tarjetas ID-1 (85.6×54 mm) y recibos continuos.",
        },
        {
          question: "¿En qué formato puedo descargar el documento final?",
          answer: "Puede descargarlo al instante como imagen PNG nítida sin pérdidas o como archivo PDF listo para imprimir.",
        },
        {
          question: "¿Hay límites diarios o restricciones de tamaño de archivo?",
          answer: "Puede procesar fotos de alta resolución en su navegador sin instalar software.",
        },
        {
          question: "¿Se pueden ajustar los pines con precisión en pantallas táctiles móviles?",
          answer: "Sí. Una lupa flotante en tiempo real aparece sobre su dedo para ajustar las esquinas con precisión.",
        },
        {
          question: "¿El resultado incluye marcas de agua?",
          answer: "No, en absoluto. Se entrega totalmente limpio para su uso legal, corporativo o institucional.",
        },
      ],
    },
    architectureTable: {
      pill: "BENCHMARK DE ESPECIFICACIONES",
      titlePrefix: "¿Por qué",
      titleHighlight: "SNAP CUT 웹 엔진",
      titleSuffix: "Supera a las Soluciones Tradicionales?",
      subtitle: "Convierta y edite medios directamente desde su navegador web sin instalar software.\nLos archivos procesados en servidor se transfieren por HTTPS y se eliminan automáticamente tras ~1 hora.",
      colHeaders: {
        criteria: "Criterios",
        snapcut: "SNAP CUT 웹 엔진",
        cloudApi: "API de Pago en la Nube\n(remove.bg, etc.)",
        opensource: "Bibliotecas Open Source\n(Python rembg)",
        manual: "Pluma Manual\n(Editor de Escritorio)",
      },
      rows: [
        {
          criteria: "Velocidad de Procesamiento",
          snapcutMain: "Fast Processing",
          snapcutSub: "Motor Web Optimizado",
          cloudApiMain: "Depende de la red",
          cloudApiSub: "Retraso de Red",
          openSourceMain: "Depende del hardware",
          openSourceSub: "Dependiente de CPU/GPU",
          manualMain: "5m ~ 15m",
          manualSub: "Trabajo Manual de Diseñador",
        },
        {
          criteria: "Privacidad y Seguridad",
          snapcutMain: "HTTPS · Auto-Delete",
          snapcutSub: "Eliminación automática (~1 h)",
          cloudApiMain: "Vulnerable",
          cloudApiSub: "Transferencia Externa",
          openSourceMain: "Media",
          openSourceSub: "Requiere Auto-Alojamiento",
          manualMain: "Alta",
          manualSub: "Trabajo en Escritorio",
        },
        {
          criteria: "Resolución Máxima",
          snapcutMain: "4K UHD",
          snapcutSub: "3840×2160 Sin Pérdidas",
          cloudApiMain: "Restringida",
          cloudApiSub: "Cobro Adicional por HD",
          openSourceMain: "Flexible",
          openSourceSub: "Límite del Hardware",
          manualMain: "Ilimitada",
          manualSub: "Conserva Lienzo Original",
        },
        {
          criteria: "Detalle de Cabello y Bordes",
          snapcutMain: "Alpha Subpíxel",
          snapcutSub: "Detecta Mechones Finos",
          cloudApiMain: "Excelente",
          cloudApiSub: "Modelo IA en Servidor",
          openSourceMain: "Aceptable",
          openSourceSub: "Difuminado Ocasional",
          manualMain: "Superior",
          manualSub: "Depende de la Habilidad",
        },
        {
          criteria: "Objetos de Vidrio y Reflejos",
          snapcutMain: "Alta Precisión",
          snapcutSub: "Conserva Transparencias",
          cloudApiMain: "Parcial",
          cloudApiSub: "Distorsión en Bordes",
          openSourceMain: "Deficiente",
          openSourceSub: "Elimina Reflejos Reales",
          manualMain: "Buena",
          manualSub: "Ajuste Manual de Máscara",
        },
        {
          criteria: "Procesamiento por Lotes",
          snapcutMain: "50+ Simultáneas",
          snapcutSub: "Workers Paralelos",
          cloudApiMain: "Limitado",
          cloudApiSub: "Restricción de Concurrencia",
          openSourceMain: "Capaz",
          openSourceSub: "Requiere Hilos Múltiples",
          manualMain: "No Disponible",
          manualSub: "Uno por Uno en Secuencia",
        },
        {
          criteria: "Instalación y Entorno",
          snapcutMain: "Inmediato",
          snapcutSub: "0 Segundos en Navegador",
          cloudApiMain: "Requiere Registro",
          cloudApiSub: "Claves API y Pagos",
          openSourceMain: "Complejo",
          openSourceSub: "Entorno Python/CUDA",
          manualMain: "Pesado",
          manualSub: "Suscripción a Software Caro",
        },
        {
          criteria: "Dependencia de Servidores",
          snapcutMain: "Web sin Instalación",
          snapcutSub: "HTTPS · Borrado auto (~1 h)",
          cloudApiMain: "Dependiente",
          cloudApiSub: "Cortes de Servicio",
          openSourceMain: "Dependiente",
          openSourceSub: "Gastos de Hosting",
          manualMain: "Independiente",
          manualSub: "Ejecución en Escritorio",
        },
        {
          criteria: "Costes y Modelo de Pago",
          snapcutMain: "Cuota diaria gratuita",
          snapcutSub: "Sin Límites para Siempre",
          cloudApiMain: "Pago por Imagen",
          cloudApiSub: "Pago por Crédito/Foto",
          openSourceMain: "Coste de Servidor",
          openSourceSub: "Facturas de GPU en la Nube",
          manualMain: "Suscripción Cara",
          manualSub: "$30+/mes en Licencias",
        },
      ],
    },
    proTips: {
      badge: "Pro Image Workflow",
      headlineMain: "Guía Profesional de",
      headlineHighlight: "Flujo de Archivos Multimedia",
      headlineSuffix: "y Consejos Prácticos",
      subtitle: "Hábitos prácticos para respaldar archivos originales y elegir el formato de salida adecuado.",
      quoteTitle: "“Guardar una copia y revisar el formato",
      quoteHighlight: "evita retrabajos innecesarios en cada proyecto.",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "Conserve una Copia del Archivo Original",
          desc: "Comprimir o editar varias veces puede reducir la calidad; guarde siempre el archivo original en otra carpeta.",
        },
        {
          num: "02",
          title: "Elija el Formato Según el Uso Final",
          desc: "Use formatos ligeros para subir a la web y formatos estándar para archivo o impresión según sus necesidades.",
        },
        {
          num: "03",
          title: "Revise el Archivo Final Antes de Compartir",
          desc: "Abra el archivo descargado para comprobar tamaño, resolución, diseño o reproducción antes de enviarlo.",
        },
      ],
      gear: {
        categoryBadge: "PRO WORKSPACE GEAR",
        title: "SSD Externo NVMe Portátil (1TB–2TB)",
        desc: "Unidad SSD externa compacta para respaldar archivos originales y mover proyectos grandes entre dispositivos.",
        specs: ["Transferencia Rápida USB-C", "Carcasa de Aluminio", "Compatible con PC y Móvil"],
        buttonText: "Ver Mejor Precio en Amazon",
        disclosure: "* Como asociado de Amazon, obtenemos ingresos por compras cualificadas.",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} Preguntas Frecuentes`,
      headerDesc: "Respuestas seleccionadas sobre derechos comerciales, políticas de privacidad y especificaciones.",
      securityBadge: "HTTPS · 1h TTL",
      securityTitle: "Transferencia HTTPS · Eliminación automática (~1 h)",
      securityDesc: "La mayoría de las herramientas procesan archivos en los servidores de SNAP CUT mediante HTTPS. Los archivos subidos y de resultado se conservan aproximadamente 1 hora para su descarga y luego se eliminan automáticamente de forma secuencial.",
      securityChecks: [
        "Transferencia cifrada mediante HTTPS",
        "Eliminación automática secuencial tras ~1 hora",
        "Solo en navegador: Corrección de perspectiva, QR, Firma PDF",
      ],
      hubBackLink: "Ver Centro con 254+ Herramientas",
    },
  },
};

/**
 * 언어 코드가 누락되거나 기타 언어일 때 안전하게 영문(en) 또는 국문(ko)으로 매핑하는 폴백 헬퍼
 */
export function getCustomI18n(locale: string = "ko"): CustomI18nBundle {
  const norm = locale.toLowerCase();
  if (CUSTOM_I18N_RESOURCES[locale]) {
    return CUSTOM_I18N_RESOURCES[locale];
  }
  if (norm.startsWith("zh")) {
    return norm.includes("tw") || norm.includes("hk") 
      ? CUSTOM_I18N_RESOURCES["zh-CN"] // Fallback to CN
      : CUSTOM_I18N_RESOURCES["zh-CN"];
  }
  if (norm.startsWith("ja")) return CUSTOM_I18N_RESOURCES["ja"];
  if (norm.startsWith("es")) return CUSTOM_I18N_RESOURCES["es"];
  if (norm.startsWith("ko")) return CUSTOM_I18N_RESOURCES["ko"];
  // Default fallback to English for any other global locale (de, fr, it, ru, etc.)
  return CUSTOM_I18N_RESOURCES["en"] || CUSTOM_I18N_RESOURCES["ko"];
}

