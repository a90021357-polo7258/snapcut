import re

with open(r'c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine\apps\web\src\lib\tools_spec_registry.ts', 'r', encoding='utf-8') as f:
    text = f.read()

lines = text.splitlines()
tools = []
for i, line in enumerate(lines):
    m = re.match(r"^\s+'([a-zA-Z0-9_\-]+)':\s*\{", line)
    if m:
        tools.append((i+1, m.group(1)))

print('Found', len(tools), 'tools')
for line_no, t in tools:
    if any(k in t for k in ['sprite', 'barcode', 'qr', 'collage', 'stitch']):
        print(f'{line_no}: {t}')
