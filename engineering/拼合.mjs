import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadAtlasLibrary, serializeAtlasLibrary, outputFileName, atlasIslandTag, ATLAS_DATA_MARKER, ATLAS_ISLAND_ID } from './lib-atlas.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MARK_CFG = '/* ================== 模块配置区：接入时必改 ================== */';
const MARK_ENG = '/* ================== 引擎（以下无需改动） ================== */';

function escMeta(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function buildSite({
  contentDir = path.join(ROOT, 'content'),
  templatePath = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html'),
  outPath
} = {}) {
  const library = loadAtlasLibrary(contentDir, { templatePath });
  const atlas = library.atlases.find(item => item.id === library.defaultAtlas);
  /* 产物名唯一来源（2026-11-14 起合集优先）：图鉴清单.json 的 outFile → 该部 SITE_META.outFile → brandName */
  const target = outPath || path.join(ROOT, 'dist', outputFileName(atlas, library));
  const template = fs.readFileSync(templatePath, 'utf8');
  const { head, tail } = renderTemplate(template, library, atlasIslandTag(library));
  const output = head + MARK_CFG + '\n' + serializeAtlasLibrary(library, { schemaVersion: 2 }) + tail;
  const bytes = Buffer.byteLength(output, 'utf8');
  if (bytes > library.maxBytes) throw new Error('单文件体积超限：' + bytes + ' > ' + library.maxBytes + ' 字节，原产物未改动');
  /* 产物目录自建（2026-12-13 Mac 第一轮补）：新克隆/干净包里没有 dist/，不建就得手动 mkdir 才能开箱 */
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, output, 'utf8');
  return { bytes, characters: output.length, library, outPath: target };
}

/* 母版 → 壳的唯一口径（T44，2027-01-01）：拼合装全量数据岛，线上构建装空岛 + 分块清单，
   两边共用标题分享卡与数据岛定位的同一份逻辑，不再各写一遍走偏。 */
function renderTemplate(template, library, islandTag) {
  const begin = template.indexOf(MARK_CFG), end = template.indexOf(MARK_ENG);
  if (begin < 0 || end < begin) throw new Error('母版标记定位失败');
  const head = template.slice(0, begin), tail = template.slice(end);
  /* B5 按需解析（2026-12-03）：数据岛——每张卡的完整 JSON 原文以 text/plain 脚本块存放，放在主脚本之前
     （引擎按 id 取文本、按 KB_INDEX 切片、用时才 JSON.parse）。母版用 <!--ATLAS_DATA--> 标记位置；
     标记缺失（如 engineering/多图鉴测试.mjs 的极简夹具模板）时回退到 head 内最后一个 <script 之前。
     替换必须用函数形式：卡片原文里可能含 $，字符串形式的 replacement 会把 $& / $1 当成特殊模式。 */
  let headWithData;
  if (head.indexOf(ATLAS_DATA_MARKER) >= 0){
    headWithData = head.replace(ATLAS_DATA_MARKER, () => islandTag);
  } else {
    const scriptAt = head.lastIndexOf('<script');
    if (scriptAt < 0) throw new Error('母版 head 内没有 <script>，无法放置数据岛');
    headWithData = head.slice(0, scriptAt) + islandTag + head.slice(scriptAt);
  }
  const titlePattern = /<title>[^<]*<\/title>/g;
  if ((head.match(titlePattern) || []).length !== 1) throw new Error('母版head必须恰有一个title');
  const atlas = library.atlases.find(item => item.id === library.defaultAtlas);
  const meta = atlas.SITE_META;
  /* 2026-11-14：静态标题与分享卡属于**合集**——一个文件装多部图鉴时，不能拿默认图鉴的品牌顶替。 */
  const brand = library.title || meta.brandName || meta.pageTitle;
  if (!brand) throw new Error('合集缺少标题，且默认图鉴没有品牌名，无法生成分享卡');
  const totalCards = library.atlases.reduce((n, item) => n + item.KB_TERMS.length, 0);
  const description = brand + (library.title ? '' : (meta.brandTagline ? ' · ' + meta.brandTagline : '')) +
    ' —— ' + library.atlases.length + ' 部图鉴 · ' + totalCards + ' 张卡片，单文件离线可用的学习图鉴';
  // 分享抓取器不读取hash，静态元数据只描述默认图鉴。
  const tags = [
    '<title>' + escMeta(brand) + '</title>',
    '<meta name="description" content="' + escMeta(description) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="' + escMeta(brand) + '">',
    '<meta property="og:title" content="' + escMeta(brand) + '">',
    '<meta property="og:description" content="' + escMeta(description) + '">',
    '<meta property="og:locale" content="zh_CN">',
    '<meta property="og:locale:alternate" content="en_US">',
    '<meta name="twitter:card" content="summary">',
    '<meta name="twitter:title" content="' + escMeta(brand) + '">',
    '<meta name="twitter:description" content="' + escMeta(description) + '">'
  ].join('\n');
  return { head: headWithData.replace(titlePattern, () => tags), tail };
}

/* 线上拆包壳（T44）：数据岛留空，卡片正文走 data/ 分块按需加载；其余与单文件同一条模板链路。
   libText 由调用方传入（线上构建要先把 KB_TERMS/KB_INDEX 换成 __manifest/__chunks），这里只负责套模板。 */
export function buildShell({ library, libText, templatePath }) {
  const file = templatePath || (process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html'));
  const template = fs.readFileSync(file, 'utf8');
  const emptyIsland = '<script type="text/plain" id="' + ATLAS_ISLAND_ID + '"></script>';
  const { head, tail } = renderTemplate(template, library, emptyIsland);
  return head + MARK_CFG + '\n' + 'var ATLAS_LIBRARY = ' + libText + ';\n' + tail;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = buildSite();
    console.log('拼合完成 → ' + result.outPath);
    for (const atlas of result.library.atlases) {
      console.log('  图鉴 ' + atlas.id + '：中文 ' + atlas.KB_TERMS.length + ' / 英文 ' + (atlas.KB_TERMS_EN || []).length + ' / 日志 ' + (atlas.CHANGELOG || []).length);
    }
    console.log('  共 ' + result.library.atlases.length + ' 部，' + result.characters + ' 字符 / ' + result.bytes + ' 字节；静态分享卡：' + result.library.defaultAtlas);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
