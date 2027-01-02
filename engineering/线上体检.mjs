/* ============================================================
   engineering/线上体检.mjs —— T24「上线前体检」：本地实测，零部署、零发布、只读产物
   用法：
     node engineering/线上体检.mjs                  # A+B+C 全跑
     node engineering/线上体检.mjs --group=A        # 只跑某一组（A / B / C）
     node engineering/线上体检.mjs --profile=daily  # 日常档：不含 B9 慢网与 C13 全量计时（T44-C）
     node engineering/线上体检.mjs --profile=release # 发版档（缺省）：含 B9 / C13
     node engineering/线上体检.mjs --only=A5,B9     # 只跑指定条目
     node engineering/线上体检.mjs --out=<json>     # 结果落盘（默认只打印）
     node engineering/线上体检.mjs --tmp=<目录>     # 临时区（默认 项目内 tmp/）
   环境：浏览器读 JC_CHROME（未设则探测 Chrome/Edge）；零 npm 依赖（Node 内置 + CDP）。
   口径：只读 dist/ 与 dist-online/；不部署、不发布、不改任何既有脚本与产物。
   退出码：有 FAIL → 1；否则 0（「不可验」不判失败，如实列出）。
   ============================================================ */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { isAppleDouble } from './lib-fs.mjs';
import { snapshot, onlineFacts, offlineFacts, parseAtlasLibraryVar } from './期望.mjs';
import { loadAtlasLibrary, compactAtlasLibrary } from './lib-atlas.mjs';
import { buildChangelog } from './汇总日志.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ONLINE = path.join(ROOT, 'dist-online');
const SINGLE = path.join(ROOT, 'dist', '知识图鉴.html');
const args = process.argv.slice(2);
const argOf = (k) => { const h = args.find(a => a.startsWith('--' + k + '=')); return h ? h.slice(k.length + 3) : ''; };
const GROUP = (argOf('group') || 'all').toUpperCase();
const ONLY = new Set(argOf('only') ? argOf('only').split(',').map(s => s.trim().toUpperCase()).filter(Boolean) : []);
/* T44-C：慢网对照（B9）与收尾全量计时（C13）只在发版档；日常档默认跳过这两条 */
const PROFILE = (argOf('profile') || 'release').toLowerCase();
if (PROFILE !== 'daily' && PROFILE !== 'release') {
  console.log('✗ 无效 --profile：' + PROFILE + '（只接受 daily 或 release）');
  process.exit(1);
}
const RELEASE_ONLY = new Set(['B9', 'C13']);
if (PROFILE === 'daily' && [...ONLY].some(id => RELEASE_ONLY.has(id))) {
  console.log('✗ --profile=daily 不含 ' + [...ONLY].filter(id => RELEASE_ONLY.has(id)).join('/') + '（慢网与全量计时只留发版档）：去掉 --profile=daily 重跑。');
  process.exit(1);
}
const OUT = argOf('out') || '';
const TMP = argOf('tmp') || path.join(ROOT, 'tmp');
const CHROME = argOf('chrome') || process.env.JC_CHROME || '';
const WAIT = 30000;
const DESKTOP = { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false, screenWidth: 1440, screenHeight: 900 };
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const want = (id) => {
  if (PROFILE === 'daily' && RELEASE_ONLY.has(id)) return false;
  return ONLY.size ? ONLY.has(id) : (GROUP === 'ALL' || GROUP === id[0]);
};
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const fmtNum = (n) => Number(n).toLocaleString('en-US');

/* ---------- 1. 静态服务（记录每个请求的 URL 与字节） ---------- */
let hits = [];
const TYPES = { '.html': 'text/html; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.gz': 'application/gzip' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (url === '/__hits') { res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(hits)); return; }
  if (url === '/__reset') { hits = []; res.writeHead(200); res.end('ok'); return; }
  if (url === '/__blank') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end('<!doctype html><meta charset="utf-8"><title>blank</title>'); return; }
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
const ONLINE_HOME = BASE + '/dist-online/';
const SINGLE_HOME = BASE + '/dist/' + encodeURIComponent('知识图鉴.html');
const resetHits = async () => { await fetch(BASE + '/__reset'); hits = []; };
const getHits = async () => (await (await fetch(BASE + '/__hits')).json());
const relName = (u) => { const p = u.split('?')[0].replace('/dist-online/', ''); return p === '' ? '/' : p; };
const sumBytes = (list) => list.reduce((s, h) => s + (h.bytes || 0), 0);
const hitNames = (list) => list.map(h => relName(h.url)).join(' , ');

/* ---------- 2. 浏览器 / CDP（照 线上回归.mjs 的写法，零依赖） ---------- */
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
const profiles = [];
function tempProfile(prefix) { const d = fs.mkdtempSync(path.join(TMP, prefix)); profiles.push(d); return d; }

class Browser {
  constructor(proc, ws) { this.proc = proc; this.ws = ws; this.pages = []; this.errors = []; this.exceptions = []; this.external = []; this._id = 0; this._pending = new Map(); }
  static async launch(file) {
    fs.mkdirSync(TMP, { recursive: true });
    const profile = tempProfile('profile-');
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
      ws.addEventListener('error', () => reject(new Error('WebSocket 连接失败')));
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
      this.exceptions.push({ scope, text: String((d.exception && (d.exception.description || d.exception.value)) || d.text || '未知异常').split('\n')[0] });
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
  async navigate(url, timeout) {
    await this.send('Page.navigate', { url });
    await this.waitFor('document.readyState === "complete"', timeout || WAIT, '页面加载');
  }
  async waitFor(expr, timeout, label) {
    const deadline = Date.now() + (timeout || WAIT);
    while (Date.now() < deadline) {
      try { if (await this.evalRaw('(function(){try{return !!(' + expr + ')}catch(e){return false}})()')) return true; } catch (e) { /* 页面跳转中 */ }
      await sleep(100);
    }
    throw new Error('等待超时：' + (label || expr));
  }
  async waitSoft(expr, timeout) { try { await this.waitFor(expr, timeout || 8000, '软等待'); return true; } catch (e) { return false; } }
  async text(sel) { return this.evalRaw('(function(){var e=document.querySelector(' + JSON.stringify(sel) + ');return e?e.innerText:""})()'); }
  async count(sel) { return this.evalRaw('document.querySelectorAll(' + JSON.stringify(sel) + ').length'); }
  async click(sel) {
    const ok = await this.evalRaw('(function(){var e=document.querySelector(' + JSON.stringify(sel) + ');if(!e)return false;e.click();return true})()');
    if (!ok) throw new Error('点击目标不存在：' + sel);
  }
  async viewport(m) { await this.send('Emulation.setDeviceMetricsOverride', m); }
  async touch(on) { try { await this.send('Emulation.setTouchEmulationEnabled', { enabled: !!on, maxTouchPoints: on ? 5 : 1 }); } catch (e) { /* 老版本没有 */ } }
  async throttle(bps, offline) { await this.send('Network.emulateNetworkConditions', { offline: !!offline, latency: 0, downloadThroughput: offline ? -1 : bps, uploadThroughput: offline ? -1 : bps }); }
  async block(urls) { await this.send('Network.setBlockedURLs', { urls: urls || [] }); }
  errors() { return this.browser.errors.filter(e => e.scope === this.scope).map(e => e.text); }
  exceptions() { return this.browser.exceptions.filter(e => e.scope === this.scope).map(e => e.text); }
}

/* ---------- 3. 断言与工具 ---------- */
const results = [];
const raw = {};
function add(id, name, status, detail) {
  results.push({ id, name, status, detail: detail || '' });
  console.log((status === 'PASS' ? 'PASS ' : status === 'FAIL' ? 'FAIL ' : '不可验 ') + id + ' ' + name + (detail ? ' — ' + detail : ''));
}
/* T33：清单自线上构建起为 gzip 落盘（URL 不变，浏览器按魔数解压）；Node 侧读取同样按魔数分流。 */
const decodeManifestBuf = (buf) => JSON.parse((buf[0] === 0x1f && buf[1] === 0x8b) ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8'));
const manifest = (id) => decodeManifestBuf(fs.readFileSync(path.join(ONLINE, 'data', id + '.manifest.json')));
const chunkOfPos = (m, lang, pos) => (m.__chunks[lang] || []).find(c => pos >= c.cards[0] && pos <= c.cards[1]);
const q = (s) => JSON.stringify(s);
/* 清 localStorage 后冷开（避免「上次阅读 / 语言」影响首屏） */
async function fresh(p, target, hash) {
  await p.navigate(BASE + '/__blank');
  await p.evalRaw('(function(){try{localStorage.clear()}catch(e){};return 1})()');
  await resetHits();
  await p.navigate(target + (target.indexOf('?') >= 0 ? '&' : '?') + 'r=' + Date.now() + (hash || ''));
}
const exText = (sel) => '(function(){var e=document.querySelector(' + q(sel) + ');return e?(e.innerText||""):""})()';
const exHas = (sel, needle) => '(function(){var e=document.querySelector(' + q(sel) + ');return !!(e&&(e.innerText||"").indexOf(' + q(needle) + ')>=0)})()';
const exBox = '({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,inner:window.innerWidth})';

async function withBrowser(fn) {
  const browser = await Browser.launch(browserFile);
  try { await fn(browser); } finally { await browser.close(); }
}

/* ---------- A 组 · 功能盲区 ---------- */
async function a1(browser) {
  const m = manifest('mat');
  const t1 = m.KB_TERMS.filter(t => t.topic === 't1');
  const picks = [t1[0], t1[1]];
  const p = await browser.newPage('A1');
  await p.viewport(DESKTOP);
  await fresh(p, ONLINE_HOME, '#topic=t1&atlas=mat&lang=zh');
  await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 'mat t1 列表');
  for (const c of picks) await p.click('#topicView .card[data-card="' + c.id + '"] [data-fav]');
  const pressed = await p.evalRaw('(function(){var ids=' + q(picks.map(c => c.id)) + ';return Array.prototype.map.call(document.querySelectorAll("#topicView [data-fav]"),function(b){var id=b.getAttribute("data-fav");return ids.indexOf(id)>=0?(id+"="+b.getAttribute("aria-pressed")):null}).filter(Boolean).join(",")})()');
  /* 回访：冷开首页（不清存储）→ 进 mat → 收藏视图 */
  await resetHits();
  await p.navigate(ONLINE_HOME + '?r=' + Date.now());
  await p.waitFor('!!document.querySelector(".home-card")', WAIT, '首页');
  await p.click('.home-card[data-atlas-card="mat"]');
  await p.waitFor('document.body.classList.contains("is-overview") || !!document.querySelector("#topicView .card")', WAIT, '进 mat');
  const before = await getHits();
  await p.click('#navFav');
  await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, '收藏视图');
  const heading = (await p.text('#topicView .topic-heading h1')).trim();
  const ids = await p.evalRaw('Array.prototype.map.call(document.querySelectorAll("#topicView .card"),function(c){return c.getAttribute("data-card")}).join(",")');
  const favHits = (await getHits()).slice(before.length);
  const chunkBefore = favHits.filter(h => /\/data\/(?!changelog)[^/]+\.(zh|en)(\.t\d+)?\.json$/.test(relName(h.url))).length;
  await resetHits();
  await p.click('#topicView .card[data-card="' + picks[0].id + '"] .card-link');
  await p.waitFor('!!document.getElementById("readingTitle")', WAIT, '收藏卡详情');
  const title = (await p.text('#readingTitle')).trim();
  const titleName = title.split('\n')[0].trim();   /* 标题节点含「中文名 + 英文名」两行，取首行比对 */
  const bodyLen = (await p.text('#readingBody')).length;
  const after = await getHits();
  const chunkAfter = after.filter(h => /\/data\/(?!changelog)[^/]+\.(zh|en)(\.t\d+)?\.json$/.test(relName(h.url))).map(h => relName(h.url));
  const errs = p.errors().length + p.exceptions().length;
  const ok = /收藏/.test(heading) && ids === picks.map(c => c.id).join(',') && chunkBefore === 0
    && titleName === picks[0].name && bodyLen > 100 && errs === 0; /* 2027-01-02：A3 落点块预取可能已提前拉过该块，不再强制要求点开时新增请求；正文渲染与零异常仍是硬判据 */
  add('A1', '收藏视图：列出已收藏词条＋点开详情（块按需拉取）', ok ? 'PASS' : 'FAIL',
    '收藏 ' + picks.length + ' 张（aria-pressed=' + pressed + '）；收藏视图标题「' + heading + '」，列出 ' + ids.split(',').length + ' 张＝' + ids
    + '；进收藏视图新增数据块 ' + chunkBefore + ' 个（' + hitNames(favHits) + '）；点开「' + title + '」正文 ' + bodyLen + ' 字，按需拉取 ' + chunkAfter.join(' , ')
    + '；errors ' + errs);
  raw.A1 = { heading, ids, favHits: favHits.map(h => relName(h.url)), chunkAfter, title, bodyLen, errs };
}

