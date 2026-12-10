import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { contentId } from './lib/content-utils.mjs';
import { dateSchema, taxonomySchema, permalinkSchema, photoSchema } from './config/content-schema';

const posts = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => contentId(entry),
  }),
  schema: z.object({
    title: z.string(),
    date: dateSchema,
    updated: dateSchema.optional(),
    description: z.string().optional(),
    tags: taxonomySchema,
    categories: taxonomySchema,
    topic: z.enum(['research', 'thoughts', 'summaries', 'life']).optional(),
    permalink: permalinkSchema.optional(),
    index_img: z.string().nullish(),
    draft: z.boolean().default(false),
    sticky: z.number().default(0),
    comments: z.boolean().default(true),
  }),
});

const pages = defineCollection({
  loader: glob({
    base: './src/content/pages',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => contentId(entry),
  }),
  schema: z.object({ title: z.string() }),
});

const statuses = defineCollection({
  loader: glob({
    base: './src/content/status',
    pattern: '**/*.{md,mdx}',
    generateId: ({ entry }) => contentId(entry),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().optional(),
      date: dateSchema,
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      cover: z
        .union([
          z.string().refine((value) => value.startsWith('/img/') || value.startsWith('https://')),
          image(),
        ])
        .optional(),
      coverAlt: z.string().optional(),
    }),
});

const photos = defineCollection({
  loader: glob({
    base: './src/content/photos',
    pattern: '**/*.{yaml,yml}',
    generateId: ({ entry }) => contentId(entry),
  }),
  schema: photoSchema,
});

export const collections = { posts, pages, statuses, photos };
