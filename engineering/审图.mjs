/* 审图.mjs —— 卡牌图鉴的示意图合规检查（2026-11-24 立；2026-11-27 加 --atlas / --lang，修字号继承与居中误报）
 *
 * 判据（对应 `content/内容规范.md` §9）：
 *   硬失败（任一条即「不合格」）：
 *   1. 字号 ≥12（主标签 13）        —— 每个 <text> 的实际字号：自身 font-size，否则取最近一层 <g font-size>
 *                                        两者都没有＝无法判定，按不合格；禁止用 transform="scale()" 缩字
 *   2. 文字不重叠                   —— 用字号估外接框（认 text-anchor：start / middle / end），两两相交即失败
 *   3. 不写死颜色                   —— fill/stroke 不得是 #hex / rgb() / 具名色
 *   4. 有 role="img" 与 aria-label  —— <svg role="img" aria-label="…">
 *   5. 有图                         —— 卡片里一个 <svg> 都没有，按不合格
 *   6. 图解段只放代码块            —— `### 图解` 段里代码块以外的文字行，解析器不收、站点不显示，
 *                                        回写工具还会把它删掉（电机部 36 张的「图注：」即此病），按不合格
 *   仅告警（不阻断）：标签 >6 个；标签 ≥3 却无引线；画布不是 400×225；文字外接框越出画布
 *
 * 2026-11-27 修正的两处（PM 接手实测）：
 *   - 原版只认 <text> 自己的 font-size，电机部 61% 的标签靠 <g font-size> 继承，被整段跳过（漏检）；
 *   - 原版不认 text-anchor，把居中标签当成从 x 起左对齐，框整体右移半个字宽（误报）。
 *
 * 用法：
 *   node engineering/审图.mjs                         # 默认 motor 中文库
 *   node engineering/审图.mjs --atlas=nev             # 指定图鉴（中文 知识库/）
 *   node engineering/审图.mjs --atlas=nev --lang=en   # 英文分册（知识库-en/）
 *   node engineering/审图.mjs --topic=认识电机         # 单主题
 *   node engineering/审图.mjs --json                  # 机器可读输出（rows＝不合格；warnRows＝仅告警）
 * 退出码：0 = 全部通过；1 = 有不合格卡片；2 = 找不到目录。
 */
import fs from 'fs';
import path from 'path';
import { isAppleDouble } from './lib-fs.mjs';

const args = process.argv.slice(2);
const atlasArg = (args.find(a => a.startsWith('--atlas=')) || '').split('=')[1] || 'motor';
const langArg = (args.find(a => a.startsWith('--lang=')) || '').split('=')[1] || 'zh';
const ROOT = `content/图鉴/${atlasArg}/${langArg === 'en' ? '知识库-en' : '知识库'}`;
const topicArg = (args.find(a => a.startsWith('--topic=')) || '').split('=')[1] || '';
const asJson = args.includes('--json');

