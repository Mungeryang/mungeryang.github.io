import { cp, mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

/** Export code and examples using an allowlist; never copy personal content. */
export async function exportTemplate(destination, root = process.cwd()) {
  const out = resolve(destination);
  if (out === root || root.startsWith(out + '/'))
    throw new Error('导出目录不能覆盖项目或它的父目录。');
  try {
    await access(out);
    throw new Error('导出目录已存在，请选择新的目录。');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  await mkdir(out, { recursive: true });
  const copy = (from, to = from, options = {}) =>
    cp(join(root, from), join(out, to), { recursive: true, ...options });
  const write = async (name, source) => {
    const path = join(out, name);
    await mkdir(resolve(path, '..'), { recursive: true });
    await writeFile(path, source);
  };
  await copy('src', 'src', {
    filter: (path) =>
      !['src/content', 'src/assets'].some((prefix) => {
        const file = relative(root, path);
        return file === prefix || file.startsWith(prefix + '/');
      }),
  });
  for (const name of ['scripts', 'tests', 'templates', 'licenses', '.github']) await copy(name);
  for (const name of [
    'astro.config.mjs',
    'tsconfig.json',
    'vercel.json',
    '.gitignore',
    '.nvmrc',
    '.prettierrc.json',
    '.prettierignore',
    'LICENSE',
    'THIRD_PARTY_NOTICES.md',
    'STATUS-GUIDE.md',
    'PHOTO-GUIDE.md',
  ])
    await copy(name);
  for (const name of ['writing.md', 'customization.md', 'deployment.md'])
    await copy('docs/' + name);
  await copy('templates/starter/site.config.ts', 'src/site.config.ts');
  await copy('templates/starter/welcome.md', 'src/content/blog/welcome/index.md');
  await copy('templates/starter/example.mdx', 'src/content/blog/mdx-example/index.mdx');
  await copy('templates/starter/diagram.svg', 'src/content/blog/welcome/diagram.svg');
  for (const name of ['avatar', 'cover'])
    await copy(`templates/starter/${name}.svg`, `public/img/template/${name}.svg`);
  await copy('templates/starter/cover.svg', 'public/img/template/photo.svg');
  const statusLogo = await sharp(await readFile(join(root, 'templates/starter/status.svg')))
    .webp()
    .toBuffer();
  await write('src/assets/status/live-logo.webp', statusLogo);
  await write(
    'src/content/status/2026-01-01-hello.md',
    '---\ntitle: 第一条状态\ndate: "2026-01-01 12:00:00"\ntags: [生活]\ndraft: false\n---\n\n你好，世界。从今天开始记录。\n',
  );
  await write(
    'src/content/photos/example.yaml',
    'src: /img/template/photo.svg\ntitle: 示例风景\ndate: "2026-01-01"\nstory: 换成自己的照片和故事。\ndraft: false\norder: 0\n',
  );
  await write(
    'src/content/pages/about.md',
    '---\ntitle: 关于我\n---\n\n你好，这里是我的个人博客。请在这里介绍自己。\n',
  );
  await write(
    'src/content/pages/self.md',
    '---\ntitle: 简历\n---\n\n在这里介绍你的经历，或在站点配置中设置简历文件地址。\n',
  );
  await write(
    'public/downloads/resume.txt',
    'Replace this file with your resume and update src/site.config.ts.\n',
  );
  await write(
    'src/data/friends.ts',
    'export const friends: { title: string; intro: string; link: string; avatar: string }[] = [];\n',
  );
  const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
  pkg.name = 'astro-munger-starter';
  delete pkg.scripts['verify:legacy'];
  await write('package.json', JSON.stringify(pkg, null, 2) + '\n');
  const lock = JSON.parse(await readFile(join(root, 'package-lock.json'), 'utf8'));
  lock.name = pkg.name;
  lock.version = pkg.version;
  lock.packages[''].name = pkg.name;
  lock.packages[''].version = pkg.version;
  await write('package-lock.json', JSON.stringify(lock, null, 2) + '\n');
  await write(
    'README.md',
    '# Astro Munger Starter\n\n一个完整的 Astro 博客模板，包含 Markdown / MDX 文章、照片墙、状态时间线、全文搜索、RSS、数学公式和自动部署。\n\n```sh\nnpm ci\nnpm run dev\n```\n\n先修改 `src/site.config.ts` 的网址、作者和导航，再编辑 `src/content/` 的示例内容。\n\n```sh\nnpm run new -- "文章标题"\nnpm run new:status -- "状态标题"\nnpm run new:photo -- "/img/life/photo.jpg" "照片标题"\nnpm run publish -- "更新内容"\n```\n\n- [写作指南](docs/writing.md)\n- [主题配置](docs/customization.md)\n- [部署说明](docs/deployment.md)\n\n模板代码采用 Apache-2.0。文章与图片的授权由各自作者决定。\n',
  );
  // Historical migration checks belong to the personal site, not the starter.
  const { unlink } = await import('node:fs/promises');
  try {
    await unlink(join(out, 'scripts/verify-legacy.mjs'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  console.log(`模板已导出：${out}\n只包含代码、示例文章及示例图片。`);
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await exportTemplate(process.argv[2] || 'output/astro-starter');
}
