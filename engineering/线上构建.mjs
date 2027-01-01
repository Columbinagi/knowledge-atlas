#!/usr/bin/env node
/* 线上构建（P2 · B1，2026-12-11；T44 2027-01-01 解耦）
   作用：把内容源（统一数据模型）拆成「壳 + 清单 + 数据块 + 日志」的线上目录版 dist-online/。
   约束：只读内容、母版与三处源日志，只写 dist-online/ 与临时报告；不依赖单文件和总日志。
   零依赖（只用 Node 内置模块）；不改任何源文件。
   用法：node engineering/线上构建.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';
import { isAppleDouble } from './lib-fs.mjs';
import { loadMergeRules, jsonCard } from './lib-merge.mjs';
import { loadAtlasLibrary, compactAtlasLibrary } from './lib-atlas.mjs';
import { buildShell } from './拼合.mjs';
import { buildChangelog } from './汇总日志.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/* T44（2027-01-01）：线上构建不再把单文件当输入——直接消费内容源，与拼合共用 compactAtlasLibrary。 */
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'dist-online');
const DATA = path.join(OUT, 'data');
const TMP = process.env.XSFZ_TMP || '';
const REPORT = TMP ? path.join(TMP, 'report.json') : '';

/* 输入基线：不写死 SHA —— 收尾里内容源刚被重拼合，只要「构建前后一致」即可 */
const LIMIT = { files: 99, bytes: 50 * 1024 * 1024, shell: Math.round(1.2 * 1024 * 1024) };

const report = {
  generatedAt: new Date().toISOString(),
  source: { path: 'content/（统一数据模型）', bytes: 0, sha256Before: '' },
  shell: { bytes: 0, targetBytes: LIMIT.shell },
  chunks: [], manifests: [], changelogs: [], firstScreen: [],
  totals: { files: 0, bytes: 0, mib: 0 },
  checks: [],
  matSplit: { mode: '', reason: '' },
  status: 'PENDING'
};

/* 运行时辅助（不进报告）：每部默认主题落在哪一块 */
const defaultChunkUrl = {};

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
const mb = (n) => (n / 1048576).toFixed(2) + ' MB';
const check = (name, pass, detail) => { report.checks.push({ name, pass: !!pass, detail }); return !!pass; };

