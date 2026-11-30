import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const taxonomy = z.union([z.string(), z.array(z.union([z.string(), z.array(z.string())]))]).nullish().transform(value => value ? [...new Set([value].flat(2))] as string[] : []);
const date = z.union([z.date(), z.string()]).transform(value => value instanceof Date ? value.toISOString() : value);
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './source/_posts', generateId: ({ entry, data }) => {
    // Hexo inferred this one post's date from its filesystem metadata.
    if (entry === 'hello-world.md' && !data.date) data.date = '2024-08-05 00:00:00';
    return entry.replace(/\.md$/, '');
  } }),
  schema: z.object({ title: z.string(), date, updated: date.optional(), tags: taxonomy, categories: taxonomy, index_img: z.string().nullish(), description: z.string().optional(), draft: z.boolean().default(false), sticky: z.number().default(0), comments: z.boolean().default(true) }),
});
const pages = defineCollection({
  loader: glob({ pattern: '{about,picture,self}/index.md', base: './source', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({ title: z.string() }),
});
const statuses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './source/status', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string().optional(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})?)?$/, '日期请加引号，格式为 YYYY-MM-DD HH:mm:ss')
      .refine(value => !Number.isNaN(new Date(value.length === 10 ? `${value}T00:00:00+08:00` : value.replace(' ', 'T') + (/(Z|[+-]\d{2}:\d{2})$/.test(value) ? '' : '+08:00')).valueOf()), '状态日期无效'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: z.string().refine(value => value.startsWith('/img/') || value.startsWith('https://'), '配图请使用 /img/ 路径或 HTTPS 链接').optional(),
    coverAlt: z.string().optional(),
  }),
});
export const collections = { posts, pages, statuses };
