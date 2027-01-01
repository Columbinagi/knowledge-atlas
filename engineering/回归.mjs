/* ============================================================
   engineering/回归.mjs —— 多图鉴浏览器回归（零第三方依赖）

   用法：
     node engineering/回归.mjs                 跑全部用例组（自建夹具 → 跑 → 自清）
     node engineering/回归.mjs --only=A,B,C    只跑指定组（调试与失败复现）
     node engineering/回归.mjs --keep          保留夹具目录（打印路径，便于人工打开看）
     node engineering/回归.mjs --chrome=<路径>  指定浏览器（默认读 JC_CHROME）
     JC_TEMPLATE=<html>                        换一份母版跑（负向验证：故意改坏副本，看脚本会不会红）

   退出码：0 全部通过；1 有失败（含夹具/母版构建失败）；2 未验（没有可用浏览器，或没跑出任何断言）。
   两种「非 0」严格区分：**1 = 验出了问题**，**2 = 没能验**。

   为什么要这个脚本：P4 的 91 条断言是一次性 Playwright 临时探针，跑完就散——
   母版以后再改图鉴切换器、路由或隔离逻辑，没有可长期复跑的证据。
   本脚本把「1–5 部层数与顺序、抽牌与换字、深链、前进后退、未知图鉴、减弱动效、
   窄屏无溢出、跨图鉴隔离（搜索 / 同 id 不同正文 / 收藏 / 英译回落 / 自测队列）、
   控制台零错误与零外部请求」固化下来，一次跑通。

   为什么不用 Playwright：本项目 engineering/ 一律零第三方依赖（只有 node 内置模块）。
   这里直接讲 Chrome DevTools Protocol：起无头浏览器开 --remote-debugging-port，
   用 Node 内置 WebSocket 连上去发命令（Input 派发真实鼠标键盘、Emulation 模拟视口 /
   减弱动效、Runtime 取页面状态与异常、Network 记请求）。不下载浏览器、不装包。

   夹具：脚本在 JC_TMP（未设则项目内 tmp/）下自建 5 部合成图鉴，只借用本项目的
   构建入口（import buildSite 与 entryToMd）、读正式母版，全部产物写进临时目录；
   不读也不写正式 content/，也不依赖正式库里的演示数据。
   T 组（T32 技术要求一键复制）例外：只读正式 content/ 的 mat 库，在自建临时目录
   重建一份真实站点并在浏览器里验按钮/复制/窄屏；站点写 tmp、用后即清，不写正式 content/。
   ============================================================ */
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildSite } from './拼合.mjs';
import { loadSynonyms, manifestOf, SYNONYM_FILE } from './lib-atlas.mjs';
import { entryToMd, parseKnowledgeDir } from './lib-md.mjs';
import { makeTempDir } from './lib-temp.mjs';
import { parseTechReqMarkdown, TechReqError, auditTechReq, loadTechReqMap, attachTechReq, isLegacyReqHeading } from './lib-tech-req.mjs';
import { snapshot } from './期望.mjs';

/* ==================== 0. 常量与参数 ==================== */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/* 与 拼合.mjs 同一约定：JC_TEMPLATE 可换母版 —— 负向验证（故意改坏一份母版副本）也走这条 */
const TEMPLATE = process.env.JC_TEMPLATE ? path.resolve(process.env.JC_TEMPLATE) : path.join(ROOT, 'templates', '词条图鉴模板.html');

const argv = process.argv.slice(2);
const hasFlag = name => argv.includes('--' + name);
const optValue = name => {
  const hit = argv.find(a => a.startsWith('--' + name + '='));
  return hit ? hit.slice(name.length + 3) : '';
};
const GROUPS = ['A', 'B', 'C', 'D', 'E', 'F', 'H', 'I', 'T', 'U', 'V', 'W', 'X'];
const ONLY = new Set((optValue('only') || '').toUpperCase().split(',').map(s => s.trim()).filter(Boolean));
const badGroup = [...ONLY].find(g => !GROUPS.includes(g));
if (badGroup) {
  console.log('✗ 未知用例组：' + badGroup + '（可用：' + GROUPS.join(',') + '）');
  process.exit(2);
}
const KEEP = hasFlag('keep');
const CHROME = optValue('chrome') || process.env.JC_CHROME || '';

/* 视口高度：顶栏 44 + 首屏若干；横向排版与叠卡几何不受高度影响 */
const VIEW_H = 820;
const WAIT_MS = 9000;
const POLL_MS = 25;

/* ==================== 1. 夹具内容（合成数据，只进临时区） ==================== */
/* 设计要点（每条都对应一条要验的行为）：
   · alp 有英文分册，brv 没有 → 英文界面「有译显示英文、无译回落中文」
   · alp 与 brv 都有 id = shared-term 但正文不同 → 同 id 不同正文
   · alp 的正文里有唯一检索词 zetaonly → 搜索只在本图鉴内命中
   · alp / chr / dlv 主题内卡数不同（2 / 2 / 1）→ 切库后自测队列按新图鉴重建
   · alp 是默认图鉴且非演示；brv–ech 四部标 demo → 面板「5 部 · 4 部演示」 */
const SPECS = [
  {
    id: 'alp', code: 1, color: '#b91c1c', mark: 'bolt', demo: false,
    brandShort: 'ALP', brandName: '阿尔法图鉴', brandShortEn: 'ALP', brandNameEn: 'Alpha Atlas',
    topics: [
      { id: 'ta1', code: '01', name: '主题甲', nameEn: 'Topic Alpha One', headingEn: 'Topic Alpha One' },
      { id: 'ta2', code: '02', name: '主题乙', nameEn: 'Topic Alpha Two', headingEn: 'Topic Alpha Two' }
    ],
    defaultTopic: 'ta1',
    cats: [
      { id: 'ca1', topic: 'ta1', name: '分节甲一', nameEn: 'Section A1' },
      { id: 'ca2', topic: 'ta2', name: '分节甲二', nameEn: 'Section A2' }
    ],
    terms: [
      { id: 'alpha-one', seq: 5, name: '阿尔法一号', nameEn: 'Alpha One', cat: 'ca1',
        scenario: '这是阿尔法图鉴的第一张卡。', definition: '阿尔法一号：夹具词条，正文带唯一检索词 zetaonly。', defNote: '·要点一·要点二' },
      { id: 'shared-term', seq: 10, name: '共享词条甲', nameEn: 'Shared Term Alpha', cat: 'ca1',
        scenario: '同名 id 在两部图鉴里正文不同。', definition: '阿尔法图鉴里的正文 AAAAA。', defNote: '·甲图鉴的要点' },
      { id: 'alpha-two', seq: 5, name: '阿尔法二号', nameEn: 'Alpha Two', cat: 'ca2',
        scenario: '第二个主题里的卡。', definition: '阿尔法二号。', defNote: '·二号要点',
        sections: [{ h: '正文检索夹具', paras: ['技术要求：未注公差写在正文里；对比命名时提到阿尔法一号。'] }] }
    ],
    en: [
      { id: 'alpha-one', seq: 5, name: 'Alpha One', cat: 'ca1', definition: 'Alpha one, marker zetaonly.' },
      { id: 'shared-term', seq: 10, name: 'Shared Term Alpha', cat: 'ca1', definition: 'Body AAAAA from Alpha Atlas.' },
      { id: 'alpha-two', seq: 5, name: 'Alpha Two', cat: 'ca2', definition: 'Alpha two.' }
    ]
  },
  {
    id: 'brv', code: 2, color: '#1d4ed8', mark: 'battery', demo: true,
    brandShort: 'BRV', brandName: '布拉沃图鉴', brandShortEn: 'BRV', brandNameEn: 'Bravo Atlas',
    topics: [{ id: 'tb1', code: '01', name: '主题丙', nameEn: 'Topic Bravo', headingEn: 'Topic Bravo' }],
    defaultTopic: 'tb1',
    cats: [{ id: 'cb1', topic: 'tb1', name: '分节丙一', nameEn: 'Section B1' }],
    terms: [
      { id: 'shared-term', seq: 5, name: '共享词条乙', nameEn: 'Shared Term Bravo', cat: 'cb1',
        scenario: '与阿尔法同 id，但正文不同。', definition: '布拉沃图鉴里的正文 BBBBB。', defNote: '·乙图鉴的要点' },
      { id: 'bravo-only', seq: 10, name: '布拉沃专有卡', cat: 'cb1',
        scenario: '只在这部图鉴里。', definition: '布拉沃专有卡。', defNote: '·专有要点' }
    ],
    en: null
  },
  {
    id: 'chr', code: 3, color: '#047857', mark: 'gear', demo: true,
    brandShort: 'CHR', brandName: '查理图鉴', brandShortEn: 'CHR', brandNameEn: 'Charlie Atlas',
    topics: [{ id: 'tc1', code: '01', name: '主题丁', headingEn: 'Topic Charlie' }],
    defaultTopic: 'tc1',
    cats: [{ id: 'cc1', topic: 'tc1', name: '分节丁一' }],
    terms: [
      { id: 'charlie-one', seq: 5, name: '查理一号', cat: 'cc1', scenario: '查理一号。', definition: '查理一号。', defNote: '·要点' },
      { id: 'charlie-two', seq: 10, name: '查理二号', cat: 'cc1', scenario: '查理二号。', definition: '查理二号。', defNote: '·要点' }
    ],
    en: null
  },
  {
    id: 'dlv', code: 4, color: '#7c3aed', mark: 'plug', demo: true,
    brandShort: 'DLV', brandName: '德尔塔图鉴', brandShortEn: 'DLV', brandNameEn: 'Delta Atlas',
    topics: [{ id: 'td1', code: '01', name: '主题戊', headingEn: 'Topic Delta' }],
    defaultTopic: 'td1',
    cats: [{ id: 'cd1', topic: 'td1', name: '分节戊一' }],
    terms: [
      { id: 'delta-one', seq: 5, name: '德尔塔一号', cat: 'cd1', scenario: '德尔塔一号。', definition: '德尔塔一号。', defNote: '·要点' }
    ],
    en: null
  },
  {
    id: 'ech', code: 5, color: '#b45309', mark: 'radar', demo: true,
    brandShort: 'ECH', brandName: '回声图鉴', brandShortEn: 'ECH', brandNameEn: 'Echo Atlas',
    topics: [{ id: 'te1', code: '01', name: '主题己', headingEn: 'Topic Echo' }],
    defaultTopic: 'te1',
    cats: [{ id: 'ce1', topic: 'te1', name: '分节己一' }],
    terms: [
      { id: 'echo-one', seq: 5, name: '回声一号', cat: 'ce1', scenario: '回声一号。', definition: '回声一号。', defNote: '·要点' }
    ],
    en: null
  }
];
const ALL_IDS = SPECS.map(s => s.id);

function writeText(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text, 'utf8');
}

/* 站点配置：带数据区标记（lib-atlas 按 ↓↓↓↓↓↓ / ↑↑↑↑↑↑ 切出可执行段）；
   四个标题模板一个不少 —— P4 实测漏写会让 #debug 报警告、校验每部红 2 项。 */
function configSource(spec) {
  const meta = {
    brand: spec.brandShort.slice(0, 1),
    brandName: spec.brandName,
    brandShort: spec.brandShort,
    brandTagline: '回归夹具',
    pageTitle: spec.brandName,
    brandNameEn: spec.brandNameEn,
    brandShortEn: spec.brandShortEn,
    pageTitleEn: spec.brandNameEn,
    brandTaglineEn: 'regression fixture',
    titleTemplate: '{name} · {brand}',
    notFoundTitle: '这一条走丢了 · {brand}',
    searchTitle: '搜索「{q}」· {brand}',
    changelogTitle: '更新日志 · {brand}',
    themeDefault: 'klein',
    themeColors: null,
    navLinks: [{ label: '词条', current: true }, { label: '自测', href: '#practice' }, { label: '更新', href: '#changelog' }]
  };
  if (spec.demo) meta.demo = true;
  const topics = spec.topics.map(t => {
    const row = { id: t.id, code: t.code, name: t.name };
    if (t.nameEn) row.nameEn = t.nameEn;
    if (t.headingEn) row.heading = t.name + ' 术语图鉴';
    if (t.headingEn) row.headingEn = t.headingEn;
    return row;
  });
  const cats = spec.cats.map(c => {
    const row = { id: c.id, topic: c.topic, name: c.name };
    if (c.nameEn) row.nameEn = c.nameEn;
    return row;
  });
  return [
    '/* 回归夹具：站点配置（与正式图鉴同结构，只有内容规模不同） */',
    '/* ↓↓↓↓↓↓ 数据区原文（勿在本标记外添加内容）↓↓↓↓↓↓ */',
    'var SITE_META = ' + JSON.stringify(meta, null, 2) + ';',
    'var TOPICS = ' + JSON.stringify(topics, null, 2) + ';',
    "var DEFAULT_TOPIC = '" + spec.defaultTopic + "';",
    'var CATEGORIES = ' + JSON.stringify(cats, null, 2) + ';',
    '/* ↑↑↑↑↑↑ 数据区结束 ↑↑↑↑↑↑ */',
    ''
  ].join('\n');
}

const CHANGELOG = ['## 2026-11-08', '### v0.1.0 回归夹具首版', '- 仅用于 engineering/回归.mjs，不是正式内容', ''].join('\n');

function topicNameOf(spec, topicId) {
  const t = spec.topics.find(x => x.id === topicId);
  return t ? t.name : spec.topics[0].name;
}
function topicOfCat(spec, catId) {
  const c = spec.cats.find(x => x.id === catId);
  return c ? c.topic : spec.topics[0].id;
}

/* 写一部图鉴的内容根（知识库 / 英文分册 / 配置 / 日志） */
function writeAtlas(contentDir, spec) {
  const dir = path.join(contentDir, '图鉴', spec.id);
  writeText(path.join(dir, '站点配置.js'), configSource(spec));
  writeText(path.join(dir, '更新日志.md'), CHANGELOG);
  for (const term of spec.terms) {
    const topicDir = topicNameOf(spec, topicOfCat(spec, term.cat));
    writeText(path.join(dir, '知识库', topicDir, String(term.seq).padStart(3, '0') + '-' + term.id + '.md'),
      entryToMd(term, term.seq));
  }
  for (const term of spec.en || []) {
    const topicDir = topicNameOf(spec, topicOfCat(spec, term.cat));
    writeText(path.join(dir, '知识库-en', topicDir, String(term.seq).padStart(3, '0') + '-' + term.id + '.md'),
      entryToMd(term, term.seq));
  }
}

function registrySource(count) {
  return JSON.stringify({
    schemaVersion: 1,
    collectionId: 'regress',
    defaultAtlas: 'alp',
    maxAtlases: 5,
    maxBytes: 20971520,
    atlases: SPECS.slice(0, count).map(s => ({
      id: s.id, code: s.code, contentRoot: '图鉴/' + s.id, color: s.color, mark: s.mark
    }))
  }, null, 2) + '\n';
}

/* 建夹具并产出 1–5 部五份站点；返回 { tmp, content, sites:[{n,file,bytes}] }
   构建失败（母版不在、配置不合规）时先删掉自己建的临时目录再抛 —— 不留半成品。 */
function buildFixture() {
  const tmp = makeTempDir('atlas-regress-');
  try {
    const contentDir = path.join(tmp, 'content');
    for (const spec of SPECS) writeAtlas(contentDir, spec);
    const sites = [];
    for (let n = 1; n <= SPECS.length; n++) {
      /* 注册表逐份重写：同一套内容根，只改登记了几部 —— 顺序为先写注册表、再拼合 */
      writeText(path.join(contentDir, '图鉴清单.json'), registrySource(n));
      const outPath = path.join(tmp, 'site' + n + '.html');
      const result = buildSite({ contentDir, outPath, templatePath: TEMPLATE });
      sites.push({ n, file: outPath, bytes: result.bytes });
    }
    return { tmp, contentDir, sites };
  } catch (error) {
    try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 120 }); } catch (e) { /* 尽力清理 */ }
    throw error;
  }
}

/* ==================== 2. 无头浏览器（CDP） ==================== */
function findBrowser() {
  /* 显式指定（JC_CHROME / --chrome）就只认它：给了路径却不存在时不许偷偷换一个浏览器，
     否则「未验」会被伪装成「通过」。未指定时才按常见安装路径探测。 */
  if (CHROME) {
    try { if (fs.statSync(CHROME).isFile()) return CHROME; } catch (e) { /* 落到下面报未验 */ }
    console.log('未验：指定的浏览器不存在：' + CHROME);
    return '';
  }
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    // macOS：浏览器可执行文件在 .app 包内的 Contents/MacOS/ 下
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
  ];
  for (const file of candidates) {
    try { if (fs.statSync(file).isFile()) return file; } catch (e) { /* 继续找下一个 */ }
  }
  return '';
}

class Browser {
  constructor(proc, ws, send) {
    this.proc = proc; this.ws = ws; this.send = send;
    this.pages = [];
    this.clientErrors = [];   /* {scope, text} */
    this.external = [];       /* {scope, url} */
    this.scope = 'boot';
    this._msgId = 0;
    this._pending = new Map();
  }

  static async launch(file) {
    const profile = makeTempDir('atlas-profile-');
    const proc = spawn(file, [
      '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      '--disable-extensions', '--disable-background-networking', '--disable-sync',
      '--edge-skip-compat-layer-relaunch',   /* Edge 154：不加这条可能退出 0 但没有 DOM */
      '--allow-file-access-from-files', '--force-device-scale-factor=1',
      '--user-data-dir=' + profile, '--remote-debugging-port=0', 'about:blank'
    ], { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    proc.stderr.on('data', chunk => { stderr += chunk.toString(); });

    const portFile = path.join(profile, 'DevToolsActivePort');
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline && !fs.existsSync(portFile)) await sleep(80);
    if (!fs.existsSync(portFile)) {
      try { proc.kill(); } catch (e) { /* 已经退出 */ }
      throw new Error('浏览器没有开出调试端口：' + (stderr.split('\n')[0] || '无 stderr'));
    }
    const [port] = fs.readFileSync(portFile, 'utf8').trim().split('\n');
    let info = null;
    for (let i = 0; i < 60 && !info; i++) {
      try { info = await (await fetch('http://127.0.0.1:' + port + '/json/version')).json(); }
      catch (e) { await sleep(100); }
    }
    if (!info || !info.webSocketDebuggerUrl) {
      try { proc.kill(); } catch (e) { /* 同上 */ }
      throw new Error('调试端口没有响应（/json/version 取不到）');
    }

    const ws = new WebSocket(info.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('WebSocket 连接超时')), 10000);
      ws.addEventListener('open', () => { clearTimeout(timer); resolve(); });
      ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('WebSocket 连接失败')); });
    });

    const browser = new Browser(proc, ws, null);
    browser.version = info.Browser || '';
    browser.profile = profile;
    browser.send = (method, params, sessionId) => new Promise((resolve, reject) => {
      const id = ++browser._msgId;
      browser._pending.set(id, msg => msg.error ? reject(new Error(method + '：' + msg.error.message)) : resolve(msg.result));
      ws.send(JSON.stringify({ id, method, params: params || {}, sessionId }));
    });
    browser.launchStderr = stderr;
    /* 浏览器级事件：子目标的异常 / 控制台 / 请求都从各自会话上来，scope 由页面维护 */
    ws.addEventListener('message', event => browser._onMessage(event));
    return browser;
  }

  _onMessage(event) {
    let msg;
    try { msg = JSON.parse(event.data); } catch (e) { return; }
    if (msg.id && this._pending.has(msg.id)) {
      const resolve = this._pending.get(msg.id);
      this._pending.delete(msg.id);
      resolve(msg);
      return;
    }
    if (!msg.method) return;
    const page = this.pages.find(p => p.sessionId === msg.sessionId);
    const scope = page ? page.scope : this.scope;
    if (msg.method === 'Runtime.exceptionThrown') {
      const d = msg.params.exceptionDetails || {};
      const text = (d.exception && (d.exception.description || d.exception.value)) || d.text || '未知异常';
      this.clientErrors.push({ scope, text: String(text).split('\n')[0] });
    } else if (msg.method === 'Runtime.consoleAPICalled') {
      const type = msg.params.type;
      if (type !== 'error' && type !== 'warning') return;
      const text = (msg.params.args || []).map(a => a.value !== undefined ? a.value : (a.description || a.type)).join(' ');
      if (type === 'error') this.clientErrors.push({ scope, text });
      else this.warnings = (this.warnings || []).concat([{ scope, text }]);
    } else if (msg.method === 'Log.entryAdded') {
      const entry = msg.params.entry || {};
      if (entry.level !== 'error') return;
      this.clientErrors.push({ scope, text: '[' + (entry.source || 'log') + '] ' + (entry.text || '') });
    } else if (msg.method === 'Network.requestWillBeSent') {
      const url = (msg.params.request || {}).url || '';
      if (!/^(file|data|blob|about|chrome|devtools):/i.test(url)) this.external.push({ scope, url });
    }
  }

  async newPage(url, scope) {
    const created = await this.send('Target.createTarget', { url: 'about:blank' });
    const attached = await this.send('Target.attachToTarget', { targetId: created.targetId, flatten: true });
    const page = new Page(this, created.targetId, attached.sessionId, scope);
    this.pages.push(page);
    await page.send('Runtime.enable');
    await page.send('Page.enable');
    await page.send('Network.enable');
    try { await page.send('Log.enable'); } catch (e) { /* 老版本可能没有 Log 域 */ }
    /* 记下不带 hash / query 的基址：reloadWithHash 靠它拼「整页重载」的 URL */
    if (url) { page.baseUrl = url.split('#')[0].split('?')[0]; await page.navigate(url, scope); }
    return page;
  }

  async close() {
    try { await this.send('Browser.close'); } catch (e) { /* 已经不在了 */ }
    const deadline = Date.now() + 8000;
    while (Date.now() < deadline && this.proc.exitCode === null) await sleep(80);
    if (this.proc.exitCode === null) {
      try { this.proc.kill(); } catch (e) { /* 同上 */ }
      await sleep(300);
    }
    try { this.ws.close(); } catch (e) { /* 同上 */ }
  }
}

class Page {
  constructor(browser, targetId, sessionId, scope) {
    this.browser = browser; this.targetId = targetId; this.sessionId = sessionId; this.scope = scope;
  }
  send(method, params) { return this.browser.send(method, params, this.sessionId); }
  mark(scope) { this.scope = scope; this.browser.scope = scope; }

  async evalRaw(expression, awaitPromise) {
    const result = await this.send('Runtime.evaluate', {
      expression, returnByValue: true, awaitPromise: !!awaitPromise, userGesture: true
    });
    if (result.exceptionDetails) {
      const d = result.exceptionDetails;
      throw new Error('页面执行出错：' + ((d.exception && d.exception.description) || d.text || ''));
    }
    return result.result ? result.result.value : undefined;
  }
  async evalJson(expression) {
    const text = await this.evalRaw('JSON.stringify(' + expression + ')');
    if (typeof text !== 'string') throw new Error('取值为空（undefined）：' + expression.slice(0, 80));
    return JSON.parse(text);
  }

  async navigate(url, scope) {
    if (scope) this.mark(scope);
    await this.send('Page.navigate', { url });
    await this.waitFor('document.readyState === "complete"', WAIT_MS, '页面加载');
    /* 引擎首屏渲染在 load 之后：等外壳（叠卡 / 列表）真的出来 */
    await this.waitFor('!!document.querySelector("' + UI.deck + '") && document.querySelector("' + UI.deck + '").children.length > 0',
      WAIT_MS, '图鉴叠卡建层');
  }

  async reloadWithHash(hash, scope) {
    /* 换一个 query 串强制整页重载 —— 只改 hash 是 hashchange，不算「冷开」 */
    const base = this.baseUrl;
    const url = base + '?r=' + Date.now() + (hash || '');
    await this.navigate(url, scope);
  }

  async waitFor(expression, timeout, label) {
    const deadline = Date.now() + (timeout || WAIT_MS);
    let lastErr = '';
    while (Date.now() < deadline) {
      try {
        if (await this.evalRaw('(function(){try{return !!(' + expression + ')}catch(e){return false}})()')) return true;
      } catch (e) { lastErr = e.message; }
      await sleep(POLL_MS);
    }
    throw new Error('等待超时：' + (label || expression) + (lastErr ? '（' + lastErr + '）' : ''));
  }

  /* 软等待：等的是「该发生的状态变化」。超时本身就是要报的缺陷，
     所以返回 false 交给断言去报（带实际值），不抛错中断整组。 */
  async waitSoft(expression, timeout) {
    try { await this.waitFor(expression, timeout || 4000, '软等待'); return true; }
    catch (e) { return false; }
  }

  async rect(selector) {
    return this.evalJson('(function(){var e=document.querySelector(' + JSON.stringify(selector) + ');'
      + 'if(!e)return null;var b=e.getBoundingClientRect();'
      + 'return {x:b.left+b.width/2,y:b.top+b.height/2,left:b.left,right:b.right,top:b.top,bottom:b.bottom,width:b.width,height:b.height};})()');
  }

  async click(selector) {
    /* 2026-12-13 Mac 第一轮：点击要真的落在目标上。
       原因：卡片有 0.38s 入场动画（translateY 10px）、≥1101px 走 content-visibility:auto 按需布局
       （高度从估算值变成真实值）、hover 还会再位移；元素刚出现时按 getBoundingClientRect 取到的坐标
       可能已经落在按钮外 —— 点击会被「整卡可点」的卡片本体吃掉，收藏类断言（F06/F07/F10）因此偶发失败。
       做法（判据不变，仍派发真实鼠标事件）：
         ① 先把目标滚进视口、取坐标并确认该点命中目标 —— 命中就直接点，**不引入等待**，
            计时类断言（E05「文字立即换 ≤140ms」）不受影响；
         ② 坐标没命中才等布局落定（两帧，120ms 兜底）直到位置稳定且命中；
         ③ 点完用一次性捕获监听核对事件是否真的落在目标上，没落上才重试（最多 3 次）。 */
    const sel = JSON.stringify(selector);
    const hitExpr = (x, y) => '(function(){var e=document.querySelector(' + sel + ');var h=document.elementFromPoint('
      + x + ',' + y + ');return !!(e&&h&&(h===e||e.contains(h)));})()';
    /* 等两帧让布局落定；后台/被遮挡的页面不出帧，所以再挂一个 120ms 兜底，绝不无限等 */
    const settle = 'new Promise(function(res){var done=false;function fin(){if(!done){done=true;res(1);}}'
      + 'requestAnimationFrame(function(){requestAnimationFrame(fin);});setTimeout(fin,120);})';
    for (let attempt = 0; attempt < 3; attempt++) {
      await this.evalRaw('(function(){var e=document.querySelector(' + sel + ');if(e&&e.scrollIntoView)e.scrollIntoView({block:"center"});return 1;})()');
      await this.evalRaw('window.__clickHit=null;document.addEventListener("click",function(ev){var e=document.querySelector(' + sel
        + ');window.__clickHit=!!(e&&(ev.target===e||e.contains(ev.target)));},{capture:true,once:true});1');
      let box = await this.rect(selector);
      if (!box || !box.width || !box.height) throw new Error('点击目标不可见：' + selector);
      if (!(await this.evalRaw(hitExpr(box.x, box.y)))) {
        for (let i = 0; i < 12; i++) {
          await this.evalRaw(settle, true);
          const now = await this.rect(selector);
          if (!now || !now.width || !now.height) { box = now; continue; }
          const steady = !!box && Math.abs(now.x - box.x) < 0.5 && Math.abs(now.y - box.y) < 0.5;
          box = now;
          if (steady && await this.evalRaw(hitExpr(now.x, now.y))) break;
        }
        if (!box || !box.width || !box.height) throw new Error('点击目标不可见：' + selector);
      }
      await this.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y, button: 'none' });
      await this.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', clickCount: 1 });
      await this.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', clickCount: 1 });
      if (await this.evalRaw('window.__clickHit === true')) return;
      await this.evalRaw(settle, true);   /* 没点中：等布局落定再重试 */
    }
  }

  async key(key, vk, code, text) {
    const body = { key, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, code: code || key };
    /* 有 text 才是「会派发字符的 keyDown」——Enter 要它才会触发按钮的原生激活；
       没有 text 只是 rawKeyDown，部分元素收不到默认动作。 */
    await this.send('Input.dispatchKeyEvent', Object.assign({ type: 'keyDown' }, body, text ? { text } : {}));
    await this.send('Input.dispatchKeyEvent', Object.assign({ type: 'keyUp' }, body));
  }

  /* mobile=true 才是手机口径：Chromium 用 overlay 滚动条，clientWidth = 屏宽；
     mobile=false 是桌面窗口，传统滚动条会吃掉 8–15px 布局宽（判溢出必须比 clientWidth，不能比 innerWidth）。 */
  async viewport(width, height, mobile) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width, height: height || VIEW_H, deviceScaleFactor: mobile ? 2 : 1, mobile: !!mobile,
      screenWidth: width, screenHeight: height || VIEW_H
    });
  }
  async clearViewport() { await this.send('Emulation.clearDeviceMetricsOverride'); }

  async reducedMotion(on) {
    await this.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: on ? 'reduce' : 'no-preference' }]
    });
  }

  async clearStorage() {
    await this.evalRaw('(function(){try{localStorage.clear()}catch(e){};return 1})()');
  }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/* ==================== 3. 断言与汇总 ==================== */
