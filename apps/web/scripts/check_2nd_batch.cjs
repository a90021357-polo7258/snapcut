const fs = require('fs');
const lines = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8').split('\n');
const targetIds = ['content-aware-resize', 'compare', 'collage', 'stitch', 'border'];

for (const id of targetIds) {
  const lineIdx = lines.findIndex(l => l.includes("'" + id + "': {"));
  console.log(id, '--> line', lineIdx + 1);
}
