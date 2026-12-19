/* ============================================================
   engineering/收尾.mjs —— PM 每批收尾的一条命令（2026-12-11 T22 立）
   用法：node engineering/收尾.mjs            全量：汇总日志 → 拼合两遍比对 → 线上构建 → 线上校验 → 校验 --strict
         node engineering/收尾.mjs --quick    跳过 --strict（校验要跑二十分钟，日常自检用）
   为什么需要它：收尾原本是「汇总日志＋英文镜像 → 重拼合×2 → 校验 --strict」几步分开跑，
     漏一步不会有人发现（拼合两遍是否一致靠人比对哈希）。合成一条命令后，漏跑与比对都由脚本兜住。
   P2·B3（2026-12-11）：线上目录版的两步（线上构建 / 线上校验）接入收尾；--quick 不跳过这两步。
   红线：只编排既有脚本，不改任何产物逻辑；任一步失败即非零退出。
   ============================================================ */
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isAppleDouble } from './lib-fs.mjs';
import { printFacts } from './期望.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const QUICK = process.argv.includes('--quick');

function run(script, args = []) {
  const r = spawnSync(process.execPath, [path.join('engineering', script), ...args], { cwd: ROOT, encoding: 'utf8' });
  const tail = (r.stdout || '').trim().split('\n').slice(-2).join('\n');
  if (tail) console.log(tail);
  if (r.status !== 0) {
    console.log(`\n✗ ${script} 失败（退出码 ${r.status}）${r.stderr ? '\n' + r.stderr.trim().split('\n').slice(-6).join('\n') : ''}`);
    process.exit(r.status || 1);
  }
  return r;
}

const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

console.log('① 汇总日志');
run('汇总日志.mjs');

console.log('\n② 拼合第一遍');
run('拼合.mjs');
const out = fs.readdirSync(path.join(ROOT, 'dist')).filter(f => f.endsWith('.html') && !isAppleDouble(f)).sort()[0];
const outPath = path.join(ROOT, 'dist', out);
const h1 = sha(outPath);

console.log('\n③ 拼合第二遍（必须逐字节一致）');
run('拼合.mjs');
const h2 = sha(outPath);
if (h1 !== h2) {
  console.log(`✗ 两遍拼合不一致：${h1.slice(0, 16)} ≠ ${h2.slice(0, 16)}`);
  process.exit(1);
}

console.log(`\n④ 产物：${out}`);
console.log(`   字节 ${fs.statSync(outPath).size}／SHA-256 ${h1.slice(0, 16)}…（两遍一致）`);

console.log('\n⑤ 线上构建（dist-online/）');
run('线上构建.mjs');

console.log('\n⑥ 线上校验（线上目录版静态自检）');
run('线上校验.mjs');

if (QUICK) {
  console.log('\n--quick：已跳过 校验 --strict（线上构建 / 线上校验 已跑）');
} else {
  console.log('\n⑦ 校验 --strict');
  run('校验.mjs', ['--strict']);
}

console.log('\n✓ 收尾完成；把下面的收尾事实块填进汇报与登记，并按路径提交。');
printFacts();
