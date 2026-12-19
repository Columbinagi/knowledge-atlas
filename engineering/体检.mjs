/* ============================================================
   engineering/体检.mjs —— 窄屏排版体检（多宽度 × 多视图扫一遍）
   用法：node engineering/体检.mjs            默认 16 档宽度 × 4 个视图
         node engineering/体检.mjs --quick    只扫 375 / 768 / 1280 三档
         node engineering/体检.mjs --lang=en  改扫英文界面（默认中文界面）
         node engineering/体检.mjs <某个站点.html>   体检任意产物（含别的项目产出的）

   为什么需要它：只在宽屏开发、窄屏不验，会留下「窗口一窄就坏」的缺陷——
   2026-10-07 修的那个顶栏语言按钮折行就是典型：只在 561–960px 视口出现，
   在真实项目里藏了 10 天。这条命令把它变成一键可查。

   体检项（都是「肉眼看得见」的排版问题，不查内容正确性）：
     ① 页面横向溢出        ② 顶栏内容溢出自身
     ③ 顶栏元素越出右边界   ④ 顶栏短标签折行（如「中文」被挤成竖排两行）
     ⑤ 可见文本被截断（scrollWidth > clientWidth）
     ⑥ 顶栏垂直对齐（文字/盒子偏离本行中线 > 1.5px）

   ⚠ 为什么把待检页面塞进 iframe 再跑（2026-10-07 实测后改写）：
     Windows 上 headless Chrome 用的是真实窗口，而窗口宽度有最小值（本机 500px），
     于是 --window-size=375,900 的实际 innerWidth 是 500，--window-size=1280,400
     的实际 innerWidth 是 1264（还要再扣 16px 窗口边框）。后果：
       · 320/360/375/414/480 这五档其实都在按 500px 测——最窄的那批屏幕从没被验证过；
       · --screenshot 出的 PNG 宽度是请求值、页面却是按被夹住的宽度排的，右边会被裁掉。
     现在改为「窗口取够大 + iframe 宽度 = 目标宽度」：媒体查询、100vw、position:fixed
     都按 iframe 视口生效，等价于真机宽度；每档再回读一次实际 innerWidth，
     与目标不符就点名列进问题清单，不再「假装测过」。

   需要无头 Chrome（Windows 默认路径与 校验.mjs 同口径，另探测 macOS 常见路径；可用 JC_CHROME 覆盖）；
   noChrome / broken 分别计未验；有问题退出 1，只有未验退出 2，全部实测通过才退出 0。
   --atlas=<id> 只验指定图鉴；不指定则每部均跑 16 档 × 4 视图（--quick 仍为显式快速模式）。
   ============================================================ */
import fs from 'fs';
import path from 'path';
import { spawnSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';
import { readAtlasRegistry, selectAtlas } from './lib-atlas.mjs';
import { makeTempDir } from './lib-temp.mjs';
import { isAppleDouble } from './lib-fs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
/* 默认浏览器：按常见安装路径取第一个存在的（Windows 在前、macOS 在后；2026-12-13 T28 迁移 Mac 补）。
   一个都没有时沿用原 Windows 默认值，由下游按 noChrome 计未验。 */
const CHROME_CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
];
const CHROME = process.env.JC_CHROME || CHROME_CANDIDATES.find(f => fs.existsSync(f)) || CHROME_CANDIDATES[0];

/* 默认唯一装配产物按注册表逐部体检；任意 HTML 则从 runtime 获取图鉴列表。 */
const args = process.argv.slice(2);
const atlasArgs = args.filter(a => a.startsWith('--atlas='));
if (atlasArgs.length > 1 || atlasArgs.some(a => !a.slice(8))) throw new Error('--atlas 必须指定一个非空 id');
const atlasId = atlasArgs[0]?.slice(8);
const argFile = args.find(a => !a.startsWith('--') && a.toLowerCase().endsWith('.html'));
const registry = argFile ? null : readAtlasRegistry(path.join(ROOT, 'content'));
let atlases = registry ? (atlasId ? [selectAtlas(registry, atlasId)] : registry.atlases) : null;
let OUT, outLabel;
if (argFile){
  OUT = path.resolve(argFile);
  if (!fs.existsSync(OUT)) { console.log('✗ 指定的文件不存在：' + OUT); process.exit(1); }
  outLabel = argFile;
} else {
  if (!fs.existsSync(DIST)) { console.log('✗ 没有 dist/ 目录，先跑 node engineering/拼合.mjs'); process.exit(1); }
  /* 产物名不写死：取 dist/ 下第一个 .html（多产物时也可用参数指定具体文件） */
  const htmls = fs.readdirSync(DIST).filter(f => f.toLowerCase().endsWith('.html') && !isAppleDouble(f)).sort();
  if (!htmls.length) { console.log('✗ dist/ 里没有 .html 产物，先跑 node engineering/拼合.mjs'); process.exit(1); }
  OUT = path.join(DIST, htmls[0]);
  outLabel = path.relative(ROOT, OUT);
  if (!fs.existsSync(OUT)) { console.log('产物不存在：' + OUT + '，先跑 node engineering/拼合.mjs'); process.exit(1); }
}
console.log('=== 窄屏排版体检 ===');
console.log('产物：' + outLabel);

