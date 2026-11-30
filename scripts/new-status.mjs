import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { titleSlug } from '../src/lib/content-utils.mjs';
import { chinaTimestamp, fillTemplate } from './lib/writing.mjs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('用法：npm run new:status -- "状态标题"');
  process.exit(1);
}
const date = chinaTimestamp();
const path = resolve('src/content/status', `${date.slice(0, 10)}-${titleSlug(title)}.md`);
await mkdir('src/content/status', { recursive: true });
await writeFile(
  path,
  fillTemplate(await readFile('templates/status.md', 'utf8'), {
    TITLE_JSON: JSON.stringify(title),
    DATE_JSON: JSON.stringify(date),
  }),
  { flag: 'wx' },
);
console.log(`已创建：${path}\n写完后将 draft 改为 false，再运行 npm run publish -- "更新状态"。`);
