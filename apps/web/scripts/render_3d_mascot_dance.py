import math
import os
import numpy as np
from PIL import Image

def render_mascot_frame(t, width=640, height=640, with_background=False):
    """
    3D 볼륨 셰이딩 기반 픽사 스타일 귀여운 3D 수달 마스코트(Otter) 댄스 & 워크 사이클
    t: 0.0 ~ 1.0 (루프 진행도)
    """
    img_arr = np.zeros((height, width, 4), dtype=np.float32)
    
    # ── 1. BEFORE 전용 화려한 3D 스튜디오 네온 스테이지 배경 ──
    if with_background:
        ys, xs = np.indices((height, width))
        
        # 깊이감 있는 3D 사이버펑크/스튜디오 퍼플-블루 앰비언트
        grad_y = ys / height
        grad_x = xs / width
        
        bg_r = 18 + 35 * (1 - grad_y) + 20 * np.sin(grad_x * math.pi)
        bg_g = 16 + 20 * (1 - grad_y)
        bg_b = 38 + 45 * grad_y + 30 * np.cos(grad_x * math.pi)
        
        # 상단 스포트라이트 빔 (좌측 상단에서 비추는 원뿔 광선)
        spot_dx = (xs - width * 0.45)
        spot_dy = (ys - height * 0.1)
        spot_dist = np.sqrt(spot_dx**2 + spot_dy**2)
        spot_cone = np.clip(1.0 - (spot_dist / (height * 0.95)), 0, 1) ** 2.2
        
        img_arr[:, :, 0] = bg_r + spot_cone * 40
        img_arr[:, :, 1] = bg_g + spot_cone * 30
        img_arr[:, :, 2] = bg_b + spot_cone * 60
        img_arr[:, :, 3] = 255.0
        
        # 원형 3D 무대 플랫폼 (Stage Platform)
        stage_cx, stage_cy = width / 2, height * 0.76
        dx_st = (xs - stage_cx) / (width * 0.44)
        dy_st = (ys - stage_cy) / (height * 0.17)
        dist_sq = dx_st**2 + dy_st**2
        stage_mask = dist_sq < 1.0
        
        # 스테이지 상판 그라데이션
        stage_light = np.clip(1.0 - np.sqrt(dist_sq), 0, 1) ** 1.3
        img_arr[stage_mask, 0] = 30 + stage_light[stage_mask] * 70
        img_arr[stage_mask, 1] = 25 + stage_light[stage_mask] * 50
        img_arr[stage_mask, 2] = 55 + stage_light[stage_mask] * 90
        
        # 네온 글로우 링 (핑크-오렌지 듀얼 림 링)
        ring_mask1 = (dist_sq >= 0.91) & (dist_sq <= 1.01)
        ring_mask2 = (dist_sq >= 0.70) & (dist_sq <= 0.74)
        
        img_arr[ring_mask1, 0] = 255
        img_arr[ring_mask1, 1] = 80
        img_arr[ring_mask1, 2] = 160
        
        img_arr[ring_mask2, 0] = 255 * 0.7 + img_arr[ring_mask2, 0] * 0.3
        img_arr[ring_mask2, 1] = 160 * 0.7 + img_arr[ring_mask2, 1] * 0.3
        img_arr[ring_mask2, 2] = 50 * 0.7 + img_arr[ring_mask2, 2] * 0.3

    # ── 2. 3D 마스코트 키프레임 물리 모션 (Walk & Dance Cycle) ──
    angle = t * 2 * math.pi
    
    # 상하 리드미컬 바운스 (2주기)
    bounce_y = -abs(math.sin(angle * 2)) * 26.0
    # 좌우 힙 스웨이 & 틸트 (1주기)
    sway_x = math.sin(angle) * 16.0
    tilt_rad = math.sin(angle) * 0.12
    
    # 다리 스텝 (교차 탭댄스)
    left_leg_step = math.sin(angle)
    right_leg_step = -math.sin(angle)
    
    # 팔 댄스 웨이브 (팔을 신나게 위아래로 율동)
    left_arm_wave = math.sin(angle + 0.4) * 0.7
    right_arm_wave = -math.sin(angle + 0.4) * 0.7
    
    # 윙크 & 눈 깜빡임 (0.75 ~ 0.88 구간)
    blink_left = 1.0
    blink_right = 1.0
    if 0.75 <= t <= 0.88:
        # 앙증맞은 윙크 (오른쪽 눈만 깜빡)
        blink_right = max(0.08, abs(math.sin((t - 0.75) / 0.13 * math.pi - math.pi/2)))
        
    center_x = width / 2 + sway_x
    center_y = height / 2 + 18 + bounce_y
    
    # 3D 조명 벡터 (Key Light & Rim Light)
    light_dir = np.array([-0.45, -0.60, 0.65], dtype=np.float32)
    light_dir /= np.linalg.norm(light_dir)
    rim_dir = np.array([0.65, -0.30, -0.68], dtype=np.float32)
    rim_dir /= np.linalg.norm(rim_dir)
    
    # 3D 구체/타원체 렌더링 함수
    def blend_sphere(cx, cy, cz, rx, ry, rz, base_color, specular_power=28, rim_color=(255, 160, 80), is_matte=False):
        nonlocal img_arr
        min_x = max(0, int(cx - rx * 1.08))
        max_x = min(width, int(cx + rx * 1.08) + 1)
        min_y = max(0, int(cy - ry * 1.08))
        max_y = min(height, int(cy + ry * 1.08) + 1)
        if min_x >= max_x or min_y >= max_y:
            return
            
        ys, xs = np.indices((max_y - min_y, max_x - min_x))
        xs = xs + min_x
        ys = ys + min_y
        
        nx_2d = (xs - cx) / rx
        ny_2d = (ys - cy) / ry
        dist_sq = nx_2d**2 + ny_2d**2
        mask = dist_sq < 1.0
        if not np.any(mask):
            return
            
        nz_3d = np.zeros_like(nx_2d)
        nz_3d[mask] = np.sqrt(np.maximum(0.0, 1.0 - dist_sq[mask]))
        
        nx = nx_2d[mask]
        ny = ny_2d[mask]
        nz = nz_3d[mask]
        
        # Lambertian Diffuse
        dot_l = np.clip(nx * light_dir[0] + ny * light_dir[1] + nz * light_dir[2], 0.0, 1.0)
        diffuse = 0.32 + 0.68 * dot_l
        
        # Fresnel Rim Light
        fresnel = np.clip(1.0 - nz, 0.0, 1.0) ** 2.2
        dot_rim = np.clip(nx * rim_dir[0] + ny * rim_dir[1] - nz * rim_dir[2], 0.0, 1.0)
        rim = fresnel * (0.28 + 0.72 * dot_rim)
        
        # Specular Highlight
        spec = 0.0
        if not is_matte:
            ref_z = 2 * nz * (nx * light_dir[0] + ny * light_dir[1] + nz * light_dir[2]) - light_dir[2]
            spec = np.clip(ref_z, 0.0, 1.0) ** specular_power * 0.48
            
        col_r = np.clip(base_color[0] * diffuse + rim * rim_color[0] * 0.55 + spec * 255, 0, 255)
        col_g = np.clip(base_color[1] * diffuse + rim * rim_color[1] * 0.55 + spec * 255, 0, 255)
        col_b = np.clip(base_color[2] * diffuse + rim * rim_color[2] * 0.55 + spec * 255, 0, 255)
        
        # 안티에일리어싱 엣지 스무딩
        edge_alpha = np.clip((1.0 - dist_sq[mask]) * 5.5, 0.0, 1.0)
        
        sub_img = img_arr[min_y:max_y, min_x:max_x]
        old_a = sub_img[mask, 3] / 255.0
        new_a = edge_alpha
        out_a = new_a + old_a * (1.0 - new_a)
        safe_a = np.maximum(out_a, 1e-5)
        
        sub_img[mask, 0] = (col_r * new_a + sub_img[mask, 0] * old_a * (1.0 - new_a)) / safe_a
        sub_img[mask, 1] = (col_g * new_a + sub_img[mask, 1] * old_a * (1.0 - new_a)) / safe_a
        sub_img[mask, 2] = (col_b * new_a + sub_img[mask, 2] * old_a * (1.0 - new_a)) / safe_a
        sub_img[mask, 3] = out_a * 255.0
        img_arr[min_y:max_y, min_x:max_x] = sub_img

    # ── 3. 바닥 접촉 그림자 (Contact Shadow) ──
    ground_y = height * 0.76
    shadow_scale = 1.0 - (bounce_y / -26.0) * 0.32
    shadow_rx = 100 * shadow_scale
    shadow_ry = 24 * shadow_scale
    shadow_alpha = 0.52 * shadow_scale
    
    y_g, x_g = np.indices((height, width))
    dx_sh = (x_g - (width / 2 + sway_x * 0.45)) / max(1, shadow_rx)
    dy_sh = (y_g - ground_y) / max(1, shadow_ry)
    sh_dist = dx_sh**2 + dy_sh**2
    sh_mask = sh_dist < 1.0
    if np.any(sh_mask):
        sh_fade = (1.0 - np.sqrt(sh_dist[sh_mask])) * shadow_alpha
        if with_background:
            img_arr[sh_mask, 0] *= (1.0 - sh_fade * 0.70)
            img_arr[sh_mask, 1] *= (1.0 - sh_fade * 0.70)
            img_arr[sh_mask, 2] *= (1.0 - sh_fade * 0.70)
        else:
            img_arr[sh_mask, 0] = 0
            img_arr[sh_mask, 1] = 0
            img_arr[sh_mask, 2] = 0
            img_arr[sh_mask, 3] = np.maximum(img_arr[sh_mask, 3], sh_fade * 255.0)

    # ── 4. 3D 마스코트 파츠 렌더링 ──
    FUR_MAIN = (255, 126, 42)    # 시그니처 오렌지 앰버
    FUR_DARK = (212, 92, 22)     # 딥 오렌지
    FUR_LIGHT = (255, 172, 96)   # 볼살/하이라이트
    FUR_BELLY = (255, 238, 214)  # 뽀송뽀송 배
    CHEEK_PINK = (255, 110, 145) # 핑크 볼터치
    EYE_DARK = (24, 22, 32)      # 3D 글래스 눈동자

    # (1) 왼다리 (스텝 모션)
    l_leg_y = center_y + 88 + left_leg_step * 15
    l_leg_x = center_x - 40 + left_leg_step * 8
    blend_sphere(l_leg_x, l_leg_y, -10, 24, 34, 24, FUR_DARK)
    blend_sphere(l_leg_x - 4, l_leg_y + 26, 0, 26, 16, 26, (240, 105, 32))

    # (2) 오른다리 (스텝 모션)
    r_leg_y = center_y + 88 + right_leg_step * 15
    r_leg_x = center_x + 40 + right_leg_step * 8
    blend_sphere(r_leg_x, r_leg_y, -10, 24, 34, 24, FUR_DARK)
    blend_sphere(r_leg_x + 4, r_leg_y + 26, 0, 26, 16, 26, (240, 105, 32))

    # (3) 몸통 (3D 둥글 통통 바디)
    torso_x = center_x
    torso_y = center_y + 22
    blend_sphere(torso_x, torso_y, 0, 75, 88, 75, FUR_MAIN)
    # 복부 하이라이트 배
    blend_sphere(torso_x, torso_y + 14, 32, 50, 60, 50, FUR_BELLY, is_matte=True)

    # (4) 왼팔 (댄스 펌핑 웨이브)
    l_arm_ang = -0.55 + left_arm_wave
    l_arm_x = torso_x - 72 + math.sin(l_arm_ang) * 36
    l_arm_y = torso_y - 20 + math.cos(l_arm_ang) * 36
    blend_sphere(l_arm_x, l_arm_y, 22, 22, 22, 22, FUR_LIGHT)
    blend_sphere(l_arm_x - 8, l_arm_y + 8, 28, 19, 19, 19, FUR_BELLY)

    # (5) 오른팔 (댄스 펌핑 웨이브)
    r_arm_ang = 0.55 + right_arm_wave
    r_arm_x = torso_x + 72 + math.sin(r_arm_ang) * 36
    r_arm_y = torso_y - 20 + math.cos(r_arm_ang) * 36
    blend_sphere(r_arm_x, r_arm_y, 22, 22, 22, 22, FUR_LIGHT)
    blend_sphere(r_arm_x + 8, r_arm_y + 8, 28, 19, 19, 19, FUR_BELLY)

    # (6) 머리 (헤드 틸트 & 바운스)
    head_x = center_x + tilt_rad * 48
    head_y = center_y - 82
    
    # 3D 귀 (양쪽)
    ear_l_x = head_x - 65
    ear_l_y = head_y - 52
    ear_r_x = head_x + 65
    ear_r_y = head_y - 52
    blend_sphere(ear_l_x, ear_l_y, -10, 25, 25, 25, FUR_DARK)
    blend_sphere(ear_l_x + 4, ear_l_y + 3, 5, 15, 15, 15, (255, 150, 165))
    blend_sphere(ear_r_x, ear_r_y, -10, 25, 25, 25, FUR_DARK)
    blend_sphere(ear_r_x - 4, ear_r_y + 3, 5, 15, 15, 15, (255, 150, 165))

    # 머리 본체
    blend_sphere(head_x, head_y, 10, 80, 70, 80, FUR_MAIN)

    # 통통한 볼살 (Cheeks)
    blend_sphere(head_x - 40, head_y + 18, 26, 36, 30, 36, FUR_LIGHT)
    blend_sphere(head_x + 40, head_y + 18, 26, 36, 30, 36, FUR_LIGHT)
    # 핑크 볼터치
    blend_sphere(head_x - 44, head_y + 14, 40, 17, 13, 17, CHEEK_PINK, is_matte=True)
    blend_sphere(head_x + 44, head_y + 14, 40, 17, 13, 17, CHEEK_PINK, is_matte=True)

    # 주둥이 (Muzzle)
    muzzle_y = head_y + 16
    blend_sphere(head_x, muzzle_y, 46, 34, 24, 34, FUR_BELLY, is_matte=True)
    # 블랙 초콜릿 코
    blend_sphere(head_x, muzzle_y - 8, 64, 11, 8, 11, (28, 24, 28), specular_power=36)

    # 눈 (초롱초롱한 3D 눈망울 + 윙크)
    eye_h_l = max(2.5, 14.5 * blink_left)
    eye_h_r = max(2.5, 14.5 * blink_right)
    eye_y = head_y - 6
    eye_l_x = head_x - 29
    eye_r_x = head_x + 29
    
    # 왼쪽 눈 (항상 초롱초롱)
    blend_sphere(eye_l_x, eye_y, 50, 12, eye_h_l, 12, EYE_DARK, specular_power=42)
    blend_sphere(eye_l_x - 3.5, eye_y - 4, 58, 4.8, 4.8, 4.8, (255, 255, 255), specular_power=64)
    blend_sphere(eye_l_x + 3.5, eye_y + 3.5, 58, 2.4, 2.4, 2.4, (255, 255, 255), specular_power=64)

    # 오른쪽 눈 (윙크 타이밍에 깜빡)
    blend_sphere(eye_r_x, eye_y, 50, 12, eye_h_r, 12, EYE_DARK, specular_power=42)
    if blink_right > 0.4:
        blend_sphere(eye_r_x - 3.5, eye_y - 4, 58, 4.8, 4.8, 4.8, (255, 255, 255), specular_power=64)
        blend_sphere(eye_r_x + 3.5, eye_y + 3.5, 58, 2.4, 2.4, 2.4, (255, 255, 255), specular_power=64)

    final_img = np.clip(img_arr, 0, 255).astype(np.uint8)
    return Image.fromarray(final_img, mode="RGBA")

