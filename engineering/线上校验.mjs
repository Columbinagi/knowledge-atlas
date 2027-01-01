/* ============================================================
   engineering/线上校验.mjs —— 线上目录版（dist-online/）独立静态自检（P2·B3；T44-B 摘掉 dist/ 依赖）
   用法：node engineering/线上校验.mjs
         node engineering/线上校验.mjs --online=<dir>   （校验副本/反例用）
   前置：先跑 node engineering/线上构建.mjs；不依赖 dist/ 单文件。
   检查：壳结构 / 公共配置与同义词 / 清单与源一致 / 块元数据与逐字符拼回 / 英文逐卡预合并等价 / 日志与源一致 / 体积上限。
   输出：逐项 ✓/✗ ＋ 汇总；任一失败退出码 1。
   零依赖：只用 Node 内置模块。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';
import { isAppleDouble } from './lib-fs.mjs';
import { loadMergeRules, jsonCard, resolveTemplatePath } from './lib-merge.mjs';
import { loadAtlasLibrary, compactAtlasLibrary } from './lib-atlas.mjs';
import { buildChangelog } from './汇总日志.mjs';
import { decodeManifestBuf, extractIsland, parseAtlasLibraryVar, latestChangelogDate, pickPublicConfig } from './期望.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');
const argOf = (key) => {
  const hit = process.argv.slice(2).find(a => a.startsWith('--' + key + '='));
  return hit ? hit.slice(key.length + 3) : '';
};
const ONLINE = path.resolve(argOf('online') || path.join(ROOT, 'dist-online'));
const SHELL = path.join(ONLINE, 'index.html');
const DATA = path.join(ONLINE, 'data');
const LIMIT = { files: 99, totalBytes: 50 * 1024 * 1024, shellBytes: Math.round(1.2 * 1024 * 1024) };

const results = [];
const ok = (name, pass, detail) => { results.push({ name, pass: !!pass, detail: detail || '' }); };
const mb = (n) => (n / 1048576).toFixed(2) + ' MB';
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();

function fail(message) {
  console.log('✗ ' + message);
  process.exit(1);
}

/* ---------- 0. 前置：只需线上目录版产物（不读 dist/） ---------- */
if (!fs.existsSync(SHELL) || !fs.existsSync(DATA)) {
  fail('缺少线上目录版：' + ONLINE + '\n  先跑 node engineering/线上构建.mjs');
}

const templatePath = resolveTemplatePath();
const mergeRules = loadMergeRules(templatePath);   /* 与母版 / 线上构建同一块合并规则 */
const srcChangelog = buildChangelog(ROOT);
const srcRawLibrary = loadAtlasLibrary(CONTENT, { templatePath, changelog: srcChangelog });
const { island: srcIsland, library: srcLib } = compactAtlasLibrary(srcRawLibrary);

const shellText = fs.readFileSync(SHELL, 'utf8');

/* 数据岛占位（取第一个真实 text/plain 块；引擎注释里也有同名字串） */
const shellIsland = extractIsland(shellText);
ok('壳含数据岛占位', shellIsland !== null, shellIsland !== null ? '已定位' : '找不到 <script type="text/plain" id="atlasSrc">');
ok('壳数据岛已清空', shellIsland !== null && shellIsland.trim() === '', shellIsland !== null ? '字符数 ' + shellIsland.length : '');

/* ATLAS_LIBRARY：括号配对提取并 JSON.parse */
let lib = null;
try { lib = parseAtlasLibraryVar(shellText); } catch (e) { ok('壳 ATLAS_LIBRARY 可解析', false, e.message); }
ok('壳 ATLAS_LIBRARY 可解析', !!lib, lib ? 'schemaVersion ' + lib.schemaVersion : '');

