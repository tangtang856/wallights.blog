/**
 * Wallights.blog - Intelligent Internal Linker Engine
 * Strictly avoids nested <a> tags and avoids catalog pages.
 */

const { getRelativePath } = require('./build-site-engine');

function addContextualLinks(html, currentFilePath) {
  // If catalog index page, do not perform contextual linking
  if (currentFilePath.endsWith('/index.html') && (currentFilePath.startsWith('guides/index') || currentFilePath.startsWith('blog/index'))) {
    return html;
  }

  const linkRules = [
    { text: '微风网络', target: 'review/breezenet/index.html' },
    { text: '暮光网络', target: 'review/twilight/index.html' },
    { text: '飞猫云', target: 'review/flycat/index.html' },
    { text: '闪跃', target: 'review/flashleap/index.html' },
    { text: '隐形人', target: 'review/invisible/index.html' },
    { text: 'Clash Verge', target: 'guides/windows-clash-verge-rev/index.html' },
    { text: 'Shadowrocket', target: 'guides/ios-shadowrocket-setup/index.html' },
    { text: 'v2rayN', target: 'guides/windows-v2rayn-setup/index.html' },
    { text: 'IEPL', target: 'glossary/iplc-iepl/index.html' },
    { text: 'IPLC', target: 'glossary/iplc-iepl/index.html' },
    { text: 'Shadowsocks', target: 'glossary/shadowsocks/index.html' },
    { text: '横向对比', target: 'compare/index.html' },
    { text: '综合排行榜', target: 'ranking/overall/index.html' },
    { text: '性价比机场', target: 'ranking/value/index.html' },
    { text: '机场推荐', target: 'recommend/index.html' }
  ];

  // Only replace inside <p>...</p> tags to avoid touching headers, cards or existing links
  return html.replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, (match, attrs, innerText) => {
    // If paragraph already contains <a>, be extremely careful or skip
    let pContent = innerText;

    linkRules.forEach(rule => {
      if (currentFilePath === rule.target) return;
      const relUrl = getRelativePath(currentFilePath, rule.target);

      // Match keyword only if not inside an <a> tag
      const safeRegex = new RegExp(`(?<!<[^>]*)(${rule.text})(?![^<]*<\\/a>)`, '');
      if (safeRegex.test(pContent) && !pContent.includes(`href="${relUrl}"`)) {
        pContent = pContent.replace(safeRegex, `<a href="${relUrl}" class="inline-internal-link" title="了解更多关于 $1 的信息" style="color:var(--primary);font-weight:600;text-decoration:underline;text-underline-offset:2px;">$1</a>`);
      }
    });

    return `<p${attrs}>${pContent}</p>`;
  });
}

module.exports = {
  addContextualLinks
};
