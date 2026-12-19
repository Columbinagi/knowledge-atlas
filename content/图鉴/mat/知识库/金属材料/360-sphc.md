## 360. SPHC 热轧碳素钢板

- id: `sphc`
- 主题: `t1`
- 分类: `c1`
- 英文名: SPHC hot rolled carbon steel sheet

### 是什么
SPHC 是日本标准（JIS G 3131）里的商用级热轧低碳钢卷——S、P、H、C 分别指钢、板、热轧、商用。它的工艺路线极简：板坯加热后高温轧制成卷，不冷轧、不退火，所以便宜、量大，一卷以吨计。高温轧制让晶粒比冷轧退火态粗，强度反而高一档；表面带着氧化皮、厚度公差与板形也比冷轧宽松。这些「缺点」在结构件上大多无感：货架横梁、托盘、车厢底板、机械骨架、冷弯型钢与焊管的坯料，要的是强度与成本，不是面子。它是「看不见的钢板」——装在设备内部、焊在骨架里，从不露脸。选它还是选冷轧，问的不是性能清单，而是这件东西露不露脸。

### 别名
热轧板、SPHC 热轧卷、热轧碳素钢带

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="SPHC示意：高温轧制免退火、晶粒较粗但便宜量大；强度高于冷轧同级、延伸率够一般成形；表面氧化皮需除鳞后使用；与DC01冷轧板的分工是骨架与面子"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">SPHC：热轧板的「骨架担当」</text><rect x="18" y="40" width="164" height="66" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">高温轧制</text><text x="100" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">免冷轧免退火工序</text><text x="100" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">便宜 · 量大 · 卷重以吨计</text><rect x="218" y="40" width="164" height="66" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="300" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">性能特点</text><text x="300" y="78" text-anchor="middle" font-size="12" fill="var(--on-brand)">强度比冷轧同级高一档</text><text x="300" y="94" text-anchor="middle" font-size="12" fill="var(--on-brand)">表面有氧化皮 · 公差大</text><line x1="182" y1="73" x2="216" y2="73" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="124" text-anchor="middle" font-size="12" fill="var(--text-3)">S=P=H：Steel Plate Commercial / Hot-rolled——</text><text x="200" y="139" text-anchor="middle" font-size="12" fill="var(--text-3)">商用级热轧的牌号语言</text><rect x="14" y="150" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">型钢与焊管坯料 · 货架横梁 · 车厢底板 · 机械骨架 · JIS G 3131</text><text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--brand)">「看不见的钢板」——骨架与结构件的默认答案</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">酸洗板（SPHC-OD）是它的「半熟版」——去掉氧化皮好加工</text></svg>
```

### 一句话
高温轧制、免冷轧退火：便宜量大、强度比冷轧高半档、表面带氧化皮——货架横梁与机械骨架「看不见的钢板」。

### 演示注解
看图：左框讲工艺与成本、右框讲性能与短板；中间一句解码 SPHC 的牌号语言，底行给出酸洗半熟版。

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>SPH</b><small>钢板·热轧（Steel Plate Hot）</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>C</b><small>商用级（Commercial）</small></div>
</div>
```

1. SPH（Steel Plate Hot-rolled）：JIS 热轧钢板族代号
2. C（Commercial）：商用级——SPHD/SPHE 为冲压级（D=Drawing、E=Deep drawing）

### 正文分点
#### 热轧线的成本与性能双溢出
不经冷轧与退火，SPHC 省掉两道大工序，成本比冷轧低一截；高温终轧得到的晶粒相对粗、位错密度低，抗拉反而比同成分冷轧板高半档——冷轧加退火会把强度「退」回去一部分。

这就形成一个错位：便宜的板强度更高，贵的板强度更低、塑性更好。骨架件的需求恰好落在「要强度、不要面子」这一侧，热轧板正好接住。另一层溢出是规格：热轧卷可以做得又厚又宽，开平、分条后直接下料，冷弯成型与焊管的原料都从这条线来。

