/* ============================================================
   engineering/任务清单.mjs —— ROADMAP §一 任务清单解析、对话简表与结构门禁（2026-12-30 立）
   用法：
     node engineering/任务清单.mjs                     输出对话简表（Markdown，一张表）
     node engineering/任务清单.mjs --recent=6          指定近期完成条数（默认 6）
     node engineering/任务清单.mjs --check             校验 ROADMAP 任务清单结构，失败退出码 1
     node engineering/任务清单.mjs --roadmap=<路径>    指定 ROADMAP 文件（体检与负例自测复用）
   为什么需要它：对话里的任务清单原来靠 PM 手抄 ROADMAP.md §一，字段、排序、状态词
     容易漏或临场加字段。现在简表由脚本从唯一权威生成，结构由 --check 机器把关。
   口径（ROADMAP.md §一）：
     · 7 字段固定：编号／状态／任务难度／任务量／任务标题／白话说明／描述
     · 不设「执行顺序」列——行序即执行顺序
     · 对话简表只列「近期完成（默认最近 6 项，按收口先后）＋全部未完成」；
       未完成按 待你验收 → 进行中 → 暂缓 → 最后，同级按表内实际先后
     · 状态词只允许 ✅完成／◉待你验收／◐进行中／○暂缓／⏸最后
     · 历史保留行（T32/T33）的状态为「已被 T<n> 取代，验收以 T<n> 为准」——
       这是 ROADMAP 明文保留的取代标注，不是新状态词；仅精确匹配该句式时放行并计数
   红线：只读 ROADMAP、只写 stdout；不写文件、不生成 HTML；零依赖，只用 Node 内置模块。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const FIELDS = ['编号', '状态', '任务难度', '任务量', '任务标题', '白话说明', '描述'];
export const STATUSES = ['✅完成', '◉待你验收', '◐进行中', '○暂缓', '⏸最后'];
export const DIFFICULTIES = ['低', '低偏中', '中', '中高', '高', '—'];
export const SIZES = ['小', '小–中', '中', '大', '—'];
const STATUS_PRIORITY = { '◉待你验收': 0, '◐进行中': 1, '○暂缓': 2, '⏸最后': 3 };
const LEGACY_SUPERSEDED = /^已被\s*[TB]\d+\s*取代[，,]\s*验收以\s*[TB]\d+\s*为准$/;

/* 拆一行 Markdown 表格：保留单元格里的 \| 转义，返回去掉首尾竖线后的单元格数组 */
function splitRow(line) {
  let s = line.trim();
  if (!s.startsWith('|')) return null;
  s = s.slice(1);
  if (s.endsWith('|') && s[s.length - 2] !== '\\') s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
    if (ch === '|') { cells.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

const norm = (s) => s.replace(/[`*_~]/g, '').replace(/\s+/g, '').trim();

function candidateLabel(raw) {
  let label = raw.split(/\s*——\s*/)[0];
  label = label.replace(/[（(].*$/, '');
  label = label.split(/[：:]/)[0];
  return label.replace(/[`*_~]/g, '').trim();
}

/* 同源校验：读 ROADMAP 全文，返回 { errors, warnings, tasks, candidates, stats } */
export function validateTaskList(text) {
  const errors = [];
  const warnings = [];
  const tasks = [];
  const candidates = [];
  const stats = { total: 0, completed: 0, pending: 0, doing: 0, paused: 0, last: 0, legacy: 0 };
  const err = (line, msg) => errors.push((line ? `第 ${line} 行：` : '') + msg);

  if (typeof text !== 'string' || !text.trim()) {
    err(0, 'ROADMAP 内容为空，无法解析任务清单。');
    return { errors, warnings, tasks, candidates, stats };
  }
  const lines = text.split(/\r?\n/);

  /* ---------- 定位 §一 的「### 任务清单」小节 ---------- */
  const taskHead = lines.findIndex(l => /^###\s+任务清单(?:[（(\s]|$)/.test(l));
  if (taskHead < 0) {
    err(0, '未找到「### 任务清单」小节标题：ROADMAP §一 结构已变，请恢复该标题或同步更新 engineering/任务清单.mjs。');
    return { errors, warnings, tasks, candidates, stats };
  }
  let sectionEnd = lines.length;
  for (let i = taskHead + 1; i < lines.length; i++) {
    if (/^#{2,3}\s+/.test(lines[i])) { sectionEnd = i; break; }
  }

  /* ---------- 表头与分隔行 ---------- */
  let headerIdx = -1;
  for (let i = taskHead + 1; i < sectionEnd; i++) {
    if (/^\s*\|/.test(lines[i])) { headerIdx = i; break; }
  }
  if (headerIdx < 0) {
    err(taskHead + 1, '「### 任务清单」下未找到任务清单表头：应有 7 列（编号/状态/任务难度/任务量/任务标题/白话说明/描述）。');
  } else {
    const header = splitRow(lines[headerIdx]);
    if (!header) {
      err(headerIdx + 1, '任务清单表头无法解析。');
    } else if (header.some(h => h.includes('执行顺序'))) {
      err(headerIdx + 1, `任务清单表头含「执行顺序」列（实际 ${header.length} 列：${header.join('｜')}）：不设执行顺序列，行序即执行顺序。`);
    } else if (header.length !== FIELDS.length) {
      err(headerIdx + 1, `任务清单表头应为 ${FIELDS.length} 列（${FIELDS.join('/')}），实际 ${header.length} 列：${header.join('｜') || '（空）'}。`);
    } else if (header.some((h, i) => h !== FIELDS[i])) {
      err(headerIdx + 1, `任务清单表头列名或顺序不符：应为 ${FIELDS.join('｜')}，实际 ${header.join('｜')}。`);
    }
    const sepIdx = headerIdx + 1;
    const sep = sepIdx < sectionEnd ? splitRow(lines[sepIdx]) : null;
    if (!sep || !sep.every(c => /^:?-{3,}:?$/.test(c))) {
      err(sepIdx + 1, `任务清单表头下一行应为 ${FIELDS.length} 列 Markdown 分隔行（|---|---|…），实际：${(lines[sepIdx] || '（缺行）').trim().slice(0, 60)}。`);
    } else if (sep.length !== FIELDS.length) {
      err(sepIdx + 1, `任务清单分隔行应为 ${FIELDS.length} 列，实际 ${sep.length} 列。`);
    }

    /* ---------- 数据行 ---------- */
    const seen = new Map();
    for (let i = headerIdx + 2; i < sectionEnd; i++) {
      const line = lines[i];
      if (!/^\s*\|/.test(line)) break;
      const lineNo = i + 1;
      const cells = splitRow(line);
      if (!cells) { err(lineNo, '表格行无法解析。'); continue; }
      if (cells.length !== FIELDS.length) {
        err(lineNo, `任务清单行应有 ${FIELDS.length} 格（${FIELDS.join('/')}），实际 ${cells.length} 格：${line.trim().slice(0, 80)}。`);
        continue;
      }
      const [id, status, difficulty, size, title, plain, desc] = cells;
      let rowOk = true;
      if (!/^[TB]\d+$/.test(id)) {
        err(lineNo, `编号「${id}」不合法：应为 T<数字> 或 B<数字>（如 T12、B5）。`);
        rowOk = false;
      } else if (seen.has(id)) {
        err(lineNo, `编号 ${id} 重复（首次出现于第 ${seen.get(id)} 行）：编号一经分配不重排、不回收。`);
        rowOk = false;
      } else {
        seen.set(id, lineNo);
      }
      const isLegacy = LEGACY_SUPERSEDED.test(status);
      if (!STATUSES.includes(status) && !isLegacy) {
        err(lineNo, `状态「${status}」不合法：只允许 ${STATUSES.join(' / ')}。`);
        rowOk = false;
      }
      if (!DIFFICULTIES.includes(difficulty)) {
        err(lineNo, `任务难度「${difficulty}」不合法：只允许 ${DIFFICULTIES.join(' / ')}。`);
        rowOk = false;
      }
      if (!SIZES.includes(size)) {
        err(lineNo, `任务量「${size}」不合法：只允许 ${SIZES.join(' / ')}。`);
        rowOk = false;
      }
      if (!title) { err(lineNo, `编号 ${id || '（空）'} 缺少任务标题。`); rowOk = false; }
      if (!desc) { err(lineNo, `编号 ${id || '（空）'} 缺少描述。`); rowOk = false; }
      if (!rowOk) continue;
      tasks.push({ id, status, difficulty, size, title, plain, desc, line: lineNo, legacy: isLegacy });
      if (isLegacy) { stats.legacy++; continue; }
      if (status === '✅完成') stats.completed++;
      else if (status === '◉待你验收') stats.pending++;
      else if (status === '◐进行中') stats.doing++;
      else if (status === '○暂缓') stats.paused++;
      else if (status === '⏸最后') stats.last++;
    }
  }

  /* ---------- 编号不回收：ROADMAP 里明确标为已删/作废/退役的编号不得再出现在表里 ---------- */
  {
    const retired = new Map();
    const pats = [/([TB]\d+)\s*(?:已删|已删除|作废|退役)/g, /(?:已删|已删除|作废|退役)[^\n]{0,8}?([TB]\d+)/g];
    for (const re of pats) {
      for (const m of text.matchAll(re)) {
        if (!retired.has(m[1])) retired.set(m[1], (text.slice(0, m.index).match(/\n/g) || []).length + 1);
      }
    }
    for (const t of tasks) {
      if (retired.has(t.id)) {
        err(t.line, `编号 ${t.id} 曾被标记为已删/作废/退役（第 ${retired.get(t.id)} 行）：编号不回收，请改用新编号。`);
      }
    }
  }

  /* ---------- 未立项候选 ---------- */
  const candHead = lines.findIndex(l => /^\*\*未立项候选/.test(l));
  if (candHead < 0) {
    err(0, '未找到「**未立项候选…**」块：ROADMAP §一 结构已变，请恢复该块或同步更新 engineering/任务清单.mjs。');
  } else {
    for (let i = candHead + 1; i < lines.length; i++) {
      const raw = lines[i].trim();
      if (!raw) continue;
      if (!/^[-*]\s+/.test(raw)) break;
      const body = raw.replace(/^[-*]\s+/, '');
      if (/^~~/.test(body)) continue;                 /* 删除线条目＝已立项，不再算候选 */
      const label = candidateLabel(body);
      if (label) candidates.push({ label, raw: body, line: i + 1 });
    }
    if (!candidates.length) warnings.push('「未立项候选」块下没有现行候选条目（只剩已立项删除线或空块）。');
    /* 候选不得混进任务表：按任务标题归一后比对 */
    for (const c of candidates) {
      const cl = norm(c.label);
      if (cl.length < 3) continue;
      for (const t of tasks) {
        const tl = norm(t.title);
        if (tl === cl || tl.includes(cl) || (tl.length >= 3 && cl.includes(tl))) {
          err(t.line, `未立项候选「${c.label}」（第 ${c.line} 行）出现在任务表（任务标题「${t.title}」）：候选须先立项拿到编号才能进任务表。`);
        }
      }
    }
  }

  stats.total = tasks.length;
  return { errors, warnings, tasks, candidates, stats };
}

/* 生成对话简表：近期完成（按收口先后＝表内行序，取最近 N 项）＋全部未完成（按状态优先级，同级按表内先后） */
export function buildDigest(result, recent = 6) {
  const completed = result.tasks.filter(t => !t.legacy && t.status === '✅完成');
  const recentDone = recent > 0 ? completed.slice(-recent) : [];
  const open = result.tasks
    .map((t, idx) => ({ t, idx }))
    .filter(({ t }) => !t.legacy && Object.prototype.hasOwnProperty.call(STATUS_PRIORITY, t.status))
    .sort((a, b) => (STATUS_PRIORITY[a.t.status] - STATUS_PRIORITY[b.t.status]) || (a.idx - b.idx))
    .map(({ t }) => t);
  return [...recentDone, ...open];
}

function escapeCell(s) {
  return String(s).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
}

export function renderTable(rows) {
  const out = [];
  out.push('| ' + FIELDS.join(' | ') + ' |');
  out.push('|' + FIELDS.map(() => '---').join('|') + '|');
  for (const r of rows) {
    out.push('| ' + [r.id, r.status, r.difficulty, r.size, r.title, r.plain, r.desc].map(escapeCell).join(' | ') + ' |');
  }
  return out.join('\n');
}

function main() {
  const argv = process.argv.slice(2);
  const CHECK = argv.includes('--check');
  const fileArg = argv.find(a => a.startsWith('--roadmap='));
  const recentArg = argv.find(a => a.startsWith('--recent='));
  const roadmapPath = fileArg ? path.resolve(fileArg.slice('--roadmap='.length)) : path.join(ROOT, 'ROADMAP.md');
  let recent = 6;
  if (recentArg) {
    recent = Number(recentArg.slice('--recent='.length));
    if (!Number.isInteger(recent) || recent < 0) {
      console.error('✗ --recent= 需要非负整数，例如 --recent=6');
      process.exit(2);
    }
  }
  if (!fs.existsSync(roadmapPath)) {
    console.error(`✗ 找不到 ROADMAP 文件：${roadmapPath}`);
    process.exit(2);
  }
  const result = validateTaskList(fs.readFileSync(roadmapPath, 'utf8'));

  if (CHECK) {
    for (const w of result.warnings) console.log('⚠ ' + w);
    if (result.errors.length) {
      console.log(`✗ ROADMAP 任务清单结构校验失败（${result.errors.length} 项）：`);
      for (const e of result.errors) console.log('  ✗ ' + e);
      process.exit(1);
    }
    const s = result.stats;
    console.log(`✓ ROADMAP 任务清单结构校验通过：${s.total} 项（✅完成 ${s.completed}／◉待你验收 ${s.pending}／◐进行中 ${s.doing}／○暂缓 ${s.paused}／⏸最后 ${s.last}${s.legacy ? `／历史取代标注 ${s.legacy}` : ''}），未立项候选 ${result.candidates.length} 条。`);
    return;
  }

  if (result.errors.length) {
    for (const e of result.errors) console.error('✗ ' + e);
    console.error(`✗ 任务清单结构不合法（${result.errors.length} 项），已停止输出；先跑 node engineering/任务清单.mjs --check 修复。`);
    process.exit(1);
  }
  console.log(renderTable(buildDigest(result, recent)));
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) main();
