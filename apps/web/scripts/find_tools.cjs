const fs = require('fs');
const content = fs.readFileSync('src/lib/tools_spec_registry.ts', 'utf8');
const targets = [
  'adjust-colors', 'sharpening', 'replace-color', 'duotone', 'pixelate', 
  'vignette', 'color-blindness', 'image-upscale', 'image-compress', 
  'crop-image', 'resize-image', 'rounded-corners', 'circle-crop', 'border',
  'remove-background', 'erase-object', 'transparency-fixer'
];
for (const t of targets) {
  const regex = new RegExp(`['"]${t}['"]\\s*:`);
  const match = regex.exec(content);
  if (match) {
    const line = content.substring(0, match.index).split('\n').length;
    console.log(`${t}: line ${line}`);
  } else {
    console.log(`${t}: NOT FOUND`);
  }
}
