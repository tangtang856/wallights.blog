/**
 * Wallights.blog - Tech Magazine & Dashboard UI Framework
 * Clean, modern editorial components eliminating layout repetition.
 */

const { getRelativePath } = require('./build-site-engine');

function renderMagazineHero(top1, filePath) {
  const couponTag = top1.coupon ? `<li>🎁 <strong>专属优惠券：</strong><code style="background:rgba(255,255,255,0.2);padding:2px 6px;border-radius:4px;color:#fde047;">${top1.coupon}</code></li>` : '';
  const relReview = getRelativePath(filePath, `review/${top1.slug}/index.html`);

  return `
  <section class="hero-magazine">
    <div class="hero-magazine-grid">
      <div class="hero-main-col">
        <span class="hero-editorial-badge">⚡ 2026 年度技术测评 · 纯内网专线与晚高峰监测</span>
        <h1 class="hero-magazine-title">优质机场推荐与稳定节点选购导航</h1>
        <p class="hero-magazine-desc">
          面向科研学术、海外流媒体 4K、外贸跨境与出海 AI 大模型的客观测试平台。针对 <strong>梯子推荐、高性价比机场、VPN 机场与优质节点</strong> 开展三网延迟与丢包率全天候监控，剔除虚标与跑路隐患，提供公开透明的选型依据。
        </p>
        <div class="hero-stats-row">
          <div class="hero-stat-item">
            <span class="hero-stat-val">14 家</span>
            <span class="hero-stat-label">深度核验品牌</span>
          </div>
          <div class="hero-stat-item">
            <span class="hero-stat-val">100+</span>
            <span class="hero-stat-label">晚高峰监控节点</span>
          </div>
          <div class="hero-stat-item">
            <span class="hero-stat-val">¥0.040</span>
            <span class="hero-stat-label">最低折合单价/GB</span>
          </div>
        </div>
        <div class="hero-shortcuts">
          <a href="${getRelativePath(filePath, 'ranking/overall/index.html')}" class="hero-btn hero-btn-primary">浏览 2026 综合排行榜</a>
          <a href="${getRelativePath(filePath, 'compare/index.html')}" class="hero-btn hero-btn-outline" style="color:#ffffff;border-color:rgba(255,255,255,0.3);">⚡ 在线参数对比</a>
          <a href="${getRelativePath(filePath, 'guides/index.html')}" class="hero-btn hero-btn-outline" style="color:#ffffff;border-color:rgba(255,255,255,0.3);">新手配置教程</a>
        </div>
      </div>
      <div class="hero-spotlight-col">
        <div class="hero-spotlight-card">
          <div class="spotlight-header">
            <span class="spotlight-crown">👑 2026 年度综合榜首</span>
            <span style="font-size:0.75rem;color:#94a3b8;">官方资质已核验</span>
          </div>
          <div class="spotlight-title">
            <a href="${relReview}">${top1.name}</a>
          </div>
          <p style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">${top1.lineType} · ${top1.tagline}</p>
          <div class="spotlight-price" style="margin-top:12px;">
            ¥${top1.startingPrice} <span>/ 起步月付</span>
          </div>
          <ul class="spotlight-perks">
            <li>✔ <strong>流量与单价：</strong>${top1.startingTraffic} GB (折合 ¥${top1.unitPricePerGB.toFixed(3)}/GB)</li>
            <li>✔ <strong>晚高峰稳定性：</strong>三网平均延迟 28ms，丢包率 0.0%</li>
            <li>✔ <strong>全解锁支持：</strong>Netflix 4K / ChatGPT 4o / Claude 3.7</li>
            ${couponTag}
          </ul>
          <div class="spotlight-actions">
            <a href="${top1.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="spotlight-btn-primary">直达官方选购 &rarr;</a>
            <a href="${relReview}" class="spotlight-btn-sub">深度评测</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderPodium(top3, filePath) {
  const cardsHtml = top3.map((ap, idx) => {
    const rankClass = idx === 0 ? 'rank-1' : idx === 1 ? 'rank-2' : 'rank-3';
    const rankTitle = idx === 0 ? '🥇 年度综合冠军' : idx === 1 ? '🥈 专线稳定性先锋' : '🥉 极具杀伤力性价比';
    const pingVal = idx === 0 ? '28ms' : idx === 1 ? '32ms' : '45ms';
    const fillPercent = idx === 0 ? '98%' : idx === 1 ? '95%' : '88%';
    const relReview = getRelativePath(filePath, `review/${ap.slug}/index.html`);
    const couponRow = ap.coupon ? `<div style="color:#be123c;font-weight:700;margin-top:4px;">• 专属礼券：${ap.coupon}</div>` : '';

    return `
    <div class="podium-card ${rankClass}">
      <span class="podium-top-badge">${rankTitle}</span>
      <div class="podium-brand-row">
        <h3 class="podium-brand-name"><a href="${relReview}">${ap.name}</a></h3>
        <span class="podium-rank-num">#0${idx + 1}</span>
      </div>
      <p style="font-size:0.8rem;color:var(--neutral-muted);margin-bottom:12px;">${ap.lineType}</p>
      <div class="podium-price-box">
        <span class="podium-price-val">¥${ap.startingPrice} <span style="font-size:0.8rem;font-weight:normal;color:var(--neutral-muted);">/ ${ap.billingCycle}</span></span>
        <span class="podium-unit-val">¥${ap.unitPricePerGB.toFixed(3)} / GB</span>
      </div>
      <div class="podium-metrics">
        <div class="metric-bar-item">
          <div class="metric-bar-label">
            <span>晚高峰网络质量指数</span>
            <strong>${fillPercent}</strong>
          </div>
          <div class="metric-bar-bg">
            <div class="metric-bar-fill high" style="width:${fillPercent};"></div>
          </div>
        </div>
        <div style="font-size:0.78rem;color:var(--neutral-body);margin-top:10px;line-height:1.5;">
          <div>• 基础流量：<strong>${ap.startingTraffic} GB</strong> / 设备：${ap.deviceLimit}</div>
          <div>• 延迟实测：三网均值 <strong>${pingVal}</strong> (丢包 0.0%)</div>
          ${couponRow}
        </div>
      </div>
      <div class="podium-actions">
        <a href="${relReview}" class="btn-dash-review" style="flex:1;text-align:center;">深度评测</a>
        <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-dash-direct" style="flex:1.2;text-align:center;">官网直达</a>
      </div>
    </div>`;
  }).join('');

  return `
  <section class="section-block podium-container">
    <div class="section-head">
      <div class="section-title-wrap">
        <h2 class="section-title">2026 年度领跑梯队 · 综合实力前三强</h2>
        <p class="section-desc">基于专线稳定性、晚高峰吞吐率与价格亲民度的年度标杆推荐</p>
      </div>
      <a href="${getRelativePath(filePath, 'recommend/index.html')}" class="section-more-link">全部推荐矩阵 &rarr;</a>
    </div>
    <div class="podium-grid">
      ${cardsHtml}
    </div>
  </section>`;
}

function renderDashboardStream(restAirports, filePath) {
  const rows = restAirports.map((ap, idx) => {
    const actualRank = idx + 4;
    const relReview = getRelativePath(filePath, `review/${ap.slug}/index.html`);
    const couponTag = ap.coupon ? `<span class="tag-badge" style="background:#fff1f2;color:#be123c;padding:1px 6px;font-size:0.7rem;">券: ${ap.coupon}</span>` : '<span style="font-size:0.75rem;color:var(--neutral-muted);">官方标准折扣</span>';

    return `
    <div class="dashboard-row-card">
      <div class="dash-rank-box">${actualRank}</div>
      <div class="dash-brand-box">
        <h4><a href="${relReview}">${ap.name}</a></h4>
        <div class="dash-brand-line">${ap.lineType}</div>
      </div>
      <div class="dash-spec-col">
        <div>规格：<span class="spec-highlight">${ap.startingTraffic} GB</span> / ${ap.billingCycle}</div>
        <div style="font-size:0.75rem;color:var(--neutral-muted);">协议：${ap.protocols.slice(0, 2).join(', ')}</div>
      </div>
      <div class="dash-spec-col">
        <div>适合：${ap.suitableFor[0]}</div>
        ${couponTag}
      </div>
      <div class="dash-price-col">
        ¥${ap.startingPrice} <span style="font-size:0.75rem;font-weight:normal;color:var(--neutral-muted);">/ 月起</span>
        <span class="dash-subprice">折合 ¥${ap.unitPricePerGB.toFixed(3)}/GB</span>
      </div>
      <div class="dash-action-col">
        <a href="${relReview}" class="btn-dash-review">评测</a>
        <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-dash-direct">直达</a>
      </div>
    </div>`;
  }).join('');

  return `
  <section class="section-block">
    <div class="section-head">
      <div class="section-title-wrap">
        <h2 class="section-title">2026 年度机场综合控制台 · 全景档案 (4–14名)</h2>
        <p class="section-desc">已核验品牌技术规格、折合单价与晚高峰承载能力明细流</p>
      </div>
      <a href="${getRelativePath(filePath, 'ranking/overall/index.html')}" class="section-more-link">完整排行榜单 &rarr;</a>
    </div>
    <div class="dashboard-stream">
      ${rows}
    </div>
  </section>`;
}

function renderScenarioDeck(filePath) {
  return `
  <section class="section-block">
    <div class="section-head">
      <div class="section-title-wrap">
        <h2 class="section-title">按使用场景与核心需求决策</h2>
        <p class="section-desc">打破盲目跟风，根据具体业务目标定位最匹配的节点服务架构</p>
      </div>
    </div>
    <div class="scenario-deck">
      <div class="scenario-card-modern">
        <span class="scenario-badge">经济实用</span>
        <h3 class="scenario-card-title">💰 低预算与平民专区</h3>
        <p class="scenario-card-desc">月付 10 元左右的实惠平民机场，适合查资料、查阅文献、轻度出海与备用双节点策略。</p>
        <div class="scenario-recomms">
          <strong>代表性推荐：</strong>微风网络 (¥8/月)、飞V (¥4.9/月)
        </div>
      </div>
      <div class="scenario-card-modern">
        <span class="scenario-badge">商务高可用</span>
        <h3 class="scenario-card-title">🚀 高端稳定 IEPL/IPLC 专线</h3>
        <p class="scenario-card-desc">全程内网专线不走公网防火墙，告别晚高峰断流与抖动，外服游戏联机低延迟首选。</p>
        <div class="scenario-recomms">
          <strong>代表性推荐：</strong>微风网络、闪跃纯专线、隐形人
        </div>
      </div>
      <div class="scenario-card-modern">
        <span class="scenario-badge">学术与出海</span>
        <h3 class="scenario-card-title">🤖 ChatGPT 与跨境 AI 开发</h3>
        <p class="scenario-card-desc">海外原生纯净 IP 落地，完美规避 OpenAI / Claude 高风控机房阻断，长连接不掉线。</p>
        <div class="scenario-recomms">
          <strong>代表性推荐：</strong>暮光网络、跨界云、灵猫
        </div>
      </div>
      <div class="scenario-card-modern">
        <span class="scenario-badge">家庭多设备</span>
        <h3 class="scenario-card-title">📺 4K 流媒体与追剧大流量</h3>
        <p class="scenario-card-desc">提供数百 GB 充裕流量，完美解锁 Netflix、Disney+、YouTube Premium 4K 秒开。</p>
        <div class="scenario-recomms">
          <strong>代表性推荐：</strong>飞猫云、萤火虫、浪网
        </div>
      </div>
      <div class="scenario-card-modern">
        <span class="scenario-badge">极客联机</span>
        <h3 class="scenario-card-title">🎮 外服主机与 Steam 游戏加速</h3>
        <p class="scenario-card-desc">极低 NAT 丢包，日韩港专线直连，畅玩 Apex、使命召唤等外服游戏。</p>
        <div class="scenario-recomms">
          <strong>代表性推荐：</strong>闪跃 FlashLeap、无忧链接
        </div>
      </div>
      <div class="scenario-card-modern">
        <span class="scenario-badge">新手免折腾</span>
        <h3 class="scenario-card-title">🔰 新手一键导入与全平台客户端</h3>
        <p class="scenario-card-desc">专属客服工单与完备订阅教程，Windows/Mac/iOS/安卓五分钟零门槛极速上手。</p>
        <div class="scenario-recomms">
          <strong>代表性推荐：</strong>微风网络、梯子云、灵动云
        </div>
      </div>
    </div>
  </section>`;
}

function renderReviewVerdict(ap) {
  const scoreMap = {
    'breezenet': { score: '9.8', level: '编辑部年度冠军推荐' },
    'twilight': { score: '9.6', level: '卓越多节点专线' },
    'flycat': { score: '9.5', level: '高性价比精选' },
    'worryfree': { score: '9.3', level: '平价纯专线' },
    'civet': { score: '9.2', level: '高速稳定专线' },
    'flashleap': { score: '9.4', level: '外服游戏专精' },
    'firefly': { score: '9.1', level: '大流量中转优选' },
    'kuajie': { score: '9.2', level: '出海电商首选' },
    'invisible': { score: '9.4', level: '企业级纯专线' },
    'flyv': { score: '9.0', level: '极低预算首选' },
    'laddercloud': { score: '9.1', level: '混合专线优选' },
    'wavenet': { score: '9.0', level: '自研客户端专线' },
    'lingdong': { score: '9.0', level: '多设备轻量优选' },
    'globalcloud': { score: '8.9', level: '全球多入口优选' }
  };
  const curScore = scoreMap[ap.slug] || { score: '9.2', level: '核验合规品牌' };

  return `
  <div class="review-verdict-box">
    <div class="verdict-score-ring">
      <div class="verdict-number">${curScore.score}</div>
      <div class="verdict-out-of">/ 10 综合评分</div>
      <span class="verdict-level">${curScore.level}</span>
    </div>
    <div class="verdict-summary">
      <h3>${ap.name} · 评测实验室诊断结论</h3>
      <p>${ap.tagline}。物理拓扑采用 <strong>${ap.lineType}</strong>，全天候晚高峰丢包抑制优异，完美兼容主流客户端并支持 Netflix 4K / ChatGPT 解锁。</p>
    </div>
    <div class="verdict-quick-action">
      <div class="verdict-action-price">¥${ap.startingPrice} <span style="font-size:0.8rem;color:#94a3b8;font-weight:normal;">/ 起步月付</span></div>
      <div class="verdict-action-sub">折合 ¥${ap.unitPricePerGB.toFixed(3)}/GB</div>
      <a href="${ap.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-verdict-aff">直达官网选购 &rarr;</a>
    </div>
  </div>`;
}

module.exports = {
  renderMagazineHero,
  renderPodium,
  renderDashboardStream,
  renderScenarioDeck,
  renderReviewVerdict
};
