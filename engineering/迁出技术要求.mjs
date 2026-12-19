/* ============================================================
   engineering/迁出技术要求.mjs —— T33 rollout 最后一步：把旧「工程图技术要求（参考）」
   子节从 mat 的知识库 / 知识库-en 源卡中删掉（只删这一段，不动同卡其他正文）。

   背景：独立目录 content/图鉴/mat/技术要求/ 与 技术要求-en/ 已成为技术要求的唯一数据源；
   旧 #### 节只是历史正文。校验与模板在「新材料已到位」时会忽略旧节，但源卡里还留着
   921×2 份重复文本。本工具负责在 rollout 全量完成后统一清走它们。

   用法：
     node engineering/迁出技术要求.mjs            默认只读预览（不写任何源文件）
     node engineering/迁出技术要求.mjs --apply  确认后真正改写源卡
     node engineering/迁出技术要求.mjs --json   机器可读输出（可与 --apply 合用）
     --dry 可显式写「只预览」；与 --apply 同时给会报错。

   安全闸门：
     1. 只处理 mat，文件来自 parseKnowledgeDir(keepMeta) 的 __file，不遍历别目录；
     2. 只认「### 正文分点」下、标题通过 isLegacyReqHeading 的 #### 子节；
        从该标题删除到下一个 Markdown 标题前（代码围栏里的 # 不算标题）；
     3. 某张卡的 zh/en 新独立 MD 必须都已存在且通过 lib-tech-req 严格解析，
        auditTechReq 有硬错（语法/重复/未知 id/中英文不同构等）时整轮中止；缺文件只算待迁；
     4. 用同一份真实 parseKnowledgeDir 在临时区验证「只少了旧节、其他字段逐属性不变」后
        才写；写前再次读源确认没被并发改动；写后用真实解析复验残留数；
     5. 默认 dry-run，不在任何非 --apply 路径写正式 content/。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseKnowledgeDir, deepEqual } from './lib-md.mjs';
import { makeTempDir } from './lib-temp.mjs';
import { auditTechReq, isLegacyReqHeading } from './lib-tech-req.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAT_DIR = path.join(ROOT, 'content', '图鉴', 'mat');
const USAGE = [
  '用法：node engineering/迁出技术要求.mjs [--dry | --apply] [--json]',
  '  默认 dry-run（只读预览，不改源卡）；真正写入必须显式加 --apply。',
  '  只处理 content/图鉴/mat 的 知识库 与 知识库-en；仅在新独立技术要求 MD 已到位时迁对应卡。'
].join('\n');

function stripEol(line) { return line.replace(/\r?\n$/, ''); }
function isFenceOpen(s) { return /^[\x60][\x60][\x60](\w*)\s*$/.test(s); }
function isFenceClose(s) { return /^[\x60][\x60][\x60]\s*$/.test(s); }

/* 删除源卡里 921 个旧「#### 工程图技术要求（参考）」/ 英文变体子节，返回新文本。
   只按行切片，未删部分逐字节不动（保留 BOM、CRLF、空行、其他正文）。 */
