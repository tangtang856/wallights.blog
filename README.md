# Wallights.blog - 中文机场博客 · Bing SEO 专业建站系统

面向 Bing 自然搜索流量的专业中文网络加速与机场评测独立博客。

- **正式域名：** [https://wallights.blog](https://wallights.blog)
- **GitHub 仓库：** [https://github.com/tangtang856/wallights.blog](https://github.com/tangtang856/wallights.blog)
- **主攻关键词：** `机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`

---

## 核心架构特性

1. **秒开级零依赖纯静态架构：** 纯 HTML5 + 原生自研 CSS3 + 轻量原生 JavaScript，无任何第三方重型框架，页面毫秒级加载。
2. **100% 严格标准相对路径：** 所有 CSS、JS、图片及站内页面跳转均使用精准计算的标准相对路径（`css/style.css`、`../css/style.css`、`../../css/style.css` 等），严禁 `/` 开头绝对路径，完美支持本地直接双击（`file://` 协议）离线浏览与线上无缝切换。
3. **结构化机场数据库系统：** 单一真实数据源（`data/airports.json` 与 `js/airports-data.js`），严禁凭空编造假测速，明确标明数据来源与最后核验日期。
4. **多维度排行榜与横向对比工具：** 包含综合榜、性价比榜、低预算榜、稳定性榜，支持纯原生 JS 动态比对 2-3 家机场各项硬件参数。
5. **完整 Bing SEO 与 IndexNow 支持：** 独立 Title、Meta Description、Canonical、Open Graph、Twitter Card、Schema.org 结构化数据、自动生成 Sitemap.xml 与 IndexNow 推送客户端。
6. **自动化三级质量验收套件：** 内置 `audit-seo.js`、`check-links.js`、`validate-content.js`，保障 0 语法错误、0 死链、0 绝对路径违规。

---

## 常用脚本指令

```bash
# 1. 重新构建全站静态页面与 Sitemap
npm run build

# 2. 运行全套自动化质检测试 (SEO审计 + 链接巡检 + 内容丰满度)
npm test

# 3. 推送全站或新增 URL 至 Bing IndexNow
npm run indexnow
```

---

## 部署指引

支持一键托管至 Cloudflare Pages、GitHub Pages 或任何静态 Web 服务器。
详见 [docs/cloudflare-pages-deployment.md](docs/cloudflare-pages-deployment.md) 与 [docs/bing-webmaster-guide.md](docs/bing-webmaster-guide.md)。
