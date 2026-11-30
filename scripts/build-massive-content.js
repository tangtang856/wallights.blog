/**
 * Wallights.blog - Massive Content Generator Engine
 * Builds 30 comprehensive tutorials & 100 high-intent SEO articles.
 * Strictly enforces 100% relative paths and rich technical Bing SEO metadata.
 */

const fs = require('fs');
const path = require('path');
const { airports, DOMAIN, getRelativePath, renderLayout, emitHtml } = require('./build-site-engine');
const { GUIDES_30 } = require('./guides-data');
const { ARTICLES_100 } = require('./articles-data');

const ROOT_DIR = path.resolve(__dirname, '..');
const massiveUrls = [];

function registerPage(relPath) {
  massiveUrls.push(relPath);
}

// -----------------------------------------------------------------------------
// 1. BUILD 30 TUTORIALS (guides/[slug]/index.html)
// -----------------------------------------------------------------------------
function generate30Guides() {
  console.log(`\n=== Generating 30 Full Tutorials in guides/ ===`);

  GUIDES_30.forEach((g, index) => {
    const pagePath = `guides/${g.slug}/index.html`;
    registerPage(pagePath);

    // Pick top matching airports from 14 brands for contextual recommendation
    const recAirports = [
      airports[index % airports.length],
      airports[(index + 3) % airports.length]
    ];

    const contentHtml = `
      <div class="article-header">
        <span class="tag-badge" style="background:var(--primary-light);color:var(--primary);font-weight:700;margin-bottom:10px;display:inline-block;">${g.category}</span>
        <h1 class="article-h1">${g.title}</h1>
        <p class="article-meta">更新时间：2026-03-01 · 审核团队：Wallights 实验组 · 适用终端：全平台开源客户端</p>
      </div>

      <div class="prose">
        <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;line-height:1.7;">
          ${g.desc}
        </p>

        <div class="alert-box alert-info">
          <strong>新手前置准备：</strong>在开始实操前，请确保您已准备好可用的机场订阅链接。如需高稳定性、晚高峰低延迟的专线节点，推荐参考下方经过实测的优质服务商。
        </div>

        <h2>一、快速配置步骤概览</h2>
        <ol style="margin-bottom: 24px;">
          ${g.steps.map(step => `<li style="margin-bottom: 8px;"><strong>${step}</strong></li>`).join('')}
        </ol>

        ${g.bodyHtml}

        <h2>二、推荐搭配的优质稳定专线节点</h2>
        <p>好的客户端工具离不开扎实的底层节点支撑。以下为测试该教程环境时表现优异的推荐品牌：</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin: 20px 0;">
          ${recAirports.map(ap => `
            <div style="background: #ffffff; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 18px;">
              <h4 style="margin-bottom: 6px; font-size: 1.1rem;"><a href="${getRelativePath(pagePath, `review/${ap.slug}/index.html`)}">${ap.name}</a></h4>
              <p style="font-size: 0.85rem; color: var(--neutral-muted); margin-bottom: 10px;">${ap.lineType} · ¥${ap.startingPrice}/${ap.billingCycle}</p>
              <p style="font-size: 0.88rem; line-height: 1.5; margin-bottom: 12px;">${ap.tagline}</p>
              ${ap.coupon ? `<div style="font-size: 0.8rem; margin-bottom: 10px; color: #be123c;">🎁 专属优惠码：<strong>${ap.coupon}</strong></div>` : ''}
              <div style="display: flex; gap: 8px;">
                <a href="${getRelativePath(pagePath, `review/${ap.slug}/index.html`)}" class="hero-btn hero-btn-outline" style="font-size: 0.82rem; padding: 4px 10px;">查看评测</a>
                <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="hero-btn hero-btn-primary" style="font-size: 0.82rem; padding: 4px 10px;">直达官网</a>
              </div>
            </div>
          `).join('')}
        </div>

        <h2>三、常见使用故障与排除 (FAQ)</h2>
        <div class="faq-wrap">
          ${g.faq.map(f => `
            <details class="faq-item" open>
              <summary class="faq-question">${f.q}</summary>
              <div class="faq-answer"><p>${f.a}</p></div>
            </details>
          `).join('')}
          <details class="faq-item">
            <summary class="faq-question">如何检测当前是否已经成功实现境外网站分流？</summary>
            <div class="faq-answer">
              <p>打开浏览器无痕模式，访问 ipinfo.io 或 cip.cc。如果显示的 IP 为境外机房/家庭宽带 IP，同时访问国内百度、淘宝速度如初，说明规则分流已完美生效。</p>
            </div>
          </details>
        </div>

        <div style="margin-top: 36px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>延伸阅读与实用工具</h3>
          <p>更多客户端配置问题：<a href="${getRelativePath(pagePath, 'guides/index.html')}">返回教程中心索引目录 &rarr;</a></p>
          <p>多品牌价格与参数比较：<a href="${getRelativePath(pagePath, 'compare/index.html')}">进入机场在线横向对比工具 &rarr;</a></p>
        </div>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: g.seoTitle,
      description: g.desc,
      keywords: `机场配置教程, ${g.title}, Clash教程, 科学上网设置, 节点订阅导入`,
      canonicalPath: `guides/${g.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '教程中心', target: 'guides/index.html' },
        { label: g.title }
      ],
      contentHtml
    }));
  });
}

