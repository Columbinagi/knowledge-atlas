/* ============================================================
   engineering/闸门.mjs —— 按改动面选闸门（2026-12-19 整顿批；2027-01-01 T44-C 三档）
   用法：
     node engineering/闸门.mjs                         日常档（默认）：看当前工作树改动 → 判档 → 列步骤
     node engineering/闸门.mjs --run                   日常档并串行执行（任一步失败即停）
     node engineering/闸门.mjs --commit                提交档：日常档 ＋ 受影响的严格校验
     node engineering/闸门.mjs --commit --run          提交档并执行
     node engineering/闸门.mjs --release --run         发版档：日志门禁＋严格校验＋全量回归＋双产物一致性
     node engineering/闸门.mjs --paths=a,b,c           按指定路径判档（不读 git status；重命名写 old->new）
     node engineering/闸门.mjs --dry                   只列步骤不执行（与省略 --run 等效，显式写清）
   三档（T44-C）：日常 ≤180 秒；提交按风险补足严格校验；发版一项都不少，工作树干净也照跑。
   分档（认不出的路径按引擎档兜底）：
     · 文档档：根文档九件、docs/、archive/*.md、skills/、.workbuddy/、content/内容规范.md、.gitignore/.gitattributes
         → 体检文档.mjs；期望.mjs --check
     · 内容档：content/图鉴/<id>/**（单卡或单部 → 只查该部）、content/图鉴清单.json、
               content/更新日志*.md、content/产品更新日志.md
         → 收尾.mjs --quick；体检.mjs（该部，中英）；期望.mjs --check
     · 引擎档：templates/**、engineering/**、.githooks/**、template-export/**、其它未知路径
         → 收尾.mjs --quick；期望.mjs --check；体检文档.mjs；回归.mjs；线上回归.mjs；
           线上体检.mjs --profile=daily
   重命名按新旧路径取较高风险（两条路径都进判档）。
   发版档（--release）恒跑全套 RELEASE_STEPS，与工作树是否干净无关；--commit／--release 均不含部署。
   去重（T44-C）：线上体检 C13 在内容数据岛摘要与产物 build.sourceSha 一致时只校指纹不重建；
   慢网 B9 与 C13 全量计时只留发版档（--profile=release）。
   红线：只读判断；--run 只按序调用既有脚本，不改任何产物逻辑；零依赖。
   ============================================================ */
import path from 'node:path';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const argOf = (k) => { const h = argv.find(a => a.startsWith('--' + k + '=')); return h ? h.slice(k.length + 3) : ''; };
const RUN = argv.includes('--run') && !argv.includes('--dry');
const DRY = argv.includes('--dry');
const RELEASE = argv.includes('--release');
const COMMIT = argv.includes('--commit');

if (RELEASE && COMMIT) {
  console.error('✗ --release 与 --commit 不能同时使用');
  process.exit(1);
}
const MODE = RELEASE ? 'release' : COMMIT ? 'commit' : 'daily';
const MODE_NAME = { daily: '日常档', commit: '提交档', release: '发版档' };

function changedPaths() {
  const explicit = argOf('paths');
  if (explicit) {
    /* 显式路径：重命名写成 old->new 时两条都进判档（取较高风险） */
    const out = [];
    for (const raw of explicit.split(',')) {
      const item = raw.trim();
      if (!item) continue;
      for (const half of item.split('->')) { const p = half.trim(); if (p) out.push(p); }
    }
    return [...new Set(out)];
  }
  const r = spawnSync('git', ['-c', 'core.quotepath=false', 'status', '--porcelain', '--untracked-files=all'], { cwd: ROOT, encoding: 'utf8' });
  if (r.status !== 0) {
    console.error('读 git status 失败：' + (r.stderr || '').trim());
    process.exit(2);
  }
  const out = [];
  for (const line of (r.stdout || '').split('\n')) {
    if (!line.trim()) continue;
    let p = line.slice(3).trim();
    if (p.startsWith('"') && p.endsWith('"')) p = p.slice(1, -1);
    /* 重命名/复制：R  old -> new —— 新旧路径都要判，取较高风险（T44-C） */
    if (p.includes(' -> ')) {
      const [from, to] = p.split(' -> ');
      for (const half of [from, to]) {
        const q = half.trim().replace(/^"|"$/g, '');
        if (q) out.push(q);
      }
      continue;
    }
    if (p) out.push(p);
  }
  return [...new Set(out)];
}

const DOC_ROOT = new Set(['AGENTS.md', 'SOUL.md', 'USER.md', 'PRD.md', 'CONTRACT.md', 'MEMORY.md', 'ROADMAP.md', 'ACCEPTANCE.md', 'README.md']);

