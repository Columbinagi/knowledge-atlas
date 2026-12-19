## 1298. Glass Core Substrate (TGV)

- id: `tgv-substrate`
- 主题: `t4`
- 分类: `c18`

### 是什么
A glass core substrate is an advanced packaging substrate built on a whole sheet of glass as the core board — through-glass vias (TGV) are formed by laser and filled with copper, turning insulating glass into a three-dimensional circuit floor: its thermal expansion matches silicon, its surface flatness is nanoscale, and it is the next-generation core board for large AI chip packages, entering its first year of volume production in 2026. It replaces the core layer of organic substrates: the glass sheet is the carrier, build-up wiring layers are stacked above and below, the die is mounted on one side and the solder balls on the other, and signals and power pass through the glass on TGV copper pillars. The three things large advanced packages fear most — warpage, fine line width and high-frequency loss — happen to fall on the strengths of glass, which is why so much is expected of it.

### 别名
TGV substrate, glass core substrate, glass carrier, through-glass-via substrate

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Glass core substrate schematic: glass core with copper-filled TGV vias, redistribution layers on both faces, volume production from 2026"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">TGV: a conductive door in glass</text><rect x="30" y="40" width="340" height="26" rx="4" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="57" text-anchor="middle" font-size="12" fill="var(--text-2)">Redistribution layer (fine lines)</text><rect x="30" y="74" width="340" height="52" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Glass core</text><text x="200" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">CTE matches Si</text><rect x="60" y="116" width="14" height="8" rx="2" fill="var(--brand)"/><rect x="180" y="116" width="14" height="8" rx="2" fill="var(--brand)"/><rect x="320" y="116" width="14" height="8" rx="2" fill="var(--brand)"/><text x="102" y="98" text-anchor="middle" font-size="12" fill="var(--text-3)">TGV via</text><rect x="30" y="134" width="340" height="26" rx="4" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="151" text-anchor="middle" font-size="12" fill="var(--text-2)">RDL (die side)</text><rect x="14" y="176" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="190" text-anchor="middle" font-size="12" fill="var(--on-brand)">2026 ramp: glass-core CPUs and optical modules</text><text x="200" y="211" text-anchor="middle" font-size="12" fill="var(--text-3)">Laser-induced etching: micron vias, no stress</text></svg>
```

### 一句话
TGV vias give insulating glass a three-dimensional conductive skeleton — silicon-grade flatness plus dimensional stability, the next core board of advanced packaging.

### 演示注解
Figure note: the three bright pillars in the middle glass core are copper-filled TGV vias, the two layers above and below are redistribution wiring — die and the outside world connect three-dimensionally through the glass.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Glass core</b><small>Alkali-free glass, tunable CTE</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>TGV via</b><small>Laser-induced etching</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Copper fill + RDL</b><small>3D interconnect</small></div>
</div>
```

1. Glass core：Alkali-free borosilicate glass whose CTE is tuned by formulation across the 3–9 ppm/K range to match the silicon die
2. TGV via：Picosecond or femtosecond laser locally modifies the glass, then chemical etching opens the hole — no mechanical stress, smooth walls, micron-scale diameter
3. Copper fill and redistribution：The via is filled with a copper pillar grown bottom-up and redistribution layers are made on the top and bottom surfaces; glass is itself insulating with low high-frequency loss, so no extra insulating film is needed

### 正文分点
#### The three trump cards of glass
CTE can be tuned by formulation to match silicon, so a large package warps little; surface roughness is nanoscale, so fine lines can be made and yield holds; the body is insulating with low high-frequency dielectric loss, so high-speed signals travel clean — all three cards cover the weak spots of organic substrates. The thermal expansion of an organic core is several times that of silicon, and when a large package is heated the die and substrate pull at each other, which is where warpage and solder joint stress come from; glass brings expansion close to silicon and the stress falls. Surface flatness sets how fine the lithography can go, and organic substrates are laminated from resin and filler, so roughness cannot be pressed down.

