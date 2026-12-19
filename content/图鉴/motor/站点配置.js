/* ============================================================
   content/图鉴-staging/motor/站点配置.js —— 数据区上半：SITE_META / TOPICS / DEFAULT_TOPIC / CATEGORIES
   本文件属于【内容线】：主题、分类、品牌与页脚文案在这里改。
   合入：node engineering/拼合.mjs    校验：node engineering/校验.mjs（改完必跑）
   2026-11-21 第五部「电机知识图鉴」预研间建档（照 craft 结构与数据区标记）
   ============================================================ */
/* ↓↓↓↓↓↓ 数据区原文（勿在本标记外添加内容）↓↓↓↓↓↓ */
/* ================== 模块配置区：接入时必改 ================== */
var SITE_META = {
  brand: '电',                             // 品牌字（logo 已图形化为内联 SVG，此字段仅作 brandName 缺失时的兜底）
  brandName: '电机知识图鉴',               // 顶栏品牌名（悬停 logo 区时展开显示的全称）
  brandShort: 'MOT',                       // 顶栏品牌简称（logo 旁常驻；悬停展开全称。MOT = Motor）
  brandTagline: '一台电机怎么转、怎么造、怎么配', // 品牌名下副标题（悬停展开态的第二行）
  pageTitle: '电机知识图鉴',               // 列表 / 搜索 / 收藏视图的标签页标题
  brandNameEn: 'Electric Machines Atlas',  // 英文界面品牌全称
  brandShortEn: 'MOT',
  brandTaglineEn: 'How a motor spins, is built and fits',
  pageTitleEn: 'Electric Machines Atlas',
  footerNoteEn: 'Electric Machines Atlas · a personal study project · sources are name references; figures are order-of-magnitude only',
  outFile: '电机知识图鉴.html',             // 产物文件名（本项目 §三 可选字段，缺省取 brandName）
  pageDescription: '面向机械设计工程师的电机图鉴：从整机到电磁原理、定子转子、机械配合、材料工艺，再到设计流程与测试失效——200 张词条按「认识整机 → 理解原理 → 拆解部件 → 学会设计 → 验证落地」五段主线展开；含主题导航、中英界面、拼音搜索与闪卡自测，单文件离线可用。',
  changelogTitle: '更新日志 · {brand}',     // 更新日志视图的标签页标题
  navLinks: [                              // 顶栏导航（单文件站默认一项；可清空 []）
    {label: '词条', current: true},
    {label: '自测', href: '#practice'},    // 闪卡自测视图入口
    {label: '更新', href: '#changelog'}    // 更新日志视图入口
  ],
  searchPlaceholder: '搜索电机，试试「PMSM」「齿槽转矩」「止口」「扁线」…',
  searchLabel: '搜索电机',
  footerNote: '电机知识图鉴 · 个人学习整理 · 来源为名称参照式，数值只讲量级',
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
   设计：侧栏一眼看全「电机的书怎么翻开」——先认整机、再懂原理、然后拆件、学设计、最后验证落地。
   十个主题按这条主线排，t0 是导读不是打开后的第一屏。
   nameEn / headingEn 可选：英文界面下侧栏 chips 与主题大标题取它们（缺则回退中文）。 */
var TOPICS = [
  {id: 't0', code: '01', name: '导读与学习路线', nameEn: 'Guide', heading: '导读与学习路线 · 这份图鉴怎么读', headingEn: 'Guide · How to read this atlas'},
  {id: 't1', code: '02', name: '认识电机', nameEn: 'Meet the Motor', heading: '认识电机 · 类型与整机', headingEn: 'Meet the Motor · Types and Assemblies'},
  {id: 't2', code: '03', name: '电磁基础', nameEn: 'Electromagnetic Basics', heading: '电磁基础 · 为什么会转', headingEn: 'Electromagnetic Basics · Why It Spins'},
  {id: 't3', code: '04', name: '永磁同步电机原理', nameEn: 'PMSM Principles', heading: '永磁同步电机原理 · 主线纵深', headingEn: 'PMSM Principles · The Core Track'},
  {id: 't4', code: '05', name: '定子与绕组', nameEn: 'Stator and Windings', heading: '定子与绕组 · 拆解部件（一）', headingEn: 'Stator and Windings · Disassembly I'},
  {id: 't5', code: '06', name: '转子与永磁体', nameEn: 'Rotor and Magnets', heading: '转子与永磁体 · 拆解部件（二）', headingEn: 'Rotor and Magnets · Disassembly II'},
  {id: 't6', code: '07', name: '机械结构与配合', nameEn: 'Structure and Fits', heading: '机械结构与配合 · 结构件与公差', headingEn: 'Structure and Fits · Parts and Tolerances'},
  {id: 't7', code: '08', name: '材料与工艺', nameEn: 'Materials and Processes', heading: '材料与工艺 · 设计的输入', headingEn: 'Materials and Processes · Inputs to Design'},
  {id: 't8', code: '09', name: '选型与设计流程', nameEn: 'Design Flow', heading: '选型与设计流程 · 学会设计', headingEn: 'Design Flow · Learning to Design'},
  {id: 't9', code: '10', name: '测试、标准与失效', nameEn: 'Test and Failure', heading: '测试、标准与失效 · 验证落地', headingEn: 'Test and Failure · Verification'}
];
var DEFAULT_TOPIC = 't1';   // 打开即显示「认识电机」——先看懂整机再往下走；导读作为可点进的主题

/* 细分类（主题内分节）
   本图鉴不设分节：每张卡只填 topic、不填 cat，主题内按编号顺序排列。
   若将来某主题内词条过多需要分节，再在此登记 CATEGORIES 并给卡片补 cat。 */
var CATEGORIES = [];

/* ↑↑↑↑↑↑ 数据区原文结束 ↑↑↑↑↑↑ */
