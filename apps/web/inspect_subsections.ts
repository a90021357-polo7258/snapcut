import { TOOLS, CATEGORIES, toolSection } from '@snapotter/shared';

console.log('Total tools:', TOOLS.length);
const imageTools = TOOLS.filter((t) => toolSection(t) === 'image');
console.log('Image tools:', imageTools.length);

const grouped = new Map<string, typeof imageTools>();
for (const t of imageTools) {
  if (!grouped.has(t.category)) grouped.set(t.category, []);
  grouped.get(t.category)!.push(t);
}

const activeCategories = CATEGORIES.filter((c) => grouped.has(c.id));
console.log('Active categories count for image:', activeCategories.length);

activeCategories.forEach((c, idx) => {
  const tools = grouped.get(c.id) || [];
  console.log(`\n[섹션 ${idx + 1}] ID: ${c.id} | 이름: ${c.name} (${tools.length}개 도구)`);
  for (const t of tools) {
    console.log(`  - ${t.id.padEnd(24)} : ${t.name}`);
  }
});