const results = [];
let groupCounter = {};
function check(id, label, ok, detail) {
  results.push({ id, label, ok: !!ok, detail: detail || '' });
  console.log((ok ? '  ✓ ' : '  ✗ ') + id + '  ' + label + (detail ? '  —— ' + detail : ''));
  return !!ok;
}
function nextId(group) {
  groupCounter[group] = (groupCounter[group] || 0) + 1;
  return group + String(groupCounter[group]).padStart(2, '0');
}
function eq(group, label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  return check(nextId(group), label, ok, ok ? String(actual) : '期望 ' + JSON.stringify(expected) + '，实得 ' + JSON.stringify(actual));
}
function near(group, label, actual, expected, tolerance) {
  const ok = Math.abs(actual - expected) <= tolerance;
  return check(nextId(group), label, ok, ok ? String(actual) : '期望 ' + expected + '±' + tolerance + '，实得 ' + actual);
}
const wantGroup = g => !ONLY.size || ONLY.has(g);

/* 界面适配层（2026-11-10）
   回归验的是「行为与视觉参数」，不是某一种 DOM 写法。所有与结构绑定的选择器集中在这个对象里，
   换实现时只改这里，断言不用动。典型换法（模板仓库 v2.4.0 的写法）：
     deck/stack: '#atlasStack'，layer: '#atlasStack .ac'，face: '#atlasStack .ac.face'，
     list: '#atlasPanel'，item: '.ap-row'，drawing: 'swap'；count / demo 若不存在，置空后那两条按取不到计红。 */
const UI = {
  deck: '#atlasDeck',
  layer: '#atlasDeck .atlas-layer',
  face: '#atlasDeck .atlas-layer[data-depth="0"]',
  stack: '#atlasStack',
  openBox: '#navBrandBox',
  panel: '#atlasPanel',
  list: '#atlasList',
  item: '.atlas-item',
  count: '#atlasPanelCount',
  demo: '.atlas-demo',
  drawing: 'drawing',
};
/* 叠卡几何：层深、透明度、角度（矩阵反解，读到什么算什么） */
const EX_LAYERS = 'Array.prototype.map.call(document.querySelectorAll("' + UI.layer + '"),function(l,i,all){'
  + 'var cs=getComputedStyle(l),m=new DOMMatrixReadOnly(cs.transform);'
  + 'var d=l.getAttribute("data-depth");'
  + 'return {id:l.getAttribute("data-id")||"",depth:(d===null?all.length-1-i:+d),display:cs.display,'
  + 'opacity:Math.round(parseFloat(cs.opacity)*100)/100,'
  + 'rot:Math.round(Math.atan2(m.b,m.a)*180/Math.PI*100)/100,'
  + 'transform:cs.transform,transition:cs.transitionDuration};})';
const EX_PANEL_OPEN = 'document.querySelector("' + UI.openBox + '").classList.contains("open")';
const EX_CURRENT = 'window.KBAtlas.current()';
/* 溢出判据一律拿 clientWidth 比：innerWidth 含滚动条占的那 8–15px，
   用它当分母会把「内容比布局宽 7px、真的能横向滚」判成没问题（2026-11-08 复核 M 系列实测）。 */
const EX_OVERFLOW = '({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,inner:window.innerWidth})';

const OPA = [1, 0.72, 0.55, 0.4, 0.3];
const fan = (depth, narrow) => -(narrow ? 2 + 3 * depth : 3.5 + 5 * depth);

/* ==================== 4. 用例组 ==================== */

/* A · 1–5 部的层数与顺序（每份站点各开一次页，冷开） */
async function groupA(browser, sites) {
  if (!wantGroup('A')) return;
  console.log('\n[A] 1–5 部：层数、层深顺序、透明度、扇角');
  for (const site of sites) {
    const n = site.n;
    const page = await browser.newPage(pathToFileURL(site.file).href + '#topic=ta1&lang=zh', 'A/' + n + '部');
    try {
      const ids = await page.evalJson('KBAtlas.list().map(function(a){return a.id})');
      eq('A', n + ' 部：注册表读到的图鉴', ids.join(','), ALL_IDS.slice(0, n).join(','));

      const layers = await page.evalJson(EX_LAYERS);
      eq('A', n + ' 部：叠卡层数', layers.length, n);
      const visible = layers.filter(l => l.display !== 'none');
      eq('A', n + ' 部：可见层数', visible.length, n);
      eq('A', n + ' 部：层深顺序（当前 → 登记序）', visible.sort((a, b) => a.depth - b.depth).map(l => l.id).join(','),
        ALL_IDS.slice(0, n).join(','));
      eq('A', n + ' 部：层深取值为 0…n-1 连续无重复',
        visible.map(l => l.depth).sort((a, b) => a - b).join(','),
        Array.from({ length: n }, (_, i) => i).join(','));
      const opacityOk = visible.length === n && visible.every(l => Math.abs(l.opacity - OPA[l.depth]) < 0.015);
      check(nextId('A'), n + ' 部：逐层透明度 1/.72/.55/.4/.3', opacityOk,
        visible.sort((a, b) => a.depth - b.depth).map(l => l.depth + ':' + l.opacity).join(' '));
      eq('A', n + ' 部：当前层 = 当前图鉴', visible.filter(l => l.depth === 0).map(l => l.id).join(','),
        await page.evalRaw(EX_CURRENT));

      /* 扇角：打开面板（.nav-brand.open）逐层量，桌面档 -3.5 起、每层再 -5。
         先断言「还看得见 n 层」再判角度 —— 集合为空时 every() 恒真，会把「叠卡被清空」判成通过。 */
      await page.click(UI.stack);
      await page.waitFor(EX_PANEL_OPEN, 3000, '面板打开');
      await sleep(420);                       /* 等 .34s 的 transform 过渡走完 */
      const fanned = (await page.evalJson(EX_LAYERS)).filter(l => l.display !== 'none');
      eq('A', n + ' 部：打开面板后仍可见 n 层', fanned.length, n);
      const angleOk = fanned.every(l => Math.abs(l.rot - fan(l.depth, false)) <= 0.25);
      check(nextId('A'), n + ' 部：扇角逐层 = -3.5-5×层深（±0.25°）', angleOk,
        fanned.sort((a, b) => a.depth - b.depth).map(l => l.depth + ':' + l.rot).join(' '));
      /* 用模板字符串拼页面代码：选择器里可能带双引号（如 [data-depth="0"]），
         用单引号包选择器才不会把页面代码的字符串截断。 */
      const panel = await page.evalJson(`(function(){var p=document.querySelector('${UI.list}');`
        + `var items=p?p.querySelectorAll('${UI.item}'):[];`
        + `var ce=document.querySelector('${UI.count}');`
        + `var cur=p?p.querySelector('${UI.item}[aria-current="true"]'):null;`
        + 'return {items:items.length,count:ce?ce.textContent.trim():"",'
        + `demo:p?p.querySelectorAll('${UI.demo}').length:0,`
        + 'cur:cur?cur.getAttribute("data-atlas"):null};})()');
      eq('A', n + ' 部：面板项数', panel.items, n);
      eq('A', n + ' 部：面板当前项', panel.cur, 'alp');
      /* 夹具里只有 alp 是正式图鉴，其余四部都标了 demo —— 表头与标签据此长出来 */
      const demoN = n - 1;
      eq('A', n + ' 部：面板表头', panel.count, demoN ? n + ' 部 · ' + demoN + ' 部演示' : n + ' 部');
      eq('A', n + ' 部：演示标签数', panel.demo, demoN);
    } finally {
      await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
    }
  }
}

