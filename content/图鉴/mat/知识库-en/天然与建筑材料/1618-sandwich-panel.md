## 1618. Sandwich Panel

- id: `sandwich-panel`
- 主题: `t6`
- 分类: `c31`

### 是什么
Metal-faced sandwich panel is a composite board of double color-coated steel sheets sandwiching EPS / rock wool / PIR core — "insulation + structure + enclosure in one": the standard product for industrial plant wall and roof panels. The two steel sheets (0.4–0.8 mm) and the core are continuously laminated in the factory with adhesive, the panel edges are formed into tongue-and-groove or overlap joints, and the panel is fixed directly onto purlins on site, so one panel completes enclosure, insulation and part of the load bearing at once and the two steps of "profiled sheet plus separate insulation layer" are gone. Panels are joined by groove interlocking, self-tapping screws and sealing adhesive; the joint detail decides whether it truly stays leak-free and condensation-free. Performance is dominated by the core: EPS is cheap and insulating but combustible; rock wool is non-combustible and high-temperature resistant but heavy and water-sensitive; PIR is flame-retardant and insulating and chars under fire. Common forms include wall flat panel, roof corrugated panel and cold-store panel; thickness is chosen by thermal calculation and panel length is limited by transport and hoisting.

### 别名
Color Steel Sandwich Panel, EPS Sandwich Panel, Rock Wool Sandwich Panel

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Metal-faced sandwich panel schematic: double color steel sheets with EPS rock wool PIR core, insulation structure enclosure in one"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Metal-faced sandwich: insulation + structure</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Double steel + EPS/rock wool/PIR core</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Factory prefab: insulation and enclosure in one step</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard enclosure for plants and cold stores</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">GB/T 23932 system (generic)</text></svg>
```

### 一句话
The standard product for industrial plant wall and roof panels.

### 演示注解
Figure note: double color steel sheets with EPS / rock wool / PIR core.

### 正文分点
#### Sandwich Structure and Core Selection
Double color-coated steel sheets (0.4–0.8 mm) sandwich the core — rock wool (fire A grade), EPS (cheap B2), PIR (high insulation B1) chosen by building grade. This is the typical sandwich load bearing: the two steel sheets take tension, compression and in-plane load, the core props the two sheets apart and transfers shear, the section is spread open, and only then has thin steel sheet appreciable bending stiffness. So panel thickness, core density and bond strength must match — too thin a face locally dents, too soft a core shears and slips, a failed adhesive layer delaminates the whole panel. Core selection starts with building grade and fire requirements, then insulation and cost: plants and cold stores with fire acceptance thresholds use rock wool, ordinary low-rise plants and temporary buildings may use EPS, thin panels with high insulation use PIR. A board with uneven section and whitening adhesive cannot hold load however thick it is.

#### EPS / Rock Wool / PIR: Three Fire Grades
Rock wool "non-combustible plus high-temperature resistant" — the entry threshold for fire acceptance and cold-store low-temperature scenes. The difference between the three cores is essentially combustion behaviour: EPS melts, drips and releases much smoke and heat under fire and is a combustible material; rock wool is inorganic fiber spun from molten basalt, itself non-combustible and high-temperature resistant, provides no fuel in a fire, at the cost of high density and falling insulation after water absorption; PIR is a modified polyurethane whose isocyanurate ring chars the surface under fire and slows flame spread, a flame-retardant grade. Note that core grade is not panel grade: panel seams, edge trims and door/window openings also affect the fire behaviour of the system, and acceptance looks at the whole practice. Rock wool's weight and water absorption are its two soft spots — transport and storage need rain protection.

#### Cold Store and Plant Applications
Plant large span (purlin spacing 1.5–3 m) — the sandwich panel's own stiffness saves the separate insulation layer. Roof panels between purlins carry dead load, wind, snow and maintenance load, and the sandwich panel transfers load to the purlins through its whole section, so purlin spacing, panel thickness and core density are a set of parameters fixed together: widen the spacing and you thicken the panel or tighten the purlins. Wall panels take more wind pressure and impact, and their integrity comes from panel-to-purlin and panel-to-panel connections. Cold store is another logic: the focus is not load bearing but heat break and moisture proof; seams must be continuously sealed, through-wall pipes and hangers need heat-break details, and the floor-to-wall junction is where cold bridges and condensation form most easily. Plant and cold store differ in panel types and joint details — one experience cannot be applied to the other.

#### Moisture Proof and Cold Bridges
The enemy of an insulation layer is often not temperature but water. In the enclosure of cold stores and high-humidity plants there is a water vapour partial pressure difference between inside and outside; once vapour enters the core, thermal conductivity rises, insulation fails, and repeated freeze-thaw separates core from face. The practice is to put a continuous vapour barrier on the warm side of the insulation layer, keeping vapour out before it enters the core; seams, edge trims and through-wall parts are the break points where the barrier leaks most easily, so sealant and additional membrane must be applied there. Cold bridges appear at studs, fixings and door/window frame-to-panel junctions — metal conducts heat fast, so the indoor side condenses, frosts and drips for long. Heat-break pads, heat-break brackets and a sensible construction layering work better than simply thickening the core; one more continuous vapour barrier often does more than thickening the core.

### 使用场景
**什么时候用**

- Industrial plant walls and roofs
- Cold store insulation enclosure
- Temporary buildings and movable board houses
- Plant and warehouse enclosure with fire acceptance requirements (rock wool core)
- Rapid enclosure of cleanrooms and logistics warehouses (factory prefabricated, site assembled)
- Cold store roofs and partition walls (with rock wool or PIR core)

**什么时候不用**

- Residential exterior walls (fire and appearance)
- Highly corrosive environments — steel sheet life
- Spaces with high sound insulation and airtightness demands — thin steel sheet and seams are the weak points, and separate sound and air sealing construction is needed
- Walls needing masonry texture or secondary finishing — steel sheet surface cannot take plaster or tile

### 容易混淆
- vs **XPS**：XPS "separate insulation layer needs an outer facing panel", sandwich panel "insulation and facing prefabricated in one" — different degrees of factory integration.
- vs **Phenolic Duct**：phenolic duct "air duct specific small section", sandwich panel "large wall/roof facing" — different size and use.
- vs **Color Steel Tile**：color steel tile "single profiled steel sheet, enclosure without insulation", sandwich panel "double steel sheets with core, enclosure and insulation in one" — the former is cheap and light, fit for rain shelters and hoarding that need no insulation, the latter is the complete enclosure for plants and cold stores; their panel types, fixings and edge details are not interchangeable and cannot be mixed.

### 选择题
For a cold store, why use rock wool sandwich panel rather than EPS sandwich panel — the double reason of fire and insulation?
- A. Rock wool is cheaper
- B. Rock wool "non-combustible A grade (mandatory fire code) + temperature resistant 600°C (cold bridge zone does not fail)"; EPS "combustible B2 + brittle at low temperature" — a veto in cold store fire acceptance
- C. Rock wool is lighter
- D. EPS is not insulating

答案: B

解析: Cold store fire acceptance makes "non-combustible" a mandatory requirement for insulation material — the combustibility of EPS has been proven repeatedly in cold store fire cases; the A grade non-combustibility of rock wool is the entry threshold.

### 接下来学什么
- [[xps]] —— the XPS contrast
- [[pir]] —— the PIR contrast
- [[eps-ornament]] —— EPS components

### 来源
- GB/T 23932 Metal-faced Sandwich Panel System (generic)
