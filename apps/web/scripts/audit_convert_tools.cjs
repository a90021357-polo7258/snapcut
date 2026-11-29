const fs = require('fs');

const specFile = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');

// Match all tool specs
const toolKeyRegex = /^\s{2}'([a-z0-9-]+)':\s*\{/gm;
let match;
const allToolIds = [];
while ((match = toolKeyRegex.exec(specFile)) !== null) {
  allToolIds.push(match[1]);
}

// Filter convert tools: contains '-to-' or is convert
const convertTools = allToolIds.filter(id => id.includes('-to-') || id === 'convert' || id === 'vectorize');

console.log(`총 변환 도구: ${convertTools.length}개`);

// Inspect a few convert specs
const sample = convertTools.slice(0, 10);
for (const id of sample) {
  const blockRegex = new RegExp(`'${id}':\\s*\\{([\\s\\S]*?)(?:\\n\\s{2}'|\\n\\};)`);
  const bMatch = specFile.match(blockRegex);
  if (bMatch) {
    const block = bMatch[1];
    const beforeLabel = block.match(/beforeLabel:\s*'([^']+)'/);
    const afterLabel = block.match(/afterLabel:\s*'([^']+)'/);
    const hasCheckerboard = block.match(/hasCheckerboard:\s*(true|false)/);
    console.log(`[${id}]`);
    console.log(`  Before: ${beforeLabel ? beforeLabel[1] : 'N/A'}`);
    console.log(`  After:  ${afterLabel ? afterLabel[1] : 'N/A'}`);
    console.log(`  Checkerboard: ${hasCheckerboard ? hasCheckerboard[1] : 'false'}`);
  }
}

console.log('\n전체 변환 도구 목록:');
console.log(convertTools.join(', '));
