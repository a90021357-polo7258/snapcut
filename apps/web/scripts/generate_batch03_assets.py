import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUTPUT_DIR = "public/assets/showcase"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# 폰트 로드 유틸리티
def get_font(size, bold=False):
    font_paths = [
        "C:\\Windows\\Fonts\\malgun.ttf",
        "C:\\Windows\\Fonts\\arial.ttf",
        "C:\\Windows\\Fonts\\segoeui.ttf",
    ]
    if bold:
        font_paths = [
            "C:\\Windows\\Fonts\\malgunbd.ttf",
            "C:\\Windows\\Fonts\\arialbd.ttf",
            "C:\\Windows\\Fonts\\segoeuib.ttf",
        ] + font_paths

    for p in font_paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()

# ─────────────────────────────────────────────────────────────
# 1. BARCODE GENERATE (barcode_generate_before.jpg & after.jpg)
# ─────────────────────────────────────────────────────────────
def create_barcode_generate_assets():
    width, height = 1920, 1080
    
    # 공통 배경: 모던 다크 스튜디오 그라데이션
    base_bg = Image.new("RGB", (width, height), (15, 23, 42))
    draw_bg = ImageDraw.Draw(base_bg)
    for y in range(height):
        ratio = y / height
        r = int(15 + ratio * 15)
        g = int(23 + ratio * 18)
        b = int(42 + ratio * 28)
        draw_bg.line([(0, y), (width, y)], fill=(r, g, b))
    
    # 패키지 카드 좌표
    card_w, card_h = 1040, 560
    card_x = (width - card_w) // 2
    card_y = (height - card_h) // 2
    
    font_title = get_font(26, bold=True)
    font_sub = get_font(18, bold=False)
    font_code = get_font(32, bold=True)
    font_badge = get_font(16, bold=True)
    
    # ── BEFORE: 단순 텍스트 번호 (스캔 불가) ──
    before_img = base_bg.copy()
    b_draw = ImageDraw.Draw(before_img)
    
    # 그림자 및 카드 본체
    b_draw.rounded_rectangle([card_x + 8, card_y + 12, card_x + card_w + 8, card_y + card_h + 12], radius=28, fill=(10, 14, 26))
    b_draw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=28, fill=(248, 250, 252), outline=(226, 232, 240), width=2)
    
    # 패키지 텍스트
    b_draw.text((card_x + 50, card_y + 50), "PREMIUM ROASTED COFFEE BEANS · 500g", fill=(30, 41, 59), font=font_title)
    b_draw.text((card_x + 50, card_y + 90), "ORIGIN: ETHIOPIA YIRGACHEFFE · WHOLE BEAN", fill=(100, 116, 139), font=font_sub)
    
    # 바코드 미인쇄 영역 (점선 테두리)
    box_x = card_x + 120
    box_y = card_y + 160
    box_w = card_w - 240
    box_h = 280
    b_draw.rounded_rectangle([box_x, box_y, box_x + box_w, box_y + box_h], radius=16, fill=(241, 245, 249), outline=(203, 213, 225), width=2)
    
    # 경고 배지 및 숫자
    b_draw.rounded_rectangle([box_x + 40, box_y + 35, box_x + 280, box_y + 70], radius=8, fill=(254, 242, 242), outline=(248, 113, 113), width=1)
    b_draw.text((box_x + 55, box_y + 42), "⚠ BARCODE UNPRINTED", fill=(220, 38, 38), font=font_badge)
    
    b_draw.text((box_x + 40, box_y + 105), "8 8 0 1 0 4 3   0 1 4 8 2 8", fill=(100, 116, 139), font=font_code)
    b_draw.text((box_x + 40, box_y + 160), "* 단순 텍스트 나열 - 광학 바코드 리더기 및 POS 스캐너 인식 불가", fill=(148, 163, 184), font=font_sub)
    b_draw.text((box_x + 40, box_y + 195), "* GS1 표준 체크섬 미검증 / 인쇄 규격 불일치", fill=(239, 68, 68), font=font_sub)
    
    before_img.save(os.path.join(OUTPUT_DIR, "barcode_generate_before.jpg"), quality=95)
    print("Saved barcode_generate_before.jpg")
    
    # ── AFTER: 정밀 EAN-13 표준 바코드 그래픽 ──
    after_img = base_bg.copy()
    a_draw = ImageDraw.Draw(after_img)
    
    # 그림자 및 카드 본체
    a_draw.rounded_rectangle([card_x + 8, card_y + 12, card_x + card_w + 8, card_y + card_h + 12], radius=28, fill=(10, 14, 26))
    a_draw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=28, fill=(248, 250, 252), outline=(226, 232, 240), width=2)
    
    # 패키지 텍스트
    a_draw.text((card_x + 50, card_y + 50), "PREMIUM ROASTED COFFEE BEANS · 500g", fill=(30, 41, 59), font=font_title)
    a_draw.text((card_x + 50, card_y + 90), "ORIGIN: ETHIOPIA YIRGACHEFFE · WHOLE BEAN", fill=(100, 116, 139), font=font_sub)
    
    # 바코드 인쇄 화이트 캔버스
    a_draw.rounded_rectangle([box_x, box_y, box_x + box_w, box_y + box_h], radius=16, fill=(255, 255, 255), outline=(226, 232, 240), width=1)
    
    # 성공 인증 배지
    a_draw.rounded_rectangle([box_x + box_w - 240, box_y + 25, box_x + box_w - 30, box_y + 60], radius=8, fill=(240, 253, 244), outline=(74, 222, 128), width=1)
    a_draw.text((box_x + box_w - 225, box_y + 32), "✓ GS1 CHECK DIGIT PASS", fill=(22, 163, 74), font=font_badge)
    
    # EAN-13 바코드 바 패턴 정밀 그리기
    # 95개 모듈 표준 바코드 비트 패턴 시뮬레이션
    bar_start_x = box_x + 120
    bar_start_y = box_y + 50
    bar_height = 140
    module_w = 6
    
    # 의사 EAN-13 패턴 (가드 바 101, 중간 가드 01010, 종료 가드 101)
    pattern = (
        "101" +  # Start guard
        "0011001" + "0110011" + "0100111" + "0111101" + "0101111" + "0111011" + # Left 6 digits
        "01010" + # Center guard
        "1100110" + "1101100" + "1000010" + "1011100" + "1001110" + "1010000" + # Right 6 digits
        "101" # End guard
    )
    
    for i, bit in enumerate(pattern):
        bx = bar_start_x + i * module_w
        is_guard = (i < 3) or (45 <= i < 50) or (i >= 92)
        h_extra = 15 if is_guard else 0
        if bit == "1":
            a_draw.rectangle([bx, bar_start_y, bx + module_w - 1, bar_start_y + bar_height + h_extra], fill=(15, 23, 42))
            
    # 숫자 라벨 배치
    font_digits = get_font(28, bold=True)
    a_draw.text((bar_start_x - 30, bar_start_y + bar_height + 5), "8", fill=(15, 23, 42), font=font_digits)
    a_draw.text((bar_start_x + 35, bar_start_y + bar_height + 5), "8 0 1 0 4 3", fill=(15, 23, 42), font=font_digits)
    a_draw.text((bar_start_x + 325, bar_start_y + bar_height + 5), "0 1 4 8 2 8", fill=(15, 23, 42), font=font_digits)
    
    # 하단 사양 텍스트
    a_draw.text((box_x + 120, box_y + 240), "EAN-13 STANDARD · VECTOR SVG 100% · READY FOR PRINT & RETAIL", fill=(71, 85, 105), font=get_font(15, bold=True))
    
    after_img.save(os.path.join(OUTPUT_DIR, "barcode_generate_after.jpg"), quality=95)
    print("Saved barcode_generate_after.jpg")

