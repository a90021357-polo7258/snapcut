# -*- coding: utf-8 -*-
import sys
import re

target_path = r"c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\src\lib\custom-i18n.ts"

# -------------------------------------------------------------
# KO DATA
# -------------------------------------------------------------
ko_perspective_crop_spec = """    perspectiveCropSpec: {
      title: "CamScanner급 4점 원근 왜곡 보정 및\\n스마트 문서 스캐너",
      subtitle: "스마트폰으로 삐뚤게 찍은 영수증, 계약서, 신분증을 4점 핀으로 평평하게 펴고 매직 스캔 필터로 선명하게 스캔합니다.",
      badge: "4-Point Homography Warp",
      engineBadge: "100% 온디바이스 0.05s",
      showcase: {
        beforeBadge: "비뚤어진 원본",
        beforeLabel: "스마트폰으로 비스듬히 촬영한 영수증",
        afterBadge: "매직 스캔 완료",
        afterLabel: "평탄화 및 매직 스캔 보정 완료본",
        metricTag: "0.05s · 100% 무손실 보정",
      },
      differentiatorsHeadline: {
        prefix: "삐뚤어진 사진도 스캐너로 뽑은 듯,",
        highlight: "완벽한 3×3 투영 기하 평탄화",
        description: "사다리꼴로 왜곡된 문서의 4개 모서리를 인식하여 정면에서 스캔한 직사각형 문서로 평평하게 펴고 그림자를 제거합니다.",
      },
      differentiators: [
        {
          tabLabel: "01. 4점 원근 보정",
          title: "3×3 Homography 기하 변환 엔진",
          desc: "삐뚤어진 영수증의 모서리 4점을 지정하면 완벽한 직사각형 평면으로 복원합니다.",
          stat: "기하 왜곡 99.8% 보정",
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
          stat: "배경 불균일도 94% 제거",
          todayTitle: "단순 흑백 변환",
          todayDesc: "그림자가 있는 부분이 시커멓게 뭉개져 영수증 글씨를 읽을 수 없게 됩니다.",
          withSnapCutTitle: "적응형 매직 스캔",
          withSnapCutDesc: "종이 밝기와 잉크 명암을 분리하여 그림자만 제거하고 활자는 또렷하게 살립니다.",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. 온디바이스 0원",
          title: "브라우저 내 즉시 실행 & 완전한 프라이버시",
          desc: "통장 사본, 계약서, 신분증 등 민감한 서류가 외부 서버로 전송되지 않습니다.",
          stat: "서버 전송 0 byte · 100% 로컬",
          todayTitle: "클라우드 업로드 방식",
          todayDesc: "개인정보가 담긴 서류가 외부 서버로 업로드되어 유출 위험이 있고 요금이 부과됩니다.",
          withSnapCutTitle: "100% 온디바이스 격리",
          withSnapCutDesc: "사용자 브라우저 RAM 내에서 연산이 완료되므로 보안이 철저하며 무제한 무료입니다.",
          badge: "ZERO-SERVER-COST",
        },
      ],
      faqs: [
        {
          question: "비뚤어진 영수증이나 계약서가 정말 스캐너로 뽑은 것처럼 평평해지나요?",
          answer: "네, 100% 완벽히 복원됩니다. 4개의 모서리 핀을 영수증 꼭짓점에 맞추면 3×3 투영 행렬(Homography Matrix) 연산을 통해 사다리꼴 왜곡을 정면 직사각형으로 펼쳐냅니다.",
        },
        {
          question: "손 그림자나 조명 얼룩도 깨끗하게 제거할 수 있나요?",
          answer: "네, 내장된 '매직 스캔(Magic Scan)' 적응형 필터를 켜면 배경의 누런 조명과 손 그림자를 자동으로 미백 처리하고 글씨 잉크 명암비만 +85% 부스팅합니다.",
        },
        {
          question: "주민등록증이나 통장 사본 같은 금융 서류를 올려도 안전한가요?",
          answer: "완벽하게 안전합니다. SNAP CUT은 100% 온디바이스 클라이언트 사이드 기술을 사용하여 모든 처리가 귀하의 브라우저 RAM 내부에서만 이루어지며, 단 1바이트도 외부 서버로 전송되지 않습니다.",
        },
        {
          question: "A4 용지나 신분증 표준 크기로 맞출 수 있나요?",
          answer: "네, ISO 216 A4 비율(1:1.414), 신분증 ID-1(85.6×54mm), 영수증 롱 포맷 등 원클릭 규격 스냅 프리셋을 지원합니다.",
        },
        {
          question: "보정이 끝난 문서는 어떤 포맷으로 저장되나요?",
          answer: "글씨 윤곽선이 뭉개지지 않는 무손실 PNG 포맷 또는 출력용 고해상도 단일 PDF 파일로 즉시 저장하실 수 있습니다.",
        },
        {
          question: "하루 이용 횟수나 크기에 제한이 있나요?",
          answer: "횟수 제한 없이 완전 무료이며, 최대 50MB 크기의 고해상도 스마트폰 사진도 브라우저 메모리 안에서 끊김 없이 처리 가능합니다.",
        },
        {
          question: "모바일 스마트폰에서도 모서리 핀을 정밀하게 맞출 수 있나요?",
          answer: "네, 손가락으로 화면을 누를 때 가려지는 영역을 보여주는 실시간 '2.4배율 루페 돋보기'가 작동하여 0.5% 단위로 정밀하게 맞출 수 있습니다.",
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
      titleHighlight: "SNAP CUT WebGPU",
      titleSuffix: "엔진이 기존 방식을 압도하는가",
      subtitle: "외부 서버 업로드 대기 시간 없이, 사용자 브라우저의 GPU 셰이더를 직접 구동합니다.\\n서버 유지비 0원, 데이터 유출 0%의 압도적 효율을 경험하세요.",
      colHeaders: {
        criteria: "비교 기준",
        snapcut: "SNAP CUT WebGPU",
        cloudApi: "클라우드 유료 API\\n(remove.bg 등)",
        opensource: "오픈소스 라이브러리\\n(Python rembg)",
        manual: "수작업 펜툴\\n(Photoshop 수작업)",
      },
      rows: [
        {
          criteria: "단일 누끼 처리 속도",
          snapcutMain: "0.22초",
          snapcutSub: "WebGPU 셰이더 가속",
          cloudApiMain: "2.5초 ~ 5초",
          cloudApiSub: "네트워크 왕복 대기",
          openSourceMain: "1.2초 ~ 3.5초",
          openSourceSub: "CPU/GPU 의존",
          manualMain: "5분 ~ 15분",
          manualSub: "디자이너 수작업",
        },
        {
          criteria: "개인정보 및 보안성",
          snapcutMain: "100% 로컬",
          snapcutSub: "서버 유출 0% 완전 보장",
          cloudApiMain: "취약",
          cloudApiSub: "외부 클라우드 전송",
          openSourceMain: "보통",
          openSourceSub: "자체 호스팅 필요",
          manualMain: "높음",
          manualSub: "로컬 PC 수작업",
        },
        {
          criteria: "최대 출력 해상도",
          snapcutMain: "4K UHD",
          snapcutSub: "3840×2160 원본 무손실",
          cloudApiMain: "제한적",
          cloudApiSub: "고화질 시 추가 과금",
          openSourceMain: "자유",
          openSourceSub: "하드웨어 사양 의존",
          manualMain: "무제한",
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
          snapcutMain: "동시 50장+",
          snapcutSub: "브라우저 Worker 병렬",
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
          snapcutSub: "웹 브라우저 0초 실행",
          cloudApiMain: "가입 필요",
          cloudApiSub: "API 키 발급 및 결제",
          openSourceMain: "복잡",
          openSourceSub: "Python/CUDA 환경 구축",
          manualMain: "무거움",
          manualSub: "전문 소프트웨어 구독",
        },
        {
          criteria: "서버 및 인프라 의존성",
          snapcutMain: "완전 독립",
          snapcutSub: "0바이트 서버 유지비",
          cloudApiMain: "의존적",
          cloudApiSub: "서버 장애 시 중단",
          openSourceMain: "의존적",
          openSourceSub: "자체 인프라 서버 비용",
          manualMain: "독립",
          manualSub: "로컬 PC 단독 구동",
        },
        {
          criteria: "이용 요금 및 과금 체계",
          snapcutMain: "완전 무료",
          snapcutSub: "무제한 0원 영구 보장",
          cloudApiMain: "종량제 과금",
          cloudApiSub: "장당 200~1,000원",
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
      subtitle: "디자이너 및 이커머스 실무자가 추천하는 픽셀 무손실 변환 및 촬영 최적화 가이드입니다.",
      quoteTitle: "“작업 시작 전 30초만 신경 쓰면,",
      quoteHighlight: "이미지 리터칭 시간이 10분의 1로 단축됩니다.",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "피사체와 배경의 명도·색상 대비 극대화",
          desc: "피사체가 밝은 색상일 때는 어두운 배경, 어두운 색상일 때는 밝은 배경에서 촬영하면 AI 경계선 감지 정밀도가 99.8%까지 수직 상승합니다.",
        },
        {
          num: "02",
          title: "그림자 분산을 위한 확산광(간접 조명) 세팅",
          desc: "피사체 바닥에 짙은 그림자가 드리우면 배경의 일부로 오인식될 수 있으므로, 간접 조명이나 라이트박스를 통해 그림자를 옅게 퍼뜨려줍니다.",
        },
        {
          num: "03",
          title: "스마트폰 기본 2x 망원 렌즈로 왜곡 억제",
          desc: "광각(1x) 렌즈의 가장자리 왜곡을 피하고 2배율(2x) 렌즈로 1m 가량 물러나 촬영하면 왜곡 없는 완벽한 제품 비율을 그대로 살릴 수 있습니다.",
        },
      ],
      gear: {
        categoryBadge: "PRO STUDIO GEAR",
        title: "접이식 휴대용 LED 미니 스튜디오",
        desc: "배경지와 조명이 일체화된 미니 포토박스 하나면 그림자 없는 깔끔한 제품 누끼 원본 촬영이 1초 만에 완성됩니다.",
        specs: ["그림자 억제 디퓨저", "고휘도 듀얼 LED 내장", "6색 무반사 배경지"],
        buttonText: "포토박스 실시간 최저가 비교",
        disclosure: "* 쿠팡 파트너스 활동의 일환으로 일정 수수료를 제공받을 수 있습니다.",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} 자주 묻는 질문`,
      headerDesc: "상업적 이용, 보안 정책, 세부 기능에 대해 가장 많이 주시는 질문들을 모았습니다.",
      securityBadge: "Zero-Log",
      securityTitle: "100% 제로 로그 보안 무결성 보증",
      securityDesc: "본 도구는 사용자의 사진이나 개인 문서를 서버 디스크에 영구 저장하지 않으며, 작업 완료 즉시 메모리에서 영구 파기합니다.",
      securityChecks: [
        "인메모리 스트림 처리 후 즉시 언링크(Unlink)",
        "탭 닫을 시 브라우저 메모리 즉각 소멸",
        "AI 모델 학습용 데이터 무단 수집 제로",
      ],
      hubBackLink: "전체 240+ 미디어 도구 허브 보기",
    },"""