/* ---------- 路径分类表（T44-C：就放这里，不另建文件） ----------
   archive/*.md 与 docs/ 同归文档档，不再被误判成引擎档；
   content/图鉴/<id>/** 归内容档并带上图鉴 id（单卡只查所属图鉴）。 */
function classify(p) {
  if (DOC_ROOT.has(p) || p === '.gitignore' || p === '.gitattributes') return { risk: 'doc' };
  if (p.startsWith('docs/') || p.startsWith('skills/') || p.startsWith('.workbuddy/')) return { risk: 'doc' };
  if (/^archive\/.*\.md$/.test(p)) return { risk: 'doc' };
  if (p === 'content/内容规范.md') return { risk: 'doc' };
  const m = /^content\/图鉴\/([^/]+)\//.exec(p);
  if (m) return { risk: 'content', atlas: m[1] };
  if (p === 'content/图鉴清单.json' || p.startsWith('content/更新日志') || p === 'content/产品更新日志.md') return { risk: 'content' };
  if (p.startsWith('templates/') || p.startsWith('engineering/') || p.startsWith('.githooks/') || p.startsWith('template-export/')) return { risk: 'engine' };
  return { risk: 'engine' }; // 认不出的按最严兜底
}

const RISK_RANK = { doc: 0, content: 1, engine: 2 };
const TIER_BY_RANK = ['doc', 'content', 'engine'];
const TIER_NAME = { doc: '文档档', content: '内容档', engine: '引擎档' };

/* ---------- 三档步骤表 ---------- */

/* 日常档：只查本次改动涉及的产物与规则，总耗时控制在 180 秒内 */
function dailySteps(tier, atlases) {
  if (tier === 'doc') {
    return [
      ['engineering/体检文档.mjs'],
      ['engineering/期望.mjs', '--check']
    ];
  }
  if (tier === 'content') {
    const list = [['engineering/收尾.mjs', '--quick']];
    const targets = atlases.length ? [...atlases] : ['nev']; // 全局内容改动（清单/日志）：用默认图鉴 nev 做排版冒烟
    if (!atlases.length) list.push(['engineering/期望.mjs', '--check']);
    for (const id of targets) {
      list.push(['engineering/体检.mjs', '--quick', '--atlas=' + id]);
      list.push(['engineering/体检.mjs', '--quick', '--atlas=' + id, '--lang=en']);
    }
    if (atlases.length) list.push(['engineering/期望.mjs', '--check']);
    return list;
  }
  /* 引擎档：本次改动涉及的产物与规则（收尾 --quick 含拼合×2＋线上构建＋线上校验；
     线上回归＋线上体检日常档；全量回归与严格校验放到提交档/发版档） */
  return [
    ['engineering/收尾.mjs', '--quick'],
    ['engineering/期望.mjs', '--check'],
    ['engineering/体检文档.mjs'],
    ['engineering/线上回归.mjs'],
    ['engineering/线上体检.mjs', '--profile=daily']
  ];
}

/* 提交档额外步骤：日常档 ＋ 受影响的严格校验 */
function commitExtraSteps(tier, atlases) {
  if (tier === 'doc') return []; // 文档改动不触及严格校验覆盖面
  if (tier === 'content') {
    if (atlases.length) return atlases.map(id => ['engineering/校验.mjs', '--strict', '--atlas=' + id]);
    return [['engineering/校验.mjs', '--strict']];
  }
  return [
    ['engineering/体检.mjs', '--quick'],
    ['engineering/体检.mjs', '--quick', '--lang=en'],
    ['engineering/回归.mjs'],
    ['engineering/校验.mjs', '--strict']
  ];
}

/* 发版档：一项都不少，工作树干净也必须全跑（T44-C：不做短路） */
const RELEASE_STEPS = [
  ['engineering/体检日志.mjs'],                   // 更新日志完整性门禁
  ['engineering/收尾.mjs'],                       // 汇总日志 → 拼合×2 → 线上构建 → 线上校验 → 校验 --strict
  ['engineering/期望.mjs', '--check'],
  ['engineering/期望.mjs', '--check=consistency'],// 双产物一致性（发版档专用）
  ['engineering/体检.mjs'],
  ['engineering/体检.mjs', '--lang=en'],
  ['engineering/回归.mjs'],
  ['engineering/线上回归.mjs'],
  ['engineering/线上体检.mjs', '--profile=release'], // 含 B9 慢网与 C13 全量计时
  ['engineering/体检文档.mjs']
];

