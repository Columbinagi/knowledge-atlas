/* ============================================================
   engineering/lib-tech-req.mjs —— 材料图鉴「工程图技术要求」数据层（T33 · 2026-12-17）

   来源（内容线维护，中文与英文各一目录，一材料一文件）：
     content/图鉴/mat/技术要求/<id>.md
     content/图鉴/mat/技术要求-en/<id>.md
   格式（纯 Markdown，无嵌套）：
     # <材料名>
     ## <场景名>            （中文必须有「通用」，英文必须有「General」）
     - **<标签>**：<正文>    （英文可用半角冒号；正文单行）

    结构硬约束（PM 2026-12-17 契约定）：除通用节外必须恰有 1–3 个场景节；
    通用节与每个场景节均须有 3–6 条——过少不成节、过多应再拆场景。

   解析产物（挂到同语言词条的 techReq 字段，与全卡同层；zh / en 各用各的语言）：
     { sections: [ { name: '通用', items: [ { label: '牌号', text: '…' } ] } ] }
   约定：场景对应按**节顺序**（zh 第 i 节 ↔ en 第 i 节）。两种语言必须节数相同、
   每节条数相同、通用节位置相同——翻译后的场景名不必相同，但顺序不能换。

   本模块只依赖 Node 内置模块；被 lib-atlas.mjs（站点组装）与 校验.mjs（严格数据闸门）共用。
   · loadTechReqMap：拼合路径用。语法/重复等文件级错误直接抛错；缺文件 / 缺英文不拦（供开发阶段）。
   · auditTechReq ：校验路径用。返回 errors（已到位文件的语法、未知 id、中英结构等硬错）
     与 missingZh/missingEn（覆盖缺口，由 校验.mjs 仅在 --strict 下判失败）。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';

export const TECH_REQ_DIR = '技术要求';
export const TECH_REQ_DIR_EN = '技术要求-en';
export const TECH_REQ_GENERAL = { zh: '通用', en: 'General' };
export const TECH_REQ_SCENES_MIN = 1;
export const TECH_REQ_SCENES_MAX = 3;
export const TECH_REQ_ITEMS_MIN = 3;
export const TECH_REQ_ITEMS_MAX = 6;
const ID_RE = /^[a-z0-9][a-z0-9-]*$/;
/* 条目：行首 - **标签**：正文（或半角冒号）。标签内不允许星号；正文必须非空、同一行。 */
const ITEM_RE = /^- \*\*([^*]+?)\*\*[ \t]*[：:][ \t]*(\S.*)$/;

export function formatTechReqIssue(issue) {
  const file = issue && issue.file ? issue.file : '<技术要求>';
  return file + (issue && issue.line ? ':' + issue.line : '') + '：' + (issue && issue.message ? issue.message : String(issue));
}

export class TechReqError extends Error {
  constructor(issues) {
    const list = Array.isArray(issues) ? issues : [issues];
    super(list.map(formatTechReqIssue).join('\n'));
    this.name = 'TechReqError';
    this.issues = list;
  }
}

/* 单个 md 文件 → { sections }。任何语法/结构问题都收集为 { file, line, code, message } 后一次抛出；
   调用方按行号即可定位。file 由调用方给（目录读取时带「技术要求/」前缀）。 */