# -------------------------------------------------------------
# JA DATA
# -------------------------------------------------------------
ja_perspective_crop_spec = """    perspectiveCropSpec: {
      title: "CamScanner級 4点透視歪み補正＆\\nスマートドキュメントスキャナー",
      subtitle: "スマホで斜めに撮影したレシート、契約書、身分証の4隅を指定し、フラットな平面に補正してマジックスキャンで鮮明化します。",
      badge: "4-Point Homography Warp",
      engineBadge: "100% オンデバイス 0.05秒",
      showcase: {
        beforeBadge: "斜めの原本",
        beforeLabel: "スマホで斜めに撮影したレシート",
        afterBadge: "スキャン完了",
        afterLabel: "平面化＆マジックスキャン補正完了",
        metricTag: "0.05秒 · 100%可逆補正",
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
          stat: "幾何学的歪み 99.8%補正",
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
          stat: "背景ムラ 94%除去",
          todayTitle: "単純な白黒変換",
          todayDesc: "影のある部分が黒く潰れてしまい、レシートの文字が読めなくなります。",
          withSnapCutTitle: "適応型マジックスキャン",
          withSnapCutDesc: "用紙の明るさとインクのコントラストを分離し、影だけを除去して文字を鮮明に残します。",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. オンデバイス0円",
          title: "ブラウザ内即時実行＆完全プライバシー保護",
          desc: "通帳のコピー、契約書、身分証明書などの機密書類が外部サーバーに送信されません。",
          stat: "サーバー送信 0 byte · 100% ローカル",
          todayTitle: "クラウドアップロード方式",
          todayDesc: "個人情報を含む書類が外部サーバーに保存され、情報漏洩リスクと課金が発生します。",
          withSnapCutTitle: "100% オンデバイス隔離",
          withSnapCutDesc: "ユーザーのブラウザRAM内で処理が完結するため安全性が高く、無制限・完全無料です。",
          badge: "ZERO-SERVER-COST",
        },
      ],
      faqs: [
        {
          question: "斜めに撮ったレシートや契約書が本当にスキャナーのように真っ直ぐになりますか？",
          answer: "はい、100%真っ直ぐに復元されます。書類の4つの角にピンを合わせると、3×3射影行列（ホモグラフィ）演算によって台形の歪みを正面長方形へと瞬時に展開します。",
        },
        {
          question: "手の影や室内の照明ムラも綺麗に消せますか？",
          answer: "はい、内蔵の「マジックスキャン（Magic Scan）」フィルターを有効にすると、紙の黄ばみや手の影を自動的に美白し、文字の黒インクコントラストを+85%引き上げます。",
        },
        {
          question: "身分証明書や通帳コピーなどの機密文書をアップロードしても安全ですか？",
          answer: "完全に安全です。SNAP CUTは100%クライアントサイド技術を採用しており、すべての処理がブラウザのRAM内でのみ行われ、1バイトも外部サーバーに送信されません。",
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
          answer: "利用制限は一切なく完全無料です。最大50MBの高解像度スマホ写真でもブラウザメモリ内で快適に処理できます。",
        },
        {
          question: "スマートフォンの画面でも4隅のピンを正確に指定できますか？",
          answer: "はい、画面をタッチした際に指で隠れる部分を映し出すリアルタイム「2.4倍ルーペ拡大鏡」が作動し、0.5%単位で精密に調整できます。",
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
      titleHighlight: "SNAP CUT WebGPU",
      titleSuffix: "エンジンが従来手法を圧倒するのか",
      subtitle: "外部サーバーへのアップロード待機時間ゼロで、ブラウザのGPUシェーダーを直接駆動します。\\nサーバー維持費0円・データ漏洩0%の圧倒的な効率をご体験ください。",
      colHeaders: {
        criteria: "比較基準",
        snapcut: "SNAP CUT WebGPU",
        cloudApi: "クラウド有料API\\n(remove.bgなど)",
        opensource: "オープンソース\\n(Python rembg)",
        manual: "手動ペンスケッチ\\n(Photoshop手作業)",
      },
      rows: [
        {
          criteria: "処理速度",
          snapcutMain: "0.22秒",
          snapcutSub: "WebGPUシェーダー加速",
          cloudApiMain: "2.5秒〜5秒",
          cloudApiSub: "ネットワーク往復遅延",
          openSourceMain: "1.2秒〜3.5秒",
          openSourceSub: "CPU/GPU性能依存",
          manualMain: "5分〜15分",
          manualSub: "デザイナーの手作業",
        },
        {
          criteria: "プライバシー・セキュリティ",
          snapcutMain: "100% ローカル",
          snapcutSub: "外部流出0%完全保証",
          cloudApiMain: "脆弱",
          cloudApiSub: "外部クラウド転送必須",
          openSourceMain: "普通",
          openSourceSub: "セルフホスティング必要",
          manualMain: "高い",
          manualSub: "ローカルPC手作業",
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
          snapcutMain: "完全独立",
          snapcutSub: "サーバー維持費0円",
          cloudApiMain: "依存的",
          cloudApiSub: "障害時に停止",
          openSourceMain: "依存的",
          openSourceSub: "自前サーバー費発生",
          manualMain: "独立",
          manualSub: "ローカルPC単独稼働",
        },
        {
          criteria: "利用料金・課金体系",
          snapcutMain: "完全無料",
          snapcutSub: "無制限0円を永久保証",
          cloudApiMain: "従量課金",
          cloudApiSub: "1枚あたり約20〜100円",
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
      headlineHighlight: "高解像度画像処理",
      headlineSuffix: "実践ノウハウ",
      subtitle: "デザイナーやEC実務者が推奨するピクセル可逆変換＆撮影最適化ガイドです。",
      quoteTitle: "“作業前に30秒意識するだけで、",
      quoteHighlight: "画像のレタッチ時間が10分の1に短縮されます。",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "被写体と背景の明度・色相コントラストを最大化",
          desc: "被写体が明るい色の場合は暗い背景、暗い色の場合は明るい背景で撮影すると、AIのエッジ検出精度が99.8%まで大幅に向上します。",
        },
        {
          num: "02",
          title: "影を拡散させるための間接照明・ディフューザー設定",
          desc: "被写体の足元に濃い影が落ちると背景の一部と誤認されやすいため、間接照明やライトボックスで影を柔らかく分散させることが肝心です。",
        },
        {
          num: "03",
          title: "スマホ標準の2倍望遠レンズで幾何学的歪みを抑制",
          desc: "広角（1x）レンズ特有の周辺歪みを避け、2倍望遠レンズを使って1mほど離れて撮影することで、歪みのない完璧な製品比率を維持できます。",
        },
      ],
      gear: {
        categoryBadge: "PRO STUDIO GEAR",
        title: "折りたたみ式ポータブルLED撮影ブース",
        desc: "背景シートと高輝度照明が一体化したミニ撮影ボックスで、影のないクリーンな商品原本撮影が瞬時に完了します。",
        specs: ["影抑制ディフューザー", "高輝度デュアルLED内蔵", "6色無反射背景シート"],
        buttonText: "Amazonで最安値をチェック",
        disclosure: "* Amazonアソシエイトとして適格販売により収入を得ています。",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} よくある質問`,
      headerDesc: "商用利用、セキュリティポリシー、詳細機能に関してよくいただくご質問をまとめました。",
      securityBadge: "Zero-Log",
      securityTitle: "100% ゼロログ・セキュリティ完全保証",
      securityDesc: "本ツールはお客様の写真や書類データを外部サーバーに永久保存せず、処理完了と同時にメモリから完全に破棄します。",
      securityChecks: [
        "インメモリストリーム処理後、即時アンリンク破棄",
        "タブを閉じた瞬間にブラウザメモリから完全消滅",
        "AI学習データとしての無断収集ゼロ",
      ],
      hubBackLink: "全240+メディアツール一覧へ",
    },"""

