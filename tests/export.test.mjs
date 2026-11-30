import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, access, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { exportTemplate } from '../scripts/export-template.mjs';

test('starter export contains examples and code, without personal content or migration dependencies', async () => {
  const temporary = await mkdtemp(join(tmpdir(), 'astro-starter-test-'));
  const out = join(temporary, 'starter');
  try {
    await exportTemplate(out);
    assert.deepEqual((await readdir(join(out, 'src/content/blog'))).sort(), [
      'mdx-example',
      'welcome',
    ]);
    await access(join(out, 'src/content/blog/welcome/diagram.svg'));
    await access(join(out, 'src/assets/status/live-logo.webp'));
    await assert.rejects(access(join(out, 'docs/migrations')));
    await assert.rejects(access(join(out, 'public/img/life')));
    await assert.rejects(access(join(out, 'source')));
    const pkg = JSON.parse(await readFile(join(out, 'package.json'), 'utf8'));
    assert(!pkg.scripts['verify:legacy']);
    assert.equal(pkg.name, 'astro-munger-starter');
    const config = await readFile(join(out, 'src/site.config.ts'), 'utf8');
    assert(!config.includes('mungeryang.top'));
    assert(config.includes('enabled: false'));
    await assert.rejects(exportTemplate(out), /已存在/);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});