/* B · 抽牌与换字（在 5 部上做，真实鼠标 + 真实等待） */
async function groupB(browser, sites) {
  if (!wantGroup('B')) return;
  console.log('\n[B] 抽牌动画、换字时机、面板交互（鼠标 / 键盘）');
  const site = sites[sites.length - 1];
  const page = await browser.newPage(pathToFileURL(site.file).href + '#topic=ta1&lang=zh', 'B');
  try {
    /* B1 打开面板 */
    await page.click(UI.stack);
    await page.waitFor(EX_PANEL_OPEN, 3000, '面板打开');
    check(nextId('B'), '点叠卡打开面板', true, '.nav-brand.open');
    eq('B', '打开后 aria-expanded', await page.evalRaw('document.querySelector("' + UI.stack + '").getAttribute("aria-expanded")'), 'true');
    eq('B', '打开后焦点落在当前项', await page.evalRaw('document.activeElement && document.activeElement.getAttribute("data-atlas")'), 'alp');

    /* B2 点第三部：记录换字用时（页面内 MutationObserver，避免 Node 侧轮询误差） */
    await page.evalRaw('(function(){window.__swap={t0:0,dt:-1,drawing:false};'
      + 'var t=document.getElementById("brandShort");'
      + 'var mo=new MutationObserver(function(){if(window.__swap.dt<0&&window.__swap.t0){window.__swap.dt=performance.now()-window.__swap.t0;}});'
      + 'mo.observe(t,{childList:true,characterData:true,subtree:true});'
      + 'window.__swap.t0=performance.now();return 1})()');
    await page.click(UI.item + '[data-atlas="chr"]');
    let sawDrawing = false, anims = [];
    for (let i = 0; i < 40; i++) {
      /* 元素上会同时挂着 CSS 过渡（transform .34s / opacity .3s）与抽牌用的 WAAPI 动画；
         用 transitionProperty 把两者分开，只认 WAAPI 那条的时长。 */
      const state = await page.evalJson(`(function(){var s=document.querySelector('${UI.stack}');`
        + `var l=document.querySelector('${UI.face}');`
        + 'var an=l&&l.getAnimations?l.getAnimations():[];'
        + 'return {drawing:s.classList.contains("' + UI.drawing + '"),anims:an.map(function(a){'
        + 'return {kind:a.transitionProperty?"transition":(a.animationName?"css-anim":"waapi"),'
        + 'dur:Math.round(a.effect.getTiming().duration)};})};})()');
      if (state.drawing) sawDrawing = true;
      if (state.anims && state.anims.length) anims = state.anims;
      if (sawDrawing && anims.some(a => a.kind === 'waapi')) break;
      await sleep(20);
    }
    check(nextId('B'), '抽牌：容器出现 .drawing', sawDrawing);
    const drawAnim = anims.find(a => a.kind === 'waapi');
    check(nextId('B'), '抽牌：WAAPI 动画时长 460ms', !!drawAnim && Math.abs(drawAnim.dur - 460) <= 1,
      anims.map(a => a.kind + ':' + a.dur).join(' ') || '未取到动画');

    await page.waitFor('window.__swap && window.__swap.dt >= 0', 4000, '品牌换字');
    const swap = await page.evalJson('({dt:Math.round(window.__swap.dt)})');
    check(nextId('B'), '换字晚于抽牌起点 400ms（不是先改字）', swap.dt >= 400, swap.dt + 'ms');
    check(nextId('B'), '换字在 1200ms 内完成', swap.dt <= 1200, swap.dt + 'ms');
    eq('B', '换字后字标', await page.evalRaw('document.getElementById("brandShort").textContent'), 'CHR');
    eq('B', '换字后全称', await page.evalRaw('document.getElementById("brandSuffix").textContent'), '查理图鉴');
    eq('B', '换字后 current()', await page.evalRaw(EX_CURRENT), 'chr');

    await sleep(600);
    const after = await page.evalJson(EX_LAYERS);
    eq('B', '落位后层深 0 = 新图鉴', after.filter(l => l.depth === 0).map(l => l.id).join(','), 'chr');
    eq('B', '落位后层深 1 = 上一个（alp）', after.filter(l => l.depth === 1).map(l => l.id).join(','), 'alp');
    check(nextId('B'), '落位后 .drawing 已移除',
      !(await page.evalRaw('document.querySelector("' + UI.stack + '").classList.contains("' + UI.drawing + '")')));
    check(nextId('B'), '选完面板收起', !(await page.evalRaw(EX_PANEL_OPEN)));
    eq('B', '选完焦点交回叠卡', await page.evalRaw('document.activeElement.id'), 'atlasStack');

    /* B3 点当前项：只收起，不重置 */
    await page.click(UI.stack);
    await page.waitFor(EX_PANEL_OPEN, 3000, '面板重开');
    await page.click(UI.item + '[data-atlas="chr"]');
    await sleep(250);
    check(nextId('B'), '点当前项：面板收起', !(await page.evalRaw(EX_PANEL_OPEN)));
    eq('B', '点当前项：图鉴不变', await page.evalRaw(EX_CURRENT), 'chr');

    /* B4 键盘：Esc 收起并交还焦点 */
    await page.click(UI.stack);
    await page.waitFor(EX_PANEL_OPEN, 3000, '面板重开');
    await page.key('Escape', 27, 'Escape');
    await sleep(200);
    check(nextId('B'), 'Esc 收起面板', !(await page.evalRaw(EX_PANEL_OPEN)));
    eq('B', 'Esc 后焦点回叠卡', await page.evalRaw('document.activeElement.id'), 'atlasStack');

    /* B5 键盘：↓ 移动焦点、Enter 选中 */
    await page.click(UI.stack);
    await page.waitFor(EX_PANEL_OPEN, 3000, '面板重开');
    const focus0 = await page.evalRaw('document.activeElement.getAttribute("data-atlas")');
    await page.key('ArrowDown', 40, 'ArrowDown');
    await sleep(120);
    const focus1 = await page.evalRaw('document.activeElement.getAttribute("data-atlas")');
    check(nextId('B'), '↓ 在面板内移动焦点', focus0 !== focus1, focus0 + ' → ' + focus1);
    await page.key('Enter', 13, 'Enter', '\r');
    await page.waitSoft('window.KBAtlas.current() === "' + focus1 + '"', 4000);
    eq('B', 'Enter 选中焦点项', await page.evalRaw(EX_CURRENT), focus1);
  } finally {
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
}

/* C · 深链、前进后退、未知图鉴、旧链接归默认 */
async function groupC(browser, sites) {
  if (!wantGroup('C')) return;
  console.log('\n[C] 深链冷开、前进后退、未知图鉴、旧链接归属');
  const site = sites[sites.length - 1];
  const page = await browser.newPage(pathToFileURL(site.file).href, 'C');
  try {
    await page.clearStorage();
    /* C1 冷开别部深链（换 query 强制整页重载） */
    await page.reloadWithHash('#term=shared-term&atlas=brv&lang=zh', 'C/深链');
    await page.waitFor('document.getElementById("termView") && !document.getElementById("termView").hidden', WAIT_MS, '词条详情');
    eq('C', '深链冷开：当前图鉴', await page.evalRaw(EX_CURRENT), 'brv');
    const bodyBravo = await page.evalRaw('document.getElementById("termView").textContent.indexOf("BBBBB") >= 0');
    check(nextId('C'), '深链冷开：正文属于 brv（含 BBBBB）', bodyBravo);
    eq('C', '深链冷开：字标', await page.evalRaw('document.getElementById("brandShort").textContent'), 'BRV');

    /* C2 站内跳到别部，再后退 / 前进 */
    await page.evalRaw('window.KBAtlas.select("alp")');
    await page.waitSoft('window.KBAtlas.current() === "alp"', 4000);
    eq('C', '站内切库：current()', await page.evalRaw(EX_CURRENT), 'alp');
    await page.evalRaw('history.back()');
    await page.waitSoft('window.KBAtlas.current() === "brv"', 4000);
    eq('C', '后退：回到 brv', await page.evalRaw(EX_CURRENT), 'brv');
    await page.evalRaw('history.forward()');
    await page.waitSoft('window.KBAtlas.current() === "alp"', 4000);
    eq('C', '前进：回到 alp', await page.evalRaw(EX_CURRENT), 'alp');

    /* C3 未知图鉴：不借用别部内容、品牌回落默认 */
    await page.evalRaw('location.hash = "#topic=ta1&atlas=zzz&lang=zh"');
    await page.waitSoft('window.KBAtlas.current() === null', 4000);
    eq('C', '未知图鉴：current() 为 null', await page.evalRaw(EX_CURRENT), null);
    const tip = await page.evalRaw('(document.querySelector("#topicView .empty-tip")||{}).textContent || ""');
    check(nextId('C'), '未知图鉴：页面报「图鉴不存在：zzz」', String(tip).indexOf('图鉴不存在：zzz') >= 0, String(tip).trim().slice(0, 40));
    eq('C', '未知图鉴：品牌回落默认（ALP）', await page.evalRaw('document.getElementById("brandShort").textContent'), 'ALP');
    eq('C', '未知图鉴：不展示任何词条卡', await page.evalRaw('document.querySelectorAll("#topicView .card[data-card]").length'), 0);
    /* 只看"有没有 .card"太弱：把别部数据绑上来但不渲染卡片一样能骗过。这里直接查正文里有没有别部词条名。 */
    /* 只看内容区：body.textContent 会把内联的 ATLAS_LIBRARY 脚本也算进去（那里当然有全部词条名） */
    const zzzText = await page.evalRaw('document.getElementById("topicView").textContent + " " + document.getElementById("termView").textContent');
    check(nextId('C'), '未知图鉴：页面正文不含任何已知词条名',
      ['阿尔法一号', '共享词条甲', '共享词条乙', '布拉沃专有卡'].every(name => String(zzzText).indexOf(name) < 0),
      '含别部词条名=' + ['阿尔法一号', '共享词条甲', '共享词条乙', '布拉沃专有卡'].filter(name => String(zzzText).indexOf(name) >= 0).join(','));

    /* C4 无 atlas 的旧链接归默认图鉴 */
    await page.reloadWithHash('#term=alpha-one', 'C/旧链接');
    await page.waitFor('document.getElementById("termView") && !document.getElementById("termView").hidden', WAIT_MS, '旧链接详情');
    eq('C', '旧链接（无 atlas）归默认图鉴', await page.evalRaw(EX_CURRENT), 'alp');
    eq('C', '旧链接：正文是 alp 的卡', await page.evalRaw('document.getElementById("termView").textContent.indexOf("zetaonly") >= 0'), true);
    /* 口径：旧链接本身保持无 atlas（这样它永远归默认图鉴），但页面内新生成的链接带 atlas */
    eq('C', '旧链接：站内链接已带 atlas', await page.evalRaw('(document.getElementById("navBrand").getAttribute("href")||"").indexOf("atlas=alp") >= 0'), true);
    eq('C', '旧链接：hash 归一到带 lang 的形态', await page.evalRaw('/lang=zh/.test(location.hash)'), true);
  } finally {
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
}

/* D · 窄屏与桌面宽度：无横向溢出、叠卡不出界、面板不出界
   320 / 390 按真机口径测（mobile=true → overlay 滚动条、粗指针 44px 目标）；
   561 / 1440 按桌面窗口测。溢出判据一律 scrollWidth ≤ clientWidth —— 比 innerWidth 严格，
   能抓到「内容比布局宽几个像素、真的能横向滚」这种 innerWidth 口径放过的情况。 */
async function groupD(browser, sites) {
  if (!wantGroup('D')) return;
  console.log('\n[D] 320 / 390（真机口径）/ 561 / 1440（桌面）：横向溢出与叠卡边界');
  const site = sites[sites.length - 1];
  const page = await browser.newPage(pathToFileURL(site.file).href + '#topic=ta1&lang=zh', 'D');
  try {
    await page.clearStorage();
    for (const width of [320, 390, 561, 1440]) {
      const mobile = width <= 480;
      const label = width + 'px' + (mobile ? '（真机）' : '（桌面）');
      await page.viewport(width, VIEW_H, mobile);
      await sleep(260);
      const box = await page.evalJson(EX_OVERFLOW);
      check(nextId('D'), label + '：无横向溢出（scrollWidth ≤ clientWidth）', box.scroll <= box.client,
        'scroll=' + box.scroll + ' client=' + box.client + ' inner=' + box.inner);
      const deck = await page.rect(UI.deck);
      check(nextId('D'), label + '：叠卡不出视口左缘', deck.left >= -0.5, 'left=' + Math.round(deck.left * 10) / 10);
      /* 面板：打开后量边界（绝对定位，越界不一定撑 scrollWidth，必须单独量） */
      await page.click(UI.stack);
      await page.waitFor(EX_PANEL_OPEN, 3000, label + ' 面板打开');
      await sleep(340);
      const panelBox = await page.rect(UI.panel);
      check(nextId('D'), label + '：面板完全在视口内',
        panelBox.left >= -0.5 && panelBox.right <= box.client + 0.5,
        'left=' + Math.round(panelBox.left) + ' right=' + Math.round(panelBox.right) + ' / 布局宽 ' + box.client);
      const openBox = await page.evalJson(EX_OVERFLOW);
      check(nextId('D'), label + '：面板打开时仍无横向溢出', openBox.scroll <= openBox.client,
        'scroll=' + openBox.scroll + ' client=' + openBox.client);
      /* 窄屏扇角是另一套基准：-2 起、每层 -3（先确认层还在，再判角度） */
      if (width <= 560) {
        const fanned = (await page.evalJson(EX_LAYERS)).filter(l => l.display !== 'none');
        eq('D', label + '：面板打开后仍可见 5 层', fanned.length, 5);
        const ok = fanned.every(l => Math.abs(l.rot - fan(l.depth, true)) <= 0.25);
        check(nextId('D'), label + '：窄屏扇角 = -2-3×层深（±0.25°）', ok,
          fanned.sort((a, b) => a.depth - b.depth).map(l => l.depth + ':' + l.rot).join(' '));
      }
      await page.key('Escape', 27, 'Escape');
      await sleep(140);
    }
    /* 桌面窄窗（传统滚动条）单独量一次，作为硬断言：320px 桌面窗口下 clientWidth 只有 305
       （视口 320 − 15px 滚动条），面板若按 300px 固定宽 + left 12 会到 312 —— 能横向滚 7px
       （2026-11-08 修复前实测）。修法是把母版 .atlas-panel 的 max-width 收到 calc(100vw - 32px)，
       本断言防止它再退回去；真机 overlay 滚动条口径不受影响。 */
    await page.viewport(320, VIEW_H, false);
    await sleep(300);
    await page.click(UI.stack);
    await page.waitFor(EX_PANEL_OPEN, 3000, '320px 桌面窗口 面板打开');
    await sleep(340);
    const narrow = await page.evalJson(EX_OVERFLOW);
    const narrowPanel = await page.rect(UI.panel);
    check(nextId('D'), '320px 桌面窗口（传统滚动条）：面板不越界、无横向滚动',
      narrow.scroll <= narrow.client && narrowPanel.right <= narrow.client + 0.5,
      'client=' + narrow.client + ' scroll=' + narrow.scroll + ' 面板右缘=' + Math.round(narrowPanel.right));
    await page.key('Escape', 27, 'Escape');
    await sleep(140);
    await page.clearViewport();
    await sleep(150);
    const finalBox = await page.evalJson(EX_OVERFLOW);
    check(nextId('D'), '恢复视口后仍无横向溢出', finalBox.scroll <= finalBox.client,
      'scroll=' + finalBox.scroll + ' client=' + finalBox.client);
  } finally {
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
}

/* E · 减弱动效：不旋转、不位移、不播抽牌，文字立即换 */
async function groupE(browser, sites) {
  if (!wantGroup('E')) return;
  console.log('\n[E] prefers-reduced-motion: reduce');
  const site = sites[sites.length - 1];
  const page = await browser.newPage(pathToFileURL(site.file).href + '#topic=ta1&lang=zh', 'E');
  try {
    await page.clearStorage();
    await page.reducedMotion(true);
    await page.waitFor('matchMedia("(prefers-reduced-motion: reduce)").matches', 3000, '减弱动效生效');
    await page.evalRaw('location.hash = "#topic=ta1&atlas=alp&lang=zh"');
    await sleep(300);

    const layers = await page.evalJson(EX_LAYERS);
    const noneOk = layers.every(l => l.transform === 'none');
    check(nextId('E'), '静止态：各层 transform 为 none（不旋转）', noneOk,
      layers.map(l => l.depth + ':' + l.transform).join(' '));
    const transOk = layers.every(l => l.transition === '0s');
    check(nextId('E'), '静止态：过渡时长为 0', transOk, layers[0].transition);

    /* 记录换字用时 + 抽牌窗口内的 transform */
    await page.evalRaw('(function(){window.__rm={t0:0,dt:-1,maxRot:0};'
      + 'var t=document.getElementById("brandShort");'
      + 'new MutationObserver(function(){if(window.__rm.dt<0&&window.__rm.t0)window.__rm.dt=performance.now()-window.__rm.t0;})'
      + '.observe(t,{childList:true,characterData:true,subtree:true});'
      + 'window.__rm.t0=performance.now();return 1})()');
    await page.click(UI.stack);
    await page.waitFor(EX_PANEL_OPEN, 3000, '面板打开');
    await page.click(UI.item + '[data-atlas="chr"]');
    /* 减弱动效下 CSS 用 transform:none!important 压住所有变换（层深扇角与抽牌的关键帧都被压住）。
       这里不检查「有没有调 animate()」这类实现细节，只量用户看得见的三件事：转没转、挪没挪、缩没缩。 */
    let maxRot = 0, maxShift = 0, maxScale = 0, sawDrawing = false;
    for (let i = 0; i < 30; i++) {
      const st = await page.evalJson('(function(){var ls=document.querySelectorAll("' + UI.layer + '");'
        + 'var rot=0,shift=0,scale=0;'
        + 'for(var i=0;i<ls.length;i++){var cs=getComputedStyle(ls[i]);var m=new DOMMatrixReadOnly(cs.transform);'
        + 'var a=Math.abs(Math.atan2(m.b,m.a)*180/Math.PI);if(a>rot)rot=a;'
        + 'var s=Math.abs(Math.sqrt(m.a*m.a+m.b*m.b)-1);if(s>scale)scale=s;'
        + 'var t=Math.max(Math.abs(m.e),Math.abs(m.f));if(t>shift)shift=t;}'
        + 'return {rot:Math.round(rot*100)/100,shift:Math.round(shift*10)/10,scale:Math.round(scale*1000)/1000,'
        + 'drawing:document.querySelector("' + UI.stack + '").classList.contains("' + UI.drawing + '")};})()');
      if (st.rot > maxRot) maxRot = st.rot;
      if (st.shift > maxShift) maxShift = st.shift;
      if (st.scale > maxScale) maxScale = st.scale;
      if (st.drawing) sawDrawing = true;
      await sleep(25);
    }
    check(nextId('E'), '抽牌窗口内无旋转（峰值 0°）', maxRot < 0.1, '峰值 ' + maxRot + '°');
    check(nextId('E'), '抽牌窗口内无位移 / 无缩放', maxShift < 0.6 && maxScale < 0.005,
      '位移 ' + maxShift + 'px，缩放偏差 ' + maxScale);
    /* 只报不改：drawAtlasCard() 在减弱动效下仍会加 .drawing 并调 animate()，
       视觉上被 CSS 的 !important 压住（实测峰值 0°）；哪天那条 !important 被删掉就会动起来。 */
    if (sawDrawing) console.log('  · 记录：减弱动效下 .drawing 类仍会被加上（视觉已压住，属实现细节，不改母版）');
    await page.waitFor('window.__rm && window.__rm.dt >= 0', 4000, '减弱动效换字');
    const dt = await page.evalJson('Math.round(window.__rm.dt)');
    check(nextId('E'), '文字立即换（≤140ms）', dt <= 140, dt + 'ms');
    eq('E', '减弱动效下仍正确切库', await page.evalRaw(EX_CURRENT), 'chr');
    await page.reducedMotion(false);
  } finally {
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
}

/* F · 跨图鉴隔离：搜索 / 同 id 不同正文 / 收藏 / 英译回落 / 自测队列 */
async function groupF(browser, sites) {
  if (!wantGroup('F')) return;
  console.log('\n[F] 跨图鉴隔离（搜索、同 id、收藏、英译、自测）');
  const site = sites[sites.length - 1];
  const page = await browser.newPage(pathToFileURL(site.file).href + '#topic=ta1&lang=zh', 'F');
  try {
    await page.clearStorage();
    await page.reloadWithHash('#topic=ta1&q=zetaonly&atlas=alp&lang=zh', 'F/搜索');
    await page.waitFor('!!document.querySelector(".search-meta")', WAIT_MS, '搜索结果');
    const hitsA = await page.evalJson('Array.prototype.map.call(document.querySelectorAll("#topicView .card[data-card]"),function(c){return c.getAttribute("data-card")})');
    eq('F', 'alp 搜 zetaonly：命中 1 条', hitsA.join(','), 'alpha-one');

    await page.reloadWithHash('#topic=tb1&q=zetaonly&atlas=brv&lang=zh', 'F/搜索隔离');
    await page.waitFor('!!document.querySelector(".search-meta")', WAIT_MS, 'brv 搜索结果');
    eq('F', 'brv 搜同一词：0 命中（不跨图鉴）', await page.evalRaw('document.querySelectorAll("#topicView .card[data-card]").length'), 0);
    eq('F', 'brv 0 命中时显示空提示', await page.evalRaw('!!document.querySelector("#topicView .empty-tip")'), true);

    /* 同 id 不同正文 */
    await page.reloadWithHash('#term=shared-term&atlas=alp&lang=zh', 'F/同id甲');
    await page.waitFor('!document.getElementById("termView").hidden', WAIT_MS, 'alp 词条');
    check(nextId('F'), '同 id（alp）：正文含 AAAAA', await page.evalRaw('document.getElementById("termView").textContent.indexOf("AAAAA")>=0'));
    await page.reloadWithHash('#term=shared-term&atlas=brv&lang=zh', 'F/同id乙');
    await page.waitFor('!document.getElementById("termView").hidden', WAIT_MS, 'brv 词条');
    const textB = await page.evalRaw('document.getElementById("termView").textContent');
    check(nextId('F'), '同 id（brv）：正文含 BBBBB 且不含 AAAAA',
      textB.indexOf('BBBBB') >= 0 && textB.indexOf('AAAAA') < 0, 'BBBBB=' + (textB.indexOf('BBBBB') >= 0));

    /* 收藏隔离：必须用**两部都有的同 id 卡**（shared-term）。
       用 alp 独有的卡去数 brv 的已收藏数会天然为 0 —— 键就算不区分图鉴也照样"通过"（复核 M2 实测）。 */
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=zh', 'F/收藏');
    await page.waitFor('!!document.querySelector(\'[data-card="shared-term"] [data-fav]\')', WAIT_MS, 'alp 卡片');
    await page.click('[data-card="shared-term"] [data-fav]');
    await sleep(150);
    eq('F', 'alp 收藏 1 张', await page.evalRaw('document.querySelectorAll(\'[data-fav][aria-pressed="true"]\').length'), 1);
    /* 存储键必须带图鉴 id：只断言"键里含 atlas 名"太弱，直接看真实键名 */
    const keys = await page.evalJson('Object.keys(localStorage)');
    check(nextId('F'), '收藏键按图鉴分开（键名含 alp）', keys.some(k => /fav/i.test(k) && k.indexOf('alp') >= 0), keys.join(' | ').slice(0, 120));

    await page.evalRaw('location.hash = "#topic=tb1&atlas=brv&lang=zh"');
    await page.waitFor('window.KBAtlas.current() === "brv" && !!document.querySelector(\'[data-card="shared-term"]\')', WAIT_MS, 'brv 列表');
    eq('F', 'brv 收藏为 0（互不影响）', await page.evalRaw('document.querySelectorAll(\'[data-fav][aria-pressed="true"]\').length'), 0);
    eq('F', 'brv 里同 id 卡显示未收藏', await page.evalRaw('document.querySelector(\'[data-card="shared-term"] [data-fav]\').getAttribute("aria-pressed")'), 'false');
    await page.evalRaw('location.hash = "#topic=ta1&atlas=alp&lang=zh"');
    await page.waitFor('window.KBAtlas.current() === "alp" && !!document.querySelector(\'[data-card="shared-term"]\')', WAIT_MS, '回 alp 列表');
    eq('F', '回 alp 收藏仍是 1', await page.evalRaw('document.querySelectorAll(\'[data-fav][aria-pressed="true"]\').length'), 1);

    /* 英译：alp 有英文分册，brv 没有 → 回落中文 */
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=en', 'F/英译');
    await page.waitFor('document.documentElement.lang === "en" && !!document.querySelector(\'[data-card="alpha-one"] .card-title\')', WAIT_MS, 'alp 英文列表');
    const titleAlpEn = await page.evalRaw('document.querySelector(\'[data-card="alpha-one"] .card-title\').textContent');
    check(nextId('F'), '英文界面 alp：主名取英文 Alpha One', String(titleAlpEn).trim().indexOf('Alpha One') === 0, String(titleAlpEn).trim());
    await page.evalRaw('location.hash = "#topic=tb1&atlas=brv&lang=en"');
    await page.waitFor('window.KBAtlas.current() === "brv" && !!document.querySelector(\'[data-card="shared-term"] .card-title\')', WAIT_MS, 'brv 英文列表');
    const titleBrvEn = await page.evalRaw('document.querySelector(\'[data-card="shared-term"] .card-title\').textContent');
    check(nextId('F'), '英文界面 brv：无英译时主名回落中文', String(titleBrvEn).trim().indexOf('共享词条乙') === 0, String(titleBrvEn).trim());

    /* 切库清搜索、保留语言 */
    await page.evalRaw('location.hash = "#topic=ta1&q=zetaonly&atlas=alp&lang=en"');
    await page.waitFor('!!document.querySelector(".search-meta")', WAIT_MS, '搜索态');
    await page.evalRaw('window.KBAtlas.select("brv")');
    await page.waitSoft('window.KBAtlas.current() === "brv"', 4000);
    eq('F', '切库清搜索：输入框回空', await page.evalRaw('document.getElementById("searchInput").value'), '');
    eq('F', '切库保留语言：仍是 en', await page.evalRaw('document.documentElement.lang'), 'en');

    /* 自测队列按图鉴重建 */
    await page.reloadWithHash('#practice&atlas=alp&lang=zh', 'F/自测甲');
    await page.waitFor('!!document.getElementById("fCount") && !!document.getElementById("fTerm")', WAIT_MS, 'alp 自测');
    eq('F', 'alp 自测队列 = 当前主题 2 张', await page.evalRaw('document.getElementById("fCount").textContent'), '已会 0 / 2');
    const firstCard = await page.evalRaw('document.getElementById("fTerm").textContent');
    check(nextId('F'), 'alp 自测首卡属于 alp 的词条', ['阿尔法一号', '共享词条甲'].indexOf(String(firstCard)) >= 0, String(firstCard));
    await page.evalRaw('window.KBAtlas.select("dlv")');
    await page.waitSoft('window.KBAtlas.current() === "dlv"', 4000);
    await page.evalRaw('location.hash = "#practice&atlas=dlv&lang=zh"');
    await page.waitFor('!!document.getElementById("fCount")', WAIT_MS, 'dlv 自测');
    eq('F', 'dlv 自测队列按新图鉴重建（1 张）', await page.evalRaw('document.getElementById("fCount").textContent'), '已会 0 / 1');
    eq('F', 'dlv 自测首卡 = delta-one', await page.evalRaw('document.getElementById("fTerm").textContent'), '德尔塔一号');

    /* T33 搜索修复：F 的旧用例只走带 q 的深链；这里用真实输入事件验证三条行为 ——
       正文可搜、名称命中先于正文命中、无匹配时诚实空态。夹具 alpha-two 的「未注公差」只在 sections 里。 */
    await page.reloadWithHash('#topic=ta2&atlas=alp&lang=zh', 'F/搜索回归');
    await page.waitFor('window.KBAtlas.current() === "alp" && document.documentElement.lang === "zh-CN" && !!document.querySelector("#topicView .card[data-card]")', WAIT_MS, 'F/搜索回归-列表');
    async function typeSearch(text, ready) {
      await page.evalRaw('(function(){var i=document.getElementById("searchInput");i.focus();i.select();return 1})()');
      await page.send('Input.insertText', { text });
      await page.waitFor('document.getElementById("searchInput").value === ' + JSON.stringify(text) + ' && ' + ready, WAIT_MS, 'F/输入搜索 ' + text);
    }
    async function searchCardIds() {
      return page.evalJson('Array.prototype.map.call(document.querySelectorAll("#topicView .card[data-card]"),function(c){return c.getAttribute("data-card")})');
    }
    await typeSearch('未注公差', '!!document.querySelector(".search-meta") && document.querySelectorAll("#topicView .card[data-card]").length === 1');
    eq('F', '输入搜正文独有词（未注公差）命中 alpha-two', await searchCardIds(), ['alpha-two']);

    await typeSearch('阿尔法一号', '!!document.querySelector(".search-meta") && /2 条/.test(document.querySelector(".search-meta").textContent)');
    eq('F', '名称命中排在正文命中前（阿尔法一号）', await searchCardIds(), ['alpha-one', 'alpha-two']);

    await typeSearch('zzzznotfound', '!!document.querySelector(".empty-tip") && document.querySelectorAll("#topicView .card[data-card]").length === 0');
    eq('F', '不存在的词如实 0 条并显示空态', await page.evalRaw('!!document.querySelector(".empty-tip") && document.querySelectorAll("#topicView .card[data-card]").length === 0'), true);

    /* 双语收缩（2026-12-20）：英文界面仍可搜中文正文（仅中文板块直接显示中文）与中英文标题；
       夹具 alpha-two 的「未注公差」只在中文 sections（英文视图回退中文），中文标题走 nameZh 保留。 */
    await page.reloadWithHash('#topic=ta2&atlas=alp&lang=en', 'F/英文搜索');
    await page.waitFor('window.KBAtlas.current() === "alp" && document.documentElement.lang === "en" && !!document.querySelector("#topicView .card[data-card]")', WAIT_MS, 'F/英文搜索-列表');
    await typeSearch('未注公差', '!!document.querySelector(".search-meta") && document.querySelectorAll("#topicView .card[data-card]").length === 1');
    eq('F', '英文界面搜中文正文（未注公差）命中 alpha-two（仅中文正文仍参与检索）', await searchCardIds(), ['alpha-two']);
    await typeSearch('阿尔法一号', '!!document.querySelector(".search-meta") && document.querySelectorAll("#topicView .card[data-card]").length === 2');
    eq('F', '英文界面搜中文标题（阿尔法一号）：名称命中仍排在正文命中前', await searchCardIds(), ['alpha-one', 'alpha-two']);
    await typeSearch('Alpha One', '!!document.querySelector(".search-meta") && document.querySelectorAll("#topicView .card[data-card]").length === 2');
    eq('F', '英文界面搜英文标题（Alpha One）：名称命中仍排在正文命中前', await searchCardIds(), ['alpha-one', 'alpha-two']);
  } finally {
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }
}

/* H · 控制台零错误、零外部请求
   不能只读"别的组留下的累计数组"：那样 --only=H 单跑会因为一个页面都没开过而报 0 条、判通过。
   自己开页面、自己走两趟（1 部冷开 + 5 部深链切库），再汇总全程记录。 */
async function groupH(browser, sites) {
  if (!wantGroup('H')) return;
  console.log('\n[H] 控制台与网络（自开页面：1 部冷开 + 5 部切库）');
  const first = sites[0], last = sites[sites.length - 1];

  const p1 = await browser.newPage(pathToFileURL(first.file).href + '#topic=ta1&lang=zh', 'H/1部');
  try {
    eq('H', '1 部站点：current()', await p1.evalRaw(EX_CURRENT), 'alp');
  } finally { await p1.send('Target.closeTarget', { targetId: p1.targetId }).catch(() => {}); }

  const p2 = await browser.newPage(pathToFileURL(last.file).href + '#term=shared-term&atlas=brv&lang=zh', 'H/5部');
  try {
    await p2.waitSoft('window.KBAtlas.current() === "brv"', 4000);
    await p2.clearStorage();
    await p2.reloadWithHash('#topic=tc1&atlas=chr&lang=en', 'H/5部切库');
    await p2.waitSoft('window.KBAtlas.current() === "chr"', 4000);
    eq('H', '5 部站点：切库后 current()', await p2.evalRaw(EX_CURRENT), 'chr');
    /* 切到未知图鉴也是页面路径的一部分：不该产生异常 */
    await p2.evalRaw('location.hash = "#topic=ta1&atlas=nope&lang=zh"');
    await p2.waitSoft('window.KBAtlas.current() === null', 4000);
  } finally { await p2.send('Target.closeTarget', { targetId: p2.targetId }).catch(() => {}); }

  const errors = browser.clientErrors;
  const external = browser.external;
  check(nextId('H'), '全程控制台错误 0 条', errors.length === 0,
    errors.length ? errors.slice(0, 6).map(e => e.scope + '：' + e.text.slice(0, 120)).join(' | ') : '0');
  check(nextId('H'), '全程外部请求 0 条', external.length === 0,
    external.length ? external.slice(0, 6).map(e => e.scope + '：' + e.url.slice(0, 120)).join(' | ') : '0');
  if (browser.warnings && browser.warnings.length) {
    console.log('  · 控制台警告 ' + browser.warnings.length + ' 条（不计失败，仅记录）：'
      + browser.warnings.slice(0, 3).map(w => w.scope + '：' + w.text.slice(0, 100)).join(' | '));
  }

  /* 采集链路自检：往一个一次性空白页里注入一条 console.error 与一个外部请求，
     确认"零错误 / 零外部请求"这两个 0 是"真没发生"，而不是"根本没在记"（复核 M7 实测过这个坑）。
     自检完把这三类记录按标记摘掉，不污染结论。 */
  const MARK = '__selftest__';
  const probe = await browser.newPage(null, 'H/自检');
  try {
    await probe.evalRaw('console.error("' + MARK + '")');
    await probe.evalRaw('(function(){var i=new Image();i.src="http://127.0.0.1:9/' + MARK + '.png";'
      + 'document.body.appendChild(i);return 1})()');
    await sleep(500);
    const caughtErr = browser.clientErrors.some(e => e.text.indexOf(MARK) >= 0);
    const caughtNet = browser.external.some(e => e.url.indexOf(MARK) >= 0);
    const isProbe = e => String(e.text || e.url || '').indexOf(MARK) >= 0
      || String(e.text || e.url || '').indexOf('127.0.0.1:9') >= 0;
    browser.clientErrors = browser.clientErrors.filter(e => !isProbe(e));
    browser.external = browser.external.filter(e => !isProbe(e));
    if (browser.warnings) browser.warnings = browser.warnings.filter(e => !isProbe(e));
    check(nextId('H'), '采集链路自检：注入的 console.error 与外部请求都被抓到', caughtErr && caughtNet,
      '错误=' + caughtErr + '，外部请求=' + caughtNet);
  } finally {
    await probe.send('Target.closeTarget', { targetId: probe.targetId }).catch(() => {});
  }
}


/* ==================== [I] 合集首页（2026-11-16 新增） ====================
   默认入口从「默认图鉴列表」改成「首页」以后，入口本身也要有断言：
   单部跳过、多部落首页、点卡进入、面板首项回主页、后退、深链直达。 */
async function groupI(browser, sites) {
  if (!wantGroup('I')) return;
  console.log('\n[I] 合集首页（单部跳过 / 多部落首页 / 点卡 / 回主页 / 后退 / 深链）');
  const single = sites[0], multi = sites[sites.length - 1];

  const p0 = await browser.newPage(pathToFileURL(single.file).href, 'I/单部');
  try {
    await p0.waitSoft('window.KBAtlas && KBAtlas.current()', 4000);
    eq('I', '单部站点：裸链跳过首页', await p0.evalRaw('document.body.classList.contains("is-home")'), false);
    eq('I', '单部站点：直接进列表', await p0.evalRaw('document.querySelectorAll("#topicView .card").length > 0'), true);
  } finally { await p0.send('Target.closeTarget', { targetId: p0.targetId }).catch(() => {}); }

  const p = await browser.newPage(pathToFileURL(multi.file).href, 'I/多部');
  try {
    await p.waitSoft('document.body.classList.contains("is-home") && document.querySelectorAll(".home-card").length === ' + sites.length, 5000);
    eq('I', '多部站点：裸链落首页', await p.evalRaw('document.body.classList.contains("is-home")'), true);
    eq('I', '首页卡片数 = 图鉴数', await p.evalRaw('document.querySelectorAll(".home-card").length'), sites.length);
    eq('I', '首页不渲染词条卡', await p.evalRaw('document.querySelectorAll("#topicView .card").length'), 0);

    const secondId = await p.evalRaw('document.querySelectorAll(".home-card")[1].getAttribute("data-atlas-card")');
    const initialHash = await p.evalRaw('location.hash');
    await p.evalRaw('document.querySelectorAll(".home-card")[1].click()');
    await p.waitSoft('!document.body.classList.contains("is-home")', 5000);
    eq('I', '点第二张卡进入对应图鉴', await p.evalRaw('KBAtlas.current()'), secondId);
    eq('I', '进入后 hash 带该部默认主题', await p.evalRaw('/topic=/.test(location.hash)'), true);

    await p.evalRaw('document.getElementById("atlasStack").click()');
    await p.waitSoft('document.getElementById("atlasPanel").classList.contains("open")', 3000);
    eq('I', '面板首项是「回到主页」', await p.evalRaw('document.querySelector(".atlas-panel").firstElementChild.id'), 'atlasHomeBtn');
    await p.evalRaw('document.getElementById("atlasHomeBtn").click()');
    await p.waitSoft('document.body.classList.contains("is-home")', 5000);
    eq('I', '面板「回到主页」回首页', await p.evalRaw('document.body.classList.contains("is-home")'), true);

    await p.evalRaw('history.back()');
    await p.waitSoft('!document.body.classList.contains("is-home")', 5000);
    const backHash = await p.evalRaw('location.hash');
    eq('I', '后退回到上一视图', backHash !== initialHash && /topic=/.test(backHash), true);

    await p.reloadWithHash('#term=shared-term&atlas=brv&lang=zh', 'I/深链');
    await p.waitSoft('!document.body.classList.contains("is-home") && !!document.querySelector("[data-close], .detail-title, #termView:not([hidden])")', 5000).catch(() => {});
    eq('I', '深链直达，不经过首页', await p.evalRaw('document.body.classList.contains("is-home")'), false);
  } finally { await p.send('Target.closeTarget', { targetId: p.targetId }).catch(() => {}); }
}

/* ==================== 4.x T: T32 返工 — 材料图鉴「工程图技术要求（参考）」独立参考框 ====================
   只读正式 content/ 的真实 mat 库，在自有临时目录重建站点；不改正式 dist/ 与母版。
   判据来源：docs/plans/2026-12-17-T32-材料图鉴技术要求参考块返工-任务书.md §4。
   断言只限定在 #termView 内：其它区域也可能有 copy-btn（如 AI prompt 区）。 */
const T32_SITE_FIXTURE_TAG = 'atlas-t32-';
const T32_TITLES = {
  zh: { m42: 'M42 超硬高速钢', ntc: 'NTC 热敏陶瓷', ptc: 'PTC 热敏陶瓷', 'quartz-crystal': '石英晶体', overview: '材料知识图鉴总览', yg8: 'YG8 硬质合金', 'silicon-steel': '硅钢片', 'zg310-570': 'ZG310-570 铸钢' },
  en: { m42: 'M42 Cobalt Super High-Speed Steel', ntc: 'NTC Thermistor Ceramic', ptc: 'PTC Thermistor Ceramic', 'quartz-crystal': 'Quartz Crystal', overview: 'Overview', yg8: 'YG8 Cemented Carbide', 'silicon-steel': 'Silicon Steel (electrical steel)', 'zinc-oxide': 'Zinc Oxide', emc: 'EMC Epoxy Molding Compound', geotextile: 'Geotextile', 'pp-honeycomb-panel': 'PP Honeycomb Panel', 'zg310-570': 'ZG310-570 Cast Steel' }
};
/* 任务书 §3.3 的 m42 中文完整样例（逐字符，末尾无换行）。 */
const T32_M42_ZH_SAMPLE = [
  "工程图技术要求（参考）",
  "",
  "1. 热处理：淬火＋回火，硬度 HRC66~69（刀具天花板档）；脱碳敏感，加热保护按工艺",
  "2. 公差：未注线性尺寸公差按 GB/T 1804-2000 的 m 级",
  "3. 表面处理：刃口磨削按工艺（磨削性差）；成品发黑/发蓝防锈",
  "4. 毛坯与模具：棒料/锻件机加工——多做成小刀具或焊接刀片",
  "5. 检验：淬回火硬度抽检（GB/T 230.1-2018 洛氏）；脱碳层按批核对",
  "",
  "具体零件按功能与载荷确定，本节为常用起点。"
].join('\n');
const T32_M42_ZH_SHA = '629330b4955cf77a3ef81452ab522618c69a0aa8a724a57ed1c2cd6e66f62fe2';
const T32_M42_EN_SHA = 'ad61b978e5acde3d2fd778abeed5eea1d5844cbf6ee339608ba620d676dab0f2';
/* 改前快照（tmp/T32/legacy-baseline.json，由本轮改模板前取得）：四页的 4 个非目标节 outerHTML。 */
const T32_LEGACY_BASELINE = {
  "m42/zh": [
    {
      "heading": "钴把硬度顶到刀具天花板",
      "target": false,
      "len": 281,
      "sha": "e95b6b448c793163cb13e28c082bf86a31c2b9aba499ebce3642ef81449ee5ee"
    },
    {
      "heading": "高硬度的代价是脆",
      "target": false,
      "len": 261,
      "sha": "dc2c3ccfa4ff882619df7ee79d4a339286130237e77f3d429fc1d2b1837d8c33"
    },
    {
      "heading": "与硬质合金的分界",
      "target": false,
      "len": 273,
      "sha": "759d1626cda65081e157416bf2e5b4051ddac7d369c4c249a4f1385ab90d9feb"
    },
    {
      "heading": "热处理与刃磨",
      "target": false,
      "len": 249,
      "sha": "1f56e146b8d81c957eaf07982bb910f4417fcc64e902517e8a1fb1be40cacf53"
    }
  ],
  "m42/en": [
    {
      "heading": "Cobalt Pushes Hardness to the Tool Ceiling",
      "target": false,
      "len": 886,
      "sha": "1e724de4626aed0281df4b6e0aab959be9a5e2c96afb33a5c59348102b77d77e"
    },
    {
      "heading": "The Price of High Hardness Is Brittleness",
      "target": false,
      "len": 910,
      "sha": "2b75b455771ec374b1852b0c6d3aabf34d93862a6254b33d323e05bf04109bd7"
    },
    {
      "heading": "The Boundary with Cemented Carbide",
      "target": false,
      "len": 901,
      "sha": "df94834484265cbc5f95d38be5cc1cdecc9958f4eb7f3bdf56a97971c5e87390"
    },
    {
      "heading": "Heat Treatment and Edge Grinding",
      "target": false,
      "len": 887,
      "sha": "27fbd3c943e9c516a19b0ad50483a0fb513d528d02f693610b1157c7b36e1a2c"
    }
  ],
  "quartz-crystal/en": [
    {
      "heading": "The cut decides everything",
      "target": false,
      "len": 924,
      "sha": "7945b85a5f6882277369c6b121657e587afcb0f059c4a67f98d66e3a0639dc26"
    },
    {
      "heading": "Why it is a time and frequency reference",
      "target": false,
      "len": 994,
      "sha": "bfbbd12a967655f80ab2f5bd3a246c36f9be5b68000abc8026c09fc6eb46e208"
    },
    {
      "heading": "Boundaries",
      "target": false,
      "len": 851,
      "sha": "49bb0c21f532798874cf6b793336a0ee68bf1676cc227a8381e9b2f3a01744a3"
    },
    {
      "heading": "Which numbers matter in selection",
      "target": false,
      "len": 838,
      "sha": "344417d7c4102f051000c47b6a207657fce66d4171f2febe5cbd396f73fa0b56"
    }
  ],
  "geotextile/en": [
    {
      "heading": "Nonwoven Web Forming and Reverse Filtration",
      "target": false,
      "len": 932,
      "sha": "0732b47e89d3028976bdf42b2468bdaae40f949611bdaa0e9f26c80f93dcd2ec"
    },
    {
      "heading": "Reverse Filtration, Separation and Reinforcement in One",
      "target": false,
      "len": 1184,
      "sha": "eccc5b6f82740e728bc7251f074725ce348a2b4e498a0bb00144a94f326f48be"
    },
    {
      "heading": "Designing the Equivalent Opening Size",
      "target": false,
      "len": 1007,
      "sha": "16c829ae0c58c2f03fcb222270f2ac0f6572a9c7ab7c95dc07d4a4282cd4502d"
    },
    {
      "heading": "Materials and Weather Resistance",
      "target": false,
      "len": 998,
      "sha": "413c38020a42aad187ff2151d3d7ca98050dee9a1501457c17aa6fae6f63f59f"
    }
  ]
};
function t32Sha(x) { return crypto.createHash('sha256').update(String(x), 'utf8').digest('hex'); }
function t32Pairs(obj) { return Object.keys(obj).sort().map(function(k){ return [k, obj[k]]; }); }
function t32Hist(obj, k) { return Object.prototype.hasOwnProperty.call(obj, k) ? obj[k] : 0; }

/* ---- 与模板独立的数据模型：从 parseKnowledgeDir 的 sections 生成期望，不复用模板代码。 ---- */
function t32NodeHit(h) {
  var s = String(h == null ? '' : h).trim();
  return s === '工程图技术要求（参考）' || /requirements\s*\(reference\)/i.test(s);
}
function t32NodeClean(raw) {
  return String(raw == null ? '' : raw)
    .replace(/\*\*([\s\S]*?)\*\*/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\x60([^\x60]*)\x60/g, '$1')
    .replace(/\x60/g, '')
    .trim();
}
function t32NodeModel(section) {
  var items = [], notes = [];
  var paras = (section && section.paras) || [];
  for (var i = 0; i < paras.length; i++) {
    var raw = String(paras[i] == null ? '' : paras[i]);
    var trimmed = raw.replace(/^\s+|\s+$/g, '');
    if (!trimmed) continue;
    var bm = /^[-*+]\s+([\s\S]*)$/.exec(trimmed);
    if (bm) {
      var lm = /^\*\*([\s\S]+?)\*\*([\s\S]*)$/.exec(bm[1]);
      if (lm) {
        var label = t32NodeClean(lm[1]).trim();
        if (label) items.push({ label: label, text: t32NodeClean(lm[2]).trim() });
        else items.push({ label: '', text: t32NodeClean(bm[1]).trim() });
      } else {
        items.push({ label: '', text: t32NodeClean(bm[1]).trim() });
      }
    } else {
      var note = t32NodeClean(trimmed);
      if (note) notes.push(note);
    }
  }
  return { items: items, notes: notes };
}
function t32NodeExpected(section) {
  var m = t32NodeModel(section);
  var out = [t32NodeClean(section.h).trim()];
  if (m.items.length) out.push(m.items.map(function(it, i){ return (i + 1) + '. ' + it.label + it.text; }).join('\n'));
  if (m.notes.length) out.push(m.notes.join('\n\n'));
  return out.join('\n\n');
}
function t32Audit(terms) {
  var st = { terms: terms.length, totalSections: 0, hitSections: 0, hitCards: 0, multiHitCards: 0, nonTargetSections: 0,
    bullets: 0, notes: 0, noLabel: 0, emptyLabel: 0, hitWithItems: 0, hitWithNotes: 0,
    itemHist: {}, noteHist: {}, titles: {}, backtickCards: [], noise: [], noiseHits: 0, noHitIds: [] };
  for (var ti = 0; ti < terms.length; ti++) {
    var t = terms[ti]; var hitCount = 0;
    for (var si = 0; si < t.sections.length; si++) {
      var s = t.sections[si]; st.totalSections++;
      if (t32NodeHit(s.h)) {
        hitCount++; st.hitSections++;
        var m = t32NodeModel(s);
        st.bullets += m.items.length; st.notes += m.notes.length;
        if (m.items.length) st.hitWithItems++;
        if (m.notes.length) st.hitWithNotes++;
        st.itemHist[m.items.length] = (st.itemHist[m.items.length] || 0) + 1;
        st.noteHist[m.notes.length] = (st.noteHist[m.notes.length] || 0) + 1;
        st.titles[s.h] = (st.titles[s.h] || 0) + 1;
        for (var pi = 0; pi < s.paras.length; pi++) {
          var l = String(s.paras[pi] == null ? '' : s.paras[pi]).trim(); if (!l) continue;
          var bm = /^[-*+]\s+([\s\S]*)$/.exec(l); if (!bm) continue;
          var lm = /^\*\*([\s\S]+?)\*\*([\s\S]*)$/.exec(bm[1]);
          if (!lm) st.noLabel++;
          else if (!t32NodeClean(lm[1]).trim()) st.emptyLabel++;
        }
        if (String(s.paras.join('\n')).indexOf('\x60') >= 0) st.backtickCards.push(t.id);
      } else {
        st.nonTargetSections++;
        var hh = String(s.h == null ? '' : s.h);
        if (/reference|requirement/i.test(hh)) { st.noise.push(t.id + ' :: ' + hh); if (t32NodeHit(hh)) st.noiseHits++; }
      }
    }
    if (hitCount === 0) st.noHitIds.push(t.id);
    if (hitCount > 1) st.multiHitCards++;
    if (hitCount > 0) st.hitCards++;
  }
  st.backtickCards.sort(); st.noise.sort(); st.noHitIds.sort();
  return st;
}
function t32FindTerm(terms, id) { for (var i = 0; i < terms.length; i++) if (terms[i].id === id) return terms[i]; return null; }
function t32SectionCfg(lang, id, terms) {
  var t = t32FindTerm(terms, id); if (!t) throw new Error('T32：找不到词条 ' + lang + '/' + id);
  var hits = []; for (var i = 0; i < t.sections.length; i++) if (t32NodeHit(t.sections[i].h)) hits.push(t.sections[i]);
  if (hits.length !== 1) throw new Error('T32：' + lang + '/' + id + ' 命中节数=' + hits.length);
  var sec = hits[0], m = t32NodeModel(sec);
  return { lang: lang, id: id, expectedTitle: (T32_TITLES[lang] || {})[id] || '', heading: t32NodeClean(sec.h).trim(),
    copyWord: lang === 'zh' ? '复制' : 'Copy', toast: lang === 'zh' ? '已复制' : 'Copied',
    items: m.items, notes: m.notes, labelCount: m.items.filter(function(x){ return !!x.label; }).length,
    expected: t32NodeExpected(sec) };
}
function t32ShieldExpected(lb, key) {
  var arr = lb[key] || [];
  return arr.filter(function(x){ return !x.target; }).map(function(x){ return [x.heading, x.len, x.sha]; });
}

/* ---- 浏览器内探针（toString 注入，ES5，不引用 Node 闭包） ---- */
function t32SectionProbe() {
  var view = document.getElementById('termView');
  function all(root, sel) { return root ? Array.prototype.slice.call(root.querySelectorAll(sel)) : []; }
  function rr(e) { if (!e) return null; var r = e.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; }
  function shape(n) { return n.tagName.toLowerCase() + (n.className ? '.' + String(n.className).trim().replace(/\s+/g, '.') : ''); }
  var secs = all(view, '.doc-sec');
  var boxes = all(view, '.req-box');
  var box = boxes.length === 1 ? boxes[0] : null;
  var head = box ? box.querySelector('.req-head') : null;
  var h3 = head ? head.querySelector('h3') : null;
  var b = head ? head.querySelector('.copy-btn') : null;
  var body = box ? box.querySelector('.req-body') : null;
  var ols = box ? all(box, 'ol.req-list') : [];
  var ol = ols.length === 1 ? ols[0] : null;
  var lis = ol ? Array.prototype.filter.call(ol.children, function(n){ return n.tagName === 'LI'; }) : [];
  var labels = box ? all(box, 'strong.req-label') : [];
  var notes = box ? all(box, '.req-note') : [];
  var titleEl = document.getElementById('readingTitle');
  var cs = box ? getComputedStyle(box) : null;
  var hs = head ? getComputedStyle(head) : null;
  var h3s = h3 ? getComputedStyle(h3) : null;
  var bs = b ? getComputedStyle(b) : null;
  var bds = body ? getComputedStyle(body) : null;
  var os = ol ? getComputedStyle(ol) : null;
  var li0 = lis.length ? getComputedStyle(lis[0]) : null;
  var lab0 = labels.length ? getComputedStyle(labels[0]) : null;
  var note0 = notes.length ? getComputedStyle(notes[0]) : null;
  var probe = document.createElement('span');
  probe.style.color = 'var(--brand)'; probe.style.position = 'absolute'; probe.style.left = '-9999px';
  document.body.appendChild(probe); var brandRgb = getComputedStyle(probe).color; probe.parentNode.removeChild(probe);
  return {
    termViewVisible: !!(view && !view.hidden),
    title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : '',
    vw: window.innerWidth, bodySW: document.body.scrollWidth, docSW: document.documentElement.scrollWidth,
    coarse: matchMedia('(any-pointer: coarse)').matches, brandRgb: brandRgb,
    totalSections: secs.length, reqBoxCount: boxes.length,
    reqHeadCount: all(view, '.req-head').length, reqBodyCount: all(view, '.req-body').length,
    reqListCount: all(view, 'ol.req-list').length, reqLabelCount: all(view, 'strong.req-label').length,
    reqNoteCount: all(view, '.req-note').length, reqSecBtnCount: view ? view.querySelectorAll('.doc-sec .copy-btn').length : 0,
    oldHeadCount: view ? view.querySelectorAll('.doc-sec-head').length : 0,
    boxClass: box ? box.className : '', boxIsTarget: !!(box && box.classList.contains('doc-sec') && box.classList.contains('req-box')),
    h3CountInHead: head ? head.querySelectorAll('h3').length : 0,
    heading: h3 ? h3.textContent : '', buttonText: b ? b.textContent.trim() : '',
    buttonType: b ? b.getAttribute('type') : null, dataCopy: b ? b.getAttribute('data-copy') : null,
    headParentIsBox: !!(head && box && head.parentNode === box), bodyParentIsBox: !!(body && box && body.parentNode === box),
    buttonInHead: !!(b && head && b.parentNode === head && h3 && b.previousElementSibling === h3),
    buttonAfterH3: !!(b && h3 && h3.nextElementSibling === b),
    olParentIsBody: !!(ol && body && ol.parentNode === body), olTag: ol ? ol.tagName.toLowerCase() : '',
    olStartAttr: ol ? ol.getAttribute('start') : null,
    listStyleType: os ? os.listStyleType : '', listStylePosition: os ? os.listStylePosition : '',
    liCount: lis.length, labelCount: labels.length, noteCount: notes.length, liTexts: lis.map(function(n){ return n.textContent; }), liHtml: lis.map(function(n){ return n.innerHTML; }),
    labelTexts: labels.map(function(n){ return n.textContent; }),
    labelAllStrong: labels.every(function(n){ return n.tagName === 'STRONG'; }),
    strongAllCount: box ? box.querySelectorAll('li strong').length : 0,
    noteTexts: notes.map(function(n){ return n.textContent; }),
    noteParentAllBody: !!body && notes.length > 0 && notes.every(function(n){ return n.parentNode === body; }),
    noteTagAllP: notes.length > 0 && notes.every(function(n){ return n.tagName === 'P'; }),
    bodyChildren: body ? Array.prototype.map.call(body.children, shape) : [],
    h3Clipped: !!(h3 && (h3.scrollWidth > h3.clientWidth + 1 || h3.scrollHeight > h3.clientHeight + 1)),
    btnClipped: !!(b && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1)),
    liOverflow: lis.some(function(n){ return n.scrollWidth > n.clientWidth + 1; }),
    olOverflow: !!(ol && ol.scrollWidth > ol.clientWidth + 1),
    bodyOverflow: !!(body && body.scrollWidth > body.clientWidth + 1),
    noteOverflow: notes.some(function(n){ return n.scrollWidth > n.clientWidth + 1; }),
    boxOverflowX: !!(box && box.scrollWidth > box.clientWidth + 1),
    sections: secs.map(function(n){ var t = n.querySelector('h3'); return { heading: t ? t.textContent : '', className: n.className, html: n.outerHTML }; }),
    rects: {
      box: rr(box), parent: rr(box ? box.parentElement : null), head: rr(head), h3: rr(h3), btn: rr(b), body: rr(body),
      ol: rr(ol), lis: lis.map(rr), notes: notes.map(rr)
    },
    styles: {
      box: cs ? { borderTopWidth: cs.borderTopWidth, borderTopStyle: cs.borderTopStyle, borderTopColor: cs.borderTopColor, borderRadius: cs.borderRadius, backgroundColor: cs.backgroundColor } : null,
      head: hs ? { display: hs.display, alignItems: hs.alignItems, paddingTop: hs.paddingTop, paddingRight: hs.paddingRight, paddingBottom: hs.paddingBottom, paddingLeft: hs.paddingLeft, backgroundColor: hs.backgroundColor, borderBottomWidth: hs.borderBottomWidth, borderBottomStyle: hs.borderBottomStyle, borderBottomColor: hs.borderBottomColor } : null,
      h3: h3s ? { fontSize: h3s.fontSize, lineHeight: h3s.lineHeight, fontWeight: h3s.fontWeight, flexGrow: h3s.flexGrow, flexShrink: h3s.flexShrink, minWidth: h3s.minWidth, marginTop: h3s.marginTop, marginBottom: h3s.marginBottom } : null,
      btn: bs ? { fontSize: bs.fontSize, lineHeight: bs.lineHeight, height: bs.height, paddingTop: bs.paddingTop, paddingRight: bs.paddingRight, paddingBottom: bs.paddingBottom, paddingLeft: bs.paddingLeft } : null,
      body: bds ? { paddingTop: bds.paddingTop, paddingRight: bds.paddingRight, paddingBottom: bds.paddingBottom, paddingLeft: bds.paddingLeft } : null,
      ol: os ? { display: os.display, listStyleType: os.listStyleType, listStylePosition: os.listStylePosition, paddingLeft: os.paddingLeft, marginTop: os.marginTop, marginBottom: os.marginBottom, fontSize: os.fontSize, lineHeight: os.lineHeight } : null,
      li: li0 ? { fontSize: li0.fontSize, lineHeight: li0.lineHeight, paddingLeft: li0.paddingLeft, marginTop: li0.marginTop } : null,
      label: lab0 ? { fontWeight: lab0.fontWeight, color: lab0.color } : null,
      note: note0 ? { fontSize: note0.fontSize, lineHeight: note0.lineHeight, marginTop: note0.marginTop, marginBottom: note0.marginBottom, color: note0.color } : null
    }
  };
}
function t32StubSuccess() {
  window.__t32Clipboard = null;
  var fake = { writeText: function(t){ window.__t32Clipboard = t; return Promise.resolve(); } };
  try { Object.defineProperty(navigator, 'clipboard', { value: fake, configurable: true }); } catch (e) {}
  if (!(navigator.clipboard && navigator.clipboard.writeText === fake.writeText)) {
    try { Object.defineProperty(Navigator.prototype, 'clipboard', { get: function(){ return fake; }, configurable: true }); } catch (e2) {}
  }
  var t = document.getElementById('toast');
  if (t) { t.classList.remove('show'); t.textContent = ''; }
  return { ok: !!(navigator.clipboard && navigator.clipboard.writeText === fake.writeText) };
}
function t32ReadSuccess() {
  var t = document.getElementById('toast');
  return { clip: window.__t32Clipboard, toast: t ? t.textContent : '', show: !!(t && t.classList.contains('show')) };
}
function t32StubReject() {
  window.__t32Clipboard = null;
  var fake = { writeText: function(){ return Promise.reject(new Error('T32 deny')); } };
  try { Object.defineProperty(navigator, 'clipboard', { value: fake, configurable: true }); } catch (e) {}
  window.__t32OrigExec = document.execCommand;
  document.execCommand = function(){ throw new Error('T32 deny'); };
  var t = document.getElementById('toast');
  if (t) { t.classList.remove('show'); t.textContent = ''; }
  return 1;
}
function t32RestoreExec() {
  if (window.__t32OrigExec) { document.execCommand = window.__t32OrigExec; delete window.__t32OrigExec; }
  return 1;
}
function t32ProbeFailure() {
  var t = document.getElementById('toast');
  return { toast: t ? t.textContent : '', show: !!(t && t.classList.contains('show')),
    btn: !!document.querySelector('#termView .req-head .copy-btn'),
    box: !!document.querySelector('#termView .req-box'),
    alive: !!(document.getElementById('termView') && !document.getElementById('termView').hidden) };
}
function t32FocusState() {
  var b = document.querySelector('#termView .req-head .copy-btn'); if (!b) return { exists: false };
  var cs = getComputedStyle(b);
  return { exists: true, active: document.activeElement === b, focusVisible: !!(b.matches && b.matches(':focus-visible')),
    outlineStyle: cs.outlineStyle, outlineWidth: cs.outlineWidth, outlineColor: cs.outlineColor, outlineOffset: cs.outlineOffset };
}
function t32ButtonState() {
  var b = document.querySelector('#termView .req-head .copy-btn'); if (!b) return null;
  var cs = getComputedStyle(b);
  return { color: cs.color, borderTopColor: cs.borderTopColor, backgroundColor: cs.backgroundColor };
}
function t32PrintState() {
  var box = document.querySelector('#termView .req-box'); if (!box) return null;
  var head = box.querySelector('.req-head'); var b = box.querySelector('.copy-btn');
  return { boxBg: getComputedStyle(box).backgroundColor, headBg: head ? getComputedStyle(head).backgroundColor : '',
    btnDisplay: b ? getComputedStyle(b).display : '', boxBorder: getComputedStyle(box).borderTopColor };
}
async function t32Touch(p, on) { await p.send('Emulation.setTouchEmulationEnabled', { enabled: !!on, maxTouchPoints: on ? 5 : 1 }); }
async function t32Probe(p) { return p.evalJson('(' + t32SectionProbe.toString() + ')()'); }
async function t32Open(p, id, lang, label) {
  await p.evalRaw('location.hash = ' + JSON.stringify('#term=' + id + '&atlas=mat&lang=' + lang));
  var ready = 'location.hash.indexOf(' + JSON.stringify('term=' + id) + ') >= 0 && location.hash.indexOf(' + JSON.stringify('lang=' + lang) + ') >= 0'
    + ' && !document.getElementById("termView").hidden && !!document.querySelector("#termView .doc-sec")'
    + ' && !!document.getElementById("readingTitle") && document.getElementById("readingTitle").textContent.indexOf(' + JSON.stringify(T32_TITLES[lang][id]) + ') >= 0';
  try { await p.waitFor(ready, 8000, label); }
  catch (e) {
    await p.reloadWithHash('#term=' + id + '&atlas=mat&lang=' + lang, label);
    await p.waitFor(ready, WAIT_MS, label);
  }
  await p.waitSoft('!!document.querySelector("#termView .doc-sec")', 2500);
}
async function t32VerifyCopyCard(p, tag, cfg) {
  var info = await t32Probe(p);
  var copy = info.dataCopy == null ? '' : info.dataCopy;
  var numLines = copy.split('\n').filter(function(l){ return /^\d+\. /.test(l); });
  var expectNum = cfg.items.map(function(it, i){ return (i + 1) + '. ' + it.label + it.text; });
  var expectLabels = cfg.items.filter(function(it){ return !!it.label; }).map(function(it){ return it.label; });
  var expectChildren = ['ol.req-list'];
  for (var ni = 0; ni < cfg.notes.length; ni++) expectChildren.push('p.req-note');
  eq('T', tag + '：进入真实词条视图，页头是当前语言该词条', [info.termViewVisible, info.title.indexOf(cfg.expectedTitle) >= 0], [true, true]);
  eq('T', tag + '：恰 1 个 .doc-sec.req-box（保留 doc-sec 类），旧 .doc-sec-head=0', [info.reqBoxCount, info.boxIsTarget, info.oldHeadCount], [1, true, 0]);
  eq('T', tag + '：恰 1 个 .req-head/.req-body/ol.req-list/.req-head .copy-btn', [info.reqHeadCount, info.reqBodyCount, info.reqListCount, info.reqSecBtnCount], [1, 1, 1, 1]);
  eq('T', tag + '：head/body 直属参考框，h3 唯一，按钮在 h3 之后同属 head（type=button）', [info.headParentIsBox, info.bodyParentIsBox, info.h3CountInHead, info.buttonAfterH3, info.buttonInHead, info.buttonType], [true, true, 1, true, true, 'button']);
  eq('T', tag + '：框内 h3 文字为该语言原文标题', info.heading, cfg.heading);
  eq('T', tag + '：按钮单行文案=当前语言', info.buttonText, cfg.copyWord);
  eq('T', tag + '：真 ol.req-list，从 1 起（无 start 属性），计算样式 decimal/outside', [info.olTag, info.olStartAttr, info.listStyleType, info.listStylePosition], ['ol', null, 'decimal', 'outside']);
  eq('T', tag + '：li 数=' + cfg.items.length + '，label 数=' + cfg.labelCount + '，真 strong 且只有标签条内有 strong', [info.liCount, info.labelCount, info.strongAllCount, info.labelAllStrong], [cfg.items.length, cfg.labelCount, cfg.labelCount, true]);
  eq('T', tag + '：逐条 li.textContent = 标签原文（去粗体标记）+ 正文原文', info.liTexts, cfg.items.map(function(it){ return it.label + it.text; }));
  eq('T', tag + '：strong.req-label 文本逐个等于源标签', info.labelTexts, expectLabels);
  eq('T', tag + '：li 可见文本无 **、无 反引号、无条目前缀 - ', info.liTexts.every(function(t){ return t.indexOf('**') < 0 && t.indexOf('\x60') < 0 && !/^[-*+] /.test(t); }), true);
  eq('T', tag + '：说明段 ' + cfg.notes.length + ' 个，全为 .req-body 下直接 p.req-note（不编号、不与 list 混）', [info.noteCount, info.noteTagAllP, info.noteParentAllBody], [cfg.notes.length, true, true]);
  eq('T', tag + '：说明段文本逐段等于源（顺序/重复均保留）', info.noteTexts, cfg.notes);
  eq('T', tag + '：.req-body 子元素顺序 = ol.req-list 后接 ' + cfg.notes.length + ' 个 p.req-note', info.bodyChildren, expectChildren);
  eq('T', tag + '：data-copy = 标题 + 空行 + N 条编号行 + 空行 + 说明段（逐字符）', info.dataCopy, cfg.expected);
  eq('T', tag + '：data-copy 首行=标题、编号行 1..N 逐条一致、无 - 前缀', [copy.split('\n')[0], numLines], [cfg.heading, expectNum]);
  eq('T', tag + '：data-copy 与可见 li 均无 ** 与反引号，说明段完整收尾', [copy.indexOf('**') < 0, copy.indexOf('\x60') < 0, copy.endsWith('\n\n' + cfg.notes[cfg.notes.length - 1])], [true, true, true]);
  return info;
}
async function t32ClickCheck(p, info, tag, cfg, viaKeyboard) {
  var stub = await p.evalJson('(' + t32StubSuccess.toString() + ')()');
  eq('T', tag + '：剪贴板测试替身接管 navigator.clipboard', stub.ok, true);
  if (!stub.ok) return;
  eq('T', tag + '：点击前 data-copy 仍为期望文本', info.dataCopy, cfg.expected);
  if (viaKeyboard) {
    var focused = await p.evalRaw('(function(){var b=document.querySelector("#termView .req-head .copy-btn");if(!b)return false;b.scrollIntoView({block:"center"});b.focus();return document.activeElement===b;})()');
    eq('T', tag + '：复制按钮可获键盘焦点（原生 button）', focused, true);
    await p.key('Enter', 13, 'Enter', '\r');
  } else {
    await p.click('#termView .req-head .copy-btn');
  }
  var how = viaKeyboard ? '键盘 Enter 激活' : '真实鼠标点击';
  var shown = true;
  try { await p.waitFor('window.__t32Clipboard !== null && document.getElementById("toast").classList.contains("show")', 4000, tag + ' 复制反馈'); }
  catch (e) { shown = false; }
  var got = await p.evalJson('(' + t32ReadSuccess.toString() + ')()');
  eq('T', tag + '：' + how + ' → clipboard 文本与 data-copy 逐字符一致', got.clip, info.dataCopy);
  eq('T', tag + '：' + how + ' → toast 出现且文案=当前语言「' + cfg.toast + '」', [shown, got.show, got.toast], [true, true, cfg.toast]);
}
function t32DesktopCheck(tag, info) {
  var r2 = function(n){ return Math.round(n * 100) / 100; };
  var s = info.styles || {}, r = info.rects || {};
  var box = s.box || {}, head = s.head || {}, h3s = s.h3 || {}, bds = s.body || {}, os = s.ol || {}, bt = s.btn || {}, no = s.note || {};
  var br = r.box || {}, pr = r.parent || {}, hr = r.head || {}, h3r = r.h3 || {}, btr = r.btn || {};
  var borderOk = box.borderTopWidth === '1px' && box.borderTopStyle === 'solid' && !!box.borderTopColor && box.borderTopColor !== 'rgba(0, 0, 0, 0)' && box.borderRadius === '14px';
  check('T', tag + '：桌面 1272 — 参考框 1px solid 边框 + 14px 圆角，宽不超正文栏且不出视口', borderOk && br.width > 0 && pr.width > 0 && br.width <= pr.width + 0.5 && br.left >= pr.left - 0.5 && br.right <= pr.right + 0.5 && br.right <= info.vw + 0.5,
    'boxW=' + r2(br.width) + ' / parentW=' + r2(pr.width) + '；border=' + box.borderTopWidth + ' ' + box.borderTopStyle + ' ' + box.borderTopColor + '；radius=' + box.borderRadius + '；box.right=' + r2(br.right) + ' / vw=' + info.vw);
  var sepOk = !!head.backgroundColor && head.backgroundColor !== box.backgroundColor && head.borderBottomWidth === '1px' && head.borderBottomStyle === 'solid' && !!head.borderBottomColor && head.borderBottomColor !== 'rgba(0, 0, 0, 0)';
  check('T', tag + '：桌面 1272 — 卡头浅底与框体不同 + 1px 卡头下边线', sepOk, 'boxBg=' + box.backgroundColor + '；headBg=' + head.backgroundColor + '；headBorderBottom=' + head.borderBottomWidth + ' ' + head.borderBottomStyle + ' ' + head.borderBottomColor);
  check('T', tag + '：桌面 1272 — .req-head 为 flex，h3 与按钮同一行、不重叠、不裁切、不出卡头', head.display === 'flex' && info.buttonInHead && hr.width > 0 && btr.width > 0 && h3r.right <= btr.left + 0.5 && btr.left >= hr.left - 0.5 && btr.right <= hr.right + 0.5 && h3r.left >= hr.left - 0.5 && h3r.top >= hr.top - 0.5 && h3r.bottom <= hr.bottom + 0.5 && btr.top >= hr.top - 0.5 && btr.bottom <= hr.bottom + 0.5 && !info.h3Clipped && !info.btnClipped,
    'display=' + head.display + '；h3.right=' + r2(h3r.right) + '；btn.left=' + r2(btr.left) + '；btn.right=' + r2(btr.right) + '；head.right=' + r2(hr.right) + '；h3Clipped=' + info.h3Clipped + '；btnClipped=' + info.btnClipped);
  check('T', tag + '：桌面 1272 — 卡头/正文留白符合设计（head 14×20，body 16×22×18）及目标字号层级', head.paddingTop === '14px' && head.paddingRight === '20px' && head.paddingBottom === '14px' && head.paddingLeft === '20px' && bds.paddingTop === '16px' && bds.paddingRight === '22px' && bds.paddingBottom === '18px' && bds.paddingLeft === '22px' && h3s.fontSize === '19px' && os.fontSize === '16px' && no.fontSize === '14px',
    'headPad=' + head.paddingTop + ' ' + head.paddingRight + '；bodyPad=' + bds.paddingTop + ' ' + bds.paddingRight + ' ' + bds.paddingBottom + '；h3=' + h3s.fontSize + '/' + h3s.lineHeight + '；li=' + os.fontSize + '/' + os.lineHeight + '；note=' + no.fontSize);
  console.log('  · T32 桌面 1272 ' + tag + '：boxW=' + r2(br.width) + '/' + r2(pr.width) + '；border=' + box.borderTopWidth + ' ' + box.borderTopStyle + '；radius=' + box.borderRadius + '；headBg=' + head.backgroundColor + '；h3.right=' + r2(h3r.right) + '；btn.left=' + r2(btr.left) + '；btn=' + r2(btr.width) + '×' + r2(btr.height) + '；h3=' + h3s.fontSize + '；li=' + os.fontSize + '/' + os.lineHeight + '；note=' + no.fontSize);
}
async function t32PressTab(p, shift) {
  var body = { key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9, modifiers: shift ? 8 : 0 };
  await p.send('Input.dispatchKeyEvent', Object.assign({ type: 'rawKeyDown' }, body));
  await p.send('Input.dispatchKeyEvent', Object.assign({ type: 'keyUp' }, body));
  await sleep(80);
}
async function t32FocusStyleCheck(p, tag, brandRgb) {
  var f = await p.evalJson('(' + t32FocusState.toString() + ')()');
  if (!(f.exists && f.active && f.focusVisible)) { await t32PressTab(p, true); await t32PressTab(p, false); f = await p.evalJson('(' + t32FocusState.toString() + ')()'); }
  eq('T', tag + '：键盘焦点在复制按钮上，:focus-visible 命中，outline 2px 实线且颜色=var(--brand) / offset 2px', [f.active, f.focusVisible, f.outlineStyle, f.outlineWidth, f.outlineColor, f.outlineOffset], [true, true, 'solid', '2px', brandRgb, '2px']);
  return f;
}
async function t32HoverCheck(p, tag, brandRgb) {
  var b = await p.rect('#termView .req-head .copy-btn');
  await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: b.x, y: b.y, button: 'none' });
  await sleep(320);
  var st = await p.evalJson('(' + t32ButtonState.toString() + ')()');
  eq('T', tag + '：hover → 按钮文字色与 border 色切到 var(--brand)', [st.color, st.borderTopColor], [brandRgb, brandRgb]);
  await p.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 1, y: 1, button: 'none' });
  await sleep(120);
  return st;
}
async function t32PrintCheck(p, tag) {
  await p.send('Emulation.setEmulatedMedia', { media: 'print' });
  await sleep(120);
  var st;
  try { st = await p.evalJson('(' + t32PrintState.toString() + ')()'); }
  finally { await p.send('Emulation.setEmulatedMedia', { media: '' }); }
  eq('T', tag + '：@media print → 框体/卡头白底可读，复制按钮隐藏', [st.boxBg, st.headBg, st.btnDisplay], ['rgb(255, 255, 255)', 'rgb(255, 255, 255)', 'none']);
  return st;
}
async function t32ShieldCheck(info, tag, key) {
  var plain = info.sections.filter(function(s){ return s.className === 'doc-sec'; });
  var got = plain.map(function(s){ return [s.heading, s.html.length, t32Sha(s.html)]; });
  var want = t32ShieldExpected(T32_LEGACY_BASELINE, key);
  eq('T', tag + '：非目标 ' + want.length + ' 节 outerHTML 的 len+SHA256 与改前基线逐字节一致（无新标记/无按钮）', got, want);
  eq('T', tag + '：整页节数=' + info.sections.length + '，除唯一参考框外其余节 class 仍只有 doc-sec（无 req-*/copy-btn）', [info.sections.length, plain.length, info.sections.filter(function(s){ return s.className !== 'doc-sec'; }).length], [want.length + 1, want.length, 1]);
}