# -------------------------------------------------------------
# EN DATA
# -------------------------------------------------------------
en_perspective_crop_spec = """    perspectiveCropSpec: {
      title: "CamScanner-Grade 4-Point Perspective Warp &\\nSmart Document Scanner",
      subtitle: "Straighten skewed receipts, contracts, and IDs shot from an angle using interactive 4-point corner pins and adaptive magic scan bleaching.",
      badge: "4-Point Homography Warp",
      engineBadge: "100% On-Device 0.05s",
      showcase: {
        beforeBadge: "SKEWED ORIGINAL",
        beforeLabel: "Receipt shot from an oblique angle",
        afterBadge: "FLATTENED SCAN",
        afterLabel: "Straightened & Magic Scan Enhanced",
        metricTag: "0.05s · 100% Lossless Warp",
      },
      differentiatorsHeadline: {
        prefix: "Like a flatbed scanner from an oblique photo,",
        highlight: "Flawless 3×3 Projective Homography",
        description: "Detects document corners, corrects trapezoidal perspective distortion, and eliminates casting shadows in sub-50 milliseconds.",
      },
      differentiators: [
        {
          tabLabel: "01. 4-Point Warp",
          title: "3×3 Homography Geometric Engine",
          desc: "Pinpoint 4 corners of skewed receipts to restore a mathematically flat rectangular plane.",
          stat: "99.8% Perspective Rectification",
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
          stat: "94% Ambient Shadow Cleaned",
          todayTitle: "Crude Grayscale Conversion",
          todayDesc: "Shadows turn into muddy black smudges, rendering small receipt print illegible.",
          withSnapCutTitle: "Adaptive Magic Scan",
          withSnapCutDesc: "Separates paper luminance from ink density, bleaching shadows while sharpening text.",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. On-Device Zero Cost",
          title: "Instant In-Browser Execution & Air-Gap Privacy",
          desc: "Confidential financial statements, agreements, and IDs never leave your device.",
          stat: "0 Bytes Transferred · 100% Local",
          todayTitle: "Cloud Upload Platforms",
          todayDesc: "Sensitive records are transmitted to third-party servers, posing privacy risks and fees.",
          withSnapCutTitle: "100% Local Air-Gap",
          withSnapCutDesc: "Processed strictly within your browser RAM. 100% private, unlimited, and free forever.",
          badge: "ZERO-SERVER-COST",
        },
      ],
      faqs: [
        {
          question: "Can skewed receipts or contracts really become as flat as a physical scanner?",
          answer: "Yes, 100% restored. By aligning 4 corner pins with document corners, our 3×3 Projective Homography engine unrolls trapezoid skews into a flat front-facing rectangle.",
        },
        {
          question: "Can it remove phone shadows and uneven room lights?",
          answer: "Yes. Enabling the built-in 'Magic Scan' adaptive filter automatically bleaches background paper shadows while boosting ink contrast by +85%.",
        },
        {
          question: "Is it safe to scan sensitive personal IDs or banking records?",
          answer: "Completely safe. SNAP CUT runs 100% on-device inside your browser's local memory. Zero bytes are ever transmitted to any external server.",
        },
        {
          question: "Can I snap documents to standard A4 or ID card dimensions?",
          answer: "Yes. We provide 1-click snap presets for ISO 216 A4 (1:1.414), ID-1 cards (85.6×54mm), and extended receipt rolls.",
        },
        {
          question: "What file formats can I download?",
          answer: "You can download crisp lossless PNG images or multi-page high-resolution print-ready PDF files.",
        },
        {
          question: "Are there daily limits or maximum file sizes?",
          answer: "There are zero usage limits. You can process high-resolution smartphone photos up to 50MB smoothly inside local RAM.",
        },
        {
          question: "Can I adjust corner pins accurately on mobile touchscreen devices?",
          answer: "Yes. A real-time 2.4x floating loupe magnifier appears above your fingertip, allowing precision adjustments down to 0.5% increments.",
        },
        {
          question: "Is there any watermark on the output?",
          answer: "Never. SNAP CUT guarantees clean, watermark-free outputs ready for legal, corporate, or official submissions.",
        },
      ],
    },
    architectureTable: {
      pill: "TECHNICAL BENCHMARK",
      titlePrefix: "Why",
      titleHighlight: "SNAP CUT WebGPU",
      titleSuffix: "Outperforms Traditional Solutions",
      subtitle: "Directly drives client-side GPU shaders without waiting for external cloud uploads.\\nExperience maximum efficiency with zero server costs and zero data leakage.",
      colHeaders: {
        criteria: "Comparison Criteria",
        snapcut: "SNAP CUT WebGPU",
        cloudApi: "Paid Cloud API\\n(remove.bg, etc.)",
        opensource: "Open-Source Libs\\n(Python rembg)",
        manual: "Manual Pen Tool\\n(Photoshop Manual)",
      },
      rows: [
        {
          criteria: "Processing Speed",
          snapcutMain: "0.22s",
          snapcutSub: "WebGPU Shader Accel",
          cloudApiMain: "2.5s ~ 5s",
          cloudApiSub: "Network Roundtrip Delay",
          openSourceMain: "1.2s ~ 3.5s",
          openSourceSub: "CPU/GPU Dependent",
          manualMain: "5m ~ 15m",
          manualSub: "Manual Designer Labor",
        },
        {
          criteria: "Privacy & Security",
          snapcutMain: "100% Local",
          snapcutSub: "0% Server Leakage Guaranteed",
          cloudApiMain: "Vulnerable",
          cloudApiSub: "External Cloud Transfer",
          openSourceMain: "Moderate",
          openSourceSub: "Requires Self-Hosting",
          manualMain: "High",
          manualSub: "Local PC Manual Work",
        },
        {
          criteria: "Max Resolution",
          snapcutMain: "4K UHD",
          snapcutSub: "3840×2160 Lossless",
          cloudApiMain: "Restricted",
          cloudApiSub: "Upsell for Full-Res",
          openSourceMain: "Flexible",
          openSourceSub: "Hardware Dependent",
          manualMain: "Unlimited",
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
          snapcutMain: "Instant Zero-Setup",
          snapcutSub: "Zero-Install Web App",
          cloudApiMain: "Signup Required",
          cloudApiSub: "API Keys & Card Required",
          openSourceMain: "Complex",
          openSourceSub: "Python/CUDA Environment Setup",
          manualMain: "Heavy",
          manualSub: "Desktop Software Subscription",
        },
        {
          criteria: "Server Dependency",
          snapcutMain: "Air-Gapped",
          snapcutSub: "$0 Server Maintenance",
          cloudApiMain: "Cloud Dependent",
          cloudApiSub: "Outage Prone",
          openSourceMain: "Self-Hosted",
          openSourceSub: "Hosting Costs Incurred",
          manualMain: "Independent",
          manualSub: "Local Machine Driven",
        },
        {
          criteria: "Pricing & Billing",
          snapcutMain: "100% Free Forever",
          snapcutSub: "Unlimited Zero Cost",
          cloudApiMain: "Metered Pay-Per-Image",
          cloudApiSub: "$0.20 ~ $1.00 per Cut",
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
      headlineHighlight: "High-Res Image Processing",
      headlineSuffix: "& Practical Tips",
      subtitle: "Practical guidelines recommended by commercial photographers for pixel-perfect clarity.",
      quoteTitle: "“Spending 30 seconds before shooting",
      quoteHighlight: "reduces post-processing time by tenfold.",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "Maximize Contrast Between Subject & Background",
          desc: "Shooting light subjects against dark backgrounds and dark items against light backdrops boosts AI boundary accuracy up to 99.8%.",
        },
        {
          num: "02",
          title: "Diffuse Casting Shadows with Ambient Lighting",
          desc: "Harsh bottom shadows can be mistaken for background elements; use diffused lighting or lightboxes to soften shadows.",
        },
        {
          num: "03",
          title: "Use 2x Telephoto Lens to Suppress Perspective Distortion",
          desc: "Avoid wide-angle (1x) edge distortions by stepping back 1 meter and using a 2x optical zoom to maintain realistic proportions.",
        },
      ],
      gear: {
        categoryBadge: "PRO STUDIO GEAR",
        title: "Foldable Portable LED Studio Lightbox",
        desc: "An all-in-one lightbox with integrated multi-angle LED bars and anti-reflective backdrops for pristine clean shots.",
        specs: ["Shadow Diffusion Filter", "Built-in Dual LEDs", "6 Non-Reflective Backdrops"],
        buttonText: "Check Best Price on Amazon",
        disclosure: "* As an Amazon Associate, we earn from qualifying purchases.",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} Frequently Asked Questions`,
      headerDesc: "Curated answers regarding commercial rights, privacy policies, and technical specifications.",
      securityBadge: "Zero-Log",
      securityTitle: "100% Zero-Log Privacy & Security Guarantee",
      securityDesc: "This tool never stores your images or documents on external server disks. All data is unlinked and cleared immediately after processing.",
      securityChecks: [
        "In-memory processing with immediate unlink",
        "Instant purge from browser RAM on tab close",
        "Zero unauthorized data collection for AI training",
      ],
      hubBackLink: "Browse All 240+ Media Tools Hub",
    },"""

