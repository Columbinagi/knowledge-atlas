/* ============================================================
   engineering/校验.mjs —— 交付前自检：知识库 md 可解析 + 产物内联 JS + #debug 报告
   用法：node engineering/校验.mjs [--strict]
     · 默认：行为不变 —— 起不了 Chrome 的项记「⏸ 需外部验证」并计入 manual，**不计入 fail**，
       退出码 0（CI 跑在 ubuntu 上无 Chrome，必须继续绿）。
     · --strict（或 JC_STRICT=1）：任何 manual > 0 即退出码 **2**（区别于 fail 的 1），
       并打印一行「严格模式：N 项未在本机验证」——「退出码 0 ≠ 真检过」这个判定盲区由此补上。
   红线：#debug 0 错误才算完成
   ============================================================ */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { spawnSync } from 'child_process';
import { pathToFileURL } from 'url';
import { fileURLToPath } from 'url';
import { parseKnowledgeDir, serializeTerms, entryToMd, deepEqual, parseChangelogMd } from './lib-md.mjs';
import { readAtlasRegistry, atlasContentDir, selectAtlas, readAtlasConfig, outputFileName, manifestOf } from './lib-atlas.mjs';
import { makeTempDir } from './lib-temp.mjs';
import { collectSources, mergeEntries, parseBlocks, staleSources } from './汇总日志.mjs';
import { auditTechReq, attachTechReq, legacyReqIds } from './lib-tech-req.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT_ROOT = path.join(ROOT, 'content');
const registry = readAtlasRegistry(CONTENT_ROOT);
const atlasArgs = process.argv.slice(2).filter(a => a.startsWith('--atlas='));
if (atlasArgs.length > 1 || atlasArgs.some(a => !a.slice(8))) throw new Error('--atlas 必须指定一个非空 id');
const selected = atlasArgs.length ? [selectAtlas(registry, atlasArgs[0].slice(8))] : registry.atlases;
let tempRoot;
function getTempDir(){
  if (!tempRoot) tempRoot = makeTempDir('atlas-validate-');
  return tempRoot;
}
process.on('exit', () => { if (tempRoot) fs.rmSync(tempRoot, { recursive: true, force: true }); });
const DEFAULT_ENTRY = registry.atlases.find(a => a.id === registry.defaultAtlas) || registry.atlases[0];
/* 2026-11-14：日志是产品级；引用 id 按**全部图鉴并集**校验（材料条目可指向任何一部的词条）。 */
const COLLECTION_LOG = path.join(CONTENT_ROOT, '更新日志.md');
const COLLECTION_LOG_EN = path.join(CONTENT_ROOT, '更新日志-en.md');
const ALL_TERM_IDS = new Set();
for (const a of registry.atlases){
  const f = path.join(atlasContentDir(CONTENT_ROOT, a), '词条清单.md');
  if (!fs.existsSync(f)) continue;
  for (const line of fs.readFileSync(f, 'utf8').split('\n')){
    const m = line.match(/^\|\s*\d{3,}\s*\|\s*([a-z0-9-]+)\s*\|/);
    if (m) ALL_TERM_IDS.add(m[1]);
  }
}
/* 产物名与拼合同源（SITE_META.outFile → brandName），不再各写一份固定文件名 */
const OUT = path.join(ROOT, 'dist', outputFileName(readAtlasConfig(CONTENT_ROOT, DEFAULT_ENTRY), registry));
/* v1.1.5（续 20 修复·F8）：Chrome 路径可被 JC_CHROME 覆盖 —— 让「无 Chrome 时的降级口径」
   本身可被自动化验证（把 JC_CHROME 指到一个不存在的路径即可造出降级场景），也让别的机器能改路径。
   2026-12-13 Mac 第一轮补：未设 JC_CHROME 时按候选路径取第一个存在的（Windows 在前、macOS 在后），
   一个都没有时沿用原 Windows 默认值，由下游按「起不了 Chrome」计未验。 */
const CHROME_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
];
const CHROME = process.env.JC_CHROME || CHROME_CANDIDATES.find(f => fs.existsSync(f)) || CHROME_CANDIDATES[0];
/* v1.1.5（续 20 修复·F8）：严格模式开关（命令行 --strict 或环境变量 JC_STRICT=1） */
const STRICT = process.argv.indexOf('--strict') >= 0 || process.env.JC_STRICT === '1';
/* v1.1.5（续 20）：按 id 跳过指定的**需要 Chrome 的**项（`JC_SKIP=③-c,③-k`）——
   只用于「分小批跑」与调试：本文件一次要起十几个无头 Chrome，低配机 / 系统不稳时整轮太久。
   被跳过的项按 manual++ 计（不是静默通过），所以 `--strict` 照样会拦。
   默认（不设 JC_SKIP）行为完全不变 —— CI 与日常一律整轮跑。 */
const SKIP_IDS = (process.env.JC_SKIP || '').split(',').map(s => s.trim()).filter(Boolean);
function skipped(id){ return SKIP_IDS.indexOf(id) >= 0; }
function spawnBrowser(args, options){
  const profile = fs.mkdtempSync(path.join(getTempDir(), 'browser-'));
  return spawnSync(CHROME, ['--no-first-run', '--user-data-dir=' + profile].concat(args), { timeout: 90000, ...options }   /* 2026-11-14：本机负载高时 Edge 冷启动会超 45s，误判「起不了 Chrome」；放宽到 90s，不放松任何断言 */);
}
function validateAtlas(atlas){
const CONTENT_DIR = atlasContentDir(CONTENT_ROOT, atlas);
const config = readAtlasConfig(CONTENT_ROOT, atlas);
/* 2026-11-14：编号宽度 / 步长 / 上限随图鉴登记（缺省 3 / 5 / 999）。各图鉴容量本就不同，
   不再用一把尺子量所有图鉴——材料图鉴是四位数段位、上限 2099。 */
const NUM = atlas.numbering || { digits: 3, step: 5, max: 999 };
function atlasHash(hash = ''){
  const parts = hash.replace(/^#/, '').split('&').filter(p => p && !p.startsWith('atlas='));
  parts.push('atlas=' + encodeURIComponent(atlas.id));
  if (!parts.some(p => p.startsWith('lang='))) parts.push('lang=zh');
  return '#' + parts.join('&');
}
let productProbeFile;
function outUrl(hash){
  if (!productProbeFile){
    productProbeFile = path.join(getTempDir(), 'product-' + atlas.id + '.html');
    const probe = '<script>(function(){function run(){try{' +
      'var api=window.KBAtlas,c=api.current(),id=typeof c==="string"?c:c.id;' +
      'var listed=api.list().some(function(a){return (typeof a==="string"?a:a.id)===id;});' +
      'document.body.setAttribute("data-jc-atlas",listed?id:"invalid");' +
      '}catch(e){document.body.setAttribute("data-jc-atlas","invalid");}}' +
      'if(document.readyState==="complete")run();else window.addEventListener("load",run);})();<\/script>';
    fs.writeFileSync(productProbeFile, fs.readFileSync(OUT, 'utf8').replace('</body>', probe + '</body>'));
  }
  return pathToFileURL(productProbeFile).href + atlasHash(hash);
}
console.log('=== 校验图鉴：' + atlas.id + ' ===');
let fail = 0;

/* ①-0 SITE_META 必填字段（2026-11-13 立）：新图鉴最容易漏的就是这五个。
   漏了构建不会报错，只在浏览器里露馅（标题模板缺项会把标题写成 undefined）——所以放进闸门。 */
const META_REQUIRED = ['brandName', 'titleTemplate', 'notFoundTitle', 'searchTitle', 'changelogTitle'];
const META = config.SITE_META || {};
const metaMissing = META_REQUIRED.filter(k => !String(META[k] == null ? '' : META[k]).trim());
if (metaMissing.length){
  console.log('✗ SITE_META 必填字段缺失：' + metaMissing.join(' / ') + '（见 CONTRACT.md §三 字段表）');
  fail++;
} else {
  console.log('✓ SITE_META 必填字段：' + META_REQUIRED.length + ' 项齐全');
}

/* ① 知识库 md 解析 + 序列化文本语法（等价于站点将生成的数据区） */
let terms = null;
let termsEn = [];
/* 2026-11-07：主题以分类为准（与引擎 topicOfTerm 同口径），再按主题顺序 + 卡号排序 */
const topicOf = t => {
  const c = config.CATEGORIES.find(x => x.id === t.cat);
  return c ? c.topic : (t.topic || config.DEFAULT_TOPIC);
};
try {
  terms = parseKnowledgeDir(path.join(CONTENT_DIR, '知识库'), { keepMeta: true, topicOrder: config.TOPICS.map(t => t.id), topicOf });
  console.log('✓ 知识库 md 解析：' + terms.length + ' 条');
  for (const t of terms){
    if (!t.id || !t.name || !t.definition){ console.log('✗ 词条缺必填字段：' + (t.id || t.name)); fail++; }
  }
} catch (e){ console.log('✗ 知识库解析失败：' + e.message); fail++; }

/* ①-a 主题内编号：每主题一个三位数容器（2026-11-07 起），同主题内唯一；
   跨主题允许重复（005/010…），全项目唯一性由「图鉴代号-主题代号-编号」保证。
   同时查：卡号范围、主题是否在 TOPICS 里、文件名前缀与卡内编号是否一致。 */
if (terms && terms.length){
  const topicIds = new Set(config.TOPICS.map(t => t.id));
  const first = new Map(), dup = [], mismatch = [], badTopic = [], badRange = [];
  for (const t of terms){
    const key = (t.topic || '') + '\u0000' + t.__seq;
    if (first.has(key)) dup.push(t.topic + '/' + String(t.__seq).padStart(NUM.digits, '0') + '（' + first.get(key) + ' / ' + t.id + '）');
    else first.set(key, t.id);
    if (!topicIds.has(t.topic)) badTopic.push(t.id + '（' + (t.topic || '空') + '）');
    if (!(t.__seq >= 1 && t.__seq <= NUM.max)) badRange.push(t.id + '（' + t.__seq + '）');
    const m = path.basename(t.__file).match(/^(\d+)-/);
    if (m && parseInt(m[1], 10) !== t.__seq) mismatch.push(t.__file + '：文件名 ' + m[1] + ' ≠ 卡内 ' + t.__seq);
  }
  if (dup.length){ console.log('✗ 主题内编号重复：' + dup.join('、')); fail++; }
  else {
    const per = config.TOPICS.map(tp => ({ name: tp.name, n: terms.filter(t => t.topic === tp.id).length }))
      .filter(x => x.n > 0).map(x => x.name + ' ' + x.n).join(' / ');
    console.log('✓ 主题内编号：' + terms.length + ' 张卡片分布在 ' + config.TOPICS.filter(tp => terms.some(t => t.topic === tp.id)).length + ' 个主题，各主题内唯一（' + per + '）');
  }
  if (badTopic.length){ console.log('✗ 卡片主题不在 TOPICS 里：' + badTopic.join('、')); fail++; }
  if (badRange.length){ console.log('✗ 卡号超出 001–' + NUM.max + '：' + badRange.join('、')); fail++; }
  if (mismatch.length) console.log('⚠ 文件名前缀与卡内编号不一致（跑 node engineering/重排编号.mjs 可一键对齐）：\n   ' + mismatch.join('\n   '));
}
/* ①-a2 主题代号（卡片 ID 的第二段）：两位数字、唯一；跟着主题走，重排主题顺序不改已发出的 ID */
if (config.TOPICS && config.TOPICS.length){
  const seen = new Map(), bad = [];
  for (const tp of config.TOPICS){
    const c = tp.code || '';
    if (!/^\d{2}$/.test(c) || seen.has(c)) bad.push(tp.name + '（' + (c || '空') + '）');
    else seen.set(c, tp.name);
  }
  if (bad.length){ console.log('✗ 主题代号必须为两位数字且唯一：' + bad.join('、')); fail++; }
  else console.log('✓ 主题代号：' + config.TOPICS.length + ' 个（' + config.TOPICS.map(t => t.code).join(' / ') + '），两位数字且唯一');
}

/* ①-b 往返无损：entryToMd 写出的卡片必须能被解析器原样读回
   这条不变量是「一卡一文件」与两个技能（生成卡片 / 收录上线）的地基——写出去的模板读不回来，后面全错 */
if (terms && terms.length){
  const plain = t => { const o = Object.assign({}, t); delete o.__seq; delete o.__file; return o; };
  const tmpDir = fs.mkdtempSync(path.join(getTempDir(), 'roundtrip-'));
  terms.forEach(t => fs.writeFileSync(path.join(tmpDir, t.id + '.md'), entryToMd(t, t.__seq), 'utf8'));
  /* 2026-11-07：读回时用与正式读取相同的主题解析与排序——卡片的有效主题由分类反查，
     不传 topicOf 会把「主题」判成缺失，110 张全部误报不等价。 */
  const back = parseKnowledgeDir(tmpDir, { topicOrder: config.TOPICS.map(t => t.id), topicOf });
  fs.rmSync(tmpDir, { recursive: true, force: true });
  const drift = terms.filter((t, i) => !back[i] || !deepEqual(plain(t), back[i])).map(t => t.id);
  if (drift.length){ console.log('✗ 往返无损：' + drift.join(', ') + ' 重解析后字段不等价'); fail++; }
  else console.log('✓ 往返无损：' + terms.length + ' 条卡片「写出 → 读回」逐字段一致');
}

/* ①-c 英文分册（可缺）：解析并对照 id——只报告不判负，悬空 id 由引擎 #debug 拦截 */
try {
  termsEn = parseKnowledgeDir(path.join(CONTENT_DIR, '知识库-en'), { optional: true, allowStageLess: true, topicOrder: config.TOPICS.map(t => t.id), topicOf });
  if (termsEn.length){
    const zhIds = new Set((terms || []).map(t => t.id));
    const miss = termsEn.filter(t => !zhIds.has(t.id)).map(t => t.id);
    console.log('✓ 英文分册：' + termsEn.length + ' 条' + (miss.length ? '（⚠ id 不在中文表：' + miss.join(', ') + '）' : ''));
  } else {
    console.log('· 英文分册：无（KB_TERMS_EN = null，英文模式回退中文）');
  }
} catch (e){ console.log('✗ 英文分册解析失败：' + e.message); fail++; }

/* ①-c1 工程图技术要求（T33 · 2026-12-17）——材料图鉴的新数据结构：
   数据源 content/图鉴/<id>/技术要求/<id>.md（zh）与 技术要求-en/<id>.md（en），一卡一文件。
   这里做严格数据校验：解析错误、重复/未知 id、overview 不得带文件、zh/en 同构（节数/条数/通用节位置）、
   非 overview 全量覆盖。覆盖缺口（missing）只在 --strict 下判失败，开发期缺文件不阻断非严格校验；
   已有文件的语法/id/同构错误两种模式都直接失败。校验通过后把同一份 techReq 挂到同语言词条上，
   这样 ② 的产物装配才能与 loadAtlasLibrary（拼合）逐卡 deepEqual——两路共用 lib-tech-req.mjs 同一解析器。
   旧版「工程图技术要求（参考）」节：覆盖齐全前只提示；覆盖齐全后 --strict 仍未清零则失败，
   倒逼内容线移除旧节（模板已有 techReq 时不再显示旧节）。 */
if (terms && terms.length){
  const trAudit = auditTechReq(CONTENT_DIR, { ids: terms.map(t => t.id), exemptIds: ['overview'] });
  const techApplies = atlas.id === 'mat' || trAudit.zh.exists || trAudit.en.exists;
  if (techApplies){
    attachTechReq(terms, trAudit.zh.entries);
    attachTechReq(termsEn, trAudit.en.entries);
    const trStats = trAudit.stats;
    console.log('· 工程图技术要求：中文 ' + trStats.zhValid + '/' + trStats.expected + '，英文 ' + trStats.enValid + '/' + trStats.expected + '（非 overview 词条）');
    if (trAudit.errors.length){
      for (const msg of trAudit.errors.slice(0, 30)) console.log('✗ 技术要求：' + msg);
      if (trAudit.errors.length > 30) console.log('  …另有 ' + (trAudit.errors.length - 30) + ' 项');
      fail++;
    } else if (trStats.zhValid || trStats.enValid){
      console.log('✓ 技术要求：已到位文件的语法、id 与中英同构有效');
    }
    if (trAudit.missingZh.length || trAudit.missingEn.length){
      const sampleIds = [...new Set(trAudit.missingZh.concat(trAudit.missingEn))].slice(0, 12).join(', ');
      console.log('⚠ 技术要求覆盖缺口：缺中文 ' + trAudit.missingZh.length + ' 条、缺英文 ' + trAudit.missingEn.length + ' 条（如 ' + sampleIds + ' 等）');
      if (STRICT && atlas.id === 'mat'){
        console.log('✗ --strict：材料图鉴非 overview 的 ' + trStats.expected + ' 条必须全部有 zh+en 技术要求文件'); fail++;
      } else if (atlas.id === 'mat'){
        console.log('  覆盖检查在 --strict 下为硬闸；非严格模式 / 开发阶段先不判失败');
      }
    } else if (!trAudit.errors.length && trStats.zhValid === trStats.expected && trStats.enValid === trStats.expected){
      console.log('✓ 技术要求：非 overview 全部 ' + trStats.expected + ' 条 zh+en 覆盖齐全');
    }
    const legacyTechIds = legacyReqIds(terms);
    const trCoverageComplete = !trAudit.errors.length && !trAudit.missingZh.length && !trAudit.missingEn.length &&
      trStats.zhValid === trStats.expected && trStats.enValid === trStats.expected;
    if (legacyTechIds.length){
      const strictLegacy = STRICT && atlas.id === 'mat' && trCoverageComplete;
      console.log((strictLegacy ? '✗' : '⚠') + ' 旧版「工程图技术要求（参考）」仍残留 ' + legacyTechIds.length + ' 张（如 ' + legacyTechIds.slice(0, 8).join(', ') + '）；有新 techReq 的词条详情页已隐藏旧节' +
        (strictLegacy ? '；覆盖已齐全，--strict 下报错，请内容线删除旧节' : '（覆盖齐全后 --strict 会把旧节残留判为失败）'));
      if (strictLegacy) fail++;
    } else if (atlas.id === 'mat'){
      console.log('✓ 旧版「工程图技术要求（参考）」：0 残留');
    }
  }
}

/* ①-c2 汇总新鲜度（2026-11-14 立）：三处源日志的每一条都必须出现在产品总日志里，
   否则说明「谁写了、项目经理忘了汇总」——这是日志分层的唯一失效点，必须机器兜住。 */
if (atlas === registry.atlases[0]){
  try {
    const miss = staleSources(mergeEntries(collectSources()), parseBlocks(fs.readFileSync(COLLECTION_LOG, 'utf8')));
    if (miss.length){
      console.log('✗ 总日志落后 ' + miss.length + ' 条：' + miss.slice(0, 4).join('、') + (miss.length > 4 ? ' 等' : '') + '（跑 node engineering/汇总日志.mjs）');
      fail++;
    } else {
      console.log('✓ 总日志：与三处源日志一致');
    }
  } catch (e){ console.log('✗ 总日志检查失败：' + e.message); fail++; }
}

/* ①-d 更新日志（2026-09-27 起权威源 = content/图鉴/<图鉴id>/更新日志.md，与拼合同用 parseChangelogMd 解析）——
   字段与日期格式检查 + terms 引用的词条 id 必须存在于中文表（防悬空）。
   引擎 #debug 另查一遍（两道闸同源契约） */
let changelog = null, clLoaded = false;
try {
  const clFile = fs.existsSync(COLLECTION_LOG) ? COLLECTION_LOG : path.join(CONTENT_DIR, '更新日志.md');
  if (fs.existsSync(clFile)){
    changelog = parseChangelogMd(fs.readFileSync(clFile, 'utf8'));
    clLoaded = true;
  }
} catch (e){ console.log('✗ 更新日志解析失败：' + e.message); fail++; }

if (terms && clLoaded && Array.isArray(changelog)){
  const zhIds = ALL_TERM_IDS;
  const bad = [];
  let clErr = 0;
  changelog.forEach((c, i) => {
    const tag = '第 ' + (i + 1) + ' 条';
    if (!c || !/^\d{4}-\d{2}-\d{2}$/.test(String((c || {}).date || ''))){ bad.push(tag + ' date'); clErr++; }
    if (!c || !c.title){ bad.push(tag + ' title'); clErr++; }
    if (c && c.kind && c.kind !== 'update' && c.kind !== 'terms'){ bad.push(tag + ' kind'); clErr++; }
    if (c && Array.isArray(c.terms)){
      for (const id of c.terms) if (!zhIds.has(id)){ bad.push(tag + ' ' + id); clErr++; }
    }
  });
  const clDates = changelog.map(c => String((c || {}).date || ''));
  const unsorted = clDates.some((d, i) => i > 0 && d && clDates[i - 1] && clDates[i - 1] < d);
  if (clErr){ console.log('✗ 更新日志：' + bad.join('、') + '（date/title 缺失、格式错或引用不存在词条）'); fail++; }
  else if (unsorted){ console.log('✗ 更新日志：未按日期倒序排列'); fail++; }
  else console.log('✓ 更新日志：' + changelog.length + ' 条，词条引用全部有效');
}

/* ①-e 更新日志英文（2026-09-29 起 = content/图鉴/<图鉴id>/更新日志-en.md，可选文件）——
   与中文按「日期 + 同日序号」逐条对齐；对不上中文 / 引用悬空 / 中文残留 = fail；
   缺条（中文有、英文无）= fail（中英同补是纪律；引擎侧仅回退中文、不报错） */
let changelogEn = null, clEnLoaded = false;
try {
  const clEnFile = fs.existsSync(COLLECTION_LOG_EN) ? COLLECTION_LOG_EN : path.join(CONTENT_DIR, '更新日志-en.md');
  if (fs.existsSync(clEnFile)){
    changelogEn = parseChangelogMd(fs.readFileSync(clEnFile, 'utf8'));
    clEnLoaded = true;
  }
} catch (e){ console.log('✗ 更新日志英文解析失败：' + e.message); fail++; }

if (terms && clEnLoaded && Array.isArray(changelogEn)){
  const enZhCount = {};
  (Array.isArray(changelog) ? changelog : []).forEach(c => { const d = String((c || {}).date || ''); enZhCount[d] = (enZhCount[d] || 0) + 1; });
  const enIds = ALL_TERM_IDS;
  const enCount = {}, badEn = [];
  let enErr = 0;
  const CJK = /[\u4e00-\u9fff]/;
  changelogEn.forEach((c, i) => {
    const tag = 'EN 第 ' + (i + 1) + ' 条';
    const d = String((c || {}).date || '');
    enCount[d] = (enCount[d] || 0) + 1;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)){ badEn.push(tag + ' date'); enErr++; }
    else if (!enZhCount[d] || enCount[d] > enZhCount[d]){ badEn.push(tag + ' 日期对不上中文：' + d + '（同日第 ' + enCount[d] + ' 条）'); enErr++; }
    if (!c || !c.title){ badEn.push(tag + ' title'); enErr++; }
    if (c && Array.isArray(c.terms)){ for (const id of c.terms) if (!enIds.has(id)){ badEn.push(tag + ' ' + id); enErr++; } }
    if (CJK.test(String((c || {}).title || '') + ' ' + ((c || {}).items || []).join(' '))){ badEn.push(tag + ' 含中文字符'); enErr++; }
  });
  let enMissing = 0;
  for (const d of Object.keys(enZhCount)) if ((enCount[d] || 0) < enZhCount[d]) enMissing++;
  if (enErr){ console.log('✗ 更新日志英文：' + badEn.slice(0, 6).join('、') + (badEn.length > 6 ? ' 等' : '') + '（对齐/引用/中文残留）'); fail++; }
  else if (enMissing){ console.log('✗ 更新日志英文：有 ' + enMissing + ' 组日期未对齐中文（缺条；中英需同补）'); fail++; }
  else console.log('✓ 更新日志英文：' + changelogEn.length + ' 条，与中文逐条对齐、无中文残留');
}

