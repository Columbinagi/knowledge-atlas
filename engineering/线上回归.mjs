/* ============================================================
   engineering/线上回归.mjs —— 线上目录版浏览器回归（P2·B3，手动跑，不进收尾）
   用法：node engineering/线上回归.mjs            （浏览器读 JC_CHROME；未设则探测 Chrome/Edge）
         node engineering/线上回归.mjs --chrome=<路径>
   做法：Node 内置 http 起静态服务 → 无头浏览器开 --remote-debugging-port →
         Node 内置 WebSocket 连 CDP（与 回归.mjs 同口径，零 npm 依赖）。
   断言：首屏 / 深链 / 切部 / mat 主题 / 搜索 / 英文 / 日志 / file:// 提示 / 单文件回归 / 0 外链。
   输出：逐条 PASS/FAIL ＋ 字节数字；失败退出码 1。
   ============================================================ */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { snapshot } from './期望.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ONLINE = path.join(ROOT, 'dist-online');
const SINGLE = path.join(ROOT, 'dist', '知识图鉴.html');
const WAIT = 30000;
/* 内容快照期望读 engineering/期望.json（2026-12-19 整顿批；2027-01-01 T44-B 拆 shared），不在本脚本硬编码数字 */
const MAT_HITS = snapshot.shared.matSearch.hits;
const LOG_ENTRIES = snapshot.shared.changelogEntries;
const argOf = (k) => { const h = process.argv.slice(2).find(a => a.startsWith('--' + k + '=')); return h ? h.slice(k.length + 3) : ''; };
const CHROME = argOf('chrome') || process.env.JC_CHROME || '';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const tempDirs = [];
function tempDir(prefix) { const d = fs.mkdtempSync(path.join(os.tmpdir(), prefix)); tempDirs.push(d); return d; }
process.on('exit', () => { for (const d of tempDirs) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) { /* 尽力清理 */ } } });

/* ---------- 1. 静态服务（记录每个请求的 URL 与字节） ---------- */
let hits = [];
const TYPES = { '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.gz': 'application/gzip' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (url === '/__hits') { res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(hits)); return; }
  if (url === '/__reset') { hits = []; res.writeHead(200); res.end('ok'); return; }
  /* 同源空页：只用来清 localStorage，不能返回 404（否则会把 404 记进 console 错误） */
  if (url === '/__blank') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end('<!doctype html><meta charset="utf-8"><title>blank</title>'); return; }
  /* 无头浏览器会请求 favicon；回 204 避免把 404 记成 console 错误（也不进 hits） */
  if (url === '/favicon.ico') { res.writeHead(204); res.end(); return; }
  let rel = url.replace(/^\/+/, '');
  if (!rel || rel.endsWith('/')) rel += 'index.html';
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end('forbidden'); return; }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { hits.push({ url, status: 404, bytes: 0 }); res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    hits.push({ url, status: 200, bytes: st.size });
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;
const BASE = 'http://127.0.0.1:' + PORT;
const resetHits = async () => { await fetch(BASE + '/__reset'); hits = []; };
const getHits = async () => (await (await fetch(BASE + '/__hits')).json());
const dataHits = (list) => list.filter(h => /\/data\/.+\.(txt|json|gz)$/.test(h.url));
const sumBytes = (list) => list.reduce((s, h) => s + (h.bytes || 0), 0);
const urlPath = (u) => u.split('?')[0];
/* 线上版请求路径归一：/dist-online/data/x → data/x；/dist-online/ → / */
const relName = (u) => { const p = urlPath(u).replace('/dist-online/', ''); return p === '' ? '/' : p; };

/* ---------- 2. 浏览器 / CDP（照 回归.mjs 的精简版） ---------- */
function findBrowser() {
  if (CHROME) { try { if (fs.statSync(CHROME).isFile()) return CHROME; } catch (e) { /* 下面报未验 */ } return ''; }
  for (const f of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    // macOS：浏览器可执行文件在 .app 包内的 Contents/MacOS/ 下
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
  ]) { try { if (fs.statSync(f).isFile()) return f; } catch (e) { /* 继续 */ } }
  return '';
}