const paths = changedPaths();
if (!paths.length && !RELEASE) {
  console.log('没有改动路径可判（工作树干净，或换 --paths=… 指定本批路径）；未跑闸门。');
  process.exit(0);
}

/* 发版档前置：双产物齐备（T44-C）——发版检查的是「已放行的那两份产物」，
   缺一份就无从验收，直接报红退出非零；不靠 收尾 自愈绕过（收尾会重建，等于没查）。 */
function releaseProductErrors() {
  const errs = [];
  const distDir = path.join(ROOT, 'dist');
  if (!fs.existsSync(distDir)) errs.push('缺少离线产物目录：dist/（先跑 node engineering/拼合.mjs）');
  else {
    const htmls = fs.readdirSync(distDir).filter(f => /\.html$/i.test(f) && !f.startsWith('._'));
    if (htmls.length !== 1) errs.push('dist/ 下应恰有 1 个 .html 产物，实际 ' + htmls.length + ' 个');
  }
  const onDir = path.join(ROOT, 'dist-online');
  if (!fs.existsSync(path.join(onDir, 'index.html')) || !fs.existsSync(path.join(onDir, 'data'))) {
    errs.push('缺少线上目录版产物：dist-online/（先跑 node engineering/线上构建.mjs）');
  }
  return errs;
}

let tier = '';
let atlases = [];
let steps = [];

if (RELEASE) {
  /* 发版档：恒跑全套，不看路径、不因干净工作树短路 */
  tier = 'release';
  steps = RELEASE_STEPS;
  console.log('开跑：' + MODE_NAME[MODE] + (paths.length ? '（工作树有 ' + paths.length + ' 个改动路径；发版档仍跑全套）' : '（工作树干净；发版档仍跑全套）'));
} else {
  const groups = { doc: [], content: [], engine: [] };
  const atlasSet = new Set();
  let topRank = 0;
  for (const p of paths) {
    const c = classify(p);
    groups[c.risk].push(p);
    if (c.atlas) atlasSet.add(c.atlas);
    topRank = Math.max(topRank, RISK_RANK[c.risk]);
  }
  tier = TIER_BY_RANK[topRank];
  atlases = [...atlasSet].sort();
  console.log('判档：' + TIER_NAME[tier] + '（' + paths.length + ' 个路径）');
  for (const k of ['engine', 'content', 'doc']) {
    if (groups[k].length) console.log('  ' + TIER_NAME[k] + '触发（' + groups[k].length + '）：' + groups[k].slice(0, 6).join('、') + (groups[k].length > 6 ? ' 等' : ''));
  }
  if (tier === 'content' && atlases.length) console.log('  受影响图鉴：' + atlases.join('、'));
  steps = dailySteps(tier, atlases);
  if (COMMIT) steps = [...steps, ...commitExtraSteps(tier, atlases)];
}

console.log('\n应跑闸门（' + MODE_NAME[MODE] + '，串行' + (steps.length ? ' ' + steps.length + ' 步' : '') + '）：');
for (const [script, ...args] of steps) console.log('  node ' + [script, ...args].join(' '));
if (RELEASE) {
  const pre = releaseProductErrors();
  if (pre.length) {
    console.log('\n✗ 发版档前置检查失败（退出码 1）：');
    for (const e of pre) console.log('  - ' + e);
    process.exit(1);
  }
  console.log('  前置：双产物齐备（dist/ 与 dist-online/ 均在位）');
}
if (!RUN) { if (DRY) console.log('\n--dry：只列步骤，未执行。'); process.exit(0); }

console.log('');
const total = steps.length;
for (let i = 0; i < total; i++) {
  const [script, ...args] = steps[i];
  const t0 = Date.now();
  console.log('▶ [' + (i + 1) + '/' + total + '] node ' + [script, ...args].join(' '));
  const r = spawnSync(process.execPath, [script, ...args], { cwd: ROOT, stdio: 'inherit' });
  const sec = ((Date.now() - t0) / 1000).toFixed(1);
  if (r.status !== 0) {
    console.log('\n✗ [' + (i + 1) + '/' + total + '] ' + script + (args.length ? ' ' + args.join(' ') : '') + ' 失败（退出码 ' + r.status + '，' + sec + ' s），后续闸门未跑。');
    process.exit(r.status || 1);
  }
  console.log('  ✓ 耗时 ' + sec + ' s');
}
console.log('\n✓ ' + MODE_NAME[MODE] + (tier === 'release' ? '（日志门禁＋严格校验＋全量回归＋双产物一致性）' : TIER_NAME[tier] + '闸门') + '全部通过。');
