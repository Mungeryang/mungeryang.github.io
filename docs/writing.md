# 写作与内容映射

项目中的文章和图片会进入公开 GitHub 仓库。草稿控制网页是否展示，不提供源码保密。

## 文章

```sh
npm run new -- "我的第一篇文章"
```

生成 `src/content/blog/我的第一篇文章/index.md`。一个目录就是一篇文章，正文及配图可以一起管理：

```text
src/content/blog/我的第一篇文章/
├── index.md
└── figure.png
```

```markdown
---
title: 我的第一篇文章
date: "2026-11-30 18:00:00"
description: 一句话摘要
tags: [技术]
categories: [笔记]
draft: false
---

这里是正文。

![配图说明](./figure.png)

> [!TIP]
> 支持 Markdown 提示框、代码块、表格、脚注和数学公式。
```

网址默认是 `/blog/我的第一篇文章/`，文件夹中的 `index` 不会出现在网址中。需要自定义地址时添加 `permalink: /your-path/`。原博客的文章已设置固定 `permalink`，修改日期和标题不会改变它；不要随意删除或修改该字段。

日期使用带引号的字符串，没有时区时按北京时间解释。支持 `updated`、`sticky`（置顶优先级数字）、`comments`。`draft: true` 隐藏网页中的文章，`false` 或省略则展示。也支持 `.mdx`，可按 Astro MDX 写法导入组件。

新图片推荐与文章同目录，也可以继续引用 `public/img/`：

```markdown
![已有照片](/img/life/yanji1.jpg)
```

也支持引用 `src/assets/` 中的图片：状态文件 `src/content/status/日期-标题.md`
引用 `src/assets/status/aaai27.jpg` 时写
`![AAAI 2027](../../assets/status/aaai27.jpg)`。文章在更深一层的
`src/content/blog/文章目录/index.md` 时，写
`![AAAI 2027](../../../assets/status/aaai27.jpg)`。
`npm run publish` 会选择实际引用的资源，不会扫描整个图片目录。

同目录图片由 Astro 处理，构建后地址可能变成 `/_astro/...`。正文里的本地下载文件、PDF 建议放在 `public/downloads/`，引用 `/downloads/文件名.pdf`。

## 状态

```sh
npm run new:status -- "此刻的想法"
```

编辑 `src/content/status/日期-标题.md`。标题可省略，日期必填。使用正文图片或 `cover: ./photo.jpg`、`cover: /img/life/photo.jpg` 添加配图。详细操作见 [状态指南](../STATUS-GUIDE.md)。

## 照片

```sh
npm run new:photo -- "/img/life/photo.jpg" "旅途片刻"
```

每张照片在 `src/content/photos/` 有一个 YAML 文件：

```yaml
src: /img/life/photo.jpg
title: 旅途片刻
date: "2026-11-30"
story: 给照片写一点故事。
draft: false
order: 0
```

`src` 对应 `public/img/life/photo.jpg`；也可以使用 HTTPS 图床链接。`order` 越小越靠前，新建命令自动放在前面。详细操作见 [照片指南](../PHOTO-GUIDE.md)。

## 预览与发布

```sh
npm run dev
npm run publish -- "更新内容"
```

发布时会提交 `src/content/` 中变化的 Markdown / MDX / YAML，以及非草稿内容引用的图片。图片可以在 `public/img/` 或文章的同级目录，其他图片不会被整目录加入。

如需添加自己编写的 MDX 组件、布局或配置，使用 Git 手动提交这些代码文件。发布前可用 `git diff --cached --stat` 检查已经暂存的内容。
