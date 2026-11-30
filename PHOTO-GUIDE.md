# 照片墙操作

照片墙 `/picture/` 读取 `src/content/photos/*.yaml`，每张照片一个文件。

## 新增照片

1. 将照片放入 `public/img/life/`，例如 `public/img/life/my-photo.jpg`。
2. 运行：

```sh
npm run new:photo -- "/img/life/my-photo.jpg" "旅途中的风景"
```

3. 编辑终端显示的 YAML 文件，改好日期、故事，将 `draft` 改成 `false`：

```yaml
src: /img/life/my-photo.jpg
title: 旅途中的风景
date: "2026-11-30"
story: 记录当时发生的事情，支持 **Markdown**。
draft: false
order: 0
```

链接中省略 `public`，保留开头的 `/`，文件名及后缀大小写与实际文件一致。`src` 也可以填写自己的 HTTPS 图床链接。

添加多张照片就多次运行新建命令，每次生成独立文件；也可以复制已有 YAML 修改。`src` 不应重复。调整 `order` 排序，数字越小越靠前；新建命令默认放在前面。

## 可选字段

- `alt`：照片描述，默认使用标题。
- `width`、`height`、`color`：外链照片的尺寸和 `#RRGGBB` 主色。本地图片自动读取。
- `draft: true`：不在网页展示。源码仍可能提交到公开仓库。

## 预览与发布

```sh
npm run dev
npm run publish -- "更新照片"
```

发布命令自动提交 YAML 和已展示照片所引用的本地图片，不会扫描整个图片目录。新本地照片会上传到 GitHub，远程构建才能取得它。使用图床时只提交照片清单。

旧的 `src/data/photos.json` 已转换成这些 YAML 条目，原始清单归档在 `docs/migrations/hexo/`；以后不要再编辑旧 JSON。

更多说明见 [写作指南](docs/writing.md)。
