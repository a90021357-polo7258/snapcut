# -*- coding: utf-8 -*-
import sys
import re

target_path = r"c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\src\components\tools\eeat\humbleops_anchored\HumbleopsComSection_07.tsx"

with open(target_path, "r", encoding="utf-8") as f:
    code = f.read()

# 1. Add import
if "import { getCustomI18n } from '@/lib/custom-i18n';" not in code:
    code = code.replace(
        "import './humbleops_com.scoped.css';",
        "import './humbleops_com.scoped.css';\nimport { getCustomI18n } from '@/lib/custom-i18n';"
    )

# 2. Update function signature & get arch
code = code.replace(
    "export function HumbleopsComSection_07() {",
    "export function HumbleopsComSection_07({ locale = 'ko' }: { locale?: string }) {\n  const arch = getCustomI18n(locale).architectureTable;"
)

# 3. Replace Header Pill
code = code.replace(
    '<p className="framer-text">기술 스펙 벤치마크</p>',
    '<p className="framer-text">{arch.pill}</p>'
)

# 4. Replace Header H3
old_h3 = """                  <h3 className="framer-text">
                    <span>왜</span>{" "}
                    <span style={{ color: '#FF4200' }}>SNAP CUT WebGPU</span>{" "}
                    <span>엔진이</span>{" "}
                    <span>기존 방식을</span>{" "}
                    <span>압도하는가</span>
                  </h3>"""

new_h3 = """                  <h3 className="framer-text">
                    <span>{arch.titlePrefix}</span>{" "}
                    <span style={{ color: '#FF4200' }}>{arch.titleHighlight}</span>{" "}
                    <span>{arch.titleSuffix}</span>
                  </h3>"""

code = code.replace(old_h3, new_h3)

# 5. Replace Subtitle
old_sub = """                    <p className="framer-text">
                      외부 서버 업로드 대기 시간 없이, 사용자 브라우저의 GPU 셰이더를 직접 구동합니다.<br className="hidden sm:inline" />
                      서버 유지비 0원, 데이터 유출 0%의 압도적 효율을 경험하세요.
                    </p>"""

new_sub = """                    <p className="framer-text whitespace-pre-line">
                      {arch.subtitle}
                    </p>"""

code = code.replace(old_sub, new_sub)

# 6. Replace Column Headers
code = code.replace(
    '<span className="font-mono text-xs font-bold uppercase tracking-widest text-black/50">비교 기준</span>',
    '<span className="font-mono text-xs font-bold uppercase tracking-widest text-black/50">{arch.colHeaders.criteria}</span>'
)
code = code.replace(
    '<span className="font-mono text-[14px] font-black uppercase tracking-wider text-[#FF4200]">SNAP CUT WebGPU</span>',
    '<span className="font-mono text-[14px] font-black uppercase tracking-wider text-[#FF4200]">{arch.colHeaders.snapcut}</span>'
)
code = re.sub(
    r'<h6 className="framer-text"[^>]*>클라우드 유료 API<br/><span className="text-xs font-normal text-black/40">\(remove\.bg 등\)</span></h6>',
    '<h6 className="framer-text whitespace-pre-line" style={{ fontSize: "14px", fontWeight: "600", textAlign: "center" }}>{arch.colHeaders.cloudApi}</h6>',
    code
)
code = re.sub(
    r'<h6 className="framer-text"[^>]*>오픈소스 라이브러리<br/><span className="text-xs font-normal text-black/40">\(Python rembg\)</span></h6>',
    '<h6 className="framer-text whitespace-pre-line" style={{ fontSize: "14px", fontWeight: "600", textAlign: "center" }}>{arch.colHeaders.opensource}</h6>',
    code
)
code = re.sub(
    r'<h6 className="framer-text"[^>]*>수작업 펜툴<br/><span className="text-xs font-normal text-black/40">\(Photoshop 수작업\)</span></h6>',
    '<h6 className="framer-text whitespace-pre-line" style={{ fontSize: "14px", fontWeight: "600", textAlign: "center" }}>{arch.colHeaders.manual}</h6>',
    code
)

# 7. Replace Criteria rows
criteria_labels = [
    "단일 누끼 처리 속도",
    "개인정보 및 보안성",
    "최대 출력 해상도",
    "잔머리·세부 엣지 보존",
    "투명 유리·반사체 보정",
    "대량 배치 병렬 처리",
    "설치 및 구동 환경",
    "서버 및 인프라 의존성",
    "이용 요금 및 과금 체계",
]

for idx, label in enumerate(criteria_labels):
    target = f">{label}</h6>"
    replacement = f">{{arch.rows[{idx}].criteria}}</h6>"
    code = code.replace(target, replacement)

# 8. Replace Column 2 (SNAP CUT) values
code = code.replace("<strong>0.22초</strong>", "<strong>{arch.rows[0].snapcutMain}</strong>")
code = code.replace("WebGPU 셰이더 가속</span>", "{arch.rows[0].snapcutSub}</span>")

