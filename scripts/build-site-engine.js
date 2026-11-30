/**
 * Wallights.blog - Static Site Generator Engine
 * Generates pure static HTML with 100% relative paths and rich Bing SEO metadata.
 * Zero external dependencies.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'airports.json');
const DOMAIN = 'https://wallights.blog';

const airports = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

/**
 * Calculates relative path from a source file path to a target file path.
 * e.g. from 'recommend/budget/index.html' to 'css/style.css' -> '../../css/style.css'
 */
function getRelativePath(fromFilePath, toFilePath) {
  const fromDir = path.dirname(fromFilePath);
  let rel = path.relative(fromDir, toFilePath).replace(/\\/g, '/');
  if (!rel.startsWith('.') && !rel.startsWith('/')) {
    rel = './' + rel;
  }
  return rel;
}

/**
 * Base HTML Layout Wrapper
 */
function renderLayout({
  filePath,
  title,
  description,
  keywords,
  canonicalPath,
  breadcrumbs = [],
  h1,
  contentHtml,
  sidebarHtml = '',
  scripts = [],
  schemaJson = null
}) {
  const relCss = getRelativePath(filePath, 'css/style.css');
  const relMainJs = getRelativePath(filePath, 'js/main.js');
  const canonicalUrl = `${DOMAIN}/${canonicalPath.replace(/^\//, '')}`;
  const relContact = getRelativePath(filePath, 'contact/index.html');
  const relCompare = getRelativePath(filePath, 'compare/index.html');

  // Nav relative links
  const navLinks = [
    { label: '首页', target: 'index.html' },
    { label: '机场推荐', target: 'recommend/index.html' },
    { label: '综合排行', target: 'ranking/index.html' },
    { label: '评测档案', target: 'review/index.html' },
    { label: '在线对比', target: 'compare/index.html' },
    { label: '新手教程', target: 'guides/index.html' },
    { label: '专栏文章', target: 'blog/index.html' },
    { label: '知识百科', target: 'glossary/index.html' }
  ];

  const desktopNavHtml = navLinks.map(link => {
    const rel = getRelativePath(filePath, link.target);
    return `<a href="${rel}" class="nav-link">${link.label}</a>`;
  }).join('');

  const mobileNavHtml = navLinks.map(link => {
    const rel = getRelativePath(filePath, link.target);
    return `<a href="${rel}" class="mobile-nav-link">${link.label}</a>`;
  }).join('') + `<a href="${relContact}" class="mobile-nav-link" style="color:var(--primary);font-weight:700;">💬 联络我们 (Telegram / Gmail)</a>`;

  // Breadcrumbs HTML
  let breadcrumbsHtml = '';
  if (breadcrumbs.length > 0) {
    const crumbItems = breadcrumbs.map((crumb, idx) => {
      const isLast = idx === breadcrumbs.length - 1;
      if (isLast || !crumb.target) {
        return `<span class="breadcrumb-current">${crumb.label}</span>`;
      } else {
        const rel = getRelativePath(filePath, crumb.target);
        return `<a href="${rel}">${crumb.label}</a><span class="breadcrumb-sep">/</span>`;
      }
    }).join(' ');

    breadcrumbsHtml = `<nav class="breadcrumbs" aria-label="路径导航">${crumbItems}</nav>`;
  }

  // Schema LD+JSON
  const defaultSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${DOMAIN}/#website`,
        "url": DOMAIN,
        "name": "Wallights 机场博客",
        "description": "专业中文机场推荐与科学上网节点导航",
        "publisher": {
          "@type": "Organization",
          "name": "Wallights Editorial Team",
          "url": DOMAIN
        }
      },
      schemaJson || {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": title,
        "description": description
      }
    ]
  };

  const scriptTags = scripts.map(s => {
    const relScript = getRelativePath(filePath, s);
    return `<script src="${relScript}"></script>`;
  }).join('\n  ');

  // Relative links for footer
  const relHome = getRelativePath(filePath, 'index.html');
  const relRecommend = getRelativePath(filePath, 'recommend/index.html');
  const relRanking = getRelativePath(filePath, 'ranking/index.html');
  const relGuides = getRelativePath(filePath, 'guides/index.html');
  const relBlog = getRelativePath(filePath, 'blog/index.html');
  const relAbout = getRelativePath(filePath, 'about/index.html');
  const relEditorial = getRelativePath(filePath, 'editorial-policy/index.html');
  const relPrivacy = getRelativePath(filePath, 'privacy-policy/index.html');
  const relDisclaimer = getRelativePath(filePath, 'disclaimer/index.html');
  const relSitemap = getRelativePath(filePath, 'sitemap.xml');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${keywords}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonicalUrl}">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:site_name" content="Wallights 机场博客">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  
  <!-- Pure Native CSS (Strict Relative Path) -->
  <link rel="stylesheet" href="${relCss}">
  
  <!-- Structured Data Schema for Bing SEO -->
  <script type="application/ld+json">
  ${JSON.stringify(defaultSchema, null, 2)}
  </script>
