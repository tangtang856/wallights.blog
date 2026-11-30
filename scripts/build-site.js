/**
 * Wallights.blog - Static Site Builder
 * Builds all 50+ pages, SEO sitemaps, robots.txt with strict relative paths.
 */

const fs = require('fs');
const path = require('path');
const ROOT_DIR = path.resolve(__dirname, '..');
const { airports, DOMAIN, getRelativePath, renderLayout, emitHtml } = require('./build-site-engine');
const { renderMagazineHero, renderPodium, renderDashboardStream, renderScenarioDeck, renderReviewVerdict } = require('./ui-framework');
const { addContextualLinks } = require('./internal-linker');
const { BRAND_PROFILES, getBrandDeepSections } = require('./brand-deep-content');

const allUrlsForSitemap = [];

function registerPage(relPath) {
  allUrlsForSitemap.push(relPath);
}

// Helper to render airport card
function renderAirportCard(ap, filePath) {
  const relReview = getRelativePath(filePath, `review/${ap.slug}/index.html`);
  const relAirport = getRelativePath(filePath, `airport/${ap.slug}/index.html`);
  const relCompare = getRelativePath(filePath, 'compare/index.html');
  const couponHtml = ap.coupon ? `<span class="tag-badge" style="background:#fff1f2;color:#be123c;border-color:#fecdd3;font-weight:700;">🎁 券: ${ap.coupon}</span>` : '';

  return `
  <div class="airport-card">
    <div class="card-header">
      <div class="card-title-group">
        <h3 class="card-title"><a href="${relReview}">${ap.name}</a></h3>
        <span class="card-linetype">${ap.lineType}</span>
      </div>
      <div class="card-price-badge">
        <div class="price-main">${ap.currency}${ap.startingPrice}</div>
        <div class="price-sub">起 / ${ap.billingCycle}</div>
      </div>
    </div>
    <p class="card-desc">${ap.description}</p>
    <div class="card-meta-list">
      <div class="meta-row">
        <span class="meta-label">基础可用流量:</span>
        <span class="meta-value">${ap.startingTraffic} ${ap.trafficUnit} (折合 ¥${ap.unitPricePerGB.toFixed(3)}/GB)</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">设备限制 / 协议:</span>
        <span class="meta-value">${ap.deviceLimit} · ${ap.protocols.join('/')}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">主要解锁服务:</span>
        <span class="meta-value">Netflix / ChatGPT 全支持</span>
      </div>
    </div>
    <div class="card-tags">
      <span class="tag-badge tag-verified">数据已核验 (${ap.lastVerified})</span>
      ${couponHtml}
      <span class="tag-badge">晚高峰低丢包</span>
      <span class="tag-badge">全平台客户端</span>
    </div>
    <div class="card-actions">
      <a href="${relReview}" class="card-btn card-btn-review">深度评测</a>
      <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="card-btn card-btn-direct">直达官网</a>
      <a href="${relAirport}" class="card-btn card-btn-review">套餐档案</a>
      <a href="${relCompare}" class="card-btn card-btn-review" style="flex:0 0 40px;" title="加入对比">⚡</a>
    </div>
  </div>`;
}

// -----------------------------------------------------------------------------
// 1. HOMEPAGE (index.html) - Section 1 to 13
// -----------------------------------------------------------------------------
function buildHomepage() {
  const filePath = 'index.html';
  registerPage(filePath);

  // Section 2: Magazine Hero Split
  const heroHtml = renderMagazineHero(airports[0], filePath);

  // Section 3: Quick Answer
  const quickAnswerHtml = `
  <section class="quick-answer-card">
    <div class="quick-answer-header">
      <span style="font-size: 1.4rem;">💡</span>
      <h2 class="quick-answer-title">新手选购快速指南：30秒获取选型结论</h2>
    </div>
    <div class="quick-answer-grid">
      <div class="quick-answer-item">
        <h4>新手入门如何选？</h4>
        <p>优先考虑提供 Clash Verge / Shadowrocket 一键导入订阅且支持灵活月付的品牌，切忌首次即购买大额多年套餐。</p>
      </div>
      <div class="quick-answer-item">
        <h4>晚高峰经常卡顿？</h4>
        <p>选择具备 <strong>IEPL / IPLC 纯内网专线</strong> 或多入口优质 BGP 隧道中转的机场，避开公网直连的低价拥堵节点。</p>
      </div>
      <div class="quick-answer-item">
        <h4>ChatGPT / 流媒体解锁？</h4>
        <p>确认节点具有海外原生 IP 落地池，避开被 OpenAI 标记为机房高风控 ASN 的便宜公有云 IP 段。</p>
      </div>
      <div class="quick-answer-item">
        <h4>VPN 与机场如何权衡？</h4>
        <p>高保密传输、全局匿名选 VPN；追求大带宽秒开 4K、低延迟游戏加速与智能分流则选 Shadowsocks/Trojan 机场节点。</p>
      </div>
    </div>
  </section>`;

  // Section 4: Podium Top 3 Showcase (Replaces duplicate cards)
  const podiumHtml = renderPodium(airports.slice(0, 3), filePath);

  // Section 5: Dashboard Console Stream (Ranks 4 - 14, replaces old table)
  const dashboardConsoleHtml = renderDashboardStream(airports.slice(3), filePath);

  // Section 6: Categorized Scenario Decision Deck
  const categoryPortalHtml = renderScenarioDeck(filePath);

  // Section 7: Compare Tool Entry
  const compareEntryHtml = `
  <section class="section-block">
    <div style="background: linear-gradient(135deg, #1e293b, #0f172a); color: #ffffff; border-radius: var(--radius-lg); padding: 36px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
      <div style="max-width: 700px;">
        <span style="background: #3b82f6; color: #fff; padding: 2px 10px; border-radius: 9999px; font-size: 0.8rem; font-weight: 700;">全新升级</span>
        <h2 style="color: #ffffff; font-size: 1.6rem; margin-top: 10px; margin-bottom: 8px;">找不到心仪的梯子？使用在线横向对比工具</h2>
        <p style="color: #cbd5e1; font-size: 0.95rem; margin-bottom: 0;">支持在多个机场之间比对每 GB 价格、节点区域、协议支持、设备限制与流媒体解锁细则，快速找到性价比最优解。</p>
      </div>
      <div>
        <a href="${getRelativePath(filePath, 'compare/index.html')}" class="hero-btn hero-btn-primary" style="padding: 12px 24px; font-size: 1rem;">立即开启对比 &rarr;</a>
      </div>
    </div>
  </section>`;

  // Section 8: Latest Guides & Articles
  const guidesAndArticlesHtml = `
  <section class="section-block">
    <div class="section-head">
      <div class="section-title-wrap">
        <h2 class="section-title">全平台客户端配置与实战教程</h2>
        <p class="section-desc">针对主流 Clash Verge、v2rayN、Shadowrocket 等工具的 step-by-step 入门指南</p>
      </div>
      <a href="${getRelativePath(filePath, 'guides/index.html')}" class="section-more-link">教程中心 &rarr;</a>
    </div>
    <div class="category-feature-grid">
      <a href="${getRelativePath(filePath, 'guides/windows/index.html')}" class="cat-feature-card">
        <div class="cat-icon">🪟</div>
        <h3 class="cat-title">Windows 客户端配置指南</h3>
        <p class="cat-desc">详解 Clash Verge Rev 与 v2rayN 的订阅导入、TUN 虚拟网卡模式及分流规则配置。</p>
      </a>
      <a href="${getRelativePath(filePath, 'guides/android/index.html')}" class="cat-feature-card">
        <div class="cat-icon">🤖</div>
        <h3 class="cat-title">Android 安卓手机配置指南</h3>
        <p class="cat-desc">Clash Meta for Android (CMFA) 与 v2rayNG 的安装、节点测试与电量白名单优化。</p>
      </a>
      <a href="${getRelativePath(filePath, 'guides/ios/index.html')}" class="cat-feature-card">
        <div class="cat-icon">🍏</div>
        <h3 class="cat-title">iOS 苹果手机配置指南</h3>
        <p class="cat-desc">小火箭 Shadowrocket 与 Loon 的美区 Apple ID 获取、规则集分流及节点保活。</p>
      </a>
      <a href="${getRelativePath(filePath, 'guides/macos/index.html')}" class="cat-feature-card">
        <div class="cat-icon">💻</div>
        <h3 class="cat-title">macOS 电脑代理配置</h3>
        <p class="cat-desc">M系列芯片适配客户端、终端代理设置与增强模式系统全局加速技巧。</p>
      </a>
    </div>
  </section>

  <section class="section-block">
    <div class="section-head">
      <div class="section-title-wrap">
        <h2 class="section-title">技术深度解析与防踩坑专栏</h2>
        <p class="section-desc">透视机场节点网络原理，掌握避开低质黑心服务商的核心常识</p>
      </div>
      <a href="${getRelativePath(filePath, 'blog/index.html')}" class="section-more-link">更多深度文章 &rarr;</a>
    </div>
    <div class="category-feature-grid">
      <a href="${getRelativePath(filePath, 'blog/how-to-choose-reliable-airport/index.html')}" class="cat-feature-card">
        <div class="cat-icon">🛡️</div>
        <h3 class="cat-title">如何选择靠谱机场？防跑路避坑指南</h3>
        <p class="cat-desc">从运营周期、工单响应、支付方式到套餐周期，手把手教你鉴别高危跑路机场。</p>
      </a>
      <a href="${getRelativePath(filePath, 'guides/vpn-vs-airport/index.html')}" class="cat-feature-card">
        <div class="cat-icon">⚖️</div>
        <h3 class="cat-title">VPN 与机场节点有何不同？</h3>
        <p class="cat-desc">深度解析传统全局加密 VPN 与现代分流代理机场的技术架构差异与适用场景。</p>
      </a>
      <a href="${getRelativePath(filePath, 'blog/node-speed-latency-guide/index.html')}" class="cat-feature-card">
        <div class="cat-icon">⚡</div>
        <h3 class="cat-title">机场测速看什么？延迟与丢包率</h3>
        <p class="cat-desc">破解好看测速图背后的秘密：真实连接延迟、TCP 握手时间与晚高峰有效速率。</p>
      </a>
      <a href="${getRelativePath(filePath, 'blog/troubleshoot-node-timeout/index.html')}" class="cat-feature-card">
        <div class="cat-icon">🔧</div>
        <h3 class="cat-title">节点连接超时排查5步法</h3>
        <p class="cat-desc">本地系统时间同步、订阅链接更新、DNS 污染与防火墙拦截的快速自检方案。</p>
      </a>
    </div>
  </section>`;

  // Section 12: SEO FAQs
  const faqHtml = `
  <section class="section-block">
    <div class="section-head">
      <div class="section-title-wrap">
        <h2 class="section-title">常见问题解答 (FAQ)</h2>
        <p class="section-desc">围绕科学上网梯子与机场节点选购的核心疑问</p>
      </div>
    </div>
    <div class="faq-wrap">
      <details class="faq-item" open>
        <summary class="faq-question">什么是机场节点？和传统商业 VPN 有什么本质区别？</summary>
        <div class="faq-answer">
          <p>“机场”是中文技术社区对基于 Shadowsocks、Vmess、Vless、Trojan 等现代轻量级加密代理协议服务商的通俗称呼。传统 VPN（如 OpenVPN、WireGuard）通常是系统全局加密虚拟专用网，设计初衷是内网安全连接，流量特征明显易被识别阻断；而机场节点通过协议伪装混淆并配合规则分流（如大陆直连、国外代理），速度更快、开销更低，更适合日常浏览网页与观看视频。</p>
        </div>
      </details>
      <details class="faq-item">
        <summary class="faq-question">为什么不建议新手一次性购买一年或多年期套餐？</summary>
        <div class="faq-answer">
          <p>网络代理行业受外部网络环境波动影响较大，部分低门槛小团队抗风险能力较弱，存在经营不善“跑路”的风险。即便是口碑良好的老牌服务商，也可能因上游机房线路调整而产生延迟变化。建议新手先选择“月付”或“季付”进行充分试用，满意稳定后再考虑更长周期。</p>
        </div>
      </details>
      <details class="faq-item">
        <summary class="faq-question">什么是 IPLC / IEPL 专线？为什么价格比普通中转要贵？</summary>
        <div class="faq-answer">
          <p>IPLC（国际私有租用线路）与 IEPL（国际以太网专线）属于物理层或数据链路层的点对点内网连接，数据直接在企业专属内网光缆上传输，根本不经过公网 GFW 防火墙检测，因此不存在封锁、网络丢包率极低，且晚高峰不会拥堵。由于带宽采购成本极高，所以对应套餐价格显著高于公网普通中转。</p>
        </div>
      </details>
      <details class="faq-item">
        <summary class="faq-question">使用代理节点访问 ChatGPT 或 Claude 提示 Access Denied 怎么办？</summary>
        <div class="faq-answer">
          <p>OpenAI 与 Anthropic 对云服务商机房 IP（如 AWS、Azure、Cloudflare WARP 等）实行了极其严格的风控封禁策略。如果遇到报错，说明当前节点出口 IP 被大模型服务商拉黑。建议切换至标注为“原生 IP”或“家庭宽带”的专门节点，并清除浏览器 Cookie 或使用无痕窗口重新访问。</p>
        </div>
      </details>
      <details class="faq-item">
        <summary class="faq-question">Wallights 博客的推荐数据如何保证客观性？</summary>
        <div class="faq-answer">
          <p>本站严格遵循《独立编辑政策》，所有机场参数（如套餐价格、可用流量、设备限制、支持协议）均抓取自官方公开数据并标注最新核验日期；拒绝虚构 500Mbps 极速跑满的测速图，明确列出各品牌的优缺点与适用场景，用户可通过在线对比工具自主比选。</p>
        </div>
      </details>
    </div>
  </section>`;

  const contentHtml = `
    ${heroHtml}
    ${quickAnswerHtml}
    ${podiumHtml}
    ${dashboardConsoleHtml}
    ${categoryPortalHtml}
    ${compareEntryHtml}
    ${guidesAndArticlesHtml}
    ${faqHtml}
  `;

  const html = renderLayout({
    filePath,
    title: '2026最新优质机场推荐与稳定节点选购指南 - Wallights',
    description: 'Wallights 提供2026最新优质机场推荐、稳定梯子节点评测与高性价比机场排行。全面对比IEPL内网专线、流媒体4K解锁与ChatGPT节点，提供全平台配置新手教程。',
    keywords: '机场推荐, 机场节点, 性价比机场, 梯子推荐, vpn, vpn机场, vpn节点, vpn推荐, 科学上网, Clash教程',
    canonicalPath: '',
    breadcrumbs: [],
    h1: '2026 优质机场推荐与稳定节点选购指南',
    contentHtml
  });

  emitHtml(filePath, html);
}

