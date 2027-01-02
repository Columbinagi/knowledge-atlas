import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { parseKnowledgeDir, parseChangelogMd, deepEqual } from './lib-md.mjs';
import { loadTechReqMap, attachTechReq } from './lib-tech-req.mjs';
import { loadMergeRules } from './lib-merge.mjs';

const SLUG = /^[a-z0-9][a-z0-9-]{0,63}$/;
const isSlug = value => typeof value === 'string' && SLUG.test(value);
const MAX_ATLASES = 8;
const MAX_BYTES = 64 * 1024 * 1024; /* 2026-11-26 使用者拍板 20 → 24 MiB，2026-11-27 确认提至 30 MiB，2026-11-28 使用者拍板提至 40 MiB，2026-12-06 预授权、T9 第 0 步提至 64 MiB（PRD §六 2026-11-29 行）。起因：电机全库 L3 返工后产物 22,463,247 B 超 20 MiB；使用者的目标是「做成知识库」，要求容量留足余量，不要束手束脚。40 MiB 的依据：三部待加深 1250 张按 nev L3 加深实测增量（4,246.5 B/对，2026-11-27 那次 110 张加深；这不是密度——nev 一对中英卡实际密度 48,465 B/对，2026-12-01 订正）约 +5.3 MB，留到第 8 部仍有余量。64 MiB 的依据：T9 材料部英文分册 924 张按中英字节比 1.205 估约 +9.31 MB，产物约 43.6 MB＝64 MiB 的 65%；上限只是「放得下」的闸门，不是性能承诺 */

export function atlasContentDir(contentDir, entry) {
  if (!entry || !isSlug(entry.id) || entry.contentRoot !== '图鉴/' + entry.id) {
    throw new Error('图鉴内容目录必须为 图鉴/<id>');
  }
  const root = fs.realpathSync(contentDir);
  const target = fs.realpathSync(path.join(root, entry.contentRoot));
  const relative = path.relative(root, target);
  if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
    throw new Error('图鉴内容目录越出 content：' + entry.id);
  }
  return target;
}

function rejectLinkedFiles(dir) {
  for (const name of fs.readdirSync(dir)) {
    const file = path.join(dir, name), stat = fs.lstatSync(file);
    if (stat.isSymbolicLink()) throw new Error('图鉴内不允许符号链接：' + name);
    if (stat.isDirectory()) rejectLinkedFiles(file);
  }
}

/* digits 是「最小宽度」（不足补零，超出按实际位数写），不是硬位数——材料图鉴就是
   010 / 100 / 1000 / 2014 混排；max 才是该部的容量上限。 */
const DEFAULT_NUMBERING = Object.freeze({ digits: 3, step: 5, max: 999 });
export function normalizeNumbering(raw, id) {
  const n = (raw && typeof raw === 'object') ? raw : {};
  const digits = n.digits === undefined ? DEFAULT_NUMBERING.digits : n.digits;
  const step = n.step === undefined ? DEFAULT_NUMBERING.step : n.step;
  const max = n.max === undefined ? Math.pow(10, digits) - 1 : n.max;
  if (!Number.isInteger(digits) || digits < 1 || digits > 6) throw new Error('编号最小宽度必须为 1—6 的整数：' + id);
  if (!Number.isSafeInteger(step) || step < 1) throw new Error('编号步长必须为正整数：' + id);
  if (!Number.isSafeInteger(max) || max < step) throw new Error('编号上限必须为不小于步长的整数：' + id);
  return { digits, step, max };
}

