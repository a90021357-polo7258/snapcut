import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont

src_path = r'C:\Users\xeon\.gemini\antigravity-ide\brain\47cbb28e-0e08-4a67-b563-0ccab9e72998\pixel_ninja_run_jump_frames_1791553503170.jpg'
out_dir = r'c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\public\assets\showcase'

print('Loading source image for precision cleanup...')
im = Image.open(src_path).convert('RGB')
arr = np.array(im)

cols = [(30, 330), (370, 670), (710, 1010), (1050, 1350)]
rows = [(80, 265), (310, 495), (540, 735)]

# Extract 12 frames cleanly, avoiding bottom text
frames = []
for r_idx, (y1, y2) in enumerate(rows):
    for c_idx, (x1, x2) in enumerate(cols):
        cell = arr[y1:y2, x1:x2].copy()
        
        # Mask out dark navy background
        is_bg = (cell[:, :, 0] < 32) & (cell[:, :, 1] < 48) & (cell[:, :, 2] < 64)
        
        # Also clean out bottom white text if any in the bottom 25% of the cell
        H_c = cell.shape[0]
        bottom_start = int(H_c * 0.78)
        # Any bright pure white text in the bottom zone
        is_text = (cell[bottom_start:, :, 0] > 180) & (cell[bottom_start:, :, 1] > 180) & (cell[bottom_start:, :, 2] > 180)
        # Mask text as background
        is_bg[bottom_start:, :] = is_bg[bottom_start:, :] | is_text
        
        alpha = np.where(is_bg, 0, 255).astype(np.uint8)
        rgba = np.dstack([cell, alpha])
        f_im = Image.fromarray(rgba)
        frames.append(f_im)

print(f'Cleaned {len(frames)} character frames.')

# Generate horizontal strip for live CSS animation
norm_w, norm_h = 240, 160
norm_frames = [f.resize((norm_w, norm_h), Image.Resampling.LANCZOS) for f in frames]

strip = Image.new('RGBA', (norm_w * 12, norm_h), (0, 0, 0, 0))
for i, f in enumerate(norm_frames):
    strip.paste(f, (i * norm_w, 0), f)
strip_path = os.path.join(out_dir, 'cyber_runner_strip.png')
strip.save(strip_path, 'PNG')
print(f'Saved strip to {strip_path}')

# Now build 1920x1080 BEFORE image
bg_w, bg_h = 1920, 1080
before_img = Image.new('RGB', (bg_w, bg_h), (11, 15, 25))
draw_before = ImageDraw.Draw(before_img)

# Dark grid
grid_color = (20, 27, 45)
for x in range(0, bg_w, 40):
    draw_before.line([(x, 0), (x, bg_h)], fill=grid_color, width=1)
for y in range(0, bg_h, 40):
    draw_before.line([(0, y), (bg_w, y)], fill=grid_color, width=1)

window_positions = [
    (140, 160), (430, 210), (720, 150), (1010, 230), (1300, 170), (1570, 220),
    (110, 560), (400, 620), (690, 540), (980, 610), (1270, 530), (1550, 590)
]

frame_names = [
    "run_01.png", "run_02.png", "run_03.png", "run_04.png",
    "crouch_01.png", "leap_01.png", "jump_01.png", "fall_01.png",
    "dash_01.png", "dash_02.png", "dash_03.png", "land_01.png"
]

for idx, (px, py) in enumerate(window_positions):
    fw, fh = 250, 190
    draw_before.rectangle([px, py, px + fw, py + fh], fill=(16, 22, 38), outline=(239, 68, 68), width=2)
    draw_before.rectangle([px, py, px + fw, py + 28], fill=(30, 39, 64))
    draw_before.ellipse([px + 8, py + 9, px + 18, py + 19], fill=(239, 68, 68))
    draw_before.text((px + 26, py + 7), frame_names[idx], fill=(203, 213, 225))
    draw_before.rectangle([px + fw - 85, py + 4, px + fw - 6, py + 24], fill=(185, 28, 28))
    draw_before.text((px + fw - 80, py + 6), f"REQ #{idx+1:02d}", fill=(255, 255, 255))
    
    char_f = norm_frames[idx].resize((210, 140), Image.Resampling.LANCZOS)
    before_img.paste(char_f, (px + 20, py + 38), char_f)
    draw_before.text((px + 10, py + fh - 18), f"DrawCall #{idx+1:02d} - High Overhead", fill=(248, 113, 113))

# Top Warning Banner
draw_before.rectangle([660, 40, 1260, 95], fill=(31, 15, 20), outline=(239, 68, 68), width=2)
draw_before.text((690, 50), "SCATTERED ASSETS: 12 INDIVIDUAL HTTP REQUESTS", fill=(248, 113, 113))
draw_before.text((710, 70), "Memory Fragmentation - GPU Texture Thrashing - 12 Draw Calls", fill=(254, 202, 202))

before_path = os.path.join(out_dir, 'sprite_sheet_before.jpg')
before_img.save(before_path, 'JPEG', quality=95)
print(f'Saved clean before image to {before_path}')

# Now build 1920x1080 AFTER image
after_img = Image.new('RGB', (bg_w, bg_h), (9, 13, 22))
draw_after = ImageDraw.Draw(after_img)

