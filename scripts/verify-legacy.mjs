import { readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
const manifest = JSON.parse(await readFile('docs/migrations/hexo/legacy-manifest.json', 'utf8'));
const errors = [];
for (const route of manifest.routes) {
  const path = join('dist', route === '.' ? '' : route, 'index.html');
  try {
    await access(path);
  } catch {
    errors.push(path);
  }
}
if (errors.length) {
  console.error('Missing historical URLs:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`All ${manifest.routes.length} historical page URLs are preserved.`);