#### How TGV opens the door in glass
Glass is hard and brittle, and mechanical drilling chips the edges — laser-induced deep etching goes around it: an ultrashort-pulse laser modifies the illuminated points and a fluorine-based etchant eats only the modified zones, so the hole grows vertically in from the surface. Via diameter, density and verticality decide the interconnect density and are each maker process moat. The chain runs in steps: the laser modifies the glass point by point to the layout, the modified zone loses structure and gains chemical activity; during etching the modified zone dissolves preferentially while the untouched glass barely moves, leaving smooth walls. High aspect ratio is the hard part, and after forming, the via is plated with copper bottom-up and the top and bottom wiring layers are made.

#### Triangle with organic substrates and silicon interposers
Organic substrates are cheap and mature, and everyday packaging keeps using them; silicon interposers are the finest but expensive and size-limited; the glass core board sits between — flatter and more stable than an organic substrate, larger and cheaper than a silicon interposer, filling the gap as advanced packaging stacks chiplets. The division is by who carries what: organic substrates make the wiring layers of the package body and have the most mature supply chain; silicon interposers use semiconductor processes for ultra-high-density interconnect and carry short-distance die-to-die communication; glass core boards serve as the large, stable carrier at lower cost than an all-silicon solution and without being limited by silicon wafer size.

#### 2026: the anchor of volume production
Glass-core processors from leading makers ship in 2026 (yield crossing the 95% line), TGV glass substrates for optical modules go to volume the same year, and pilot lines in the Taiwanese and domestic camps start up densely — industry practice treats 2026–2028 as the window in which glass substrates spread (as of 2026-11). This pace says something plainer: the technology is moving from can be done in the lab to can be held stable on a line, and the blockage is not the principle but yield, equipment and supply chain. The brittleness of glass brings handling and cutting problems, and the uniformity of plating on large panels and the throughput of laser modification both wait on equipment iterations. Leading customers use it first in the products that pay most for performance, then it seeps downward.

### 使用场景
**什么时候用**

- Large AI chip packaging and chiplet interconnect — a core board that must be large, flat and warp-free
- High-speed optical module substrates — low high-frequency loss plus vertical TGV interconnect
- RF front ends and 3D integration — an insulating body saves the insulating-layer process

**什么时候不用**

- Low-cost consumer packaging — organic substrates are cheaper and the ecosystem mature; the glass premium does not pay back
- Packages that must flex — glass is rigid; flexible scenarios use organic or flexible substrates

### 容易混淆
- vs **ic-substrate**：An IC substrate is laminated from organic material (ABF film) and is the volume mainstay; a glass substrate uses a whole sheet of glass as the core — a generational gap in ecosystem maturity and performance ceiling.
- vs **amb-substrate**：An AMB substrate is a ceramic (silicon nitride) plus copper foil power module substrate, a glass substrate serves logic and high-frequency packaging — one handles power (power semiconductors), one handles compute (processors and optical modules).
- vs **low-dk-glass-cloth**：Low-Dk glass cloth is a woven fabric used as the reinforcement skeleton of copper-clad laminate; a glass substrate is a solid glass sheet drilled and copper-filled — cloth reinforces, board carries the core.

### 选择题
Compared with organic substrates, what is the core physical advantage of a glass substrate in large advanced packaging?
- A. Glass is cheaper
- B. Surface flatness is high and thermal expansion can be tuned to match silicon — less warpage at large size and higher fine-line yield, exactly the weak spots of organic substrates
- C. Glass is lighter
- D. Glass conducts heat faster

答案: B

解析: The foundation of a glass substrate is flat and warp-free — nanoscale surface roughness supports fine lines, and once the CTE is matched to silicon by formulation the warpage of large packages is controlled; glass is not cheap, does not conduct heat better than silicon, and lightness is not the main conflict in package selection.

### 接下来学什么
- [[ic-substrate]] —— Cross-reference: the present tense of organic carriers
- [[amb-substrate]] —— Cross-reference: the other line, power ceramic substrates
- [[low-dk-glass-cloth]] —— Cross-reference: the form difference between glass cloth and solid glass

### 来源
- Industry general practice (as of 2026-11: glass-core processors in volume production, TGV substrates for optical modules in volume)