/* 与内容源统一数据模型核对 build 摘要、公共配置与同义词（不再读 dist/ 数据岛） */
const expectSha = sha(Buffer.from(srcIsland, 'utf8'));
const expectBytes = Buffer.byteLength(srcIsland, 'utf8');
ok('内容源数据岛可构建', srcIsland.length > 10000000, '字符数 ' + srcIsland.length);
ok('壳 build.mode=split', !!lib && !!lib.build && lib.build.mode === 'split', lib && lib.build ? JSON.stringify(lib.build.mode) : '缺 build');
ok('壳 build.sourceSha=内容源数据岛 SHA', !!lib && !!lib.build && lib.build.sourceSha === expectSha, lib && lib.build ? lib.build.sourceSha.slice(0, 16) + '…' : '');
ok('壳 build.sourceBytes=内容源数据岛字节', !!lib && !!lib.build && lib.build.sourceBytes === expectBytes, lib && lib.build ? lib.build.sourceBytes + ' / ' + expectBytes : '');
ok('壳公共配置与源一致', !!lib && isDeepStrictEqual(pickPublicConfig(lib), pickPublicConfig(srcLib)), lib ? lib.collectionId : '');
ok('壳同义词与源一致', !!lib && isDeepStrictEqual(lib.synonyms || [], srcLib.synonyms || []), lib ? (lib.synonyms || []).length + ' 组' : '');

/* ---------- 1. 每部：__manifest / __chunks 在位，四个重字段已移除 ---------- */
const srcAtlasIds = srcLib.atlases.map(a => a.id);
const atlasIds = lib ? lib.atlases.map(a => a.id) : [];
ok('五部齐全且顺序与源一致', atlasIds.join(',') === srcAtlasIds.join(',') && atlasIds.length === 5, atlasIds.join(','));
for (const atlas of (lib ? lib.atlases : [])) {
  const srcAtlas = srcLib.atlases.find(a => a.id === atlas.id);
  const bad = ['KB_TERMS', 'KB_TERMS_EN', 'KB_INDEX', 'KB_INDEX_EN'].filter(k => atlas[k] !== undefined);
  const hasMf = typeof atlas.__manifest === 'string' && !!atlas.__manifest;
  const hasChunks = !!atlas.__chunks && Array.isArray(atlas.__chunks.zh) && Array.isArray(atlas.__chunks.en);
  const countOk = !!srcAtlas && atlas.__termCount === (srcAtlas.KB_TERMS || []).length && atlas.__termCountEn === (srcAtlas.KB_TERMS_EN || []).length;
  ok('壳清单字段已移除 ' + atlas.id, bad.length === 0, bad.length ? '仍含 ' + bad.join('/') : '');
  ok('壳 __manifest/__chunks ' + atlas.id, hasMf && hasChunks, (hasMf ? atlas.__manifest : '缺 __manifest') + '；zh ' + (hasChunks ? atlas.__chunks.zh.length : '-') + ' / en ' + (hasChunks ? atlas.__chunks.en.length : '-'));
  ok('壳卡数计数与源一致 ' + atlas.id, countOk, atlas.__termCount + '/' + atlas.__termCountEn);
}

/* ---------- 2. 清单 / 日志齐备、可解析且与源一致 ---------- */
const manifests = {};
const expectedDataFiles = new Set(['changelog.zh.json']);
for (const atlas of (lib ? lib.atlases : [])) {
  const srcAtlas = srcLib.atlases.find(a => a.id === atlas.id) || null;
  if (atlas.__manifest) expectedDataFiles.add(path.basename(atlas.__manifest));
  const file = path.join(ONLINE, atlas.__manifest || '');
  let m = null;
  try { m = decodeManifestBuf(fs.readFileSync(file)); } catch (e) { /* 下面记失败 */ }
  manifests[atlas.id] = m;
  const keysOk = !!m && ['KB_TERMS', 'KB_TERMS_EN', 'KB_INDEX', 'KB_INDEX_EN', '__chunks'].every(k => m[k] !== undefined);
  ok('清单可解析且字段齐 ' + atlas.id, !!m && keysOk, m ? 'cards ' + (m.KB_TERMS || []).length : '缺失/损坏：' + atlas.__manifest);
  if (m && atlas.__chunks) {
    ok('清单 __chunks 与壳一致 ' + atlas.id, isDeepStrictEqual(m.__chunks, atlas.__chunks), '');
  }
  if (m && srcAtlas) {
    const termsOk = isDeepStrictEqual(m.KB_TERMS || [], srcAtlas.KB_TERMS || []);
    const enTermsOk = isDeepStrictEqual(m.KB_TERMS_EN || [], srcAtlas.KB_TERMS_EN || []);
    const idxOk = isDeepStrictEqual(m.KB_INDEX || [], srcAtlas.KB_INDEX || []);
    ok('清单轻字段与源一致 ' + atlas.id, termsOk && enTermsOk && idxOk,
      'zh=' + termsOk + ' en=' + enTermsOk + ' idx=' + idxOk);
  }
}