async function t32Responsive(p) {
  var rows = [];
  var widths = [320, 360, 390, 414];
  var r2 = function(n) { return Math.round(n * 100) / 100; };
  for (var ci = 0; ci < 2; ci++) {
    var coarseMode = ci === 1;
    await t32Touch(p, coarseMode);
    for (var li = 0; li < 2; li++) {
      var lang = li === 0 ? 'zh' : 'en';
      await t32Open(p, 'm42', lang, 'T/窄屏 ' + lang + ' m42');
      for (var wi = 0; wi < widths.length; wi++) {
        var w = widths[wi];
        await p.viewport(w, 820, coarseMode);
        await p.evalRaw('new Promise(function(res){requestAnimationFrame(function(){requestAnimationFrame(function(){res(1);});});})', true);
        await sleep(30);
        var info = await t32Probe(p);
        var r = info.rects || {}, s = info.styles || {};
        var box = r.box || {}, par = r.parent || {}, head = r.head || {}, h3 = r.h3 || {}, btn = r.btn || {}, body = r.body || {}, ol = r.ol || {};
        var liRects = r.lis || [], noteRects = r.notes || [];
        var so = s.ol || {}, sh = s.head || {}, sh3 = s.h3 || {}, sb = s.btn || {};
        var modeName = coarseMode ? '触屏粗指针' : '细指针';
        var gutter = liRects.length ? r2(liRects[0].left - ol.left) : -1;
        var olGap = r2(ol.left - box.left);
        var rec = { label: modeName + '/' + lang + '/' + w, coarse: info.coarse, vw: info.vw, bodySW: info.bodySW, docSW: info.docSW,
          btnW: r2(btn.width), btnH: r2(btn.height), boxW: r2(box.width), h3Font: sh3.fontSize || '', liFont: so.fontSize || '', gutter: gutter };
        rows.push(rec);
        check('T', '窄屏 ' + modeName + ' ' + lang + '/' + w + '：无横向滚动（innerWidth=width，bodySW 与 document.scrollWidth 均 ≤）',
          info.vw === w && info.bodySW <= info.vw && info.docSW <= info.vw,
          'bodySW=' + info.bodySW + '，docSW=' + info.docSW + '，innerWidth=' + info.vw);
        if (coarseMode) {
          check('T', '窄屏 ' + modeName + ' ' + lang + '/' + w + '：any-pointer:coarse 为真，按钮宽高均 ≥44px（44px 热区）',
            info.coarse === true && btn.height >= 44 - 0.01 && btn.width >= 44 - 0.01,
            'coarse=' + info.coarse + '，button=' + rec.btnW + '×' + rec.btnH + 'px');
        } else {
          check('T', '窄屏 ' + modeName + ' ' + lang + '/' + w + '：any-pointer:coarse 为假，按钮为普通高度（不套 44px）',
            info.coarse === false && btn.height > 0 && btn.height < 44,
            'coarse=' + info.coarse + '，buttonHeight=' + rec.btnH + 'px');
        }
        check('T', '窄屏 ' + modeName + ' ' + lang + '/' + w + '：h3 与按钮同一行左右排，不重叠、不裁切、均在卡头内',
          sh.display === 'flex' && info.buttonInHead && hrValid(head) && h3.right <= btn.left + 0.5 && btn.left >= head.left - 0.5 && btn.right <= head.right + 0.5
          && h3.left >= head.left - 0.5 && h3.top >= head.top - 0.5 && h3.bottom <= head.bottom + 0.5 && btn.top >= head.top - 0.5 && btn.bottom <= head.bottom + 0.5 && !info.h3Clipped && !info.btnClipped,
          'display=' + sh.display + '；h3.right=' + r2(h3.right) + '，btn.left=' + r2(btn.left) + '，btn.right=' + r2(btn.right) + '，head.right=' + r2(head.right) + '；h3Clipped=' + info.h3Clipped);
        check('T', '窄屏 ' + modeName + ' ' + lang + '/' + w + '：参考框不超正文栏/视口，body、ol、所有 li、所有 note 均在框内且无文字溢出',
          box.width > 0 && box.left >= -0.5 && box.right <= info.vw + 0.5 && par.width > 0 && box.width <= par.width + 0.5 && box.left >= par.left - 0.5 && box.right <= par.right + 0.5
          && body.left >= box.left - 0.5 && body.right <= box.right + 0.5 && ol.left >= box.left - 0.5 && ol.right <= box.right + 0.5
          && liRects.length === info.liCount && liRects.length > 0 && liRects.every(function(x){ return x.left >= box.left - 0.5 && x.right <= box.right + 0.5; })
          && noteRects.length > 0 && noteRects.every(function(x){ return x.left >= box.left - 0.5 && x.right <= box.right + 0.5; })
          && !info.liOverflow && !info.olOverflow && !info.noteOverflow && !info.bodyOverflow && !info.boxOverflowX,
          'box=' + r2(box.left) + '..' + r2(box.right) + ' / vw=' + info.vw + '；boxW=' + rec.boxW + '；bodySW=' + info.bodySW
          + '；overflow li/ol/note/body/box=' + info.liOverflow + '/' + info.olOverflow + '/' + info.noteOverflow + '/' + info.bodyOverflow + '/' + info.boxOverflowX);
        check('T', '窄屏 ' + modeName + ' ' + lang + '/' + w + '：真有序列表 decimal/outside，ol 左留白≥20、li 相对 ol ≥16px（序号在框内）',
          so.listStyleType === 'decimal' && so.listStylePosition === 'outside' && olGap >= 20-0.01 && gutter >= 16-0.01,
          'listStyle=' + so.listStyleType + '/' + so.listStylePosition + '；ol.left−box.left=' + olGap + '；li.left−ol.left=' + gutter + '；btn=' + rec.btnW + '×' + rec.btnH + '；h3=' + rec.h3Font + '；li=' + rec.liFont);
      }
    }
  }
  await t32Touch(p, false);
  await p.viewport(1272, 900, false);
  var coarseRows = rows.filter(function(x){ return x.coarse; });
  var fineRows = rows.filter(function(x){ return !x.coarse; });
  console.log('  · T32 窄屏 16 格汇总：全部 bodySW≤innerWidth；coarse ' + coarseRows.length + ' 格按钮高 min=' + Math.min.apply(null, coarseRows.map(function(x){ return x.btnH; })) + 'px / max=' + Math.max.apply(null, coarseRows.map(function(x){ return x.btnH; })) + 'px；fine ' + fineRows.length + ' 格按钮高 min=' + Math.min.apply(null, fineRows.map(function(x){ return x.btnH; })) + 'px / max=' + Math.max.apply(null, fineRows.map(function(x){ return x.btnH; })) + 'px；最大 bodySW=' + Math.max.apply(null, rows.map(function(x){ return x.bodySW; })));
  console.log('  · T32 窄屏逐格：' + rows.map(function(x){ return x.label + '{bodySW=' + x.bodySW + '/' + x.vw + ', docSW=' + x.docSW + ', btn=' + x.btnW + '×' + x.btnH + ', boxW=' + x.boxW + ', h3=' + x.h3Font + ', li=' + x.liFont + ', gutter=' + x.gutter + '}'; }).join('；'));
}
function hrValid(head) { return !!head && typeof head.left === 'number' && head.width > 0; }
async function t32FailBranch(p, tag) {
  await p.evalRaw('(' + t32StubReject.toString() + ')()');
  await p.click('#termView .req-head .copy-btn');
  var shown = true;
  try { await p.waitFor('document.getElementById("toast").classList.contains("show") && document.getElementById("toast").textContent.length > 0', 4000, tag + ' 失败分支'); }
  catch (e) { shown = false; }
  var got = await p.evalJson('(' + t32ProbeFailure.toString() + ')()');
  eq('T', tag + '：clipboard reject → fallback 抛错被接住，出失败 toast，页面/按钮/参考框都不崩', [shown, got.show, got.toast, got.btn, got.box, got.alive], [true, true, 'Copy failed — please select the text manually', true, true, true]);
  await p.evalRaw('(' + t32RestoreExec.toString() + ')()');
}
/* T32 旧版回归已退役：2026-12-18 T33 把旧「工程图技术要求（参考）」节从源卡迁出，
   独立模块回归由 U 组承担；下方旧函数仅留作查历史，不再由 groupT 调用。 */
