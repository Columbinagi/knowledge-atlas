## 544. Polytetrafluoroethylene (PTFE)

- id: `ptfe`
- 主题: `t2`
- 分类: `c9`

### 是什么
PTFE is polytetrafluoroethylene, called "F4" and "the plastic king" in industry slang: the fully fluorinated chain brings the best chemical inertness in the world, the lowest coefficient of friction among solids, and the widest service band from -200 to 260 °C —— the material of non-stick pan coatings and valve seat seals. It is nominally counted among thermoplastics, yet it does not live the life of one: the molecular chain is extremely rigid and the melt viscosity is close to infinite, so neither injection molding nor extrusion works, and industry can only press powder into a blank and sinter it at high temperature, with complex shapes machined secondarily from rod or plate. The usual delivery forms are off-white sintered plate, rod and tube, skived film and filled modified grades (glass fiber, carbon fiber, bronze, molybdenum disulfide); filled grades lift wear resistance and creep resistance, and bearings and seals almost all use filled compounds. Density is about 2.1–2.3 g/cm³ —— a rare "heavy" material among plastics.

### 别名
Polytetrafluoroethylene, F4 (old industry name), fluoroplastic, Teflon-type trade name

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PTFE: fluorine atoms armor the carbon chain; top-tier chemical inertness, the lowest friction and the widest temperature band, but the melt will not flow so it is pressed and sintered, and cold-flow creep is fixed by fillers"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PTFE: fluorine armor, the plastic king</text><rect x="14" y="34" width="180" height="118" rx="8" fill="var(--surface)" stroke="var(--border)"/><line x1="40" y1="94" x2="168" y2="94" stroke="var(--brand)" stroke-width="2.5"/><circle cx="52" cy="72" r="5" fill="var(--brand)"/><circle cx="86" cy="72" r="5" fill="var(--brand)"/><circle cx="120" cy="72" r="5" fill="var(--brand)"/><circle cx="154" cy="72" r="5" fill="var(--brand)"/><circle cx="52" cy="116" r="5" fill="var(--brand)"/><circle cx="86" cy="116" r="5" fill="var(--brand)"/><circle cx="120" cy="116" r="5" fill="var(--brand)"/><circle cx="154" cy="116" r="5" fill="var(--brand)"/><text x="104" y="56" text-anchor="middle" font-size="12" fill="var(--text-2)">Fluorines armor the chain</text><text x="104" y="140" text-anchor="middle" font-size="12" fill="var(--text-3)">Resists most acids and solvents</text><text x="220" y="52" font-size="12" fill="var(--text-2)">Friction 0.05–0.10, lowest</text><text x="220" y="74" font-size="12" fill="var(--text-2)">-200 to 260 °C, widest</text><text x="220" y="96" font-size="12" fill="var(--text-2)">Non-stick: gluing is hard</text><text x="220" y="120" font-size="12" fill="var(--orange)">Melt won't flow: press + sinter</text><text x="215.2" y="140" font-size="12" fill="var(--text-3)">Cold flow: fill 15–40%</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Chemically the most inert: creep and no molding are the bill</text></svg>
```

### 一句话
Fluorine atoms wrap the carbon main chain into "armor": it resists most acids, bases and solvents (with a few exceptions such as molten alkali metals and elemental fluorine), its friction of 0.05–0.10 is the lowest among solids, and its temperature band from -200 to 260 °C is the widest —— but non-stick also means ungluable, the melt does not flow so it can only be sintered, and creep has to be held back with fillers.

### 演示注解
Figure note: the two rows of fluorine atoms above and below the chain in the left box are that armor; the right side runs from the three-part bonus to the orange "melt will not flow" —— understand that cell and you know why PFA and FEP are worth existing.

### 正文分点
#### The Three-Part Set of the C–F Bond
The carbon-fluorine bond energy is very high, and the fluorine atoms wrap the main chain into "armor": chemical inertness is the best in the world —— it resists most acids, bases and solvents, and only a few media such as molten alkali metals and elemental fluorine can attack it; surface energy is extremely low —— the friction coefficient is about 0.05–0.10, the lowest among solids, and nothing sticks to it; the temperature band is -200 to 260 °C, wider than any other plastic. The three are three faces of one fact: the C–F bond is strong, hence chemical and thermal resistance; the fluorine electron cloud wraps the carbon chain, hence low surface energy and low friction. The cost comes from the same place —— the chain is too rigid and packs too tightly, so it refuses to flow even above its melting point. Once you see that "structure decides the three-part set, and the three-part set decides the processing difficulty", both the processing and the modification problems follow from it.
#### "Non-Stick" Is Both a Feature and a Problem
Non-stick means ungluable: the low surface energy makes adhesion inherently hard, so before bonding the surface must be "activated" by sodium-naphthalene etching or plasma treatment, and ordinary glue applied directly is glue wasted. More fundamental is that it cannot be melt processed —— melt viscosity is close to infinite, so it can only be pressed from powder and sintered above 360 °C, which cannot produce the complexity and precision of an injection molded part; for complex shapes one must first sinter rod or plate, then turn, mill and cut it out. So the drawing language for PTFE parts differs from that for molded parts: uniform wall thickness, no sharp corners or thin walls, and anything that can be solved by turning is never designed as one-piece molding. It is also unsuited to moving parts that need a precision fit —— dimensions are constrained twice over, by sintering shrinkage and by subsequent machining.
#### Creep and Filler Modification
PTFE cold flow (creep) is severe —— a neat-resin gasket slowly "flows" thinner and leaks after tightening: engineering practice fills it with glass fiber, carbon, bronze or molybdenum disulfide (at 15–40%) to raise wear resistance and creep resistance, and bearings and seals are almost all filled grades. Flanged joints need re-tightening after a while; graphite and carbon-fiber fillers also improve thermal conductivity and dimensional stability. The cost of filling is a slight drop in chemical resistance and dielectric performance plus a darker color, so separate the choice by "sealing or insulating". Another unavoidable point is the large coefficient of linear expansion: working conditions with big temperature swings need allowance designed in, and metal-part experience cannot be applied directly.
#### Forming and Machining Routes
PTFE has only a few forming routes: compression molding (press a blank, then sinter) for plate, rod and gasket blanks; isostatic pressing for large-diameter blanks; ram extrusion (paste extrusion) for tube, thread seal tape and thin rod; dispersion coating for coatings and impregnated fabric. Sintering temperature is usually above 360 °C, and both heating and cooling must be slow or the part cracks —— which is why it is "expensive in process". Secondary machining is the norm: skived film, skived sheet and seal rings are all taken off blanks; it is soft and slippery, so machining needs sharp tools and small feeds to avoid squeezing deformation. Bonding and welding are equally hard, so PTFE parts are mostly held by mechanical clamping or hot-melted after filler modification; design should prefer "removable and replaceable" over "glued shut".

### 使用场景
**什么时候用**

- Valve seat gaskets and seals, non-stick coatings, high-frequency coaxial cable insulation, linings for strongly corrosive media
- Chemical equipment linings and seals (pumps, valves, flange gaskets, column liners)
- Non-stick release surfaces in food and medical contact (baking trays, mold release layers)

**什么时候不用**

- Load-bearing structural parts —— creep and strength both fall short
- Situations requiring gluing or bonding —— inherently non-stick
- Complex housings that must be molded in one piece —— only pressing and sintering plus secondary machining

### 容易混淆
- vs **PFA/FEP melt-processable fluoroplastics**：born to solve "cannot be injection molded" —— slightly lower performance but melt processable, and complex parts use them.
- vs **PE (polyethylene)**：both "resist acid", but PE fears oxidizing acids and swells in solvents, while PTFE does not even fear aqua regia —— not the same order of chemical resistance.
- vs **UHMWPE**：UHMWPE is also self-lubricating and wear-resistant, but its heat resistance only reaches the 80 °C class, it is melt processable, and its chemical resistance is far below PTFE's —— "room-temperature wear parts" versus "corrosive hot seals".

### 选择题
PTFE still cannot be injection molded like ordinary plastics. What is the fundamental reason?
- A. The melting point is too high for equipment to reach
- B. Melt viscosity is close to infinite and the melt does not flow, so it can only be pressed and then sintered
- C. It is toxic and cannot be heated
- D. Color limitations

答案: B

解析: The molecular chain is extremely rigid and entangled, and the melt does not flow —— the "melt processing" road simply does not exist for it; the 360 °C sintering process determines its product forms (rod, plate, film, coating).

### 接下来学什么
- [[hdpe]] —— the plain-olefin reference
- [[peek]] —— the injection-moldable high-performance reference

### 来源
- A friction coefficient of about 0.05–0.10, a service range of -200 to 260 °C and the 360 °C sintering process are common fluoroplastics industry figures (as of 2026-10)