# ─────────────────────────────────────────────────────────────
# 2. COLOR PALETTE (color_palette_before.jpg & after.jpg)
# ─────────────────────────────────────────────────────────────
def create_color_palette_assets():
    width, height = 1920, 1080
    
    # 감성 선셋 네온 그라데이션 풍경 베이스
    palette_bg = Image.new("RGB", (width, height))
    draw = ImageDraw.Draw(palette_bg)
    
    # 5대 키 컬러
    c1 = (26, 27, 75)    # 딥 인디고
    c2 = (124, 58, 237)  # 네온 바이올렛
    c3 = (236, 72, 153)  # 선셋 핑크
    c4 = (249, 115, 22)  # 웜 앰버
    c5 = (6, 182, 212)   # 사이버 시안
    
    for y in range(height):
        r_norm = y / height
        if r_norm < 0.25:
            t = r_norm / 0.25
            r = int(c1[0] * (1-t) + c2[0] * t)
            g = int(c1[1] * (1-t) + c2[1] * t)
            b = int(c1[2] * (1-t) + c2[2] * t)
        elif r_norm < 0.5:
            t = (r_norm - 0.25) / 0.25
            r = int(c2[0] * (1-t) + c3[0] * t)
            g = int(c2[1] * (1-t) + c3[1] * t)
            b = int(c2[2] * (1-t) + c3[2] * t)
        elif r_norm < 0.75:
            t = (r_norm - 0.5) / 0.25
            r = int(c3[0] * (1-t) + c4[0] * t)
            g = int(c3[1] * (1-t) + c4[1] * t)
            b = int(c3[2] * (1-t) + c4[2] * t)
        else:
            t = (r_norm - 0.75) / 0.25
            r = int(c4[0] * (1-t) + c5[0] * t)
            g = int(c4[1] * (1-t) + c5[1] * t)
            b = int(c4[2] * (1-t) + c5[2] * t)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
        
    # 태양 광원 및 언덕 실루엣
    draw.ellipse([800, 340, 1120, 660], fill=(255, 240, 210, 220))
    # 부드러운 블러 적용
    palette_bg = palette_bg.filter(ImageFilter.GaussianBlur(12))
    draw = ImageDraw.Draw(palette_bg)
    
    # 지평선 실루엣 산맥
    draw.polygon([(0, 850), (450, 720), (960, 820), (1450, 740), (1920, 860), (1920, 1080), (0, 1080)], fill=(15, 23, 42))
    draw.polygon([(0, 920), (600, 840), (1200, 900), (1920, 850), (1920, 1080), (0, 1080)], fill=(10, 15, 30))
    
    # ── BEFORE: 순수 원본 이미지 (색상 정보 미추출) ──
    palette_bg.save(os.path.join(OUTPUT_DIR, "color_palette_before.jpg"), quality=95)
    print("Saved color_palette_before.jpg")
    
    # ── AFTER: 스포이드 타겟 링 + 하단 5색 세련된 팔레트 스와치 바 ──
    after_img = palette_bg.copy()
    a_draw = ImageDraw.Draw(after_img)
    
    # 1. 픽셀 스포이드 타겟 링 (중앙 태양 부근)
    tx, ty = 960, 480
    a_draw.ellipse([tx - 40, ty - 40, tx + 40, ty + 40], outline=(255, 255, 255), width=3)
    a_draw.line([(tx - 60, ty), (tx + 60, ty)], fill=(255, 255, 255), width=2)
    a_draw.line([(tx, ty - 60), (tx, ty + 60)], fill=(255, 255, 255), width=2)
    a_draw.ellipse([tx - 12, ty - 12, tx + 12, ty + 12], fill=(249, 115, 22), outline=(255, 255, 255), width=2)
    
    # 스포이드 정보 툴팁
    font_tooltip = get_font(16, bold=True)
    a_draw.rounded_rectangle([tx + 45, ty - 45, tx + 240, ty - 10], radius=8, fill=(0, 0, 0, 200), outline=(255, 255, 255, 120), width=1)
    a_draw.text((tx + 58, ty - 38), "HEX: #F97316 · 1px LOCK", fill=(255, 255, 255), font=font_tooltip)
    
    # 2. 하단 글래스모피즘 5색 컬러 칩 팔레트 바
    bar_w, bar_h = 1300, 170
    bar_x = (width - bar_w) // 2
    bar_y = height - bar_h - 60
    
    # 반투명 배경
    a_draw.rounded_rectangle([bar_x, bar_y, bar_x + bar_w, bar_y + bar_h], radius=24, fill=(15, 23, 42), outline=(255, 255, 255, 60), width=2)
    
    chips = [
        {"name": "DEEP INDIGO", "hex": "#1A1B4B", "rgb": "26, 27, 75", "color": c1},
        {"name": "NEON VIOLET", "hex": "#7C3AED", "rgb": "124, 58, 237", "color": c2},
        {"name": "SUNSET PINK", "hex": "#EC4899", "rgb": "236, 72, 153", "color": c3},
        {"name": "WARM AMBER", "hex": "#F97316", "rgb": "249, 115, 22", "color": c4},
        {"name": "CYBER CYAN", "hex": "#06B6D4", "rgb": "6, 182, 212", "color": c5},
    ]
    
    chip_w = (bar_w - 60) // 5
    chip_h = 80
    
    font_chip_title = get_font(13, bold=True)
    font_chip_hex = get_font(18, bold=True)
    font_chip_rgb = get_font(12, bold=False)
    
    for i, chip in enumerate(chips):
        cx = bar_x + 30 + i * chip_w
        cy = bar_y + 20
        # 컬러 사각 스와치
        a_draw.rounded_rectangle([cx, cy, cx + chip_w - 12, cy + chip_h], radius=14, fill=chip["color"], outline=(255, 255, 255, 80), width=1)
        # 하단 텍스트 정보
        a_draw.text((cx + 4, cy + chip_h + 12), chip["hex"], fill=(255, 255, 255), font=font_chip_hex)
        a_draw.text((cx + 4, cy + chip_h + 36), f"RGB({chip['rgb']})", fill=(148, 163, 184), font=font_chip_rgb)
    
    after_img.save(os.path.join(OUTPUT_DIR, "color_palette_after.jpg"), quality=95)
    print("Saved color_palette_after.jpg")

