## 1008. Rubber Roller

- id: `rubber-roller`
- 主题: `t3`
- 分类: `c16`

### 是什么
A rubber roller is a cylinder of rubber covering a steel core — "the metal core gives stiffness, the rubber layer gives friction and squeeze", the soft-and-hard component of printing press inking rollers and steel-mill feed rollers. Its material logic is a division of labor: the steel core carries bending moment and torque and keeps the roller straight, while the rubber layer provides contact conformity and friction against paper, ink, film or sheet. The value of the rubber layer is not strength but "controlled deformation" — hardness sets how deep it presses and how wide the contact area is, which directly decides whether the ink film is even, whether the paper wrinkles and whether the strip tracks straight. The structure is either a through-shaft core or a hollow core, and covering is either molded or wound; hardness covers a wide range (Shore A20–95), and one machine often uses rollers of different hardness at different stations.

### 别名
Covered roller, printing roller, mill roller

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Rubber roller schematic: steel core plus a vulcanized rubber layer — hardness set by duty (printing NBR medium hard, steel-mill PU high hardness); contact through deformation transfers ink or grips material; grinding and reshaping is routine maintenance at micrometer precision; used in printing, metallurgy, paper and plastics; rubber rollers and steel rollers split into soft-contact and hard-contact camps"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Roller: steel core in a rubber coat</text><circle cx="130" cy="90" r="52" fill="var(--brand)" opacity="0.85"/><circle cx="130" cy="90" r="30" fill="var(--surface)" stroke="var(--border)"/><text x="130" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">Steel core</text><rect x="252" y="40" width="130" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="317" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Hardness by duty</text><text x="317" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Printing: medium hard</text><text x="317" y="96" text-anchor="middle" font-size="12" fill="var(--text-3)">Steel mill PU: hard, wear</text><line x1="230" y1="78" x2="250" y2="78" stroke="var(--border)" stroke-width="1.5"/><rect x="14" y="132" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Inking · impression · paper · mill</text><text x="200" y="176" text-anchor="middle" font-size="12" fill="var(--text-3)">Grinding routine: micron-level</text><text x="200" y="198" text-anchor="middle" font-size="12" fill="var(--text-3)">Soft contact: gentle squeeze</text><text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">HG/T 2444 printing roller standard</text></svg>
```

### 一句话
The steel core gives stiffness, the rubber layer gives "contact with controlled deformation": ink transfer and paper nipping rely on gentle squeezing — the "soft contact" specialist on printing and metallurgical lines.

### 演示注解
Figure note: circular section with the rubber outside and the steel core inside (double-circle structure); the right side explains hardness selection, and the bottom two lines give maintenance and the value proposition.

### 正文分点
#### "Soft Contact" Is Its Reason to Exist
Steel roller against steel roller is hard against hard: as soon as there is a slight parallelism error or diameter deviation between two rigid rollers, the contact crushes on one side and floats on the other. A printing press needs "ink spread evenly, paper without wrinkles", and that rests exactly on the micro-deformation of the rubber roller — the rubber sinks where pressed, the contact area automatically spreads into a nip of controllable width, and the error is absorbed.

Hardness (Shore A20–95) is the knob for "conformity": low hardness gives a wide nip and good conformity but poor load capacity and wear resistance; high hardness carries more load and deforms less, so conformity becomes choosy. Different processes take different hardness — the inking roller should be soft and even, the impression roller medium hard, the feed roller wear-resistant.

#### The "Lathe Logic" of Grinding and Reshaping
After long use the roller surface wears, ages and loses roundness — rubber wears unevenly, and long-term compression adds permanent deformation, so the surface is no longer a true cylinder. The fix is to put it on a lathe and grind: re-round the roller to the specified diameter and runout (micrometer level), then polish. Grinding is "subtractive maintenance" — each grind leaves a smaller diameter and a thinner rubber layer, until the steel core is reached.

"One roller, several grinds" can multiply life — one covering can be ground many times, and only when the layer is too thin for load and heat dissipation is the old rubber stripped and the roller recovered. So roller maintenance cost should be counted as "one covering, several grinds, another covering" rather than as a single purchase price. Depth of cut and cooling must also be controlled: grinding heat scorches and hardens the rubber surface.

#### Compound Selected by the "Three Questions of Duty"
Choosing the compound starts with three questions: what does it contact (ink, water, steel sheet, solvent), what is the temperature, and how much wear resistance is needed. Contact with ink and cleaning solvents points to NBR, oil- and solvent-resistant at moderate cost; paper-machine pressing and long soaking in water point to PU, water- and wear-resistant with high load capacity; steel-mill feed rollers need impact resistance and also mostly use PU; high-temperature sections need silicone or fluoro rubber.

Beyond the three questions there are two hidden conditions: hardness and compound must be set together, since the same compound at different hardness behaves completely differently in load and conformity; and dynamic heat build-up, because a roller running fast and pressed hard generates heat inside the rubber layer, and poor heat dissipation accelerates aging. So "three questions fix the compound" is only the first step; the drawing must also state hardness, surface roughness and service temperature.

#### The Bond Interface Is the Roller's Achilles' Heel
A rubber roller rarely fails because "the rubber is worn out"; more often the rubber has come off the steel core — the bond interface is the weak point. Before covering, the core is grit-blasted, cleaned and degreased, then primed with adhesive to build chemical bonds between rubber and metal; then it is molded or wound and cured so the layer consolidates under pressure.

If oil, moisture or grit remains on the interface, bubbles are sealed in after cure; once the roller turns and is pressed, the bubbles grow into bulges and finally a whole sheet debonds. For repair the old rubber must be turned off completely and the core re-treated; patching onto old rubber is not allowed. Hollow rollers also need attention to the internal cooling water passages: scaling makes the surface temperature uneven and the rubber age at different rates.

### 使用场景
**什么时候用**

- Inking, ink-distributing and impression rollers of printing presses
- Feed rollers on metallurgical pickling lines, press sections of paper machines
- Traction and spreading rollers for film, paper and fabric (low hardness to avoid marks)

**什么时候不用**

- High temperature (>250°C) — silicone roller or steel roller
- Strong solvents — fluoro rubber roller
- Drive rollers that must transmit large torque — the rubber slips and shears and heats up (use a steel roller or a keyed connection)

### 容易混淆
- vs **friction-material**：both are "rubber-based functional parts" — friction material "brakes with high friction", a rubber roller "transfers ink with controlled friction"; "must stop" versus "must run evenly".
- vs **dc01**：soft versus hard contact — cold-rolled steel sheet makes hard-contact structural parts, while the elastic conformity of a rubber roller is a must for "processing soft materials"; the two material positions are entirely different.
- vs **cfrp-roller**：both are rollers — a carbon-fiber roller wants "light, stiff, no deformation at speed" and serves as a guide roller in film and paper equipment; a rubber roller wants "soft, conforming, grindable" and serves contact and force transfer. On one high-speed machine the two often coexist with divided duties.

### 选择题
Why must the inking roller of an offset press be a rubber roller rather than a polished steel roller?
- A. Steel rollers rust
- B. Rubber rollers are cheap
- C. Steel rollers are too heavy
- D. Ink transfer needs "micro-deforming contact" — with a steel roller a slightly large gap breaks the ink film and a slightly small one gives excessive pressure; the rubber roller's elastic deformation distributes contact pressure evenly and keeps the ink film continuous

答案: D

解析: The essence of print quality is "ink film thickness uniformity" — rigid contact has zero tolerance for diameter error, elastic contact absorbs error by itself; this is the textbook case of the process value of "soft contact".

### 接下来学什么
- [[nbr]] —— common compound for printing rollers
- [[au]] —— high-strength PU roller comparison
- [[friction-material]] —— friction functional part comparison

### 来源
- HG/T 2444《印刷胶辊》 (general)
- General industry convention (as of 2026-10)
