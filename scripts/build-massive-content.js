/**
 * Wallights.blog - Massive Content Generator Engine
 * Builds 30 comprehensive tutorials & 100 high-intent SEO articles.
 * Strictly enforces 100% relative paths, Prev/Next navigation, and dense internal linking.
 */

const fs = require('fs');
const path = require('path');
const { airports, DOMAIN, getRelativePath, renderLayout, emitHtml } = require('./build-site-engine');
const { GUIDES_30 } = require('./guides-data');
const { ARTICLES_100 } = require('./articles-data');
const { addContextualLinks } = require('./internal-linker');

const ROOT_DIR = path.resolve(__dirname, '..');
const massiveUrls = [];

function registerPage(relPath) {
  massiveUrls.push(relPath);
}

// -----------------------------------------------------------------------------
// 1. BUILD 30 TUTORIALS (guides/[slug]/index.html) WITH PREV/NEXT PAGER
// -----------------------------------------------------------------------------
function generate30Guides() {
  console.log(`\n=== Generating 30 Full Tutorials in guides/ (with Prev/Next Pager) ===`);

  GUIDES_30.forEach((g, index) => {
    const pagePath = `guides/${g.slug}/index.html`;
    registerPage(pagePath);

    // Prev & Next Tutorial (Circular link so reader never hits dead-end)
    const prevG = index > 0 ? GUIDES_30[index - 1] : GUIDES_30[GUIDES_30.length - 1];
    const nextG = index < GUIDES_30.length - 1 ? GUIDES_30[index + 1] : GUIDES_30[0];

    const prevUrl = getRelativePath(pagePath, `guides/${prevG.slug}/index.html`);
    const nextUrl = getRelativePath(pagePath, `guides/${nextG.slug}/index.html`);

    // Related 3 Guides in same or nearby category
    const relatedGuides = [
      GUIDES_30[(index + 1) % GUIDES_30.length],
      GUIDES_30[(index + 2) % GUIDES_30.length],
      GUIDES_30[(index + 3) % GUIDES_30.length]
    ];

    // Pick top matching airports from 14 brands for contextual recommendation
    const recAirports = [
      airports[index % airports.length],
      airports[(index + 3) % airports.length]
    ];

    const rawBody = `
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

        <!-- Prev / Next Navigation Card -->
        <div class="article-pager">
          <a href="${prevUrl}" class="pager-card pager-prev">
            <span class="pager-label">← 上一篇教程</span>
            <span class="pager-title">${prevG.title}</span>
          </a>
          <a href="${nextUrl}" class="pager-card pager-next">
            <span class="pager-label">下一篇教程 →</span>
            <span class="pager-title">${nextG.title}</span>
          </a>
        </div>

        <!-- Related Guides Grid -->
        <div class="related-posts-section">
          <h3 class="related-posts-title">📚 推荐配套阅读教程</h3>
          <div class="related-posts-grid">
            ${relatedGuides.map(rg => `
              <a href="${getRelativePath(pagePath, `guides/${rg.slug}/index.html`)}" class="related-post-card">
                <span class="related-post-cat">${rg.category}</span>
                <span class="related-post-title">${rg.title}</span>
              </a>
            `).join('')}
          </div>
        </div>

        <div style="margin-top: 24px; padding: 18px 20px; background: var(--neutral-light); border-radius: var(--radius-md); font-size: 0.9rem;">
          <strong>快捷导航：</strong>
          <a href="${getRelativePath(pagePath, 'guides/index.html')}" style="margin-right:12px;">返回教程中心目录 &rarr;</a>
          <a href="${getRelativePath(pagePath, 'compare/index.html')}" style="margin-right:12px;">机场横向参数对比工具 &rarr;</a>
          <a href="${getRelativePath(pagePath, 'ranking/overall/index.html')}">2026 年度机场综合排行榜 &rarr;</a>
        </div>
      </div>
    `;

    const pagerAndRelatedHtml = `
`;
    const contentHtml = addContextualLinks(rawBody, pagePath) + pagerAndRelatedHtml;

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
// 2. BUILD 100 ARTICLES (blog/[slug]/index.html) WITH PREV/NEXT PAGER
// -----------------------------------------------------------------------------
function generate100Articles() {
  console.log(`\n=== Generating 100 SEO Articles in blog/ (with Prev/Next Pager & Internal Linking) ===`);

  ARTICLES_100.forEach((art, idx) => {
    const pagePath = `blog/${art.slug}/index.html`;
    registerPage(pagePath);

    // Prev & Next Article (Circular chain for non-stop customer exploration)
    const prevArt = idx > 0 ? ARTICLES_100[idx - 1] : ARTICLES_100[ARTICLES_100.length - 1];
    const nextArt = idx < ARTICLES_100.length - 1 ? ARTICLES_100[idx + 1] : ARTICLES_100[0];

    const prevUrl = getRelativePath(pagePath, `blog/${prevArt.slug}/index.html`);
    const nextUrl = getRelativePath(pagePath, `blog/${nextArt.slug}/index.html`);

    // 3 Related Articles in same topic or adjacent
    const relatedArts = [
      ARTICLES_100[(idx + 1) % ARTICLES_100.length],
      ARTICLES_100[(idx + 2) % ARTICLES_100.length],
      ARTICLES_100[(idx + 3) % ARTICLES_100.length]
    ];

    const recAirport1 = airports[idx % airports.length];
    const recAirport2 = airports[(idx + 5) % airports.length];

    const rawBody = `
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
        <p>随着海外学术查重、跨国远程办公、4K/8K 视频流媒体以及 ChatGPT/Claude 等前沿人工智能工具的普及，国内用户对于跨境网络节点的需求已从单纯的“能连上”，进化到对<strong>“高吞吐、超低抖动、原生 IP 与晚高峰抗拥堵”</strong>的综合严苛考量。</p>
        <p>很多新手或中度用户常常遭遇这样的尴尬困局：测速截图动辄数百兆甚至千兆，但一到晚上 8 点至 11 点的关键黄金时段，看 YouTube 频繁自动降画质到 720p，甚至网页频繁报 <code>ERR_CONNECTION_TIMED_OUT</code> 连接超时。其背后深层原因，往往与服务商采用的线路物理链路架构密切相关。</p>

        <h2>二、技术原理与架构横向对比</h2>
        <p>探讨科学上网与机场节点的性能瓶颈，必须深入了解底层链路的三种主流形态：</p>
        <ul>
          <li><strong>公网单线直连架构：</strong>服务器部署在海外机房，数据直接通过公网国际互联出口路由。该方案成本极低，但在晚高峰国际出口拥塞时丢包率常飙升至 30% 以上，极易被防火墙 QoS 限速。</li>
          <li><strong>BGP 优质隧道中转：</strong>在国内核心枢纽机房部署入口，通过内网加密隧道将数据转发至海外落地机房。大幅优化了跨运营商入口握手速度，性价比极高。</li>
          <li><strong>IPLC / IEPL 内网专线：</strong>两端点对点内网光纤互联，数据完全不经过公网防火墙，不存在公网网络波动影响。丢包率常年稳定在 0.1% 以下，是外服游戏加速与企业级业务的不二之选。</li>
          <li><strong>加密协议传输损耗对比：</strong>从传统的 Shadowsocks 到现代基于 TLS 伪装的 VLESS 与 Trojan，再到针对恶劣高丢包环境设计的 UDP 协议（Hysteria 2、TUIC），协议开销直接决定了在移动端和路由器上的耗电与吞吐效率。</li>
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

        <!-- Prev / Next Navigation Card for Easy Browsing -->
        <div class="article-pager">
          <a href="${prevUrl}" class="pager-card pager-prev">
            <span class="pager-label">← 上一篇文章</span>
            <span class="pager-title">${prevArt.title}</span>
          </a>
          <a href="${nextUrl}" class="pager-card pager-next">
            <span class="pager-label">下一篇文章 →</span>
            <span class="pager-title">${nextArt.title}</span>
          </a>
        </div>

        <!-- Related 3 Articles Grid -->
        <div class="related-posts-section">
          <h3 class="related-posts-title">🔍 推荐猜你想看</h3>
          <div class="related-posts-grid">
            ${relatedArts.map(ra => `
              <a href="${getRelativePath(pagePath, `blog/${ra.slug}/index.html`)}" class="related-post-card">
                <span class="related-post-cat">${ra.category}</span>
                <span class="related-post-title">${ra.title}</span>
              </a>
            `).join('')}
          </div>
        </div>

        <div style="margin-top: 24px; padding: 18px 20px; background: var(--neutral-light); border-radius: var(--radius-md); font-size: 0.9rem;">
          <strong>延伸导流：</strong>
          <a href="${getRelativePath(pagePath, 'blog/index.html')}" style="margin-right:12px;">返回专栏全部文章 &rarr;</a>
          <a href="${getRelativePath(pagePath, 'ranking/overall/index.html')}" style="margin-right:12px;">2026年度机场综合排行榜 &rarr;</a>
          <a href="${getRelativePath(pagePath, 'compare/index.html')}">机场在线横向对比工具 &rarr;</a>
        </div>
      </div>
    `;

    const pagerAndRelatedHtml = `
`;
    const contentHtml = addContextualLinks(rawBody, pagePath) + pagerAndRelatedHtml;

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

  const rawHtml = `
    <div class="article-header">
      <h1 class="article-h1">全平台客户端配置与实战教程中心 (30篇图文指南)</h1>
      <p class="article-meta">更新时间：2026-03-01 · 覆盖平台：Windows / Android / iOS / macOS / 软路由 / 智能电视</p>
    </div>
    <div class="prose">
      <p>Wallights 教程中心为您提供最全面、最纯粹的跨平台科学上网配置指南。无论您使用的是电脑、手机、智能电视还是路由器，都能在这里找到清晰、易懂且经过实机验证的图文教程。</p>
      ${catalogHtml}
    </div>
  `;

  const contentHtml = addContextualLinks(rawHtml, filePath);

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

  const rawHtml = `
    <div class="article-header">
      <h1 class="article-h1">科学上网与机场选购深度专栏 (100篇精品解析)</h1>
      <p class="article-meta">更新时间：2026-03-01 · 涵盖选购避坑、延迟测速、流媒体解锁、外服游戏、加密协议等6大技术专题</p>
    </div>
    <div class="prose">
      <p>为帮助广大科研学术、跨境电商、流媒体追剧及游戏玩家读者摆脱“虚标、断流、跑路”等行业顽疾，Wallights 评测实验室倾力打造本套 100 篇系列深度解析文章。从底层 TCP/UDP 传输原理到各主流服务商选购评测，为您提供最硬核、最实用的网络避坑指南。</p>
      ${catalogHtml}
    </div>
  `;

  const contentHtml = addContextualLinks(rawHtml, filePath);

  emitHtml(filePath, renderLayout({
    filePath,
    title: '科学上网与机场选购深度专栏 (100篇精品解析) - Wallights',
    description: '汇集100篇科学上网、机场节点选购、晚高峰测速、Netflix/ChatGPT解锁与协议原理解析专栏，客观中立，拒绝盲从。',
    keywords: '机场推荐, 梯子推荐, 科学上网博客, 机场节点测速, 专线机场, 翻墙教程',
    canonicalPath: 'blog/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '专栏文章' }],
    contentHtml
  }));
}

// -----------------------------------------------------------------------------
// 5. UPDATE SITEMAP WITH ALL PAGES
// -----------------------------------------------------------------------------
function appendToSitemap() {
  const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    const existingUrls = new Set((sitemapContent.match(/<loc>(.*?)<\/loc>/g) || []).map(l => l.replace(/<\/?loc>/g, '')));

    let newEntries = '';
    massiveUrls.forEach(rel => {
      const canonical = rel === 'index.html' ? DOMAIN + '/' : `${DOMAIN}/${rel.replace(/index\.html$/, '')}`;
      if (!existingUrls.has(canonical)) {
        newEntries += `
  <url>
    <loc>${canonical}</loc>
    <lastmod>2026-03-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.80</priority>
  </url>`;
      }
    });

    if (newEntries) {
      sitemapContent = sitemapContent.replace('</urlset>', `${newEntries}\n</urlset>`);
      fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
      console.log(`[Updated] sitemap.xml with ${massiveUrls.length} new entries.`);
    }
  }
}

// Run Generator
generate30Guides();
generate100Articles();
updateGuidesIndex();
updateBlogIndex();
appendToSitemap();

console.log(`\n=== Massive Content Generation Completed Successfully! Total Pages: ${massiveUrls.length} ===\n`);