#### 表面与公差的短板清单
氧化皮是热轧板的胎记：高温轧制时表面生成氧化铁皮，需酸洗、喷丸或直接带皮使用；带皮焊接会影响焊缝质量，涂装前必须除净。厚度公差比冷轧大数倍，板形也差——开平后可能有瓢曲与镰刀弯，精密冲压与外观件立刻出局。

还有一条常被忽略：热轧板的力学性能波动比冷轧大，同一批卷的头尾、边部与中部都有差异，重要结构件要按质保书核对批次，而不是拿一张牌号当保证。这些短板在骨架结构件上完全无感——装上去看不见，也不影响承载。

#### 等级与姐妹牌号
SPHC 是商用级，往上还有 SPHD（冲压级）与 SPHE（深冲级）：同一热轧线的三个等级，区别在成分与轧制工艺的控制精度——碳、锰、夹杂物收得更紧，塑性更好，能承受更大变形。

选级逻辑与冷轧板一致：浅成形用商用级，拉深件往上走；酸洗板并不改变等级，它卖的是表面，不是成形能力。冷弯型钢与焊管行业大量以 SPHC 为坯料——它的「板」最终多以「型」的形态服役，这也是热轧板存在感低的原因：你看到的是货架、是钢管，不是钢板。

#### 酸洗与开平：从卷到件
热轧卷到零件之间还有一段工序链：开平把卷展平切成定尺板，分条纵剪成窄带，酸洗除氧化皮，然后冷弯或冲压。

酸洗板（常写作 SPHC-OD，OD 指酸洗）是热轧板的「半熟版」：去掉氧化皮后表面干净、尺寸精度略有改善，焊接与涂装都好做，价格低于冷轧板——在「要表面但不要精密」的场合，它是常被忽略的中间档。开平质量直接影响后续：板面瓢曲会让送料卡顿、冲压定位偏，厚板开平还要控制残余应力，避免切割后变形。

### 使用场景
**什么时候用**

- 货架、托盘、车厢底板与机械骨架
- 冷弯型钢、焊管与螺旋管的坯料
- 开平后直接焊接的设备底座与机架（不露面的承力件）
- 一般冲压件与拉深浅的壳体（配合酸洗板使用）

**什么时候不用**

- 外观件——DC01 冷轧板
- 深冲件——SPHE 或 08 钢
- 精密冲压与薄料深成形——公差与板形不匹配

### 容易混淆
- vs **dc01**：一条线上的两个产品——热轧便宜带皮做骨架，冷轧光洁精密做面子；「骨架还是面子」。
- vs **q235**：Q235 是结构钢标准（型钢/中板为主），SPHC 是板材商品标准（卷板为主）；成分接近、体系与形态不同。
- vs **酸洗板（SPHC-OD）**：同一热轧线的两种交货表面——黑卷带氧化皮、最便宜；酸洗卷除鳞后干净、焊接涂装友好、价格居中；再往上才是冷轧板。三者按「要不要表面」排队。

### 选择题
重型货架横梁用 SPHC 热轧板而非 DC01 冷轧板，合理性在于？
- A. 横梁是承载骨架——热轧板强度高一档、成本低一截，表面氧化皮与公差在货架应用里无感
- B. SPHC 表面更光滑
- C. DC01 不能焊
- D. SPHC 更耐腐蚀

答案: A

解析: 骨架件要的是强度与成本；冷轧板的光洁与精度溢价在货架上是纯浪费——热轧线恰好把「不要的」与「省下的」对应起来。

### 接下来学什么
- [[dc01]] —— 冷轧对照
- [[hrb400]] —— 钢筋路线的低碳钢
- [[65mn]] —— 弹簧钢的强度上限对照

### 来源
- JIS G 3131《热轧低碳钢板及钢带》（通用）
- GB/T 709 热轧钢板和钢带尺寸标准（通用）
