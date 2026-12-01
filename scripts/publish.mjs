import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { photoEntries, publicationImagePaths } from './lib/writing.mjs';
export { publicationImagePaths } from './lib/writing.mjs';

const git = (args) => execFileSync('git', ['--no-pager', ...args], { encoding: 'utf8' });
const run = (command, args, options = {}) =>
  execFileSync(command, command === 'git' ? ['--no-pager', ...args] : args, {
    stdio: 'inherit',
    ...options,
  });

export function publish(message) {
  if (resolve(git(['rev-parse', '--show-toplevel']).trim()) !== resolve(process.cwd())) {
    throw new Error(
      '请在博客自己的 Git 仓库根目录发布。导出的模板需先 git init 并关联自己的远程仓库。',
    );
  }
  if (git(['branch', '--show-current']).trim() !== 'main')
    throw new Error('请在 main 分支发布；其他分支可通过 Pull Request 合并。');
  console.log('\n[1/5] 检查文章、状态和照片配置…');
  run('npm', ['run', 'check']);
  console.log('\n[2/5] 构建并校验站内资源…');
  run('npm', ['run', 'build']);
  console.log('\n[3/5] 准备内容和引用的图片…');
  const changed = [
    ...new Set(
      [
        ...git(['diff', '--name-only', '-z', 'HEAD', '--', 'src/content']).split('\0'),
        ...git(['ls-files', '--others', '--exclude-standard', '-z', '--', 'src/content']).split(
          '\0',
        ),
      ].filter(Boolean),
    ),
  ];
  const contentFiles = changed.filter((file) => /\.(?:mdx?|ya?ml)$/i.test(file));
  const markdown = contentFiles
    .filter((file) => /\.mdx?$/i.test(file) && existsSync(file))
    .map((file) => ({ file, body: readFileSync(file, 'utf8') }));
  const images = publicationImagePaths(photoEntries(), markdown);
  for (const path of images) if (!existsSync(path)) throw new Error(`找不到引用的图片：${path}`);
  if (contentFiles.length || images.length)
    run('git', ['add', '--', ...new Set([...contentFiles, ...images])]);
  console.log(`已选择 ${contentFiles.length} 个内容文件和 ${images.length} 个引用的图片文件。`);
  console.log('\n[4/5] 创建 Git 提交…');
  if (git(['diff', '--cached', '--name-only']).trim()) {
    // Git must not launch less/more and wait for a key in an interactive terminal.
    run('git', ['diff', '--cached', '--stat']);
    run('git', ['commit', '-m', message || 'docs: update blog content']);
    console.log(`已创建提交：${git(['rev-parse', '--short', 'HEAD']).trim()}`);
  } else console.log('没有需要新提交的内容，将继续同步 GitHub。');
  console.log('\n[5/5] 推送 GitHub…');
  const configuredSSH = spawnSync('git', ['config', '--get', 'core.sshCommand'], {
    encoding: 'utf8',
  }).stdout?.trim();
  run('git', ['push', 'origin', 'main'], {
    timeout: 120_000,
    env: {
      ...process.env,
      GIT_TERMINAL_PROMPT: '0',
      GIT_SSH_COMMAND:
        process.env.GIT_SSH_COMMAND ||
        configuredSSH ||
        'ssh -o BatchMode=yes -o ConnectTimeout=15 -o ServerAliveInterval=15 -o ServerAliveCountMax=2',
    },
  });
  console.log('\n已推送 GitHub，自动部署完成后网站会更新。');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    publish(process.argv.slice(2).join(' '));
  } catch (error) {
    console.error(`\n发布未完成：${error.message}`);
    process.exitCode = 1;
  }
}