# -------------------------------------------------------------
# ZH-CN DATA
# -------------------------------------------------------------
zh_perspective_crop_spec = """    perspectiveCropSpec: {
      title: "CamScanner级 4点透视畸变矫正与\\n智能文档扫描仪",
      subtitle: "精确定位斜拍收据、合同和证件的4个角，利用3×3投影单应性算法展平并应用魔术扫描滤镜。",
      badge: "4-Point Homography Warp",
      engineBadge: "100% 端侧计算 0.05秒",
      showcase: {
        beforeBadge: "倾斜原图",
        beforeLabel: "手机斜角度拍摄的收据",
        afterBadge: "扫描完成",
        afterLabel: "展平与魔术扫描增强效果",
        metricTag: "0.05秒 · 100%无损校正",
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
          stat: "几何畸变矫正率 99.8%",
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
          stat: "背景不均去除率 94%",
          todayTitle: "粗糙黑白转换",
          todayDesc: "有阴影区域变成黑块，导致票据字迹完全无法辨识。",
          withSnapCutTitle: "自适应魔术扫描",
          withSnapCutDesc: "分离纸张亮度与墨迹密度，去除阴影的同时锐化文字。",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. 端侧零成本",
          title: "浏览器本地瞬时处理与绝对隐私",
          desc: "银行账单、商业合同、身份证件无需上传服务器，绝无泄露风险。",
          stat: "服务器流量 0 字节 · 100% 本地",
          todayTitle: "云端上传方案",
          todayDesc: "敏感证件上传至第三方服务器，存在泄密隐患且按次收费。",
          withSnapCutTitle: "100% 端侧沙盒隔离",
          withSnapCutDesc: "完全在浏览器内存中运行，零泄露、永久免费无限制。",
          badge: "ZERO-SERVER-COST",
        },
      ],
      faqs: [
        {
          question: "倾斜拍摄的收据或合同真的能像扫描仪一样平整吗？",
          answer: "是的，100%恢复平整。将4个角点对准文档角落，通过3×3投影单应性矩阵算法，瞬间将梯形畸变展开为正面平展的矩形。",
        },
        {
          question: "可以去除手部阴影和房间光斑吗？",
          answer: "可以。启用内置的‘魔术扫描’自适应滤镜，可自动增白泛黄纸张与阴影，同时将墨水对比度增强+85%。",
        },
        {
          question: "上传身份证、银行卡等敏感文件安全吗？",
          answer: "绝对安全。SNAP CUT采用100%客户端技术，所有计算均在您的浏览器内存中完成，0字节上传至服务器。",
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
          answer: "完全免费且不限次数，支持高达50MB的高清手机拍摄原图顺畅处理。",
        },
        {
          question: "手机触控屏能精确对齐4个角点吗？",
          answer: "可以。手指按下时会自动弹出2.4倍放大镜，支持0.5%微调单位，避免手指遮挡视线。",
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
      titleHighlight: "SNAP CUT WebGPU",
      titleSuffix: "引擎全方位超越传统方案",
      subtitle: "无需等待云端上传排队，直接驱动用户本地GPU着色器。\\n零服务器开销、零数据泄露，尊享极速纯粹效率。",
      colHeaders: {
        criteria: "对比维度",
        snapcut: "SNAP CUT WebGPU",
        cloudApi: "云端付费API\\n(remove.bg 等)",
        opensource: "开源代码库\\n(Python rembg)",
        manual: "手动钢笔抠图\\n(Photoshop 手工作业)",
      },
      rows: [
        {
          criteria: "单张处理耗时",
          snapcutMain: "0.22秒",
          snapcutSub: "WebGPU着色器加速",
          cloudApiMain: "2.5秒 ~ 5秒",
          cloudApiSub: "网络往返延时",
          openSourceMain: "1.2秒 ~ 3.5秒",
          openSourceSub: "受限于CPU/GPU算力",
          manualMain: "5分钟 ~ 15分钟",
          manualSub: "人工设计师扣图",
        },
        {
          criteria: "隐私与安全性",
          snapcutMain: "100% 本地",
          snapcutSub: "零服务器泄密风险",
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
          snapcutMain: "纯端侧运行",
          snapcutSub: "零服务器运维成本",
          cloudApiMain: "高度依赖",
          cloudApiSub: "宕机即停服",
          openSourceMain: "高度依赖",
          openSourceSub: "需承担云主机租金",
          manualMain: "完全独立",
          manualSub: "本地电脑单机运行",
        },
        {
          criteria: "费用与收费模式",
          snapcutMain: "永久免费",
          snapcutSub: "零成本无限制畅用",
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
      headlineHighlight: "高分辨率图像处理",
      headlineSuffix: "实战技巧",
      subtitle: "电商运营与专业修图师推荐的无损画质与拍摄优化实操指南。",
      quoteTitle: "“拍摄前多花30秒调整，",
      quoteHighlight: "后期抠图与修图时间可缩短至十分之一。",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "最大化被摄主体与背景明暗色差",
          desc: "浅色商品使用深色背景，深色商品使用浅色背景，可将AI边缘识别精度拉升至99.8%。",
        },
        {
          num: "02",
          title: "配置柔光箱或间接光源消除硬阴影",
          desc: "底部强烈的深色阴影容易被误识为商品一部分，使用柔光箱打散阴影是关键。",
        },
        {
          num: "03",
          title: "使用手机2倍长焦镜头抑制广角畸变",
          desc: "避免使用1倍超广角近拍导致桶形畸变，后退1米改用2倍长焦拍摄，还原真实比例。",
        },
      ],
      gear: {
        categoryBadge: "PRO STUDIO GEAR",
        title: "折叠式便携LED迷你摄影柔光棚",
        desc: "集成了柔光布与高显色LED灯珠的一体化摄影箱，告别杂乱阴影，拍照即可直接抠图。",
        specs: ["柔光均光滤板", "内置双排高亮LED", "6色防反光背景板"],
        buttonText: "查看精选摄影棚优惠",
        disclosure: "* 本站可能从合规推广渠道中获得小额佣金支持运营。",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} 常见问题解答`,
      headerDesc: "精选关于商业授权、数据隐私保护及技术细节的高频问题。",
      securityBadge: "Zero-Log",
      securityTitle: "100% 零日志本地安全保证",
      securityDesc: "本工具绝不将用户文件上传至服务器硬盘，处理完成后立即在浏览器内存中销毁。",
      securityChecks: [
        "内存流处理完毕立即断链销毁",
        "关闭标签页即刻从RAM中清除",
        "绝不非法采集用于AI模型训练",
      ],
      hubBackLink: "浏览全网240+媒体工具中心",
    },"""

