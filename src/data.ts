export interface LanguageContent {
  metaTitle: string;
  metaDesc: string;
  navHome: string;
  navAbout: string;
  navTokenomics: string;
  navTax: string;
  navRoadmap: string;
  navCommunity: string;
  
  heroTitle: string;
  heroSubtitle: string;
  contractTitle: string;
  copySuccess: string;
  copyBtn: string;
  buyBtn: string;
  telegramBtn: string;
  
  narrativeTitle: string;
  narrativeP1: string;
  narrativeP2: string;
  
  supplyTitle: string;
  supplyTotal: string;
  supplySubtitle: string;
  supplyDesc: string;
  supplyItems: {
    amount: string;
    title: string;
    desc: string;
    percent: string;
    color: string;
  }[];
  supplyNote: string;
  
  taxTitle: string;
  taxSubtitle: string;
  taxNote: string;
  taxItems: {
    title: string;
    rate: string;
    sub1: string;
    sub1Desc: string;
    sub2: string;
    sub2Desc: string;
  }[];
  
  benefitsTitle: string;
  benefitsSubtitle: string;
  benefitsItems: {
    title: string;
    desc: string;
    badge: string;
  }[];
  
  roadmapTitle: string;
  roadmapSubtitle: string;
  roadmapItems: {
    period: string;
    title: string;
    desc: string;
    status: string;
  }[];
  
  calcTitle: string;
  calcSubtitle: string;
  calcVolumeLabel: string;
  calcLpLabel: string;
  calcDailyDiv: string;
  calcMonthlyDiv: string;
  calcDailyBurn: string;
  calcDailyLp: string;
  calcDisclaimer: string;
  
  communityTitle: string;
  communitySubtitle: string;
  communityTwitter: string;
  communityTelegram: string;
  communityJoin: string;
  
  footerCopyright: string;
  footerDisclaimer: string;
}

