#!/usr/bin/env node
/* 知识图鉴 · 检索评测（T50，2027-01-02）
   用途：在同一 Node 进程里先跑「关别名」再跑「开别名」，输出四项指标两列对照。
   运行：node engineering/检索评测.mjs

   口径：
   - 数据：content/检索/评测.json；引擎：templates/词条图鉴模板.html 的真实主引擎 IIFE（在 Node vm 中运行，
     不渲染界面、不执行启动引导）；索引：engineering/lib-atlas.mjs 的 loadAtlasLibrary 构建结果。
   - 关别名（基线）：删除合集库顶层 aliasIndex（保留既有 T40 synonyms）；开别名：使用实际 aliasIndex。
   - 正样本（expect 非空）：在期望卡片所属图鉴内搜索；取前 10 个本地结果（跨图鉴回退不算命中）。
     Recall@10 = 前 10 中命中任一期望卡的查询数 / 正样本数；
     MRR = 每条正样本首个命中期望卡的倒数排名（全结果列表，未命中记 0）的均值；
     Top1 = 期望卡排在结果首位的查询数 / 正样本数。
   - 负样本（expect 为空）：在五个图鉴中逐一搜索，任一图鉴返回任意结果即记该负样本误命中一次；
     硬负误命中率 = 误命中负样本数 / 负样本总数。
   脚本零外部依赖，不联网、不写文件。 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { loadAtlasLibrary, serializeAtlasLibrary } from './lib-atlas.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE = path.join(ROOT, 'templates', '词条图鉴模板.html');
const CONTENT = path.join(ROOT, 'content');
const EVAL_FILE = path.join(CONTENT, '检索', '评测.json');
const ENGINE_MARK = '/* ================== 引擎（以下无需改动） ================== */';
const ENGINE_END = '/* ============ v5（2026-09-27 光标第五次修订）';
const BOOT_RE = /if \(kbIsSplit\(\) && location\.protocol === 'file:'\) kbFileHint\(\);\s*else kbGate\(kbBoot\);/;

