/* ============================================================
   engineering/期望.mjs —— 产物与内容快照期望的唯一来源（2026-12-19 整顿批）
   用法：
     node engineering/期望.mjs --update   重算可机算项并写回 engineering/期望.json
     node engineering/期望.mjs --check    只比对：当前产物/内容与期望表不一致时退出 1
     node engineering/期望.mjs --print    打印「收尾事实块」＋期望表是否一致（收尾.mjs 末尾调用）
   为什么需要它：产物/内容一变，快照期望原来散在 线上体检.mjs／线上回归.mjs／回归.mjs
     三处各改一遍，漏一处要等闸门报错才发现。现在只改 engineering/期望.json 这一份：
     可机算项由 --update 一次重算；浏览器搜索命中数（matSearch.hits）机算不了，人工维护。
   红线：只用 Node 内置模块 + 本地库，零依赖；只读产物与源；--update 只写本目录的 期望.json。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseChangelogMd, parseKnowledgeDir } from './lib-md.mjs';
import { loadTechReqMap, attachTechReq } from './lib-tech-req.mjs';
import { isAppleDouble } from './lib-fs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'engineering', '期望.json');
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
const fmt = (n) => Number(n).toLocaleString('en-US');

/* 其它脚本 import 这一份，不再各自硬编码快照数字 */
export const snapshot = JSON.parse(fs.readFileSync(FILE, 'utf8'));

function walkFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (isAppleDouble(name)) continue;
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walkFiles(p, out);
    else out.push(p);
  }
  return out;
}

/* 材料技术要求全量形状（与 回归.mjs T 组同一口径：中英同构才取数） */
function techReqShape() {
  const atlasDir = path.join(ROOT, 'content', '图鉴', 'mat');
  const zh = parseKnowledgeDir(path.join(atlasDir, '知识库'));
  const en = parseKnowledgeDir(path.join(atlasDir, '知识库-en'));
  attachTechReq(zh, loadTechReqMap(atlasDir, 'zh'));
  attachTechReq(en, loadTechReqMap(atlasDir, 'en'));
  const shape = (terms) => {
    const out = { ids: 0, sections: 0, items: 0, scene1: 0, scene2: 0, scene3: 0, items3: 0, items4: 0, items5: 0, items6: 0 };
    for (const term of terms) {
      if (term.id === 'overview') continue;
      out.ids++;
      const ss = (term.techReq && term.techReq.sections) || [];
      out.sections += ss.length;
      const scenes = ss.length - 1;
      if (scenes === 1) out.scene1++;
      else if (scenes === 2) out.scene2++;
      else if (scenes === 3) out.scene3++;
      for (const s of ss) {
        const n = (s.items || []).length;
        out.items += n;
        if (n >= 3 && n <= 6) out['items' + n]++;
      }
    }
    return out;
  };
  const zs = shape(zh);
  const es = shape(en);
  if (JSON.stringify(zs) !== JSON.stringify(es)) {
    throw new Error('中英技术要求统计不一致（zh ' + JSON.stringify(zs) + '／en ' + JSON.stringify(es) + '）：先跑校验.mjs --strict');
  }
  return { zhTerms: zh.length, enTerms: en.length, ...zs };
}

/* 当前产物与内容的快照事实（--update / --check / --print 与收尾共用） */
export function currentFacts() {
  const distDir = path.join(ROOT, 'dist');
  const distNames = fs.readdirSync(distDir).filter((f) => f.endsWith('.html') && !isAppleDouble(f)).sort();
  if (distNames.length !== 1) throw new Error('dist/ 下应恰有 1 个 .html 产物，实际 ' + distNames.length + ' 个');
  const distBuf = fs.readFileSync(path.join(distDir, distNames[0]));
  const onlineFiles = walkFiles(path.join(ROOT, 'dist-online'));
  const indexBuf = fs.readFileSync(path.join(ROOT, 'dist-online', 'index.html'));
  const tplBuf = fs.readFileSync(path.join(ROOT, 'templates', '词条图鉴模板.html'));
  const log = parseChangelogMd(fs.readFileSync(path.join(ROOT, 'content', '更新日志.md'), 'utf8'));
  return {
    dist: { bytes: distBuf.length, sha256: sha256(distBuf) },
    online: {
      files: onlineFiles.length,
      bytes: onlineFiles.reduce((s, f) => s + fs.statSync(f).size, 0),
      indexBytes: indexBuf.length,
      indexSha256: sha256(indexBuf)
    },
    template: { bytes: tplBuf.length, sha256: sha256(tplBuf) },
    changelogEntries: log.length,
    techReq: techReqShape()
  };
}

