const fs = require('fs');
const content = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');
const targetIds = ['passport-photo', 'favicon', 'vectorize', 'ocr', 'ai-canvas-expand'];

for (const id of targetIds) {
  const idx = content.indexOf("'" + id + "': {");
  console.log('====================================');
  console.log('=== ' + id + ' ===');
  if (idx !== -1) {
    const nextIdx = content.indexOf("pipeline: [", idx);
    console.log(content.slice(idx, nextIdx !== -1 ? nextIdx : idx + 800));
  }
}
