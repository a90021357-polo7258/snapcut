import math
from PIL import Image, ImageDraw

def create_motion_gifs(output_before_path, output_after_path, num_frames=24, size=(480, 480)):
    frames_before = []
    frames_after = []
    
    w, h = size
    cx, cy = w // 2, h // 2 + 30
    
    # 24개 프레임 순회 (1.2초 루프, 20fps)
    for i in range(num_frames):
        t = i / num_frames # 0.0 ~ 1.0
        angle = t * 2 * math.pi
        
        # 1. After 프레임 (완전 투명 RGBA)
        img_after = Image.new("RGBA", size, (0, 0, 0, 0))
        draw_after = ImageDraw.Draw(img_after)
        
        # 2. Before 프레임 (스타일리시한 스튜디오/네온 배경)
        img_before = Image.new("RGBA", size, (24, 24, 32, 255))
        draw_before = ImageDraw.Draw(img_before)
        
        # 배경 디테일: 바닥 그리드 및 네온 조명 원
        for ring in range(3):
            r = 180 + ring * 40
            draw_before.ellipse([cx - r, cy + 40 - r//3, cx + r, cy + 40 + r//3], outline=(60, 40, 90, 120), width=2)
        
        # 피사체 모션 물리 연산 (걷기 & 댄스 사이클)
        bobbing = math.sin(angle * 2) * 12  # 상하 바운스
        tilt = math.sin(angle) * 0.12        # 좌우 몸체 틸트
        
        # 다리 각도 (역방향 교차 스텝)
        left_leg_angle = math.sin(angle) * 0.55
        right_leg_angle = -math.sin(angle) * 0.55
        
        # 팔 각도 (신나게 흔들기)
        left_arm_angle = -math.sin(angle) * 0.7
        right_arm_angle = math.sin(angle) * 0.7
        
        # 눈 깜빡임 (0.7 ~ 0.85 구간에서 깜빡)
        blink = 1.0
        if 0.75 <= t <= 0.85:
            blink = 0.1
            
        def draw_character(draw, is_transparent=False):
            # 바닥 접촉 그림자
            shadow_w = 70 + bobbing * 0.8
            shadow_h = 16 - bobbing * 0.3
            shadow_col = (0, 0, 0, int(70 - bobbing * 2)) if is_transparent else (15, 10, 25, 180)
            draw.ellipse([cx - shadow_w, cy + 100 - shadow_h, cx + shadow_w, cy + 100 + shadow_h], fill=shadow_col)
            
            body_y = cy + bobbing
            
            # 1. 왼다리
            lx_start, ly_start = cx - 22, body_y + 40
            lx_end = lx_start + math.sin(left_leg_angle) * 45
            ly_end = ly_start + math.cos(left_leg_angle) * 45
            draw.line([lx_start, ly_start, lx_end, ly_end], fill=(255, 140, 60, 255), width=14)
            draw.ellipse([lx_end - 10, ly_end - 6, lx_end + 12, ly_end + 6], fill=(40, 40, 50, 255))
            
            # 2. 오른다리
            rx_start, ry_start = cx + 22, body_y + 40
            rx_end = rx_start + math.sin(right_leg_angle) * 45
            ry_end = ry_start + math.cos(right_leg_angle) * 45
            draw.line([rx_start, ry_start, rx_end, ry_end], fill=(255, 110, 40, 255), width=14)
            draw.ellipse([rx_end - 10, ry_end - 6, rx_end + 12, ry_end + 6], fill=(40, 40, 50, 255))
            
            # 3. 몸통 (수달/캐릭터 라운드 바디)
            draw.ellipse([cx - 45, body_y - 25, cx + 45, body_y + 55], fill=(255, 120, 50, 255))
            # 배 복부 하이라이트
            draw.ellipse([cx - 26, body_y - 5, cx + 26, body_y + 45], fill=(255, 210, 160, 255))
            
            # 4. 왼팔
            lax_start, lay_start = cx - 40, body_y
            lax_end = lax_start + math.sin(left_arm_angle - 0.4) * 38
            lay_end = lay_start + math.cos(left_arm_angle - 0.4) * 38
            draw.line([lax_start, lay_start, lax_end, lay_end], fill=(255, 130, 50, 255), width=12)
            draw.ellipse([lax_end - 7, lay_end - 7, lax_end + 7, lay_end + 7], fill=(255, 190, 140, 255))
            
            # 5. 오른팔
            rax_start, ray_start = cx + 40, body_y
            rax_end = rax_start + math.sin(right_arm_angle + 0.4) * 38
            ray_end = ray_start + math.cos(right_arm_angle + 0.4) * 38
            draw.line([rax_start, ray_start, rax_end, ray_end], fill=(255, 100, 30, 255), width=12)
            draw.ellipse([rax_end - 7, ray_end - 7, rax_end + 7, ray_end + 7], fill=(255, 190, 140, 255))
            
            # 6. 머리
            head_y = body_y - 65
            head_x = cx + tilt * 30
            # 귀 (왼쪽, 오른쪽)
            draw.ellipse([head_x - 48, head_y - 38, head_x - 24, head_y - 14], fill=(220, 90, 30, 255))
            draw.ellipse([head_x + 24, head_y - 38, head_x + 48, head_y - 14], fill=(220, 90, 30, 255))
            # 얼굴
            draw.ellipse([head_x - 42, head_y - 35, head_x + 42, head_y + 35], fill=(255, 135, 55, 255))
            # 볼터치
            draw.ellipse([head_x - 34, head_y + 5, head_x - 18, head_y + 17], fill=(255, 100, 120, 160))
            draw.ellipse([head_x + 18, head_y + 5, head_x + 34, head_y + 17], fill=(255, 100, 120, 160))
            # 눈 (깜빡임 반영)
            eye_h = max(2, int(8 * blink))
            draw.ellipse([head_x - 20, head_y - 6 - eye_h, head_x - 10, head_y - 6 + eye_h], fill=(20, 20, 30, 255))
            draw.ellipse([head_x + 10, head_y - 6 - eye_h, head_x + 20, head_y - 6 + eye_h], fill=(20, 20, 30, 255))
            # 코와 주둥이
            draw.ellipse([head_x - 16, head_y + 4, head_x + 16, head_y + 22], fill=(255, 230, 200, 255))
            draw.polygon([(head_x - 5, head_y + 8), (head_x + 5, head_y + 8), (head_x, head_y + 14)], fill=(30, 20, 20, 255))
            # 미소
            draw.arc([head_x - 8, head_y + 10, head_x + 8, head_y + 20], start=0, end=180, fill=(30, 20, 20, 255), width=2)
            
        draw_character(draw_before, is_transparent=False)
        draw_character(draw_after, is_transparent=True)
        
        frames_before.append(img_before)
        frames_after.append(img_after)
        
    # Animated WebP 또는 GIF로 저장 (WebP는 32-bit 부드러운 알파 완벽 지원)
    frames_before[0].save(
        output_before_path,
        save_all=True,
        append_images=frames_before[1:],
        duration=50, # 50ms = 20 FPS
        loop=0
    )
    frames_after[0].save(
        output_after_path,
        save_all=True,
        append_images=frames_after[1:],
        duration=50,
        loop=0
    )
    print("Animation generation completed successfully!")

if __name__ == "__main__":
    create_motion_gifs(
        "public/assets/showcase/sample_motion_before.webp",
        "public/assets/showcase/sample_motion_after.webp"
    )
    create_motion_gifs(
        "public/assets/showcase/sample_motion_before.gif",
        "public/assets/showcase/sample_motion_after.gif"
    )
