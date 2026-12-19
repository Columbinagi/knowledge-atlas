#!/usr/bin/env node
/* ============================================================
   engineering/技术要求体检.mjs —— T34 材料技术要求内容可用性扫描（2026-12-18）

   用法：
     node engineering/技术要求体检.mjs
     node engineering/技术要求体检.mjs --ids-file=tmp/T34-groups/a1.txt
     node engineering/技术要求体检.mjs --id=304,q235
     node engineering/技术要求体检.mjs --json --out=tmp/T34-scan.json
     node engineering/技术要求体检.mjs --limit=200

   检查两类东西：
     1. 用 lib-tech-req 的 auditTechReq 复核覆盖/语法/中英同构（不替代 校验.mjs --strict）。
     2. T34 的 F1/F2/F4/F5/F6 文案底线：百科/选材口吻、转指词、跨节重复、建议口吻、
        句末标点、过短、内部语气、标签与占位符、英文混中文。
   底线只是底线。它不能替代逐条语义判断与标准事实复核；标准真假仍看独立复核。
   只读，不改文件；退出码 1 = 指定范围有 error。只用 Node 内置模块。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditTechReq, TECH_REQ_DIR, TECH_REQ_DIR_EN, TECH_REQ_GENERAL } from './lib-tech-req.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ATLAS_DIR = path.join(ROOT, 'content', '图鉴', 'mat');
const LIST_FILE = path.join(ATLAS_DIR, '词条清单.md');
const ITEM_RE = /^- \*\*([^*]+?)\*\*[ \t]*[：:][ \t]*(\S.*)$/;

const argv = process.argv.slice(2);
const jsonMode = argv.includes('--json');
function opt(name) {
  const eq = argv.find(a => a.startsWith('--' + name + '='));
  if (eq) return eq.slice(name.length + 3);
  const i = argv.indexOf('--' + name);
  if (i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--')) return argv[i + 1];
  return null;
}
const outPath = opt('out');
let limit = Number(opt('limit') || 120);
if (!Number.isFinite(limit) || limit < 0) limit = 120;

/* ---------- canonical id 清单 ---------- */
const listText = fs.readFileSync(LIST_FILE, 'utf8');
const allIds = [];
for (const line of listText.split(/\r?\n/)) {
  const m = line.match(/^\|\s*\d{3,}\s*\|\s*([a-z0-9][a-z0-9-]*)\s*\|/);
  if (m && m[1] !== 'overview') allIds.push(m[1]);
}
if (!allIds.length) { console.error('读不到词条清单里的 canonical id'); process.exit(2); }

let selected = null;
const idArg = opt('id') || opt('ids');
const idsFile = opt('ids-file');
if (idArg || idsFile) {
  selected = new Set();
  if (idArg) for (const s of idArg.split(/[,\s]+/)) if (s) selected.add(s.trim());
  if (idsFile) for (const s of fs.readFileSync(path.resolve(ROOT, idsFile), 'utf8').split(/[,\s]+/)) if (s && !s.startsWith('#')) selected.add(s.trim());
  const unknown = [...selected].filter(id => !allIds.includes(id));
  if (unknown.length) { console.error('未知 id（不在 canonical 923 中）：' + unknown.join(', ')); process.exit(2); }
}
const selectedIds = selected ? allIds.filter(id => selected.has(id)) : allIds;
const selectedSet = new Set(selectedIds);

/* ---------- 结构闸门（复用 lib-tech-req 的权威判据） ---------- */
const audit = auditTechReq(ATLAS_DIR, { ids: allIds, exemptIds: ['overview'] });
const found = [];
function report(id, lang, code, line, section, label, message, severity = 'error', extra = null) {
  const issue = { id, lang, code, severity, line, section, label, message };
  if (extra) Object.assign(issue, extra);
  found.push(issue);
  return issue;
}