function fail(msg){
  console.error('检索评测失败：' + msg);
  process.exit(1);
}
function loadEngineSource(){
  const html = fs.readFileSync(TEMPLATE, 'utf8');
  const start = html.indexOf(ENGINE_MARK);
  const end = html.indexOf(ENGINE_END);
  if (start < 0 || end < 0 || end <= start) fail('无法从模板定位主引擎 IIFE');
  let engine = html.slice(start + ENGINE_MARK.length, end);
  if (!BOOT_RE.test(engine)) fail('无法定位引擎启动引导语句');
  engine = engine.replace(BOOT_RE,
    'globalThis.__T50_EVAL = { searchFind: searchFind, bindAtlasData: bindAtlasData, state: state, getRun: function(){ return searchRun; }, setLang: function(l){ state.lang = l; } };');
  return engine;
}
function makeEngine(library, withAlias, engineSource){
  const copy = JSON.parse(JSON.stringify({
    schemaVersion: library.schemaVersion, collectionId: library.collectionId,
    defaultAtlas: library.defaultAtlas, maxAtlases: library.maxAtlases, maxBytes: library.maxBytes,
    synonyms: library.synonyms, title: library.title, outFile: library.outFile,
    atlases: library.atlases, aliasIndex: library.aliasIndex
  }));
  if (!withAlias) delete copy.aliasIndex;
  const dataCode = serializeAtlasLibrary(copy, { schemaVersion: 1 });
  const sandbox = {
    console: console, Math: Math, JSON: JSON, Date: Date, String: String, Number: Number,
    Array: Array, Object: Object, RegExp: RegExp, Error: Error, parseInt: parseInt, parseFloat: parseFloat,
    isNaN: isNaN, encodeURIComponent: encodeURIComponent, decodeURIComponent: decodeURIComponent,
    setTimeout: setTimeout, clearTimeout: clearTimeout,
    location: { hash: '', protocol: 'file:', href: 'file:///retrieval-eval.html' },
    localStorage: { getItem: function(){ return null; }, setItem: function(){}, removeItem: function(){} },
    navigator: { userAgent: '' },
    document: {
      addEventListener: function(){}, removeEventListener: function(){},
      querySelector: function(){ return null; }, querySelectorAll: function(){ return []; },
      getElementById: function(){ return null; },
      createElement: function(){ return { style: {}, setAttribute: function(){}, appendChild: function(){}, classList: { add: function(){}, remove: function(){}, toggle: function(){} } }; },
      body: { appendChild: function(){} }, documentElement: { classList: { add: function(){} } }
    },
    addEventListener: function(){}, removeEventListener: function(){},
    requestAnimationFrame: function(){ return 0; }, cancelAnimationFrame: function(){},
    matchMedia: function(){ return { matches: false, addEventListener: function(){} }; },
    innerWidth: 1280, innerHeight: 800
  };
  sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.self = sandbox;
  const ctx = vm.createContext(sandbox);
  vm.runInContext(dataCode + '\n' + engineSource, ctx, { filename: '词条图鉴模板-引擎.js' });
  if (!sandbox.__T50_EVAL) fail('引擎未导出评测钩子');
  sandbox.__T50_EVAL.setLang('zh');
  return sandbox.__T50_EVAL;
}
function atlasOfExpect(library, expect){
  let best = null;
  for (const atlas of library.atlases){
    if (expect.every(function(cid){ return cid.indexOf(atlas.id + '-') === 0; })){
      if (!best || atlas.id.length > best.id.length) best = atlas;
    }
  }
  if (!best) fail('期望卡片无法归属到唯一图鉴：' + JSON.stringify(expect));
  return best;
}
function fmtPct(v){ return v.toFixed(2) + '%'; }
function fmtNum(v){ return v.toFixed(4); }
function dispWidth(s){ s = String(s); let w = 0; for (let i = 0; i < s.length; i++){ w += s.charCodeAt(i) > 0x2E7F ? 2 : 1; } return w; }
function padEnd(s, n){ s = String(s); while (dispWidth(s) < n) s += ' '; return s; }

function evaluate(library, engineSource, evalItems, withAlias){
  const engine = makeEngine(library, withAlias, engineSource);
  const atlasIds = library.atlases.map(function(a){ return a.id; });
  const positives = evalItems.filter(function(x){ return Array.isArray(x.expect) && x.expect.length > 0; });
  const negatives = evalItems.filter(function(x){ return !Array.isArray(x.expect) || x.expect.length === 0; });
  const byAtlas = new Map();
  const covered = new Set();
  for (const item of positives){
    const atlas = atlasOfExpect(library, item.expect);
    if (!byAtlas.has(atlas.id)) byAtlas.set(atlas.id, []);
    byAtlas.get(atlas.id).push(item);
    for (const cid of item.expect) covered.add(cid);
  }
  let recallHit = 0, rrSum = 0, top1Hit = 0;
  for (const entry of byAtlas){
    const aid = entry[0], items = entry[1];
    engine.bindAtlasData(aid);
    for (const item of items){
      engine.state.q = item.q;
      const res = engine.searchFind();
      const run = engine.getRun();
      const isForeign = !!(run && run.foreign && run.foreign.length);
      const ranked = isForeign ? [] : res.map(function(t){ return t.id; });
      const wanted = new Set(item.expect.map(function(cid){ return cid.slice(aid.length + 1); }));
      let first = -1;
      for (let i = 0; i < ranked.length; i++){
        if (wanted.has(ranked[i])){ first = i; break; }
      }
      if (first >= 0 && first < 10) recallHit++;
      if (first >= 0) rrSum += 1 / (first + 1);
      if (first === 0) top1Hit++;
    }
  }
  const negMissHit = new Set();
  const negHitSamples = [];
  for (const aid of atlasIds){
    engine.bindAtlasData(aid);
    for (let i = 0; i < negatives.length; i++){
      if (negMissHit.has(i)) continue;
      engine.state.q = negatives[i].q;
      const res = engine.searchFind();
      if (res.length){
        negMissHit.add(i);
        if (negHitSamples.length < 10) negHitSamples.push({ atlas: aid, q: negatives[i].q, top: res[0].id });
      }
    }
  }
  return {
    positives: positives.length,
    negatives: negatives.length,
    coveredCards: covered.size,
    recall10: positives.length ? 100 * recallHit / positives.length : 0,
    mrr: positives.length ? rrSum / positives.length : 0,
    top1: positives.length ? 100 * top1Hit / positives.length : 0,
    negHitRate: negatives.length ? 100 * negMissHit.size / negatives.length : 0,
    negHitCount: negMissHit.size,
    negHitSamples: negHitSamples
  };
}

