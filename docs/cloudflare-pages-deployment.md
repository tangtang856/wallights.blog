# Cloudflare Pages 部署指引

本项目基于纯原生 HTML/CSS 架构构建，天生具备全球边缘极速分发（Cloudflare Edge CDN）能力，开箱即用，无需任何服务端渲染或复杂 Node 环境配置。

---

## 一、方案 A：关联 GitHub 仓库自动部署（推荐）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 在左侧菜单点击 **「Workers 和 Pages」** &rarr; **「创建应用程序」** &rarr; 选择 **「Pages」** 选项卡。
3. 点击 **「连接到 Git」**，授权 GitHub 账号并选中仓库：
   ```text
   tangtang856/wallights.blog
   ```
4. 在配置部署页面进行如下设置：
   - **项目名称 (Project Name)：** `wallights-blog`（或自定义）
   - **生产分支 (Production branch)：** `main`
   - **框架预设 (Framework preset)：** 选择 `None`（纯静态）
   - **构建命令 (Build command)：** 留空，或填写 `npm run build`
   - **构建输出目录 (Build output directory)：** 填写 `.`（项目根目录即为输出目录）
5. 点击 **「保存并部署」**，Cloudflare Pages 会在数秒内完成全球节点部署。

---

## 二、方案 B：绑定自定义域名 `wallights.blog`

1. 部署完成后，在 Cloudflare Pages 项目详情页中，点击 **「自定义域 (Custom domains)」** 标签。
2. 点击 **「设置自定义域」**，输入：
   ```text
   wallights.blog
   ```
3. Cloudflare 会自动指引您完成 DNS 解析记录配置（如果域名已经在 Cloudflare 托管，系统会自动添加对应的 CNAME 扁平化解析）。
4. 确保 SSL/TLS 加密模式设置为 **「完全 (Full)」** 或 **「严格 (Strict)」**，并开启 **「始终使用 HTTPS」**。

---

## 三、方案 C：Wrangler 命令行一键直接上传（无 Git 模式）

如果您希望从本地直接将网站文件推送到 Cloudflare Pages：
```bash
npx wrangler pages deploy . --project-name=wallights-blog
```
部署完成后，可以通过输出的预览域名即时访问验证。
