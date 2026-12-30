/* ============================================================
   engineering/体检文档.mjs —— 根文档层体检（2026-12-11 T22 立）
   用法：node engineering/体检文档.mjs                全量体检
         node engineering/体检文档.mjs --quiet        只打失败项（pre-commit 钩子用）
         node engineering/体检文档.mjs --candidates   只列 MEMORY 归档候选（滚动归档）
   为什么需要它：根目录 950 KB 文档此前没有任何机器检查，「规则写在文字里」就会
     只增不减、错了也不红 —— 同一句纪律写进四份文档仍会失守（临时区纪律即实例）。
   判据：任一条失败即退出码 1；每条失败必须写清「改哪个文件、怎么改」，这样被拦的人
     不需要回读文档才知道怎么办（pstack：报错要点名修法）。
   红线：只用 Node 内置模块 + 本地库，零依赖。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { builtinModules } from 'node:module';
import { fileURLToPath } from 'node:url';
import { collectSources, mergeEntries, parseBlocks, staleSources } from './汇总日志.mjs';
import { isAppleDouble } from './lib-fs.mjs';
import { validateTaskList } from './任务清单.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const QUIET = process.argv.includes('--quiet');
const STAGED = process.argv.includes('--staged');
/* 提交期检查的放行开关：必须是「带原因」的一次自觉动作，不是随手绕过。
   用法：JC_ACK="使用者 2026-12-11 授权本批" git commit */
const ACK = process.env.JC_ACK || '';

const fails = [];
const warns = [];
const stats = {};
function fail(check, msg) { fails.push({ check, msg }); }
function warn(check, msg) { warns.push({ check, msg }); }

/* ---------- 读根文档 ---------- */
const ROOT_MD = ['AGENTS.md', 'MEMORY.md', 'ROADMAP.md', 'PRD.md', 'CONTRACT.md',
  'ACCEPTANCE.md', 'SOUL.md', 'USER.md', 'README.md'];
const mdText = {};
for (const name of ROOT_MD) {
  const p = path.join(ROOT, name);
  mdText[name] = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  if (mdText[name] === null) fail('①', `缺根文档 ${name}：它是对外契约九件之一，要么补回，要么在 AGENTS.md §3 与本脚本 ROOT_MD 里同时注销它。`);
}

/* ============================================================
   MEMORY 归档候选（滚动归档，2026-12-11 使用者拍板）
   规则：MEMORY 超体积上限时，不硬砍、不随手抬上限，而是列出「无人引用且最旧」的
   节当归档候选；使用者确认后才迁 archive（只迁不删，原位留指针，节号不动）。
   判据：无人引用 = 其它根文档 / engineering/*.md / content 顶层规范 / skills 都不提
   它的节号；最旧 = 节号最小（MEMORY 正文按编号顺序排）。最新两节永远不算候选。
   用法：node engineering/体检文档.mjs --candidates   只看候选清单
   ============================================================ */