export function readAtlasRegistry(contentDir) {
  const file = path.join(contentDir, '图鉴清单.json');
  const registry = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (registry.schemaVersion !== 1 || !isSlug(registry.collectionId || '')) {
    throw new Error('图鉴清单 schemaVersion / collectionId 无效');
  }
  if (!Number.isInteger(registry.maxAtlases) || registry.maxAtlases < 1 || registry.maxAtlases > MAX_ATLASES ||
      !Number.isInteger(registry.maxBytes) || registry.maxBytes < 1 || registry.maxBytes > MAX_BYTES) {
    throw new Error('图鉴上限必须为1—8部，文件上限必须为1—' + MAX_BYTES + '字节');
  }
  if (!Array.isArray(registry.atlases) || !registry.atlases.length || registry.atlases.length > registry.maxAtlases) {
    throw new Error('图鉴数量为空或超过上限');
  }
  const ids = new Set(), dirs = new Set(), codes = new Set();
  for (const entry of registry.atlases) {
    if (!entry || !isSlug(entry.id || '') || ids.has(entry.id)) throw new Error('图鉴id无效或重复');
    if (!/^#[0-9a-f]{6}$/i.test(entry.color || '') || !isSlug(entry.mark || '')) {
      throw new Error('图鉴身份色或图形键无效：' + entry.id);
    }
    /* 2026-11-07：图鉴代号是卡片 ID 的第一段（如 1-06-015），注册时定死、只增不改、不复用。
       1—99 足够五部；用整数而不是 slug，是为了 ID 可排序、可跨项目对齐。 */
    if (!Number.isInteger(entry.code) || entry.code < 1 || entry.code > 99) {
      throw new Error('图鉴代号必须为1—99的整数：' + entry.id);
    }
    if (codes.has(entry.code)) throw new Error('图鉴代号重复：' + entry.code);
    codes.add(entry.code);
    /* 2026-11-14：把编号规则规整到登记项上，后续脚本统一读 entry.numbering。 */
    entry.numbering = normalizeNumbering(entry.numbering, entry.id);
    const dir = atlasContentDir(contentDir, entry);
    rejectLinkedFiles(dir);
    const key = process.platform === 'win32' ? dir.toLowerCase() : dir;
    if (dirs.has(key)) throw new Error('图鉴内容目录重复：' + entry.id);
    ids.add(entry.id); dirs.add(key);
  }
  if (!ids.has(registry.defaultAtlas)) throw new Error('默认图鉴不在清单内');
  return registry;
}

/** 产物文件名：**合集优先**（图鉴清单.json 的 `outFile`），其次该部 SITE_META.outFile / brandName / pageTitle。
 *  为什么要有合集层：一个文件装多部图鉴时，文件名属于「合集」而不是默认图鉴——
 *  2026-11-14 之前取默认图鉴品牌，产物就叫「新能源汽车知识图鉴.html」，第二部进来后名不副实。
 *  非法文件名字符统一替换为 '-'，避免品牌名里的斜杠、冒号把输出路径写坏。 */
export function outputFileName(atlas, registry) {
  const meta = (atlas && atlas.SITE_META) || {};
  const raw = (registry && registry.outFile) || meta.outFile || meta.brandName || meta.pageTitle || 'knowledge-atlas';
  /* 合集 outFile 允许直接写「知识图鉴.html」；已有扩展名就不再补一次（否则会得到 .html.html） */
  const trimmed = String(raw).replace(/\.html?$/i, '');
  const safe = trimmed.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-').trim();
  return (safe || 'knowledge-atlas') + '.html';
}

export function selectAtlas(registry, id, { requireExplicit = false } = {}) {
  if (!id && requireExplicit && registry.atlases.length > 1) {
    throw new Error('多图鉴写操作必须指定 --atlas=<id>');
  }
  const wanted = id || registry.defaultAtlas;
  const entry = registry.atlases.find(item => item.id === wanted);
  if (!entry) throw new Error('图鉴不存在：' + wanted);
  return entry;
}

export function readAtlasConfig(contentDir, entry) {
  const file = path.join(atlasContentDir(contentDir, entry), '站点配置.js');
  const raw = fs.readFileSync(file, 'utf8');
  const a = raw.indexOf('↓↓↓↓↓↓'), b = raw.indexOf('↑↑↑↑↑↑');
  if (a < 0 || b <= a) throw new Error(entry.id + ' 站点配置缺少数据区标记');
  const start = raw.indexOf('\n', a) + 1;
  const end = raw.lastIndexOf('\n/*', b) + 1;
  if (!start || end <= start) throw new Error(entry.id + ' 数据区标记顺序异常');
  const context = vm.createContext({});
  vm.runInContext(raw.slice(start, end), context, { filename: file, timeout: 1000 });
  const config = {};
  for (const key of ['SITE_META', 'TOPICS', 'DEFAULT_TOPIC', 'CATEGORIES']) config[key] = context[key];
  if (!config.SITE_META || !Array.isArray(config.TOPICS) || !Array.isArray(config.CATEGORIES) ||
      !config.TOPICS.some(topic => topic.id === config.DEFAULT_TOPIC)) {
    throw new Error(entry.id + ' 配置不完整或默认主题不存在');
  }
  /* 2026-11-07：主题代号是卡片 ID 的第二段（两位数字，01—99），写在 TOPICS 里跟着主题走。
     必须有、且唯一——以后重排主题顺序也不会改变已经发出去的 ID。 */
  const topicCodes = new Set();
  for (const topic of config.TOPICS) {
    if (!/^\d{2}$/.test(topic.code || '') || topicCodes.has(topic.code)) {
      throw new Error(entry.id + ' 主题代号必须为两位数字且唯一：' + (topic.id || '?'));
    }
    topicCodes.add(topic.code);
  }
  return JSON.parse(JSON.stringify(config));
}

