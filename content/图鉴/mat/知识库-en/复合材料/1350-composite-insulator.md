## 1350. Composite Insulator

- id: `composite-insulator`
- 主题: `t5`
- 分类: `c20`

### 是什么
A composite insulator is a composite structure of epoxy glass fiber pultruded core rod plus silicone rubber sheds — the inner rod carries mechanical load and the outer shed handles electrical insulation, each material doing its own job. It replaces porcelain and glass insulators: also hung on transmission towers, taking conductor tension and providing creepage distance, it is the contemporary protagonist of transmission line light-weighting — weight is a fraction of porcelain's, and transport and maintenance in mountain and heavy-pollution lines are much lighter. Structurally it splits into three parts — metal fittings crimped on both ends of the core rod, the rod with silicone sheds pressed or threaded on outside, and the end seal which is the key interface of life. Common forms by use split into suspension strings, tension strings and substation posts, delivered as complete strings or units.

### 别名
Synthetic insulator, silicone rubber insulator, core-rod shed insulator

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Composite insulator schematic: the central epoxy glass fiber core rod carries the tension while a string of silicone rubber sheds blocks the electric path, water beads instead of a film on the surface suppress pollution flashover, and a rod attacked by moisture and acid is the operation focus"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Composite insulator: rod inside, shed outside</text><rect x="60" y="40" width="12" height="130" fill="var(--brand)"/><ellipse cx="66" cy="52" rx="44" ry="9" fill="var(--surface)" stroke="var(--border)"/><ellipse cx="66" cy="76" rx="44" ry="9" fill="var(--surface)" stroke="var(--border)"/><ellipse cx="66" cy="100" rx="44" ry="9" fill="var(--surface)" stroke="var(--border)"/><ellipse cx="66" cy="124" rx="44" ry="9" fill="var(--surface)" stroke="var(--border)"/><ellipse cx="66" cy="148" rx="44" ry="9" fill="var(--surface)" stroke="var(--border)"/><circle cx="102" cy="50" r="2.5" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="30" cy="74" r="2.5" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="104" cy="98" r="2.5" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="102" cy="146" r="2.5" fill="var(--bg-soft)" stroke="var(--border)"/><text x="66" y="182" text-anchor="middle" font-size="12" fill="var(--text-2)">Rod: bears tension</text><text x="140" y="60" font-size="12" fill="var(--text-3)">Silicone shed: cuts power</text><text x="140" y="86" font-size="12" fill="var(--text-2)">Water beads, no film — less flashover</text><text x="140" y="112" font-size="12" fill="var(--orange)">Rod moist, acid, brittle — key</text><text x="140" y="138" font-size="12" fill="var(--text-3)">Stronger, easier to haul</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Mechanics to rod, electrics to shed</text></svg>
```

### 一句话
A pultruded epoxy glass fiber rod carries all mechanical tension, and the silicone rubber shed, by its hydrophobicity and hydrophobic migration, keeps water in beads not a film — flashover voltage under polluted rain and fog far exceeds porcelain, and that is what heavy-pollution area changeovers are for.

### 演示注解
Figure note: the thin brand-colored bar in the middle is the core rod, the string of ellipses are the sheds, and the small round beads at the shed edge are water beads — division of work and anti-flashover are both in the picture.

### 正文分点
#### Division of work: rod bears load, shed blocks power
The pultruded epoxy glass fiber rod has fiber aligned along the axis and very high tensile strength, with specific strength far beyond porcelain and tempered glass (tens of times porcelain's) — all mechanical load goes to the rod, and conductor tension and wind load travel down this rod to the tower. The shed is pressed from high-temperature vulcanized silicone rubber and handles creepage extension and cutting off the conductive path made of rain and pollution — mechanics and electrics are given to two materials, which is exactly the composite idea. The division also brings interface problems: the crimp of rod and metal fittings must not slip or damage fiber, and the rod-shed interface must bond tight and be watertight, or moisture seeps in along the interface and both mechanics and electrics fail together.

#### Silicone hydrophobicity is the key to anti-flashover
Porcelain and glass surfaces are hydrophilic, and pollution wetted by moisture forms a continuous water film, so leakage current climbs along the surface and finally develops into flashover; a silicone rubber surface has low surface energy, water shrinks into isolated beads and does not form a film, so leakage current is cut between bead and bead. More critical is hydrophobic migration: low-molecular siloxane in the silicone rubber migrates to the surface of the attached pollution layer and makes the dirt itself hydrophobic — this keeps the composite insulator at a high flashover voltage even in heavy pollution. Coastal salt spray, industrial dust and fly ash heavy-pollution areas switch to composite insulators in quantity for exactly this trait; it turns holding by creepage distance into actively keeping a water-repellent surface state.

#### Aging and brittle fracture are the management focus
The weak point of a composite insulator is that it ages. The shed will powder, crack and lose hydrophobicity under strong UV, electric erosion and pollution together, so hydrophobicity grade and appearance need periodic detection; the core rod's risk is more hidden — once the end seal fails, moisture seeps in, the glass fiber-resin interface is hydrolyzed and acid attacked, and the rod brittle-fractures at a load far below rated tension, with a flat break and no warning. So design holds three things: end seal structure, grading ring to improve field distribution, and acid-resistant rod and arc-resistant shed formulation; operation holds sampling, imaging and hydrophobicity detection. Reliability does not depend on initial performance but on seal and aging management.

#### Selection and acceptance
Choosing a composite insulator starts with three parameters: mechanical load, creepage distance and structural height. Mechanical load is computed from conductor tension and wind load, with rated load kept a safety margin; creepage distance is chosen by site pollution level, and heavy pollution takes a longer string or large-diameter, alternating large and small sheds; structural height is limited by tower window and span, so one does not simply lengthen for creepage. Shed types split into plain, large-small and bird-protection sheds, where rainy and foggy areas care about drainage and self-cleaning, and dusty areas care about shed spacing. Acceptance covers factory tension and electrical tests and hydrophobicity sampling; site installation minds grading ring direction, crimp quality and end seal — those details decide actual life more than the grade does.

### 使用场景
**什么时候用**

- Transmission line suspension and tension strings — especially heavy-pollution areas and mountain sections with transport difficulty
- Substation posts (hollow cores) — weight-sensitive compact upgrades
- Capacity expansion of existing lines — same creepage distance with shorter string and less weight, no big tower window change

**什么时候不用**

- Ultra-high mechanical reliability key nodes with full maintenance — porcelain still has a foothold
- Large bending moment heavy-duty posts — porcelain large parts are more mature
- Rigid posts needing large bending moment — the composite rod bends in a limited way, the structure needs separate support

### 容易混淆
- vs **electrical-porcelain**：Two generations of insulators in duel — porcelain is heavy, does not age, easily polluted and flashes over; composite is light, resists pollution flashover, and has aging loss; pollution level and maintenance capability decide the choice.
- vs **frp-pipe**：Both are glass fiber composites — FRP pipe bears internal pressure (winding process), the composite insulator rod bears axial tension (pultrusion process); process direction and use are completely different.
- vs **glass-insulator**：Glass insulators self-explode and can be found on the line, and age well, but are heavy and hydrophilic and easily polluted and flash over; composite insulators are light and strong against pollution flashover, yet carry hidden shed aging and rod brittle fracture; self-exploding visible versus brittle-fracture hidden is the difference in operation terms.

### 选择题
Coastal heavy-pollution transmission lines switch to composite insulators in quantity; the most direct driver is?
- A. Lighter weight saves tower material
- B. The core rod is prettier
- C. Lower price
- D. The silicone rubber shed's hydrophobicity and hydrophobic migration — flashover voltage is high in polluted wet conditions, and the pollution flashover trip rate drops markedly; this is the reliability index the grid hurts most from

答案: D

解析: Pollution flashover is a typical accident source of large-area grid outage — porcelain insulators form a conductive water film on the polluted wet surface; the low silicone surface keeps water in beads not a film, and hydrophobicity migrates to the pollution layer — this trait brings a large drop in flashover rate.

### 接下来学什么
- [[electrical-porcelain]] —— the contrast of porcelain insulators
- [[vmq]] —— the silicone rubber body of the shed

### 来源
- GB/T 19519 and other composite insulator standard systems (general)
