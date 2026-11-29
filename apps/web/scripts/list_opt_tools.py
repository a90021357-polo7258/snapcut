import re

with open('src/lib/tools_spec_registry.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Match top-level keys like 'tool-id': {
keys = re.findall(r"^\s*'([a-z0-9\-]+)':\s*\{", content, re.MULTILINE)
print(f"Total registered tools: {len(keys)}")

# Filter optimization/compress/size related tools
opt_candidates = [k for k in keys if any(x in k for x in ['compress', 'optimize', 'target', 'size', 'batch', 'web', 'shrink', 'diet'])]
print(f"Optimization candidate keys: {opt_candidates}")

# Also check image tools specifically
image_keys = []
for k in keys:
    # check category
    m = re.search(r"'" + re.escape(k) + r"':\s*\{[^}]*?category:\s*'([^']+)'", content, re.DOTALL)
    cat = m.group(1) if m else 'unknown'
    if cat == 'image':
        image_keys.append(k)

print(f"Total image tools: {len(image_keys)}")
opt_image = [k for k in image_keys if any(x in k for x in ['compress', 'optimize', 'target', 'size', 'batch', 'web', 'shrink', 'diet'])]
print(f"Optimization image tools: {opt_image}")
