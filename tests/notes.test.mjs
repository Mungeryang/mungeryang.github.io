import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import notes from '../src/plugins/remark-notes.mjs';

test('native callouts and existing note blocks both render their Markdown', async () => {
  const processor = await createMarkdownProcessor({
    remarkPlugins: [notes],
    syntaxHighlight: false,
  });
  const native = (await processor.render('> [!TIP]\n> **提示内容**')).code;
  assert.match(native, /note-success/);
  assert.match(native, /<strong>提示内容<\/strong>/);
  assert(!native.includes('[!TIP]'));
  const original = (await processor.render('{% note danger %}\n\n**原来的内容**\n\n{% endnote %}'))
    .code;
  assert.match(original, /note-danger/);
  assert.match(original, /<strong>原来的内容<\/strong>/);
  assert(!original.includes('{%'));
});
