import type { Post } from './posts';

export const articleTopics = [
  { slug: 'research', label: '研究', title: 'Research & Technology' },
  { slug: 'learning', label: '学习' },
  { slug: 'thoughts', label: '思想' },
  { slug: 'summaries', label: '总结' },
  { slug: 'life', label: '生活' },
] as const;

export type ArticleTopic = (typeof articleTopics)[number];

const topicPath = '/blog/topics/';

export function articleTopicUrl(topic: ArticleTopic, page = 1) {
  const base = topicPath + topic.slug + '/';
  return page === 1 ? base : base + 'page/' + page + '/';
}

export function isArticleTopicPath(path: string) {
  const prefix = topicPath.slice(1);
  return path === prefix.slice(0, -1) || path.startsWith(prefix);
}

export function articleTopicSlug({
  categories,
  tags,
  topic,
}: Post['data']): Exclude<ArticleTopic['slug'], 'learning'> {
  if (topic) return topic;

  const explicitTopic = articleTopics.find(({ label }) => categories.includes(label));
  if (explicitTopic) return explicitTopic.slug === 'learning' ? 'research' : explicitTopic.slug;

  if (categories.includes('月度总结') || categories.includes('年度总结')) return 'summaries';
  if (categories.includes('论文研读')) return 'research';
  if (
    categories.includes('生活体验') ||
    tags.some((tag) => ['生活随笔', '家族史', '我们'].includes(tag))
  ) {
    return 'life';
  }
  if (categories.some((category) => ['动机', '力祥哲学', '读书笔记'].includes(category))) {
    return 'thoughts';
  }
  return 'research';
}
