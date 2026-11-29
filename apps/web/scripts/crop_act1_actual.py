from PIL import Image

fullpage_path = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8\ja_fullpage_perspective_crop.png"
out_path = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8\ja_act1_actual_showcase.png"

im = Image.open(fullpage_path)
print("Image dimensions:", im.size)
if im.height > 1000:
    crop = im.crop((0, 800, im.width, min(im.height, 1800)))
    crop.save(out_path)
    print("Saved crop:", out_path)