function memoryArchiveCandidates() {
  const text = mdText['MEMORY.md'];
  if (!text) return { live: 0, stub: 0, refs: 0, list: [] };
  const heads = [...text.matchAll(/^## (\d+)\.[ \t]*([^\n]*)$/gm)]
    .map(m => ({ num: +m[1], title: m[2].trim(), start: m.index, end: m.index + m[0].length }));
  const secs = heads.map((h, i) => {
    const stop = i + 1 < heads.length ? heads[i + 1].start : text.length;
    const body = text.slice(h.end, stop);
    return { num: h.num, title: h.title, bytes: Buffer.byteLength(body, 'utf8'), body };
  });
  // 指针桩＝T22 已迁走的节，没有可迁的正文：或只剩一行「已迁 archive/…」，
  // 或只剩标题（2026-12-13 T28 迁移 Mac 干净包时清掉了指针行）
  const isStub = s => {
    const text = s.body.replace(/\s+/g, '');
    return text.length === 0 || (text.length < 120 && /已迁|archive\//.test(s.body));
  };
  const files = [];
  const push = p => { if (fs.existsSync(p) && fs.statSync(p).isFile()) files.push(p); };
  for (const n of ROOT_MD) if (n !== 'MEMORY.md') push(path.join(ROOT, n));
  for (const f of fs.readdirSync(path.join(ROOT, 'engineering'))) if (f.endsWith('.md') && !isAppleDouble(f)) push(path.join(ROOT, 'engineering', f));
  for (const f of fs.readdirSync(path.join(ROOT, 'content'))) if (f.endsWith('.md') && !isAppleDouble(f)) push(path.join(ROOT, 'content', f));
  const walk = d => {
    for (const f of fs.readdirSync(d)) {
      if (isAppleDouble(f)) continue;
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f.endsWith('.md')) files.push(p);
    }
  };
  if (fs.existsSync(path.join(ROOT, 'skills'))) walk(path.join(ROOT, 'skills'));
  const refd = new Set();
  for (const f of files) {
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/MEMORY(?:\.md)?[^\n]{0,16}?§\s*(\d+)/g)) refd.add(+m[1]);
  }
  const maxNum = secs.reduce((a, s) => Math.max(a, s.num), 0);
  const live = secs.filter(s => !isStub(s));
  const list = live.filter(s => s.num < maxNum - 1 && !refd.has(s.num)).sort((a, b) => a.num - b.num);
  return { live: live.length, stub: secs.length - live.length, refs: refd.size, list };
}
const CANDIDATES = process.argv.includes('--candidates');
if (CANDIDATES) {
  const c = memoryArchiveCandidates();
  console.log('—— MEMORY 归档候选（只列不迁；确认后才动手）——');
  console.log(`  有正文 ${c.live} 节，指针桩 ${c.stub} 节，被外部引用 ${c.refs} 节`);
  if (!c.list.length) {
    console.log('  无候选：留存节要么被现行文件引用、要么属最新两节——只能二选一：在本表调高 cap（写明理由），或手工挑一节、把引用处一并改指 archive。');
  } else {
    for (const s of c.list) {
      console.log(`  §${s.num}  ${(s.bytes / 1024).toFixed(1)} KB  ${s.title.slice(0, 46)}`);
    }
    console.log(`  合计 ${(c.list.reduce((a, s) => a + s.bytes, 0) / 1024).toFixed(1)} KB`);
  }
  process.exit(0);
}

/* ============================================================
   ① 根目录白名单
   目的：工具缓存与临时物不要再落进根目录（2026-12 曾有 4 个工具目录长期驻留）。
   ============================================================ */
{
  const ALLOW_FILES = new Set([...ROOT_MD, '.gitignore', '.gitattributes', 'LICENSE']);
  /* tmp/：工程脚本的项目内临时区（lib-temp.mjs 的默认落点，已在 .gitignore）；跑完回归会留下空壳，
     不登记的话它会拦住提交（2026-12-13 Mac 第一轮补）。 */
  const ALLOW_DIRS = new Set(['content', 'engineering', 'templates', 'skills', 'docs', 'dist', 'dist-online',
    'archive', 'publish', 'template-export', 'tmp', '.git', '.workbuddy', '.zwork',
    '.box-agent', '.box-agent-scratch', '.screenshots', '.trae', '.trae-html-share-packages', '.githooks']);
  const ALLOW_PAT = [/^\.wbapp_.*\.genie$/];
  let extra = 0;
  for (const name of fs.readdirSync(ROOT)) {
    if (isAppleDouble(name)) continue;   /* exFAT 卷上 macOS 生成的伴随文件，不是项目条目 */
    const full = path.join(ROOT, name);
    const isDir = fs.statSync(full).isDirectory();
    const ok = isDir ? ALLOW_DIRS.has(name)
      : ALLOW_FILES.has(name) || ALLOW_PAT.some(re => re.test(name));
    if (!ok) {
      extra++;
      fail('①', `根目录出现约定外条目「${name}」：要么归位（过程件进 docs/plans/、退役件进 archive/、工具缓存进 .gitignore），要么在 docs/目录结构.md 与本脚本白名单里同时登记它。`);
    }
  }
  stats['① 根目录白名单'] = `约定外条目 ${extra} 个`;
}

