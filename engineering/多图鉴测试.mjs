import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { entryToMd } from './lib-md.mjs';
import { readAtlasRegistry, selectAtlas, loadAtlasLibrary, compactAtlasLibrary, serializeAtlasLibrary } from './lib-atlas.mjs';
import { buildChangelog } from './汇总日志.mjs';
import { buildSite } from './拼合.mjs';
import { makeTempDir } from './lib-temp.mjs';

const temp = makeTempDir('atlas-data-test-');
const content = path.join(temp, 'content');
const registryFile = path.join(content, '图鉴清单.json');
const outPath = path.join(temp, 'site.html');
const templatePath = path.join(temp, 'template.html');
const registry = { schemaVersion: 1, collectionId: 'test-collection', defaultAtlas: 'a', maxAtlases: 8, maxBytes: 67108864, atlases: [] };
const write = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); };
const save = data => write(registryFile, JSON.stringify(data));
let passed = 0;
const test = (name, run) => { run(); passed++; console.log('通过 ' + name); };
const mutated = (change, run) => {
  const copy = JSON.parse(JSON.stringify(registry)); change(copy); save(copy);
  try { run(); } finally { save(registry); }
};
try {
  for (const id of ['a', 'b', 'c', 'd', 'e']) {
    const root = path.join(content, '图鉴', id);
    registry.atlases.push({ id, code: registry.atlases.length + 1, contentRoot: '图鉴/' + id, color: '#3559d8', mark: 'bolt' });
    const config = { SITE_META: { brandName: 'Atlas ' + id, brandShort: id }, TOPICS: [{id:'t5',code:'01',name:'Topic ' + id}], DEFAULT_TOPIC:'t5', CATEGORIES:[] };
    write(path.join(root, '站点配置.js'), '/* ↓↓↓↓↓↓ 数据 ↓↓↓↓↓↓ */\n' + Object.entries(config).map(([k,v]) => 'var ' + k + ' = ' + JSON.stringify(v) + ';').join('\n') + '\n/* ↑↑↑↑↑↑ 数据 ↑↑↑↑↑↑ */\n');
    const term = {id:'shared',topic:'t5',name:'Term ' + id,definition:'Definition ' + id + ' </script><script>bad()</script>\u2028\u2029'};
    write(path.join(root, '知识库', '005-shared.md'), entryToMd(term, 5));
    write(path.join(root, '词条清单.md'), '| 005 | shared | Term ' + id + ' | t5 | test | 已上线 |\n');
    write(path.join(root, '更新日志.md'), '## 2026-11-07\n### v1.0.0 Atlas ' + id + '\n- Test\n收录: shared\n');
  }
  save(registry);
  write(templatePath, '<title>Template</title><script>\n/* ================== 模块配置区：接入时必改 ================== */\n/* ================== 引擎（以下无需改动） ================== */\n</script>');
  test('五部可独立读取', () => assert.equal(loadAtlasLibrary(content).atlases.length, 5));
  test('同id不跨图鉴覆盖', () => {
    const library = loadAtlasLibrary(content);
    assert.equal(library.atlases[0].KB_TERMS[0].id, library.atlases[1].KB_TERMS[0].id);
    assert.notEqual(library.atlases[0].KB_TERMS[0].definition, library.atlases[1].KB_TERMS[0].definition);
  });
  test('默认与显式选择', () => {
    assert.equal(selectAtlas(registry).id, 'a'); assert.equal(selectAtlas(registry, 'b').id, 'b');
    assert.throws(() => selectAtlas(registry, 'missing'));
  });
  test('多图鉴写操作必须指明目标', () => assert.throws(() => selectAtlas(registry, '', {requireExplicit:true})));
  test('单图鉴写操作可默认', () => assert.equal(selectAtlas({...registry,atlases:registry.atlases.slice(0,1)}, '', {requireExplicit:true}).id, 'a'));
  test('缺英文保持null', () => assert.equal(loadAtlasLibrary(content).atlases[0].KB_TERMS_EN, null));
  test('数据序列化安全且无损', () => {
    const library = loadAtlasLibrary(content), code = serializeAtlasLibrary(library);
    assert.equal(code.includes('</script>'), false); assert.equal(code.includes('\u2028'), false); assert.equal(code.includes('\u2029'), false);
    const context = vm.createContext({}); vm.runInContext(code, context);
    assert.deepEqual(JSON.parse(JSON.stringify(context.ATLAS_LIBRARY)), library);
    assert.equal(code.includes('__file'), false); assert.equal(code.includes('contentRoot'), false);
  });
  const bad = [
    ['第六部被拒绝', r => r.atlases.push({...r.atlases[0],id:'six',code:6,contentRoot:'图鉴/six'})],
    ['空图鉴集合被拒绝', r => r.atlases=[]],
    ['重复id被拒绝', r => r.atlases[1].id='a'],
    ['默认id不存在被拒绝', r => r.defaultAtlas='missing'],
    ['非法id被拒绝', r => r.atlases[0].id='../a'],
    ['目录越界被拒绝', r => r.atlases[0].contentRoot='../outside'],
    ['旧根目录映射被拒绝', r => r.atlases[0].contentRoot='.'],
    ['非法颜色被拒绝', r => r.atlases[0].color='url(x)'],
    ['超出部数政策被拒绝', r => r.maxAtlases=9],
    ['超出体积政策被拒绝', r => r.maxBytes=67108865],
    ['零体积上限被拒绝', r => r.maxBytes=0],
    ['未知模式版本被拒绝', r => r.schemaVersion=2]
  ];
  for (const [name, change] of bad) test(name, () => mutated(change, () => assert.throws(() => readAtlasRegistry(content))));
  test('图鉴内链接目录被拒绝', () => {
    const linked = path.join(content, '图鉴', 'a', 'linked');
    fs.symlinkSync(path.join(content, '图鉴', 'b'), linked, process.platform === 'win32' ? 'junction' : 'dir');
    try { assert.throws(() => readAtlasRegistry(content), /符号链接/); }
    finally { fs.unlinkSync(linked); }
  });
  test('装配默认图鉴静态元数据', () => {
    buildSite({contentDir:content,templatePath,outPath});
    const html = fs.readFileSync(outPath,'utf8');
    assert.match(html, /<title>Atlas a<\/title>/); assert.match(html, /5 部图鉴 · 5 张卡片/); /* 2026-11-26 修正：2026-11-14 起分享卡描述改为合集口径（5 部 · 5 张），旧断言「1 张卡片」自那时起已过期 */
    assert.equal((html.match(/var ATLAS_LIBRARY/g) || []).length, 1);
  });
  test('重复装配逐字节一致', () => {
    const first = fs.readFileSync(outPath); buildSite({contentDir:content,templatePath,outPath});
    assert.deepEqual(fs.readFileSync(outPath),first);
  });
  test('超限不覆盖旧产物', () => {
    const first=fs.readFileSync(outPath);
    mutated(r=>r.maxBytes=100,()=>assert.throws(()=>buildSite({contentDir:content,templatePath,outPath}),/体积超限/));
    assert.deepEqual(fs.readFileSync(outPath),first);
  });
  test('坏配置不覆盖旧产物', () => {
    const first=fs.readFileSync(outPath);
    mutated(r=>r.defaultAtlas='missing',()=>assert.throws(()=>buildSite({contentDir:content,templatePath,outPath})));
    assert.deepEqual(fs.readFileSync(outPath),first);
  });
  test('拆包从源日志读取正文，不依赖或覆盖总日志', () => {
    const product = path.join(content, '产品更新日志.md');
    const aggregate = path.join(content, '更新日志.md');
    const original = '## 2026-11-08\n### 产品\n- 旧正文\n';
    const read = () => compactAtlasLibrary(loadAtlasLibrary(content, { changelog: buildChangelog(temp) })).library.CHANGELOG;
    write(product, original);
    assert.throws(read, /ENOENT/);
    write(path.join(temp, 'engineering', '更新日志.md'), '## 2026-11-08\n### 工程\n- 引擎更新\n');
    assert.equal(read().length, 7);
    assert.equal(fs.existsSync(aggregate), false);
    write(aggregate, original);
    write(product, original.replace('旧正文', '新正文'));
    assert.deepEqual(read()[0].items, ['新正文']);
    assert.equal(fs.readFileSync(aggregate, 'utf8'), original);
    write(product, original.replace('11-08', '11-31'));
    assert.throws(read, /无效日期/);
    write(product, original + '<!-- 注释 -->\n\n收录：shared\n');
    assert.deepEqual(read()[0].terms, ['shared']);
    write(product, original + '损坏的第二行明细\n');
    assert.throws(read, /明细格式错误/);
    write(product, '## 2026-11-08\n### 产品\n');
    assert.throws(read, /缺少明细/);
  });
  console.log('多图鉴数据测试：' + passed + ' 项通过');
} finally {
  fs.rmSync(temp, { recursive:true, force:true });
}
