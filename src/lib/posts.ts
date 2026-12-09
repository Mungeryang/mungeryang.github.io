import { getCollection, type CollectionEntry } from 'astro:content';
import { isArticleTopicPath } from './article-topics';
import { permalinkPath } from './content-utils.mjs';
export type Post = CollectionEntry<'posts'>;
export const postPath = (post: Post) =>
  post.data.permalink ? permalinkPath(post.data.permalink) : `blog/${post.id}`;
export const postUrl = (post: Post) =>
  `/${postPath(post).split('/').map(encodeURIComponent).join('/')}/`;
export const dateLabel = (post: Post) => post.data.date.slice(0, 10);
export const postsPerPage = 10;
export async function allPosts() {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => new Date(b.data.date).valueOf() - new Date(a.data.date).valueOf(),
  );
  const paths = new Set<string>();
  for (const post of posts) {
    const path = postPath(post);
    if (
      path === 'blog' ||
      isArticleTopicPath(path) ||
      /^(?:about|self|picture|status|archives|categories|tags|page|search|_astro)(?:\/|$)/.test(
        path,
      )
    ) {
      throw new Error(`Article permalink conflicts with a site page: /${path}/`);
    }
    if (paths.has(path)) throw new Error(`Duplicate article URL: /${path}/`);
    paths.add(path);
  }
  return posts;
}
export async function postsForListing() {
  return (await allPosts()).sort((a, b) => b.data.sticky - a.data.sticky);
}
export function excerpt(post: Post, length = 115) {
  return (post.data.description || post.body || '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/\{%[\s\S]*?%\}/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#*`>$~\[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, length);
}
export function taxonomyUrl(kind: 'tags' | 'categories', name: string) {
  return `/${kind}/${encodeURIComponent(name.replaceAll(' ', '-'))}/`;
}
