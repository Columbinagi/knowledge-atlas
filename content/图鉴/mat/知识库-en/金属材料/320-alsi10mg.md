## 320. AlSi10Mg Additive Manufacturing Aluminum Alloy

- id: `alsi10mg`
- 主题: `t1`
- 分类: `c4`

### 是什么
AlSi10Mg is an aluminum-silicon-magnesium alloy tuned for powder-bed laser melting (SLM/LPBF): about 10% silicon and about 0.3% magnesium, a composition sitting near the Al-Si eutectic. The benefit of near-eutectic is a narrow melting interval, good melt fluidity and small solidification shrinkage, so the melt pool does not crack readily after the laser passes and the printing window is far wider than that of most high-strength aluminum. It is the de facto "default aluminum" of metal additive manufacturing — supplied as gas-atomized spherical powder (typical particle size in the 20–63 micrometre class), with stress relief and surface treatment after printing as needed. Its composition is close to cast aluminum-silicon-magnesium (ZL104, A356 and the like) but its structure is completely different: the cooling rate of the laser melt pool refines grains and eutectic silicon by an order of magnitude, and as-printed strength already beats sand castings.

### 别名
printing aluminum powder, SLM aluminum alloy, near-eutectic Al-Si-Mg

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="AlSi10Mg schematic: near-eutectic silicon lowers the melting point and widens the print window; the laser melt pool cools at a million degrees per second and gives a structure far finer than casting, so as-printed strength beats castings and T6 raises it further; good conductivity suits heat sinks and topology-optimized parts"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">AlSi10Mg: the default aluminum of metal 3D printing</text><rect x="18" y="40" width="164" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Si ≈10% eutectic</text><text x="100" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">low melting · wide print window</text><text x="100" y="93" text-anchor="middle" font-size="12" fill="var(--text-3)">little cracking tendency</text><rect x="218" y="40" width="164" height="60" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="300" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">ultra-fast cooling → ultra-fine</text><text x="300" y="78" text-anchor="middle" font-size="12" fill="var(--on-brand)">melt pool ~million °C/s</text><text x="300" y="93" text-anchor="middle" font-size="12" fill="var(--on-brand)">as-printed beats cast parts</text><line x1="182" y1="70" x2="216" y2="70" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="128" text-anchor="middle" font-size="12" fill="var(--text-3)">magnesium brings aging potential — T6 takes strength a grade higher</text><rect x="14" y="146" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="163" text-anchor="middle" font-size="12" fill="var(--text-2)">topology-optimized brackets · integrated-channel heat sinks · small-lot complex parts</text><text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--brand)">the only answer for shapes casting cannot make — paying for freedom</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">volume simple parts stay die-casting's turf — AM wins on complexity</text></svg>
```

### 一句话
Near-eutectic silicon keeps the print window wide, and the million-degrees-per-second cooling of the laser melt pool drives the structure far finer than casting — as-printed strength already beats castings, and the more complex the part the more it pays.

### 演示注解
Figure note: the left box covers the composition (near-eutectic prints well) and the right box covers the process bonus (ultra-fast cooling = ultra-fine structure); the two lines at the bottom give the applications and the boundary.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Si</b><small>Si 9%–11% (near eutectic)</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Mg</b><small>Mg 0.2%–0.45%</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Al</b><small>aluminum matrix (balance)</small></div>
</div>
```

1. Si (9%–11%)：near-eutectic composition — narrow melting interval, no cracking in laser forming
2. Mg (0.2%–0.45%)：the source of Mg2Si age hardening; strength rises again after T6
3. Al (balance)：the carrier of high thermal conductivity — the base property for printed heat sinks

### 正文分点
#### The Superpower of Printed Structure Comes from Cooling Rate
Sand casting cools at about the 10 °C/s class, while a laser melt pool reaches the hundred-thousand to million °C/s class. With the same composition, the solidified structure turns from coarse α-Al dendrites with plate-like eutectic silicon into extremely fine aluminum matrix grains with nanoscale fibrous eutectic silicon, and the silicon is still supersaturated in the aluminum.

