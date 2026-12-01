import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicationImagePaths, frontmatter, fillTemplate } from '../scripts/lib/writing.mjs';

test('publishing selects public and article-relative images but excludes drafts', () => {
  const result = publicationImagePaths(
    [
      { src: '/img/life/selected.jpg' },
      { src: '/img/life/private.jpg', draft: true },
      { src: 'https://example.com/remote.jpg' },
    ],
    [
      {
        file: 'src/content/blog/example/index.md',
        body: '---\ncover: ./cover.webp\n---\n![图](./figure.png)\n![重复](./figure.png)\n<img src="/img/shared.jpg">',
      },
      {
        file: 'src/content/status/draft.md',
        body: '---\ndraft: true\ncover: /img/private.png\n---\n![草稿](/img/private2.png)',
      },
    ],
  );
  assert.deepEqual(result, [
    'public/img/life/selected.jpg',
    'src/content/blog/example/cover.webp',
    'src/content/blog/example/figure.png',
    'public/img/shared.jpg',
  ]);
});
test('publishing includes explicitly referenced Astro assets in status bodies and covers', () => {
  assert.deepEqual(
    publicationImagePaths(
      [],
      [
        {
          file: 'src/content/status/2026-12-01-example.md',
          body: '---\ncover: ../../assets/status/aaai27.jpg\n---\n![AAAI 2027](../../assets/status/aaai27.jpg)',
        },
        {
          file: 'src/content/status/draft.md',
          body: '---\ndraft: true\ncover: ../../assets/status/private.jpg\n---\n',
        },
      ],
    ),
    ['src/assets/status/aaai27.jpg'],
  );
  assert.throws(() =>
    publicationImagePaths(
      [],
      [{ file: 'src/content/status/example.md', body: '![图](../../private/secret.jpg)' }],
    ),
  );
});
test('publishing handles encoded paths and rejects directory escapes', () => {
  assert.deepEqual(
    publicationImagePaths(
      [],
      [{ file: 'src/content/blog/example/index.md', body: '![图](figure.png)' }],
    ),
    ['src/content/blog/example/figure.png'],
  );
  assert.deepEqual(
    publicationImagePaths(
      [],
      [{ file: 'src/content/blog/example/index.md', body: '![图](<./a%20b.png>)' }],
    ),
    ['src/content/blog/example/a b.png'],
  );
  assert.throws(() => publicationImagePaths([{ src: '/img/../../secret.png' }]));
  assert.throws(() =>
    publicationImagePaths(
      [],
      [{ file: 'src/content/blog/example/index.md', body: '![图](../../../../private.png)' }],
    ),
  );
});
test('frontmatter and templates retain Markdown bodies and escaped titles', () => {
  const source = fillTemplate('---\ntitle: {{TITLE_JSON}}\ndate: {{DATE_JSON}}\n---\n\n正文', {
    TITLE_JSON: JSON.stringify('标题: "引用"'),
    DATE_JSON: JSON.stringify('2026-11-30'),
  });
  assert.equal(frontmatter(source).data.title, '标题: "引用"');
  assert.equal(frontmatter(source).body, '\n正文');
  assert.throws(() => fillTemplate('{{MISSING}}', {}));
});
