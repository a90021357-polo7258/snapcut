from PIL import Image

fullpage_path = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8\ja_fullpage_perspective_crop.png"
out_path = r"C:\Users\xeon\.gemini\antigravity\brain\ac351e91-65e2-49da-875e-d5ee9d7a4fb8\ja_act1_showcase.png"

im = Image.open(fullpage_path)
crop = im.crop((0, 0, im.width, min(im.height, 1500)))
crop.save(out_path)
print("Saved crop:", out_path)