for (const err of audit.errors) {
  let id = null;
  for (const x of selectedIds) if (err.includes('/' + x + '.md') || err.includes('（' + x + '）') || err.includes('(' + x + ')')) { id = x; break; }
  if (!id) {
    if (!selected) report('(global)', '-', 'STRUCT-global', 0, '', '', err);
  } else if (selectedSet.has(id)) report(id, '-', 'STRUCT', 0, '', '', err);
}
for (const id of selectedIds) {
  if (!audit.zh.entries[id] && !audit.zh.failedIds.has(id)) report(id, 'zh', 'STRUCT-missing', 0, '', '', '缺 ' + TECH_REQ_DIR + '/' + id + '.md');
  if (!audit.en.entries[id] && !audit.en.failedIds.has(id)) report(id, 'en', 'STRUCT-missing', 0, '', '', '缺 ' + TECH_REQ_DIR_EN + '/' + id + '.md');
}

/* ---------- 读原文件，定位 section / item 行号 ---------- */
function locate(lang, id) {
  const rel = (lang === 'zh' ? TECH_REQ_DIR : TECH_REQ_DIR_EN) + '/' + id + '.md';
  const full = path.join(ATLAS_DIR, rel);
  if (!fs.existsSync(full)) return { rel, sections: [] };
  const lines = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  const sections = [];
  let cur = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) { cur = { name: h[1].trim(), line: i + 1, items: [] }; sections.push(cur); continue; }
    if (!cur) continue;
    const m = line.match(ITEM_RE);
    if (m) cur.items.push({ line: i + 1, label: m[1].trim(), text: m[2].trim() });
  }
  return { rel, sections };
}

/* ---------- 文案规则 ---------- */
const RULES = {
  zh: {
    F1: /是什么|是指|指的是|称为|叫做|又称|俗称|本质|机理|原理|之所以|因为|由于|优点|缺点|优势|劣势|性价比|价格|成本|便宜|昂贵|牌号对比|(?<!核)对比(?!度|率)|分界|典型(?:用途|应用|零件|件)|常用于|通常用于|广泛用于|适用于|可用于|用于制造|用于生产|选材|选型|选材边界|应用领域|科普|行业昵称|历史沿革|设计理由|成分的作用|作用机理/i,
    F2: /(?:按|依据|根据|遵照|依照|参照)\s*(?:图样|图注|图纸|本图|设计|技术协议|协议|合同|订货|质保书|质量证明书|说明书|客户要求|用户要求)|由\s*(?:设计|需方|买方|供方|采购方|工艺|制造方)\s*(?:确定|决定|指定|选择|规定)|(?:视|取)\s*[^，。；]{0,14}\s*而定|另行(?:规定|确定|商定)|待定|另定|(?:必要|需要|特殊需求|特殊需要)时|按需(?:选择|选用|使用)?|如有(?:特殊)?(?:需要|要求)|按实际(?:情况|需要)|根据实际(?:情况|需要)|以(?:图样|图纸|协议|合同|质保书)(?:标注|规定|要求)?为准|由(?:双方|供求双方|买卖双方)(?:协商|商定|约定)|详见|参见|见上|见下|如图|详见上|具体见/i,
    F5: /建议|推荐|宜|可选|可考虑|通常|原则上|尽量|最好|优先(?:选|采用|使用)?|常用做法|如有需要|如需要|按需|视需要|一般(?:宜|应|可|选用|采用|按)|可(?:采用|选用|使用|选择|考虑|适当|按|参考|参照|增加|减少|提高|降低|延长|缩短|替换|代替|与|以)|也可|亦可|允许选择|酌情/i,
    F6i: /本节|上述|下述|前述|此处|这里|前面所述|如上所述|如下所述|本部分|本卡|本图鉴|本项目|项目学习|项目资料|学习口径|项目建议|本要求背景|本行|本表|本清单/i,
    F6p: /待填|填写|填空|占位符|\bTBD\b|\bTBA\b|\bTODO\b|<\s*[^>]+>|\*\*|\{[A-Za-z_][A-Za-z0-9_]*\}|%[sd]|\$\{[^}]*\}/i
  },
  en: {
    F1: /\b(?:what it is|definition|defined as|refers to|is known as|is called|also known as|referred to as|essence|mechanism|principle|the reason|why|because|therefore|advantages?|disadvantages?|benefits?|drawbacks?|pros and cons|compared (?:with|to)|comparison|boundary|versus|vs\.?|typical (?:uses?|applications?|parts?)|common (?:uses?|applications?)|application fields?|use cases?|commonly used|often used|widely used|used for|used in|suitable for|selection guide|material selection|selection|choose (?:between|from)|price|cost|cheaper|cheap|expensive|selling point|for example|for instance)\b/i,
    F2: /\b(?:as (?:specified|shown|indicated|required|noted)\s+(?:on|in|by)?\s*(?:the\s+)?(?:drawing|drawing notes?|print|blueprint|order|contract|agreement)|per\s+(?:the\s+)?(?:drawing|drawing notes?|blueprint|contract|order|agreement|certificate|mill certificate|quality certificate)|according to\s+(?:the\s+)?(?:drawing|contract|order|agreement|certificate|mill certificate|quality certificate)|(?:the\s+)?drawing (?:notes?|specifications?)|by (?:the )?(?:designer|purchaser|buyer|supplier|customer)|(?:designer|purchaser|buyer|customer) (?:shall|will|is to|is responsible)|to be (?:determined|specified|agreed|confirmed)\b|subject to (?:agreement|approval)|as agreed|when(?:\/where) required|where required|if (?:necessary|required|needed)|as needed|depending on|depends on|as appropriate|unless otherwise (?:specified|agreed|required)|unless (?:otherwise )?(?:specified|agreed|required)|buyer|customer|purchaser)\b/i,
    F5: /\b(?:recommend(?:ed|s|ation)?|should|may|might|could|can|typically|usually|generally|optional|preferred|prefer(?:ably)?|if necessary|when necessary|as (?:needed|required|appropriate|desired)|where (?:required|needed|appropriate|necessary)|if (?:needed|required|appropriate|desired)|at (?:the )?discretion of|where applicable|as applicable)\b/i,
    F6i: /\b(?:this section|the above|the following|as noted|as described|see above|see below|in this project|project (?:recommendation|reference|study|basis)|study basis|this card|this atlas|hereinabove|hereinbelow)\b/i,
    F6p: /\b(?:TBD|TBA|TODO)\b|placeholder|\*\*|\{[A-Za-z_][A-Za-z0-9_]*\}|%[sd]|\$\{[^}]*\}/i
  }
};