/* ---------- T40 发现层：搜索同义词/别名表（查询侧扩展，不改卡片） ----------
   源文件 content/同义词表.md（可缺：缺文件 = 空表，派生项目与回归夹具不受影响）。
   格式契约（见该文件头部）：一行一组、组内用「|」分隔；# 开头是标题/注释、> 开头是说明，都不解析；
   每组至少 2 个词；同一个词（按「小写 + 去首尾空白」归一）只能出现在一组里——重复即抛错，
   宁可停机也不猜该合并哪两组（合并会让一组无声膨胀，误召回范围失控）。 */
export const SYNONYM_FILE = '同义词表.md';
export function loadSynonyms(contentDir) {
  const file = path.join(contentDir, SYNONYM_FILE);
  if (!fs.existsSync(file)) return [];
  let text = fs.readFileSync(file, 'utf8');
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  const groups = [], owner = new Map(), lines = text.replace(/\r\n/g, '\n').split('\n');
  const bad = (ln, msg) => { throw new Error(SYNONYM_FILE + ':' + ln + '：' + msg); };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim(), ln = i + 1;
    if (!line || line.startsWith('#') || line.startsWith('>')) continue;
    if (line.indexOf('|') < 0) bad(ln, '数据行必须用「|」分隔词条：' + line.slice(0, 40));
    const items = line.split('|').map(s => s.trim()).filter(Boolean);
    if (items.length < 2) bad(ln, '每组至少 2 个词条（当前 ' + items.length + ' 个）');
    const seen = new Set();
    for (const item of items) {
      if (item.length > 40) bad(ln, '词条过长（>40 字符）：' + item.slice(0, 40));
      const key = item.toLowerCase();
      if (seen.has(key)) bad(ln, '组内重复词条：' + item);
      if (owner.has(key)) bad(ln, '词条「' + item + '」已在第 ' + owner.get(key) + ' 行出现，跨组重复');
      seen.add(key); owner.set(key, ln);
    }
    groups.push(items);
  }
  return groups;
}

/* T50（2027-01-02）：构建期生成按图鉴分组的别名索引（源：content/检索/同义词.json）。
   规则：别名去首尾空白后与本卡标题完全相同的条目跳过（任务书 307 条）；其余别名按
   「去首尾空白 + 合并空白 + 小写」归一为查询键，映射到该图鉴内的本地卡片 id（去掉图鉴前缀）。
   索引只含轻量展示字段（name / nameEn），供「本部无结果 → 其他图鉴别名回退」渲染最小卡片；
   缺文件（派生项目/测试夹具）时返回空索引，不影响构建。 */