async function a2(browser) {
  const out = [];
  let ok = true;
  for (const atlas of ['mat', 'nev']) {
    const p = await browser.newPage('A2/' + atlas);
    await p.viewport(DESKTOP);
    await fresh(p, ONLINE_HOME, '#practice&atlas=' + atlas + '&lang=zh');
    await p.waitFor('!!document.getElementById("fCard")', WAIT, '闪卡');
    const h0 = await getHits();
    const term = (await p.text('#fTerm')).trim();
    const c0 = (await p.text('#fCount')).trim();
    await p.click('#fFlipBtn');
    const flipped = await p.evalRaw('document.getElementById("fCard").classList.contains("flip")');
    const ans = (await p.text('#fLine')).trim();
    const yesOn = await p.evalRaw('!document.getElementById("fYes").disabled');
    await p.click('#fYes');
    const c1 = (await p.text('#fCount')).trim();
    await p.click('#fFlipBtn');
    await p.click('#fNo');
    const c2 = (await p.text('#fCount')).trim();
    const errs = p.errors().length + p.exceptions().length;
    const good = !!term && flipped && ans.length > 0 && yesOn && /已会 1 /.test(c1) && /已会 1 /.test(c2) && errs === 0;
    if (!good) ok = false;
    out.push(atlas + '：题「' + term + '」/' + c0 + '→翻面答案 ' + ans.length + ' 字→会了 ' + c1 + '→没会 ' + c2
      + '；拉取 ' + hitNames(h0) + '；errors ' + errs + (good ? '' : '（异常）'));
    raw['A2_' + atlas] = { term, c0, c1, c2, ansLen: ans.length, hits: h0.map(h => relName(h.url)), errs };
  }
  add('A2', '自测（practice）：出题／翻面／进度', ok ? 'PASS' : 'FAIL', out.join(' ｜ '));
}

async function a3(browser) {
  const m = manifest('nev');
  const a = m.KB_TERMS[5], b = m.KB_TERMS[6];
  const p = await browser.newPage('A3');
  await p.viewport(DESKTOP);
  await fresh(p, ONLINE_HOME, '#compare=' + a.id + ',' + b.id + '&atlas=nev&lang=zh');
  await p.waitFor('!!document.querySelector(".cmp-grid .cmp-col")', WAIT, '对比视图');
  const cols = await p.evalJson('Array.prototype.map.call(document.querySelectorAll(".cmp-grid .cmp-col"),function(c){return {name:(c.querySelector("h4")||{}).innerText||"",def:((c.querySelector(".cmp-def p")||{}).innerText||"").length}})');
  const vs = (await p.text('.cmp-vs')).trim();
  const errs = p.errors().length + p.exceptions().length;
  const ok = cols.length === 2 && cols[0].name === a.name && cols[1].name === b.name && cols[0].def > 10 && cols[1].def > 10 && errs === 0;
  add('A3', '对比（compare）：两张卡并排出内容', ok ? 'PASS' : 'FAIL',
    cols.length + ' 栏：' + cols.map(c => '「' + c.name + '」定义 ' + c.def + ' 字').join(' / ') + '；VS 标记「' + vs + '」；errors ' + errs);
  raw.A3 = { cols, vs, errs };
}

async function a4(browser) {
  const m = manifest('mat');
  const t1 = m.KB_TERMS.filter(t => t.topic === 't1');
  const p = await browser.newPage('A4');
  await p.viewport(DESKTOP);
  await fresh(p, ONLINE_HOME, '#term=' + t1[0].id + '&atlas=mat&lang=zh');
  await p.waitFor('!!document.getElementById("readingTitle")', WAIT, 't1 首卡');
  const seq = [];
  let blank = 0, errMax = 0;
  await resetHits();
  for (let i = 1; i <= 5; i++) {
    await p.click('#termView .entry-nav .float-nav.right');
    await p.waitFor(exHas('#readingTitle', t1[i].name), WAIT, '下一条 ' + i);
    const t = (await p.text('#readingTitle')).trim();
    const bodyLen = (await p.text('#readingBody')).length;
    if (!t || bodyLen < 50) blank++;
    seq.push(t + '(' + bodyLen + '字)');
    errMax = Math.max(errMax, p.errors().length + p.exceptions().length);
  }
  const navHits = (await getHits()).filter(h => /\/data\/(?!changelog)[^/]+\.(zh|en)(\.t\d+)?\.json$/.test(relName(h.url))).map(h => relName(h.url));
  /* 主题边界：t1 末卡没有「下一条」；跨块路径走侧栏切主题 */
  await p.navigate(ONLINE_HOME + '?r=' + Date.now() + '#term=' + t1[t1.length - 1].id + '&atlas=mat&lang=zh');
  await p.waitFor('!!document.getElementById("readingTitle")', WAIT, 't1 末卡');
  const hasNext = await p.evalRaw('!!document.querySelector("#termView .entry-nav .float-nav.right")');
  await resetHits();
  await p.click('#sideNav [data-topic="t2"]');
  await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, '切 t2');
  const t2 = m.KB_TERMS.filter(t => t.topic === 't2');
  await p.click('#topicView .card[data-card="' + t2[0].id + '"] .card-link');
  await p.waitFor(exHas('#readingTitle', t2[0].name), WAIT, 't2 首卡');
  const cross = (await p.text('#readingTitle')).trim();
  const crossName = cross.split('\n')[0].trim();
  const crossHits = (await getHits()).filter(h => /\/data\/(?!changelog)[^/]+\.(zh|en)(\.t\d+)?\.json$/.test(relName(h.url))).map(h => relName(h.url));
  const errs = p.errors().length + p.exceptions().length;
  const ok = blank === 0 && errs === 0 && seq.length === 5 && !hasNext && crossName === t2[0].name;
  add('A4', '上一张／下一张：连续翻卡不白屏不报错；跨块路径实测', ok ? 'PASS' : 'FAIL',
    't1 连续 5 次「下一条」：' + seq.join(' → ') + '；白屏 ' + blank + ' 次；期间新增数据块 ' + navHits.length + ' 个（同主题＝同块，上下条不跨块）'
    + '；t1 末卡无「下一条」＝' + (!hasNext) + '；跨块改走侧栏切 t2 后开首卡「' + crossName + '」，拉取 ' + crossHits.join(' , ') + '；errors ' + errs);
  raw.A4 = { seq, blank, navHits, hasNext, cross, crossHits, errs };
}

async function a5(browser) {
  const m = manifest('mat');
  const t2 = m.KB_TERMS.filter(t => t.topic === 't2');
  const t3 = m.KB_TERMS.filter(t => t.topic === 't3');
  const p = await browser.newPage('A5');
  await p.viewport(DESKTOP);
  await fresh(p, ONLINE_HOME, '#topic=t2&atlas=mat&lang=zh');
  await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 't2 列表');
  const marker = t2[0].name;
  /* ① 拦截 t3 块 → 失败提示、不崩、已载入内容仍在 */
  await p.block(['*mat.zh.t3.json*']);
  await resetHits();
  await p.click('#sideNav [data-topic="t3"]');
  const hinted = await p.waitSoft('!!document.getElementById("kbSplitHint") && /载入失败/.test(document.getElementById("kbSplitHint").textContent)', 15000);
  const hint = (await p.text('#kbSplitHint')).trim();
  const stillT2 = await p.evalRaw(exHas('#topicView', marker));
  const excAfterFail = p.exceptions().length;
  const failHits = (await getHits()).map(h => relName(h.url));
  /* ② 解除拦截后点提示重试：记录是否真的重新发请求、是否成功 */
  await p.block([]);
  await resetHits();
  await p.click('#kbSplitHint');
  const retried = await p.waitSoft(exHas('#topicView', t3[0].name), WAIT);
  const hintAfter = await p.evalRaw('(function(){var h=document.getElementById("kbSplitHint");return h?h.textContent.trim():""})()');
  const hintGone = hintAfter === '';
  const retryHits = (await getHits()).map(h => relName(h.url));
  /* ③ 断网：已载入的块仍可读（用当前视图里真实存在的那张卡） */
  const curCard = await p.evalRaw('(function(){var c=document.querySelector("#topicView .card[data-card]");return c?c.getAttribute("data-card"):""})()');
  const curName = (m.KB_TERMS.find(t => t.id === curCard) || {}).name || '';
  await p.throttle(0, true);
  await p.click('#topicView .card[data-card="' + curCard + '"] .card-link');
  const offlineRead = await p.waitSoft(exHas('#readingTitle', curName), 15000);
  const offlineBody = (await p.text('#readingBody')).length;
  /* ④ 断网下切到未载入的 t5：提示失败、已载入内容不白屏 */
  await p.click('#sideNav [data-topic="t5"]');
  const offlineHint = await p.waitSoft('!!document.getElementById("kbSplitHint") && /载入失败/.test(document.getElementById("kbSplitHint").textContent)', 15000);
  const stillReadable = await p.evalRaw(exHas('#readingTitle', curName));
  const excEnd = p.exceptions().length;
  await p.throttle(0, false);
  const errs = p.errors().length;
  /* ⑤ 清单加载失败同样可重试（T25 返工补测：此前 kbMfJobs 只在成功分支清缓存，重试复用已拒绝的 Promise） */
  const pm = await browser.newPage('A5/mf');
  await pm.viewport(DESKTOP);
  await pm.block(['*mat.manifest.json*']);
  await fresh(pm, ONLINE_HOME, '#topic=t2&atlas=mat&lang=zh');
  const mfHinted = await pm.waitSoft('!!document.getElementById("kbSplitHint") && /载入失败/.test(document.getElementById("kbSplitHint").textContent)', 15000);
  const mfHint = mfHinted ? (await pm.text('#kbSplitHint')).trim() : '';
  let mfRetried = false, mfHits = [], mfExc = 0;
  if (mfHinted) {
    await pm.block([]);
    await resetHits();
    await pm.click('#kbSplitHint');
    mfRetried = await pm.waitSoft(exHas('#topicView', t2[0].name), WAIT);
    mfHits = (await getHits()).map(h => relName(h.url));
  }
  mfExc = pm.exceptions().length;
  const ok = hinted && /点此重试/.test(hint) && stillT2 && excAfterFail === 0 && retried && hintGone
    && offlineRead && offlineBody > 100 && offlineHint && stillReadable && excEnd === 0
    && mfHinted && /点此重试/.test(mfHint) && mfRetried && mfHits.some(u => /mat\.manifest\.json$/.test(u)) && mfExc === 0;
  add('A5', '载入失败与断网降级：提示可重试、不崩、已载入内容仍可读', ok ? 'PASS' : 'FAIL',
    '① 拦截 mat.zh.t3.json → 提示「' + hint + '」（请求 ' + failHits.join(' , ') + '）；已载入 t2 仍在＝' + stillT2 + '；未捕获异常 ' + excAfterFail
    + '；② 解除拦截后点提示重试：成功＝' + retried + '，重试期间新请求 ' + retryHits.length + ' 个（' + (retryHits.join(' , ') || '无') + '）'
    + (hintGone ? '，提示已消失' : '，提示仍在：「' + hintAfter + '」')
    + '；③ 断网下开已载入卡「' + curName + '」正文 ' + offlineBody + ' 字＝' + offlineRead
    + '；④ 断网切未载入 t5 → 失败提示＝' + offlineHint + '、原详情仍可读＝' + stillReadable + '；未捕获异常 ' + excEnd
    + '；⑤ 拦截 mat.manifest.json → 提示「' + mfHint + '」；解除后点重试：成功＝' + mfRetried + '，期间新请求 ' + mfHits.length + ' 个（' + (mfHits.join(' , ') || '无') + '）；未捕获异常 ' + mfExc
    + '；console.error ' + errs + ' 条（引擎对失败主动 console.error，属预期）');
  raw.A5 = { hint, stillT2, failHits, retried, retryHits, hintAfter, hintGone, curCard, curName, offlineRead, offlineBody, offlineHint, stillReadable, excEnd, errs, mfHint, mfRetried, mfHits, mfExc };
}