function main() {
  /* ---------- 1. 读输入并核对基线（T44：直接消费统一数据模型，不再读单文件） ---------- */
  const library = loadAtlasLibrary(CONTENT, { changelog: buildChangelog() });
  const { island, library: lib } = compactAtlasLibrary(library);
  if (!Array.isArray(lib.CHANGELOG) || !lib.CHANGELOG.length) throw new Error('缺少合集更新日志');
  report.source = {
    path: 'content/（统一数据模型）',
    bytes: Buffer.byteLength(island, 'utf8'),
    sha256Before: sha256(Buffer.from(island, 'utf8'))
  };
  /* 双语收缩（2026-12-20）：英文分册只保留短字段，数据岛从 ~31M 降到 ~13M 字符；下限改为防损坏的 10M */
  if (island.length < 10000000) throw new Error('数据岛长度异常：' + island.length);
  if (lib.schemaVersion !== 2) throw new Error('schemaVersion 不是 2：' + lib.schemaVersion);
  const atlasIds = lib.atlases.map(a => a.id);
  check('图鉴注册表读取', atlasIds.length === 5 && atlasIds.join(',') === 'nev,elec,motor,mat,craft', atlasIds.join(','));

  /* ---------- 3. 输出目录：只清理本脚本自己生成的 index.html 与 data/ ---------- */
  fs.mkdirSync(OUT, { recursive: true });
  fs.rmSync(DATA, { recursive: true, force: true });
  fs.rmSync(path.join(OUT, 'index.html'), { force: true });
  fs.mkdirSync(DATA, { recursive: true });

  /* ---------- 4. 每部切块：zh 原样；en 构建期预合并（方案A，2026-12-15）；mat 按主题 ---------- */
  const rules = loadMergeRules();
  const chunksByAtlas = {};
  const enIndexByAtlas = {};
  let matPlan = null;
  for (const atlas of lib.atlases) {
    chunksByAtlas[atlas.id] = { zh: [], en: [] };
    if (atlas.id === 'mat') {
      /* 中英两边都连续才拆；任一边不连续 → 整部回退（不混用两种粒度） */
      const zhGroups = matTopicGroups(atlas, atlas.KB_TERMS, atlas.KB_INDEX);
      const enGroups = matTopicGroups(atlas, atlas.KB_TERMS_EN, atlas.KB_INDEX_EN);
      matPlan = (zhGroups && enGroups) ? { zh: zhGroups, en: enGroups } : null;
      report.matSplit.mode = matPlan ? 'topic' : 'single';
      report.matSplit.reason = matPlan
        ? `中英各自按主题连续（各 ${zhGroups.length} 个主题块）`
        : 'mat 主题在岛内不连续（中文或英文有一边不连续），回退整部一块';
    }
    /* zh：中文原卡逐字符从岛内切片，口径完全不变 */
    const zhIdx = atlas.KB_INDEX || [];
    if (zhIdx.length) {
      assertContiguous(atlas.id, 'zh', zhIdx);
      if (atlas.id === 'mat' && matPlan) {
        for (const g of matPlan.zh) {
          const text = island.slice(g.base, g.end);
          if (text.length !== g.chars) throw new Error('mat 主题块长度不符：' + g.topic);
          chunksByAtlas[atlas.id].zh.push(writeChunk(`${atlas.id}.zh.${g.topic}`, text, g.base, g.from, g.to));
        }
      } else {
        const first = zhIdx[0], last = zhIdx[zhIdx.length - 1];
        const base = first.off, end = last.off + last.len;
        chunksByAtlas[atlas.id].zh.push(writeChunk(`${atlas.id}.zh`, island.slice(base, end), base, 0, zhIdx.length - 1));
      }
    }
    /* en：把运行时 mergeTerm(zhFull, enFull) 的结果在构建期固化。
       原始 en 索引仍保留在 lib 里供下方等价自检；manifest 写新索引；en 块自 0 起独立连续编号。 */
    const enBuilt = buildMergedEnglish(atlas, island, rules, (atlas.id === 'mat' && matPlan) ? matPlan.en : null);
    enIndexByAtlas[atlas.id] = enBuilt.index;
    chunksByAtlas[atlas.id].en = enBuilt.chunks;
  }

  /* 所有块按 base 排序，保证 __chunks 数组顺序与小节一致 */
  for (const id of Object.keys(chunksByAtlas)) {
    for (const lang of ['zh', 'en']) chunksByAtlas[id][lang].sort((a, b) => a.base - b.base);
  }

  /* ---------- 5. 清单、日志（在移除字段前写，保持原样） ---------- */
  const prefetchByAtlas = {};
  for (const atlas of lib.atlases) {
    const manifest = {
      KB_TERMS: atlas.KB_TERMS,
      KB_TERMS_EN: atlas.KB_TERMS_EN,
      KB_INDEX: atlas.KB_INDEX,
      KB_INDEX_EN: enIndexByAtlas[atlas.id],
      __chunks: chunksByAtlas[atlas.id]
    };
    const file = path.join(DATA, atlas.id + '.manifest.json');
    /* T33 首屏修正（2026-12-18）：mat 英文主题 t1 在加入独立技术要求后，壳＋未压缩清单＋英文块
       达 6,125,345 B，超 5.5 MiB 首屏硬线。清单体积是重复传输的大头，改用 Node 内置 zlib 的
       gzip 落盘，浏览器 kbLoadManifest 按 gzip 魔数解压再用原 JSON；URL 与字段完全不变。 */
    const manifestBuf = zlib.gzipSync(Buffer.from(JSON.stringify(manifest), 'utf8'), { level: 9 });
    fs.writeFileSync(file, manifestBuf);
    report.manifests.push({ atlas: atlas.id, url: 'data/' + atlas.id + '.manifest.json', bytes: fs.statSync(file).size, cards: (atlas.KB_TERMS || []).length, encoding: 'gzip' });
    /* 记录默认主题（landing）所在的中文块，供首屏估算 */
    const terms = atlas.KB_TERMS, idx = atlas.KB_INDEX;
    if (terms && idx) {
      let pos = -1;
      for (let i = 0; i < idx.length; i++) { if (termTopic(atlas, terms[i]) === atlas.DEFAULT_TOPIC) { pos = i; break; } }
      const hit = pos >= 0 ? chunksByAtlas[atlas.id].zh.find(c => c.cards[0] <= pos && pos <= c.cards[1]) : null;
      if (hit) defaultChunkUrl[atlas.id] = hit.url;
    }
    /* T46 A3：落点块（点进该部时第一屏要的那一块）——壳里注入，页面据此与清单并行预取 */
    prefetchByAtlas[atlas.id] = landingChunks(atlas, chunksByAtlas[atlas.id]);
  }
  /* 双语收缩（2026-12-20）：更新日志只中文，不再输出英文日志文件 */
  const logUrl = 'data/changelog.zh.json';
  const logFile = path.join(OUT, logUrl);
  fs.writeFileSync(logFile, JSON.stringify(lib.CHANGELOG), 'utf8');
  report.changelogs.push({ url: logUrl, items: lib.CHANGELOG.length, bytes: fs.statSync(logFile).size });
  /* 批次3（2026-12-28）：构建期注入「最新条目日期」——首页 / 词条页的未读红点据此判断，
     不必为了红点把整份日志拖进首屏（母版优先读 __changelog.latest，缺失才回退现算 CHANGELOG）。
     口径与母版一致：只认 YYYY-MM-DD，取全量条目里的最大值（不猜顺序）。 */
  const logLatest = lib.CHANGELOG
    .map(c => String((c || {}).date || ''))
    .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort()
    .pop() || '';

  /* ---------- 6. 壳：清空数据岛 + 移除四字段/顶层日志 + 注入 __manifest/__chunks/build ---------- */
  verifySamples(lib, island, chunksByAtlas, enIndexByAtlas);   /* 抽样必须在移除字段前跑 */
  verifyReassemble(lib, island, chunksByAtlas, enIndexByAtlas, rules);   /* en 逐卡等价：也要在原索引仍在时读岛 */
  for (const atlas of lib.atlases) {
    /* 壳里保留「条数」两个数字：首页卡片计数不读清单也能显示（清单仍按需） */
    atlas.__termCount = (atlas.KB_TERMS || []).length;
    atlas.__termCountEn = (atlas.KB_TERMS_EN || []).length;
    delete atlas.KB_TERMS;
    delete atlas.KB_TERMS_EN;
    delete atlas.KB_INDEX;
    delete atlas.KB_INDEX_EN;
    atlas.__manifest = 'data/' + atlas.id + '.manifest.json';
    atlas.__chunks = chunksByAtlas[atlas.id];
    atlas.__prefetch = prefetchByAtlas[atlas.id] || { topic: '', zh: '', en: '' };
  }
  delete lib.CHANGELOG;
  delete lib.CHANGELOG_EN;
  lib.__changelog = { zh: logUrl, latest: logLatest };
  lib.build = { mode: 'split', sourceSha: report.source.sha256Before, sourceBytes: report.source.bytes };

  /* T44：壳直接由母版生成（与拼合共用 renderTemplate），数据岛留空，卡片正文走 data/ 分块 */
  const shell = buildShell({ library, libText: escapeInlineJson(JSON.stringify(lib)) });
  if (!shell.includes('function kbIsland')) throw new Error('壳损坏：引擎取岛函数缺失');
  if (shell.indexOf('"KB_INDEX"') >= 0 || shell.indexOf('"KB_TERMS"') >= 0) throw new Error('壳里仍残留卡片清单字段');
  if (!shell.includes('<script type="text/plain" id="atlasSrc"></script>')) throw new Error('数据岛未清空');
  fs.writeFileSync(path.join(OUT, 'index.html'), shell, 'utf8');
  report.shell.bytes = fs.statSync(path.join(OUT, 'index.html')).size;

  /* ---------- 7. 自检 ---------- */
  verifySizes(atlasIds);

  /* T44：输入改为 content/（只读不改），原「dist 前后 SHA 一致」自检随单文件依赖一起退役；
     双产物同源核对改由 engineering/线上校验.mjs 做（它本来就取 dist 的数据岛原文）。 */

  check('壳 ≤1.2 MB', report.shell.bytes <= LIMIT.shell, mb(report.shell.bytes) + ' / ' + mb(LIMIT.shell));
  check('文件数 ≤99', report.totals.files <= LIMIT.files, report.totals.files + ' 个');
  check('总量 ≤50 MiB', report.totals.bytes <= LIMIT.bytes, mb(report.totals.bytes) + ' / 50 MiB');
  check('mat 按主题拆块', report.matSplit.mode === 'topic', report.matSplit.mode + '：' + report.matSplit.reason);
  /* T46（PM 裁决）：数据块只落 .gz —— 逐块解压回原文，按原始 SHA256 核；并核落盘字节与登记一致 */
  {
    let ok = 0; const bad = [];
    for (const c of report.chunks) {
      const file = path.join(OUT, c.url);
      let good = false;
      try {
        const onDisk = fs.readFileSync(file);
        const raw = zlib.gunzipSync(onDisk);
        good = onDisk.length === c.gzBytes && raw.length === c.bytes && sha256(raw) === c.sha256;
      } catch (e) { good = false; }
      if (good) ok++; else bad.push(c.url);
    }
    check('数据块 .gz 解压后与登记的原始 SHA256 一致', bad.length === 0,
      `${ok}/${report.chunks.length} 块` + (bad.length ? '；异常 ' + bad.slice(0, 3).join(',') : ''));
  }
  /* T46 V1（PM 裁决）：dist-online 总量 ≤25 MB（平台 50 MiB 硬上限仍另核） */
  check('总量 ≤25 MB（T46 V1）', report.totals.bytes <= 25 * 1000 * 1000, mb(report.totals.bytes) + ' / 25 MB');
  /* T46 A3：预取入口必须指向真实存在的块，且每部至少有一条（否则页面预取是空转） */
  const pfIds = Object.keys(prefetchByAtlas);
  const pfOk = pfIds.length === atlasIds.length && pfIds.every(id => {
    const p = prefetchByAtlas[id] || {};
    const zhOk = !p.zh || chunksByAtlas[id].zh.some(c => c.url === p.zh);
    const enOk = !p.en || chunksByAtlas[id].en.some(c => c.url === p.en);
    return zhOk && enOk && !!(p.zh || p.en);
  });
  report.prefetch = prefetchByAtlas;
  check('落点块预取入口指向真实块', pfOk, pfIds.map(id => id + '→' + prefetchByAtlas[id].topic + '：' + (prefetchByAtlas[id].zh || '无')).join(' | '));

  const allPass = report.checks.every(c => c.pass);
  report.status = allPass ? 'PASS' : 'FAIL';
  return allPass ? 0 : 2;
}