def generate_mascot_dance_assets():
    num_frames = 24
    out_dir = "public/assets/showcase"
    os.makedirs(out_dir, exist_ok=True)
    
    before_path_webp = os.path.join(out_dir, "mascot_dance_before.webp")
    after_path_webp = os.path.join(out_dir, "mascot_dance_after.webp")
    before_path_gif = os.path.join(out_dir, "mascot_dance_before.gif")
    after_path_gif = os.path.join(out_dir, "mascot_dance_after.gif")
    
    print(f"Generating 24-frame 3D Mascot Dance Cycle ({num_frames} frames)...")
    frames_before = []
    frames_after = []
    
    for i in range(num_frames):
        t = i / num_frames
        print(f"Rendering frame {i+1}/{num_frames} (t={t:.3f})...")
        frame_before = render_mascot_frame(t, width=640, height=640, with_background=True)
        frame_after = render_mascot_frame(t, width=640, height=640, with_background=False)
        frames_before.append(frame_before)
        frames_after.append(frame_after)
        
    print("Saving 24 FPS Animated WebP assets (32-bit Alpha Lossless)...")
    duration_per_frame = 42 # 42ms = ~24 FPS (1.0s loop)
    
    # 1. Animated WebP (최상위 화질 및 32-bit 부드러운 알파)
    frames_before[0].save(
        before_path_webp,
        save_all=True,
        append_images=frames_before[1:],
        duration=duration_per_frame,
        loop=0,
        quality=95
    )
    frames_after[0].save(
        after_path_webp,
        save_all=True,
        append_images=frames_after[1:],
        duration=duration_per_frame,
        loop=0,
        quality=95
    )
    
    # 2. Animated GIF (범용 호환용 백업)
    frames_before[0].convert("RGB").save(
        before_path_gif,
        save_all=True,
        append_images=[f.convert("RGB") for f in frames_before[1:]],
        duration=duration_per_frame,
        loop=0
    )
    
    # 투명 GIF 저장 (팔레트 기반)
    frames_after[0].save(
        after_path_gif,
        save_all=True,
        append_images=frames_after[1:],
        duration=duration_per_frame,
        loop=0,
        transparency=0,
        disposal=2
    )
    
    print("All 3D Mascot Dance assets generated successfully!")
    print(f"Before WebP: {before_path_webp}")
    print(f"After WebP: {after_path_webp}")

if __name__ == "__main__":
    generate_mascot_dance_assets()
