# Munger Astro Blog

一个完整的 Astro 静态博客项目：Markdown / MDX 文章、照片墙、状态时间线、全文搜索、RSS、数学公式、代码高亮、深浅色模式和自动部署。

线上网站：[www.mungeryang.top](https://www.mungeryang.top/)。主题源码、本站文章和选中的图片保存在公开仓库，GitHub Actions 与 Vercel 自动构建。运行时及日常构建均不依赖 Hexo。

## 开始使用

需要 Node.js 24：

```sh
npm ci
npm run dev
```

终端会显示本地预览地址。

## 写文章、状态与照片

```sh
npm run new -- "文章标题"
npm run new:status -- "状态标题"
npm run new:photo -- "/img/life/photo.jpg" "照片标题"
```

生成文件默认是 `draft: true`，写完改为 `false` 后发布：

```sh
npm run publish -- "更新博客内容"
```

发布命令检查并构建站点，提交内容文件及所引用的本地图片，再推送 GitHub。它不会扫描整个图片文件夹。布局和配置代码的修改仍需手动 `git add`、`git commit` 和 `git push`。

## 目录

```text
src/
├── site.config.ts        # 网站名称、导航、首页文案、评论、作者
├── content.config.ts     # Astro 内容集合
├── content/
│   ├── blog/文章目录/index.md
│   │   └── figure.png    # 可与正文同目录，用 ./figure.png 引用
│   ├── status/*.md       # 状态
│   ├── photos/*.yaml     # 每张照片一个清单文件
│   └── pages/*.md        # 关于与简历
├── assets/               # 主题图片
├── components/           # 可复用页面组件
├── layouts/              # 全站布局
├── pages/                # 页面路由
├── config/               # 内容校验规则
├── plugins/              # Markdown 提示框等插件
├── styles/               # 字体和样式
└── data/friends.ts       # 友链
public/img/               # 保持原地址的公开图片
scripts/                  # 新建、发布、站点校验与模板导出
templates/                # 写作模板和 starter 示例
tests/                    # 日期、链接、发布资源选择与模板导出测试
docs/                     # 使用说明及迁移记录
```

旧文章使用 `permalink` 保留原来的日期链接；新文章默认地址为 `/blog/文章目录/`。所有已发布页面、照片和评论路径均保留。

## 导出可复用模板

```sh
npm run template:export
```

在 `output/astro-starter/` 生成可以独立安装、构建的完整项目，使用示例文章、示例照片和默认配置，不包含本站个人文章、简历、个人照片或迁移清单。目录已存在时不会覆盖，请改用新的导出路径：

```sh
npm run template:export -- /你的新目录/astro-starter
```

在导出目录运行 `npm ci`、`npm run dev` 即可预览。修改 `src/site.config.ts` 后可以部署自己的站点。

## 检查与维护

```sh
npm test
npm run check
npm run build
npm run preview
npm run format
npm run format:check
```

每次构建验证当前输出网页的本地链接和图片，无需保留任何历史文章才能构建模板。本站专用的旧链接验收独立运行：

```sh
npm run verify:legacy
```

## 文档

- [写作与图片](docs/writing.md)
- [主题配置与改版](docs/customization.md)
- [GitHub Pages 与 Vercel 部署](docs/deployment.md)
- [照片墙操作](PHOTO-GUIDE.md)
- [状态操作](STATUS-GUIDE.md)
- [重构和迁移记录](docs/migrations/README.md)

## 授权

主题代码采用 [Apache-2.0](LICENSE)。第三方代码与字体授权见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。本站文章、照片、PDF 与其他第三方素材的权利属于各自作者；模板代码授权不自动授予这些内容的使用权，导出的 starter 使用独立示例素材。
