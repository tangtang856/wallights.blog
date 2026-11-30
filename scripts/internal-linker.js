/**
 * Wallights.blog - Intelligent Internal Linker Engine
 * Automatically enriches text with contextual relative internal links.
 */

const { getRelativePath } = require('./build-site-engine');

function addContextualLinks(html, currentFilePath) {
  // Target keywords and their canonical relative targets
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

  let result = html;

  linkRules.forEach(rule => {
    const relUrl = getRelativePath(currentFilePath, rule.target);
    // Avoid self-linking
    if (currentFilePath === rule.target) return;

    // Replace first occurrence outside of HTML tags or existing links
    // A safe regex that matches keyword not already inside <a>...</a>
    const regex = new RegExp(`(?<!<[^>]*)(?<!<a[^>]*>)(${rule.text})(?![^<]*<\\/a>)`, '');
    if (regex.test(result)) {
      result = result.replace(regex, `<a href="${relUrl}" class="inline-internal-link" title="了解更多关于 $1 的信息" style="color:var(--primary);font-weight:600;text-decoration:underline;text-underline-offset:2px;">$1</a>`);
    }
  });

  return result;
}

module.exports = {
  addContextualLinks
};
