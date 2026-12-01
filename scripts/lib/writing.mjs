import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, dirname, relative, sep, extname } from 'node:path';
import { parse } from 'yaml';

export const contentDirectory = 'src/content';
export const within = (file, directory) => file === directory || file.startsWith(directory + sep);

export function frontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  return match
    ? { data: parse(match[1]) || {}, body: source.slice(match[0].length) }
    : { data: {}, body: source };
}

export function photoEntries(root = process.cwd()) {
  const directory = resolve(root, contentDirectory, 'photos');
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { recursive: true })
    .filter((file) => /\.ya?ml$/i.test(file))
    .map((file) => parse(readFileSync(resolve(directory, file), 'utf8')));
}

/** Select referenced assets only; never add an entire media directory. */
export function publicationImagePaths(photos, markdown = [], root = process.cwd()) {
  const paths = new Set();
  const include = (reference, sourceFile) => {
    if (typeof reference !== 'string') return;
    const src = reference.trim();
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(src)) return;
    let path = decodeURIComponent(src.split(/[?#]/)[0]);
    let file;
    if (path.startsWith('/img/')) file = resolve(root, 'public', path.slice(1));
    else if (sourceFile && !path.startsWith('/')) file = resolve(root, dirname(sourceFile), path);
    else return;
    const allowed = [
      resolve(root, 'public/img'),
      resolve(root, contentDirectory),
      resolve(root, 'src/assets'),
    ];
    if (!allowed.some((directory) => within(file, directory)))
      throw new Error(`资源路径超出内容或图片目录：${reference}`);
    if (!/\.(?:avif|webp|png|jpe?g|gif|svg|bmp|pdf)$/i.test(file)) return;
    paths.add(relative(root, file).split(sep).join('/'));
  };
  for (const photo of photos) if (!photo.draft) include(photo.src);
  for (const entry of markdown) {
    const source = typeof entry === 'string' ? entry : entry.body;
    const file = typeof entry === 'string' ? undefined : entry.file;
    const { data, body } = frontmatter(source);
    if (data.draft) continue;
    for (const field of ['cover', 'index_img', 'banner_img']) include(data[field], file);
    const references = /!\[[^\]]*\]\((<[^>]+>|[^)\n]+)\)|<img\b[^>]*\bsrc=["']([^"']+)["']/g;
    for (const match of body.matchAll(references)) {
      const src = (match[1] || match[2])
        .trim()
        .replace(/\s+["'][^"']*["']$/, '')
        .replace(/^<|>$/g, '');
      include(src, file);
    }
  }
  return [...paths];
}

export function chinaTimestamp(now = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
}

export function fillTemplate(template, fields) {
  return template.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
    if (!(key in fields)) throw new Error(`Missing template field: ${key}`);
    return String(fields[key]);
  });
}