export function stripLegacyReqSections(raw) {
  const text = String(raw == null ? '' : raw);
  const lines = [];
  let pos = 0;
  while (pos < text.length) {
    const nl = text.indexOf('\n', pos);
    if (nl < 0) { lines.push(text.slice(pos)); break; }
    lines.push(text.slice(pos, nl + 1)); pos = nl + 1;
  }
  const ranges = [];
  let removedHeadings = 0, removalStart = -1, inFence = false, h3 = '';
  function closeRemoval(end) {
    if (removalStart < 0) return;
    ranges.push([removalStart, end]); removalStart = -1;
  }
  for (let i = 0; i < lines.length; i++) {
    const bare = stripEol(lines[i]);
    if (removalStart >= 0) {
      if (inFence) { if (isFenceClose(bare)) inFence = false; continue; }
      if (isFenceOpen(bare)) { inFence = true; continue; }
      if (/^#{1,6} /.test(bare)) { closeRemoval(i); /* 当前标题行落回普通扫描 */ }
      else continue;
    }
    if (inFence) { if (isFenceClose(bare)) inFence = false; continue; }
    if (isFenceOpen(bare)) { inFence = true; continue; }
    if (/^#{1,2} /.test(bare)) { h3 = ''; continue; }
    const h3m = /^### (.+)$/.exec(bare);
    if (h3m) { h3 = h3m[1].trim(); continue; }
    const hm = /^#### (.+)$/.exec(bare);
    if (hm && h3 === '正文分点' && isLegacyReqHeading(hm[1].trim())) { removedHeadings++; removalStart = i; }
  }
  closeRemoval(lines.length);
  let out = '', at = 0;
  for (const [s, e] of ranges) { out += lines.slice(at, s).join(''); at = e; }
  out += lines.slice(at).join('');
  return { text: out, changed: out !== text, removedHeadings: removedHeadings, ranges: ranges };
}

function hasLegacy(t) { return !!(t && Array.isArray(t.sections) && t.sections.some(s => isLegacyReqHeading(s && s.h))); }
function legacyCount(t) { return (t.sections || []).filter(s => isLegacyReqHeading(s && s.h)).length; }
function removeLegacyFromTerm(orig) {
  const e = JSON.parse(JSON.stringify(orig));
  const rest = (e.sections || []).filter(s => !isLegacyReqHeading(s && s.h));
  if (rest.length) e.sections = rest; else delete e.sections;
  return e;
}
function atomicWrite(file, data) {
  const dir = path.dirname(file), base = path.basename(file);
  const tmp = path.join(dir, '.' + base + '.techreq-tmp-' + process.pid + '-' + Math.random().toString(16).slice(2) + '.tmp');
  let fd = null;
  try {
    fd = fs.openSync(tmp, 'wx');
    fs.writeFileSync(fd, data, 'utf8');
    fs.fsyncSync(fd); fs.closeSync(fd); fd = null;
    fs.renameSync(tmp, file);
  } catch (e) {
    if (fd !== null) { try { fs.closeSync(fd); } catch (e2) { /* 清理不掩盖原错误 */ } }
    try { fs.unlinkSync(tmp); } catch (e3) { /* 可能还没建出来 */ }
    throw e;
  }
}

/* 纯函数计划器：source 两册读两次（解析 + 审计读新 MD），不改文件。 */
export function planLegacyTechReqMigration(atlasDir) {
  const zhDir = path.join(atlasDir, '知识库'), enDir = path.join(atlasDir, '知识库-en');
  const zhTerms = parseKnowledgeDir(zhDir, { keepMeta: true });
  const enTerms = parseKnowledgeDir(enDir, { keepMeta: true });
  const ids = zhTerms.map(t => t.id);
  const idSet = new Set(ids);
  const enIdSet = new Set(enTerms.map(t => t.id));
  const audit = auditTechReq(atlasDir, { ids });
  const auditErrors = audit.errors.slice();
  if (zhTerms.some(t => !t.id) || idSet.size !== zhTerms.length) auditErrors.push('中文词条 id 缺失或重复，迁移中止');
  if (enTerms.some(t => !t.id) || enIdSet.size !== enTerms.length) auditErrors.push('英文词条 id 缺失或重复，迁移中止');

  const readyIds = new Set(ids.filter(id => idSet.has(id) && enIdSet.has(id) && audit.zh.entries[id] && audit.en.entries[id]));
  const plan = { zh: { terms: zhTerms, dir: zhDir, changes: [], failures: [], deferred: [], legacyCounts: {}, pendingIds: new Set() },
                 en: { terms: enTerms, dir: enDir, changes: [], failures: [], deferred: [], legacyCounts: {}, pendingIds: new Set() } };
  for (const lang of ['zh', 'en']) {
    const p = plan[lang], byFile = new Map();
    p.legacyCounts.totalCards = 0; p.legacyCounts.totalSections = 0;
    for (const t of p.terms) {
      if (!hasLegacy(t)) continue;
      p.legacyCounts.totalCards++; p.legacyCounts.totalSections += legacyCount(t);
      if (!byFile.has(t.__file)) byFile.set(t.__file, []);
      byFile.get(t.__file).push(t);
    }
    for (const [rel, cards] of byFile) {
      const notReady = cards.filter(t => !readyIds.has(t.id));
      if (notReady.length) {
        const pending = notReady.map(t => t.id);
        for (const id of pending) p.pendingIds.add(id);
        /* 文件级保守：同文件还有没到位的新 MD 就整文件不动，不拆半张卡以外的结构。 */
        if (notReady.length !== cards.length) p.deferred.push({ lang, file: rel, ids: cards.map(t => t.id), pendingIds: pending });
        continue;
      }
      const expected = cards.reduce((n, t) => n + legacyCount(t), 0);
      const abs = path.join(p.dir, rel);
      let raw;
      try { raw = fs.readFileSync(abs, 'utf8'); }
      catch (e) { p.failures.push({ lang, file: rel, reason: '读取源卡失败：' + e.message }); continue; }
      const stripped = stripLegacyReqSections(raw);
      if (stripped.removedHeadings !== expected) {
        p.failures.push({ lang, file: rel, reason: '旧节定位数不一致：原始 Markdown 找到 ' + stripped.removedHeadings + ' 个，解析模型 ' + expected + ' 个（不改此文件）' });
        continue;
      }
      if (stripLegacyReqSections(stripped.text).removedHeadings !== 0) {
        p.failures.push({ lang, file: rel, reason: '删除后仍能扫到旧标题，拒绝写入' });
        continue;
      }
      p.changes.push({ lang, file: rel, abs, cards: cards.map(t => t.id), removedSections: stripped.removedHeadings,
        beforeBytes: Buffer.byteLength(raw, 'utf8'), afterBytes: Buffer.byteLength(stripped.text, 'utf8'), beforeText: raw, afterText: stripped.text });
    }
  }
  return { zhTerms, enTerms, audit, auditErrors, readyIds, plan };
}

/* 临时区真实解析验证：改写后的文本必须只少旧节，其余字段逐属性不变。 */
function validateWithRealParser(plan) {
  const failures = [];
  const tmp = makeTempDir('atlas-techreq-migrate-');
  try {
    for (const lang of ['zh', 'en']) {
      const p = plan[lang];
      if (!p.changes.length) continue;
      const root = path.join(tmp, lang);
      const files = new Set();
      for (const c of p.changes) {
        const dest = path.join(root, c.file);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, c.afterText, 'utf8');
        files.add(c.file);
      }
      let parsed;
      try { parsed = parseKnowledgeDir(root, { keepMeta: true }); }
      catch (e) { failures.push({ lang, file: p.changes.map(c => c.file).join(', '), reason: '改写后文本无法被真实解析器解析：' + e.message }); continue; }
      const originals = p.terms.filter(t => files.has(t.__file));
      const changedIds = new Set(p.changes.reduce((a, c) => a.concat(c.cards), []));
      const got = new Map(parsed.map(t => [t.id, t]));
      if (parsed.length !== originals.length || got.size !== originals.length) {
        failures.push({ lang, file: p.changes.map(c => c.file).join(', '), reason: '改写后词条数变化：原 ' + originals.length + '，新 ' + parsed.length });
        continue;
      }
      for (const orig of originals) {
        const g = got.get(orig.id);
        if (!g) { failures.push({ lang, file: orig.__file, reason: '改写后丢失词条 ' + orig.id }); continue; }
        const exp = changedIds.has(orig.id) ? removeLegacyFromTerm(orig) : orig;
        if (!deepEqual(g, exp)) failures.push({ lang, file: orig.__file, reason: '改写后字段不等于「只删旧节」的期望（id=' + orig.id + '）' });
      }
    }
  } finally {
    try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); } catch (e) { /* 清理旧临时目录不覆盖主结论 */ }
  }
  return failures;
}