# -------------------------------------------------------------
# ES DATA
# -------------------------------------------------------------
es_perspective_crop_spec = """    perspectiveCropSpec: {
      title: "Corrección de Perspectiva 4 Puntos &\\nEscáner Inteligente Calidad CamScanner",
      subtitle: "Enderece facturas, contratos y documentos de identidad torcidos con 4 pines y filtro de blanqueamiento Magic Scan.",
      badge: "4-Point Homography Warp",
      engineBadge: "100% En Dispositivo 0.05s",
      showcase: {
        beforeBadge: "ORIGINAL INCLINADO",
        beforeLabel: "Factura fotografiada en ángulo",
        afterBadge: "ESCANEO PLANO",
        afterLabel: "Rectificado y Realce Magic Scan",
        metricTag: "0.05s · 100% Sin Pérdidas",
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
          stat: "99.8% Corrección de Perspectiva",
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
          stat: "94% Sombras Eliminadas",
          todayTitle: "Escala de Grises Simple",
          todayDesc: "Las sombras se oscurecen en manchas negras haciendo ilegible el texto.",
          withSnapCutTitle: "Magic Scan Adaptativo",
          withSnapCutDesc: "Diferencia la luz del papel de la densidad de tinta, blanqueando el fondo.",
          badge: "SHADOW CLEANUP",
        },
        {
          tabLabel: "03. En Dispositivo Coste $0",
          title: "Ejecución Inmediata en Navegador y Privacidad Absoluta",
          desc: "Documentos fiscales, contratos y pasaportes nunca se transmiten a servidores externos.",
          stat: "0 Bytes Transferidos · 100% Local",
          todayTitle: "Subida a la Nube",
          todayDesc: "Los archivos se cargan en servidores de terceros con riesgo de filtración y cobros.",
          withSnapCutTitle: "100% Aislamiento Local",
          withSnapCutDesc: "Funciona en la memoria RAM del navegador. Seguro, ilimitado y gratuito.",
          badge: "ZERO-SERVER-COST",
        },
      ],
      faqs: [
        {
          question: "¿Los recibos o contratos inclinados quedan tan planos como con un escáner real?",
          answer: "Sí, recuperación 100% perfecta. Al alinear los 4 pines en las esquinas, la matriz de homografía 3×3 proyecta el documento en un rectángulo frontal sin deformaciones.",
        },
        {
          question: "¿Puede borrar las sombras de la mano o la iluminación desigual?",
          answer: "Sí. Al activar el filtro adaptativo 'Magic Scan', se limpian las sombras y el fondo amarillento, aumentando el contraste de la tinta en un +85%.",
        },
        {
          question: "¿Es seguro procesar pasaportes, identificaciones y documentos bancarios?",
          answer: "Completamente seguro. SNAP CUT opera 100% en el lado del cliente; ningún byte sale de la memoria de su navegador hacia servidores externos.",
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
          answer: "No hay límites, es 100% gratuito. Puede procesar fotos de alta resolución de hasta 50MB sin problemas en la memoria local.",
        },
        {
          question: "¿Se pueden ajustar los pines con precisión en pantallas táctiles móviles?",
          answer: "Sí. Una lupa flotante de 2.4 aumentos aparece sobre su dedo en tiempo real para un control al 0.5%.",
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
      titleHighlight: "SNAP CUT WebGPU",
      titleSuffix: "Supera a las Soluciones Tradicionales?",
      subtitle: "Acciona directamente los shaders GPU de su navegador sin esperas de subida a la nube.\\nDisfrute de máxima eficiencia con $0 costes de servidor y 0% fuga de datos.",
      colHeaders: {
        criteria: "Criterios",
        snapcut: "SNAP CUT WebGPU",
        cloudApi: "API de Pago en la Nube\\n(remove.bg, etc.)",
        opensource: "Bibliotecas Open Source\\n(Python rembg)",
        manual: "Pluma Manual\\n(Photoshop Manual)",
      },
      rows: [
        {
          criteria: "Velocidad de Procesamiento",
          snapcutMain: "0.22s",
          snapcutSub: "Aceleración WebGPU",
          cloudApiMain: "2.5s ~ 5s",
          cloudApiSub: "Retraso de Red",
          openSourceMain: "1.2s ~ 3.5s",
          openSourceSub: "Dependiente de CPU/GPU",
          manualMain: "5m ~ 15m",
          manualSub: "Trabajo Manual de Diseñador",
        },
        {
          criteria: "Privacidad y Seguridad",
          snapcutMain: "100% Local",
          snapcutSub: "0% Filtración en Servidor",
          cloudApiMain: "Vulnerable",
          cloudApiSub: "Transferencia Externa",
          openSourceMain: "Media",
          openSourceSub: "Requiere Auto-Alojamiento",
          manualMain: "Alta",
          manualSub: "Trabajo en PC Local",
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
          snapcutMain: "Sin Servidores",
          snapcutSub: "$0 Costes de Mantenimiento",
          cloudApiMain: "Dependiente",
          cloudApiSub: "Cortes de Servicio",
          openSourceMain: "Dependiente",
          openSourceSub: "Gastos de Hosting",
          manualMain: "Independiente",
          manualSub: "Ejecución Local",
        },
        {
          criteria: "Costes y Modelo de Pago",
          snapcutMain: "100% Gratis",
          snapcutSub: "Sin Límites para Siempre",
          cloudApiMain: "Pago por Imagen",
          cloudApiSub: "$0.20 ~ $1.00 por Foto",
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
      headlineHighlight: "Procesamiento de Imágenes HD",
      headlineSuffix: "y Consejos Prácticos",
      subtitle: "Pautas prácticas recomendadas por fotógrafos comerciales para una nitidez insuperable.",
      quoteTitle: "“Dedicar 30 segundos antes de disparar",
      quoteHighlight: "reduce el tiempo de postproducción a la décima parte.",
      quoteSuffix: "”",
      tips: [
        {
          num: "01",
          title: "Maximice el Contraste entre Sujeto y Fondo",
          desc: "Sujetos claros sobre fondos oscuros y oscuros sobre claros elevan la precisión de bordes de la IA al 99.8%.",
        },
        {
          num: "02",
          title: "Difumine las Sombras con Iluminación Indirecta",
          desc: "Las sombras duras en la base pueden confundirse con el fondo; use cajas de luz difusa para suavizarlas.",
        },
        {
          num: "03",
          title: "Use el Teleobjetivo 2x para Evitar Distorsión",
          desc: "Evite la distorsión del gran angular (1x) alejándose 1 metro y usando el zoom óptico 2x para mantener proporciones reales.",
        },
      ],
      gear: {
        categoryBadge: "PRO STUDIO GEAR",
        title: "Caja de Luz de Estudio LED Plegable",
        desc: "Mini estudio portátil todo en uno con fondos y luces LED integradas para tomas limpias sin sombras.",
        specs: ["Filtro Difusor de Sombras", "LEDs Duales Integrados", "6 Fondos Antirreflejos"],
        buttonText: "Ver Mejor Precio en Amazon",
        disclosure: "* Como asociado de Amazon, obtenemos ingresos por compras cualificadas.",
      },
    },
    faqSidebar: {
      badge: "FREQUENTLY ASKED QUESTIONS",
      headerTitle: (name: string) => `${name} Preguntas Frecuentes`,
      headerDesc: "Respuestas seleccionadas sobre derechos comerciales, políticas de privacidad y especificaciones.",
      securityBadge: "Zero-Log",
      securityTitle: "100% Garantía de Privacidad y Seguridad Zero-Log",
      securityDesc: "Esta herramienta nunca guarda sus archivos en discos de servidores externos. Los datos se destruyen al finalizar.",
      securityChecks: [
        "Destrucción inmediata tras el procesamiento en RAM",
        "Eliminación instantánea al cerrar la pestaña",
        "Cero recopilación no autorizada para entrenar IA",
      ],
      hubBackLink: "Ver Centro con 240+ Herramientas",
    },"""

