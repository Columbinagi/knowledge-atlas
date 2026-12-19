## 1303. Radome Composite

- id: `radome-composite`
- 主题: `t5`
- 分类: `c20`

### 是什么
A radome composite is an antenna protection shell designed by dielectric matching — a transparent window for electromagnetic waves that lets the signal pass almost loss-free while shielding the antenna from weather and aerodynamic load. In the composite family it belongs to the "function-first" branch: fiberglass first brings strength and cost to level, while the radome body locks the dielectric constant and loss tangent first and then adds strength without sacrificing wave transparency. Transmission and load-bearing are a pair of opposites — a thicker wall is stronger and worse for transmission, so engineering separates them with a sandwich: thin skins take the load, and a low-dielectric core props the thickness out. The usual form is a sandwich body of glass fiber skins with honeycomb or foam core, and by service it divides into ground radomes, airborne radomes and shipborne radomes.

### 别名
Radome, radome composite, wave-transparent structural part

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Wave-transparent composite, general relations"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Radome: a transparent window for electromagnetic waves</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Low dielectric, low loss — signal passes almost intact</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Wall at half wavelength — reflections cancel</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Sandwich of skins and a low-dielectric core</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Rain erosion / humid heat / lightning</text></svg>
```


### 一句话
A dielectric-matched transparent window for electromagnetic waves, balancing antenna protection and signal transmission

### 演示注解
Figure note: low dielectric and low loss — the signal passes almost without loss.

### 正文分点
#### The dielectric account of transmission
Electromagnetic waves must cross the radome body with little reflection and little loss — glass fiber and resin combine into a low and uniform dielectric constant with a very small loss tangent; the wall thickness is designed as an integral multiple of the half wavelength inside the medium for phase matching, and "one percent off in thickness and reflection rises" is the core constraint on manufacturing tolerance.

Reflection happens at the two interfaces of the wall. When the thickness is an integral multiple of the half wavelength in the medium, the waves reflected at the two faces are opposite in phase and cancel, and total reflection tends to zero — this is where the half-wave wall comes from, and why it must be uniform: a locally thicker spot no longer cancels and becomes side lobes and standing waves. Loss depends on the material itself: polar groups in the resin and impurity ions in the fiber absorb part of the energy and turn it into heat, so low loss comes from low-dielectric resin and controlled moisture content.

#### Sandwich transmission structure
A solid wall is too heavy for large apertures — hence the sandwich of glass fiber skins with a low-dielectric core (honeycomb / foam): strength and dielectric properties both. The core must be dielectrically transparent — aluminum honeycomb reflects electromagnetic waves and cannot be used in the transmission band, while aramid paper honeycomb and low-dielectric foam are the options.

The load split is the same as any sandwich: skins carry in-plane tension, compression and bending, and the core props the two skins apart to provide thickness and shear resistance. The difference is that the core dielectric constant should approach air, and moisture pickup must be low — a wet core degrades both dielectric performance and weight. Honeycomb core has a lower dielectric constant than foam of the same density and is common in large apertures; foam core resists dents well and molds easily, and is used in small apertures or bodies of complex curvature.

#### Three items of environmental protection
The radome surface must take high-speed rain erosion, humid-heat aging and lightning — a rain-erosion coating, a humid-heat-resistant resin system and lightning diverter strips (placed in the beam shadow) as a set of three; the dual assessment of "dielectric performance and environmental life" is the norm for radome acceptance.

Rain erosion is the most real threat to airborne radomes: high-speed drops strike repeatedly, pitting starts where the coating is missing and spreads into erosion craters, and transmission and appearance fall together, so the coating is made an elastomer that can absorb impact energy. Humid-heat aging looks at resin moisture uptake and the fiber interface — after absorption the dielectric constant rises and interlaminar strength falls, which is especially visible on radomes serving the southern coast. Lightning is handled by diverter strips that lead the current to the outer surface and discharge it there; their position must avoid the main beam, and the grounding path is designed together with the radome structure.

#### Aperture and band set the scheme
The same sandwich idea lands on completely different parameters for different radomes. A large ground radome is dominated by wind load and self-weight, large in size and small in batch, so the wall can be thicker and cost is more sensitive, and a glass fiber system suffices; an airborne radome must also satisfy aerodynamic shape, weight, rain erosion and lightning, with thinner skins, lighter core and more verification items.

The band decides the absolute wall thickness: the higher the frequency and the shorter the wavelength, the thinner the half-wave wall, and thickness tolerance, coating thickness and moisture content all become electrical variables. A low-frequency radome has room for thickness margin, while high-frequency and millimeter-wave radomes must treat tolerance and uniformity as the first constraint, and seams and fastener positions must also avoid the main beam. The selection order is therefore: fix the band and aperture first, then the wall thickness and core, and only then discuss resin and fiber system.

### 使用场景
**什么时候用**

- Weather / air traffic control / communication radomes — protection of large ground antennas
- Airborne and shipborne radomes — aerodynamic shape and wave transmission together
- High-frequency and millimeter-wave radome bodies — thickness tolerance and moisture content are the lifeline of electrical performance, needing dedicated design and testing

**什么时候不用**

- Scenarios needing stealth structures — transmission and absorption are two different design logics
- Requirements for strong electromagnetic shielding — the very goal of a radome is not to shield
- Enclosures with no transmission spec, only protection — ordinary fiberglass is cheaper and simpler

### 容易混淆
- vs **gfrp**：fiberglass is a general structural part — strength and cost first, with no gate on dielectric parameters; a radome composite puts dielectric first (low and uniform constant, very small loss) — "solid" and "transparent" carry different design weights.
- vs **quartz-fiber**：the quartz fiber system serves the ultra-low-loss window of missile grade (expensive and high-temperature stable); civil radomes and communication radomes use the glass fiber system — transmission splits into "extreme performance" and "engineering value" grades.
- vs **metal radome**：both are antenna protection shells — metal is good in strength and weather resistance, but electromagnetic waves cannot pass, so it can only be a skeletal radome or used on non-transmitting parts; the whole value of a radome composite is letting the wave through.

### 选择题
Why is the wall thickness of a radome designed as an integral multiple of the half wavelength?
- A. The half wavelength saves material
- B. Reflections from the front and back interfaces are opposite in phase and cancel — the half-wave wall does phase matching, so total reflection tends to zero; thickness tolerance is the manufacturing lifeline
- C. For good-looking symmetry
- D. The half wavelength is the strongest

答案: B

解析: Electromagnetic waves reflect at both interfaces of the radome body — when the thickness is an integral multiple of the half wavelength in the medium, the reflections from the front and back interfaces are opposite in phase and cancel (phase matching), and total reflection tends to zero; with one percent off in thickness the reflection rises clearly, so "thickness tolerance" is the manufacturing lifeline of a radome.

### 接下来学什么
- [[gfrp]] —— the general structural comparison — GFRP fiberglass
- [[quartz-fiber]] —— the military extreme comparison — quartz fiber

### 来源
- General industry convention (as of 2026-11)
