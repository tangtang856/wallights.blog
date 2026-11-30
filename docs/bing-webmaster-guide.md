# Bing Webmaster Tools (必应站长平台) 接入与运维指南

本项目正式域名：`https://wallights.blog`  
IndexNow 验证文件：`https://wallights.blog/24f9c0e5a8bc43d1a8e3290b.txt`  
网站地图 (Sitemap)：`https://wallights.blog/sitemap.xml`  

---

## 一、添加网站并完成所有权验证

1. 打开 [Bing Webmaster Tools 官方网站](https://www.bing.com/webmasters)，使用微软账号登录。
2. 在左上角选择 **「添加网站 (Add a site)」**，输入正式域名：
   ```text
   https://wallights.blog
   ```
3. 选择验证方式（推荐以下两种之一）：
   - **方式 A (最简推荐 - CNAME 记录验证)：** 在 Cloudflare DNS 控制台为域名添加一条 Bing 提供的特定 CNAME 解析记录。
   - **方式 B (HTML 标记 / 文件验证)：** 亦可通过在 Cloudflare Pages 根目录放置验证文件的方式完成即时核验。
   - **方式 C (直接从 Google Search Console 导入)：** 如果已在 GSC 完成验证，可一键同步至 Bing Webmaster Tools。

---

## 二、提交 Sitemap (网站地图)

1. 在 Bing 站长后台左侧导航栏，点击 **「Sitemaps (站点地图)」**。
2. 在右上角点击 **「提交站点地图」**，在弹出框中输入：
   ```text
   https://wallights.blog/sitemap.xml
   ```
3. 提交后，Bing 爬虫会在数小时至数天内调度抓取。状态将显示为“已提交”，抓取完成后会显示成功抓取的 URL 数量（全站 49 个正式页面）。

---

## 三、IndexNow 自动化推送操作

本项目已内置完整的 IndexNow 推送客户端与验证公钥。

### 1. 验证密钥文件可访问性
部署上线后，先在浏览器直接访问：
`https://wallights.blog/24f9c0e5a8bc43d1a8e3290b.txt`  
页面应直接返回密钥文本：
```text
24f9c0e5a8bc43d1a8e3290b
```

### 2. 执行自动化推送命令
在本地终端或 CI/CD 流水线中，执行以下命令即可一键将全站 URL 提交至 Bing IndexNow 接口：
```bash
npm run indexnow
```
若只想推送特定单条或新增文章，支持参数传递：
```bash
node scripts/indexnow.js https://wallights.blog/blog/how-to-choose-reliable-airport/
```

### 3. 返回状态码解读
- `200 OK`：提交成功，Bing 已接收。
- `202 Accepted`：提交成功，排队处理中。
- `403 Forbidden`：域名所有权或密钥未生效，检查域名是否已解析且 `.txt` 文件能否正常访问。

> **特别注意：** IndexNow 的成功接收代表 Bing 爬虫已在第一时间获知更新通知，具体的收录与展现排名仍取决于页面的内容质量、结构化健康度与搜索意图匹配。

---

## 四、URL 检查与抓取诊断 (URL Inspection)

1. 在 Bing Webmaster Tools 顶部搜索框或左侧 **「URL 检查」** 中输入任一正式页面（如 `https://wallights.blog/` 或 `https://wallights.blog/ranking/overall/`）。
2. 点击 **「实时测试 (Live Test)」**，检查页面是否能被 Bingbot 正常抓取渲染。
3. 验证要点：
   - HTTP 状态码为 `200 OK`。
   - HTML 源码中的 `<title>`、`<h1>`、`<link rel="canonical">` 正确无误。
   - 结构化数据 (JSON-LD) 被 Bing 成功解析且无警告。
   - 测试通过后，可点击 **「请求编入索引 (Request Indexing)」** 进一步加速首轮抓取。
