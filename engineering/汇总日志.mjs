/* ============================================================
   engineering/汇总日志.mjs —— 把三处源日志合并成产品总日志
   用法：node engineering/汇总日志.mjs         合并并写 content/更新日志.md
         node engineering/汇总日志.mjs --check 只检查总日志是否落后（校验.mjs 也调这个函数）
   源（谁写谁的）：
     · content/产品更新日志.md        项目经理（跨部/产品级事件，版本号只在这里）
     · engineering/更新日志.md        引擎工程师（可感知的引擎变化）
     · content/图鉴/<图鉴id>/更新日志.md  各部图鉴工程师（本部内容变化）
   产物：content/更新日志.md —— 拼合只读这一份，站点里切哪部图鉴都是同一份。
   英文：content/更新日志-en.md 由项目经理补齐（本脚本不机翻，只报「缺哪几条」）。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isAppleDouble } from './lib-fs.mjs';
import { parseChangelogMd } from './lib-md.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');
const OUT_ZH = path.join(CONTENT, '更新日志.md');
const OUT_EN = path.join(CONTENT, '更新日志-en.md');

/* 2026-11-15：内容条目必须能看出属于哪部图鉴。
   规则：图鉴源日志**只放内容类条目**，由脚本自动加「【图鉴名】」前缀（不分日期）；
   工程类写 engineering/更新日志.md、产品级写 content/产品更新日志.md，都不带图鉴名。 */

const HEADER = `# 更新日志 · 知识图鉴

<!-- 本文件由 engineering/汇总日志.mjs 汇总生成，请勿手改条目：
     要改去源文件改，再跑 node engineering/汇总日志.mjs。
     源：content/产品更新日志.md ＋ engineering/更新日志.md ＋ content/图鉴/<图鉴id>/更新日志.md
     版本号（vX.Y.Z）只在本文件的里程碑条目里出现；英文镜像 content/更新日志-en.md 由项目经理补齐。
     格式约定见 engineering/lib-md.mjs parseChangelogMd。

     内容类条目（不论日期）都带【图鉴名】；工程类不标（引擎全站共用）；产品级条目带版本号。 -->
`;

/* 把一段 md 切成「按 ## 日期 分块」；每块保留原文，附 date/title 供排序去重 */
export function parseBlocks(text, source = '') {
  /* 仅拆包指定 source 时检查原始条目，汇总命令与历史日志读取仍沿用宽松模式。 */
  const lines = (source ? text.replace(/<!--[\s\S]*?-->/g, '') : text).split('\n');
  const blocks = [];
  let date = null;
  let cur = null;
  const bad = detail => { throw new Error('源日志异常 ' + source + '：' + detail); };
  for (const line of lines) {
    if (source && /[\u0000\uFFFD]/.test(line)) bad('无法解码的字符');
    const md = line.match(/^## (\d{4}-\d{2}-\d{2})\s*$/);
    if (md) {
      if (source) {
        const time = Date.parse(md[1]);
        if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== md[1]) bad('无效日期 ' + md[1]);
        if (date && !cur) bad(date + ' 缺标题');
      }
      if (cur) blocks.push(cur);
      cur = null;
      date = md[1];
      continue;
    }
    if (source && /^##(?!#)/.test(line)) bad('日期格式错误 ' + line);
    /* 2026-11-23 修：同一日期下可能有多个 ### 小节（如「第一批 / 第二批」）。
       原实现只取当天第一个标题，后面的小节被当成正文吞掉、拿不到【图鉴名】前缀。
       改为每个 ### 起一个新块，正文从该行开始；日期与首个 ### 之间的注释行丢弃。 */
    const mt = line.match(/^###\s+(.+?)\s*$/);
    if (source && line.startsWith('###') && (!date || !mt || !mt[1].trim())) bad('标题或所属日期无效 ' + line);
    if (!date) continue;
    if (mt) {
      if (cur) blocks.push(cur);
      cur = { date, lines: ['## ' + date, line], title: mt[1] };
      continue;
    }
    if (source && line.trim() && (!cur || !/^(?:- |收录[:：])\s*\S/.test(line.trim()))) {
      bad(date + ' 明细格式错误 ' + line);
    }
    if (!cur) continue;
    cur.lines.push(line);
  }
  if (source && !cur) bad(date ? date + ' 缺标题' : '无有效条目');
  if (cur) blocks.push(cur);
  return blocks.filter(b => b.title);
}

/* 采集三处源；同日顺序 = 产品 → 工程 → 图鉴（按 code） */
export function collectSources({ root = ROOT, required = false } = {}) {
  const out = [];
  const content = path.join(root, 'content');
  const add = (file, label, rank) => {
    if (!required && !fs.existsSync(file)) return;
    const text = fs.readFileSync(file, 'utf8');
    const blocks = parseBlocks(text, required ? path.relative(root, file) : '');
    for (const b of blocks) {
      out.push({ ...b, source: label, rank });
    }
  };
  add(path.join(content, '产品更新日志.md'), '产品', 0);
  add(path.join(root, 'engineering', '更新日志.md'), '工程', 1);

  const dir = path.join(content, '图鉴');
  if (fs.existsSync(dir)) {
    const rows = [];
    for (const id of fs.readdirSync(dir)) {
      if (isAppleDouble(id)) continue;
      const cfg = path.join(dir, id, '站点配置.js');
      if (!fs.existsSync(cfg)) continue;
      /* 显示名取该部 brandName（如「材料知识图鉴」）——日志里给读者看的名字，不是目录 id */
      const raw = fs.readFileSync(cfg, 'utf8');
      const m = raw.match(/brandName:\s*'([^']+)'/);
      rows.push({ id, file: path.join(dir, id, '更新日志.md'), name: m ? m[1] : id });
    }
    rows.sort((a, b) => a.id.localeCompare(b.id));
    for (const r of rows) {
      const before = out.length;
      add(r.file, '图鉴:' + r.id, 2);
      for (let i = before; i < out.length; i++) out[i].atlasName = r.name;
    }
  }
  return out;
}

/* 拆包直接消费三处源。与汇总后拼合共用排序、去重、图鉴名前缀和 Markdown 解析。 */
export function buildChangelog(root = ROOT) {
  const entries = mergeEntries(collectSources({ root, required: true }));
  const log = parseChangelogMd(render(entries));
  if (log.length !== entries.length) throw new Error('源日志汇总后条数不符');
  const empty = log.find(e => !e.items.length);
  if (empty) throw new Error('源日志缺少明细：' + empty.date + ' ' + empty.title);
  return log;
}

/* 合并：日期倒序；同日按 rank；同 (date,title) 去重（前者优先） */
export function mergeEntries(list) {
  const seen = new Set();
  const kept = [];
  for (const b of list) {
    const key = b.date + '\u0000' + b.title;
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(b);
  }
  return kept.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.rank - b.rank));
}

