/* ============================================================
   engineering/线上校验.mjs —— 线上目录版（dist-online/）静态自检（P2·B3）
   用法：node engineering/线上校验.mjs
         node engineering/线上校验.mjs --dist=<dist html> --online=<dir>   （校验副本/反例用）
   前置：先跑 node engineering/拼合.mjs 与 node engineering/线上构建.mjs；缺产物直接报错。
   检查：壳结构 / 清单与块元数据 / 块拼回逐字符 / chars·bytes / 文件数与总量 / 日志齐备。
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
import { loadMergeRules, jsonCard } from './lib-merge.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argOf = (key) => {
  const hit = process.argv.slice(2).find(a => a.startsWith('--' + key + '='));
  return hit ? hit.slice(key.length + 3) : '';
};
const DIST = path.resolve(argOf('dist') || path.join(ROOT, 'dist', '知识图鉴.html'));
const ONLINE = path.resolve(argOf('online') || path.join(ROOT, 'dist-online'));
const SHELL = path.join(ONLINE, 'index.html');
const DATA = path.join(ONLINE, 'data');
const LIMIT = { files: 99, totalBytes: 50 * 1024 * 1024, shellBytes: Math.round(1.2 * 1024 * 1024) };
const mergeRules = loadMergeRules();   /* 与母版 / 线上构建同一块合并规则（lib-merge.mjs 抽取） */

const results = [];
const ok = (name, pass, detail) => { results.push({ name, pass: !!pass, detail: detail || '' }); };
const mb = (n) => (n / 1048576).toFixed(2) + ' MB';
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();

function fail(message) {
  console.log('✗ ' + message);
  process.exit(1);
}

/* ---------- 0. 前置：两个产物都在 ---------- */
if (!fs.existsSync(DIST)) fail('缺少 dist 产物：' + DIST + '\n  先跑 node engineering/拼合.mjs');
if (!fs.existsSync(SHELL) || !fs.existsSync(DATA)) {
  fail('缺少线上目录版：' + ONLINE + '\n  先跑 node engineering/线上构建.mjs');
}

const distBuf = fs.readFileSync(DIST);
const distText = distBuf.toString('utf8');
const shellText = fs.readFileSync(SHELL, 'utf8');

/* 数据岛（取第一个真实 text/plain 块；引擎注释里也有同名字串，不能用 indexOf 盲找） */
const islandMatch = shellText.match(/<script type="text\/plain" id="atlasSrc">([\s\S]*?)<\/script>/);
ok('壳含数据岛占位', !!islandMatch, islandMatch ? '已定位' : '找不到 <script type="text/plain" id="atlasSrc">');
ok('壳数据岛已清空', !!islandMatch && islandMatch[1].trim() === '', islandMatch ? '字符数 ' + islandMatch[1].length : '');

/* 拼回基准必须取 dist（自用单文件）里的数据岛原文，不是壳里的空岛 */
const distIslandMatch = distText.match(/<script type="text\/plain" id="atlasSrc">([\s\S]*?)<\/script>/);
ok('dist 数据岛可定位', !!distIslandMatch && distIslandMatch[1].length > 10000000,
  distIslandMatch ? '字符数 ' + distIslandMatch[1].length : '找不到数据岛');
const island = distIslandMatch ? distIslandMatch[1] : '';

/* ATLAS_LIBRARY：括号配对提取并 JSON.parse */
function braceEnd(text, start) {
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') { inStr = true; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (!depth) return i; }
  }
  throw new Error('ATLAS_LIBRARY 括号不配对');
}
let lib = null;
try {
  const at = shellText.indexOf('var ATLAS_LIBRARY = ');
  const start = shellText.indexOf('{', at);
  lib = JSON.parse(shellText.slice(start, braceEnd(shellText, start) + 1));
} catch (e) {
  ok('壳 ATLAS_LIBRARY 可解析', false, e.message);
}
ok('壳 ATLAS_LIBRARY 可解析', !!lib, lib ? 'schemaVersion ' + lib.schemaVersion : '');

/* dist 的完整库（未删字段）：英文块预合并的对账基准——原 zh / 原 en 索引与 raw 卡都在那里 */
let distLib = null;
try {
  const at = distText.indexOf('var ATLAS_LIBRARY = ');
  const start = distText.indexOf('{', at);
  distLib = JSON.parse(distText.slice(start, braceEnd(distText, start) + 1));
} catch (e) {
  ok('dist ATLAS_LIBRARY 可解析', false, e.message);
}
ok('dist ATLAS_LIBRARY 可解析', !!distLib, distLib ? 'schemaVersion ' + distLib.schemaVersion + '／' + distLib.atlases.length + ' 部' : '缺失/损坏');

