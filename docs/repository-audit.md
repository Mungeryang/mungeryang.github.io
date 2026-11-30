# Astro 仓库结构核对

核对时间：2026-11-30。

## 参考仓库实际如何发布

参考：https://github.com/jerry609/jerry609.github.io 。

通过 GitHub Git Trees API 递归核对 `main`，返回未截断：

- `src/content/blog/` 中公开保存 74 篇 Markdown / MDX，部分文章采用 `文章名/index.md` 加同目录配图。
- `src/content/murmurs/` 中有状态 Markdown 和相关图片。
- `src/content/photos/` 中有 13 个照片 YAML 条目，`src/assets/photos/` 中有 13 个图片资源。
- `.gitignore` 没有整体排除文章目录，只排除了测试条目等文件。
- GitHub Actions 检出仓库后用 Astro 构建，再部署到 GitHub Pages。

可以直接查看原文的例子：
https://github.com/jerry609/jerry609.github.io/blob/main/src/content/blog/softmax-geometric-essence/index.md

因此，不能由“根目录没有看到 Markdown”推断为“Markdown 没有上传 GitHub”。

## 当前博客

- 已使用 Astro 静态构建、内容集合、页面路由、布局、组件、RSS 和自动部署，运行时不依赖 Hexo。
- 保留了 `source/_posts/` 等旧内容目录；这可以通过 Astro 的 `glob` loader 读取，但不利于将主题作为独立模板维护。
- 当前有 110 篇文章、2 条状态，343 个 `public/img/` 资源已经被 Git 跟踪。
- 文章网址仍读取 `migration/legacy-manifest.json`，构建时还要求迁移清单内的每个原文件都存在。模板的日常构建应与迁移验收分离。
- 站点名称、导航、图片、评论地址分散在页面源码中，应集中到站点配置。
- `public/` 约 505 MB，包括约 19 MB 的旧 PDF 阅读器。应先检查引用，再决定归档哪些旧资源，不能直接删除。

## 结构优化方向

1. 将主题代码、站点设置、文章内容和展示图片分别管理。
2. 把旧文章的固定链接转换成内容自身的元数据，保留所有已发布网址。
3. 新文章支持独立文件夹和相对配图，使用内容集合统一校验标题、日期、标签和草稿状态。
4. 新建文章、状态和发布脚本使用同一组路径约定，继续支持本地 Markdown 写作。
5. 模板导出使用示例内容，避免附带个人简历、照片、文章正文及迁移清单。
6. 迁移报告与历史备份保留，日常构建只检查当前内容及链接。

## 正文不进公开仓库时的部署要求

Astro 不会自动读取开发者电脑中未上传的文件。GitHub / Vercel 的远程构建必须能取得内容，或者接收在本机构建完成的网页：

| 方式 | 公开仓库存什么 | 发布时内容从哪里来 |
| --- | --- | --- |
| 与参考仓库一致 | 主题、Markdown、选择展示的图片 | 检出公开仓库后构建 |
| 主题和正文分离 | 主题、示例、内容版本信息 | 构建时读取独立私有内容库 |
| 内容只留本机 | 主题、示例、发布版本信息 | 本机构建后把成品网站部署到托管平台 |

“不公开 Markdown 文件”不等于“网页内容保密”。公开网站会向访客发送可阅读的文字和图片。已提交过的文件也仍存在 Git 历史中，停止将来的跟踪不会自动清理历史。


## 方案 1 已实施

用户已选择主题、Markdown 与选中图片共同公开的方案。当前项目已完成：

- `src/content/blog/<文章>/index.md`、`src/content/status/`、`src/content/photos/*.yaml` 与 `src/content/pages/` 分别管理四类内容。
- 旧文章元数据携带固定 `permalink`，页面不再导入迁移清单；新文章默认 `/blog/<文章>/`。
- 站点名称、导航、首页文案、作者、评论、分享图、RSS 与 robots 集中配置。
- 日常构建验证当前网页，历史链接校验独立为 `npm run verify:legacy`。
- 新建文章、状态和照片命令使用模板；发布脚本选择内容与实际引用的图片。
- 提供可独立安装构建的 starter 导出，包括 Markdown、MDX、同目录配图和状态/照片示例。
- 旧 PDF 阅读器在确认没有页面引用后归档至本地 `legacy-hexo/unused-pdf-viewer`，原有 PDF 及简历地址保留。