export function render(entries) {
  return HEADER + '\n' + entries.map(e => {
    let text = e.lines.join('\n').replace(/\n+$/, '');
    if (e.atlasName && !/^【/.test(e.title || '')) {
      text = text.replace(/^###\s+(.+)$/m, '### 【' + e.atlasName + '】$1');
    }
    return text;
  }).join('\n\n') + '\n';
}

/* 总日志是否覆盖了全部源条目（校验的「汇总新鲜度」闸门） */
export function staleSources(entries, aggregateBlocks) {
  const stripTag = t => String(t || '').replace(/^【[^】]+】/, '');
  const have = new Set(aggregateBlocks.map(b => b.date + '\u0000' + stripTag(b.title)));
  return entries.filter(e => !have.has(e.date + '\u0000' + e.title)).map(e => `${e.date} ${e.title}（${e.source}）`);
}

function main() {
  const entries = mergeEntries(collectSources());
  const checkOnly = process.argv.includes('--check');
  if (checkOnly) {
    const have = fs.existsSync(OUT_ZH) ? parseBlocks(fs.readFileSync(OUT_ZH, 'utf8')) : [];
    const miss = staleSources(entries, have);
    if (miss.length) {
      console.log('✗ 总日志落后 ' + miss.length + ' 条，先跑 node engineering/汇总日志.mjs');
      miss.slice(0, 8).forEach(m => console.log('   - ' + m));
      process.exit(1);
    }
    console.log('✓ 总日志与三处源一致（' + entries.length + ' 条）');
    return;
  }
  fs.writeFileSync(OUT_ZH, render(entries), 'utf8');

  /* 英文只报缺口：按「同日第几条」对齐，不机翻 */
  const enBlocks = fs.existsSync(OUT_EN) ? parseBlocks(fs.readFileSync(OUT_EN, 'utf8')) : [];
  const byDate = new Map();
  for (const e of entries) byDate.set(e.date, (byDate.get(e.date) || 0) + 1);
  const enByDate = new Map();
  for (const b of enBlocks) enByDate.set(b.date, (enByDate.get(b.date) || 0) + 1);
  const holes = [];
  for (const [d, n] of byDate) if ((enByDate.get(d) || 0) < n) holes.push(d + ' 缺 ' + (n - (enByDate.get(d) || 0)) + ' 条');

  console.log('✓ 总日志已写：' + entries.length + ' 条 → ' + path.relative(ROOT, OUT_ZH));
  for (const e of entries.slice(0, 3)) console.log('   · ' + e.date + ' ' + e.title + '（' + e.source + '）');
  if (holes.length) console.log('⚠ 英文待补：' + holes.join('；') + '（content/更新日志-en.md）');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
