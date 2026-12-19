## 1354. FRP Pipe

- id: `frp-pipe`
- 主题: `t5`
- 分类: `c20`

### 是什么
FRP pipe is a glass fiber wound or centrifugally cast glass-reinforced pipe, typically built as a resin-rich liner plus a wound structural layer: the liner is a resin-rich corrosion barrier against the medium, and the outer layer winds glass fiber to carry internal pressure and external load. It replaces steel, cast iron and concrete pipe, pitching large diameter, corrosion resistance and a smooth bore — chemical process piping, seawater lines, sewage trunk mains, desalination and power plant circulating water systems are its main battlefield. Diameters can be large while weight is a fraction of steel pipe of the same bore, so transport, lifting and site connection are all easier; the smooth bore resists scaling, and pump power over long service is lower. Common forms split by process into fixed-length filament-wound pipe, centrifugally cast pipe and sand-core pipe, with socket-and-spigot adhesive joints, flanges and butt-wrap joints; supply comes in ordered sets by bore, pressure class and stiffness class.

### 别名
Glass-reinforced plastic pipe, wound FRP pipe, GRP pipe

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="FRP pipe schematic: the pipe wall section shows a resin-rich liner that seals against the medium and an outer glass-fiber wound structural layer that carries load; internal pressure gives hoop stress twice the axial, matched by a ±55° winding angle, and the smooth bore resists scaling and saves pump power"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">FRP pipe: liner + winding</text><circle cx="120" cy="95" r="62" fill="var(--surface)" stroke="var(--border)"/><circle cx="120" cy="95" r="44" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="150" y1="52" x2="166" y2="66" stroke="var(--brand)" stroke-width="1.5"/><line x1="166" y1="124" x2="150" y2="138" stroke="var(--brand)" stroke-width="1.5"/><line x1="90" y1="52" x2="74" y2="66" stroke="var(--brand)" stroke-width="1.5"/><line x1="74" y1="124" x2="90" y2="138" stroke="var(--brand)" stroke-width="1.5"/><line x1="164" y1="80" x2="178" y2="96" stroke="var(--brand)" stroke-width="1.5"/><line x1="76" y1="96" x2="62" y2="80" stroke="var(--brand)" stroke-width="1.5"/><line x1="120" y1="82" x2="120" y2="64" stroke="var(--orange)" stroke-width="1.5"/><path d="M120 60 l-4 8 h8 z" fill="var(--orange)"/><line x1="120" y1="108" x2="120" y2="126" stroke="var(--orange)" stroke-width="1.5"/><path d="M120 130 l-4 -8 h8 z" fill="var(--orange)"/><line x1="108" y1="95" x2="90" y2="95" stroke="var(--orange)" stroke-width="1.5"/><path d="M86 95 l8 -4 v8 z" fill="var(--orange)"/><line x1="132" y1="95" x2="150" y2="95" stroke="var(--orange)" stroke-width="1.5"/><path d="M154 95 l-8 -4 v8 z" fill="var(--orange)"/><text x="120" y="99" text-anchor="middle" font-size="12" fill="var(--text-3)">Inside</text><text x="210" y="66" font-size="12" fill="var(--text-2)">Structure layer: wound glass</text><text x="210" y="88" font-size="12" fill="var(--text-3)">Liner: resin-rich, sealed</text><text x="210" y="110" font-size="12" fill="var(--text-2)">Hoop stress = 2× axial</text><text x="210" y="130" font-size="12" fill="var(--brand)">→ ±55° winding on stress</text><text x="210" y="152" font-size="12" fill="var(--text-3)">Smooth bore: less scale</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Media picks resin, pressure picks angle</text></svg>
```

### 一句话
The resin-rich liner seals against medium and corrosion, the wound glass layer carries internal pressure — hoop stress under internal pressure is twice the axial, and a ±55° winding angle puts the fiber right on the principal stress; a smooth bore that does not scale is the free hydraulic dividend.

### 演示注解
Figure note: the four orange arrows inside the ring are internal pressure, and the brand-colored diagonal hatching is ±55° wound fiber; the five lines at right read through the division of labor and the selection logic.

### 正文分点
#### The "liner + winding" composite split of labor
The pipe wall is layered: the liner is resin-rich, its corrosion-resistant resin (vinyl ester or epoxy) touching the medium directly and sealing against permeation and corrosion; the structural layer winds glass fiber at a designed angle to carry the hoop and axial stress from internal pressure, plus the external pressure and soil load when buried; the outer surface adds a protective layer against aging or mechanical damage. The logic is "medium picks the resin, pressure picks the winding angle": acidity, temperature and solvent decide which resin, while internal pressure and bore decide wall thickness and layup angle. The two layers must bond firmly, otherwise the liner bulges, the medium seeps into the structural layer, and strength and corrosion resistance fail together. Half the homework of pipe selection is the resin system, the other half the winding design.

#### Hydraulic dividend of the smooth bore
The bore roughness of FRP pipe is far below steel and concrete pipe, so at the same flow the friction loss is lower and pump power smaller; the resin surface also resists scaling and fouling growth, so the flow decay over long service is smaller than in metal or concrete pipe. For long-distance water transfer and desalination, where electricity is a high share of cost, the hydraulic dividend is real operating cost; for sewage trunk mains the smooth bore also lowers siltation and the frequency of cleaning. The roughness coefficient in design must come from the manufacturer's test or the industry basis, not copied from steel pipe values, otherwise the pump is oversized and wastes power or undersized and cannot deliver. This is one reason FRP pipe is favored in energy-saving retrofit projects.

#### Buried duty and the stiffness problem
A large-diameter buried FRP pipe is a flexible pipe and carries load by pipe-soil interaction: the pipe passes external pressure into the side backfill soil, and the soil's lateral support pushes back on the wall, so the stiffness class (SN) and backfill quality together decide deformation. That means construction quality is literally structural performance — backfill grading, layer thickness, compaction, bedding under the pipe and haunch filling; any corner cut flattens or cracks the pipe early. "Material three parts, construction seven parts" is literal here. Design must pick the stiffness class from burial depth, surface load and soil parameters, and also check deformation; where groundwater is high, uplift and seepage must be considered together, not just internal pressure for pipe selection.

#### Joints and site installation
The joint is the second gate of site quality. The socket-and-spigot adhesive joint relies on adhesive on the mating surfaces curing: clean and dry surfaces, even clearance, sufficient cure time. Flange joints allow dismantling and inspection, but bolts must be pre-tightened symmetrically in stages to avoid local crushing. Large diameters on site often use butt-wrap: the two ends are butted and built up layer by layer with resin and chopped strand mat, and quality depends on ambient temperature and humidity and on operator skill. Joint stiffness and corrosion resistance are usually below the pipe body, making joints the hot spot for leakage and failure, so layout should minimize joints and avoid heavy loads and bends, with thrust blocks or anchors at bends and tees. Joint inspection and hydrostatic test must be done before backfill; finding a problem after concealment is expensive.

### 使用场景
**什么时候用**

- Chemical process piping, seawater lines, sewage trunk mains — corrosion resistance + large bore + smooth bore
- Desalination and power plant circulating water systems
- Strongly corrosive media such as desulfurization and acid wash — resin system chosen per medium, where metal pipe life is short

**什么时候不用**

- High-temperature high-pressure steam — use metal pipe
- Pipe runs right after pumps with frequent vibration — joints and supports need special design
- Severe temperature cycling or steam purge duty — resin temperature resistance is limited and thermal shock cracks it easily

### 容易混淆
- vs **hdpe**：Two tiers of plastic pipe — HDPE fuses easily (small-to-medium water supply), while FRP winding reaches large bore with higher pressure and stiffness and higher temperature resistance; bore and duty draw the line.
- vs **composite-insulator**：Both are fiber composites but the load direction is opposite — the insulator core rod carries axial tension (pultrusion), the pipe carries hoop compression (winding ±55°); fiber direction design is "lay material along the load".
- vs **pvc-pipe**：Both are corrosion-resistant plastic pipe — PVC-U is cheap and stiff, mainly small-to-medium bore, with limited pressure and temperature; FRP carries pressure by winding and reaches larger bore and higher pressure class; bore and pressure draw the line.

### 选择题
FRP pipe winding angle is often designed near ±55° because it approaches the optimal angle for which load case?
- A. Pure axial tension
- B. Internal-pressure pipe — the hoop stress from internal pressure is twice the axial, and ±55° winding puts the fiber direction right on the principal stress; pure axial tension should use near 0° (longitudinal) winding
- C. Torsion
- D. Bending

答案: B

解析: Under internal pressure the wound shell has hoop stress = 2× axial stress — the ±55° fiber lay direction matches the principal stress direction and uses material most efficiently; this is the classic conclusion of netting analysis and the demonstration case of "design fiber direction by load" in winding.

### 接下来学什么
- [[hdpe]] —— the contrast of small-to-medium plastic pipe
- [[gfrp]] —— the boundary of the glass-reinforced material itself

### 来源
- GB/T 21238 and other glass fiber reinforced plastic sand-core pipe standard systems (general)