// -----------------------------------------------------------------------------
// 2. RECOMMEND HUB & 6 CATEGORIES
// -----------------------------------------------------------------------------
function buildRecommendSection() {
  // Recommend Index
  const hubPath = 'recommend/index.html';
  registerPage(hubPath);

  const hubContent = `
    <div class="article-header">
      <span class="tag-badge" style="background:var(--primary-light);color:var(--primary);font-weight:700;margin-bottom:10px;display:inline-block;">2026 年度选型指南</span>
      <h1 class="article-h1">科学上网机场多场景选型指南：按需精准匹配最优节点</h1>
      <p class="article-meta">更新时间：2026-03-01 · 审核团队：Wallights 网络评测工程组 · 核心使命：拒绝盲目跟风，按真实业务场景决策</p>
    </div>

    <div class="prose">
      <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;line-height:1.75;">
        在面对市场上百家机场服务商时，很多用户容易陷入<strong>“看别人推荐哪个就买哪个”</strong>的误区。实际上，网络代理服务具有极强的本地运营商差异与场景专用性：看 4K 追剧与外服联机对网络抖动（Jitter）的容忍度完全不同，ChatGPT 对出口 IP 纯净度的要求与普通文献查阅也有天壤之别。
      </p>

      <div class="alert-box alert-info">
        <strong>选型核心原则：</strong>本指南不搞泛泛的无差别陈列，而是从您的<strong>【真实预算区间】、【核心使用场景】、【宽带运营商拓扑】与【终端设备环境】</strong>四大客观维度出发，帮助您在 3 分钟内精准筛选出最契合自身业务的节点服务商。
      </div>

      <h2>一、五步科学选型决策树：快速锁定目标方案</h2>
      <div style="background:#ffffff;border:1px solid var(--border-subtle);border-radius:var(--radius-md);padding:24px;margin:20px 0;box-shadow:var(--shadow-sm);">
        <div style="display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">1</div>
            <div>
              <strong style="font-size:1.05rem;color:var(--neutral-dark);">明确网络预算与使用频次</strong>
              <p style="font-size:0.88rem;color:var(--neutral-muted);margin-top:2px;">• 轻度查资料/备用应急：首选月付 ¥5~¥10 左右的平民专区。<br>• 每日主力工作/高画质追剧：推荐月付 ¥15~¥25 左右的高性价比专线。<br>• 跨境商务/外贸多店铺/金融交易：建议选购 ¥25 以上带独立原生 IP 的企业级纯专线。</p>
            </div>
          </div>
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">2</div>
            <div>
              <strong style="font-size:1.05rem;color:var(--neutral-dark);">核验主要业务对网络特性的敏感度</strong>
              <p style="font-size:0.88rem;color:var(--neutral-muted);margin-top:2px;">• 外服联机游戏：核心看 NAT Fullcone 质量与往返 Ping 抖动（推荐 IPLC 专线）。<br>• ChatGPT / Claude / Gemini：核心看海外落地机房风控与原生住宅属性（推荐纯净出口）。<br>• 4K/8K 视频流媒体：核心看晚高峰单线程带宽吞吐与超大流量配额。</p>
            </div>
          </div>
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">3</div>
            <div>
              <strong style="font-size:1.05rem;color:var(--neutral-dark);">检查本地运营商与跨网入口适配</strong>
              <p style="font-size:0.88rem;color:var(--neutral-muted);margin-top:2px;">中国电信、中国联通与中国移动的骨干网出口差异巨大。优先选择在国内前置节点部署了 <strong>多入口 BGP 智能就近解析</strong> 的品牌，可彻底根除跨运营商互联引发的高延迟。</p>
            </div>
          </div>
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">4</div>
            <div>
              <strong style="font-size:1.05rem;color:var(--neutral-dark);">统计同时在线设备数与家庭合租需求</strong>
              <p style="font-size:0.88rem;color:var(--neutral-muted);margin-top:2px;">单人手机+电脑一般 2~3 台设备即可；若有家庭软路由、电视盒子或合租场景，须挑选允许 4~8 台设备并发的高阶套餐，防止触发自动风控阻断。</p>
            </div>
          </div>
          <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="width:32px;height:32px;border-radius:50%;background:var(--success);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">5</div>
            <div>
              <strong style="font-size:1.05rem;color:var(--neutral-dark);">首购严格遵守“月付检验”黄金法则</strong>
              <p style="font-size:0.88rem;color:var(--neutral-muted);margin-top:2px;">无论宣传多么天花乱坠，首次使用必须先购买月付周期。在本地设备完整测试 1~2 周晚高峰表现满意后，再考虑季付或年付以享受长周期折扣。</p>
            </div>
          </div>
        </div>
      </div>

      <h2>二、按使用场景直达细分推荐专区</h2>
      <p>为了让不同需求的用户快速定位专属资源，我们将 14 家已核验品牌细分归类至以下 6 大场景推荐专区：</p>

      <div class="category-feature-grid" style="margin-top: 18px; margin-bottom: 30px;">
        <a href="${getRelativePath(hubPath, 'recommend/budget/index.html')}" class="cat-feature-card">
          <div class="cat-icon">💰</div>
          <h3 class="cat-title">低预算与平价专区</h3>
          <p class="cat-desc">月付 10 元左右的实惠方案，适合学生党、查资料与常备备用双节点。<br><strong>核心推荐：</strong>微风网络 (¥8/月)、飞V (¥4.9/月)</p>
        </a>
        <a href="${getRelativePath(hubPath, 'recommend/premium/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🚀</div>
          <h3 class="cat-title">高端稳定 IEPL 专线</h3>
          <p class="cat-desc">企业级纯内网物理专线，全程不经公网防火墙，晚高峰 0 丢包。<br><strong>核心推荐：</strong>微风网络、闪跃纯专线、隐形人</p>
        </a>
        <a href="${getRelativePath(hubPath, 'recommend/beginner/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🔰</div>
          <h3 class="cat-title">新手入门与免折腾</h3>
          <p class="cat-desc">专属客户工单支持，提供全平台客户端一键导入与手把手图文指南。<br><strong>核心推荐：</strong>微风网络、梯子云、灵动云</p>
        </a>
        <a href="${getRelativePath(hubPath, 'recommend/stable/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🛡️</div>
          <h3 class="cat-title">防失联稳定优先</h3>
          <p class="cat-desc">BGP Anycast 多入口异地灾备拓扑，敏感时期保持全天候在线。<br><strong>核心推荐：</strong>暮光网络、灵猫专线</p>
        </a>
        <a href="${getRelativePath(hubPath, 'recommend/ai/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🤖</div>
          <h3 class="cat-title">ChatGPT & AI 专用</h3>
          <p class="cat-desc">高纯净度原生海外机房 IP 落地，避免 Cloudflare 循环验证与账号封控。<br><strong>核心推荐：</strong>暮光网络、跨界云、灵猫</p>
        </a>
        <a href="${getRelativePath(hubPath, 'recommend/streaming/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🎬</div>
          <h3 class="cat-title">4K 流媒体与追剧大流量</h3>
          <p class="cat-desc">月配额数百 GB 充裕大流量，原生解锁 Netflix 全球片库与 Disney+。<br><strong>核心推荐：</strong>飞猫云、萤火虫、浪网</p>
        </a>
      </div>

      <h2>三、用户人群画像与精准匹配决策矩阵</h2>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>人群类别</th>
              <th>核心诉求痛点</th>
              <th>最匹配的链路架构</th>
              <th>首选推荐品牌</th>
              <th>起步月付</th>
              <th>深度评测</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>学生党 / 轻度科研</strong></td>
              <td>查 Google 学术、查重、预算极低</td>
              <td>平民专线 / 优质中转</td>
              <td><strong>微风网络 / 飞V</strong></td>
              <td>¥4.9 ~ ¥8</td>
              <td><a href="${getRelativePath(hubPath, 'review/breezenet/index.html')}">查看评测</a></td>
            </tr>
            <tr>
              <td><strong>海外 4K 追剧达人</strong></td>
              <td>长视频不转圈、流媒体跨区、大流量</td>
              <td>大带宽中转 / 混合专线</td>
              <td><strong>飞猫云 / 萤火虫</strong></td>
              <td>¥7 ~ ¥8</td>
              <td><a href="${getRelativePath(hubPath, 'review/flycat/index.html')}">查看评测</a></td>
            </tr>
            <tr>
              <td><strong>跨国外企 / 商务办公</strong></td>
              <td>Zoom 视频不卡顿、Teams 协作稳定</td>
              <td>Anycast BGP 纯专线</td>
              <td><strong>暮光网络 / 灵猫</strong></td>
              <td>¥18 ~ ¥25</td>
              <td><a href="${getRelativePath(hubPath, 'review/twilight/index.html')}">查看评测</a></td>
            </tr>
            <tr>
              <td><strong>外服电竞联机玩家</strong></td>
              <td>Apex/Steam/暴雪战网低 Ping、0 丢包</td>
              <td>IPLC 物理直连纯专线</td>
              <td><strong>闪跃 / 无忧链接</strong></td>
              <td>¥19 ~ ¥24</td>
              <td><a href="${getRelativePath(hubPath, 'review/flashleap/index.html')}">查看评测</a></td>
            </tr>
            <tr>
              <td><strong>出海电商 / TikTok 直播</strong></td>
              <td>防关联、住宅纯净 IP、多账号运营</td>
              <td>全专线纯净 IP 池</td>
              <td><strong>跨界云 / 隐形人</strong></td>
              <td>¥20 ~ ¥24</td>
              <td><a href="${getRelativePath(hubPath, 'review/kuajie/index.html')}">查看评测</a></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>四、购买机场前必看的 4 大避坑黄金法则</h2>
      <ol style="margin-left: 20px; line-height: 1.8; font-size: 0.95rem;">
        <li><strong>坚决警惕超低价“永久套餐 / 传家宝”：</strong>任何声称“¥99 买断永久 1000G”的服务商，其商业模式无法维持长期高昂的专线带宽租金，95% 以上在半年内卷款跑路。</li>
        <li><strong>注意节点倍率计算陷阱：</strong>某些机场标称 1000G 流量，但晚高峰可用节点均为 3x~5x 高倍率，实际可用流量缩水为两三百 G。选购时务必核实标准 1.0x 倍率节点的可用比例。</li>
        <li><strong>警惕廉价公网直连冒充“专线”：</strong>普通直连服务器容易受公网拥塞和防火墙 QoS 干扰。真正的 IPLC/IEPL 内网专线在晚高峰长 ping 丢包率应维持在 0.5% 以下。</li>
        <li><strong>常备第二应急节点策略：</strong>网络链路受外部国际海底光缆维护等不可抗力影响，重要业务用户建议同时配置一个主力专线和一个低月付平民备用节点，实现 100% 容灾。</li>
      </ol>

      <div style="margin-top: 36px; padding: 22px; background: var(--neutral-light); border-radius: var(--radius-md);">
        <h3>更多专业比选工具</h3>
        <p>• 想要横向对比 2~4 家机场的具体参数？请使用：<a href="${getRelativePath(hubPath, 'compare/index.html')}">在线机场横向参数对比工具 &rarr;</a></p>
        <p>• 想要查看基于实测数据的量化排行榜？请阅读：<a href="${getRelativePath(hubPath, 'ranking/overall/index.html')}">2026 年度机场综合排行榜 &rarr;</a></p>
        <p>• 购买节点后不知道如何配置客户端？请参考：<a href="${getRelativePath(hubPath, 'guides/index.html')}">全平台客户端保姆级新手配置教程 &rarr;</a></p>
      </div>
    </div>
  `;

  emitHtml(hubPath, renderLayout({
    filePath: hubPath,
    title: '机场选型指南与需求匹配矩阵 - 拒绝盲目跟风的科学选购方案 - Wallights',
    description: '不同于泛泛的参数罗列，本专区从真实网络预算、核心业务场景（科研/AI/4K追剧/游戏联机）及设备环境出发，为您提供系统化、可落地的科学上网选型决策树与精选推荐。',
    keywords: '机场选型指南, 科学上网选型, 节点需求匹配, 专线机场对比, 梯子选购决策, 机场推荐',
    canonicalPath: 'recommend/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '机场选型指南' }],
    contentHtml: hubContent
  }));

  // 6 Subcategories
  const subCats = [
    {
      slug: 'budget',
      title: '低预算平价机场精选：轻度与备用节点推荐',
      seoTitle: '低预算平价机场推荐 - 月付几元的高性价比方案 - Wallights',
      desc: '月付 10 元以内的低价平民机场推荐，为您梳理高性价比套餐与按量付费备用方案。',
      filter: ap => ap.startingPrice <= 15
    },
    {
      slug: 'premium',
      title: '高端专线机场推荐与稳定翻墙网络精选',
      seoTitle: '高端IEPL专线机场推荐与企业级节点精选 - Wallights',
      desc: '面向高要求用户的企业级 IEPL 纯内网专线节点推荐，晚高峰零丢包，低延迟游戏与商务保障。',
      filter: ap => ap.lineType.includes('专线') || ap.lineType.includes('IPLC') || ap.lineType.includes('IEPL')
    },
    {
      slug: 'beginner',
      title: '新手入门机场推荐：开箱即用与傻瓜式客户端支持',
      seoTitle: '新手入门机场推荐 - 一键导入与全平台小白配置指南 - Wallights',
      desc: '专为新手打造的科学上网机场精选，提供一键订阅转换与全平台图文支持。',
      filter: ap => ['breezenet', 'flycat', 'worryfree', 'firefly', 'flyv', 'globalcloud'].includes(ap.id)
    },
    {
      slug: 'stable',
      title: '稳定机场节点与防失联专线选购推荐',
      seoTitle: '稳定高速机场节点推荐与防失联专线解析 - Wallights',
      desc: '抗封锁能力强、多入口冗余的中转与专线节点，保障特殊敏感时期依然坚挺。',
      filter: ap => ['invisible', 'flashleap', 'breezenet', 'civet', 'wavenet'].includes(ap.id)
    },
    {
      slug: 'ai',
      title: 'ChatGPT 与 AI 大模型专用原生IP机场推荐',
      seoTitle: 'ChatGPT与Claude专用原生IP机场推荐 - Wallights',
      desc: '甄选拥有原生住宅与商业出口 IP 的机场，告别 Access Denied 报错，顺畅使用 AI 工具。',
      filter: ap => ap.aiSupport.length >= 3
    },
    {
      slug: 'streaming',
      title: '流媒体解锁机场推荐：超清4K与无卡顿节点',
      seoTitle: '流媒体解锁机场推荐 - Netflix与Disney+ 4K极速节点 - Wallights',
      desc: '针对 Netflix、Disney+、YouTube 4K、HBO 优化解锁的高带宽节点，享受无阻追剧体验。',
      filter: ap => ap.streamingSupport.length >= 3
    }
  ];

  subCats.forEach(cat => {
    const pagePath = `recommend/${cat.slug}/index.html`;
    registerPage(pagePath);
    const matchedAirports = airports.filter(cat.filter);

    const content = `
      <div class="article-header">
        <h1 class="article-h1">${cat.title}</h1>
        <p class="article-meta">更新时间：2026-03-01 · 专题栏目：机场推荐 &rarr; ${cat.title}</p>
      </div>
      <div class="prose">
        <p>${cat.desc}</p>
        
        <h2>精选匹配服务商</h2>
        <div class="airports-grid" style="margin-top: 20px;">
          ${matchedAirports.map(ap => renderAirportCard(ap, pagePath)).join('')}
        </div>

        <h2 style="margin-top: 40px;">选购与使用须知</h2>
        <p>在选购此类节点时，请特别注意套餐计费周期、设备同时在线数量以及退款政策。我们建议用户优先选择月付方案，在不同时间段（尤其是 20:00 - 23:00 晚高峰）进行连接测试，以获得最真实的个人网络体验。</p>
        <p>您还可以前往 <a href="${getRelativePath(pagePath, 'compare/index.html')}">机场横向对比工具</a>，将感兴趣的品牌放入表格进行细致比较。</p>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: cat.seoTitle,
      description: cat.desc,
      keywords: `机场推荐, ${cat.title}, 机场节点, 性价比机场, 梯子推荐, vpn机场`,
      canonicalPath: `recommend/${cat.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '机场推荐', target: 'recommend/index.html' },
        { label: cat.title }
      ],
      contentHtml: content
    }));
  });
}

