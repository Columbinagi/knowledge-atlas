/* ↓↓↓↓↓↓ 数据区原文（勿在本标记外添加内容）↓↓↓↓↓↓ */
/* ================== 模块配置区：接入时必改 ================== */
/* 图鉴骨架 · 站点配置。复制本目录到 content/图鉴/<图鉴id>/ 后，把下面 6 处占位符改成本部的值。
   字段清单与必填项见 CONTRACT.md §三；改完跑 node engineering/拼合.mjs → 校验.mjs。 */
var SITE_META = {
  brand: '鉴',                              // 品牌字（无图标时的标题兜底）
  brandName: '示例图鉴',                     // 顶栏品牌全称；也是产物文件名的缺省来源
  brandShort: 'DEMO',                       // 顶栏简称（窄屏常驻）
  brandTagline: '一句话说明这份图鉴讲什么',   // 品牌副标题
  pageTitle: '示例图鉴',                     // 标签页标题（列表 / 搜索 / 收藏）
  brandNameEn: 'Example Atlas',
  pageTitleEn: 'Example Atlas',
  /* 以下四项是必填（校验会拦）：标题模板，{brand}/{name}/{q} 由引擎替换 */
  changelogTitle: '更新日志 · {brand}',
  titleTemplate: '{name} · {brand}',
  notFoundTitle: '这一条走丢了 · {brand}',
  searchTitle: '搜索「{q}」· {brand}',
  /* 可选：产物文件名（含扩展名）。不写则取 brandName + '.html' */
  outFile: '示例图鉴.html'
};

var TOPICS = [
  {id: 't0', code: '01', name: '示例主题', nameEn: 'Sample Topic',
   heading: '示例主题 · 这份图鉴怎么组织', headingEn: 'Sample Topic · How this atlas is organized'}
];

var DEFAULT_TOPIC = 't0';

var CATEGORIES = [
  {id: 'c1', topic: 't0', name: '示例分类', nameEn: 'Sample Category'}
];
/* ↑↑↑↑↑↑ 数据区原文结束 ↑↑↑↑↑↑ */
