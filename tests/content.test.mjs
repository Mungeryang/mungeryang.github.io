import { test } from 'node:test';
import assert from 'node:assert/strict';
import { contentId, contentDate, permalinkPath, titleSlug } from '../src/lib/content-utils.mjs';

test('folder and file entries keep stable IDs', () => {
  assert.equal(contentId('旧文章/index.md'), '旧文章');
  assert.equal(contentId('series/topic/index.mdx'), 'series/topic');
  assert.equal(contentId('2026-11-30-状态.md'), '2026-11-30-状态');
});
test('date parsing is explicit about timezone and rejects malformed values', () => {
  assert.equal(contentDate('2026-11-30 23:59:59'), '2026-11-30T23:59:59+08:00');
  assert.equal(contentDate('2026-11-30'), '2026-11-30T00:00:00+08:00');
  assert.equal(contentDate('2026-11-30T23:30:00Z'), '2026-11-30T23:30:00Z');
  assert.equal(contentDate(new Date('2026-11-30T23:30:00Z')), '2026-12-01T07:30:00+08:00');
  assert.throws(() => contentDate('yesterday'));
  assert.throws(() => contentDate('2026-02-30'));
});
test('permalinks preserve old URLs and reject external or ambiguous paths', () => {
  assert.equal(permalinkPath('/2024/12/31/2024年度总结/'), '2024/12/31/2024年度总结');
  assert.equal(permalinkPath('/blog/%E4%B8%AD%E6%96%87/'), 'blog/中文');
  for (const path of [
    'https://example.com/',
    '//example.com/',
    '/../secret/',
    '/%2e%2e/secret/',
    '/blog/%2f..%2fsecret/',
    '/blog/post?draft=1',
  ])
    assert.throws(() => permalinkPath(path));
});
test('titles cannot escape article directories', () => {
  assert.equal(titleSlug('我的新文章'), '我的新文章');
  assert.equal(titleSlug('hello / world?'), 'hello-world');
  assert.throws(() => titleSlug('../'));
});
