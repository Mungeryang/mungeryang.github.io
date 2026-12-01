# 部署

## GitHub Pages

仓库的 Settings → Pages → Source 选择 **GitHub Actions**。推送到 `main` 后，工作流会安装依赖、运行测试和类型检查、构建并上传 `dist/`，再发布站点。

项目默认使用根路径部署。新站点建议采用 `用户名.github.io` 仓库或自定义域名；非根路径部署需要额外统一站内绝对链接和图片前缀。

## Vercel

连接 GitHub 仓库即可。`vercel.json` 已设置：

- Node.js 使用 `package.json` 指定的 24.x。
- 安装命令 `npm ci`。
- 构建命令 `npm run build`。
- 输出目录 `dist`。

修改 `src/site.config.ts` 的 `url`，使它与正式访问域名一致，供 canonical、RSS、robots 和 sitemap 使用。

当前博客 `www.mungeryang.top` 已通过 Vercel 提供服务，不需要因内容目录重构而修改阿里云 DNS。GitHub Pages 同时提供另一份站点。

## 本地发布

```sh
npm run publish -- "更新博客"
```

发布步骤：检查 → 构建并校验资源 → 选择变化内容和引用图片 → Git 提交 → GitHub 推送。

只有在推送成功、自动部署完成之后，正式网站才会更新。推送设置了连接和活动超时；遇到网络错误可重试，不需要重复手动修改文章。

发布流程禁用 Git 分页器，差异摘要会直接输出后继续提交。若旧版本停在第 4 步并显示 `(END)`，按 `q` 退出分页器即可继续。也可以在内容子目录运行 `npm run publish`，npm 会在项目根目录执行发布脚本。

## 模板导出

```sh
npm run template:export
```

默认导出到 `output/astro-starter/`。不覆盖已有目录；需要再次导出时指定一个新的路径。导出内容只包含主题代码、构建配置、脚本、测试、文档和示例内容。不会复制本站文章、个人照片、个人简历、Git 历史、迁移清单或旧 Hexo 备份。
