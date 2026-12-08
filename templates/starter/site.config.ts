/** Replace these settings to make this starter your own. */
type Experience = {
  name: string;
  detail: string;
  period: string;
  href?: string;
  emblem?: string;
};

export const siteConfig = {
  url: 'https://example.com',
  title: '我的博客',
  titleSuffix: '记录与思考',
  description: '一个使用 Astro 构建的个人博客，记录文字、状态与照片。',
  rssDescription: '我的文字与生活记录',
  language: 'zh-CN',
  launchedAt: '2026-01-01T00:00:00+08:00',
  author: {
    name: 'Your Name',
    displayName: '你的名字',
    fullName: 'Your Name · 你的名字',
    nickname: 'Writer',
    github: 'https://github.com/',
    avatar: '/img/template/avatar.svg',
  },
  brand: { mark: 'm.', first: 'MY', last: 'BLOG' },
  tagline: '认真生活，慢慢记录。',
  slogan: '把想法写下来。',
  resume: '/downloads/resume.txt',
  favicon: '/img/template/avatar.svg',
  defaultImage: '/img/template/cover.svg',
  navigation: [
    { href: '/', label: '首页' },
    { href: '/blog/', label: '文章' },
    { href: '/archives/', label: '归档' },
    { href: '/picture/', label: '照片' },
    { href: '/status/', label: '状态' },
    { href: '/about/', label: '关于' },
    { href: '/links/', label: '友链' },
  ],
  home: {
    tagline: '认真生活，慢慢记录。',
    location: '',
    huggingFace: '',
    email: '',
    introduction: '在这里记录想法与日常，分享技术学习和生活见闻。',
    work: [] as Experience[],
    education: [] as Experience[],
  },
  status: { heading: 'Live', imageAlt: '记录此时此刻的笔记', description: '生活里的片刻想法。' },
  footer: { startYear: 2026, icp: '' },
  comments: { enabled: false, serverURL: '' },
};