export function parseTechReqMarkdown(text, file = '<技术要求>', { lang = 'zh' } = {}) {
  if (lang !== 'zh' && lang !== 'en') throw new Error('技术要求 lang 只能是 zh 或 en：' + lang);
  const issues = [];
  const add = (line, code, message) => issues.push({ file, line, code, message });
  let raw = String(text == null ? '' : text);
  if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);   /* 容忍 UTF-8 BOM；行号不变 */
  const lines = raw.split(/\r\n|\r|\n/);
  const h1 = lines.length ? lines[0].match(/^#\s+(.+?)\s*$/) : null;
  if (!h1 || !h1[1].trim()) add(1, 'h1', '首行必须是「# 材料名」');

  const sections = [];
  let cur = null;
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const ln = i + 1;
    if (!line.trim()) continue;
    if (line.charAt(0) === '#') {
      /* 只认行首的「## 场景名」；### 子标题、单 # 二级标题、#标题（缺空格）都不合法 */
      const h2 = line.match(/^##\s+(.+?)\s*$/);
      if (!h2 || !h2[1].trim()) {
        add(ln, 'heading', '标题只能是「## 场景名」（节内不支持子标题）');
        cur = null;
        continue;
      }
      const name = h2[1].trim();
      if (sections.some(s => s.name === name)) add(ln, 'duplicate-section', '场景名重复：## ' + name);
      cur = { name, items: [], __line: ln };
      sections.push(cur);
      continue;
    }
    if (!cur) {
      add(ln, 'outside-section', '条目必须写在「## 场景名」之下');
      continue;
    }
    if (line.charAt(0) === ' ' || line.charAt(0) === '\t') {
      add(ln, 'indented', '条目必须顶格单行：不支持缩进 / 嵌套列表');
      continue;
    }
    const m = line.match(ITEM_RE);
    if (m) {
      const label = m[1].trim();
      const body = m[2].trim();
      if (!label || !body) { add(ln, 'invalid-item', '条目必须是「- **标签**：正文」，标签与正文均不能为空'); continue; }
      cur.items.push({ label, text: body });
      continue;
    }
    add(ln, 'invalid-item', '节内只允许空行或单行条目「- **标签**：正文」（不支持嵌套、续行或其他 Markdown 块）');
  }
  for (const s of sections) {
    if (!s.items.length) add(s.__line, 'empty-section', '场景节「' + s.name + '」没有任何条目');
  }
  if (!sections.length) add(lines.length || 1, 'no-section', '至少需要一个「## 场景名」节');
  const general = TECH_REQ_GENERAL[lang];
  if (sections.length && !sections.some(s => s.name === general)) {
    add(1, 'missing-general', '缺少必需节「## ' + general + '」（' + (lang === 'zh' ? '中文用「通用」' : '英文用「General」') + '）');
  }
  /* 契约硬约束：通用节之外 1–3 个场景；每节 3–6 条（空节已有 empty-section，不再重复报）。 */
  if (sections.length){
    const scenes = sections.filter(s => s.name !== general);
    if (scenes.length < TECH_REQ_SCENES_MIN || scenes.length > TECH_REQ_SCENES_MAX){
      const badLine = scenes.length > TECH_REQ_SCENES_MAX ? scenes[TECH_REQ_SCENES_MAX].__line : 1;
      add(badLine, 'scene-count', '除「' + general + '」外须有 ' + TECH_REQ_SCENES_MIN + '–' + TECH_REQ_SCENES_MAX + ' 个场景节，当前 ' + scenes.length + ' 个');
    }
    for (const s of sections){
      if (s.items.length && (s.items.length < TECH_REQ_ITEMS_MIN || s.items.length > TECH_REQ_ITEMS_MAX)){
        add(s.__line, 'item-count', '场景节「' + s.name + '」须有 ' + TECH_REQ_ITEMS_MIN + '–' + TECH_REQ_ITEMS_MAX + ' 条，当前 ' + s.items.length + ' 条');
      }
    }
  }
  if (issues.length) throw new TechReqError(issues);
  return { sections: sections.map(s => ({ name: s.name, items: s.items.map(it => ({ label: it.label, text: it.text })) })) };
}

/* 读一个语言目录。目录不存在 → exists:false（可选，缺文件由 audit 报覆盖缺口）。
   file 标签用「技术要求/ht250.md」这类短路径，报错可直接贴给内容作者。 */