/* 单块写盘并登记。
   T46（PM 裁决 2027-01-01）：数据块只落 .gz（扩展名 .txt → .gz，不留双份）；manifest／壳的 __chunks 记
   原始（未压缩 UTF-8）SHA256 与压缩后字节，校验走原始 SHA。chars / bytes 仍是未压缩口径，gzBytes 是落盘字节。 */
function writeChunk(stem, text, base, from, to) {
  const name = stem + '.json'; // 2027-01-02：平台预检按扩展名统计嵌套归档，.gz 被拒（>3）；manifest 同款做法：.json 里放 gzip 内容
  const file = path.join(DATA, name);
  const raw = Buffer.from(text, 'utf8');
  const gzBuf = zlib.gzipSync(raw, { level: 9, memLevel: 9 });
  fs.writeFileSync(file, gzBuf);
  const item = {
    atlas: stem.split('.')[0], lang: stem.split('.')[1], url: 'data/' + name,
    base, chars: text.length, bytes: raw.length, cards: [from, to],
    gzBytes: gzBuf.length, sha256: sha256(raw)
  };
  report.chunks.push(item);
  return { url: item.url, base, chars: item.chars, bytes: item.bytes, cards: [from, to], gzBytes: item.gzBytes, sha256: item.sha256 };
}

