import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const title = process.argv.slice(2).join(' ').trim();
if (!title || /[\x00-\x1f/\\]/.test(title) || title === '.' || title === '..') {
  console.error('用法：npm run new:status -- "状态标题"（标题不能包含斜杠）'); process.exit(1);
}
const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
const name = `${date.slice(0, 10)}-${title}.md`;
await mkdir('source/status', { recursive: true });
const path = resolve('source/status', name);
await writeFile(path, `---\ntitle: ${JSON.stringify(title)}\ndate: ${JSON.stringify(date)}\ntags: []\ndraft: true\n# 可选配图：取消下一行的注释，并填写图片路径。\n# cover: /img/life/your-photo.jpg\n# coverAlt: 照片描述\n---\n\n写下一点此时此刻。\n`, { flag: 'wx' });
console.log(`已创建：${path}\n写完后将 draft 改为 false，再运行 npm run publish -- "更新状态"。`);
