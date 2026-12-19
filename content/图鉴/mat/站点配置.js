/* ============================================================
   content/图鉴/mat/站点配置.js —— 数据区上半：SITE_META / TOPICS / DEFAULT_TOPIC / CATEGORIES
   本文件属于【内容线】：主题、分类、品牌与页脚文案在这里改。
   合入：node engineering/拼合.mjs    校验：node engineering/校验.mjs（改完必跑）
   2026-10-27 派生为「材料了解图鉴」时整段重写（数据区标记未动）
   2026-11-14 吸纳为本项目第二部图鉴：数据区原样迁入，只补 TOPICS[].code 与英文元信息
   ============================================================ */
/* ↓↓↓↓↓↓ 数据区原文（勿在本标记外添加内容）↓↓↓↓↓↓ */
/* ================== 模块配置区：接入时必改 ================== */
var SITE_META = {
  brand: '料',                             // 品牌字（引擎 logo 已图形化，此字段仅作标题兜底保留）
  brandName: '材料知识图鉴',                // 顶栏品牌名（悬停 logo 区时展开显示的全称）
  brandShort: 'MAT',                       // 顶栏品牌简称（MAT = Materials，材料英文缩写；缺省回落 brandName）
  brandTagline: '按材料家族认牌号：金属、塑料、橡胶、陶瓷与复合材料',           // 品牌名下副标题（悬停展开态的第二行）
  pageTitle: '材料知识图鉴',                // 列表 / 搜索 / 收藏视图的标签页标题
  brandNameEn: 'Materials Atlas',          // 英文界面品牌全称（2026-11-14 补）
  brandShortEn: 'MAT',
  brandTaglineEn: 'Material families and grades, from metals and plastics to composites',
  pageTitleEn: 'Materials Atlas',
  footerNoteEn: 'Materials Atlas · a personal study project · every figure carries a date and a source',
  outFile: '材料知识图鉴.html',             // 产物文件名（本项目 §三 可选字段，缺省取 brandName）
  pageDescription: '面向选材的材料知识图鉴：一张词条讲清一种材料是什么、有哪些牌号、和相近材料差在哪、什么场合该选它；含主题导航、中英界面、拼音搜索与闪卡自测，单文件离线可用。',
  changelogTitle: '更新日志 · {brand}',     // 更新日志视图的标签页标题
  navLinks: [                              // 顶栏导航（单文件站默认一项；可清空 []）
    {label: '词条', current: true},
    {label: '自测', href: '#practice'},
    {label: '更新', href: '#changelog'}
  ],
  searchPlaceholder: '搜索材料，试试「不锈钢」「POM」「丁腈」…',
  searchLabel: '搜索材料',
  footerNote: '材料知识图鉴 · 个人学习整理 · 数据类表述均标注时间锚点与来源',
  /* 标题模板。可用 {name} {nameEn} {topic} {q} {brand}，改这里即全站生效 */
  titleTemplate: '{name} · {brand}',       // 词条详情
  notFoundTitle: '这一条走丢了 · {brand}',  // 无效词条
  searchTitle: '搜索「{q}」· {brand}',      // 搜索结果
  /* 主题色。themeDefault 须是 THEME_COLORS 里的键；themeColors 提供则整表覆盖内置八色 */
  themeDefault: 'klein',
  themeColors: null
};

/* 主题（侧栏 chips，三级体系第一级；首页默认展示 DEFAULT_TOPIC）
   八个主题按材料家族划分：七个材料大类 + 一个总览（说明图鉴怎么读）。
   t0「材料图鉴总览」是导读主题，不是打开后的第一屏。
   nameEn / headingEn 可选：英文界面下侧栏 chips 与主题大标题取它们（缺则回退中文）。 */
var TOPICS = [
  {id: 't0', code: '01', name: '材料图鉴总览', nameEn: 'Overview', heading: '材料图鉴总览 · 这份图鉴怎么组织', headingEn: 'Overview · How this glossary is organized'},
  {id: 't1', code: '02', name: '金属材料', nameEn: 'Metals', heading: '金属材料 图鉴', headingEn: 'Metals Glossary'},
  {id: 't2', code: '03', name: '塑料', nameEn: 'Plastics', heading: '塑料 图鉴', headingEn: 'Plastics Glossary'},
  {id: 't3', code: '04', name: '橡胶与弹性体', nameEn: 'Rubbers and Elastomers', heading: '橡胶与弹性体 图鉴', headingEn: 'Rubbers and Elastomers Glossary'},
  {id: 't4', code: '05', name: '陶瓷与玻璃', nameEn: 'Ceramics and Glass', heading: '陶瓷与玻璃 图鉴', headingEn: 'Ceramics and Glass Glossary'},
  {id: 't5', code: '06', name: '复合材料', nameEn: 'Composites', heading: '复合材料 图鉴', headingEn: 'Composites Glossary'},
  {id: 't6', code: '07', name: '天然与建筑材料', nameEn: 'Natural and Building Materials', heading: '天然与建筑材料 图鉴', headingEn: 'Natural and Building Materials Glossary'},
  {id: 't7', code: '08', name: '功能与特种材料', nameEn: 'Functional and Specialty Materials', heading: '功能与特种材料 图鉴', headingEn: 'Functional and Specialty Materials Glossary'}
];
var DEFAULT_TOPIC = 't1';   // 打开即显示「金属材料」——材料卡片流；总览只作为可点进的主题

