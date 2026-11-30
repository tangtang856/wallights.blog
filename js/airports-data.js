/**
 * Wallights.blog - Static Airport Data Manifest
 * Single source of truth for client-side comparison and filtering
 */
const AIRPORTS_DATA = [
  {
    "id": "flyingbird",
    "name": "FlyingBird 飞鸟云",
    "slug": "flyingbird",
    "startingPrice": 15.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 100,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.15,
    "lineType": "BGP多线公网隧道中转",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "英国", "韩国"],
    "deviceLimit": "3台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini", "Copilot"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K", "Hulu"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "公网优质 BGP 入口，高峰丢包率控制好",
      "全主力节点原生流媒体与 AI 解锁",
      "起步 15 元门槛低，支持灵活周期"
    ],
    "disadvantages": [
      "无冷门稀有小众国家节点",
      "无独立游戏专用 IEPL 内网专线"
    ]
  },
  {
    "id": "wlink",
    "name": "Wlink 极速专线",
    "slug": "wlink",
    "startingPrice": 25.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 120,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.208,
    "lineType": "企业级 IEPL 纯内网专线",
    "protocols": ["Shadowsocks", "Vmess"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT 全端", "Claude 3.5", "OpenAI API"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 8K", "Spotify"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "全程 IEPL 内网专线，晚高峰零丢包极低抖动",
      "外服联机游戏低延迟加速表现优秀",
      "抗封锁防失联能力强"
    ],
    "disadvantages": [
      "起步价格稍高 (25元起)",
      "节点数量精简，无冷门国家"
    ]
  },
  {
    "id": "suda",
    "name": "速达云 SudaCloud",
    "slug": "suda",
    "startingPrice": 9.9,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 80,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.124,
    "lineType": "公网隧道中转 + 优质优化直连",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "美国", "新加坡"],
    "deviceLimit": "2台同时在线",
    "aiSupport": ["ChatGPT (Web)", "Gemini", "Claude (部分)"],
    "streamingSupport": ["YouTube 4K", "Netflix (主流节点)"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "9.9 元/月超低资费，入门试错成本低",
      "运营多年老品牌，提供不限时按量流量包",
      "轻度网页浏览与查资料性价比极高"
    ],
    "disadvantages": [
      "晚高峰部分高负载节点有排队缓冲",
      "不支持企业级专线，游戏延迟一般"
    ]
  },
  {
    "id": "tag",
    "name": "TAG VPN (全球节点航母)",
    "slug": "tag",
    "startingPrice": 99.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 200,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.495,
    "lineType": "高端专线 + 全球原生住宅集群",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "美国", "英国", "全球90+国家/地区"],
    "deviceLimit": "5台同时在线",
    "aiSupport": ["ChatGPT 全功能", "Claude", "Sora", "Perplexity"],
    "streamingSupport": ["Netflix 全球区", "Disney+", "HBO Max", "DAZN", "AbemaTV"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "全球 90+ 国家覆盖，冷门国家节点全行业第一",
      "原生 ISP 家庭宽带节点，解锁率顶尖",
      "全专线集群，抗封锁风控能力强"
    ],
    "disadvantages": [
      "月费近百元，普通轻度用户性价比较低",
      "节点繁多，新手选择成本高"
    ]
  },
  {
    "id": "kuairou",
    "name": "快柔加速 Kuairou",
    "slug": "kuairou",
    "startingPrice": 19.9,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 200,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.0995,
    "lineType": "多入口公网隧道 + 混合专线调度",
    "protocols": ["Shadowsocks", "Vless", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "英国", "澳大利亚"],
    "deviceLimit": "6台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini Pro", "Poe"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K", "Hulu"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "每 GB 仅约 0.1 元，200GB 大容量",
      "支持 6 台并发，适合宿舍合租与家庭共享",
      "大带宽调度，峰值吞吐速率极快"
    ],
    "disadvantages": [
      "游戏延迟略逊于纯 IEPL 专线",
      "晚高峰偶尔有个别节点动态流控"
    ]
  }
];
