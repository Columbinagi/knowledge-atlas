## 262. CrWMn Tool Steel

- id: `crwmn`
- 主题: `t1`
- 分类: `c1`

### 是什么
CrWMn is a tungsten-series low-distortion measuring and cutting tool steel — quenching distortion is extremely small, it is the traditional material for "gage blocks and precision measuring tools", and a textbook case of low-distortion tool steel. Compositionally it is high carbon (about the 1% level) plus chromium, tungsten and manganese: chromium raises hardenability, tungsten forms stable carbides and refines the grain, and manganese leaves part of the austenite untransformed until tempering. Its strength is not wear resistance or red hardness but "dimensions barely change before and after quenching" — measuring tools most fear having to grind off a layer after heat treatment, and the more is ground away, the more easily the value basis drifts. It is delivered mostly as annealed bar or flat stock, with the user doing the quenching plus low-temperature tempering; after forging it must be normalized first and then spheroidize-annealed, otherwise a carbide network makes the cutting edge chip at a touch.

### 别名
Chromium-tungsten-manganese steel, low-distortion tool steel

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="CrWMn diagram: the martensite transformation on quenching gives a slight shrink and the retained austenite transforming on tempering gives a slight growth, in opposite directions and compensating each other, so net distortion nears zero and gage blocks do not drift at the micron level for decades after grinding"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">CrWMn: designed-in low distortion</text><rect x="24" y="44" width="140" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="94" y="64" text-anchor="middle" font-size="12" fill="var(--text-2)">Quench: martensite</text><text x="94" y="82" text-anchor="middle" font-size="12" fill="var(--text-3)">Part shrinks ↓</text><rect x="236" y="44" width="140" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="306" y="64" text-anchor="middle" font-size="12" fill="var(--text-2)">Temper: austenite</text><text x="306" y="82" text-anchor="middle" font-size="12" fill="var(--text-3)">Grows ↑ (Mn keeps it)</text><line x1="164" y1="70" x2="192" y2="70" stroke="var(--border)" stroke-width="1.5"/><line x1="236" y1="70" x2="208" y2="70" stroke="var(--border)" stroke-width="1.5"/><rect x="176" y="104" width="48" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="200" y="123" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Net ≈0</text><text x="200" y="152" text-anchor="middle" font-size="12" fill="var(--text-3)">One shrink, one growth — they cancel</text><rect x="14" y="164" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-2)">Process rule: normalize, then spheroidize</text><text x="200" y="206" text-anchor="middle" font-size="12" fill="var(--brand)">Gage blocks, dies, lead screws — microns hold</text><text x="200" y="221" text-anchor="middle" font-size="12" fill="var(--text-3)">Heavy dies → Cr12MoV/DC53; red-hard → HSS</text></svg>
```

### 一句话
CrWMn's low distortion is not luck but a compensation design: the martensite transformation on quenching shrinks the part slightly, while the small amount of retained austenite kept by manganese grows slightly on tempering — one shrink against one growth, the net distortion nears zero, and with tungsten refining the grain, gage-block precision does not drift at the micron level for decades after grinding.

### 演示注解
Figure note: one box shrinks, one grows, and both arrows meet at net ≈0 — that is the whole gage-block stability mechanism; the lines below cover the carbide network.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Cr</b><small>about 1% — hardenability</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>W</b><small>about 1.3% — fine grain, low distortion</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Mn</b><small>about 1% — retained austenite offset</small></div>
</div>
```

1. Cr (Chromium ~1%)：raises hardenability and wear resistance
2. W (Tungsten ~1.3%)：forms stable carbides — refines the grain and reduces distortion
3. Mn (Manganese ~1%)：hardenability once more — the slight expansion of retained austenite on tempering "offsets" the quenching contraction

### 正文分点
#### The Compensation Design Behind "Low Distortion"
When the steel cools from austenite into martensite its specific volume grows, yet the part as a whole may still shrink slightly and warp from microstructural and thermal stress; CrWMn's trick is "to leave part of the austenite behind": manganese lowers the martensite start temperature, so a little retained austenite stays in the structure after quenching, transforms gradually into martensite during tempering or natural aging, and grows slightly in volume — exactly cancelling the slight shrink of the quenching stage. One shrink against one growth leaves net distortion near zero, and with tungsten carbides pinning the grain and suppressing overheating, dimensional stability has a foundation. In the same steel, too high a quenching temperature or too abrupt a cooling changes the retained austenite fraction and throws the compensation out of balance.

