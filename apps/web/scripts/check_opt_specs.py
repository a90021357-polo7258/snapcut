import re

with open('src/lib/tools_spec_registry.ts', 'r', encoding='utf-8') as f:
    text = f.read()

tools = ['optimize-for-web', 'jpg-to-webp', 'png-to-webp', 'webp-to-avif']
for t in tools:
    pattern = r"'" + t + r"':\s*\{.*?(showcase:\s*\{.*?\n\s*\})"
    m = re.search(pattern, text, re.DOTALL)
    print(f"=== {t} ===")
    if m:
        print(m.group(1).strip())
    else:
        print("NOT FOUND")