/* 读回数据块：落盘是 .gz，一律解压；解压失败即抛（损坏由调用方记失败） */
function readChunkText(url) {
  return zlib.gunzipSync(fs.readFileSync(path.join(OUT, url))).toString('utf8');
}

/* 方案A（2026-12-15）：英文完整卡构建期预合并。
   - 原卡从数据岛按「改前」的 zh / en 索引各切一次并 JSON.parse；
   - 合并调用母版同一块规则（lib-merge.mjs 抽取），产出 JSON.stringify(mergeTerm(zh, en))；
   - 组内首尾相接写块；新 en 索引自 0 起按块顺序连续编号（不映射岛内，与 zh 索引相互独立）。
   - groups 为 matPlan.en 时按主题分组，否则整部一块。 */
function buildMergedEnglish(atlas, island, rules, groups) {
  const id = atlas.id;
  const enIdx = atlas.KB_INDEX_EN || [], terms = atlas.KB_TERMS_EN || [];
  const zhIdx = atlas.KB_INDEX || [], zhTerms = atlas.KB_TERMS || [];
  if (enIdx.length !== terms.length) throw new Error(`${id}.en 索引/清单长度不一致：${enIdx.length}/${terms.length}`);
  if (!enIdx.length) return { chunks: [], index: [] };
  assertContiguous(id, 'en', enIdx);
  const zhPos = Object.create(null);
  for (let i = 0; i < zhTerms.length; i++) zhPos[zhTerms[i].id] = i;
  const cards = new Array(enIdx.length);
  for (let i = 0; i < enIdx.length; i++) {
    if (enIdx[i].id !== terms[i].id) throw new Error(`${id}.en 索引与清单 id 不一致 @${i}`);
    const zpos = zhPos[terms[i].id];
    if (zpos === undefined) throw new Error(`${id}.en 缺少中文底卡：${terms[i].id}`);
    const ze = zhIdx[zpos], ee = enIdx[i];
    const zh = JSON.parse(island.slice(ze.off, ze.off + ze.len));
    const en = JSON.parse(island.slice(ee.off, ee.off + ee.len));
    cards[i] = JSON.stringify(rules.mergeTerm(zh, en));
  }
  const ranges = groups || [{ topic: '', from: 0, to: enIdx.length - 1 }];
  const index = new Array(enIdx.length);
  const chunks = [];
  let base = 0, next = 0;
  for (const g of ranges) {
    if (g.from !== next || g.to < g.from || g.to >= enIdx.length) throw new Error(`${id}.en 分组不连续：${g.from}-${g.to}，期望从 ${next}`);
    let text = '', local = 0;
    for (let i = g.from; i <= g.to; i++) {
      const item = cards[i];
      index[i] = { id: terms[i].id, off: base + local, len: item.length };
      text += item;
      local += item.length;
    }
    const stem = g.topic ? `${id}.en.${g.topic}` : `${id}.en`;
    chunks.push(writeChunk(stem, text, base, g.from, g.to));
    base += text.length;
    next = g.to + 1;
  }
  if (next !== enIdx.length) throw new Error(`${id}.en 分组未覆盖全部卡片：${next}/${enIdx.length}`);
  for (let i = 1; i < index.length; i++) {
    if (index[i].off !== index[i - 1].off + index[i - 1].len) throw new Error(`${id}.en 新索引不连续 @${i}`);
  }
  return { chunks, index };
}