# ─────────────────────────────────────────────────────────────
# 3. INFO INSPECTOR (info_before.jpg & after.jpg)
# ─────────────────────────────────────────────────────────────
def create_info_assets():
    width, height = 1920, 1080
    
    # 고화질 미러리스 카메라 촬영 풍경 사진 (시네마틱 알프스 설경 분위기)
    info_bg = Image.new("RGB", (width, height), (30, 41, 59))
    draw = ImageDraw.Draw(info_bg)
    
    # 하늘 그라데이션
    for y in range(height):
        t = y / height
        r = int(56 + t * 40)
        g = int(80 + t * 60)
        b = int(120 + t * 50)
        draw.line([(0, y), (width, y)], fill=(r, g, b))
        
    # 만년설 산맥 실루엣
    draw.polygon([(0, 600), (350, 320), (700, 520), (1050, 260), (1400, 480), (1750, 300), (1920, 450), (1920, 1080), (0, 1080)], fill=(226, 232, 240))
    draw.polygon([(0, 680), (450, 450), (850, 600), (1300, 400), (1700, 550), (1920, 500), (1920, 1080), (0, 1080)], fill=(148, 163, 184))
    draw.polygon([(0, 800), (600, 650), (1200, 750), (1800, 680), (1920, 720), (1920, 1080), (0, 1080)], fill=(51, 65, 85))
    draw.polygon([(0, 920), (500, 850), (1100, 880), (1600, 820), (1920, 890), (1920, 1080), (0, 1080)], fill=(15, 23, 42))
    
    # ── BEFORE: 순수 원본 사진 ──
    info_bg.save(os.path.join(OUTPUT_DIR, "info_before.jpg"), quality=95)
    print("Saved info_before.jpg")
    
    # ── AFTER: 정밀 테크니컬 EXIF 인스펙터 HUD 카드 ──
    after_img = info_bg.copy()
    a_draw = ImageDraw.Draw(after_img)
    
    # 우측 중앙 글래스모피즘 HUD 카드
    card_w, card_h = 620, 760
    card_x = width - card_w - 90
    card_y = (height - card_h) // 2
    
    # 카드 본체 반투명 다크 글래스
    a_draw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=28, fill=(15, 23, 42), outline=(56, 189, 248), width=2)
    
    font_h = get_font(24, bold=True)
    font_k = get_font(15, bold=False)
    font_v = get_font(18, bold=True)
    font_tag = get_font(13, bold=True)
    
    # 카드 헤더
    a_draw.rounded_rectangle([card_x + 30, card_y + 30, card_x + 190, card_y + 65], radius=8, fill=(14, 165, 233), outline=(56, 189, 248), width=1)
    a_draw.text((card_x + 45, card_y + 37), "EXIF INSPECTOR", fill=(255, 255, 255), font=font_tag)
    
    a_draw.text((card_x + 30, card_y + 85), "TECHNICAL SPECIFICATIONS", fill=(255, 255, 255), font=font_h)
    a_draw.line([(card_x + 30, card_y + 125), (card_x + card_w - 30, card_y + 125)], fill=(51, 65, 85), width=1)
    
    specs = [
        ("DIMENSIONS", "3840 × 2160 px (8.29 MP · 16:9 UHD)"),
        ("COLOR SPACE", "Display P3 (Wide Gamut · sRGB 135%)"),
        ("BIT DEPTH", "32-bit (8-bit per RGBA channel)"),
        ("PRINT SIZE", "32.5 × 18.3 cm @ 300 DPI (Archival)"),
        ("FILE SIZE", "14.8 MB (Deflate Level 9 · 42% Ratio)"),
        ("CAMERA BODY", "SONY ILCE-7RM5 (α7R V Pro Sensor)"),
        ("LENS MODEL", "FE 50mm F1.2 GM (Prime Lens)"),
        ("EXPOSURE", "1/2000s · f/1.4 · ISO 100 · EV 0.0"),
        ("GEOLOCATION", "46°35'21.4\"N 8°01'44.2\"E (Swiss Alps)"),
        ("MIME TYPE", "image/png (Lossless 100% Integrity)"),
    ]
    
    item_y = card_y + 145
    for k, v in specs:
        a_draw.text((card_x + 30, item_y), k, fill=(148, 163, 184), font=font_k)
        a_draw.text((card_x + 30, item_y + 22), v, fill=(241, 245, 249), font=font_v)
        item_y += 56
        
    after_img.save(os.path.join(OUTPUT_DIR, "info_after.jpg"), quality=95)
    print("Saved info_after.jpg")

if __name__ == "__main__":
    create_barcode_generate_assets()
    create_color_palette_assets()
    create_info_assets()
    print("All Batch 03 Assets successfully created!")
