import re

with open(r'c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\src\lib\tools_spec_registry.ts', 'r', encoding='utf-8') as f:
    text = f.read()

entries = re.findall(r"\n  '([a-z0-9-]+)': \{", text)
print(f"Total registry keys: {len(entries)}")

targets = ['video-compress', 'compress-video', 'powerpoint-to-pdf', 'ppt-to-pdf']
for k in targets:
    print(f"'{k}' in registry: {k in entries}")

# Also check where they appear in text
for k in targets:
    count = text.count(f"'{k}'")
    print(f"'{k}' total count in file: {count}")
