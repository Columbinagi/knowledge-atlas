/* ============================================================
   engineering/体检日志.mjs —— 更新日志完整性门禁（2026-12-29 R1 立）
   用法：node engineering/体检日志.mjs        三查全跑；缺任一条即红（退出码 1）

   为什么需要它：v1.12.0 上线时 `content/产品更新日志.md` 里没有 v1.12.0 里程碑条目，
     母版与卡片改动也可能先合、后补日志——「日志要写」写在文字里就没人拦。
     本脚本把这件事变成发布前的一条命令，缺条目即红。

   查三件事（都以「最新 release tag」为基线，区间 = <最新 tag>..HEAD）：
     ① 里程碑条目：`git describe --tags --abbrev=0 --match 'v*'` 得到的版本号，
        必须在 `content/产品更新日志.md` 有「### vX.Y.Z …」条目；
     ② 母版改动有日志：区间内 `templates/**` 有改动时，`engineering/更新日志.md`
        或 `content/产品更新日志.md` 至少有一处**最新条目日期** >= 这些改动文件的
        最后提交日期；
     ③ 卡片改动有日志：区间内 `content/图鉴/<id>/知识库/**` 有改动时，该部
        `content/图鉴/<id>/更新日志.md` 必须有**最新条目日期** >= 改动日期。
   口径：
     · 「最新条目日期」= 该源日志里 `## YYYY-MM-DD` 日期块的最大值（不认 ### 标题）；
     · 「改动日期」= 区间内触碰这些文件的提交日期最大值（committer date，--date=short）；
     · 区间内没有对应改动时该项记 ✓（无事可查，不是漏写）；
     · `知识库-en/` 不在本门禁范围内（只查中文知识库，见任务书口径）。
   触发时机：发布 / 部署前（`node engineering/闸门.mjs --release` 已在发布前步骤里跑它）。
   红线：只读（git ＋ 三处源日志），零依赖（只用 Node 内置模块），不改任何文件。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PRODUCT_LOG = 'content/产品更新日志.md';
const ENG_LOG = 'engineering/更新日志.md';

function git(args) {
  const r = spawnSync('git', ['-c', 'core.quotepath=false', ...args], { cwd: ROOT, encoding: 'utf8' });
  return { ok: r.status === 0, out: (r.stdout || '').trim(), err: (r.stderr || '').trim() };
}

function readText(rel) {
  try { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); } catch (e) { return null; }
}

/* 源日志里「## YYYY-MM-DD」日期块的最大值；没有日期块返回 '' */
function latestDate(text) {
  let best = '';
  for (const m of text.matchAll(/^##\s+(\d{4}-\d{2}-\d{2})\s*$/gm)) if (m[1] > best) best = m[1];
  return best;
}

/* 里程碑条目：### vX.Y.Z 标题（版本号必须完整，后面接空格或行尾） */
function milestoneVersions(text) {
  const set = new Set();
  for (const m of text.matchAll(/^###\s+v(\d+\.\d+\.\d+)(?![\d.])/gm)) set.add(m[1]);
  return set;
}

/* 区间内触碰这些文件的提交日期最大值；查不到返回 '' */
function lastChangeDate(range, files) {
  if (!files.length) return '';
  const r = git(['log', '--date=short', '--format=%cd', range, '--', ...files]);
  if (!r.ok) return '';
  let best = '';
  for (const line of r.out.split('\n')) {
    const d = line.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d > best) best = d;
  }
  return best;
}

const results = [];
function record(id, ok, detail) { results.push({ id, ok, detail }); }

/* ---------- 基线：最新 release tag ---------- */
const desc = git(['describe', '--tags', '--abbrev=0', '--match', 'v*']);
const tag = desc.ok ? desc.out.split('\n')[0].trim() : '';
const range = tag ? tag + '..HEAD' : '';

/* ---------- ① 最新 tag 必须在产品日志有里程碑条目 ---------- */
{
  if (!tag) {
    record('①', false, '找不到任何 v* release tag（`git describe --tags --abbrev=0 --match \'v*\'` 失败：' + (desc.err || '无输出') + '）——发布只认 tag，未打 tag 不部署；先在验收通过的 main 提交上打 vX.Y.Z 并推送。');
  } else {
    const ver = tag.replace(/^v/, '');
    const text = readText(PRODUCT_LOG);
    if (text === null) {
      record('①', false, '缺 ' + PRODUCT_LOG + '：产品级日志不存在，里程碑条目无处可写。');
    } else if (!milestoneVersions(text).has(ver)) {
      record('①', false, PRODUCT_LOG + ' 里没有「### ' + tag + ' …」里程碑条目——缺这一条；在该文件顶部补一条日期块＋`### ' + tag + ' 标题` ＋明细，再跑 node engineering/汇总日志.mjs。');
    } else {
      record('①', true, '最新 tag ' + tag + ' 在 ' + PRODUCT_LOG + ' 有里程碑条目');
    }
  }
}

/* ---------- 区间内改动的文件清单 ---------- */
let changed = [];
let diffErr = '';
if (tag) {
  const diff = git(['diff', '--name-only', range]);
  if (!diff.ok) diffErr = diff.err || 'git diff 退出码非 0';
  else changed = diff.out.split('\n').map(s => s.trim()).filter(Boolean);
}

/* ---------- ② templates/** 改动 → 工程或产品日志 ---------- */
{
  if (!tag) {
    record('②', false, '没有基线 tag，判不了 templates/** 是否有改动（先解决 ①）。');
  } else if (diffErr) {
    record('②', false, '读 `git diff --name-only ' + range + '` 失败：' + diffErr);
  } else {
    const tpl = changed.filter(f => f.startsWith('templates/'));
    if (!tpl.length) {
      record('②', true, '区间 ' + range + ' 内 templates/** 无改动（无需条目）');
    } else {
      const changeDate = lastChangeDate(range, tpl);
      const engText = readText(ENG_LOG);
      const prodText = readText(PRODUCT_LOG);
      const engDate = engText === null ? '' : latestDate(engText);
      const prodDate = prodText === null ? '' : latestDate(prodText);
      const best = engDate > prodDate ? engDate : prodDate;
      const where = '（' + ENG_LOG + ' 最新 ' + (engDate || '无日期块') + '／' + PRODUCT_LOG + ' 最新 ' + (prodDate || '无日期块') + '）';
      if (!changeDate) {
        record('②', false, '区间内 templates/** 有改动（' + tpl.slice(0, 3).join('、') + (tpl.length > 3 ? ' 等 ' + tpl.length + ' 个' : '') + '），但查不到它们的提交日期——先确认这些改动已提交，再重跑。');
      } else if (!best || best < changeDate) {
        record('②', false, '区间内 templates/** 有改动（' + tpl.slice(0, 3).join('、') + (tpl.length > 3 ? ' 等 ' + tpl.length + ' 个' : '') + '，最后提交日 ' + changeDate + '），但工程/产品日志没有日期 >= ' + changeDate + ' 的条目' + where + '——缺这一条：在 ' + ENG_LOG + ' 或 ' + PRODUCT_LOG + ' 顶部补一条 `## ' + changeDate + '` ＋ ### 标题 ＋明细，再跑 node engineering/汇总日志.mjs。');
      } else {
        record('②', true, 'templates/** 改动（' + tpl.length + ' 个，最后提交日 ' + changeDate + '）已有日期 ' + best + ' 的条目');
      }
    }
  }
}

/* ---------- ③ content/图鉴/<id>/知识库/** 改动 → 该部日志 ---------- */
{
  if (!tag) {
    record('③', false, '没有基线 tag，判不了知识库是否有改动（先解决 ①）。');
  } else if (diffErr) {
    record('③', false, '读 `git diff --name-only ' + range + '` 失败：' + diffErr);
  } else {
    const byAtlas = new Map();
    for (const f of changed) {
      const m = f.match(/^content\/图鉴\/([^/]+)\/知识库\//);
      if (!m) continue;
      if (!byAtlas.has(m[1])) byAtlas.set(m[1], []);
      byAtlas.get(m[1]).push(f);
    }
    if (!byAtlas.size) {
      record('③', true, '区间 ' + range + ' 内 content/图鉴/*/知识库/** 无改动（无需条目）');
    } else {
      for (const [id, files] of [...byAtlas.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
        const rel = 'content/图鉴/' + id + '/更新日志.md';
        const changeDate = lastChangeDate(range, files);
        const text = readText(rel);
        if (text === null) {
          record('③', false, '图鉴 ' + id + '：区间内知识库有改动（' + files.length + ' 个文件），但缺 ' + rel + '——缺这一条：先补该部更新日志再跑。');
          continue;
        }
        const latest = latestDate(text);
        if (!changeDate) {
          record('③', false, '图鉴 ' + id + '：知识库有改动（' + files.length + ' 个文件），但查不到提交日期——先确认改动已提交，再重跑。');
        } else if (!latest || latest < changeDate) {
          record('③', false, '图鉴 ' + id + '：知识库有改动（' + files.slice(0, 3).join('、') + (files.length > 3 ? ' 等 ' + files.length + ' 个' : '') + '，最后提交日 ' + changeDate + '），但 ' + rel + ' 最新条目日期是 ' + (latest || '无日期块') + '——缺这一条：在该文件顶部补一条 `## ' + changeDate + '` ＋ ### 标题 ＋明细，再跑 node engineering/汇总日志.mjs。');
        } else {
          record('③', true, '图鉴 ' + id + '：知识库改动（' + files.length + ' 个，最后提交日 ' + changeDate + '）已有日期 ' + latest + ' 的条目');
        }
      }
    }
  }
}

/* ---------- 报告 ---------- */
console.log('—— 更新日志完整性门禁（基线 tag ' + (tag || '无') + '，区间 ' + (range || '不可用') + '）——');
for (const r of results) console.log('  ' + (r.ok ? '✓' : '✗') + ' ' + r.id + ' ' + r.detail);
const bad = results.filter(r => !r.ok);
if (bad.length) {
  console.log('\n✗ ' + bad.length + ' 项不通过（' + bad.map(r => r.id).join('、') + '）：缺的就是上面点名的那一条，补齐后重跑本命令。');
  process.exit(1);
}
console.log('\n✓ 更新日志完整性门禁通过（' + results.length + ' 项）');