/* 双语收缩（2026-12-20）：更新日志只中文；逐条与源日志深比对，拦住旧日志与等长改字 */
const logFile = path.join(DATA, 'changelog.zh.json');
let onlineLog = null;
try { onlineLog = JSON.parse(fs.readFileSync(logFile, 'utf8')); } catch (e) { /* 下面记失败 */ }
const logLatestSrc = latestChangelogDate(srcChangelog);
const logLatestOnline = latestChangelogDate(onlineLog);
const shellLogLatest = lib && lib.__changelog ? lib.__changelog.latest : '';
ok('日志齐备 changelog.zh.json', Array.isArray(onlineLog) && onlineLog.length > 0, Array.isArray(onlineLog) ? onlineLog.length + ' 条' : '缺失/损坏');
ok('日志与源一致 changelog.zh.json', Array.isArray(onlineLog) && isDeepStrictEqual(onlineLog, srcChangelog),
  '实际 ' + (Array.isArray(onlineLog) ? onlineLog.length : '-') + ' 条（最新 ' + (logLatestOnline || '空') + '）／源 ' + srcChangelog.length + ' 条（最新 ' + (logLatestSrc || '空') + '）');
ok('壳 __changelog.latest 与源日志一致', shellLogLatest === logLatestSrc && shellLogLatest === logLatestOnline,
  '壳 ' + (shellLogLatest || '空') + '／产物 ' + (logLatestOnline || '空') + '／源 ' + (logLatestSrc || '空'));

/* ---------- 3. 逐部逐语言：块元数据 + 中文逐字符一致 / 英文逐卡预合并等价 ---------- */
let chunkCount = 0, enEqCards = 0, enEqTotal = 0;
for (const atlas of (lib ? lib.atlases : [])) {
  const srcAtlas = srcLib.atlases.find(a => a.id === atlas.id) || null;
  for (const lang of ['zh', 'en']) {
    const list = (atlas.__chunks && atlas.__chunks[lang]) || [];
    if (!list.length) { ok('块拼回 ' + atlas.id + '.' + lang, false, '没有块'); continue; }
    const ordered = list.slice().sort((a, b) => a.base - b.base);
    for (const c of ordered) if (c.url) expectedDataFiles.add(path.basename(c.url));
    let continuous = true, prevEnd = null, metaOk = true, parts = [];
    for (const c of ordered) {
      chunkCount++;
      if (prevEnd !== null && c.base !== prevEnd) continuous = false;
      prevEnd = c.base + c.chars;
      const file = path.join(ONLINE, c.url);
      let text = null;
      try {
        /* T46（PM 裁决）：数据块只落 .gz —— 解压后按原始 SHA256 核，落盘字节核 gzBytes */
        const onDisk = fs.readFileSync(file);
        const raw = zlib.gunzipSync(onDisk);
        text = raw.toString('utf8');
        if (text.length !== c.chars || raw.length !== c.bytes || onDisk.length !== c.gzBytes || sha(raw) !== c.sha256) metaOk = false;
      } catch (e) { metaOk = false; break; }
      parts.push(text);
    }
    if (!metaOk) { ok('块 chars/bytes/SHA256 ' + atlas.id + '.' + lang, false, '有块缺失、解压失败或与登记不符'); continue; }
    ok('块 chars/bytes/SHA256 ' + atlas.id + '.' + lang, true, ordered.length + ' 块');
    const joined = parts.join('');
    const start = ordered[0].base, end = ordered[ordered.length - 1].base + ordered[ordered.length - 1].chars;
    if (lang === 'zh') {
      const same = joined === srcIsland.slice(start, end);
      ok('块拼回一致 ' + atlas.id + '.zh', continuous && same,
        '连续=' + continuous + ' 字符=' + joined.length + ' 段长=' + (end - start) + ' 逐字符=' + same);
      continue;
    }
    /* 英文（方案A，2026-12-15）：块是构建期 mergeTerm(zhFull, enFull) 的预合并成品，对照源卡逐卡 deepEqual。 */
    const m = manifests[atlas.id] || {};
    const idx = m.KB_INDEX_EN || [], terms = m.KB_TERMS_EN || [];
    const zhTerms = m.KB_TERMS || [];
    const origEnIdx = (srcAtlas && srcAtlas.KB_INDEX_EN) || [];
    const origZhIdx = (srcAtlas && srcAtlas.KB_INDEX) || [];
    const zhPos = Object.create(null);
    for (let i = 0; i < zhTerms.length; i++) zhPos[zhTerms[i].id] = i;
    let coverage = idx.length === terms.length && !!srcAtlas;
    let parsed = true, equal = true, n = 0, nextPos = 0;
    for (let ci = 0; ci < ordered.length; ci++) {
      const c = ordered[ci], text = parts[ci];
      if (c.cards[0] !== nextPos) coverage = false;
      nextPos = c.cards[1] + 1;
      for (let i = c.cards[0]; i <= c.cards[1]; i++) {
        n++;
        const e = idx[i];
        if (!e || !terms[i] || e.id !== terms[i].id) { coverage = false; continue; }
        if (srcAtlas && ((srcAtlas.KB_TERMS_EN || [])[i] || {}).id !== e.id) { coverage = false; continue; }
        const local = e.off - c.base;
        if (local < 0 || local + e.len > text.length) { coverage = false; continue; }
        let got;
        try { got = JSON.parse(text.substr(local, e.len)); } catch (err) { parsed = false; continue; }
        const zpos = zhPos[e.id];
        const ze = zpos === undefined ? null : origZhIdx[zpos];
        const oe = origEnIdx[i];
        if (!ze || !oe) { coverage = false; continue; }
        const zh = JSON.parse(srcIsland.substr(ze.off, ze.len));
        const en = JSON.parse(srcIsland.substr(oe.off, oe.len));
        if (!isDeepStrictEqual(got, jsonCard(mergeRules.mergeTerm(zh, en)))) equal = false;
      }
    }
    if (nextPos !== idx.length || n !== idx.length || n !== terms.length) coverage = false;
    for (let i = 1; i < idx.length; i++) {
      if (idx[i].off !== idx[i - 1].off + idx[i - 1].len) coverage = false;
    }
    enEqCards += n; enEqTotal += terms.length;
    ok('英文块预合并等价 ' + atlas.id + '.en', continuous && coverage && parsed && equal,
      '连续=' + continuous + ' 覆盖=' + coverage + ' 解析=' + parsed + ' deepEqual=' + equal + ' 卡数=' + n + '/' + terms.length + ' 块=' + ordered.length);
  }
}
ok('全站英文块逐卡预合并等价', enEqCards === enEqTotal && enEqTotal > 0, enEqCards + '/' + enEqTotal + ' 张');

