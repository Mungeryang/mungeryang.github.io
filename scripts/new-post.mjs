import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { titleSlug } from '../src/lib/content-utils.mjs';
import { chinaTimestamp, fillTemplate } from './lib/writing.mjs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('用法：npm run new -- "文章标题"');
  process.exit(1);
}
const directory = resolve('src/content/blog', titleSlug(title));
await mkdir(directory, { recursive: true });
const source = fillTemplate(await readFile('templates/post.md', 'utf8'), {
  TITLE_JSON: JSON.stringify(title),
  DATE_JSON: JSON.stringify(chinaTimestamp()),
});
await writeFile(resolve(directory, 'index.md'), source, { flag: 'wx' });
console.log(
  `已创建：${directory}/index.md\n配图可放同目录。写完将 draft 改为 false，再运行 npm run publish。`,
);
