## 1312. Foam Sandwich Structure

- id: `foam-sandwich`
- 主题: `t5`
- 分类: `c21`

### 是什么
A foam sandwich uses PMI/PVC/PET foam as the core — the same idea as a honeycomb sandwich, but with a continuous, homogeneous core that buys better resistance to local dents, insulation and processability.

The skin-core division of labor is the old one: skins take tension and compression, the foam core holds the distance and carries shear. The difference is the core's physique — honeycomb is cavities plus thin walls, foam is a continuum packed with closed-cell bubbles, so load can pass straight through and bolts and point loads are less likely to crush it; most of a bubble is gas, so insulation comes naturally. The price is lower in-plane shear modulus per unit weight than honeycomb; panels with extreme load bearing still belong to honeycomb. Density is chosen in the 40–200 kg/m³ band, and panel weight versus load capacity is traded within it.

### 别名
Foam sandwich, foam-core composite panel, wind blade core material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Foam sandwich schematic: top and bottom skins around a continuous closed-cell foam core; isotropic and resistant to local dents, it can draw in resin for large-area vacuum infusion, while in-plane shear is weaker than honeycomb"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Foam sandwich: a continuous core</text><rect x="60" y="36" width="280" height="12" fill="var(--brand)"/><rect x="60" y="48" width="280" height="50" fill="var(--surface)" stroke="var(--border)"/><rect x="60" y="98" width="280" height="12" fill="var(--brand)"/><circle cx="100" cy="72" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="140" cy="76" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="180" cy="68" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="220" cy="76" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="260" cy="69" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="300" cy="74" r="9" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-2)">Continuous, isotropic — no point-load dents</text><text x="200" y="148" text-anchor="middle" font-size="12" fill="var(--text-3)">Resin infusion → large-area vacuum forming</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-3)">Weak: in-plane shear · hot creep</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Honeycomb for load, foam for comfort</text></svg>
```


### 一句话
Same sandwich idea with a continuous closed-cell foam core: isotropic resistance to local dents, insulation, and it can "suck in" resin for large-area vacuum infusion — shear and creep resistance are one notch below honeycomb.

### 演示注解
Figure note: the circles in the middle are the closed-cell core — read them against the honeycomb card's hexagons, and you have the division between the two cards.

### 正文分点
#### Three core materials, each with its fans
PMI foam (polymethacrylimide): heat resistance 180°C+, modulus retained at high temperature, can be co-cured with prepreg in an autoclave — used in aerospace and racing; crosslinked PVC foam: cheap with moderate toughness, the marine mainstream; PET foam: recyclable, fatigue-resistant, the new favorite for large wind blades.

Choosing a core starts with three things: service temperature, process compatibility with the resin (co-curing temperature), and price per cubic meter.

Their weaknesses are just as distinct: PMI is the most expensive and brittle, usually only for performance-critical parts; PVC has modest heat resistance and creep resistance, can be affected by plasticizers with some resin systems, and is hard to recycle; PET is recyclable, fatigue-resistant and tough, but its heat resistance is below PMI, and autoclave co-curing needs a careful temperature window.

Curved parts also need the core "machined": flat foam will not fit a double-curved surface, so grooves and perforations go on the back, with grooves following the curvature.

#### Complementarity with honeycomb
Foam is isotropic and supports the skin continuously — good dent resistance under point loads, and it transmits bolt loads without inserts; in-plane shear modulus is below honeycomb, so panels with extreme load bearing still favor honeycomb.

Foam cores can also "suck in" resin, which suits large-area vacuum infusion (hulls, blades) — honeycomb cavities leak resin and adapt poorly to the process.

In selection language: if the panel is dominated by out-of-plane bending, fasteners are sparse and insulation or acoustic damping is wanted, foam is enough; if it must carry large concentrated forces, has dense fasteners or high shear load, go to honeycomb. Aerospace adds a hidden factor: water detection and repair in honeycomb cells is a nuisance, while foam moisture uptake can be quantified by weighing.

Radomes carry another dielectric account: foam has a low, isotropic dielectric constant and passes waves more "cleanly" than honeycomb.

#### Weaknesses
In-plane shear and compression creep are the weak spots: under long-term compression at high temperature the core slowly collapses (obvious in PVC, better in PMI); water uptake adds weight (set by closed-cell content); density sits in the 40–200 kg/m³ band, and the choice directly sets panel weight.

Creep is a foam-specific account: under long-term compression the bubble walls yield slowly, the panel thickness sinks a little and stiffness follows — most obvious in PVC at high temperature, one notch better in PMI. Selection cannot look only at initial modulus; creep curves at service temperature must be extrapolated long-term, especially for blades and hull bottoms that stay loaded all year.

Water uptake and process defects are another class: foam with a high closed-cell content absorbs little, while cut surfaces take up moisture noticeably; during vacuum infusion the foam absorbs some resin, leaving "dry patches" and local resin-rich zones, held in check by process parameters.

#### Core machining and placement
Foam cores arrive as flat sheets or blocks: first CNC-cut per the development drawing, then "give way" to curvature — double-curved parts need equally spaced grooves on the back and a drilled grid, with groove depth and spacing set by curvature and grooves following the main curvature; the holes let air out during vacuum and route resin during infusion.

Placement order decides success: splices between core blocks must be staggered and bonded with adhesive film or foaming adhesive; no through-splice may appear, or it becomes a weak shear plane; adhesive film goes between core and skins, and edges get edge sealing or a tapered close-out so stiffness does not jump and cause peel. Cutting dust clogs vacuum lines, so the shop needs dedicated dust extraction.

### 使用场景
**什么时候用**

- Wind blade webs and shell cores, boat hulls, refrigerated truck bodies, radomes — large area plus insulation plus impact resistance
- Antenna housings, medical bed boards and cabin interiors — wave transparency, insulation, resistance to local dents

**什么时候不用**

- Aerospace load-bearing panels with extremely high shear — honeycomb
- Long-term compression above 200°C — PMI is at its limit too
- Load-bearing joint areas with dense fasteners and large concentrated loads — neither shear nor compression creep is an advantage

### 容易混淆
- vs **Honeycomb sandwich structure**：Honeycomb has strong shear stiffness but fears water and point pressure; foam is continuous and homogeneous, process-friendly but weak in shear — wind blades use foam, aircraft floors use honeycomb, and that is the engineering version of these two sentences.
- vs **Insulation foam board**：The same foam: structural use looks at modulus and shear strength, insulation use looks at thermal conductivity — one material, two evaluation systems.
- vs **Structural foam bulk**：Same material; structural foam means high-density, high-modulus block stock that can serve alone as a load-bearing core or a machined part, while foam sandwich means the structure of "skins plus foam core plus adhesive" — "foam is a material, sandwich is a structure".

### 选择题
Why do large wind blade shells generally use PET/PVC foam cores rather than honeycomb cores? The most direct engineering reason is:
- A. Foam is lighter
- B. Foam is harder
- C. Continuous support suits vacuum-infusion co-forming, with stable fatigue and moisture behavior
- D. The price is higher

答案: C

解析: Blades are large-area vacuum infusion parts, and a foam core supports continuously with even resin wet-out; honeycomb cavities leak resin and behave poorly under point loads; blades see random wind-load fatigue for 20 years, and the foam system has complete data.

### 接下来学什么
- [[honeycomb]] —— the high-shear honeycomb core comparison
- [[gfrp]] —— the usual skin material

### 来源
- PMI heat resistance about 180°C and PVC/PET foam density in the 40–200 kg/m³ band are standard sandwich-core industry figures (as of 2026-10)
- Wind blade core selection follows current mainstream industry practice
