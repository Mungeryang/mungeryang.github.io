# 配置与界面修改

## 站点配置

`src/site.config.ts` 集中管理：

- 网站地址、名称、摘要、图标及默认分享图。
- 作者姓名、头像、GitHub 地址、页脚和备案信息。
- 顶部导航的名称、顺序、链接。
- 首页标语、简介、联系方式、工作经历及教育经历。
- 状态页英文标题和说明。
- 评论是否启用及 Waline 服务地址。

将 `comments.enabled` 设为 `false` 可以关闭评论，不需要删除组件。导出的 starter 默认关闭评论。

## 编辑首页总览

在 `src/site.config.ts` 修改 `author.name`、`author.avatar` 和 `author.github` 可以更新头像旁的姓名、头像及 GitHub 链接。首页标语和简介分别是 `home.tagline` 和 `home.introduction`。所在地、Hugging Face 链接和邮箱也在 `home` 内。

在 `home.introduction` 的字符串里用 `\n` 换行。`home.work` 对应工作经历，`home.education` 对应教育经历。每条记录里，`name` 是机构名称，`detail` 是职位或专业与学位，`period` 是时间，`href` 是点击后的网址，`emblem` 是标识图片路径。把新图片放到 `public/img/education/`，例如填写 `emblem: '/img/education/my-school.webp'`。在 `src/components/Home.astro` 搜索 `.experience-emblem` 可以调整标识大小和透明度。

在项目目录运行 `npm run dev` 并打开终端显示的地址。保存文件后，浏览器会自动更新。在线天数取自 `launchedAt`，文章数量和最近发布日期由文章内容生成。贡献热力图在构建时从 `author.github` 指定的 GitHub 个人主页获取最近一年的公开日历。

## 内容与视图

| 位置 | 用途 |
| --- | --- |
| `src/content/pages/about.md` | 关于我的文字 |
| `src/content/pages/self.md` | 简历页文字 |
| `src/data/friends.ts` | 友链 |
| `src/components/Home.astro` | 首页布局 |
| `src/components/PostList.astro` | 文章列表 |
| `src/pages/[...path].astro` | 文章页、目录和版权 |
| `src/pages/status/`、`src/styles/status.css` | 状态列表和详情 |
| `src/components/PhotoGallery.astro` | 照片墙布局和外观 |
| `src/styles/global.css` | 配色、间距与响应式布局 |
| `src/styles/fonts.css` | Source Serif 4、Geist、Geist Mono |

状态页的头像资源位于 `src/assets/status/live-logo.webp`，可替换为自己的图片。公开静态资源放在 `public/`，网页地址不包含 `public`。

## 修改和发布代码

```sh
npm run dev
npm run format
npm test
npm run check
npm run build
git add src/site.config.ts
git commit -m "更新站点配置"
git push origin main
```

将 `git add` 的文件名替换为本次实际修改的代码文件。`npm run publish` 自动处理内容文件，不会自动暂存未指定的主题代码。