async function a6(browser) {
  const m = manifest('nev');
  const card = m.KB_TERMS[3];
  const enName = (m.KB_TERMS_EN.find(t => t.id === card.id) || {}).name || '';
  const probe = `(function(){
    var log = window.__langLog = [], last = '';
    function snap(tag){
      var de = document.documentElement, rt = document.getElementById('readingTitle');
      var cur = JSON.stringify({lang: de ? de.getAttribute('lang') : null, title: rt ? (rt.textContent || '').slice(0, 40) : null});
      if (cur === last) return;
      last = cur;
      log.push({t: Math.round(performance.now()), tag: tag, lang: de ? de.getAttribute('lang') : null, title: rt ? (rt.textContent || '').slice(0, 40) : null});
    }
    snap('docstart');
    var iv = setInterval(function(){ snap('poll'); if (log.length > 300) clearInterval(iv); }, 5);
    document.addEventListener('DOMContentLoaded', function(){ snap('DCL'); });
    window.addEventListener('load', function(){ snap('load'); setTimeout(function(){ snap('load+1500'); clearInterval(iv); }, 1500); });
  })();`;
  const p = await browser.newPage('A6');
  await p.viewport(DESKTOP);
  await p.navigate(BASE + '/__blank');
  await p.evalRaw('(function(){try{localStorage.clear()}catch(e){};return 1})()');
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: probe });
  await resetHits();
  await p.navigate(ONLINE_HOME + '?r=' + Date.now() + '#term=' + card.id + '&atlas=nev&lang=en');
  await p.waitFor('!!document.getElementById("readingTitle")', WAIT, '英文详情');
  await sleep(1800);
  const log = await p.evalJson('window.__langLog');
  const h = await getHits();
  const title = (await p.text('#readingTitle')).trim();
  const htmlLang = await p.evalRaw('document.documentElement.lang');
  const errs = p.errors().length + p.exceptions().length;
  const firstContent = log.find(e => e.title && e.title.trim());
  const shellZh = log.filter(e => e.lang === 'zh-CN');
  const zhTitle = log.filter(e => e.title && /[\u4e00-\u9fa5]/.test(e.title) && e.lang !== 'en');
  const zhChunk = h.filter(x => /\.zh\./.test(relName(x.url))).map(x => relName(x.url));
  const enChunk = h.filter(x => /\.en(\.t\d+)?\.json$/.test(relName(x.url))).map(x => relName(x.url));
  const ok = !!firstContent && firstContent.lang === 'en' && firstContent.title.trim() === enName
    && title === enName && htmlLang === 'en' && zhTitle.length === 0 && errs === 0
    && enChunk.length === 1 && zhChunk.length === 0;
  add('A6', '英文深链冷开：一次冷开出英文，不先出中文再跳；只请求 1 个英文块、不请求 zh 块', ok ? 'PASS' : 'FAIL',
    '深链 #term=' + card.id + '&lang=en → 标题「' + title + '」（期望英文名「' + enName + '」）；首次出现正文标题时 html[lang]=' + (firstContent ? firstContent.lang : '无')
    + '、t=' + (firstContent ? firstContent.t : '-') + 'ms；全程出现中文标题的快照 ' + zhTitle.length + ' 条；静态壳阶段 html[lang]=zh-CN 共 ' + shellZh.length + ' 个快照（'
    + (shellZh.length ? 't=' + shellZh[0].t + '→' + shellZh[shellZh.length - 1].t + 'ms' : '无') + '，此时正文未渲染）；请求 ' + hitNames(h)
    + '（英文数据块 ' + enChunk.length + ' 个：' + (enChunk.join(' , ') || '无') + '；中文块 ' + zhChunk.length + ' 个）；errors ' + errs);
  raw.A6 = { log, title, enName, htmlLang, hits: h.map(x => relName(x.url)), enChunk, zhChunk, bytes: sumBytes(h), errs };
}

/* 方案A（2026-12-15）：五部全部主题入口的英文首屏（实际 HTTP 传输：壳＋清单＋英文块）
   逐入口验 ≤5,767,168 B，且英文态只请求 1 个英文数据块、0 个 zh 块、无多余数据请求。 */
async function a8(browser) {
  const ATLASES = ['nev', 'elec', 'motor', 'mat', 'craft'];
  const LIMIT = 5767168;
  const rows = [];
  let bad = 0;
  const p = await browser.newPage('A8');
  await p.viewport(DESKTOP);
  for (const id of ATLASES) {
    const m = manifest(id);
    const seen = {}, topics = [];
    for (const t of m.KB_TERMS) { if (!seen[t.topic]) { seen[t.topic] = 1; topics.push(t.topic); } }
    for (const topic of topics) {
      await fresh(p, ONLINE_HOME, '#topic=' + topic + '&atlas=' + id + '&lang=en');
      const readySel = topic === 't0' ? '#topicView .ov-hero h1' : '#topicView .card';
      await p.waitFor('document.documentElement.lang === "en" && !!document.querySelector("' + readySel + '")', WAIT, '英文主题入口 ' + id + '.' + topic);
      const h = await getHits();
      const names = h.map(x => relName(x.url));
      const enChunks = names.filter(n => /^data\/[^/]+\.en(?:\.t\d+)?\.json$/.test(n));
      const zhChunks = names.filter(n => /^data\/[^/]+\.zh(?:\.t\d+)?\.json$/.test(n));
      const allowed = names.every(n => n === '/' || n === 'data/' + id + '.manifest.json' || enChunks.indexOf(n) >= 0);
      const bytes = sumBytes(h);
      const errs = p.errors().length + p.exceptions().length;
      const pass = bytes <= LIMIT && enChunks.length === 1 && zhChunks.length === 0 && allowed && errs === 0;
      if (!pass) bad++;
      rows.push({ atlas: id, topic, bytes, enChunks, zhChunks, hits: names, errs, pass });
    }
  }
  const worst = rows.reduce((a, b) => b.bytes > a.bytes ? b : a, rows[0]);
  add('A8', '英文全部主题入口：首屏 ≤5.5 MB 且只请求 1 个英文数据块（不请求 zh 块）', bad === 0 ? 'PASS' : 'FAIL',
    '入口 ' + rows.length + ' 个，失败 ' + bad + '；最重 ' + worst.atlas + '.' + worst.topic + ' = ' + worst.bytes + ' B（上限 ' + LIMIT + ' B）；逐入口：'
    + rows.map(r => r.atlas + '.' + r.topic + '=' + r.bytes + (r.pass ? '' : '(FAIL)')).join('、'));
  raw.A8 = { limit: LIMIT, worst, bad, rows };
}

async function a7(browser) {
  const p = await browser.newPage('A7');
  await p.viewport(DESKTOP);
  await fresh(p, ONLINE_HOME, '#topic=t1&atlas=nev&lang=zh&debug');
  await p.waitFor('!!document.getElementById("debugReport") && !document.getElementById("debugReport").hidden', WAIT, '自检报告');
  const report = (await p.text('#debugReport')).replace(/\s+/g, ' ').trim();
  const items = await p.count('.debug-item');
  const errItems = await p.evalRaw('document.querySelectorAll(".debug-item .lv.err").length');
  const warnItems = await p.evalRaw('document.querySelectorAll(".debug-item .lv.warn").length');
  const h = await getHits();
  const errs = p.errors().length + p.exceptions().length;
  const clMissing = report.indexOf('CHANGELOG 未定义') >= 0;
  const ok = report.length > 0 && errs === 0 && !clMissing;
  add('A7', '线上版 #debug 能跑通、0 console 错误且无 CHANGELOG 未定义误报', ok ? 'PASS' : 'FAIL',
    '报告「' + report + '」；明细 ' + items + ' 条（错误 ' + errItems + '／警告 ' + warnItems + '）；CHANGELOG 未定义＝' + (clMissing ? '有' : '无') + '；拉取 ' + hitNames(h) + '；errors ' + errs);
  raw.A7 = { report, items, errItems, warnItems, hits: h.map(x => relName(x.url)), errs };
}

/* A9（v1.12.0 批次3 · 2026-12-28）：线上拆包版的两件事——
   ① 未读红点读的是构建期注入的 __changelog.latest：词条页全程不请求 data/changelog.zh.json；
   ② 小节锚点复制在拆包版可用：sec= 不参与备块判定，深链冷开后滚到该小节、地址栏保留 sec=。 */