const quick = process.argv.includes('--quick');
const WIDTHS = quick ? [375, 768, 1280]
  : [320, 360, 375, 414, 480, 560, 600, 700, 768, 860, 900, 960, 1024, 1200, 1440, 1600];
const LANG = process.argv.includes('--lang=en') ? 'en' : 'zh';
/* 视口高度：顶栏 44 + 内容若干；高度不影响横向排版判定，取一个够看清首屏的值 */
const VIEW_H = 900;

const PROBE = `<script>
(function(){
  function lineCount(el){
    try{
      var tops = {}, walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
      while ((n = walker.nextNode())){
        if (!n.nodeValue || !n.nodeValue.replace(/\\s+/g,'')) continue;
        var r = document.createRange(); r.selectNodeContents(n);
        var rects = r.getClientRects();
        for (var i=0;i<rects.length;i++){ var q=rects[i]; if(q.width<=1||q.height<=1) continue; tops[Math.round((q.top+q.height/2)/5)]=1; }
      }
      return Object.keys(tops).length;
    }catch(e){ return 0; }
  }
  function run(){
    var out = { w: innerWidth, issues: [] };
    function push(s){ out.issues.push(s); }
    function lab(el){ return el.id ? '#'+el.id : (typeof el.className==='string' && el.className.trim() ? '.'+el.className.trim().split(/\\s+/)[0] : el.tagName.toLowerCase()); }
    var card = document.querySelector('.card[data-card]');
    out.cardId = card ? card.getAttribute('data-card') : '';
    out.lang = document.documentElement.lang || '';
    out.hash = location.hash;
    out.topicVisible = !!document.getElementById('topicView') && !document.getElementById('topicView').hidden;
    out.termVisible = !!document.getElementById('termView') && !document.getElementById('termView').hidden;
    out.practiceVisible = !!document.getElementById('fCard');
    out.changelogVisible = document.body.className.indexOf('is-changelog') >= 0;
    out.homeVisible = document.body.classList.contains('is-home');
    out.homeCards = document.querySelectorAll('.home-card').length;
    out.hasAtlas = !!window.KBAtlas;
    if (out.hasAtlas) {
      try {
        out.atlases = window.KBAtlas.list();
        var current = window.KBAtlas.current();
        out.atlas = typeof current === 'string' ? current : current && current.id;
      } catch (e) { out.atlasError = String(e); }
    }
    if (document.documentElement.scrollWidth > innerWidth + 1) push('页面横向溢出 ' + (document.documentElement.scrollWidth - innerWidth) + 'px');
    var nav = document.querySelector('.nav');
    if (nav){
      if (nav.scrollWidth > nav.clientWidth + 2) push('顶栏内容溢出自身 ' + (nav.scrollWidth - nav.clientWidth) + 'px');
      Array.prototype.forEach.call(nav.querySelectorAll('button, a'), function(el){
        var t = (el.textContent || '').replace(/\\s+/g, '');
        if (!t || t.length > 6) return;
        if (el.querySelector('svg')) return;
        if (getComputedStyle(el).position === 'absolute') return;
        var r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return;
        var n = lineCount(el);
        if (n > 1) push('顶栏标签折行(' + n + ' 行)：' + lab(el) + '「' + t + '」');
      });
      Array.prototype.forEach.call(nav.querySelectorAll('button, a, input'), function(el){
        var r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return;
        if (r.right > innerWidth + 1) push('顶栏元素越出右边界 ' + Math.round(r.right - innerWidth) + 'px：' + lab(el));
      });
      /* ⑥ 顶栏垂直对齐：按「行」分别比（窄屏顶栏会折成两行，跨行比会误报） */
      function textMid(el){
        try{
          var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n2, t = Infinity, b = -Infinity;
          /* 2026-11-07：只量「看得见的文字」。品牌盒里现在挂着图鉴面板（visibility:hidden 收起），
             面板里的行文字仍有布局矩形，若一起算进来，品牌文字中线会被拖到面板中部（实测偏 23–66px，
             64 组全误报）。隐藏节点的文字不参与对齐判定——这也是「可见文字对齐」的本意。 */
          function hiddenIn(node){
            var p = node.parentElement;
            while (p){
              var cs = getComputedStyle(p);
              if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return true;
              if (p === el) return false;
              p = p.parentElement;
            }
            return false;
          }
          while ((n2 = walker.nextNode())){
            if (!n2.nodeValue || !n2.nodeValue.replace(/\\s+/g,'')) continue;
            if (hiddenIn(n2)) continue;
            var rr = document.createRange(); rr.selectNodeContents(n2);
            var rs = rr.getClientRects();
            for (var i2 = 0; i2 < rs.length; i2++){ if (rs[i2].width > 1 && rs[i2].height > 1){ if (rs[i2].top < t) t = rs[i2].top; if (rs[i2].bottom > b) b = rs[i2].bottom; } }
          }
          return (t === Infinity) ? null : (t + b) / 2;
        }catch(e){ return null; }
      }
      var alignItems = [];
      [['品牌', '.nav-brand'], ['抽屉按钮', '.nav-drawer-btn'], ['导航项', '.nav-links a'], ['收藏', '.nav-fav'],
       ['语言', '.lang-sw'], ['主题色圆点', '.nav-color .nav-circle'], ['快捷键', '.kbd-btn'],
       ['明暗切换', '.theme-btn'], ['搜索框', '.nav-search']].forEach(function(pair){
        var el = document.querySelector(pair[1]);
        if (!el) return;
        var r2 = el.getBoundingClientRect();
        if (r2.width === 0 || r2.height === 0) return;
        alignItems.push({ name: pair[0], boxMid: r2.top + r2.height / 2, txtMid: textMid(el) });
      });
      alignItems.forEach(function(it){
        /* 参考线 = 同「行」元素（纵向相差 < 25px）的中心中位数；单行时即该行中心 */
        var near = alignItems.filter(function(o){ return Math.abs(o.boxMid - it.boxMid) < 25; })
                             .map(function(o){ return o.boxMid; }).sort(function(a,b){ return a - b; });
        var ref = near[Math.floor(near.length / 2)];
        var boxOff = it.boxMid - ref;
        if (Math.abs(boxOff) > 1.5) push('顶栏对齐：' + it.name + ' 盒子偏离本行中线 ' + boxOff.toFixed(1) + 'px');
        if (it.txtMid !== null){
          var txtOff = it.txtMid - ref;
          if (Math.abs(txtOff) > 1.5) push('顶栏对齐：' + it.name + ' 文字偏离本行中线 ' + txtOff.toFixed(1) + 'px');
        }
      });
    }
    /* v2（2026-10-25）：横向 chip 条（主题 / 分类）是**故意可横向滚动**的容器，
       里面的元素按设计就会越出视口右缘 —— 判越界前先看有没有可横向滚动的祖先。
       只豁免这一种情况；真正的布局溢出（没有滚动容器兜着）仍然照报。 */
    function inScrollX(el){
      var p = el.parentElement;
      while (p && p !== document.body){
        var ox = getComputedStyle(p).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
        p = p.parentElement;
      }
      return false;
    }
    Array.prototype.forEach.call(document.querySelectorAll('.card, .topic-chip, .side, .wrap, .sec, .topic-heading h1'), function(el){
      var r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) return;
      if (r.right > innerWidth + 2 && !inScrollX(el)) push('元素越出右边界：' + lab(el));
      if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 2) push('文本被截断：' + lab(el));
    });
    try { parent.postMessage(JSON.stringify(out), '*'); } catch (e){}
  }
  if (document.readyState === 'complete') setTimeout(run, 250);
  else window.addEventListener('load', function(){ setTimeout(run, 250); });
})();
</script>
</body>`;

