/* ============================================================
   engineering/期望.mjs —— 产物与内容快照期望的唯一来源（2026-12-19 整顿批；2027-01-01 T44-B 拆三段）
   用法：
     node engineering/期望.mjs --check                       两侧＋公共统计全查（只读）
     node engineering/期望.mjs --check --target=online       只查公共统计＋online（不碰 dist/）
     node engineering/期望.mjs --check --target=offline      只查公共统计＋offline（不碰 dist-online/）
     node engineering/期望.mjs --check=consistency           双产物一致性校验（发版档专用，需双产物齐备）
     node engineering/期望.mjs --update                      重算 shared／offline／online 并写回
     node engineering/期望.mjs --update --target=online      只重算并写回 online 段，不碰 offline／shared
     node engineering/期望.mjs --update --target=offline     只重算并写回 offline 段，不碰 online／shared
     node engineering/期望.mjs --print                       打印「收尾事实块」＋期望表是否一致
   设计：期望表仍只有一份 engineering/期望.json，分 shared／offline／online 三段。
     shared 放模板指纹、五部清单、中英卡数、日志条数与最新日期、材料技术要求、人工搜索命中数，是唯一来源。
   红线：只用 Node 内置模块 + 本地库，零依赖；检查只读；--update 只写本目录的 期望.json。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';
import { parseKnowledgeDir } from './lib-md.mjs';
import { loadTechReqMap, attachTechReq } from './lib-tech-req.mjs';
import { isAppleDouble } from './lib-fs.mjs';
import { loadMergeRules, jsonCard, resolveTemplatePath } from './lib-merge.mjs';
import { readAtlasRegistry, atlasContentDir } from './lib-atlas.mjs';
import { buildChangelog } from './汇总日志.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');
const FILE = path.join(ROOT, 'engineering', '期望.json');
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
const fmt = (n) => Number(n).toLocaleString('en-US');

/* 其它脚本 import 这一份，不再各自硬编码快照数字 */
export const snapshot = JSON.parse(fs.readFileSync(FILE, 'utf8'));

function walkFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (isAppleDouble(name)) continue;
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkFiles(p, out);
    else out.push(p);
  }
  return out;
}

export function decodeManifestBuf(buf) {
  return JSON.parse((buf[0] === 0x1f && buf[1] === 0x8b) ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8'));
}

export function latestChangelogDate(list) {
  return (Array.isArray(list) ? list : [])
    .map((c) => String((c || {}).date || ''))
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort()
    .pop() || '';
}

export function extractIsland(html) {
  const m = html.match(/<script type="text\/plain" id="atlasSrc">([\s\S]*?)<\/script>/);
  return m ? m[1] : null;
}

function braceEnd(text, start) {
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') { inStr = true; continue; }
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (!depth) return i;
    }
  }
  throw new Error('ATLAS_LIBRARY 括号不配对');
}

export function parseAtlasLibraryVar(html) {
  const marker = 'var ATLAS_LIBRARY = ';
  const at = html.indexOf(marker);
  if (at < 0) throw new Error('找不到 var ATLAS_LIBRARY = ');
  const start = html.indexOf('{', at + marker.length);
  if (start < 0) throw new Error('找不到 ATLAS_LIBRARY 起始 {');
  return JSON.parse(html.slice(start, braceEnd(html, start) + 1));
}

export function pickPublicConfig(lib) {
  if (!lib || typeof lib !== 'object') return null;
  return {
    schemaVersion: lib.schemaVersion,
    collectionId: lib.collectionId,
    defaultAtlas: lib.defaultAtlas,
    maxAtlases: lib.maxAtlases,
    maxBytes: lib.maxBytes,
    title: lib.title,
    outFile: lib.outFile,
    atlases: Array.isArray(lib.atlases) ? lib.atlases.map((a) => ({
      id: a.id,
      code: a.code,
      color: a.color,
      mark: a.mark,
      SITE_META: a.SITE_META,
      TOPICS: a.TOPICS,
      DEFAULT_TOPIC: a.DEFAULT_TOPIC,
      CATEGORIES: a.CATEGORIES
    })) : []
  };
}