code = code.replace("<strong>100% 로컬</strong>", "<strong>{arch.rows[1].snapcutMain}</strong>")
code = code.replace("서버 유출 0% 완전 보장</span>", "{arch.rows[1].snapcutSub}</span>")

code = code.replace("<strong>4K UHD</strong>", "<strong>{arch.rows[2].snapcutMain}</strong>")
code = code.replace("3840×2160 원본 무손실</span>", "{arch.rows[2].snapcutSub}</span>")

code = code.replace("<strong>서브픽셀 분리</strong>", "<strong>{arch.rows[3].snapcutMain}</strong>")
code = code.replace("머리카락 한 올까지 검출</span>", "{arch.rows[3].snapcutSub}</span>")

code = code.replace("<strong>알파 채널 정밀도</strong>", "<strong>{arch.rows[4].snapcutMain}</strong>")
code = code.replace("유리잔/그림자 투명도 유지</span>", "{arch.rows[4].snapcutSub}</span>")

code = code.replace("<strong>동시 50장+</strong>", "<strong>{arch.rows[5].snapcutMain}</strong>")
code = code.replace("Worker 스레드 병렬 연산</span>", "{arch.rows[5].snapcutSub}</span>")

code = code.replace("<strong>즉시 실행</strong>", "<strong>{arch.rows[6].snapcutMain}</strong>")
code = code.replace("웹 브라우저 0초 구동</span>", "{arch.rows[6].snapcutSub}</span>")

code = code.replace("<strong>Zero-Egress</strong>", "<strong>{arch.rows[7].snapcutMain}</strong>")
code = code.replace("외부 인프라 의존 0%</span>", "{arch.rows[7].snapcutSub}</span>")

code = code.replace("평생 100% 무료</span>", "{arch.rows[8].snapcutMain}</span>")
code = code.replace("무제한 온디바이스</span>", "{arch.rows[8].snapcutSub}</span>")

# 9. Replace Column 3 (클라우드 API) values
cloud_pairs = [
    ("2.5초 ~ 4.0초", "네트워크 왕복 대기"),
    ("외부 클라우드 전송", "데이터 유출 위험"),
    ("저해상도 제한", "HD 원본 추가 과금"),
    ("일괄 스무딩", "잔머리 뭉개짐 발생"),
    ("투명 유리 잘림", "굴절 배경 투과 불가"),
    ("속도 저하 발생", "동시 요청 제한(Rate Limit)"),
    ("가입 및 결제 필요", "API 키 발급 번거로움"),
    ("클라우드 종속", "외부 서버 다운 시 중단"),
    ("월 구독 및 장당 과금", "장당 200원~1,000원"),
]
for idx, (main_text, sub_text) in enumerate(cloud_pairs):
    code = code.replace(f">{main_text}</span>", f">{{arch.rows[{idx}].cloudApiMain}}</span>")
    code = code.replace(f">{sub_text}</span>", f">{{arch.rows[{idx}].cloudApiSub}}</span>")

# 10. Replace Column 4 (오픈소스 rembg) values
oss_pairs = [
    ("1.2초 ~ 3.5초", "CPU/GPU 사양 의존"),
    ("로컬 실행 가능", "설치 환경에 따라 상이"),
    ("해상도 제한 없음", "VRAM 부족 시 OOM 에러"),
    ("자연스러운 편", "배경 복잡 시 잔여물"),
    ("불완전 분리", "반사체 누락 잦음"),
    ("멀티스레드 가능", "고성능 하드웨어 필수"),
    ("Python 환경 구축", "CUDA/의존성 설치 난이도"),
    ("로컬 의존", "자체 서버 호스팅 비용"),
    ("무료 오픈소스", "서버 호스팅 비용 발생"),
]
for idx, (main_text, sub_text) in enumerate(oss_pairs):
    code = code.replace(f">{main_text}</span>", f">{{arch.rows[{idx}].openSourceMain}}</span>")
    code = code.replace(f">{sub_text}</span>", f">{{arch.rows[{idx}].openSourceSub}}</span>")

# 11. Replace Column 5 (수작업 Photoshop) values
manual_pairs = [
    ("5분 ~ 15분 소요", "작업자 숙련도 의존"),
    ("완전 로컬", "유출 위험 없음"),
    ("원본 캔버스 유지", "손실 없는 원본 100%"),
    ("최고 수준", "작업자 정밀도에 비례"),
    ("섬세한 마스킹", "수작업 브러시/알파 조절"),
    ("완전 불가", "1장씩 순차 작업"),
    ("무거운 소프트웨어", "PC 고사양 요구"),
    ("로컬 단독", "인터넷 무관"),
    ("월 30,800원+", "Photoshop 정기 구독"),
]
for idx, (main_text, sub_text) in enumerate(manual_pairs):
    code = code.replace(f">{main_text}</span>", f">{{arch.rows[{idx}].manualMain}}</span>")
    code = code.replace(f">{sub_text}</span>", f">{{arch.rows[{idx}].manualSub}}</span>")

with open(target_path, "w", encoding="utf-8") as f:
    f.write(code)

print("Updated HumbleopsComSection_07.tsx successfully!")