export function readTechReqDir(dir, { lang = 'zh' } = {}) {
  if (lang !== 'zh' && lang !== 'en') throw new Error('技术要求 lang 只能是 zh 或 en：' + lang);
  const base = path.basename(path.resolve(dir));
  const out = { exists: false, dir, lang, entries: Object.create(null), ids: [], failedIds: new Set(), issues: [] };
  let st;
  try { st = fs.statSync(dir); }
  catch (e) {
    if (e && (e.code === 'ENOENT' || e.code === 'ENOTDIR')) return out;
    out.exists = true;
    out.issues.push({ file: base, line: 0, code: 'unreadable-dir', message: '无法读取技术要求目录：' + e.message });
    return out;
  }
  out.exists = true;
  if (!st.isDirectory()) {
    out.issues.push({ file: base, line: 0, code: 'not-a-directory', message: '技术要求路径必须是目录' });
    return out;
  }
  let names;
  try { names = fs.readdirSync(dir).sort(); }
  catch (e) {
    out.issues.push({ file: base, line: 0, code: 'unreadable-dir', message: '无法读取技术要求目录：' + e.message });
    return out;
  }
  const seen = new Map();
  for (const name of names) {
    if (name.charAt(0) === '.') continue;   /* 忽略 .DS_Store 等隐藏文件 */
    const label = base + '/' + name;
    const full = path.join(dir, name);
    let s;
    try { s = fs.statSync(full); }
    catch (e) { out.issues.push({ file: label, line: 0, code: 'unreadable-entry', message: '无法读取：' + e.message }); continue; }
    if (s.isDirectory()) { out.issues.push({ file: label, line: 0, code: 'unexpected-dir', message: '技术要求目录下不能有子目录' }); continue; }
    if (!s.isFile()) { out.issues.push({ file: label, line: 0, code: 'invalid-entry', message: '只接受普通文件 <id>.md' }); continue; }
    if (!name.endsWith('.md')) { out.issues.push({ file: label, line: 0, code: 'invalid-entry', message: '只接受 <id>.md 文件' }); continue; }
    const id = name.slice(0, -3);
    if (!ID_RE.test(id)) { out.issues.push({ file: label, line: 0, code: 'invalid-id', message: '文件名必须为 <id>.md（id 仅小写字母、数字与连字符）' }); continue; }
    const dupKey = id.toLowerCase();   /* 大小写不敏感文件系统上也不让两个名字指向同一 id */
    if (seen.has(dupKey)) {
      out.issues.push({ file: label, line: 0, code: 'duplicate-id', message: '重复的 id：' + id + '（已由 ' + seen.get(dupKey) + ' 占用）' });
      continue;
    }
    seen.set(dupKey, name);
    let text;
    try { text = fs.readFileSync(full, 'utf8'); }
    catch (e) { out.failedIds.add(id); out.issues.push({ file: label, line: 0, code: 'unreadable-file', message: '无法读取：' + e.message }); continue; }
    try {
      out.entries[id] = parseTechReqMarkdown(text, label, { lang });
      out.ids.push(id);
    } catch (e) {
      if (!(e instanceof TechReqError)) throw e;
      out.failedIds.add(id);
      for (const issue of e.issues) out.issues.push(issue);
    }
  }
  return out;
}

/* 拼合/线上组装路径：任一已有文件语法或目录结构有问题就抛错（不静默丢数据）；缺文件放行。 */
export function loadTechReqMap(atlasDir, lang = 'zh') {
  if (lang !== 'zh' && lang !== 'en') throw new Error('技术要求 lang 只能是 zh 或 en：' + lang);
  const dir = path.join(atlasDir, lang === 'en' ? TECH_REQ_DIR_EN : TECH_REQ_DIR);
  const r = readTechReqDir(dir, { lang });
  if (r.issues.length) throw new TechReqError(r.issues);
  return r.entries;
}

/* 把同语言技术要求挂到该语言的词条上（与全卡同层：term.techReq = { sections }）。
   只认 term.id 对应的条目；未知 id 文件不挂（由 auditTechReq 报错）。返回原数组便于链式。 */
export function attachTechReq(terms, entries) {
  if (!Array.isArray(terms) || !entries) return terms;
  for (const term of terms) {
    if (term && Object.prototype.hasOwnProperty.call(entries, term.id)) term.techReq = entries[term.id];
  }
  return terms;
}