async function groupT32LegacyRetired(browser) {
  if (!wantGroup('T')) return;
  console.log('\n[T] T32 返工：材料图鉴「工程图技术要求（参考）」独立参考框（真实 content/ 临时站）');
  var tmp = null, p = null;
  try {
    /* ---------- 0. 全量数据审计（parseKnowledgeDir 的 sections，不是 raw regex） ---------- */
    var zhTerms = parseKnowledgeDir(path.join(ROOT, 'content', '图鉴', 'mat', '知识库'));
    var enTerms = parseKnowledgeDir(path.join(ROOT, 'content', '图鉴', 'mat', '知识库-en'));
    var zhA = t32Audit(zhTerms), enA = t32Audit(enTerms);
    console.log('  · T32 全量命中覆盖：zh ' + zhA.hitCards + '/' + zhA.terms + ' 张（命中节 ' + zhA.hitSections + '）；en ' + enA.hitCards + '/' + enA.terms + ' 张（命中节 ' + enA.hitSections + '）');
    eq('T', '全量 zh：parseKnowledgeDir sections — 924 张 / 4618 节 / 命中 921 节 / 921 张 / 一卡多命中 0', [zhA.terms, zhA.totalSections, zhA.hitSections, zhA.hitCards, zhA.multiHitCards], [924, 4618, 921, 921, 0]);
    eq('T', '全量 en：parseKnowledgeDir sections — 924 张 / 4618 节 / 命中 921 节 / 921 张 / 一卡多命中 0', [enA.terms, enA.totalSections, enA.hitSections, enA.hitCards, enA.multiHitCards], [924, 4618, 921, 921, 0]);
    eq('T', '全量 zh：命中标题唯一 =「工程图技术要求（参考）」原字 921 节', t32Pairs(zhA.titles), [['工程图技术要求（参考）', 921]]);
    var enTitlesExpected = { 'Engineering Drawing Requirements (Reference)': 576, 'Engineering drawing requirements (reference)': 327, 'Engineering drawing requirements (Reference)': 11, 'Engineering and measurement requirements (reference)': 2, 'Engineering Drawing Requirements (reference)': 5 };
    eq('T', '全量 en：命中标题 5 种原文变体计数逐一相符（含 Engineering and measurement requirements (reference)）', t32Pairs(enA.titles), t32Pairs(enTitlesExpected));
    eq('T', '全量 zh：命中节 bullet 4328 条、说明段 922 段；bullet 条数分布 3:7 / 4:327 / 5:523 / 6:64', [zhA.bullets, zhA.notes, t32Hist(zhA.itemHist, 3), t32Hist(zhA.itemHist, 4), t32Hist(zhA.itemHist, 5), t32Hist(zhA.itemHist, 6)], [4328, 922, 7, 327, 523, 64]);
    eq('T', '全量 en：命中节 bullet 4328 条、说明段 921 段；bullet 条数分布 3:7 / 4:327 / 5:523 / 6:64', [enA.bullets, enA.notes, t32Hist(enA.itemHist, 3), t32Hist(enA.itemHist, 4), t32Hist(enA.itemHist, 5), t32Hist(enA.itemHist, 6)], [4328, 921, 7, 327, 523, 64]);
    eq('T', '全量 zh：921/921 命中节有 item 且有 note；无标签 bullet 0、空标签 0', [zhA.hitWithItems, zhA.hitWithNotes, zhA.noLabel, zhA.emptyLabel], [921, 921, 0, 0]);
    eq('T', '全量 en：921/921 命中节有 item 且有 note；无标签 bullet 0、空标签 0', [enA.hitWithItems, enA.hitWithNotes, enA.noLabel, enA.emptyLabel], [921, 921, 0, 0]);
    eq('T', '全量 zh：说明段分布 1 段:920 / 2 段:1；无此节 3 张 = overview,silicon-steel,yg8', [t32Hist(zhA.noteHist, 1), t32Hist(zhA.noteHist, 2), zhA.noHitIds.join(',')], [920, 1, 'overview,silicon-steel,yg8']);
    eq('T', '全量 en：说明段分布 1 段:921 / 2 段:0；无此节 3 张 = overview,silicon-steel,yg8', [t32Hist(enA.noteHist, 1), t32Hist(enA.noteHist, 2), enA.noHitIds.join(',')], [921, 0, 'overview,silicon-steel,yg8']);
    eq('T', '全量：正文含反引号的命中卡 — zh 0 张；en 2 张 = geotextile,pp-honeycomb-panel', [zhA.backtickCards.join(','), enA.backtickCards.join(',')], ['', 'geotextile,pp-honeycomb-panel']);
    eq('T', '全量 zh：非目标 3697 节；reference/requirement 噪声标题 0、命中误判 0', [zhA.nonTargetSections, zhA.noise.length, zhA.noiseHits], [3697, 0, 0]);
    eq('T', '全量 en：非目标 3697 节；含 reference/requirement 的噪声标题 7、isReqCopyHeading 命中误判 0', [enA.nonTargetSections, enA.noise.length, enA.noiseHits], [3697, 7, 0]);

    /* ---------- 动态构建抽样 cfg：期望来自 parse sections 独立模型 ---------- */
    var ZH = { m42: t32SectionCfg('zh', 'm42', zhTerms), 'zg310-570': t32SectionCfg('zh', 'zg310-570', zhTerms) };
    var EN = { m42: t32SectionCfg('en', 'm42', enTerms), ntc: t32SectionCfg('en', 'ntc', enTerms), ptc: t32SectionCfg('en', 'ptc', enTerms),
      'quartz-crystal': t32SectionCfg('en', 'quartz-crystal', enTerms), 'zinc-oxide': t32SectionCfg('en', 'zinc-oxide', enTerms),
      emc: t32SectionCfg('en', 'emc', enTerms), geotextile: t32SectionCfg('en', 'geotextile', enTerms), 'pp-honeycomb-panel': t32SectionCfg('en', 'pp-honeycomb-panel', enTerms) };
    eq('T', '任务书 §3.3 m42 中文样例：223 字符，SHA256=' + T32_M42_ZH_SHA, [T32_M42_ZH_SAMPLE.length, t32Sha(T32_M42_ZH_SAMPLE)], [223, T32_M42_ZH_SHA]);
    eq('T', 'm42 中文：parse 独立模型生成的期望 === 任务书 §3.3 样例（逐字符）', ZH.m42.expected, T32_M42_ZH_SAMPLE);
    eq('T', 'm42 中文：5 条编号 + 1 说明段，标签数 5', [ZH.m42.items.length, ZH.m42.notes.length, ZH.m42.labelCount], [5, 1, 5]);
    eq('T', 'm42 英文：独立模型期望 665 字符，SHA256=' + T32_M42_EN_SHA, [EN.m42.expected.length, t32Sha(EN.m42.expected)], [665, T32_M42_EN_SHA]);
    eq('T', '英文变体标题原文：zinc-oxide / emc', [EN['zinc-oxide'].heading, EN.emc.heading], ['Engineering drawing requirements (Reference)', 'Engineering Drawing Requirements (reference)']);
    eq('T', '英文 measurement 变体标题原文：ntc / ptc 均命中', [EN.ntc.heading, EN.ptc.heading], ['Engineering and measurement requirements (reference)', 'Engineering and measurement requirements (reference)']);

    /* ---------- 1. 临时建站（真实 content/） ---------- */
    tmp = makeTempDir(T32_SITE_FIXTURE_TAG);
    var file = path.join(tmp, 'site.html');
    /* T33 起 m42 等卡有了新数据 techReq，模板会隐藏旧「参考」节。T 组验的是旧版兼容分支，
       所以给临时站一份去掉两个技术要求目录的 mat 副本（真实正文与旧节原样复制，不改源）；
       新模块由 U 组在完整真实 content 的临时站上验。这样原 T32 断言一条不降。 */
    var legacyContent = makeLegacyMatContentDir(tmp);
    var built = buildSite({ contentDir: legacyContent, outPath: file, templatePath: TEMPLATE });
    console.log('  · 真实 content 的旧版兼容夹具（临时副本去掉技术要求目录）：' + file + '（' + built.bytes + ' 字节，仅临时区）');
    p = await browser.newPage(pathToFileURL(file).href + '#term=m42&atlas=mat&lang=zh', 'T/真实内容');
    await p.viewport(1272, 900, false);
    await t32Open(p, 'm42', 'zh', 'T/初始深链 m42 zh');

    /* ---------- 2. zh m42：DOM / data-copy / 桌面 / 点击+键盘 / 焦点 / hover / print ---------- */
    var info = await t32VerifyCopyCard(p, 'zh m42', ZH.m42);
    eq('T', 'zh m42：DOM data-copy 与任务书 §3.3 中文样例逐字符一致（真 DOM），长度=223', [info.dataCopy === T32_M42_ZH_SAMPLE, info.dataCopy.length, t32Sha(info.dataCopy)], [true, 223, T32_M42_ZH_SHA]);
    t32DesktopCheck('zh m42', info);
    await t32ClickCheck(p, info, 'zh m42', ZH.m42, false);
    await t32ClickCheck(p, info, 'zh m42', ZH.m42, true);
    await t32FocusStyleCheck(p, 'zh m42', info.brandRgb);
    await t32HoverCheck(p, 'zh m42', info.brandRgb);
    await t32PrintCheck(p, 'zh m42');

    /* ---------- 3. en m42 ---------- */
    await t32Open(p, 'm42', 'en', 'T/en m42');
    info = await t32VerifyCopyCard(p, 'en m42', EN.m42);
    eq('T', 'en m42：DOM data-copy 长度 665 / SHA256=' + T32_M42_EN_SHA, [info.dataCopy.length, t32Sha(info.dataCopy)], [665, T32_M42_EN_SHA]);
    t32DesktopCheck('en m42', info);
    await t32ClickCheck(p, info, 'en m42', EN.m42, false);
    await t32ClickCheck(p, info, 'en m42', EN.m42, true);
    await t32FocusStyleCheck(p, 'en m42', info.brandRgb);

    /* ---------- 4. measurement 变体 ntc / ptc ---------- */
    await t32Open(p, 'ntc', 'en', 'T/en ntc');
    info = await t32VerifyCopyCard(p, 'en ntc', EN.ntc);
    await t32ClickCheck(p, info, 'en ntc', EN.ntc, false);
    await t32Open(p, 'ptc', 'en', 'T/en ptc');
    info = await t32VerifyCopyCard(p, 'en ptc', EN.ptc);
    eq('T', 'en ptc：与 ntc 同为 measurement 变体，命中节仍有 4 条编号与 1 说明段', [info.heading, info.liCount, info.noteCount], ['Engineering and measurement requirements (reference)', 4, 1]);

    /* ---------- 5. quartz-crystal：同卡 reference 噪声标题不误命中 + 非目标 outerHTML 基线 ---------- */
    await t32Open(p, 'quartz-crystal', 'en', 'T/en quartz-crystal');
    info = await t32VerifyCopyCard(p, 'en quartz-crystal', EN['quartz-crystal']);
    await t32ShieldCheck(info, 'en quartz-crystal', 'quartz-crystal/en');
    eq('T', 'en quartz-crystal：同卡噪声节「Why it is a time and frequency reference」仍是非目标 doc-sec，不出现新框/按钮', info.sections.some(function(s){ return s.heading === 'Why it is a time and frequency reference' && s.className === 'doc-sec' && s.html.indexOf('copy-btn') < 0; }), true);

    /* ---------- 6. 另两种标题大小写变体：zinc-oxide / emc ---------- */
    await t32Open(p, 'zinc-oxide', 'en', 'T/en zinc-oxide');
    info = await t32VerifyCopyCard(p, 'en zinc-oxide', EN['zinc-oxide']);
    await t32Open(p, 'emc', 'en', 'T/en emc');
    info = await t32VerifyCopyCard(p, 'en emc', EN.emc);

    /* ---------- 7. 英文反引号两卡：geotextile / pp-honeycomb-panel ---------- */
    await t32Open(p, 'geotextile', 'en', 'T/en geotextile');
    info = await t32VerifyCopyCard(p, 'en geotextile', EN.geotextile);
    eq('T', 'en geotextile：反引号已去（显示 li 与 data-copy 都无 反引号/**），"holding back 95% soil particles" 文字仍在', [info.liTexts.concat(info.noteTexts).join('').indexOf('\x60') < 0, info.dataCopy.indexOf('\x60') < 0, info.dataCopy.indexOf('**') < 0, info.dataCopy.indexOf('holding back 95% soil particles') >= 0], [true, true, true, true]);
    await t32ShieldCheck(info, 'en geotextile', 'geotextile/en');
    await t32Open(p, 'pp-honeycomb-panel', 'en', 'T/en pp-honeycomb-panel');
    info = await t32VerifyCopyCard(p, 'en pp-honeycomb-panel', EN['pp-honeycomb-panel']);
    eq('T', 'en pp-honeycomb-panel：反引号已去（显示 li 与 data-copy 都无 反引号/**），"adequate stiffness + lowest cost + recyclable" 文字仍在', [info.liTexts.concat(info.noteTexts).join('').indexOf('\x60') < 0, info.dataCopy.indexOf('\x60') < 0, info.dataCopy.indexOf('**') < 0, info.dataCopy.indexOf('adequate stiffness + lowest cost + recyclable') >= 0], [true, true, true, true]);

    /* ---------- 8. zg310-570：两个相同说明段 ---------- */
    await t32Open(p, 'zg310-570', 'zh', 'T/zh zg310-570');
    info = await t32VerifyCopyCard(p, 'zh zg310-570', ZH['zg310-570']);
    eq('T', 'zh zg310-570：2 个说明段均为 p.req-note、文本相同且复制文末原样出现两次（不合并）', [info.noteCount, info.noteTagAllP, info.noteTexts.length === 2 && info.noteTexts[0] === info.noteTexts[1], info.dataCopy.endsWith('\n\n' + info.noteTexts[0] + '\n\n' + info.noteTexts[1])], [2, true, true, true]);

    /* ---------- 9. 无此节的 3 张卡 × zh/en：零新框零按钮，全部仍为普通 doc-sec ---------- */
    for (var li = 0; li < 2; li++) {
      var lang = li === 0 ? 'zh' : 'en';
      var ids = ['overview', 'yg8', 'silicon-steel'];
      for (var ii = 0; ii < ids.length; ii++) {
        await t32Open(p, ids[ii], lang, 'T/' + lang + ' ' + ids[ii]);
        var neg = await t32Probe(p);
        var tag = lang + ' ' + ids[ii];
        eq('T', tag + '：无此节 → req-box/req-head/req-head .copy-btn/req-list/req-note/旧 head 全 0', [neg.reqBoxCount, neg.reqHeadCount, neg.reqSecBtnCount, neg.reqListCount, neg.reqNoteCount, neg.oldHeadCount], [0, 0, 0, 0, 0, 0]);
        eq('T', tag + '：正常渲染（有 .doc-sec），全部节 class 仍仅 doc-sec 且无 copy-btn/req- 标记', neg.termViewVisible && neg.totalSections > 0 && neg.sections.length === neg.totalSections && neg.sections.every(function(s){ return s.className === 'doc-sec' && s.html.indexOf('copy-btn') < 0 && s.html.indexOf('req-') < 0; }), true);
      }
    }

    /* ---------- 10. 窄屏 16 格：320/360/390/414 × zh/en × fine/coarse ---------- */
    await t32Open(p, 'm42', 'en', 'T/窄屏起点');
    await t32Responsive(p);

    /* ---------- 11. 失败分支（恢复桌面 1272 后）：reject + execCommand 抛错 → 失败 toast，不崩 ---------- */
    await t32Open(p, 'm42', 'en', 'T/失败分支起点');
    await t32FailBranch(p, 'en m42');
  } finally {
    if (p) { try { await p.send('Target.closeTarget', { targetId: p.targetId }); } catch (e) { /* 清理不覆盖原错误 */ } }
    if (tmp) { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); }
  }
}

/* T 组旧分支的临时夹具：只复制正式 content/图鉴/mat，排除两个技术要求目录；
   清单也只留 mat 并设为默认图鉴。副本写临时区，正式目录零改动。 */
function makeLegacyMatContentDir(tmp) {
  var contentDir = path.join(tmp, 'legacy-content');
  var atlasRoot = path.join(contentDir, '图鉴');
  fs.mkdirSync(atlasRoot, { recursive: true });
  var srcAtlas = path.join(ROOT, 'content', '图鉴', 'mat');
  fs.cpSync(srcAtlas, path.join(atlasRoot, 'mat'), { recursive: true, filter: function(src) {
    var rel = path.relative(srcAtlas, src);
    var first = rel.split(path.sep)[0];
    return first !== '技术要求' && first !== '技术要求-en';
  } });
  var registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', '图鉴清单.json'), 'utf8'));
  registry.atlases = registry.atlases.filter(function(a) { return a.id === 'mat'; });
  registry.defaultAtlas = 'mat';
  if (Object.prototype.hasOwnProperty.call(registry, 'outFile')) registry.outFile = 'site.html';
  fs.writeFileSync(path.join(contentDir, '图鉴清单.json'), JSON.stringify(registry, null, 2));
  return contentDir;
}


/* ==================== T33：工程图技术要求（独立模块；T34 补标题/复制首行的当前语言材料名） ==================== */
/* U 组只读真实 content/图鉴/mat 的 ht250 / m42（以及 overview 反例）。
   期望模型直接解析真实 md（/^- \*\*标签\*\*[：:]正文$/，节名/语言和界面约定取自任务书），
   不复刻模板的渲染逻辑；若内容同事改正文/场景，测试自动跟随，只查结构+交互。 */
const T33_UI = {
  zh: { title: '工程图技术要求', copy: '复制当前要求', copied: '已复制当前要求', sceneLabel: '适用场景', sep: '：' },
  en: { title: 'Engineering drawing requirements', copy: 'Copy current requirements', copied: 'Current requirements copied', sceneLabel: 'Application scenario', sep: ': ' }
};
/* T34：页面 h3 与复制首行的材料名取正式卡解析出的 t.name（当前语言），
   不是技术要求源的首行 H1，也不是 id/slug。缓存两份知识库的 id→name，只读。 */