#### Carbide Networks: Prevention and Cure
CrWMn contains about 1% carbon and is a hypereutectoid steel: there is more carbon than the austenite can hold, so secondary carbides precipitate along the grain boundaries on cooling. If cooling after forging is slow, or the annealing temperature falls in the critical range, the carbides link into a network along the boundaries — once a network forms, the grains behave as if a layer of brittle glass were clamped between them, the edge cracks along the net under load, and grinding easily starts cracks too. The standard cure has two steps: first normalizing (heat to full austenitization, then cool in air) to break up the network and refine the grain; then spheroidize annealing, turning the carbides into uniform small spheres, bringing hardness down for machining and preparing a uniform starting structure for the final quench.

#### Niche: Measuring Tools and Precision Cold Work
CrWMn's post is "precision", not "output": gage blocks are the basis for transferring length values, several of them wrung together must read micron-level differences, so the material must grind bright and must not keep distorting after grinding; die nuts, taps and broaches are forming edges that need a keen edge and small heat-treatment distortion so that the regrinding allowance survives; precision lead screws, gages and optical-instrument parts sit in the same niche. Conversely, for high-volume blanking and cold heading — work that wants wear resistance and impact strength — CrWMn has too little wear reserve: high-chromium Cr12MoV and tough DC53 split that market away. It is the measuring-tool steel for small sections, high precision and low impact.

#### The Quenching and Tempering Window
CrWMn's heat-treatment window is fairly narrow: too high a quenching temperature gives coarse grains and too much retained austenite, and distortion runs away instead; too low a temperature leaves it under-hardened and short of hardness. Small-section parts are mostly oil-quenched, and complex shapes can be step-quenched or isothermally quenched to cut the risk of distortion and cracking. Tempering must follow quenching promptly, and measuring tools usually take low-temperature tempering with hardness held in the high range (commonly above HRC60); for parts with very tight dimensions, an aging step is added after rough grinding to release residual stress and the transformation of retained austenite, before finish grinding to final size. Write the process sequence wrong and even a low-distortion steel will distort.

### 使用场景
**什么时候用**

- Gage blocks and precision measuring tools, die nuts and taps, cold-work small dies that demand high dimensional stability
- Broaches, gages, precision lead screws — small-section precision parts whose heat-treatment distortion must stay controlled
- Inserts for medium and small batch cold blanking and cold extrusion dies — light impact, dimensional accuracy first

**什么时候不用**

- Heavy-duty dies — wear strength is insufficient, choose Cr12MoV
- Cutting tools that need red hardness — high-speed steel
- Large-section blocks — hardenability is limited, core hardness and distortion are hard to guarantee, choose a high-hardenability steel
- High-impact, high-wear cold heading dies and ultra-high-volume blanking — DC53 or high-chromium steel fits better

### 容易混淆
- vs **9SiCr**：the division between low distortion and general cutting tools — 9SiCr leans to cutting tools (die nuts and taps), CrWMn leans to measuring tools (gage blocks and precision parts); "distortion-sensitive work goes to CrWMn".
- vs **T10**：the alloy upgrade step — T10 water-quenches with large distortion, CrWMn oil-quenches with slight distortion; precision machining presupposes controllable distortion.
- vs **Cr12MoV**：the boundary between measuring-tool steel and cold-work die steel — Cr12MoV carries about 12% chromium, strong in both wear resistance and hardenability and suited to large dies; CrWMn distorts little and does not make wear resistance its main item.

### 选择题
When CrWMn is used for gage blocks, the property it depends on most is?
- A. High-speed machinability
- B. Thermal conductivity
- C. Long-term dimensional stability — retained-austenite compensation plus a stable structure, so micron-level precision does not drift for decades after grinding
- D. Oxidation resistance

答案: C

解析: A gage block is a "length basis" — any dimensional drift of the material directly breaks value transfer; CrWMn's alloy design targets exactly "quenching distortion and later aging change", and low distortion plus stability is its reason to exist.

### 接下来学什么
- [[9sicr]] —— the cutting-tool comparison
- [[t10]] —— the starting point of carbon tool steel

### 来源
- GB/T 1299《工模具钢》(Tool and Die Steels)（CrWMn）