/* ①-f 词条清单闸门（2026-10-02 立，使用者提出「每开一个对话就重新选题、容易失控」）——
   `content/图鉴/<图鉴id>/词条清单.md` 是内容线的**唯一选题依据**：清单里有的才写，清单外的先加行再写。
   本闸门把这条纪律变成结构，而不是靠自觉：
     · 知识库里的卡片必须在清单里找得到（否则说明有人绕开清单自己加卡）
     · 清单标「已上线」的必须有对应卡片（否则是清单漂移：删了卡没改清单）
     · 编号与中文名必须两边一致（不一致就一定有一边是错的，报错信息直接点名改哪边）
     清单里状态为「待写」的行不参与前两条检查（还没写，本来就没有卡片）。 */
if (terms){
  const clFile = path.join(CONTENT_DIR, '词条清单.md');
  /* 报错文案里的路径跟着图鉴走（2026-11-07 起清单在各部内容根下，顶层那份早已搬走） */
  const clLabel = 'content/图鉴/' + atlas.id + '/词条清单.md';
  let clRows = null;
  try {
    const raw = fs.readFileSync(clFile, 'utf8');
    clRows = raw.split('\n')
      .filter(l => /^\|\s*\d{3,}\s*\|/.test(l))
      .map(l => { const c = l.split('|').map(s => s.trim()); return { num: c[1], id: c[2], name: c[3], topic: c[4], scope: c[5], state: c[6], code: c[7] }; })
      .filter(r => r.id && r.id !== 'id');
  } catch (e){ /* 文件缺失由下面的分支报 */ }

  if (!clRows){
    console.log('✗ 词条清单：' + clLabel + ' 不存在或无法解析（内容线的唯一选题依据不能缺）'); fail++;
  } else {
    const clById = new Map(clRows.map(r => [r.id, r]));
    const topicCodeByName = new Map(config.TOPICS.map(t => [t.name, t.code]));
    const idOfRow = r => String(atlas.code) + '-' + (topicCodeByName.get(r.topic) || '??') + '-' + r.num;
    const bad = [];
    const dupId = clRows.map(r => r.id).filter((v, i, a) => a.indexOf(v) !== i);
    if (dupId.length) bad.push('清单里 id 重复：' + [...new Set(dupId)].join('、'));
    /* 卡片 ID 全局唯一：待写行与已上线行共用一张表，撞号就是「预留作废」 */
    const dupCode = clRows.map(r => r.code).filter((v, i, a) => v && a.indexOf(v) !== i);
    if (dupCode.length) bad.push('清单里卡片 ID 重复：' + [...new Set(dupCode)].join('、'));
    for (const r of clRows){
      if (!r.code) bad.push('清单缺卡片 ID ' + r.num + ' ' + r.id + '（应为 ' + idOfRow(r) + '）');
      else if (r.code !== idOfRow(r)) bad.push('卡片 ID 不一致 ' + r.id + '：清单 ' + r.code + ' / 应为 ' + idOfRow(r));
    }
    for (const t of terms){
      const r = clById.get(t.id);
      if (!r){ bad.push('卡片不在清单里：' + t.id + '（要新增词条先往 ' + clLabel + ' 加行）'); continue; }
      if (String(r.num) !== String(t.__seq).padStart(NUM.digits, '0')) bad.push('编号不一致 ' + t.id + '：清单 ' + r.num + ' / 卡片 ' + t.__seq);
      if (r.name !== t.name) bad.push('中文名不一致 ' + t.id + '：清单「' + r.name + '」/ 卡片「' + t.name + '」');
    }
    const termIds = new Set(terms.map(t => t.id));
    for (const r of clRows){
      if (r.state === '已上线' && !termIds.has(r.id)) bad.push('清单标已上线但没有卡片：' + r.num + ' ' + r.id + '（清单漂移，或卡片被删）');
    }
    const pending = clRows.filter(r => r.state !== '已上线').length;
    if (bad.length){
      console.log('✗ 词条清单：' + bad.slice(0, 5).join('；') + (bad.length > 5 ? ' 等 ' + bad.length + ' 处' : '')); fail++;
    } else {
      console.log('✓ 词条清单：' + clRows.length + ' 行（已上线 ' + (clRows.length - pending) + ' / 待写 ' + pending + '），与知识库编号、名称、状态一致');
    }
  }
}

/* 语法检查 = 进程内 vm.Script 编译，语义与 node --check 等价（同样只编译不执行）。
   2026-09-25 起 spawnSync 子进程在部分本机环境被拦（EBUSY，且非瞬时锁、重试无效），故不再依赖子进程 */
function checkSyntax(code, filename, okMsg){
  try { new vm.Script(code, { filename }); console.log(okMsg); }
  catch (e){ console.log('✗ 语法：' + filename + '\n' + (e.stack || e.message)); fail++; }
}

if (terms){
  let ser = serializeTerms(terms);
  if (termsEn.length) ser += '\n' + serializeTerms(termsEn, 'KB_TERMS_EN');
  checkSyntax(ser, 'KB_TERMS(序列化数据区)', '✓ 语法：序列化数据区文本' + (termsEn.length ? '（含 KB_TERMS_EN）' : ''));
}

/* ② 产物存在 + 内联 JS 语法（取最后一个 <script> 块，规避顶部防闪脚本） */
if (!fs.existsSync(OUT)){ console.log('✗ 产物不存在：' + OUT + '（先跑 engineering/拼合.mjs）'); process.exit(1); }
const html = fs.readFileSync(OUT, 'utf8');
const si = html.lastIndexOf('<script>');
const ei = html.indexOf('</' + 'script>', si);
const engine = html.slice(si + 8, ei);
checkSyntax(engine, '站点文件内联 JS', '✓ 语法：站点文件内联 JS（' + engine.length + ' 字符）');
/* 装配产物只声明 ATLAS_LIBRARY；不可再截取不存在的 var KB_TERMS 数据段。
   仅解析序列化器的一行 JSON，不执行浏览器引擎，也不把其他图鉴并进当前词条表。 */
try {
  const declarations = [...engine.matchAll(/^\s*var\s+ATLAS_LIBRARY\s*=/gm)];
  const match = engine.match(/^\s*var\s+ATLAS_LIBRARY\s*=\s*(\{[^\r\n]*\});[ \t]*$/m);
  if (declarations.length !== 1 || !match) throw new Error('产物必须含唯一 var ATLAS_LIBRARY JSON 声明');
  const library = JSON.parse(match[1]);
  if (!Array.isArray(library.atlases) || library.collectionId !== registry.collectionId || library.defaultAtlas !== registry.defaultAtlas) {
    throw new Error('产物图鉴清单与注册表不一致');
  }
  const ids = library.atlases.map(a => a.id);
  if (!deepEqual(ids, registry.atlases.map(a => a.id))) throw new Error('产物图鉴 id 或顺序不匹配');
  const data = library.atlases.find(a => a.id === atlas.id);
  const plain = t => { const o = { ...t }; delete o.__seq; delete o.__file; return o; };
  /* B5（2026-12-03）：产物数据区 v2 = 轻清单 + 数据岛 + 偏移索引（schemaVersion 2）；v1 = 完整卡片字面量（母版示例 / 回滚产物）。
     v2 的校验不走序列化器，直接按产物里的 KB_INDEX 从岛文本切片 → JSON.parse → 与内容源逐卡 deepEqual；
     清单项另与内容源的轻清单比对；日志在合集顶层一份（各部不一致时留在各部）。本项是浏览器 #debug 之外的独立兑底。 */
  const v2 = library.schemaVersion === 2;
  const kbTermsSrc = (terms || []).map(plain), kbTermsEnSrc = termsEn.map(plain);
  if (!v2){
    const expected = { ...config, KB_TERMS: kbTermsSrc, KB_TERMS_EN: kbTermsEnSrc.length ? kbTermsEnSrc : null,
      CHANGELOG: changelog, CHANGELOG_EN: changelogEn, color: atlas.color, mark: atlas.mark };
    for (const key of Object.keys(expected)) {
      if (!deepEqual(data[key], expected[key])) throw new Error(atlas.id + ' 产物字段与本部内容源不一致：' + key);
    }
    console.log('数据装配（v1 完整卡片）：' + atlas.id + ' 配置、词条与日志均与本部源一致');
  } else {
    for (const key of Object.keys(config)){
      if (!deepEqual(data[key], config[key])) throw new Error(atlas.id + ' 产物配置与本部源不一致：' + key);
    }
    if (data.color !== atlas.color || data.mark !== atlas.mark) throw new Error(atlas.id + ' 产物身份色 / 图标与本部登记不一致');
    const open = '<script type="text/plain" id="atlasSrc">';
    /* 定位数据岛：开标签后必须紧跟卡片 JSON 的「{」（或空岛的「</」）——母版注释里也可能提到这个标签，不能只 indexOf 一次 */
    let ia = -1;
    for (let from = html.indexOf(open); from >= 0; from = html.indexOf(open, from + open.length)){
      const next = html.slice(from + open.length, from + open.length + 2);
      if (html.charAt(from + open.length) === '{' || next === '</'){ ia = from; break; }
    }
    const ib = ia >= 0 ? html.indexOf('</' + 'script>', ia) : -1;
    if (ia < 0 || ib < 0) throw new Error('产物为 schemaVersion 2，但缺少数据岛 #atlasSrc');
    const island = html.slice(ia + open.length, ib);
    if (/<\/script/i.test(island)) throw new Error('数据岛内出现 </script（注入转义失效）');
    const materialized = (index, label) => {
      if (!Array.isArray(index)) throw new Error(atlas.id + ' 产物缺少偏移索引 ' + label);
      return index.map(entry => {
        if (!entry || !Number.isInteger(entry.off) || !Number.isInteger(entry.len)) throw new Error(atlas.id + ' 偏移索引项缺 off/len：' + JSON.stringify(entry));
        const card = JSON.parse(island.substr(entry.off, entry.len));
        if (card.id !== entry.id) throw new Error(atlas.id + ' 偏移索引 ' + label + ' 的 id 与切出的卡片不一致：' + entry.id);
        return card;
      });
    };
    const manifestZh = kbTermsSrc.map(manifestOf), manifestEn = kbTermsEnSrc.map(manifestOf);
    if (!deepEqual(data.KB_TERMS, manifestZh)) throw new Error(atlas.id + ' 产物轻清单 KB_TERMS 与本部内容源不一致');
    if (!deepEqual(data.KB_TERMS_EN, manifestEn.length ? manifestEn : null)) throw new Error(atlas.id + ' 产物轻清单 KB_TERMS_EN 与本部内容源不一致');
    const zhFull = materialized(data.KB_INDEX, 'KB_INDEX');
    const enFull = data.KB_INDEX_EN ? materialized(data.KB_INDEX_EN, 'KB_INDEX_EN') : [];
    if (zhFull.length !== kbTermsSrc.length || !deepEqual(zhFull, kbTermsSrc)) throw new Error(atlas.id + ' 数据岛切片 materialize 后与中文内容源不逐卡一致');
    if (enFull.length !== kbTermsEnSrc.length || (kbTermsEnSrc.length && !deepEqual(enFull, kbTermsEnSrc))) throw new Error(atlas.id + ' 数据岛切片 materialize 后与英文内容源不逐卡一致');
    if (!kbTermsEnSrc.length && data.KB_INDEX_EN) throw new Error(atlas.id + ' 无英文分册却带了 KB_INDEX_EN');
    const logZh = library.CHANGELOG !== undefined ? library.CHANGELOG : data.CHANGELOG;
    const logEn = library.CHANGELOG !== undefined ? library.CHANGELOG_EN : data.CHANGELOG_EN;
    if (!deepEqual(logZh, changelog) || !deepEqual(logEn, changelogEn)) throw new Error(atlas.id + ' 产物更新日志与总日志不一致');
    console.log('数据装配（v2 清单 + 数据岛）：' + atlas.id + ' 配置、轻清单 ' + manifestZh.length + '+' + manifestEn.length + '、数据岛 materialize ' + zhFull.length + '+' + enFull.length + ' 张逐卡一致、日志 ' + ((logZh || []).length) + ' 条一致');
  }
} catch (e){ console.log('数据装配失败：' + e.message); fail++; }

/* ②-b 资产完整性闸门（2026-09-27，因 MEMORY §31-3/§31-4 两坑立）：
   内嵌占位符若未被替换（如 __MANROPE_B64__），vm 语法编译不报错、#debug 也不查，会带着占位符「全绿」上线；
   IDE 旧缓冲回写还可能让磁盘悄悄回退。故对产物做两项硬检查：
   ① 占位符残留必须为 0（通用大写双下划线模式）；② 内嵌字体 payload 必须是真实 base64（非空、够长、字符集合法） */
{
  const placeholders = html.match(/__[A-Z][A-Z0-9_]{2,}__/g) || [];
  if (placeholders.length){
    console.log('✗ 资产完整性：产物残留未替换占位符 → ' + [...new Set(placeholders)].join(', ') + '（注入步骤未完成或被旧缓冲回写——重跑注入，并核对磁盘母版后再拼合）');
    fail++;
  } else console.log('✓ 资产完整性：无占位符残留');
  const badFont = [];
  const re = /url\(data:font\/woff2;base64,([A-Za-z0-9+/=]*)\)/g;
  let m2, fonts = 0;
  while ((m2 = re.exec(html))){
    fonts++;
    if (m2[1].length < 5000) badFont.push('第 ' + fonts + ' 个（仅 ' + m2[1].length + ' 字符）');
    else if (!/^[A-Za-z0-9+/=]+$/.test(m2[1])) badFont.push('第 ' + fonts + ' 个（含非法 base64 字符）');
  }
  if (!fonts){ console.log('✗ 资产完整性：未找到任何内嵌字体（@font-face payload 丢失或被回写）'); fail++; }
  else if (badFont.length){ console.log('✗ 资产完整性：内嵌字体 payload 异常 → ' + badFont.join('、')); fail++; }
  else console.log('✓ 资产完整性：' + fonts + ' 个内嵌字体 payload 均为真实 base64');
}

/* ②-c 拼音映射闸门（2026-09-28 工程线体检 M1 修复）：词条搜索字段（名称/英文名/别名）里出现的
   每个汉字都必须能在 PYI 映射表里查到，否则拼音首字母搜索会对该词条静默失效（不报错、肉眼也看不出）。
   修复路径：用 pypinyin 重新生成映射并补进母版 PYI（一次性工具，做法见 .workbuddy/memory/2026-09-27.md） */
{
  const mp = html.match(/var PYI = (\{[\s\S]*?\});/);
  if (!mp){ console.log('✗ 拼音映射：产物里找不到 PYI 表（母版结构变动？）'); fail++; }
  else {
    let pyi = null;
    try { pyi = JSON.parse(mp[1]); } catch (e){ console.log('✗ 拼音映射：PYI 解析失败 ' + e.message); fail++; }
    if (pyi){
      const miss = [];
      const scan = (t) => {
        const fields = { '名称': t.name, '英文名': t.nameEn, '别名': (t.aliases || []).join('、') };
        for (const k in fields){
          const v = String(fields[k] == null ? '' : fields[k]);
          for (const ch of v){
            if (/[\u4e00-\u9fff]/.test(ch) && !pyi[ch]) miss.push(t.id + '·' + k + '「' + ch + '」');
          }
        }
      };
      (terms || []).forEach(scan);
      (termsEn || []).forEach(scan);
      const uniq = [...new Set(miss)];
      if (uniq.length){
        console.log('✗ 拼音映射：搜索字段缺 ' + uniq.length + ' 个字的映射 → ' + uniq.slice(0, 20).join('、') + (uniq.length > 20 ? ' …' : '') + '（补进母版 PYI 后重拼合）');
        fail++;
      } else console.log('✓ 拼音映射：搜索字段的汉字全部有映射（中文 ' + (terms || []).length + ' 条 + 英文 ' + (termsEn || []).length + ' 条）');
    }
  }
}

/* ③ 无头 Chrome 跑 #debug，抓自检报告（中 / 英两种界面语言各跑一次）
   降级口径：仅当 Chrome 根本无法在本进程内启动（r.error 存在且无输出）时记为「需外部验证」并单独计数，
   不计入 fail、不判通过——验证责任显式移交，由外部命令的实际输出为准 */