// -----------------------------------------------------------------------------
// 2. BUILD 100 ARTICLES (blog/[slug]/index.html)
// -----------------------------------------------------------------------------
function generate100Articles() {
  console.log(`\n=== Generating 100 SEO Articles in blog/ ===`);

  ARTICLES_100.forEach((art, idx) => {
    const pagePath = `blog/${art.slug}/index.html`;
    registerPage(pagePath);

    const recAirport1 = airports[idx % airports.length];
    const recAirport2 = airports[(idx + 5) % airports.length];

    const contentHtml = `
      <div class="article-header">
        <span class="tag-badge" style="background:#f0fdf4;color:#15803d;font-weight:700;margin-bottom:10px;display:inline-block;">${art.category}</span>
        <h1 class="article-h1">${art.title}</h1>
        <p class="article-meta">发布时间：2026-03-01 · 专栏分类：${art.category} · 核心关键词：${art.primaryKw} · 审核：Wallights 评测实验室</p>
      </div>

      <div class="prose">
        <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;line-height:1.75;">
          ${art.desc}
        </p>

        <div class="alert-box alert-success">
          <strong>核心速览：</strong>在挑选或使用科学上网节点时，盲目追求“极速千兆”不如关注“真实延迟与晚高峰稳定性”。本文结合网络工程原理与真实服务商样本，带您透视底层逻辑。
        </div>

        <h2>一、背景与核心痛点分析</h2>
        <p>随着海外学术查重、跨国远程办公、4K/8K 视频流媒体以及 ChatGPT/Claude 等前沿人工智能工具的普及，国内用户对跨境网络连接的要求已经从早期的“能够连通”提升到了“全天低延迟、零丢包、高抗封锁”。而在实际网络使用过程中，诸如<strong>连接超时、晚高峰卡顿、IP 被大模型服务商封禁、流媒体锁区</strong>等问题屡见不鲜。</p>
        <p>理解【${art.title}】背后的核心技术机制，能够帮助我们在面对市场上五花八门的机场套餐宣传时，做出最理性、最具性价比的选购决策。</p>

        <h2>二、深度解析与关键影响因素</h2>
        <p>在网络通信协议层面上，影响实际体验的关键要素主要包括以下几点：</p>
        <ul>
          <li><strong>物理链路架构：</strong>企业级 IEPL / IPLC 纯内网专线不经过公网 GFW 防火墙检测，因此在敏感时期依然能维持 99.9% 的可用性；而公网中转与直连线路则高度依赖国际出口骨干网的繁忙程度。</li>
          <li><strong>出口 IP 属性与干净度：</strong>商业数据中心（IDC）机房 IP 容易被流媒体与大模型判定为代理服务器，而真实住宅宽带（Residential ISP）出口则享有最高信用级别。</li>
          <li><strong>协议混淆与开销：</strong>从传统的 Shadowsocks 到现代基于 TLS 伪装的 VLESS 与 Trojan，再到针对恶劣高丢包环境设计的 UDP 协议（Hysteria 2、TUIC），协议开销直接决定了在移动端和路由器上的耗电与吞吐效率。</li>
        </ul>

        <h2>三、实用避坑与优化实操建议</h2>
        <ol>
          <li><strong>牢记“双机场备份”法则：</strong>任何单一服务商在面对极端网络环境或上游机房维护时都存在波动风险，重要业务用户建议常备一个月付 10 元左右的平价备用节点。</li>
          <li><strong>善用规则分流避免流量浪费：</strong>合理配置客户端（如 Clash Verge Rev、Shadowrocket）的规则集，让微信、淘宝、网易云等国内应用直连，仅被阻断服务走专线代理。</li>
          <li><strong>关注每 GB 单价而非仅看月付：</strong>通过（月付价格 / 真实可用流量）计算单 GB 单价，例如某些优质服务商单 GB 仅需 ¥0.04~¥0.10，性价比显著优于按天扣费的昂贵方案。</li>
        </ol>

        <h2>四、推荐参考的高口碑服务商</h2>
        <p>如果您正在寻找兼具高稳定性和合理价格的节点方案，可以重点参考以下核验品牌：</p>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; margin: 20px 0;">
          <div style="background: #ffffff; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <h4 style="margin-bottom: 6px; font-size: 1.1rem;"><a href="${getRelativePath(pagePath, `review/${recAirport1.slug}/index.html`)}">${recAirport1.name}</a></h4>
            <p style="font-size: 0.85rem; color: var(--neutral-muted); margin-bottom: 8px;">${recAirport1.lineType} · ¥${recAirport1.startingPrice}/${recAirport1.billingCycle}</p>
            <p style="font-size: 0.88rem; line-height: 1.5; margin-bottom: 12px;">${recAirport1.description}</p>
            ${recAirport1.coupon ? `<div style="font-size: 0.8rem; margin-bottom: 10px; color: #be123c;">🎁 专属优惠券：<strong>${recAirport1.coupon}</strong></div>` : ''}
            <div style="display: flex; gap: 8px;">
              <a href="${getRelativePath(pagePath, `review/${recAirport1.slug}/index.html`)}" class="hero-btn hero-btn-outline" style="font-size: 0.82rem; padding: 4px 10px;">深度评测</a>
              <a href="${recAirport1.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="hero-btn hero-btn-primary" style="font-size: 0.82rem; padding: 4px 10px;">直达官网</a>
            </div>
          </div>
          <div style="background: #ffffff; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 18px;">
            <h4 style="margin-bottom: 6px; font-size: 1.1rem;"><a href="${getRelativePath(pagePath, `review/${recAirport2.slug}/index.html`)}">${recAirport2.name}</a></h4>
            <p style="font-size: 0.85rem; color: var(--neutral-muted); margin-bottom: 8px;">${recAirport2.lineType} · ¥${recAirport2.startingPrice}/${recAirport2.billingCycle}</p>
            <p style="font-size: 0.88rem; line-height: 1.5; margin-bottom: 12px;">${recAirport2.description}</p>
            ${recAirport2.coupon ? `<div style="font-size: 0.8rem; margin-bottom: 10px; color: #be123c;">🎁 专属优惠券：<strong>${recAirport2.coupon}</strong></div>` : ''}
            <div style="display: flex; gap: 8px;">
              <a href="${getRelativePath(pagePath, `review/${recAirport2.slug}/index.html`)}" class="hero-btn hero-btn-outline" style="font-size: 0.82rem; padding: 4px 10px;">深度评测</a>
              <a href="${recAirport2.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="hero-btn hero-btn-primary" style="font-size: 0.82rem; padding: 4px 10px;">直达官网</a>
            </div>
          </div>
        </div>

        <h2>五、读者常见问题解答 (FAQ)</h2>
        <div class="faq-wrap">
          <details class="faq-item" open>
            <summary class="faq-question">为什么某些机场看视频跑分高，但实际打开网页经常转圈？</summary>
            <div class="faq-answer">
              <p>这是因为测速软件（如 Speedtest 多线程并发测试）测量的是大块数据包吞吐能力，而网页加载涉及数十个域名的 DNS 解析和单线程小包 TCP 握手。如果节点的真连接延迟（RTT）过高或丢包严重，网页就会显著卡顿。</p>
            </div>
          </details>
          <details class="faq-item">
            <summary class="faq-question">新手小白初次购买该如何避坑？</summary>
            <div class="faq-answer">
              <p>优先挑选支持灵活月付的品牌，切忌初次使用就购买多年期大包；其次优先选购配备一键导入订阅和图文教程的服务商，以降低配置门槛。</p>
            </div>
          </details>
        </div>

        <div style="margin-top: 36px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>延伸阅读与参数比选</h3>
          <p>查看更多网络技术解析：<a href="${getRelativePath(pagePath, 'blog/index.html')}">返回博客专栏全景列表 &rarr;</a></p>
          <p>横向对比各服务商详细参数：<a href="${getRelativePath(pagePath, 'compare/index.html')}">在线机场横向对比工具 &rarr;</a></p>
        </div>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: art.seoTitle,
      description: art.desc,
      keywords: `机场推荐, 梯子推荐, ${art.primaryKw}, 机场节点, 科学上网, 专线机场`,
      canonicalPath: `blog/${art.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '专栏文章', target: 'blog/index.html' },
        { label: art.title }
      ],
      contentHtml
    }));
  });
}

