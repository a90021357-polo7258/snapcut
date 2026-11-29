with open('src/lib/tools_spec_registry.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

tools = ['optimize-for-web', 'jpg-to-webp', 'png-to-webp', 'webp-to-avif']
for i, line in enumerate(lines):
    for t in tools:
        if f"'{t}':" in line:
            print(f"{t}: line {i+1}")