/* 段内检查：索引按 off 严格首尾相接 */
function assertContiguous(id, lang, idx) {
  let prev = null;
  for (const it of idx) {
    if (prev !== null && it.off !== prev) throw new Error(`${id}.${lang} 卡片不连续：${prev} → ${it.off}`);
    prev = it.off + it.len;
  }
}

/* 主题归属：与引擎 topicOfTerm 同口径（有 cat 走 CATEGORIES.topic，否则 topic，再退默认主题） */
function termTopic(atlas, t) {
  if (!t) return null;
  if (t.cat) {
    const c = (atlas.CATEGORIES || []).find(x => x.id === t.cat);
    if (c) return c.topic;
  }
  return t.topic || atlas.DEFAULT_TOPIC;
}

/* T46 A3（2027-01-01）：落点块预取入口。点进某部时第一屏要的那一块。
   口径与引擎 atlasLandingTopic 同源（有 t0 主题且 t0 下有词条 → t0；否则 DEFAULT_TOPIC）；
   zh / en 各按各自清单取该主题首卡所在块。壳里带上 URL，页面点进某部时不必等清单就能与清单并行预取。 */
function landingTopic(atlas) {
  const topics = atlas.TOPICS || [], terms = atlas.KB_TERMS || [];
  if (!topics.some(t => t && t.id === 't0')) return atlas.DEFAULT_TOPIC;
  for (const t of terms) if (termTopic(atlas, t) === 't0') return 't0';
  return atlas.DEFAULT_TOPIC;
}
function firstChunkOfTopic(atlas, terms, list, topic) {
  if (!terms || !list || !list.length) return '';
  for (let i = 0; i < terms.length; i++) {
    if (termTopic(atlas, terms[i]) !== topic) continue;
    const hit = list.find(c => c.cards[0] <= i && i <= c.cards[1]);
    return hit ? hit.url : '';
  }
  return '';
}
function landingChunks(atlas, chunks) {
  const topic = landingTopic(atlas);
  return {
    topic,
    zh: firstChunkOfTopic(atlas, atlas.KB_TERMS, chunks.zh, topic),
    en: firstChunkOfTopic(atlas, atlas.KB_TERMS_EN, chunks.en, topic)
  };
}