function hitList(re, text) {
  const out = [];
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  let m;
  while ((m = g.exec(text)) && out.length < 5) {
    out.push(m[0]);
    if (m[0].length === 0) g.lastIndex++;
  }
  return [...new Set(out.map(x => x.trim()))].join(' / ');
}
function zhLen(s) { return Array.from(s.replace(/\s+/g, '')).length; }
function enLen(s) { return s.replace(/\s+/g, '').length; }
function norm(s) { return s.toLowerCase().normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu, ''); }
function grams(s, n) {
  const out = new Set();
  if (s.length <= n) { out.add(s); return out; }
  for (let i = 0; i <= s.length - n; i++) out.add(s.slice(i, i + n));
  return out;
}
function sim(a, b, lang) {
  const A = norm(a), B = norm(b);
  if (!A || !B) return 0;
  if (A === B) return 1;
  const n = lang === 'zh' ? 4 : 5;
  const ga = grams(A, n), gb = grams(B, n);
  let inter = 0;
  for (const x of ga) if (gb.has(x)) inter++;
  return inter / (ga.size + gb.size - inter || 1);
}

/* ---------- 逐 id 扫描 ---------- */
for (const id of selectedIds) {
  for (const lang of ['zh', 'en']) {
    const entries = audit[lang].entries[id];
    if (!entries) continue;
    const loc = locate(lang, id);
    const allItems = [];
    for (let si = 0; si < entries.sections.length; si++) {
      const sec = entries.sections[si];
      const isGeneral = si === 0;
      if (isGeneral && sec.name !== TECH_REQ_GENERAL[lang]) report(id, lang, 'STRUCT-general-position', 1, sec.name, '', '首节必须是 ' + TECH_REQ_GENERAL[lang]);
      const nameHit = hitList(lang === 'zh' ? /选材|选型|对比|是什么|为什么|科普|应用领域|用途/ : /\b(?:selection|comparison|what|why|applications?|typical uses?)\b/i, sec.name);
      if (nameHit) report(id, lang, 'F1-section-name', loc.sections[si] ? loc.sections[si].line : 1, sec.name, '', '场景名像说明/选型标题：' + nameHit);
      for (let ii = 0; ii < sec.items.length; ii++) {
        const it = sec.items[ii];
        const li = loc.sections[si] && loc.sections[si].items[ii];
        const line = li ? li.line : 0;
        const add = (code, msg, sev = 'error') => report(id, lang, code, line, sec.name, it.label, msg, sev, { text: it.text });
        for (const key of ['F1', 'F2', 'F5', 'F6i']) {
          const h = hitList(RULES[lang][key], it.label + ' ' + it.text);
          if (!h) continue;
          const c = key === 'F6i' ? 'F6-internal-voice' : key === 'F1' ? 'F1-encyclopedic' : key === 'F2' ? 'F2-pointer' : 'F5-hedge';
          add(c, ({ F1: '百科/选材口吻', F2: '转指/空位', F5: '建议口吻', F6i: '内部语气' }[key]) + '：' + h);
        }
        const ph = hitList(RULES[lang].F6p, it.text);
        if (ph) add('F6-placeholder', '占位符/Markdown/HTML：' + ph);
        if (lang === 'zh') {
          if (!it.text.endsWith('。')) add('F6-punctuation', '中文正文必须以「。」结尾');
          if (!/[\u4e00-\u9fff]/.test(it.text)) add('F6-language', '中文正文没有汉字');
          if (zhLen(it.text) < 18) add('F6-too-short', '中文正文过短（' + zhLen(it.text) + ' 字，至少 18 字）');
        } else {
          if (!it.text.endsWith('.')) add('F6-punctuation', 'English body must end with a period');
          if (/[\u4e00-\u9fff]/.test(it.text) || /[。；：]/.test(it.text)) add('F6-language', 'English body contains CJK characters or full-width punctuation');
          if (enLen(it.text) < 40) add('F6-too-short', 'English body too short (' + enLen(it.text) + ' chars, at least 40)');
        }
        if (lang === 'zh' && zhLen(it.label) > 20) add('F6-label', '标签过长（' + zhLen(it.label) + ' 字）');
        if (lang === 'en' && it.label.length > 55) add('F6-label', '标签过长（' + it.label.length + ' 字符）');
        if (/[。；：:;,.，、]$/.test(it.label)) add('F6-label', '标签带句末标点或冒号');
        if (lang === 'zh' && /^(?:注意|备注|说明|其他|其它|其他要求|其它要求|补充|附注|说明事项)$/.test(it.label)) add('F6-label', '标签是空泛的「' + it.label + '」');
        if (lang === 'en' && /^(?:note|notes|remarks?|other|misc|additional|comments?)$/i.test(it.label)) add('F6-label', 'Label is generic: ' + it.label);
        allItems.push({ si, ii, line, sec: sec.name, label: it.label, text: it.text });
      }
    }
    const seenLabel = new Map();
    const seenNorm = new Map();
    for (const it of allItems) {
      const lk = it.si + '|' + norm(it.label);
      if (seenLabel.has(lk)) report(id, lang, 'F4-duplicate-label', it.line, it.sec, it.label, '同一节标签重复：' + it.label);
      else seenLabel.set(lk, it);
      const nk = norm(it.text);
      if (seenNorm.has(nk)) {
        const prev = seenNorm.get(nk);
        if (prev.si !== it.si) report(id, lang, 'F4-cross-section-duplicate', it.line, it.sec, it.label, '正文与「' + prev.sec + ' · ' + prev.label + '」完全相同（归一化后）');
      } else seenNorm.set(nk, it);
    }
    const pairs = [];
    for (let a = 0; a < allItems.length; a++) for (let b = a + 1; b < allItems.length; b++) {
      const x = allItems[a], y = allItems[b];
      if (x.si === y.si) continue;
      if (norm(x.text) === norm(y.text)) continue;
      const s = sim(x.text, y.text, lang);
      if (s >= 0.72) pairs.push({ x, y, s });
    }
    pairs.sort((a, b) => b.s - a.s);
    const take = pairs.slice(0, 20);
    for (const p of take) report(id, lang, 'F4-near-duplicate', p.y.line, p.y.sec, p.y.label, '与「' + p.x.sec + ' · ' + p.x.label + '」高度相似（阈值 0.72，实测 ' + p.s.toFixed(2) + '）');
    if (pairs.length > take.length) report(id, lang, 'F4-near-duplicate-more', 0, '', '', '另有 ' + (pairs.length - take.length) + ' 对近重复未逐条列出');
  }
}