function onlineDataDigest(onlineDir) {
  const dataDir = path.join(onlineDir, 'data');
  const files = walkFiles(dataDir)
    .map((f) => ({ rel: path.relative(onlineDir, f).split(path.sep).join('/'), buf: fs.readFileSync(f) }))
    .sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
  const h = crypto.createHash('sha256');
  for (const f of files) h.update(f.rel + '\0' + sha256(f.buf) + '\n');
  return h.digest('hex').toUpperCase();
}

/* 材料技术要求全量形状（双语收缩 2026-12-20：技术要求仅中文进入视图，闸门只以中文源为准） */
function techReqShape() {
  const atlasDir = path.join(CONTENT, '图鉴', 'mat');
  const zh = parseKnowledgeDir(path.join(atlasDir, '知识库'));
  attachTechReq(zh, loadTechReqMap(atlasDir, 'zh'));
  const out = { ids: 0, sections: 0, items: 0, scene1: 0, scene2: 0, scene3: 0, items3: 0, items4: 0, items5: 0, items6: 0 };
  for (const term of zh) {
    if (term.id === 'overview') continue;
    out.ids++;
    const ss = (term.techReq && term.techReq.sections) || [];
    out.sections += ss.length;
    const scenes = ss.length - 1;
    if (scenes === 1) out.scene1++;
    else if (scenes === 2) out.scene2++;
    else if (scenes === 3) out.scene3++;
    for (const s of ss) {
      const n = (s.items || []).length;
      out.items += n;
      if (n >= 3 && n <= 6) out['items' + n]++;
    }
  }
  return { zhTerms: zh.length, ...out };
}

/* 公共统计：只读 content/ 与母版，不碰 dist/ 或 dist-online/；日志直接读三处源 */
export function sharedFacts() {
  const tplBuf = fs.readFileSync(resolveTemplatePath());
  const registry = readAtlasRegistry(CONTENT);
  const atlases = registry.atlases.map((entry) => entry.id);
  const cardCounts = {};
  for (const entry of registry.atlases) {
    const dir = atlasContentDir(CONTENT, entry);
    const zh = parseKnowledgeDir(path.join(dir, '知识库'));
    const en = parseKnowledgeDir(path.join(dir, '知识库-en'), { optional: true, allowStageLess: true });
    cardCounts[entry.id] = { zh: zh.length, en: en.length };
  }
  const log = buildChangelog(ROOT);
  return {
    template: { bytes: tplBuf.length, sha256: sha256(tplBuf) },
    atlases,
    cardCounts,
    changelogEntries: log.length,
    changelogLatest: latestChangelogDate(log),
    techReq: techReqShape()
  };
}

export function offlineFacts() {
  const distDir = path.join(ROOT, 'dist');
  if (!fs.existsSync(distDir)) throw new Error('缺少离线产物目录：dist/');
  const distNames = fs.readdirSync(distDir).filter((f) => f.endsWith('.html') && !isAppleDouble(f)).sort();
  if (distNames.length !== 1) throw new Error('dist/ 下应恰有 1 个 .html 产物，实际 ' + distNames.length + ' 个');
  const distBuf = fs.readFileSync(path.join(distDir, distNames[0]));
  return { bytes: distBuf.length, sha256: sha256(distBuf) };
}

export function onlineFacts(onlineDir = path.join(ROOT, 'dist-online')) {
  const indexPath = path.join(onlineDir, 'index.html');
  const dataDir = path.join(onlineDir, 'data');
  if (!fs.existsSync(indexPath) || !fs.existsSync(dataDir)) {
    throw new Error('缺少线上目录版产物：' + path.relative(ROOT, onlineDir) + '/');
  }
  const onlineFiles = walkFiles(onlineDir);
  const indexBuf = fs.readFileSync(indexPath);
  return {
    files: onlineFiles.length,
    bytes: onlineFiles.reduce((s, f) => s + fs.statSync(f).size, 0),
    indexBytes: indexBuf.length,
    indexSha256: sha256(indexBuf),
    dataSha256: onlineDataDigest(onlineDir)
  };
}

