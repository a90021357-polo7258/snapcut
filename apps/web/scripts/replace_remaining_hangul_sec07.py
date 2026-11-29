# -*- coding: utf-8 -*-
import sys

target_path = r"c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\src\components\tools\eeat\humbleops_anchored\HumbleopsComSection_07.tsx"

with open(target_path, "r", encoding="utf-8") as f:
    code = f.read()

replacements = [
    # Column 2
    ("<strong>굴절체 완전 보정</strong>", "<strong>{arch.rows[4].snapcutMain}</strong>"),
    ("반투명 유리 알파 보존</span>", "{arch.rows[4].snapcutSub}</span>"),
    ("<strong>무제한 병렬 큐</strong>", "<strong>{arch.rows[5].snapcutMain}</strong>"),
    ("네트워크 0ms 로컬 동시 처리</span>", "{arch.rows[5].snapcutSub}</span>"),
    ("<strong>웹 즉시 원클릭</strong>", "<strong>{arch.rows[6].snapcutMain}</strong>"),
    ("앱 설치 없이 브라우저 실행</span>", "{arch.rows[6].snapcutSub}</span>"),

    # Column 3
    (">Rate Limit 병목</span>", ">{arch.rows[5].cloudApiMain}</span>"),
    (">동시 요청 쿼터 제한</span>", ">{arch.rows[5].cloudApiSub}</span>"),
    (">API 키 발급 필수</span>", ">{arch.rows[6].cloudApiMain}</span>"),
    (">백엔드 연동 공수 발생</span>", ">{arch.rows[6].cloudApiSub}</span>"),
    (">외부 서버 100% 종속</span>", ">{arch.rows[7].cloudApiMain}</span>"),
    (">서버 장애 시 중단</span>", ">{arch.rows[7].cloudApiSub}</span>"),
    (">장당 250원 ~ 500원</span>", ">{arch.rows[8].cloudApiMain}</span>"),
    (">매월 종량제 유료 과금</span>", ">{arch.rows[8].cloudApiSub}</span>"),

    # Column 4
    (">5.0초 ~ 15.0초</span>", ">{arch.rows[0].openSourceMain}</span>"),
    (">CPU 연산 발열·지연</span>", ">{arch.rows[0].openSourceSub}</span>"),
    (">로컬 구동 가능</span>", ">{arch.rows[1].openSourceMain}</span>"),
    (">단, 환경 구축 선행</span>", ">{arch.rows[1].openSourceSub}</span>"),
    (">1024px 해상도 제한</span>", ">{arch.rows[2].openSourceMain}</span>"),
    (">강제 다운스케일</span>", ">{arch.rows[2].openSourceSub}</span>"),
    (">경계면 노이즈·블러</span>", ">{arch.rows[3].openSourceMain}</span>"),
    (">후가공 필터링 필요</span>", ">{arch.rows[3].openSourceSub}</span>"),
    (">투명 유리 인식 불가</span>", ">{arch.rows[4].openSourceMain}</span>"),
    (">단순 이진 마스크 한계</span>", ">{arch.rows[4].openSourceSub}</span>"),
    (">단일 프로세스 병목</span>", ">{arch.rows[5].openSourceMain}</span>"),
    (">멀티스레드 추가 개발</span>", ">{arch.rows[5].openSourceSub}</span>"),
    (">Python / CUDA 구축</span>", ">{arch.rows[6].openSourceMain}</span>"),
    (">비개발자 사용 불가</span>", ">{arch.rows[6].openSourceSub}</span>"),
    (">GPU 호스팅 유지보수</span>", ">{arch.rows[7].openSourceMain}</span>"),
    (">자체 서버 관리 부담</span>", ">{arch.rows[7].openSourceSub}</span>"),
    (">라이브러리 무료</span>", ">{arch.rows[8].openSourceMain}</span>"),
    (">서버 인프라 비용 발생</span>", ">{arch.rows[8].openSourceSub}</span>"),

    # Column 5
    (">10분 ~ 30분</span>", ">{arch.rows[0].manualMain}</span>"),
    (">장당 수작업 노동</span>", ">{arch.rows[0].manualSub}</span>"),
    (">로컬 PC 단독 작업</span>", ">{arch.rows[1].manualMain}</span>"),
    (">로컬 PC 단독 작업", ">{arch.rows[1].manualMain}"),
    (">원본 해상도 유지</span>", ">{arch.rows[2].manualMain}</span>"),
    (">작업 시간 급증</span>", ">{arch.rows[2].manualSub}</span>"),
    (">작업자 숙련도 편차</span>", ">{arch.rows[3].manualMain}</span>"),
    (">수동 블렌딩 노가다</span>", ">{arch.rows[3].manualSub}</span>"),
    (">수동 마스킹 노가다</span>", ">{arch.rows[4].manualMain}</span>"),
    (">고도의 숙련도 요구</span>", ">{arch.rows[4].manualSub}</span>"),
    (">대량 작업 불가</span>", ">{arch.rows[5].manualMain}</span>"),
    (">인력·시간 한계</span>", ">{arch.rows[5].manualSub}</span>"),
    (">포토샵 설치 및 숙련</span>", ">{arch.rows[6].manualMain}</span>"),
    (">전문 디자이너 필수</span>", ">{arch.rows[7].manualMain}</span>"),
    (">외주 의존도 높음</span>", ">{arch.rows[7].manualSub}</span>"),
    (">월 3만원+ 구독료</span>", ">{arch.rows[8].manualMain}</span>"),
    (">+ 외주 디자이너 인건비</span>", ">{arch.rows[8].manualSub}</span>"),
]

applied = 0
for target, replacement in replacements:
    if target in code:
        code = code.replace(target, replacement)
        applied += 1

print(f"Applied {applied}/{len(replacements)} replacements.")

with open(target_path, "w", encoding="utf-8") as f:
    f.write(code)

print("Saved updated file!")