/* ---- 组装：inner（被体检的页面 + 探针）塞进 frame（提供精确视口的 iframe 宿主） ---- */
let html = fs.readFileSync(OUT, 'utf8');
if (!html.includes('</body>')) { console.log('✗ 产物里没有 </body>，无法注入探针：' + OUT); process.exit(1); }
/* 语言键从产物里读（避免工具与引擎的 localStorage 键名两处漂移）；读不到就按默认键注入 */
const LANG_KEY = (html.match(/var\s+LANG_KEY\s*=\s*'([^']+)'/) || [null, 'kbtpl_lang_v1'])[1];
if (LANG === 'en') html = html.replace('<head>', `<head><script>try{localStorage.setItem('${LANG_KEY}','en')}catch(e){}</script>`);
const INNER = html.replace('</body>', PROBE);

const tmpDir = makeTempDir('atlas-layout-');
/* 2026-11-16：临时目录被 Edge 占用时 rm 会抛 EPERM，把「体检结果」淹在崩溃栈里。
   清理失败不影响结论，吞掉即可（目录留着，下一次运行会新建）。 */
process.on('exit', () => { try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) { /* ignore */ } });
fs.writeFileSync(path.join(tmpDir, 'inner.html'), INNER, 'utf8');
fs.writeFileSync(path.join(tmpDir, 'frame.html'), `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;padding:0;background:#c8c8c8}
iframe{border:0;display:block;background:#fff}
</style></head><body>
<iframe id="f"></iframe>
<script>
var q = new URLSearchParams(location.search);
var f = document.getElementById('f');
f.style.width = (q.get('w') || '375') + 'px';
f.style.height = (q.get('h') || '900') + 'px';
f.src = 'inner.html' + (q.get('hash') || '');
addEventListener('message', function(e){
  var pre = document.getElementById('__probe') || document.createElement('pre');
  pre.id = '__probe'; pre.textContent = e.data;
  document.body.appendChild(pre);
});
</script></body></html>`, 'utf8');