let manual = 0;
function headlessDebug(hash, label){
  const url = outUrl(hash);
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=5000', '--dump-dom', url],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  if (r.error && dom.length === 0){
    console.log('⏸ ' + label + '：本进程无法启动 Chrome（' + r.error.code + '），此项需外部验证——');
    console.log('   chrome --headless=new --disable-gpu --virtual-time-budget=5000 --dump-dom "' + url + '"，报告须含「数据自检通过」「0 错误 · 0 警告」');
    manual++; return;
  }
  if (!dom.includes('data-jc-atlas="' + atlas.id + '"')) {
    console.log('图鉴运行时选择失败：' + atlas.id + '（#debug）'); fail++; return;
  }
  const m = dom.match(/id="debugReport">([\s\S]*?)<\/div>/);
  if (!m){ console.log('✗ ' + label + '：未抓到自检报告（Chrome 输出 ' + dom.length + ' 字符）'); fail++; return; }
  const ok = m[1].includes('数据自检通过');
  const zero = /0 错误 · 0 警告/.test(m[1]);
  if (ok && zero) console.log('✓ ' + label + '：0 错误 · 0 警告');
  else { console.log('✗ ' + label + ' 报告：' + m[1].replace(/<[^>]+>/g, ' ').slice(0, 300)); fail++; }
}
if (!skipped('③')){ headlessDebug('#debug', '#debug'); headlessDebug('#debug&lang=en', '#debug&lang=en'); }
else { console.log('⏸ #debug / #debug&lang=en：JC_SKIP 指定跳过（分小批跑）'); manual += 2; }

/* ③-b 搜索语料回归（2026-09-28 工程线体检 D1 修复配套）：界面语言只影响渲染、不影响可检索性——
   英文界面的语料是「英文 + 中文原文」的超集，同一中文关键词与拼音的命中数不得少于中文界面（且中文侧 >0）。
   渲染区只取 #topicView 到 #termView 之间，避免命中页面源码（同 MEMORY §32-8 教训） */
function headlessCardCount(hash){
  const url = outUrl(hash);
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=5000', '--dump-dom', url],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  if (r.error && dom.length === 0) return null;
  if (r.status !== 0 || !dom.includes('data-jc-atlas="' + atlas.id + '"')) return -1;
  const expectedLang = hash.includes('lang=en') ? 'en' : 'zh-CN';
  if (!new RegExp('<html[^>]*\\blang="' + expectedLang + '"').test(dom)) return -1;
  const s = dom.indexOf('id="topicView"');
  const e = dom.indexOf('id="termView"');
  const slice = s >= 0 ? dom.slice(s, e > s ? e : dom.length) : '';
  return (slice.match(/data-card=/g) || []).length;
}
if (terms){
  if (skipped('③-b')){
    console.log('搜索语料：JC_SKIP 指定跳过（分小批跑）'); manual += 2;
  } else {
  const topicOf = t => t.topic || config.CATEGORIES.find(c => c.id === t.cat)?.topic || config.DEFAULT_TOPIC;
  const first = terms.find(t => t.name && topicOf(t));
  const aliasTerm = terms.find(t => (t.aliases || []).some(a => String(a).trim()) || t.nameEn) || first;
  /* 搜索探针：优先读该图鉴 SITE_META.searchProbe（[[查询词, 主题代号], …]）——
     这样脚本里不再出现任何项目的专有词，探针值归各图鉴自己的配置。 */
  const probeCfg = (config.SITE_META && config.SITE_META.searchProbe) || null;
  const probes = Array.isArray(probeCfg) && probeCfg.length === 2
    ? probeCfg.map(p => ({ query: p[0], topic: p[1] }))
    : first ? [
      { query: first.name, topic: topicOf(first) },
      { query: (aliasTerm.aliases || []).find(a => String(a).trim()) || aliasTerm.nameEn || aliasTerm.name, topic: topicOf(aliasTerm) }
    ] : [];
  if (probes.length !== 2){ console.log('搜索回归失败：本图鉴缺少可构造命中的名称/别名'); fail++; }
  for (const { query: probe, topic } of probes){
    const route = '#topic=' + encodeURIComponent(topic) + '&q=' + encodeURIComponent(probe);
    const zhN = headlessCardCount(route);
    const enN = headlessCardCount(route + '&lang=en');
    if (zhN === null || enN === null){
      console.log('⏸ 搜索语料（' + probe + '）：本进程无法启动 Chrome，此项需外部验证');
      manual++; continue;
    }
    /* 英文语料是超集 ⇒ 命中数只应 ≥ 中文界面；等号是常态，多命中（英文文案含中文词）不算缺陷 */
    if (zhN > 0 && enN >= zhN) console.log('✓ 搜索语料（' + probe + '）：中文界面 ' + zhN + ' 卡 ≤ 英文界面 ' + enN + ' 卡');
    else { console.log('✗ 搜索语料（' + probe + '）：中文界面 ' + zhN + ' 卡 / 英文界面 ' + enN + ' 卡（英文应 ≥ 中文且中文 > 0）'); fail++; }
  }
  }
}

/* ③-c 行为断言（2026-10-08 续 11 新增）：自测页的「已会 N / N」进度数字必须随判定推进。
   为什么需要它：本文件其余项查解析 / 语法 / 拼音 / 清单，#debug 查数据，体检.mjs 查排版 ——
   **没有一条断言"行为"**。2026-10-08 修掉的那个「进度数字恒为 0」缺陷正是这样同时骗过三道闸门的：
   #debug 报 0 错误 0 警告、校验全部通过、体检中英各 64/64，而页面上圆点已是绿·蓝·灰、数字还是 0 / N。
   做法：把产物复制一份注入探针（点一次卡片翻面 → 判「会了」→ 读 #fCount），用 --dump-dom 取回结果。
   判据：**第一次判定后，已会数必须等于 1**（分母随卡数变化，故只断言分子与"分母 ≥ 1"）。 */
