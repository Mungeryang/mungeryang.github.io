---
title: 欢迎使用这个 Astro 博客模板
date: "2026-01-01 12:00:00"
description: 从本地 Markdown 到一个完整的个人网站。
tags: [Astro, 写作]
categories: [开始使用]
draft: false
---

这是模板的示例文章，可以自由编辑或删除。文章目录里的 `index.md` 就是正文。

## 文章与配图放在一起

下方图片和这篇文章保存在同一个目录，通过相对路径引用：

![Markdown 经过 Astro 构建为网页](./diagram.svg)

## 写下一篇文章

```sh
npm run new -- "我的第一篇文章"
```

> [!TIP]
> 把生成文件中的 `draft` 改为 `false`，再运行发布命令。

## 写一点公式

$$E = mc^2$$

所有站点信息、导航和首页文案都可以在 `src/site.config.ts` 修改。
