// ============================================================================
// 🏛️ SNAP CUT PRO TIPS & AFFILIATE HARDWARE CATALOG
// Category-Aware & Tool-Specific E-E-A-T Editorial Database
// ============================================================================

export interface ProTipItem {
  num: string;
  title: string;
  desc: string;
}

export interface CuratedGear {
  categoryBadge: string;
  title: string;
  desc: string;
  specs: [string, string, string];
  buttonText: string;
  coupangQuery: string;
  coupangUrl?: string;
  amazonQuery: string;
  disclosureKo: string;
  disclosureEn: string;
}

export interface ToolProTipsData {
  badgeText: string;
  headlineMain: string;
  headlineHighlight: string;
  headlineSuffix: string;
  subtitle: string;
  quoteTitle: string;
  quoteHighlight: string;
  quoteSuffix: string;
  tips: ProTipItem[];
  gear: CuratedGear;
}

// ============================================================================
// 1. 5대 매크로 카테고리 기본값 (Category Fallbacks)
// ============================================================================
const CATEGORY_DEFAULTS: Record<string, ToolProTipsData> = {
  image: {
    badgeText: "Pro Image Workflow",
    headlineMain: "실무자가 전하는",
    headlineHighlight: "이미지 편집·변환",
    headlineSuffix: "실전 노하우",
    subtitle: "화질과 용량의 균형을 맞추고 원본 파일을 안전하게 관리하는 이미지 작업 기본 가이드입니다.",
    quoteTitle: "“작업 전 원본 보관과 출력 형식만 챙겨도,",
    quoteHighlight: "불필요한 재작업 없이 깔끔한 결과물을 얻을 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "작업 전 원본 이미지 파일 따로 보관하기",
        desc: "크기 조절이나 압축, 색상 보정을 여러 번 반복하면 화질이 점차 떨어질 수 있으므로, 원본 파일은 별도 폴더에 복사해 두고 작업하는 것이 안전합니다.",
      },
      {
        num: "02",
        title: "사용 목적에 맞는 파일 형식(JPG·PNG·WebP) 선택",
        desc: "일반 사진과 인쇄용은 JPG, 투명 배경이나 글자가 많은 그래픽은 PNG, 웹사이트 업로드용 경량 이미지는 WebP를 선택하면 효율적입니다.",
      },
      {
        num: "03",
        title: "다운로드 후 해상도와 파일 용량 최종 확인",
        desc: "게시판이나 쇼핑몰마다 권장 가로 픽셀과 최대 파일 크기 제한이 다르므로, 저장된 결과 파일의 해상도와 용량을 열어서 확인한 뒤 업로드합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO WORKSPACE GEAR",
      title: "고속 외장 NVMe SSD (1TB~2TB)",
      desc: "고해상도 원본 이미지와 작업 결과물을 별도로 백업하고 여러 기기에서 빠르게 옮길 수 있는 휴대용 외장 SSD입니다.",
      specs: ["USB-C 고속 데이터 전송", "방열 알루미늄 외장 케이스", "PC·모바일 기기 폭넓은 호환"],
      buttonText: "외장 SSD 최저가 확인하기",
      coupangQuery: "외장 SSD 1TB",
      amazonQuery: "portable external nvme ssd 1tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  pdf: {
    badgeText: "Pro Document Workflow",
    headlineMain: "실무자가 전하는",
    headlineHighlight: "PDF 문서 정리·변환",
    headlineSuffix: "업무 최적화 팁",
    subtitle: "문서 병합, 분할, 변환, 압축 등 PDF 작업 전후에 확인하면 좋은 기본 문서 관리 가이드입니다.",
    quoteTitle: "“원본 백업과 결과 확인 습관만 들여도,",
    quoteHighlight: "제출 서류 누락과 서식 오류를 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "편집·압축 전 원본 PDF 파일 별도 백업",
        desc: "페이지 삭제, 회전, 압축이나 포맷 변환을 진행하기 전에 원본 문서를 따로 저장해 두면, 수정이 필요할 때 처음부터 다시 작업할 수 있습니다.",
      },
      {
        num: "02",
        title: "페이지 순서와 제출용 파일명 규칙 미리 정리",
        desc: "여러 문서를 다루거나 관공서·회사에 제출할 때는 날짜와 문서명이 드러나는 파일명으로 정리하고 페이지 방향(가로·세로)을 통일해 두면 편리합니다.",
      },
      {
        num: "03",
        title: "결과 PDF를 뷰어에서 열어 글자·표 깨짐 확인",
        desc: "작업이 끝난 PDF는 전송 전에 브라우저나 PDF 뷰어에서 직접 열어 글꼴 표시, 표 테두리, 페이지 누락 여부를 한 번 더 점검합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO OFFICE GEAR",
      title: "양면 자동급지(ADF) 문서 스캐너",
      desc: "종이 업무 문서와 영수증 묶음을 양면으로 빠르게 스캔해 전자 PDF로 정리할 수 있는 사무용 문서 스캐너입니다.",
      specs: ["양면 자동 급지 스캔 지원", "기울기 보정 및 텍스트 인식", "PDF 파일 바로 저장"],
      buttonText: "문서 스캐너 최저가 확인하기",
      coupangQuery: "문서 스캐너",
      amazonQuery: "duplex document scanner auto feeder",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  video: {
    badgeText: "Pro Video Workflow",
    headlineMain: "영상 실무자가 전하는",
    headlineHighlight: "비디오 편집·변환",
    headlineSuffix: "실전 노하우",
    subtitle: "호환성 높은 포맷 선택부터 원본 백업, 재생 점검까지 영상 작업 전후에 유용한 기본 가이드입니다.",
    quoteTitle: "“코덱과 해상도 기준을 목적에 맞게 정하면,",
    quoteHighlight: "다양한 기기에서 끊김 없이 재생되는 영상을 만들 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "원본 영상 파일은 별도 저장 공간에 백업 보관",
        desc: "영상 자르기, 크기 변경, 포맷 변환을 반복하면 화질이 저하될 수 있으므로, 촬영 원본은 수정하지 않고 사본으로 작업하는 것이 좋습니다.",
      },
      {
        num: "02",
        title: "재생 환경에 맞는 표준 포맷(MP4·H.264) 확인",
        desc: "모바일, PC, 웹 브라우저 어디서나 널리 열리는 MP4(H.264/AAC) 형식을 기본으로 선택하면 재생 호환성 문제를 줄일 수 있습니다.",
      },
      {
        num: "03",
        title: "변환 후 앞뒤 구간과 음성 싱크 직접 재생 점검",
        desc: "결과 파일을 내려받은 뒤 시작·종료 지점의 화면 전환과 오디오 싱크가 자연스러운지 짧게 재생해 확인한 뒤 공유합니다.",
      },
    ],
    gear: {
      categoryBadge: "CREATOR STUDIO GEAR",
      title: "크리에이터용 고속 외장 NVMe SSD",
      desc: "대용량 고해상도 영상 원본과 편집 프로젝트 파일을 안정적으로 백업하고 이동할 수 있는 방열 설계 외장 SSD입니다.",
      specs: ["USB-C 고속 데이터 전송", "발열 제어 알루미늄 바디", "PC·스마트폰 직결 호환"],
      buttonText: "외장 SSD 최저가 확인하기",
      coupangQuery: "외장 SSD 2TB",
      amazonQuery: "portable external nvme ssd 2tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  audio: {
    badgeText: "Pro Audio Workflow",
    headlineMain: "오디오 실무자가 전하는",
    headlineHighlight: "음원 편집·포맷 변환",
    headlineSuffix: "핵심 원칙",
    subtitle: "음성 녹음, 팟캐스트, 배경음악을 목적에 맞는 포맷과 음량으로 정리하는 기본 오디오 가이드입니다.",
    quoteTitle: "“원본 음원 보관과 출력 포맷 선택만 지켜도,",
    quoteHighlight: "재생 기기에 상관없이 깔끔한 소리를 유지할 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "원본 녹음 파일은 편집 전 별도 폴더에 보관",
        desc: "음량 조절, 구간 자르기, 포맷 변환을 거듭하면 음질이 손상될 수 있으므로, 원본 파일(WAV·M4A 등)을 따로 남겨 두고 작업합니다.",
      },
      {
        num: "02",
        title: "공유용은 MP3, 보관·추가 편집용은 WAV/FLAC 선택",
        desc: "메신저·웹 공유와 일반 재생에는 범용성이 높은 MP3가 편리하며, 추후 다시 편집할 음원은 비압축 WAV나 FLAC 형식으로 보관합니다.",
      },
      {
        num: "03",
        title: "편집 완료 후 이어폰으로 시작·끝 구간 잡음 확인",
        desc: "결과 음원을 저장한 뒤 이어폰이나 스피커로 재생해 볼륨이 지나치게 크거나 구간 경계에서 튀는 소리가 없는지 확인합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO AUDIO GEAR",
      title: "단일 지향성 USB 콘덴서 마이크 세트",
      desc: "주변 소음을 줄이고 목소리를 또렷하게 녹음할 수 있어 나레이션, 회의, 팟캐스트 작업에 유용한 USB 마이크입니다.",
      specs: ["USB 간편 연결 지원", "단일 지향성 수음 패턴", "헤드폰 모니터링 단자"],
      buttonText: "콘덴서 마이크 최저가 확인하기",
      coupangQuery: "USB 콘덴서 마이크",
      amazonQuery: "usb condenser microphone podcast set",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  files: {
    badgeText: "Pro Archiving Workflow",
    headlineMain: "실무자가 전하는",
    headlineHighlight: "파일 압축·데이터 변환",
    headlineSuffix: "기본 원칙",
    subtitle: "압축 파일 관리와 CSV·JSON·XML 등 데이터 형식 변환 시 오류를 줄이는 실전 가이드입니다.",
    quoteTitle: "“인코딩과 파일 구조만 미리 확인해도,",
    quoteHighlight: "한글 깨짐과 데이터 누락 위험을 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "변환·병합 전 원본 데이터 파일 별도 백업",
        desc: "CSV 분할·병합이나 형식 변환 전 원본 파일을 그대로 보관해 두면, 열 구분자나 인코딩 설정을 바꿔야 할 때 안전하게 다시 시도할 수 있습니다.",
      },
      {
        num: "02",
        title: "운영체제 간 호환을 위한 UTF-8 인코딩 확인",
        desc: "윈도우와 맥 사이에서 압축 파일이나 CSV를 주고받을 때는 UTF-8 인코딩을 사용해 한글 파일명과 셀 내용 깨짐을 예방합니다.",
      },
      {
        num: "03",
        title: "결과 파일 열어서 폴더 구조·컬럼 헤더 점검",
        desc: "압축 해제나 데이터 변환을 마친 뒤에는 파일 목록과 첫 행 헤더, 숫자 앞자리 '0' 유지 여부를 직접 열어 확인한 뒤 전달합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO STORAGE GEAR",
      title: "충격 방지 내구성 백업 외장하드 (4TB+)",
      desc: "업무용 문서와 대용량 아카이브 파일을 외부 충격으로부터 보호하며 장기 백업할 수 있는 외장 하드 드라이브입니다.",
      specs: ["충격 보호 외장 케이스", "USB 3.2 고속 연결 지원", "대용량 데이터 정기 백업"],
      buttonText: "백업 외장하드 최저가 확인하기",
      coupangQuery: "외장하드 4TB",
      amazonQuery: "rugged external hard drive 4tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },
};

// Aliases (packages/shared 24개 세부 카테고리 → 5대 기본값 매핑)
CATEGORY_DEFAULTS.document = CATEGORY_DEFAULTS.pdf;
CATEGORY_DEFAULTS["doc-convert"] = CATEGORY_DEFAULTS.pdf;
CATEGORY_DEFAULTS["pdf-optimize"] = CATEGORY_DEFAULTS.pdf;
CATEGORY_DEFAULTS["pdf-organize"] = CATEGORY_DEFAULTS.pdf;
CATEGORY_DEFAULTS["pdf-edit"] = CATEGORY_DEFAULTS.pdf;
CATEGORY_DEFAULTS["pdf-security"] = CATEGORY_DEFAULTS.pdf;

CATEGORY_DEFAULTS["video-edit"] = CATEGORY_DEFAULTS.video;
CATEGORY_DEFAULTS["video-convert"] = CATEGORY_DEFAULTS.video;
CATEGORY_DEFAULTS["video-effects"] = CATEGORY_DEFAULTS.video;
CATEGORY_DEFAULTS["video-subtitles"] = CATEGORY_DEFAULTS.video;
CATEGORY_DEFAULTS["video-metadata"] = CATEGORY_DEFAULTS.video;

CATEGORY_DEFAULTS["audio-edit"] = CATEGORY_DEFAULTS.audio;
CATEGORY_DEFAULTS["audio-convert"] = CATEGORY_DEFAULTS.audio;
CATEGORY_DEFAULTS["audio-effects"] = CATEGORY_DEFAULTS.audio;
CATEGORY_DEFAULTS["audio-metadata"] = CATEGORY_DEFAULTS.audio;

CATEGORY_DEFAULTS.file = CATEGORY_DEFAULTS.files;
CATEGORY_DEFAULTS.archive = CATEGORY_DEFAULTS.files;
CATEGORY_DEFAULTS.archives = CATEGORY_DEFAULTS.files;
CATEGORY_DEFAULTS.data = CATEGORY_DEFAULTS.files;

CATEGORY_DEFAULTS.enhance = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.utilities = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.layout = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.format = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.adjustments = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.essentials = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.optimization = CATEGORY_DEFAULTS.image;
CATEGORY_DEFAULTS.watermark = CATEGORY_DEFAULTS.image;

// ============================================================================
// 2. 도구별 정밀 오버라이드 (Tool-Specific Overrides)
// 5대 핵심 도구를 필두로 1:1 맞춤형 팁 및 장비 등록
// ============================================================================
const TOOL_SPECIFIC_OVERRIDES: Record<string, Partial<ToolProTipsData>> = {
  // ==========================================================================
  // [마이크로 배치 1] 이미지 고수익 인기 3종 특화 (image-upscale, heic-to-jpg, image-compress)
  // ==========================================================================
  "image-upscale": {
    badgeText: "Pro AI Upscale Workflow",
    headlineMain: "디지털 아티스트가 전하는",
    headlineHighlight: "AI 고해상도 화질 복원",
    headlineSuffix: "실전 노하우",
    subtitle: "저해상도 사진이나 옛날 이미지를 2배~8배로 깔끔하게 확대하고 보정하는 실전 가이드입니다.",
    quoteTitle: "“노이즈 감소 옵션과 2x/4x 정수 배율 선택만 챙겨도,",
    quoteHighlight: "윤곽선 깨짐을 줄인 선명한 고해상도 결과를 얻을 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "저해상도 원본의 노이즈 감소(0~1) 옵션 활용",
        desc: "저품질 JPEG의 거친 입자가 심할 때는 노이즈 감소 슬라이더를 조금 올려 확대하면 압축 노이즈가 함께 강조되는 현상을 줄일 수 있습니다.",
      },
      {
        num: "02",
        title: "2x 및 4x 정수 배율 업스케일 원칙 준수",
        desc: "어중간한 소수점 비율 대신 2x·4x 정수 배율로 먼저 확대한 뒤 원하는 해상도로 리사이징하면 경계 번짐을 줄일 수 있습니다.",
      },
      {
        num: "03",
        title: "확대 결과의 윤곽선과 세부 질감 최종 검수",
        desc: "저장된 이미지를 뷰어에서 확대해 열어 계조 깨짐이나 과도한 윤곽선 강조가 없는지 최종 점검한 뒤 인쇄·게시에 활용합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO DESIGN GEAR",
      title: "전문가용 4K UHD 광색역 피벗 모니터",
      desc: "확대한 고해상도 이미지의 세부 디테일과 색감을 또렷하게 검수할 수 있는 4K UHD 모니터입니다.",
      specs: ["광색역 IPS 패널", "4K UHD 고해상도", "피벗 & 높낮이 조절"],
      buttonText: "4K 모니터 최저가 확인하기",
      coupangQuery: "4K 모니터",
      coupangUrl: "https://www.coupang.com/np/categories/178255",
      amazonQuery: "4k designer monitor dci-p3 pivot",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "heic-to-jpg": {
    badgeText: "Pro Format Conversion",
    headlineMain: "커머스 실무자가 전하는",
    headlineHighlight: "아이폰 HEIC 일괄 변환",
    headlineSuffix: "실전 노하우",
    subtitle: "아이폰 고효율 사진을 윈도우 PC와 스마트스토어에서 바로 열리는 JPG 등으로 일괄 변환하는 가이드입니다.",
    quoteTitle: "“출력 포맷과 품질 수치(1~100)만 용도에 맞게 고르면,",
    quoteHighlight: "윈도우 PC 및 쇼핑몰 상세페이지 등록 오류를 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "변환 후 사진 속성 및 화면 표시 상태 확인",
        desc: "스마트스토어 등록이나 증빙 제출 전 변환된 JPG 파일을 열어 회전 방향과 화질이 정상인지 확인해 두면 좋습니다.",
      },
      {
        num: "02",
        title: "용도에 맞는 JPG 품질(1~100, 기본 85) 조절",
        desc: "기본 품질 85를 기준으로 게시판·이메일 첨부용은 용량을 낮추고, 보관·인쇄용은 품질을 높여 저장하면 효율적입니다.",
      },
      {
        num: "03",
        title: "여러 장의 HEIC 사진 일괄 변환 활용",
        desc: "사진을 1장씩 변환하지 않고 여러 장을 한 번에 올려 일괄 변환하면 반복 작업을 줄일 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO MOBILE GEAR",
      title: "아이폰-PC 초고속 듀얼 C타입 OTG USB (256GB)",
      desc: "아이폰 앨범의 대용량 HEIC 사진과 원본 동영상을 PC로 간편하게 백업하고 전송할 수 있는 듀얼 단자 USB 메모리입니다.",
      specs: ["USB-C 고속 데이터 전송", "C타입 & USB-A 듀얼 단자", "아이폰 및 윈도우 PC 호환"],
      buttonText: "듀얼 OTG USB 최저가 확인하기",
      coupangQuery: "C타입 OTG USB",
      amazonQuery: "dual type-c usb flash drive 256gb for iphone pc",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "image-compress": {
    badgeText: "Pro Image Optimization",
    headlineMain: "퍼포먼스 마케터가 전하는",
    headlineHighlight: "상세페이지 경량 이미지 압축",
    headlineSuffix: "실전 비법",
    subtitle: "스마트스토어 및 자사몰 업로드에 알맞게 화질과 용량의 균형을 맞추는 이미지 압축 가이드입니다.",
    quoteTitle: "“권장 너비 860px 규격화와 85% 품질 룰만 적용해도,",
    quoteHighlight: "선명한 화질을 유지하며 상황에 따라 상세페이지 용량을 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "네이버 스마트스토어 권장 너비(가로 860px) 사전 리사이징",
        desc: "3000px 이상의 대형 원본을 그대로 올리면 플랫폼 서버가 임의로 다시 압축하며 화질이 뭉개지므로, 권장 너비(860px)로 먼저 리사이징한 후 압축합니다.",
      },
      {
        num: "02",
        title: "JPG·WebP 품질 80~85 구간 활용",
        desc: "품질 90 이상은 파일 크기만 커지는 경우가 많아, 보통 80~85 구간에서 화질과 용량의 균형을 맞추는 것이 효율적입니다.",
      },
      {
        num: "03",
        title: "모바일 로딩을 고려한 단일 파일 500KB 이하 권장",
        desc: "상세페이지 이미지 한 장의 용량을 500KB 이하로 맞추면 모바일 데이터 환경에서도 페이지가 한결 가볍게 열립니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO WORKSPACE GEAR",
      title: "인체공학 무선 버티컬 마우스 & 손목보호 패드",
      desc: "하루 수십 장의 상품 상세페이지 리터칭과 대량 이미지 편집 작업 시 손목 부담과 작업 피로를 줄이는 데 도움이 되는 인체공학 마우스입니다.",
      specs: ["57도 자연스러운 악수 각도", "도서관급 무소음 정밀 클릭", "블루투스 & 2.4GHz 무선 듀얼 페어링"],
      buttonText: "버티컬 마우스 최저가 확인하기",
      coupangQuery: "버티컬 마우스",
      amazonQuery: "ergonomic vertical wireless mouse",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // ==========================================================================
  // [마이크로 배치 2] PDF 실무 인기 3종 특화 (merge-pdf, pdf-to-word, sign-pdf)
  // ==========================================================================
  "merge-pdf": {
    badgeText: "Pro Document Assembly",
    headlineMain: "문서·사무 실무자가 전하는",
    headlineHighlight: "다중 업무 문서 PDF 통합",
    headlineSuffix: "실전 노하우",
    subtitle: "여러 장의 업무 문서, 영수증·보고서, 제안서 PDF를 순서에 맞춰 하나의 파일로 깔끔하게 합치는 가이드입니다.",
    quoteTitle: "“페이지 번호와 북마크 트리 구조만 맞춰도,",
    quoteHighlight: "제출 전 문서 정리가 훨씬 깔끔해집니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "모든 소스 문서의 페이지 회전각(0°/90°) 사전 통일",
        desc: "스캔된 세로 문서와 가로 문서가 섞이지 않도록 병합 전 페이지 방향을 통일해 두면 열람과 양면 인쇄가 편리합니다.",
      },
      {
        num: "02",
        title: "병합 전 불필요한 빈 페이지나 중복 첨부 정리",
        desc: "합칠 파일에 중복된 표지나 빈 페이지가 없는지 먼저 확인해 두면 통합 문서 용량과 분량을 깔끔하게 유지할 수 있습니다.",
      },
      {
        num: "03",
        title: "문서 간 해상도(DPI) 일관성 유지",
        desc: "72DPI 웹 캡처와 300DPI 고해상도 스캔본을 섞어 합칠 때는 사전에 150~200DPI 수준으로 해상도를 맞춰 두면 인쇄 품질이 균일합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO OFFICE GEAR",
      title: "양면 초고속 자동 급지(ADF) 문서 스캐너",
      desc: "여러 장의 종이 사무 서류와 영수증 묶음을 양면 자동 급지로 빠르게 스캔해 PDF로 정리할 수 있는 오피스 스캐너입니다.",
      specs: ["고속 양면 자동 급지(ADF)", "OCR 자동 텍스트 인식", "PDF 파일 바로 저장"],
      buttonText: "양면 스캐너 최저가 확인하기",
      coupangQuery: "문서 스캐너",
      amazonQuery: "duplex document scanner adf high speed",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "pdf-to-word": {
    badgeText: "Pro Layout Reconstruction",
    headlineMain: "문서 편집 전문가가 전하는",
    headlineHighlight: "표·서식 유지 워드 변환",
    headlineSuffix: "실전 비법",
    subtitle: "표가 많은 문서와 보고서의 레이아웃·글머리 기호가 흐트러지지 않도록 DOCX로 변환하는 실전 노하우입니다.",
    quoteTitle: "“OCR 문자 인식과 테이블 그리드 앵커링만 거치면,",
    quoteHighlight: "재타이핑 수작업 없이 즉시 수정 가능한 워드 문서가 완성됩니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "스캔 이미지 PDF의 광학 문자 인식(OCR) 전처리",
        desc: "텍스트가 아닌 이미지로 스캔된 문서는 기울기 보정과 대비 강화를 거치면 문자 인식 정확도를 높이는 데 도움이 됩니다.",
      },
      {
        num: "02",
        title: "복합 셀 병합 표의 가상 그리드(Virtual Grid) 복원",
        desc: "복잡한 재무제표 표는 텍스트 박스로 깨져서 들어가지 않도록 워드의 네이티브 Table XML 태그로 정확히 치환하여 문단 밀림을 방지합니다.",
      },
      {
        num: "03",
        title: "비표준 사내 글꼴의 시스템 표준 폰트 자동 대체",
        desc: "전산망 전용 폰트가 설치되지 않은 수신자 PC에서도 줄바꿈이 흐트러지지 않도록 나눔스퀘어/맑은고딕 계열로 서식을 매핑합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO WORKSTATION GEAR",
      title: "로지텍 MX Master 3S 최고급 무선 마우스",
      desc: "고속 휠 스크롤과 가로 스크롤 휠로 페이지 수가 많은 워드 문서와 엑셀 시트를 편리하게 탐색할 수 있는 사무용 마우스입니다.",
      specs: ["초고속 MagSpeed 마그네틱 휠", "어디서나 작동하는 8000 DPI 다크필드", "정숙한 무소음 클릭 & 인체공학"],
      buttonText: "MX Master 최저가 확인하기",
      coupangQuery: "MX Master 3S",
      amazonQuery: "logitech mx master 3s wireless mouse",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "sign-pdf": {
    badgeText: "Pro Sign Workflow",
    headlineMain: "문서 실무자가 전하는",
    headlineHighlight: "간편 PDF 서명·도장",
    headlineSuffix: "실전 원칙",
    subtitle: "브라우저 안에서 PDF 문서에 서명과 도장 이미지를 깔끔하게 배치하고 저장하는 실전 가이드입니다.",
    quoteTitle: "“도장 배경 투명화와 저장 전 위치 확인만 챙겨도,",
    quoteHighlight: "서명과 도장이 깔끔하게 배치된 제출용 문서를 완성할 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "실물 도장 이미지의 흰색 배경 투명화(PNG) 준비",
        desc: "종이에 찍은 도장을 촬영한 이미지는 흰색 배경을 미리 지우고 투명 PNG로 준비해 올리면 문서의 서식선이 가려지지 않고 깔끔하게 배치됩니다.",
      },
      {
        num: "02",
        title: "서명 배치 후 문서 페이지별 위치·크기 최종 점검",
        desc: "서명이나 도장을 올린 뒤에는 드래그와 크기 조절·회전 핸들로 여백과 정렬을 맞추고, 저장 전 각 페이지를 한 번 더 확인합니다.",
      },
      {
        num: "03",
        title: "저장 후 PDF 뷰어에서 서명 위치와 크기 다시 확인",
        desc: "다운로드한 PDF를 뷰어에서 열어 서명란 경계선과 겹치지 않는지, 출력 크기가 적당한지 최종 점검한 뒤 전달합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO SIGNATURE TABLET",
      title: "와콤 인튜어스 전자 서명 펜 타블렛",
      desc: "마우스보다 자연스러운 필압과 매끄러운 손글씨 서명을 PC 화면에 편리하게 입력할 수 있는 슬림 펜 타블렛입니다.",
      specs: ["4096단계 정밀 필압 감지 펜", "무건전지 가벼운 스타일러스", "슬림 & 컴팩트 휴대용 디자인"],
      buttonText: "와콤 타블렛 최저가 확인하기",
      coupangQuery: "와콤 타블렛",
      amazonQuery: "wacom intuos drawing tablet",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // ==========================================================================
  // [마이크로 배치 3] 비디오 실무 인기 3종 특화 (video-to-gif, trim-video, convert-video)
  // ==========================================================================
  "video-to-gif": {
    badgeText: "Pro High-FPS Motion GIF",
    headlineMain: "모션 디자이너가 전하는",
    headlineHighlight: "버벅임 없는 고화질 움짤",
    headlineSuffix: "제작 비법",
    subtitle: "블로그, 노션, 커뮤니티 업로드 용량에 맞춰 부드럽게 반복 재생되는 모션 GIF 생성 가이드입니다.",
    quoteTitle: "“팔레트 디더링과 프레임 스킵 룰만 적용해도,",
    quoteHighlight: "색상 깨짐을 줄이고 상황에 따라 파일 용량을 크게 낮출 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "256 색상 적응형 커스텀 팔레트(Adaptive Palette) 추출",
        desc: "영상 전체의 주요 색상을 바탕으로 256색 팔레트를 구성하면 그라데이션 줄무늬(Banding) 현상을 크게 줄일 수 있습니다.",
      },
      {
        num: "02",
        title: "모바일 로딩 최적화를 위한 15~24 FPS 프레임 조율",
        desc: "60FPS 원본을 그대로 변환하면 수십 메가바이트로 폭증하므로, 육안으로 끊김이 없는 20FPS 전후로 프레임을 감축하여 용량을 최적화합니다.",
      },
      {
        num: "03",
        title: "플랫폼 업로드 한도(10MB/20MB) 맞춤 가로 640px 리사이징",
        desc: "블로그나 메신저 업로드 용량 제한을 넘지 않도록 가로 해상도를 640~720px 수준으로 맞추면 한결 가볍게 재생됩니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO STREAM & CREATOR GEAR",
      title: "엘가토 스트림덱 MK.2 매크로 컨트롤러",
      desc: "반복되는 움짤 캡처, 단축키 실행, 타임라인 이동을 LCD 물리 키 하나로 원클릭 자동화해 주는 크리에이터 전용 매크로 콘솔입니다.",
      specs: ["15개 커스텀 LCD 키", "원클릭 영상 캡처 & 렌더 매크로", "탈부착 가능한 45도 스탠드"],
      buttonText: "스트림덱 최저가 확인하기",
      coupangQuery: "스트림덱",
      amazonQuery: "elgato stream deck mk2 creator console",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "trim-video": {
    badgeText: "Pro Frame-Accurate Cut",
    headlineMain: "영상 편집 감독이 전하는",
    headlineHighlight: "키프레임 기반 컷 편집",
    headlineSuffix: "실전 노하우",
    subtitle: "불필요한 재인코딩을 줄이고 필요한 하이라이트 구간만 깔끔하게 잘라내는 실전 팁입니다.",
    quoteTitle: "“빠른 컷(스트림 복사)과 정밀 컷을 상황에 맞게 고르면,",
    quoteHighlight: "불필요한 재인코딩 부담을 줄이고 빠르게 구간을 저장할 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "빠른 구간 자르기(스트림 복사)로 재인코딩 없이 추출",
        desc: "기본 빠른 컷 모드는 영상을 다시 압축하지 않고 원본 스트림을 복사해 잘라내므로 화질 저하를 줄이고 빠르게 추출할 수 있습니다.",
      },
      {
        num: "02",
        title: "자르기 전 대사·배경음 사이에 여유 구간(0.5초) 두기",
        desc: "말이나 음악이 끝나는 지점에 약간의 여유를 두고 시작·종료 시간을 잡으면 컷 경계에서 소리가 갑작스럽게 끊기는 느낌을 줄일 수 있습니다.",
      },
      {
        num: "03",
        title: "정확한 시점 절단이 필요할 때 정밀 컷(재인코딩) 선택",
        desc: "빠른 컷은 키프레임 단위로 잘려 시작점이 약간 어긋날 수 있으므로, 원하는 초에 정확히 맞춰야 할 때는 정밀 컷 옵션을 선택합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO VIDEO STORAGE GEAR",
      title: "삼성전자 T7 Shield 방열 외장 SSD (2TB)",
      desc: "고해상도 대용량 비디오 원본과 편집 클립을 야외 촬영 현장에서도 안정적으로 백업하고 옮길 수 있는 방수·방진 외장 SSD입니다.",
      specs: ["USB-C 고속 데이터 전송", "방수·방진 & 충격 완충 실리콘", "C타입 스마트폰/맥북/PC 직결"],
      buttonText: "외장 SSD 최저가 확인하기",
      coupangQuery: "외장 SSD 2TB",
      amazonQuery: "samsung t7 shield 2tb portable ssd",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "convert-video": {
    badgeText: "Pro Video Transcoding",
    headlineMain: "스트리밍 엔지니어가 전하는",
    headlineHighlight: "웹 표준 MP4/WebM 트랜스코딩",
    headlineSuffix: "호환성 원칙",
    subtitle: "아이폰 MOV, 구형 AVI, 대용량 MKV 영상을 모든 웹 브라우저와 안드로이드/아이폰에서 재생 가능한 표준 비디오로 변환하는 가이드입니다.",
    quoteTitle: "“H.264 프로파일과 FastStart(moov atom) 전진 배치만으로,",
    quoteHighlight: "웹 페이지에서 다운로드 완료 전 즉시 스트리밍 재생이 시작됩니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "웹 버퍼링 없는 즉각 재생을 위한 Moov Atom 헤더 전진(FastStart)",
        desc: "비디오 메타데이터(moov atom)를 파일 앞쪽에 배치하면 웹에서 전체 파일을 다 받기 전에도 빠르게 재생을 시작할 수 있습니다.",
      },
      {
        num: "02",
        title: "H.264 High Profile & AAC 128kbps 표준 오디오 결속",
        desc: "스마트TV, 윈도우, 맥, 모바일 브라우저 등 대부분의 기기에서 별도 코덱 없이 안정적으로 재생됩니다.",
      },
      {
        num: "03",
        title: "차세대 웹 최적화를 위한 WebM(VP9) 듀얼 소스 세팅",
        desc: "모던 브라우저 환경에서 WebM 포맷을 병행하면 웹 전송 용량을 더 효율적으로 줄이는 데 도움이 됩니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO COLOR MONITOR GEAR",
      title: "LG전자 울트라파인 4K 나노 IPS 전문가 모니터",
      desc: "넓은 색역(DCI-P3)과 4K 해상도를 지원해 인코딩 후 색감과 디테일을 세밀하게 검수할 수 있는 영상 작업용 모니터입니다.",
      specs: ["4K UHD 3840x2160 나노 IPS", "DCI-P3 98% 광색역 색교정", "USB Type-C 90W PD 충전"],
      buttonText: "울트라파인 최저가 확인하기",
      coupangQuery: "LG 4K 모니터",
      amazonQuery: "lg ultrafine 4k nano ips monitor",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // ==========================================================================
  // [마이크로 배치 4] 오디오 & 사운드 실무 3종 특화 (trim-audio, normalize-audio, convert-audio)
  // ==========================================================================
  "trim-audio": {
    badgeText: "Pro DAW-Grade Audio Trim",
    headlineMain: "사운드 엔지니어가 전하는",
    headlineHighlight: "클릭 노이즈 없는 음원 컷",
    headlineSuffix: "실전 비법",
    subtitle: "벨소리, 팟캐스트, 영상 BGM 편집 시 파형 기준선에 맞춰 튀는 잡음을 줄이며 매끄럽게 잘라내는 가이드입니다.",
    quoteTitle: "“파형 기준선 절단과 짧은 페이드만 적용해도,",
    quoteHighlight: "절단면에서 튀는 팝 노이즈를 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "파형 진폭이 0에 가까운 기준선 지점에서 절단",
        desc: "음파가 위아래로 진동하는 중간 지점이 아닌 중앙 기준선(0 진폭)에서 잘라야 스피커 떨림으로 인한 '틱' 소리가 발생하지 않습니다.",
      },
      {
        num: "02",
        title: "시작점 및 종료점 50ms 마이크로 페이드 인/아웃 결속",
        desc: "사람의 귀가 인지하지 못하는 극도로 짧은 50ms 볼륨 램프를 주어 음원이 자연스럽고 부드럽게 시작하고 끝나도록 정돈합니다.",
      },
      {
        num: "03",
        title: "원본 샘플 레이트(44.1kHz / 48kHz) 유지",
        desc: "유튜브/영상용 48kHz와 음원 스트리밍용 44.1kHz 원본 주파수를 리샘플링 왜곡 없이 그대로 보존하여 사출합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO MONITORING HEADPHONE",
      title: "오디오테크니카 ATH-M50x 프로 모니터링 헤드폰",
      desc: "사운드 엔지니어와 프로듀서들이 표준으로 사용하는 정밀 플랫 주파수 응답의 밀폐형 프로페셔널 스튜디오 모니터링 헤드폰입니다.",
      specs: ["45mm 대구경 드라이버", "플랫 성향 스튜디오 모니터링", "90도 회전 이어컵 & 폴딩 구조"],
      buttonText: "M50x 헤드폰 최저가 확인하기",
      coupangQuery: "ATH-M50x",
      amazonQuery: "audio technica ath m50x studio monitor headphones",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "normalize-audio": {
    badgeText: "Pro Loudness Normalization",
    headlineMain: "마스터링 디렉터가 전하는",
    headlineHighlight: "스트리밍 표준 음압 최적화",
    headlineSuffix: "실전 노하우",
    subtitle: "유튜브, 스포티파이, 팟캐스트 송출 시 음량이 너무 작거나 찢어지지 않도록 국제 표준(-14 LUFS)으로 평준화하는 실전 가이드입니다.",
    quoteTitle: "“EBU R128 통합 라우드니스(-14 LUFS) 기준만 맞추면,",
    quoteHighlight: "플랫폼 업로드 시 발생하는 급격한 음량 저하를 효과적으로 예방합니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "피크(Peak) 기준이 아닌 통합 라우드니스(LUFS) 측정 적용",
        desc: "단순 최대 볼륨이 아닌 사람의 청각 지각 특성(K-Weighting)을 반영한 ITU-R BS.1770 규격으로 전체 평균 볼륨을 계측합니다.",
      },
      {
        num: "02",
        title: "유튜브/스포티파이 타겟 -14 LUFS & True Peak -1.0 dBTP 준수",
        desc: "디지털-아날로그 변환 시 발생하는 인터샘플 피크(Inter-sample Peak) 클리핑을 막기 위해 트루 피크를 -1.0 dBTP 이하로 안전하게 락온합니다.",
      },
      {
        num: "03",
        title: "다이내믹 레인지 보존을 통한 찌그러짐 효과적 예방",
        desc: "과도한 음압 증폭으로 음악의 강약 대비가 뭉개지지 않도록 투명한 이득(Gain) 제어를 결속합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO AUDIO INTERFACE GEAR",
      title: "포커스라이트 스칼렛 2i2 4세대 오디오 인터페이스",
      desc: "넓은 다이내믹 레인지와 자동 게인 기능을 갖춰 녹음부터 음량 모니터링까지 안정적으로 지원하는 오디오 인터페이스입니다.",
      specs: ["120dB 초저노이즈 플래그십 컨버터", "Auto Gain & Clip Safe 클리핑 방지", "에어 모드(Air Mode) 콘솔 하모닉스"],
      buttonText: "스칼렛 2i2 최저가 확인하기",
      coupangQuery: "스칼렛 2i2",
      amazonQuery: "focusrite scarlett 2i2 4th gen audio interface",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  "convert-audio": {
    badgeText: "Pro Audio Transcoding",
    headlineMain: "음향 엔지니어가 전하는",
    headlineHighlight: "고음질 음원 포맷 변환",
    headlineSuffix: "실전 비법",
    subtitle: "스마트폰 음성 녹음 m4a, 고음질 FLAC, 대용량 WAV를 전 세계 모든 기기에서 즉시 재생되는 표준 320kbps MP3로 변환하는 가이드입니다.",
    quoteTitle: "“LAME 최고 비트레이트 320kbps CBR 인코딩만 적용해도,",
    quoteHighlight: "또렷한 음질을 유지하면서도 훨씬 가벼운 용량으로 공유할 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "음성 녹음(m4a/aac)의 범용 MP3 320kbps 고음질 일괄 변환",
        desc: "회의 녹음본이나 스마트폰 음성 메모를 사내 보고서 첨부 및 이메일 전송에 가장 안전한 320kbps MP3로 일원화합니다.",
      },
      {
        num: "02",
        title: "FLAC 보관용 변환 시 원본 비트 심도·샘플레이트 유지",
        desc: "하이엔드 음원을 변환할 때 가청 주파수를 초과하는 초고역대 배음 성분이 깎이지 않도록 무압축 정밀 디코딩을 거칩니다.",
      },
      {
        num: "03",
        title: "ID3v2 앨범 아트 및 곡 정보 메타데이터 유지",
        desc: "곡명, 아티스트, 앨범 커버 이미지가 변환 도중 지워지지 않도록 메타데이터 블록을 온전히 이식합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO HI-RES DAC GEAR",
      title: "피오(FiiO) KA13 고해상도 휴대용 DAC 헤드폰 앰프",
      desc: "스마트폰이나 노트북의 노이즈 가득한 기본 오디오 단자를 대체하여 32bit/384kHz 스튜디오 스펙 사운드를 출력해 주는 듀얼 CS43131 DAC 앰프입니다.",
      specs: ["듀얼 CS43131 플래그십 DAC 탑재", "4.4mm 밸런스드 & 3.5mm 듀얼 단자", "최대 550mW 강력한 데스크탑 모드"],
      buttonText: "FiiO DAC 최저가 확인하기",
      coupangQuery: "FiiO DAC",
      amazonQuery: "fiio ka13 portable dac headphone amp",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // 1. 이미지 대표: 배경 제거 (누끼따기)
  "remove-bg": {
    badgeText: "Pro Cutout Workflow",
    headlineMain: "전문가가 전하는",
    headlineHighlight: "깔끔한 배경 제거 촬영",
    headlineSuffix: "실전 노하우",
    subtitle: "배경 제거 결과의 경계선을 더 선명하게 얻기 위한 제품·인물 촬영 기본 가이드입니다.",
    quoteTitle: "“촬영 단계에서 조명과 배경만 챙겨도,",
    quoteHighlight: "배경 제거 후 수정 작업을 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "피사체와 배경의 명도·색상 대비 극대화",
        desc: "피사체가 흰색 계열 옷이나 제품일 때는 어두운 배경에서, 검은색 계열일 때는 밝은 배경에서 촬영하면 AI 경계선 분리 정확도가 크게 높아집니다.",
      },
      {
        num: "02",
        title: "그림자 분산을 위한 확산광(간접 조명) 세팅",
        desc: "피사체 바닥에 짙은 그림자가 드리우면 배경의 일부로 오인식될 수 있으므로, 간접 조명이나 라이트박스를 통해 그림자를 옅게 퍼뜨려주는 것이 핵심입니다.",
      },
      {
        num: "03",
        title: "스마트폰 기본 2x 망원 렌즈로 왜곡 억제",
        desc: "광각(1x) 렌즈의 가장자리 왜곡을 피하고 망원(2x) 렌즈로 약간 물러나 촬영하면 자연스러운 제품 비율을 살릴 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO STUDIO GEAR",
      title: "접이식 휴대용 LED 미니 스튜디오",
      desc: "배경지와 조명이 일체화된 미니 포토박스를 활용하면 그림자를 줄인 깔끔한 제품 원본 촬영이 편리합니다.",
      specs: ["그림자 억제 디퓨저", "고휘도 듀얼 LED 내장", "6색 무반사 배경지"],
      buttonText: "포토박스 최저가 확인하기",
      coupangQuery: "포토박스",
      amazonQuery: "portable photo studio lightbox",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },
  "remove-background": {
    badgeText: "Pro Cutout Workflow",
    headlineMain: "전문가가 전하는",
    headlineHighlight: "깔끔한 배경 제거 촬영",
    headlineSuffix: "실전 노하우",
    subtitle: "배경 제거 결과의 경계선을 더 선명하게 얻기 위한 제품·인물 촬영 기본 가이드입니다.",
    quoteTitle: "“촬영 단계에서 조명과 배경만 챙겨도,",
    quoteHighlight: "배경 제거 후 수정 작업을 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "피사체와 배경의 명도·색상 대비 극대화",
        desc: "피사체가 흰색 계열 옷이나 제품일 때는 어두운 배경에서, 검은색 계열일 때는 밝은 배경에서 촬영하면 AI 경계선 분리 정확도가 크게 높아집니다.",
      },
      {
        num: "02",
        title: "그림자 분산을 위한 확산광(간접 조명) 세팅",
        desc: "피사체 바닥에 짙은 그림자가 드리우면 배경의 일부로 오인식될 수 있으므로, 간접 조명이나 라이트박스를 통해 그림자를 옅게 퍼뜨려주는 것이 핵심입니다.",
      },
      {
        num: "03",
        title: "스마트폰 기본 2x 망원 렌즈로 왜곡 억제",
        desc: "광각(1x) 렌즈의 가장자리 왜곡을 피하고 망원(2x) 렌즈로 약간 물러나 촬영하면 자연스러운 제품 비율을 살릴 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO STUDIO GEAR",
      title: "접이식 휴대용 LED 미니 스튜디오",
      desc: "배경지와 조명이 일체화된 미니 포토박스를 활용하면 그림자를 줄인 깔끔한 제품 원본 촬영이 편리합니다.",
      specs: ["그림자 억제 디퓨저", "고휘도 듀얼 LED 내장", "6색 무반사 배경지"],
      buttonText: "포토박스 최저가 확인하기",
      coupangQuery: "포토박스",
      amazonQuery: "portable photo studio lightbox",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // 2. PDF 대표: PDF 압축 (compress-pdf)
  "compress-pdf": {
    badgeText: "Pro PDF Compression",
    headlineMain: "문서 엔지니어가 전하는",
    headlineHighlight: "초경량 PDF 압축",
    headlineSuffix: "실전 노하우",
    subtitle: "전자정부 및 기업 제안서 등록 시 용량 제한(10MB 이하)에 맞춰 PDF를 줄이는 실전 압축 가이드입니다.",
    quoteTitle: "“이미지 해상도와 폰트 구조만 정돈해도,",
    quoteHighlight: "문서 가독성을 유지하며 상황에 따라 파일 용량을 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "인쇄용(300DPI)을 화면열람용(150DPI)으로 분리",
        desc: "종이 인쇄용이 아닌 사내 결재 및 이메일 첨부용 문서는 150DPI 다운샘플링만으로 텍스트의 선명함을 유지하면서 용량을 극적으로 축소합니다.",
      },
      {
        num: "02",
        title: "불필요한 고용량 ICC 색상 프로파일 제거",
        desc: "CMYK 인쇄용 색상 프로파일이나 고용량 메타데이터(Exif/XMP)를 제거하고 sRGB 표준으로 일원화하면 수 메가바이트의 잉여 용량이 즉시 소거됩니다.",
      },
      {
        num: "03",
        title: "중복 임베딩 폰트 최적화 및 서브셋화",
        desc: "여러 페이지에 걸쳐 중복 포함된 폰트 데이터를 단일 서브셋 테이블로 재통합하여 문서 구조를 슬림화합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO OFFICE GEAR",
      title: "초고속 양면 문서 스캐너 ADF 세트",
      desc: "사무 서류와 영수증 묶음을 빠르게 스캔해 정리된 PDF로 만들 수 있는 사무용 문서 스캐너입니다.",
      specs: ["고속 양면 자동 급지 스캔", "OCR 자동 텍스트 인식", "PDF 파일 바로 저장"],
      buttonText: "고속 스캐너 최저가 확인하기",
      coupangQuery: "문서 스캐너",
      amazonQuery: "duplex document scanner auto feeder",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // 3. 비디오 대표: 비디오 압축 (compress-video & video-compress)
  "compress-video": {
    badgeText: "Pro Video Compression",
    headlineMain: "영상 디렉터가 전하는",
    headlineHighlight: "4K 고효율 비디오 압축",
    headlineSuffix: "실전 팁",
    subtitle: "유튜브, 인스타그램, 웹 업로드 시 화질과 재생 부담의 균형을 맞춘 비디오를 만드는 실전 노하우입니다.",
    quoteTitle: "“비트레이트와 코덱의 상관관계만 이해하면,",
    quoteHighlight: "선명한 디테일을 유지하며 용량만 절반 이하로 압축됩니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "H.265(HEVC) 코덱 활용으로 효율적인 용량 관리",
        desc: "H.264보다 압축 효율이 높은 H.265(HEVC) 코덱을 선택하면 화질을 유지하면서도 파일 크기를 더 효과적으로 줄일 수 있습니다.",
      },
      {
        num: "02",
        title: "고정 CRF(Constant Rate Factor) 21~23 기준값 적용",
        desc: "고정 비트레이트 대신 CRF 21~23 구간을 선택하면 움직임이 적은 장면과 많은 장면에 맞춰 용량을 효율적으로 배분합니다.",
      },
      {
        num: "03",
        title: "불필요한 4K ➔ 1080p 스마트 리스케일링",
        desc: "모바일 화면 중심의 재생 환경에서는 1080p로 해상도를 조정하면 선명함을 유지하면서 파일 크기와 전송 부담을 크게 줄일 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "CREATOR GEAR",
      title: "크리에이터용 초고속 방열 외장 NVMe SSD",
      desc: "대용량 비디오 원본 보관과 편집 파일 이동 시 안정적인 전송 속도를 지원하는 외장 스토리지입니다.",
      specs: ["최대 1050MB/s 전송 속도", "발열 제어 알루미늄 하우징", "PC/아이폰/스마트폰 직결 지원"],
      buttonText: "외장 SSD 최저가 확인하기",
      coupangQuery: "외장 SSD 2TB",
      amazonQuery: "portable external nvme ssd 2tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },
  "video-compress": {
    badgeText: "Pro Video Compression",
    headlineMain: "영상 디렉터가 전하는",
    headlineHighlight: "4K 고효율 비디오 압축",
    headlineSuffix: "실전 팁",
    subtitle: "유튜브, 인스타그램, 웹 업로드 시 화질과 재생 부담의 균형을 맞춘 비디오를 만드는 실전 노하우입니다.",
    quoteTitle: "“비트레이트와 코덱의 상관관계만 이해하면,",
    quoteHighlight: "선명한 디테일을 유지하며 용량만 절반 이하로 압축됩니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "H.265(HEVC) 코덱 활용으로 효율적인 용량 관리",
        desc: "H.264보다 압축 효율이 높은 H.265(HEVC) 코덱을 선택하면 화질을 유지하면서도 파일 크기를 더 효과적으로 줄일 수 있습니다.",
      },
      {
        num: "02",
        title: "고정 CRF(Constant Rate Factor) 21~23 기준값 적용",
        desc: "고정 비트레이트 대신 CRF 21~23 구간을 선택하면 움직임이 적은 장면과 많은 장면에 맞춰 용량을 효율적으로 배분합니다.",
      },
      {
        num: "03",
        title: "불필요한 4K ➔ 1080p 스마트 리스케일링",
        desc: "모바일 화면 중심의 재생 환경에서는 1080p로 해상도를 조정하면 선명함을 유지하면서 파일 크기와 전송 부담을 크게 줄일 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "CREATOR GEAR",
      title: "크리에이터용 초고속 방열 외장 NVMe SSD",
      desc: "대용량 비디오 원본 보관과 편집 파일 이동 시 안정적인 전송 속도를 지원하는 외장 스토리지입니다.",
      specs: ["최대 1050MB/s 전송 속도", "발열 제어 알루미늄 하우징", "PC/아이폰/스마트폰 직결 지원"],
      buttonText: "외장 SSD 최저가 확인하기",
      coupangQuery: "외장 SSD 2TB",
      amazonQuery: "portable external nvme ssd 2tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // 4. 오디오 대표: 음원 추출 (extract-audio)
  "extract-audio": {
    badgeText: "Pro Audio Extraction",
    headlineMain: "사운드 디자이너가 전하는",
    headlineHighlight: "고음질 음원 추출 & 분리",
    headlineSuffix: "실전 노하우",
    subtitle: "동영상 및 라이브 녹음본에서 잡음 없이 청명한 목소리와 배경음악을 온전히 분리하는 전문가 팁입니다.",
    quoteTitle: "“음원 추출 시 재압축 없는 원본 분리만으로,",
    quoteHighlight: "원본 음원의 선명함과 다이내믹 레인지를 그대로 유지할 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "다이렉트 스트림 복사(Direct Stream Copy)",
        desc: "MP4나 MKV 컨테이너에서 오디오를 추출할 때 불필요한 재인코딩 없이 원본 스트림을 유지하면 음질 저하를 줄일 수 있습니다.",
      },
      {
        num: "02",
        title: "음량 평준화를 위한 EBU R128 (-14 LUFS) 기준 준수",
        desc: "유튜브 및 팟캐스트 표준 규격인 -14 LUFS 기준에 맞추어 추출된 음원의 볼륨을 노멀라이즈하면 플랫폼 업로드 시 음량 깎임 현상을 방지합니다.",
      },
      {
        num: "03",
        title: "스테레오 위상 캔슬 방지 및 모노 호환성 검증",
        desc: "스마트폰 스피커 재생 시 보컬이 사라지는 위상 역전(Phase Cancellation)을 사전에 확인하여 깨끗한 중앙 보컬 이미지를 확보합니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO AUDIO GEAR",
      title: "단일 지향성 고음질 USB 콘덴서 마이크",
      desc: "주변 잡음과 울림을 차단하고 팟캐스트 및 보컬 원음을 또렷하게 수음하는 올인원 스튜디오 마이크입니다.",
      specs: ["24bit/96kHz 고해상도 수음", "단일 지향성 노이즈 억제", "헤드폰 다이렉트 모니터링"],
      buttonText: "콘덴서 마이크 최저가 확인하기",
      coupangQuery: "콘덴서 마이크",
      amazonQuery: "usb condenser microphone podcast set",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // 5. 파일 대표: 압축 해제 (extract-zip & create-zip)
  "extract-zip": {
    badgeText: "Pro Archive Extraction",
    headlineMain: "보안 엔지니어가 전하는",
    headlineHighlight: "대용량 아카이브 안전 해제",
    headlineSuffix: "무결성 원칙",
    subtitle: "압축 파일 해제 전 인코딩과 파일 구조를 확인해 오류를 줄이는 안전한 데이터 복원 가이드입니다.",
    quoteTitle: "“압축 해제 전 인코딩 코드페이지만 확인해도,",
    quoteHighlight: "파일명 깨짐과 압축 해제 오류를 효과적으로 예방할 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "윈도우-맥 상호 호환을 위한 UTF-8 코드페이지 강제",
        desc: "윈도우(CP949)에서 압축한 한글 파일이 맥에서 깨지는 자모 분리 현상을 효과적 예방하기 위해 UTF-8 헤더를 기본 적용합니다.",
      },
      {
        num: "02",
        title: "다중 분할 압축본의 파일명 일치 및 CRC32 검증",
        desc: "part1, part2 분할 볼륨이 모두 동일 폴더에 존재하는지 확인하고 해시 체크섬을 대조하여 손상된 블록의 유무를 사전 판별합니다.",
      },
      {
        num: "03",
        title: "압축 폭탄(Zip Bomb) 방어를 위한 임계 비율 검사",
        desc: "출처가 불분명한 압축 파일은 해제 전 내부 파일 목록과 크기를 먼저 확인하고, 서버 처리 파일은 약 1시간 후 자동 삭제됩니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO STORAGE GEAR",
      title: "충격 방지 내구성 대용량 백업 외장하드 (4TB+)",
      desc: "소중한 업무 파일과 대용량 프로젝트 아카이브를 외부 충격과 데이터 손상으로부터 안전하게 지켜줍니다.",
      specs: ["밀리터리 등급 충격 방지 댐퍼", "USB 3.2 고속 전송 인터페이스", "하드웨어 256비트 암호화"],
      buttonText: "백업 외장하드 최저가 확인하기",
      coupangQuery: "외장하드 4TB",
      amazonQuery: "rugged external hard drive 4tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },
  "create-zip": {
    badgeText: "Pro Archive Packaging",
    headlineMain: "보안 엔지니어가 전하는",
    headlineHighlight: "효율적인 ZIP 압축 패키징",
    headlineSuffix: "실전 노하우",
    subtitle: "다중 파일 전송 및 백업 시 손상과 에러를 방지하는 표준 아카이빙 가이드입니다.",
    quoteTitle: "“압축 시 포맷 특성에 맞게 압축 레벨을 선택하면,",
    quoteHighlight: "불필요한 처리 시간을 줄이고 대량 파일을 깔끔하게 묶을 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "이미 압축된 미디어(JPG/MP4)는 Store 모드로 고속 묶기",
        desc: "이미 압축된 파일에 Deflate 알고리즘을 중복 적용하면 CPU만 낭비되므로, 무압축 Store 모드로 순식간에 묶는 것이 효율적입니다.",
      },
      {
        num: "02",
        title: "한글 파일명 호환성을 위한 UTF-8 플래그 강제",
        desc: "타 OS 환경의 수신자가 파일을 풀었을 때 외계어 깨짐이 발생하지 않도록 ZIP 헤더에 UTF-8 인코딩 비트를 강제 활성화합니다.",
      },
      {
        num: "03",
        title: "중요 문서 전송 시 AES-256 비트 암호화 결속",
        desc: "중요한 업무 문서를 압축할 때는 구형 ZipCrypto 대신 AES-256 암호화를 설정해 무단 열람 위험을 줄일 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO NVME GEAR",
      title: "방열 알루미늄 외장 NVMe SSD (1TB~2TB)",
      desc: "대용량 파일 묶음과 압축 파일을 USB-C 고속 인터페이스로 안정적으로 백업하고 이동할 수 있습니다.",
      specs: ["1050MB/s 초고속 읽기/쓰기", "알루미늄 쿨링 방열 하우징", "USB-C 3.2 Gen 2"],
      buttonText: "외장 SSD 최저가 확인하기",
      coupangQuery: "외장 SSD NVMe 1TB",
      amazonQuery: "rugged external ssd nvme 1tb",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },

  // [마이크로 배치 5] 파일/압축 실무 도구 특화 (csv-excel)
  "csv-excel": {
    badgeText: "Pro Spreadsheet Workflow",
    headlineMain: "사무·데이터 실무자가 전하는",
    headlineHighlight: "대용량 CSV ➔ 엑셀 정확 변환",
    headlineSuffix: "실전 노하우",
    subtitle: "숫자 깨짐과 자모 분리를 줄이는 이커머스 정산 및 업무 제출용 스프레드시트 변환 가이드입니다.",
    quoteTitle: "“앞자리 0 보존과 UTF-8 BOM 규칙만 지켜도,",
    quoteHighlight: "전표 재작성과 데이터 서식 오류를 크게 줄일 수 있습니다.",
    quoteSuffix: "”",
    tips: [
      {
        num: "01",
        title: "우편번호·사업자번호 앞자리 '0' 유실 방지 텍스트 강제",
        desc: "010, 00123 같은 고유 식별자가 숫자 서식으로 자동 치환되어 앞자리 0이 증발하는 대형 사고를 막기 위해 텍스트 문자열('@')로 원형을 보존합니다.",
      },
      {
        num: "02",
        title: "한글 완성형 깨짐 효과적 예방 UTF-8 with BOM 인젝션",
        desc: "마이크로소프트 엑셀 구버전에서 CSV를 더블클릭할 때 한글이 외계어로 깨지는 현상을 방지하기 위해 파일 헤더에 3바이트 BOM을 정밀 삽입합니다.",
      },
      {
        num: "03",
        title: "대용량 시트 변환 시 불필요한 서식 최소화",
        desc: "대용량 데이터를 변환할 때 불필요한 셀 서식을 줄이면 결과 파일 크기와 스프레드시트 열기 부담을 낮출 수 있습니다.",
      },
    ],
    gear: {
      categoryBadge: "PRO OFFICE GEAR",
      title: "사무·데이터 입력용 무선 기계식 숫자 키패드",
      desc: "전표 데이터와 엑셀 매출 정산 숫자를 반복 입력할 때 손목 부담을 줄이고 작업 효율을 높여주는 무선 넘버패드입니다.",
      specs: ["저소음 기계식 스위치", "블루투스 & 2.4G 듀얼 무선", "엑셀 전용 계산기 핫키"],
      buttonText: "기계식 숫자 키패드 최저가 확인하기",
      coupangQuery: "기계식 숫자 키패드 무선",
      amazonQuery: "mechanical numeric keypad wireless bluetooth",
      disclosureKo: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      disclosureEn: "* As an Amazon Associate, we earn from qualifying purchases.",
    },
  },
};

// ============================================================================
// ── Aliases & Canonical Tool IDs Mapping ────────────────────────────────────
// ============================================================================
TOOL_SPECIFIC_OVERRIDES["upscale"] = TOOL_SPECIFIC_OVERRIDES["image-upscale"];
TOOL_SPECIFIC_OVERRIDES["upscale-image"] = TOOL_SPECIFIC_OVERRIDES["image-upscale"];
TOOL_SPECIFIC_OVERRIDES["compress"] = TOOL_SPECIFIC_OVERRIDES["image-compress"];
TOOL_SPECIFIC_OVERRIDES["compress-image"] = TOOL_SPECIFIC_OVERRIDES["image-compress"];
TOOL_SPECIFIC_OVERRIDES["heic-convert"] = TOOL_SPECIFIC_OVERRIDES["heic-to-jpg"];
TOOL_SPECIFIC_OVERRIDES["convert-heic"] = TOOL_SPECIFIC_OVERRIDES["heic-to-jpg"];
TOOL_SPECIFIC_OVERRIDES["pdf-compress"] = TOOL_SPECIFIC_OVERRIDES["compress-pdf"];
TOOL_SPECIFIC_OVERRIDES["video-compress"] = TOOL_SPECIFIC_OVERRIDES["compress-video"];
TOOL_SPECIFIC_OVERRIDES["audio-extract"] = TOOL_SPECIFIC_OVERRIDES["extract-audio"];
TOOL_SPECIFIC_OVERRIDES["zip-extract"] = TOOL_SPECIFIC_OVERRIDES["extract-zip"];
TOOL_SPECIFIC_OVERRIDES["unzip-files"] = TOOL_SPECIFIC_OVERRIDES["extract-zip"];
TOOL_SPECIFIC_OVERRIDES["unzip"] = TOOL_SPECIFIC_OVERRIDES["extract-zip"];
TOOL_SPECIFIC_OVERRIDES["zip-files"] = TOOL_SPECIFIC_OVERRIDES["create-zip"];
TOOL_SPECIFIC_OVERRIDES["zip"] = TOOL_SPECIFIC_OVERRIDES["create-zip"];
TOOL_SPECIFIC_OVERRIDES["csvexcel"] = TOOL_SPECIFIC_OVERRIDES["csv-excel"];
TOOL_SPECIFIC_OVERRIDES["csv-to-excel"] = TOOL_SPECIFIC_OVERRIDES["csv-excel"];
TOOL_SPECIFIC_OVERRIDES["pdf-merge"] = TOOL_SPECIFIC_OVERRIDES["merge-pdf"];
TOOL_SPECIFIC_OVERRIDES["combine-pdf"] = TOOL_SPECIFIC_OVERRIDES["merge-pdf"];
TOOL_SPECIFIC_OVERRIDES["pdf-word"] = TOOL_SPECIFIC_OVERRIDES["pdf-to-word"];
TOOL_SPECIFIC_OVERRIDES["pdftoword"] = TOOL_SPECIFIC_OVERRIDES["pdf-to-word"];
TOOL_SPECIFIC_OVERRIDES["pdf-docx"] = TOOL_SPECIFIC_OVERRIDES["pdf-to-word"];
TOOL_SPECIFIC_OVERRIDES["pdf-to-docx"] = TOOL_SPECIFIC_OVERRIDES["pdf-to-word"];
TOOL_SPECIFIC_OVERRIDES["pdf-sign"] = TOOL_SPECIFIC_OVERRIDES["sign-pdf"];
TOOL_SPECIFIC_OVERRIDES["gif-video"] = TOOL_SPECIFIC_OVERRIDES["video-to-gif"];
TOOL_SPECIFIC_OVERRIDES["video-gif"] = TOOL_SPECIFIC_OVERRIDES["video-to-gif"];
TOOL_SPECIFIC_OVERRIDES["video-trim"] = TOOL_SPECIFIC_OVERRIDES["trim-video"];
TOOL_SPECIFIC_OVERRIDES["video-convert"] = TOOL_SPECIFIC_OVERRIDES["convert-video"];
TOOL_SPECIFIC_OVERRIDES["video-to-mp4"] = TOOL_SPECIFIC_OVERRIDES["convert-video"];
TOOL_SPECIFIC_OVERRIDES["audio-trim"] = TOOL_SPECIFIC_OVERRIDES["trim-audio"];
TOOL_SPECIFIC_OVERRIDES["cut-audio"] = TOOL_SPECIFIC_OVERRIDES["trim-audio"];
TOOL_SPECIFIC_OVERRIDES["audio-normalize"] = TOOL_SPECIFIC_OVERRIDES["normalize-audio"];
TOOL_SPECIFIC_OVERRIDES["loudness-normalize"] = TOOL_SPECIFIC_OVERRIDES["normalize-audio"];
TOOL_SPECIFIC_OVERRIDES["audio-convert"] = TOOL_SPECIFIC_OVERRIDES["convert-audio"];

// ============================================================================
// 3. 지능형 조회 함수 (Lookup with Fallback)
// ============================================================================
export function hasToolSpecificProTips(toolId: string): boolean {
  const normId = (toolId || "").toLowerCase().trim();
  if (!normId) return false;
  if (TOOL_SPECIFIC_OVERRIDES[normId]) return true;
  if (normId.startsWith("image-") && TOOL_SPECIFIC_OVERRIDES[normId.replace(/^image-/, "")]) return true;
  if (TOOL_SPECIFIC_OVERRIDES[`image-${normId}`]) return true;
  if (normId.startsWith("pdf-") && TOOL_SPECIFIC_OVERRIDES[normId.replace(/^pdf-/, "")]) return true;
  if (TOOL_SPECIFIC_OVERRIDES[`pdf-${normId}`]) return true;
  if (normId.startsWith("video-") && TOOL_SPECIFIC_OVERRIDES[normId.replace(/^video-/, "")]) return true;
  if (TOOL_SPECIFIC_OVERRIDES[`video-${normId}`]) return true;
  return false;
}

export function getToolProTipsData(toolId: string, category?: string): ToolProTipsData {
  const normId = (toolId || "").toLowerCase().trim();

  // 1. 도구 고유 ID 정밀 매칭 (직접 매칭)
  let override = TOOL_SPECIFIC_OVERRIDES[normId];

  // 2. 접두사 치환 유연 매칭 (image-upscale <-> upscale, compress <-> image-compress)
  if (!override) {
    if (normId.startsWith("image-")) {
      override = TOOL_SPECIFIC_OVERRIDES[normId.replace(/^image-/, "")];
    } else {
      override = TOOL_SPECIFIC_OVERRIDES[`image-${normId}`];
    }
  }
  if (!override) {
    if (normId.startsWith("pdf-")) {
      override = TOOL_SPECIFIC_OVERRIDES[normId.replace(/^pdf-/, "")];
    } else {
      override = TOOL_SPECIFIC_OVERRIDES[`pdf-${normId}`];
    }
  }
  if (!override) {
    if (normId.startsWith("video-")) {
      override = TOOL_SPECIFIC_OVERRIDES[normId.replace(/^video-/, "")];
    } else {
      override = TOOL_SPECIFIC_OVERRIDES[`video-${normId}`];
    }
  }

  // 3. 카테고리 기본값 조회 (지정되지 않거나 없는 경우 image 기본)
  const normCategory = (category || "").toLowerCase();
  const defaultCategoryData =
    CATEGORY_DEFAULTS[normCategory] ||
    CATEGORY_DEFAULTS.image;

  if (!override) {
    return defaultCategoryData;
  }

  // 4. 도구별 오버라이드 병합
  return {
    ...defaultCategoryData,
    ...override,
    tips: override.tips || defaultCategoryData.tips,
    gear: override.gear || defaultCategoryData.gear,
  };
}