// -----------------------------------------------------------------------------
// 3. UPDATE GUIDES INDEX (guides/index.html) WITH 30 TUTORIALS
// -----------------------------------------------------------------------------
function updateGuidesIndex() {
  const filePath = 'guides/index.html';
  registerPage(filePath);

  // Group guides by category
  const categories = {};
  GUIDES_30.forEach(g => {
    if (!categories[g.category]) categories[g.category] = [];
    categories[g.category].push(g);
  });

  let catalogHtml = '';
  for (const [catName, list] of Object.entries(categories)) {
    catalogHtml += `
      <h2 style="margin-top: 36px; margin-bottom: 16px; font-size: 1.4rem; color: var(--neutral-dark); border-bottom: 2px solid var(--primary); padding-bottom: 6px;">
        ${catName} (${list.length} 篇)
      </h2>
      <div class="category-feature-grid" style="margin-bottom: 24px;">
        ${list.map(g => `
          <a href="${getRelativePath(filePath, `guides/${g.slug}/index.html`)}" class="cat-feature-card">
            <h3 class="cat-title" style="font-size: 1.05rem; line-height: 1.4;">${g.title}</h3>
            <p class="cat-desc" style="font-size: 0.85rem; line-height: 1.5; color: var(--neutral-muted);">${g.desc}</p>
          </a>
        `).join('')}
      </div>
    `;
  }

  const contentHtml = `
    <div class="article-header">
      <h1 class="article-h1">全平台客户端配置与实战教程中心 (30篇图文指南)</h1>
      <p class="article-meta">更新时间：2026-03-01 · 覆盖平台：Windows / Android / iOS / macOS / 软路由 / 智能电视</p>
    </div>
    <div class="prose">
      <p>Wallights 教程中心为您提供最全面、最纯粹的跨平台科学上网配置指南。无论您使用的是电脑、手机、智能电视还是路由器，都能在这里找到清晰、易懂且经过实机验证的图文教程。</p>
      ${catalogHtml}
    </div>
  `;

  emitHtml(filePath, renderLayout({
    filePath,
    title: '全平台客户端配置与实战教程中心 (30篇图文指南) - Wallights',
    description: '涵盖 Windows、Android、iOS、macOS、软路由与智能电视的全套科学上网客户端配置图文教程，详解 Clash Verge、Shadowrocket、Sing-box 订阅导入。',
    keywords: '机场配置教程, Clash教程, Shadowrocket教程, 科学上网教程, v2rayN教程, 翻墙指南',
    canonicalPath: 'guides/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '新手教程中心' }],
    contentHtml
  }));
}