class Browser {
  constructor(proc, ws) { this.proc = proc; this.ws = ws; this.pages = []; this.errors = []; this.external = []; this._id = 0; this._pending = new Map(); }
  static async launch(file) {
    const profile = tempDir('atlas-online-profile-');
    const proc = spawn(file, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      '--disable-extensions', '--disable-background-networking', '--disable-sync',
      '--edge-skip-compat-layer-relaunch', '--allow-file-access-from-files', '--force-device-scale-factor=1',
      '--user-data-dir=' + profile, '--remote-debugging-port=0', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    proc.stderr.on('data', c => { stderr += c.toString(); });
    const portFile = path.join(profile, 'DevToolsActivePort');
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline && !fs.existsSync(portFile)) await sleep(80);
    if (!fs.existsSync(portFile)) { try { proc.kill(); } catch (e) { /* 已退出 */ } throw new Error('浏览器没有开出调试端口：' + stderr.split('\n')[0]); }
    const port = fs.readFileSync(portFile, 'utf8').trim().split('\n')[0];
    let info = null;
    for (let i = 0; i < 80 && !info; i++) { try { info = await (await fetch('http://127.0.0.1:' + port + '/json/version')).json(); } catch (e) { await sleep(100); } }
    if (!info || !info.webSocketDebuggerUrl) throw new Error('调试端口没有响应');
    const ws = new WebSocket(info.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error('WebSocket 连接超时')), 10000);
      ws.addEventListener('open', () => { clearTimeout(t); resolve(); });
      ws.addEventListener('error', () => { clearTimeout(t); reject(new Error('WebSocket 连接失败')); });
    });
    const b = new Browser(proc, ws);
    b.version = info.Browser || '';
    b.send = (method, params, sessionId) => new Promise((resolve, reject) => {
      const id = ++b._id;
      b._pending.set(id, msg => msg.error ? reject(new Error(method + '：' + msg.error.message)) : resolve(msg.result));
      ws.send(JSON.stringify({ id, method, params: params || {}, sessionId }));
    });
    ws.addEventListener('message', ev => b._onMessage(ev));
    return b;
  }
  _onMessage(ev) {
    let msg; try { msg = JSON.parse(ev.data); } catch (e) { return; }
    if (msg.id && this._pending.has(msg.id)) { const r = this._pending.get(msg.id); this._pending.delete(msg.id); r(msg); return; }
    if (!msg.method) return;
    const page = this.pages.find(p => p.sessionId === msg.sessionId);
    const scope = page ? page.scope : 'boot';
    if (msg.method === 'Runtime.exceptionThrown') {
      const d = msg.params.exceptionDetails || {};
      this.errors.push({ scope, text: String((d.exception && (d.exception.description || d.exception.value)) || d.text || '未知异常').split('\n')[0] });
    } else if (msg.method === 'Runtime.consoleAPICalled') {
      if (msg.params.type !== 'error') return;
      this.errors.push({ scope, text: (msg.params.args || []).map(a => a.value !== undefined ? a.value : (a.description || a.type)).join(' ') });
    } else if (msg.method === 'Log.entryAdded') {
      if ((msg.params.entry || {}).level === 'error') this.errors.push({ scope, text: '[' + (msg.params.entry.source || 'log') + '] ' + (msg.params.entry.text || '') });
    } else if (msg.method === 'Network.requestWillBeSent') {
      const url = (msg.params.request || {}).url || '';
      if (/^(file|data|blob|about|chrome|devtools):/i.test(url)) return;
      if (url.indexOf(BASE) !== 0) this.external.push({ scope, url });
    }
  }
  async newPage(scope) {
    const created = await this.send('Target.createTarget', { url: 'about:blank' });
    const attached = await this.send('Target.attachToTarget', { targetId: created.targetId, flatten: true });
    const p = new Page(this, attached.sessionId, scope);
    this.pages.push(p);
    await p.send('Runtime.enable'); await p.send('Page.enable'); await p.send('Network.enable');
    try { await p.send('Log.enable'); } catch (e) { /* 老版本没有 Log 域 */ }
    return p;
  }
  async close() {
    try { await this.send('Browser.close'); } catch (e) { /* 已关闭 */ }
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline && this.proc.exitCode === null) await sleep(80);
    try { this.ws.close(); } catch (e) { /* 同上 */ }
  }
}