/* 主流程 */
let library, evalItems, engineSource;
try {
  engineSource = loadEngineSource();
  library = loadAtlasLibrary(CONTENT, { templatePath: TEMPLATE });
  evalItems = JSON.parse(fs.readFileSync(EVAL_FILE, 'utf8'));
  if (!Array.isArray(evalItems)) fail('评测.json 必须为数组');
  for (const item of evalItems){
    if (!item || typeof item.q !== 'string' || !Array.isArray(item.expect)) fail('评测条目结构异常：' + JSON.stringify(item));
  }
} catch (e) {
  fail(e && e.message ? e.message : String(e));
}
const total = evalItems.length;
const off = evaluate(library, engineSource, evalItems, false);
const on = evaluate(library, engineSource, evalItems, true);

console.log('知识图鉴 · 检索评测（T50 别名接入）');
console.log('同一进程依次运行：关别名（基线） → 开别名（接入后）；引擎：' + path.relative(ROOT, TEMPLATE));
console.log('评测集：' + total + ' 条查询（正样本 ' + off.positives + '，负样本 ' + off.negatives + '），覆盖卡片 ' + off.coveredCards + ' 张');
console.log('口径：正样本在期望卡片所属图鉴内取 Top10，命中任一期望卡记命中；MRR 取首个期望卡的倒数排名（全列表）；Top1 命中记第 1 名；负样本在五部图鉴逐一搜索，任一图鉴有结果即记误命中。');
console.log('');
console.log(padEnd('指标', 18) + padEnd('关别名（基线）', 20) + padEnd('开别名（接入后）', 20) + '变化');
console.log(padEnd('Recall@10', 18) + padEnd(fmtPct(off.recall10), 20) + padEnd(fmtPct(on.recall10), 20) + (on.recall10 - off.recall10 >= 0 ? '+' : '') + fmtPct(on.recall10 - off.recall10).replace('%', 'pp'));
console.log(padEnd('MRR', 18) + padEnd(fmtNum(off.mrr), 20) + padEnd(fmtNum(on.mrr), 20) + (on.mrr - off.mrr >= 0 ? '+' : '') + fmtNum(on.mrr - off.mrr));
console.log(padEnd('Top1', 18) + padEnd(fmtPct(off.top1), 20) + padEnd(fmtPct(on.top1), 20) + (on.top1 - off.top1 >= 0 ? '+' : '') + fmtPct(on.top1 - off.top1).replace('%', 'pp'));
console.log(padEnd('硬负误命中率', 18) + padEnd(fmtPct(off.negHitRate), 20) + padEnd(fmtPct(on.negHitRate), 20) + (on.negHitRate - off.negHitRate >= 0 ? '+' : '') + fmtPct(on.negHitRate - off.negHitRate).replace('%', 'pp'));
console.log('');
console.log('负样本误命中：关别名 ' + off.negHitCount + ' 条，开别名 ' + on.negHitCount + ' 条。');
if (on.negHitSamples.length){
  console.log('开别名误命中样例（最多 10 条）：');
  for (const s of on.negHitSamples) console.log('  [' + s.atlas + '] ' + s.q + ' → ' + s.top);
}