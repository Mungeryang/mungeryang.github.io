/** Edit this file to customize the site; content lives in src/content/. */
export const siteConfig = {
  url: 'https://www.mungeryang.top',
  title: 'munger写字的地方',
  titleSuffix: 'slow is fast',
  description: '杨桂淼的个人博客。记录科研探索、技术学习和个人成长。slow is fast，长命功夫长命做。',
  rssDescription: 'slow is fast · 技术探索、科研心路与生活记录',
  language: 'zh-CN',
  author: {
    name: 'Munger Yang',
    displayName: '杨桂淼',
    fullName: 'Guimiao Yang · 杨桂淼',
    nickname: 'Munger',
    github: 'https://github.com/Mungeryang',
    avatar: '/img/bg/person1.png',
  },
  brand: { mark: 'm.', first: 'MUNGER', last: 'YANG' },
  tagline: 'slow is fast · 健健康康，内心阳光',
  slogan: '长命功夫长命做。',
  resume: '/img/jianli/miao.pdf',
  favicon: '/img/ucas.webp',
  defaultImage: '/img/bg/background4.png',
  navigation: [
    { href: '/blog/', label: '文章' },
    { href: '/archives/', label: '归档' },
    { href: '/picture/', label: '照片' },
    { href: '/status/', label: '状态' },
    { href: '/about/', label: '关于' },
    { href: '/links/', label: '友链' },
  ],
  home: {
    tagline: 'Slow is Fast！',
    location: 'Beijing',
    huggingFace: 'https://huggingface.co/goodman2001',
    email: 'yangguimiao@iie.ac.cn',
    introduction:
      '见字如面，我是杨桂淼，中国科学院大学硕士研究生。我关注多模态检索、视觉问答和向量存储，在这里记录科研、技术学习和日常生活。',
    education: [
      {
        name: '中国科学院大学 · 中国科学院信息工程研究所',
        detail: '网络空间安全 · 学术型硕士',
        period: '2024.09 — 至今',
      },
      {
        name: '河北大学',
        detail: '信息管理与信息系统 · 管理学学士',
        period: '2020.09 — 2024.07',
      },
    ],
  },
  status: {
    heading: 'Live',
    imageAlt: "《风骚律师》中的索尔：It's all good, man.",
    description: '生活里的片刻想法，科研路上的零碎记录。长命功夫长命做。',
  },
  footer: { startYear: 2023, icp: '京ICP备2024090304号' },
  comments: { enabled: true, serverURL: 'https://comment.mungeryang.top/' },
};
