## 1874. Bonding Wire

- id: `bonding-wire`
- 主题: `t7`

### 是什么

Bonding wire is the fine metal wire that joins a chip pad to the package leadframe or substrate by thermosonic or ultrasonic bonding, called in the trade the nerve line of the chip: only 15–50 μm in diameter, thinner than a hair, with tens to a thousand of them laid on one chip to bring power, ground and signal out of the silicon. The materials are mainly gold, copper and aluminum: gold wire is stable with a wide process window and was the mainstream for decades; copper wire conducts better and costs less and has largely replaced gold; aluminum wire mostly goes by wedge bonding for power modules carrying large currents. The form is fine wire spooled on a bobbin, graded by wire diameter, breaking load, elongation and surface condition. Bonding is one of the densest steps in packaging, and one bad wire scraps the whole part, so wire strength, elongation and surface cleanliness are all re-inspected by lot.

### 别名

Bonding wire, gold wire / copper wire, wire bond

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Bonding wire: gold or copper microwire joined by thermosonic ball bonding for chip interconnect"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Bonding wire: the chip's nerve line</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Au/Cu wire 15–50 μm · thermosonic</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Cu replaces Au — better conduction, lower cost</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">The standard chip-package interconnect</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

At 15–50 μm across, one chip needs hundreds of these wires to finish its circuit connection.

### 演示注解

Figure note: gold or copper microwire of 15–50 μm, joined by thermosonic ball bonding onto the chip.

### 正文分点

#### The Gold-to-Copper Cost Changeover
Gold wire ruled bonding for decades for a very concrete reason: gold does not oxidize, draws well, and has a wide bonding window, so the ball bonds come out round, the loops are stable and yield is easy to hold. Copper wire is attractive at both ends: its conductivity is more than two tenths higher than gold, so the same current can go through a thinner wire; and its price is far below gold, so every rise in the gold price passes the cost pressure straight to the packager. The mainstream wire diameter thus moved from the 25 μm gold grade to the 20 μm copper grade (the common grade), cutting material cost and wire diameter together. The price is that copper is harder, bonding pressure must go up, and pads and the dielectric underneath are easily cracked; copper also oxidizes very readily, so ball formation and bonding must run under a protective atmosphere, and the surface usually also carries a palladium plating.

#### Thermosonic Ball Bonding
Ball bonding runs in four steps: the tail end is first sparked into a free air ball, the capillary presses the ball onto the chip pad, and ultrasonic vibration plus pressure plus temperature make the ball alloy with the pad, forming the first bond; the capillary then lifts, runs the set loop, presses down at the substrate pad and finishes with a wedge bond, forming the second. The parameter window of the whole process is narrow: too much ultrasonic power cracks the pad, too little leaves a weak joint; if pressure and temperature do not match, the ball drifts or bonds hollow. The bore and face shape of the capillary decide ball size and loop quality; copper wire also needs a protective gas at ball formation, or an oxidized ball will not stick to the pad. Process qualification usually looks at three sets of data: ball diameter, pull strength and shear strength.

#### The Oxidation and Coating Challenge of Copper Wire
Oxygen is copper wire's biggest enemy. Bare copper soon grows an oxide film in air, the ball surface darkens at ball formation and wets poorly, and the first bond will not hold; so copper bonding either forms the ball under a nitrogen-hydrogen mixture or coats the wire surface. The mainstream route is a copper core with a palladium shell: a thin palladium layer is plated over the copper wire, palladium itself does not oxidize, it keeps the copper inside protected during ball formation and gives a harder surface at bonding that slows the growth of copper-aluminum intermetallics. The palladium thickness is part of the specification grade — too thin and it does not protect, too thick and it drives up cost and hurts conduction. Copper wire also has to be stored against moisture and used within a set time after opening, or oxidation starts from the beginning.

#### The Bond Interface and Intermetallics
Bonding is not pressing two metals together but growing a layer of intermetallic compound (IMC) at the interface that welds the two sides. That IMC layer is necessary, but it keeps growing with time and temperature: past a certain thickness the interface turns brittle, and Kirkendall voids may appear on one side — the atoms diffuse at different rates, one side is left with voids, and pull strength falls away. The gold-aluminum system historically produced the purple plague problem, where the IMC grows fast at high temperature and which was the classic early packaging failure; the copper-aluminum system grows its IMC more slowly and is more reliable at high temperature, which is copper wire's other attraction besides cost. One job of the pad plating (nickel, palladium, gold) is to act as a diffusion barrier that holds the IMC within an acceptable range. Reliability qualification looks at pull and shear strength after high-temperature storage.

### 使用场景

**什么时候用**

- Chip wire bonding
- Aluminum wire bonding for power modules
- Gold / copper wire for LED chips
- Sensors and MEMS devices — fine wire and low loop height to avoid disturbing sensitive structures
- High-density memory and fine-pitch pads — the yield advantage of palladium-coated copper wire on fine pads
- RF and power-management chips — gold wire has the wider process window where pads are fine and loop height must be low

**什么时候不用**

- Gold wire is expensive (gold-price swings pass straight through)
- Copper wire oxidizes easily (inert-gas protection needed)
- Pad pitch is too small to fit a wire — switch to flip-chip or copper-pillar bump interconnect

### 容易混淆

- vs **Cu foil**：copper foil "conducts over a large area as a planar current collector", bonding wire "connects point to point as fine wire" — interconnect as a plane versus as a line.
- vs **Silver nanowire**：silver nanowire is "a transparent conductive film material", bonding gold wire is "chip interconnect" — different physical forms of a precious metal.
- vs **Copper pillar bump**：a copper pillar is an area-array bump placed once for the whole die by flip chip, bonding wire is laid wire by wire, point to point — "area interconnect" versus "line interconnect", the former for high density, the latter for low cost and flexible routing.

### 选择题

What drives bonding wire from gold to copper?
- A. Copper melts higher and suits high power better
- B. Copper is softer and bonds more easily
- C. Copper conducts 20%+ better and costs far less than gold — the core of cost reduction; high hardness plus easy oxidation are the process challenges
- D. Gold wire migrates and fails at high temperature

答案: C

解析: copper conducts 20%+ better than gold and is abundant and easy to get — cost reduction is the core driver; copper's high hardness (needing higher bond force) and easy oxidation (needing a Pd coating or inert-gas protection) are the process challenges.

### 接下来学什么

- [[cu-foil]] —— copper foil comparison
- [[silver-nanowire]] —— the silver line extended

### 来源

- Industry consensus (as of 2026-10)
