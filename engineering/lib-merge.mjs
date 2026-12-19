/* 共享合并键表（方案A，2026-12-15）
   母版 templates/词条图鉴模板.html 里 @@KB-MERGE-BEGIN@@ 与 @@KB-MERGE-END@@ 之间是唯一的合并规则：
   运行时（单文件版 / 英文轻清单）、构建期（拆包英文块预合并）与线上校验共用同一份代码。
   这里不拷贝维护，直接读母版该块并求值；零依赖，只用 Node 内置模块。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE = path.join(ROOT, 'templates', '词条图鉴模板.html');
const BEGIN = '/* @@KB-MERGE-BEGIN@@';
const END = '/* @@KB-MERGE-END@@ */';
let cached = null;

export function loadMergeRules(){
  if (cached) return cached;
  const text = fs.readFileSync(TEMPLATE, 'utf8');
  const a = text.indexOf(BEGIN);
  const b = text.indexOf(END, a);
  if (a < 0 || b < 0) throw new Error('母版缺少 KB-MERGE BEGIN/END 标记');
  const snippet = text.slice(a, b + END.length);
  const api = new Function(snippet + '\nreturn { TV_TEXT_KEYS: TV_TEXT_KEYS, mergeItems: mergeItems, mergeUsageSide: mergeUsageSide, mergeTerm: mergeTerm };')();
  if (typeof api.mergeTerm !== 'function' || !Array.isArray(api.TV_TEXT_KEYS) || !api.TV_TEXT_KEYS.length) throw new Error('合并规则块求值失败');
  cached = api;
  return api;
}

/* 拆包块是 JSON：undefined 属性不是 JSON 字段（JSON.stringify 会丢，JSON.parse 也无从产出）。
   对比「改前运行时 mergeTerm 结果」时，先把预期值做同一次 JSON 往返，再与切出的卡 deepEqual。 */
export function jsonCard(obj){
  return JSON.parse(JSON.stringify(obj));
}
