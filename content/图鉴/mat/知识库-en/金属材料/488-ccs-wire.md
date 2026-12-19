## 488. Copper Clad Steel Wire

- id: `ccs-wire`
- 主题: `t1`
- 分类: `c5`

### 是什么
Copper clad steel wire is a composite conductor of a copper layer cladding a steel core —— the steel core carries the tensile load, the copper layer conducts and protects against corrosion: the "strength version of copper wire" for grounding electrodes and coaxial cable inner conductors, split from copper clad aluminium (lightweight radio frequency) by "tensile versus weight" scenarios. It belongs to "bimetal composite conductors": a copper strip is longitudinally wrapped on a steel rod by cladding welding, and rolling and drawing bring the two layers into metallurgical bonding —— between copper layer and steel core there is no plating, but a composite interface with bond strength. In common specifications the copper layer is 10%–40% of the cross-section, and the steel core runs from low-carbon to high-carbon steel, split into "conductivity first" and "strength first" classes by use. It fills the gap between pure copper, which conducts well but cannot carry load, and galvanized steel, which carries load but conducts poorly; at high frequency there is an extra benefit —— the skin effect concentrates current in the copper layer, so radio-frequency loss does not degrade much because of the steel core.

### 别名
CCS, copper clad steel

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Copper clad steel wire schematic: steel core with copper layer"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">CCS: the strength version of copper wire</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Steel core carries load plus copper layer conducts</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Grounding and coaxial inner conductor</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Industry standard</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Copper clad steel wire schematic: steel core with copper layer</text></svg>
```

### 一句话
Steel core carries the load, copper layer conducts —— the "strength version of copper wire" for grounding and coaxial use.

### 演示注解
Figure note: steel core carries load plus copper layer conducts.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Cu</b><small>Copper cladding layer</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>Steel core</b><small>High-carbon steel</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>Weld</b><small>Metallurgical bond</small></div>
</div>
```

1. Cu：Cladding layer 10%–40% of the cross-section —— the carrier of conduction and corrosion protection
2. Steel core：High-carbon steel —— the mechanical skeleton of 900 MPa+ tensile strength
3. Metallurgical bond：Cladding welding —— no delamination, no copper shedding, electrically continuous and reliable

### 正文分点
#### The Division of Labour Between Core and Copper
The copper layer is 10%–40% of the cross-section —— DC resistance is designed by the copper proportion, and the ratio balances the grounding-resistance requirement against the tensile requirement. The thicker the copper, the better the conduction and the more corrosion reserve, but the cost rises and the strength proportion falls; the thinner the copper, the cheaper and the higher the tensile strength, but the resistance is larger and the bending and corrosion margins are smaller.

When choosing a specification, calculate two numbers first: convert the current-carrying and grounding-resistance requirements into the needed copper cross-section, then check the steel core strength against the installation tensile load, the span and the wind-vibration fatigue. There is often more than one specification that satisfies both ends, and the choice is then settled by cost and bending radius. Note that DC and high frequency must be calculated separately: DC goes by cross-sectional area, high frequency by whether the copper thickness exceeds the skin depth —— the coaxial inner conductor use lives exactly off that copper layer.

#### The Rigid Demand of Grounding Scenarios
The core uses high-carbon steel —— the 900–1200 MPa tensile class, which holds up to installation stringing and to years of wind-vibration load. A grounding wire looks like it carries no load, but its working conditions are hard: during stringing it is dragged, bent and clamped, and during a lightning strike it must take the instantaneous current and electromotive force; pure copper is too soft and thins or breaks easily at crossings and pole positions, and copper clad steel adds the strength back.

The copper layer does two jobs here: first, it keeps the grounding resistance low and leads fault current away; second, its corrosion resistance protects the steel core —— copper corrodes slowly in soil, but at a damaged spot the steel core suffers local corrosion, so joints and cut ends must be protected against corrosion by the specified process. When the soil is aggressive (saline-alkaline, damp), resistance-reducing and anti-corrosion measures must be added by design; the wire alone cannot be relied on.

