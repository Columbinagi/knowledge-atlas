#!/usr/bin/env node
// T49 检索数据自校验与批次辅助脚本（仅依赖 Node 内置模块）
// 用法：
//   node content/检索/校验.mjs                      # 全量自检 V1-V5 + 覆盖/一致性/done/合并
//   node content/检索/校验.mjs --batch B1           # 单批内容自检（done 未写也可）
//   node content/检索/校验.mjs --mark-done B1       # 单批自检通过后原子写 done 标记（.tmp 再改名）
//   node content/检索/校验.mjs --digest B1 [--from 1 --to 80]  # 输出批次卡片摘要（JSON）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const SEARCH_DIR = path.join(ROOT, 'content', '检索');
const BATCH_DIR = path.join(SEARCH_DIR, '批次');
const ATLAS_DIR = path.join(ROOT, 'content', '图鉴');

const ATLASES = [
  { id: 'mat', name: '材料', batches: ['B1', 'B2', 'B3', 'B4'], minAliases: 2400, expectedCards: 924 },
  { id: 'craft', name: '工艺', batches: ['B5'], minAliases: 500, expectedCards: 166 },
  { id: 'motor', name: '电机', batches: ['B6'], minAliases: 600, expectedCards: 199 },
  { id: 'elec', name: '汽车电子', batches: ['B7'], minAliases: 400, expectedCards: 160 },
  { id: 'nev', name: '新能源汽车', batches: ['B8'], minAliases: 300, expectedCards: 110 }
];

const BATCH_META = {
  B1: { atlas: 'mat', index: 1, cards: 231, positiveMin: 315, negativeMin: 29 },
  B2: { atlas: 'mat', index: 2, cards: 231, positiveMin: 315, negativeMin: 29 },
  B3: { atlas: 'mat', index: 3, cards: 231, positiveMin: 315, negativeMin: 29 },
  B4: { atlas: 'mat', index: 4, cards: 231, positiveMin: 315, negativeMin: 29 },
  B5: { atlas: 'craft', index: 1, cards: 166, positiveMin: 225, negativeMin: 25 },
  B6: { atlas: 'motor', index: 1, cards: 199, positiveMin: 270, negativeMin: 28 },
  B7: { atlas: 'elec', index: 1, cards: 160, positiveMin: 215, negativeMin: 24 },
  B8: { atlas: 'nev', index: 1, cards: 110, positiveMin: 150, negativeMin: 20 }
};
const BATCH_ORDER = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8'];
const TOTAL_CARDS = 1559;
const MIN_TOTAL_UNIQUE_ALIASES = 4000;
const MIN_TOTAL_QUERIES = 2200;
const MIN_TOTAL_NEGATIVES = 200;

