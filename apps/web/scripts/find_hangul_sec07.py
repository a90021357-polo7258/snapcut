# -*- coding: utf-8 -*-
import re

target_path = r"c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\src\components\tools\eeat\humbleops_anchored\HumbleopsComSection_07.tsx"

with open(target_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

hangul_re = re.compile(r'[\uac00-\ud7a3]')

hangul_lines = []
for idx, line in enumerate(lines):
    if hangul_re.search(line):
        hangul_lines.append((idx + 1, line.strip()))

print(f"Total lines with Korean: {len(hangul_lines)}")
for line_num, text in hangul_lines:
    print(f"L{line_num}: {text}")