#### The Part-Time Job of Small-Diameter Radio Frequency
The copper layer and the steel core are clad-welded into a metallurgical bond —— no delamination, no copper shedding, and electrical continuity and corrosion protection at cut ends do not suffer. Small-diameter copper clad steel for coaxial inner conductors lives on this bond: during drawing, bending and coiling the copper layer does not peel, so the problem of "resistance changes with every bend" does not exist.

Radio-frequency current concentrates at the conductor surface, and as long as the copper layer is thick enough the loss approaches that of pure copper; the steel core raises tensile and bending strength, so a thin wire diameter can still be strung straight and survive installation. Copper clad aluminium takes another road —— lighter and cheaper, but aluminium is weaker in both strength and corrosion resistance, and it suits weight-sensitive radio-frequency cases; copper clad steel takes the grounding and outdoor ground where "strength and corrosion resistance" are required.

#### How Composite Quality Is Verified
The winning hand of copper clad steel is bond quality, not how thick the copper layer is. Acceptance usually looks at three things: first, the cladding bond —— after twisting or repeated bending the copper layer must not blister or delaminate, and at cut ends there must be no visible gap between copper and steel core; second, electrical performance —— DC resistance is measured per batch and converted to the standard temperature and unit length; third, mechanical performance —— tensile strength and elongation must both pass, because a wire that is strong but brittle still fails during installation.

Copper layer concentricity also affects performance: when eccentric, one side is thin and the other thick, the thin side corrodes through first, and life is counted at the thinnest point. So the order must state the copper proportion, the allowed eccentricity, the tensile class and the resistance ceiling, not just the three words "copper clad steel".

### 使用场景
**什么时候用**

- Grounding and lightning-protection conductors for communication base stations
- Coaxial cable inner conductors (small diameter)
- Upgrade replacement for galvanized steel wire
- Grounding grids of electrified railways, photovoltaic and wind farms —— long spans, both tensile and corrosion resistance
- Outdoor overhead and conduit lead-in wires —— where wind-vibration and bending resistance are needed

**什么时候不用**

- High-current busbars —— copper clad steel conductivity is insufficient
- High-frequency high-power coaxial feeders —— copper thickness and resistance must be calculated specially; ordinary specifications are not enough
- Repeated bending in mobile applications —— composite wire still carries copper-layer fatigue risk

### 容易混淆
- vs **cca-wire**：Copper clad aluminium is "lightweight radio frequency" (half the weight), copper clad steel is "high-strength grounding" (900 MPa+ tensile) —— composites in two directions, "light" and "strong".
- vs **t2-copper**：T2 pure copper conducts but cannot carry load, while copper clad steel has more than double the tensile strength —— "pure conduction" versus "load-bearing composite".
- vs **acsr**：ACSR is an overhead transmission conductor of "steel core plus aluminium strands" —— aluminium conducts and steel bears load, designed by ampacity and sag; copper clad steel wire is a "steel core plus copper cladding" grounding and small-diameter radio-frequency wire —— what it wants is corrosion resistance, low resistance and tensile strength. Both are steel-core composite conductors: one goes overhead transmission, the other goes grounding and coaxial.

### 选择题
Why use copper clad steel rather than pure copper for grounding wires?
- A. CCS is pure steel wire plated with copper paint
- B. CCS is used only for radio frequency
- C. CCS has higher conductivity than pure copper
- D. CCS is clad-welded copper clad steel —— the steel core carries load, the copper layer conducts and protects against corrosion

答案: D

解析: A grounding wire must take installation tensile load and wind-vibration fatigue —— pure copper is too soft and breaks easily; the steel core gives 900 MPa+ tensile strength while the copper layer guarantees conduction and corrosion protection, so both life and reliability rise.

### 接下来学什么
- [[cca-wire]] —— copper clad aluminium comparison
- [[t2-copper]] —— T2 copper comparison

### 来源
- Industry consensus (as of 2026-11)
