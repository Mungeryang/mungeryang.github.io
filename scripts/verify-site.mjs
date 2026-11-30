import { access, readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
const errors = new Set();
let pages = 0;
const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};
async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    // The standalone legacy PDF viewer is an unmodified third-party static application.
    if (entry.isDirectory()) {
      if (path !== join('dist', 'myjs')) await visit(path);
      continue;
    }
    if (!entry.name.endsWith('.html')) continue;
    pages++;
    const html = await readFile(path, 'utf8');
    if (/\{%\s*(note|endnote)\b/.test(html)) errors.add(`Unrendered note tag: ${path}`);
    const base = new URL(relative('dist', path), 'https://local.test/');
    for (const match of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
      const value = match[1].replaceAll('&amp;', '&');
      if (!value || value.startsWith('#')) continue;
      let url;
      try {
        url = new URL(value, base);
      } catch {
        errors.add(`Invalid URL in ${path}: ${value}`);
        continue;
      }
      if (url.origin !== base.origin) continue;
      let target;
      try {
        target = join('dist', decodeURIComponent(url.pathname));
      } catch {
        errors.add(`Invalid encoded URL in ${path}: ${value}`);
        continue;
      }
      if (!(await exists(target)) && !(await exists(join(target, 'index.html'))))
        errors.add(`Missing local resource in ${path}: ${value}`);
    }
  }
}
await visit('dist');
if (errors.size) {
  console.error([...errors].join('\n'));
  process.exit(1);
}
console.log(
  `Verified ${pages} HTML pages: local links and assets exist; Markdown notes rendered correctly.`,
);
