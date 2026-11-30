/**
 * Wallights.blog - Static Airport Data Manifest (14 Brands)
 * Single source of truth for client-side comparison and filtering
 */
const AIRPORTS_DATA = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "startingPrice": 8.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 200,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.04,
    "lineType": "IEPL/IPLC 内网专线",
    "protocols": ["VLESS", "Shadowsocks"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "韩国"],
    "deviceLimit": "3台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini", "Copilot"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K", "Hulu"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "月付仅需 ¥8 起，200GB 超大基础流量，单 GB 仅 ¥0.04",
      "全专线 IEPL/IPLC 骨干节点，晚高峰抗丢包性能出色",
      "全面支持先进高效的 VLESS 协议架构",
      "专属优惠券【weifeng90】享折上折扣"
    ],
    "disadvantages": [
      "节点集中在亚太及欧美主流热门地区",
      "高峰期极少数大并发节点有动态限速"
    ]
  },
  {
    "id": "twilight",
    "name": "暮光网络 Twilight",
    "slug": "twilight",
    "startingPrice": 20.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 120,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.167,
    "lineType": "专线节点网络架构",
    "protocols": ["VLESS", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT 全端", "Claude 3.5", "Midjourney"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K", "Spotify"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "专线节点网络架构，晚高峰平稳流畅无拥堵",
      "120GB 起步流量充裕，日常看视频刷推无压力",
      "全面支持 VLESS 先进安全协议"
    ],
    "disadvantages": [
      "起步价格为 ¥20/月，低于 10 元极低预算门槛略高",
      "暂未提供按量付费流量包"
    ]
  },
  {
    "id": "flycat",
    "name": "飞猫云 FlyCat",
    "slug": "flycat",
    "startingPrice": 7.0,
    "currency": "¥",
    "billingCycle": "月付折算",
    "startingTraffic": 150,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.047,
    "lineType": "IEPL/IPLC 与优质中转混合",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国"],
    "deviceLimit": "3台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini Pro"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "超实惠折算约 ¥7/月起，单 GB 单价低至 ¥0.047",
      "专线与中转智能切换，网络抗压可用性高",
      "优惠码【flycat888】立享专属折扣"
    ],
    "disadvantages": [
      "¥7/月低资费通常需配合年付周期实现",
      "设备连接数标准版限制 3 台"
    ]
  },
  {
    "id": "worryfree",
    "name": "无忧链接 WorryFree",
    "slug": "worryfree",
    "startingPrice": 19.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 100,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.19,
    "lineType": "IPLC 内网专线",
    "protocols": ["Shadowsocks", "Vmess"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国"],
    "deviceLimit": "3台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "OpenAI API"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "20 元内少有的 IPLC 专线服务，晚高峰丢包率极低",
      "全节点解锁主流海外媒体与大模型问答",
      "结账专属优惠券【wuyou666】即享抵扣"
    ],
    "disadvantages": [
      "100GB 流量对超高清 8K 狂刷用户需升级高阶套餐",
      "不支持多跳链路复杂分流"
    ]
  },
  {
    "id": "civet",
    "name": "灵猫 Civet",
    "slug": "civet",
    "startingPrice": 25.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 150,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.167,
    "lineType": "IPLC 高速专线",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT 全功能", "Claude", "Midjourney"],
    "streamingSupport": ["Netflix 全球区", "Disney+", "YouTube 4K/8K", "HBO Max"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "IPLC 专线网络延迟极低，综合评分达 9.3 分",
      "150GB 充足配额，满足高品质 4K 追剧需求",
      "流媒体与 AI 解锁率极高，IP 干净度好"
    ],
    "disadvantages": [
      "起步价 ¥25，不提供超微额度按量套餐",
      "不设免费试用"
    ]
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "startingPrice": 24.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 150,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.16,
    "lineType": "IPLC 纯专线",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT", "Claude 3.5", "Sora", "OpenAI API"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K", "DAZN"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "全程 IPLC 纯专线，综合评分高达 9.4 分",
      "外服游戏联机低延迟，晚高峰网络零抖动",
      "优惠码【shanyue】享专享福利立减"
    ],
    "disadvantages": [
      "节点数量偏向核心主流枢纽，无稀缺冷门地区",
      "单月套餐无极小容量包"
    ]
  },
  {
    "id": "firefly",
    "name": "萤火虫 Firefly",
    "slug": "firefly",
    "startingPrice": 8.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 60,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.133,
    "lineType": "优质中转优化线路",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "美国"],
    "deviceLimit": "2台同时在线",
    "aiSupport": ["ChatGPT (Web/App)", "Gemini"],
    "streamingSupport": ["YouTube 4K", "Netflix (主流节点)"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "仅需 ¥8/月极低门槛，试错成本微乎其微",
      "适合预算有限的学生族群与轻度网民",
      "专属优惠券【firefly】折上减免"
    ],
    "disadvantages": [
      "基础版 60GB 配额不适合重度 8K 视频下载党",
      "同时在线设备限制 2 台"
    ]
  },
  {
    "id": "kuajie",
    "name": "跨界云 Kuajie",
    "slug": "kuajie",
    "startingPrice": 20.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 120,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.167,
    "lineType": "全专线架构",
    "protocols": ["Shadowsocks", "Vmess"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Midjourney"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "全专线网络架构，多任务办公高抗封锁",
      "120GB 适中配额，单 GB 约 ¥0.167 具备良好性价比",
      "针对跨境电商与海外社媒多账号环境优化良好"
    ],
    "disadvantages": [
      "游戏加速延迟比顶级纯 IEPL 略有毫秒差异",
      "暂无按日计费临时方案"
    ]
  },
  {
    "id": "invisible",
    "name": "隐形人 Invisible",
    "slug": "invisible",
    "startingPrice": 24.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 144,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.167,
    "lineType": "企业级 IEPL 纯专线",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "德国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT 全端", "Claude 3.5", "Sora", "OpenAI API"],
    "streamingSupport": ["Netflix 全球区", "Disney+", "YouTube 4K/8K", "HBO Max"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "企业级 IEPL 纯专线网络架构，晚高峰真正零丢包，评分达 9.6",
      "标配 144GB 大容量，折合单价合理",
      "全节点解锁 ChatGPT 与主流海外流媒体",
      "优惠码【yxr888】立享专属折扣"
    ],
    "disadvantages": [
      "单月起步价 ¥24，略高于部分低价中转站",
      "节点更新频率高，需开启客户端自动订阅更新"
    ]
  },
  {
    "id": "flyv",
    "name": "飞V FlyV",
    "slug": "flyv",
    "startingPrice": 4.9,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 100,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.049,
    "lineType": "优化中转线路",
    "protocols": ["Trojan", "Shadowsocks"],
    "regions": ["香港", "台湾", "日本", "美国"],
    "deviceLimit": "2台同时在线",
    "aiSupport": ["ChatGPT (Web端)", "Gemini"],
    "streamingSupport": ["YouTube 4K", "Netflix (主流节点)"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "月付仅需 ¥4.9 起，试错成本接近于零，单 GB 仅 ¥0.049",
      "提供罕见的不限时流量包选项，永不过期，备用神选",
      "全面支持 Trojan 主流安全协议"
    ],
    "disadvantages": [
      "晚高峰部分高负载节点吞吐速率偶有起伏",
      "不支持企业级游戏专线"
    ]
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "startingPrice": 25.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 125,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.2,
    "lineType": "优化中转/专线混合",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国"],
    "deviceLimit": "5台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini Pro"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "支持 5 台设备并发，非常适合宿舍合租与多终端共享",
      "中转与专线混合优化，网络冗余容灾能力强",
      "多平台客户端一键导入配置支持"
    ],
    "disadvantages": [
      "单 GB 约 ¥0.20，在低价中转中单价略高",
      "高峰期极少数热门节点需手动切换"
    ]
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "startingPrice": 30.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 150,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.2,
    "lineType": "自研客户端优化专线",
    "protocols": ["Shadowsocks", "Vmess"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    "deviceLimit": "4台同时在线",
    "aiSupport": ["ChatGPT 全功能", "Claude", "Sora"],
    "streamingSupport": ["Netflix 全区", "Disney+", "YouTube 4K/8K", "HBO Max"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "高品质专线优化架构，综合评分高达 9.4 分",
      "150GB 充足流量，对 4K/8K 高码率视频缓冲优化显著",
      "连接稳定，晚高峰抗压性能处于第一梯队"
    ],
    "disadvantages": [
      "起步资费 ¥30/月，略高于普通平民机场",
      "没有极小试用包"
    ]
  },
  {
    "id": "lingdong",
    "name": "灵动云 Lingdong",
    "slug": "lingdong",
    "startingPrice": 20.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 100,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.2,
    "lineType": "优质中转优化节点",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国"],
    "deviceLimit": "3台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini Pro"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "线路调度成熟，综合评分 9.2 分",
      "100GB 均衡流量，满足日常上网查资料与刷视频",
      "全平台客户端一键导入配置轻松搞定"
    ],
    "disadvantages": [
      "单 GB 均价为 ¥0.20，不及超低价梯队",
      "晚高峰超大并发时偶有轻微限速"
    ]
  },
  {
    "id": "globalcloud",
    "name": "全球云 GlobalCloud",
    "slug": "globalcloud",
    "startingPrice": 20.0,
    "currency": "¥",
    "billingCycle": "月付",
    "startingTraffic": 120,
    "trafficUnit": "GB",
    "unitPricePerGB": 0.167,
    "lineType": "中转多入口优化",
    "protocols": ["Shadowsocks", "Trojan"],
    "regions": ["香港", "台湾", "日本", "新加坡", "美国", "英国"],
    "deviceLimit": "3台同时在线",
    "aiSupport": ["ChatGPT", "Claude", "Gemini"],
    "streamingSupport": ["Netflix", "Disney+", "YouTube 4K"],
    "testStatus": "官方公开已核实",
    "advantages": [
      "多入口优化线路调度，连接成功率高",
      "专属优惠码【tt88】结账享专属折扣",
      "120GB 充沛月付流量，折合单价约 ¥0.167/GB"
    ],
    "disadvantages": [
      "游戏加速延迟相比纯内网 IEPL 稍逊",
      "无冷门非主流小众国家节点"
    ]
  }
];