var T33_CARD_NAMES = null;
function t33CardName(lang, id) {
  if (!T33_CARD_NAMES) {
    T33_CARD_NAMES = {};
    for (var i = 0; i < 2; i++) {
      var l = i === 0 ? 'zh' : 'en';
      var terms = parseKnowledgeDir(path.join(ROOT, 'content', '图鉴', 'mat', l === 'en' ? '知识库-en' : '知识库'));
      var map = {};
      for (var j = 0; j < terms.length; j++) map[terms[j].id] = terms[j].name;
      T33_CARD_NAMES[l] = map;
    }
  }
  var name = T33_CARD_NAMES[lang][id];
  if (typeof name !== 'string' || !name) throw new Error('U 夹具：正式卡缺当前语言 name（' + lang + ' ' + id + '）');
  return name;
}
function t33Heading(model) {
  return model.ui.title + ' — ' + model.name;
}
function t33Plain(s) {
  return String(s == null ? '' : s).replace(/\*\*([\s\S]*?)\*\*/g, '$1').replace(/\*\*/g, '')
    .replace(/\x60([^\x60]*)\x60/g, '$1').replace(/\x60/g, '').replace(/^\s+|\s+$/g, '');
}
function t33ReadSource(lang, id) {
  var dir = path.join(ROOT, 'content', '图鉴', 'mat', lang === 'en' ? '技术要求-en' : '技术要求');
  var file = path.join(dir, id + '.md');
  var lines = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  var h1 = null, sections = [], cur = null;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i], m;
    if (!line.trim()) continue;
    if ((m = /^#\s+(.+?)\s*$/.exec(line)) && !/^##/.test(line)) {
      if (h1 != null || sections.length) throw new Error('U 夹具：首个标题非法 ' + file + ':' + (i + 1));
      h1 = m[1]; continue;
    }
    if ((m = /^##\s+(.+?)\s*$/.exec(line))) { cur = { name: m[1], items: [] }; sections.push(cur); continue; }
    if ((m = /^- \*\*([^*]+?)\*\*[ \t]*[：:][ \t]*(\S.*)$/.exec(line)) && cur) { cur.items.push({ label: m[1], text: m[2] }); continue; }
    throw new Error('U 夹具：无法解析 ' + file + ':' + (i + 1) + '：' + line);
  }
  if (!h1 || !sections.length) throw new Error('U 夹具：缺标题或节 ' + file);
  var gname = lang === 'en' ? 'General' : '通用';
  var general = sections.filter(function(s){ return s.name === gname; });
  if (general.length !== 1) throw new Error('U 夹具：通用节数不为 1 ' + file);
  return { lang: lang, id: id, title: h1, name: t33CardName(lang, id), ui: T33_UI[lang], general: general[0], scenes: sections.filter(function(s){ return s !== general[0]; }) };
}
function t33ExpectedGroups(model, sceneIndex) {
  var gs = [model.general, model.scenes[sceneIndex]], out = [];
  for (var i = 0; i < gs.length; i++) {
    out.push({ kind: i === 0 ? 'general' : 'scene', title: gs[i].name,
      labels: gs[i].items.map(function(it){ return it.label; }),
      texts: gs[i].items.map(function(it){ return it.label + model.ui.sep + it.text; }) });
  }
  return out;
}
function t33CopyExpected(model, sceneIndex) {
  var u = model.ui, gs = [model.general, model.scenes[sceneIndex]], out = [t33Heading(model)];
  for (var i = 0; i < gs.length; i++) {
    out.push(gs[i].name);
    for (var j = 0; j < gs[i].items.length; j++) {
      var it = gs[i].items[j];
      out.push((j + 1) + '. ' + t33Plain(it.label) + u.sep + t33Plain(it.text));
    }
  }
  return out.join('\n');
}
function t33Probe() {
  var view = document.getElementById('termView');
  if (!view) return { view: false };
  function arr(root, sel) { return root ? Array.prototype.slice.call(root.querySelectorAll(sel)) : []; }
  function txt(e) { return e ? e.textContent : ''; }
  function legacyHeads() {
    return arr(view, '.doc-sec h3').filter(function(h){
      var s = txt(h).replace(/^\s+|\s+$/g, '');
      return s === '工程图技术要求（参考）' || /requirements\s*\(reference\)/i.test(s);
    }).length;
  }
  var boxes = arr(view, '[data-tech-req="1"]'), box = boxes.length === 1 ? boxes[0] : null, reqBoxes = arr(view, '.req-box');
  if (!box) return { view: true, visible: !view.hidden, techBoxCount: boxes.length, reqBoxCount: reqBoxes.length,
    legacyHeadingCount: legacyHeads(), oldCopyBtnCount: arr(view, '.req-box .copy-btn[data-copy]').length, docSecCount: arr(view, '.doc-sec').length };
  var head = box.querySelector('.req-head'), h3 = head ? head.querySelector('h3') : null;
  var copyBtn = head ? head.querySelector('.copy-btn') : null, body = box.querySelector('.req-body'), sw = box.querySelector('.tech-scenes');
  var btns = sw ? arr(sw, '.tech-scene') : [];
  var scenesInfo = btns.map(function(b){
    var r = b.getBoundingClientRect(), c = getComputedStyle(b);
    return { text: txt(b), type: b.getAttribute('type'), aria: b.getAttribute('aria-pressed'), pressed: b.getAttribute('aria-pressed') === 'true',
      height: r.height, width: r.width, left: r.left, right: r.right, overflowX: b.scrollWidth > b.clientWidth + 1,
      active: document.activeElement === b, color: c.color, borderColor: c.borderTopColor, background: c.backgroundColor };
  });
  var activeScene = null;
  for (var bi = 0; bi < btns.length; bi++) if (btns[bi].getAttribute('aria-pressed') === 'true') activeScene = btns[bi].getAttribute('data-tech-scene');
  var groups = arr(box, '.tech-group').map(function(g){
    var title = g.querySelector('.tech-group-title'), ol = g.querySelector('ol.req-list');
    var lis = ol ? Array.prototype.filter.call(ol.children, function(e){ return e.tagName === 'LI'; }) : [];
    var strongs = arr(g, 'strong');
    return { kind: g.getAttribute('data-tech-group'), title: txt(title), titleTag: title ? title.tagName : '',
      labels: lis.map(function(li){ var s = li.querySelector(':scope > strong.req-label'); return s ? txt(s) : ''; }),
      texts: lis.map(txt), liCount: lis.length, strongCount: strongs.length,
      allLabelStrong: strongs.length > 0 && strongs.every(function(s){ return s.classList.contains('req-label'); }),
      olTag: ol ? ol.tagName : '', olParentIsGroup: !!ol && ol.parentElement === g };
  });
  var docSecs = arr(view, '.doc-sec'), otherFirst = null;
  for (var di = 0; di < docSecs.length; di++) if (docSecs[di] !== box) { otherFirst = docSecs[di]; break; }
  var cr = copyBtn ? copyBtn.getBoundingClientRect() : null, cs = copyBtn ? getComputedStyle(copyBtn) : null;
  var swr = sw ? sw.getBoundingClientRect() : null, br = box.getBoundingClientRect();
  return { view: true, visible: !view.hidden, techBoxCount: boxes.length, reqBoxCount: reqBoxes.length, docSecCount: docSecs.length,
    boxIsSection: box.tagName === 'SECTION', boxClass: String(box.className), ariaLabelledby: box.getAttribute('aria-labelledby'),
    h3Id: h3 ? h3.id : '', h3Text: txt(h3), h3Tag: h3 ? h3.tagName : '',
    badge: head ? txt(head.querySelector('.cn-only-tag')) : '',
    copyText: txt(copyBtn), copyType: copyBtn ? copyBtn.getAttribute('type') : '', copyCount: arr(head, '.copy-btn').length,
    copyDataCopy: copyBtn ? copyBtn.getAttribute('data-copy') : null, copyDataTech: copyBtn ? copyBtn.getAttribute('data-tech-copy') : null,
    copyHeight: cr ? cr.height : 0, copyWidth: cr ? cr.width : 0, copyLeft: cr ? cr.left : 0, copyRight: cr ? cr.right : 0,
    copyOverflowX: copyBtn ? copyBtn.scrollWidth > copyBtn.clientWidth + 1 : false, copyColor: cs ? cs.color : '', copyBg: cs ? cs.backgroundColor : '',
    firstDocIsTech: docSecs.length > 0 && docSecs[0] === box,
    techBeforeOtherDocSec: otherFirst ? !!(box.compareDocumentPosition(otherFirst) & Node.DOCUMENT_POSITION_FOLLOWING) : null,
    legacyHeadingCount: legacyHeads(), oldCopyBtnCount: arr(view, '.req-box .copy-btn[data-copy]').length, otherReqBoxCount: reqBoxes.length - boxes.length,
    sceneWrap: !!sw, sceneRole: sw ? sw.getAttribute('role') : '', sceneAriaLabel: sw ? sw.getAttribute('aria-label') : '',
    sceneLabel: sw ? txt(sw.querySelector('.tech-scenes-label')) : '', sceneCount: btns.length, sceneButtons: scenesInfo, activeScene: activeScene,
    sceneWrapOverflowX: sw ? sw.scrollWidth > sw.clientWidth + 1 : false, sceneWrapLeft: swr ? swr.left : 0, sceneWrapRight: swr ? swr.right : 0,
    groups: groups, boxLeft: br.left, boxRight: br.right, boxOverflowX: box.scrollWidth > box.clientWidth + 1,
    bodyOverflowX: body ? body.scrollWidth > body.clientWidth + 1 : false,
    vw: window.innerWidth, bodySW: document.body.scrollWidth, docSW: document.documentElement.scrollWidth,
    coarse: !!(window.matchMedia && window.matchMedia('(any-pointer: coarse)').matches) };
}
async function t33Open(p, id, lang, title, label) {
  await p.evalRaw('location.hash = ' + JSON.stringify('#term=' + id + '&atlas=mat&lang=' + lang));
  var ready = 'location.hash.indexOf(' + JSON.stringify('term=' + id) + ') >= 0 && location.hash.indexOf(' + JSON.stringify('lang=' + lang) + ') >= 0'
    + ' && !document.getElementById("termView").hidden && !!document.querySelector("#termView .doc-sec")'
    + ' && !!document.getElementById("readingTitle") && document.getElementById("readingTitle").textContent.indexOf(' + JSON.stringify(title) + ') >= 0';
  try { await p.waitFor(ready, 8000, label); }
  catch (e) { await p.reloadWithHash('#term=' + id + '&atlas=mat&lang=' + lang, label); await p.waitFor(ready, WAIT_MS, label); }
  await p.waitSoft('!!document.querySelector("#termView .doc-sec")', 2500);
}
function t33Caught(text, file, lang) {
  try { parseTechReqMarkdown(text, file, { lang: lang }); return null; }
  catch (e) { if (!(e instanceof TechReqError)) throw e; return e; }
}
function t33HasCode(err, code, line) {
  return !!(err && err.issues && err.issues.some(function(i){ return i.code === code && (line == null || i.line === line); }));
}
async function t33AssertView(p, model, sceneIndex, tag) {
  var u = model.ui, info = await p.evalJson('(' + t33Probe.toString() + ')()');
  var expSceneNames = model.scenes.map(function(s){ return s.name; });
  var expPressed = model.scenes.map(function(_, i){ return i === sceneIndex; });
  var expGroups = t33ExpectedGroups(model, sceneIndex);
  eq('U', tag + '：模块存在且唯一 — #termView 内 1 个 section.doc-sec.req-box.tech-box[data-tech-req]（保留 doc-sec 给 TOC/样式，aria-labelledby 指向 h3）',
    [info.visible, info.techBoxCount, info.boxIsSection, info.boxClass, info.ariaLabelledby, info.h3Id, info.h3Tag], [true, 1, true, 'doc-sec req-box tech-box', 'techReqTitle', 'techReqTitle', 'H3']);
  eq('U', tag + '：仅中文标注 — ' + (model.lang === 'en' ? '英文界面显示「该板块仅中文」' : '中文界面不渲染标注'),
    info.badge, model.lang === 'en' ? '该板块仅中文' : '');
  eq('U', tag + '：T34 页面 h3=当前语言「标题 — 材料名」→「' + t33Heading(model) + '」；「复制当前要求」按钮（button type=button，沿用 .copy-btn，走新 data-tech-copy 不撞旧 data-copy）',
    [info.h3Text, info.copyText, info.copyType, info.copyCount, info.copyDataTech, info.copyDataCopy], [t33Heading(model), u.copy, 'button', 1, '1', null]);
  eq('U', tag + '：放正文主段最前（首个 .doc-sec，早于其余正文节），且旧「参考」标题/旧复制按钮/第二个 .req-box 均不出现',
    [info.firstDocIsTech, info.techBeforeOtherDocSec, info.otherReqBoxCount, info.legacyHeadingCount, info.oldCopyBtnCount], [true, true, 0, 0, 0]);
  eq('U', tag + '：场景按钮按真实源动态生成（' + expSceneNames.join(' / ') + '），第 ' + (sceneIndex + 1) + ' 个 aria-pressed=true 且只有它选中；button type=button',
    [info.sceneWrap, info.sceneRole, info.sceneAriaLabel, info.sceneLabel, info.sceneButtons.map(function(b){ return b.text; }), info.sceneButtons.map(function(b){ return b.pressed; }), info.activeScene,
      info.sceneButtons.every(function(b){ return b.type === 'button' && b.aria === String(b.pressed); })], [true, 'group', u.sceneLabel, u.sceneLabel, expSceneNames, expPressed, expSceneNames[sceneIndex], true]);
  eq('U', tag + '：只显示通用＋当前场景（2 组，通用在前），组标题/标签/正文逐条等于真实源当前场景的解析模型',
    info.groups.map(function(g){ return { kind: g.kind, title: g.title, labels: g.labels, texts: g.texts }; }), expGroups);
  eq('U', tag + '：每组是 h4 + ol.req-list > li > strong.req-label，条目数一致，无嵌套/杂项 strong/旧说明段混入',
    [info.groups.length, info.groups.every(function(g){ return g.titleTag === 'H4' && g.olTag === 'OL' && g.olParentIsGroup && g.allLabelStrong && g.strongCount === g.liCount && g.liCount === g.labels.length && g.labels.every(function(x){ return !!x; }); })],
    [expGroups.length, true]);
  return info;
}
async function t33CopyCheck(p, model, sceneIndex, tag) {
  var u = model.ui;
  var stub = await p.evalJson('(' + t32StubSuccess.toString() + ')()');
  eq('U', tag + '：剪贴板替身就绪（沿用 T32 的 navigator.clipboard.writeText 桩）', stub.ok, true);
  if (!stub.ok) return;
  await p.click('#termView [data-tech-req="1"] .req-head .copy-btn');
  var shown = await p.waitSoft('document.getElementById("toast").classList.contains("show") && document.getElementById("toast").textContent === ' + JSON.stringify(u.copied), 4000);
  var got = await p.evalJson('(' + t32ReadSuccess.toString() + ')()');
  var exp = t33CopyExpected(model, sceneIndex);
  var nItems = model.general.items.length + model.scenes[sceneIndex].items.length;
  eq('U', tag + '：复制当前要求 → clipboard = 显示顺序纯文本（带材料名标题＋通用＋当前场景，每组内重新 1..n 编号）', got.clip, exp);
  /* T34：把「当前语言 / 材料名 / 只含所选场景」分开断言，失败时可直接定位到哪一项。 */
  var lines = got.clip.split('\n'), unselected = model.scenes.filter(function(s, i){ return i !== sceneIndex; }).map(function(s){ return s.name; });
  var kinds = [], numbering = { general: [], scene: [] }, cur = null;
  for (var li = 1; li < lines.length; li++) {
    var ln = lines[li];
    if (ln === model.general.name) { kinds.push('general'); cur = 'general'; }
    else if (ln === model.scenes[sceneIndex].name) { kinds.push('scene'); cur = 'scene'; }
    else if (unselected.indexOf(ln) >= 0) kinds.push('unselected');
    else if (/^\d+\. /.test(ln) && cur) numbering[cur].push(parseInt(ln, 10));
  }
  eq('U', tag + '：T34 复制首行=当前语言「标题 — 材料名」（取当前语言卡 t.name，不用 slug、不沿另一语言）→「' + t33Heading(model) + '」', lines[0], t33Heading(model));
  eq('U', tag + '：复制正文只含通用＋所选场景（未选场景名不以独立小节出现）；组名原样、每组从 1 连续编号',
    [kinds, numbering.general, numbering.scene],
    [['general', 'scene'], model.general.items.map(function(_, i){ return i + 1; }), model.scenes[sceneIndex].items.map(function(_, i){ return i + 1; })]);
  eq('U', tag + '：反馈走现有 toast/ts 机制，成功文案=' + u.copied + ' 且 show', [shown, got.show, got.toast], [true, true, u.copied]);
  eq('U', tag + '：复制文本无 Markdown 标记（无 **、无反引号、无 # 标题、无 - 列表；条目行都是数字编号）',
    [exp.indexOf('**') < 0, exp.indexOf(String.fromCharCode(96)) < 0, !/^#{1,6} /m.test(exp), !/^- /m.test(exp), exp.split('\n').filter(function(l){ return /^\d+\. /.test(l); }).length === nItems, got.clip === exp],
    [true, true, true, true, true, true]);
}
async function t33SwitchLang(p, model, tag) {
  var u = model.ui;
  await p.click('#langBtn');
  var open = await p.waitSoft('!!document.getElementById("langPop") && !document.getElementById("langPop").hidden', 2000);
  eq('U', tag + '：点 #langBtn 展开现有语言菜单（#langPop 不再 hidden）', open, true);
  if (!open) return false;
  await p.click('#langPop .lang-item[data-langset="' + model.lang + '"]');
  var ready = 'location.hash.indexOf(' + JSON.stringify('lang=' + model.lang) + ') >= 0'
    + ' && !!document.querySelector("#termView [data-tech-req=\\"1\\"] h3") && document.querySelector("#termView [data-tech-req=\\"1\\"] h3").textContent === ' + JSON.stringify(t33Heading(model))
    + ' && !!document.getElementById("readingTitle") && document.getElementById("readingTitle").textContent.indexOf(' + JSON.stringify(model.title) + ') >= 0';
  var changed = await p.waitSoft(ready, 6000);
  eq('U', tag + '：经界面语言菜单切换 → hash/lang、词条页头、技术要求标题（标题＋材料名）都改用目标语言', changed, true);
  return changed;
}
async function t33TouchCheck(p, model, w, tag) {
  await p.viewport(w, 820, true);
  await p.evalRaw('new Promise(function(res){requestAnimationFrame(function(){requestAnimationFrame(function(){res(1);});});})', true);
  await sleep(30);
  var info = await p.evalJson('(' + t33Probe.toString() + ')()');
  var btns = info.sceneButtons || [];
  var btnOk = btns.length === model.scenes.length && btns.every(function(b){ return b.height >= 44 - 0.01 && b.width >= 44 - 0.01 && b.left >= -0.5 && b.right <= info.vw + 0.5 && !b.overflowX; });
  eq('U', tag + '：触屏粗指针 ' + w + 'px — 场景按钮（' + btns.length + ' 个）与复制按钮热区高度 ≥44，文字不截断、不出视口',
    [info.visible, info.vw, info.coarse, info.sceneCount, info.copyHeight >= 44 - 0.01 && info.copyWidth >= 44 - 0.01, info.copyLeft >= -0.5 && info.copyRight <= info.vw + 0.5 && !info.copyOverflowX, btnOk],
    [true, w, true, model.scenes.length, true, true, true]);
  eq('U', tag + '：触屏粗指针 ' + w + 'px — 场景条、框体、正文、整页均无横向溢出（bodySW/docSW ≤ vw；场景条换成多行不挤出）',
    [info.sceneWrapLeft >= -0.5, info.sceneWrapRight <= info.vw + 0.5, !info.sceneWrapOverflowX, info.boxLeft >= -0.5, info.boxRight <= info.vw + 0.5, !info.boxOverflowX, !info.bodyOverflowX, info.bodySW <= info.vw, info.docSW <= info.vw],
    [true, true, true, true, true, true, true, true, true]);
  return info;
}
async function groupU(browser) {
  if (!wantGroup('U')) return;
  console.log('\n[U] T33/T34：工程图技术要求（纯解析单测 + 真实 HT250/M42 的中英带名标题、场景切换/复制/触屏）');
  var tmp = null, auditTmp = null, p = null;
  try {
    /* ---------- 0. 纯解析器单测：合法样例、精确定位、边界规则 ---------- */
    var enOK = ['# Test', '', '## General', '- **A**: one', '- **B**: two', '- **C**: three', '', '## Machined Parts', '- **A**: one', '- **B**: two', '- **C**: three', ''].join('\n');
    eq('U', '解析器：合法 en（半角冒号；General＋1 场景，每节 3 条）→ 结构/顺序/冒号剥离正确',
      parseTechReqMarkdown(enOK, 'en-ok.md', { lang: 'en' }),
      { sections: [{ name: 'General', items: [{ label: 'A', text: 'one' }, { label: 'B', text: 'two' }, { label: 'C', text: 'three' }] },
        { name: 'Machined Parts', items: [{ label: 'A', text: 'one' }, { label: 'B', text: 'two' }, { label: 'C', text: 'three' }] }] });
    var zhCRLF = '\uFEFF# 测试\r\n\r\n## 通用\r\n- **甲**：一\r\n- **乙**：二\r\n- **丙**：三\r\n\r\n## 铸造件\r\n- **甲**：一\r\n- **乙**：二\r\n- **丙**：三\r\n';
    eq('U', '解析器：zh 带 BOM＋CRLF 的合法样例 → 正常剥离，不偏行号', parseTechReqMarkdown(zhCRLF, 'zh-ok.md', { lang: 'zh' }),
      { sections: [{ name: '通用', items: [{ label: '甲', text: '一' }, { label: '乙', text: '二' }, { label: '丙', text: '三' }] },
        { name: '铸造件', items: [{ label: '甲', text: '一' }, { label: '乙', text: '二' }, { label: '丙', text: '三' }] }] });
    var dup = t33Caught(enOK + '\n## General\n- **D**: four\n- **E**: five\n- **F**: six\n', 'dup.md', 'en');
    eq('U', '解析器：重复场景节 → TechReqError，issue 带文件名与精确行号 13，message 也带 file:line',
      [!!dup, t33HasCode(dup, 'duplicate-section', 13), !!(dup && dup.issues.some(function(i){ return i.code === 'duplicate-section' && i.file === 'dup.md'; })), !!(dup && dup.message.indexOf('dup.md:13') >= 0)], [true, true, true, true]);
    var badItem = t33Caught(enOK.replace('- **B**: two', '- B: two'), 'bad-item.md', 'en');
    eq('U', '解析器：非法条目（缺 **标签**）→ invalid-item，定位到第 5 行', [!!badItem, t33HasCode(badItem, 'invalid-item', 5)], [true, true]);
    var cont = t33Caught(enOK.replace('- **B**: two', '- **B**: two\n  continued'), 'cont.md', 'en');
    eq('U', '解析器：多行续行（缩进行）→ indented，定位到续行第 6 行；不容忍嵌套', [!!cont, t33HasCode(cont, 'indented', 6)], [true, true]);
    var empty = t33Caught('# Test\n\n## General\n\n## Machined Parts\n- **A**: one\n- **B**: two\n- **C**: three\n', 'empty.md', 'en');
    eq('U', '解析器：空节 → empty-section，定位到节标题第 3 行', [!!empty, t33HasCode(empty, 'empty-section', 3)], [true, true]);
    var missGen = t33Caught('# Test\n\n## Machined Parts\n- **A**: one\n- **B**: two\n- **C**: three\n', 'miss-gen.md', 'en');
    eq('U', '解析器：缺 General 节 → missing-general', [!!missGen, t33HasCode(missGen, 'missing-general')], [true, true]);
    var noSceneMd = ['# Test', '', '## General', '- **A**: one', '- **B**: two', '- **C**: three', ''].join('\n');
    eq('U', '解析器：只有通用、无任何场景节 → scene-count（当前契约要求 1–3 个场景，界面另有防御分支）', [t33HasCode(t33Caught(noSceneMd, 'no-scene.md', 'en'), 'scene-count')], [true]);
    var fourScenes = enOK + '\n## Castings\n- **A**: one\n- **B**: two\n- **C**: three\n\n## Forgings\n- **A**: one\n- **B**: two\n- **C**: three\n\n## Coatings\n- **A**: one\n- **B**: two\n- **C**: three\n';
    eq('U', '解析器：非通用场景 >3 个 → scene-count（第 4 个非通用节）', [t33HasCode(t33Caught(fourScenes, 'four.md', 'en'), 'scene-count')], [true]);
    eq('U', '解析器：某节仅 2 条（<3）→ item-count', [t33HasCode(t33Caught(enOK.replace('- **C**: three', ''), 'few.md', 'en'), 'item-count')], [true]);
    eq('U', '解析器：某节 7 条（>6）→ item-count', [t33HasCode(t33Caught(enOK.replace('## General\n', '## General\n- **X**: x\n- **Y**: y\n- **Z**: z\n- **W**: w\n'), 'many.md', 'en'), 'item-count')], [true]);

    /* ---------- 1. auditTechReq 夹具：未知 id / overview / 缺文件 / 中英条目数不一致 ---------- */
    auditTmp = makeTempDir('atlas-techreq-audit-');
    var auditAtlas = path.join(auditTmp, 'atlas');
    var zhMini = '# 甲\n\n## 通用\n- **A**：一\n- **B**：二\n- **C**：三\n\n## 铸造件\n- **A**：一\n- **B**：二\n- **C**：三\n';
    var enMini = '# A\n\n## General\n- **A**: one\n- **B**: two\n- **C**: three\n\n## Machined Parts\n- **A**: one\n- **B**: two\n- **C**: three\n';
    var tree = { zh: {}, en: {} };
    tree.zh.a = zhMini; tree.en.a = enMini;
    tree.zh.b = zhMini;
    tree.zh.ghost = zhMini; tree.en.ghost = enMini;
    tree.zh.overview = zhMini; tree.en.overview = enMini;
    for (var tlang of ['zh', 'en']) {
      var tdir = path.join(auditAtlas, tlang === 'en' ? '技术要求-en' : '技术要求');
      fs.mkdirSync(tdir, { recursive: true });
      for (var tid of Object.keys(tree[tlang])) fs.writeFileSync(path.join(tdir, tid + '.md'), tree[tlang][tid], 'utf8');
    }
    var aud = auditTechReq(auditAtlas, { ids: ['a', 'b', 'overview'] });
    eq('U', 'auditTechReq：未知 id（ghost）中英各报一条，含文件名；overview 误带技术要求中英各报一条',
      [aud.errors.filter(function(x){ return x.indexOf('ghost.md') >= 0 && x.indexOf('未知 id') >= 0; }).length, aud.errors.filter(function(x){ return x.indexOf('overview.md') >= 0 && x.indexOf('overview') >= 0; }).length, aud.errors.length], [2, 2, 4]);
    eq('U', 'auditTechReq：覆盖缺口分开报 — b 仅缺英文；expectedIds 排除 overview；stats 正确',
      [aud.expectedIds, aud.missingZh, aud.missingEn, aud.missing, aud.stats.expected, aud.stats.zhValid, aud.stats.enValid, aud.stats.bothValid], [['a', 'b'], [], ['b'], ['b'], 2, 2, 1, 1]);
    var mmAtlas = path.join(auditTmp, 'mismatch');
    fs.mkdirSync(path.join(mmAtlas, '技术要求'), { recursive: true }); fs.mkdirSync(path.join(mmAtlas, '技术要求-en'), { recursive: true });
    fs.writeFileSync(path.join(mmAtlas, '技术要求', 'a.md'), zhMini, 'utf8');
    fs.writeFileSync(path.join(mmAtlas, '技术要求-en', 'a.md'), enMini.replace('- **C**: three\n\n## Machined Parts', '- **C**: three\n- **D**: four\n\n## Machined Parts'), 'utf8');
    var mm = auditTechReq(mmAtlas, { ids: ['a'] });
    eq('U', 'auditTechReq：中英同构比对逐节条目数（zh General 3 vs en General 4）→ errors 报中英结构不一致，不算覆盖缺口',
      [mm.errors.length >= 1, mm.errors.some(function(x){ return x.indexOf('中英结构不一致') >= 0 && x.indexOf('条目数') >= 0 && x.indexOf('4') >= 0 && x.indexOf('3') >= 0; }), mm.missing.length], [true, true, 0]);

    /* ---------- 2. 真实内容建临时站：ht250 / m42（双语收缩后技术要求整块仅中文，英文界面也读中文源） -------- */
    var ZH = { ht250: t33ReadSource('zh', 'ht250'), m42: t33ReadSource('zh', 'm42') };
    eq('U', '真实样张（中文源，唯一进入视图的技术要求）：ht250 3 节（通用+2 场景）、m42 3 节；含轴值均 3–6 条',
      [ZH.ht250.scenes.length, ZH.m42.scenes.length, ZH.ht250.general.items.length >= 3, ZH.m42.general.items.length >= 3],
      [2, 2, true, true]);
    /* 英文 VIEW 模型：块内仍中文（标题/材料名/场景/条目全取中文）；仅界面语言是 en，复制反馈走 UI 英文 toast */
    var T33_UI_ENVIEW = { title: '工程图技术要求', copy: '复制当前要求', copied: T33_UI.en.copied, sceneLabel: '适用场景', sep: '：' };
    function t33EnViewModel(zhModel, id) {
      return { lang: 'en', id: id, title: t33CardName('en', id), name: zhModel.name, ui: T33_UI_ENVIEW,
        general: zhModel.general, scenes: zhModel.scenes };
    }
    var EN = { ht250: t33EnViewModel(ZH.ht250, 'ht250'), m42: t33EnViewModel(ZH.m42, 'm42') };
    tmp = makeTempDir('atlas-techreq-ui-');
    var file = path.join(tmp, 'site.html');
    var built = buildSite({ contentDir: path.join(ROOT, 'content'), outPath: file, templatePath: TEMPLATE });
    console.log('  · T33 临时真实站：' + file + '（' + built.bytes + ' 字节，仅临时区；ht250/m42 用当前真实源）');
    p = await browser.newPage(pathToFileURL(file).href + '#term=m42&atlas=mat&lang=zh', 'U/真实内容');
    await p.viewport(1272, 900, false);

    /* ---------- 3. zh m42：默认首个非通用场景 → 点第二个 → 复制当前显示 ---------- */
    await t33Open(p, 'm42', 'zh', ZH.m42.title, 'U/zh m42');
    await t33AssertView(p, ZH.m42, 0, 'zh m42 默认');
    await p.waitSoft('window.scrollTo(0,0)', 500);
    await t33CopyCheck(p, ZH.m42, 0, 'zh m42 默认');
    var zhSecond = ZH.m42.scenes[1].name;
    await p.click('#termView [data-tech-req="1"] .tech-scene[data-tech-scene=' + JSON.stringify(zhSecond) + ']');
    var toggled = await p.waitSoft('document.querySelector("#termView [data-tech-req=\\"1\\"] .tech-group[data-tech-group=\\"scene\\"] .tech-group-title").textContent === ' + JSON.stringify(zhSecond), 3000);
    eq('U', 'zh m42：真实鼠标点击第二个场景「' + zhSecond + '」→ 组标题立即切换并保持选中', toggled, true);
    var infoZh = await t33AssertView(p, ZH.m42, 1, 'zh m42 点「' + zhSecond + '」后');
    eq('U', 'zh m42：切换后键盘焦点回到所选场景按钮（重渲不丢操作位置，focus 同名 button）', infoZh.sceneButtons.filter(function(b){ return b.active; }).map(function(b){ return b.text; }), [zhSecond]);
    await t33CopyCheck(p, ZH.m42, 1, 'zh m42 切换后');

    /* ---------- 4. 界面语言菜单切 en：保留 m42 词条；技术要求整块回退中文并带「该板块仅中文」标注 ---------- */
    var enSwitched = await t33SwitchLang(p, EN.m42, 'zh→en m42');
    if (!enSwitched) await t33Open(p, 'm42', 'en', EN.m42.title, 'U/en m42 回退冷开');
    var infoEn = await t33AssertView(p, EN.m42, 0, 'zh→en m42 后（en）');
    eq('U', 'zh→en m42：重渲后技术要求的场景选中回到中文默认第一个非通用场景「' + EN.m42.scenes[0].name + '」（不保留旧英文技术要求）', [infoEn.activeScene, infoEn.sceneButtons.filter(function(b){ return b.pressed; }).map(function(b){ return b.text; })], [EN.m42.scenes[0].name, [EN.m42.scenes[0].name]]);
    await t33CopyCheck(p, EN.m42, 0, 'en m42 默认');
    var enSecond = EN.m42.scenes[1].name;
    await p.click('#termView [data-tech-req="1"] .tech-scene[data-tech-scene=' + JSON.stringify(enSecond) + ']');
    var enToggled = await p.waitSoft('document.querySelector("#termView [data-tech-req=\\"1\\"] .tech-group[data-tech-group=\\"scene\\"] .tech-group-title").textContent === ' + JSON.stringify(enSecond), 3000);
    eq('U', 'en m42：点击第二个场景「' + enSecond + '」→ 只显示 General + ' + enSecond, enToggled, true);
    await t33AssertView(p, EN.m42, 1, 'en m42 点「' + enSecond + '」后');
    await t33CopyCheck(p, EN.m42, 1, 'en m42 切换后');

    /* ---------- 5. HT250 另一种场景结构：zh 默认「铸造件」→「机加工件」；en Castings → Machined Parts ---------- */
    await t33Open(p, 'ht250', 'zh', ZH.ht250.title, 'U/zh ht250');
    await t33AssertView(p, ZH.ht250, 0, 'zh ht250 默认（铸造件）');
    await t33CopyCheck(p, ZH.ht250, 0, 'zh ht250 默认');
    var hz2 = ZH.ht250.scenes[1].name;
    await p.click('#termView [data-tech-req="1"] .tech-scene[data-tech-scene=' + JSON.stringify(hz2) + ']');
    eq('U', 'zh ht250：点击「' + hz2 + '」→ 场景切换成功，不混入 m42 的旧场景状态', await p.waitSoft('document.querySelector("#termView [data-tech-req=\\"1\\"] .tech-group[data-tech-group=\\"scene\\"] .tech-group-title").textContent === ' + JSON.stringify(hz2), 3000), true);
    await t33AssertView(p, ZH.ht250, 1, 'zh ht250 点「' + hz2 + '」后');
    await t33Open(p, 'ht250', 'en', EN.ht250.title, 'U/en ht250');
    await t33AssertView(p, EN.ht250, 0, 'en ht250 默认（Castings）');
    var he2 = EN.ht250.scenes[1].name;
    await p.click('#termView [data-tech-req="1"] .tech-scene[data-tech-scene=' + JSON.stringify(he2) + ']');
    eq('U', 'en ht250：点击「' + he2 + '」→ 场景切换成功', await p.waitSoft('document.querySelector("#termView [data-tech-req=\\"1\\"] .tech-group[data-tech-group=\\"scene\\"] .tech-group-title").textContent === ' + JSON.stringify(he2), 3000), true);
    await t33AssertView(p, EN.ht250, 1, 'en ht250 点「' + he2 + '」后');
    await t33CopyCheck(p, EN.ht250, 1, 'en ht250 切换后');

    /* ---------- 6. overview 反例：无技术要求数据 → 不渲染新模块，也不误出旧参考框 ---------- */
    for (var oi = 0; oi < 2; oi++) {
      var olang = oi === 0 ? 'zh' : 'en';
      await t33Open(p, 'overview', olang, T32_TITLES[olang].overview, 'U/overview ' + olang);
      var ov = await p.evalJson('(' + t33Probe.toString() + ')()');
      eq('U', 'overview ' + olang + '：非词条卡无 techReq → 0 个新模块 / 0 个旧 req-box / 0 旧参考标题，正文仍正常渲染',
        [ov.visible, ov.techBoxCount, ov.reqBoxCount, ov.legacyHeadingCount, ov.docSecCount > 0], [true, 0, 0, 0, true]);
    }

    /* ---------- 7. 窄屏触屏（粗指针）真实布局：zh/en 在 320/390 下 44px 热区与无横向溢出 ---------- */
    await t33Open(p, 'm42', 'zh', ZH.m42.title, 'U/触屏起点 zh m42');
    await t33AssertView(p, ZH.m42, 0, '触屏前 zh m42');
    await t32Touch(p, true);
    await t33TouchCheck(p, ZH.m42, 320, '触屏 zh m42');
    await t33TouchCheck(p, ZH.m42, 390, '触屏 zh m42');
    await t33Open(p, 'm42', 'en', EN.m42.title, 'U/触屏起点 en m42');
    await t33TouchCheck(p, EN.m42, 320, '触屏 en m42');
    await t33TouchCheck(p, EN.m42, 360, '触屏 en m42');
    await t32Touch(p, false);
    await p.viewport(1272, 900, false);
  } finally {
    if (p) { try { await p.send('Target.closeTarget', { targetId: p.targetId }); } catch (e) { /* 清理不覆盖原错误 */ } }
    if (tmp) fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 });
    if (auditTmp) fs.rmSync(auditTmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 });
  }
}


/* T33：全量材料技术要求源数据审计（不启动浏览器，不改源；真实内容逐编号解析）。
   T32 的旧参考节回归已退役——旧节在源层迁出为 0，交互由 U 组真实 DOM 验证。 */
