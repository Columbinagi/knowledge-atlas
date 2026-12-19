## 1424. Nomex Honeycomb Core

- id: `nomex-honeycomb`
- 主题: `t5`
- 分类: `c20`

### 是什么
Aramid honeycomb core is meta-aramid paper impregnated with phenolic resin and stretched into hexagonal cells — `the light skeleton of aircraft flooring`: 30% lighter than aluminum honeycomb and flame retardant, the standard core material of aerospace sandwich structures. Its raw material is paper, not a fiber bundle: short-cut and fibrid meta-aramid fibers are wet-laid into paper, then glue-coated, stacked, stretched and resin-impregnated to set, giving regular hexagonal cells. Three constraints hold at once, which is what makes it stand — high specific stiffness, since the honeycomb holds the two face sheets apart and trades very little weight for a large section moment of inertia; it is itself flame retardant and gives low smoke toxicity when burning; and it is electrically insulating, so it forms no galvanic couple with carbon-fiber or aluminum face sheets. Aircraft cabin floors, interior wall panels, flaps and satellite structure boards all use this `thin faces + thick core` combination.

### 别名
Nomex honeycomb, aramid paper honeycomb, Nomex core

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Aramid honeycomb schematic: Nomex paper impregnated with phenolic stretched into hexagonal cells, flame retardant and light, the standard core of aircraft floors"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Aramid honeycomb: light, flame-retardant</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Aramid paper + phenolic → hexagonal cells</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Flame-retardant + low smoke + insulating</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">The standard core of floor, wall, flap</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common practice (as of 2026-10)</text></svg>
```

### 一句话
30% lighter than aluminum honeycomb and flame retardant — the standard core of aerospace sandwich structures.

### 演示注解
Figure note: aramid paper + phenolic → stretched into hexagonal cells.

### 正文分点
#### Aramid Paper → Resin Dip → Stretch → Honeycomb
Aramid paper (Nomex 411 type) impregnated with phenolic resin → stacked → stretched lengthwise into hexagonal cells → resin-dipped and set. Opened up, the key is the nodes: node adhesive is printed on the paper face in stripes, the stack is heated to cure the nodes, then pulled lengthwise — glued lines hold, blank areas open, and the sheets become hexagonal cells. The stretch ratio sets cell size and density: the further it is pulled open, the larger the cells and the lower the density; then resin dip and cure turn the paper honeycomb into a core with stiffness and moisture resistance, and finally it is sliced to core thickness. The strength of the node adhesive decides whether it falls apart after stretching, and it is the least conspicuous link in the chain.

#### Flame Retardance and Low Smoke Toxicity
FAR 25.853, the aviation interior flame-retardant standard — aramid honeycomb meets all three: `self-extinguishing, low smoke density, low toxic gas`. These three pass together because of the material's nature rather than flame retardants: meta-aramid is itself hard to burn and chars without dripping when it burns; cured phenolic resin has a high char yield and forms a char skeleton in a fire instead of flowing flaming drops. The standard does not only test `cannot be lit` either — flame spread in the twelve-second vertical burn, whether drips ignite the cotton below, smoke density, and the toxicity of combustion gases (carbon monoxide, hydrogen cyanide and so on) are all in the test items. Aluminum honeycomb itself does not burn, but aluminum conducts heat fast, so heat from the fire side travels along the cell walls to the back face quickly, and its insulation performance is actually worse than charring aramid honeycomb.

#### 30% Lighter Than Aluminum Honeycomb
At the same strength grade it is about 30% lighter than aluminum honeycomb — and insulating, it forms no galvanic couple with aluminum face sheets, so the sandwich lasts longer. The lightness comes from density: at the same cell size, aramid paper honeycomb has a clearly lower density than aluminum foil honeycomb, so specific strength and specific stiffness win. The value of insulation only shows up in combination: with aluminum honeycomb and carbon-fiber face sheets, the potential difference between carbon and aluminum is large, aluminum corrodes galvanically in a damp environment, and a layer of glass cloth must be added in between as isolation; aramid honeycomb is itself insulating, that isolation layer can be dropped, and the bonded interface loses one more risk. It has two hidden advantages: the resin matrix has high internal damping, so damping and sound insulation beat aluminum honeycomb; it is non-magnetic with good dielectric properties, so radomes and similar wave-transparent parts like to use it. The weak point is moisture absorption — aramid paper takes up water, so it must be dried before bonding.

#### The Division of Labor in a Sandwich
A honeycomb core does not carry bending directly; its job is `holding the two face sheets apart`. The bending stiffness of a sandwich panel is roughly proportional to the square of the distance from the face to the mid-plane: keep face thickness the same and double the core thickness, and bending stiffness reaches the fourfold order while weight only grows by the core's share — that is the fundamental reason `thin faces + thick core` beats a `thick single plate`. The load division is clear too: faces take tension and compression, honeycomb walls take shear, and adhesive film joins the two into one body. So core selection looks first at shear strength and modulus, then at flatwise compression strength; at concentrated load points the force must be spread with potting compound or inserts, and a few cell walls must not be left to take it alone.

### 使用场景
**什么时候用**

- Aircraft floors / wall panels / flaps
- Satellite structure boards
- High-speed train interior sandwich panels
- Radomes and antenna covers — wave-transparent, insulating, stable dielectric properties
- Sandwich panels of racing boats, race cars and high-end sports gear — light, fatigue resistant

**什么时候不用**

- High compressive load — aluminum honeycomb
- Low-cost ground applications — plastic honeycomb
- Long-term high-humidity structures that cannot be edge-sealed — aramid paper absorbs moisture, the bonded interface fears water vapor

### 容易混淆
- vs **honeycomb**：aluminum honeycomb `has high strength and conducts heat well`, aramid honeycomb is `30% lighter + flame retardant + insulating`; aviation interiors prefer aramid. Aluminum's strengths are high compression and heat conduction, aramid's are fire protection and electrical insulation.
- vs **aramid**：aramid fiber is the `raw material`, aramid honeycomb is the `product made by impregnating paper with phenolic and stretching it into cells`; a multi-step process from fiber to honeycomb.
- vs **paper honeycomb**：both are paper-based — paper honeycomb uses kraft or recycled paper, cheap, mostly for packaging and door cores, neither flame retardant nor moisture resistant; aramid honeycomb uses meta-aramid paper impregnated with phenolic, an order more expensive, and what you buy is flame retardance and specific strength. `Packaging core` and `aviation core`.

### 选择题
Aircraft cabin floors use aramid honeycomb rather than aluminum honeycomb: what is the core aviation-safety consideration?
- A. It is lighter
- B. It is cheaper
- C. Aramid honeycomb is `flame-retardant self-extinguishing + low smoke toxicity (meeting FAR 25.853) + insulating (no galvanic couple with aluminum face sheets)` — the triple safety threshold of aviation interiors
- D. It looks better

答案: C

解析: The safety standard of aviation interiors (flame retardance + low smoke toxicity) is a mandatory FAR 25.853 requirement — aluminum honeycomb is itself flame retardant, but there is a galvanic corrosion risk between aluminum and carbon-fiber face sheets; aramid honeycomb meets all three `triple safety` items.

### 接下来学什么
- [[honeycomb]] —— aluminum honeycomb contrast
- [[aramid]] —— aramid fiber
- [[phenolic-laminate]] —— phenolic resin

### 来源
- Industry common practice (as of 2026-10)