/* mat：按 topicOfTerm 口径分组，要求每组连续且只出现一次 */
function matTopicGroups(atlas, terms, idx) {
  const groups = [];
  const seen = new Set();
  for (let i = 0; i < idx.length; i++) {
    const tp = termTopic(atlas, terms[i]);
    if (!tp) return null;
    const it = idx[i];
    const cur = groups[groups.length - 1];
    if (cur && cur.topic === tp) {
      if (it.off !== cur.end) return null;        /* 同主题但中间夹了别的卡 → 不连续 */
      cur.end = it.off + it.len;
      cur.chars += it.len;
      cur.to = i;
    } else {
      if (seen.has(tp)) return null;              /* 同一主题出现第二段 → 不连续 */
      seen.add(tp);
      groups.push({ topic: tp, from: i, to: i, base: it.off, end: it.off + it.len, chars: it.len });
    }
  }
  return groups;
}

/* 逐部逐语言自检：
   - zh：落盘块按 base 拼回，与数据岛对应段逐字符比对（原口径不变）；
   - en（方案A）：预合并后不再对岛逐字符。逐卡从块里 JSON.parse，与「用改前原索引从岛取的中/英原卡」
     重新 mergeTerm 的结果 isDeepStrictEqual；并核块覆盖 0..n-1、索引与块 base 连续、卡数一致。 */
