const fs = require('fs');

const specFile = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');
const harnessFile = fs.readFileSync('src/components/tools/eeat/UniversalShowcaseHarness.tsx', 'utf8');

// Match tool specs: 'tool-id': {
const toolKeyRegex = /^\s{2}'([a-z0-9-]+)':\s*\{/gm;
let match;
const toolIds = [];
while ((match = toolKeyRegex.exec(specFile)) !== null) {
  toolIds.push(match[1]);
}

console.log(`총 등록된 도구 스펙 수량: ${toolIds.length}개`);

// 아키타입별 분류
const byArchetype = {};
for (const id of toolIds) {
  // Find block for this id
  const blockRegex = new RegExp(`'${id}':\\s*\\{[\\s\\S]*?archetype:\\s*'([a-z-]+)'`);
  const archMatch = specFile.match(blockRegex);
  const arch = archMatch ? archMatch[1] : 'unknown';
  byArchetype[arch] = (byArchetype[arch] || 0) + 1;
}

console.log('\n--- 아키타입별 도구 분포 ---');
for (const [arch, count] of Object.entries(byArchetype)) {
  console.log(`  ${arch}: ${count}개`);
}

// UniversalShowcaseHarness 내 커스텀 핸들러 플래그 확인
const flags = [...harnessFile.matchAll(/const\s+(is[A-Za-z0-9]+)\s*=\s*spec\.toolId[^;]+;/g)].map(m => m[1]);
console.log(`\n--- UniversalShowcaseHarness 내 커스텀 플래그 수: ${flags.length}개 ---`);
console.log(flags.join(', '));