Fine grains, solid solution and high-density dislocations add up, and as-printed strength exceeds castings and approaches forgings — this is the underlying reason additive aluminum gets stronger as it prints. The cost is anisotropy and defect sensitivity: the melt pool stacks layer by layer, so Z-direction ductility and fatigue are often weaker than in XY; once porosity, lack of fusion or balling appears, no beautiful strength number helps. Mechanical properties of printed parts must therefore be measured on witness samples built with the job, not taken from the handbook values for the grade.

#### The Trade-off of T6
The as-printed Mg2Si has not fully precipitated, and T6 (solution plus artificial aging) can precipitate the strengthening phase and lift strength another grade; but high-temperature solution treatment also sacrifices part of the as-printed fine-grain strengthening and may even spheroidise and coarsen the network eutectic silicon — the net effect varies with composition, machine and process window: in some windows precipitation nets a strength gain, in others structure coarsening leaves strength flat while ductility improves.

So before choosing T6 ask the use: high-conductivity parts (heat sinks, cold plates) often stay as-printed or only get stress-relief annealing, to avoid solution treatment hurting conductivity and dimensions; only load-bearing and high-precision parts take the full T6, verified with witness samples. The heat-treatment schedule must go into the process document — writing "T6" alone is not enough.

#### Its Position Is Complexity Bought with Cost
The unit price of an additive part is far above die casting, and only two reasons justify paying it: the shape cannot be made (topology-optimized lattices, conformal channels, integration that removes assembly), or the lot is too small for a die to pay off.

An additive part's price stacks up from powder + machine hours + post-processing: powder by the gram, machine time by the hour, and support removal, heat treatment, machining and inspection none of them optional. Treating AlSi10Mg as a general-purpose aluminum is a cost accident — for the same simple bracket, die-cast ADC12/A380 may be an order of magnitude cheaper; conversely, an integrated structure that cuts thirty percent of weight and ten parts often earns the extra price back through performance and assembly cost. Before choosing it, count what the complexity is worth.

### 使用场景
**什么时候用**

- Topology-optimized brackets, lattice structures and heat sinks with integrated cooling channels
- Complex aluminum parts in small lots and many variants where a tool does not pay off
- Complex housings and brackets that consolidate several parts into one and cut assembly

**什么时候不用**

- High-volume simple structural parts——die-cast ADC12/A380 is an order of magnitude cheaper
- Load-bearing parts extremely sensitive to fatigue and porosity——printed density must be assessed
- Parts in long-term high-temperature service——Al-Si alloys have limited high-temperature strength; beyond the temperature window, change material

### 容易混淆
- vs **A356 cast aluminum alloy**：Close in composition, worlds apart in process — A356 is a sand/low-pressure casting alloy with a coarse structure and respectable strength after T6; AlSi10Mg is a printing alloy that lives off cooling rate; "can it be made at all" decides which one.
- vs **ADC12 die-casting aluminum alloy**：One was born for die-casting fluidity (high copper, many brittle phases, not heat-treatable), the other for printability (age-hardenable); the two are not interchangeable.
- vs **ZL104 cast aluminum-silicon-magnesium alloy**：Two forming routes of the same composition family — ZL104 is cast Al-Si-Mg (sand/low-pressure casting) with a coarse structure that leans on T6 for strength; AlSi10Mg is printing powder that leans on ultra-fast cooling for fine grains. Close in composition, a grade apart in process and properties — do not take a casting designation and feed it straight into a printer.

### 选择题
A drone bracket needs an internal lattice for weight saving and the volume is 200 pieces a year; the core reason AlSi10Mg additive manufacturing makes sense is?
- A. Lattice structures can only be additively made, and 200 pieces is too small to justify a die-casting tool — you pay for geometric freedom, not for strength
- B. AlSi10Mg is stronger than all cast aluminum
- C. Printed parts have no porosity
- D. AlSi10Mg is more corrosion resistant

答案: A

解析: The value of additive manufacturing is geometric freedom and skipping the tool — lattice weight saving is off-limits for conventional processes; as-printed strength does beat castings, but the axis of the selection logic is complexity × lot size.

### 接下来学什么
- [[a356]] —— the same-composition close relative on the conventional casting route
- [[a380]] —— the comparison case of volume die casting
- [[aluminum-foam]] —— another porous weight-saving route

### 来源
- ISO/ASTM 52900 additive manufacturing terminology system (general)
- industry-common designation convention (as of 2026-10)
