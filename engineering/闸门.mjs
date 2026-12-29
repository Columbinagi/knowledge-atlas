/* ============================================================
   engineering/闸门.mjs —— 按改动面选闸门（2026-12-19 整顿批）
   用法：
     node engineering/闸门.mjs                         看当前工作树改动 → 判档 → 列出该跑的闸门
     node engineering/闸门.mjs --paths=a,b,c           按指定路径判档（不读 git status）
     node engineering/闸门.mjs --paths=... --run       判档后按序运行（任一步失败即停）
     node engineering/闸门.mjs --release [--run]      发布前检查：先跑 体检日志.mjs（更新日志完整性门禁），
                                                      再按判档跑该档闸门；三档划分不变
   分档（认不出的路径按引擎档兜底）：
     · 文档档：根文档九件、docs/、skills/、.workbuddy/、content/内容规范.md
         → 体检文档.mjs；期望.mjs --check
     · 内容档：content/图鉴/**、content/图鉴清单.json、content/更新日志*.md、content/产品更新日志.md
         → 收尾.mjs；体检.mjs（中英）；期望.mjs --check
     · 引擎档：templates/**、engineering/**、.githooks/**、template-export/**、其它未知路径
         → 收尾.mjs；体检.mjs（中英）；回归.mjs；线上回归.mjs；线上体检.mjs；期望.mjs --check；体检文档.mjs
   为什么：改一行文档也跑全套闸门（收尾全量实测约 800 秒）是繁琐；改引擎不能不跑全套。
   红线：只读判断；--run 只按序调用既有脚本，不改任何产物逻辑；零依赖。
   ============================================================ */
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const argOf = (k) => { const h = argv.find(a => a.startsWith('--' + k + '=')); return h ? h.slice(k.length + 3) : ''; };
const RUN = argv.includes('--run');
const RELEASE = argv.includes('--release');

function changedPaths() {
  const explicit = argOf('paths');
  if (explicit) return explicit.split(',').map(s => s.trim()).filter(Boolean);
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
    if (p.includes(' -> ')) p = p.split(' -> ').pop();
    if (p) out.push(p);
  }
  return out;
}

const DOC_ROOT = new Set(['AGENTS.md', 'SOUL.md', 'USER.md', 'PRD.md', 'CONTRACT.md', 'MEMORY.md', 'ROADMAP.md', 'ACCEPTANCE.md', 'README.md']);
function classify(p) {
  if (DOC_ROOT.has(p)) return 'doc';
  if (p.startsWith('docs/') || p.startsWith('skills/') || p.startsWith('.workbuddy/')) return 'doc';
  if (p === 'content/内容规范.md') return 'doc';
  if (p.startsWith('content/图鉴/') || p === 'content/图鉴清单.json' || p.startsWith('content/更新日志') || p === 'content/产品更新日志.md') return 'content';
  if (p.startsWith('templates/') || p.startsWith('engineering/') || p.startsWith('.githooks/') || p.startsWith('template-export/')) return 'engine';
  if (p === '.gitignore' || p === '.gitattributes') return 'doc';
  return 'engine'; // 认不出的按最严兜底
}

const GATES = {
  doc: [
    ['engineering/体检文档.mjs'],
    ['engineering/期望.mjs', '--check']
  ],
  content: [
    ['engineering/收尾.mjs'],
    ['engineering/体检.mjs'],
    ['engineering/体检.mjs', '--lang=en'],
    ['engineering/期望.mjs', '--check']
  ],
  engine: [
    ['engineering/收尾.mjs'],
    ['engineering/体检.mjs'],
    ['engineering/体检.mjs', '--lang=en'],
    ['engineering/回归.mjs'],
    ['engineering/线上回归.mjs'],
    ['engineering/线上体检.mjs'],
    ['engineering/期望.mjs', '--check'],
    ['engineering/体检文档.mjs']
  ]
};
const TIER_NAME = { doc: '文档档', content: '内容档', engine: '引擎档' };
/* 发布前检查（2026-12-29 R1 立）：独立一步，不并进任何一档——三档划分保持不变。
   缺日志条目即红，发布/部署前必须先过这一条。 */
const RELEASE_STEPS = [
  ['engineering/体检日志.mjs']
];

const paths = changedPaths();
if (!paths.length && !RELEASE) { console.log('没有改动路径可判（工作树干净，或换 --paths=… 指定本批路径）；未跑闸门。'); process.exit(0); }
const groups = { doc: [], content: [], engine: [] };
for (const p of paths) groups[classify(p)].push(p);
const tier = groups.engine.length ? 'engine' : groups.content.length ? 'content' : 'doc';
if (paths.length) {
  console.log('判档：' + TIER_NAME[tier] + '（' + paths.length + ' 个路径）');
  for (const k of ['engine', 'content', 'doc']) {
    if (groups[k].length) console.log('  ' + TIER_NAME[k] + '触发（' + groups[k].length + '）：' + groups[k].slice(0, 6).join('、') + (groups[k].length > 6 ? ' 等' : ''));
  }
} else {
  console.log('判档：无改动路径（--release 只跑发布前检查）');
}
const cmds = paths.length ? GATES[tier] : [];
const steps = RELEASE ? [...RELEASE_STEPS, ...cmds] : cmds;
console.log('\n应跑闸门（串行）：' + (RELEASE ? '发布前检查' + (paths.length ? ' ＋ ' + TIER_NAME[tier] : '') : ''));
for (const [script, ...args] of steps) console.log('  node ' + [script, ...args].join(' '));
if (!RUN) process.exit(0);

console.log('');
for (const [script, ...args] of steps) {
  console.log('▶ node ' + [script, ...args].join(' '));
  const r = spawnSync(process.execPath, [script, ...args], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) {
    console.log('\n✗ ' + script + ' 失败（退出码 ' + r.status + '），后续闸门未跑。');
    process.exit(r.status || 1);
  }
}
console.log('\n✓ ' + (RELEASE ? '发布前检查 ＋ ' : '') + (paths.length ? TIER_NAME[tier] + '闸门' : '发布前检查') + '全部通过。');