/* ---------- 汇总 ---------- */
const scanErrors = found.filter(x => x.severity === 'error');
const scanWarnings = found.filter(x => x.severity !== 'error');
const structureErrors = scanErrors.filter(x => x.code.startsWith('STRUCT'));
const codeCounts = {};
for (const f of found) codeCounts[f.code] = (codeCounts[f.code] || 0) + 1;
let zhSections = 0, enSections = 0, zhItems = 0, enItems = 0;
for (const id of selectedIds) {
  if (audit.zh.entries[id]) { zhSections += audit.zh.entries[id].sections.length; for (const s of audit.zh.entries[id].sections) zhItems += s.items.length; }
  if (audit.en.entries[id]) { enSections += audit.en.entries[id].sections.length; for (const s of audit.en.entries[id].sections) enItems += s.items.length; }
}
const failedIdSet = new Set(found.filter(x => x.severity === 'error' && x.code !== 'STRUCT-global').map(x => x.id));
const result = {
  generatedAt: new Date().toISOString(),
  scope: { filter: selected ? selectedIds : null, selectedIds: selectedIds.length, allIds: allIds.length },
  structure: {
    expected: selectedIds.length,
    zhValid: selectedIds.filter(id => !!audit.zh.entries[id]).length,
    enValid: selectedIds.filter(id => !!audit.en.entries[id]).length,
    bothValid: selectedIds.filter(id => !!audit.zh.entries[id] && !!audit.en.entries[id]).length,
    sections: { zh: zhSections, en: enSections }, items: { zh: zhItems, en: enItems },
    errors: structureErrors.length, globalAuditErrors: audit.errors.length
  },
  errorCount: scanErrors.length,
  warningCount: scanWarnings.length,
  idsWithError: failedIdSet.size,
  codeCounts,
  findings: found
};
const txt = [];
if (!jsonMode) {
  txt.push('材料技术要求可用性扫描（T34） · ' + new Date().toISOString());
  txt.push('范围：' + selectedIds.length + ' 个材料 id' + (selected ? '（筛选）' : '（全量 canonical）'));
  txt.push('结构：zh 有效 ' + result.structure.zhValid + '/' + result.structure.expected + '，en 有效 ' + result.structure.enValid + '/' + result.structure.expected + '；节/条 zh=' + zhSections + '/' + zhItems + '，en=' + enSections + '/' + enItems);
  txt.push('错误：' + result.errorCount + '（涉及 ' + result.idsWithError + ' 个 id）　警告：' + result.warningCount);
  const codeOrder = Object.keys(codeCounts).sort();
  txt.push('分类：' + (codeOrder.length ? codeOrder.map(c => c + '=' + codeCounts[c]).join(' ｜ ') : '全部 0'));
  if (found.length) {
    txt.push('— 明细（按发现顺序' + (limit && found.length > limit ? '，仅前 ' + limit + ' 条' : '') + '）—');
    for (const f of found.slice(0, limit)) {
      const pos = (f.line ? 'L' + f.line + ' ' : '') + (f.section ? '§' + f.section + ' ' : '') + (f.label ? '[' + f.label + '] ' : '');
      txt.push('[' + f.severity + '] ' + f.id + ' ' + f.lang + ' ' + f.code + ' ' + pos + f.message);
    }
    if (limit && found.length > limit) txt.push('… 还有 ' + (found.length - limit) + ' 条未列；用 --limit=0 看全部，或 --json --out=<path> 写完整 JSON。');
  }
  if (outPath) txt.push('完整结果已写入：' + path.resolve(ROOT, outPath));
}
if (outPath) {
  fs.mkdirSync(path.dirname(path.resolve(ROOT, outPath)), { recursive: true });
  fs.writeFileSync(path.resolve(ROOT, outPath), JSON.stringify(result, null, 2) + '\n');
}
if (jsonMode) process.stdout.write(JSON.stringify(result, null, 2) + '\n');
else process.stdout.write(txt.join('\n') + '\n');
process.exit(result.errorCount ? 1 : 0);