function publicResult(r) {
  return { ok: r.ok, mode: r.apply ? 'apply' : 'dry-run', atlasDir: r.atlasDir, auditErrors: r.auditErrors,
    stats: r.stats, changed: r.changed, residual: r.residual, pendingIds: r.pendingIds, deferred: r.deferred,
    changes: r.changes.map(c => ({ lang: c.lang, file: c.file, cards: c.cards, removedSections: c.removedSections, beforeBytes: c.beforeBytes, afterBytes: c.afterBytes })),
    failures: r.failures, verified: r.verified || null };
}

/* 主入口。默认只读；apply=true 才写。返回结果（不 process.exit，方便测试/调用）。 */
export function migrateLegacyTechReq({ atlasDir = MAT_DIR, apply = false } = {}) {
  const built = planLegacyTechReqMigration(atlasDir);
  const { plan, audit, auditErrors, zhTerms, enTerms } = built;
  const initialFailures = plan.zh.failures.concat(plan.en.failures);
  const allChanges = plan.zh.changes.concat(plan.en.changes);
  const pending = Array.from(new Set(Array.from(plan.zh.pendingIds).concat(Array.from(plan.en.pendingIds))));
  const deferred = plan.zh.deferred.concat(plan.en.deferred);
  const legacyZh = new Set(plan.zh.terms.filter(hasLegacy).map(t => t.id));
  const legacyEn = new Set(plan.en.terms.filter(hasLegacy).map(t => t.id));
  const changedZh = new Set(plan.zh.changes.reduce((a, c) => a.concat(c.cards), []));
  const changedEn = new Set(plan.en.changes.reduce((a, c) => a.concat(c.cards), []));
  const stats = { expected: audit.stats.expected, zhValid: audit.stats.zhValid, enValid: audit.stats.enValid, bothValid: audit.stats.bothValid,
    zhLegacyCards: legacyZh.size, enLegacyCards: legacyEn.size, zhLegacySections: plan.zh.legacyCounts.totalSections, enLegacySections: plan.en.legacyCounts.totalSections };
  const makeResult = (failures, appliedChanges, actualResidual) => {
    const czh = new Set(appliedChanges.filter(c => c.lang === 'zh').reduce((a, c) => a.concat(c.cards), []));
    const cen = new Set(appliedChanges.filter(c => c.lang === 'en').reduce((a, c) => a.concat(c.cards), []));
    const residualZh = Array.from(legacyZh).filter(id => !czh.has(id));
    const residualEn = Array.from(legacyEn).filter(id => !cen.has(id));
    const res = { ok: failures.length === 0 && auditErrors.length === 0, apply, atlasDir, auditErrors,
      stats, changed: { zhCards: czh.size, enCards: cen.size, files: appliedChanges.length, sections: appliedChanges.reduce((n, c) => n + c.removedSections, 0) },
      residual: { zhCards: actualResidual ? actualResidual.zhCards : residualZh.length, enCards: actualResidual ? actualResidual.enCards : residualEn.length,
        zhIds: residualZh, enIds: residualEn },
      pendingIds: pending, deferred, changes: appliedChanges, failures: failures.slice() };
    if (!apply) res.changes = allChanges;
    return res;
  };
  if (auditErrors.length || initialFailures.length) return publicResult(makeResult(initialFailures, [], null));
  const valFailures = validateWithRealParser(plan);
  if (valFailures.length) return publicResult(makeResult(valFailures, [], null));
  if (!apply) return publicResult(makeResult([], allChanges, null));

  /* 写前并发闸：所有待写文件仍与计划读取内容逐字节一致，否则整轮不写。 */
  for (const c of allChanges) {
    let now;
    try { now = fs.readFileSync(c.abs, 'utf8'); } catch (e) { initialFailures.push({ lang: c.lang, file: c.file, reason: '写前重读失败：' + e.message }); }
    if (now !== undefined && now !== c.beforeText) initialFailures.push({ lang: c.lang, file: c.file, reason: '计划后源卡被其他进程修改（放弃本轮）' });
  }
  if (initialFailures.length) return publicResult(makeResult(initialFailures, [], null));
  const applied = [];
  for (const c of allChanges) {
    try { atomicWrite(c.abs, c.afterText); applied.push(c); }
    catch (e) { initialFailures.push({ lang: c.lang, file: c.file, reason: '写入失败：' + e.message }); break; }
  }
  let actual = null;
  try {
    const zAfter = parseKnowledgeDir(path.join(atlasDir, '知识库'), { keepMeta: true }).filter(hasLegacy).length;
    const eAfter = parseKnowledgeDir(path.join(atlasDir, '知识库-en'), { keepMeta: true }).filter(hasLegacy).length;
    actual = { zhCards: zAfter, enCards: eAfter };
  } catch (e) {
    initialFailures.push({ lang: 'zh+en', file: '', reason: '写后真实解析失败：' + e.message });
  }
  const res = publicResult(makeResult(initialFailures, applied, actual));
  if (!res.verified) res.verified = actual ? actual : null;
  /* 写后残留若与「待迁/失败」预期不符，如实标红。 */
  if (actual) {
    const expectedZhResidual = legacyZh.size - changedZh.size;
    const expectedEnResidual = legacyEn.size - changedEn.size;
    if (applied.length === allChanges.length && (actual.zhCards !== expectedZhResidual || actual.enCards !== expectedEnResidual)) {
      res.ok = false; res.failures.push({ lang: 'zh+en', file: '', reason: '写后残留数与预期不符：实际 zh ' + actual.zhCards + ' / en ' + actual.enCards + '，预期 ' + expectedZhResidual + ' / ' + expectedEnResidual });
    }
  }
  return res;
}