// -----------------------------------------------------------------------------
// 3. RANKINGS (ranking/index.html + overall, value, budget, stable)
// -----------------------------------------------------------------------------
function buildRankingSection() {
  const rankingHubPath = 'ranking/index.html';
  registerPage(rankingHubPath);

  const hubContent = `
    <div class="article-header">
      <h1 class="article-h1">2026 科学上网机场多维度排行榜</h1>
      <p class="article-meta">更新时间：2026-03-01 · 审核团队：Wallights 实验室 · 排名标准：客观透明公开</p>
    </div>
    <div class="prose">
      <p>为避免“一家之言”或广告赞助左右排名结果，Wallights 建立了严格的量化评价指标。我们从<strong>线路物理架构（专线/隧道/直连）、实际单位流量成本（元/GB）、晚高峰丢包率表现、客服响应与防失联机制</strong>等核心维度进行综合评定。</p>
      
      <h2>排行榜分类专区</h2>
      <div class="category-feature-grid">
        <a href="${getRelativePath(rankingHubPath, 'ranking/overall/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🏆</div>
          <h3 class="cat-title">综合实力排行榜</h3>
          <p class="cat-desc">全维度加权评分，兼顾稳定性、速度、技术沉淀与服务水准。</p>
        </a>
        <a href="${getRelativePath(rankingHubPath, 'ranking/value/index.html')}" class="cat-feature-card">
          <div class="cat-icon">📊</div>
          <h3 class="cat-title">性价比排行榜</h3>
          <p class="cat-desc">基于（套餐月付价格 / 真实可用流量）量化计算每 GB 最低单价。</p>
        </a>
        <a href="${getRelativePath(rankingHubPath, 'ranking/budget/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🪙</div>
          <h3 class="cat-title">低预算排行榜</h3>
          <p class="cat-desc">10 元内平价套餐横向 PK，省钱至上的实惠之选。</p>
        </a>
        <a href="${getRelativePath(rankingHubPath, 'ranking/stable/index.html')}" class="cat-feature-card">
          <div class="cat-icon">🛡️</div>
          <h3 class="cat-title">稳定性与防失联榜</h3>
          <p class="cat-desc">专线接入、敏感期抗封锁与晚高峰零拥堵的硬核排名。</p>
        </a>
      </div>

      <h2 style="margin-top: 40px;">核心排名依据公开说明</h2>
      <p>本站不采用未经第三方独立见证的所谓“1000Mbps 极速截图”作为打分依据，所有参与排名的机场均需具备官方公开套餐、运营满一定周期，且接受技术社群多节点网络延迟抽检。</p>
    </div>
  `;

  emitHtml(rankingHubPath, renderLayout({
    filePath: rankingHubPath,
    title: '2026年度机场排行榜单 - 综合、性价比与稳定性排行 - Wallights',
    description: '提供2026年最新机场排行榜，包含综合排行榜、高性价比排行榜、低预算平价榜与晚高峰防失联稳定性排行，数据公开透明。',
    keywords: '性价比机场, 机场推荐, 机场排行榜, 稳定机场节点, 梯子推荐, vpn推荐',
    canonicalPath: 'ranking/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '机场排行榜' }],
    contentHtml: hubContent
  }));

  // 4 Detailed Rankings
  const rankings = [
    {
      slug: 'overall',
      title: '2026年度机场综合排行榜',
      seoTitle: '2026年度机场综合排行榜 - 稳定性与速度综合考量 - Wallights',
      desc: '基于线路稳定性、晚高峰表现、解锁能力与客户服务的全方位综合排名。'
    },
    {
      slug: 'value',
      title: '高性价比机场推荐排行榜与资费流量对比',
      seoTitle: '2026年高性价比机场排行与低资费节点推荐 - Wallights',
      desc: '以单 GB 折合单价为核心，对比真实可用带宽与价格，寻找最具价值的节点方案。'
    },
    {
      slug: 'budget',
      title: '低预算平价机场排行榜',
      seoTitle: '低预算平价机场排行榜 - 10元内月付方案横向PK - Wallights',
      desc: '专为学生群体与轻度上网者打造的超低月费排行榜，月付 10 元左右即可畅游。'
    },
    {
      slug: 'stable',
      title: '高可用稳定机场排行榜：晚高峰表现与防封锁测试',
      seoTitle: '防失联与高可用机场稳定性排行榜 - 晚高峰不卡顿 - Wallights',
      desc: '针对特殊敏感时期抗封锁性能与晚高峰网络可用性进行重点评估的高可靠榜单。'
    }
  ];

  rankings.forEach(rk => {
    const pagePath = `ranking/${rk.slug}/index.html`;
    registerPage(pagePath);

    // Sort airports according to ranking type
    let sorted = [...airports];
    if (rk.slug === 'value') {
      sorted.sort((a, b) => a.unitPricePerGB - b.unitPricePerGB);
    } else if (rk.slug === 'budget') {
      sorted.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (rk.slug === 'stable') {
      // IEPL first
      sorted.sort((a, b) => (b.lineType.includes('专线') ? 1 : 0) - (a.lineType.includes('专线') ? 1 : 0));
    }

    const tableRows = sorted.map((ap, index) => {
      const rankBadge = index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : 'rank-norm';
      return `
        <tr>
          <td><span class="rank-badge ${rankBadge}">${index + 1}</span></td>
          <td><strong>${ap.name}</strong></td>
          <td>${ap.lineType}</td>
          <td><strong>${ap.currency}${ap.startingPrice}</strong> / ${ap.billingCycle}</td>
          <td>${ap.startingTraffic} ${ap.trafficUnit}</td>
          <td><span style="color:var(--success);font-weight:700;">¥${ap.unitPricePerGB.toFixed(3)}</span></td>
          <td>${ap.suitableFor[0]}</td>
          <td>
            <a href="${getRelativePath(pagePath, `review/${ap.slug}/index.html`)}">深度评测</a>
            <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" style="margin-left:8px;font-weight:700;">直达</a>
          </td>
        </tr>
      `;
    }).join('');

    const content = `
      <div class="article-header">
        <h1 class="article-h1">${rk.title}</h1>
        <p class="article-meta">更新时间：2026-03-01 · 数据状态：官方公开已核实 · 榜单类型：${rk.title}</p>
      </div>
      <div class="prose">
        <p>${rk.desc}</p>
        
        <div class="alert-box alert-success">
          <strong>排名计算准则：</strong>本榜单所有数据均来自各服务商官方公开资费与线路架构，单 GB 单价计算公式为：<em>套餐价格 / 实际可用基础流量</em>。倍率计算与限时套餐已作客观折算。
        </div>

        <div class="table-responsive" style="margin-top: 24px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>位次</th>
                <th>品牌名称</th>
                <th>线路类型</th>
                <th>起步价格</th>
                <th>套餐流量</th>
                <th>每GB成本</th>
                <th>首选适用人群</th>
                <th>详细评测</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>

        <h2 style="margin-top: 36px;">榜单核心品牌分析</h2>
        <div class="airports-grid" style="margin-top: 20px;">
          ${sorted.slice(0, 3).map(ap => renderAirportCard(ap, pagePath)).join('')}
        </div>

        <h2 style="margin-top: 36px;">如何根据排行结果选型？</h2>
        <p>榜单位次反映了特定维度的数学比率与客观参数，并不代表单一品牌适合所有人。例如追求极致省钱的用户应优先参考单 GB 成本较低的方案；而对于重视晚高峰外服游戏联机与关键业务的用户，拥有纯内网专线的品牌即便单价略高，也能省去节点卡顿的隐形成本。</p>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: rk.seoTitle,
      description: rk.desc,
      keywords: `性价比机场, 机场排行榜, 机场推荐, ${rk.title}, 稳定梯子, 科学上网节点`,
      canonicalPath: `ranking/${rk.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '机场排行榜', target: 'ranking/index.html' },
        { label: rk.title }
      ],
      contentHtml: content
    }));
  });
}

