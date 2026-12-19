/* ============================================================
   content/图鉴/craft/站点配置.js —— 数据区上半：SITE_META / TOPICS / DEFAULT_TOPIC / CATEGORIES
   本文件属于【内容线】：主题、分类、品牌与页脚文案在这里改。
   合入：node engineering/拼合.mjs    校验：node engineering/校验.mjs（改完必跑）
   2026-10-27 派生为「工艺了解图鉴」时整段重写（数据区标记未动）
   2026-11-19 吸纳为本项目第三部图鉴：数据区原样迁入，只补 TOPICS[].code 与英文元信息
   ============================================================ */
/* ↓↓↓↓↓↓ 数据区原文（勿在本标记外添加内容）↓↓↓↓↓↓ */
/* ================== 模块配置区：接入时必改 ================== */
var SITE_META = {
  brand: '艺',                             // 品牌字（logo 已图形化为内联 SVG，此字段仅作 brandName 缺失时的兜底）
  brandName: '工艺知识图鉴',               // 顶栏品牌名（悬停 logo 区时展开显示的全称）
  brandShort: 'MFG',                       // 顶栏品牌简称（logo 旁常驻；悬停展开全称。MFG = Manufacturing，
                                           // 制造业英文缩写，行业通用。缺省回落 brandName）
  brandTagline: '一种工艺一条路',          // 品牌名下副标题（悬停展开态的第二行）
  pageTitle: '工艺知识图鉴',               // 列表 / 搜索 / 收藏视图的标签页标题
  brandNameEn: 'Craft Knowledge Atlas',    // 英文界面品牌全称（2026-11-19 补）
  brandShortEn: 'MFG',
  brandTaglineEn: 'One process, one path',
  pageTitleEn: 'Craft Knowledge Atlas',
  footerNoteEn: 'Craft Knowledge Atlas · a personal study project · sources are name references; figures are order-of-magnitude only',
  outFile: '工艺知识图鉴.html',             // 产物文件名（本项目 §三 可选字段，缺省取 brandName）
  pageDescription: '面向制造业入门者的工艺图鉴：一张词条讲清一种工艺的原理、能做什么形状、精度与表面、适合的批量、能加工的材料、典型缺陷；含主题导航、中英界面、拼音搜索与闪卡自测，单文件离线可用。',
  changelogTitle: '更新日志 · {brand}',     // 更新日志视图的标签页标题
  navLinks: [                              // 顶栏导航（单文件站默认一项；可清空 []）
    {label: '词条', current: true},
    {label: '自测', href: '#practice'},    // 闪卡自测视图入口
    {label: '更新', href: '#changelog'}    // 更新日志视图入口
  ],
  searchPlaceholder: '搜索工艺，试试「压铸」「注塑」「淬火」「氩弧焊」…',
  searchLabel: '搜索工艺',
  footerNote: '工艺知识图鉴 · 个人学习整理 · 来源为名称参照式，数值只讲量级',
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
   设计：侧栏一眼看全「制造工艺有几大块」——液态、固态、去除、连接、塑料复合、增材、热处理、后处理检测
   八大工艺族，外加一个 t0 总览说明图鉴的组织方式。t0 不是打开后的第一屏。
   顺序按「材料从哪里来、怎么成形、怎么精化、怎么接起来、怎么查」的工序逻辑排。
   nameEn / headingEn 可选：英文界面下侧栏 chips 与主题大标题取它们（缺则回退中文）。 */
var TOPICS = [
  {id: 't0', code: '01', name: '工艺图鉴总览', nameEn: 'Overview', heading: '工艺图鉴总览 · 这份图鉴怎么组织', headingEn: 'Overview · How this glossary is organized'},
  {id: 't1', code: '02', name: '液态成形', nameEn: 'Casting', heading: '液态成形 工艺图鉴', headingEn: 'Casting Glossary'},
  {id: 't2', code: '03', name: '固态成形', nameEn: 'Forming', heading: '固态成形 工艺图鉴', headingEn: 'Forming Glossary'},
  {id: 't3', code: '04', name: '材料去除', nameEn: 'Machining', heading: '材料去除 工艺图鉴', headingEn: 'Machining Glossary'},
  {id: 't4', code: '05', name: '连接工艺', nameEn: 'Joining', heading: '连接工艺 工艺图鉴', headingEn: 'Joining Glossary'},
  {id: 't5', code: '06', name: '塑料与复合材料成形', nameEn: 'Plastics and Composites', heading: '塑料与复合材料成形 工艺图鉴', headingEn: 'Plastics and Composites Glossary'},
  {id: 't6', code: '07', name: '增材制造', nameEn: 'Additive Manufacturing', heading: '增材制造 工艺图鉴', headingEn: 'Additive Manufacturing Glossary'},
  {id: 't7', code: '08', name: '热处理与改性', nameEn: 'Heat Treatment', heading: '热处理与改性 工艺图鉴', headingEn: 'Heat Treatment Glossary'},
  {id: 't8', code: '09', name: '后处理与检测', nameEn: 'Finishing and Inspection', heading: '后处理与检测 工艺图鉴', headingEn: 'Finishing and Inspection Glossary'}
];
var DEFAULT_TOPIC = 't1';   // 打开即显示「液态成形」——工艺卡片流；总览只作为可点进的主题

/* 细分类（主题内分节）
   本图鉴不设分节：每张卡只填 topic、不填 cat，主题内按编号顺序排列。
   若将来某主题内词条过多需要分节，再在此登记 CATEGORIES 并给卡片补 cat。 */
var CATEGORIES = [];

/* ↑↑↑↑↑↑ 数据区原文结束 ↑↑↑↑↑↑ */