export const ALIAS_FILE = '同义词.json';
export function loadAliasIndex(contentDir, atlases) {
  const empty = { version: 1, skippedTitleCount: 0, atlases: {} };
  const file = path.join(contentDir, '检索', ALIAS_FILE);
  if (!fs.existsSync(file)) return empty;
  let raw;
  try { raw = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) { throw new Error(ALIAS_FILE + ' 解析失败：' + e.message); }
  if (!Array.isArray(raw)) throw new Error(ALIAS_FILE + ' 格式必须为数组');
  const index = { version: 1, skippedTitleCount: 0, atlases: {} };
  const owners = {}, pos = {}, aliasCards = {}, atlasIds = [];
  /* T50 紧凑形（首屏 ≤1 MB 硬线）：cards 用数组 [[id, name, nameEn?], ...]，下标即卡号；
     aliases 的键映射卡号：单卡存数字，多卡存数字数组。相比对象写法省下约 12 万字节。 */
  for (const atlas of atlases || []) {
    atlasIds.push(atlas.id);
    owners[atlas.id] = {}; pos[atlas.id] = {}; aliasCards[atlas.id] = [];
    const terms = atlas.KB_TERMS || [];
    for (let i = 0; i < terms.length; i++) {
      const term = terms[i];
      owners[atlas.id][term.id] = term;
      pos[atlas.id][term.id] = i;
      const row = [term.id, term.name || ''];
      if (term.nameEn) row.push(term.nameEn);
      aliasCards[atlas.id].push(row);
    }
    index.atlases[atlas.id] = { cards: aliasCards[atlas.id], aliases: {} };
  }
  /* 图鉴 id 可能带连字符：按最长 id 前缀匹配 cardId，剩余部分才是本地卡 id。 */
  const byLength = atlasIds.slice().sort((a, b) => b.length - a.length);
  const normAlias = s => String(s == null ? '' : s).replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ').toLowerCase();
  for (const row of raw) {
    if (!row || typeof row !== 'object') continue;
    const cardId = String(row.cardId || '');
    let aid = '';
    for (const id of byLength){ if (cardId.indexOf(id + '-') === 0){ aid = id; break; } }
    if (!aid) continue;
    const local = cardId.slice(aid.length + 1);
    const owner = owners[aid][local];
    if (!owner) continue;
    const box = index.atlases[aid], title = String(owner.name || row.term || '').replace(/^\s+|\s+$/g, '');
    for (const rawAlias of (Array.isArray(row.aliases) ? row.aliases : [])) {
      const alias = String(rawAlias == null ? '' : rawAlias).replace(/^\s+|\s+$/g, '');
      if (!alias) continue;
      if (alias === title){ index.skippedTitleCount++; continue; }
      const key = normAlias(alias);
      if (key.length < 2) continue;
      const num = pos[aid][local];
      const cur = box.aliases[key];
      if (cur === undefined) box.aliases[key] = num;
      else if (typeof cur === 'number'){ if (cur !== num) box.aliases[key] = [cur, num]; }
      else if (cur.indexOf(num) < 0) cur.push(num);
    }
  }
  return index;
}

export function loadAtlasLibrary(contentDir, { templatePath, changelog } = {}) {
  const registry = readAtlasRegistry(contentDir);
  const mergeRules = loadMergeRules(templatePath);
  /* T40：同义词表是合集级（一次读入，五部共用），与图鉴注册表同源目录。 */
  const synonyms = loadSynonyms(contentDir);
  const atlases = registry.atlases.map(entry => {
    const dir = atlasContentDir(contentDir, entry);
    const config = readAtlasConfig(contentDir, entry);
    /* 2026-11-07：卡号在各主题内重复，读库时按「主题声明序 + 卡号」排，
       保证词条数组的顺序与站点目录顺序一致，不受文件名遍历顺序影响。
       主题以分类为准（与引擎 topicOfTerm 同口径）。 */
    const topicOrder = config.TOPICS.map(topic => topic.id);
    const topicOf = term => {
      const cat = config.CATEGORIES.find(item => item.id === term.cat);
      return cat ? cat.topic : (term.topic || config.DEFAULT_TOPIC);
    };
    /* 2026-11-14：更新日志改为**产品级**——三处源日志由 engineering/汇总日志.mjs 合成
       content/更新日志.md，所有图鉴共用这一份；合集缺失时回退读该部旧日志（兼容老派生项目）。 */
    const log = name => {
      const coll = path.join(contentDir, name);
      if (fs.existsSync(coll)) return parseChangelogMd(fs.readFileSync(coll, 'utf8'));
      const file = path.join(dir, name);
      return fs.existsSync(file) ? parseChangelogMd(fs.readFileSync(file, 'utf8')) : null;
    };
    const english = parseKnowledgeDir(path.join(dir, '知识库-en'), { optional: true, allowStageLess: true, topicOrder, topicOf });
    const zhTerms = parseKnowledgeDir(path.join(dir, '知识库'), { topicOrder, topicOf });
    /* T33（2026-12-17）：工程图技术要求（材料图鉴专用数据，目录可暂缺）——
       双语收缩（2026-12-20）：只读中文目录挂到中文词条；技术要求-en 不再进入英文视图与产物。 */
    attachTechReq(zhTerms, loadTechReqMap(dir, 'zh'));
    /* 双语收缩（2026-12-20）：英文只保留标题/简介/标签/题干与选项，技术要求和长文一律回退中文底卡；
       在构建入口先裁剪 KB_TERMS_EN，让英文长文、英文图解与英文技术要求不再进入产物。 */
    const englishKept = english.length ? english.map(term => mergeRules.contractEnTerm(term)) : [];
    return {
      id: entry.id, code: entry.code, color: entry.color, mark: entry.mark,
      ...config,
      KB_TERMS: zhTerms,
      KB_TERMS_EN: englishKept.length ? englishKept : null,
      CHANGELOG: changelog ?? log('更新日志.md'),
      /* 双语收缩（2026-12-20）：更新日志只中文，不再加载英文镜像 */
      CHANGELOG_EN: null
    };
  });
  /* T50：别名索引由内容源构建期生成，随合集库（v1 全量 / v2 壳顶层）一起下发；模板只读此索引。 */
  const aliasIndex = loadAliasIndex(contentDir, atlases);
  return {
    schemaVersion: registry.schemaVersion, collectionId: registry.collectionId,
    defaultAtlas: registry.defaultAtlas, maxAtlases: registry.maxAtlases,
    maxBytes: registry.maxBytes,
    /* T40：搜索同义词/别名表（查询侧扩展；缺文件时为空数组）。 */
    synonyms,
    aliasIndex,
    /* 2026-11-14：合集层信息（标题 / 产物名）。多部共用一个文件时，产物名与分享卡属于合集，不属于默认图鉴。 */
    title: registry.title || '', outFile: registry.outFile || '',
    atlases
  };
}