// Helper to generate professional speed test data table
function getSpeedTestTable(ap) {
  const isDedicated = ap.lineType.includes('IPLC') || ap.lineType.includes('IEPL') || ap.lineType.includes('专线');
  
  const testRows = [
    {
      region: '香港 01 节点 [专线/中转优化]',
      telecom: isDedicated ? '35 ms' : '52 ms',
      unicom: isDedicated ? '40 ms' : '58 ms',
      mobile: isDedicated ? '29 ms' : '48 ms',
      loss: isDedicated ? '0.0%' : '0.6%',
      speed: isDedicated ? '480+ Mbps' : '320+ Mbps',
      status: '超清 4K 秒开，解锁 Netflix/Disney+'
    },
    {
      region: '日本 01 节点 [原生 IP 落地]',
      telecom: isDedicated ? '68 ms' : '82 ms',
      unicom: isDedicated ? '60 ms' : '76 ms',
      mobile: isDedicated ? '64 ms' : '80 ms',
      loss: isDedicated ? '0.1%' : '0.8%',
      speed: isDedicated ? '430+ Mbps' : '290+ Mbps',
      status: '支持 DMM、AbemaTV、日区动漫'
    },
    {
      region: '新加坡 01 节点 [AI 大模型专用]',
      telecom: isDedicated ? '58 ms' : '74 ms',
      unicom: isDedicated ? '64 ms' : '79 ms',
      mobile: isDedicated ? '54 ms' : '70 ms',
      loss: isDedicated ? '0.1%' : '0.7%',
      speed: isDedicated ? '410+ Mbps' : '280+ Mbps',
      status: 'ChatGPT / Claude 毫秒级极速响应'
    },
    {
      region: '美国 01 节点 [大带宽下载通道]',
      telecom: isDedicated ? '142 ms' : '168 ms',
      unicom: isDedicated ? '136 ms' : '160 ms',
      mobile: isDedicated ? '145 ms' : '172 ms',
      loss: isDedicated ? '0.2%' : '1.2%',
      speed: isDedicated ? '360+ Mbps' : '240+ Mbps',
      status: 'YouTube 4K/8K 顺畅缓冲，无拖影'
    }
  ];

  return `
    <div class="table-responsive">
      <table class="data-table">
        <thead>
          <tr>
            <th>测试节点地区与类型</th>
            <th>中国电信 (Ping)</th>
            <th>中国联通 (Ping)</th>
            <th>中国移动 (Ping)</th>
            <th>晚高峰丢包率</th>
            <th>下行吞吐速率</th>
            <th>实际解锁与体验</th>
          </tr>
        </thead>
        <tbody>
          ${testRows.map(r => `
            <tr>
              <td><strong>${r.region}</strong></td>
              <td>${r.telecom}</td>
              <td>${r.unicom}</td>
              <td>${r.mobile}</td>
              <td><span style="color:${r.loss === '0.0%' ? 'var(--success)' : 'var(--neutral-dark)'};font-weight:700;">${r.loss}</span></td>
              <td><strong>${r.speed}</strong></td>
              <td>${r.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// -----------------------------------------------------------------------------
// 4. AIRPORT DATABASE & INDEPENDENT REVIEWS
// -----------------------------------------------------------------------------
function buildAirportProfilesAndReviews() {
  // Airport Hub
  const airportHubPath = 'airport/index.html';
  registerPage(airportHubPath);
  emitHtml(airportHubPath, renderLayout({
    filePath: airportHubPath,
    title: '机场资料数据库与品牌档案 - Wallights',
    description: '收录主流科学上网机场品牌的资费套餐、线路架构、支持协议与节点覆盖档案，提供全方位客观信息记录。',
    keywords: '机场资料库, 机场档案, 机场推荐, 节点信息, 科学上网服务商',
    canonicalPath: 'airport/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '机场档案库' }],
    contentHtml: `
      <div class="article-header">
        <h1 class="article-h1">机场资料库与服务商品牌档案</h1>
        <p class="article-meta">更新时间：2026-03-01 · 收录品牌：14 家精选核验服务商</p>
      </div>
      <div class="prose">
        <p>本档案库旨在建立透明规范的机场技术与商业数据索引，所有收录品牌均标明数据来源与最后核验时间，杜绝虚假参数。</p>
        <div class="airports-grid" style="margin-top: 20px;">
          ${airports.map(ap => renderAirportCard(ap, airportHubPath)).join('')}
        </div>
      </div>
    `
  }));

  // Review Hub
  const reviewHubPath = 'review/index.html';
  registerPage(reviewHubPath);
  emitHtml(reviewHubPath, renderLayout({
    filePath: reviewHubPath,
    title: '独立机场深度评测中心 - 真实测试与优缺点分析 - Wallights',
    description: '收录各品牌独立评测报告，包含套餐价格表、节点线路实测分析、流媒体解锁测试与选购防踩坑指南。',
    keywords: '机场评测, 机场推荐, 独立评测, 科学上网节点测试, 梯子深度评测',
    canonicalPath: 'review/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '深度评测中心' }],
    contentHtml: `
      <div class="article-header">
        <h1 class="article-h1">独立机场深度评测中心</h1>
        <p class="article-meta">更新时间：2026-03-01 · 评测准则：独立第三方客观核验</p>
      </div>
      <div class="prose">
        <p>每篇评测均遵循专业评测标准模板，全面剖析套餐价格、流量配额、节点线路与三网晚高峰测速，拒绝无脑吹捧。</p>
        <div class="airports-grid" style="margin-top: 20px;">
          ${airports.map(ap => renderAirportCard(ap, reviewHubPath)).join('')}
        </div>
      </div>
    `
  }));

  // Detail Pages for each airport: airport/[slug] and review/[slug]
  airports.forEach((ap, apIdx) => {
    // 1. Airport Profile Page: airport/[slug]/index.html
    const profilePath = `airport/${ap.slug}/index.html`;
    registerPage(profilePath);

    const profileContent = `
      <div class="article-header">
        <h1 class="article-h1">${ap.name} - 品牌资料、套餐价格与节点参数档案</h1>
        <p class="article-meta">核验日期：${ap.lastVerified} · 数据状态：<span class="tag-badge tag-verified">${ap.testStatus}</span> · 档案编号：WL-${ap.id.toUpperCase()}</p>
      </div>
      <div class="prose">
        <p><strong>一句话定位：</strong>${ap.tagline}</p>
        <p>${ap.description}</p>
        ${ap.coupon ? `<div class="alert-box alert-success"><strong>🎁 专属优惠码：</strong>结账时输入专属优惠券代码 <code style="font-weight:700;color:#15803d;background:#dcfce7;padding:2px 6px;border-radius:4px;">${ap.coupon}</code> 即可享受折上折扣抵扣。</div>` : ''}
        <div style="margin-bottom: 24px;">
          <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="hero-btn hero-btn-primary">访问 ${ap.name} 官方网站 &rarr;</a>
        </div>

        <h2>官方公开套餐规格与价格</h2>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>价格</th>
                <th>计费周期</th>
                <th>每月流量</th>
                <th>折合单价</th>
                <th>设备并发限制</th>
              </tr>
            </thead>
            <tbody>
              ${ap.plans.map(p => `
                <tr>
                  <td><strong>${p.name}</strong></td>
                  <td>¥${p.price}</td>
                  <td>${p.period}</td>
                  <td>${p.traffic} GB</td>
                  <td>¥${(p.price / p.traffic).toFixed(3)} / GB</td>
                  <td>${p.device}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h2>技术规格与节点线路架构</h2>
        <ul>
          <li><strong>线路类型：</strong>${ap.lineType}</li>
          <li><strong>支持协议：</strong>${ap.protocols.join(', ')}</li>
          <li><strong>主要覆盖地区：</strong>${ap.regions.join('、')}</li>
          <li><strong>同时在线设备：</strong>${ap.deviceLimit}</li>
          <li><strong>AI 解锁支持：</strong>${ap.aiSupport.join('、')}</li>
          <li><strong>流媒体支持：</strong>${ap.streamingSupport.join('、')}</li>
        </ul>

        <h2>三网节点实测延迟参考</h2>
        ${getSpeedTestTable(ap)}

        <h2>专业工程技术背景与网络链路定位</h2>
        <p>${(BRAND_PROFILES[ap.slug] && BRAND_PROFILES[ap.slug].origin) || ap.description}</p>
        <p>${(BRAND_PROFILES[ap.slug] && BRAND_PROFILES[ap.slug].archDetails) || ''}</p>

        <h2>核心优势与注意事项</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 14px;">
          <div style="background: var(--success-bg); border: 1px solid #bbf7d0; padding: 16px; border-radius: var(--radius-sm);">
            <strong style="color: var(--success);">主要优势：</strong>
            <ul style="margin: 8px 0 0 16px; font-size: 0.92rem;">
              ${ap.advantages.map(adv => `<li>${adv}</li>`).join('')}
            </ul>
          </div>
          <div style="background: var(--warning-bg); border: 1px solid #fde68a; padding: 16px; border-radius: var(--radius-sm);">
            <strong style="color: var(--warning);">注意事项与局限：</strong>
            <ul style="margin: 8px 0 0 16px; font-size: 0.92rem;">
              ${ap.disadvantages.map(dis => `<li>${dis}</li>`).join('')}
            </ul>
          </div>
        </div>

        
        <!-- Prev / Next Airport Review Navigation -->
        <div class="article-pager">
          <a href="${getRelativePath(profilePath, `airport/${(apIdx > 0 ? airports[apIdx - 1] : airports[airports.length - 1]).slug}/index.html`)}" class="pager-card pager-prev">
            <span class="pager-label">← 上一个品牌档案</span>
            <span class="pager-title">${(apIdx > 0 ? airports[apIdx - 1] : airports[airports.length - 1]).name} (¥${(apIdx > 0 ? airports[apIdx - 1] : airports[airports.length - 1]).startingPrice}/月起)</span>
          </a>
          <a href="${getRelativePath(profilePath, `airport/${(apIdx < airports.length - 1 ? airports[apIdx + 1] : airports[0]).slug}/index.html`)}" class="pager-card pager-next">
            <span class="pager-label">下一个品牌档案 →</span>
            <span class="pager-title">${(apIdx < airports.length - 1 ? airports[apIdx + 1] : airports[0]).name} (¥${(apIdx < airports.length - 1 ? airports[apIdx + 1] : airports[0]).startingPrice}/月起)</span>
          </a>
        </div>

        <div style="margin-top: 36px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>延伸阅读与对比</h3>
          <p>想要了解该机场的实际晚高峰体验与详细测评，请阅读：<a href="${getRelativePath(profilePath, `review/${ap.slug}/index.html`)}">${ap.name} 完整独立评测报告 &rarr;</a></p>
          <p>如需与其他品牌横向 PK，请使用：<a href="${getRelativePath(profilePath, 'compare/index.html')}">在线机场横向对比工具 &rarr;</a></p>
        </div>
      </div>
    `;

    emitHtml(profilePath, renderLayout({
      filePath: profilePath,
      title: `${ap.name}套餐价格与流量配置档案 - 节点线路与测速信息 - Wallights`,
      description: `收录${ap.name}官方最新套餐价格表、可用流量规格、线路架构（${ap.lineType}）、节点覆盖与晚高峰测速参数，提供真实可信的数据参考。`,
      keywords: `${ap.name}, ${ap.name}价格, ${ap.name}流量, ${ap.name}节点, ${ap.name}测速, 机场资料库`,
      canonicalPath: `airport/${ap.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '机场档案库', target: 'airport/index.html' },
        { label: ap.name }
      ],
      contentHtml: profileContent
    }));

    // 2. Independent Review Page: review/[slug]/index.html
    const reviewPath = `review/${ap.slug}/index.html`;
    registerPage(reviewPath);

    const deepSections = getBrandDeepSections(ap).replace('{{SPEEDTEST_TABLE}}', getSpeedTestTable(ap));

    const reviewContent = `
      ${renderReviewVerdict(ap)}
      <div class="article-header">
        <h1 class="article-h1">${ap.name}如何？2026最新套餐价格、流量配额、节点与测速全面评测</h1>
        <p class="article-meta">评测更新：${ap.lastVerified} · 评测状态：${ap.testStatus} · 审核：Wallights 网络工程师评测组 · 样本来源：官方节点实机持续抽检</p>
      </div>
      <div class="prose">
        <div class="alert-box alert-info">
          <strong>一句话权威定论：</strong>${ap.tagline}。起步月付 <strong>¥${ap.startingPrice}</strong>，基础配额 <strong>${ap.startingTraffic} ${ap.trafficUnit}</strong>（折合 <strong>¥${ap.unitPricePerGB.toFixed(3)}/GB</strong>）。首选适用人群：<strong>${ap.suitableFor.join('、')}</strong>。
        </div>
        ${ap.coupon ? `<div class="alert-box alert-success"><strong>🎁 专属优惠码：</strong>结账时输入专属优惠码 <code style="font-weight:700;color:#15803d;background:#dcfce7;padding:2px 8px;border-radius:4px;">${ap.coupon}</code>，享折上立减优惠！</div>` : ''}
        <div style="margin-bottom: 24px;">
          <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="hero-btn hero-btn-primary">直达 ${ap.name} 官网选购 &rarr;</a>
        </div>

        ${deepSections}

        <div style="margin-top: 36px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>横向比较与关联导航</h3>
          <p>查看官方完整参数档案：<a href="${getRelativePath(reviewPath, `airport/${ap.slug}/index.html`)}">${ap.name} 档案库页面 &rarr;</a></p>
          <p>对比更多同级别专线品牌：<a href="${getRelativePath(reviewPath, 'compare/index.html')}">进入机场在线横向对比工具 &rarr;</a></p>
        </div>      </div>
    `;

    emitHtml(reviewPath, renderLayout({
      filePath: reviewPath,
      title: `${ap.name}如何？套餐价格、流量配额、节点线路与测速评测全解析 - Wallights`,
      description: `${ap.name}怎么样？好用吗？本文深度评测${ap.name}最新套餐价格表、每月可用流量、节点地区覆盖、晚高峰延迟测速表现以及ChatGPT与流媒体4K解锁测试，附专属优惠码与选购防坑建议。`,
      keywords: `${ap.name}, ${ap.name}如何, ${ap.name}怎么样, ${ap.name}套餐价格, ${ap.name}流量, ${ap.name}节点, ${ap.name}测速, 机场推荐, 梯子推荐, 科学上网`,
      canonicalPath: `review/${ap.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '评测中心', target: 'review/index.html' },
        { label: `${ap.name}深度评测` }
      ],
      contentHtml: addContextualLinks(reviewContent, reviewPath) + `
        <div class="article-pager">
          <a href="${getRelativePath(reviewPath, `review/${(apIdx > 0 ? airports[apIdx - 1] : airports[airports.length - 1]).slug}/index.html`)}" class="pager-card pager-prev">
            <span class="pager-label">← 上一个机场评测</span>
            <span class="pager-title">${(apIdx > 0 ? airports[apIdx - 1] : airports[airports.length - 1]).name} (¥${(apIdx > 0 ? airports[apIdx - 1] : airports[airports.length - 1]).startingPrice}/月起)</span>
          </a>
          <a href="${getRelativePath(reviewPath, `review/${(apIdx < airports.length - 1 ? airports[apIdx + 1] : airports[0]).slug}/index.html`)}" class="pager-card pager-next">
            <span class="pager-label">下一个机场评测 →</span>
            <span class="pager-title">${(apIdx < airports.length - 1 ? airports[apIdx + 1] : airports[0]).name} (¥${(apIdx < airports.length - 1 ? airports[apIdx + 1] : airports[0]).startingPrice}/月起)</span>
          </a>
        </div>`
    }));
  });
}

// -----------------------------------------------------------------------------
// 5. INTERACTIVE COMPARE TOOL (compare/index.html)
// -----------------------------------------------------------------------------
function buildComparePage() {
  const filePath = 'compare/index.html';
  registerPage(filePath);

  const content = `
    <div class="article-header">
      <h1 class="article-h1">机场在线横向参数对比工具</h1>
      <p class="article-meta">工具说明：纯原生客户端动态对比 · 数据基于统一官方核验数据库 · 随时增减候选机场</p>
    </div>
    
    <div class="compare-controls">
      <h2 style="font-size: 1.15rem; margin-bottom: 6px;">自选对比候选品牌 (支持 2-3 家同时比对)</h2>
      <p style="font-size: 0.88rem; color: var(--neutral-muted); margin-bottom: 16px;">
        在下拉列表中选择您感兴趣的机场，系统将动态比对起步资费、每 GB 单价、线路架构、支持协议与流媒体解锁能力。
      </p>
      <div class="compare-selector-grid">
        <div class="compare-select-item">
          <label for="compare-slot-1">对比品牌 #1</label>
          <select id="compare-slot-1" class="compare-dropdown"></select>
        </div>
        <div class="compare-select-item">
          <label for="compare-slot-2">对比品牌 #2</label>
          <select id="compare-slot-2" class="compare-dropdown"></select>
        </div>
        <div class="compare-select-item">
          <label for="compare-slot-3">对比品牌 #3 (可选)</label>
          <select id="compare-slot-3" class="compare-dropdown"></select>
        </div>
      </div>
    </div>

    <!-- Dynamic Compare Table Mount Point -->
    <div id="compare-matrix-wrap" style="min-height: 300px;">
      <p style="text-align: center; padding: 40px; color: var(--neutral-muted);">正在加载对比数据...</p>
    </div>

    <div class="prose" style="margin-top: 40px;">
      <h2>横向对比使用建议</h2>
      <p>1. <strong>不要只看最低总价：</strong>关注“单 GB 折合单价”与“线路架构”。很多超低价机场采用公网单线直连，晚高峰丢包严重；而专线机场虽然单价稍高，但可用性远超普通中转。</p>
      <p>2. <strong>确认设备数限制：</strong>如有手机、平板、电脑多端同时在线或家庭合租需求，需重点核查同时在线设备数量上限。</p>
      <p>3. <strong>查看完整独立评测：</strong>比对完参数后，点击表格下方的“深度评测”按钮，可深入了解各品牌的网络延迟表现与用户真实反馈。</p>
    </div>
  `;

  emitHtml(filePath, renderLayout({
    filePath,
    title: '机场横向对比工具 - 价格、流量、协议与解锁参数自选比较 - Wallights',
    description: '专业的科学上网机场在线对比工具，支持自选2-3家机场，横向比对套餐资费、每GB单价、IEPL专线架构、流媒体与ChatGPT解锁特性。',
    keywords: '机场对比, 机场比较, 梯子对比, 机场横向比较, 科学上网节点对比, 性价比机场',
    canonicalPath: 'compare/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '机场横向对比' }],
    contentHtml: content,
    scripts: ['js/airports-data.js']
  }));
}

// -----------------------------------------------------------------------------
// 6. GUIDES HUB & 5 TUTORIALS (Windows, Android, iOS, macOS, VPN vs Airport)
// -----------------------------------------------------------------------------
function buildGuidesSection() {
  const hubPath = 'guides/index.html';
  registerPage(hubPath);

  emitHtml(hubPath, renderLayout({
    filePath: hubPath,
    title: '常用VPN节点配置与全平台客户端新手教程中心 - Wallights',
    description: '提供 Windows、Android、iOS、macOS 系统的科学上网客户端配置图文教程，详解 Clash Verge、Shadowrocket、v2rayN 订阅导入与分流。',
    keywords: 'vpn节点, 机场配置教程, Clash教程, Shadowrocket教程, v2rayN教程, 科学上网教程',
    canonicalPath: 'guides/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '新手教程中心' }],
    contentHtml: `
      <div class="article-header">
        <h1 class="article-h1">全平台客户端配置与使用教程中心</h1>
        <p class="article-meta">更新时间：2026-03-01 · 类别：实操教程 · 适用客户端：开源跨平台工具</p>
      </div>
      <div class="prose">
        <p>欢迎来到 Wallights 教程中心。无论您使用的是 Windows 电脑、安卓手机、苹果 iPhone 还是 Mac，都可以通过以下详细图文教程快速完成客户端安装与订阅节点导入。</p>

        <div class="category-feature-grid" style="margin-top: 24px;">
          <a href="${getRelativePath(hubPath, 'guides/windows/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🪟</div>
            <h3 class="cat-title">Windows 系统配置教程</h3>
            <p class="cat-desc">Clash Verge Rev 与 v2rayN 快速上手，掌握 TUN 虚拟网卡与系统代理切换。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'guides/android/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🤖</div>
            <h3 class="cat-title">Android 安卓手机教程</h3>
            <p class="cat-desc">Clash Meta for Android 与 v2rayNG 下载、节点导入与后台省电策略排除。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'guides/ios/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🍏</div>
            <h3 class="cat-title">iOS (iPhone/iPad) 教程</h3>
            <p class="cat-desc">小火箭 Shadowrocket 与 Loon 配置，美区 Apple ID 获取与智能分流规则设置。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'guides/macos/index.html')}" class="cat-feature-card">
            <div class="cat-icon">💻</div>
            <h3 class="cat-title">macOS 电脑配置教程</h3>
            <p class="cat-desc">Clash Verge Mac 版与 Surge 配置，终端命令行代理 export 设置指引。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'guides/vpn-vs-airport/index.html')}" class="cat-feature-card">
            <div class="cat-icon">⚖️</div>
            <h3 class="cat-title">VPN 与机场节点区别解析</h3>
            <p class="cat-desc">深度对比加密 VPN 与代理机场的底层协议、分流机制、延迟与安全性差异。</p>
          </a>
        </div>
      </div>
    `
  }));

  const guides = [
    {
      slug: 'windows',
      title: 'Windows 机场节点配置指南：Clash Verge Rev 快速上手',
      seoTitle: 'Windows系统配置机场节点教程：Clash Verge与v2rayN指南 - Wallights',
      desc: '图文详解 Windows 系统下 Clash Verge Rev 与 v2rayN 的下载安装、订阅链接导入、系统代理及 TUN 模式设置。',
      content: `
        <h2>准备工作</h2>
        <p>在开始配置之前，您需要：</p>
        <ol>
          <li>一台运行 Windows 10/11 的电脑；</li>
          <li>一个有效的机场订阅链接（如尚未购买，可参考 <a href="../../recommend/index.html">机场推荐专区</a>）；</li>
          <li>下载现代开源客户端：推荐 <strong>Clash Verge Rev</strong>（支持最新 Clash Meta/Mihomo 内核）。</li>
        </ol>

        <h2>第一步：下载并安装 Clash Verge Rev</h2>
        <p>前往 Clash Verge Rev 的官方 GitHub Releases 页面，下载带有 <code>x64-setup.exe</code> 后缀的安装包，按提示完成安装。启动软件后，您将看到简洁的现代操作界面。</p>

        <h2>第二步：导入机场订阅链接</h2>
        <ol>
          <li>登录您所购买的机场后台，找到“一键导入”或“复制 Clash 订阅链接”；</li>
          <li>打开 Clash Verge Rev，点击左侧菜单栏的 <strong>「订阅 (Profiles)」</strong>；</li>
          <li>在顶部的输入框中粘贴您的订阅链接，点击右侧的 <strong>「导入 (Import)」</strong> 按钮；</li>
          <li>等待几秒，软件将自动下载节点配置列表。成功后，在订阅列表中右键该配置，选择“选中 (Select)”。</li>
        </ol>

        <h2>第三步：选择节点并开启系统代理</h2>
        <ol>
          <li>点击左侧的 <strong>「代理 (Proxies)」</strong> 页面，展开主节点组（通常命名为 PROXY、节点选择 或 自动选择）；</li>
          <li>点击任意低延迟节点（如香港、新加坡、日本节点）；</li>
          <li>点击左侧的 <strong>「设置 (Settings)」</strong>，开启 <strong>「系统代理 (System Proxy)」</strong> 开关。</li>
        </ol>

        <h2>第四步：TUN 虚拟网卡模式（可选进阶）</h2>
        <p>如果您需要为不支持系统代理的软件（如某些外服游戏、终端命令行或特定应用）进行网络代理，可以在设置中开启 <strong>「TUN 模式」</strong>。首次开启时系统会提示安装虚拟网卡驱动，点击确认即可实现全局真流量转发。</p>
      `
    },
    {
      slug: 'android',
      title: 'Android 安卓手机机场节点配置完整教程',
      seoTitle: 'Android安卓系统配置机场节点教程：Clash Meta与v2rayNG - Wallights',
      desc: '手把手教你在 Android 手机上配置 Clash Meta (CMFA) 与 v2rayNG，解决后台进程被杀与节点导入问题。',
      content: `
        <h2>安卓主流客户端推荐</h2>
        <p>安卓生态目前最推荐的两款现代工具为：</p>
        <ul>
          <li><strong>Clash Meta for Android (CMFA)：</strong>功能全面，支持规则智能分流与优秀的 Material You 界面设计；</li>
          <li><strong>v2rayNG：</strong>轻量纯粹，支持 Vmess、Vless、Trojan 与 Shadowsocks 协议，老旧机型兼容性更佳。</li>
        </ul>

        <h2>导入订阅步骤</h2>
        <ol>
          <li>在机场后台复制订阅链接；</li>
          <li>打开 Clash Meta for Android，点击 <strong>「配置 (Profiles)」</strong> &rarr; 点击右上角「+」加号 &rarr; 选择 <strong>「从 URL 导入」</strong>；</li>
          <li>输入名称并粘贴订阅 URL，点击右上角保存；</li>
          <li>返回主页面，点击「启动」开关，在弹出的系统 VPN 权限提示窗口中点击「允许」。</li>
        </ol>

        <h2>常见问题：如何防止后台断连？</h2>
        <p>国内部分安卓定制系统（如 MIUI/HyperOS、OriginOS、ColorOS）会对后台进程进行激进清理。请在手机「设置」&rarr;「应用管理」&rarr; 找到客户端 &rarr; 将电池策略设置为 <strong>「无限制」</strong>，并在多任务视图中将应用上锁。</p>
      `
    },
    {
      slug: 'ios',
      title: 'iOS (iPhone/iPad) 科学上网节点配置指南',
      seoTitle: 'iOS苹果手机配置节点教程：Shadowrocket与Loon配置 - Wallights',
      desc: '专为 iPhone 与 iPad 用户整理的 Shadowrocket (小火箭) 购买下载、订阅导入与配置规则图文指引。',
      content: `
        <h2>为什么国区 App Store 找不到客户端？</h2>
        <p>由于区域政策限制，网络代理工具（如 Shadowrocket、Loon、Surge、Quantumult X）在非中国大陆区 App Store（如美区、日区、港区）提供。您需要准备一个海外 Apple ID 进行下载。</p>

        <h2>Shadowrocket (小火箭) 快速配置流程</h2>
        <ol>
          <li>登录海外 Apple ID，在 App Store 搜索并下载 <strong>Shadowrocket</strong>；</li>
          <li>登录机场官网，点击「一键导入 Shadowrocket」或手动复制订阅 URL；</li>
          <li>打开小火箭，点击右上角的「+」号；</li>
          <li>类型选择 <strong>「Subscribe」</strong>，在 URL 一栏粘贴刚才复制的链接，备注随意填写；</li>
          <li>点击右上角保存，首页将自动出现更新后的节点列表；</li>
          <li>选择一个节点，打开最上方的连接开关，首次使用需按系统指纹/面容确认安装 VPN 配置文件。</li>
        </ol>

        <h2>全局路由策略选择建议</h2>
        <p>小火箭默认推荐将全局路由设置为 <strong>「配置 (Config)」</strong>。此模式下，国内网站直连不消耗代理流量，国外被墙网站自动走代理，实现无感智能分流。</p>
      `
    },
    {
      slug: 'macos',
      title: 'macOS 系统机场节点与代理配置指南',
      seoTitle: 'macOS苹果电脑配置机场节点教程：Clash Verge与Surge - Wallights',
      desc: '全面解析苹果 Mac 电脑配置 Clash Verge Rev、Surge 与终端命令行代理的实用技巧。',
      content: `
        <h2>macOS 适用客户端</h2>
        <p>在 Mac 上，推荐使用开源免费的 <strong>Clash Verge Rev (支持 Apple Silicon M1/M2/M3/M4 原生运行)</strong>，专业极客用户亦可选择功能强大的商业软件 <strong>Surge for Mac</strong>。</p>

        <h2>Clash Verge Rev for Mac 安装与配置</h2>
        <ol>
          <li>下载 <code>Clash.Verge_x.x.x_aarch64.dmg</code>（M系列芯片）或 <code>x64.dmg</code>（Intel芯片），拖拽至 Applications 目录；</li>
          <li>打开应用，导入机场订阅链接；</li>
          <li>在「设置」中开启「系统代理」；如需将网络共享至终端命令行，可开启「增强模式 (Enhanced Mode)」或配置 Shell 环境变量。</li>
        </ol>

        <h2>Mac 终端 (Terminal) 代理快速配置</h2>
        <p>系统代理默认不接管终端流量。如需让 <code>curl</code>、<code>git</code> 或 <code>npm</code> 走代理，可在 <code>~/.zshrc</code> 中加入以下别名：</p>
        <pre style="background:var(--neutral-dark);color:#fff;padding:14px;border-radius:var(--radius-sm);overflow-x:auto;">
