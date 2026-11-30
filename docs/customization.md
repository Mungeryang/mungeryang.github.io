# 配置与界面修改

## 站点配置

`src/site.config.ts` 集中管理：

- 网站地址、名称、摘要、图标及默认分享图。
- 作者姓名、头像、GitHub 地址、页脚和备案信息。
- 顶部导航的名称、顺序、链接。
- 首页标题、问候语、介绍、封面说明和侧栏文案。
- 状态页英文标题和说明。
- 评论是否启用及 Waline 服务地址。

将 `comments.enabled` 设为 `false` 可以关闭评论，不需要删除组件。导出的 starter 默认关闭评论。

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