/* T44（2027-01-01）：线上构建改吃 content/ 统一数据模型，不再读单文件；这里拿 dist 的数据岛原文做
   「双产物同源」核对——两边同源时 SHA 与字节应完全一致，单文件被绕过或内容源落后都会在这里露出来。 */
const expectSha = sha(Buffer.from(island, 'utf8'));
const expectBytes = Buffer.byteLength(island, 'utf8');
ok('壳 build.mode=split', !!lib && !!lib.build && lib.build.mode === 'split', lib && lib.build ? JSON.stringify(lib.build.mode) : '缺 build');
ok('壳 build.sourceSha=数据岛原文 SHA', !!lib && !!lib.build && lib.build.sourceSha === expectSha, lib && lib.build ? lib.build.sourceSha.slice(0, 16) + '…' : '');
ok('壳 build.sourceBytes=数据岛字节', !!lib && !!lib.build && lib.build.sourceBytes === expectBytes, lib && lib.build ? lib.build.sourceBytes + ' / ' + expectBytes : '');

/* ---------- 1. 每部：__manifest / __chunks 在位，四个重字段已移除 ---------- */
const atlasIds = lib ? lib.atlases.map(a => a.id) : [];
ok('五部齐全', atlasIds.join(',') === 'nev,elec,motor,mat,craft', atlasIds.join(','));
for (const atlas of (lib ? lib.atlases : [])) {
  const bad = ['KB_TERMS', 'KB_TERMS_EN', 'KB_INDEX', 'KB_INDEX_EN'].filter(k => atlas[k] !== undefined);
  const hasMf = typeof atlas.__manifest === 'string' && !!atlas.__manifest;
  const hasChunks = !!atlas.__chunks && Array.isArray(atlas.__chunks.zh) && Array.isArray(atlas.__chunks.en);
  ok('壳清单字段已移除 ' + atlas.id, bad.length === 0, bad.length ? '仍含 ' + bad.join('/') : '');
  ok('壳 __manifest/__chunks ' + atlas.id, hasMf && hasChunks, (hasMf ? atlas.__manifest : '缺 __manifest') + '；zh ' + (hasChunks ? atlas.__chunks.zh.length : '-') + ' / en ' + (hasChunks ? atlas.__chunks.en.length : '-'));
}

