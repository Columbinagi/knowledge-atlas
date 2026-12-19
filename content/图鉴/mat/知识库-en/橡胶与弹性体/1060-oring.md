## 1060. O-ring

- id: `oring`
- 主题: `t3`
- 分类: `c13`

### 是什么
An O-ring is an annular seal with a circular cross-section, installed in a machined rectangular groove; it relies on the compression at assembly to generate contact pressure and block the gap between two mating surfaces — "one ring seals two faces". It is the most basic and most standardized class of seal: inner diameter and cord diameter are supplied in size series, and selection mainly matches groove dimensions, medium and temperature rather than designing from scratch. The simple structure brings two benefits: few parts, low cost and almost no maintenance; the drawback is high sensitivity to groove machining quality and assembly accuracy — if groove dimensions, surface roughness or chamfer is off, even the best compound cannot seal. By service condition it divides into static sealing and dynamic sealing: static sealing relies on the compression itself, while dynamic sealing must also consider friction, wear and extrusion. Materials are chosen by medium; NBR, EPDM, FKM and silicone each have a comfort zone.

### 别名
O-ring, O-shaped sealing ring, O-ring

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="O-ring: circular cross-section squeeze seal"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">O-ring: king of basic seals</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Compression self-seals</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Static and reciprocating sealing</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Too tight: heat; too loose: leak</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">O-ring: circular cross-section squeeze seal</text></svg>
```



### 一句话
One ring seals two faces — compression deformation props up the "king of basic parts" of sealing.

### 演示注解
Figure note: compression deformation self-seals.

### 正文分点
#### The engineering of compression ratio
The compression ratio is the first number in O-ring design: it equals free cord diameter minus groove depth, divided by free cord diameter, and represents how much the rubber is flattened after installation. The common range is 8%–25%: static sealing may take the higher side, because there is no relative motion and a larger compression gives steadier contact pressure and better resistance to pressure fluctuation; dynamic sealing takes a lower step, because too much compression raises friction, heat and wear, and in reciprocating motion the ring is easily extruded into the gap. The compression ratio must be calculated together with compound hardness and medium swelling — rubber swells in oil, so the ratio at installation differs from the actual value after some service. Too tight and too loose both leak, only in different ways: too tight ends in wear failure, too loose in insufficient contact pressure.

#### The self-sealing effect
The cleverness of an O-ring is that it borrows force: the medium pressure acts on one side of the ring and presses it more tightly against the groove wall and mating face on the low-pressure side, so the higher the pressure, the larger the contact pressure and the more reliable the seal — this is the self-sealing effect. Borrowing force has its limits: when pressure rises far enough, the soft rubber is squeezed into the mating gap and suffers "extrusion" damage; then a backup ring must be added on the low-pressure side, or the gap reduced and compound hardness raised. Installation geometry is equally critical: the inner diameter must be slightly smaller than the groove bottom diameter so the ring is held by stretch; the groove fill ratio must not be too large, or the rubber has no room to expand and will jam when heated or swollen; edges must be rounded and grease applied at assembly to avoid scratches and twisting. Most early leaks in the field come not from the wrong compound but from a wrong groove or wrong assembly.

#### Materials chosen by medium
Choosing the rubber type is essentially a combined question of "medium plus temperature". NBR (nitrile rubber) is the general grade for mineral oil and fuel, most common in hydraulics, pneumatics and oil seals, but it does not resist ketone or ester solvents and has only fair weather resistance; EPDM (ethylene propylene diene monomer) resists water, steam, alcohols and brake fluid, common in automotive cooling and braking systems, but swells in mineral oil; FKM (fluoro rubber) resists high temperature and most chemicals and is expensive, the premium choice for engines and chemical pumps; silicone has a wide temperature range and good weather resistance but low strength and poor oil resistance, mostly used in static, food and pharmaceutical applications. The same medium behaves differently at different temperatures, so selection must combine medium, concentration and temperature. Color can only identify the rubber type; the same color from different makers may be different compounds, so the grade and test report are what count.

#### Size series and selection
An O-ring is a standard part; selection starts not from drawing but from picking in the size series: inner diameters and cord diameters have a full set of common steps, and the matching groove dimensions are given in mechanical design handbooks — look up groove width and depth by inner diameter. Selection usually follows four steps: first fix the medium and service temperature to narrow the rubber type; then check pressure and mating gap to decide whether a backup ring or higher hardness is needed; then choose inner diameter and cord diameter by installation space and check compression ratio and fill ratio; finally confirm groove surface roughness, chamfer and assembly method. Custom cross-sections (special-shaped rings, rectangular rings) are considered only when standard parts cannot solve the problem, and both cost and lead time go up. Remember one point: the O-ring itself is cheap; what really decides sealing success is the groove — it is a "system part", not "a rubber ring".

### 使用场景
**什么时候用**

- Static sealing in hydraulics and pneumatics
- Rod sealing in reciprocating motion
- Vacuum and chemical flange sealing
- Static sealing of hydraulic valve blocks, cylinder end caps and pipe joints (medium-high pressure, small assembly space)
- Face sealing of flanges, pump covers and filter housings (frequent assembly, cost sensitive)
- Static sealing of food and pharmaceutical equipment (compound such as silicone chosen by medium; must be cleanable)

**什么时候不用**

- High-speed rotating shafts — a lip oil seal fits better
- Large gap, high pressure and no backup ring — the soft ring would be extruded and cut
- Ketone or ester strong solvents, or beyond the compound's temperature ceiling — change the compound or the structure

### 容易混淆
- vs **oil-seal**：an oil seal is a rotary-shaft lip seal (with a skeleton and a single lip); an O-ring is a cross-section compression seal (symmetric on both faces) — "rotating shaft" versus "static and reciprocating".
- vs **waterstop**：a waterstop is a large-section building expansion-joint strip (wide); an O-ring is a small-diameter mechanical seal (millimeter scale) — "building joint" versus "machine shaft".
- vs **flat-gasket**：a flat gasket relies on the whole annular face being pressed and on bolt preload, so the flange face must be large; an O-ring relies on line contact self-sealing in a groove, is small and seals tighter as pressure rises — "face seal" versus "line seal".

### 选择题
What is the sealing principle of an O-ring?
- A. An O-ring seals by glue
- B. An O-ring generates contact pressure by compression deformation — the higher the pressure, the tighter the seal
- C. An O-ring can only seal statically
- D. An O-ring is a metal part

答案: B

解析: Installed in the groove it is compressed 8%–25% — elastic deformation of the rubber generates contact pressure; the higher the pressure, the tighter the seal (self-sealing effect), and the medium pressure pushes the ring toward the low-pressure side for an even tighter seal.

### 接下来学什么
- [[oil-seal]] —— skeleton oil seal comparison
- [[waterstop]] —— rubber waterstop comparison

### 来源
- General industry convention (as of 2026-11)