function t33FullShape(terms, general) {
  var out = { entries: 0, missing: 0, sections: 0, generalFirstBad: 0, sceneBad: 0, itemsBad: 0, textBad: 0, scene1: 0, scene2: 0, scene3: 0, otherScene: 0, items3: 0, items4: 0, items5: 0, items6: 0 };
  for (var i = 0; i < terms.length; i++) {
    var term = terms[i];
    if (term.id === 'overview') continue;
    out.entries++;
    var tr = term.techReq;
    if (!tr || !Array.isArray(tr.sections)) { out.missing++; continue; }
    var ss = tr.sections; out.sections += ss.length;
    var generalCount = 0;
    for (var gi = 0; gi < ss.length; gi++) if (ss[gi].name === general) generalCount++;
    if (ss.length < 2 || ss.length > 4 || ss[0].name !== general || generalCount !== 1) out.generalFirstBad++;
    var sceneCount = ss.length - 1;
    if (sceneCount === 1) out.scene1++; else if (sceneCount === 2) out.scene2++; else if (sceneCount === 3) out.scene3++; else out.otherScene++;
    for (var si = 0; si < ss.length; si++) {
      var items = ss[si].items || [];
      if (items.length < 3 || items.length > 6) out.itemsBad++;
      else out['items' + items.length]++;
      for (var ii = 0; ii < items.length; ii++) {
        var label = items[ii].label, text = items[ii].text;
        if (typeof label !== 'string' || typeof text !== 'string' || !label.trim() || !text.trim() || /[\r\n]/.test(label + text)) out.textBad++;
      }
    }
  }
  return out;
}
async function groupT(browser) {
  if (!wantGroup('T')) return;
  console.log('\n[T] T33：材料技术要求全量源数据契约（双语收缩 2026-12-20：技术要求仅中文进入视图，闸门只审中文源）');
  var atlasDir = path.join(ROOT, 'content', '图鉴', 'mat');
  var S = snapshot.shared.techReq;
  var zhTerms = parseKnowledgeDir(path.join(atlasDir, '知识库'));
  eq('T', '全量词条数：zh ' + S.zhTerms + '（含 overview）', zhTerms.length, S.zhTerms);
  var expected = zhTerms.filter(function(t){ return t.id !== 'overview'; }).map(function(t){ return t.id; }).sort();
  eq('T', '待配技术要求的材料编号：' + S.ids + ' 个，overview 除外', [expected.length, expected.indexOf('overview') < 0], [S.ids, true]);
  var aud = auditTechReq(atlasDir, { ids: zhTerms.map(function(t){ return t.id; }) });
  eq('T', '全量源审计（中文为准）：expected/zhValid/zhFiles = ' + S.ids + '，errors 0，missingZh 0（英文目录仅留档、不作闸门）',
    [aud.stats.expected, aud.stats.zhValid, aud.stats.zhFiles, aud.errors.length, aud.missingZh.length], [S.ids, S.ids, S.ids, 0, 0]);
  var legacyIds = zhTerms.filter(function(t){ return (t.sections || []).some(function(s){ return isLegacyReqHeading(s.h); }); }).map(function(t){ return t.id; });
  eq('T', '旧「工程图技术要求（参考）」节：中文源 0 残留（源卡已迁出）', legacyIds.length, 0);
  var zhMap = loadTechReqMap(atlasDir, 'zh');
  eq('T', '独立源文件恰按 ' + S.ids + ' 个编号加载：zh ' + S.ids + ' 个 key，无 overview、无多余 id',
    [Object.keys(zhMap).length, Object.prototype.hasOwnProperty.call(zhMap, 'overview'), Object.keys(zhMap).sort().join('\n') === expected.join('\n')], [S.ids, false, true]);
  attachTechReq(zhTerms, zhMap);
  var zs = t33FullShape(zhTerms, '通用');
  var oz = zhTerms.filter(function(t){ return t.id === 'overview' && t.techReq; }).length;
  eq('T', S.ids + ' 张材料词条均挂上中文 techReq；overview 0；第一非通用场景可回退', [zs.entries, zs.missing, oz], [S.ids, 0, 0]);
  eq('T', '结构硬约束（中文）：通用在首节且唯一、场景 1–3 个、每节 3–6 条、标签与正文非空且无换行 — 违例全 0',
    [zs.generalFirstBad, zs.sceneBad, zs.itemsBad, zs.textBad], [0, 0, 0, 0]);
  eq('T', '节数与场景分布：总节 ' + S.sections + '；场景数 1/2/3 = ' + S.scene1 + '/' + S.scene2 + '/' + S.scene3 + '；无 0 或 >3',
    [zs.sections, zs.scene1, zs.scene2, zs.scene3, zs.otherScene], [S.sections, S.scene1, S.scene2, S.scene3, 0]);
  eq('T', '每节条目数分布；合计 ' + S.items + ' 条：3/4/5/6 条 = ' + S.items3 + '/' + S.items4 + '/' + S.items5 + '/' + S.items6,
    [zs.items3, zs.items4, zs.items5, zs.items6], [S.items3, S.items4, S.items5, S.items6]);
  eq('T', '条目合计等于期望表 items', zs.items3 * 3 + zs.items4 * 4 + zs.items5 * 5 + zs.items6 * 6, S.items);
}

/* V · v1.12.0 批次3（2026-12-28）：更新日志未读红点（出现 / 消失）＋分类小节锚点复制（round-trip）
   夹具自带一条 2026-11-08 的日志条目，单文件版上验两件事；线上拆包版（构建期注入 __changelog.latest）
   由 engineering/线上体检.mjs 的 A9 覆盖。 */