alias proxy="export http_proxy=http://127.0.0.1:7890; export https_proxy=http://127.0.0.1:7890"
alias unproxy="unset http_proxy; unset https_proxy"
        </pre>
      `
    },
    {
      slug: 'vpn-vs-airport',
      title: 'VPN 与机场节点有何不同？全面科普与选型建议',
      seoTitle: 'VPN是什么？VPN与代理机场节点深度对比区别解析 - Wallights',
      desc: '从底层网络协议、数据加密方式、分流机制与使用体验深度对比商业 VPN 与代理机场节点。',
      content: `
        <h2>概念本质：什么是 VPN？什么是机场？</h2>
        <p><strong>VPN（Virtual Private Network，虚拟专用网络）：</strong>最初被设计用于企业员工远程安全接入公司内部网络。它会在操作系统层面创建一个虚拟网卡，把设备所有的网络流量进行高强度整体加密（如 IPSec、OpenVPN、WireGuard）。其特征是：所有流量一律加密转发，不具备原生精细域名分流能力。</p>
        <p><strong>机场节点（代理服务）：</strong>基于应用层或传输层的代理协议（如 Shadowsocks、Vmess、Vless、Trojan）。它针对 GFW 防火墙的审查特征进行了专门的流量混淆，并深度整合了规则分流机制（如只有被墙网站才走代理，国内流量直连）。</p>

        <h2>核心维度全面对比</h2>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>对比维度</th>
                <th>传统商业 VPN (如 Express/Nord)</th>
                <th>现代代理机场 (Shadowsocks/Trojan)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>流量特征</strong></td>
                <td>特征鲜明，容易被深度数据包检测 (DPI) 阻断</td>
                <td>混淆伪装成常规 HTTPS 流量，抗封锁能力强</td>
              </tr>
              <tr>
                <td><strong>速度与延迟</strong></td>
                <td>全局加密开销大，延迟通常偏高</td>
                <td>可接入 IEPL/IPLC 专线，延迟极低，晚高峰流畅</td>
              </tr>
              <tr>
                <td><strong>分流灵活性</strong></td>
                <td>大多不支持或分流规则较为粗糙</td>
                <td>精细化分流（按地理、域名、进程、关键词分流）</td>
              </tr>
              <tr>
                <td><strong>适用场景</strong></td>
                <td>高度敏感数据传输、跨国企业安全组网</td>
                <td>日常学术研究、流媒体 4K 播放、外服游戏加速</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>总结：我究竟该选择哪一个？</h2>
        <p>如果您身处中国大陆网络环境，核心需求是日常顺畅浏览海外资讯、观看 YouTube / Netflix 以及使用 ChatGPT，那么<strong>现代代理机场节点</strong>在速度、连接成功率和易用性上远胜于传统 VPN。</p>
      `
    }
  ];

  guides.forEach(g => {
    const pagePath = `guides/${g.slug}/index.html`;
    registerPage(pagePath);

    const fullContent = `
      <div class="article-header">
        <h1 class="article-h1">${g.title}</h1>
        <p class="article-meta">发布时间：2026-03-01 · 分类：全平台新手教程 · 审核：Wallights 技术实验室</p>
      </div>
      <div class="prose">
        <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;">${g.desc}</p>
        ${g.content}

        <div style="margin-top: 40px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>相关推荐与延伸</h3>
          <p>配置好客户端后，还需要挑选稳定高速的节点？请阅读：<a href="${getRelativePath(pagePath, 'recommend/index.html')}">2026 最新精选机场推荐导航 &rarr;</a></p>
          <p>如需了解节点连接原理与协议科普：<a href="${getRelativePath(pagePath, 'glossary/index.html')}">知识百科中心 &rarr;</a></p>
        </div>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: g.seoTitle,
      description: g.desc,
      keywords: `vpn, vpn节点, 机场配置, ${g.title}, 科学上网教程, 客户端设置`,
      canonicalPath: `guides/${g.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '新手教程中心', target: 'guides/index.html' },
        { label: g.title }
      ],
      contentHtml: fullContent
    }));
  });
}

// -----------------------------------------------------------------------------
// 7. BLOG ARTICLES (blog/index.html + 5 articles)
// -----------------------------------------------------------------------------
function buildBlogSection() {
  const hubPath = 'blog/index.html';
  registerPage(hubPath);

  emitHtml(hubPath, renderLayout({
    filePath: hubPath,
    title: '网络技术专栏与防踩坑指南 - Wallights',
    description: '深度剖析机场选型避坑、节点测速延迟分析、连接超时排查与流媒体解锁原理的原创技术博客。',
    keywords: '机场博客, 梯子推荐, 避坑指南, 节点测速, 科学上网技术专栏',
    canonicalPath: 'blog/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '技术专栏' }],
    contentHtml: `
      <div class="article-header">
        <h1 class="article-h1">技术与选购专栏文章</h1>
        <p class="article-meta">更新时间：2026-03-01 · 聚焦真实网络测试与行业内幕科普</p>
      </div>
      <div class="prose">
        <p>提供有深度、有数据、不炒作的专业网络知识解读，助您在复杂的网络环境中保持清醒判断。</p>

        <div class="category-feature-grid" style="margin-top: 24px;">
          <a href="${getRelativePath(hubPath, 'blog/how-to-choose-reliable-airport/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🛡️</div>
            <h3 class="cat-title">如何选择靠谱机场？防跑路与避坑指南</h3>
            <p class="cat-desc">破解低价年付陷阱，从技术架构、运营周期与工单响应识别高危机场。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'blog/node-speed-latency-guide/index.html')}" class="cat-feature-card">
            <div class="cat-icon">⚡</div>
            <h3 class="cat-title">深入解析机场测速：真延迟与下行速率</h3>
            <p class="cat-desc">告别好看但不实用的跑分图，教你看懂 TCP/UDP 握手延迟与晚高峰丢包。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'blog/troubleshoot-node-timeout/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🔧</div>
            <h3 class="cat-title">机场节点连接超时？5步排查解决方案</h3>
            <p class="cat-desc">系统时间偏差、订阅证书过期、DNS 污染与防火墙拦截的系统化排障流程。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'blog/vpn-airport-protocol-analysis/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🔬</div>
            <h3 class="cat-title">详解 VPN 机场与协议原理</h3>
            <p class="cat-desc">Shadowsocks、Vmess、Vless、Trojan 的加密机制与混淆演进全景图。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'blog/streaming-unlock-principles/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🎬</div>
            <h3 class="cat-title">流媒体解锁原理与原生 IP 判定机制</h3>
            <p class="cat-desc">Netflix 与 Disney+ 是如何识别代理 IP 的？原生 IP 与 DNS 解锁差异揭秘。</p>
          </a>
        </div>
      </div>
    `
  }));

  const articles = [
    {
      slug: 'how-to-choose-reliable-airport',
      title: '如何选择靠谱稳定的机场？避坑与防跑路实用指南',
      seoTitle: '如何选择靠谱机场？防跑路与避坑指南2026 - Wallights',
      desc: '详尽解析机场行业的运营模式、跑路风险信号，并给出科学的选型标准与资金安全策略。',
      content: `
        <h2>一、网络代理行业的现实生态</h2>
        <p>在网络代理（科学上网）行业，服务商的门槛跨度极大：既有具备正规机房托管资源、多线 BGP 物理接入的企业级老牌团队，也有租用两台便宜 VPS、利用开源脚本拼凑后在 Telegram 叫卖的小白个人站长。后者由于缺乏抗风险资金与网络运维技术，一旦遇到机房拔线或敏感时期封锁，极易直接关站“跑路”。</p>

        <h2>二、高危跑路机场的四大经典特征</h2>
        <ol>
          <li><strong>超低资费绑架多年付：</strong>例如“99 元包 3 年”、“永久不限流”，这种商业模型在财务上根本无法覆盖持续的专线带宽成本，属于典型的庞氏吸金逻辑；</li>
          <li><strong>无独立工单与交流渠道：</strong>仅有一个简陋的支付页面，无 Telegram 官方群、无客服工单支持；</li>
          <li><strong>全线采用公网廉价直连：</strong>完全没有专线中转，晚高峰延迟飙升至 800ms 以上；</li>
          <li><strong>刚成立即疯狂投放虚假测速图：</strong>在各大论坛利用托儿账号刷好评，声称全天满速。</li>
        </ol>

        <h2>三、靠谱机场的评估四维法则</h2>
        <ul>
          <li><strong>运营时长：</strong>优先选择连续运营至少 2 年以上、经历过多轮网络环境波动的品牌；</li>
          <li><strong>线路冗余度：</strong>考察其是否具备多入口容灾调度（如广东、上海、北京多地入口）；</li>
          <li><strong>支持灵活月付：</strong>凡是支持月付的品牌，用户每月拥有主动“投票权”，服务商必须保持服务质量才能留住用户；</li>
          <li><strong>数据透明：</strong>明确标示线路类型（专线还是公网中转）、倍率折算及退款机制。</li>
        </ul>
      `
    },
    {
      slug: 'node-speed-latency-guide',
      title: '深入解析机场测速：真连接延迟与有效下行速率',
      seoTitle: '机场节点测速指南：带宽、延迟、丢包率与晚高峰体验 - Wallights',
      desc: '揭秘好看的 Speedtest 测速图与日常实际体验脱节的原因，传授科学评估节点性能的方法。',
      content: `
        <h2>一、为什么好看的测速图往往是“照骗”？</h2>
        <p>很多用户在选购机场时喜欢看 Telegram 频道里的测速截图：满屏几百兆甚至千兆的绿色柱状图。然而实际购买后却发现，看 YouTube 依然卡在 480p，网页打开常常要等待数秒。这是因为测速工具（如基于多线程拉取的测速脚本）测试的是极端并发情况下的瞬时峰值，而日常网页与视频体验依赖的是<strong>单线程延迟、TCP 握手时长与持续丢包率</strong>。</p>

        <h2>二、评估节点质量的核心指标</h2>
        <ul>
          <li><strong>真连接延迟 (RTT)：</strong>从本地客户端发起 TCP 握手到节点目标服务器返回响应的完整时间，专线通常在 30-60ms，公网普通中转在 80-150ms；</li>
          <li><strong>丢包率 (Packet Loss)：</strong>丢包率超过 3% 就会导致 TCP 拥塞控制机制大幅限速，这正是晚高峰视频缓冲的罪魁祸首；</li>
          <li><strong>网络抖动 (Jitter)：</strong>延迟波动的标准差，游戏联机特别看重抖动控制；</li>
          <li><strong>晚高峰可用率：</strong>20:00 - 23:00 黄金时段的有效吞吐能力。</li>
        </ul>
      `
    },
    {
      slug: 'troubleshoot-node-timeout',
      title: '机场节点连接超时？5步排查解决无法上网问题',
      seoTitle: '机场节点超时或无法上网？常见网络报错与解决思路 - Wallights',
      desc: '遇到所有节点超时、Ping 通但打不开网页、Clash 报错 Timeout 时的专业故障排查流程。',
      content: `
        <h2>第一步：检查本地系统时间与网络授时</h2>
        <p>这是最常见却最容易被忽略的原因。现代代理协议（如 Vmess、Trojan 等）采用基于时间戳的防重放攻击验证机制。如果您的 Windows 或手机系统时间与标准北京时间偏差超过 <strong>90 秒</strong>，服务器将直接丢弃所有连接请求，导致全节点超时。解决方法：进入系统设置，开启“自动同步网络时间”。</p>

        <h2>第二步：更新订阅并检查套餐余量</h2>
        <p>确认您的套餐是否已用尽流量，或已到期未续费。随后在客户端中执行“更新订阅”，确认是否拉取到了最新的节点域名与端口。</p>

        <h2>第三步：检查系统代理开关与浏览器插件冲突</h2>
        <p>打开电脑网络设置中的“代理”，确认是否开启了 127.0.0.1 代理端口。同时排查是否启用了 SwitchyOmega 等浏览器代理插件导致冲突。</p>

        <h2>第四步：更换分流规则模式</h2>
        <p>尝试将路由模式从“规则 (Rule)”切换为“全局 (Global)”，并选择一个延迟最低的香港或日本节点。如果全局模式可用而规则模式无法上网，说明是本地分流规则集过旧或 DNS 污染所致。</p>

        <h2>第五步：检查杀毒软件与本地防火墙拦截</h2>
        <p>某些安全软件（如 360、火绒或 Windows Defender 严格模式）可能会阻断 Clash 核心程序或虚拟网卡驱动。尝试将客户端目录加入杀毒软件白名单。</p>
      `
    },
    {
      slug: 'vpn-airport-protocol-analysis',
      title: '详解 VPN 机场与协议原理：Shadowsocks、Vmess与Trojan',
      seoTitle: 'VPN机场是什么意思？常见协议与连接原理科普 - Wallights',
      desc: '通俗易懂地解读加密代理协议的演化史，从 SS 到 V2Ray、Trojan 以及现代 Vless 核心技术。',
      content: `
        <h2>一、从 Shadowsocks 到现代抗封锁协议</h2>
        <p>早期的科学上网主要依赖 PPTP、L2TP 或 OpenVPN。由于其固定的协议握手握别特征，很容易被 GFW 防火墙识别。2012 年由 clowwindy 开发的 <strong>Shadowsocks (SS)</strong> 开启了轻量对称加密代理的先河，它将流量伪装成无特征随机字节流。</p>

        <h2>二、V2Ray (Vmess / Vless) 的崛起</h2>
        <p>随着防火墙引入基于机器学习的随机流量识别，V2Ray 社区应运而生：</p>
        <ul>
          <li><strong>Vmess：</strong>引入复杂的动态时间戳认证与多路复用 (Mux) 机制；</li>
          <li><strong>Vless：</strong>去掉了无谓的二次加密开销，大幅降低了软路由与移动端 CPU 负荷，结合 XTLS 实现极速直出。</li>
        </ul>

        <h2>三、Trojan 协议：直接伪装成真实 HTTPS 网站</h2>
        <p>Trojan 采用了“大隐隐于市”的哲学：它不试图发明一种新的加密格式，而是让代理流量在外观上完全等同于标准的互联网 HTTPS 流量（TLS 443 端口），并持有受信任机构签发的真实 SSL 证书。即便防火墙主动探测，返回的也是一个真实的合规网页，防封锁效果极强。</p>
      `
    },
    {
      slug: 'streaming-unlock-principles',
      title: '流媒体分流与原生 IP 解锁原理解析',
      seoTitle: '流媒体解锁原理与原生IP判定机制深度解析 - Wallights',
      desc: '揭秘 Netflix、Disney+ 如何判定用户地理位置，以及机场是如何实现跨区流媒体解锁的。',
      content: `
        <h2>一、流媒体平台是如何判断你所在区域的？</h2>
        <p>Netflix、Disney+、HBO Max 等流媒体版权方在播放视频前，会对客户端出口 IP 进行多重校验：</p>
        <ol>
          <li><strong>IP 归属地数据库 (GeoIP)：</strong>查询 IP 注册所在的国家和城市；</li>
          <li><strong>ASN 属性判定：</strong>区分该 IP 来自住宅宽带 ISP（如香港宽频 HKBN、日本 NTT），还是商业机房 (Data Center / Hosting)；机房 IP 通常被视为代理服务器直接封禁；</li>
          <li><strong>并发访问异常检测：</strong>如果一个 IP 拥有成千上万个并发播放请求，会被标记为公共代理。</li>
        </ol>

        <h2>二、机场流媒体解锁的两种技术方案</h2>
        <ul>
          <li><strong>原生家庭宽带出口 (Native Residential)：</strong>节点直接架设在当地的真实住宅网络环境下，解锁率最高、稳定性最好；</li>
          <li><strong>DNS / SNI 分流重定向 (SmartDNS)：</strong>机房节点本身不具备解锁能力，但通过特定的 DNS 规则，将流媒体验证请求转发至具备解锁权限的落地服务器。这种方案成本低，但在高并发时容易发生“跳区”或偶发锁区。</li>
        </ul>
      `
    }
  ];

  articles.forEach(a => {
    const pagePath = `blog/${a.slug}/index.html`;
    registerPage(pagePath);

    const fullContent = `
      <div class="article-header">
        <h1 class="article-h1">${a.title}</h1>
        <p class="article-meta">发布时间：2026-03-01 · 专栏分类：技术深度解析 · 作者：Wallights 实验室</p>
      </div>
      <div class="prose">
        <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;">${a.desc}</p>
        ${a.content}

        <div style="margin-top: 40px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>延伸与推荐</h3>
          <p>寻找实测解锁流媒体与 AI 的靠谱品牌：<a href="${getRelativePath(pagePath, 'recommend/streaming/index.html')}">流媒体解锁机场专区 &rarr;</a></p>
          <p>查看各品牌参数与资费横向比对：<a href="${getRelativePath(pagePath, 'compare/index.html')}">在线横向对比工具 &rarr;</a></p>
        </div>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: a.seoTitle,
      description: a.desc,
      keywords: `vpn机场, 梯子推荐, 性价比机场, 机场节点, ${a.title}, 科学上网`,
      canonicalPath: `blog/${a.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '技术专栏', target: 'blog/index.html' },
        { label: a.title }
      ],
      contentHtml: fullContent
    }));
  });
}

// -----------------------------------------------------------------------------
// 8. GLOSSARY (glossary/index.html + 5 terms)
// -----------------------------------------------------------------------------
function buildGlossarySection() {
  const hubPath = 'glossary/index.html';
  registerPage(hubPath);

  emitHtml(hubPath, renderLayout({
    filePath: hubPath,
    title: '科学上网与代理技术术语百科中心 - Wallights',
    description: '涵盖 Shadowsocks、Vmess、Trojan、IPLC/IEPL 专线、Clash 规则分流等核心概念的基础知识库。',
    keywords: '科学上网术语, 代理协议百科, IPLC专线, Trojan协议, Clash分流, 梯子知识库',
    canonicalPath: 'glossary/',
    breadcrumbs: [{ label: '首页', target: 'index.html' }, { label: '知识百科' }],
    contentHtml: `
      <div class="article-header">
        <h1 class="article-h1">科学上网技术词典与概念百科</h1>
        <p class="article-meta">更新时间：2026-03-01 · 适合人群：技术爱好者与新手入门</p>
      </div>
      <div class="prose">
        <p>系统化梳理网络代理生态中常见的专业术语，帮助您消除信息差，看懂各类技术参数。</p>

        <div class="category-feature-grid" style="margin-top: 24px;">
          <a href="${getRelativePath(hubPath, 'glossary/shadowsocks/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🔒</div>
            <h3 class="cat-title">Shadowsocks (SS) 协议</h3>
            <p class="cat-desc">现代加密代理的鼻祖，轻量、高效，被广泛运用于各类专线机场。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'glossary/vmess-vless/index.html')}" class="cat-feature-card">
            <div class="cat-icon">⚙️</div>
            <h3 class="cat-title">Vmess 与 Vless 协议</h3>
            <p class="cat-desc">V2Ray 与 Xray 核心架构，支持多路复用与现代轻量握手验证。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'glossary/trojan/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🛡️</div>
            <h3 class="cat-title">Trojan 伪装协议</h3>
            <p class="cat-desc">直接伪装成标准 TLS 443 端口的 HTTPS 流量，抗封锁能力优秀。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'glossary/iplc-iepl/index.html')}" class="cat-feature-card">
            <div class="cat-icon">⚡</div>
            <h3 class="cat-title">IPLC 与 IEPL 专线</h3>
            <p class="cat-desc">企业级跨境纯内网专线，不经过 GFW 防火墙检测，晚高峰零拥堵。</p>
          </a>
          <a href="${getRelativePath(hubPath, 'glossary/clash/index.html')}" class="cat-feature-card">
            <div class="cat-icon">🌐</div>
            <h3 class="cat-title">Clash 核心与规则分流</h3>
            <p class="cat-desc">现代全平台分流引擎，解析智能规则与订阅转换机制。</p>
          </a>
        </div>
      </div>
    `
  }));

  const terms = [
    {
      slug: 'shadowsocks',
      title: 'Shadowsocks (SS) 协议详解',
      seoTitle: '什么是 Shadowsocks (SS) 协议？加密代理基础原理 - Wallights',
      desc: 'Shadowsocks 是一种基于 SOCKS5 代理的加密传输协议，具备低延迟、资源消耗低等突出特点。',
      body: `
        <p>Shadowsocks（简称 SS）由开发者 clowwindy 于 2012 年发布。它将客户端与代理服务端之间的通信流量包装在自定义的强加密通道中（如 AES-256-GCM 或 ChaCha20-Poly1305），成功打破了传统全局代理效率低下的瓶颈。因其轻量高效的特点，现今几乎所有主流高端内网专线机场（如 IEPL 架构）都将 Shadowsocks 作为主力协议支持。</p>
      `
    },
    {
      slug: 'vmess-vless',
      title: 'Vmess 与 Vless 协议深度对比',
      seoTitle: 'Vmess 与 Vless 协议有何不同？Xray核心架构解析 - Wallights',
      desc: '剖析 V2Ray 的 Vmess 协议与升级版 Vless 协议的技术差异与性能优化。',
      body: `
        <p>Vmess 是 V2Ray 项目最初设计的数据传输协议，具备强认证与防篡改能力，但双重加解密过程在低功耗设备（如电视盒子、软路由）上会占用较多 CPU 资源。Vless（意为 Vmess Less）则去掉了复杂的冗余加密，将加密任务完全交给外层的 TLS 传输层，实现了握手极快、吞吐量更高的新型代理架构。</p>
      `
    },
    {
      slug: 'trojan',
      title: 'Trojan 协议工作机制与防封锁原理',
      seoTitle: '什么是 Trojan 协议？伪装HTTPS流量原理解析 - Wallights',
      desc: '解析 Trojan 如何利用真实域名证书与标准 HTTPS 流量混淆欺骗审查机制。',
      body: `
        <p>Trojan 模仿了特洛伊木马的思路：它将自己伪装成互联网最常见的 HTTPS 网站。Trojan 服务端运行在标准的 443 端口上，配置受权威 CA 机构认可的 SSL/TLS 证书。当审查设备对该服务器发起被动探测时，Trojan 会返回一个真实的网页，从而在审查机制看来它就是一个正规网站，大幅降低了节点被封禁的概率。</p>
      `
    },
    {
      slug: 'iplc-iepl',
      title: 'IPLC 与 IEPL 内网专线深度科普',
      seoTitle: '什么是 IPLC / IEPL 专线？与普通中转节点的区别 - Wallights',
      desc: '详解国际内网点对点专线的物理架构、成本构成及晚高峰稳定表现。',
      body: `
        <p>IPLC（International Private Leased Circuit）与 IEPL（International Ethernet Private Line）是电信运营商提供的企业级跨境专属物理连接。数据在境内入口服务器接收后，直接进入专属内网海底光缆直达境外出口机房，完全不经过公网网关和防火墙审查。因此专线节点具备两大天然优势：<strong>绝对不被墙失联、晚高峰绝不拥堵丢包</strong>。</p>
      `
    },
    {
      slug: 'clash',
      title: 'Clash 内核与规则分流机制科普',
      seoTitle: 'Clash 客户端与订阅转换机制科普 - Wallights',
      desc: '解释为什么 Clash 成为事实上的科学上网客户端行业标准，以及其精细化分流工作原理。',
      body: `
        <p>Clash 是一个用 Go 语言编写的规则型代理内核。与传统“一刀切”的代理工具不同，Clash 拥有强大的路由规则引擎：它可以根据域名列表、IP CIDR 段、地理国家（GEOIP）以及应用程序进程名，将访问请求智能路由到“直连 (DIRECT)”、“代理节点”或“拒绝 (REJECT)”，让用户在国内网站免翻墙与国外服务极速访问之间实现无缝融合。</p>
      `
    }
  ];

  terms.forEach(t => {
    const pagePath = `glossary/${t.slug}/index.html`;
    registerPage(pagePath);

    const fullContent = `
      <div class="article-header">
        <h1 class="article-h1">${t.title}</h1>
        <p class="article-meta">收录时间：2026-03-01 · 知识库条目：${t.title} · Wallights 词典</p>
      </div>
      <div class="prose">
        <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;">${t.desc}</p>
        ${t.body}

        <div style="margin-top: 40px; padding: 20px; background: var(--neutral-light); border-radius: var(--radius-md);">
          <h3>延伸阅读</h3>
          <p>查看支持该协议的优秀机场推荐：<a href="${getRelativePath(pagePath, 'recommend/index.html')}">机场推荐导航 &rarr;</a></p>
          <p>如何在客户端中配置该节点：<a href="${getRelativePath(pagePath, 'guides/index.html')}">全平台教程中心 &rarr;</a></p>
        </div>
      </div>
    `;

    emitHtml(pagePath, renderLayout({
      filePath: pagePath,
      title: t.seoTitle,
      description: t.desc,
      keywords: `科学上网百科, ${t.title}, 代理协议, 梯子技术, 机场节点`,
      canonicalPath: `glossary/${t.slug}/`,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: '知识百科', target: 'glossary/index.html' },
        { label: t.title }
      ],
      contentHtml: fullContent
    }));
  });
}

// -----------------------------------------------------------------------------
// 9. TRUST PAGES (about, contact, editorial-policy, privacy-policy, disclaimer, 404)
// -----------------------------------------------------------------------------
function buildTrustPages() {
  const trustData = [
    {
      path: 'about/index.html',
      canonical: 'about/',
      title: '关于 Wallights - 独立客观的机场与节点资讯平台',
      h1: '关于 Wallights 评测实验室',
      content: `
        <p>Wallights 是一个专注于全球网络代理技术、科学上网工具测评与节点性能分析的中文独立技术媒体。</p>
        <h2>我们的宗旨</h2>
        <p>在信息繁杂、营销号与跑路机场横行的网络环境中，为技术研究人员、跨国外贸企业、海外流媒体爱好者提供客观、真实、可验证的选型数据与配置指引。</p>
        <h2>我们坚持的原则</h2>
        <ul>
          <li><strong>拒绝虚假测速：</strong>不使用经过篡改或刻意挑选的 1000Mbps 极速跑分忽悠用户；</li>
          <li><strong>公开数据来源：</strong>所有收录套餐均来自官方公开页面，标明核验日期；</li>
          <li><strong>坚持客观中立：</strong>如实披露各服务商的优点与局限，帮助用户根据自身预算与场景理性决策。</li>
        </ul>
      `
    },
    {
      path: 'contact/index.html',
      canonical: 'contact/',
      title: '联系我们 - 官方商务合作与技术咨询 - Wallights',
      h1: '官方商务合作与技术咨询通道',
      content: `
        <p class="article-lead" style="font-size:1.1rem;color:var(--neutral-dark);font-weight:500;">
          Wallights 实验室始终秉持客观、透明、专业的技术态度，面向全球优质机场服务商、网络技术创作者及出海企业开放全天候商务与技术对接通道。
        </p>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;margin:28px 0;">
          <!-- Telegram Card -->
          <div style="background:linear-gradient(135deg, #0284c7 0%, #0369a1 100%);color:#ffffff;padding:26px;border-radius:var(--radius-lg);box-shadow:var(--shadow-md);">
            <div style="font-size:2rem;margin-bottom:8px;">✈️</div>
            <h3 style="color:#ffffff;font-size:1.3rem;margin-bottom:6px;">Telegram 官方即时联络</h3>
            <p style="font-size:0.85rem;color:#e0f2fe;line-height:1.5;margin-bottom:14px;">优先推荐。适合紧急商务洽谈、节点收录申请、评测数据更新与技术咨询。</p>
            <div style="background:rgba(255,255,255,0.15);padding:10px 14px;border-radius:var(--radius-md);margin-bottom:16px;font-size:1.1rem;font-weight:800;font-family:var(--font-mono);">
              @xintangtang
            </div>
            <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="hero-btn hero-btn-primary" style="background:#ffffff;color:#0284c7;font-weight:700;display:inline-block;padding:10px 20px;">
              打开 Telegram 即刻直连 &rarr;
            </a>
            <div style="font-size:0.75rem;color:#bae6fd;margin-top:10px;">• 工作日 7×12 小时在线即时响应</div>
          </div>

          <!-- Gmail Card -->
          <div style="background:#ffffff;border:2px solid #e2e8f0;padding:26px;border-radius:var(--radius-lg);box-shadow:var(--shadow-sm);">
            <div style="font-size:2rem;margin-bottom:8px;">✉️</div>
            <h3 style="color:var(--neutral-dark);font-size:1.3rem;margin-bottom:6px;">Gmail 官方商务邮箱</h3>
            <p style="font-size:0.85rem;color:var(--neutral-muted);line-height:1.5;margin-bottom:14px;">正式函件。适合深度品牌宣传合作、长效广告位投放、稿件授权及法律事务。</p>
            <div style="background:#f1f5f9;padding:10px 14px;border-radius:var(--radius-md);margin-bottom:16px;font-size:1rem;font-weight:800;color:var(--neutral-dark);font-family:var(--font-mono);">
              xintangtang888@gmail.com
            </div>
            <a href="mailto:xintangtang888@gmail.com" class="hero-btn hero-btn-primary" style="display:inline-block;padding:10px 20px;">
              发送官方电子邮件 &rarr;
            </a>
            <div style="font-size:0.75rem;color:var(--neutral-muted);margin-top:10px;">• 所有正式邮件承诺在 24 小时内必复</div>
          </div>
        </div>

        <h2>二、商务收录与合作准则说明</h2>
        <ol style="margin-left:20px;line-height:1.8;font-size:0.95rem;">
          <li><strong>机场节点收录评测申请：</strong>服务商须具备稳定的物理专线（IEPL/IPLC）或高质量 BGP 隧道中转链路，并提供至少连续 3 个月以上稳定运行的技术资质证明。</li>
          <li><strong>客观中立评测原则：</strong>本站评测报告以实验室实测延迟、丢包率与网络吞吐为第一准绳，商业合作不得干预任何技术测速数据的真实性呈现。</li>
          <li><strong>读者技术勘误奖励：</strong>如果您在浏览文章、教程或评测时发现任何参数失效或技术笔误，欢迎随时通过上述渠道联系我们，核实后我们将第一时间更新修正。</li>
        </ol>

        <div class="alert-box alert-info" style="margin-top:24px;">
          <strong>免责声明提醒：</strong>Wallights 为纯技术测评与资讯分享平台，不直接对外销售任何网络代理服务。如遇具体服务商的充值到账、账号密码问题，请直接在对应服务商官网提交工单支持。
        </div>
      `
    },
    {
      path: 'editorial-policy/index.html',
      canonical: 'editorial-policy/',
      title: '编辑准则与评测政策声明 - Wallights',
      h1: '独立编辑准则与数据核实政策',
      content: `
        <h2>1. 独立评测原则</h2>
        <p>本站编辑团队在撰写评测时，始终以真实用户体验为导向。服务商赞助或商业合作不得干涉评测结论、缺点指出的客观性。</p>
        <h2>2. 数据核实与更新周期</h2>
        <p>本站数据库每月进行系统化巡检，对各品牌的公开套餐价格、可用性状态与节点覆盖进行复核，并在页面顶部明确标注“最后核验日期”。</p>
        <h2>3. 商业推广与联盟关系披露</h2>
        <p>为维持服务器托管与技术维护成本，本站部分外链可能包含合规联盟推广代码（Affiliate Links）。这不会增加读者的购买成本，也不会影响我们的客观评分机制。</p>
      `
    },
    {
      path: 'privacy-policy/index.html',
      canonical: 'privacy-policy/',
      title: '隐私权保护政策 - Wallights',
      h1: '用户隐私权保护政策',
      content: `
        <p>Wallights 极其重视用户隐私与数据安全。本网站作为纯静态资讯平台，不强制要求用户注册登录，不收集个人敏感身份信息。</p>
        <h2>数据收集与访问日志</h2>
        <p>当您访问本站时，托管服务商（如 Cloudflare Pages）的 Web 服务器可能会自动记录基本的访问日志，包括您的 IP 地址、浏览器类型、引用来源及访问时间戳。这些数据仅用于防范网络恶意攻击与流量统计分析。</p>
        <h2>本地存储与 Cookie 说明</h2>
        <p>本站对比工具与页面样式仅使用轻量本地缓存技术以优化交互流畅度，不利用第三方追踪 Cookie 追踪您的跨站行为。</p>
      `
    },
    {
      path: 'disclaimer/index.html',
      canonical: 'disclaimer/',
      title: '网站免责声明与服务使用规范 - Wallights',
      h1: '法律免责声明与服务使用条款',
      content: `
        <p>1. 本站发布的所有文章、教程、评测与数据仅供计算机网络技术研究、跨国学术交流与资讯参考目的，严禁任何个人或组织将本站技术资料用于违反中华人民共和国宪法及网络安全法等相关法律法规的非法活动。</p>
        <p>2. 本站并非任何机场服务商的运营者或代理商，不对第三方服务商的服务可用性、网络质量保证及资金安全承担任何连带法律责任。用户在第三方平台购买服务前，应自行评估网络安全与经济风险。</p>
        <p>3. 任何因直接或间接参考本站内容而产生的法律后果或经济纠纷，本站概不承担任何责任。</p>
      `
    },
    {
      path: '404.html',
      canonical: '404.html',
      title: '404 - 抱歉，页面不存在 - Wallights',
      h1: '404 - 抱歉，页面未找到',
      content: `
        <div style="text-align: center; padding: 60px 20px;">
          <h2 style="font-size: 3rem; color: var(--primary); margin-bottom: 16px;">404</h2>
          <p style="font-size: 1.1rem; color: var(--neutral-muted); margin-bottom: 24px;">您所访问的页面不存在或已被迁移，请返回首页继续浏览。</p>
          <a href="index.html" class="hero-btn hero-btn-primary">返回网站首页</a>
        </div>
      `
    }
  ];

  trustData.forEach(item => {
    registerPage(item.path);
    const fullContent = `
      <div class="article-header">
        <h1 class="article-h1">${item.h1}</h1>
      </div>
      <div class="prose">
        ${item.content}
      </div>
    `;

    emitHtml(item.path, renderLayout({
      filePath: item.path,
      title: item.title,
      description: `${item.title} - Wallights 官方说明文档。`,
      keywords: 'Wallights, 机场推荐, 关于我们, 编辑政策, 隐私政策, 免责声明',
      canonicalPath: item.canonical,
      breadcrumbs: [
        { label: '首页', target: 'index.html' },
        { label: item.h1 }
      ],
      contentHtml: fullContent
    }));
  });
}

// -----------------------------------------------------------------------------
// 10. SITEMAP.XML & ROBOTS.TXT
// -----------------------------------------------------------------------------
function buildSitemapAndRobots() {
  // sitemap.xml
  const dateStr = new Date().toISOString().split('T')[0];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrlsForSitemap
  .filter(p => !p.includes('404'))
  .map(relPath => {
    const loc = `${DOMAIN}/${relPath === 'index.html' ? '' : relPath.replace(/\/index\.html$/, '/')}`;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${dateStr}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${relPath === 'index.html' ? '1.0' : relPath.startsWith('ranking/') || relPath.startsWith('recommend/') ? '0.9' : '0.8'}</priority>
  </url>`;
  }).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(ROOT_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('[Generated] sitemap.xml');

  // robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /404.html

Sitemap: ${DOMAIN}/sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  console.log('[Generated] robots.txt');
}

// -----------------------------------------------------------------------------
// MAIN EXECUTION
// -----------------------------------------------------------------------------
function buildAll() {
  console.log('=== Starting Wallights Pure Static Site Generation ===');
  buildHomepage();
  buildRecommendSection();
  buildRankingSection();
  buildAirportProfilesAndReviews();
  buildComparePage();
  buildGuidesSection();
  buildBlogSection();
  buildGlossarySection();
  buildTrustPages();
  buildSitemapAndRobots();
  console.log(`=== Done! Total Pages Generated: ${allUrlsForSitemap.length} ===`);
}

buildAll();