function headlessPracticeProgress(){
  const probe = '<script>(function(){' +
    'function step(){' +
    'var current=window.KBAtlas&&window.KBAtlas.current();' +
    'if((typeof current==="string"?current:current&&current.id)!==' + JSON.stringify(atlas.id) + '){document.title="PRACTICE_PROBE:wrong-atlas";return;}' +
    'var card=document.getElementById("fCard");' +
    'if(!card){document.title="PRACTICE_PROBE:no-card";return;}' +
    'card.click();' +
    'var yes=document.getElementById("fYes");' +
    'if(!yes){document.title="PRACTICE_PROBE:no-yes";return;}' +
    'yes.click();' +
    'var c=document.getElementById("fCount");' +
    'document.title="PRACTICE_PROBE:"+(c?c.textContent.trim():"(no-fCount)");}' +
    'if(document.readyState==="complete")setTimeout(step,400);' +
    'else window.addEventListener("load",function(){setTimeout(step,400);});' +
    '})();<\/script>';
  let html;
  try { html = fs.readFileSync(OUT, 'utf8'); } catch (e){ return '(读不到产物)'; }
  const tmp = path.join(getTempDir(), 'jc-practice-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=6000', '--dump-dom',
    pathToFileURL(tmp).href + atlasHash('#practice')], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>PRACTICE_PROBE:([^<]*)<\/title>/);
  return m ? m[1] : '(未抓到探针)';
}
{
  const got = skipped('③-c') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessPracticeProgress();
  if (got === null){
    console.log('⏸ 行为断言（自测进度数字）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (got.indexOf('SKIP:') === 0){
    console.log('⏸ 行为断言（自测进度数字）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else {
    const m = got.match(/已会\s*(\d+)\s*\/\s*(\d+)/);
    if (m && m[1] === '1' && Number(m[2]) >= 1) console.log('✓ 行为断言：判 1 张「会了」后进度数字 = ' + got);
    else { console.log('✗ 行为断言：判 1 张「会了」后进度数字应为「已会 1 / N（N≥1）」，实测「' + got + '」'); fail++; }
  }
}

/* ③-d 行为断言（2026-10-08 续 14 新增）：返回列表的 morph 起点必须可信。
   为什么需要它：动画也是"行为"，和进度数字一样不会出现在解析 / 语法 / #debug / 排版体检任何一道闸门里
   （理由同 ③-c）。2026-10-08 使用者报障：「详情页往下滑之后点返回，卡片从屏幕外很高的地方弹回原位」——
   根因是 morph 的起点就是 #detail-hero **当时那一帧**的视口方框，详情页一滚它就被顶到视口上方：
     下滚 0px → 起点 y=231、终点 y=294，位移 63px（设计值）
     下滚 600px → 起点 y=−369，位移 663px
     下滚 1800px → 起点 y=−1569，位移 1863px，450ms 内播完（实测 1280×800 / Chrome 154）
   修法：hero 顶边已被滚出视口时**不挂 morph 名**，退化为页面级淡入（引擎里既有的退化路径）。
   判据（只看 startViewTransition 被调用那一刻谁挂着 view-transition-name="morph"，
   **不依赖动画时序**——无头 + 虚拟时间下 VT 回调本就不保证触发，见引擎里的 250ms 兜底注释）：
     A 列表 → 详情（点卡片）    ：必须是被点的那张卡片挂着 morph（打开动画不许被误伤）
     B 详情 → 列表（详情未滚）  ：必须是 #detail-hero 挂着 morph
     C 详情 → 列表（详情滚到底）：必须没有任何元素挂 morph，且滚动与落点跟点开前一致
   跑**母版**而不是产物：引擎逐字节随拼合进产物（拼合按 MARK_ENG 切），而母版自带长示例数据、
   能稳定构造「滚到底」；净室起步只写一张短示例卡，构造不出来（那种情况报 ⏸ 而不是假绿）。 */
function headlessMorphGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var rec = { named: '(未调用)' };
  var orig = document.startViewTransition;
  try {
    Object.defineProperty(document, 'startViewTransition', { configurable: true, writable: true, value: function(){
      var hit = 'none';
      var all = document.querySelectorAll('[data-card], #detail-hero');
      for (var i = 0; i < all.length; i++){
        var st = all[i].style;
        if (st && st.viewTransitionName === 'morph'){
          hit = all[i].id ? ('#' + all[i].id) : ('card:' + all[i].getAttribute('data-card'));
          break;
        }
      }
      rec.named = hit;
      return orig.apply(document, arguments);
    }});
  } catch (e){}
  var res = {}, id = null;
  var heroTopC = 'null', listScrollYC = 'null', deepScrollYC = 'null', cardTopC = 'null',
      cardTopAfter = 'null', scrollYAfter = 'null';
  function reset(){ rec = { named: '(未调用)' }; }
  function topOf(sel){ var n = document.querySelector(sel); if (!n) return 'null'; return Math.round(n.getBoundingClientRect().top); }
  function report(){
    document.title = 'MORPH_PROBE:A=' + res.A + '|B=' + res.B + '|C=' + res.C +
      '|heroTopC=' + heroTopC + '|listScrollYC=' + listScrollYC + '|deepScrollYC=' + deepScrollYC +
      '|cardTopC=' + cardTopC + '|cardTopAfter=' + cardTopAfter + '|scrollYAfter=' + scrollYAfter;
  }
  function stepA(){
    var card = document.querySelector('[data-card]');
    if (!card){ document.title = 'MORPH_PROBE:no-card'; return; }
    id = card.getAttribute('data-card');
    reset();
    card.querySelector('.card-link').click();
    setTimeout(function(){ res.A = rec.named; stepB(); }, 500);
  }
  function stepB(){
    var back = document.querySelector('[data-back]');
    if (!back){ res.B = 'no-back'; res.C = 'no-back'; return report(); }
    reset();
    back.click();
    setTimeout(function(){ res.B = rec.named; stepC(); }, 500);
  }
  function stepC(){
    var card = document.querySelector('[data-card="' + id + '"]');
    if (!card){ res.C = 'no-target-card'; return report(); }
    listScrollYC = Math.round(window.scrollY);
    cardTopC = topOf('[data-card="' + id + '"]');
    reset();
    card.querySelector('.card-link').click();
    setTimeout(function(){
      var se = document.scrollingElement || document.documentElement;
      se.scrollTop = se.scrollHeight;                     /* 滚到底 = 使用者报障的那种阅读位置 */
      heroTopC = topOf('#detail-hero');
      deepScrollYC = Math.round(window.scrollY);
      var back = document.querySelector('[data-back]');
      if (!back){ res.C = 'no-back-2'; return report(); }
      reset();
      back.click();
      setTimeout(function(){
        res.C = rec.named;
        var se2 = document.scrollingElement || document.documentElement;
        scrollYAfter = Math.round(se2.scrollTop);
        cardTopAfter = topOf('[data-card="' + id + '"]');
        report();
      }, 600);
    }, 500);
  }
  function start(){ setTimeout(stepA, 400); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-morph-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>MORPH_PROBE:([^<]*)<\/title>/);
  return m ? m[1] : 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
}
{
  const got = skipped('③-d') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessMorphGate();
  if (got === null){
    console.log('⏸ 行为断言（返回列表 morph）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (got.indexOf('SKIP:') === 0){
    console.log('⏸ 行为断言（返回列表 morph）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else {
    const g = {};
    got.replace(/([A-Za-z]+)=([^|]*)/g, (m, k, v) => { g[k] = v; return m; });
    const notCalled = ['A', 'B', 'C'].filter(k => g[k] === '(未调用)');
    const broken = ['no-card', 'no-back', 'no-back-2', 'no-target-card'];
    if (notCalled.length === 3){
      console.log('⏸ 行为断言（返回列表 morph）：本环境未跑起 View Transitions（不支持 / 开了「减少动态效果」），此项需外部验证');
      manual++;
    } else if (broken.indexOf(g.A) >= 0 || broken.indexOf(g.B) >= 0 || broken.indexOf(g.C) >= 0){
      console.log('✗ 行为断言（返回列表 morph）：探针场景没构造起来 → ' + got); fail++;
    } else if (notCalled.length){
      console.log('✗ 行为断言（返回列表 morph）：A/B/C 三段里有的播了过渡、有的没播 → ' + got); fail++;
    } else if (g.A.indexOf('card:') !== 0){
      console.log('✗ 行为断言（返回列表 morph）：列表→详情应让被点的卡片挂 morph，实测 A=' + g.A); fail++;
    } else if (g.B !== '#detail-hero'){
      console.log('✗ 行为断言（返回列表 morph）：详情未滚时返回应让 #detail-hero 挂 morph，实测 B=' + g.B); fail++;
    } else if (g.C !== 'none'){
      console.log('✗ 行为断言（返回列表 morph）：详情滚到底后返回不应再挂 morph（否则卡片会从视口外飞回原位），实测 C=' + g.C + '（hero 在视口 y=' + g.heroTopC + '）'); fail++;
    } else if (!(Number(g.heroTopC) < 0)){
      console.log('⏸ 行为断言（返回列表 morph）：无头视口下母版示例详情页滚不动（hero 仍在 y=' + g.heroTopC + '），深滚场景构造不出来，此项需外部验证');
      manual++;
    } else if (!(Math.abs(Number(g.cardTopC) - Number(g.cardTopAfter)) <= 2) || g.scrollYAfter !== g.listScrollYC){
      console.log('✗ 行为断言（返回列表 morph）：滚动 / 落点没恢复——点开前卡片 y=' + g.cardTopC + ' scrollY=' + g.listScrollYC +
        '，返回后卡片 y=' + g.cardTopAfter + ' scrollY=' + g.scrollYAfter); fail++;
    } else {
      console.log('✓ 行为断言（返回列表 morph）：打开卡片 A=' + g.A + '；未滚返回 B=' + g.B + '；滚到底返回 C=' + g.C +
        '（hero 被顶到 y=' + g.heroTopC + '，落点 ' + g.cardTopC + '→' + g.cardTopAfter + '，scrollY ' + g.listScrollYC + '→' + g.scrollYAfter + '）');
    }
  }
}

/* ③-e / ③-f 行为断言（2026-10-08 续 15 新增）：导航时把「临时状态」清干净。
   来历：同类缺陷普查（`notes/20261008_同类缺陷普查.md`）沿「跨时刻取几何 / 跨视图取状态」查出的两条 ——
     E 页面级状态残留：parseHash 对 `#term=…` 是**提前 return** 的，而 `state.changelog / practice / compare`
       的重置写在 return **之后** → 从更新日志点进词条时 changelog 残留为 true：① body 被挂 is-changelog
       （侧栏消失、主区居中：同一个详情页两套 chrome）② hashOf 里 changelog 的优先级高于 term，
       在该详情页切语言（updateHash）会落到 `#changelog&lang=en`，**正在读的词条被带走**。
     F 放大态残留：放大示意图是「全屏模态 + body{overflow:hidden}」，而 closeZoom() 只挂在 Esc / × / 点遮罩
       上 → 放大态按浏览器后退，模态不关、滚动锁不解、**用户滚轮滚不动**。
   判据（只看导航之后的 DOM / URL，不看动画时序）：
     E：`#changelog` → 点词条进详情 → body 不得含 `is-changelog` 且详情可见；再切语言 → hash 仍须 `#term=…`、详情仍在
     F：进详情 → 放大示意图 → `history.back()` → 遮罩必须已隐藏、`body.style.overflow` 必须已还原 */
function headlessNavStateGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var out = {};
  function snap(){ return {
    hash: location.hash,
    isChangelog: document.body.className.indexOf('is-changelog') >= 0,
    detailVisible: !document.getElementById('termView').hidden,
    listVisible: !document.getElementById('topicView').hidden,
    maskHidden: document.getElementById('zoomMask').hidden,
    overflow: document.body.style.overflow }; }
  function report(){ document.title = 'NAVSTATE_PROBE:' + JSON.stringify(out); }
  function step1(){                                       /* 更新日志 → 点词条 */
    location.hash = '#changelog';
    setTimeout(function(){
      var link = document.querySelector('#topicView .cl-term[href^="#term="]');
      if (!link){ out.E = 'no-cl-term'; return step3(); }
      link.click();
      setTimeout(function(){ var s = snap(); out.E_chrome = s.isChangelog; out.E_detail = s.detailVisible; step2(); }, 700);
    }, 700);
  }
  function step2(){                                       /* 在这个详情页切语言 */
    document.getElementById('langBtn').click();
    setTimeout(function(){
      var opt = document.querySelector('#langPop [data-langset="en"]');
      if (!opt){ out.E = 'no-lang-opt'; return step3(); }
      opt.click();
      setTimeout(function(){ var s = snap(); out.E_hash = s.hash; out.E_detail2 = s.detailVisible; step3(); }, 800);
    }, 150);
  }
  function step3(){                                       /* 放大示意图 → 浏览器后退 */
    location.hash = '#topic=t5';
    setTimeout(function(){
      var card = document.querySelector('#topicView [data-card] .card-link');
      if (!card){ out.F = 'no-card'; return report(); }
      card.click();
      setTimeout(function(){
        var z = document.querySelector('[data-zoom]');
        if (!z){ out.F = 'no-zoom'; return report(); }
        z.click();
        setTimeout(function(){
          out.F_open = !snap().maskHidden;
          history.back();
          setTimeout(function(){ var s = snap(); out.F_maskHidden = s.maskHidden; out.F_overflow = s.overflow; out.F_list = s.listVisible; report(); }, 900);
        }, 250);
      }, 800);
    }, 700);
  }
  function start(){ setTimeout(step1, 500); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-navstate-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=12000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>NAVSTATE_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-e/③-f') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessNavStateGate();
  if (got === null){
    console.log('⏸ 行为断言（导航清场）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（导航清场）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else if (got.E === 'no-cl-term' && got.F === 'no-zoom'){
    console.log('⏸ 行为断言（导航清场）：母版示例数据里构造不出场景（更新日志无收录词条链接 / 详情页无示意图），此项需外部验证');
    manual++;
  } else {
    /* E 页面级状态残留 */
    if (got.E){
      console.log('⏸ 行为断言（E 页面级状态残留）：场景构造失败（' + got.E + '），此项需外部验证'); manual++;
    } else if (got.E_chrome === true || got.E_detail !== true){
      console.log('✗ 行为断言（E 页面级状态残留）：从更新日志进详情后 body 不应含 is-changelog、详情必须可见 —— 实测 is-changelog=' +
        got.E_chrome + '、detailVisible=' + got.E_detail); fail++;
    } else if (!/^#term=/.test(String(got.E_hash)) || got.E_detail2 !== true){
      console.log('✗ 行为断言（E 页面级状态残留）：在该详情页切语言后仍应是 #term=… 且详情可见 —— 实测 hash=' +
        got.E_hash + '、detailVisible=' + got.E_detail2 + '（原先会被带到 #changelog）'); fail++;
    } else {
      console.log('✓ 行为断言（E 页面级状态残留）：从 #changelog 进详情的 chrome 正常（is-changelog=false），切语言后仍是 ' + got.E_hash + '、详情可见');
    }
    /* F 放大态跨导航残留 */
    if (got.F){
      console.log('⏸ 行为断言（F 放大态残留）：场景构造失败（' + got.F + '），此项需外部验证'); manual++;
    } else if (got.F_open !== true){
      console.log('✗ 行为断言（F 放大态残留）：探针没能把放大示意图打开（可能选择器变了）'); fail++;
    } else if (got.F_maskHidden !== true || got.F_overflow !== ''){
      console.log('✗ 行为断言（F 放大态残留）：放大态按浏览器后退后，遮罩应已隐藏、body 滚动锁应已还原 —— 实测遮罩隐藏=' +
        got.F_maskHidden + '、overflow=' + JSON.stringify(got.F_overflow) + '（用户会滚不动）'); fail++;
    } else {
      console.log('✓ 行为断言（F 放大态残留）：放大示意图后按浏览器后退 → 遮罩已收（maskHidden=true）、滚动锁已还原（overflow=""）');
    }
  }
}

/* ③-j 行为断言（2026-10-09 续 19 新增·F5）：导航时必须收起浮层。
   来历：同类缺陷普查的 F5 —— 语言浮层 / 主题色浮层 / 各视图的自绘下拉（.dd）只挂在
   「点外部」「Esc」「再点一次按钮」三条路上，任何 hash 导航（浏览器后退 / 点词条 / 点导航项）
   都不会收，浮层就跨视图留在屏上。修法与 closeZoom() 同一口径：paint() 里统一收场。
   判据（只看导航之后的 DOM）：
     A 打开语言浮层 → `history.back()`（真后退）→ `#langPop.hidden` 必须为 true、`#langSw` 不带 open
     B 打开主题色浮层 → 改 hash 导航      → `#colorPop.hidden` 必须为 true
     C 打开 .dd 下拉（自测视图的选主题）→ `history.back()` → `.dd.open` 数量必须为 0
   三个场景都必须**先真的打开了**（否则是假绿）。 */
function headlessOverlayGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var out = {};
  function report(){ document.title = 'OVERLAY_PROBE:' + JSON.stringify(out); }
  function snap(){ return { hash: location.hash,
    langHidden: document.getElementById('langPop').hidden,
    langOpenCls: document.getElementById('langSw').className.indexOf('open') >= 0,
    colorHidden: document.getElementById('colorPop').hidden,
    ddOpen: document.querySelectorAll('.dd.open').length }; }
  function start(){
    location.hash = '#topic=t2';
    setTimeout(function(){
      document.getElementById('langBtn').click();
      out.A_open = !document.getElementById('langPop').hidden;
      history.back();
      setTimeout(function(){ var s = snap(); out.A_hash = s.hash; out.A_langHidden = s.langHidden; out.A_langOpenCls = s.langOpenCls; step2(); }, 1000);
    }, 900);
  }
  function step2(){
    location.hash = '#topic=t1';
    setTimeout(function(){
      document.getElementById('colorBtn').click();
      out.B_open = !document.getElementById('colorPop').hidden;
      location.hash = '#topic=t3';
      setTimeout(function(){ out.B_colorHidden = snap().colorHidden; step3(); }, 1000);
    }, 900);
  }
  function step3(){
    location.hash = '#practice';
    setTimeout(function(){
      var dd = document.querySelector('#topicView .dd[data-dd="practiceTopic"]');
      if (!dd){ out.C_err = 'no-dd'; return report(); }
      var b = dd.querySelector('.dd-btn');
      if (b) b.click();
      out.C_open = document.querySelectorAll('.dd.open').length;   /* 必须立刻量：下一次重渲就会收掉 */
      history.back();
      setTimeout(function(){ out.C_afterBack = snap().ddOpen; report(); }, 1000);
    }, 1000);
  }
  if (document.readyState === 'complete') setTimeout(start, 600);
  else window.addEventListener('load', function(){ setTimeout(start, 600); });
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-overlay-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--window-size=1280,900', '--virtual-time-budget=12000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>OVERLAY_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-j') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessOverlayGate();
  if (got === null){
    console.log('⏸ 行为断言（导航收起浮层）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（导航收起浮层）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else {
    const bad = [];
    if (got.A_open !== true) bad.push('A 探针没能打开语言浮层（选择器变了？）');
    else if (got.A_langHidden !== true || got.A_langOpenCls === true) bad.push('A 语言浮层按浏览器后退后仍开着（hash=' + got.A_hash + '、hidden=' + got.A_langHidden + '、按钮带 open=' + got.A_langOpenCls + '）');
    if (got.B_open !== true) bad.push('B 探针没能打开主题色浮层');
    else if (got.B_colorHidden !== true) bad.push('B 主题色浮层在 hash 导航后仍开着');
    if (got.C_err) bad.push('C 探针场景构造失败（' + got.C_err + '）');
    else if (got.C_open !== 1) bad.push('C 探针没能打开 .dd 下拉（实测 open=' + got.C_open + '）');
    else if (got.C_afterBack !== 0) bad.push('C 自绘下拉在浏览器后退后仍开着（实测 open=' + got.C_afterBack + '）');
    if (bad.length){
      console.log('✗ 行为断言（导航收起浮层）：' + bad.join('；')); fail++;
    } else {
      console.log('✓ 行为断言（导航收起浮层）：语言浮层后退已收（hidden=true、按钮不带 open）；主题色浮层 hash 导航已收；自绘下拉后退已收（open 1 → 0）');
    }
  }
}

/* ③-k 行为断言（2026-10-09 续 19 新增·F6）：切语言保留的是「内容位置」而不只是 scrollY。
   来历：同类缺陷普查的 F6 —— 中英分册逐项 1:1 镜像但字宽不同，重排后同一节高度会变，
   只恢复 scrollY 会让「你正在读的那一节」在视口里挪位（实测 1280×800 挪 24px；窄屏最多 342px）。
   修法：切换前记「当前视图根里第一个 top ≥ 120 的子节点」的索引路径 ＋ 它当时的视口 top，
   重渲后按同一条路径找回来对齐；找不到退回 scrollY 口径。
   判据：把某个分节顶边停在视口 120px → 切英文 → **同一节的 top 偏移 ≤ 4px**（而不是断言 scrollY 不变）。 */
function headlessLangAnchorGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var out = {};
  function report(){ document.title = 'LANGANCHOR_PROBE:' + JSON.stringify(out); }
  function secs(){ return document.querySelectorAll('#topicView [data-catsec]'); }
  function start(){
    var chip = document.querySelector('#topicChips .topic-chip[aria-pressed="true"]') || document.querySelector('#topicChips .topic-chip');
    if (!chip){ out.err = 'no-chip'; return report(); }
    var topic = chip.getAttribute('data-topic');
    if (location.hash !== '#topic=' + topic){ location.hash = '#topic=' + topic; setTimeout(run, 1000); }
    else run();
    function run(){
      var s = secs();
      if (s.length < 2){ out.err = 'sections=' + s.length; return report(); }
      var se = document.scrollingElement, max = se.scrollHeight - innerHeight;
      var k = -1, need = -1;
      for (var i = s.length - 1; i >= 0; i--){
        var nd = window.scrollY + s[i].getBoundingClientRect().top - 120;
        if (nd >= 0 && nd <= max + 1){ k = i; need = nd; break; }
      }
      if (k < 0){ out.err = 'no-placeable-section'; return report(); }
      window.scrollTo(0, need);
      out.secIndex = k;
      out.beforeTop = Math.round(s[k].getBoundingClientRect().top * 100) / 100;
      out.beforeScrollY = Math.round(window.scrollY);
      document.getElementById('langBtn').click();
      setTimeout(function(){
        var opt = document.querySelector('#langPop [data-langset="en"]');
        if (!opt){ out.err = 'no-lang-opt'; return report(); }
        opt.click();
        setTimeout(function(){
          var s2 = secs();
          out.lang = document.documentElement.lang || '';
          out.hash = location.hash;
          out.afterScrollY = Math.round(window.scrollY);
          out.afterTop = s2[k] ? Math.round(s2[k].getBoundingClientRect().top * 100) / 100 : null;
          out.delta = (out.afterTop === null) ? null : Math.round((out.afterTop - out.beforeTop) * 100) / 100;
          report();
        }, 1000);
      }, 200);
    }
  }
  if (document.readyState === 'complete') setTimeout(start, 600);
  else window.addEventListener('load', function(){ setTimeout(start, 600); });
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-langanchor-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--window-size=1280,900', '--virtual-time-budget=12000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>LANGANCHOR_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-k') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessLangAnchorGate();
  if (got === null){
    console.log('⏸ 行为断言（切语言保留内容位置）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（切语言保留内容位置）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else if (got.err){
    console.log('⏸ 行为断言（切语言保留内容位置）：母版示例里构造不出场景（' + got.err + '），此项需外部验证');
    manual++;
  } else if (got.lang !== 'en'){
    console.log('✗ 行为断言（切语言保留内容位置）：探针没能真的切到英文（lang=' + got.lang + '、hash=' + got.hash + '）'); fail++;
  } else if (got.afterTop === null){
    console.log('✗ 行为断言（切语言保留内容位置）：切语言后找不到同一个分节（索引 ' + got.secIndex + '）'); fail++;
  } else if (Math.abs(got.delta) > 4){
    console.log('✗ 行为断言（切语言保留内容位置）：切语言后同一节在视口挪了 ' + got.delta + 'px（应 ≤ 4px）—— 实测 top ' +
      got.beforeTop + ' → ' + got.afterTop + '、scrollY ' + got.beforeScrollY + ' → ' + got.afterScrollY + '（只恢复 scrollY 就会这样）'); fail++;
  } else {
    console.log('✓ 行为断言（切语言保留内容位置）：第 ' + (got.secIndex + 1) + ' 节视口 top ' + got.beforeTop + ' → ' +
      got.afterTop + '（偏移 ' + got.delta + 'px ≤ 4px，scrollY ' + got.beforeScrollY + ' → ' + got.afterScrollY + '）');
  }
}

/* ③-l 行为断言（2026-10-09 续 19 新增·F7）：无障碍两项 —— 「跳到主内容」＋ 焦点环收成一套。
   来历：ACCEPTANCE §三「未列入必修」那条 —— ① 无 skip link ② 焦点环两套风格（实测 6 个顶栏控件
   在用浏览器默认环 `auto 1px rgb(16,16,16)`，与旁边的品牌色环并排就是两种风格）。
   判据：
     A `.skip-link` 存在、`href` 指向真实存在的容器、该容器 `tabindex="-1"`、默认隐藏（transform 有位移）
     B 聚焦后必须可见（transform 变 none）、且它确实是文档里**第一个**可聚焦元素
     C 每个「可见 · 有尺寸 · 可聚焦」的控件，聚焦后的计算环必须同源：`solid 2px` ＋ 品牌色
   ⚠️ 环境事实：`--virtual-time-budget` 下 CSS 过渡**不推进**（实测加了 .15s 过渡后计算值永远停在
      起始位置；`:focus` 命中、置 `transition:none` 立刻变 none 都验过）——所以 skip link 刻意不做过渡，
      这条断言才判得动。程序化 `.focus()` 在该环境下会命中 `:focus-visible`（实测），故可以直接量计算值。 */
function headlessA11yGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var out = { ringBad: [] };
  function report(){ document.title = 'A11Y_PROBE:' + JSON.stringify(out); }
  function hex2rgb(h){
    h = h.trim().replace('#','');
    if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    return 'rgb(' + parseInt(h.slice(0,2),16) + ', ' + parseInt(h.slice(2,4),16) + ', ' + parseInt(h.slice(4,6),16) + ')';
  }
  /* 2026-10-28：允许「焦点由外层容器承载」——有些输入框刻意不画自身焦点环，把焦点表达交给外面那层壳
     （参考站做法，使用者指定对齐）。判据不放松：本函数实测祖先容器在**聚焦态与失焦态**下的
     边框色 / 阴影 / 底色有没有变化；真有可见变化才通过，不是按选择器白名单放行。 */
  function stylesOf(node){
    var s = getComputedStyle(node);
    return s.borderTopColor + '|' + s.borderBottomColor + '|' + s.boxShadow + '|' + s.backgroundColor;
  }
  function hostRing(n){
    var chain = [], p = n.parentNode;
    while (p && p !== document.documentElement){ chain.push(p); p = p.parentNode; }
    if (!chain.length) return false;
    var before = [], k;
    for (k = 0; k < chain.length; k++) before.push(stylesOf(chain[k]));
    n.blur();
    var after = [];
    for (k = 0; k < chain.length; k++) after.push(stylesOf(chain[k]));
    n.focus();
    for (k = 0; k < before.length; k++){
      if (before[k] !== after[k]) return true;
    }
    return false;
  }
  function start(){
    /* 焦点态 / 失焦态要即时读值：先关掉过渡与动画，否则读到的是插值中间值 */
    var kill = document.createElement('style');
    kill.textContent = '*{transition:none!important;animation:none!important}';
    document.head.appendChild(kill);
    out.brandHex = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim();
    var brand = hex2rgb(out.brandHex);
    out.brandRgb = brand;
    var sl = document.querySelector('.skip-link');
    out.hasSkipLink = !!sl;
    if (sl){
      out.skipHref = sl.getAttribute('href');
      var t = document.querySelector(sl.getAttribute('href'));
      out.skipTargetExists = !!t;
      out.skipTargetTabindex = t ? (t.getAttribute('tabindex') || '') : '';
      out.skipFirstFocusable = document.querySelector('a[href],button,input,select,textarea,[tabindex]') === sl;
      out.skipHiddenBefore = getComputedStyle(sl).transform;
      sl.focus();
      out.skipFocused = document.activeElement === sl;
      var cs0 = getComputedStyle(sl);
      out.skipRing = cs0.outlineStyle + ' ' + cs0.outlineWidth + ' ' + cs0.outlineColor;
      out.skipVisibleAfterFocus = cs0.transform;
      sl.blur();
    }
    var all = document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]');
    var counted = 0;
    for (var i = 0; i < all.length; i++){
      var n = all[i];
      if (n.disabled || n.tabIndex < 0) continue;
      if (n.closest('[hidden]')) continue;
      var r = n.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      var disp = getComputedStyle(n);
      if (disp.display === 'none' || disp.visibility === 'hidden') continue;
      counted++;
      try { n.focus(); } catch (e){ continue; }
      var c = getComputedStyle(n);
      var ringOk = (c.outlineStyle === 'solid' && c.outlineColor === brand && c.outlineWidth === '2px');
      if (!ringOk) ringOk = hostRing(n);
      if (!ringOk){
        out.ringBad.push((n.id ? '#' + n.id : (n.className && typeof n.className === 'string' && n.className.trim() ? '.' + n.className.trim().split(/\\s+/)[0] : n.tagName.toLowerCase())) +
          ' → ' + c.outlineStyle + ' ' + c.outlineWidth + ' ' + c.outlineColor);
      }
      n.blur();
    }
    out.ringChecked = counted;
    report();
  }
  if (document.readyState === 'complete') setTimeout(start, 700);
  else window.addEventListener('load', function(){ setTimeout(start, 700); });
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-a11y-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--window-size=1280,900', '--virtual-time-budget=12000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>A11Y_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-l') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessA11yGate();
  if (got === null){
    console.log('⏸ 行为断言（无障碍：跳转链接与焦点环）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（无障碍：跳转链接与焦点环）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else {
    const bad = [];
    if (got.hasSkipLink !== true) bad.push('A 没有「跳到主内容」链接（.skip-link）');
    else {
      if (!/^#/.test(String(got.skipHref)) || got.skipTargetExists !== true) bad.push('A skip link 的 href（' + got.skipHref + '）没指向真实存在的容器');
      if (got.skipTargetTabindex !== '-1') bad.push('A 目标容器缺 tabindex="-1"（跳过去焦点落不下来）');
      if (got.skipFirstFocusable !== true) bad.push('A skip link 不是文档里第一个可聚焦元素（Tab 第一下到不了）');
      if (got.skipVisibleAfterFocus !== 'none') bad.push('A skip link 聚焦后仍不可见（transform=' + got.skipVisibleAfterFocus + '）');
    }
    if (got.ringChecked === 0) bad.push('C 一个可聚焦控件都没量到（探针选择器或页面结构变了）');
    else if (got.ringBad && got.ringBad.length) bad.push('C ' + got.ringBad.length + ' 个控件的焦点环不同源 → ' + got.ringBad.join('、'));
    if (bad.length){
      console.log('✗ 行为断言（无障碍：跳转链接与焦点环）：' + bad.join('；')); fail++;
    } else {
      console.log('✓ 行为断言（无障碍：跳转链接与焦点环）：skip link → ' + got.skipHref + '（目标 tabindex=' + got.skipTargetTabindex +
        '、第一个可聚焦、聚焦后可见）；' + got.ringChecked + ' 个可见可聚焦控件焦点环全部同源（solid 2px ' + got.brandRgb + '）');
    }
  }
}

/* ③-m 行为断言（2026-10-09 续 20 新增·F8）：`--strict` 把「退出码 0 ≠ 真检过」这个盲区补上。
   来历：本文件原先在起不了 Chrome 时把相关项记「⏸ 需外部验证」并 manual++，最终
   `process.exit(fail === 0 ? 0 : 1)` —— **退出码 0 不代表真的检过**，README/docs 只写了说明。
   修法：加 `--strict`（或 JC_STRICT=1）；默认行为不变（CI 在 ubuntu 上无 Chrome，必须继续绿），
   严格模式下 manual > 0 即退出码 **2**（区别于 fail 的 1）。
   判据：把 JC_CHROME 指到一个不存在的路径各跑一次本脚本 —— 默认退出 0、`--strict` 退出 2、
   且严格模式打印「严格模式：N 项未在本机验证」。这是**行为断言**：真跑一次子进程看退出码，
   不是 grep 源码。⚠️ 必须在产物已存在时跑（否则脚本在产物缺失处就 process.exit(1) 了）。
   ⚠️ 防自我递归见函数头注释：子进程必须带 `JC_GATE_CHILD` 记号，且 JC_SKIP 里强制含 ③-m。 */
function strictExitGate(){
  /* ⚠️ 防自我递归（20261010 评审补）：本闸门要 spawn 本脚本 —— 子进程若**再进 ③-m**，就会每层生 2 个、
     深度无上限（spawnSync 逐层等待 ⇒ 永不返回、进程与内存线性失控）。
     实测形态：`起步.mjs`（或 CI 的 smoke.yml）以继承环境跑 `校验.mjs`、不设 JC_SKIP 时命中这条路 ——
     20261010 22:34 那次「自己跑验证.ps1」正卡在「步骤 2：起步.mjs」且 `验证报告.txt` 未生成。
     双保险：① 子进程带 `JC_GATE_CHILD=1` 记号，一进来就直接降级为 ⏸；② 子进程的 JC_SKIP 里**强制含 ③-m**。 */
  if (process.env.JC_GATE_CHILD === '1') return 'SKIP:本进程是 ③-m 造出的子进程（防自我递归，不再嵌套）';
  if (!fs.existsSync(OUT)) return 'SKIP:产物不存在（本项要在拼合之后才跑得动）';
  const SELF = fileURLToPath(import.meta.url);
  const fake = path.join(getTempDir(), '__no_such_chrome__', 'chrome.exe');
  const env = Object.assign({}, process.env, { JC_CHROME: fake, JC_GATE_CHILD: '1', JC_STRICT: '0',
    JC_SKIP: SKIP_IDS.concat(['③-m']).join(',') });
  const base = [SELF, '--atlas=' + atlas.id];
  const r1 = spawnSync(process.execPath, base, { encoding: 'utf8', env, maxBuffer: 32 * 1024 * 1024 });
  const r2 = spawnSync(process.execPath, base.concat('--strict'), { encoding: 'utf8', env, maxBuffer: 32 * 1024 * 1024 });
  return {
    defCode: r1.status,
    strictCode: r2.status,
    strictSaid: /严格模式：\d+ 项未在本机验证/.test(r2.stdout || ''),
    defManual: (String(r1.stdout || '').match(/⏸/g) || []).length,
    strictManual: (String(r2.stdout || '').match(/⏸/g) || []).length
  };
}
{
  const got = skipped('③-m') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : strictExitGate();
  if (typeof got === 'string'){
    console.log('⏸ 行为断言（严格模式退出码）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else if (got.defManual === 0){
    console.log('⏸ 行为断言（严格模式退出码）：探针没能造出「无 Chrome」场景（默认跑一个 ⏸ 都没有），此项需外部验证');
    manual++;
  } else if (got.defCode !== 0){
    console.log('✗ 行为断言（严格模式退出码）：无 Chrome 时**默认**必须仍然退出 0（CI 在 ubuntu 上就是这条路），实测退出码 ' + got.defCode); fail++;
  } else if (got.strictCode !== 2){
    console.log('✗ 行为断言（严格模式退出码）：--strict 下 manual > 0 必须退出 2，实测退出码 ' + got.strictCode +
      '（' + got.strictManual + ' 项未验证）'); fail++;
  } else if (!got.strictSaid){
    console.log('✗ 行为断言（严格模式退出码）：--strict 应打印一行「严格模式：N 项未在本机验证」，实测没打印'); fail++;
  } else {
    console.log('✓ 行为断言（严格模式退出码）：JC_CHROME 指向不存在路径时 —— 默认退出 ' + got.defCode +
      '（' + got.defManual + ' 项 ⏸）、--strict 退出 ' + got.strictCode + '（' + got.strictManual + ' 项未在本机验证，已打印说明）');
  }
}

/* --dump-dom 取回的 <title> 是 HTML 转义过的：hash 里的 & 会变成 &amp;。
   解析前必须还原（顺序：先 &quot; 再 &amp; —— 反过来会把 &amp;quot; 误还原成引号）。
   踩过一次：③-g 的 C 段其实已经返回 #topic=t5&q=…，却被误判成 ✗。 */
function decodeProbeTitle(s){
  return s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
/* ③-g 行为断言（2026-10-08 续 16 新增）：「← 返回」必须回到**来源视图**。
   来历：同类缺陷普查的 F3 —— `data-back` 一律 `state.term=null; updateHash()`，目标由 hashOf() 按当前
   state **推导**，而不是把来源记下来。实测（母版、1280×800）：收藏视图 → 开卡片 → 返回落到 `#topic=t1`
   （收藏丢了）；更新日志 → 点词条 → 返回落到 `#topic=t2`；搜索结果 → 开卡片 → 返回保住 `q` 但主题被改写成
   词条所属主题（t5→t1）。而**浏览器后退键三条都对** —— 因为那个走的是历史，不是推导。
   （续 15 修掉 F2 的状态残留后，更新日志那条从"碰巧回对"变回"回列表"，把 F3 暴露得更清楚。）
   判据（只看返回之后的 hash）：
     A 收藏视图 → 开卡片 → 返回 ：hash 必须仍是 `#topic=fav`
     B 更新日志 → 点词条 → 返回 ：hash 必须仍是 `#changelog`
     C 搜索结果 → 开卡片 → 返回 ：hash 必须保持来源主题与搜索词（`#topic=t5&q=…`），不得被改写成词条所属主题 */
function headlessBackSourceGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var out = {};
  function report(){ document.title = 'BACKSRC_PROBE:' + JSON.stringify(out); }
  function stepA(){
    var star = document.querySelector('[data-fav]');
    if (star) star.click();
    setTimeout(function(){
      location.hash = '#topic=fav';
      setTimeout(function(){
        var card = document.querySelector('#topicView [data-card] .card-link');
        if (!card){ out.A = 'no-fav-card'; return stepB(); }
        tag = 'A'; next = stepB;
        card.click();
        setTimeout(function(){
          var b = document.querySelector('[data-back]'); if (!b){ out.A = 'no-back'; return next(); }
          b.click(); setTimeout(function(){ out.A = location.hash; stepB(); }, 700);
        }, 800);
      }, 700);
    }, 300);
  }
  function stepB(){
    location.hash = '#changelog';
    setTimeout(function(){
      var link = document.querySelector('#topicView .cl-term[href^="#term="]');
      if (!link){ out.B = 'no-cl-term'; return stepC(); }
      link.click();
      setTimeout(function(){
        var b = document.querySelector('[data-back]'); if (!b){ out.B = 'no-back'; return stepC(); }
        b.click(); setTimeout(function(){ out.B = location.hash; stepC(); }, 700);
      }, 800);
    }, 700);
  }
  function stepC(){
    var source = window.KBAtlas.href(window.KBAtlas.current());
    location.hash = source;
    setTimeout(function(){
      var h3 = document.querySelector('#topicView [data-card] h3');
      if (!h3){ out.C = 'no-card'; return report(); }
      var kw = h3.textContent.trim().slice(0, 2);
      location.hash = source + '&q=' + encodeURIComponent(kw);
      setTimeout(function(){
        var card = document.querySelector('#topicView [data-card] .card-link');
        if (!card){ out.C = 'no-card-2'; return report(); }
        out.C_from = location.hash;
        card.click();
        setTimeout(function(){
          var b = document.querySelector('[data-back]'); if (!b){ out.C = 'no-back'; return report(); }
          b.click(); setTimeout(function(){ out.C = location.hash; report(); }, 700);
        }, 800);
      }, 700);
    }, 700);
  }
  function start(){ setTimeout(stepA, 500); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-backsrc-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=16000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>BACKSRC_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-g') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessBackSourceGate();
  if (got === null){
    console.log('⏸ 行为断言（返回来源）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（返回来源）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else {
    const bad = [];
    if (String(got.A).indexOf('fav') < 0) bad.push('A 收藏视图 → 返回落到 ' + got.A + '（应含 fav）');
    if (String(got.B).split('&')[0] !== '#changelog') bad.push('B 更新日志 → 返回落到 ' + got.B + '（应回 #changelog）');
    if (!got.C_from || String(got.C) !== String(got.C_from) || !/[&]q=/.test(got.C)) bad.push('C 搜索 → 返回落到 ' + got.C + '（应完整保留来源 ' + got.C_from + '）');
    if (String(got.A).indexOf('no-') === 0 || String(got.B).indexOf('no-') === 0 || String(got.C).indexOf('no-') === 0){
      console.log('⏸ 行为断言（返回来源）：探针场景没构造起来（' + JSON.stringify(got) + '），此项需外部验证');
      manual++;
    } else if (bad.length){
      console.log('✗ 行为断言（返回来源）：「← 返回」应回到来源视图 —— ' + bad.join('；')); fail++;
    } else {
      console.log('✓ 行为断言（返回来源）：收藏 → ' + got.A + '；更新日志 → ' + got.B + '；搜索 → ' + got.C + '（三条都回来源）');
    }
  }
}

/* ③-h 行为断言（2026-10-08 续 17 新增）：跨词条切换（上一条/下一条）必须「先归零、再做过渡」。
   来历：2026-10-08 参考站（https://vibe-hub.org/）实测 —— 它在开过渡**之前**就
   `scrollTo({top:0, behavior:'instant'})`（时序：scrollTo → 4ms 后 startViewTransition），
   因此两种快照在垂直方向对齐：参考站的 detail-body 组在整段过渡里 y 恒为 149（**垂直位移 0px**），
   只有左右滑动。我们引擎原先是在过渡回调（= 快照之后）才 `window.scrollTo(0,0)`，
   旧快照留在阅读位置，组要额外补间"你滚过的距离"（实测滚 100/200/239px → 斜向位移 100/200/239px），
   而且 >240px 直接被老守卫 `vtSkip` 砍掉动画（使用者明确要求动画保留）。
   判据（只看 startViewTransition 被调用那一刻，不看动画时序）：
     滚动 600px 后点「下一条」→ 必须①**真的开了过渡**（没被 vtSkip 砍掉）
     ②调用那一刻 scrollY 已经是 0（先归零）③dir=next ④名字里含 detail-body（水平滑动的挂点） */
function headlessAcrossGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  var rec = { called: 0, scrollY: -1, dir: null, names: '' };
  function reset(){ rec = { called: 0, scrollY: -1, dir: null, names: '' }; }
  window.__reset = reset;
  var orig = document.startViewTransition;
  try {
    Object.defineProperty(document, 'startViewTransition', { configurable: true, writable: true, value: function(){
      rec.called++;
      rec.scrollY = Math.round(window.scrollY);
      rec.dir = document.documentElement.getAttribute('data-dir');
      var all = document.querySelectorAll('*'), hit = [];
      for (var i = 0; i < all.length; i++){ var v = all[i].style && all[i].style.viewTransitionName; if (v) hit.push(v); }
      rec.names = hit.join(' | ');
      return orig.apply(document, arguments);
    }});
  } catch (e){}
  function report(){
    document.title = 'ACROSS_PROBE:' + JSON.stringify({ called: rec.called, scrollYAtCall: rec.scrollY,
      dir: rec.dir, names: rec.names, scrollBefore: window.__sb, hasNext: window.__hn });
  }
  function start(){
    var card = document.querySelector('[data-card] .card-link');
    if (!card){ document.title = 'ACROSS_PROBE:' + JSON.stringify({ err: 'no-card' }); return; }
    card.click();
    setTimeout(function(){
      var nx = document.querySelector('.float-nav.right[data-term]');
      window.__hn = !!nx;
      if (!nx){ document.title = 'ACROSS_PROBE:' + JSON.stringify({ err: 'no-next' }); return; }
      window.scrollTo(0, 600);
      setTimeout(function(){
        window.__sb = Math.round(window.scrollY);
        window.__reset();                       /* 只记「点下一条」这一次过渡（打开卡片那次已过去） */
        nx.click();
        setTimeout(report, 700);
      }, 250);
    }, 900);
  }
  if (document.readyState === 'complete') setTimeout(start, 500);
  else window.addEventListener('load', function(){ setTimeout(start, 500); });
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-across-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=9000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>ACROSS_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-h') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessAcrossGate();
  if (got === null){
    console.log('⏸ 行为断言（跨词条过渡）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（跨词条过渡）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else if (got.err){
    console.log('⏸ 行为断言（跨词条过渡）：场景构造失败（' + got.err + '），此项需外部验证');
    manual++;
  } else if (got.called === 0){
    console.log('✗ 行为断言（跨词条过渡）：滚动 ' + got.scrollBefore + 'px 后点「下一条」**没有播过渡**（被 vtSkip 砍掉）—— 参考站在任何深度都保留横向滑动'); fail++;
  } else if (got.scrollYAtCall !== 0){
    console.log('✗ 行为断言（跨词条过渡）：开过渡前没有先归零 —— startViewTransition 被调用时 scrollY=' + got.scrollYAtCall +
      '（参考站是 0；否则快照垂直错位、位移 = 滚动深度）'); fail++;
  } else if (got.dir !== 'next'){
    console.log('✗ 行为断言（跨词条过渡）：方向应为 next，实测 dir=' + got.dir); fail++;
  } else if (String(got.names).indexOf('detail-body') < 0){
    console.log('✗ 行为断言（跨词条过渡）：水平滑动的挂点 detail-body 没挂上，实测 names=' + got.names); fail++;
  } else {
    console.log('✓ 行为断言（跨词条过渡）：滚动 ' + got.scrollBefore + 'px 后点「下一条」→ 仍播过渡、调用时 scrollY 已是 0、dir=next、挂点 ' + got.names + '（照参考站：先归零再过渡）');
  }
}

/* ③-i 行为断言（2026-10-08 续 18 新增）：侧栏「分类」高亮的判定阈值不能卡在 scroll-margin 边界上。
   来历：使用者手机端报障「点第 4 个主题，背景色却亮在第 3 个」。实测（375×667 触屏 / DSF 3）——
   那是抽屉里的**分类**列表（点它不关抽屉，与"连点 1→2→4"的动作一致）：
     分节 CSS：`scroll-margin-top: calc(var(--nav-h) + 28px)` = 88px  → scrollIntoView 把它**精确停在 88px**
     滚动侦测：写死 `top <= 88`
   两者相等 ⇒ 判等由**亚像素**决定：手机上落在 88.33 就判 false，高亮停在**上一个**分节
   （母版实测：点第 2 个分类 → 分节 top=88、高亮却仍是第 1 个）。
   判据：把某个分节停在 90px（scroll-margin 88 与旧阈值 88 之间、新阈值 96 之内），高亮必须跟着它走。 */
function headlessCatSpyGate(){
  /* 侧栏在 ≤860 会变抽屉、关闭时 #catList 是 hidden（syncCatActive 直接早退）——
     所以这一项必须在大窗口下跑，否则量到的是初始高亮而不是滚动侦测的结果（会假红/假绿）。
     JC_TEMPLATE 只在本地做「红绿对照」时用来指向改前副本，CI 与日常一律走默认母版。 */
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const spyAnchor = 'function syncCatActive(){';
  if (!html.includes(spyAnchor)) return 'SKIP:找不到分类高亮函数';
  // 高亮函数封装在 IIFE 内；只在临时测试页暴露入口，避免点击主题重绘被测节点。
  html = html.replace(spyAnchor, 'window.__jcSyncCatActive = syncCatActive;\n' + spyAnchor);
  const probe = `
<script>(function(){
  function report(o){ document.title = 'CATSPY_PROBE:' + JSON.stringify(o); }
  function onIdx(){ var bs = document.querySelectorAll('#catList .side-cat'), o = [];
    for (var i = 0; i < bs.length; i++) if (bs[i].classList.contains('on')) o.push(i);
    return o.length === 1 ? o[0] : (o.length ? 'multiple' : -1); }
  function start(){
    var secs = document.querySelectorAll('#topicView [data-catsec]');
    var btns = document.querySelectorAll('#catList .side-cat');
    if (secs.length < 2 || btns.length < 2){ report({ err: 'sections=' + secs.length + ',btns=' + btns.length }); return; }
    var chip = document.querySelector('#topicChips .topic-chip[aria-pressed="true"]') || document.querySelector('#topicChips .topic-chip');
    if (!chip){ report({ err: 'no-chip' }); return; }
    var topic = chip.getAttribute('data-topic');
    /* 先完成主题导航，再构造滚动位置。 */
    if (location.hash !== '#topic=' + topic){ location.hash = '#topic=' + topic; setTimeout(run, 900); }
    else run();
    function run(){
      var secs = document.querySelectorAll('#topicView [data-catsec]');
      var se = document.scrollingElement, max = se.scrollHeight - innerHeight;
      var target = -1, sec = null, need = -1;
      for (var k = secs.length - 1; k >= 0; k--){
        var rr = secs[k].getBoundingClientRect();
        var nd = window.scrollY + rr.top - 90;     /* 90px：稳稳落在旧阈值 88 与新阈值 96 之间 */
        if (nd >= 0 && nd <= max + 1){ target = k; sec = secs[k]; need = nd; break; }
      }
      if (!sec){ report({ err: 'no-placeable-section', maxScroll: Math.round(max) }); return; }
      window.scrollTo(0, need);
      var topAtSpy = sec.getBoundingClientRect().top;   /* 立刻量：这就是侦测函数将看到的输入 */
      /* 虚拟时间下不依赖 scroll/rAF；在同一任务内调用并取样，保持被测几何与高亮同源。 */
      window.__jcSyncCatActive();
      report({ top: Math.round(topAtSpy * 100) / 100, on: onIdx(), target: target, btns: btns.length,
        margin: getComputedStyle(sec).scrollMarginTop, scrollYAfter: Math.round(window.scrollY) });
    }
  }
  if (document.readyState === 'complete') setTimeout(start, 500);
  else window.addEventListener('load', function(){ setTimeout(start, 500); });
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-catspy-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--window-size=1280,600', '--virtual-time-budget=9000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>CATSPY_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-i') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessCatSpyGate();
  if (got === null){
    console.log('⏸ 行为断言（分类高亮跟随）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（分类高亮跟随）：' + got.slice(5) + '，此项需外部验证');
    manual++;
  } else if (got.err){
    console.log('⏸ 行为断言（分类高亮跟随）：母版示例里只有 ' + got.err + '，场景构造不出来，此项需外部验证');
    manual++;
  } else if (got.on === 'multiple' || Math.abs(got.top - 90) > 1.5){
    console.log('⏸ 行为断言（分类高亮跟随）：没能把分节停在 90px（实测 top=' + got.top + '），此项需外部验证');
    manual++;
  } else if (got.on !== got.target){
    console.log('✗ 行为断言（分类高亮跟随）：分节停在 top=' + got.top + '（scroll-margin=' + got.margin +
      '，scrollYAfter=' + got.scrollYAfter + '）时，高亮应落在第 ' + (got.target + 1) + ' 个分类，实测落在第 ' + (got.on + 1) + ' 个 —— 与使用者手机端「点第 4 个亮第 3 个」同源（阈值卡在边界上）'); fail++;
  } else {
    console.log('✓ 行为断言（分类高亮跟随）：分节停在 top=' + got.top + '（scroll-margin=' + got.margin +
      '）时高亮落在第 ' + (got.on + 1) + ' 个分类 —— 阈值与 scroll-margin 同源、不再卡边界');
  }
}

/* ③-n 行为断言（v2 批次 1 新增）：详情页上下条浮标不得压住侧栏、不得侵占正文空档。
   判据：浮标右缘 → 正文左缘 = 56px（±1，token --float-gap）、浮标宽 ≤176、详情页无侧栏、
   与侧栏零重叠。v5 的红证据：间距固定 14px，170px 宽时与 208px 侧栏重叠 156px
   （实测见 notes/20261025_参考站REA取证.md §5）。 */
function headlessFloatGate(){
  const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');
  let html;
  try { html = fs.readFileSync(TEMPLATE, 'utf8'); } catch (e){ return 'SKIP:读不到 templates/词条图鉴模板.html'; }
  const probe = `
<script>(function(){
  function report(o){ document.title = 'FLOAT_PROBE:' + JSON.stringify(o); }
  function run(){
    var fl = document.querySelector('.float-nav.left');
    var body = document.querySelector('.detail-body');
    var nav = document.querySelector('.side-nav');
    if (!fl || !body){ report({ err: 'no-left-float' }); return; }
    var a = fl.getBoundingClientRect(), b = body.getBoundingClientRect();
    var ns = nav ? getComputedStyle(nav) : null;
    var overlap = 0;
    if (nav && ns.display !== 'none'){
      var nr = nav.getBoundingClientRect();
      if (!(a.top > nr.bottom || a.bottom < nr.top))
        overlap = Math.max(0, Math.min(nr.right, a.right) - Math.max(nr.left, a.left));
    }
    report({ vw: innerWidth, gap: Math.round(b.left - a.right), flW: Math.round(a.width),
      flRight: Math.round(a.right), bodyLeft: Math.round(b.left),
      sideDisplay: ns ? ns.display : 'none', overlap: Math.round(overlap) });
  }
  function start(){
    if (location.hash.indexOf('term=') < 0) location.hash = '#term=doc-history';
    setTimeout(run, 900);
  }
  if (document.readyState === 'complete') setTimeout(start, 400);
  else window.addEventListener('load', function(){ setTimeout(start, 400); });
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-float-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--window-size=1600,900', '--virtual-time-budget=9000', '--dump-dom',
    pathToFileURL(tmp).href], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>FLOAT_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  try { return JSON.parse(decodeProbeTitle(m[1])); } catch (e){ return 'SKIP:探针结果解析失败（' + m[1] + '）'; }
}
{
  const got = skipped('③-n') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessFloatGate();
  if (got === null){
    console.log('⏸ 行为断言（浮标不遮挡）：本进程无法启动 Chrome，此项需外部验证'); manual++;
  } else if (typeof got === 'string'){
    console.log('⏸ 行为断言（浮标不遮挡）：' + got.slice(5) + '，此项需外部验证'); manual++;
  } else if (got.err){
    console.log('⏸ 行为断言（浮标不遮挡）：' + got.err + '（示例数据里没有前置词条），此项需外部验证'); manual++;
  } else if (got.overlap > 0 || got.gap < 55 || got.gap > 57 || got.flW > 176 || got.sideDisplay !== 'none'){
    console.log('✗ 行为断言（浮标不遮挡）：间距 ' + got.gap + 'px（应 56±1）、浮标宽 ' + got.flW + 'px（应 ≤176）、' +
      '与侧栏重叠 ' + got.overlap + 'px（应 0）、侧栏 display=' + got.sideDisplay + '（详情页应为 none）'); fail++;
  } else {
    console.log('✓ 行为断言（浮标不遮挡）：浮标距正文 ' + got.gap + 'px、宽 ' + got.flW + 'px、与侧栏重叠 0、详情页无侧栏');
  }
}

/* ③-p 总览页示意图规范（T16 · 2026-12-05 新增，additive；既有断言零改动）
   来历：使用者报「五部右侧示意图风格不统一」。取证发现 motor 是另一套设计
   （框 62×70、框内 3 行、0 引线、描边 1.4、text 18），其余四部同构
   （框 58×46、框内 1 行、5 引线、描边 1.2/1.6、text 12）；且图注长度差 3 倍
   （41 / 42 / 88 / 127 / 112 字）导致右侧卡片高度差 40px、切部时整页跟着跳。
   治本做法：把画法写成机器可判的规范，闸门拦住跑偏——新增图鉴一旦画错直接红，
   不靠人眼复查。规范全文见 docs/plans/2026-12-05-T16图鉴总览页排版-执行报告.md §七。
   判据全部只读 t0 词的 demo / demoNote，不起浏览器、不改任何既有断言。 */
{
  const SPEC = {
    viewBox: '0 0 400 225',
    text: 12, rect: 7, path: 10,          /* 标题1+主题名5+代号5+说明1；光晕2+站点卡5；轨道1+引线5+箭头尖4 */
    cardW: 58, cardH: 46, cardY: 102, rx: 10,
    cardXs: [18, 94, 170, 246, 322],
    minFont: 12,
    noteMaxZh: 70, noteMaxEn: 140
  };
  const checkOne = (t0, langLabel, isEn) => {
    const bad = [];
    const d = String(t0.demo || '');
    if (!d) { console.log('✗ 总览图规范（' + langLabel + '）：t0 词条没有 demo'); fail++; return; }
    const vb = (d.match(/viewBox="([^"]+)"/) || [])[1] || '';
    if (vb !== SPEC.viewBox) bad.push('viewBox 应为 "' + SPEC.viewBox + '"，实测 "' + vb + '"');
    const cnt = (re) => (d.match(re) || []).length;
    const nText = cnt(/<text\b/g), nRect = cnt(/<rect\b/g), nPath = cnt(/<path\b/g);
    if (nText !== SPEC.text) bad.push('text 应 ' + SPEC.text + ' 个，实测 ' + nText);
    if (nRect !== SPEC.rect) bad.push('rect 应 ' + SPEC.rect + ' 个，实测 ' + nRect);
    if (nPath !== SPEC.path) bad.push('path 应 ' + SPEC.path + ' 个，实测 ' + nPath);
    /* 站点卡几何：5 张、58×46、y=102、rx=10、x 落在固定五位 */
    const cards = [...d.matchAll(/<rect[^>]*\by="102"[^>]*>/g)].map(m => {
      const g = (a) => (m[0].match(new RegExp('\\b' + a + '="([^"]+)"')) || [])[1];
      return { x: +g('x'), w: +g('width'), h: +g('height'), rx: +g('rx') };
    });
    if (cards.length !== 5) bad.push('y=102 的站点卡应 5 张，实测 ' + cards.length);
    else cards.forEach((c, i) => {
      if (c.x !== SPEC.cardXs[i]) bad.push('第 ' + (i + 1) + ' 张卡 x 应 ' + SPEC.cardXs[i] + '，实测 ' + c.x);
      if (c.w !== SPEC.cardW || c.h !== SPEC.cardH) bad.push('第 ' + (i + 1) + ' 张卡应 ' + SPEC.cardW + '×' + SPEC.cardH + '，实测 ' + c.w + '×' + c.h);
      if (c.rx !== SPEC.rx) bad.push('第 ' + (i + 1) + ' 张卡 rx 应 ' + SPEC.rx + '，实测 ' + c.rx);
    });
    /* 字号下限（与 content/内容规范.md §9-1 同口径：全部 ≥12） */
    const fs2 = [...d.matchAll(/font-size="([\d.]+)"/g)].map(m => +m[1]);
    const tooSmall = fs2.filter(v => v < SPEC.minFont);
    if (tooSmall.length) bad.push('字号低于 ' + SPEC.minFont + 'px：' + [...new Set(tooSmall)].join(' / '));
    /* 零硬编码色、零 defs（defs 带 id，同页多实例会撞 id） */
    const hard = [...new Set([...d.matchAll(/\b(?:fill|stroke)="(#[0-9a-fA-F]{3,8}|rgba?\([^"]*\))"/g)].map(m => m[1]))];
    if (hard.length) bad.push('写死颜色：' + hard.join(' / '));
    if (/<defs\b/.test(d)) bad.push('不得使用 <defs>（id 在同页多实例会冲突）');
    if (!/role="img"/.test(d) || !/aria-label="/.test(d)) bad.push('缺 role="img" 或 aria-label');
    /* 图注：单段、限长、无「图注：」前缀 */
    const note = String(t0.demoNote || '').trim();
    const cap = isEn ? SPEC.noteMaxEn : SPEC.noteMaxZh;
    if (!note) bad.push('缺演示注解');
    else {
      if (/\r?\n\s*\r?\n/.test(note)) bad.push('图注必须单段');
      if (note.length > cap) bad.push('图注 ' + note.length + ' 字，超上限 ' + cap);
      if (/^图注[:：]/.test(note) || /^Figure note:/i.test(note)) bad.push('图注不得带「图注：」前缀');
    }
    if (bad.length){
      console.log('✗ 总览图规范（' + langLabel + '）：' + bad.join('；')); fail++;
    } else {
      console.log('✓ 总览图规范（' + langLabel + '）：viewBox ' + vb + '、text ' + nText + ' / rect ' + nRect + ' / path ' + nPath +
        '、五站卡 58×46@' + SPEC.cardXs.join('/') + '、字号 ≥' + SPEC.minFont + '、零硬编码色、零 defs；图注 ' + note.length + ' 字单段');
    }
  };
  const t0zh = (terms || []).find(t => t.topic === 't0');
  if (!t0zh){ console.log('✗ 总览图规范：中文库找不到 topic=t0 的词条'); fail++; }
  else checkOne(t0zh, '中文', false);
  const t0en = (termsEn || []).find(t => t.topic === 't0');
  if (t0en) checkOne(t0en, '英文', true);
  else console.log('⏸ 总览图规范（英文）：本图鉴无英文分册，跳过');
}

/* ③-q 自测答案面（T17 · 2026-12-06 新增，additive；既有断言零改动）
   来历：使用者报自测「分不清问题和答案、不知道要翻面」。根因是背面答案取的是 scenario（场景钩子、常本身是问句），
   正面只甩术语名、翻面只靠点卡片。这三条正是「进度数字」那类只靠人眼才看得见的缺陷，得让闸门自己会判。
   判据（只读渲染后的 DOM）：
     A 背面 #fLine = 该卡 definition（缺定义才回落 scenario），且非空
     B 正面 .ask 读作问句且含术语名；问题/答案标签在场
     C #fFlipBtn 在场且可见，点它真能翻面（.flip 挂上、判会/没会解禁），翻面后按钮变文案或隐藏
   页面状态在 IIFE 里不可直读，期望值按「渲染出来的术语名」回查 content/ 的 md（同名多条时任一命中即可）。 */
function headlessPracticeAnswer(lang){
  const probe = '<script>(function(){function step(){var out={err:"",cards:[]};' +
    'try{' +
    'var q=function(s){return document.querySelector(s);};' +
    'var card=q("#fCard"),btn=q("#fFlipBtn");' +
    'if(!card||!btn){document.title="T17_PROBE:"+JSON.stringify({err:"no-card-or-btn"});return;}' +
    'var br=btn.getBoundingClientRect();' +
    'out.btn={text:btn.textContent||"",w:Math.round(br.width),h:Math.round(br.height)};' +
    'out.tagFront=(q("#fFaceFront .tag")||{textContent:""}).textContent||"";' +
    'out.tagBack=(q("#fFaceBack .tag")||{textContent:""}).textContent||"";' +
    'out.ask=(q(".ask")||{textContent:""}).textContent||"";' +
    'btn.click();' +
    'out.flipOk=card.classList.contains("flip");' +
    'out.yesEnabled=!!q("#fYes")&&!q("#fYes").disabled;' +
    'out.btnAfter=btn.textContent||"";' +
    'out.btnHiddenAfter=!!btn.hidden||getComputedStyle(btn).display==="none";' +
    'for(var i=0;i<5;i++){' +
    'var t=q("#fTerm"),ln=q("#fLine");' +
    'if(!t||!ln||q(".flash-done"))break;' +
    'out.cards.push({name:t.textContent||"",line:ln.textContent||""});' +
    'if(!card.classList.contains("flip"))btn.click();' +
    'var y=q("#fYes");if(!y||y.disabled)break;y.click();' +
    '}' +
    '}catch(e){out.err=String(e);}' +
    'document.title="T17_PROBE:"+JSON.stringify(out);}' +
    'if(document.readyState==="complete")setTimeout(step,500);else window.addEventListener("load",function(){setTimeout(step,500);});' +
    '})();<\/script>';
  let html;
  try { html = fs.readFileSync(OUT, 'utf8'); } catch (e){ return '(读不到产物)'; }
  const tmp = path.join(getTempDir(), 'jc-t17-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom',
    pathToFileURL(tmp).href + atlasHash(lang === 'en' ? '#practice&lang=en' : '#practice')], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>T17_PROBE:([^<]*)<\/title>/);
  if (!m) return '(未抓到探针)';
  const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  try { return JSON.parse(dec(m[1])); } catch (e){ return '(探针结果解析失败)'; }
}
{
  const runOne = (lang) => {
    const got = skipped('③-q') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessPracticeAnswer(lang);
    if (got === null){ console.log('⏸ 自测答案面（' + lang + '）：本进程无法启动 Chrome，此项需外部验证'); manual++; return; }
    if (typeof got === 'string'){
      if (got.indexOf('SKIP:') === 0){ console.log('⏸ 自测答案面（' + lang + '）：' + got.slice(5) + '，此项需外部验证'); manual++; }
      else { console.log('✗ 自测答案面（' + lang + '）：' + got); fail++; }
      return;
    }
    /* T21（2026-12-09，PM 授权）：判据 A 的期望值改走 plainLinksMirror(src, nameOf)——闪卡背面自 T19 起
       已走 plainLinks()，definition 含互链的卡按原文比会误红（此前未爆弹）。取名口径与 ③-r 一致
       （mergedForPlainLinks + nameOf）；③-q 其余判据与 ③-r 一律不动，也不回退 plainLinks()。 */
    const merged = mergedForPlainLinks(lang);
    const nameOf = id => { const hit = merged.find(t => t.id === id); return hit ? String(hit.name || id) : String(id); };
    const byName = new Map();
    for (const t of merged){
      const n = String(t.name || '');
      if (!byName.has(n)) byName.set(n, new Set());
      byName.get(n).add(plainLinksMirror(t.definition || t.scenario || '', nameOf));
    }
    const bad = [];
    const wantTag = lang === 'en' ? ['Question', 'Answer'] : ['问题', '答案'];
    if (got.err) bad.push('探针报错：' + got.err);
    if (!got.btn || !(got.btn.w >= 40 && got.btn.h >= 20)) bad.push('翻面按钮不在场或不可见：' + JSON.stringify(got.btn));
    if (String(got.tagFront).indexOf(wantTag[0]) < 0) bad.push('正面缺「' + wantTag[0] + '」标签，实测「' + got.tagFront + '」');
    if (String(got.tagBack).indexOf(wantTag[1]) < 0) bad.push('背面缺「' + wantTag[1] + '」标签，实测「' + got.tagBack + '」');
    if (!got.flipOk) bad.push('点翻面按钮后卡片没翻面');
    if (!got.yesEnabled) bad.push('翻面后判会/没会仍禁用');
    if (!got.btnHiddenAfter && (!got.btnAfter || got.btnAfter === got.btn.text)) bad.push('翻面后按钮既没变文案也没隐藏');
    if (!got.cards.length) bad.push('没读到任何卡片');
    for (const c of got.cards){
      const exp = byName.get(c.name);
      if (!exp){ bad.push('渲染出的词条名在 content/ 里查不到：' + c.name); continue; }
      if (!c.line) bad.push('背面为空：' + c.name);
      else if (!exp.has(c.line)) bad.push('背面≠definition：' + c.name);
    }
    const first = got.cards[0];
    if (first){
      const ask = String(got.ask || '');
      const okAsk = ask.indexOf(first.name) >= 0 && (lang === 'en' ? /”?$/.test(ask) : /是什么？$/.test(ask));
      if (!okAsk) bad.push('正面不是显式问句：' + ask.slice(0, 40));
    }
    if (bad.length){ console.log('✗ 自测答案面（' + lang + '）：' + bad.join('；')); fail++; }
    else {
      console.log('✓ 自测答案面（' + lang + '）：背面=definition ×' + got.cards.length + ' 张、问句「' + String(got.ask).slice(0, 26) + '」、' +
        '标签「' + got.tagFront + '/' + got.tagBack + '」、翻面按钮「' + got.btn.text + '」' + got.btn.w + '×' + got.btn.h + ' 可点、翻面后变「' + got.btnAfter + '」');
    }
  };
  runOne('zh');
  if (termsEn.length) runOne('en');
  else console.log('⏸ 自测答案面（英文）：本图鉴无英文分册，跳过');
}

/* ③-r 闪卡背面裸互链（T19 · 2026-12-08 新增，additive；既有断言零改动）
   来历：闪卡背面 fLine / fScn 用 textContent 直吐原文，没走 ovRefLine()，于是 definition 里
   含 [[id]] 的卡（中文 38 张）背面原样显示 [[id]]。修法是新增纯文本规整 plainLinks()。
   判据（只读渲染后的 DOM）：
     A 抽到的每张卡，背面 #fLine 与 #fScn 都不含 [[ 与 ]]
     B 背面文本必须等于「源 definition 经同一规整规则算出的期望文本」——即 [[id]] 落成词条名、
       [[id|文字]] 落成该文字，不得换成别的词
     C 每部每语言至少抽到 5 张；抽不满算失败（不让「没读到卡」变成假绿）
   探针自己走队列：点下拉切到含互链的主题，再逐张翻面 + 判会，直到收卷。 */
function plainLinksMirror(s, nameOf){
  const str = String(s == null ? '' : s);
  let out = '', i = 0;
  while (i < str.length){
    const open = str.indexOf('[[', i);
    if (open < 0){ out += str.slice(i); break; }
    const close = str.indexOf(']]', open + 2);
    if (close < 0){ out += str.slice(i, open) + str.slice(open + 2); break; }
    out += str.slice(i, open);
    const raw = str.slice(open + 2, close);
    let id = raw, label = '';
    const bar = raw.indexOf('|');
    if (bar >= 0){ id = raw.slice(0, bar); label = raw.slice(bar + 1); }
    id = id.replace(/^\s+|\s+$/g, '');
    if (!label) label = nameOf(id);
    out += label;
    i = close + 2;
  }
  return out.replace(/\[\[/g, '').replace(/\]\]/g, '');
}
/* 按引擎 termsView() 的合并口径算出「当前语言下每张卡长什么样」，只取本断言用得到的四个键 */
function mergedForPlainLinks(lang){
  const zh = terms || [];
  if (lang !== 'en' || !termsEn.length) return zh.map(t => ({ id: t.id, name: t.name, topic: t.topic, definition: t.definition, scenario: t.scenario }));
  const idx = new Map();
  for (const t of termsEn) idx.set(t.id, t);
  return zh.map(t => {
    const e = idx.get(t.id);
    if (!e) return { id: t.id, name: t.name, topic: t.topic, definition: t.definition, scenario: t.scenario };
    return {
      id: t.id,
      name: e.name || t.name,
      topic: t.topic,
      definition: (e.definition !== undefined && e.definition !== null) ? e.definition : t.definition,
      scenario: (e.scenario !== undefined && e.scenario !== null) ? e.scenario : t.scenario
    };
  });
}
function headlessPracticePlainLinks(lang, topicIds){
  const probe = '<script>(function(){function step(){var out={err:"",topics:[]};' +
    'try{' +
    'var q=function(s){return document.querySelector(s);};' +
    'var T=' + JSON.stringify(topicIds) + ';' +
    'for(var ti=0;ti<T.length;ti++){' +
    'var rec={topic:T[ti],err:"",cards:[]};' +
    'if(T[ti]){var item=q(\'[data-dd="practiceTopic"] [data-ddpick="\'+T[ti]+\'"]\');' +
    'if(!item){rec.err="no-dd-item";out.topics.push(rec);continue;}item.click();}' +
    'for(var n=0;n<400;n++){' +
    'if(q(".flash-done"))break;' +
    'var t=q("#fTerm"),ln=q("#fLine"),sc=q("#fScn"),cx=q("#fCtx");' +
    'if(!t||!ln)break;' +
    'rec.cards.push({name:t.textContent||"",line:ln.textContent||"",' +
    'scn:(cx&&!cx.hidden&&sc)?(sc.textContent||""):""});' +
    'var card=q("#fCard");if(card&&!card.classList.contains("flip")){var b=q("#fFlipBtn");if(b)b.click();}' +
    'var y=q("#fYes");if(!y||y.disabled)break;y.click();' +
    '}' +
    'out.topics.push(rec);' +
    '}' +
    '}catch(e){out.err=String(e);}' +
    'document.title="T19_PROBE:"+JSON.stringify(out);}' +
    'if(document.readyState==="complete")setTimeout(step,500);else window.addEventListener("load",function(){setTimeout(step,500);});' +
    '})();<\/script>';
  let html;
  try { html = fs.readFileSync(OUT, 'utf8'); } catch (e){ return '(读不到产物)'; }
  const tmp = path.join(getTempDir(), 'jc-t19-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=20000', '--dump-dom',
    pathToFileURL(tmp).href + atlasHash(lang === 'en' ? '#practice&lang=en' : '#practice')], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>T19_PROBE:([^<]*)<\/title>/);
  if (!m) return '(未抓到探针)';
  const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  try { return JSON.parse(dec(m[1])); } catch (e){ return '(探针结果解析失败)'; }
}
{
  const runOne = (lang) => {
    const merged = mergedForPlainLinks(lang);
    const nameOf = id => { const hit = merged.find(t => t.id === id); return hit ? String(hit.name || id) : String(id); };
    const hitTopics = [];
    for (const t of merged){
      if ((String(t.definition || '').indexOf('[[') >= 0 || String(t.scenario || '').indexOf('[[') >= 0) &&
          hitTopics.indexOf(t.topic) < 0) hitTopics.push(t.topic);
    }
    const topics = hitTopics.length ? hitTopics : [''];   /* 无互链卡（如材料部）仍抽默认主题，保证不是空跑 */
    const got = skipped('③-r') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessPracticePlainLinks(lang, topics);
    if (got === null){ console.log('⏸ 闪卡背面互链（' + lang + '）：本进程无法启动 Chrome，此项需外部验证'); manual++; return; }
    if (typeof got === 'string'){
      if (got.indexOf('SKIP:') === 0){ console.log('⏸ 闪卡背面互链（' + lang + '）：' + got.slice(5) + '，此项需外部验证'); manual++; }
      else { console.log('✗ 闪卡背面互链（' + lang + '）：' + got); fail++; }
      return;
    }
    const expect = new Map();
    for (const t of merged){
      const n = String(t.name || '');
      if (!expect.has(n)) expect.set(n, new Map());
      const src = t.definition || t.scenario || '';
      expect.get(n).set(plainLinksMirror(src, nameOf), String(src).indexOf('[[') >= 0);
    }
    const bad = [];
    if (got.err) bad.push('探针报错：' + got.err);
    let total = 0, linked = 0;
    for (const tp of (got.topics || [])){
      if (tp.err) bad.push('主题 ' + tp.topic + ' 切不过去：' + tp.err);
      for (const c of (tp.cards || [])){
        total++;
        if (String(c.line || '').indexOf('[[') >= 0 || String(c.line || '').indexOf(']]') >= 0) bad.push('背面仍裸露互链：' + c.name);
        if (String(c.scn || '').indexOf('[[') >= 0 || String(c.scn || '').indexOf(']]') >= 0) bad.push('场景仍裸露互链：' + c.name);
        const cand = expect.get(String(c.name || ''));
        if (!cand){ bad.push('渲染出的词条名在 content/ 里查不到：' + c.name); continue; }
        if (!cand.has(String(c.line || ''))) bad.push('背面≠规整后的 definition：' + c.name + '（实测「' + String(c.line || '').slice(0, 40) + '」）');
        else if (cand.get(String(c.line || ''))) linked++;
      }
    }
    if (total < 5) bad.push('只抽到 ' + total + ' 张，不足 5 张');
    if (bad.length){ console.log('✗ 闪卡背面互链（' + lang + '）：' + bad.slice(0, 6).join('；')); fail++; }
    else console.log('✓ 闪卡背面互链（' + lang + '）：抽 ' + total + ' 张（主题 ' + topics.join('/') + '）、背面与场景 [[ / ]] 各 0 次、' +
      '含互链的 ' + linked + ' 张背面均落成词条名');
  };
  runOne('zh');
  if (termsEn.length) runOne('en');
  else console.log('⏸ 闪卡背面互链（英文）：本图鉴无英文分册，跳过');
}

/* ③-s 详情页裸互链（T21 · 2026-12-09 新增，additive；2026-12-10 第二轮按 PM 硬约束 3 扩抽样口径）
   来历：fmt() 只认带 |文字 的互链，详情页 16 处直调点又没过 ovRefLine()，裸 [[id]] 原样显示；
   第二轮又把 8 条只走 esc() 的渲染路径接入 fmt()/plainLinks()，本断言负责把全部路径钉死。
   判据（只读渲染后的 DOM）：
     A 抽到的每张卡，详情页可见文本（#termView 的 innerText，覆盖 .doc-sec / .detail-section /
       .reading-notes / .dh-def 等全部小节）不含 [[ 与 ]]；抽到的扫描列表页（#topicView 的 innerText）同样不含
     B 源里每个互链（裸 `[[id]]` 与带 | 的 `[[id|文字]]` **都算**——原先只走 esc() 的路径两种都会裸露）：
       走 fmt() 的路径必须落成 span.c-ref[data-term=id] 且其文本等于该 id 的词条名（裸链）或给定文字（带 |）；
       走 plainLinks() 的路径（可点容器内）必须落成**纯文本**的同一文字
     C 抽到的卡必须全部读到；至少 5 张（不让「没读到卡」变成假绿）
   探针口径（硬）：每次新开页面落到目标 hash 定点抽样，不做全站哈希遍历；
     读 innerText 前先把 content-visibility:auto 的小节置为 visible——否则屏外小节的 innerText 为空，
     「不含 [[」就成了假绿；一律不用 textContent（数据岛里的卡片原文本来就含 [[id]]）；
     **quiz 路径必须先点一个选项作答**（.quiz-exp 默认 display:none，作答后 .quiz-wrap.done 才显示）。
   抽样口径（PM 硬约束 3）：8 条授权渲染路径**各强制入选至少 1 张**「该路径字段含互链」的卡
     （该部该语言源里有命中时），再补「走 fmt() 的字段含裸互链」的前 5 张，仍不足 5 张则兜底补齐；
     第 8 条（扫描列表行）在列表页上验：取第一张命中卡所在的主题，开该主题列表并切到「快速预览」。 */
const T21_BARE_SRC = '\\[\\[([\\w-]+)\\]\\]';
const T21_ANY_RE = /\[\[[^\]]{0,120}\]\]/;
/* 8 条授权渲染路径。mode=fmt ⇒ 可点词条名（span.c-ref）；mode=plain ⇒ 可点容器内纯文本（plainLinks）；
   mode=mixed（refs.name）按该条有无 url 逐条判定——带 url 时包在 <a href> 内 ⇒ plain，否则 fmt。 */
const T21_PATHS = [
  { key: 'aiPrompt',    label: '告诉 AI',           mode: 'fmt',   get: t => [t.aiPrompt] },
  { key: 'confName',    label: '容易混淆标题',      mode: 'fmt',   get: t => (t.confusions || []).map(c => c && c.name) },
  { key: 'flowSub',     label: '主线位置步骤副标题', mode: 'fmt',   get: t => ((t.flow && t.flow.steps) || []).map(s => s && s.sub) },
  { key: 'flowNote',    label: '主线位置说明',      mode: 'fmt',   get: t => [t.flow && t.flow.note] },
  { key: 'nextNote',    label: '接下来学什么备注',  mode: 'plain', get: t => (t.next || []).map(n => (n && typeof n === 'object') ? n.note : '') },
  { key: 'refsName',    label: '延伸阅读',          mode: 'mixed', get: t => (t.refs || []).map(r => r && r.name),
    plainIdx: t => (t.refs || []).map(r => !!(r && r.url)) },
  { key: 'quizExplain', label: '选择题解析',        mode: 'fmt',   get: t => [t.quiz && t.quiz.explain] },
  { key: 'scanRow',     label: '搜索结果列表行',    mode: 'plain', get: t => [t.definition || t.scenario], list: true }
];
/* 某张卡在某条路径上的互链期望：[{ id, mode, bare, text }]——**含带 | 的互链**（esc()-only 路径同样会裸露） */
function t21PathExpect(t, P){
  const strs = P.get(t) || [];
  const out = [];
  strs.forEach((s, i) => {
    if (typeof s !== 'string' || !s) return;
    const mode = P.mode === 'mixed' ? ((P.plainIdx(t) || [])[i] ? 'plain' : 'fmt') : P.mode;
    const re = /\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g;
    let m;
    while ((m = re.exec(s))) out.push({ id: m[1], mode: mode, bare: !m[2], text: m[2] || '' });
  });
  return out;
}
function t21FmtStrings(t){
  const out = [];
  const push = v => { if (typeof v === 'string' && v) out.push(v); };
  push(t.scenario); push(t.definition); push(t.defNote);
  if (t.demo){ push(t.demoAnswer); push(t.demoNote); }      /* demoHtml 没有 demo 就不渲染这两段 */
  if (Array.isArray(t.sections)) for (const s of t.sections) if (s && Array.isArray(s.paras)) for (const p of s.paras) push(p);
  if (Array.isArray(t.confusions)) for (const c of t.confusions) if (c) push(c.say);
  if (t.usage && typeof t.usage === 'object'){
    for (const side of ['do', 'dont']){
      const arr = t.usage[side];
      if (Array.isArray(arr)) for (const it of arr) if (it) push(it.text);
    }
  }
  if (Array.isArray(t.variants)) for (const v of t.variants) if (v) push(v.desc);
  return out;
}
function t21BareIds(strs){
  const ids = new Set();
  for (const s of strs){
    const re = new RegExp(T21_BARE_SRC, 'g');
    let m;
    while ((m = re.exec(s))) ids.add(m[1]);
  }
  return ids;
}
/* 按引擎 mergeTerm 的口径算出「当前语言下每张卡长什么样」（只覆盖本断言用得到的字段） */
function t21Merged(lang){
  const zh = terms || [];
  if (lang !== 'en' || !termsEn.length) return zh;
  const idx = new Map();
  for (const t of termsEn) idx.set(t.id, t);
  const side = (zs, es) => (zs || []).map((it, i) => {
    const en = es ? es[i] : null;
    const o = Object.assign({}, it);
    if (en){ if (en.text) o.text = en.text; if (en.mock) o.mock = en.mock; }
    return o;
  });
  const items = (zs, es, keys) => (zs || []).map((it, i) => {
    const en = es ? es[i] : null;
    const o = Object.assign({}, it);
    if (en) for (const k of keys) if (en[k] !== undefined && en[k] !== null) o[k] = en[k];
    return o;
  });
  return zh.map(z => {
    const e = idx.get(z.id);
    if (!e) return z;
    const o = Object.assign({}, z);
    for (const k of ['name', 'scenario', 'definition', 'defNote', 'demoAnswer', 'demoNote', 'sections',
      'confusions', 'quiz', 'aiPrompt', 'next', 'refs', 'prereqs', 'aliases']){
      if (e[k] !== undefined && e[k] !== null) o[k] = e[k];
    }
    if (e.usage && z.usage) o.usage = { do: side(z.usage.do, e.usage.do), dont: side(z.usage.dont, e.usage.dont) };
    if (e.variants && z.variants) o.variants = items(z.variants, e.variants, ['name', 'nameEn', 'desc', 'mock']);
    if (e.flow && z.flow && z.flow.steps){
      const f = Object.assign({}, z.flow);
      f.steps = items(z.flow.steps, e.flow.steps, ['tag', 'sub', 'mock']);
      if (e.flow.title) f.title = e.flow.title;
      if (e.flow.note) f.note = e.flow.note;
      o.flow = f;
    }
    return o;
  });
}
function headlessDetailLinks(lang, ids){
  const probe = '<script>(function(){function step(){var out={err:"",open:0,close:0,leaks:[],refs:[],title:""};' +
    'try{' +
    'var v=document.getElementById("termView");' +
    'if(!v){document.title="T21_PROBE:"+JSON.stringify({err:"no-termView"});return;}' +
    /* 硬约束 3：quiz 解析默认 display:none，必须先点一个选项作答（.quiz-wrap.done 后才显示）再读 innerText */
    'var qz=v.querySelector(".quiz-opt");if(qz){qz.click();}' +
    /* 主线位置步骤副标题只有**当前步**渲染（flowGo 只画 steps[idx]）——逐个点 .flow-sdot 走完全部步骤，
       把每步的 .flow-tag 文本与其中的 span.c-ref 一并收进来，否则其余步骤的互链既测不到也会误判「没落成」 */
    'var flowTxt=[];var nDots=v.querySelectorAll(".flow-sdot").length;' +
    'for(var d=0;d<nDots;d++){var cur=v.querySelectorAll(".flow-sdot");if(!cur[d])break;cur[d].click();' +
    'var ft=v.querySelector(".flow-tag");if(!ft)continue;' +
    'flowTxt.push(ft.innerText||"");' +
    'var fr=ft.querySelectorAll("span.c-ref");' +
    'for(var q=0;q<fr.length;q++){out.refs.push({t:fr[q].getAttribute("data-term")||"",' +
    'x:fr[q].textContent||"",f:fr[q].getAttribute("tabindex")||""});}}' +
    'var all=v.querySelectorAll("*");' +
    'for(var z=0;z<all.length;z++){var cv=getComputedStyle(all[z]).contentVisibility;' +
    'if(cv==="auto"||cv==="hidden")all[z].style.contentVisibility="visible";}' +
    'var txt=(v.innerText||"")+"\\n"+flowTxt.join("\\n");' +
    'out.txt=txt;' +
    'out.open=txt.split("[[").length-1;out.close=txt.split("]]").length-1;' +
    'var sels=[".doc-sec",".detail-section",".reading-notes",".dh-def",".dh-quote",".dk-answer",".dk-note"];' +
    'for(var s=0;s<sels.length;s++){var ns=v.querySelectorAll(sels[s]);' +
    'for(var j=0;j<ns.length;j++){var it=ns[j].innerText||"";var at=it.indexOf("[[");' +
    'if(at>=0){var h=(ns[j].querySelector("h2,h3,.sec-title")||{textContent:""}).textContent||"";' +
    'out.leaks.push({sel:sels[s],head:h.slice(0,24),open:it.split("[[").length-1,' +
    'snip:it.slice(Math.max(0,at-16),at+34)});}}}' +
    'var rs=v.querySelectorAll("span.c-ref");' +
    'for(var k=0;k<rs.length;k++){out.refs.push({t:rs[k].getAttribute("data-term")||"",' +
    'x:rs[k].textContent||"",f:rs[k].getAttribute("tabindex")||""});}' +
    'out.title=(document.getElementById("readingTitle")||{textContent:""}).textContent||"";' +
    '}catch(e){out.err=String(e);}' +
    'document.title="T21_PROBE:"+JSON.stringify(out);}' +
    'if(document.readyState==="complete")setTimeout(step,600);else window.addEventListener("load",function(){setTimeout(step,600);});' +
    '})();<\/script>';
  let html;
  try { html = fs.readFileSync(OUT, 'utf8'); } catch (e){ return '(读不到产物)'; }
  const tmp = path.join(getTempDir(), 'jc-t21-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const out = [];
  for (const id of ids){
    const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom',
      pathToFileURL(tmp).href + atlasHash(lang === 'en' ? '#term=' + id + '&lang=en' : '#term=' + id)],
      { encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
    const dom = r.stdout || '';
    /* 起不了浏览器一律按「需外部验证」计（manual），不判失败——否则会破坏 ③-m「无 Chrome 必须退出 0」 */
    if (r.error && dom.length === 0){ try { fs.unlinkSync(tmp); } catch (e){} return null; }
    const m = dom.match(/<title>T21_PROBE:([^<]*)<\/title>/);
    if (!m){ out.push({ id, err: '(未抓到探针)' }); continue; }
    const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    try { out.push(Object.assign({ id }, JSON.parse(dec(m[1])))); }
    catch (e){ out.push({ id, err: '(探针结果解析失败)' }); }
  }
  try { fs.unlinkSync(tmp); } catch (e){}
  return out;
}
/* 第 8 条路径（cardHtml 扫描行 summary）在列表页上验：开指定主题列表 → 切「快速预览」→
   等分帧追加稳定（轮询 .scan-row 行数）→ 置 content-visibility:visible → 读 innerText 与每行文本 */
function headlessScanRows(lang, topicId){
  const probe = '<script>(function(){function finish(){var out={err:"",open:0,close:0,rows:[],snips:[]};' +
    'try{' +
    'var v=document.getElementById("topicView");' +
    'if(!v){document.title="T21_SCAN:"+JSON.stringify({err:"no-topicView"});return;}' +
    'var all=v.querySelectorAll("*");' +
    'for(var z=0;z<all.length;z++){var cv=getComputedStyle(all[z]).contentVisibility;' +
    'if(cv==="auto"||cv==="hidden")all[z].style.contentVisibility="visible";}' +
    'var txt=v.innerText||"";' +
    'out.open=txt.split("[[").length-1;out.close=txt.split("]]").length-1;' +
    'var rs=v.querySelectorAll(".scan-row");' +
    'for(var k=0;k<rs.length;k++){out.rows.push({id:rs[k].getAttribute("data-card")||"",txt:rs[k].innerText||""});}' +
    'var i=txt.indexOf("[[");var n=0;' +
    'while(i>=0&&n<4){out.snips.push(txt.slice(Math.max(0,i-26),i+40));i=txt.indexOf("[[",i+2);n++;}' +
    '}catch(e){out.err=String(e);}' +
    'document.title="T21_SCAN:"+JSON.stringify(out);}' +
    'function poll(n,last){var c=document.querySelectorAll(".scan-row").length;' +
    'if(c===last||n<=0){setTimeout(finish,300);return;}' +
    'setTimeout(function(){poll(n-1,c);},250);}' +
    'function boot(){var b=document.querySelector("[data-catalog=\\"scan\\"]");if(b)b.click();' +
    'setTimeout(function(){poll(8,-1);},500);}' +
    'if(document.readyState==="complete")setTimeout(boot,600);else window.addEventListener("load",function(){setTimeout(boot,600);});' +
    '})();<\/script>';
  let html;
  try { html = fs.readFileSync(OUT, 'utf8'); } catch (e){ return '(读不到产物)'; }
  const tmp = path.join(getTempDir(), 'jc-t21scan-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html.replace('</body>', probe + '</body>'), 'utf8');
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=12000', '--dump-dom',
    pathToFileURL(tmp).href + atlasHash(lang === 'en' ? '#topic=' + topicId + '&lang=en' : '#topic=' + topicId)],
    { encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>T21_SCAN:([^<]*)<\/title>/);
  if (!m) return { err: '(未抓到探针)' };
  const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  try { return JSON.parse(dec(m[1])); } catch (e){ return { err: '(探针结果解析失败)' }; }
}
{
  const runOne = (lang) => {
    const merged = t21Merged(lang);
    const nameOf = id => { const hit = merged.find(t => t.id === id); return hit ? String(hit.name || id) : String(id); };
    /* 走 fmt() 的字段（阶段①口径）含裸互链的卡 */
    const fmtCards = [];
    for (const t of merged){
      const bare = t21BareIds(t21FmtStrings(t));
      if (bare.size) fmtCards.push({ t, bare });
    }
    /* PM 硬约束 3：7 条详情页路径各强制入选至少 1 张「该路径字段含互链」的卡（第 8 条在列表页验） */
    const forced = [];
    for (const P of T21_PATHS){
      if (P.list) continue;
      const hit = merged.find(t => t21PathExpect(t, P).length > 0);
      if (hit) forced.push({ t: hit, key: P.key });
    }
    const picked = [], seen = new Set();
    const add = t => { if (t && !seen.has(t.id)){ seen.add(t.id); picked.push(t); } };
    for (const c of fmtCards.slice(0, 5)) add(c.t);
    for (const f of forced) add(f.t);
    /* 源里含互链的卡不足 5 张：兜底补到 5 张，这些卡只判 A（可见文本不含 [[ ]]） */
    for (const t of merged){ if (picked.length >= 5) break; add(t); }

    const got = skipped('③-s') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessDetailLinks(lang, picked.map(t => t.id));
    if (got === null){ console.log('⏸ 详情页裸互链（' + lang + '）：本进程无法启动 Chrome，此项需外部验证'); manual++; return; }
    if (typeof got === 'string'){
      if (got.indexOf('SKIP:') === 0){ console.log('⏸ 详情页裸互链（' + lang + '）：' + got.slice(5) + '，此项需外部验证'); manual++; }
      else { console.log('✗ 详情页裸互链（' + lang + '）：' + got); fail++; }
      return;
    }
    const bad = [];
    const cover = {};
    for (const P of T21_PATHS) cover[P.key] = { hit: 0, ok: 0 };
    let read = 0, fmtLanded = 0, fmtTotal = 0, plainLanded = 0, plainTotal = 0;
    for (const t of picked){
      const g = (got || []).find(x => x && x.id === t.id);
      if (!g){ bad.push('没读到详情页：' + t.id); continue; }
      read++;
      if (g.err){ bad.push('探针报错（' + t.id + '）：' + g.err); continue; }
      if (g.open || g.close){
        const where = (g.leaks || []).slice(0, 2).map(l => '「' + l.head + '」×' + l.open).join('、');
        bad.push('详情页仍裸露互链（' + t.id + '）：[[ ' + g.open + ' 次、]] ' + g.close + ' 次' + (where ? '，出现在 ' + where : ''));
      }
      const byTerm = new Map();
      for (const r of (g.refs || [])){ if (!byTerm.has(r.t)) byTerm.set(r.t, []); byTerm.get(r.t).push(r); }
      const pageTxt = String(g.txt || '');
      /* ① 走 fmt() 的字段（阶段①口径）：裸链必须落成 span.c-ref 且文本=该 id 词条名 */
      for (const id of t21BareIds(t21FmtStrings(t))){
        fmtTotal++;
        const list = byTerm.get(id) || [];
        const want = nameOf(id);
        if (list.some(r => r.x === want)) fmtLanded++;
        else bad.push('fmt 裸链没落成该 id 的词条名（' + t.id + ' → ' + id + '）：期望「' + want + '」，实测「' + (list[0] ? list[0].x : '（无 span.c-ref）') + '」');
      }
      /* ② 7 条详情页路径：fmt 路径查 span.c-ref，plainLinks 路径查页面文本里出现该词条名 */
      for (const P of T21_PATHS){
        if (P.list) continue;
        const exp = t21PathExpect(t, P);
        if (!exp.length) continue;
        cover[P.key].hit++;
        let allOk = true;
        for (const e of exp){
          const want = e.bare ? nameOf(e.id) : e.text;     /* 裸链落词条名；带 | 的落给定文字 */
          if (e.mode === 'fmt'){
            fmtTotal++;
            const list = byTerm.get(e.id) || [];
            if (list.some(r => r.x === want)) fmtLanded++;
            else { allOk = false; bad.push(P.label + ' 互链没落成该 id 的词条名（' + t.id + ' → ' + e.id + '）：期望「' + want + '」，实测「' + (list[0] ? list[0].x : '（无 span.c-ref）') + '」'); }
          } else {
            plainTotal++;
            if (pageTxt.indexOf(want) >= 0) plainLanded++;
            else { allOk = false; bad.push(P.label + ' 互链没落成纯文本词条名（' + t.id + ' → ' + e.id + '）：页面文本里找不到「' + want + '」'); }
          }
        }
        if (allOk) cover[P.key].ok++;
      }
    }
    /* ③ 第 8 条路径：扫描列表行（在列表页上验） */
    const scanP = T21_PATHS.find(P => P.list);
    const scanHits = merged.filter(t => t21PathExpect(t, scanP).length > 0);
    let scanNote = '扫描列表行源无命中';
    if (scanHits.length){
      const topic = topicOf(scanHits[0]);
      const inTopic = scanHits.filter(t => topicOf(t) === topic);
      const sg = skipped('③-s') ? null : headlessScanRows(lang, topic);
      if (sg === null){ console.log('⏸ 详情页裸互链（' + lang + '）：本进程无法启动 Chrome（列表页探针），此项需外部验证'); manual++; return; }
      if (typeof sg === 'string'){ bad.push('扫描列表页：' + sg); }
      else if (sg.err){ bad.push('扫描列表页探针报错：' + sg.err); }
      else {
        if (sg.open || sg.close) bad.push('扫描列表页仍裸露互链（主题 ' + topic + '）：[[ ' + sg.open + ' 次、]] ' + sg.close + ' 次');
        const rows = new Map((sg.rows || []).map(r => [r.id, r.txt]));
        let hitRows = 0, okRows = 0;
        for (const t of inTopic){
          const rowTxt = rows.get(t.id);
          if (rowTxt === undefined) continue;             /* 该行未渲染（分帧未到）——不判 */
          hitRows++;
          let allOk = true;
          for (const e of t21PathExpect(t, scanP)){
            const want = e.bare ? nameOf(e.id) : e.text;
            plainTotal++;
            if (rowTxt.indexOf(want) >= 0) plainLanded++;
            else { allOk = false; bad.push('扫描列表行互链没落成纯文本词条名（' + t.id + ' → ' + e.id + '）：行文本里找不到「' + want + '」'); }
          }
          if (allOk) okRows++;
        }
        if (!hitRows) bad.push('扫描列表页没读到任何命中行（主题 ' + topic + '）');
        cover[scanP.key].hit = inTopic.length; cover[scanP.key].ok = okRows;
        scanNote = '扫描列表行主题 ' + topic + '（命中 ' + inTopic.length + ' 张、读到 ' + hitRows + ' 行）';
      }
    }
    if (read < picked.length) bad.push('只读到 ' + read + ' / ' + picked.length + ' 张');
    if (picked.length < Math.min(5, merged.length)) bad.push('只抽到 ' + picked.length + ' 张，不足 5 张');
    const coverTxt = T21_PATHS.map(P => P.key + (cover[P.key].hit ? '×' + cover[P.key].hit : '(源无命中)')).join(' ');
    if (bad.length){ console.log('✗ 详情页裸互链（' + lang + '）：' + bad.slice(0, 6).join('；')); fail++; }
    else console.log('✓ 详情页裸互链（' + lang + '）：抽 ' + picked.length + ' 张详情页 ＋ ' + scanNote + '，可见文本 [[ / ]] 各 0 次、' +
      'fmt 裸链 ' + fmtLanded + ' / ' + fmtTotal + ' 处落成可点词条名、plainLinks 裸链 ' + plainLanded + ' / ' + plainTotal +
      ' 处落成纯文本词条名；8 条路径覆盖：' + coverTxt);
  };
  runOne('zh');
  if (termsEn.length) runOne('en');
  else console.log('⏸ 详情页裸互链（英文）：本图鉴无英文分册，跳过');
}

console.log('图鉴 ' + atlas.id + '：失败 ' + fail + ' 项，未验 ' + manual + ' 项');
return { fail, manual };
}

let fail = 0, manual = 0;
for (const atlas of selected){
  try {
    const result = validateAtlas(atlas);
    fail += result.fail; manual += result.manual;
  } catch (e){ console.log('图鉴 ' + atlas.id + ' 校验异常：' + e.message); fail++; }
}

/* ③-o 行为断言（T15 · 2026-12-04 新增，additive）：首页点「更新」必须保持**合集级**。
   来历：首页（body.is-home）点顶栏「更新」时，navLinks 的 `#changelog` 不带 atlas，
   路由把它补成默认图鉴（nev）→ 页面跳进 NEV 上下文（顶栏变 NEV 品牌）。
   但更新日志是**产品级**（五部共用一份总日志），不该把用户带进某一部。
   判据（只看导航之后的 DOM / URL，不看动画时序）：
     A 首页点「更新」→ 顶栏品牌 = 合集名、hash 不含 atlas=、仍是更新日志视图、日志条目 > 0、详情页不可见
     B 深链 `#changelog&atlas=<另一部>` 仍可达、仍是该部（品牌 = 该部简称、hash 带该部 atlas）
     C 在 A 之后切语言 → 仍停在 #changelog、不带走词条、仍是合集级
   产物为单部时合集级语义不启用，本项记为不适用（不计失败、不计未验）。
   ⚠️ 场景必须真的构造起来（先确认落在首页），否则按「未验」计，不做假绿。 */
function headlessHomeChangelogGate(mode){
  if (!fs.existsSync(OUT)) return 'SKIP:产物不存在';
  if (registry.atlases.length < 2) return 'SKIP:单部产物不启用合集级日志';
  const other = registry.atlases.find(a => a.id !== registry.defaultAtlas) || registry.atlases[0];
  const otherShort = String(((readAtlasConfig(CONTENT_ROOT, other) || {}).SITE_META || {}).brandShort || other.id);
  const probe = `
<script>(function(){
  var MODE = '${mode}';
  var OTHER = '${other.id}';
  var out = {};
  function q(s){ return document.querySelector(s); }
  function snap(){
    var nav = q('#navLinks a[data-nav="changelog"]');
    return { hash: location.hash, body: document.body.className,
      short: (document.getElementById('brandShort') || {}).textContent || '',
      suffix: (document.getElementById('brandSuffix') || {}).textContent || '',
      cur: (window.KBAtlas && window.KBAtlas.current) ? window.KBAtlas.current() : null,
      cl: document.querySelectorAll('#topicView .cl-entry').length,
      /* T15 重开（2026-12-05，additive）：顶栏「更新」的 DOM href —— 脏首页场景 D 要断言它不带 atlas */
      navHref: nav ? nav.getAttribute('href') : '',
      /* T15 重开（2026-12-06，additive）：视图内跳部入口数（词条互链 / 涉及词条词卡）——
         合集级日志页（场景 E）必须为 0 */
      termLinks: document.querySelectorAll('#topicView a[href*="term="], #topicView [data-term]').length,
      topicVisible: !document.getElementById('topicView').hidden,
      termVisible: !document.getElementById('termView').hidden };
  }
  function report(){ document.title = 'HOMECL_PROBE:' + JSON.stringify(out); }
  /* 顶栏实际可见的入口（按 data-nav 记）——合集级页面只许露「更新」 */
  function navVisible(){
    var as = document.querySelectorAll('#navLinks a'), list = [];
    for (var i = 0; i < as.length; i++){
      var r = as[i].getBoundingClientRect(), cs = getComputedStyle(as[i]);
      if (r.width > 0 && r.height > 0 && cs.display !== 'none') list.push(as[i].getAttribute('data-nav') || (as[i].textContent || '').trim());
    }
    return list;
  }
  function stepA(){
    out.home = snap();
    var a = q('#navLinks a[data-nav="changelog"]');
    if (!a){ out.err = 'no-nav-link'; return report(); }
    a.click();
    setTimeout(function(){
      out.A = snap();
      var b = document.getElementById('langBtn');
      if (!b){ out.err = 'no-lang-btn'; return report(); }
      b.click();
      setTimeout(function(){
        var opt = q('#langPop [data-langset="en"]');
        if (!opt){ out.err = 'no-lang-opt'; return report(); }
        opt.click();
        setTimeout(function(){ out.C = snap(); report(); }, 1000);
      }, 200);
    }, 1000);
  }
  function stepB(){ setTimeout(function(){ out.B = snap(); report(); }, 1000); }
  /* 场景 E（T15 重开 · 2026-12-05 additive）：首页点「更新」落到**合集级日志页**后，
     顶栏只许露「更新」——不许露「词条 / 自测」（它们的 href 带 atlas，点进去就落进某一部，
     在那一部再点「更新」又变成该部日志；使用者实报）。 */
  function stepE(){
    out.home = snap();
    out.homeNav = navVisible();
    var a = q('#navLinks a[data-nav="changelog"]');
    if (!a){ out.err = 'no-nav-link'; return report(); }
    a.click();
    setTimeout(function(){ out.E = snap(); out.ENav = navVisible(); report(); }, 1200);
  }
  /* 场景 D（T15 重开 · 2026-12-05 additive）：**脏首页**——先逛进另一部（顶栏「更新」的 href 被部视图
     改写成 #changelog&atlas=<部>），再经面板回首页，然后点「更新」。原 ③-o 只验「全新首页」，漏了这条。 */
  function stepD(){
    out.home = snap();
    var stack = document.getElementById('atlasStack');
    if (!stack){ out.err = 'no-atlas-stack'; return report(); }
    stack.click();
    setTimeout(function(){
      var item = document.querySelector('#atlasList .atlas-item[data-atlas="' + OTHER + '"]');
      if (!item){ out.err = 'no-atlas-item'; return report(); }
      item.click();
      setTimeout(function(){
        out.inAtlas = snap();
        stack.click();
        setTimeout(function(){
          var hb = document.getElementById('atlasHomeBtn');
          if (!hb){ out.err = 'no-home-btn'; return report(); }
          hb.click();
          setTimeout(function(){
            out.dirty = snap();
            var a = q('#navLinks a[data-nav="changelog"]');
            if (!a){ out.err = 'no-nav-link'; return report(); }
            a.click();
            setTimeout(function(){ out.D = snap(); report(); }, 1200);
          }, 1500);
        }, 400);
      }, 1800);
    }, 400);
  }
  function start(){ setTimeout(MODE === 'B' ? stepB : (MODE === 'D' ? stepD : (MODE === 'E' ? stepE : stepA)), 800); }
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();<\/script>`;
  const tmp = path.join(getTempDir(), 'jc-homecl-' + mode + '-' + process.pid + '-' + Date.now() + '.html');
  fs.writeFileSync(tmp, fs.readFileSync(OUT, 'utf8').replace('</body>', probe + '</body>'), 'utf8');
  const hash = mode === 'B' ? '#changelog&atlas=' + encodeURIComponent(other.id) + '&lang=zh' : '';
  const r = spawnBrowser(['--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--virtual-time-budget=' + (mode === 'D' ? '26000' : '16000'), '--dump-dom',
    pathToFileURL(tmp).href + hash], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 1024, timeout: 180000 });
  const dom = r.stdout || '';
  try { fs.unlinkSync(tmp); } catch (e){}
  if (r.error && dom.length === 0) return null;
  const m = dom.match(/<title>HOMECL_PROBE:([^<]*)<\/title>/);
  if (!m) return 'SKIP:未抓到探针（Chrome 输出 ' + dom.length + ' 字符）';
  /* --dump-dom 取回的 <title> 是 HTML 转义过的（hash 里的 & 会变成 &amp;），解析前还原。
     注意：不能借用 validateAtlas 内的 decodeProbeTitle —— 它是函数作用域里的声明，本闸门在模块级。 */
  const decoded = m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  try { return JSON.parse(decoded); } catch (e){ return 'SKIP:探针结果解析失败（' + e.message + '）'; }
}
{
  const got = skipped('③-o') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessHomeChangelogGate('A');
  if (got === null){
    console.log('⏸ 行为断言（首页→更新日志合集级）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof got === 'string'){
    if (got.indexOf('单部产物') >= 0) console.log('✓ 行为断言（首页→更新日志合集级）：' + got.slice(5) + '，本项不适用');
    else { console.log('⏸ 行为断言（首页→更新日志合集级）：' + got.slice(5) + '，此项需外部验证'); manual++; }
  } else if (got.err || !got.home || String(got.home.body).indexOf('is-home') < 0){
    console.log('⏸ 行为断言（首页→更新日志合集级）：场景没构造起来（' + (got.err || '未落在首页：' + JSON.stringify(got.home)) + '），此项需外部验证');
    manual++;
  } else {
    const collection = registry.title || '知识图鉴';
    const bad = [];
    const A = got.A || {}, C = got.C || {};
    if (A.short !== collection) bad.push('A 首页点「更新」后顶栏品牌应为合集名「' + collection + '」，实测「' + A.short + '」');
    if (/atlas=/.test(String(A.hash))) bad.push('A 首页点「更新」后 hash 不应带 atlas，实测 ' + A.hash);
    if (String(A.body).indexOf('is-changelog') < 0 || !(A.cl > 0)) bad.push('A 应停在更新日志视图（is-changelog + 条目 > 0），实测 body=' + A.body + '、条目=' + A.cl);
    if (A.termVisible) bad.push('A 不应出现详情页');
    if (!/^#changelog/.test(String(C.hash)) || /atlas=/.test(String(C.hash))) bad.push('C 切语言后应仍停在合集级 #changelog，实测 ' + C.hash);
    if (C.short !== collection) bad.push('C 切语言后顶栏品牌应仍为合集名，实测「' + C.short + '」');
    if (C.termVisible) bad.push('C 切语言不应带走词条（详情页被打开）');
    const gotB = skipped('③-o') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessHomeChangelogGate('B');
    if (gotB === null || typeof gotB === 'string'){
      console.log('⏸ 行为断言（首页→更新日志合集级·B 深链）：' + (gotB === null ? '本进程无法启动 Chrome' : gotB.slice(5)) + '，此项需外部验证');
      manual++;
    } else if (gotB.err || !gotB.B){
      console.log('⏸ 行为断言（首页→更新日志合集级·B 深链）：场景没构造起来（' + (gotB.err || '无快照') + '），此项需外部验证');
      manual++;
    } else {
      const B = gotB.B;
      const other = registry.atlases.find(a => a.id !== registry.defaultAtlas) || registry.atlases[0];
      const otherShort = String(((readAtlasConfig(CONTENT_ROOT, other) || {}).SITE_META || {}).brandShort || other.id);
      if (B.short !== otherShort) bad.push('B 深链 #changelog&atlas=' + other.id + ' 的顶栏品牌应为「' + otherShort + '」，实测「' + B.short + '」');
      if (String(B.hash).indexOf('atlas=' + other.id) < 0) bad.push('B 深链 hash 应保留 atlas=' + other.id + '，实测 ' + B.hash);
      if (!(B.cl > 0)) bad.push('B 深链应显示更新日志条目，实测 ' + B.cl);
      if (bad.length) { console.log('✗ 行为断言（首页→更新日志合集级）：' + bad.join('；')); fail++; }
      else console.log('✓ 行为断言（首页→更新日志合集级）：首页点「更新」→ 品牌「' + A.short + '」、hash ' + A.hash + '、条目 ' + A.cl +
        '；切语言仍停在 ' + C.hash + '；深链 atlas=' + other.id + ' 仍回该部（品牌「' + B.short + '」）');
    }
  }
}

/* ③-o 追加场景 D（T15 重开 · 2026-12-05，additive，既有 A/B/C 断言零改动）：
   **脏首页**——先逛进另一部（顶栏「更新」的 href 被部视图改写成 #changelog&atlas=<部>），
   再经图鉴面板回首页，然后点「更新」：仍必须停在合集级。
   来历：真实 Edge 复现（真实点击与 a.click() 均落进该部日志、品牌变该部），
   而原 ③-o 只验「全新首页点更新」，这条真实路径没被覆盖。 */
{
  const gotD = skipped('③-o') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessHomeChangelogGate('D');
  if (gotD === null){
    console.log('⏸ 行为断言（脏首页→更新日志合集级）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof gotD === 'string'){
    if (gotD.indexOf('单部产物') >= 0) console.log('✓ 行为断言（脏首页→更新日志合集级）：' + gotD.slice(5) + '，本项不适用');
    else { console.log('⏸ 行为断言（脏首页→更新日志合集级）：' + gotD.slice(5) + '，此项需外部验证'); manual++; }
  } else if (gotD.err || !gotD.home || String(gotD.home.body).indexOf('is-home') < 0 ||
             !gotD.inAtlas || String(gotD.inAtlas.body).indexOf('is-home') >= 0 ||
             !gotD.dirty || String(gotD.dirty.body).indexOf('is-home') < 0 || !gotD.D){
    console.log('⏸ 行为断言（脏首页→更新日志合集级）：场景没构造起来（' +
      (gotD.err || JSON.stringify({ home: gotD.home, inAtlas: gotD.inAtlas, dirty: gotD.dirty })) + '），此项需外部验证');
    manual++;
  } else {
    const collection = registry.title || '知识图鉴';
    const D = gotD.D, bad = [];
    if (/atlas=/.test(String(gotD.dirty.navHref || ''))) bad.push('D 回首页后顶栏「更新」href 不应带 atlas，实测 ' + gotD.dirty.navHref);
    if (/atlas=/.test(String(D.hash))) bad.push('D 脏首页点「更新」后 hash 不应带 atlas，实测 ' + D.hash);
    if (D.short !== collection) bad.push('D 脏首页点「更新」后顶栏品牌应为合集名「' + collection + '」，实测「' + D.short + '」');
    if (String(D.body).indexOf('is-changelog') < 0 || !(D.cl > 0)) bad.push('D 应停在更新日志视图（is-changelog + 条目 > 0），实测 body=' + D.body + '、条目=' + D.cl);
    if (D.termVisible) bad.push('D 不应出现详情页');
    if (bad.length){ console.log('✗ 行为断言（脏首页→更新日志合集级）：' + bad.join('；')); fail++; }
    else console.log('✓ 行为断言（脏首页→更新日志合集级）：先逛「' + gotD.inAtlas.short + '」再回首页（href ' + gotD.dirty.navHref +
      '）→ 点「更新」→ 品牌「' + D.short + '」、hash ' + D.hash + '、条目 ' + D.cl);
  }
}

/* ③-o 追加场景 E（T15 重开 · 2026-12-05，additive，既有断言零改动）：
   **合集级日志页的顶栏只许露「更新」**——不许露「词条 / 自测」。
   来历（使用者实报）：首页点「更新」已正确停在合集级，但该页顶栏仍露出「词条 / 自测」（href 带 atlas=），
   点进去就落进某一部（自测页面包屑直接写着该部品牌名），在那一部再点「更新」又变成该部日志。 */
{
  const gotE = skipped('③-o') ? 'SKIP:JC_SKIP 指定跳过（分小批跑）' : headlessHomeChangelogGate('E');
  if (gotE === null){
    console.log('⏸ 行为断言（合集级日志页顶栏只留更新）：本进程无法启动 Chrome，此项需外部验证');
    manual++;
  } else if (typeof gotE === 'string'){
    if (gotE.indexOf('单部产物') >= 0) console.log('✓ 行为断言（合集级日志页顶栏只留更新）：' + gotE.slice(5) + '，本项不适用');
    else { console.log('⏸ 行为断言（合集级日志页顶栏只留更新）：' + gotE.slice(5) + '，此项需外部验证'); manual++; }
  } else if (gotE.err || !gotE.home || String(gotE.home.body).indexOf('is-home') < 0 || !gotE.E || !gotE.ENav){
    console.log('⏸ 行为断言（合集级日志页顶栏只留更新）：场景没构造起来（' +
      (gotE.err || JSON.stringify({ home: gotE.home, E: gotE.E })) + '），此项需外部验证');
    manual++;
  } else {
    const E = gotE.E, bad = [];
    if (String(E.body).indexOf('is-collection') < 0) bad.push('E 应停在合集级日志页（body 带 is-collection），实测 body=' + E.body);
    const extra = (gotE.ENav || []).filter(k => k !== 'changelog');
    if (extra.length) bad.push('E 合集级日志页顶栏只许露「更新」，实测还露出：' + extra.join(' / '));
    if (E.termLinks > 0) bad.push('E 合集级日志页不应提供跳部入口（词条互链 / 涉及词条词卡），实测 ' + E.termLinks + ' 个');
    if (/atlas=/.test(String(E.hash))) bad.push('E 合集级日志页 hash 不应带 atlas，实测 ' + E.hash);
    if (bad.length){ console.log('✗ 行为断言（合集级日志页顶栏只留更新）：' + bad.join('；')); fail++; }
    else console.log('✓ 行为断言（合集级日志页顶栏只留更新）：首页顶栏 ' + JSON.stringify(gotE.homeNav) +
      ' → 点「更新」后顶栏 ' + JSON.stringify(gotE.ENav) + '、跳部入口 ' + E.termLinks + ' 个、hash ' + E.hash + '、条目 ' + E.cl);
  }
}

if (fail === 0 && manual === 0) console.log('=== 校验全部通过（' + selected.length + ' 部图鉴） ===');
else console.log('=== 校验未全验：失败 ' + fail + ' 项，未验 ' + manual + ' 项 ===');
/* v1.1.5（续 20 修复·F8）：退出码三分 —— 0 全绿 / 1 有硬失败 / 2 严格模式下有未在本机验证的项。
   默认行为与 v1.1.4 完全一致（manual > 0 仍是 0），所以 ubuntu CI 不受影响；
   要「退出码 0 就等于真检过」就加 --strict（或 JC_STRICT=1）。 */
if (STRICT && fail === 0 && manual > 0){
  console.log('严格模式：' + manual + ' 项未在本机验证（本进程起不了 Chrome）——退出码 2（非 1：不是检失败，是没检成）');
  process.exit(2);
}
process.exit(fail === 0 ? 0 : 1);