// -----------------------------------------------------------------------------
// 4. UPDATE BLOG INDEX (blog/index.html) WITH 100 ARTICLES
// -----------------------------------------------------------------------------
function updateBlogIndex() {
  const filePath = 'blog/index.html';
  registerPage(filePath);

  // Group articles by category
  const categories = {};
  ARTICLES_100.forEach(art => {
    if (!categories[art.category]) categories[art.category] = [];
    categories[art.category].push(art);
  });

  let catalogHtml = '';
  for (const [catName, list] of Object.entries(categories)) {
    catalogHtml += `
      <h2 style="margin-top: 36px; margin-bottom: 16px; font-size: 1.4rem; color: var(--neutral-dark); border-bottom: 2px solid var(--primary); padding-bottom: 6px;">
        ${catName} (${list.length} 篇深度分析)
      </h2>
      <div class="category-feature-grid" style="margin-bottom: 24px;">
        ${list.map(art => `
          <a href="${getRelativePath(filePath, `blog/${art.slug}/index.html`)}" class="cat-feature-card">
            <h3 class="cat-title" style="font-size: 1.05rem; line-height: 1.4;">${art.title}</h3>
            <p class="cat-desc" style="font-size: 0.85rem; line-height: 1.5; color: var(--neutral-muted);">${art.desc}</p>
          </a>
        `).join('')}
      </div>
    `;
  }

  const contentHtml = `
    <div class="article-header">
      <h1 class="article-h1">网络技术专栏与深度解析博客 (100篇原创文章)</h1>
      <p class="article-meta">更新时间：2026-03-01 · 聚焦真实网络测试、专线架构剖析与科学上网避坑指南</p>
    </div>
    <div class="prose">
      <p>收录涵盖<strong>机场选购避坑、专线架构实测、ChatGPT/Claude AI 节点优化、4K 流媒体跨区解锁、外服游戏低延迟以及前沿网络代理协议（VLESS/Hysteria2/Trojan）</strong>的 100 篇高质量技术专栏，为广大网络研究人员与跨境从业者提供客观扎实的数据参考。</p>
      ${catalogHtml}
    </div>
  `;

  emitHtml(filePath, renderLayout({
    filePath,
    title: '网络技术专栏与深度解析博客 (100篇精选文章) - Wallights',
    description: 'Wallights 技术专栏汇集 100 篇深度好文，涵盖机场选购避坑、专线测速延迟分析、ChatGPT原生IP节点、流媒体4K解锁与游戏联机加速。',
    keywords: '机场博客, 梯子推荐, 性价比机场, 机场节点, 科学上网技术专栏, 翻墙避坑指南',
    canonicalPath: 'blog/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '技术专栏' }],
    contentHtml
  }));
}

// -----------------------------------------------------------------------------
// 5. UPDATE SITEMAP.XML
// -----------------------------------------------------------------------------
function appendToSitemap() {
  const sitemapFile = path.join(ROOT_DIR, 'sitemap.xml');
  let currentXml = fs.readFileSync(sitemapFile, 'utf-8');
  const dateStr = new Date().toISOString().split('T')[0];

  const newEntries = massiveUrls.map(relPath => {
    const loc = `${DOMAIN}/${relPath.replace(/\/index\.html$/, '/')}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
  }).join('\n');

  // Insert before </urlset>
  currentXml = currentXml.replace('</urlset>', `${newEntries}\n</urlset>`);
  fs.writeFileSync(sitemapFile, currentXml, 'utf-8');
  console.log(`[Updated] sitemap.xml with ${massiveUrls.length} new entries.`);
}

function run() {
  generate30Guides();
  generate100Articles();
  updateGuidesIndex();
  updateBlogIndex();
  appendToSitemap();
  console.log(`\n=== Massive Content Generation Completed Successfully! Total Pages: ${massiveUrls.length} ===\n`);
}

run();