async function a9(browser) {
  const m = manifest('nev');
  const log = decodeManifestBuf(fs.readFileSync(path.join(ONLINE, 'data', 'changelog.zh.json')));
  const latest = log.map(c => String((c || {}).date || '')).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().pop() || '';
  const topic = [...new Set(m.KB_TERMS.filter(t => t.cat && t.topic && t.topic !== 't0').map(t => t.topic))][0] || 't1';
  const p = await browser.newPage('A9');
  await p.viewport(DESKTOP);
  const DOT = "#navLinks a[data-nav='changelog'] .cl-unread";
  const BTN = '#topicView .cat-section .sec-copy';
  const STUB = '(function(){window.__copied="";'
    + 'var cap=function(t){window.__copied=String(t);return Promise.resolve();};'
    + 'try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText=cap;}'
    + 'else{Object.defineProperty(navigator,"clipboard",{value:{writeText:cap},configurable:true});}}catch(e){}'
    + 'try{document.execCommand=function(cmd){if(cmd==="copy"){var ta=document.querySelector("textarea[readonly]");'
    + 'if(ta)window.__copied=ta.value;return true;}return false;};}catch(e){}'
    + 'return 1;})()';
  const ls = (k) => '(function(){try{return localStorage.getItem(' + q(k) + ')||""}catch(e){return ""}})()';
  const detail = [];
  const fails = [];
  const need = (ok, name, info) => { if (!ok) fails.push(name); detail.push(name + '＝' + (ok ? 'PASS' : 'FAIL') + (info ? '（' + info + '）' : '')); };

  /* ① 首访：不显示红点，并把基线写成最新条目日期；全程不拉日志文件 */
  await fresh(p, ONLINE_HOME, '#topic=' + topic + '&atlas=nev&lang=zh');
  await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, '主题列表');
  const baseDate = await p.evalRaw(ls('kbtpl_cl_read_v1'));
  const firstDot = await p.evalRaw('!!document.querySelector(' + q(DOT) + ')');
  const pulled1 = (await getHits()).filter(x => /changelog/.test(relName(x.url))).length;
  need(!firstDot, '首访无红点');
  need(baseDate === latest, '首访基线＝最新条目日期', baseDate + ' / 期望 ' + latest);
  need(pulled1 === 0, '首访不拉日志文件', '请求日志 ' + pulled1 + ' 次');

  /* 有新条目：把已读日期改旧 → 红点出现（aria-label + 提示文字 + 尺寸），仍不拉日志文件 */
  await p.evalRaw('(function(){try{localStorage.setItem("kbtpl_cl_read_v1","2000-01-01")}catch(e){};return 1})()');
  await resetHits();
  await p.navigate(ONLINE_HOME + '?r=' + Date.now() + '#topic=' + topic + '&atlas=nev&lang=zh');
  await p.waitFor('!!document.querySelector(' + q(DOT) + ')', WAIT, '未读红点');
  const dot = await p.evalJson('(function(){var d=document.querySelector(' + q(DOT) + ');if(!d)return null;var r=d.getBoundingClientRect();'
    + 'return {aria:d.getAttribute("aria-label"),tip:d.getAttribute("title")||d.getAttribute("data-tip"),'
    + 'w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};})()');
  const pulled2 = (await getHits()).filter(x => /changelog/.test(relName(x.url))).length;
  need(!!dot, '未读红点出现');
  need(dot && dot.aria === '有未读更新', '红点 aria-label', dot ? dot.aria : '无');
  need(dot && dot.tip === '有未读更新', '红点提示文字', dot ? dot.tip : '无');
  need(dot && dot.w >= 6 && dot.w <= 8 && dot.h >= 6 && dot.h <= 8, '红点 6–8px', dot ? dot.w + '×' + dot.h : '无');
  need(pulled2 === 0, '未读判定不拉日志文件', '请求日志 ' + pulled2 + ' 次');

  /* 打开 #changelog：红点消失、已读日期更新为最新 */
  await p.navigate(ONLINE_HOME + '?r=' + Date.now() + '#changelog&lang=zh');
  await p.waitFor('!document.querySelector(' + q(DOT) + ')', WAIT, '红点消失');
  const afterRead = await p.evalRaw(ls('kbtpl_cl_read_v1'));
  need(afterRead === latest, '打开更新日志后已读＝最新', afterRead);

  /* ② 小节锚点复制（拆包版）：按钮在、点它不跳页、复制出的地址带路由 + sec= */
  await fresh(p, ONLINE_HOME, '#topic=' + topic + '&atlas=nev&lang=zh');
  await p.waitFor('!!document.querySelector(' + q(BTN) + ')', WAIT, '复制按钮');
  const secId = await p.evalRaw('document.querySelector(' + q(BTN) + ').getAttribute("data-seccopy")');
  const btnAria = await p.evalRaw('document.querySelector(' + q(BTN) + ').getAttribute("aria-label")');
  await p.evalRaw(STUB);
  const hashBefore = await p.evalRaw('location.hash');
  await p.click(BTN);
  const got = await p.waitSoft('window.__copied.length>0', 4000);
  const copied = await p.evalRaw('window.__copied');
  const hashAfter = await p.evalRaw('location.hash');
  need(btnAria === '复制链接', '按钮 aria-label', btnAria);
  need(got && /[#&]topic=/.test(copied) && /[#&]atlas=nev/.test(copied) && /[#&]lang=zh/.test(copied)
    && /[#&]sec=/.test(copied), '复制出的地址带路由与 sec=', copied || '（没捕获到）');
  need(hashAfter === hashBefore, '点按钮不跳页', hashAfter);

  /* 深链冷开（新开一页）：仍按主题备块、滚到该小节、地址栏保留 sec= */
  const LAND = '(function(){var s=document.getElementById(' + q(secId) + ');if(!s)return false;'
    + 'var r=s.getBoundingClientRect(),nav=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"))||60;'
    + 'return r.top>=nav-1 && r.top<=nav+60;})()';
  const geo = '(function(){var s=document.getElementById(' + q(secId) + ');var r=s?s.getBoundingClientRect():null;'
    + 'return "top=" + (r?Math.round(r.top):"无") + " scrollY=" + Math.round(window.scrollY);})()';
  const p2 = await browser.newPage('A9');
  await p2.viewport(DESKTOP);
  await resetHits();
  await p2.navigate(copied);
  await p2.waitFor('!!document.getElementById(' + q(secId) + ')', WAIT, '目标分节（冷开）');
  const landed = await p2.waitSoft(LAND, 8000);
  const hashNow = await p2.evalRaw('location.hash');
  const names = (await getHits()).map(x => relName(x.url));
  const zhChunks = names.filter(n => /^data\/nev\.zh/.test(n));
  const errs = p2.errors().length + p2.exceptions().length;
  need(landed, '深链冷开滚到该小节且不被钉顶导航遮挡', await p2.evalRaw(geo));
  need(/[#&]sec=/.test(hashNow) && /[#&]topic=/.test(hashNow) && /[#&]atlas=nev/.test(hashNow), '冷开后地址栏保留路由与 sec=', hashNow);
  need(zhChunks.length > 0, '冷开仍按主题备块（sec= 不干扰）', zhChunks.join(' , ') || '无 zh 块');
  need(errs === 0, '控制台 0 错误', 'errors ' + errs);

  /* 同文档粘贴（只改 hash，不重载）：同样要落到该小节 */
  await p.navigate(copied);
  await p.waitFor('!!document.getElementById(' + q(secId) + ')', WAIT, '目标分节（同文档）');
  const landed2 = await p.waitSoft(LAND, 8000);
  need(landed2, '同文档改 hash 也滚到该小节', await p.evalRaw(geo));

  add('A9', '拆包版：未读红点读注入日期（不拉日志）＋小节锚点复制 round-trip', fails.length === 0 ? 'PASS' : 'FAIL',
    '主题 ' + topic + '／小节 ' + secId + '；' + detail.join('；'));
  raw.A9 = { topic, secId, latest, baseDate, afterRead, dot, copied, hashNow, names, zhChunks, errs, landed, landed2, fails };
}

/* ---------- B 组 · 真实使用条件 ---------- */
const EX_TOUCH = `(function(){
  var CAND = 'a[href],button,input,select,textarea,[role="button"],[role="link"],[role="option"],[role="menuitemradio"],[tabindex="0"],[data-card]';
  var PRIMARY = 'a[href],button,input,select,textarea,[role="button"],[role="link"],[role="option"],[role="menuitemradio"';
  function isHit(el){
    var r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return false;
    if (r.bottom <= 0) return false;   /* 整块在文档顶端之上（translateY(-200%) 的跳转链接）——滚动到顶也够不着 */
    var p = el;
    while (p && p !== document.documentElement){
      var cs = getComputedStyle(p);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      p = p.parentElement;
    }
    return true;
  }
  function lab(el){ return el.id ? '#'+el.id : (typeof el.className === 'string' && el.className.trim() ? '.'+el.className.trim().split(/\\s+/)[0] : el.tagName.toLowerCase()); }
  var seen = {}, ctrl = {n:0, bad:[]}, inline = {n:0, bad:[]};
  var all = document.querySelectorAll(CAND);
  for (var i = 0; i < all.length; i++){
    var e = all[i];
    if (!isHit(e)) continue;
    /* 有效命中区：整卡可点时（卡标题链接 / 卡本身）按整卡算；其余取最近的控件祖先 */
    var card = e.closest ? e.closest('[data-card]') : null;
    var t = (card && (e === card || (e.matches && e.matches('.card-link')))) ? card : null;
    if (!t){
      t = e;
      while (t && t !== document.body){
        if (t.matches(PRIMARY)) break;
        t = t.parentElement;
      }
      if (!t || t === document.body) t = e;
    }
    var key = t.__k || (t.__k = 'k' + i);
    if (seen[key]) continue;
    seen[key] = 1;
    var r = t.getBoundingClientRect();
    /* 测量精度取 0.001px：rect 是 float32，卡片入场动画的小数位移（translateY）会让 44px 的盒子读成 43.99997，
       阈值仍是 <44 判失败，真实缺 0.001px 以上的目标照样判 FAIL（T25 实测抓到的那一条即此情形）。 */
    var side = Math.round(Math.min(r.width, r.height) * 1000) / 1000;
    var cs2 = getComputedStyle(t);
    var bucket = (cs2.display === 'inline' && t.tagName !== 'BUTTON') ? inline : ctrl;
    bucket.n++;
    if (side < 44) bucket.bad.push({sel: lab(t), w: Math.round(r.width * 100) / 100, h: Math.round(r.height * 100) / 100, txt: (t.textContent||'').replace(/\\s+/g,' ').trim().slice(0,18)});
  }
  return {coarse: matchMedia('(any-pointer: coarse)').matches, ctrl: ctrl, inline: inline};
})()`;
const EX_CARDS = `(function(){
  var cw = document.documentElement.clientWidth, bad = [], n = 0;
  var els = document.querySelectorAll('.card, .card-grid, .cat-section, .topic-heading, .nav, .detail-body, .dh-head, .cmp-col');
  for (var i = 0; i < els.length; i++){
    var e = els[i], r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    n++;
    if (r.right > cw + 1 || r.left < -1) bad.push({sel: e.id ? '#'+e.id : (typeof e.className === 'string' && e.className.trim() ? '.'+e.className.trim().split(/\\s+/)[0] : e.tagName.toLowerCase()), right: Math.round(r.right), left: Math.round(r.left), cw: cw});
  }
  return {n: n, bad: bad};
})()`;
const EX_FONT = `(function(){
  function fs(sel){ var e = document.querySelector(sel); return e ? Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10 : 0; }
  var body = document.querySelector('#readingBody');
  return {title: fs('#readingTitle'), body: fs('#readingBody p') || fs('#readingBody li') || fs('#readingBody'),
    bodyScroll: body ? body.scrollWidth : 0, bodyClient: body ? body.clientWidth : 0};
})()`;

async function b8(browser) {
  const m = manifest('mat');
  const t2 = m.KB_TERMS.filter(t => t.topic === 't2');
  const t3 = m.KB_TERMS.filter(t => t.topic === 't3');
  const rows = [];
  let ok = true;
  for (const w of [320, 390, 414]) {
    const vm = { width: w, height: 800, deviceScaleFactor: 2, mobile: true, screenWidth: w, screenHeight: 800 };
    const p = await browser.newPage('B8/' + w);
    await p.viewport(vm); await p.touch(true);
    const rec = { w, views: {} };
    /* ① 首页 */
    await fresh(p, ONLINE_HOME, '');
    await p.waitFor('!!document.querySelector(".home-card")', WAIT, '首页');
    const boxHome = await p.evalJson(exBox);
    const touchHome = await p.evalJson(EX_TOUCH);
    rec.views.home = { overflow: boxHome.scroll - boxHome.client, touch: touchHome };
    /* ② 列表 */
    await p.navigate(ONLINE_HOME + '?r=' + Date.now() + '#topic=t2&atlas=mat&lang=zh');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, '列表');
    const boxList = await p.evalJson(exBox);
    const cards = await p.evalJson(EX_CARDS);
    const touchList = await p.evalJson(EX_TOUCH);
    rec.views.list = { overflow: boxList.scroll - boxList.client, cards, touch: touchList };
    /* ③ 详情 */
    await p.click('#topicView .card[data-card="' + t2[0].id + '"] .card-link');
    await p.waitFor(exHas('#readingTitle', t2[0].name), WAIT, '详情');
    const boxTerm = await p.evalJson(exBox);
    const font = await p.evalJson(EX_FONT);
    const touchTerm = await p.evalJson(EX_TOUCH);
    rec.views.term = { overflow: boxTerm.scroll - boxTerm.client, font, touch: touchTerm };
    /* ④ 搜索 */
    await p.click('#termView .back-btn');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, '回列表');
    await p.evalRaw('(function(){var i=document.getElementById("searchInput");i.value="电池";i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()');
    const gotMeta = await p.waitSoft('!!document.querySelector(".search-meta")', 8000);
    const meta = gotMeta ? (await p.text('.search-meta')).replace(/\s+/g, ' ').trim() : '';
    const boxSearch = await p.evalJson(exBox);
    const touchSearch = await p.evalJson(EX_TOUCH);
    rec.views.search = { meta, overflow: boxSearch.scroll - boxSearch.client, touch: touchSearch };
    /* ⑤ 主题切换入口（抽屉已废止 → 实测 .topic-dd） */
    await p.evalRaw('(function(){var i=document.getElementById("searchInput");i.value="";i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, '清搜索');
    const drawerDisplay = await p.evalRaw('getComputedStyle(document.getElementById("drawerBtn")).display');
    const ddVisible = await p.evalRaw('(function(){var d=document.querySelector(".topic-dd .dd-btn");if(!d)return false;var r=d.getBoundingClientRect();return r.width>0&&r.height>0})()');
    let ddOk = false, ddHits = '';
    if (ddVisible) {
      await p.click('.topic-dd .dd-btn');
      await p.waitFor('!!document.querySelector(".topic-dd .dd-list [data-ddpick=\\"t3\\"]")', 8000, '主题下拉');
      const ddBox = await p.evalJson(exBox);
      await p.click('.topic-dd .dd-list [data-ddpick="t3"]');
      ddOk = await p.waitSoft(exHas('#topicView', t3[0].name), WAIT);
      ddHits = '下拉面板横向溢出 ' + (ddBox.scroll - ddBox.client) + 'px';
    }
    rec.views.topicSwitch = { drawerDisplay, ddVisible, ddOk, ddHits };
    const errs = p.errors().length + p.exceptions().length;
    rec.errs = errs;
    /* 汇总该宽度 */
    const overflows = [boxHome, boxList, boxTerm, boxSearch].map(b => b.scroll - b.client);
    const cardBad = cards.bad.length;
    const ctrlBad = touchHome.ctrl.bad.length + touchList.ctrl.bad.length + touchTerm.ctrl.bad.length + touchSearch.ctrl.bad.length;
    const inlineBad = touchHome.inline.bad.length + touchList.inline.bad.length + touchTerm.inline.bad.length + touchSearch.inline.bad.length;
    const offenders = {};
    for (const [vn, t] of [['首页', touchHome], ['列表', touchList], ['详情', touchTerm], ['搜索', touchSearch]]) {
      for (const b of t.ctrl.bad) {
        const k = b.sel + ' ' + b.w + '×' + b.h;
        offenders[k] = offenders[k] || { n: 0, views: [], txt: b.txt };
        offenders[k].n++;
        if (!offenders[k].views.includes(vn)) offenders[k].views.push(vn);
      }
    }
    const offList = Object.entries(offenders).map(([k, v]) => k + ' ×' + v.n + '（' + v.views.join('/') + (v.txt ? '「' + v.txt + '」' : '') + '）').join('；');
    const good = overflows.every(o => o <= 0) && cardBad === 0 && ctrlBad === 0 && font.title >= 20 && font.body >= 14
      && font.bodyScroll <= font.bodyClient + 1 && gotMeta && /条结果/.test(meta) && !/ 0 条/.test(meta) && ddOk && errs === 0;
    if (!good) ok = false;
    rows.push(w + 'px：横向溢出 ' + overflows.join('/') + 'px；越界元素 ' + cardBad + '/' + cards.n + '；触控控件 <44px ' + ctrlBad + ' 个'
      + (ctrlBad ? '——' + offList : '') + '；行内链接 <44px ' + inlineBad + ' 个（WCAG 2.5.8 行内例外，单列）；'
      + 'any-pointer:coarse=' + touchHome.coarse + '；详情标题 ' + font.title + 'px／正文 ' + font.body + 'px；搜索「' + meta + '」；'
      + '抽屉按钮 display=' + drawerDisplay + '、主题下拉可用=' + ddOk + '（' + ddHits + '）；errors ' + errs);
    raw['B8_' + w] = rec;
  }
  add('B8', '手机档 320/390/414（mobile:true）：溢出／卡片／触控 44px／详情可读／搜索／主题切换', ok ? 'PASS' : 'FAIL', rows.join(' ｜ '));
}

/* ---------- B12 · T40 发现视图（桌面：组合筛选／URL 往返／清除／空态／互链／同义词；手机档：触控 44px 与溢出） ---------- */
const EX_FD_STATE = `(function(){
  var meta = document.querySelector('#topicView .fd-meta'), txt = meta ? (meta.innerText || '') : '';
  var m = txt.match(/(\\d+)\\s*张卡片/);
  var side = document.getElementById('sideNav');
  return {
    hash: location.hash,
    isFind: document.body.classList.contains('is-find'),
    sideNav: side ? getComputedStyle(side).display : 'none',
    rows: document.querySelectorAll('#topicView .fd-row').length,
    total: m ? parseInt(m[1], 10) : -1,
    meta: txt.replace(/\\s+/g, ' ').trim(),
    empty: !!document.querySelector('#topicView .fd-empty'),
    orphan: document.querySelectorAll('#topicView .fd-orphan .fd-chip[aria-pressed="true"]').length,
    presets: document.querySelectorAll('#topicView .fd-preset').length,
    chips: document.querySelectorAll('#topicView .fd-chip').length,
    pressed: Array.prototype.map.call(document.querySelectorAll('#topicView .fd-chip[aria-pressed="true"]'), function(c){ return c.getAttribute('data-fd-dim') + '=' + c.getAttribute('data-fd-val'); }),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
  };
})()`;
const EX_FD_TOUCH = `(function(){
  var SEL = '.fd-entry,.fd-chip,.fd-clear,.fd-more,.fd-btn,.fd-preset,.fd-row,.fd-summary,.fd-req';
  var all = document.querySelectorAll(SEL), bad = [], n = 0, i, e, r;
  for (i = 0; i < all.length; i++){
    e = all[i]; r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    n++;
    if (Math.min(r.width, r.height) < 44) bad.push({ sel: String(e.className).split(/\\s+/)[0], w: Math.round(r.width), h: Math.round(r.height), txt: (e.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 14) });
  }
  return { n: n, bad: bad, coarse: matchMedia('(any-pointer: coarse)').matches };
})()`;
const EX_REL = `(function(){
  return {
    blocks: Array.prototype.map.call(document.querySelectorAll('#termView .rel-sec .rel-h'), function(h){ return (h.textContent || '').trim(); }),
    chips: document.querySelectorAll('#termView .rel-sec .next-chip').length,
    links: document.querySelectorAll('#termView .rel-sec a.next-chip[href]').length,
    termChips: document.querySelectorAll('#termView .rel-sec .next-chip[data-term]').length
  };
})()`;
const EX_SEARCH_HITS = `(function(){
  var meta = document.querySelector('.search-meta');
  return { meta: meta ? (meta.innerText || '').replace(/\\s+/g, ' ').trim() : '',
    n: document.querySelectorAll('#topicView .card[data-card]').length,
    ht250: !!document.querySelector('#topicView [data-card="ht250"]') };
})()`;
const exTypeSearch = (kw) => '(function(){var i=document.getElementById("searchInput");i.value=' + q(kw) + ';i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()';
/* 搜索结果分批渲染：只等 .search-meta 出现会读到还没渲染完的列表。判据＝meta 已是当前查询且卡片数等于 meta 报的条数。 */
const EX_SEARCH_READY = (kw) => '(function(){var m=document.querySelector(".search-meta");if(!m)return false;var t=m.innerText||"";'
  + 'if(t.indexOf(' + q(kw) + ')<0)return false;'
  + 'var g=t.match(/(\\d+)\\s*条结果/);if(!g)return false;var n=parseInt(g[1],10);'
  + 'return n>0 && document.querySelectorAll("#topicView .card[data-card]").length===n;})()';

async function b12(browser) {
  const fails = [];
  const need = (ok, label, detail) => { if (!ok) fails.push(label + '（' + (detail || '') + '）'); return ok; };
  const p = await browser.newPage('B12');
  await p.viewport(DESKTOP);
  const detail = [];
  /* ① 冷开：合集级（mat + craft 轻清单），不拉数据块 */
  await fresh(p, ONLINE_HOME, '#find&lang=zh');
  await p.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT, '发现视图');
  const base = await p.evalJson(EX_FD_STATE);
  const dataHits = (await getHits()).map(h => relName(h.url)).filter(n => /^data\//.test(n));
  need(base.isFind, 'body.is-find', base.hash);
  need(base.sideNav === 'none', '发现视图隐藏侧栏', base.sideNav);
  need(base.total > 0 && base.rows > 0 && base.rows <= base.total, '结果计数与列表一致', base.meta);
  need(base.chips > 0 && base.pressed.length === 0, '初始无已选条件', 'chips ' + base.chips);
  need(base.overflow <= 0, '桌面无横向溢出', 'overflow ' + base.overflow);
  need(dataHits.some(n => /^data\/mat\.manifest\.json$/.test(n)) && dataHits.some(n => /^data\/craft\.manifest\.json$/.test(n)),
    '只拉 mat + craft 两份清单', dataHits.join(' , ') || '无 data 请求');
  need(dataHits.every(n => /manifest\.json$/.test(n)), '发现视图不拉数据块', dataHits.filter(n => !/manifest\.json$/.test(n)).join(' , '));
  detail.push('全量 ' + base.meta + '；data 请求 ' + (dataHits.join(' , ') || '无'));
  /* ② 组合筛选：材料 + 工艺（工艺取当前计数 > 0 的第一个，保证交集非空） */
  const matVal = await p.evalRaw('(function(){var c=document.querySelector(\'#topicView .fd-chip[data-fd-dim="mat"]\');return c?c.getAttribute("data-fd-val"):""})()');
  await p.click('#topicView .fd-chip[data-fd-dim="mat"][data-fd-val="' + matVal + '"]');
  await p.waitFor('!!document.querySelector(\'#topicView .fd-chip[data-fd-dim="mat"][data-fd-val="' + matVal + '"][aria-pressed="true"]\')', 8000, '选中材料');
  const afterMat = await p.evalJson(EX_FD_STATE);
  need(afterMat.total < base.total && afterMat.total > 0, '选材料后计数收窄', afterMat.meta);
  need(/[#&]mat=/.test(afterMat.hash), 'URL 带 mat=', afterMat.hash);
  const procVal = await p.evalRaw('(function(){var cs=document.querySelectorAll(\'#topicView .fd-chip[data-fd-dim="proc"]\');for(var i=0;i<cs.length;i++){var n=cs[i].querySelector(".fd-chip-n");if(n&&parseInt(n.textContent,10)>0)return cs[i].getAttribute("data-fd-val");}return ""})()');
  if (need(!!procVal, '有可用的工艺分面', 'procVal=' + procVal)) {
    await p.click('#topicView .fd-chip[data-fd-dim="proc"][data-fd-val="' + procVal + '"]');
    await p.waitFor('!!document.querySelector(\'#topicView .fd-chip[data-fd-dim="proc"][data-fd-val="' + procVal + '"][aria-pressed="true"]\')', 8000, '选中工艺');
  }
  const afterBoth = await p.evalJson(EX_FD_STATE);
  need(afterBoth.total > 0 && afterBoth.total <= afterMat.total, '材料 + 工艺组合后计数不增', afterBoth.meta);
  need(/[#&]proc=/.test(afterBoth.hash) && afterBoth.pressed.length === 2, 'URL 带 proc= 且已选 2 项', afterBoth.hash);
  detail.push('组合 ' + afterBoth.meta + '｜' + afterBoth.hash);
  /* ③ URL 可分享：把地址栏原样贴回去（冷开）应恢复同一筛选与计数 */
  await fresh(p, ONLINE_HOME, afterBoth.hash);
  await p.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT, '深链恢复');
  const restored = await p.evalJson(EX_FD_STATE);
  need(restored.total === afterBoth.total && restored.pressed.length === 2, '深链恢复同一筛选与计数', restored.meta + '｜' + restored.hash);
  /* ④ 清除全部 */
  await p.click('#topicView .fd-clear[data-fd-clear="all"]');
  await p.waitFor('!!document.querySelector("#topicView .fd-row") && !document.querySelector(\'#topicView .fd-chip[aria-pressed="true"]\')', 8000, '清除全部');
  const cleared = await p.evalJson(EX_FD_STATE);
  need(cleared.total === base.total && cleared.pressed.length === 0, '清除后回到全量', cleared.meta);
  /* ⑤ 空结果：有引导、已选条件仍可取消、推荐组合可点 */
  await fresh(p, ONLINE_HOME, '#find&lang=zh&scn=' + encodeURIComponent('不存在的场景XYZ'));
  await p.waitFor('!!document.querySelector("#topicView .fd-empty")', WAIT, '空结果');
  const empty = await p.evalJson(EX_FD_STATE);
  need(empty.total === 0 && empty.empty && empty.orphan >= 1 && empty.presets >= 1, '空结果有引导且已选场景可取消', empty.meta + '｜orphan ' + empty.orphan + '｜presets ' + empty.presets);
  await p.click('#topicView .fd-empty .fd-btn[data-fd-clear="all"]');
  await p.waitFor('!!document.querySelector("#topicView .fd-row")', 8000, '空态清除');
  const back = await p.evalJson(EX_FD_STATE);
  need(back.total === base.total, '空态一键清除回到全量', back.meta);
  /* ⑥ 卡片互链：四块按需出现，链接与同类芯片都能跳 */
  await fresh(p, ONLINE_HOME, '#term=ht250&atlas=mat&lang=zh');
  await p.waitFor('!!document.querySelector("#termView .rel-sec")', WAIT, '互链区');
  const rel = await p.evalJson(EX_REL);
  need(rel.blocks.length >= 2 && rel.chips > 0, '详情页互链区有内容', rel.blocks.join('/') + '｜chips ' + rel.chips);
  detail.push('互链块 ' + rel.blocks.join('/') + '（芯片 ' + rel.chips + '，其中跨部/搜索链接 ' + rel.links + '）');
  if (rel.links > 0) {
    const before = await p.evalRaw('location.hash');
    await p.click('#termView .rel-sec a.next-chip[href]');
    need(await p.waitSoft('location.hash !== ' + q(before), 8000), '互链链接可跳', await p.evalRaw('location.hash'));
  }
  if (rel.termChips > 0) {
    await fresh(p, ONLINE_HOME, '#term=ht250&atlas=mat&lang=zh');
    await p.waitFor('!!document.querySelector("#termView .rel-sec .next-chip[data-term]")', WAIT, '同类材料芯片');
    await p.click('#termView .rel-sec .next-chip[data-term]');
    need(await p.waitSoft('location.hash.indexOf("term=ht250") < 0 && /[#&]term=/.test(location.hash)', 8000), '同类材料芯片可跳', await p.evalRaw('location.hash'));
  }
  /* ⑦ 同义词：库里没有「灰口铸铁」这个说法，靠别名表命中 HT250 */
  await fresh(p, ONLINE_HOME, '#topic=t3&atlas=mat&lang=zh');
  await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 'mat t3 列表');
  await p.evalRaw(exTypeSearch('灰口铸铁'));
  await p.waitFor(EX_SEARCH_READY('灰口铸铁'), 8000, '同义词搜索渲染完成');
  const syn = await p.evalJson(EX_SEARCH_HITS);
  need(syn.meta.indexOf('灰口铸铁') >= 0 && syn.ht250 && syn.n > 0, '同义词「灰口铸铁」命中 HT250', syn.meta);
  detail.push('同义词「灰口铸铁」→「' + syn.meta + '」');
  const errs = p.errors().length + p.exceptions().length;
  need(errs === 0, '控制台 0 错误', 'errors ' + errs);
  need(browser.external.filter(e => e.scope === 'B12').length === 0, '外部请求 0', 'external ' + browser.external.filter(e => e.scope === 'B12').length);
  /* ⑧ 手机档 390 / 320：触控热区 ≥44px、无横向溢出 */
  for (const w of [390, 320]) {
    const vm = { width: w, height: 800, deviceScaleFactor: 2, mobile: true, screenWidth: w, screenHeight: 800 };
    const pm = await browser.newPage('B12/' + w);
    await pm.viewport(vm); await pm.touch(true);
    await fresh(pm, ONLINE_HOME, '#find&lang=zh');
    await pm.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT, '手机发现视图');
    const st = await pm.evalJson(EX_FD_STATE);
    const tc = await pm.evalJson(EX_FD_TOUCH);
    await fresh(pm, ONLINE_HOME, '#home&lang=zh');
    await pm.waitFor('!!document.querySelector("#homeFind .fd-entry")', WAIT, '手机首页入口');
    const homeBox = await pm.evalJson(exBox);
    const homeTc = await pm.evalJson(EX_FD_TOUCH);
    const e2 = pm.errors().length + pm.exceptions().length;
    const bad = tc.bad.concat(homeTc.bad);
    need(st.overflow <= 0 && homeBox.scroll - homeBox.client <= 0, w + 'px 无横向溢出', 'find ' + st.overflow + '／home ' + (homeBox.scroll - homeBox.client));
    need(tc.coarse, w + 'px 触屏档生效', 'any-pointer:coarse=' + tc.coarse);
    need(bad.length === 0, w + 'px 触控热区 ≥44px', bad.map(b => b.sel + ' ' + b.w + '×' + b.h + '「' + b.txt + '」').join('；'));
    need(e2 === 0, w + 'px 控制台 0 错误', 'errors ' + e2);
    detail.push(w + 'px：热区 ' + tc.n + ' 个（<44px ' + tc.bad.length + '）、首页入口 ' + homeTc.n + ' 个（<44px ' + homeTc.bad.length + '）、溢出 ' + st.overflow + '/' + (homeBox.scroll - homeBox.client));
  }
  add('B12', '发现视图：组合筛选／URL 往返／清除／空态／互链／同义词 ＋ 手机档触控 44px', fails.length ? 'FAIL' : 'PASS',
    (fails.length ? '未过：' + fails.join('；') + '｜' : '') + detail.join('；'));
  raw.B12 = { base, afterMat, afterBoth, restored, cleared, empty, back, rel, syn, dataHits, fails, detail };
}

const TIERS = [
  { name: '5 Mbps', bps: 625000 },
  { name: '1.5 Mbps', bps: 187500 },
  { name: '400 kbps', bps: 50000 }
];
async function b9(browserFile) {
  const m = manifest('mat');
  const t3n = m.KB_TERMS.filter(t => t.topic === 't3').length;
  /* 判据一律用 DOM，不拿整段 innerText 找卡名：卡片有 content-visibility:auto，
     离屏卡片的 innerText 返回空（第 11 张卡起就找不到），会把「渲染完成」误判成永远不完成。
     「切 t3 完成」＝该主题全部卡片已进 DOM（清单口径 t3n 张）。 */
  const probe = `(function(){
    var T = window.__T = { home: 0, topic: 0, t3: 0, t3cards: 0, t3head: '' };
    setInterval(function(){
      var n = performance.now();
      if (!T.home){ var hc = document.querySelector('.home-card'); if (hc && hc.getBoundingClientRect().width > 0) T.home = n; }
      var tv = document.getElementById('topicView');
      if (!tv || tv.hidden) return;
      if (!T.topic && (document.body.classList.contains('is-overview') || tv.querySelector('.card'))) T.topic = n;
      if (!T.t3 && /topic=t3/.test(location.hash) && tv.querySelectorAll('.card').length >= ${t3n}){
        T.t3 = n; T.t3cards = tv.querySelectorAll('.card').length;
        var h = tv.querySelector('.topic-heading h1'); T.t3head = h ? h.innerText.slice(0, 30) : '';
      }
    }, 10);
  })();`;
  const table = [];
  const detail = [];
  for (const tier of TIERS) {
    const row = { tier: tier.name, online: null, single: null };
    for (const version of (HAS_SINGLE ? ['online', 'single'] : ['online'])) {
      const url = version === 'online' ? ONLINE_HOME : SINGLE_HOME;
      const budget = version === 'single' ? Math.ceil(53725458 / tier.bps * 1000) + 120000 : WAIT * 4;
      const browser = await Browser.launch(browserFile);
      try {
        const p = await browser.newPage('B9/' + version + '/' + tier.name);
        await p.viewport(DESKTOP);
        await p.throttle(tier.bps, false);
        await p.send('Page.addScriptToEvaluateOnNewDocument', { source: probe });
        await resetHits();
        await p.navigate(url + '?r=' + Date.now(), budget);
        await p.waitFor('window.__T && window.__T.home > 0', budget, '首页可交互');
        const home = await p.evalRaw('window.__T.home');
        const h1 = await getHits();
        await p.evalRaw('window.__c1 = performance.now()');
        await p.click('.home-card[data-atlas-card="mat"]');
        await p.waitFor('window.__T.topic > 0', budget, '进 mat 首块');
        const c1 = await p.evalRaw('window.__c1');
        const topic = await p.evalRaw('window.__T.topic') - c1;
        const h2 = (await getHits()).slice(h1.length);
        await p.evalRaw('window.__c2 = performance.now()');
        await p.click('#sideNav [data-topic="t3"]');
        await p.waitFor('window.__T.t3 > 0', budget, '切 t3');
        const c2 = await p.evalRaw('window.__c2');
        const t3ms = await p.evalRaw('window.__T.t3') - c2;
        const t3cards = await p.evalRaw('window.__T.t3cards');
        const t3head = await p.evalRaw('window.__T.t3head');
        const h3 = (await getHits()).slice(h1.length + h2.length);
        const errs = p.errors().length + p.exceptions().length;
        row[version] = {
          home: Math.round(home), topic: Math.round(topic), t3: Math.round(t3ms),
          bytesHome: sumBytes(h1), bytesTopic: sumBytes(h2), bytesT3: sumBytes(h3), errs, t3cards, t3head
        };
        detail.push(tier.name + '／' + (version === 'online' ? '线上目录版' : '单文件版') + '：首页 ' + Math.round(home) + ' ms（' + sumBytes(h1) + ' B）'
          + '；进 mat ' + Math.round(topic) + ' ms（+' + sumBytes(h2) + ' B：' + hitNames(h2) + '）'
          + '；切 t3 ' + Math.round(t3ms) + ' ms（+' + sumBytes(h3) + ' B：' + hitNames(h3) + '，渲染出 ' + t3cards + ' 张卡，标题「' + t3head + '」）；errors ' + errs);
      } catch (e) {
        row[version] = { error: e.message };
        detail.push(tier.name + '／' + (version === 'online' ? '线上目录版' : '单文件版') + '：未完成 — ' + e.message);
      } finally { await browser.close(); }
    }
    if (!HAS_SINGLE) row.single = { skipped: true };
    table.push(row);
  }
  raw.B9 = { table, detail, viewport: '1440×900 桌面', latency: 0, singlePresent: HAS_SINGLE };
  /* 判据：5 Mbps 档首页 ≤5 s、进某部 ≤15 s（否决项口径）；其余档只报数 */
  const o5 = table[0].online, s5 = table[0].single;
  const ok5 = o5 && !o5.error && o5.home <= 5000 && o5.topic <= 15000;
  const ratio = (a, b) => (typeof a === 'number' && typeof b === 'number' && a > 0) ? (b / a).toFixed(2) + '×' : '—';
  const lines = table.map(r => r.tier + '：线上 首页 ' + (r.online.home ?? '未完成') + '／进部 ' + (r.online.topic ?? '未完成') + '／切 t3 ' + (r.online.t3 ?? '未完成')
    + ' ms' + (r.single && !r.single.skipped
      ? '；单文件 首页 ' + (r.single.home ?? '未完成') + '／进部 ' + (r.single.topic ?? '未完成') + '／切 t3 ' + (r.single.t3 ?? '未完成') + ' ms；首页倍数（单文件÷线上）' + ratio(r.online.home, r.single.home)
      : '；单文件 跳过（dist/ 不存在）'));
  add('B9', '限速实测三档 × 三个时间点（同条件新旧对照）', ok5 ? 'PASS' : 'FAIL',
    '5 Mbps 档线上：首页 ' + (o5 && o5.home) + ' ms（≤5000）、进部 ' + (o5 && o5.topic) + ' ms（≤15000）'
    + (s5 && s5.home ? '；单文件同档首页 ' + s5.home + ' ms' : (HAS_SINGLE ? '' : '；dist/ 不存在，单文件对照跳过')) + '。对照表：' + lines.join(' ｜ ')
    + '。口径：1440×900 桌面视口、latency=0、Cache-Control:no-store；单文件版经同一 http 服务加载（/dist/知识图鉴.html）以保证限速同条件'
    + '；进部／切 t3 单文件快于线上，因其数据全内联、无需再拉清单与块');
}

async function b10(browserFile) {
  const probe = `(function(){ var T = window.__T = {home:0};
    setInterval(function(){ if (!T.home){ var hc = document.querySelector('.home-card'); if (hc && hc.getBoundingClientRect().width > 0) T.home = performance.now(); } }, 10); })();`;
  const out = [];
  let ok = true;
  for (const cond of [{ name: '5 Mbps', bps: 625000 }, { name: '不限速', bps: -1 }]) {
    const browser = await Browser.launch(browserFile);
    try {
      const p = await browser.newPage('B10/' + cond.name);
      await p.viewport(DESKTOP);
      if (cond.bps > 0) await p.throttle(cond.bps, false);
      await p.send('Page.addScriptToEvaluateOnNewDocument', { source: probe });
      await p.navigate(BASE + '/__blank');
      await p.evalRaw('(function(){try{localStorage.clear()}catch(e){};return 1})()');
      await resetHits();
      await p.navigate(ONLINE_HOME + '?r=' + Date.now());
      await p.waitFor('window.__T && window.__T.home > 0', WAIT * 4, '首次首页');
      const first = Math.round(await p.evalRaw('window.__T.home'));
      const h1 = (await getHits()).length;
      await resetHits();
      await p.navigate(ONLINE_HOME + '?r=' + Date.now());
      await p.waitFor('window.__T && window.__T.home > 0', WAIT * 4, '二次首页');
      const second = Math.round(await p.evalRaw('window.__T.home'));
      const h2 = (await getHits()).length;
      const errs = p.errors().length + p.exceptions().length;
      const B10_TOL = 200; // 毫秒级抖动容差：二次打开慢 200 ms 以内仍判未变慢（历史抖动 1–18 ms，基线同样抖）
      const good = second <= first + B10_TOL && h2 >= 1 && errs === 0;
      if (!good) ok = false;
      out.push(cond.name + '：首次 ' + first + ' ms／二次 ' + second + ' ms（' + (second <= first ? '未变慢' : '变慢 ' + (second - first) + ' ms')
        + '）；二次打开请求数 ' + h2 + '（no-store，仍整包重下）；errors ' + errs);
      raw['B10_' + cond.name] = { first, second, h1, h2, errs };
    } catch (e) {
      ok = false;
      out.push(cond.name + '：未完成 — ' + e.message);
    } finally { await browser.close(); }
  }
  add('B10', '回访：同一浏览器二次打开不比首次慢', ok ? 'PASS' : 'FAIL', out.join(' ｜ '));
}

async function b11() {
  const cands = {
    Firefox: ['C:/Program Files/Mozilla Firefox/firefox.exe', 'C:/Program Files (x86)/Mozilla Firefox/firefox.exe'],
    Safari: ['C:/Program Files/Safari/Safari.exe', 'C:/Program Files (x86)/Safari/Safari.exe']
  };
  const found = {};
  for (const [k, list] of Object.entries(cands)) found[k] = list.find(f => { try { return fs.statSync(f).isFile(); } catch (e) { return false; } }) || '';
  const any = Object.values(found).some(Boolean);
  add('B11', '兼容性：Firefox / Safari', '不可验',
    '本机探测：Firefox ' + (found.Firefox || '未安装') + '；Safari ' + (found.Safari || '未安装（Windows 无 Safari 正式版）')
    + '；本机只有 ' + (browserFile ? path.basename(browserFile) : '无') + '（本脚本只能驱动 Chromium 系 CDP）'
    + (any ? '；虽探测到安装但本脚本无法驱动，仍记不可验' : '；未装 Firefox/Safari') + '，按任务书如实记「本机不可验」，不改脚本绕过');
  raw.B11 = { found, browserFile };
}

/* ---------- C 组 · 适合度与成本 ---------- */
function c12() {
  const files = [];
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { if (isAppleDouble(e.name)) continue; const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else files.push(f); } };
  walk(ONLINE);
  const total = files.reduce((s, f) => s + fs.statSync(f).size, 0);
  let cards = 0; const per = {};
  for (const f of fs.readdirSync(path.join(ONLINE, 'data'))) {
    const mm = /^([a-z0-9-]+)\.manifest\.json$/.exec(f);
    if (!mm) continue;
    const m = manifest(mm[1]);
    per[mm[1]] = { cards: m.KB_TERMS.length, en: (m.KB_TERMS_EN || []).length, chunksZh: m.__chunks.zh.length, chunksEn: m.__chunks.en.length };
    cards += m.KB_TERMS.length;
  }
  const avg = total / cards;
  const LIMIT_FILES = 99, LIMIT_BYTES = 50 * 1024 * 1024;
  const headFiles = LIMIT_FILES - files.length, headBytes = LIMIT_BYTES - total;
  const moreCards = Math.floor(headBytes / avg);
  const ok = files.length <= LIMIT_FILES && total <= LIMIT_BYTES;
  add('C12', '容量余量：文件数／总字节对照平台上限，估算还能加多少张卡', ok ? 'PASS' : 'FAIL',
    '实测 ' + files.length + ' 文件／' + total + ' B（' + (total / 1048576).toFixed(2) + ' MiB）；上限 ' + LIMIT_FILES + ' 文件／50 MiB（' + LIMIT_BYTES + ' B）'
    + '；余量 ' + headFiles + ' 文件／' + headBytes + ' B（' + (headBytes / 1048576).toFixed(2) + ' MiB）；'
    + '卡片 ' + cards + ' 张（' + Object.entries(per).map(([k, v]) => k + ' ' + v.cards).join('、') + '），单卡均摊 ' + Math.round(avg) + ' B'
    + ' → 还能加约 ' + moreCards + ' 张（按当前均摊估算，建议阈值：单卡均摊 ×1.5 留安全余量，即约 ' + Math.floor(headBytes / (avg * 1.5)) + ' 张）');
  raw.C12 = { files: files.length, total, cards, per, avg, headFiles, headBytes, moreCards };
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    if (isAppleDouble(e.name)) continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}
/* T44-C 去重：C13 的内置全量收尾改为复用 ——
   先算当前内容模型的数据岛摘要；与产物壳 build.sourceSha 一致、且线上产物指纹仍与期望一致时，
   只校指纹、不重建（秒级）；不一致才落到隔离副本重建实测（原逻辑，发版档兜底）。 */
function c13(browserFile) {
  let srcSha = '', srcBytes = 0, digestErr = '';
  try {
    const srcLibrary = loadAtlasLibrary(path.join(ROOT, 'content'), { changelog: buildChangelog() });
    const { island } = compactAtlasLibrary(srcLibrary);
    srcBytes = Buffer.byteLength(island, 'utf8');
    srcSha = sha256(Buffer.from(island, 'utf8')).toUpperCase();
  } catch (e) { digestErr = e.message; }
  let shellBuild = null, shellErr = '';
  try {
    shellBuild = parseAtlasLibraryVar(fs.readFileSync(path.join(ONLINE, 'index.html'), 'utf8')).build || null;
  } catch (e) { shellErr = e.message; }
  const onNow = onlineFacts(ONLINE);
  const fpOk = onNow.files === EXPECT.onlineFiles && onNow.bytes === EXPECT.onlineBytes
    && onNow.indexSha256 === snapshot.online.indexSha256 && onNow.dataSha256 === snapshot.online.dataSha256;
  const sameDigest = !!srcSha && !!shellBuild && shellBuild.sourceSha === srcSha && shellBuild.sourceBytes === srcBytes;
  if (sameDigest && fpOk) {
    add('C13', '双产物维护成本：收尾全量／--quick 实测耗时', 'PASS',
      '复用（不重建）：内容数据岛摘要 ' + srcSha.slice(0, 16) + '…（' + fmtNum(srcBytes) + ' B）＝壳 build.sourceSha，'
      + '只校指纹；线上产物 ' + onNow.files + ' 文件／' + fmtNum(onNow.bytes) + ' B／入口 SHA8 ' + onNow.indexSha256.slice(0, 8)
      + '／data SHA8 ' + onNow.dataSha256.slice(0, 8) + ' 与期望一致；未复制副本、未重跑 收尾 全量/--quick。'
      + '口径：T44-C 复用判据=数据岛摘要与 build.sourceSha 一致 → 只校指纹不重建；不一致才重建');
    raw.C13 = { mode: 'reuse', sourceSha: srcSha, sourceBytes: srcBytes, build: shellBuild, online: onNow };
    return;
  }
  console.log('C13 复用未命中（' + (digestErr ? '源摘要失败：' + digestErr : shellErr ? '壳解析失败：' + shellErr : !sameDigest ? '数据岛摘要与 build.sourceSha 不一致' : '线上指纹与期望不一致') + '），落到隔离副本重建实测');
  const work = path.join(TMP, '收尾计时');
  fs.rmSync(work, { recursive: true, force: true });
  fs.mkdirSync(work, { recursive: true });
  for (const d of ['content', 'templates', 'engineering', 'skills', 'docs']) copyDir(path.join(ROOT, d), path.join(work, d));
  for (const f of fs.readdirSync(ROOT)) {
    if (isAppleDouble(f)) continue;
    const p = path.join(ROOT, f);
    if (fs.statSync(p).isFile() && /\.(md|json|js|mjs)$/i.test(f)) fs.copyFileSync(p, path.join(work, f));
  }
  /* 拼合.mjs 直接 writeFileSync 到 dist/ 而不建目录（现役项目里 dist/ 本来就在），副本必须先给空目录 */
  fs.mkdirSync(path.join(work, 'dist'), { recursive: true });
  const env = Object.assign({}, process.env, { JC_CHROME: browserFile, JC_TMP: TMP });
  const run = (script, extra) => {
    const t0 = Date.now();
    const r = spawnSync(process.execPath, [path.join('engineering', script), ...extra], { cwd: work, encoding: 'utf8', env, maxBuffer: 64 * 1024 * 1024 });
    return { ms: Date.now() - t0, code: r.status, tail: (r.stdout || '').trim().split('\n').slice(-2).join(' / '), err: (r.stderr || '').trim().split('\n').slice(-2).join(' / ') };
  };
  const steps = {};
  steps['拼合.mjs'] = run('拼合.mjs', []);
  steps['线上构建.mjs'] = run('线上构建.mjs', []);
  steps['线上校验.mjs'] = run('线上校验.mjs', []);
  steps['收尾.mjs --quick'] = run('收尾.mjs', ['--quick']);
  steps['收尾.mjs 全量'] = run('收尾.mjs', []);
  const distCopy = path.join(work, 'dist', '知识图鉴.html');
  const shaCopy = fs.existsSync(distCopy) ? sha256(fs.readFileSync(distCopy)) : '';
  const shaReal = HAS_SINGLE ? sha256(fs.readFileSync(SINGLE)).toUpperCase() : '';
  let onlineFiles = 0, onlineBytes = 0;
  const od = path.join(work, 'dist-online');
  if (fs.existsSync(od)) {
    const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { if (isAppleDouble(e.name)) continue; const f = path.join(dir, e.name); if (e.isDirectory()) walk(f); else { onlineFiles++; onlineBytes += fs.statSync(f).size; } } };
    walk(od);
  }
  const singleMatch = HAS_SINGLE ? (shaCopy.toUpperCase() === shaReal) : (shaCopy.toUpperCase() === EXPECT.distShaFull);
  /* 双语收缩（2026-12-20）：去掉 changelog.en.json，线上目录版文件数 32 → 31 */
  const ok = Object.values(steps).every(s => s.code === 0) && singleMatch && onlineFiles === EXPECT.onlineFiles;
  const added = steps['线上构建.mjs'].ms + steps['线上校验.mjs'].ms;
  add('C13', '双产物维护成本：收尾全量／--quick 实测耗时', ok ? 'PASS' : 'FAIL',
    '重建模式（数据岛摘要与 build.sourceSha 不一致）隔离副本实测（' + work + '）：' + Object.entries(steps).map(([k, v]) => k + ' ' + (v.ms / 1000).toFixed(1) + ' s（退出码 ' + v.code + '）').join('；')
    + '；T23 之前收尾＝汇总日志＋拼合×2＋校验 --strict，本版多出「线上构建＋线上校验」＝' + (added / 1000).toFixed(1) + ' s'
    + (HAS_SINGLE
      ? '；副本重拼产物与现役 dist 逐字节一致＝' + singleMatch + '（' + shaCopy.slice(0, 8).toUpperCase() + '）'
      : '；现役 dist/ 不存在，改与期望 offline SHA 比对一致＝' + singleMatch + '（' + shaCopy.slice(0, 8).toUpperCase() + '）')
    + '；副本 dist-online＝' + onlineFiles + ' 文件／' + onlineBytes + ' B');
  raw.C13 = { mode: 'rebuild', steps, shaCopy, shaReal, onlineFiles, onlineBytes, work };
  fs.rmSync(work, { recursive: true, force: true });
}

async function c14(browser) {
  if (!HAS_SINGLE) {
    add('C14', '内容一致性：同一批抽样在两版渲染一致（附指纹）', '不可验',
      'dist/ 不存在，离线对照跳过；双产物齐备后可跑 node engineering/期望.mjs --check=consistency 或全量线上体检');
    raw.C14 = { skipped: true, reason: 'dist/ 不存在' };
    return;
  }
  const samples = [];
  const nev = manifest('nev'), mat = manifest('mat'), motor = manifest('motor');
  samples.push({ atlas: 'nev', lang: 'zh', card: nev.KB_TERMS[8] });
  samples.push({ atlas: 'mat', lang: 'zh', card: mat.KB_TERMS.filter(t => t.topic === 't3')[2] });
  samples.push({ atlas: 'motor', lang: 'zh', card: motor.KB_TERMS[12] });
  const enId = nev.KB_TERMS[8].id;
  samples.push({ atlas: 'nev', lang: 'en', card: nev.KB_TERMS[8], enName: (nev.KB_TERMS_EN.find(t => t.id === enId) || {}).name || '' });
  const out = [];
  const fps = [];
  let ok = true;
  for (const s of samples) {
    const fp = {};
    for (const version of ['online', 'single']) {
      const p = await browser.newPage('C14/' + version + '/' + s.atlas + '/' + s.lang + '/' + s.card.id);
      await p.viewport(DESKTOP);
      const base = version === 'online' ? ONLINE_HOME : SINGLE_HOME;
      await fresh(p, base, '#term=' + s.card.id + '&atlas=' + s.atlas + '&lang=' + s.lang);
      await p.waitFor('!!document.getElementById("readingTitle")', WAIT, '详情');
      const txt = await p.evalRaw('(function(){var t=document.querySelector("#readingTitle"),b=document.querySelector("#readingBody");return (t?t.innerText:"")+"\\n"+(b?b.innerText:"")})()');
      fp[version] = { title: (await p.text('#readingTitle')).trim(), len: txt.length, sha: sha256(Buffer.from(txt, 'utf8')).slice(0, 16).toUpperCase() };
    }
    const same = fp.online.sha === fp.single.sha && fp.online.title === fp.single.title;
    if (!same) ok = false;
    fps.push({ atlas: s.atlas, lang: s.lang, id: s.card.id, online: fp.online, single: fp.single, same });
    out.push(s.atlas + '／' + s.lang + '／' + s.card.id + '：线上 ' + fp.online.sha + '（' + fp.online.len + ' 字）、单文件 ' + fp.single.sha + '（' + fp.single.len + ' 字）' + (same ? ' 一致' : ' 不一致'));
  }
  /* 搜索条数 + 更新日志条数 */
  const misc = [];
  for (const version of ['online', 'single']) {
    const p = await browser.newPage('C14/' + version + '/misc');
    await p.viewport(DESKTOP);
    const base = version === 'online' ? ONLINE_HOME : SINGLE_HOME;
    await fresh(p, base, '#topic=t5&atlas=nev&lang=zh');
    await p.waitFor('!!document.querySelector("#topicView .card")', WAIT, 'nev 列表');
    await p.evalRaw('(function(){var i=document.getElementById("searchInput");i.value="电池";i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()');
    await p.waitFor('!!document.querySelector(".search-meta")', WAIT, '搜索结果');
    const meta = (await p.text('.search-meta .cnt')).trim();
    await p.navigate(base + '?r=' + Date.now() + '#changelog');
    await p.waitFor('!!document.querySelector(".cl-entry")', WAIT, '日志');
    const entries = await p.count('.cl-entry');
    misc.push({ version, meta, entries });
  }
  const miscSame = misc[0].meta === misc[1].meta && misc[0].entries === misc[1].entries;
  if (!miscSame) ok = false;
  add('C14', '内容一致性：同一批抽样在两版渲染一致（附指纹）', ok ? 'PASS' : 'FAIL',
    out.join('；') + '；搜索「电池」' + misc[0].meta + '／' + misc[1].meta + '；更新日志 ' + misc[0].entries + '／' + misc[1].entries + ' 条' + (miscSame ? '（一致）' : '（不一致）')
    + '。指纹口径：#readingTitle + #readingBody 的 innerText（UTF-8）取 SHA256 前 16 位');
  raw.C14 = { fps, misc };
}

function c15() {
  /* 2026-12-16：release/ 已按使用者要求删除，本地不再留存旧版 v1.9.0 单文件产物。
     回退改走 Trae 平台历史部署（旧部署 dep_6b1bd30064b6d5b04d3bede5）或从 Git 历史重建后
     核对 publish/README.md 记录 SHA；本项如实记「不可验」（不再依赖 release/ 文件）。 */
  add('C15', '回退可执行性（只核步骤，不实际回退）', '不可验',
    'release/ 已于 2026-12-16 删除，本地无旧版产物；回退路径：Trae 站历史部署 dep_6b1bd30064b6d5b04d3bede5 回滚，或从 Git 历史重建 v1.9.0（45,875,671 B／5376ECADE357EB19）并核对 publish/README.md；发布后四项核对（下载 SHA、根链接 200、控制台 0 错误、外部请求 0）→ 记一行 publish/README.md');
  raw.C15 = { releaseRetired: true };
}

/* ---------- 4. 主流程 ---------- */
/* 产物快照期望的唯一来源是 engineering/期望.json（2026-12-19 整顿批；2027-01-01 T44-B 拆 offline/online）。 */
const EXPECT = {
  distBytes: snapshot.offline.bytes,
  distSha: snapshot.offline.sha256.slice(0, 8),
  distShaFull: snapshot.offline.sha256,
  onlineFiles: snapshot.online.files,
  onlineBytes: snapshot.online.bytes,
  indexBytes: snapshot.online.indexBytes,
  indexSha: snapshot.online.indexSha256.slice(0, 8),
  dataSha: snapshot.online.dataSha256.slice(0, 8)
};
function checkProducts(tag) {
  const on = onlineFacts(ONLINE);
  const onIdxSha = on.indexSha256.slice(0, 8);
  const onDataSha = on.dataSha256.slice(0, 8);
  const onOk = on.files === EXPECT.onlineFiles && on.bytes === EXPECT.onlineBytes
    && on.indexBytes === EXPECT.indexBytes && on.indexSha256 === snapshot.online.indexSha256
    && on.dataSha256 === snapshot.online.dataSha256;
  add('P0', '线上产物字节零变化（' + tag + '）', onOk ? 'PASS' : 'FAIL',
    'dist-online/ = ' + on.files + ' 文件／' + on.bytes + ' B，入口 ' + on.indexBytes + ' B／SHA8 ' + onIdxSha + '，data SHA8 ' + onDataSha
    + '（期望 ' + EXPECT.onlineFiles + ' 文件／' + EXPECT.onlineBytes + ' B，入口 ' + EXPECT.indexBytes + ' B／' + EXPECT.indexSha + '，data ' + EXPECT.dataSha + '）');
  if (!fs.existsSync(SINGLE)) {
    add('P0', '离线产物字节零变化（' + tag + '）', '不可验', 'dist/ 不存在，离线侧跳过');
    return { online: on, offline: null };
  }
  const off = offlineFacts();
  const offSha8 = off.sha256.slice(0, 8);
  const offOk = off.bytes === EXPECT.distBytes && off.sha256 === EXPECT.distShaFull;
  add('P0', '离线产物字节零变化（' + tag + '）', offOk ? 'PASS' : 'FAIL',
    'dist/知识图鉴.html = ' + off.bytes + ' B／SHA8 ' + offSha8 + '（期望 ' + EXPECT.distBytes + ' B／' + EXPECT.distSha + '）');
  return { online: on, offline: off };
}
async function guard(id, name, fn) {
  try { await fn(); } catch (e) { add(id, name, 'FAIL', '执行中断：' + e.message); }
}

const browserFile = findBrowser();
if (!browserFile) { console.log('未验：找不到无头浏览器。设置 JC_CHROME 或传 --chrome=<路径> 后重跑。'); process.exit(2); }
if (!fs.existsSync(path.join(ONLINE, 'index.html'))) {
  console.log('缺少线上产物：先跑 node engineering/线上构建.mjs'); process.exit(2);
}
const HAS_SINGLE = fs.existsSync(SINGLE);
fs.mkdirSync(TMP, { recursive: true });
console.log('=== 线上体检（T24）===');
console.log('浏览器：' + browserFile + '｜临时区：' + TMP + '｜范围：' + (ONLY.size ? [...ONLY].join(',') : GROUP) + '｜档位：' + PROFILE);

raw.productsBefore = checkProducts('进场');
if (want('A1')) await guard('A1', '收藏视图', () => withBrowser(a1));
if (want('A2')) await guard('A2', '自测', () => withBrowser(a2));
if (want('A3')) await guard('A3', '对比', () => withBrowser(a3));
if (want('A4')) await guard('A4', '上下条', () => withBrowser(a4));
if (want('A5')) await guard('A5', '载入失败与断网降级', () => withBrowser(a5));
if (want('A6')) await guard('A6', '英文深链冷开', () => withBrowser(a6));
if (want('A7')) await guard('A7', '#debug', () => withBrowser(a7));
if (want('A8')) await guard('A8', '英文全部主题入口首屏', () => withBrowser(a8));
if (want('A9')) await guard('A9', '未读红点＋锚点复制（拆包版）', () => withBrowser(a9));
if (want('B8')) await guard('B8', '手机档', () => withBrowser(b8));
if (want('B9')) await guard('B9', '限速实测', () => b9(browserFile));
if (want('B10')) await guard('B10', '回访', () => b10(browserFile));
if (want('B11')) await guard('B11', '兼容性', () => b11());
if (want('B12')) await guard('B12', '发现视图', () => withBrowser(b12));
if (want('C12')) await guard('C12', '容量余量', () => c12());
if (want('C13')) await guard('C13', '双产物维护成本', () => c13(browserFile));
if (want('C14')) await guard('C14', '内容一致性', () => withBrowser(c14));
if (want('C15')) await guard('C15', '回退可执行性', () => c15());
raw.productsAfter = checkProducts('收场');
try { server.closeAllConnections(); } catch (e) { /* 老版本没有 */ }
server.close();
for (const d of profiles) { try { fs.rmSync(d, { recursive: true, force: true }); } catch (e) { /* 浏览器占用时留到下次清理 */ } }

const fail = results.filter(r => r.status === 'FAIL');
const unver = results.filter(r => r.status === '不可验');
console.log('\n汇总：' + results.length + ' 条，PASS ' + (results.length - fail.length - unver.length) + '，FAIL ' + fail.length + '，不可验 ' + unver.length);
if (OUT) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ when: new Date().toISOString(), browser: browserFile, results, raw }, null, 2), 'utf8');
  console.log('结果已落盘：' + OUT);
}
if (fail.length) { console.log('有 FAIL 条目，详见上表。'); process.exit(1); }
console.log('✓ 无 FAIL 条目（不可验项已如实列出）。');
process.exit(0);   /* keep-alive 连接不让进程自然退出，写完结果后显式退出 */