async function groupV(browser, sites) {
  if (!wantGroup('V')) return;
  console.log('\n[V] 未读红点（出现 / 消失）与小节锚点复制（round-trip）');
  const site = sites[sites.length - 1];
  const base = pathToFileURL(site.file).href;
  const CL_LINK = "#navLinks a[data-nav='changelog']";
  const DOT = CL_LINK + ' .cl-unread';
  const BTN = "button.sec-copy[data-seccopy='cat-ca1']";
  const page = await browser.newPage(base + '#topic=ta1&atlas=alp&lang=zh', 'V');
  try {
    /* —— A：未读红点 —— */
    /* 首访：清掉已读记录后冷开 → 以当前最新条目为基线，不显示红点 */
    await page.clearStorage();
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=zh', 'V/首访');
    eq('V', '首访：无已读记录时不显示红点', await page.waitSoft('!!document.querySelector("' + DOT + '")', 1200), false);
    eq('V', '首访：已读基线 = 最新条目日期', await page.evalRaw('localStorage.getItem("kbtpl_cl_read_v1")'), '2026-11-08');

    /* 有新条目：把已读日期改旧 → 冷开出现红点（aria-label / title 齐全，不靠颜色） */
    await page.evalRaw('localStorage.setItem("kbtpl_cl_read_v1","2026-01-01")');
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=zh', 'V/未读');
    const dotShown = await page.waitSoft('!!document.querySelector("' + DOT + '")', 5000);
    check(nextId('V'), '未读：红点出现', dotShown, dotShown ? '' : '5 秒内没等到 .cl-unread');
    if (dotShown) {
      eq('V', '未读：红点 aria-label（中文）', await page.evalRaw('document.querySelector("' + DOT + '").getAttribute("aria-label")'), '有未读更新');
      /* 引擎把 title 统一收进 data-tip（全站自绘提示），所以提示文字取 title 或 data-tip */
      eq('V', '未读：红点提示文字（title→data-tip）',
        await page.evalRaw('(function(){var d=document.querySelector("' + DOT + '");return d.getAttribute("title")||d.getAttribute("data-tip")||"";})()'),
        '有未读更新');
      const geo = await page.evalJson('(function(){var d=document.querySelector("' + DOT + '"),r=d.getBoundingClientRect(),cs=getComputedStyle(d);'
        + 'var a=d.closest("a"),o=document.querySelector("#navLinks a[data-nav=\'practice\']");'
        + 'return {w:Math.round(r.width*100)/100,h:Math.round(r.height*100)/100,pos:cs.position,'
        + 'linkH:a.getBoundingClientRect().height,otherH:o?o.getBoundingClientRect().height:0};})()');
      check(nextId('V'), '未读：红点 6–8px', geo.w >= 6 && geo.w <= 8 && geo.h >= 6 && geo.h <= 8, geo.w + '×' + geo.h);
      eq('V', '未读：红点绝对定位（不占导航布局）', geo.pos, 'absolute');
      check(nextId('V'), '未读：导航项高度不变（与相邻项一致）', Math.abs(geo.linkH - geo.otherH) <= 1,
        geo.linkH + ' vs ' + geo.otherH);
    }

    /* 英文界面同样生效 */
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=en', 'V/未读英文');
    const enDot = await page.waitSoft('!!document.querySelector("' + DOT + '")', 5000);
    check(nextId('V'), '未读（英文界面）：红点出现', enDot, enDot ? '' : '5 秒内没等到 .cl-unread');
    if (enDot) eq('V', '未读（英文界面）：aria-label', await page.evalRaw('document.querySelector("' + DOT + '").getAttribute("aria-label")'), 'Unread updates');

    /* 窄屏不溢出（红点落在链接自身内边距里） */
    await page.viewport(320, VIEW_H, false);
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=zh', 'V/窄屏');
    await page.waitSoft('!!document.querySelector("' + DOT + '")', 5000);
    const ov = await page.evalJson(EX_OVERFLOW);
    check(nextId('V'), '窄屏 320：带红点无横向溢出', ov.scroll <= ov.client, JSON.stringify(ov));
    await page.clearViewport();

    /* 打开 #changelog → 写入已读、红点消失；刷新后不再出现 */
    await page.reloadWithHash('#changelog&lang=zh', 'V/日志');
    const dotGone = await page.waitSoft('!document.querySelector("' + DOT + '")', 5000);
    check(nextId('V'), '打开更新日志：红点消失', dotGone, dotGone ? '' : '红点仍在');
    eq('V', '打开更新日志：已读日期 = 最新条目日期', await page.evalRaw('localStorage.getItem("kbtpl_cl_read_v1")'), '2026-11-08');
    await page.reloadWithHash('#topic=ta1&atlas=alp&lang=zh', 'V/读后');
    eq('V', '读后冷开：红点不再出现', await page.waitSoft('!!document.querySelector("' + DOT + '")', 1200), false);
  } finally {
    await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
  }

  /* —— B：小节锚点复制 —— */
  /* 无头环境不保证剪贴板可写：把两条复制通路都换成「捕获 + 成功」，好让断言读到真正复制出去的地址。
     引擎自身的失败降级（静默）不在这里验 —— 本组只验 URL 口径与交互。 */
  const STUB_COPY = '(function(){window.__copied="";'
    + 'var cap=function(t){window.__copied=String(t);return Promise.resolve();};'
    + 'try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText=cap;}'
    + 'else{Object.defineProperty(navigator,"clipboard",{value:{writeText:cap},configurable:true});}}catch(e){}'
    + 'try{document.execCommand=function(cmd){if(cmd==="copy"){var ta=document.querySelector("textarea[readonly]");'
    + 'if(ta)window.__copied=ta.value;return true;}return false;};}catch(e){}'
    + 'return 1;})()';
  const pageB = await browser.newPage(base + '#topic=ta1&atlas=alp&lang=zh', 'V/复制');
  let copied = '';
  try {
    await pageB.waitFor('!!document.querySelector("' + BTN + '")', 6000, '复制按钮出现');
    eq('V', '复制按钮：aria-label 与可见文案一致（中文）', await pageB.evalRaw('document.querySelector("' + BTN + '").getAttribute("aria-label")'), '复制链接');
    eq('V', '复制按钮：原生 button（键盘可聚焦）', await pageB.evalRaw('document.querySelector("' + BTN + '").tagName'), 'BUTTON');
    /* 触控热区必须是真实元素盒（线上体检 B8 量控件自身矩形，伪元素外扩不算数）；胶囊与标题行不得被撑高 */
    const hit = await pageB.evalJson('(function(){var b=document.querySelector("' + BTN + '"),r=b.getBoundingClientRect(),'
      + 'p=b.querySelector(".sec-copy-txt").getBoundingClientRect(),h=b.closest("h2").getBoundingClientRect();'
      + 'return {w:Math.round(r.width*100)/100,hh:Math.round(r.height*100)/100,pw:Math.round(p.width*100)/100,'
      + 'ph:Math.round(p.height*100)/100,h2:Math.round(h.height*100)/100};})()');
    check(nextId('V'), '复制按钮：触控热区 ≥44×44（真实元素盒，非伪元素外扩）', hit.w >= 44 && hit.hh >= 44, hit.w + '×' + hit.hh);
    check(nextId('V'), '复制按钮：胶囊仍 22px 高、标题行未被撑高', hit.ph <= 24 && hit.h2 <= 40,
      '胶囊 ' + hit.pw + '×' + hit.ph + '；标题行高 ' + hit.h2);
    await pageB.evalRaw(STUB_COPY);
    const hashBefore = await pageB.evalRaw('location.hash');
    await pageB.click(BTN);
    const gotCopy = await pageB.waitSoft('window.__copied.length > 0', 3000);
    copied = await pageB.evalRaw('window.__copied');
    check(nextId('V'), '复制出的 URL 同时带路由（atlas/topic/lang）与小节锚点',
      gotCopy && /^file:\/\//.test(copied) && /[#&]topic=ta1/.test(copied) && /[#&]atlas=alp/.test(copied) &&
      /[#&]lang=zh/.test(copied) && /[#&]sec=cat-ca1/.test(copied), copied || '（没捕获到复制内容）');
    eq('V', '点复制按钮：不跳页（地址栏不变）', await pageB.evalRaw('location.hash'), hashBefore);
    eq('V', '复制成功：按钮显示「已复制」', await pageB.evalRaw('document.querySelector("' + BTN + ' .sec-copy-txt").textContent'), '已复制');
    await sleep(1700);
    eq('V', '约 1.5 秒后按钮文案复原', await pageB.evalRaw('document.querySelector("' + BTN + ' .sec-copy-txt").textContent'), '复制链接');
  } finally {
    await pageB.send('Target.closeTarget', { targetId: pageB.targetId }).catch(() => {});
  }

  /* round-trip：把复制出的地址整页冷开（矮视口，逼出真实滚动） */
  const pageC = await browser.newPage('', 'V/round-trip');
  try {
    await pageC.viewport(900, 360, false);
    await pageC.navigate(copied, 'V/round-trip');
    await pageC.waitFor('!!document.getElementById("cat-ca1")', 8000, '目标分节出现');
    const landed = await pageC.waitSoft('(function(){var s=document.getElementById("cat-ca1");if(!s)return false;'
      + 'var r=s.getBoundingClientRect(),nav=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"))||60;'
      + 'return window.scrollY>0 && r.top>=nav-1 && r.top<=nav+60;})()', 6000);
    check(nextId('V'), '打开复制链接：滚到该小节且不被钉顶导航遮挡', landed,
      await pageC.evalRaw('(function(){var s=document.getElementById("cat-ca1");var r=s?s.getBoundingClientRect():null;'
        + 'return "scrollY=" + window.scrollY + " top=" + (r?Math.round(r.top):"无") + " hash=" + location.hash;})()'));
    const hashNow = await pageC.evalRaw('location.hash');
    check(nextId('V'), '打开后地址栏仍带路由与 sec=（可再次复制）',
      /[#&]sec=cat-ca1/.test(hashNow) && /[#&]topic=ta1/.test(hashNow) && /[#&]atlas=alp/.test(hashNow), hashNow);
    await pageC.evalRaw(STUB_COPY);
    await pageC.click(BTN);
    const reCopied = await pageC.waitSoft('window.__copied.length > 0', 3000);
    eq('V', 'round-trip 稳定：落地后再复制一次，地址与原链接一致',
      reCopied ? await pageC.evalRaw('window.__copied') : '（没捕获到复制内容）', copied);
    const errs = browser.clientErrors.filter(e => String(e.scope || '').indexOf('V') === 0);
    eq('V', '本组控制台 0 错误', errs.length, 0);
  } finally {
    await pageC.send('Target.closeTarget', { targetId: pageC.targetId }).catch(() => {});
  }
}

/* ==================== 4.x W: T40 发现层 v1（2026-12-31） ====================
   与 线上体检 B12 的分工：B12 验拆包版（dist-online）的请求集合与手机档触控热区；
   本组验数据侧契约（同义词表 / 派生轻字段）＋ 单文件版（file://）的发现视图行为。
   站点同 U 组：只读正式 content/，在自有临时目录重建，用后即清。 */
const EX_FD = `(function(){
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
    pressed: document.querySelectorAll('#topicView .fd-chip[aria-pressed="true"]').length,
    req: !!document.querySelector('#topicView .fd-req input[data-fd-req]:checked')
  };
})()`;
const EX_SEARCH_W = `(function(){
  var meta = document.querySelector('.search-meta');
  var first = document.querySelector('#topicView .card[data-card]');
  return {
    meta: meta ? (meta.innerText || '').replace(/\\s+/g, ' ').trim() : '',
    n: document.querySelectorAll('#topicView .card[data-card]').length,
    first: first ? first.getAttribute('data-card') : '',
    ht250: !!document.querySelector('#topicView [data-card="ht250"]')
  };
})()`;
const EX_REL_W = `(function(){
  return {
    blocks: Array.prototype.map.call(document.querySelectorAll('#termView .rel-sec .rel-h'), function(h){ return (h.textContent || '').trim(); }),
    chips: document.querySelectorAll('#termView .rel-sec .next-chip').length,
    links: document.querySelectorAll('#termView .rel-sec a.next-chip[href]').length,
    termChips: document.querySelectorAll('#termView .rel-sec .next-chip[data-term]').length
  };
})()`;
const typeSearch = kw => '(function(){var i=document.getElementById("searchInput");i.value=' + JSON.stringify(kw)
  + ';i.dispatchEvent(new Event("input",{bubbles:true}));return 1})()';
/* 搜索结果是分批渲染的：只等 .search-meta 出现会读到「上一条查询的计数 / 还没渲染完的列表」。
   判据＝meta 已换成当前查询，且 #topicView 里的卡片数等于 meta 报的条数（与 线上回归 ⑨ 同口径）。 */
const exSearchReady = kw => '(function(){var m=document.querySelector(".search-meta");if(!m)return false;var t=m.innerText||"";'
  + 'if(t.indexOf(' + JSON.stringify(kw) + ')<0)return false;'
  + 'var g=t.match(/(\\d+)\\s*条结果/);if(!g)return false;var n=parseInt(g[1],10);'
  + 'return n>0 && document.querySelectorAll("#topicView .card[data-card]").length===n;})()';

async function groupW(browser) {
  if (!wantGroup('W')) return;
  console.log('\n[W] T40 发现层：同义词表契约 ＋ 派生轻字段 ＋ 单文件版发现视图');
  /* ---------- 0. 数据侧契约（不进浏览器） ---------- */
  const groups = loadSynonyms(path.join(ROOT, 'content'));
  const flat = groups.reduce((a, g) => a.concat(g), []);
  const lower = flat.map(w => w.toLowerCase());
  check(nextId('W'), '同义词表：' + groups.length + ' 组，每组 ≥2 词、跨组无重复',
    groups.length >= 3 && groups.every(g => g.length >= 2) && new Set(lower).size === lower.length,
    '组数 ' + groups.length + '／词数 ' + flat.length);
  const must = [['未注公差', '一般公差'], ['电池', '电芯'], ['HT250', '灰铸铁']];
  check(nextId('W'), '同义词表：任务书点名的三组各自落在同一组里',
    must.every(pair => groups.some(g => { const low = g.map(w => w.toLowerCase()); return pair.every(w => low.indexOf(w.toLowerCase()) >= 0); })),
    flat.slice(0, 14).join(' / '));
  check(nextId('W'), '同义词表：中英都有（至少一组含英文词）',
    groups.some(g => g.some(w => /[A-Za-z]{3}/.test(w))), '');
  const synTmp = makeTempDir('atlas-syn-');
  try {
    eq('W', '同义词表：缺文件返回空表（不阻断构建）', loadSynonyms(synTmp), []);
    const synFile = path.join(synTmp, SYNONYM_FILE);
    fs.writeFileSync(synFile, '# 注释行\n\n> 说明行\n\n甲 | 乙\n', 'utf8');
    eq('W', '同义词表：注释 / 说明行不解析，只取数据行', loadSynonyms(synTmp), [['甲', '乙']]);
    fs.writeFileSync(synFile, '甲\n', 'utf8');
    let e1 = ''; try { loadSynonyms(synTmp); } catch (e) { e1 = e.message; }
    check(nextId('W'), '同义词表：数据行没有「|」→ 报错并带行号', /同义词表\.md:1/.test(e1), e1);
    fs.writeFileSync(synFile, '甲 | 乙\n乙 | 丙\n', 'utf8');
    let e2 = ''; try { loadSynonyms(synTmp); } catch (e) { e2 = e.message; }
    check(nextId('W'), '同义词表：跨组重复 → 报错并指出首次出现的行号', /第 1 行/.test(e2), e2);
  } finally {
    if (KEEP) console.log('  · 同义词夹具保留：' + synTmp);
    else { try { fs.rmSync(synTmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); } catch (e) { console.log('  · 同义词夹具未能删除：' + synTmp); } }
  }
  const probe = manifestOf({ id: 'x', name: 'X', techReq: { sections: [{ name: '通用' }, { name: '铸造件' }] }, quiz: { q: '问', options: ['a', 'b', 'c', 'd'] } });
  eq('W', '派生轻字段：reqScenes 取技术要求各节名、hasQuiz 认选择题', [probe.reqScenes, probe.hasQuiz], [['通用', '铸造件'], true]);
  const bare = manifestOf({ id: 'y', name: 'Y' });
  check(nextId('W'), '派生轻字段：没有技术要求 / 题目时不派生（清单不添空字段）',
    bare.reqScenes === undefined && bare.hasQuiz === undefined, JSON.stringify(bare));

  /* ---------- 1. 单文件版发现视图（真实内容临时站） ---------- */
  let tmp = null, page = null;
  try {
    tmp = makeTempDir('atlas-find-');
    const file = path.join(tmp, 'site.html');
    const built = buildSite({ contentDir: path.join(ROOT, 'content'), outPath: file, templatePath: TEMPLATE });
    console.log('  · T40 临时真实站：' + file + '（' + built.bytes + ' 字节，仅临时区）');
    const base = pathToFileURL(file).href;
    page = await browser.newPage(base + '#find&lang=zh', 'W/发现');
    await page.viewport(1440, 900, false);
    await page.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT_MS, '发现视图');
    const s0 = await page.evalJson(EX_FD);
    eq('W', '发现视图：body.is-find 且侧栏隐藏', [s0.isFind, s0.sideNav], [true, 'none']);
    check(nextId('W'), '发现视图：结果计数与列表一致（' + s0.meta + '）',
      s0.total > 0 && s0.rows > 0 && s0.rows <= s0.total, 'rows ' + s0.rows + '／total ' + s0.total);
    /* 组合筛选：展开材料组 → 选材料；再展开工艺组 → 选工艺（取计数 > 0 的第一个，保证交集非空） */
    await page.click('#topicView .fd-group[data-fd-group="mat"] > summary');
    await page.waitFor('!!document.querySelector(\'#topicView .fd-group[data-fd-group="mat"][open]\')', 5000, '展开材料组');
    const matVal = await page.evalRaw('(function(){var c=document.querySelector(\'#topicView .fd-chip[data-fd-dim="mat"]\');return c?c.getAttribute("data-fd-val"):""})()');
    await page.click('#topicView .fd-chip[data-fd-dim="mat"][data-fd-val="' + matVal + '"]');
    await page.waitFor('!!document.querySelector(\'#topicView .fd-chip[data-fd-dim="mat"][data-fd-val="' + matVal + '"][aria-pressed="true"]\')', 8000, '选中材料');
    const s1 = await page.evalJson(EX_FD);
    check(nextId('W'), '选材料：计数收窄、URL 带 mat=',
      s1.total < s0.total && s1.total > 0 && /[#&]mat=/.test(s1.hash), s1.meta + '｜' + s1.hash);
    await page.click('#topicView .fd-group[data-fd-group="proc"] > summary');
    await page.waitFor('!!document.querySelector(\'#topicView .fd-group[data-fd-group="proc"][open]\')', 5000, '展开工艺组');
    const procVal = await page.evalRaw('(function(){var cs=document.querySelectorAll(\'#topicView .fd-chip[data-fd-dim="proc"]\');for(var i=0;i<cs.length;i++){var n=cs[i].querySelector(".fd-chip-n");if(n&&parseInt(n.textContent,10)>0)return cs[i].getAttribute("data-fd-val");}return ""})()');
    await page.click('#topicView .fd-chip[data-fd-dim="proc"][data-fd-val="' + procVal + '"]');
    await page.waitFor('!!document.querySelector(\'#topicView .fd-chip[data-fd-dim="proc"][data-fd-val="' + procVal + '"][aria-pressed="true"]\')', 8000, '选中工艺');
    const s2 = await page.evalJson(EX_FD);
    check(nextId('W'), '材料 + 工艺：计数不增、已选 2 项、URL 带 proc=',
      s2.total > 0 && s2.total <= s1.total && s2.pressed === 2 && /[#&]proc=/.test(s2.hash), s2.meta + '｜' + s2.hash);
    /* URL 可分享：把地址栏原样冷开 */
    await page.reloadWithHash(s2.hash, 'W/深链');
    await page.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT_MS, '深链恢复');
    const s3 = await page.evalJson(EX_FD);
    eq('W', 'URL 可分享：深链冷开恢复同一筛选与计数', [s3.total, s3.pressed], [s2.total, 2]);
    /* 只看有技术要求：真实鼠标点复选框（透明 input 铺满整条 label） */
    await page.click('#topicView .fd-req input[data-fd-req]');
    const s4 = await page.evalJson(EX_FD);
    check(nextId('W'), '勾「只看有技术要求」：计数不增、URL 带 req=1',
      s4.req && s4.total <= s3.total && /[#&]req=1/.test(s4.hash), s4.meta + '｜' + s4.hash);
    /* 清除全部 */
    await page.click('#topicView .fd-clear[data-fd-clear="all"]');
    await page.waitFor('!!document.querySelector("#topicView .fd-row") && !document.querySelector(\'#topicView .fd-chip[aria-pressed="true"]\')', 8000, '清除全部');
    const s5 = await page.evalJson(EX_FD);
    eq('W', '清除全部：回到全量', [s5.total, s5.pressed, s5.req], [s0.total, 0, false]);
    /* 空结果引导 */
    await page.reloadWithHash('#find&lang=zh&scn=' + encodeURIComponent('不存在的场景XYZ'), 'W/空态');
    await page.waitFor('!!document.querySelector("#topicView .fd-empty")', WAIT_MS, '空结果');
    const s6 = await page.evalJson(EX_FD);
    check(nextId('W'), '空结果：有引导、已选场景仍可取消、给出推荐组合',
      s6.total === 0 && s6.empty && s6.orphan >= 1 && s6.presets >= 1, s6.meta + '｜orphan ' + s6.orphan + '｜presets ' + s6.presets);
    await page.click('#topicView .fd-empty .fd-btn[data-fd-clear="all"]');
    await page.waitFor('!!document.querySelector("#topicView .fd-row")', 8000, '空态清除');
    eq('W', '空态一键清除：回到全量', (await page.evalJson(EX_FD)).total, s0.total);
    /* 卡片互链 */
    await page.reloadWithHash('#term=ht250&atlas=mat&lang=zh', 'W/互链');
    await page.waitFor('!!document.querySelector("#termView .rel-sec")', WAIT_MS, '互链区');
    const rel = await page.evalJson(EX_REL_W);
    check(nextId('W'), '详情页互链：按需出现（' + rel.blocks.join('/') + '）',
      rel.blocks.length >= 2 && rel.chips > 0, 'chips ' + rel.chips + '／链接 ' + rel.links + '／同类 ' + rel.termChips);
    if (rel.links > 0) {
      const before = await page.evalRaw('location.hash');
      await page.click('#termView .rel-sec a.next-chip[href]');
      const moved = await page.waitSoft('location.hash !== ' + JSON.stringify(before), 5000);
      check(nextId('W'), '互链链接可跳（跨部主题 / 标准搜索）', moved, await page.evalRaw('location.hash'));
    }
    if (rel.termChips > 0) {
      await page.reloadWithHash('#term=ht250&atlas=mat&lang=zh', 'W/互链2');
      await page.waitFor('!!document.querySelector("#termView .rel-sec .next-chip[data-term]")', WAIT_MS, '同类芯片');
      await page.click('#termView .rel-sec .next-chip[data-term]');
      const moved2 = await page.waitSoft('location.hash.indexOf("term=ht250") < 0 && /[#&]term=/.test(location.hash)', 5000);
      check(nextId('W'), '同类材料芯片可跳到另一张卡', moved2, await page.evalRaw('location.hash'));
    }
    /* 同义词 / 别名 */
    await page.reloadWithHash('#topic=t3&atlas=mat&lang=zh', 'W/搜索');
    await page.waitFor('!!document.querySelector("#topicView .card")', WAIT_MS, 'mat t3 列表');
    await page.evalRaw(typeSearch('未注公差'));
    await page.waitFor(exSearchReady('未注公差'), 8000, '「未注公差」渲染完成');
    const q1 = await page.evalJson(EX_SEARCH_W);
    eq('W', '原文命中数与期望表一致（「未注公差」' + snapshot.shared.matSearch.hits + ' 条）', q1.n, snapshot.shared.matSearch.hits);
    await page.evalRaw(typeSearch('灰口铸铁'));
    await page.waitFor(exSearchReady('灰口铸铁'), 8000, '「灰口铸铁」渲染完成');
    const q2 = await page.evalJson(EX_SEARCH_W);
    check(nextId('W'), '别名命中：库里没有「灰口铸铁」，靠同义词表命中 HT250',
      q2.meta.indexOf('灰口铸铁') >= 0 && q2.ht250 && q2.n > 0, q2.meta);
    await page.evalRaw(typeSearch('HT250'));
    await page.waitFor(exSearchReady('HT250'), 8000, '「HT250」渲染完成');
    const q3 = await page.evalJson(EX_SEARCH_W);
    eq('W', '相关度不被同义词拉低：原名「HT250」仍排第一', q3.first, 'ht250');
    /* 窄屏 */
    await page.viewport(320, VIEW_H, true);
    await page.reloadWithHash('#find&lang=zh', 'W/窄屏');
    await page.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT_MS, '窄屏发现视图');
    const ov = await page.evalJson(EX_OVERFLOW);
    check(nextId('W'), '窄屏 320：发现视图无横向溢出', ov.scroll <= ov.client, JSON.stringify(ov));
    await page.clearViewport();
    const errs = browser.clientErrors.filter(e => String(e.scope || '').indexOf('W') === 0);
    eq('W', '本组控制台 0 错误', errs.length, 0);
    const ext = browser.external.filter(e => String(e.scope || '').indexOf('W') === 0);
    eq('W', '本组外部请求 0', ext.length, 0);
  } finally {
    if (page) await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
    if (tmp) {
      if (KEEP) console.log('  · T40 临时站保留：' + tmp);
      else { try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); } catch (e) { console.log('  · T40 临时站未能删除：' + tmp); } }
    }
  }
}

/* ==================== 4.x X: T41 体验补齐（2026-12-31） ====================
   站点同 U / W 组：只读正式 content/，在自有临时目录重建一份真实站点，用后即清。
   覆盖：首屏骨架（静态占位 + 落地即收）、搜索空态入口、对比框（加入 / 上限 4 / 移除 / URL 分享 /
   刷新保留 / 去对比占位 / Esc / 键盘）、统一复制文案、移动端（筛选抽屉 / 44px 热区 / 不横滚 /
   底部对比栏不遮内容）、Esc 清筛选。
   图片占位与失败重试单独开一页：那里故意注入一张坏图，页面必然出现一条资源加载错误，
   所以那一页只断言「错误都指向那张坏图」，不与其它页的「控制台 0 错误」混算。 */
const EX_TRAY = `(function(){
  var t = document.getElementById('cmpTray');
  var chips = t ? t.querySelectorAll('.cmp-chip') : [];
  return {
    hidden: !!(t && t.hidden),
    n: chips.length,
    names: Array.prototype.map.call(chips, function(c){ return (c.querySelector('.cmp-chip-t') || {}).textContent || ''; }),
    count: t ? ((t.querySelector('.cmp-tray-n') || {}).textContent || '') : '',
    go: !!document.querySelector('#cmpTray [data-cmp-go]'),
    hash: location.hash
  };
})()`;
const EX_GO = `(function(){
  var b = document.getElementById('cmpGo');
  if (!b) return null;
  return {
    h: (b.querySelector('.cmp-go-h') || {}).textContent || '',
    p: (b.querySelector('.cmp-go-p') || {}).textContent || '',
    items: b.querySelectorAll('.cmp-go-list li').length,
    url: (b.querySelector('.cmp-go-url') || {}).textContent || '',
    role: b.getAttribute('role'),
    modal: b.getAttribute('aria-modal'),
    hidden: b.hidden
  };
})()`;
const EX_T41_TOUCH = `(function(){
  var S = '.cmp-add,.cmp-tray-btn,.cmp-chip-x,.emp-btn,.fd-filter-btn,.fd-drawer-x';
  var all = document.querySelectorAll(S), bad = [], n = 0;
  for (var i = 0; i < all.length; i++){
    var e = all[i], r = e.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    n++;
    if (Math.min(r.width, r.height) < 44) bad.push(String(e.className).split(/\\s+/)[0] + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  }
  return { n: n, bad: bad, coarse: matchMedia('(any-pointer: coarse)').matches };
})()`;
const EX_T41_COVER = `(function(){
  var de = document.documentElement;
  de.scrollTop = de.scrollHeight;
  var tray = document.getElementById('cmpTray'), tr = tray ? tray.getBoundingClientRect() : null;
  var cards = document.querySelectorAll('#topicView .card[data-card]'), last = cards[cards.length - 1];
  var r = last ? last.getBoundingClientRect() : null;
  return { trayTop: tr ? Math.round(tr.top) : null, lastBottom: r ? Math.round(r.bottom) : null,
    spacer: getComputedStyle(document.getElementById('cmpSpacer')).height, scrollY: Math.round(window.scrollY) };
})()`;
const INJECT_IMG = `(function(){
  var d = document.createElement('div');
  d.id = 't41img';
  d.innerHTML = '<img id="t41bad" alt="故意注入的坏图" src="missing-t41.png">'
    + '<img id="t41good" alt="正常图" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">';
  document.body.insertBefore(d, document.body.firstChild);
  return 1;
})()`;

async function groupX(browser) {
  if (!wantGroup('X')) return;
  console.log('\n[X] T41 体验补齐：骨架 / 空态 / 对比框 / 移动端 / 键盘 / 统一复制文案');
  let tmp = null, page = null;
  try {
    tmp = makeTempDir('atlas-t41-');
    const file = path.join(tmp, 'site.html');
    const built = buildSite({ contentDir: path.join(ROOT, 'content'), outPath: file, templatePath: TEMPLATE });
    console.log('  · T41 临时真实站：' + file + '（' + built.bytes + ' 字节，仅临时区）');
    const base = pathToFileURL(file).href;

    /* ---------- A · 首屏不白屏 ---------- */
    const html = fs.readFileSync(file, 'utf8');
    check(nextId('X'), '首屏不白屏：产物 HTML 自带骨架占位与 aria-busy（脚本没跑也有内容可看）',
      html.indexOf('id="bootSkel"') > 0 && html.indexOf('aria-busy="true"') > 0,
      'bootSkel=' + (html.indexOf('id="bootSkel"') > 0) + ' aria-busy=' + (html.indexOf('aria-busy="true"') > 0));

    page = await browser.newPage(base + '#topic=t3&atlas=mat&lang=zh', 'X');
    await page.viewport(1440, 900, false);
    await page.waitFor('!!document.querySelector("#topicView .card[data-card]")', WAIT_MS, 'mat t3 列表');
    eq('X', '落版后骨架已移除、aria-busy 已摘掉',
      await page.evalJson('({skel: !!document.getElementById("bootSkel"), busy: document.getElementById("mainArea").hasAttribute("aria-busy")})'),
      { skel: false, busy: false });

    /* ---------- B · 搜索无结果 ---------- */
    await page.evalRaw(typeSearch('zzzznotfound'));
    await page.waitFor('!!document.querySelector("#topicView .emp") && document.querySelectorAll("#topicView .card[data-card]").length === 0', 8000, '搜索空态');
    const emp = await page.evalJson('(function(){var e=document.querySelector("#topicView .emp");'
      + 'return {h:(e.querySelector(".emp-h")||{}).textContent||"", p:(e.querySelector(".emp-p")||{}).textContent||"",'
      + 'btns:Array.prototype.map.call(e.querySelectorAll(".emp-btn"),function(b){return (b.textContent||"").replace(/\\s+/g," ").trim()}),'
      + 'role:e.getAttribute("role")};})()');
    check(nextId('X'), '搜索无结果：明确提示 + 三个下一步入口（改用关键词 / 清除搜索 / 刷新重试）',
      /没有匹配/.test(emp.h) && emp.btns.length === 3 && emp.role === 'status', emp.h + '｜' + emp.btns.join(' / '));
    await page.click('#topicView .emp-btn[data-emp="clear"]');
    const backToList = await page.waitSoft('document.querySelectorAll("#topicView .card[data-card]").length > 0 && !document.querySelector("#topicView .emp")', 8000);
    check(nextId('X'), '搜索空态：点「清除搜索」回到列表', backToList, await page.evalRaw('location.hash'));

    /* ---------- C · 对比框 ---------- */
    await page.waitFor('document.querySelectorAll("#topicView .card[data-card]").length >= 5', WAIT_MS, '至少 5 张卡');
    const ids = await page.evalJson('Array.prototype.map.call(document.querySelectorAll("#topicView .card[data-card]"),function(c){return c.getAttribute("data-card")})');
    const addSel = id => '#topicView .card[data-card="' + id + '"] .cmp-add';
    const firstBtn = await page.evalJson('(function(){var b=document.querySelector(' + JSON.stringify(addSel(ids[0])) + ');'
      + 'return b?{tag:b.tagName,pressed:b.getAttribute("aria-pressed"),aria:b.getAttribute("aria-label")}:null;})()');
    check(nextId('X'), '卡片「加入对比」：原生 button + aria-pressed=false + aria-label',
      !!firstBtn && firstBtn.tag === 'BUTTON' && firstBtn.pressed === 'false' && /加入对比/.test(firstBtn.aria), JSON.stringify(firstBtn));
    await page.click(addSel(ids[0]));
    await page.waitFor('!!document.querySelector("#cmpTray .cmp-chip")', 5000, '托盘出现');
    const t1 = await page.evalJson(EX_TRAY);
    check(nextId('X'), '加入第一张：托盘出现、计数 1 / 4、地址栏带 cmp=',
      !t1.hidden && t1.n === 1 && /[#&]cmp=/.test(t1.hash) && t1.go, t1.count + '｜' + t1.hash);
    for (let i = 1; i < 4; i++) await page.click(addSel(ids[i]));
    await page.waitFor('document.querySelectorAll("#cmpTray .cmp-chip").length === 4', 5000, '加满 4 张');
    eq('X', '加满：计数 4 / 4', (await page.evalJson(EX_TRAY)).n, 4);
    await page.click(addSel(ids[4]));
    await sleep(250);
    const t5 = await page.evalJson(EX_TRAY);
    const toastTxt = await page.evalRaw('(document.getElementById("toast")||{}).textContent || ""');
    check(nextId('X'), '第 5 张被拒：仍是 4 张并给出提示', t5.n === 4 && /最多/.test(toastTxt), t5.count + '｜toast=' + toastTxt);
    await page.click('#cmpTray .cmp-chip-x');
    await page.waitFor('document.querySelectorAll("#cmpTray .cmp-chip").length === 3', 5000, '移除一张');
    const t3 = await page.evalJson(EX_TRAY);
    const pressedAfter = await page.evalRaw('document.querySelector(' + JSON.stringify(addSel(ids[0])) + ').getAttribute("aria-pressed")');
    check(nextId('X'), '移除一张：计数 3 / 4、被移除那张的按钮回到未选',
      t3.n === 3 && pressedAfter === 'false', t3.count + '｜pressed=' + pressedAfter);
    /* URL 可分享 + 刷新保留：把地址栏原样冷开 */
    await page.reloadWithHash(t3.hash, 'X/分享');
    await page.waitFor('document.querySelectorAll("#cmpTray .cmp-chip").length === 3', WAIT_MS, '深链恢复对比框');
    const t3b = await page.evalJson(EX_TRAY);
    eq('X', 'URL 可分享 + 刷新保留：冷开恢复同样 3 张', t3b.names.slice().sort().join('|'), t3.names.slice().sort().join('|'));
    /* 「去对比」：明确去向与占位说明（矩阵留给 T42） */
    await page.click('#cmpTray [data-cmp-go]');
    await page.waitFor('!!document.querySelector("#cmpGo [data-cmp-share]")', 5000, '占位面板');
    const go = await page.evalJson(EX_GO);
    check(nextId('X'), '「去对比」给明确去向：说明 + 已选清单 + 可分享地址',
      /还没上线/.test(go.h) && /T42/.test(go.p) && go.items === 3 && /[#&]cmp=/.test(go.url) && go.role === 'dialog' && go.modal === 'true',
      go.h + '｜' + go.items + ' 项｜' + go.url.slice(-60));
    await page.key('Escape', 27, 'Escape');
    const goClosed = await page.waitSoft('document.getElementById("cmpGo").hidden === true', 4000);
    check(nextId('X'), 'Esc 关占位面板', goClosed, '');
    await page.click('#cmpTray [data-cmp-clear]');
    await page.waitFor('document.getElementById("cmpTray").hidden === true', 5000, '清空');
    const t0 = await page.evalJson(EX_TRAY);
    check(nextId('X'), '清空：托盘隐藏、地址栏不再带 cmp=', t0.hidden && t0.n === 0 && !/[#&]cmp=/.test(t0.hash), t0.hash);
    /* 键盘可达：焦点落在「加入对比」上按 Enter 即切换 */
    await page.evalRaw('(function(){document.querySelector(' + JSON.stringify(addSel(ids[0])) + ').focus();return 1})()');
    await page.key('Enter', 13, 'Enter', '\r');
    const kbOn = await page.waitSoft('document.querySelectorAll("#cmpTray .cmp-chip").length === 1', 4000);
    check(nextId('X'), '键盘可达：聚焦「加入对比」按 Enter 即加入', kbOn, '');
    await page.click('#cmpTray [data-cmp-clear]');
    await page.waitFor('document.getElementById("cmpTray").hidden === true', 5000, '清空');

    /* ---------- D · 统一复制文案 ---------- */
    const secAria = await page.evalJson('(function(){var b=document.querySelector("#topicView .cat-section .sec-copy");'
      + 'return b?{aria:b.getAttribute("aria-label"),txt:(b.querySelector(".sec-copy-txt")||{}).textContent||""}:null;})()');
    check(nextId('X'), '标题锚点：可见文案与 aria-label 一致（复制链接）',
      !!secAria && secAria.aria === '复制链接' && secAria.txt === '复制链接', JSON.stringify(secAria));
    await page.reloadWithHash('#term=ht250&atlas=mat&lang=zh', 'X/技术要求');
    await page.waitFor('!!document.querySelector("#termView [data-tech-copy]")', WAIT_MS, '技术要求卡');
    const tech = await page.evalJson('(function(){var b=document.querySelector("#termView [data-tech-copy]");'
      + 'return b?{aria:b.getAttribute("aria-label"),txt:(b.textContent||"").replace(/\\s+/g," ").trim()}:null;})()');
    check(nextId('X'), '技术要求卡：可见文案与 aria-label 一致（复制当前要求）',
      !!tech && tech.aria === '复制当前要求' && /复制当前要求/.test(tech.txt), JSON.stringify(tech));

    /* ---------- E · 移动端：筛选抽屉 + Esc 清筛选 ---------- */
    await page.viewport(390, 820, true);
    /* 触屏档（any-pointer:coarse）要单独开：只设 mobile 视口不会让粗指针媒体查询生效 */
    await page.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }).catch(() => {});
    await page.reloadWithHash('#find&lang=zh', 'X/窄屏发现');
    await page.waitFor('!!document.querySelector("#topicView .fd-row")', WAIT_MS, '窄屏发现视图');
    const fdBtn = await page.evalRaw('(function(){var b=document.querySelector("#topicView .fd-filter-btn");return b?getComputedStyle(b).display:"无";})()');
    check(nextId('X'), '窄屏：筛选收进抽屉（触发钮可见）', fdBtn !== 'none' && fdBtn !== '无', fdBtn);
    await page.click('#topicView .fd-filter-btn');
    const drawerOpen = await page.waitSoft('!!document.querySelector("#topicView .fd-facets.is-open")', 5000);
    const drawerDiag = await page.evalJson('(function(){var f=document.querySelector("#topicView .fd-facets");'
      + 'var s=document.querySelector(\'#topicView .fd-group[data-fd-group="mat"] > summary\');'
      + 'var cs=f?getComputedStyle(f):null,r=f?f.getBoundingClientRect():null,sr=s?s.getBoundingClientRect():null;'
      + 'var h=sr?document.elementFromPoint(sr.left+sr.width/2,sr.top+sr.height/2):null;'
      + 'return {open:!!(f&&f.classList.contains("is-open")),pos:cs?cs.position:"无",vis:cs?cs.visibility:"无",tf:cs?cs.transform:"无",'
      + 'z:cs?cs.zIndex:"无",rect:r?{w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),left:Math.round(r.left)}:null,'
      + 'sum:sr?{w:Math.round(sr.width),h:Math.round(sr.height),top:Math.round(sr.top),left:Math.round(sr.left)}:null,'
      + 'hit:h?(h.tagName+"."+String(h.className)):"无",vw:window.innerWidth,vh:window.innerHeight};})()');
    check(nextId('X'), '窄屏：点触发钮打开筛选抽屉', drawerOpen, JSON.stringify(drawerDiag));
    /* 抽屉里的分面组默认收起：先展开「材料」，再点第一个芯片（与桌面左栏同一套操作） */
    await page.click('#topicView .fd-group[data-fd-group="mat"] > summary');
    const matOpen = await page.waitSoft('!!document.querySelector(\'#topicView .fd-group[data-fd-group="mat"][open]\')', 5000);
    check(nextId('X'), '抽屉里可展开分面组', matOpen, matOpen ? '' : JSON.stringify(drawerDiag));
    const matVal = await page.evalRaw('(function(){var c=document.querySelector(\'#topicView .fd-chip[data-fd-dim="mat"]\');return c?c.getAttribute("data-fd-val"):""})()');
    const matSel = '#topicView .fd-chip[data-fd-dim="mat"][data-fd-val="' + matVal + '"]';
    await page.click(matSel);
    const picked = await page.waitSoft('!!document.querySelector(\'' + matSel + '[aria-pressed="true"]\')', 8000);
    const stillOpen = await page.evalRaw('!!document.querySelector("#topicView .fd-facets.is-open")');
    const hashMat = await page.evalRaw('location.hash');
    const diag = picked ? '' : await page.evalJson('(function(){var c=document.querySelector(' + JSON.stringify(matSel) + ');'
      + 'var r=c?c.getBoundingClientRect():null;var h=r?document.elementFromPoint(r.left+r.width/2,r.top+r.height/2):null;'
      + 'return {rect:r?{w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),left:Math.round(r.left)}:null,'
      + 'hit:h?(h.tagName+"."+String(h.className)):"无",pressed:document.querySelectorAll(\'#topicView .fd-chip[aria-pressed="true"]\').length,'
      + 'hash:location.hash,open:!!document.querySelector("#topicView .fd-facets.is-open"),matVal:' + JSON.stringify(matVal) + '};})()');
    check(nextId('X'), '抽屉里选条件：抽屉保持打开、地址栏带 mat=', picked && stillOpen && /[#&]mat=/.test(hashMat),
      hashMat + (diag ? '｜诊断 ' + JSON.stringify(diag) : ''));
    await page.key('Escape', 27, 'Escape');
    const drawerClosed = await page.waitSoft('!document.querySelector("#topicView .fd-facets.is-open")', 4000);
    const hashStill = await page.evalRaw('location.hash');
    check(nextId('X'), 'Esc 先关抽屉（条件不清）', drawerClosed && /[#&]mat=/.test(hashStill), hashStill);
    await page.key('Escape', 27, 'Escape');
    const cleared = await page.waitSoft('!document.querySelector(\'#topicView .fd-chip[aria-pressed="true"]\')', 5000);
    const hashCleared = await page.evalRaw('location.hash');
    check(nextId('X'), '再按 Esc：清空筛选（地址栏不再带 mat=）', cleared && !/[#&]mat=/.test(hashCleared), hashCleared);

    /* ---------- F · 移动端：对比栏不遮内容 / 不横滚 / 触控热区 ---------- */
    await page.reloadWithHash('#topic=t3&atlas=mat&lang=zh', 'X/窄屏列表');
    await page.waitFor('document.querySelectorAll("#topicView .card[data-card]").length >= 2', WAIT_MS, '窄屏列表');
    const ids2 = await page.evalJson('Array.prototype.map.call(document.querySelectorAll("#topicView .card[data-card]"),function(c){return c.getAttribute("data-card")})');
    await page.click('#topicView .card[data-card="' + ids2[0] + '"] .cmp-add');
    await page.waitFor('!!document.querySelector("#cmpTray .cmp-chip")', 5000, '窄屏托盘');
    const ov390 = await page.evalJson(EX_OVERFLOW);
    check(nextId('X'), '窄屏 390：带对比栏无横向溢出', ov390.scroll <= ov390.client, JSON.stringify(ov390));
    const touch = await page.evalJson(EX_T41_TOUCH);
    check(nextId('X'), '窄屏 390（触屏档）：新增可点控件 ≥44px', touch.coarse && touch.n > 0 && touch.bad.length === 0,
      'coarse=' + touch.coarse + '｜量了 ' + touch.n + ' 个' + (touch.bad.length ? '｜' + touch.bad.join(',') : ''));
    const cover = await page.evalJson(EX_T41_COVER);
    check(nextId('X'), '底部对比栏不遮内容：滚到底时最后一张卡在托盘之上',
      cover.lastBottom !== null && cover.trayTop !== null && cover.lastBottom <= cover.trayTop + 1, JSON.stringify(cover));
    await page.viewport(320, VIEW_H, true);
    await sleep(300);
    const ov320 = await page.evalJson(EX_OVERFLOW);
    check(nextId('X'), '窄屏 320：带对比栏无横向溢出', ov320.scroll <= ov320.client, JSON.stringify(ov320));
    await page.send('Emulation.setTouchEmulationEnabled', { enabled: false, maxTouchPoints: 1 }).catch(() => {});
    await page.clearViewport();
    const errs = browser.clientErrors.filter(e => String(e.scope || '').indexOf('X') === 0 && String(e.scope || '').indexOf('X/图片') !== 0);
    eq('X', '本组（不含图片页）控制台 0 错误', errs.length, 0);
    const ext = browser.external.filter(e => String(e.scope || '').indexOf('X') === 0);
    eq('X', '本组外部请求 0', ext.length, 0);
  } finally {
    if (page) await page.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {});
    if (tmp) {
      if (KEEP) console.log('  · T41 临时站保留：' + tmp);
      else { try { fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); } catch (e) { console.log('  · T41 临时站未能删除：' + tmp); } }
    }
  }

  /* ---------- G · 图片占位与失败重试（单独开页） ---------- */
  let tmpImg = null, pageImg = null;
  try {
    tmpImg = makeTempDir('atlas-t41img-');
    const file = path.join(tmpImg, 'site.html');
    buildSite({ contentDir: path.join(ROOT, 'content'), outPath: file, templatePath: TEMPLATE });
    pageImg = await browser.newPage(pathToFileURL(file).href + '#topic=t3&atlas=mat&lang=zh', 'X/图片');
    await pageImg.viewport(1440, 900, false);
    await pageImg.waitFor('!!document.querySelector("#topicView .card[data-card]")', WAIT_MS, '列表');
    await pageImg.evalRaw(INJECT_IMG);
    await pageImg.waitFor('!!document.querySelector(".kb-img-fail")', 6000, '坏图占位');
    /* 触发一次重渲，让引擎的「每次落版扫一遍图片」也过到这两张图上 */
    await pageImg.evalRaw('document.getElementById("searchClear").click()');
    await pageImg.waitFor('document.getElementById("t41bad").getAttribute("loading") === "lazy"', 6000, '懒加载标记');
    const imgState = await pageImg.evalJson('(function(){var f=document.querySelector(".kb-img-fail"),img=document.getElementById("t41bad");'
      + 'return {aria:f.getAttribute("aria-label"),retry:!!f.querySelector("[data-kb-img-retry]"),'
      + 'txt:(f.querySelector("span")||{}).textContent||"",loading:img.getAttribute("loading"),decoding:img.getAttribute("decoding"),'
      + 'state:img.getAttribute("data-kb-img"),hidden:getComputedStyle(img).display==="none"};})()');
    check(nextId('X'), '图片加载失败：明确提示 + 「刷新重试」入口 + 懒加载标记 + 坏图不再占位',
      /图片加载失败/.test(imgState.aria) && imgState.retry && imgState.loading === 'lazy' && imgState.decoding === 'async'
      && imgState.state === 'error' && imgState.hidden, JSON.stringify(imgState));
    await pageImg.click('.kb-img-fail [data-kb-img-retry]');
    const again = await pageImg.waitSoft('!!document.querySelector(".kb-img-fail")', 6000);
    check(nextId('X'), '点「刷新重试」：仍失败时提示不消失', again, '');
    const good = await pageImg.waitSoft('document.getElementById("t41good").getAttribute("data-kb-img") === "loaded"', 6000);
    check(nextId('X'), '正常图片：加载完成后标记 loaded', good,
      await pageImg.evalRaw('document.getElementById("t41good").getAttribute("data-kb-img")'));
    const imgErrs = browser.clientErrors.filter(e => String(e.scope || '').indexOf('X/图片') === 0);
    const unrelated = imgErrs.filter(e => !/t41|missing|ERR_FILE_NOT_FOUND|Failed to load resource/i.test(String(e.text || '')));
    eq('X', '图片页：控制台错误只来自那张故意注入的坏图（' + imgErrs.length + ' 条，另有 ' + unrelated.length + ' 条无关）', unrelated.length, 0);
  } finally {
    if (pageImg) await pageImg.send('Target.closeTarget', { targetId: pageImg.targetId }).catch(() => {});
    if (tmpImg) {
      if (KEEP) console.log('  · T41 图片临时站保留：' + tmpImg);
      else { try { fs.rmSync(tmpImg, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); } catch (e) { console.log('  · T41 图片临时站未能删除：' + tmpImg); } }
    }
  }
}

/* ==================== 5. 主流程 ==================== */
async function main() {
  const started = Date.now();
  console.log('=== 多图鉴浏览器回归（零第三方依赖） ===');

  const browserFile = findBrowser();
  if (!browserFile) {
    console.log('未验：找不到可用的无头浏览器。设置 JC_CHROME 或传 --chrome=<路径> 后重跑。');
    process.exit(2);
  }
  console.log('母版：' + TEMPLATE);
  console.log('浏览器：' + browserFile);
  console.log('夹具根：' + (process.env.JC_TMP || '（项目内 tmp/）'));

  let fixture = null, browser = null, fatal = null, fatalKind = '';
  try {
    try { fixture = buildFixture(); }
    catch (error) { fatal = error; fatalKind = 'build'; throw error; }
    console.log('夹具：' + fixture.tmp);
    for (const site of fixture.sites) console.log('  站点 ' + site.n + ' 部：' + site.bytes + ' 字节');

    try { browser = await Browser.launch(browserFile); }
    catch (error) { fatal = error; fatalKind = 'browser'; throw error; }
    console.log('浏览器版本：' + browser.version);

    const runGroup = async (name, fn) => {
      if (!wantGroup(name)) return;
      try { await fn(); }
      catch (error) { check(nextId(name), '组执行中断（本组后续用例未跑）', false, error.message); }
    };
    await runGroup('A', () => groupA(browser, fixture.sites));
    await runGroup('B', () => groupB(browser, fixture.sites));
    await runGroup('C', () => groupC(browser, fixture.sites));
    await runGroup('D', () => groupD(browser, fixture.sites));
    await runGroup('E', () => groupE(browser, fixture.sites));
    await runGroup('F', () => groupF(browser, fixture.sites));
    await runGroup('H', () => groupH(browser, fixture.sites));
    await runGroup('I', () => groupI(browser, fixture.sites));
    await runGroup('T', () => groupT(browser));
    await runGroup('U', () => groupU(browser));
    await runGroup('V', () => groupV(browser, fixture.sites));
    await runGroup('W', () => groupW(browser));
    await runGroup('X', () => groupX(browser));
  } catch (error) {
    if (!fatal) { fatal = error; fatalKind = 'unknown'; }
  } finally {
    if (browser) { try { await browser.close(); } catch (e) { /* 收尾不再抛 */ } }
  }

  const failed = results.filter(r => !r.ok);
  const total = results.length;
  const elapsed = ((Date.now() - started) / 1000).toFixed(1);
  console.log('\n=== 断言 ' + total + '：通过 ' + (total - failed.length) + '，失败 ' + failed.length + '（' + elapsed + 's）===');
  if (failed.length) {
    console.log('失败明细（按此复现：加 --only=' + [...new Set(failed.map(f => f.id[0]))].join(',') + ' --keep）');
    for (const item of failed) console.log('  ✗ ' + item.id + ' ' + item.label + ' —— ' + item.detail);
  }
  if (fatal) console.log((fatalKind === 'browser' ? '未验（浏览器起不来）：' : '中断原因：') + fatal.message);

  /* 自清：先关浏览器再删目录；删不掉不掩盖，如实报路径 */
  if (fixture) {
    if (KEEP) console.log('夹具与浏览器资料目录已保留（--keep）：' + fixture.tmp);
    else {
      try { fs.rmSync(fixture.tmp, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); }
      catch (e) { console.log('夹具未能删除（可手动清理）：' + fixture.tmp + ' —— ' + e.message); }
    }
  }
  if (browser && browser.profile && !KEEP) {
    /* 浏览器资料目录在夹具之外（同一临时根），一并清 */
    try { fs.rmSync(browser.profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 120 }); }
    catch (e) { /* 已被系统回收，不阻塞结论 */ }
  }

  /* 退出码：0 通过 / 1 失败（含夹具与母版构建失败）/ 2 未验（没有可用的浏览器） */
  if (fatal) process.exit(fatalKind === 'browser' ? 2 : 1);
  process.exit(failed.length ? 1 : (total ? 0 : 2));
}

main();