/* ---------- 2. 清单 / 日志齐备且可解析 ---------- */
const manifests = {};
for (const atlas of (lib ? lib.atlases : [])) {
  const file = path.join(ONLINE, atlas.__manifest || '');
  let m = null;
  try {
    const mbuf = fs.readFileSync(file);
    const mtxt = (mbuf[0] === 0x1f && mbuf[1] === 0x8b) ? zlib.gunzipSync(mbuf).toString('utf8') : mbuf.toString('utf8');
    m = JSON.parse(mtxt);
  } catch (e) { /* 下面记失败 */ }
  manifests[atlas.id] = m;
  const keysOk = !!m && ['KB_TERMS', 'KB_TERMS_EN', 'KB_INDEX', 'KB_INDEX_EN', '__chunks'].every(k => m[k] !== undefined);
  ok('清单可解析且字段齐 ' + atlas.id, !!m && keysOk, m ? 'cards ' + (m.KB_TERMS || []).length : '缺失/损坏：' + atlas.__manifest);
  if (m && atlas.__chunks) {
    ok('清单 __chunks 与壳一致 ' + atlas.id, JSON.stringify(m.__chunks) === JSON.stringify(atlas.__chunks), '');
  }
}
/* 双语收缩（2026-12-20）：更新日志只中文，只校验中文日志文件 */
const logFiles = ['changelog.zh.json'];
for (const f of logFiles) {
  const file = path.join(DATA, f);
  let arr = null;
  try { arr = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { /* 下面记失败 */ }
  ok('日志齐备 ' + f, Array.isArray(arr) && arr.length > 0, Array.isArray(arr) ? arr.length + ' 条' : '缺失/损坏');
}

/* ---------- 3. 逐部逐语言：块元数据 + 中文逐字符一致 / 英文逐卡预合并等价 ---------- */
let chunkCount = 0, enEqCards = 0, enEqTotal = 0;
for (const atlas of (lib ? lib.atlases : [])) {
  const distAtlas = (distLib && distLib.atlases || []).find(a => a.id === atlas.id) || null;
  for (const lang of ['zh', 'en']) {
    const list = (atlas.__chunks && atlas.__chunks[lang]) || [];
    if (!list.length) { ok('块拼回 ' + atlas.id + '.' + lang, false, '没有块'); continue; }
    const ordered = list.slice().sort((a, b) => a.base - b.base);
    let continuous = true, prevEnd = null, metaOk = true, parts = [];
    for (const c of ordered) {
      chunkCount++;
      if (prevEnd !== null && c.base !== prevEnd) continuous = false;
      prevEnd = c.base + c.chars;
      const file = path.join(ONLINE, c.url);
      let text = null;
      try { text = fs.readFileSync(file, 'utf8'); } catch (e) { metaOk = false; break; }
      if (text.length !== c.chars || fs.statSync(file).size !== c.bytes) metaOk = false;
      parts.push(text);
    }
    if (!metaOk) { ok('块 chars/bytes ' + atlas.id + '.' + lang, false, '有块缺失或长度不符'); continue; }
    ok('块 chars/bytes ' + atlas.id + '.' + lang, true, ordered.length + ' 块');
    const joined = parts.join('');
    const start = ordered[0].base, end = ordered[ordered.length - 1].base + ordered[ordered.length - 1].chars;
    if (lang === 'zh') {
      const same = joined === island.slice(start, end);
      ok('块拼回一致 ' + atlas.id + '.zh', continuous && same,
        '连续=' + continuous + ' 字符=' + joined.length + ' 段长=' + (end - start) + ' 逐字符=' + same);
      continue;
    }
    /* 英文（方案A，2026-12-15）：块是构建期 mergeTerm(zhFull, enFull) 的预合并成品。
       等价强度：逐卡从新 en 块切出 JSON.parse，与「dist 原始 zh 卡 + 原始 en 卡」重新 mergeTerm 的结果 deepEqual；
       并核新索引覆盖 0..n-1、块 cards 范围无缝、索引 off 首尾相接、id 与清单同序。 */
    const m = manifests[atlas.id] || {};
    const idx = m.KB_INDEX_EN || [], terms = m.KB_TERMS_EN || [];
    const zhTerms = m.KB_TERMS || [], zhIdx = m.KB_INDEX || [];
    const origEnIdx = (distAtlas && distAtlas.KB_INDEX_EN) || [];
    const origZhIdx = (distAtlas && distAtlas.KB_INDEX) || [];
    const zhPos = Object.create(null);
    for (let i = 0; i < zhTerms.length; i++) zhPos[zhTerms[i].id] = i;
    let coverage = idx.length === terms.length && !!distAtlas;
    let parsed = true, equal = true, n = 0, nextPos = 0;
    for (let ci = 0; ci < ordered.length; ci++) {
      const c = ordered[ci], text = parts[ci];
      if (c.cards[0] !== nextPos) coverage = false;
      nextPos = c.cards[1] + 1;
      for (let i = c.cards[0]; i <= c.cards[1]; i++) {
        n++;
        const e = idx[i];
        if (!e || !terms[i] || e.id !== terms[i].id) { coverage = false; continue; }
        if (distAtlas && (distAtlas.KB_TERMS_EN[i] || {}).id !== e.id) { coverage = false; continue; }
        const local = e.off - c.base;
        if (local < 0 || local + e.len > text.length) { coverage = false; continue; }
        let got;
        try { got = JSON.parse(text.substr(local, e.len)); } catch (err) { parsed = false; continue; }
        const zpos = zhPos[e.id];
        const ze = zpos === undefined ? null : origZhIdx[zpos];
        const oe = origEnIdx[i];
        if (!ze || !oe) { coverage = false; continue; }
        const zh = JSON.parse(island.substr(ze.off, ze.len));
        const en = JSON.parse(island.substr(oe.off, oe.len));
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

/* ---------- 4. 体积与文件数 ---------- */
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
console.log('数字：壳 ' + shellBytes + ' B／块 ' + chunkCount + ' 个／文件 ' + files.length + ' 个／总量 ' + total + ' B（' + mb(total) + '）／dist ' + distBuf.length + ' B');
if (failed.length) {
  console.log('\n线上校验失败；先修产物或改脚本，再重跑。');
  process.exit(1);
}
console.log('\n✓ 线上校验全绿。');