</head>
<body>
  <!-- Header & Navigation -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="${relHome}" class="logo-area" title="Wallights 博客首页">
        <span>Wallights</span>
        <span class="logo-badge">LAB</span>
      </a>
      <nav class="nav-desktop">
        ${desktopNavHtml}
        <div class="nav-contact-wrapper">
          <button class="nav-contact-btn" id="headerContactBtn" type="button" aria-haspopup="true" aria-expanded="false" title="联络官方商务与技术合作">
            <span>💬 联络我们</span>
          </button>
          <div class="contact-dropdown-panel" id="headerContactDropdown">
            <div class="contact-dropdown-header">
              <span class="contact-dropdown-badge">Business & Support</span>
              <h4 class="contact-dropdown-title">官方商务咨询与技术联络</h4>
              <p class="contact-dropdown-sub">欢迎机场服务商申请节点实机测速收录、商务广告洽谈及读者勘误反馈。</p>
            </div>
            <div class="contact-methods-list">
              <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="contact-method-card contact-method-tg" title="通过 Telegram 联系我们">
                <div class="contact-method-icon">✈️</div>
                <div class="contact-method-info">
                  <div class="contact-method-label">Telegram 官方即时联络</div>
                  <div class="contact-method-val">@xintangtang</div>
                  <span class="contact-method-tip">商务洽谈 / 节点收录 · 7×12h 即时在线</span>
                </div>
                <span class="contact-method-action">直达对话 &rarr;</span>
              </a>
              <a href="mailto:xintangtang888@gmail.com" class="contact-method-card contact-method-email" title="通过 Gmail 发送邮件">
                <div class="contact-method-icon">✉️</div>
                <div class="contact-method-info">
                  <div class="contact-method-label">官方商务合作邮箱</div>
                  <div class="contact-method-val">xintangtang888@gmail.com</div>
                  <span class="contact-method-tip">业务合作 / 稿件投递 · 24小时内必复</span>
                </div>
                <span class="contact-method-action">发送邮件 &rarr;</span>
              </a>
            </div>
            <div class="contact-dropdown-footer">
              <a href="${relContact}">查看完整联系方式与合作条款 &rarr;</a>
            </div>
          </div>
        </div>
      </nav>
      <div class="nav-actions">
        <a href="${relCompare}" class="btn-header-search" title="打开机场对比工具">
          <span>⚡ 对比工具</span>
        </a>
        <button class="mobile-toggle" aria-label="切换移动端导航">☰</button>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div class="mobile-nav-panel">
    <div class="mobile-nav-content">
      ${mobileNavHtml}
    </div>
  </div>

  <!-- Main Content Wrap -->
  <main class="content-wrap">
    <div class="container">
      ${breadcrumbsHtml}
      ${sidebarHtml ? `
        <div class="article-layout">
          <div class="article-content">
            ${contentHtml}
          </div>
          <aside class="sidebar-aside">
            <div class="sidebar-sticky">
              ${sidebarHtml}
            </div>
          </aside>
        </div>
      ` : contentHtml}
    </div>
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>Wallights 科学上网资讯</h3>
          <p>专注于中文网络加速生态的客观测评与实用指南。围绕机场推荐、节点延迟、性价比排行与协议技术提供无偏见的数据参考。</p>
        </div>
        <div class="footer-col">
          <h4>导航中心</h4>
          <ul class="footer-links">
            <li><a href="${relHome}">网站首页</a></li>
            <li><a href="${relRecommend}">机场推荐</a></li>
            <li><a href="${relRanking}">排行榜单</a></li>
            <li><a href="${relCompare}">在线横向对比</a></li>
            <li><a href="${relGuides}">全平台新手教程</a></li>
            <li><a href="${relBlog}">技术与避坑专栏</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>核心专题</h4>
          <ul class="footer-links">
            <li><a href="${getRelativePath(filePath, 'recommend/budget/index.html')}">低预算平价机场</a></li>
            <li><a href="${getRelativePath(filePath, 'recommend/premium/index.html')}">高端专线节点</a></li>
            <li><a href="${getRelativePath(filePath, 'recommend/stable/index.html')}">防失联稳定专区</a></li>
            <li><a href="${getRelativePath(filePath, 'recommend/ai/index.html')}">ChatGPT 解锁节点</a></li>
            <li><a href="${getRelativePath(filePath, 'recommend/streaming/index.html')}">Netflix 流媒体专线</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>信誉与政策</h4>
          <ul class="footer-links">
            <li><a href="${relAbout}">关于我们</a></li>
            <li><a href="${relEditorial}">独立编辑政策</a></li>
            <li><a href="${relDisclaimer}">免责声明</a></li>
            <li><a href="${relPrivacy}">隐私权保护</a></li>
            <li><a href="${relContact}">联系与勘误</a></li>
            <li><a href="${relSitemap}">网站地图 (Sitemap)</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-disclaimer">
          声明：本站旨在分享网络技术科普、代理协议解析与公开套餐整理，请使用者严格遵守中华人民共和国法律法规，严禁将网络代理技术用于违法违规行为。
        </div>
        <div>
          &copy; 2026 Wallights.blog 保留所有权利。
        </div>
      </div>
    </div>
  </footer>

  <!-- Scripts -->
  <script src="${relMainJs}"></script>
  ${scriptTags}
</body>
</html>`;
}

// Ensure dir exists
function ensureDirForFile(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Write generated file
function emitHtml(relPath, htmlContent) {
  const absPath = path.join(ROOT_DIR, relPath);
  ensureDirForFile(absPath);
  fs.writeFileSync(absPath, htmlContent, 'utf-8');
  console.log(`[Generated] ${relPath}`);
}

module.exports = {
  airports,
  DOMAIN,
  getRelativePath,
  renderLayout,
  emitHtml
};