/* 可机算字段与期望表的差异列表 */
export function diffFacts(facts) {
  const out = [];
  const cmp = (label, got, want) => {
    if (JSON.stringify(got) !== JSON.stringify(want)) out.push(label + '：期望 ' + JSON.stringify(want) + '／实际 ' + JSON.stringify(got));
  };
  cmp('dist', facts.dist, snapshot.dist);
  cmp('online', facts.online, snapshot.online);
  cmp('template', facts.template, snapshot.template);
  cmp('changelogEntries', facts.changelogEntries, snapshot.changelogEntries);
  cmp('techReq', facts.techReq, snapshot.techReq);
  return out;
}

/* 收尾事实块：让 PM 只从这一处抄数字，不再各文档手算 */
export function printFacts() {
  let facts;
  try { facts = currentFacts(); }
  catch (e) { console.log('\n【收尾事实块】未能计算：' + e.message); return; }
  const d = diffFacts(facts);
  console.log('\n【收尾事实块】（按当前产物即时计算）');
  console.log('- dist/知识图鉴.html：' + fmt(facts.dist.bytes) + ' B／SHA256 ' + facts.dist.sha256);
  console.log('- dist-online/：' + facts.online.files + ' 文件／' + fmt(facts.online.bytes) + ' B；入口 index.html ' + fmt(facts.online.indexBytes) + ' B／' + facts.online.indexSha256.slice(0, 16) + '…');
  console.log('- 模板：' + fmt(facts.template.bytes) + ' B／' + facts.template.sha256.slice(0, 16) + '…');
  console.log('- 更新日志：' + facts.changelogEntries + ' 条');
  console.log('- 材料技术要求：' + facts.techReq.ids + ' id／' + facts.techReq.sections + ' 节／' + facts.techReq.items + ' 条');
  console.log(d.length
    ? '- 期望表：不一致（' + d.length + ' 项）—— 跑 node engineering/期望.mjs --update 后重跑相关闸门：\n  ' + d.join('\n  ')
    : '- 期望表：与当前产物一致');
}

function main() {
  const mode = process.argv.includes('--update') ? 'update' : process.argv.includes('--check') ? 'check' : 'print';
  if (mode === 'print') { printFacts(); return; }
  const facts = currentFacts();
  const d = diffFacts(facts);
  if (mode === 'check') {
    if (!d.length) { console.log('✓ 期望表与当前产物/内容一致'); return; }
    console.log('✗ 期望表与当前产物/内容不一致（' + d.length + ' 项）：');
    for (const line of d) console.log('  ' + line);
    console.log('  跑 node engineering/期望.mjs --update 重算可机算项；matSearch.hits 人工复核。');
    process.exit(1);
  }
  const next = {
    ...snapshot,
    dist: facts.dist,
    online: facts.online,
    template: facts.template,
    changelogEntries: facts.changelogEntries,
    techReq: facts.techReq
  };
  if (!d.length) { console.log('✓ 期望表已是最新，无变化'); return; }
  fs.writeFileSync(FILE, JSON.stringify(next, null, 2) + '\n');
  console.log('✓ 已写回 engineering/期望.json（' + d.length + ' 项变化）；matSearch.hits（当前 ' + snapshot.matSearch.hits + '）未被自动改动，需按真实搜索复核');
  for (const line of d) console.log('  ' + line);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();