/* 当前产物与内容的快照事实：按 target 惰性读取，绝不触碰另一侧目录 */
export function currentFacts({ target = '' } = {}) {
  const out = { shared: sharedFacts() };
  if (!target || target === 'offline') out.offline = offlineFacts();
  if (!target || target === 'online') out.online = onlineFacts();
  return out;
}

/* 可机算字段与期望表的差异列表；matSearch 属人工维护，不进自动比对 */
export function diffFacts(facts, target = '') {
  const out = [];
  const cmp = (label, got, want) => {
    if (!isDeepStrictEqual(got, want)) out.push(label + '：期望 ' + JSON.stringify(want) + '／实际 ' + JSON.stringify(got));
  };
  if (facts.shared) {
    const want = snapshot.shared || {};
    cmp('shared.template', facts.shared.template, want.template);
    cmp('shared.atlases', facts.shared.atlases, want.atlases);
    cmp('shared.cardCounts', facts.shared.cardCounts, want.cardCounts);
    cmp('shared.changelogEntries', facts.shared.changelogEntries, want.changelogEntries);
    cmp('shared.changelogLatest', facts.shared.changelogLatest, want.changelogLatest);
    cmp('shared.techReq', facts.shared.techReq, want.techReq);
  }
  if ((!target || target === 'offline') && facts.offline) cmp('offline', facts.offline, snapshot.offline);
  if ((!target || target === 'online') && facts.online) cmp('online', facts.online, snapshot.online);
  return out;
}

