/**
 * Wallights.blog - 30 Comprehensive Tutorials Data Manifest
 * All tutorials feature rich practical steps, screenshots cues, FAQs, and relative links.
 */

const GUIDES_30 = [
  // 1. Windows Platform (7 guides)
  {
    slug: 'windows-clash-verge-rev',
    title: 'Clash Verge Rev Windows 新手完整配置教程 (Mihomo内核)',
    seoTitle: 'Clash Verge Rev Windows安装与订阅导入图文教程 - Wallights',
    desc: '详尽解析 Windows 10/11 系统下 Clash Verge Rev 的下载、Mihomo 内核切换、节点订阅导入与 TUN 模式开启。',
    category: 'Windows 客户端',
    steps: [
      '下载适合您系统的 x64 安装包（支持 Windows 10 及更高版本）；',
      '从机场用户中心复制 Clash 订阅链接；',
      '在客户端「订阅」页面粘贴 URL 并保存，右键选中配置并更新；',
      '进入「代理」选择香港、日本或新加坡低延迟节点；',
      '在「设置」中开启「系统代理」开关，即可畅游外网。'
    ],
    bodyHtml: `
      <h2>一、为什么推荐 Clash Verge Rev？</h2>
      <p>随着原版 Clash for Windows 停更，开源社区基于 Rust 与现代 Web 技术的 <strong>Clash Verge Rev</strong> 成为了 Windows 平台公认的继承者。它内嵌现代强大的 Mihomo（Clash.Meta）内核，原生支持 VLESS、Hysteria2、TUIC 等前沿协议，界面简洁无广告，占用内存低。</p>
      <h2>二、核心配置步骤详解</h2>
      <ol>
        <li><strong>获取客户端安装包：</strong>前往 GitHub Releases 官方页面，下载带有 <code>_x64-setup.exe</code> 的最新正式稳定版安装包，按默认提示点击完成安装。</li>
        <li><strong>导入节点订阅：</strong>登录您所选购的机场（如 <a href="../../airport/breezenet/index.html">微风网络</a> 或 <a href="../../airport/invisible/index.html">隐形人</a>），在后台点击「一键导入 Clash」或手动复制订阅 URL。</li>
        <li><strong>拉取节点配置：</strong>在 Clash Verge Rev 左侧点击「订阅 (Profiles)」，在顶部输入框粘贴该链接，点击「导入 (Import)」。下载完成后，右键点击该订阅卡片，选择「选中」。</li>
        <li><strong>选择分流模式：</strong>切换至「代理」面板，建议将规则组选择为「规则 (Rule)」，这样国内流量不走代理，仅国外受限服务走节点，节省宝贵流量。</li>
        <li><strong>开启系统代理与自启：</strong>在「设置」中开启「系统代理 (System Proxy)」，并勾选「开机自启」，日常使用免除重复配置困扰。</li>
      </ol>
      <h2>三、进阶：TUN 虚拟网卡解决游戏与命令行代理</h2>
      <p>某些游戏客户端（如 Steam 社区、暴雪战网）或 Windows 终端命令行（CMD / PowerShell）不遵守系统 HTTP 代理设置。此时在 Clash Verge Rev 设置中开启 <strong>「TUN 模式 (TUN Mode)」</strong>，软件将虚拟一张网卡接管系统全部三层 IP 流量，实现真全局加速。</p>
    `,
    faq: [
      { q: '开启系统代理后无法上网，提示连接超时？', a: '请检查电脑右下角系统时间是否与标准北京时间完全同步，误差超过90秒将导致握手失败。' },
      { q: '如何更新机场节点列表？', a: '在「订阅」页面中找到对应的机场配置卡片，右键选择「刷新」即可拉取服务商最新的节点列表。' }
    ]
  },
  {
    slug: 'windows-v2rayn-setup',
    title: 'v2rayN 客户端 Windows 全能上手指南：从基础到核心切换',
    seoTitle: 'v2rayN Windows下载配置与订阅导入完整教程 - Wallights',
    desc: '轻量高效经典的 Windows 代理工具 v2rayN 图文教程，支持 Xray 内核、Vmess、Vless 及 Trojan。',
    category: 'Windows 客户端',
    steps: [
      '下载解压带 Core 核心的 v2rayN-With-Core 压缩包；',
      '从机场后台复制 V2Ray 订阅链接或通用节点链接；',
      '点击「订阅分组」&rarr;「订阅分组设置」&rarr; 添加并粘贴 URL；',
      '点击菜单栏「订阅」&rarr;「更新订阅 (不通过代理)」；',
      '底部状态栏将系统代理设置为「自动配置系统代理」，路由选择「绕过大陆」。'
    ],
    bodyHtml: `
      <h2>一、v2rayN 工具定位与优势</h2>
      <p>v2rayN 是 Windows 平台上资历最深、兼容性最广泛的开源代理客户端之一。它以极佳的稳定性和对底层协议（Vmess、Vless、Trojan、SS、Hysteria2）的纯粹支持而闻名，特别适合追求精简、不喜欢臃肿界面的极客用户。</p>
      <h2>二、图文步骤分解</h2>
      <p>很多新手初次使用容易下载到不带核心的空壳包。请务必下载文件名包含 <code>With-Core.zip</code> 的完整包，解压后双击运行 <code>v2rayN.exe</code>。若提示缺失运行库，需先安装微软 .NET 6/8 Desktop Runtime。</p>
      <p>成功更新订阅后，在主界面列表中选中延迟最低的香港或日本节点，按下回车键设为活动节点。在桌面右下角任务栏托盘中，右键 v2rayN 蓝色 V 字图标，将路由设为「绕过大陆 (Whitelist)」，即可实现无缝智能分流。</p>
    `,
    faq: [
      { q: '更新订阅提示 remote certificate is invalid？', a: '通常是电脑根证书缺失或本地网络有中间人劫持，建议关闭杀毒软件拦截后再试。' }
    ]
  },
  {
    slug: 'windows-sing-box-gui',
    title: 'Sing-box Windows 客户端新手快速入门指南',
    seoTitle: 'Sing-box Windows图文配置教程与订阅使用 - Wallights',
    desc: '下一代通用代理平台 Sing-box 在 Windows 平台的官方图形客户端下载、规则导入与极速体验。',
    category: 'Windows 客户端',
    steps: ['下载安装 sing-box GUI 客户端', '导入订阅或配置 URL', '选择出站节点并开启 TUN 全局路由'],
    bodyHtml: `
      <h2>一、下一代网络核心 Sing-box 的兴起</h2>
      <p>Sing-box 作为新一代轻量高效的网络代理平台，以其极致的代码架构和超低内存开销席卷社区。在 Windows 上，官方提供的图形界面不仅操作轻便，而且对现代路由规则语法有着原生的支持。</p>
      <h2>二、配置流程</h2>
      <p>使用机场提供的通用订阅链接或专门的 Sing-box 订阅链接导入。在「Profiles」中点击添加，输入订阅名称并填入 URL，保存后点击「Fetch」拉取远程规则。随后在 Dashboard 界面开启连接开关即可。</p>
    `,
    faq: [{ q: 'Sing-box 相比 Clash 有何优势？', a: '内存占用更小，对现代协议（如 Hysteria2、TUIC）的吞吐表现更为极致。' }]
  },
  {
    slug: 'windows-clash-tun-mode',
    title: 'Windows 代理开启 TUN 模式详解：解决游戏与命令行无法翻墙',
    seoTitle: 'Windows开启TUN虚拟网卡模式指南 - 解决软件不走代理 - Wallights',
    desc: '深入科普系统代理与虚拟网卡 TUN 的区别，让 CMD、PowerShell、Steam 与特定应用实现真全局加速。',
    category: 'Windows 客户端',
    steps: ['理解系统代理与 TUN 的区别', '安装 Wintun 驱动', '开启 TUN 模式并排查 DNS 泄漏'],
    bodyHtml: `
      <h2>一、为什么普通的系统代理无法接管所有软件？</h2>
      <p>Windows 的传统「系统代理」只是在注册表中设置了 HTTP/HTTPS 环境变量。许多底层软件（如外服游戏、Git 终端、Docker 容器）完全不读取该注册表，直接发起直连请求，导致依然连接超时。开启 TUN 虚拟网卡可以从网络第三层拦截数据包，实现真正的系统级全局代理。</p>
    `,
    faq: [{ q: '开启 TUN 模式后电脑无法打开本地局域网打印机？', a: '在 Clash Verge 的 TUN 高级设置中勾选「严格路由」或将本地局域网 IP 段（192.168.0.0/16）加入白名单。' }]
  },
  {
    slug: 'windows-port-conflict-fix',
    title: 'Clash 端口 7890 冲突报错排查与解决方法',
    seoTitle: 'Clash端口占用7890排查与修复教程 - Wallights',
    desc: '彻底解决 Windows 启动代理软件提示 Port 7890 already in use 报错的四种行之有效方案。',
    category: 'Windows 客户端',
    steps: ['查看占用 7890 端口的进程 PID', '在任务管理器结束占用进程', '修改 Clash 默认混合端口为 7899'],
    bodyHtml: `
      <h2>一、问题根源分析</h2>
      <p>当电脑上之前运行的 Clash 进程异常退出、或者后台有残留的代理工具、迅雷等软件占用了 7890 端口时，新启动的客户端就无法正常绑定该端口。最简便的办法是在客户端设置中将 Mixed Port（混合端口）由 7890 改为 7892 或 7899。</p>
    `,
    faq: [{ q: '修改端口后浏览器打不开网页？', a: '请确保系统代理设置中的端口与软件当前监听的新端口完全一致。' }]
  },
  {
    slug: 'windows-cfw-to-verge-migration',
    title: '从 Clash for Windows 迁移到 Clash Verge Rev 避坑指南',
    seoTitle: 'CFW迁移到Clash Verge平滑过渡全攻略 - Wallights',
    desc: '老牌 CFW 停更后的安全迁移指引，保留已有订阅与规则配置，拥抱现代 Meta 内核。',
    category: 'Windows 客户端',
    steps: ['备份已有订阅链接', '彻底卸载清理旧版 CFW 虚拟网卡', '安装 Verge 并导入订阅'],
    bodyHtml: `
      <h2>一、为什么要停止使用旧版 CFW？</h2>
      <p>Clash for Windows 已停止维护多年，内置的核心版本停滞，无法解析新型的代理协议，且存在潜在的 Electron 框架安全漏洞。迁移至活跃维护的 Clash Verge Rev 不仅能提升晚高峰网络稳定性，更能支持更多新协议。</p>
    `,
    faq: [{ q: '迁移后订阅报错 Invalid config？', a: '建议先重新向机场后台获取最新的纯净订阅链接后再行导入。' }]
  },
  {
    slug: 'windows-git-terminal-proxy',
    title: 'Windows 命令行 CMD / PowerShell 与 Git 代理配置',
    seoTitle: 'Windows终端CMD与PowerShell代理加速指南 - Wallights',
    desc: '告别 GitHub Clone 龟速与 npm 安装超时，优雅为开发终端配置全局 HTTP / SOCKS5 代理。',
    category: 'Windows 客户端',
    steps: ['配置 Git 终端走 7890 代理', '在 PowerShell Profile 中编写一键开关别名', '测试 curl google.com 连通性'],
    bodyHtml: `
      <h2>一、开发者必备网络技能</h2>
      <p>运行 <code>git clone</code> 时经常遇到 <code>Connection timed out</code>。只需在命令行输入：<br><code>git config --global http.proxy http://127.0.0.1:7890</code>，即可借助本地客户端的端口实现极速代码拉取。</p>
    `,
    faq: [{ q: '不需要代理时如何取消 Git 代理？', a: '执行 git config --global --unset http.proxy 即可恢复默认直连。' }]
  },

  // 2. Android Platform (6 guides)
  {
    slug: 'android-clash-meta-cmfa',
    title: 'Clash Meta for Android (CMFA) 安卓手机完整配置指南',
    seoTitle: 'CMFA安卓客户端下载与订阅导入图文教程 - Wallights',
    desc: '专为 Android 用户打造的开源现代分流工具 CMFA 快速上手指南，Material You 现代界面。',
    category: 'Android 客户端',
    steps: ['安装 CMFA APK 安装包', '从机场后台复制订阅', '在「配置」中导入 URL', '点击「启动」并授权 VPN 权限'],
    bodyHtml: `
      <h2>一、CMFA 核心优势</h2>
      <p>Clash Meta for Android (CMFA) 是当前安卓生态最受欢迎的代理客户端。它支持美观的 Material You 动态配色，对现代分流规则和各类专线节点兼容性极佳。</p>
      <h2>二、导入与使用指引</h2>
      <p>复制机场订阅后，进入「配置」&rarr; 点击「+」号 &rarr; 选择「从 URL 导入」。填入名称与链接后点击右上角软盘图标保存。返回主界面点击大圆圈启动开关，在弹出窗口中同意系统 VPN 权限即可畅快上网。</p>
    `,
    faq: [{ q: '提示无法解析配置文件？', a: '请检查网络连接是否通畅，或尝试在机场用户中心切换订阅格式为 Clash Meta 格式。' }]
  },
  {
    slug: 'android-v2rayng-setup',
    title: 'v2rayNG 安卓客户端安装与订阅配置教程',
    seoTitle: 'v2rayNG下载安装与节点订阅更新全流程 - Wallights',
    desc: '轻巧省电的经典安卓代理客户端 v2rayNG 配置教程，老旧机型流畅运行首选。',
    category: 'Android 客户端',
    steps: ['下载安装 v2rayNG 最新版', '左侧菜单选择「订阅分组设置」', '点击右上角「更新所有订阅」', '选中节点并点击右下角 V 按钮连接'],
    bodyHtml: `
      <h2>一、轻量纯粹的安卓神器</h2>
      <p>v2rayNG 体积小巧、耗电量极低，非常适合配置较低的备用机或追求极简体验的用户。它支持扫码添加节点、剪贴板导入以及通用订阅分组更新。</p>
    `,
    faq: [{ q: '测试节点延迟显示 -1 或超时？', a: '请在侧边栏检查「分流设置」，确认是否正确选择了「绕过局域网及大陆地址」。' }]
  },
  {
    slug: 'android-sing-box-mobile',
    title: 'Sing-box for Android 安卓官方客户端上手教程',
    seoTitle: 'Sing-box安卓手机配置与规则分流实测 - Wallights',
    desc: '体验下一代代理核心在安卓端的超低功耗与毫秒级延迟响应。',
    category: 'Android 客户端',
    steps: ['从官方 Release 安装 Sing-box APK', '添加远程 Profile 配置', '启用 TUN 连接并分流'],
    bodyHtml: `
      <h2>一、性能新标杆</h2>
      <p>在同等节点质量下，Sing-box 依靠全新的内核架构，在安卓设备上的 CPU 占用较传统客户端降低约 30%，尤其适合重度手机游戏联机和长时间超清视频观看。</p>
    `,
    faq: [{ q: '如何确认节点是否解锁 Netflix？', a: '在客户端节点列表点击测试，连接后打开浏览器访问 netflix.com 验证区域。' }]
  },
  {
    slug: 'android-battery-optimization-fix',
    title: '安卓手机代理后台频繁断连？排查系统杀后台与省电策略',
    seoTitle: '安卓手机Clash后台断连排查与保活优化指南 - Wallights',
    desc: '针对小米澎湃OS、华为鸿蒙、vivo OriginOS 及 OPPO ColorOS 的后台进程防杀全攻略。',
    category: 'Android 客户端',
    steps: ['将客户端电池策略改为「无限制」', '在多任务界面给应用加锁', '开启自启动与关联启动权限'],
    bodyHtml: `
      <h2>一、国产安卓系统的后台清理机制</h2>
      <p>各品牌手机为了续航，会在锁屏后几分钟内强制清理 VPN 进程，导致微信等国外推送断连。彻底解决的办法是前往「应用信息」&rarr;「省电策略」，设置为「无限制」，并在最近任务卡片上往下拉锁定应用。</p>
    `,
    faq: [{ q: '设置无限制后耗电会激增吗？', a: '现代代理协议空闲状态仅维持长连接心跳，耗电量极微，日常使用几乎无感。' }]
  },
  {
    slug: 'android-surfboard-tutorial',
    title: 'Surfboard (冲浪板) 安卓客户端图文使用教程',
    seoTitle: 'Surfboard安卓客户端配置与Surge规则兼容 - Wallights',
    desc: '完美兼容 iOS Surge 规则语法的安卓老牌经典工具 Surfboard 详解。',
    category: 'Android 客户端',
    steps: ['安装 Surfboard 客户端', '导入 Surge 格式或通用订阅', '启动开关并开启出站测速'],
    bodyHtml: `
      <h2>一、极佳的 Surge 规则兼容性</h2>
      <p>Surfboard 在安卓上以高度还原 iOS 平台 Surge 的使用习惯而著称，支持直观的仪表盘速度监控曲线与细致到应用的单独代理分流设置。</p>
    `,
    faq: [{ q: 'Surfboard 支持 VLESS 协议吗？', a: '最新版本已支持主流轻量化协议，建议使用最新稳定版。' }]
  },
  {
    slug: 'android-hotspot-proxy-share',
    title: '安卓手机开启热点共享代理流量给 Switch / 电脑教程',
    seoTitle: '安卓热点共享翻墙流量给Switch掌机教程 - Wallights',
    desc: '无需局域网复杂路由，直接用手机流量为掌机或便携笔记本提供科学上网热点。',
    category: 'Android 客户端',
    steps: ['在 CMFA 中开启「允许局域网连接」', '记录手机热点内网 IP 与端口', '在 Switch 网络设置中填入手动代理'],
    bodyHtml: `
      <h2>一、外出移动场景的游戏加速</h2>
      <p>出差或在户外想用 Nintendo Switch 下载外服游戏更新，但手头没有软路由？打开安卓手机的 Clash，在设置中开启「Allow LAN」，然后让 Switch 连接该手机热点，将 Switch 网络的 Proxy 设置为手机的 192.168.43.1:7890 即可！</p>
    `,
    faq: [{ q: 'Switch 测试连接报错？', a: '确保手机防火墙未阻断入站连接，且端口与客户端显示一致。' }]
  },

  // 3. iOS Platform (6 guides)
  {
    slug: 'ios-shadowrocket-setup',
    title: 'Shadowrocket (小火箭) 新手入门配置全流程',
    seoTitle: 'Shadowrocket小火箭下载与订阅导入图文教程 - Wallights',
    desc: 'iOS 苹果手机最普及科学上网神器小火箭配置教程，包含美区 Apple ID 获取与一键订阅导入。',
    category: 'iOS 客户端',
    steps: ['获取美区 Apple ID 并下载 Shadowrocket', '复制机场订阅链接', '小火箭点击右上角「+」导入订阅', '开启连接并验证分流模式'],
    bodyHtml: `
      <h2>一、为什么国区 App Store 搜索不到小火箭？</h2>
      <p>受政策影响，网络代理软件仅在非国区（如美区、港区、日区）提供。您需要准备一个海外 Apple ID，登录 App Store 购买并下载 <strong>Shadowrocket</strong>（通常售价 $2.99）。切记不要在手机「设置」里直接登录他人 Apple ID，只需在 App Store 内登录即可。</p>
      <h2>二、导入与使用步骤</h2>
      <ol>
        <li>打开小火箭，点击右上角的「+」号；</li>
        <li>在「类型」下拉菜单中选择 <strong>「Subscribe」</strong>；</li>
        <li>在「URL」栏中粘贴机场后台复制的专属订阅链接，备注随意填写（如“微风网络”）；</li>
        <li>点击右上角保存，首页将立刻自动刷新出完整的节点列表；</li>
        <li>选择一个低延迟节点，开启顶部的主连接开关。首次开启时系统会弹出提示，按指纹或 Face ID 确认安装 VPN 配置文件即可。</li>
      </ol>
    `,
    faq: [{ q: '小火箭全局路由选哪个？', a: '强烈建议选择「配置 (Config)」，大陆流量直连，海外流量自动代理，既省流量又保证国内 App 访问速度。' }]
  },
  {
    slug: 'ios-loon-quickstart',
    title: 'Loon 客户端 iOS 入门与策略组分流配置',
    seoTitle: 'Loon iOS新手配置指南与节点策略组设置 - Wallights',
    desc: '兼顾美观与强大网络插件生态的 iOS 旗舰代理客户端 Loon 实用教程。',
    category: 'iOS 客户端',
    steps: ['从 App Store 安装 Loon', '进入配置页面添加订阅', '在策略组中按国家地区自动筛选节点'],
    bodyHtml: `
      <h2>一、现代优雅的 Loon</h2>
      <p>Loon 在 iOS 平台上以界面优雅、UI 动效细腻与强大的插件脚本生态受到广大中高阶用户的青睐。它对各大流媒体的分流规则维护极其成熟。</p>
    `,
    faq: [{ q: 'Loon 支持自动测速吗？', a: '支持。可以在策略组中配置自动根据延迟切换最优节点的策略。' }]
  },
  {
    slug: 'ios-quantumult-x-guide',
    title: 'Quantumult X (圈X) 进阶配置与分流规则指南',
    seoTitle: 'Quantumult X圈X图文教程：资源解析器与策略组 - Wallights',
    desc: '专业级 iOS 网络分析与分流工具圈X的订阅添加与精细化规则管理。',
    category: 'iOS 客户端',
    steps: ['打开圈X点击右下角风车图标', '在「节点」模块点击「引用 (资源)」', '添加机场提供的圈X专用订阅链接'],
    bodyHtml: `
      <h2>一、极客青睐的圈X</h2>
      <p>Quantumult X 提供了极度精细的策略树和重写能力。在添加机场订阅时，需注意开启「资源解析器 (Resource Parser)」以兼容各种不同格式的机场节点。</p>
    `,
    faq: [{ q: '节点全部显示红点不可用？', a: '检查资源解析器脚本是否成功拉取，并在网络连接下长按测试全节点真实延迟。' }]
  },
  {
    slug: 'ios-surge-ios-overview',
    title: 'Surge for iOS 基础配置与企业级网络调试入门',
    seoTitle: 'Surge iOS配置教程：从小白到高级策略掌控 - Wallights',
    desc: '苹果生态天花板级别网络工具 Surge iOS 的基本订阅导入与智能网关模式。',
    category: 'iOS 客户端',
    steps: ['购买并安装 Surge iOS', '导入托管配置托管 Profile', '开启主开关并查看实时请求日志'],
    bodyHtml: `
      <h2>一、高端玩家的首选</h2>
      <p>Surge 被誉为网络分析与代理工具的行业标杆，拥有极强的高并发处理能力与全方位的抓包调试面板，配合高质量 IEPL 专线体验绝佳。</p>
    `,
    faq: [{ q: 'Surge 价格较贵值得买吗？', a: '对于追求极端稳定和专业网络调试的重度商务用户非常超值，普通用户小火箭已完全足够。' }]
  },
  {
    slug: 'ios-shortcuts-subscription-update',
    title: '利用 iOS「快捷指令」实现定时自动更新机场节点订阅',
    seoTitle: 'iPhone快捷指令自动更新小火箭订阅节点教程 - Wallights',
    desc: '免除节点失效后手动刷新的麻烦，设置每日清晨自动静默更新小火箭节点。',
    category: 'iOS 客户端',
    steps: ['打开 iOS 自带快捷指令 App', '创建自动化：选择特定时间（如每天早晨6点）', '添加操作：运行 Shadowrocket 更新订阅'],
    bodyHtml: `
      <h2>一、告别手动刷新的优雅体验</h2>
      <p>由于机场节点可能不定期进行线路维护，设置自动化任务可以让 iPhone 每天清晨自动从服务器拉取最新节点 IP，保障上班出行时随时在线。</p>
    `,
    faq: [{ q: '更新时会中断正在播放的视频吗？', a: '小火箭在更新订阅时无感更新列表，不会切断当前活动连接。' }]
  },
  {
    slug: 'ios-us-appleid-registration',
    title: '2026 最新注册美区 Apple ID 下载小火箭指南 (无需外币信用卡)',
    seoTitle: '免信用卡注册美区Apple ID购买小火箭图文攻略 - Wallights',
    desc: '手把手教你免费注册属于自己的美国地区苹果账号，安全下载 Shadowrocket。',
    category: 'iOS 客户端',
    steps: ['准备一个未注册过 Apple 的邮箱', '前往苹果官网注册并将国家选为美国', '通过购买美区苹果礼品卡充值兑换余额'],
    bodyHtml: `
      <h2>一、为什么不建议使用公共共享账号？</h2>
      <p>网络上免费分享的美区账号往往有成千上万人在同时登录，极易被苹果风控锁定；更有黑心账号诱导用户在「iCloud」中登录导致手机被锁变砖。花费十几分钟注册一个专属私人美区账号是长治久安的最优解。</p>
    `,
    faq: [{ q: '美区付款方式提示 None 怎么选？', a: '在注册初期付款方式直接留空，之后在正规渠道购买 App Store Gift Card 充值 $3 即可下载。' }]
  },

  // 4. macOS Platform (4 guides)
  {
    slug: 'macos-clash-verge-rev',
    title: 'Clash Verge Rev for Mac 原生适配与配置指南',
    seoTitle: 'macOS配置Clash Verge Rev教程：适配M1/M2/M3/M4芯片 - Wallights',
    desc: '专为苹果 Mac 电脑打造的现代化代理客户端教程，支持 Apple Silicon 原生高速运行。',
    category: 'macOS 客户端',
    steps: ['下载 aarch64 (M系列) 或 x64 (Intel) DMG 安装包', '拖入 Applications 目录打开', '导入机场订阅并开启系统代理'],
    bodyHtml: `
      <h2>一、完美适配苹果 M 系列芯片</h2>
      <p>Clash Verge Rev 针对 Apple Silicon（M1/M2/M3/M4）进行了原生编译，内存消耗仅数十兆，彻底取代了早年基于 Rosetta 转译的旧工具。</p>
    `,
    faq: [{ q: '提示“文件已损坏，无法打开”？', a: '这是 macOS 安全机制拦截，在终端执行 sudo xattr -r -d com.apple.quarantine /Applications/Clash\\ Verge.app 即可。' }]
  },
  {
    slug: 'macos-surge-mac-gateway',
    title: 'Surge for Mac 智能网关与全屋网络接管指南',
    seoTitle: 'Surge Mac网关模式配置教程 - 软路由替代方案 - Wallights',
    desc: '利用 Mac 电脑充当家庭局域网旁路网关，为 Apple TV、电视盒子及手机提供免客户端翻墙。',
    category: 'macOS 客户端',
    steps: ['在 Surge Mac 设置中开启「作为局域网网关」', '在 Apple TV 手动配置路由器网关为 Mac 的局域网 IP', '实现全屋智能家电透明分流'],
    bodyHtml: `
      <h2>一、无需购买软路由的优雅选择</h2>
      <p>如果您的 Mac（如 Mac mini）长期开机，只需在 Surge 设置中勾选 Enhanced Mode 与 Router Mode，它就能直接接管局域网其他设备的全部流量，堪称最强软路由方案。</p>
    `,
    faq: [{ q: '局域网其他设备需要安装软件吗？', a: '完全不需要，设备只需将网关和 DNS 指向 Mac IP 即可实现透明翻墙。' }]
  },
  {
    slug: 'macos-terminal-zsh-proxy',
    title: 'macOS 终端 Terminal / iTerm2 环境变量代理设置技巧',
    seoTitle: 'Mac命令行设置代理：加速Homebrew与Git下载 - Wallights',
    desc: '在 ~/.zshrc 中配置 alias proxy 快捷指令，一秒切换终端命令行翻墙状态。',
    category: 'macOS 客户端',
    steps: ['打开 ~/.zshrc 配置文件', '添加 export http_proxy 环境变量别名', '执行 source ~/.zshrc 立即生效'],
    bodyHtml: `
      <h2>一、程序员必备 Mac 技能</h2>
      <p>在 Mac 上安装 Homebrew 或拉取 Docker 镜像时经常卡死。通过在 Shell 中配置代理别名，想加速时输入 <code>proxy</code>，不需要时输入 <code>unproxy</code>，既灵活又直观。</p>
    `,
    faq: [{ q: '如何验证终端是否成功走代理？', a: '在终端执行 curl cip.cc 或 curl ipinfo.io，查看返回的出口 IP 是否已变为海外节点。' }]
  },
  {
    slug: 'macos-clashx-meta-guide',
    title: 'ClashX Meta 经典菜单栏客户端使用教程',
    seoTitle: 'ClashX Meta macOS安装配置图文详解 - Wallights',
    desc: '常驻 Mac 顶部菜单栏的轻量级原生代理工具，简单易用，开箱即用。',
    category: 'macOS 客户端',
    steps: ['下载安装 ClashX Meta', '点击顶部猫咪图标导入订阅', '勾选「设置为系统代理」'],
    bodyHtml: `
      <h2>一、经典菜单栏设计</h2>
      <p>对于不需要复杂 UI 的 Mac 用户，ClashX Meta 只在顶部状态栏安静地保留一个小猫图标，点击即可快速切换香港、日本、美区节点或更改分流规则。</p>
    `,
    faq: [{ q: '为什么有时候节点测速全部超时？', a: '通常是订阅配置内的落地服务器发生域名解析故障，在菜单中执行「强制更新订阅」即可。' }]
  },

  // 5. Routers & TV Boxes (4 guides)
  {
    slug: 'router-openwrt-openclash',
    title: 'OpenWrt 软路由配置 OpenClash 旁路由全面实操教程',
    seoTitle: 'OpenClash软路由旁路由配置教程：全局透明代理 - Wallights',
    desc: '全屋智能家电与掌机免客户端翻墙方案，手把手教你配置 OpenWrt 旁路网关与 DNS 防污染。',
    category: '软路由与电视盒子',
    steps: ['准备 OpenWrt 固件并安装 LuCI-app-openclash', '上传机场订阅链接生成配置文件', '开启 Fake-IP 混合模式实现极速解析'],
    bodyHtml: `
      <h2>一、全屋无感翻墙的终极形态</h2>
      <p>通过一台低功耗小主机（如 N100、J4125）刷入 OpenWrt 并配置 OpenClash，全屋所有连接 Wi-Fi 的手机、平板、Switch、PS5 与智能电视均可直接获得海外网络加速能力，客户端无需运行任何软件。</p>
    `,
    faq: [{ q: '主路由和旁路由的 IP 怎么设置？', a: '主路由例如 192.168.1.1，旁路由设为 192.168.1.2，设备将网关和 DNS 指向 192.168.1.2 即可。' }]
  },
  {
    slug: 'tv-android-box-clash-netflix',
    title: '安卓智能电视 / 索尼电视安装代理观看 Netflix 4K 指南',
    seoTitle: '安卓电视安装Clash观看YouTube 4K与Netflix教程 - Wallights',
    desc: '针对 Sony、小米、TCL 等 Android TV 与外贸外挂盒子的 APK 侧载与遥控器操作优化。',
    category: '软路由与电视盒子',
    steps: ['用 U 盘将 CMFA 或 Clash for Android 安装包拷贝到电视', '使用鼠标模式导入订阅', '开启常驻连接并打开 Netflix 畅享 4K'],
    bodyHtml: `
      <h2>一、大屏 4K HDR 视听盛宴</h2>
      <p>在客厅大电视上看 Netflix 原生杜比视界和 YouTube 4K 是很多家庭的核心需求。只要电视系统基于开放的 Android TV，即可直接安装客户端并导入支持流媒体解锁的专线节点。</p>
    `,
    faq: [{ q: '电视遥控器不好点击开关？', a: '在客户端设置中将界面模式切换为「电视 / 横屏模式」，或临时插入一个无线鼠标进行配置。' }]
  },
  {
    slug: 'appletv-tvos-shadowrocket-singbox',
    title: 'Apple TV (tvOS 17) 原生小火箭与代理配置教程',
    seoTitle: 'Apple TV tvOS 17原生安装Shadowrocket观看流媒体教程 - Wallights',
    desc: '无需借助旁路由，利用 tvOS 17 开放 VPN API 直接在 Apple TV 原生运行小火箭。',
    category: '软路由与电视盒子',
    steps: ['在 Apple TV 登录美区 Apple ID', '在 App Store 直接下载安装 Shadowrocket', '通过 iPhone 隔空投送或扫码快速导入配置'],
    bodyHtml: `
      <h2>一、tvOS 17 的划时代变革</h2>
      <p>苹果在 tvOS 17 中正式向第三方开发者开放了系统级 VPN 接口。这意味着 Apple TV 不再强制依赖复杂的软路由，直接在电视 App Store 里下载小火箭即可独立运行，极简优雅！</p>
    `,
    faq: [{ q: 'Apple TV 会影响家庭其他设备上网吗？', a: '不会，Apple TV 上的代理仅对自己生效，完全独立于主路由器。' }]
  },
  {
    slug: 'router-passwall-setup',
    title: 'PassWall 软路由代理插件配置与双节点故障自动切换',
    seoTitle: 'PassWall配置教程：节点分流与高可用自动容灾 - Wallights',
    desc: 'OpenWrt 社区另一大主流神器 PassWall 的节点订阅、自动探测与故障主备切换机制。',
    category: '软路由与电视盒子',
    steps: ['添加机场订阅节点', '配置自动节点监控任务', '设定主力节点与备用节点的主从容灾模式'],
    bodyHtml: `
      <h2>一、主打稳定高可用的 PassWall</h2>
      <p>PassWall 以直观的节点探测和主备容灾切换深受网络运维爱好者喜欢。当主力香港专线发生网络抖动时，它可以在 3 秒内自动无缝无感将连接切换至备用日本节点，彻底告别断网卡顿。</p>
    `,
    faq: [{ q: 'PassWall 和 OpenClash 该怎么选？', a: '追求精细化规则分流选 OpenClash；追求纯粹速度和自动主备故障切换选 PassWall。' }]
  },

  // 6. Advanced Subscriptions & Rules (3 guides)
  {
    slug: 'subscription-converter-security',
    title: '什么是订阅转换？自建 Subconverter 防隐私泄露安全指南',
    seoTitle: '订阅转换原理解析与自建Subconverter防封避坑 - Wallights',
    desc: '警惕第三方公共订阅转换偷取节点与用户隐私，教你安全转换 Clash、Sing-box 与小火箭配置。',
    category: '高级进阶与分流',
    steps: ['认识公共订阅转换的隐私风险', '利用 Docker 一键自建私有后端', '在客户端直接使用原生格式'],
    bodyHtml: `
      <h2>一、公共订阅转换的隐形陷阱</h2>
      <p>许多不知名的免费订阅转换网站在后台偷偷记录用户的订阅 URL，并转卖你的节点流量甚至注入恶意挖矿规则。建议优先使用机场官方提供的一键转换，或利用 Docker 在本地自建私有转换后端。</p>
    `,
    faq: [{ q: '如果不进行订阅转换能直接用吗？', a: '现代主流机场（如本站收录的 14 家品牌）都原生提供全格式直接订阅，通常无需通过第三方转换。' }]
  },
  {
    slug: 'clash-custom-rules-bypass',
    title: 'Clash 自定义分流规则编写：指定网站直连与阻止广告',
    seoTitle: 'Clash分流规则自定义指南：DOMAIN-SUFFIX与IP-CIDR设置 - Wallights',
    desc: '手把手教你编写自定义 YAML 规则，让特定企业内部域名走直连、精准屏蔽弹窗广告。',
    category: '高级进阶与分流',
    steps: ['理解 DOMAIN-SUFFIX、DOMAIN-KEYWORD 与 GEOIP 语法', '在配置文件的 rules 列表顶部添加规则', '重启客户端验证分流效果'],
    bodyHtml: `
      <h2>一、分流规则的优先级逻辑</h2>
      <p>Clash 的规则遵循「自上而下匹配」原则。一旦第一条规则匹配成功，数据包就会立刻被路由发送，不再继续向下匹配。因此，自定义的特殊直连或拦截规则必须放在通用规则（如 MATCH）的上方。</p>
    `,
    faq: [{ q: '如何让某个特定域名完全不走代理？', a: '在 rules 顶部添加例如 DOMAIN-SUFFIX,company.com,DIRECT 即可。' }]
  },
  {
    slug: 'dns-leak-clean-browsing',
    title: 'DNS 污染与 DNS 泄漏排查：保障全局匿名与安全冲浪',
    seoTitle: '如何检测并修复代理环境下的DNS泄漏问题 - Wallights',
    desc: '避免访问海外网站时仍向国内 ISP DNS 服务器泄露查询记录，详解 DoH 与 DoT 加密。',
    category: '高级进阶与分流',
    steps: ['访问 browserleaks.com 进行 DNS 泄漏检测', '在客户端开启 Remote DNS (远程解析)', '配置 Cloudflare 1.1.1.1 DoH 加密信道'],
    bodyHtml: `
      <h2>一、什么是 DNS 泄漏？</h2>
      <p>即使您的数据流量通过加密节点转发，但如果域名解析（DNS 查询）依然走的是您本地电信/联通的未加密服务器，您的访问历史仍然能被 ISP 运营商轻松窥探并实施 DNS 投毒污染。开启远程 DNS 加密能彻底解决此隐患。</p>
    `,
    faq: [{ q: 'Fake-IP 模式能防 DNS 泄漏吗？', a: '能。Fake-IP 模式下域名完全交由远端代理节点进行真实解析，本地绝无任何泄露可能。' }]
  }
];

module.exports = { GUIDES_30 };