function norm(s) {
  return String(s).toLowerCase().replace(/\s+/g, '');
}
function normQuery(s) {
  return String(s).normalize('NFKC').toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[，。、？！；：,.?!;:'"“”‘’（）()【】\[\]《》<>—\-_/\\|~·]/g, '');
}
function stripTrailingGloss(s) {
  let out = s.trim();
  let prev;
  do {
    prev = out;
    out = out.replace(/\s*[（(][^（）()]*[）)]\s*$/, '').trim();
  } while (out !== prev);
  return out.replace(/^[-*•]\s*/, '').replace(/[。；;，,]+$/, '').trim();
}
function splitAliasCells(raw) {
  const out = [];
  let cur = '';
  let depth = 0;
  for (const ch of String(raw)) {
    if (ch === '（' || ch === '(') depth += 1;
    if ((ch === '）' || ch === ')') && depth > 0) depth -= 1;
    const isSep = depth === 0 && ('、,，;；/|｜\n\r'.includes(ch));
    if (isSep) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function parseAliasSection(md, lines) {
  const i = lines.findIndex((l) => /^###\s*别名\s*$/.test(l));
  if (i < 0) return { rawText: '', rawParts: [] };
  let j = i + 1;
  const sec = [];
  while (j < lines.length && !/^#{2,3}\s/.test(lines[j])) {
    sec.push(lines[j]);
    j += 1;
  }
  const rawText = sec.join('\n').trim();
  const parts = splitAliasCells(rawText);
  const rawParts = parts.map((p) => {
    const clean = stripTrailingGloss(p);
    return { raw: p, clean, norm: norm(clean) };
  });
  return { rawText, rawParts };
}
function extractSection(md, title) {
  const lines = md.split(/\r?\n/);
  const i = lines.findIndex((l) => new RegExp('^###\\s*' + title + '\\s*$').test(l));
  if (i < 0) return '';
  const sec = [];
  let j = i + 1;
  while (j < lines.length && !/^#{2,3}\s/.test(lines[j])) {
    sec.push(lines[j]);
    j += 1;
  }
  return sec.join('\n').trim();
}
function topicOrder(atlas) {
  try {
    const cfg = fs.readFileSync(path.join(ATLAS_DIR, atlas, '站点配置.js'), 'utf8');
    const m = cfg.match(/var\s+TOPICS\s*=\s*\[([\s\S]*?)\];/);
    if (!m) return [];
    const ids = [];
    for (const mm of m[1].matchAll(/\{id:\s*['"]([^'"]+)['"]/g)) ids.push(mm[1]);
    return ids;
  } catch {
    return [];
  }
}
function walkMd(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) out.push(...walkMd(full));
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}
function parseCard(file, atlas) {
  const md = fs.readFileSync(file, 'utf8');
  const lines = md.split(/\r?\n/);
  const hm = md.match(/^##\s+(\d+)\.\s+(.+?)\s*$/m);
  if (!hm) throw new Error('缺少 "## <编号>. <标题>" 标题行：' + path.relative(ROOT, file));
  const numRaw = hm[1];
  const title = hm[2].trim();
  const idm = md.match(/^-\s*id:\s*`([^`]+)`\s*$/m);
  if (!idm) throw new Error('缺少 "- id: `...`"：' + path.relative(ROOT, file));
  const topicM = md.match(/^-\s*主题:\s*`([^`]+)`\s*$/m);
  const nameEnM = md.match(/^-\s*英文名:\s*(.+?)\s*$/m);
  const id = idm[1].trim();
  const topic = topicM ? topicM[1].trim() : '';
  const nameEn = nameEnM ? nameEnM[1].trim() : '';
  const { rawText, rawParts } = parseAliasSection(md, lines);
  const evidenceText = norm(title + ' ' + nameEn + '\n' + md);
  for (const p of rawParts) {
    p.evidence = !!p.norm && evidenceText.includes(p.norm);
  }
  return {
    atlas,
    id,
    cardId: atlas + '-' + id,
    num: numRaw,
    numSort: Number.isFinite(Number(numRaw)) ? Number(numRaw) : NaN,
    term: title,
    nameEn,
    topic,
    file,
    md,
    evidenceText,
    aliasesRawText: rawText,
    rawParts,
    definition: extractSection(md, '是什么').replace(/[#>*`]/g, '').replace(/\s+/g, ' ').trim()
  };
}
function buildCards() {
  const byAtlas = {};
  const all = [];
  for (const a of ATLASES) {
    const dir = path.join(ATLAS_DIR, a.id, '知识库');
    const files = walkMd(dir);
    const cards = files.map((f) => parseCard(f, a.id));
    const ids = new Set(cards.map((c) => c.cardId));
    if (ids.size !== cards.length) throw new Error('卡片 cardId 重复：' + a.id);
    // topic 声明序 + 编号顺序；mat 按此序四等分；其余图鉴整部一批
    const order = topicOrder(a.id);
    const rank = (t) => {
      const i = order.indexOf(t);
      return i >= 0 ? i : 1000;
    };
    cards.sort((x, y) => {
      const rx = rank(x.topic), ry = rank(y.topic);
      if (rx !== ry) return rx - ry;
      if (x.topic !== y.topic) return x.topic.localeCompare(y.topic);
      if (!Number.isNaN(x.numSort) && !Number.isNaN(y.numSort) && x.numSort !== y.numSort) return x.numSort - y.numSort;
      if (x.num !== y.num) return x.num.localeCompare(y.num);
      return x.id.localeCompare(y.id);
    });
    if (cards.length !== a.expectedCards) throw new Error(a.id + ' 卡片数异常：' + cards.length + '，期望 ' + a.expectedCards);
    byAtlas[a.id] = cards;
    all.push(...cards);
  }
  const batches = {};
  for (const meta of ATLASES) {
    const cards = byAtlas[meta.id];
    if (meta.batches.length === 1) {
      batches[meta.batches[0]] = cards;
    } else {
      const n = meta.batches.length;
      const per = Math.floor(cards.length / n);
      for (let i = 0; i < n; i += 1) {
        batches[meta.batches[i]] = cards.slice(i * per, i === n - 1 ? cards.length : (i + 1) * per);
      }
    }
  }
  for (const b of BATCH_ORDER) {
    if (batches[b].length !== BATCH_META[b].cards) {
      throw new Error(b + ' 分组张数异常：' + batches[b].length + '，期望 ' + BATCH_META[b].cards);
    }
  }
  const byId = new Map(all.map((c) => [c.cardId, c]));
  return { all, byAtlas, batches, byId };
}
function supplementSeed(card) {
  const norms = new Set();
  const out = [];
  const add = (candidate) => {
    if (!candidate) return;
    const c = String(candidate).trim();
    const n = norm(c);
    if (!n || norms.has(n)) return;
    if (!card.evidenceText.includes(n)) return;
    norms.add(n);
    out.push(c);
  };
  for (const p of card.rawParts) {
    if (p.norm && p.evidence) add(p.clean);
  }
  const extras = [];
  if (card.nameEn) extras.push(card.nameEn);
  extras.push(card.term);
  for (const seg of card.term.split(/[\s/／|｜（()），,、]+/)) {
    if (seg && seg.trim().length >= 2) extras.push(seg.trim());
  }
  for (const m of (card.term + ' ' + card.nameEn).matchAll(/[A-Za-z][A-Za-z0-9+.-]{1,}/g)) extras.push(m[0]);
  for (const e of extras) {
    if (out.length >= 3) break;
    add(e);
  }
  // 极端兜底：从英文名短语拆词，仍须原文有据
  if (out.length < 3 && card.nameEn) {
    for (const w of card.nameEn.split(/[\s,，;；/]+/)) {
      if (out.length >= 3) break;
      if (w.length >= 3) add(w);
    }
  }
  return out;
}
function cleanSourceAliases(card) {
  const seen = new Set();
  const out = [];
  for (const p of card.rawParts) {
    if (!p.norm || !p.evidence || seen.has(p.norm)) continue;
    seen.add(p.norm);
    out.push(p.clean);
  }
  return out;
}
function digestFor(batchId, cardsData, from, to) {
  if (!BATCH_META[batchId]) throw new Error('未知批次：' + batchId);
  const cards = cardsData.batches[batchId];
  const total = cards.length;
  const f = Math.max(1, from || 1);
  const t = Math.min(total, to || total);
  if (f > t) throw new Error('--from 大于 --to');
  const meta = BATCH_META[batchId];
  const out = {
    batch: batchId,
    atlas: meta.atlas,
    totalCards: total,
    from: f,
    to: t,
    quota: {
      cards: meta.cards,
      positiveQueriesMin: meta.positiveMin,
      negativeQueriesMin: meta.negativeMin,
      aliasesMinPerCard: 3
    },
    rules: {
      aliases: '每卡≥3条；每条必须能在该卡标题/英文名/整卡Markdown中找到（忽略大小写与空白）；同卡内不得重复（忽略大小写与空白）；优先牌号/代号、缩写、行业俗名、常见错写、英文名；剔除无意义单字母与空壳括号注释；本条别名须有站内依据，找不到就删，不硬凑。',
      queries: '正样本 expect=[该批真实cardId]（跨卡多 expect 须同批）；负样本 expect=[]；q 2-40字符、像真实读者短查询；正样本不得逐字复制卡片标题（忽略大小写/空白/标点）；全站 q 去重（忽略大小写/空白/常见标点）；每卡至少1条正样本；另按配额写负样本。',
      negatives: '负样本必须是本项目没有对应知识的生活/学习/软件/理财/健康等查询，不得包含任何站内卡片标题或别名作为关键词。'
    },
    cards: cards.slice(f - 1, t).map((c) => ({
      cardId: c.cardId,
      term: c.term,
      nameEn: c.nameEn,
      topic: c.topic,
      file: path.relative(ROOT, c.file),
      sourceAliases: cleanSourceAliases(c),
      seedAliases: supplementSeed(c),
      definition: c.definition.length > 180 ? c.definition.slice(0, 180) + '…' : c.definition
    }))
  };
  return out;
}

// ---------------- validation core ----------------
function validateAliasRecords(records, opts) {
  const { label, batchId, cardsData, errors, requireBatchMembership, batchCards } = opts;
  const stats = {
    entries: 0, aliasEntries: 0, aliasUnique: 0, perAtlasUnique: {}, droppedSource: 0,
    addedAliases: 0, rawAliasParts: 0
  };
  if (!Array.isArray(records)) {
    errors.push(label + '：不是 JSON 数组');
    return stats;
  }
  const seenCards = new Set();
  const siteAliasNorms = new Set();
  const perAtlasNorms = new Map();
  const duplicateAliasNorms = new Set();
  for (const a of ATLASES) perAtlasNorms.set(a.id, new Set());
  for (let idx = 0; idx < records.length; idx += 1) {
    const rec = records[idx];
    const where = label + '[' + idx + ']';
    if (!rec || typeof rec !== 'object' || Array.isArray(rec)) {
      errors.push(where + '：记录不是对象');
      continue;
    }
    const { term, cardId, aliases } = rec;
    if (typeof cardId !== 'string' || !cardId.trim()) { errors.push(where + '：缺少 cardId'); continue; }
    const card = cardsData.byId.get(cardId);
    if (!card) { errors.push(where + '：V1 cardId 在全站不存在：' + cardId); continue; }
    if (typeof term !== 'string' || term.trim() !== card.term) {
      errors.push(where + '：term 与卡片标题不一致，期望「' + card.term + '」，实际「' + term + '」');
    }
    if (seenCards.has(cardId)) errors.push(where + '：cardId 重复出现：' + cardId);
    seenCards.add(cardId);
    if (requireBatchMembership) {
      const ok = batchCards.some((c) => c.cardId === cardId);
      if (!ok) errors.push(where + '：cardId 不属于批次 ' + batchId + '：' + cardId);
    }
    if (batchId) {
      const expectBatch = batchId;
      const belongs = BATCH_ORDER.find((b) => cardsData.batches[b].some((c) => c.cardId === cardId));
      if (belongs && belongs !== expectBatch) errors.push(where + '：卡片应属 ' + belongs + '，写入了 ' + expectBatch);
    }
    if (!Array.isArray(aliases)) { errors.push(where + '：aliases 不是数组'); continue; }
    if (aliases.length < 3) errors.push(where + '：别名不足 3 条（实际 ' + aliases.length + '）');
    const localNorms = new Set();
    stats.entries += 1;
    stats.aliasEntries += aliases.length;
    for (let ai = 0; ai < aliases.length; ai += 1) {
      const a = aliases[ai];
      if (typeof a !== 'string' || !a.trim()) { errors.push(where + ' aliases[' + ai + ']：必须是非空字符串'); continue; }
      if (a !== a.trim()) errors.push(where + ' aliases[' + ai + ']：首尾有多余空白');
      if (/[\r\n]/.test(a)) errors.push(where + ' aliases[' + ai + ']：不得含换行');
      const n = norm(a);
      if (!n) { errors.push(where + ' aliases[' + ai + ']：规范化后为空'); continue; }
      if (localNorms.has(n)) errors.push(where + '：同卡别名重复：' + a);
      localNorms.add(n);
      if (!card.evidenceText.includes(n)) errors.push(where + '：V2 别名在卡片名称/英文名/正文中无依据：「' + a + '」');
      siteAliasNorms.add(n);
      if (perAtlasNorms.has(card.atlas)) perAtlasNorms.get(card.atlas).add(n);
    }
    // 源别名候选筛掉统计（仅当 card 存在且单批/全量记录均适用；每卡只计一次）
    if (card) {
      const rawCounts = new Map();
      let emptyRaw = 0;
      for (const p of card.rawParts) {
        stats.rawAliasParts += 1;
        if (!p.norm) { emptyRaw += 1; continue; }
        rawCounts.set(p.norm, (rawCounts.get(p.norm) || 0) + 1);
      }
      let dropped = emptyRaw;
      for (const [n, cnt] of rawCounts) {
        const kept = localNorms.has(n) ? 1 : 0;
        dropped += Math.max(0, cnt - kept);
      }
      stats.droppedSource += dropped;
      let added = 0;
      for (const n of localNorms) if (!rawCounts.has(n)) added += 1;
      stats.addedAliases += added;
    }
  }
  if (requireBatchMembership) {
    for (const c of batchCards) {
      if (!seenCards.has(c.cardId)) errors.push(label + '：缺少卡片 ' + c.cardId + '（' + c.term + '）的别名记录');
    }
    if (seenCards.size < batchCards.length) {
      // missing already pushed individually
    }
  }
  // cross-card duplicates are not errors but tracked for stats
  stats.aliasUnique = siteAliasNorms.size;
  for (const a of ATLASES) stats.perAtlasUnique[a.id] = perAtlasNorms.get(a.id).size;
  return stats;
}
function collectBlacklist(cardsData) {
  const terms = new Set();
  const add = (s) => {
    const n = norm(s);
    if (n.length >= 2) terms.add(n);
  };
  for (const c of cardsData.all) {
    add(c.term);
    for (const p of c.rawParts) if (p.norm && p.evidence) add(p.clean);
    for (const s of supplementSeed(c)) add(s);
  }
  return terms;
}
function validateQueries(records, opts) {
  const { label, batchId, cardsData, errors, globalQSeen, blacklist, batchCards } = opts;
  const stats = { entries: 0, positive: 0, negative: 0, unique: 0, discardedDuplicateHints: 0, coveredCards: 0 };
  if (!Array.isArray(records)) {
    errors.push(label + '：不是 JSON 数组');
    return stats;
  }
  const batchSet = batchCards ? new Set(batchCards.map((c) => c.cardId)) : null;
  const positiveByCard = new Map();
  if (batchCards) for (const c of batchCards) positiveByCard.set(c.cardId, 0);
  stats.entries = records.length;
  const localSeen = new Set();
  for (let idx = 0; idx < records.length; idx += 1) {
    const rec = records[idx];
    const where = label + '[' + idx + ']';
    if (!rec || typeof rec !== 'object' || Array.isArray(rec)) { errors.push(where + '：记录不是对象'); continue; }
    const { q, expect } = rec;
    if (typeof q !== 'string' || !q.trim()) { errors.push(where + '：q 必须是非空字符串'); continue; }
    const qTrim = q.trim();
    if (qTrim.length < 2 || qTrim.length > 40) errors.push(where + '：q 长度应在 2-40 字符（实际 ' + qTrim.length + '）：「' + qTrim + '」');
    if (qTrim !== q) errors.push(where + '：q 首尾有多余空白');
    const qn = normQuery(qTrim);
    if (!qn) { errors.push(where + '：q 规范化后为空'); continue; }
    if (!Array.isArray(expect)) { errors.push(where + '：expect 不是数组'); continue; }
    if (expect.some((x) => typeof x !== 'string' || !x.trim())) { errors.push(where + '：expect 元素必须是非空字符串'); continue; }
    const expects = expect.map((x) => x.trim());
    const isNegative = expects.length === 0;
    if (!isNegative) {
      stats.positive += 1;
      for (const cid of expects) {
        const card = cardsData.byId.get(cid);
        if (!card) { errors.push(where + '：V3 expect 中 cardId 全站不存在：' + cid); continue; }
        if (batchId && batchSet && !batchSet.has(cid)) {
          errors.push(where + '：正样本 expect 须属于同一批 ' + batchId + '：' + cid + ' 不在本批');
        }
        if (normQuery(qTrim) === normQuery(card.term)) {
          errors.push(where + '：正样本 q 直接复制了卡片标题「' + card.term + '」：「' + qTrim + '」');
        }
        if (positiveByCard.has(cid)) positiveByCard.set(cid, positiveByCard.get(cid) + 1);
      }
    } else {
      stats.negative += 1;
      // 负样本不得夹带站内标题/别名关键词
      for (const t of blacklist || []) {
        if (qn.includes(t)) {
          errors.push(where + '：负样本疑似命中站内词条/别名关键词「' + t + '」：「' + qTrim + '」');
          break;
        }
      }
    }
    if (localSeen.has(qn)) errors.push(where + '：本批内 q 重复（忽略大小写/空白/标点）：「' + qTrim + '」');
    localSeen.add(qn);
    if (globalQSeen) {
      const prev = globalQSeen.get(qn);
      if (prev && prev !== label) errors.push(where + '：全站 q 与 ' + prev + ' 重复：「' + qTrim + '」');
      if (prev && prev === label) { /* duplicate in same file already flagged */ }
      if (!prev) globalQSeen.set(qn, label);
    }
  }
  if (batchCards) {
    for (const [cid, cnt] of positiveByCard) {
      if (cnt >= 1) stats.coveredCards += 1;
      else {
        const c = cardsData.byId.get(cid);
        errors.push(label + '：卡片 ' + cid + '（' + (c ? c.term : '?') + '）没有正样本查询');
      }
    }
  }
  const quota = batchId ? BATCH_META[batchId] : null;
  if (quota) {
    if (stats.positive < quota.positiveMin) errors.push(label + '：正样本 ' + stats.positive + ' 条，低于批次配额 ' + quota.positiveMin);
    if (stats.negative < quota.negativeMin) errors.push(label + '：负样本 ' + stats.negative + ' 条，低于批次配额 ' + quota.negativeMin);
  }
  stats.unique = localSeen.size;
  return stats;
}
function readJson(file) {
  if (!fs.existsSync(file)) return { error: '缺少文件：' + path.relative(ROOT, file) };
  try {
    return { data: JSON.parse(fs.readFileSync(file, 'utf8')) };
  } catch (e) {
    return { error: 'JSON 解析失败：' + path.relative(ROOT, file) + '：' + e.message };
  }
}
function batchFiles(b) {
  return {
    aliases: path.join(BATCH_DIR, b + '.aliases.json'),
    queries: path.join(BATCH_DIR, b + '.queries.json'),
    done: path.join(BATCH_DIR, b + '.done.json')
  };
}
function checkDoneMarker(b, aliasesData, queriesData, stats, errors) {
  const file = batchFiles(b).done;
  const got = readJson(file);
  if (got.error) { errors.push(got.error); return; }
  const d = got.data;
  if (!d || typeof d !== 'object' || Array.isArray(d)) { errors.push(b + '.done.json：不是对象'); return; }
  if (d.batch !== b) errors.push(b + '.done.json：batch 应为 ' + b);
  const expectedAliases = aliasesData.reduce((s, r) => s + (Array.isArray(r && r.aliases) ? r.aliases.length : 0), 0);
  if (d.cards !== aliasesData.length) errors.push(b + '.done.json：cards=' + d.cards + '，实际 ' + aliasesData.length);
  if (d.aliases !== expectedAliases) errors.push(b + '.done.json：aliases=' + d.aliases + '，实际 ' + expectedAliases);
  if (d.queries !== queriesData.length) errors.push(b + '.done.json：queries=' + d.queries + '，实际 ' + queriesData.length);
  if (typeof d.dropped !== 'number' || !Number.isInteger(d.dropped) || d.dropped < 0) errors.push(b + '.done.json：dropped 应为非负整数');
  if (d.selfCheck !== 'pass') errors.push(b + '.done.json：selfCheck 必须为 "pass"');
  if (typeof d.at !== 'string' || Number.isNaN(Date.parse(d.at))) errors.push(b + '.done.json：at 应为可解析的 ISO 时间字符串');
  for (const k of ['batch', 'cards', 'aliases', 'queries', 'dropped', 'selfCheck', 'at']) {
    if (!(k in d)) errors.push(b + '.done.json：缺少字段 ' + k);
  }
}
function validateSingleBatch(batchId, cardsData, opts = {}) {
  const meta = BATCH_META[batchId];
  if (!meta) throw new Error('未知批次：' + batchId);
  const errors = [];
  const files = batchFiles(batchId);
  const aliasesGot = readJson(files.aliases);
  const queriesGot = readJson(files.queries);
  if (aliasesGot.error) errors.push(aliasesGot.error);
  if (queriesGot.error) errors.push(queriesGot.error);
  if (errors.length) return { errors, stats: null, doneExists: fs.existsSync(files.done) };
  const cards = cardsData.batches[batchId];
  const aliasStats = validateAliasRecords(aliasesGot.data, {
    label: batchId + '.aliases.json', batchId, cardsData, errors, requireBatchMembership: true, batchCards: cards
  });
  const blacklist = collectBlacklist(cardsData);
  const globalQSeen = new Map();
  // 已存在的其他批次 queries 也纳入全站去重（已完成批不修改，新批不得撞 q）
  for (const other of BATCH_ORDER) {
    if (other === batchId) continue;
    const p = batchFiles(other).queries;
    if (!fs.existsSync(p)) continue;
    try {
      const arr = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (Array.isArray(arr)) {
        for (const rec of arr) {
          if (rec && typeof rec.q === 'string') {
            const qn = normQuery(rec.q.trim());
            if (qn && !globalQSeen.has(qn)) globalQSeen.set(qn, other + '.queries.json');
          }
        }
      }
    } catch { /* 其他批的格式问题在其自身批次校验中报告 */ }
  }
  const queryStats = validateQueries(queriesGot.data, {
    label: batchId + '.queries.json', batchId, cardsData, errors, globalQSeen, blacklist, batchCards: cards
  });
  const doneExists = fs.existsSync(files.done);
  if (doneExists) checkDoneMarker(batchId, aliasesGot.data, queriesGot.data, { aliases: aliasStats, queries: queryStats }, errors);
  const stats = { batch: batchId, aliasStats, queryStats, doneExists };
  return { errors, stats, doneExists };
}
function writeDone(batchId, cardsData) {
  const files = batchFiles(batchId);
  if (fs.existsSync(files.done)) {
    return { ok: false, errors: [batchId + '.done.json 已存在；已完成批不再改（续跑从第一缺失批继续）'] };
  }
  const result = validateSingleBatch(batchId, cardsData);
  if (result.errors.length) return { ok: false, errors: result.errors };
  const aliases = JSON.parse(fs.readFileSync(files.aliases, 'utf8'));
  const queries = JSON.parse(fs.readFileSync(files.queries, 'utf8'));
  const done = {
    batch: batchId,
    cards: aliases.length,
    aliases: aliases.reduce((s, r) => s + r.aliases.length, 0),
    queries: queries.length,
    dropped: result.stats.aliasStats.droppedSource,
    selfCheck: 'pass',
    at: new Date().toISOString()
  };
  const tmp = files.done + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(done, null, 2) + '\n', 'utf8');
  fs.renameSync(tmp, files.done);
  return { ok: true, done, stats: result.stats };
}
function validateAll(cardsData) {
  const errors = [];
  const batchResults = {};
  for (const b of BATCH_ORDER) {
    const res = validateSingleBatch(b, cardsData);
    batchResults[b] = res;
    errors.push(...res.errors);
  }
  // 全量再验合并文件
  const mergedAliasesFile = path.join(SEARCH_DIR, '同义词.json');
  const mergedQueriesFile = path.join(SEARCH_DIR, '评测.json');
  const ledgerFile = path.join(SEARCH_DIR, '总账.md');
  const ma = readJson(mergedAliasesFile);
  const mq = readJson(mergedQueriesFile);
  if (ma.error) errors.push(ma.error);
  if (mq.error) errors.push(mq.error);
  if (!fs.existsSync(ledgerFile)) errors.push('缺少文件：content/检索/总账.md');
  else if (fs.statSync(ledgerFile).size < 100) errors.push('总账.md 内容过短');
  let mergedAliasStats = null;
  let mergedQueryStats = null;
  if (!ma.error && !mq.error) {
    const concatAliases = [];
    const concatQueries = [];
    for (const b of BATCH_ORDER) {
      const fa = batchFiles(b).aliases;
      const fq = batchFiles(b).queries;
      if (fs.existsSync(fa)) { try { concatAliases.push(...JSON.parse(fs.readFileSync(fa, 'utf8'))); } catch {} }
      if (fs.existsSync(fq)) { try { concatQueries.push(...JSON.parse(fs.readFileSync(fq, 'utf8'))); } catch {} }
    }
    if (JSON.stringify(ma.data) !== JSON.stringify(concatAliases)) {
      errors.push('同义词.json 与八批 aliases 顺序拼接结果不一致（合并应保持八批顺序与内容）');
    }
    if (JSON.stringify(mq.data) !== JSON.stringify(concatQueries)) {
      errors.push('评测.json 与八批 queries 顺序拼接结果不一致（合并应保持八批顺序与内容）');
    }
    mergedAliasStats = validateAliasRecords(ma.data, { label: '同义词.json', cardsData, errors, requireBatchMembership: false });
    const blacklist = collectBlacklist(cardsData);
    const globalQSeen = new Map();
    mergedQueryStats = validateQueries(mq.data, { label: '评测.json', cardsData, errors, globalQSeen, blacklist, batchCards: null });
    // per-card coverage site-wide
    const covered = new Set();
    const cardPos = new Map();
    for (const rec of (Array.isArray(mq.data) ? mq.data : [])) {
      if (!rec || !Array.isArray(rec.expect) || rec.expect.length === 0) continue;
      for (const cid of rec.expect) {
        if (cardsData.byId.has(cid)) {
          covered.add(cid);
          cardPos.set(cid, (cardPos.get(cid) || 0) + 1);
        }
      }
    }
    for (const c of cardsData.all) {
      if (!covered.has(c.cardId)) errors.push('评测.json：卡片 ' + c.cardId + ' 没有正样本查询');
    }
    mergedQueryStats.coveredCards = covered.size;
    // per-card alias coverage & min 3 on merged
    const aliasCovered = new Set();
    for (const rec of (Array.isArray(ma.data) ? ma.data : [])) {
      if (rec && cardsData.byId.has(rec.cardId)) aliasCovered.add(rec.cardId);
    }
    for (const c of cardsData.all) {
      if (!aliasCovered.has(c.cardId)) errors.push('同义词.json：缺少卡片 ' + c.cardId + ' 的别名记录');
    }
    // V4
    if (mergedAliasStats.aliasUnique < MIN_TOTAL_UNIQUE_ALIASES) errors.push('V4：全站去重后别名 ' + mergedAliasStats.aliasUnique + ' 条，低于 ' + MIN_TOTAL_UNIQUE_ALIASES);
    if (mergedQueryStats.unique < MIN_TOTAL_QUERIES) errors.push('V4：全站去重后查询 ' + mergedQueryStats.unique + ' 条，低于 ' + MIN_TOTAL_QUERIES);
    if (mergedQueryStats.negative < MIN_TOTAL_NEGATIVES) errors.push('V4：负样本 ' + mergedQueryStats.negative + ' 条，低于 ' + MIN_TOTAL_NEGATIVES);
    // 还须按原始条数也满足（去重后达标即可；原始一般更高）
    // V5
    for (const a of ATLASES) {
      const n = mergedAliasStats.perAtlasUnique[a.id] || 0;
      if (n < a.minAliases) errors.push('V5：' + a.id + ' 别名去重后 ' + n + ' 条，低于 ' + a.minAliases);
    }
  }
  return { errors, batchResults, mergedAliasStats, mergedQueryStats };
}
function printBatchStats(batchId, stats) {
  const a = stats.aliasStats;
  const q = stats.queryStats;
  return batchId + '：cards=' + a.entries + ' aliases=' + a.aliasEntries + '（去重 ' + a.aliasUnique + '，源候选 ' + a.rawAliasParts + '，筛掉 ' + a.droppedSource + '，新增 ' + a.addedAliases + '） queries=' + q.entries + '（正 ' + q.positive + ' / 负 ' + q.negative + '，去重 ' + q.unique + '，覆盖 ' + q.coveredCards + ' 卡）';
}
function main() {
  const argv = process.argv.slice(2);
  const hasFlag = (f) => argv.includes(f);
  const optVal = (name) => {
    const i = argv.indexOf(name);
    if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
    const eq = argv.find((x) => x.startsWith(name + '='));
    return eq ? eq.slice(name.length + 1) : undefined;
  };
  const cardsData = buildCards();
  if (hasFlag('--digest')) {
    const b = optVal('--digest');
    const from = Number(optVal('--from') || 1);
    const to = Number(optVal('--to') || 0);
    const d = digestFor(b, cardsData, from, to || undefined);
    process.stdout.write(JSON.stringify(d, null, 2) + '\n');
    return;
  }
  if (hasFlag('--audit')) {
    const report = {};
    for (const b of BATCH_ORDER) {
      const cards = cardsData.batches[b];
      let aliasTotal = 0;
      let below3 = [];
      let rawTotal = 0;
      let sourceKept = 0;
      for (const c of cards) {
        const seed = supplementSeed(c);
        const src = cleanSourceAliases(c);
        aliasTotal += seed.length;
        rawTotal += c.rawParts.length;
        sourceKept += src.length;
        if (seed.length < 3) below3.push({ cardId: c.cardId, term: c.term, nameEn: c.nameEn, source: src, seed });
      }
      report[b] = {
        cards: cards.length,
        rawAliasParts: rawTotal,
        sourceAliasesKept: sourceKept,
        seedAliasEntries: aliasTotal,
        cardsBelow3AfterSeed: below3.length,
        below3
      };
    }
    process.stdout.write(JSON.stringify(report, null, 2) + '\n');
    return;
  }
  if (hasFlag('--check-negatives')) {
    const text = fs.readFileSync(0, 'utf8');
    let arr;
    try { arr = JSON.parse(text); } catch (e) {
      process.stderr.write('负样本输入不是合法 JSON 数组：' + e.message + '\n');
      process.exit(1);
    }
    const errors = [];
    if (!Array.isArray(arr)) errors.push('输入应为字符串数组');
    const seen = new Set();
    const blacklist = collectBlacklist(cardsData);
    for (let i = 0; i < (Array.isArray(arr) ? arr.length : 0); i += 1) {
      const q = arr[i];
      if (typeof q !== 'string' || !q.trim()) { errors.push('[' + i + '] 空字符串'); continue; }
      if (q.trim().length < 2 || q.trim().length > 40) errors.push('[' + i + '] 长度不合规：' + q);
      const qn = normQuery(q);
      if (seen.has(qn)) errors.push('[' + i + '] 重复：' + q);
      seen.add(qn);
      for (const t of blacklist) {
        if (qn.includes(t)) { errors.push('[' + i + '] 命中站内词条/别名关键词「' + t + '」：' + q); break; }
      }
    }
    if (errors.length) {
      process.stdout.write('负样本预检：发现 ' + errors.length + ' 个问题\n' + errors.map((e) => '[FAIL] ' + e).join('\n') + '\n');
      process.exit(1);
    }
    process.stdout.write('负样本预检通过：' + arr.length + ' 条，去重 ' + seen.size + ' 条\n');
    return;
  }
  if (hasFlag('--mark-done')) {
    const b = optVal('--mark-done');
    const res = writeDone(b, cardsData);
    if (!res.ok) {
      for (const e of res.errors.slice(0, 40)) process.stderr.write('[FAIL] ' + e + '\n');
      if (res.errors.length > 40) process.stderr.write('… 共 ' + res.errors.length + ' 条错误\n');
      process.stderr.write('批次 ' + b + ' 自检失败，未写 done 标记\n');
      process.exit(1);
    }
    process.stdout.write(printBatchStats(b, res.stats) + '\n');
    process.stdout.write('批次 ' + b + ' 自检通过并写入 done 标记（' + res.done.at + '）' + '\n');
    return;
  }
  if (hasFlag('--batch')) {
    const b = optVal('--batch');
    const res = validateSingleBatch(b, cardsData);
    if (res.errors.length) {
      for (const e of res.errors.slice(0, 60)) process.stderr.write('[FAIL] ' + e + '\n');
      if (res.errors.length > 60) process.stderr.write('… 共 ' + res.errors.length + ' 条错误\n');
      process.stderr.write('批次 ' + b + ' 自检失败：' + res.errors.length + ' 个错误\n');
      process.exit(1);
    }
    process.stdout.write(printBatchStats(b, res.stats) + '\n');
    process.stdout.write('批次 ' + b + ' 自检通过（done ' + (res.doneExists ? '已存在且已核对' : '尚未写') + '）' + '\n');
    return;
  }
  // full validation
  const res = validateAll(cardsData);
  if (res.errors.length) {
    for (const e of res.errors.slice(0, 80)) process.stderr.write('[FAIL] ' + e + '\n');
    if (res.errors.length > 80) process.stderr.write('… 共 ' + res.errors.length + ' 条错误（仅示前 80 条）\n');
    process.stderr.write('校验失败：' + res.errors.length + ' 个错误\n');
    process.exit(1);
  }
  const lines = [];
  lines.push('【批次】');
  for (const b of BATCH_ORDER) lines.push(printBatchStats(b, res.batchResults[b].stats));
  const ms = res.mergedAliasStats;
  const qs = res.mergedQueryStats;
  lines.push('【五部分布（别名全站去重前按部/部内去重后）】');
  for (const a of ATLASES) {
    const partAliases = ms.perAtlasUnique[a.id] || 0;
    lines.push(a.id + '（' + a.name + '）：别名去重 ' + partAliases + ' 条（阈值 ' + a.minAliases + '）');
  }
  lines.push('【合并总数】');
  lines.push('同义词.json：' + ms.entries + ' 卡，别名条目 ' + ms.aliasEntries + ' 条，全站去重 ' + ms.aliasUnique + ' 条；源别名候选 ' + ms.rawAliasParts + '，筛掉 ' + ms.droppedSource + '，新增 ' + ms.addedAliases);
  lines.push('评测.json：' + qs.entries + ' 条查询，去重 ' + qs.unique + ' 条（正样本 ' + qs.positive + '，负样本 ' + qs.negative + '），覆盖卡片 ' + qs.coveredCards + '/' + TOTAL_CARDS);
  const finalLine = '校验通过：V1-V5 全部通过；卡片 ' + TOTAL_CARDS + '/' + TOTAL_CARDS + '，别名去重 ' + ms.aliasUnique + ' 条（≥' + MIN_TOTAL_UNIQUE_ALIASES + '），查询 ' + qs.unique + ' 条（正 ' + qs.positive + ' / 负 ' + qs.negative + '，≥' + MIN_TOTAL_QUERIES + '/负≥' + MIN_TOTAL_NEGATIVES + '），八批 done 齐全。';
  lines.push(finalLine);
  process.stdout.write(lines.join('\n') + '\n');
}
try {
  main();
} catch (e) {
  process.stderr.write('校验异常：' + (e && e.stack ? e.stack : e) + '\n');
  process.exit(1);
}