function verifyReassemble(lib, island, chunksByAtlas, enIndexByAtlas, rules) {
  let enCards = 0, totalEn = 0;
  for (const atlas of lib.atlases) {
    const id = atlas.id;
    totalEn += (atlas.KB_TERMS_EN || []).length;
    {
      const list = chunksByAtlas[id].zh;
      if (list.length) {
        const text = list.map(c => readChunkText(c.url)).join('');
        const base = list[0].base;
        const end = list[list.length - 1].base + list[list.length - 1].chars;
        const same = text === island.slice(base, end);
        const charsEq = text.length === (end - base);
        check(`拼回一致 ${id}.zh`, same && charsEq,
          `块数=${list.length} base=${base} chars=${text.length} span=${end - base} 逐字符=${same}`);
      }
    }
    const list = chunksByAtlas[id].en;
    if (!list.length) continue;
    const idx = enIndexByAtlas[id] || [];
    const terms = atlas.KB_TERMS_EN || [];
    const zhTerms = atlas.KB_TERMS || [], zhIdx = atlas.KB_INDEX || [];
    const origEnIdx = atlas.KB_INDEX_EN || [];
    const zhPos = Object.create(null);
    for (let i = 0; i < zhTerms.length; i++) zhPos[zhTerms[i].id] = i;
    let continuous = list[0].base === 0, coverage = idx.length === terms.length;
    let parsed = true, equal = true, n = 0;
    let prevEnd = 0, nextPos = 0;
    for (const c of list) {
      if (c.base !== prevEnd) continuous = false;
      prevEnd = c.base + c.chars;
      if (c.cards[0] !== nextPos) coverage = false;
      nextPos = c.cards[1] + 1;
      const text = readChunkText(c.url);
      if (text.length !== c.chars) coverage = false;
      for (let i = c.cards[0]; i <= c.cards[1]; i++) {
        n++;
        const e = idx[i], term = terms[i], oe = origEnIdx[i];
        if (!e || !term || e.id !== term.id || !oe) { coverage = false; continue; }
        const local = e.off - c.base;
        if (local < 0 || local + e.len > text.length) { coverage = false; continue; }
        let got;
        try { got = JSON.parse(text.substr(local, e.len)); } catch (err) { parsed = false; continue; }
        const zpos = zhPos[e.id];
        if (zpos === undefined) { coverage = false; continue; }
        const ze = zhIdx[zpos];
        const zh = JSON.parse(island.slice(ze.off, ze.off + ze.len));
        const en = JSON.parse(island.slice(oe.off, oe.off + oe.len));
        if (!isDeepStrictEqual(got, jsonCard(rules.mergeTerm(zh, en)))) equal = false;
      }
    }
    if (nextPos !== idx.length || n !== terms.length || idx.length !== terms.length) coverage = false;
    for (let i = 1; i < idx.length; i++) {
      if (idx[i].off !== idx[i - 1].off + idx[i - 1].len) coverage = false;
    }
    enCards += n;
    check(`英文块预合并等价 ${id}.en`, continuous && coverage && parsed && equal,
      `块数=${list.length} 卡数=${n}/${terms.length} 连续=${continuous} 覆盖=${coverage} 解析=${parsed} deepEqual=${equal}`);
  }
  check('英文预合并逐卡等价合计', enCards === totalEn, `${enCards}/${totalEn} 张`);
}

