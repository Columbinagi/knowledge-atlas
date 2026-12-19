## 1404. PMI Foam Core

- id: `pmi-foam-core`
- 主题: `t5`
- 分类: `c21`

### 是什么
PMI foam core is a closed-cell foam foamed from polymethacrylimide — the `expensive but irreplaceable` core in aerospace sandwich structures. A sandwich panel is made by co-curing two thin prepreg faces with a thick core at high temperature, and the core must bear both process temperature and service load: PMI resists high temperature, does not collapse or deform while 180°C prepreg cures, has the highest specific strength among foams of its class, extremely low long-term creep, and unusually uniform cell size. It is supplied graded by density and thickness — lighter grades are weaker, so selection balances weight against load bearing; it does not win by being cheap — its unit price is about ten times that of PVC foam, and it appears only in aerospace, space and high-end tooling where nothing else will do.

### 别名
PMI foam, polymethacrylimide, Rohacell type

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PMI foam core schematic: polymethacrylimide closed-cell foam — no deformation at 180 C co-cure (100 C above PVC), top specific strength (strongest compression at equal density), very low creep; aircraft flaps, rotor blades, satellite structures; differs from PVC foam across high-temperature process and economy generations; expensive but irreplaceable is the aerospace position"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PMI foam: the aerospace ceiling</text><rect x="60" y="40" width="280" height="50" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="110" cy="65" r="5" fill="var(--brand)" opacity="0.6"/><circle cx="160" cy="58" r="5" fill="var(--brand)" opacity="0.6"/><circle cx="210" cy="66" r="5" fill="var(--brand)" opacity="0.6"/><circle cx="260" cy="58" r="5" fill="var(--brand)" opacity="0.6"/><circle cx="310" cy="64" r="5" fill="var(--brand)" opacity="0.6"/><text x="200" y="110" text-anchor="middle" font-size="12" fill="var(--text-3)">Uniform cells · 30–200 kg/m³ · 180°C co-cure</text><rect x="18" y="128" width="164" height="50" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="100" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">180°C co-cure</text><text x="100" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">100°C above PVC</text><rect x="218" y="128" width="164" height="50" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="300" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Top specific strength</text><text x="300" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Strongest at same density</text><rect x="14" y="188" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="203" text-anchor="middle" font-size="12" fill="var(--on-brand)">Flaps · rotors · satellite dishes · RTM</text></svg>
```

### 一句话
Polymethacrylimide closed-cell foam: no deformation when co-cured at 180°C, highest specific strength — the `irreplaceable` core of aerospace sandwich.

### 演示注解
Figure note: the uniform closed-cell structure; the two boxes below state the twin advantages of high temperature and specific strength.

### 正文分点
#### `180°C Co-Curing` Opens the Aerospace Process Door
Aerospace composite parts insist on `one-shot forming`: prepreg faces, adhesive film and core go into the autoclave together and cure at 180°C under pressure, giving the highest interface bond strength with the fewest steps. This route is blocked first by the core — crosslinked PVC foam resists about 80°C, softens and collapses once in the autoclave, its cells are crushed flat, and dents and resin-starved areas appear between faces and core.

PMI foam is stable at 180°C, which is what lets it co-cure in the same autoclave as the prepreg; the price is a long cure cycle, high autoclave cost, and process parameters that must be verified part by part. Pressure and heating rate in the autoclave matter just as much, and core collapse often starts at spots of locally low density, so `can it enter the autoclave` is the first threshold when choosing a core for aerospace sandwich.

#### Process Aesthetics of `Uniform Closed Cells`
The cell size distribution of PMI foam is extremely narrow (coefficient of variation under 5%), which cannot be seen on a drawing but is critical in structure: each cell carries roughly the same force, so the scatter of strength and modulus between test pieces is small, and design allowables dare to be taken high.

Airworthiness requires material properties to have a repeatable statistical basis — only data with small scatter within a batch and across batches qualifies as an allowable. Conversely, foam with a mix of large and small cells always crushes at the weakest cell first, the load bearing of the whole core is pulled down, and the design can only take a conservative value at the weakest point. At the same density there are different cell size grades, and the finer grade suits thin faces and high surface quality requirements.

#### Physical Source of `Top Specific Strength`
The compressive strength of foam comes from the cell walls: the strength of the wall material itself, the densification of the cells and the integrity of the walls decide it together. PMI is a crosslinked network structure, its cell walls are stiff and tough, and at the same density its compressive modulus and strength are the highest among common structural foams; the closed-cell rate is high, the walls rarely break, and creep under long-term compression is the least.

Aerospace parts count weight by the gram: for the same load bearing, PMI lets the core be a little thinner and the part a little lighter; on a rotor the saved weight is multiplied into inertia load and life. That is the confidence behind its ten-times price, and the reason civil parts cannot afford it.

#### Foam Core and Honeycomb Core
Sandwich cores have two main schools: honeycomb and foam. Honeycomb is regular hexagonal cells made of aluminum foil, aramid paper or glass fabric; its specific strength along the cell axis is very high, but the grid is directional — stress in the wrong direction drops performance fast; the faces bond only to the cell wall tops, the bond area is small, and debonding easily occurs in hot-humid environments.

Foam is random closed cells: isotropic, large bond area with the faces, able to be machined into complex curved surfaces, but one grade lower in compressive and shear strength. Selection follows the load form: flat panels and simple curved surfaces with high pressure differential go to honeycomb; double-curvature, complex local bearing, impact and fatigue resistance go to foam, and aerospace parts often mix the two on the same part.

### 使用场景
**什么时候用**
- Aerospace flap/aileron/rudder sandwich
- Helicopter rotor blades, satellite structural panels
- Spacecraft load-bearing cylinders and antenna reflectors — dimensional stability, low creep
- High-temperature RTM molds and tooling — no deformation under 180°C process

**什么时候不用**
- Civil marine — PVC is more economical
- Low-temperature processes — PVC/PET suffice
- High-volume civil parts — cost about ten times PVC foam

### 容易混淆
- vs **pvc-foam-core**：aerospace and civil — PMI resists 180°C with the highest specific strength but costs 10 times, PVC resists 80°C as the economical type; the boundary of `aerospace admission` and `cost performance`.
- vs **pet-foam-core**：high temperature and recycling — PMI is high-temperature but not recyclable, PET is recyclable but low in temperature resistance; `process temperature` against `life cycle`.
- vs **balsa-core**：the two ends of performance and cost — balsa is a cheap natural light wood with high compression along the grain, but anisotropic, water-absorbing and mold-fearing, with large batch scatter; PMI is isotropic, consistent and high-temperature resistant, at the cost of price and supply. Volume civil products look to balsa and PVC, aerospace and space to PMI.

### 选择题
Helicopter rotor blade sandwich uses PMI rather than PVC foam: what is the most critical technical index?
- A. PMI is lighter
- B. PMI is cheaper
- C. The rotor prepreg co-cure temperature is 180°C — PVC foam has already deformed and failed at this temperature, while PMI stays stable without deformation; `process temperature fit` is an uncompromisable admission condition
- D. PVC is not durable

答案: C

解析: The co-cure process forms the core and the faces `in one shot` at high temperature — the core must withstand the process temperature; the 180°C stability of PMI is the admission ticket of the aerospace prepreg process.

### 接下来学什么
- [[pvc-foam-core]] —— civil contrast
- [[honeycomb]] —— honeycomb core contrast
- [[wind-blade]] —— downstream application

### 来源
- Industry general convention (as of 2026-10)