function parseArgs(argv) {
  let apply = false, json = false, dryFlag = false;
  for (const a of argv) {
    if (a === '--apply') apply = true;
    else if (a === '--dry') dryFlag = true;
    else if (a === '--json') json = true;
    else if (a === '--help' || a === '-h') return { help: true, apply: false, json: false };
    else throw new Error('未知参数：' + a + '\n' + USAGE);
  }
  if (apply && dryFlag) throw new Error('--apply 与 --dry 不能同时使用\n' + USAGE);
  return { apply, json };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const opts = parseArgs(process.argv.slice(2));
    if (opts.help) { console.log(USAGE); }
    else {
      const result = migrateLegacyTechReq({ apply: opts.apply });
      if (opts.json) console.log(JSON.stringify(result, null, 2));
      else {
        console.log('迁出旧工程图技术要求节 [' + (opts.apply ? 'APPLY 写源卡' : 'DRY-RUN 只读预览，未改任何源卡') + ']');
        console.log('  新独立 MD 覆盖：中文 ' + result.stats.zhValid + ' / 英文 ' + result.stats.enValid + ' / 中英都有效 ' + result.stats.bothValid + '（期望 ' + result.stats.expected + '，不含 overview）');
        console.log('  旧节基线：中文 ' + result.stats.zhLegacyCards + ' 张 / ' + result.stats.zhLegacySections + ' 节；英文 ' + result.stats.enLegacyCards + ' 张 / ' + result.stats.enLegacySections + ' 节');
        console.log((opts.apply ? '  已改动：' : '  计划改动：') + '中文 ' + result.changed.zhCards + ' 张 / 英文 ' + result.changed.enCards + ' 张；' + result.changed.files + ' 个文件，删 ' + result.changed.sections + ' 个旧节');
        console.log('  残留旧节：中文 ' + result.residual.zhCards + ' 张 / 英文 ' + result.residual.enCards + ' 张' + (opts.apply ? '（写后实读）' : '（按本次计划推演）'));
        if (result.pendingIds.length) console.log('  尚缺任一中/英新 MD 的待迁 id（' + result.pendingIds.length + '）：' + result.pendingIds.slice(0, 12).join(', ') + (result.pendingIds.length > 12 ? ' …' : ''));
        if (result.deferred.length) console.log('  因同文件还有未到位卡片而整文件暂缓：' + result.deferred.map(d => d.lang + '/' + d.file).join(', '));
        if (result.auditErrors.length) { console.log('  新独立 MD 审计硬错（整轮中止，不写）：'); for (const e of result.auditErrors.slice(0, 20)) console.log('    - ' + e); }
        if (result.failures.length) { console.log('  失败列表：'); for (const f of result.failures) console.log('    - ' + f.lang + ' ' + (f.file || '(全局)') + '：' + f.reason); }
        if (!result.ok) console.log('  结果：未完成/有失败（未改的文件保持原样）。'); else console.log(opts.apply ? '  结果：迁移完成。' : '  结果：预检通过；确认全量到位后加 --apply 执行。');
      }
      if (!result.ok) process.exitCode = 1;
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
