const fs = require('fs');
const specFile = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');
const harnessFile = fs.readFileSync('src/components/tools/eeat/UniversalShowcaseHarness.tsx', 'utf8');

const allTools = [...specFile.matchAll(/^\s*'([a-z0-9-]+)':\s*\{/gm)].map(m => m[1]);

// Check which tools have explicit custom handling in UniversalShowcaseHarness
const flags = [...harnessFile.matchAll(/const\s+(is[A-Za-z0-9]+)\s*=\s*spec\.toolId[^;]+;/g)].map(m => m[0]);
console.log('--- Defined custom tool flags in UniversalShowcaseHarness.tsx ---');
flags.forEach(f => console.log('  ', f));

// Group tools by archetype
const archetypeCount = {};
const toolsByArchetype = {};
for (const t of allTools) {
  const match = specFile.match(new RegExp("'" + t + "':[\\s\\S]*?archetype:\\s*'([a-z-]+)'"));
  const catMatch = specFile.match(new RegExp("'" + t + "':[\\s\\S]*?category:\\s*'([a-z-]+)'"));
  const arch = match ? match[1] : 'unknown';
  const cat = catMatch ? catMatch[1] : 'unknown';
  archetypeCount[arch] = (archetypeCount[arch] || 0) + 1;
  if (!toolsByArchetype[arch]) toolsByArchetype[arch] = [];
  toolsByArchetype[arch].push({ id: t, cat });
}

console.log('\n--- Tool Count by Archetype ---');
console.log(archetypeCount);

console.log('\n--- Image Slider Tools (' + (toolsByArchetype['image-slider']?.length || 0) + ' tools) ---');
console.log(toolsByArchetype['image-slider']?.map(x => x.id));