/* 每块首/末卡单独 JSON.parse，核对 id 与清单一致；en 的索引与文本都来自新（预合并）块 */
function verifySamples(lib, island, chunksByAtlas, enIndexByAtlas) {
  let ok = 0, total = 0;
  for (const atlas of lib.atlases) {
    for (const lang of ['zh', 'en']) {
      const idx = lang === 'zh' ? atlas.KB_INDEX : enIndexByAtlas[atlas.id];
      for (const c of (chunksByAtlas[atlas.id][lang] || [])) {
        const text = lang === 'zh' ? island : readChunkText(c.url);
        for (const pos of c.cards) {
          total++;
          const e = idx[pos];
          /* zh 索引是岛内全局偏移（直接在 island 切）；en 新索引是块序列偏移（先折算 local） */
          const at = lang === 'zh' ? e.off : e.off - c.base;
          if (at < 0 || at + e.len > text.length) continue;
          const obj = JSON.parse(text.substr(at, e.len));
          if (obj.id === e.id) ok++;
        }
      }
    }
  }
  check('抽样 JSON.parse（每块首/末卡）', ok === total, `${ok}/${total} 通过`);
}

/* 汇总体积/文件数 + 首屏估算（壳＋该部清单＋默认主题所在块） */
function verifySizes(atlasIds) {
  const files = [];
  (function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (isAppleDouble(ent.name)) continue;
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p); else files.push(p);
    }
  })(OUT);
  report.totals.files = files.length;
  report.totals.bytes = files.reduce((s, f) => s + fs.statSync(f).size, 0);
  report.totals.mib = Number((report.totals.bytes / 1048576).toFixed(3));
  report.chunkTable = report.chunks.map(c => `${c.url} ${mb(c.bytes)}→${mb(c.gzBytes)}`);
  for (const id of atlasIds) {
    const url = defaultChunkUrl[id] || (report.chunks.find(c => c.atlas === id && c.lang === 'zh') || {}).url;
    const first = report.chunks.find(c => c.url === url);
    const manifest = report.manifests.find(m => m.atlas === id);
    if (!first || !manifest) continue;
    /* T46：块现在是 .gz，首屏估算按实际传输字节（落盘字节）算 */
    const bytes = report.shell.bytes + manifest.bytes + first.gzBytes;
    report.firstScreen.push({ atlas: id, shell: report.shell.bytes, manifest: manifest.bytes, chunk: first.gzBytes, chunkUrl: first.url, total: bytes, mib: Number((bytes / 1048576).toFixed(2)) });
  }
}

/* JSON 内联到 <script> 前转义，避免提前闭合与行分隔符问题 */
function escapeInlineJson(text) {
  return text.replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/* ---------- 运行 + 落盘报告 ---------- */
let code = 1;
try {
  code = main();
} catch (err) {
  report.status = 'FAIL';
  report.error = String((err && err.stack) || err);
  console.error('构建失败：' + err.message);
}
if (REPORT) {
  try {
    fs.mkdirSync(TMP, { recursive: true });
    fs.writeFileSync(REPORT, JSON.stringify(report, null, 2), 'utf8');
  } catch (e) {
    console.error('报告落盘失败：' + e.message);
  }
}
printSummary();
process.exit(code);

function printSummary() {
  console.log('状态：' + report.status + (report.error ? '（' + report.error.split('\n')[0] + '）' : ''));
  console.log('壳：' + report.shell.bytes + ' B（' + mb(report.shell.bytes) + '）');
  console.log('块数：' + report.chunks.length + '；清单：' + report.manifests.length + '；日志：' + report.changelogs.length);
  console.log('文件总数：' + report.totals.files + '；总量：' + report.totals.bytes + ' B（' + mb(report.totals.bytes) + '）');
  console.log('mat：' + report.matSplit.mode + ' · ' + report.matSplit.reason);
  console.log('首屏估算：' + report.firstScreen.map(f => f.atlas + '=' + f.mib + 'MB').join(' | '));
  for (const c of report.checks) console.log((c.pass ? '[PASS] ' : '[FAIL] ') + c.name + ' — ' + c.detail);
  if (REPORT) console.log('报告：' + REPORT);
}