/* 旧版参考节识别（与母版 isReqCopyHeading 同一口径）：只用于校验提示残留，不改写正文。 */
export function isLegacyReqHeading(h) {
  const s = String(h == null ? '' : h).trim();
  return s === '工程图技术要求（参考）' || /requirements\s*\(reference\)/i.test(s);
}
export function legacyReqIds(terms) {
  const out = [];
  for (const t of terms || []) {
    if (t && Array.isArray(t.sections) && t.sections.some(s => isLegacyReqHeading(s && s.h))) out.push(t.id);
  }
  return out;
}

/* 全量数据审计（只读，不抛错）：
   · errors     —— 已到位文件的语法错误、重复/未知 id、overview 误带技术要求、zh/en 不同构；
   · missingZh / missingEn —— 以中文词条 id 全集减去 overview 为期望的覆盖缺口；
   · stats      —— 供日志显示的覆盖计数；zh / en 为原始读取结果（entries 可交给 attachTechReq）。 */
export function auditTechReq(atlasDir, { ids = [], exemptIds = ['overview'] } = {}) {
  const idList = Array.from(new Set((ids || []).filter(x => typeof x === 'string' && x)));
  const allIds = new Set(idList);
  const exempt = new Set(exemptIds || []);
  const expectedIds = idList.filter(id => !exempt.has(id));
  const zh = readTechReqDir(path.join(atlasDir, TECH_REQ_DIR), { lang: 'zh' });
  const en = readTechReqDir(path.join(atlasDir, TECH_REQ_DIR_EN), { lang: 'en' });
  const errors = [];
  for (const issue of zh.issues.concat(en.issues)) errors.push(formatTechReqIssue(issue));
  for (const [res, dir] of [[zh, TECH_REQ_DIR], [en, TECH_REQ_DIR_EN]]) {
    for (const id of res.ids) {
      const label = dir + '/' + id + '.md';
      if (exempt.has(id)) errors.push(label + '：overview 不应有技术要求文件');
      else if (!allIds.has(id)) errors.push(label + '：未知 id（没有对应的词条）');
    }
  }
  const missingZh = expectedIds.filter(id => !zh.entries[id] && !zh.failedIds.has(id));
  const missingEn = expectedIds.filter(id => !en.entries[id] && !en.failedIds.has(id));
  for (const id of expectedIds) {
    const a = zh.entries[id], b = en.entries[id];
    if (!a || !b) continue;
    const zf = TECH_REQ_DIR + '/' + id + '.md', ef = TECH_REQ_DIR_EN + '/' + id + '.md';
    if (a.sections.length !== b.sections.length) {
      errors.push('中英结构不一致（' + id + '）：中文 ' + a.sections.length + ' 节 / 英文 ' + b.sections.length + ' 节（' + zf + ' ↔ ' + ef + '）');
      continue;
    }
    const zg = a.sections.findIndex(s => s.name === TECH_REQ_GENERAL.zh);
    const eg = b.sections.findIndex(s => s.name === TECH_REQ_GENERAL.en);
    if (zg !== eg) errors.push('中英结构不一致（' + id + '）：通用节位置不同（zh 第 ' + (zg + 1) + ' 节 / en 第 ' + (eg + 1) + ' 节）');
    for (let i = 0; i < a.sections.length; i++) {
      const na = a.sections[i].items.length, nb = b.sections[i].items.length;
      if (na !== nb) errors.push('中英结构不一致（' + id + '）：第 ' + (i + 1) + ' 节「' + a.sections[i].name + '」/「' + b.sections[i].name + '」条目数 zh ' + na + ' ≠ en ' + nb);
    }
  }
  const stats = {
    expected: expectedIds.length,
    zhValid: expectedIds.filter(id => !!zh.entries[id]).length,
    enValid: expectedIds.filter(id => !!en.entries[id]).length,
    bothValid: expectedIds.filter(id => !!zh.entries[id] && !!en.entries[id]).length,
    zhFiles: zh.ids.length,
    enFiles: en.ids.length
  };
  return { zh, en, errors, missingZh, missingEn, missing: missingZh.concat(missingEn), stats, expectedIds };
}