/* 双产物一致性校验（发版档专用）：需 dist/ 与 dist-online/ 齐备，核对中英文卡片、日志、同义词与公共配置 */
export function checkConsistency({ distPath, onlineDir = path.join(ROOT, 'dist-online') } = {}) {
  const errors = [];
  const fail = (msg) => errors.push(msg);

  let targetDist = distPath;
  if (!targetDist) {
    const distDir = path.join(ROOT, 'dist');
    if (!fs.existsSync(distDir)) return { ok: false, errors: ['缺少离线产物目录：dist/'], summary: {} };
    const names = fs.readdirSync(distDir).filter((f) => f.endsWith('.html') && !isAppleDouble(f)).sort();
    if (names.length !== 1) return { ok: false, errors: ['dist/ 下应恰有 1 个 .html 产物，实际 ' + names.length + ' 个'], summary: {} };
    targetDist = path.join(distDir, names[0]);
  }
  const shellPath = path.join(onlineDir, 'index.html');
  const dataDir = path.join(onlineDir, 'data');
  if (!fs.existsSync(targetDist)) return { ok: false, errors: ['缺少离线产物：' + targetDist], summary: {} };
  if (!fs.existsSync(shellPath) || !fs.existsSync(dataDir)) return { ok: false, errors: ['缺少线上目录版：' + onlineDir], summary: {} };

  const distHtml = fs.readFileSync(targetDist, 'utf8');
  const shellHtml = fs.readFileSync(shellPath, 'utf8');
  const offIsland = extractIsland(distHtml);
  const onIsland = extractIsland(shellHtml);
  if (!offIsland || !offIsland.length) fail('离线产物缺少有效数据岛 #atlasSrc');
  if (onIsland === null) fail('线上壳缺少数据岛占位 #atlasSrc');
  else if (onIsland.trim() !== '') fail('线上壳数据岛未清空（字符数 ' + onIsland.length + '）');

  let offLib = null, onLib = null;
  try { offLib = parseAtlasLibraryVar(distHtml); } catch (e) { fail('离线 ATLAS_LIBRARY 解析失败：' + e.message); }
  try { onLib = parseAtlasLibraryVar(shellHtml); } catch (e) { fail('线上 ATLAS_LIBRARY 解析失败：' + e.message); }
  if (!offLib || !onLib || !offIsland) return { ok: false, errors, summary: {} };

  /* 1. 公共配置与构建元数据 */
  if (!isDeepStrictEqual(pickPublicConfig(onLib), pickPublicConfig(offLib))) {
    fail('公共配置不一致（collection/defaultAtlas/max/title/outFile 或各部 SITE_META/TOPICS/CATEGORIES/code/color/mark 不同）');
  }
  const offIslandSha = sha256(Buffer.from(offIsland, 'utf8'));
  const offIslandBytes = Buffer.byteLength(offIsland, 'utf8');
  if (!onLib.build || onLib.build.mode !== 'split') fail('线上 build.mode 不是 split');
  else {
    if (onLib.build.sourceSha !== offIslandSha) fail('线上 build.sourceSha 与离线数据岛 SHA 不一致：' + onLib.build.sourceSha + ' ≠ ' + offIslandSha);
    if (onLib.build.sourceBytes !== offIslandBytes) fail('线上 build.sourceBytes 与离线数据岛字节不一致：' + onLib.build.sourceBytes + ' ≠ ' + offIslandBytes);
  }

  /* 2. 同义词 */
  if (!isDeepStrictEqual(onLib.synonyms || [], offLib.synonyms || [])) {
    fail('同义词表不一致：离线 ' + (offLib.synonyms || []).length + ' 组／线上 ' + (onLib.synonyms || []).length + ' 组');
  }

  /* 3. 更新日志 */
  const logFile = path.join(dataDir, 'changelog.zh.json');
  let onLog = null;
  try { onLog = JSON.parse(fs.readFileSync(logFile, 'utf8')); } catch (e) { fail('线上日志缺失或损坏：data/changelog.zh.json'); }
  const offLog = offLib.CHANGELOG !== undefined ? offLib.CHANGELOG : (offLib.atlases[0] && offLib.atlases[0].CHANGELOG);
  if (!Array.isArray(offLog)) fail('离线产物缺少有效 CHANGELOG');
  if (!Array.isArray(onLog) || !onLog.length) fail('线上日志为空或非数组');
  if (Array.isArray(offLog) && Array.isArray(onLog)) {
    if (!isDeepStrictEqual(onLog, offLog)) fail('更新日志不一致（offline ' + offLog.length + ' 条 vs online ' + onLog.length + ' 条，内容不同）');
    const wantLatest = latestChangelogDate(offLog);
    const gotLatest = onLib.__changelog && onLib.__changelog.latest;
    if (gotLatest !== wantLatest) fail('线上壳 __changelog.latest 与离线日志最新日期不一致：' + gotLatest + ' ≠ ' + wantLatest);
  }

  /* 4. 逐部中英文卡片 */
  const mergeRules = loadMergeRules();
  let zhCards = 0, enCards = 0;
  if (offLib.atlases.length !== onLib.atlases.length) {
    fail('图鉴数量不一致：offline ' + offLib.atlases.length + '／online ' + onLib.atlases.length);
  }
  for (const onAtlas of onLib.atlases) {
    const offAtlas = offLib.atlases.find((a) => a.id === onAtlas.id);
    if (!offAtlas) { fail('线上图鉴在离线中不存在：' + onAtlas.id); continue; }
    const offZhTerms = offAtlas.KB_TERMS || [], offEnTerms = offAtlas.KB_TERMS_EN || [];
    const offZhIdx = offAtlas.KB_INDEX || [], offEnIdx = offAtlas.KB_INDEX_EN || [];
    if (onAtlas.__termCount !== offZhTerms.length) fail(onAtlas.id + ' 壳 __termCount 不一致：' + onAtlas.__termCount + ' ≠ ' + offZhTerms.length);
    if (onAtlas.__termCountEn !== offEnTerms.length) fail(onAtlas.id + ' 壳 __termCountEn 不一致：' + onAtlas.__termCountEn + ' ≠ ' + offEnTerms.length);

    let mf = null;
    try { mf = decodeManifestBuf(fs.readFileSync(path.join(onlineDir, onAtlas.__manifest || ''))); } catch (e) {
      fail(onAtlas.id + ' 清单缺失或损坏：' + onAtlas.__manifest); continue;
    }
    if (!isDeepStrictEqual(mf.__chunks, onAtlas.__chunks)) fail(onAtlas.id + ' 清单 __chunks 与壳不一致');
    if (!isDeepStrictEqual(mf.KB_TERMS || [], offZhTerms)) fail(onAtlas.id + ' 中文轻清单 KB_TERMS 不一致');
    if (!isDeepStrictEqual(mf.KB_TERMS_EN || [], offEnTerms)) fail(onAtlas.id + ' 英文轻清单 KB_TERMS_EN 不一致');
    if (!isDeepStrictEqual(mf.KB_INDEX || [], offZhIdx)) fail(onAtlas.id + ' 中文索引 KB_INDEX 不一致');

    /* 中文块逐字符对照离线数据岛 */
    const zhChunks = ((onAtlas.__chunks && onAtlas.__chunks.zh) || []).slice().sort((a, b) => a.base - b.base);
    if (!zhChunks.length && offZhIdx.length) fail(onAtlas.id + '.zh 缺少数据块');
    let zhOk = true, zhPrev = null, zhParts = [];
    for (const c of zhChunks) {
      if (zhPrev !== null && c.base !== zhPrev) { zhOk = false; fail(onAtlas.id + '.zh 块偏移不连续：' + zhPrev + ' → ' + c.base); }
      zhPrev = c.base + c.chars;
      const file = path.join(onlineDir, c.url);
      let txt = null;
      try {
        /* T46（PM 裁决）：数据块只落 .gz —— 解压后按原始 SHA256 核，落盘字节核 gzBytes */
        const onDisk = fs.readFileSync(file);
        const raw = zlib.gunzipSync(onDisk);
        txt = raw.toString('utf8');
        if (txt.length !== c.chars || raw.length !== c.bytes || onDisk.length !== c.gzBytes || sha256(raw) !== c.sha256) { zhOk = false; fail(onAtlas.id + '.zh 块元数据不符：' + c.url); }
      } catch (e) { zhOk = false; fail(onAtlas.id + '.zh 缺块：' + c.url); break; }
      zhParts.push(txt);
    }
    if (zhOk && zhChunks.length) {
      const joined = zhParts.join('');
      const start = zhChunks[0].base, end = zhChunks[zhChunks.length - 1].base + zhChunks[zhChunks.length - 1].chars;
      if (joined !== offIsland.slice(start, end)) fail(onAtlas.id + '.zh 块拼回与离线数据岛逐字符不一致');
      else zhCards += offZhIdx.length;
    }

    /* 英文块逐卡与离线原始 zh/en 经 mergeTerm 的结果比对 */
    const enChunks = ((onAtlas.__chunks && onAtlas.__chunks.en) || []).slice().sort((a, b) => a.base - b.base);
    const enIdx = mf.KB_INDEX_EN || [];
    if (enIdx.length !== offEnIdx.length) fail(onAtlas.id + '.en 索引卡数不一致：' + enIdx.length + ' ≠ ' + offEnIdx.length);
    const zhPos = Object.create(null);
    for (let i = 0; i < offZhTerms.length; i++) zhPos[offZhTerms[i].id] = i;
    let enOk = true, enPrev = 0, enNext = 0, enBad = 0;
    for (const c of enChunks) {
      if (c.base !== enPrev) { enOk = false; fail(onAtlas.id + '.en 块偏移不连续：' + enPrev + ' → ' + c.base); }
      enPrev = c.base + c.chars;
      if (c.cards[0] !== enNext) { enOk = false; fail(onAtlas.id + '.en 块 cards 范围不连续'); }
      enNext = c.cards[1] + 1;
      const file = path.join(onlineDir, c.url);
      let txt = null;
      try {
        const onDisk = fs.readFileSync(file);
        const raw = zlib.gunzipSync(onDisk);
        txt = raw.toString('utf8');
        if (txt.length !== c.chars || raw.length !== c.bytes || onDisk.length !== c.gzBytes || sha256(raw) !== c.sha256) { enOk = false; fail(onAtlas.id + '.en 块元数据不符：' + c.url); }
      } catch (e) { enOk = false; fail(onAtlas.id + '.en 缺块：' + c.url); break; }
      for (let i = c.cards[0]; i <= c.cards[1]; i++) {
        const e = enIdx[i], oe = offEnIdx[i];
        const zp = e ? zhPos[e.id] : undefined;
        const ze = zp === undefined ? null : offZhIdx[zp];
        if (!e || !oe || !ze || e.id !== oe.id) { enBad++; continue; }
        const local = e.off - c.base;
        if (local < 0 || local + e.len > txt.length) { enBad++; continue; }
        let got;
        try { got = JSON.parse(txt.substr(local, e.len)); } catch (err) { enBad++; continue; }
        const zh = JSON.parse(offIsland.slice(ze.off, ze.off + ze.len));
        const en = JSON.parse(offIsland.slice(oe.off, oe.off + oe.len));
        if (!isDeepStrictEqual(got, jsonCard(mergeRules.mergeTerm(zh, en)))) enBad++;
        else enCards++;
      }
    }
    if (enNext !== offEnIdx.length || enBad > 0) {
      fail(onAtlas.id + '.en 英文块与离线不一致（覆盖 ' + enNext + '/' + offEnIdx.length + '，异常 ' + enBad + ' 张）');
    } else if (!enOk) {
      fail(onAtlas.id + '.en 块校验失败');
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    summary: {
      atlases: onLib.atlases.length,
      zhCards,
      enCards,
      changelogEntries: Array.isArray(onLog) ? onLog.length : 0,
      synonyms: (onLib.synonyms || []).length
    }
  };
}

/* 收尾事实块：两侧独立展示，任一侧缺失不崩 */
export function printFacts() {
  let shared = null, offline = null, online = null;
  const errs = [];
  try { shared = sharedFacts(); } catch (e) { errs.push('shared: ' + e.message); }
  try { offline = offlineFacts(); } catch (e) { errs.push('offline: ' + e.message); }
  try { online = onlineFacts(); } catch (e) { errs.push('online: ' + e.message); }
  const d = diffFacts({ shared, offline, online });
  console.log('\n【收尾事实块】（按当前产物即时计算）');
  console.log(offline
    ? '- offline（dist/知识图鉴.html）：' + fmt(offline.bytes) + ' B／SHA256 ' + offline.sha256
    : '- offline（dist/知识图鉴.html）：未生成');
  console.log(online
    ? '- online（dist-online/）：' + online.files + ' 文件／' + fmt(online.bytes) + ' B；入口 index.html ' + fmt(online.indexBytes) + ' B／' + online.indexSha256.slice(0, 16) + '…；data ' + online.dataSha256.slice(0, 16) + '…'
    : '- online（dist-online/）：未生成');
  if (shared) {
    const totalZh = Object.values(shared.cardCounts).reduce((s, c) => s + c.zh, 0);
    const totalEn = Object.values(shared.cardCounts).reduce((s, c) => s + c.en, 0);
    console.log('- 模板：' + fmt(shared.template.bytes) + ' B／' + shared.template.sha256.slice(0, 16) + '…');
    console.log('- 五部与卡数：' + shared.atlases.join(',') + '；中文 ' + totalZh + '／英文 ' + totalEn);
    console.log('- 更新日志：' + shared.changelogEntries + ' 条（最新 ' + shared.changelogLatest + '）');
    console.log('- 材料技术要求：' + shared.techReq.ids + ' id／' + shared.techReq.sections + ' 节／' + shared.techReq.items + ' 条');
  }
  if (errs.length) console.log('- 缺项：' + errs.join('；'));
  console.log(d.length
    ? '- 期望表：不一致（' + d.length + ' 项）—— 跑 node engineering/期望.mjs --update 后重跑相关闸门：\n  ' + d.join('\n  ')
    : '- 期望表：与当前产物一致');
}

function parseTarget(argv) {
  const hit = argv.find((a) => a.startsWith('--target='));
  if (!hit) return '';
  const val = hit.slice('--target='.length).trim();
  if (val !== 'offline' && val !== 'online') {
    console.error('✗ 无效 --target：' + val + '（只接受 offline 或 online）');
    process.exit(1);
  }
  return val;
}

function main() {
  const argv = process.argv.slice(2);
  const checkArg = argv.find((a) => a === '--check' || a.startsWith('--check='));
  const isUpdate = argv.includes('--update');
  const target = parseTarget(argv);

  if (checkArg && isUpdate) {
    console.error('✗ --check 与 --update 不能同时使用');
    process.exit(1);
  }
  if (checkArg && checkArg.startsWith('--check=')) {
    const sub = checkArg.slice('--check='.length).trim();
    if (sub !== 'consistency') {
      console.error('✗ 无效 --check 模式：' + sub + '（仅支持 --check 或 --check=consistency）');
      process.exit(1);
    }
    if (target) {
      console.error('✗ --check=consistency 检查双产物一致性，不能与 --target 混用');
      process.exit(1);
    }
    const res = checkConsistency();
    if (!res.ok) {
      console.log('✗ 双产物一致性校验失败（' + res.errors.length + ' 项）：');
      for (const e of res.errors) console.log('  - ' + e);
      process.exit(1);
    }
    const s = res.summary;
    console.log('✓ 双产物一致性通过：' + s.atlases + ' 部／中文 ' + s.zhCards + ' 卡／英文 ' + s.enCards + ' 卡／日志 ' + s.changelogEntries + ' 条／同义词 ' + s.synonyms + ' 组');
    return;
  }

  if (!checkArg && !isUpdate) { printFacts(); return; }

  if (checkArg) {
    let facts;
    try {
      facts = currentFacts({ target });
    } catch (e) {
      /* T44-C：缺产物时给可读的红字与退出码 1，不抛栈（反例测试要的是「报红」而不是崩溃） */
      console.log('✗ 期望表核对中止：' + e.message);
      process.exit(1);
    }
    const d = diffFacts(facts, target);
    const scope = target ? '（shared＋' + target + '）' : '（shared＋offline＋online）';
    if (!d.length) { console.log('✓ 期望表与当前产物/内容一致' + scope); return; }
    console.log('✗ 期望表与当前产物/内容不一致' + scope + '（' + d.length + ' 项）：');
    for (const line of d) console.log('  ' + line);
    console.log('  跑 node engineering/期望.mjs --update' + (target ? ' --target=' + target : '') + ' 重算；shared.matSearch.hits 人工复核。');
    process.exit(1);
  }

  /* --update：指定 --target 时只写本段，不读取、不修改其它两段 */
  if (target === 'online') {
    const online = onlineFacts();
    const d = diffFacts({ online }, 'online');
    if (!d.length) { console.log('✓ online 段已是最新，无变化'); return; }
    const next = { ...snapshot, online };
    fs.writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
    console.log('✓ 已写回 engineering/期望.json 的 online 段（shared／offline 未动）：');
    for (const line of d) console.log('  ' + line);
    return;
  }
  if (target === 'offline') {
    const offline = offlineFacts();
    const d = diffFacts({ offline }, 'offline');
    if (!d.length) { console.log('✓ offline 段已是最新，无变化'); return; }
    const next = { ...snapshot, offline };
    fs.writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
    console.log('✓ 已写回 engineering/期望.json 的 offline 段（shared／online 未动）：');
    for (const line of d) console.log('  ' + line);
    return;
  }

  const facts = currentFacts();
  const d = diffFacts(facts);
  if (!d.length) { console.log('✓ 期望表已是最新，无变化'); return; }
  const keepMatSearch = (snapshot.shared && snapshot.shared.matSearch) || snapshot.matSearch || { hits: 0 };
  const next = {
    _说明: snapshot._说明 || '产物与内容快照期望的唯一来源（2026-12-19 整顿批；2027-01-01 T44-B 拆为 shared/offline/online 三段）。可机算项跑 node engineering/期望.mjs --update [--target=offline|online] 重算；shared.matSearch.hits 是浏览器搜索词「未注公差」的命中数，机算不了，人工维护。',
    shared: { ...facts.shared, matSearch: keepMatSearch },
    offline: facts.offline,
    online: facts.online
  };
  fs.writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
  console.log('✓ 已写回 engineering/期望.json（' + d.length + ' 项变化）；shared.matSearch.hits（当前 ' + keepMatSearch.hits + '）未被自动改动，需按真实搜索复核');
  for (const line of d) console.log('  ' + line);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();