const NAMED_COLORS = /^(black|white|red|green|blue|gray|grey|#|rgb|hsl)/i;

function cjkLen(s) {
  let n = 0;
  for (const ch of s) n += ch.charCodeAt(0) > 0x2e80 ? 1 : 0.55;
  return n;
}

// 从属性串取字号：先看 font-size="13"，再看 style="font-size:13px"
function pickFontSize(attrs) {
  const direct = (attrs.match(/\bfont-size="([\d.]+)"/) || [])[1];
  if (direct) return parseFloat(direct);
  const inStyle = (attrs.match(/font-size\s*:\s*([\d.]+)px/) || [])[1];
  return inStyle ? parseFloat(inStyle) : null;
}

// 解析全部 <text> 的实际生效字号与对齐方式：自身属性优先，否则沿用最近一层 <g> 的设置
function textBoxes(svg) {
  const out = [];
  const stack = [];
  const re = /<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m;
  while ((m = re.exec(svg))) {
    if (m[0].startsWith('</g>')) { stack.pop(); continue; }
    const parent = stack[stack.length - 1] || {};
    if (m[0].startsWith('<g')) {
      stack.push({
        fs: pickFontSize(m[1]) ?? parent.fs ?? null,
        anchor: ((m[1].match(/\btext-anchor="(start|middle|end)"/) || [])[1]) ?? parent.anchor ?? null,
      });
      continue;
    }
    const attrs = m[2];
    out.push({
      label: m[3].replace(/<[^>]+>/g, '').trim(),
      x: parseFloat((attrs.match(/\bx="([-\d.]+)"/) || [])[1]),
      y: parseFloat((attrs.match(/\by="([-\d.]+)"/) || [])[1]),
      fs: pickFontSize(attrs) ?? parent.fs ?? null,
      anchor: ((attrs.match(/\btext-anchor="(start|middle|end)"/) || [])[1]) ?? parent.anchor ?? 'start',
    });
  }
  return out;
}

// `### 图解` 段里、代码块以外的非空行：lib-md 的 demo 只取代码块，这些行上不了屏，
// 且任何经 entryToMd 回写的工具会把它们静默删掉（往返检查查不出——两次解析都丢）
function strayDemoLines(card) {
  const lines = card.replace(/\r\n/g, '\n').split('\n');
  const i = lines.findIndex(l => /^### 图解\s*$/.test(l));
  if (i < 0) return [];
  const out = [];
  let inBlock = false;
  for (let j = i + 1; j < lines.length && !/^### /.test(lines[j]); j++) {
    const l = lines[j];
    if (/^```\w*\s*$/.test(l)) { inBlock = !inBlock; continue; }
    if (!inBlock && l.trim()) out.push(l.trim());
  }
  return out;
}

// `### 图解` 段里的代码块个数：lib-md 的 demo 只取 blocks[0]，第二个块会被静默丢弃
// （与上面「代码块外文字」同一类丢字问题，往返检查同样查不出——两次解析都丢）
function demoBlockInfo(card) {
  const lines = card.replace(/\r\n/g, '\n').split('\n');
  const i = lines.findIndex(l => /^### 图解\s*$/.test(l));
  if (i < 0) return { blocks: 0, odd: false };
  let fences = 0;
  for (let j = i + 1; j < lines.length && !/^### /.test(lines[j]); j++) if (/^```\w*\s*$/.test(lines[j])) fences++;
  return { blocks: Math.ceil(fences / 2), odd: fences % 2 === 1 };
}

function checkSvg(svg, file) {
  const fatal = [];
  const warn = [];
  const raw = textBoxes(svg);
  // 字号或坐标无从判定的标签：查不了字号与互压，按不合格处理，不让它从闸门底下溜过去
  const unknown = raw.filter(t => t.fs === null || Number.isNaN(t.fs) || Number.isNaN(t.x) || Number.isNaN(t.y));
  if (unknown.length) fatal.push(`${unknown.length} 个标签缺字号或坐标（font-size / x / y）`);
  const texts = raw.filter(t => !unknown.includes(t) && t.label);
  const minFs = texts.length ? Math.min(...texts.map(t => t.fs)) : null;
  const textCount = raw.length;
  const leaders = (svg.match(/<(line|polyline)\b/g) || []).length;
  const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '';
  const [, , canvasW, canvasH] = vb.split(/[\s,]+/).map(Number);

  if (minFs !== null && minFs < 12) fatal.push(`字号 ${minFs}px < 12`);
  if (/transform="[^"]*scale\(/.test(svg)) fatal.push('用 transform="scale()" 缩放');
  if (!/role="img"/.test(svg)) fatal.push('svg 缺 role="img"');
  if (!/aria-label="[^"]+"/.test(svg)) fatal.push('svg 缺 aria-label');
  if (textCount > 6) warn.push(`标签 ${textCount} 个（建议 ≤6）`);
  if (textCount >= 3 && leaders === 0) warn.push('有标签但无引线');
  if (vb && vb.replace(/\s+/g, ' ').trim() !== '0 0 400 225') warn.push(`画布 ${vb}`);

  const colorBad = [...svg.matchAll(/\b(fill|stroke)="([^"]+)"/g)]
    .map(m => m[2].trim())
    .filter(v => v !== 'none' && !v.startsWith('var(') && v !== 'currentColor' && NAMED_COLORS.test(v));
  if (colorBad.length) fatal.push(`写死颜色 ${[...new Set(colorBad)].slice(0, 3).join('/')}`);

  // 外接框：宽＝字数×字号（汉字 1 个字宽、西文 0.55），高＝1.2 倍字号；左边按 text-anchor 折算
  const boxes = texts.map(t => {
    const w = cjkLen(t.label) * t.fs;
    const left = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
    return { label: t.label, left, right: left + w, top: t.y - t.fs * 0.9, bottom: t.y + t.fs * 0.3 };
  });
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 1 && oy > 1) fatal.push(`标签重叠：「${a.label}」×「${b.label}」`);
    }
  }
  if (canvasW && canvasH) {
    for (const b of boxes) {
      if (b.right > canvasW + 1 || b.left < -1 || b.top < -1 || b.bottom > canvasH + 1) warn.push(`文字越出画布：「${b.label}」`);
    }
  }
  return { file, textCount, minFs, leaders, fatal, warn };
}

if (!fs.existsSync(ROOT)) {
  console.error(`找不到目录：${ROOT}（--atlas=${atlasArg} --lang=${langArg}）`);
  process.exit(2);
}

const rows = [];
for (const topic of fs.readdirSync(ROOT)) {
  if (isAppleDouble(topic)) continue;
  if (topicArg && topic !== topicArg) continue;
  const dir = path.join(ROOT, topic);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith('.md') || isAppleDouble(f)) continue;
    const p = path.join(dir, f);
    const s = fs.readFileSync(p, 'utf8');
    const svgs = s.match(/<svg[\s\S]*?<\/svg>/g) || [];
    const stray = strayDemoLines(s);
    const block = demoBlockInfo(s);
    const strayFatal = stray.length ? [`图解段代码块外有文字 ${stray.length} 行（解析器不收、上不了屏）：「${stray[0].slice(0, 24)}」`] : [];
    if (block.odd) strayFatal.push('图解段代码块围栏不成对（解析器会截断）');
    if (block.blocks > 1) strayFatal.push(`图解段有 ${block.blocks} 个代码块（解析器只取第一个，其余上不了屏）`);
    if (!svgs.length) { rows.push({ file: p, textCount: 0, minFs: null, leaders: 0, fatal: ['无 SVG', ...strayFatal], warn: [] }); continue; }
    for (const svg of svgs) { const r = checkSvg(svg, p); r.fatal.unshift(...strayFatal); rows.push(r); }
  }
}

const bad = rows.filter(r => r.fatal.length);
const warned = rows.filter(r => !r.fatal.length && r.warn.length);

if (asJson) {
  console.log(JSON.stringify({
    atlas: atlasArg,
    lang: langArg,
    total: rows.length,
    failed: bad.length,
    warned: warned.length,
    rows: bad,
    warnRows: warned.map(r => ({ file: r.file, textCount: r.textCount, minFs: r.minFs, warn: [...new Set(r.warn)] })),
  }, null, 1));
} else {
  console.log(`[${atlasArg} · ${langArg === 'en' ? '英文分册 知识库-en' : '中文库 知识库'}]`);
  const byTopic = {};
  for (const r of rows) {
    const t = path.basename(path.dirname(r.file));
    byTopic[t] = byTopic[t] || { n: 0, bad: 0 };
    byTopic[t].n++;
    if (r.fatal.length) byTopic[t].bad++;
  }
  for (const t of Object.keys(byTopic)) {
    console.log(`${String(byTopic[t].bad).padStart(3)} / ${String(byTopic[t].n).padEnd(3)} 不合格  ${t}`);
  }
  console.log(`\n合计：${rows.length} 张，不合格 ${bad.length} 张（另有 ${warned.length} 张仅告警）`);
  if (bad.length) {
    console.log('\n前 12 张不合格明细：');
    for (const r of bad.slice(0, 12)) console.log(`  ${path.relative('.', r.file)}  →  ${[...new Set(r.fatal)].join('；')}`);
  }
}

process.exit(bad.length ? 1 : 0);