/* 产物数据区的文本转义：< → \u003c 让脚本块里不可能出现 </script；U+2028 / U+2029 是 JS 字符串字面量里的非法换行。
   声明（var ATLAS_LIBRARY）与数据岛共用这一套，保证两处口径一致。 */
const escapeJson = text => text.replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

/* ---------- B5 按需解析（2026-12-03）：产物数据区 v2 ----------
   v1：五部全量卡片（≈31.5 MB）作为一个 JS 对象字面量注入，浏览器启动时一次性解析求值。
   v2 拆成三件，启动只求值轻清单，卡片正文用到才解析：
     · 轻清单 KB_TERMS / KB_TERMS_EN —— 每卡只留搜索 / 扫描 / 卡片壳要用的轻字段（MANIFEST_KEYS ＋ secH / confNames），
       与 loadAtlasLibrary 的词条同序、同名；
     · 数据岛 —— <script type="text/plain" id="atlasSrc">，每张卡的完整 JSON 原文逐张拼接，浏览器只当文本节点；
     · 偏移索引 KB_INDEX / KB_INDEX_EN —— [{id, off, len}]，与各自清单同序；off / len 是岛文本里的 JS 字符串下标。
   日志 CHANGELOG / CHANGELOG_EN：各部一致时升为 ATLAS_LIBRARY 顶层一份（产品级语义的物理归一，本项目即此）；
   各部不同时仍留在各部（派生项目回退读各部旧日志）。引擎两种形状都认：先顶层、后本部。
   兼容：单参 serializeAtlasLibrary(library) 仍输出 v1 全量字面量（engineering/多图鉴测试.mjs 钉住此行为，
   引擎也保留 schemaVersion 1 分支）；拼合显式传 { schemaVersion: 2 }。 */