/* ============================================================
   ② 跨文档指针可达
   目的：文档之间靠「见 X.md §N」互相指路，源一改编号就漂，断了没人发现。
   三条判定规则（都是为了让「真断」与「历史旧路径」分得开）：
     · 目标文件按 原样 → 旧名别名（内容/→content/ 等）→ 裸文件名在常见目录 里找；
       靠别名或裸名才找到的，视为历史旧路径 —— 它的节号只警告不拦（历史记录不改写）。
     · 整数 / 中文编号必须能在目标文件标题里找到；
     · 点号编号（如 2.16）只有在目标文件本身用点号标题时才查，否则它多半是「第 2 节第 16 条」的子条目引用，机器判不了，如实跳过。
   ============================================================ */
{
  // 标题形态因文件而异：MEMORY 只有整数节号，CONTRACT/PRD 用中文，AGENTS 另有 2.16 这类点号节
  const headingInfo = (text) => {
    const all = new Set();
    let dotted = false;
    if (!text) return { all, dotted };
    for (const line of text.split(/\r?\n/)) {
      let m = /^#{1,3}\s+(\d+(?:\.\d+)*)[.\s、]/.exec(line);
      if (m) { all.add(m[1]); if (m[1].includes('.')) dotted = true; continue; }
      m = /^#{1,3}\s+([一二三四五六七八九十]+)、/.exec(line);
      if (m) all.add(m[1]);
    }
    return { all, dotted };
  };
  const headings = {};
  for (const name of ROOT_MD) headings[name] = headingInfo(mdText[name]);

  // MEMORY 是最大的指针靶子，单独查它的节号是否连续（迁出历史节后编号必须原位留指针）
  if (mdText['MEMORY.md']) {
    const nums = [...headings['MEMORY.md'].all].filter(n => /^\d+$/.test(n)).map(Number).sort((a, b) => a - b);
    const gaps = [];
    for (let i = 1; i <= nums[nums.length - 1]; i++) if (!nums.includes(i)) gaps.push(i);
    stats['② MEMORY 节号'] = `共 ${nums.length} 节，最大 §${nums[nums.length - 1]}，缺号 ${gaps.length} 个`;
    if (gaps.length) {
      fail('②', `MEMORY.md 缺 §${gaps.slice(0, 12).join('、§')}${gaps.length > 12 ? ' 等' : ''}（共 ${gaps.length} 个）：每个缺号要么补回该节，要么在它前一节末尾写一行「§N 已迁 archive/…（原因）」，否则跨文档引用会指向空处。`);
    }
  }

  // 历史记录里允许出现旧路径（AGENTS.md §3「旧名→新名对照」明写历史不改写），所以这两份只警告
  const HISTORICAL = new Set(['MEMORY.md', 'ACCEPTANCE.md']);
  const LEGACY = [[/^内容\//, 'content/'], [/^工程\//, 'engineering/'], [/^技能\//, 'skills/'],
    [/^计划\//, 'docs/plans/'], [/^资料\//, 'docs/references/'], [/^发布\//, 'release/']];
  const FALLBACK_DIRS = ['', 'engineering/', 'docs/', 'docs/plans/', 'archive/', 'content/', '.workbuddy/memory/', 'templates/'];
  const resolve = (rel) => {
    const cands = [{ p: path.join(ROOT, rel), how: 'direct' }];
    for (const [re, to] of LEGACY) cands.push({ p: path.join(ROOT, rel.replace(re, to)), how: 'legacy' });
    const base = path.basename(rel);
    for (const d of FALLBACK_DIRS) cands.push({ p: path.join(ROOT, d + base), how: 'fallback' });
    for (const c of cands) if (fs.existsSync(c.p) && fs.statSync(c.p).isFile()) return c;
    return null;
  };

  const POINTER = /`?((?:[.\w一-龥-]+\/)*[.\w一-龥-]+\.md)`?\s*§\s*([0-9]+(?:[.\-][0-9]+)*|[一二三四五六七八九十]+)/g;
  let checked = 0, skipped = 0, broken = 0, legacyHit = 0, histWarn = 0;
  for (const [src, text] of Object.entries(mdText)) {
    if (!text) continue;
    const isHist = HISTORICAL.has(src);
    for (const m of text.matchAll(POINTER)) {
      const targetRel = m[1].replace(/^\.\//, '');
      const token = m[2];
      const hit = resolve(targetRel);
      if (!hit) {
        if (isHist) { histWarn++; warn('②', `${src} 引用 ${targetRel}（§${token}）——现找不到该文件，多半是历史旧路径；确认它已退役即可，不必改历史原文。`); }
        else { broken++; fail('②', `${src} 指向不存在的 ${targetRel}（§${token}）：改写指针，或把该文件放回原位。`); }
        continue;
      }
      if (hit.how !== 'direct') legacyHit++;
      const lenient = isHist || hit.how !== 'direct';   // 历史段落 / 旧路径：只警告
      if (/^\d+-\d+$/.test(token)) { skipped++; continue; }
      const targetName = path.basename(hit.p);
      const info = headings[targetName];
      if (/^\d+\.\d+$/.test(token) && !(info && info.dotted)) { skipped++; continue; }
      checked++;
      let ok;
      if (info) ok = info.all.has(token);
      else ok = fs.readFileSync(hit.p, 'utf8').includes(token);
      if (ok) continue;
      const msg = `${src} 指向 ${targetRel} §${token}，但 ${hit.how === 'direct' ? targetRel : hit.p.replace(ROOT + path.sep, '')} 里没有「${token}」这一节：核对编号（改指针）或补回该节（改目标）。`;
      if (lenient) { histWarn++; warn('②', msg + '（历史引用，暂不拦）'); }
      else { broken++; fail('②', msg); }
    }
  }
  stats['② 跨文档指针'] = `验过 ${checked} 个，跳过 ${skipped} 个子条目引用，断 ${broken} 个，旧路径命中 ${legacyHit} 个，历史警告 ${histWarn} 个`;
}

/* ============================================================
   ③ 生成物新鲜度
   目的：content/更新日志.md 是 汇总日志.mjs 的生成物，源日志一改它就落后；
     而它已改为不入库，新克隆时可能压根不存在 —— 这两种情况都必须报。
   ============================================================ */
{
  const agg = path.join(ROOT, 'content', '更新日志.md');
  if (!fs.existsSync(agg)) {
    fail('③', 'content/更新日志.md 不存在（它已不入库，属正常）：跑 node engineering/汇总日志.mjs 重新生成后再拼合。');
  } else {
    const have = parseBlocks(fs.readFileSync(agg, 'utf8'));
    const miss = staleSources(mergeEntries(collectSources()), have);
    stats['③ 生成物新鲜度'] = `总日志 ${have.length} 条，落后 ${miss.length} 条`;
    if (miss.length) {
      fail('③', `content/更新日志.md 落后 ${miss.length} 条（${miss.slice(0, 3).join('；')}${miss.length > 3 ? ' 等' : ''}）：跑 node engineering/汇总日志.mjs 重新生成；英文镜像 content/更新日志-en.md 是手工译文，记得同批补齐。`);
    }
  }
}

/* ============================================================
   ④ 根文档体积上限（2026-12-19 整顿批：基线锁定改一次性上限）
   为什么改：原表把「当前字节」当基线，每加一行字都要抬一次 baseline；一抬就改了
     engineering/ 脚本，又触发 §8-7 四件事与两处登记 —— 文档只增不减、流程繁琐。
     现在改成「上限」：低于上限就过，超了才拦；上限只在确需扩容时改一次并写明理由。
   MEMORY 超上限时不硬砍：走滚动归档（见 memoryArchiveCandidates），列出「无人引用且最旧」的节
   → 使用者确认 → 迁 archive（只迁不删、原位留指针、节号不动）。
   ============================================================ */
{
  const CAP = {
    'AGENTS.md':     { cap: 48 * 1024, note: '§0–§3 必读集单列上限见下' },
    'MEMORY.md':     { cap: 190 * 1024, note: '只追加的结论记录；超限走滚动归档' },
    'CONTRACT.md':   { cap: 60 * 1024, note: '含 §四/§六 变更历史' },
    'ACCEPTANCE.md': { cap: 20 * 1024, note: '' },
    'ROADMAP.md':    { cap: 36 * 1024, note: '含任务清单与下一步' },
    'PRD.md':        { cap: 30 * 1024, note: '' },
    'SOUL.md':       { cap: 12 * 1024, note: '' },
    'USER.md':       { cap: 8 * 1024, note: '' },
    'README.md':     { cap: 8 * 1024, note: '' }
  };
  for (const [name, cfg] of Object.entries(CAP)) {
    const p = path.join(ROOT, name);
    if (!fs.existsSync(p)) continue;
    const size = fs.statSync(p).size;
    if (size <= cfg.cap) continue;
    let hint = '先精简或把按需内容移出；确需扩容时在本表把这一项 cap 调高并写明理由。';
    if (name === 'MEMORY.md') {
      const c = memoryArchiveCandidates();
      hint = c.list.length
        ? `按滚动归档规则处理（2026-12-11 使用者拍板）：候选 ${c.list.slice(0, 4).map(s => '§' + s.num + '（' + (s.bytes / 1024).toFixed(1) + 'KB）').join('、')}${c.list.length > 4 ? ' 等 ' + c.list.length + ' 节' : ''}——经使用者确认后迁 archive/（只迁不删、原位留指针、节号不动），再复查本项；全量清单跑 node engineering/体检文档.mjs --candidates。`
        : '无归档候选（留存节要么被现行文件引用、要么属最新两节）：只能精简，或在本表调高上限并写明理由。';
    }
    fail('④', `${name} ${size} 字节，超过上限 ${cfg.cap} 字节（+${size - cfg.cap}）：${hint}`);
  }
  if (mdText['MEMORY.md']) {
    const c = memoryArchiveCandidates();
    stats['④ MEMORY 归档候选'] = `有正文 ${c.live} 节，候选 ${c.list.length} 节（--candidates 看清单）`;
  }
  // AGENTS 必读集（§0–§3）单列：它每次会话都进上下文，是最贵的一段
  if (mdText['AGENTS.md']) {
    const lines = mdText['AGENTS.md'].split(/\r?\n/);
    const cut = lines.findIndex(l => /^##\s+4\./.test(l));
    const must = Buffer.byteLength(lines.slice(0, cut < 0 ? lines.length : cut).join('\n'), 'utf8');
    const MUST_CAP = 36 * 1024;
    stats['④ AGENTS 必读集'] = `§0–§3 共 ${(must / 1024).toFixed(1)} KB（上限 ${(MUST_CAP / 1024).toFixed(0)} KB）`;
    if (must > MUST_CAP) {
      fail('④', `AGENTS.md 必读集（§0–§3）${must} 字节，超过上限 ${MUST_CAP}：把按需才查的内容移出 §0–§3（指向 docs/ 或 skills/），或在本表调高 MUST_CAP 并写明理由。`);
    }
  }
}

/* ============================================================
   ⑤ 同段文字跨文件重复
   目的：同一段规则抄进两份文档，两处必然各自漂移（CONTRACT §四 与 工程线台账 B 组即实例）。
   范围：根文档 + engineering/*.md + content/内容规范.md。
   ============================================================ */
{
  const SCOPE = [...ROOT_MD];
  for (const f of fs.readdirSync(path.join(ROOT, 'engineering'))) if (f.endsWith('.md') && !isAppleDouble(f)) SCOPE.push('engineering/' + f);
  SCOPE.push('content/内容规范.md');
  const seen = new Map();
  for (const rel of SCOPE) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) continue;
    const text = fs.readFileSync(p, 'utf8').replace(/```[\s\S]*?```/g, '');
    for (const para of text.split(/\r?\n\s*\r?\n/)) {
      if (/^\s*\|/.test(para)) continue;                      // 表格行天然重复，不算
      const norm = para.replace(/[>*_`]/g, '').replace(/\s+/g, ' ').trim();
      if (norm.length < 60) continue;
      const key = norm.slice(0, 200);
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key).add(rel);
    }
  }
  let dup = 0;
  for (const [key, files] of seen) {
    if (files.size < 2) continue;
    dup++;
    if (dup <= 8) {
      fail('⑤', `同一段文字（${key.slice(0, 28)}…）出现在 ${[...files].join(' 与 ')}：只留一份，另一份改成指针「见 X.md §N」，别留两份正文。`);
    }
  }
  if (dup > 8) fail('⑤', `另有 ${dup - 8} 处同段文字跨文件重复（已列前 8 处）：逐处按「只留一份、其余改指针」处理。`);
  stats['⑤ 跨文件重复'] = `重复段落组 ${dup} 个`;
}

/* ============================================================
   ⑥ 归档有登记
   目的：archive/ 只许「退役但仍需一眼翻到」的东西，进去了就得在目录结构文档里有一行，
     否则半年后没人知道它为什么在那儿、能不能删。
   ============================================================ */
{
  const treePath = path.join(ROOT, 'docs', '目录结构.md');
  const archiveDir = path.join(ROOT, 'archive');
  if (!fs.existsSync(treePath)) {
    fail('⑥', 'docs/目录结构.md 不存在：archive/ 的登记无处可写，补回该文件。');
  } else if (!fs.existsSync(archiveDir)) {
    stats['⑥ 归档登记'] = '无 archive/ 目录（0 条，无需登记）';
  } else {
    const tree = fs.readFileSync(treePath, 'utf8');
    let miss = 0;
    const entries = fs.readdirSync(archiveDir).filter(n => !isAppleDouble(n));
    for (const name of entries) {
      if (!tree.includes(name)) {
        miss++;
        fail('⑥', `archive/${name} 未在 docs/目录结构.md 里登记：在该文件 archive/ 一节补一行，写清它是什么、为什么留着。`);
      }
    }
    stats['⑥ 归档登记'] = `archive 条目 ${entries.length} 个，未登记 ${miss} 个`;
  }
}

/* ============================================================
   ⑪ 零依赖（AGENTS.md §8-4）
   目的：红线写「不引入包管理器、前端框架与外部依赖」，但此前没有任何检查守着——
   现状合规只是没人破窗。查两件事：包管理器痕迹、非内置模块的 import/require。
   ============================================================ */
{
  const PKG = ['package.json', 'package-lock.json', 'node_modules', 'pnpm-lock.yaml', 'yarn.lock', '.npmrc'];
  const SKIP = new Set(['.git', 'node_modules', 'archive', 'dist', 'release', 'template-export']);
  let pkgHits = 0;
  const walk = (dir, depth) => {
    if (depth > 3) return;
    for (const name of fs.readdirSync(dir)) {
      if (isAppleDouble(name)) continue;
      if (SKIP.has(name) && dir === ROOT) continue;
      const full = path.join(dir, name);
      let st;
      try { st = fs.statSync(full); } catch { continue; }
      if (st.isDirectory()) { if (name !== 'node_modules') walk(full, depth + 1); else { pkgHits++; fail('⑪', `发现 ${path.relative(ROOT, full)}：node_modules 属包管理器产物，AGENTS.md §8-4 禁引入外部依赖，删掉它并改用 Node 内置模块。`); } }
      else if (PKG.includes(name)) { pkgHits++; fail('⑪', `发现 ${path.relative(ROOT, full)}：包管理器痕迹，AGENTS.md §8-4 禁引入；删掉它，工程脚本只用 Node 内置模块。`); }
    }
  };
  walk(ROOT, 0);

  const BUILTIN = new Set([...builtinModules, ...builtinModules.map(m => 'node:' + m)]);
  let importHits = 0;
  const scanCode = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      if (isAppleDouble(name)) continue;
      const full = path.join(dir, name);
      const st = fs.statSync(full);
      if (st.isDirectory()) continue;
      if (!/\.(mjs|cjs|js)$/.test(name)) continue;
      const body = fs.readFileSync(full, 'utf8');
      for (const m of body.matchAll(/(?:^|\n)\s*(?:import\s[^'"]*from\s*|import\s*|const\s+[^=]*=\s*require\()\s*['"]([^'"]+)['"]/g)) {
        const spec = m[1];
        if (spec.startsWith('.') || BUILTIN.has(spec)) continue;
        importHits++;
        fail('⑪', `${path.relative(ROOT, full)} 引用了非内置模块「${spec}」：AGENTS.md §8-4 禁外部依赖，改用 Node 内置模块或本地相对路径。`);
      }
    }
  };
  if (fs.existsSync(path.join(ROOT, 'engineering'))) scanCode(path.join(ROOT, 'engineering'));
  stats['⑪ 零依赖'] = `包管理器痕迹 ${pkgHits} 处，非内置 import ${importHits} 处`;
}

/* ============================================================
   ⑫ 母版唯一性与文件名（AGENTS.md §8-1）
   目的：红线写「工作区里只有一份引擎、文件名不含版本号或引擎代号」，此前无检查。
   ============================================================ */
{
  const tplDir = path.join(ROOT, 'templates');
  const htmls = fs.existsSync(tplDir) ? fs.readdirSync(tplDir).filter(f => f.endsWith('.html') && !isAppleDouble(f)) : [];
  if (htmls.length !== 1) {
    fail('⑫', `templates/ 下有 ${htmls.length} 个 .html（${htmls.join('、') || '无'}）：AGENTS.md §8-1 要求工作区只有一份引擎，多出来的移入 archive/。`);
  } else if (htmls[0] !== '词条图鉴模板.html') {
    fail('⑫', `母版文件名是「${htmls[0]}」：AGENTS.md §8-1 要求文件名不含版本号或引擎代号，统一叫「词条图鉴模板.html」，代号只写在内部头注。`);
  } else {
    stats['⑫ 母版唯一性'] = '唯一且文件名合规';
  }
}

/* ============================================================
   ⑬ 任务清单结构（2026-12-30 立，复用 engineering/任务清单.mjs 同源函数）
   目的：ROADMAP §一 任务清单是唯一权威，表头 7 列、每行 7 格、状态/难度/量值域、
     T 编号唯一且不回收、不设执行顺序列、未立项候选不混入任务表——这些原来只写在
     口径文字里，靠 PM 手抄与目检；现在与 --check 用同一份校验，结构一变就红。
   ============================================================ */
{
  if (mdText['ROADMAP.md'] === null) {
    fail('⑬', 'ROADMAP.md 缺失，无法校验任务清单结构：先补回 ROADMAP.md。');
  } else {
    const r = validateTaskList(mdText['ROADMAP.md']);
    for (const e of r.errors) fail('⑬', `ROADMAP.md 任务清单结构：${e} 修法见 ROADMAP.md §一 口径块，改完跑 node engineering/任务清单.mjs --check。`);
    for (const w of r.warnings) warn('⑬', `ROADMAP.md 任务清单：${w}`);
    const s = r.stats;
    stats['⑬ 任务清单结构'] = `任务 ${s.total} 项（✅ ${s.completed}／◉ ${s.pending}／◐ ${s.doing}／○ ${s.paused}／⏸ ${s.last}${s.legacy ? '／历史取代 ' + s.legacy : ''}），候选 ${r.candidates.length} 条，错误 ${r.errors.length} 个`;
  }
}

/* ============================================================
   ⑦–⑩ 提交期检查（只在 --staged 时跑；读暂存区）
   ⑦ 授权三层（§2.12）：先请示档位只警告——它要求的是「说一声再做」，钩子只能提醒；
      一律先问档位里机器能判的部分（批量删除）由 ⑨ 拦。
   ⑧ §8-7 配套：改了母版或工程脚本，必须同批记 CONTRACT §四 与 MEMORY。
   ⑨ 大额删除：≥5 个文件进暂存区删除就要说明（§2-4 / §8-3）。
   ⑩ 每批同步（§2-6）：动了内容或引擎却没碰 ROADMAP / MEMORY 时提醒——
      只警告不拦，因为实践里「每批」是里程碑级，单卡订正不该被逼着写进度。
   ============================================================ */
if (STAGED) {
  const r = spawnSync('git', ['diff', '--cached', '--name-status'], { cwd: ROOT, encoding: 'utf8' });
  if (r.status !== 0) {
    fail('⑦', `读暂存区失败（git diff --cached 退出码 ${r.status}）：确认在 git 仓库里、且没有正在进行的合并冲突。`);
  } else {
    const staged = r.stdout.split('\n').filter(Boolean).map(l => {
      const p = l.split('\t');
      return { status: p[0][0], path: p[p.length - 1] };
    });
    const paths = staged.map(s => s.path);
    const has = (re) => paths.some(p => re.test(p));

    /* ⑦ 先请示档位：只警告 */
    const ASK = [/^AGENTS\.md$/, /^SOUL\.md$/, /^USER\.md$/, /^PRD\.md$/, /^CONTRACT\.md$/, /^templates\//, /^skills\//];
    const askHits = paths.filter(p => ASK.some(re => re.test(p)));
    if (askHits.length) {
      warn('⑦', `本批动了「先请示」档位（AGENTS.md §2.12）：${askHits.slice(0, 6).join('、')}${askHits.length > 6 ? ' 等 ' + askHits.length + ' 个' : ''}——确认已向使用者说一声再做。`);
    }

    /* ⑧ §8-7：改母版或工程脚本必须同批记 CONTRACT 与 MEMORY */
    const engineTouched = has(/^templates\//) || has(/^engineering\/.*\.mjs$/);
    if (engineTouched) {
      const missing = [];
      if (!paths.includes('CONTRACT.md')) missing.push('CONTRACT.md（§四 记一条：日期＋改了什么＋为什么）');
      if (!paths.includes('MEMORY.md')) missing.push('MEMORY.md（记结论）');
      if (missing.length && !ACK) {
        fail('⑧', `本批改了母版或 engineering/ 脚本，但同批没有改 ${missing.join(' 与 ')}：AGENTS.md §8-7 要求四件事缺一不可。补上，或用 JC_ACK="原因" git commit 放行本项。`);
      }
    }

    /* ⑨ 大额删除 */
    const dels = staged.filter(s => s.status === 'D');
    if (dels.length >= 5 && !ACK) {
      fail('⑨', `本批删除 ${dels.length} 个文件（${dels.slice(0, 5).map(d => d.path).join('、')}${dels.length > 5 ? ' 等' : ''}）：AGENTS.md §8-3 要求删除前先征得同意、优先移入回收站并说明可还原。确认无误后用 JC_ACK="原因" git commit 放行本项。`);
    } else if (dels.length) {
      warn('⑨', `本批删除 ${dels.length} 个文件：确认已在汇报里说明可还原。`);
    }

    /* ⑩ 每批同步：只警告 */
    const workTouched = has(/^content\/图鉴\//) || has(/^templates\//) || has(/^engineering\/.*\.mjs$/);
    if (workTouched && !paths.includes('ROADMAP.md') && !paths.includes('MEMORY.md')) {
      warn('⑩', `本批动了内容或引擎，但没碰 ROADMAP.md / MEMORY.md：AGENTS.md §2-6 要求每批交付后两处同步——若是里程碑级改动请补上，单卡订正可忽略本条。`);
    }

    stats['⑦–⑩ 提交期'] = `暂存 ${staged.length} 个文件，删除 ${dels.length} 个，先请示档位 ${askHits.length} 个`;
  }
}

/* ---------- 报告 ---------- */
if (!QUIET) {
  console.log('—— 根文档层体检 ——');
  for (const [k, v] of Object.entries(stats)) console.log(`  ${k}：${v}`);
  if (warns.length) {
    console.log('\n待瘦身（警告，不拦提交）：');
    for (const w of warns) console.log(`  ⚠ [${w.check}] ${w.msg}`);
  }
}
if (fails.length) {
  console.log(`\n✗ ${fails.length} 项失败：`);
  for (const f of fails) console.log(`  ✗ [${f.check}] ${f.msg}`);
  process.exit(1);
}
console.log('\n✓ 根文档层体检通过');