class Page {
  constructor(browser, sessionId, scope) { this.browser = browser; this.sessionId = sessionId; this.scope = scope; }
  send(m, p) { return this.browser.send(m, p, this.sessionId); }
  async evalRaw(expr, awaitPromise) {
    const r = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: !!awaitPromise, userGesture: true });
    if (r.exceptionDetails) throw new Error('页面执行出错：' + ((r.exceptionDetails.exception && r.exceptionDetails.exception.description) || r.exceptionDetails.text || ''));
    return r.result ? r.result.value : undefined;
  }
  async evalJson(expr) { return JSON.parse(await this.evalRaw('JSON.stringify(' + expr + ')')); }
  async navigate(url) {
    await this.send('Page.navigate', { url });
    await this.waitFor('document.readyState === "complete"', WAIT, '页面加载');
  }
  async waitFor(expr, timeout, label) {
    const deadline = Date.now() + (timeout || WAIT);
    while (Date.now() < deadline) {
      try { if (await this.evalRaw('(function(){try{return !!(' + expr + ')}catch(e){return false}})()')) return true; } catch (e) { /* 页面跳转中 */ }
      await sleep(100);
    }
    throw new Error('等待超时：' + (label || expr));
  }
  async text(sel) { return this.evalRaw('(function(){var e=document.querySelector(' + JSON.stringify(sel) + ');return e?e.innerText:""})()'); }
  async count(sel) { return this.evalRaw('document.querySelectorAll(' + JSON.stringify(sel) + ').length'); }
  async click(sel) { const ok = await this.evalRaw('(function(){var e=document.querySelector(' + JSON.stringify(sel) + ');if(!e)return false;e.click();return true})()'); if (!ok) throw new Error('点击目标不存在：' + sel); }
  errors() { return this.browser.errors.filter(e => e.scope === this.scope).map(e => e.text); }
}