with open(target_path, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Replace inside ko
ko_marker = '        actionText: "완성본 즉시 저장",\n      },\n    ],'
if ko_marker not in code:
    print("ERROR: ko_marker not found")
    sys.exit(1)

code = code.replace(
    ko_marker,
    ko_marker + "\n" + ko_perspective_crop_spec
)
print("Injected KO data successfully")

# 2. Replace inside en
en_marker = '        actionText: "Save Final Document",\n      },\n    ],'
if en_marker not in code:
    print("ERROR: en_marker not found")
    sys.exit(1)

code = code.replace(
    en_marker,
    en_marker + "\n" + en_perspective_crop_spec
)
print("Injected EN data successfully")

# 3. Replace inside ja
ja_marker = '        actionText: "完成書類を保存",\n      },\n    ],'
if ja_marker not in code:
    print("ERROR: ja_marker not found")
    sys.exit(1)

code = code.replace(
    ja_marker,
    ja_marker + "\n" + ja_perspective_crop_spec
)
print("Injected JA data successfully")

# 4. Replace inside zh-CN
zh_marker = '        actionText: "导出最终文档",\n      },\n    ],'
if zh_marker not in code:
    print("ERROR: zh_marker not found")
    sys.exit(1)

code = code.replace(
    zh_marker,
    zh_marker + "\n" + zh_perspective_crop_spec
)
print("Injected ZH data successfully")

# 5. Replace inside es
es_marker = '        actionText: "Guardar Documento",\n      },\n    ],'
if es_marker not in code:
    print("ERROR: es_marker not found")
    sys.exit(1)

code = code.replace(
    es_marker,
    es_marker + "\n" + es_perspective_crop_spec
)
print("Injected ES data successfully")

with open(target_path, "w", encoding="utf-8") as f:
    f.write(code)

print("Saved updated custom-i18n.ts successfully!")
