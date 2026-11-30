import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { chinaTimestamp, fillTemplate, photoEntries } from './lib/writing.mjs';

const [src, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(' ').trim();
if (!src || !title || !(src.startsWith('/img/') || src.startsWith('https://'))) {
  console.error('用法：npm run new:photo -- "/img/life/photo.jpg" "照片标题"');
  process.exit(1);
}
const entries = photoEntries();
if (entries.some((photo) => photo.src === src))
  throw new Error('这张照片已有条目，请直接编辑已有 YAML 文件。');
const day = chinaTimestamp().slice(0, 10);
const id = createHash('sha256').update(src).digest('hex').slice(0, 16);
const path = resolve('src/content/photos', `${id}.yaml`);
await mkdir('src/content/photos', { recursive: true });
await writeFile(
  path,
  fillTemplate(await readFile('templates/photo.yaml', 'utf8'), {
    SRC_JSON: JSON.stringify(src),
    TITLE_JSON: JSON.stringify(title),
    DAY_JSON: JSON.stringify(day),
    ORDER: Math.min(0, ...entries.map((photo) => photo.order || 0)) - 1,
  }),
  { flag: 'wx' },
);
console.log(
  `已创建：${path}\n修改日期和故事，将 draft 改为 false，再运行 npm run publish -- "更新照片"。`,
);