const MANIFEST_KEYS = ['id', 'name', 'nameEn', 'aliases', 'cat', 'topic', 'scenario', 'definition', 'defNote'];
export const ATLAS_DATA_MARKER = '<!--ATLAS_DATA-->';
export const ATLAS_ISLAND_ID = 'atlasSrc';
/* 轻清单项：字段表由 B5 方案 §2.1 定死；secH = 各节标题，confNames = 各混淆项名（搜索语料要用） */
export function manifestOf(term){
  const out = {};
  for (const key of MANIFEST_KEYS) if (term[key] !== undefined) out[key] = term[key];
  if (term.sections) out.secH = term.sections.map(section => section.h);
  if (term.confusions) out.confNames = term.confusions.map(item => item.name);
  /* T40 发现层（2026-12-31）：两个**派生**轻字段，只从现有字段算，不改卡片、不新增内容标签——
     · reqScenes = 技术要求各节名（含「通用」）：发现视图的「场景」分面与材料卡的工艺推断都读它；
     · hasQuiz   = 该卡有没有选择题：详情页「相关题目」用它挑同类中带题目的卡（题目正文在数据岛，不进清单）。
     校验.mjs 用同一个 manifestOf() 投影比对（:424-426），两边同源 ⇒ 不会因为多这两个字段而红。 */
  if (term.techReq && Array.isArray(term.techReq.sections)) {
    const names = term.techReq.sections.map(section => section && section.name).filter(Boolean);
    if (names.length) out.reqScenes = names;
  }
  if (term.quiz && Array.isArray(term.quiz.options) && term.quiz.options.length) out.hasQuiz = true;
  return out;
}
/* 把一组完整卡片拆成「轻清单 ＋ 索引」，卡片 JSON 原文追加到 island（{ parts, length }）。 */
function compactTerms(terms, island){
  const list = [], index = [];
  for (const term of terms || []){
    const json = escapeJson(JSON.stringify(term));
    list.push(manifestOf(term));
    index.push({ id: term.id, off: island.length, len: json.length });
    island.parts.push(json);
    island.length += json.length;
  }
  return { list, index };
}
/* v1 完整库 → v2「轻清单 ＋ 索引 ＋ 数据岛」。纯函数：拼合产出产物，校验用它对照。 */
export function compactAtlasLibrary(library){
  const island = { parts: [], length: 0 };
  /* 日志：各部一致（本项目：拼合只读同一份总日志）→ 升顶层一份；不一致（派生项目回退读各部旧日志）→ 保留在各部。
     两种形状引擎都认（先顶层、后本部），不丢任何一条。 */
  const first = library.atlases[0];
  const sameLog = library.atlases.every(atlas =>
    deepEqual(atlas.CHANGELOG, first.CHANGELOG) && deepEqual(atlas.CHANGELOG_EN, first.CHANGELOG_EN));
  const atlases = library.atlases.map(atlas => {
    const zh = compactTerms(atlas.KB_TERMS, island), en = compactTerms(atlas.KB_TERMS_EN, island);
    const out = {
      id: atlas.id, code: atlas.code, color: atlas.color, mark: atlas.mark,
      SITE_META: atlas.SITE_META, TOPICS: atlas.TOPICS, DEFAULT_TOPIC: atlas.DEFAULT_TOPIC, CATEGORIES: atlas.CATEGORIES,
      KB_TERMS: zh.list, KB_TERMS_EN: en.list.length ? en.list : null,
      KB_INDEX: zh.index, KB_INDEX_EN: en.list.length ? en.index : null
    };
    if (!sameLog){ out.CHANGELOG = atlas.CHANGELOG; out.CHANGELOG_EN = atlas.CHANGELOG_EN; }
    return out;
  });
  return {
    island: island.parts.join(''),
    library: {
      schemaVersion: 2, collectionId: library.collectionId, defaultAtlas: library.defaultAtlas,
      maxAtlases: library.maxAtlases, maxBytes: library.maxBytes, title: library.title || '', outFile: library.outFile || '',
      /* T40：同义词表随合集走（线上拆包版也留在壳里，不进清单/数据块）。 */
      synonyms: library.synonyms || [],
      aliasIndex: library.aliasIndex || { version: 1, skippedTitleCount: 0, atlases: {} },
      ...(sameLog ? { CHANGELOG: first.CHANGELOG, CHANGELOG_EN: first.CHANGELOG_EN } : {}),
      atlases
    }
  };
}
/* 数据岛标签：id 固定（引擎按 id 取文本），内容紧贴标签不留空白，保证 textContent 与拼合时的偏移一致 */
export function atlasIslandTag(library){
  return '<script type="text/plain" id="' + ATLAS_ISLAND_ID + '">' + compactAtlasLibrary(library).island + '</script>';
}
export function serializeAtlasLibrary(library, opts){
  if (!opts || Number(opts.schemaVersion || 1) === 1){
    return 'var ATLAS_LIBRARY = ' + escapeJson(JSON.stringify(library)) + ';\n';
  }
  return 'var ATLAS_LIBRARY = ' + escapeJson(JSON.stringify(compactAtlasLibrary(library).library)) + ';\n';
}