/* 细分类（主题内分节）。cat id 按 c1、c2…… 顺序编号，每个挂到对应 topic；
   t7「功能与特种材料」不设分节（该主题词条 cat 留空、显式写 topic: t7）。 */
var CATEGORIES = [
  {id: 'c1', topic: 't1', name: '碳钢与合金钢', nameEn: 'Carbon and Alloy Steels'},
  {id: 'c2', topic: 't1', name: '不锈钢', nameEn: 'Stainless Steels'},
  {id: 'c3', topic: 't1', name: '铸铁与铸钢', nameEn: 'Cast Irons and Cast Steels'},
  {id: 'c4', topic: 't1', name: '铝合金', nameEn: 'Aluminium Alloys'},
  {id: 'c5', topic: 't1', name: '铜合金', nameEn: 'Copper Alloys'},
  {id: 'c6', topic: 't1', name: '钛镁锌镍', nameEn: 'Titanium, Magnesium, Zinc and Nickel'},
  {id: 'c7', topic: 't2', name: '通用塑料', nameEn: 'Commodity Plastics'},
  {id: 'c8', topic: 't2', name: '工程塑料', nameEn: 'Engineering Plastics'},
  {id: 'c9', topic: 't2', name: '特种工程塑料', nameEn: 'Specialty Engineering Plastics'},
  {id: 'c10', topic: 't2', name: '热固性塑料', nameEn: 'Thermosetting Plastics'},
  {id: 'c11', topic: 't2', name: '弹性体与发泡', nameEn: 'Elastomers and Foams'},
  {id: 'c12', topic: 't3', name: '通用橡胶', nameEn: 'General-Purpose Rubbers'},
  {id: 'c13', topic: 't3', name: '耐油橡胶', nameEn: 'Oil-Resistant Rubbers'},
  {id: 'c14', topic: 't3', name: '耐候橡胶', nameEn: 'Weather-Resistant Rubbers'},
  {id: 'c15', topic: 't3', name: '耐高温橡胶', nameEn: 'High-Temperature Rubbers'},
  {id: 'c16', topic: 't3', name: '特种橡胶', nameEn: 'Specialty Rubbers'},
  {id: 'c17', topic: 't4', name: '结构陶瓷', nameEn: 'Structural Ceramics'},
  {id: 'c18', topic: 't4', name: '功能陶瓷', nameEn: 'Functional Ceramics'},
  {id: 'c19', topic: 't4', name: '玻璃', nameEn: 'Glass'},
  {id: 'c20', topic: 't5', name: '纤维增强', nameEn: 'Fiber-Reinforced'},
  {id: 'c21', topic: 't5', name: '夹层与多相', nameEn: 'Sandwich and Multiphase'},
  {id: 'c22', topic: 't6', name: '木材与人造板', nameEn: 'Wood and Wood-Based Panels'},
  {id: 'c23', topic: 't6', name: '竹材', nameEn: 'Bamboo'},
  {id: 'c24', topic: 't6', name: '皮革', nameEn: 'Leather'},
  {id: 'c25', topic: 't6', name: '纺织纤维', nameEn: 'Textile Fibres'},
  {id: 'c26', topic: 't6', name: '石材', nameEn: 'Dimension Stone'},
  {id: 'c27', topic: 't1', name: '永磁与硬质合金', nameEn: 'Permanent Magnets and Cemented Carbides'},
  {id: 'c28', topic: 't4', name: '耐火与建筑陶瓷', nameEn: 'Refractory and Construction Ceramics'},
  {id: 'c29', topic: 't6', name: '混凝土与砌体', nameEn: 'Concrete and Masonry'},
  {id: 'c30', topic: 't6', name: '保温与防水', nameEn: 'Thermal Insulation and Waterproofing'},
  {id: 'c31', topic: 't6', name: '板材与饰面', nameEn: 'Panels and Facing Boards'}
];

/* ↑↑↑↑↑↑ 数据区原文结束 ↑↑↑↑↑↑ */
