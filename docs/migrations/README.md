# 迁移记录

当前项目已使用标准 Astro 内容目录，日常构建和页面运行不依赖本目录。

- `hexo/legacy-manifest.json`：最初 Hexo 迁移时保存的 110 篇文章路径、266 个历史网页路径和原文件校验和；仅作历史记录。
- `hexo/photo-wall.md`：原照片墙 Markdown 归档。
- `hexo/photo-list*.json`：转换为 YAML 前的照片清单。
- `astro-template.json`：本次目录调整映射、正文校验和以及重构前的网页路径。

旧文章已将原网址写入各自的 `permalink` 字段，不再在运行时查询历史清单。所有旧正文保留；仅将原先 `./img/`、`../img/` 的公共资源引用修正为 `/img/`，便于文章配图使用真正的同目录相对路径。

运行 `npm run build` 后，可额外执行 `npm run verify:legacy` 确认 266 个 Hexo 页面路径仍然存在。此命令不参与模板的日常构建，导出的 starter 也不包含这些个人迁移记录。

本次重构前完整内容备份位于本机博客的相邻目录 `myblog-before-astro-template-20261130`；更早 Hexo 备份仍保留。Git 历史也保留重构前的版本。
