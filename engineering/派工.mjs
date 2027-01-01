/* ============================================================
   engineering/派工.mjs —— 外派前的现场快照（2026-12-19 整顿批）
   用法：node engineering/派工.mjs
   输出（贴进外派提示词顶部的「现场」一节）：
     · git 分支 / HEAD / 工作树改动数
     · 当前产物指纹与字节（取自实际产物）、期望表是否一致
     · 更新日志条数 / 材料技术要求统计
   为什么需要它：每次外派前 PM 都要手敲一遍 git log / 指纹 / 期望核对，再把固定九条抄进提示词；
     现在一条命令产出现场块；固定九条仍在 skills/外派派工/SKILL.md（权威正文），提示词里照抄即可。
   红线：只读，不改文件、不提交、不发布；零依赖。
   ============================================================ */
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { currentFacts, diffFacts } from './期望.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const git = (...args) => {
  const r = spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' });
  return r.status === 0 ? (r.stdout || '').trim() : '';
};
const head = git('rev-parse', '--short', 'HEAD') || '（无 git 提交）';
const branch = git('branch', '--show-current') || '（detached）';
const status = git('status', '--porcelain', '--untracked-files=all');
const dirty = status ? status.split('\n').filter(Boolean).length : 0;
let facts = null;
let diffs = [];
try { facts = currentFacts(); diffs = diffFacts(facts); } catch (e) { diffs = ['无法计算：' + e.message]; }
const fmt = (n) => Number(n).toLocaleString('en-US');
console.log('【派工现场快照】（' + new Date().toISOString().slice(0, 10) + '，只读生成，贴进任务书/提示词）');
console.log('- git：分支 ' + branch + '／HEAD ' + head + '／未提交改动 ' + dirty + ' 项' + (dirty ? '（未 add/commit/push）' : '（工作树干净）'));
if (facts) {
  console.log('- 产物：dist/知识图鉴.html ' + fmt(facts.offline.bytes) + ' B／SHA256 ' + facts.offline.sha256);
  console.log('- 线上版：dist-online/ ' + facts.online.files + ' 文件／' + fmt(facts.online.bytes) + ' B；入口 ' + fmt(facts.online.indexBytes) + ' B／' + facts.online.indexSha256.slice(0, 16) + '…');
  console.log('- 模板：' + fmt(facts.shared.template.bytes) + ' B／' + facts.shared.template.sha256.slice(0, 16) + '…；更新日志 ' + facts.shared.changelogEntries + ' 条；材料技术要求 ' + facts.shared.techReq.ids + ' id／' + facts.shared.techReq.sections + ' 节／' + facts.shared.techReq.items + ' 条');
}
console.log('- 期望表：' + (diffs.length ? '不一致（' + diffs.length + ' 项），先跑 node engineering/期望.mjs --update：\n  ' + diffs.join('\n  ') : '与当前产物一致'));
console.log('- 固定九条：照抄 skills/外派派工/SKILL.md（派工前核现场／无人值守／白名单＋禁区／归口／防断／提交纪律／环境／临时区／交付单格式／不得自宣完成）；与本快照冲突以现场为准。');
