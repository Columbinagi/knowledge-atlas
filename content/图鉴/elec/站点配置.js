/* ============================================================
   content/图鉴-staging/elec/站点配置.js —— 数据区上半：SITE_META / TOPICS / DEFAULT_TOPIC / CATEGORIES
   本文件属于【内容线】：主题、分类、品牌与页脚文案在这里改。
   预研间文件：验收通过后由项目经理整包移入 content/图鉴/elec/ 并登记 图鉴清单.json（图鉴代号 4，身份色 #6D28D9）。
   2026-11-20 建部：第四部图鉴「汽车电子知识图鉴」，九主题 160 卡（中文 160 + 英文 160）
   ============================================================ */
/* ↓↓↓↓↓↓ 数据区原文（勿在本标记外添加内容）↓↓↓↓↓↓ */
/* ================== 模块配置区：接入时必改 ================== */
var SITE_META = {
  brand: 'EE',                             // 品牌字（brandName 缺失时的兜底；本部品牌简称 EE = Electric/Electronics）
  brandName: '汽车电子知识图鉴',           // 顶栏品牌名（悬停 logo 区时展开显示的全称）
  brandShort: 'EE',                        // 顶栏品牌简称（logo 旁常驻；悬停展开全称）
  brandTagline: '一辆车的电子神经与肌肉',  // 品牌名下副标题（悬停展开态的第二行）
  pageTitle: '汽车电子知识图鉴',           // 列表 / 搜索 / 收藏视图的标签页标题
  brandNameEn: 'Auto Electronics Atlas',   // 英文界面品牌全称
  brandShortEn: 'EE',
  brandTaglineEn: 'The electronic nerves and muscles of a car',
  pageTitleEn: 'Auto Electronics Atlas',
  footerNoteEn: 'Auto Electronics Atlas · a personal study project · sources are name references; figures are order-of-magnitude only',
  outFile: '汽车电子知识图鉴.html',        // 产物文件名（本项目 §三 可选字段，缺省取 brandName）
  pageDescription: '面向汽车行业入门者的电子图鉴：一张词条讲清一个器件、电路、协议或软件模块的原理、关键指标、失效模式与选型取舍；覆盖车规芯片、功率电子、传感器执行器、车载网络、域控软件、电子电气架构、电磁兼容与可靠性、电子制造与测试九大主题，含主题导航、中英界面、拼音搜索与闪卡自测，单文件离线可用。',
  changelogTitle: '更新日志 · {brand}',    // 更新日志视图的标签页标题
  navLinks: [                              // 顶栏导航（单文件站默认一项；可清空 []）
    {label: '词条', current: true},
    {label: '自测', href: '#practice'},    // 闪卡自测视图入口
    {label: '更新', href: '#changelog'}    // 更新日志视图入口
  ],
  searchPlaceholder: '搜索汽车电子，试试「IGBT」「CAN」「域控制器」「回流焊」…',
  searchLabel: '搜索汽车电子',
  footerNote: '汽车电子知识图鉴 · 个人学习整理 · 来源为名称参照式，数值只讲量级',
  /* 标题模板。可用 {name} {nameEn} {topic} {q} {brand}，改这里即全站生效 */
  titleTemplate: '{name} · {brand}',       // 词条详情
  notFoundTitle: '这一条走丢了 · {brand}',  // 无效词条
  searchTitle: '搜索「{q}」· {brand}',      // 搜索结果
  /* 主题色。themeDefault 须是 THEME_COLORS 里的键；
     themeColors 提供则整表覆盖内置八色（结构见引擎区 THEME_COLORS） */
  themeDefault: 'klein',
  themeColors: null
};

/* 主题（侧栏 chips，三级体系第一级；首页默认展示 DEFAULT_TOPIC）
   设计：侧栏一眼看全「一辆车的电子由哪几块拼成」——从芯片、功率、传感器，
   到把它们连起来的网络，再到承载它们的软件与架构，最后是保证上车的兼容、可靠与制造。
   九大主题 + 一个 t0 总览说明图鉴的组织方式。t0 不是打开后的第一屏。
   顺序按「元器件 → 功率 → 感知执行 → 通信 → 软件 → 架构 → 可靠 → 制造」的层级逻辑排。
   nameEn / headingEn 可选：英文界面下侧栏 chips 与主题大标题取它们（缺则回退中文）。 */
var TOPICS = [
  {id: 't0', code: '01', name: '图鉴总览', nameEn: 'Overview', heading: '图鉴总览 · 这份图鉴怎么组织', headingEn: 'Overview · How this atlas is organized'},
  {id: 't1', code: '02', name: '车规芯片与半导体', nameEn: 'Chips & Semiconductors', heading: '车规芯片与半导体 图鉴', headingEn: 'Chips & Semiconductors Glossary'},
  {id: 't2', code: '03', name: '功率电子与电驱', nameEn: 'Power Electronics & e-Drive', heading: '功率电子与电驱 图鉴', headingEn: 'Power Electronics & e-Drive Glossary'},
  {id: 't3', code: '04', name: '传感器与执行器', nameEn: 'Sensors & Actuators', heading: '传感器与执行器 图鉴', headingEn: 'Sensors & Actuators Glossary'},
  {id: 't4', code: '05', name: '车载网络与通信', nameEn: 'In-Vehicle Networks', heading: '车载网络与通信 图鉴', headingEn: 'In-Vehicle Networks Glossary'},
  {id: 't5', code: '06', name: '域控与软件', nameEn: 'Domain Control & Software', heading: '域控与软件 图鉴', headingEn: 'Domain Control & Software Glossary'},
  {id: 't6', code: '07', name: '电子电气架构', nameEn: 'E/E Architecture', heading: '电子电气架构 图鉴', headingEn: 'E/E Architecture Glossary'},
  {id: 't7', code: '08', name: '电磁兼容与可靠性', nameEn: 'EMC & Reliability', heading: '电磁兼容与可靠性 图鉴', headingEn: 'EMC & Reliability Glossary'},
  {id: 't8', code: '09', name: '电子制造与测试', nameEn: 'Manufacturing & Test', heading: '电子制造与测试 图鉴', headingEn: 'Manufacturing & Test Glossary'}
];
var DEFAULT_TOPIC = 't1';   // 打开即显示「车规芯片与半导体」——硬件是理解汽车电子的地基；总览只作为可点进的主题

/* 细分类（主题内分节）
   本图鉴不设分节：每张卡只填 topic、不填 cat，主题内按编号顺序排列。
   若将来某主题内词条过多需要分节，再在此登记 CATEGORIES 并给卡片补 cat。 */
var CATEGORIES = [];

/* ↑↑↑↑↑↑ 数据区原文结束 ↑↑↑↑↑↑ */