/* ---------- 3. 断言与工具 ---------- */
const results = [];
const add = (name, pass, detail) => { results.push({ name, status: pass ? 'PASS' : 'FAIL', pass: !!pass, detail: detail || '' }); console.log((pass ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); };
const skip = (name, detail) => { results.push({ name, status: 'SKIP', pass: true, detail: detail || '' }); console.log('SKIP ' + name + (detail ? ' — ' + detail : '')); };
const fmt = (n) => (n / 1048576).toFixed(2) + ' MB';
async function fresh(p, target, hash) {
  /* 先到同源空页清 localStorage，避免「上次阅读 / 语言」影响裸链首屏 */
  await p.navigate(BASE + '/__blank');
  await p.evalRaw('(function(){try{localStorage.clear()}catch(e){};return 1})()');
  await resetHits();
  await p.navigate(target + (target.indexOf('?') >= 0 ? '&' : '?') + 'r=' + Date.now() + (hash || ''));
}

const browserFile = findBrowser();
if (!browserFile) { console.log('未验：找不到无头浏览器。设置 JC_CHROME 或传 --chrome=<路径> 后重跑。'); process.exit(1); }
if (!fs.existsSync(path.join(ONLINE, 'index.html'))) {
  console.log('缺少线上产物：先跑 node engineering/线上构建.mjs'); process.exit(1);
}
const HAS_SINGLE = fs.existsSync(SINGLE);

const browser = await Browser.launch(browserFile);
const ONLINE_URL = BASE + '/dist-online/';
try {
  /* ① 首页裸链：1 个请求、≤1 MB、0 console、0 第三方 */
  {
    const p = await browser.newPage('home');
    await fresh(p, ONLINE_URL);
    await p.waitFor('!!document.querySelector(".home-card")', WAIT, '首页卡片');
    const h = await getHits();
    const errs = p.errors();
    add('① 首页裸链只请求壳', h.length === 1 && urlPath(h[0].url) === '/dist-online/', h.length + ' 个：' + h.map(x => urlPath(x.url)).join(' , '));
    add('② 首屏字节 ≤1 MB', sumBytes(h) <= 1048576, sumBytes(h) + ' B（' + fmt(sumBytes(h)) + '）');
    add('③ 首页 0 console 错误', errs.length === 0, errs.slice(0, 2).join(' | '));
  }
  /* ④⑤ 深链 motor：只拉壳＋清单＋块，内容正确 */
  {
    const p = await browser.newPage('motor');
    await fresh(p, ONLINE_URL, '#term=how-to-use-this-atlas&atlas=motor&lang=zh');
    await p.waitFor('!!document.getElementById("readingTitle")', WAIT, 'motor 详情');
    const title = (await p.text('#readingTitle')).trim();
    const h = await getHits();
    const names = h.map(x => relName(x.url)).sort();
    const want = ['/', 'data/motor.manifest.json', 'data/motor.zh.json'].sort();
    add('④ motor 深链只拉壳＋清单＋目标块', JSON.stringify(names) === JSON.stringify(want), names.join(' , ') + '；' + sumBytes(h) + ' B');
    add('⑤ motor 深链内容正确', title.indexOf('电机知识图鉴总览') === 0 && p.errors().length === 0, title + '；errors ' + p.errors().length);
  }
  /* ⑥⑦ 深链 mat：只拉 t7 块 */
  {
    const p = await browser.newPage('mat');
    await fresh(p, ONLINE_URL, '#term=anode-foil&atlas=mat&lang=zh');
    await p.waitFor('!!document.getElementById("readingTitle")', WAIT, 'mat 详情');
    const title = (await p.text('#readingTitle')).trim();
    const h = await getHits();
    const names = h.map(x => relName(x.url)).sort();
    const want = ['/', 'data/mat.manifest.json', 'data/mat.zh.t7.json'].sort();
    add('⑥ mat 深链只拉目标主题块', JSON.stringify(names) === JSON.stringify(want), names.join(' , ') + '；' + sumBytes(h) + ' B');
    add('⑦ mat 深链内容正确', title.indexOf('阳极箔') >= 0 && p.errors().length === 0, title + '；errors ' + p.errors().length);
  }
  /* ⑧ mat 切主题：只新增目标块 */
  {
    const p = await browser.newPage('mat-switch');
    await fresh(p, ONLINE_URL, '#topic=t2&atlas=mat&lang=zh');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 'mat t2 列表');
    const before = (await getHits()).length;
    await p.click('#sideNav [data-topic="t3"]');
    await p.waitFor('location.hash.indexOf("topic=t3") >= 0', WAIT, '切到 t3');
    await p.waitFor('(function(){var v=document.getElementById("topicView");return v && /橡胶/.test(v.innerText)})()', WAIT, 't3 内容');
    const after = (await getHits()).slice(before);
    add('⑧ mat 切主题只新增对应块', after.length === 1 && /mat\.zh\.t3\.json$/.test(urlPath(after[0].url)), after.map(x => urlPath(x.url)).join(' , ') + '；' + sumBytes(after) + ' B');
  }
  /* ⑨ 中文搜索（T33）：选多块的 mat 才能验证「跨主题补块」；中文态只补剩余 zh 块，不捎带 en。
     nev 的 zh 本来就只有一个整块，旧用例在 nev 上搜「电池」测不出补块（曾长期只有 0 请求）。 */
  {
    const p = await browser.newPage('search');
    await fresh(p, ONLINE_URL, '#topic=t3&atlas=mat&lang=zh');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 'mat 列表');
    const before = await getHits();
    await p.evalRaw('(function(){var i=document.getElementById("searchInput");i.value="未注公差";i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()');
    await p.waitFor('!!document.querySelector(".search-meta") && document.querySelector(".search-meta").textContent.indexOf("' + MAT_HITS + ' 条结果") >= 0 && document.querySelectorAll("#topicView .card[data-card]").length === ' + MAT_HITS + ' && !!document.querySelector(\'#topicView [data-card="ht250"]\') && !!document.querySelector(\'#topicView [data-card="20crmnti"]\')', WAIT, 'mat 全文搜索结果');
    const meta = (await p.text('.search-meta')).replace(/\s+/g, ' ').trim();
    const newData = dataHits((await getHits()).slice(before.length));
    const newNames = newData.map(x => relName(x.url));
    const onlyZh = newNames.length > 0 && newNames.every(n => /^data\/mat\.zh\.t\d+\.json$/.test(n));
    add('⑨ 中文搜索命中正文（' + MAT_HITS + ' 条；名称 HT250 与正文命中 20CrMnTi 均在）且只补 zh 块', meta.indexOf(MAT_HITS + ' 条结果') >= 0 && onlyZh && newNames.length === 7,
      meta + '；新增数据请求 ' + newData.length + '（' + newNames.join(', ') + '，' + sumBytes(newData) + ' B）');
  }
  /* ⑨-b 英文界面搜索（双语收缩 2026-12-20）：中文正文/中文标题仍在英文视图可搜且按相关度排序；
     样例「未注公差」在 mat 英文态应命中 167 条（含 ht250），只补 en 块、不拉 zh 块。 */
  {
    const p = await browser.newPage('search-en');
    await fresh(p, ONLINE_URL, '#topic=t3&atlas=mat&lang=en');
    await p.waitFor('document.documentElement.lang === "en" && !!document.querySelector("#topicView .card")', WAIT, 'mat 英文列表');
    const before = await getHits();
    await p.evalRaw('(function(){var i=document.getElementById("searchInput");i.value="未注公差";i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()');
    await p.waitFor('!!document.querySelector(".search-meta") && document.querySelectorAll("#topicView .card[data-card]").length === ' + MAT_HITS + ' && !!document.querySelector(\'#topicView [data-card="ht250"]\')', WAIT, 'mat 英文全文搜索结果');
    const meta = (await p.text('.search-meta')).replace(/\s+/g, ' ').trim();
    const newData = dataHits((await getHits()).slice(before.length));
    const newNames = newData.map(x => relName(x.url));
    const onlyEn = newNames.length > 0 && newNames.every(n => /^data\/mat\.en\.t\d+\.json$/.test(n));
    add('⑨-b 英文界面搜索命中中文正文（' + MAT_HITS + ' 条含 ht250）且只补 en 块',
      meta.indexOf(MAT_HITS + ' results') >= 0 && onlyEn && newNames.length === 7,
      meta + '；新增数据请求 ' + newData.length + '（' + newNames.join(', ') + '，' + sumBytes(newData) + ' B）');
  }
  /* ⑩ 英文按需：只新增 en 块 */
  {
    const p = await browser.newPage('en');
    await fresh(p, ONLINE_URL, '#topic=t5&atlas=nev&lang=zh');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 'nev 列表');
    const before = (await getHits()).length;
    await p.click('#langBtn');
    await p.waitFor('!!document.querySelector("[data-langset=en]")', WAIT, '语言菜单');
    await p.click('[data-langset="en"]');
    await p.waitFor('document.documentElement.lang === "en"', WAIT, '切英文');
    const after = (await getHits()).slice(before);
    add('⑩ 英文按需只新增 en 块', after.length === 1 && /nev\.en\.json$/.test(urlPath(after[0].url)) && p.errors().length === 0,
      after.map(x => urlPath(x.url)).join(' , ') + '；' + sumBytes(after) + ' B');
  }
  /* ⑩-b 方案A（2026-12-15）：英文冷开只请求 1 个英文数据块，不请求 zh 块 */
  {
    const p = await browser.newPage('en-cold');
    await fresh(p, ONLINE_URL, '#topic=t5&atlas=nev&lang=en');
    await p.waitFor('document.documentElement.lang === "en" && !!document.querySelector("#topicView .card")', WAIT, '英文冷开列表');
    const h = await getHits();
    const names = h.map(x => relName(x.url)).sort();
    const want = ['/', 'data/nev.manifest.json', 'data/nev.en.json'].sort();
    const zh = h.filter(x => /\.zh\./.test(urlPath(x.url))).length;
    const en = h.filter(x => /\.en(\.t\d+)?\.json$/.test(urlPath(x.url))).length;
    add('⑩-b 英文冷开只请求 1 个英文数据块（0 个 zh 块）', JSON.stringify(names) === JSON.stringify(want) && en === 1 && zh === 0 && p.errors().length === 0,
      names.join(' , ') + '；英文块 ' + en + '；zh 块 ' + zh + '；' + sumBytes(h) + ' B（冷开首屏）');
  }
  /* ⑪ 更新日志条数与只拉 1 个中文日志文件（双语收缩 2026-12-20：更新日志仅中文；条数读 engineering/期望.json） */
  {
    const p = await browser.newPage('log');
    await fresh(p, ONLINE_URL, '#changelog');
    await p.waitFor('!!document.querySelector(".cl-entry")', WAIT, '日志条目');
    const entries = await p.count('.cl-entry');
    const h = await getHits();
    const logs = h.filter(x => /changelog\.zh\.json$/.test(urlPath(x.url)));
    const chunks = h.filter(x => /\/data\/(?!changelog)[^/]+\.(zh|en)(\.t\d+)?\.json$/.test(urlPath(x.url)));
    add('⑪ 更新日志 ' + LOG_ENTRIES + ' 条且只拉中文日志文件', entries === LOG_ENTRIES && logs.length === 1 && chunks.length === 0,
      entries + ' 条；日志 ' + logs.length + '；块 ' + chunks.length + '；' + sumBytes(h) + ' B');
  }
  /* ⑫ file:// 线上版：提示且不崩 */
  {
    const p = await browser.newPage('file-online');
    await p.navigate(pathToFileURL(path.join(ONLINE, 'index.html')).href);
    await p.waitFor('!!document.getElementById("kbSplitHint")', 20000, 'file:// 提示');
    const msg = (await p.text('#kbSplitHint')).trim();
    add('⑫ file:// 线上版出现提示且不崩', /请用链接访问/.test(msg) && p.errors().length === 0, msg + '；errors ' + p.errors().length);
  }
  /* ⑬ file:// 单文件：有产物时实测；无 dist/ 时跳过（不阻塞线上回归） */
  if (HAS_SINGLE) {
    const p = await browser.newPage('file-single');
    await p.navigate(pathToFileURL(SINGLE).href);
    await p.waitFor('!!document.querySelector(".home-card")', WAIT, '单文件首页');
    add('⑬ 单文件 file:// 首页正常且 0 错误', p.errors().length === 0, 'errors ' + p.errors().length);
  } else {
    skip('⑬ 单文件 file:// 首页正常且 0 错误', 'dist/ 不存在，离线侧跳过');
  }
  /* ⑭ 第三方请求 0 */
  {
    add('⑭ 第三方请求 0', browser.external.length === 0, browser.external.slice(0, 2).map(e => e.url).join(' | '));
  }
} catch (err) {
  add('未完成：' + err.message, false, '');
} finally {
  await browser.close();
  server.close();
}

const failed = results.filter(r => r.status === 'FAIL');
const skipped = results.filter(r => r.status === 'SKIP');
console.log('\n汇总：' + results.length + ' 条，PASS ' + (results.length - failed.length - skipped.length) + '，FAIL ' + failed.length + (skipped.length ? '，SKIP ' + skipped.length : ''));
if (failed.length) { console.log('线上回归失败。'); process.exit(1); }
console.log('✓ 线上回归全绿。');
