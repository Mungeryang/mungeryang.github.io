import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import notes from './src/plugins/remark-notes.mjs';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { siteConfig } from './src/site.config.ts';
export default defineConfig({
  site: siteConfig.url, output: 'static', trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: { processor: unified({ remarkPlugins: [notes, remarkMath], rehypePlugins: [[rehypeKatex, { strict: false, throwOnError: false }]] }), shikiConfig: { theme: 'github-light' } },
});
