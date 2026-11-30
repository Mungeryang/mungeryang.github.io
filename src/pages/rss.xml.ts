import { siteConfig } from '../site.config';
import rss from '@astrojs/rss';
import { allPosts, postUrl, excerpt } from '../lib/posts';
import type { APIContext } from 'astro';
export async function GET(context: APIContext) {
  return rss({
    title: siteConfig.title,
    description: siteConfig.rssDescription,
    site: context.site!,
    items: (await allPosts()).map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.date),
      link: postUrl(post),
      description: excerpt(post, 200),
    })),
    customData: '<language>zh-cn</language>',
  });
}