/* 窗口只要「装得下 iframe」即可：Windows 上窗口宽度最小值约 500px，故取 max(宽+40, 516) */
function run(w, hash){
  const winW = Math.max(w + 40, 516);
  const url = pathToFileURL(path.join(tmpDir, 'frame.html')).href +
    '?w=' + w + '&h=' + VIEW_H + '&hash=' + encodeURIComponent(hash);
  const profile = fs.mkdtempSync(path.join(tmpDir, 'browser-'));
  const r = spawnSync(CHROME, ['--no-first-run', '--user-data-dir=' + profile, '--edge-skip-compat-layer-relaunch', '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--allow-file-access-from-files', '--virtual-time-budget=3500', '--window-size=' + winW + ',' + (VIEW_H + 24),
    '--dump-dom', url], { encoding: 'utf8', timeout: 90000, maxBuffer: 256 * 1024 * 1024 });
  const dom = r.stdout || '';
  if (r.error && !r.pid) return { noChrome: true, code: r.error.code };
  if (r.error || r.status !== 0) return { broken: true, domLen: dom.length };
  const m = dom.match(/id="__probe">([\s\S]*?)<\/pre>/);
  if (!m) return { broken: true, domLen: dom.length };
  try {
    const text = m[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const result = JSON.parse(text);
    if (!Number.isFinite(result.w) || !Array.isArray(result.issues) || typeof result.lang !== 'string') throw new Error('探针字段缺失');
    return result;
  } catch (e){ return { broken: true, domLen: dom.length }; }
}

function route(id, view = ''){
  const parts = view.replace(/^#/, '').split('&').filter(Boolean);
  if (id) parts.push('atlas=' + encodeURIComponent(id));
  parts.push('lang=' + LANG);
  return '#' + parts.join('&');
}
function runtimeIds(result){
  if (result.atlasError || !Array.isArray(result.atlases) || !result.atlases.length) return null;
  const ids = result.atlases.map(a => typeof a === 'string' ? a : a && a.id);
  if (ids.some(id => typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]{0,63}$/.test(id)) || new Set(ids).size !== ids.length) return null;
  return ids;
}
/* 任意产物不能借用本站注册表；老单图鉴 HTML 没有 KBAtlas 时仍支持四视图。 */
if (!atlases){
  const discovery = run(WIDTHS[0], route(atlasId));
  if (discovery.noChrome || discovery.broken){
    console.log('未验：图鉴枚举失败；noChrome=' + Number(!!discovery.noChrome) + '，broken=' + Number(!!discovery.broken) + '；组合总数未知。');
    process.exit(2);
  }
  const ids = discovery.hasAtlas ? runtimeIds(discovery) : null;
  if (discovery.hasAtlas && !ids){ console.log('未验：KBAtlas.list() 未返回有效图鉴列表；broken=1'); process.exit(2); }
  if (atlasId && (!ids || !ids.includes(atlasId))) { console.log('指定图鉴不在产物中：' + atlasId); process.exit(1); }
  atlases = (ids || ['']).filter(id => !atlasId || id === atlasId).map(id => ({ id }));
}

const LANG_LABEL = LANG === 'en' ? '（英文界面）' : '（中文界面）';
let bad = 0, total = 0, noChrome = 0, broken = 0;
let detailLines = 0;
function detail(message){
  if (detailLines < 130) console.log(message);
  else if (detailLines === 130) console.log('其余明细省略；所有组合仍计入汇总。');
  detailLines++;
}
for (const atlas of atlases){
  const id = atlas.id;
  const label = id || '单图鉴';
  const first = run(WIDTHS[0], route(id));
  if (first.noChrome || first.broken){
    const count = WIDTHS.length * 4;
    total += count;
    if (first.noChrome) noChrome += count; else broken += count;
    detail(label + '：发现探针失败，' + count + ' 个组合未验（' + (first.noChrome ? 'noChrome' : 'broken') + '）');
    continue;
  }
  const ids = runtimeIds(first);
  if (id && (!ids || !ids.includes(id) || first.atlas !== id)) {
    total += WIDTHS.length * 5; broken += WIDTHS.length * 4;
    detail(label + '：未能确认当前图鉴，全部组合未验');
    continue;
  }
  const termId = first.cardId;
  /* 缺详情卡也保留第四个组合，计未验而不是偷偷缩成三个视图。 */
  const views = ['', '#practice', '#changelog', '#home', termId ? '#term=' + encodeURIComponent(termId) : null];
  console.log('图鉴 ' + label + '：' + WIDTHS.length + ' 档宽度 × ' + views.length + ' 视图' + LANG_LABEL);
  for (const w of WIDTHS){
    for (const v of views){
      total++;
      if (v === null){ broken++; detail(label + ' ' + w + 'px 详情：缺可用词条 id，未验'); continue; }
      const r = run(w, route(id, v));
      if (r.noChrome || r.broken){
        if (r.noChrome) noChrome++; else broken++;
        detail(label + ' ' + w + 'px ' + (v || '默认') + '：' + (r.noChrome ? 'noChrome' : 'broken') + '，未验');
        continue;
      }
      const parts = new URLSearchParams((r.hash || '').replace(/^#/, ''));
      const viewOk = v === '#home' ? r.topicVisible && !r.termVisible && r.homeVisible && r.homeCards >= 1
        : v.startsWith('#term=') ? r.termVisible && parts.get('term') === termId
        : v === '#practice' ? r.topicVisible && r.practiceVisible && parts.has('practice')
        : v === '#changelog' ? r.topicVisible && r.changelogVisible && parts.has('changelog')
        : r.topicVisible && !r.termVisible && !!r.cardId && !parts.has('term') && !parts.has('practice') && !parts.has('changelog');
      if (r.w !== w || r.lang !== (LANG === 'en' ? 'en' : 'zh-CN') || (id && r.atlas !== id) || !viewOk){
        broken++;
        detail(label + ' ' + w + 'px ' + (v || '默认') + '：视口/语言/图鉴/视图不符，未验');
        continue;
      }
      const uniq = [...new Set(r.issues)];
      if (uniq.length){
        bad++;
        detail(label + ' ' + w + 'px ' + (v || '默认') + '：' + uniq.join('；'));
      }
    }
  }
}
console.log('组合 ' + total + '；已验 ' + (total - noChrome - broken) + '；有问题 ' + bad + '；未验 noChrome=' + noChrome + '，broken=' + broken);
if (bad === 0 && noChrome === 0 && broken === 0 && total > 0){
  console.log('=== 体检通过：' + atlases.length + ' 部 × ' + WIDTHS.length + ' 档宽度 × 5 视图' + LANG_LABEL + ' ===');
  process.exit(0);
}
console.log('=== 体检未完成或存在问题，不得作为通过证据 ===');
process.exit(bad > 0 ? 1 : 2);
