const fs = require('fs');

const specFile = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');
const harnessFile = fs.readFileSync('src/components/tools/eeat/UniversalShowcaseHarness.tsx', 'utf8');

// Get all tool IDs with archetype: 'image-slider'
const toolKeyRegex = /^\s{2}'([a-z0-9-]+)':\s*\{/gm;
let match;
const imageSliderTools = [];
while ((match = toolKeyRegex.exec(specFile)) !== null) {
  const id = match[1];
  const blockRegex = new RegExp(`'${id}':\\s*\\{[\\s\\S]*?archetype:\\s*'([a-z-]+)'`);
  const archMatch = specFile.match(blockRegex);
  if (archMatch && archMatch[1] === 'image-slider') {
    imageSliderTools.push(id);
  }
}

console.log(`Image Slider 도구 총 ${imageSliderTools.length}개:`);

// Check which are handled in UniversalShowcaseHarness
const handled = [];
const unhandled = [];

for (const id of imageSliderTools) {
  // Check if ID appears in harnessFile
  const idRegex = new RegExp(`['"]${id}['"]`);
  if (idRegex.test(harnessFile)) {
    handled.push(id);
  } else {
    unhandled.push(id);
  }
}

console.log(`\n✅ 커스텀 핸들러 연결 완료: ${handled.length}개`);
console.log(handled.join(', '));

console.log(`\n⏳ 커스텀 핸들러 미연결(기본 슬라이더 상태): ${unhandled.length}개`);
console.log(unhandled.join(', '));