export const translationData: Record<'en' | 'zh', LanguageContent> = {
  en: {
    metaTitle: "UPEPE Official Website",
    metaDesc: "Decentralized ecosystem token with stable deflation and LP dividend system",
    navHome: "Home",
    navAbout: "About",
    navTokenomics: "Tokenomics",
    navTax: "Tax Mechanism",
    navRoadmap: "Roadmap",
    navCommunity: "Community",
    
    heroTitle: "Sustainable Decentralized Meme Ecosystem",
    heroSubtitle: "UPEPE is a fully decentralized primary market ecosystem token, built on a robust deflation mechanism and a continuous liquidity pool (LP) dividend system. Growing alongside JPEPE for dual-token ecosystem value.",
    contractTitle: "UPEPE Contract Address (BSC)",
    copySuccess: "Contract Address Copied!",
    copyBtn: "Copy Address",
    buyBtn: "Trade on PancakeSwap",
    telegramBtn: "Telegram Group",
    
    narrativeTitle: "Project Narrative",
    narrativeP1: "UPEPE is a fully decentralized primary market ecosystem token, abandoning the traditional short-term speculative token model. Supported by a robust deflation mechanism and a liquidity pool dividend system, it builds a long-term sustainable on-chain ecosystem.",
    narrativeP2: "With liquidity co-building as its core, it firmly solidifies the depth of the initial pool, relying on organic growth through ecosystem transactions without short-term price manipulation. We are committed to building a community-autonomous, self-circulating economic model that operates stably in the long term, growing alongside the JPEPE protocol to establish a dual-token complementary landscape that continuously generates ecosystem value.",
    
    supplyTitle: "Token Supply Design",
    supplyTotal: "Total Supply: 21,000,000 UPEPE",
    supplySubtitle: "A highly scarce token base, safeguarding long-term value appreciation.",
    supplyDesc: "A fixed total supply with built-in scarcity. No future minting is possible, protecting long-term growth.",
    supplyItems: [
      {
        amount: "8,000,000 UPEPE",
        title: "JPEPE Ecosystem Protocol",
        desc: "Designated to connect with the JPEPE ecosystem protocol, bridging dual-token usage and utility scenarios.",
        percent: "38.1%",
        color: "#E2A13D" // warm gold
      },
      {
        amount: "5,000,000 UPEPE",
        title: "Permanently Burned",
        desc: "Permanently destroyed and sent to the black hole address, exiting circulation forever and creating natural deflation.",
        percent: "23.8%",
        color: "#D95D39" // warm burnt orange
      },
      {
        amount: "8,000,000 UPEPE",
        title: "Circulating Tokens",
        desc: "Allocated as UPEPE circulating supply, ensuring an orderly, rational, and highly liquid market circulation.",
        percent: "38.1%",
        color: "#1B4332" // deep emerald green matching the frog logo accents
      }
    ],
    supplyNote: "Total supply locked in advance + permanent burn mechanism, strictly preventing late-stage minting to ensure an absolute decentralized foundation.",
    
    taxTitle: "On-Chain Tax & Fee Mechanism",
    taxSubtitle: "All transaction fees remain within the ecosystem: 50% reflows into the LP pool to reinforce the floor, and 50% is instantly distributed to LP participants as dividends.",
    taxNote: "The tax model contains no external capital drainage. More volume thicker LP depth more robust tokenomics.",
    taxItems: [
      {
        title: "Buy & Sell Tax",
        rate: "2%",
        sub1: "1% Auto-Reflow",
        sub1Desc: "Automatically thickens the pool depth to stabilize price floor.",
        sub2: "1% Real-time Dividend",
        sub2Desc: "Instantly shared among LP participants."
      },
      {
        title: "Add & Remove LP",
        rate: "2%",
        sub1: "1% Pool Supplement",
        sub1Desc: "Secures the base liquidity, building long-term confidence.",
        sub2: "1% Direct Profit Share",
        sub2Desc: "Rewarded instantly to the pool co-builders."
      },
      {
        title: "On-Chain Transfer Tax",
        rate: "2%",
        sub1: "1% Price Stability Reflow",
        sub1Desc: "Reinforces the liquidity cushion on transfer transactions.",
        sub2: "1% Automatic LP Distribution",
        sub2Desc: "Sent directly to LP holders' wallets."
      }
    ],
    
    benefitsTitle: "LP Holder Four Major Rights",
    benefitsSubtitle: "Participating in pool co-building unlocks automatic, contract-enforced on-chain ecosystem earnings with zero centralized intervention:",
    benefitsItems: [
      {
        title: "Trading Dividends",
        desc: "Get 1% of all UPEPE buy/sell fees instantly distributed as token dividends.",
        badge: "1% Buy/Sell Tax"
      },
      {
        title: "LP Event Sharing",
        desc: "Earn 1% of all fees generated whenever users add or remove liquidity from the pool.",
        badge: "1% LP Operations"
      },
      {
        title: "Transfer Dividends",
        desc: "Receive 1% of all UPEPE transfer transactions automatically distributed directly to your LP address.",
        badge: "1% Transfer Tax"
      },
      {
        title: "JPEPE Inflow Bonus",
        desc: "A premium 5% of all deposit inflows in the associated JPEPE protocol is extracted and distributed to UPEPE LP holders.",
        badge: "5% JPEPE Stream"
      }
    ],
    
    roadmapTitle: "Long-Term Strategic Roadmap",
    roadmapSubtitle: "Moving step-by-step towards community-governed, self-circulating wealth creation.",
    roadmapItems: [
      {
        period: "Phase 1: Short-Term Goal",
        title: "Liquidity Foundation & Synergy",
        desc: "Stabilize liquidity pool depth, refine contract safety mechanisms, expand community consensus, and activate UPEPE & JPEPE dual-token linkage.",
        status: "In Progress"
      },
      {
        period: "Phase 2: Medium-Term Goal",
        title: "Ecosystem Expansion & Stability",
        desc: "Enrich protocol utility scenarios, scale up ecological transaction volume, and utilize continuous LP pool reflows to guarantee thick, stable market liquidity.",
        status: "Planned"
      },
      {
        period: "Phase 3: Long-Term Goal",
        title: "Decentralized Autonomy & Dual-Drive",
        desc: "Transition fully to community decentralized autonomy. Relying on the dual-wheel engine of deflation + ecological dividends, bypass short-term speculative hype to achieve decade-long stable operation.",
        status: "Vision"
      }
    ],
    
    calcTitle: "Ecosystem Dividend Simulator",
    calcSubtitle: "Estimate your passive rewards and UPEPE ecosystem growth based on trading activity.",
    calcVolumeLabel: "Estimated Daily Trading Volume (USD)",
    calcLpLabel: "Your LP Pool Ownership Share (%)",
    calcDailyDiv: "Your Daily Dividends",
    calcMonthlyDiv: "Your Monthly Dividends",
    calcDailyBurn: "Daily Permanent Deflation (LP Reflow)",
    calcDailyLp: "Daily Liquidity Pool Expansion",
    calcDisclaimer: "*Note: This calculator is a simulation tool based on the 2% tax rules (1% dividend, 1% LP reflow). Actual results depend on live on-chain volume, pool changes, and holding ratios.",
    
    communityTitle: "Join the Decentralized Movement",
    communitySubtitle: "UPEPE belongs fully to the community. No dev allocation, no private sales, pure decentralized growth.",
    communityTwitter: "Follow Official Twitter",
    communityTelegram: "Join Telegram Chat",
    communityJoin: "Connect & Grow",
    
    footerCopyright: "© 2026 UPEPE. All rights reserved. Operating under BSC Network.",
    footerDisclaimer: "Disclaimer: Cryptocurrency trading and liquidity provision carry financial risks. Please perform your own research (DYOR). UPEPE is an independent community project."
  },
  zh: {
    metaTitle: "UPEPE 官方网站",
    metaDesc: "去中心化一级市场生态通证，拥有稳健通缩与LP流动池分红体系",
    navHome: "首页",
    navAbout: "项目叙事",
    navTokenomics: "代币模型",
    navTax: "税费机制",
    navRoadmap: "长远规划",
    navCommunity: "社区",
    
    heroTitle: "可持续去中心化 Meme 生态",
    heroSubtitle: "UPEPE 是完全去中心化的一级市场生态通证，摒弃传统代币短期投机模式，以稳健的通缩机制与流动池分红体系作为底层支撑，搭建长久可持续的链上生态。伴随JPEPE协议共同成长，构建双币互补、源源不断产生生态价值的长远格局。",
    contractTitle: "UPEPE 合约地址 (BSC)",
    copySuccess: "合约地址已成功复制！",
    copyBtn: "一键复制地址",
    buyBtn: "在 PancakeSwap 交易",
    telegramBtn: "电报中文群",
    
    narrativeTitle: "项目叙事",
    narrativeP1: "UPEPE 是完全去中心化的一级市场生态通证，摒弃传统代币短期投机模式，以稳健的通缩机制与流动池分红体系作为底层支撑，搭建长久可持续的链上生态。",
    narrativeP2: "项目以流动性共建为核心，牢牢夯实底池深度，依靠生态交易自然发展，不搞短期拉盘炒作，致力打造社区自治、经济模型自循环、能够长期稳定运行的去中心化社区，伴随JPEPE协议共同成长，构建双币互补、源源不断产生生态价值的长远格局。",
    
    supplyTitle: "代币基础总量设计",
    supplyTotal: "发行总量：21,000,000 枚 UPEPE",
    supplySubtitle: "稀缺底盘，保障长期价值基础。",
    supplyDesc: "总量提前锁定+永久销毁机制，杜绝后期增发，从源头守住项目长远发展的根基。",
    supplyItems: [
      {
        amount: "8,000,000 枚",
        title: "对接 JPEPE 生态协议",
        desc: "用于对接 JPEPE 生态协议，全面打通双币联动及生态消费场景。",
        percent: "38.1%",
        color: "#E2A13D"
      },
      {
        amount: "5,000,000 枚",
        title: "永久销毁 (黑洞)",
        desc: "永久退出流通，持续收缩市场总量，形成天然通缩，持续提升代币稀缺性。",
        percent: "23.8%",
        color: "#D95D39"
      },
      {
        amount: "8,000,000 枚",
        title: "UPEPE 流通代币",
        desc: "作为 UPEPE 市场流通代币，保障市场日常交易、买卖及流转合理有序。",
        percent: "38.1%",
        color: "#1B4332"
      }
    ],
    supplyNote: "总量提前锁定，永久销毁，完全避免增发风险，铸就社区纯净的利益底座。",
    
    taxTitle: "链上税费机制",
    taxSubtitle: "所有手续费分为两部分：一半回流LP流动池加固底盘，一半即时分发给流动池参与者，让整个生态收益留在社区内循环：",
    taxNote: "整套税收模型不向外流失任何资金，交易越频繁，流动池底盘越厚，生态根基越稳固。",
    taxItems: [
      {
        title: "买卖交易税",
        rate: "2%",
        sub1: "1% 回流流动池",
        sub1Desc: "自动增加流动池底深度，提升抗波动能力。",
        sub2: "1% 即时分红",
        sub2Desc: "直接作为代币分红发放给流动池LP参与者。"
      },
      {
        title: "加池、撤池手续费",
        rate: "各 2%",
        sub1: "1% 补充底池",
        sub1Desc: "加固基础流动性盘面，让底池越来越扎实。",
        sub2: "1% 实时分润",
        sub2Desc: "直接分润给当前的流动池共建者。"
      },
      {
        title: "链内转账税",
        rate: "2%",
        sub1: "1% 回流底池",
        sub1Desc: "用于在资金流转时进一步稳定池子盘面。",
        sub2: "1% 自动分发",
        sub2Desc: "自动分发至所有合格的LP持有者地址。"
      }
    ],
    
    benefitsTitle: "流动池 LP 持有者四大权益",
    benefitsSubtitle: "只要参与底池共建，就能自动享受全生态链上收益，所有分红由合约自动执行，去中心化、透明且无人截留：",
    benefitsItems: [
      {
        title: "交易手续费分红",
        desc: "UPEPE所有买卖交易产生的1%手续费，实时发放代币分红至您的钱包地址。",
        badge: "1% 买卖交易税"
      },
      {
        title: "流动性操作分润",
        desc: "其他用户在加池子、撤池子过程中产生的1%费用，将持续享受分润收益。",
        badge: "1% 动态加撤池"
      },
      {
        title: "链上转账额外红利",
        desc: "链上所有UPEPE转账的1%税收，将由智能合约自动计算并分发至LP地址。",
        badge: "1% 转账分润"
      },
      {
        title: "JPEPE 流水强力补给",
        desc: "关联的 JPEPE 协议所有入金流水中，提取 5% 作为额外分红，不断注入并补充 LP 收益来源。",
        badge: "5% 关联协议入金"
      }
    ],
    
    roadmapTitle: "长远发展规划",
    roadmapSubtitle: "去中心化自循环社区的长期征途，携手共创双币生态繁荣。",
    roadmapItems: [
      {
        period: "第一阶段：短期目标",
        title: "稳固底池，激活双币",
        desc: "稳固流动池深度，完善合约安全审计机制，扩大社区共识度，全面激活 UPEPE 与 JPEPE 双币联动效应。",
        status: "进行中"
      },
      {
        period: "第二阶段：中期目标",
        title: "丰富场景，稳定流动",
        desc: "不断丰富链上协议应用场景，扩大生态交易规模，依靠持续回流底池的资金，自动稳定和增厚市场流动性。",
        status: "规划中"
      },
      {
        period: "第三阶段：长期目标",
        title: "社区自治，双轮驱动",
        desc: "坚持社区去中心化自治，依靠“通缩+生态分红”双轮驱动，脱离短期行情炒作。打造可以稳定运行多年的链上社区生态，实现真正的社区共建、收益共享、稳定长存。",
        status: "愿景"
      }
    ],
    
    calcTitle: "生态收益估算器",
    calcSubtitle: "输入预估数据，一键测算您在 UPEPE 生态中的被动分红与通缩锁仓效果。",
    calcVolumeLabel: "预估每日交易总量 (美元/USD)",
    calcLpLabel: "您的流动池 (LP) 占比 (%)",
    calcDailyDiv: "您预估的每日分红收益",
    calcMonthlyDiv: "您预估的每月分红收益",
    calcDailyBurn: "每日全网通缩回流 (LP锁定)",
    calcDailyLp: "每日流动池底盘增厚量",
    calcDisclaimer: "*声明：此计算器为根据2%税费规则（1%分红、1%回流）进行的模拟运算，实际收益受全网交易量、流动池总规模及您的实时份额占比影响。",
    
    communityTitle: "加入完全去中心化社区",
    communitySubtitle: "UPEPE 属于全体社区成员。无团队预留，无私募抛压，纯粹由共识驱动的去中心化星辰大海。",
    communityTwitter: "关注官方推特 (X)",
    communityTelegram: "加入电报中文群 (Telegram)",
    communityJoin: "共建共享生态价值",
    
    footerCopyright: "© 2026 UPEPE. 保留所有权利。基于 BSC (币安智能链) 运行。",
    footerDisclaimer: "风险提示：加密货币交易与提供流动性具有一定的金融风险，请务必做好自我研究 (DYOR)。UPEPE为纯粹的社区自治项目。"
  }
};
