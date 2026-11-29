const fs = require('fs');

// constants.ts에서 BASE_TOOLS와 conversionPresets를 결합한 목록 확인
const constantsContent = fs.readFileSync('../../packages/shared/src/constants.ts', 'utf8');

// BASE_TOOLS에서 이미지 도구들 추출
const toolRegex = /\{\s*id:\s*"([^"]+)",[\s\S]*?name:\s*"([^"]+)",[\s\S]*?category:\s*"([^"]+)",[\s\S]*?modality:\s*"([^"]+)",/g;
let m;
const tools = [];

while ((m = toolRegex.exec(constantsContent)) !== null) {
  if (m[4] === 'image') {
    tools.push({ id: m[1], name: m[2], category: m[3] });
  }
}

// 카테고리별로 그룹화
const groups = {};
for (const t of tools) {
  if (!groups[t.category]) groups[t.category] = [];
  groups[t.category].push(t);
}

console.log('=== Image Categories & Tools Count ===');
for (const [cat, list] of Object.entries(groups)) {
  console.log(`카테고리: ${cat} (${list.length}개)`);
  list.forEach(item => console.log(`  - ${item.id} (${item.name})`));
}
