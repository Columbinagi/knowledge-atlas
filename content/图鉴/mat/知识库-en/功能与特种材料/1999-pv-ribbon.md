## 1999. Photovoltaic Ribbon

- id: `pv-ribbon`
- 主题: `t7`

### 是什么
Photovoltaic ribbon is a copper strip coated with a tin alloy, the small current bridge that strings cells together inside a module. It is one branch of composite strip in copper mill products: the core is oxygen-free copper carrying the current, the surface tin alloy welds the ribbon and the cell busbar into one body, and the two metals each hold one part. Three core features: low resistance — ribbon length adds up along the string, and both width and thickness feed straight into module power; softness — the thermal expansion coefficients of copper and silicon differ several times over, and a hard ribbon passes thermal stress into the brittle cell; and a surface that reflects — sunlight landing on the ribbon is sent back to the cell edge. The industrial product ships in coils, divided by position into interconnect strip and bus ribbon, by hardness into soft and hard state, by section into flat strip, round wire and profiled strip. It is not simply a copper wire but four functions — conduction, solderability, compliance and reflection — pressed onto one strip.

### 别名
Tinned copper strip, interconnect strip, bus ribbon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PV ribbon: tinned copper strip interconnecting solar cells"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PV ribbon: the module's current bridge</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Oxygen-free Cu core · solderable Sn coat</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Annealed soft state absorbs thermal stress</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Hard ribbon cracks the cells</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Rolled grooves reflect light back</text></svg>
```

### 一句话
A tinned copper strip that strings cells together as a small current bridge; the soft state prevents micro-cracks and the reflective form adds generation.

### 演示注解
Figure note: oxygen-free copper conducts, a tin alloy plating solders.

### 正文分点

#### Three layers: copper core plus tin alloy plating
The cross-section of the ribbon actually has three layers: the oxygen-free copper core, the tin alloy plating on the surface, and the copper-tin intermetallic compound that grows between them during tinning and soldering. The copper base should be low-oxygen copper — when the oxygen content is high, oxygen reacts with hydrogen at high temperature and blisters and embrittles the copper; the purer the copper, the lower the resistance, but the less process margin is left for strength. The plating is mostly hot-dip or electroplated, at a thickness in the range of ten-odd to several tens of micrometers; too thin and solderability fails, too thick and cost rises and the solder flows unevenly. The compound grown at the copper-tin interface is the foundation of the solder joint, but long high temperature keeps thickening it and makes it brittle, which becomes the hidden risk of joint aging.

#### Softness is the key property
The softness of the ribbon is measured by yield strength. After rolling and slitting the copper strip work-hardens, and it must be annealed to let the dislocations go before a low-yield soft state is reached. The cell is silicon, a brittle material, and its linear expansion coefficient is only a fraction of copper's; the module warms by day and cools at night, ribbon and cell are soldered together and stretch in step, copper wants to stretch more and silicon will not allow it, and the thermal stress can only land on the joint and on the cell. If the ribbon yield strength is low enough, the deformation happens in the ribbon itself and the stress is absorbed; if the ribbon is on the hard side, the stress passes into the silicon, and at best there is a micro-crack, at worst a broken busbar. Nor is softer always better: too soft a ribbon deforms easily in stringing and handling. Industry practice holds yield strength in the range of several tens of megapascals.

#### Reflection rescues current
The front ribbon lies across the illuminated face of the cell, its width counted in millimeters, and several of them add up to a few percent of the receiving area — that light is blocked by metal and the current is lost for nothing. The idea of the reflective structure is to turn blocking into bending: fine dense grooves are rolled into the ribbon surface, facets are pressed, or the cross-section is made triangular or round, so that oblique light reflects off the metal and lands on the cell edge to be absorbed again. The industry figure for the gain is in the percent range, and the concrete value depends on ribbon width, incidence angle and the encapsulation structure. Reflection is not an isolated design: multi-busbar makes the ribbon thin and numerous, which lowers the shadow of a single strip and shortens the current path along the busbar. Done well, reflection is added value; done badly, it is just one more rolling step.

#### Interconnect strip and bus ribbon
The same strip plays two roles by position: the interconnect strip does the stringing between cells, narrow and thin, carrying only a single cell's current; the bus ribbon gathers the string currents and leads them to the junction box, wider and thicker, one grade up in current capacity. Both cross-sections are set by current and permitted temperature rise — too thin and resistance and heating are large, too thick and the material is expensive and presses harder on the cell during lamination. Changes in busbar count have rewritten ribbon form too: the multi-busbar scheme moves to fine round wire, sharing the current over more thin wires with less shadow and better compliance; profiled strip makes the section triangular or faceted to combine reflection with soldering. Selection looks at the intersection of three constraints given by the module design: current, busbar pattern and stringer capability.

### 使用场景
**什么时候用**

- Cell stringing —— the low-temperature soldered joint between busbar and ribbon
- Bus ribbon current gathering —— the current collection channel at the module edge
- Fine round-wire interconnection in multi-busbar modules —— more wires, each thinner, with shadow and thermal stress both spread out
- Low-temperature soldered cells such as heterojunction —— matched with a low-melting tin-bismuth plating to bring the soldering temperature down
- Stringing of large-format thin cells —— low-yield soft-state ribbon first, to keep the micro-crack yield
**什么时候不用**

- New low-temperature interconnection processes for ultra-high-power modules —— some scenes turn to conductive adhesive and similar interconnection
- Flexible modules —— bending duty calls for a softer interconnection scheme, assessed separately
- Connecting power devices other than cells —— power modules use bonding wire or solder preforms, and the ribbon's size and soft-state design do not fit

### 容易混淆
- vs **cu-foil**：Copper foil is a face-like collector (the current-carrying plane inside a cell), the ribbon is a line-like connector (the current path between cell and cell) —— face and line, inside and outside; both are copper conducting, with completely different divisions of labor.
- vs **tinplate**：Tinplate is food-can container stock (tin plating for corrosion resistance), the ribbon is an electrical connector (tin coating for solderability) —— both are tin-plated metal strip, one makes cans, the other makes an electric bridge.
- vs **solder wire**：Solder wire is a soldering consumable, supplying filler metal and flux and staying in the joint after soldering; the ribbon is the conductor part being soldered, and the copper core is the line that carries current long term —— one is consumed, the other stays.

### 选择题
Why must photovoltaic ribbon be made as a low-yield annealed soft state, when the hard state actually conducts better?
- A. The hard state solders better, so it is more common
- B. The soft state is there to save copper
- C. The cell is brittle silicon with a thermal expansion different from copper —— a soft ribbon absorbs the stress through thermal cycles and prevents micro-cracks, which is the first requirement of reliability
- D. Hard-state ribbon reflects light poorly

答案: C

解析: The cell is brittle silicon with a thermal expansion coefficient different from copper —— the module is pulled back and forth through day-night and seasonal thermal cycles, and a hard ribbon would pass the thermal stress into the cell and cause micro-cracks; the annealed soft state lets the ribbon yield and absorb the stress itself, protecting the cell.

### 接下来学什么

- [[cu-foil]] —— face-like collector comparison —— the ultra-thin electrodeposited anode copper foil
- [[tinplate]] —— container stock comparison —— the can business of tinplate

### 来源
- Industry consensus (as of 2026-11)