/* ---------- 4. 体积、文件数与 data/ 无多余文件 ---------- */
const actualDataFiles = fs.readdirSync(DATA).filter(f => !isAppleDouble(f));
const extraData = actualDataFiles.filter(f => !expectedDataFiles.has(f));
const missData = [...expectedDataFiles].filter(f => !actualDataFiles.includes(f));
ok('data/ 文件清单无缺无余', extraData.length === 0 && missData.length === 0,
  '实际 ' + actualDataFiles.length + '／期望 ' + expectedDataFiles.size
  + (missData.length ? '／缺 ' + missData.join(',') : '')
  + (extraData.length ? '／余 ' + extraData.join(',') : ''));

const files = [];
(function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (isAppleDouble(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p); else files.push(p);
  }
})(ONLINE);
const total = files.reduce((s, f) => s + fs.statSync(f).size, 0);
const shellBytes = fs.statSync(SHELL).size;
ok('壳 ≤1.2 MB', shellBytes <= LIMIT.shellBytes, shellBytes + ' B（' + mb(shellBytes) + '）');
ok('文件数 ≤99', files.length <= LIMIT.files, files.length + ' 个');
ok('总量 ≤50 MiB', total <= LIMIT.totalBytes, total + ' B（' + mb(total) + '）');

/* ---------- 汇总 ---------- */
console.log('');
for (const r of results) console.log((r.pass ? '✓ ' : '✗ ') + r.name + (r.detail ? ' — ' + r.detail : ''));
const failed = results.filter(r => !r.pass);
console.log('\n汇总：' + results.length + ' 项，通过 ' + (results.length - failed.length) + '，失败 ' + failed.length);
console.log('数字：壳 ' + shellBytes + ' B／块 ' + chunkCount + ' 个／文件 ' + files.length + ' 个／总量 ' + total + ' B（' + mb(total) + '）／内容源岛 ' + srcIsland.length + ' 字符');
if (failed.length) {
  console.log('\n线上校验失败；先修产物或改脚本，再重跑。');
  process.exit(1);
}
console.log('\n✓ 线上校验全绿。');