for x in range(0, bg_w, 40):
    draw_after.line([(x, 0), (x, bg_h)], fill=(16, 24, 40), width=1)
for y in range(0, bg_h, 40):
    draw_after.line([(0, y), (bg_w, y)], fill=(16, 24, 40), width=1)

atlas_x = 480
atlas_y = 230
atlas_w = 960
atlas_h = 510
cell_w = 240
cell_h = 170

draw_after.rectangle([atlas_x - 10, atlas_y - 10, atlas_x + atlas_w + 10, atlas_y + atlas_h + 10], outline=(16, 185, 129), width=2)

chk_size = 20
for cy in range(atlas_y, atlas_y + atlas_h, chk_size):
    for cx in range(atlas_x, atlas_x + atlas_w, chk_size):
        c_fill = (18, 26, 38) if ((cx // chk_size + cy // chk_size) % 2 == 0) else (24, 34, 50)
        draw_after.rectangle([cx, cy, cx + chk_size, cy + chk_size], fill=c_fill)

for idx in range(12):
    r = idx // 4
    c = idx % 4
    cx = atlas_x + c * cell_w
    cy = atlas_y + r * cell_h
    
    draw_after.rectangle([cx, cy, cx + cell_w, cy + cell_h], outline=(5, 150, 105), width=1)
    
    cf = norm_frames[idx].resize((cell_w - 20, cell_h - 30), Image.Resampling.LANCZOS)
    after_img.paste(cf, (cx + 10, cy + 15), cf)
    
    draw_after.rectangle([cx + 4, cy + 4, cx + 55, cy + 18], fill=(6, 78, 59))
    draw_after.text((cx + 8, cy + 5), f"#F{idx:02d}", fill=(167, 243, 208))
    draw_after.text((cx + cell_w - 85, cy + 5), f"[{c*cell_w},{r*cell_h}]", fill=(52, 211, 153))

# Left HUD Card
lx, ly = 80, 240
lw, lh = 350, 480
draw_after.rectangle([lx, ly, lx + lw, ly + lh], fill=(13, 20, 34), outline=(16, 185, 129), width=2)
draw_after.rectangle([lx, ly, lx + lw, ly + 40], fill=(16, 70, 50))
draw_after.text((lx + 20, ly + 12), "ATLAS PROFILE - OPTIMIZED", fill=(209, 250, 229))

specs = [
    ("GRID LAYOUT", "4 Cols x 3 Rows (12 Frames)"),
    ("FRAME RESOLUTION", "240 x 170 px (Zero Margin)"),
    ("ATLAS DIMENSIONS", "960 x 510 px (Pack Density: 99.4%)"),
    ("DRAW CALLS", "12 -> 1 (-91.7% Batching)"),
    ("TEXTURE MEMORY", "196 KB (Lossless Alpha WebP)"),
    ("TARGET ENGINE", "Phaser / Pixi.js / Unity / Unreal"),
    ("PLAYBACK RATE", "12 FPS Action Cycle"),
    ("CACHE EFFICIENCY", "100% Single GPU Texture Bind")
]

for s_idx, (k, v) in enumerate(specs):
    sy = ly + 58 + s_idx * 52
    draw_after.text((lx + 20, sy), k, fill=(110, 231, 183))
    draw_after.text((lx + 20, sy + 18), v, fill=(241, 245, 249))

# Right HUD Card
rx, ry = 1490, 240
rw, rh = 350, 480
draw_after.rectangle([rx, ry, rx + rw, ry + rh], fill=(13, 20, 34), outline=(6, 182, 212), width=2)
draw_after.rectangle([rx, ry, rx + rw, ry + 40], fill=(12, 74, 96))
draw_after.text((rx + 20, ly + 12), "CODE EXPORT - CSS & JSON", fill=(207, 250, 254))

code_lines = [
    "/* CSS SPRITE ANIMATION */",
    ".cyber-runner {",
    "  width: 240px; height: 170px;",
    "  background: url('atlas.webp');",
    "  animation: run-jump 1s steps(12)",
    "             infinite;",
    "}",
    "",
    "// PHASER 3 / PIXI JSON ATLAS",
    "{\",frames\": {",
    "  \"run_00\": {\"x\": 0, \"y\": 0},",
    "  \"run_01\": {\"x\": 240, \"y\": 0},",
    "  \"jump_06\": {\"x\": 480, \"y\": 170}",
    "}}"
]

for c_idx, line in enumerate(code_lines):
    cy = ry + 55 + c_idx * 26
    c_color = (103, 232, 249) if "/*" in line or "//" in line else (226, 232, 240)
    draw_after.text((rx + 15, cy), line, fill=c_color)

# Top Banner
draw_after.rectangle([660, 40, 1260, 95], fill=(6, 44, 34), outline=(16, 185, 129), width=2)
draw_after.text((690, 50), "2D BIN PACKING ATLAS: 12 ACTION FRAMES COMBINED", fill=(52, 211, 153))
draw_after.text((700, 70), "Single Draw Call - Zero Bleeding - 12 FPS Action Sequence Ready", fill=(167, 243, 208))

after_path = os.path.join(out_dir, 'sprite_sheet_after.jpg')
after_img.save(after_path, 'JPEG', quality=95)
print(f'Saved clean after image to {after_path}')
