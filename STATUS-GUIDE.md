# 状态栏操作

状态页地址 `/status/`。内容保存在 `src/content/status/`。

## 新增状态

```sh
npm run new:status -- "今天的小想法"
```

编辑生成的 Markdown：

```markdown
---
title: 今天的小想法
date: "2026-11-30 18:30:00"
tags: [生活, 科研]
draft: false
---

这里是状态正文。
```

`title` 可省略，日期必填并建议加引号；未写时区按北京时间解释。写完把 `draft: true` 改成 `false` 后发布。草稿只控制网页显示，不能用来保存不希望进入公开仓库的内容。

## 配图

正文：`![照片说明](./photo.jpg)`，图片和 Markdown 放在同一目录。

如果图片保存在 `src/assets/status/`，也可以保留该位置。在
`src/content/status/` 中的状态 Markdown 里使用：

```markdown
![AAAI 2027](../../assets/status/aaai27.jpg)
```

`../../` 从状态文件所在目录回到 `src/`，再进入 `assets/status/`。
不填写 `/Users/...` 的电脑绝对路径，也不要写成网页根路径 `/src/assets/...`。
发布命令会自动提交被非草稿状态实际引用的图片，不会添加整个 `src/assets/` 文件夹。

也可以在信息区加入：

```yaml
cover: ./photo.jpg
coverAlt: 照片说明
```

同样可以写 `cover: ../../assets/status/aaai27.jpg`，将该图片作为状态配图。

支持已有本地路径 `/img/life/photo.jpg` 或 HTTPS 图床链接。本地路径对应 `public/img/life/photo.jpg`。

## 预览和发布

```sh
npm run dev
npm run publish -- "更新状态"
```

修改旧状态，直接编辑对应 Markdown 再发布。删除状态，删除对应 Markdown 再发布。保持文件名稳定可保留分享链接。

## 交互

- 顶部显示一条状态摘要，多条时可换一条。
- “去看看”跳到对应月份时间线位置。
- 长内容自动折叠，点击展开或收起。
- `f` 上一条、`g` 下一条；输入内容和查看大图时不触发。
- “打开”进入可分享的独立页面。

布局和外观分别在 `src/pages/status/`、`src/styles/status.css`，英文标题在 `src/site.config.ts`。
