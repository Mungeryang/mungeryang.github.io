import { z } from 'astro/zod';
import { contentDate, permalinkPath } from '../lib/content-utils.mjs';

export const dateSchema = z.union([z.string(), z.date()]).transform((value, context) => {
  try {
    return contentDate(value);
  } catch (error) {
    context.addIssue({ code: 'custom', message: String(error) });
    return z.NEVER;
  }
});
export const taxonomySchema = z
  .union([z.string(), z.array(z.union([z.string(), z.array(z.string())]))])
  .nullish()
  .transform((value) => (value ? ([...new Set([value].flat(2))] as string[]) : []));
export const permalinkSchema = z.string().refine((value) => {
  try {
    permalinkPath(value);
    return true;
  } catch {
    return false;
  }
}, 'permalink 必须是 / 开头的站内路径，不能包含查询参数或目录跳转');
export const photoSchema = z.object({
  src: z
    .string()
    .refine(
      (value) => value.startsWith('/img/') || value.startsWith('https://'),
      'src 必须是 /img/ 路径或 HTTPS 图片链接',
    ),
  title: z.string().min(1),
  date: dateSchema.transform((value) => value.slice(0, 10)).optional(),
  alt: z.string().optional(),
  story: z.string().optional(),
  draft: z.boolean().default(false),
  order: z.number().default(0),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  color: z
    .string()
    .regex(/^#[\da-fA-F]{6}$/)
    .optional(),
});
