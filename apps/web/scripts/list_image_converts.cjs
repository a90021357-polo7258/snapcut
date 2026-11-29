const fs = require('fs');

const specFile = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');

const toolKeyRegex = /^\s{2}'([a-z0-9-]+)':\s*\{/gm;
let match;
const imageConvertTools = [];

while ((match = toolKeyRegex.exec(specFile)) !== null) {
  const id = match[1];
  const blockRegex = new RegExp(`'${id}':\\s*\\{[\\s\\S]*?archetype:\\s*'([a-z-]+)'[\\s\\S]*?category:\\s*'([a-z-]+)'`);
  const bMatch = specFile.match(blockRegex);
  if (bMatch) {
    const arch = bMatch[1];
    const cat = bMatch[2];
    if (arch === 'image-slider' && (id.includes('-to-') || id === 'convert' || id === 'vectorize')) {
      imageConvertTools.push({ id, cat });
    }
  }
}

console.log(`Image Slider 변환 도구: ${imageConvertTools.length}개`);
imageConvertTools.forEach(t => console.log(`  ${t.id} (${t.cat})`));
