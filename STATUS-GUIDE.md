# 状态栏使用说明

页面地址：`https://www.mungeryang.top/status/`，顶部导航中的“状态”进入。

## 新增状态

在博客根目录运行：

```sh
npm run new:status -- "今天的小想法"
```

在 `source/status/` 生成 Markdown 文件，用 Typora 或 VS Code 编辑：

```markdown
---
title: 今天的小想法
date: "2026-11-30 18:30:00"
tags: [生活, 科研]
draft: false
---

写下一点此时此刻。

支持 **加粗**、列表、引用和 Markdown 图片。
```

`title` 可以省略，只显示正文。日期请保留引号；未写时区按北京时间理解。
`draft: true` 为草稿，不在网页显示；写完改为 `false` 即可展示。
草稿文件仍可能随 Git 提交进入源码仓库，不要在草稿中保存隐私内容。

页面自动按日期倒序、按月份分组。初始的一条状态使用了你博客已有的座右铭，可直接编辑或删除 `2026-11-30-slow-is-fast.md`。

## 添加图片

正文可插入：

```markdown
![旅行中的风景](/img/life/yanji1.jpg)
```

或在开头的信息区加入配图字段，会以照片样式显示：

```yaml
cover: /img/life/yanji1.jpg
coverAlt: 旅行中的风景
```

`/img/life/yanji1.jpg` 对应本地 `public/img/life/yanji1.jpg`。也支持自己的 HTTPS 图床地址。

## 预览与发布

```sh
npm run dev
```

打开终端显示网址的 `/status/`。保存 Markdown 后，页面会更新。

发布：

```sh
npm run publish -- "更新状态"
```

发布脚本已包含状态文件，自动提交本次修改的非草稿状态所引用的本地图片，不会扫描整个图片目录。新增本地配图会上传到 GitHub；不想上传图片文件，可先将图片上传图床再引用 HTTPS 地址。

修改旧状态：编辑对应文件，然后执行同一条发布命令。
删除状态：删除对应文件，然后发布。尽量保持现有文件名，避免改变分享链接。

## 页面交互

- 顶部摘录显示最新状态，多条时可点击“换一条”。
- “去看看”跳到对应时间线位置。
- 长内容自动折叠，可展开/收起。
- `f` 向上一条、`g` 向下一条；输入文字和查看大图时不触发。
- 每条“打开”进入独立页面，可复制地址分享。
- 独立页面有返回时间线、更新/更早一条导航。

布局样式位于 `src/styles/status.css`，列表页面位于 `src/pages/status/index.astro`。
