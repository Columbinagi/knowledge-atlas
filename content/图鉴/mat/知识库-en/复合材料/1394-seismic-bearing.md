## 1394. Seismic Isolation Rubber Bearing

- id: `seismic-bearing`
- 主题: `t5`
- 分类: `c21`

### 是什么
A seismic isolation rubber bearing is a building isolation device made of rubber and thin steel plates laminated alternately and vulcanized into one body — an engineering device that keeps earthquake shaking away from the building's base. It usually sits on a foundation top or under a column head or wall, its top and bottom connection plates anchored to the foundation and the superstructure; rubber and steel layers are vulcanized in one shot in a mold, and interlayer bond strength is the premise of the whole device. The thin steel plate is not a stiffening rib — its job is to restrain the rubber's lateral bulge under vertical compression, making the laminate "stiff vertically, soft horizontally"; when energy dissipation is needed, a lead core is pressed in or a high-damping rubber compound is used. Size is chosen by vertical load capacity, horizontal stiffness and allowable displacement.

### 别名
Laminated rubber bearing, lead-rubber bearing (LRB), high-damping rubber bearing

### 图解
```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Seismic bearing: a building rests on alternating rubber and thin steel layers; the steel plates lock the rubber's vertical bulge so the stack carries a thousand tonnes while horizontal shear stays soft; earthquake sway is taken up by the bearing's horizontal travel, and the period stretches to 3s clear of the quake band"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Bearing: stiff vertical, soft sideways</text><rect x="150" y="30" width="100" height="30" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="49" text-anchor="middle" font-size="12" fill="var(--text-3)">Building</text><line x1="200" y1="60" x2="200" y2="68" stroke="var(--border)" stroke-width="1.5"/><path d="M200 72 l-4 -8 h8 z" fill="var(--border)"/><rect x="150" y="72" width="100" height="10" fill="var(--brand)"/><rect x="150" y="82" width="100" height="6" fill="var(--border)"/><rect x="150" y="88" width="100" height="10" fill="var(--brand)"/><rect x="150" y="98" width="100" height="6" fill="var(--border)"/><rect x="150" y="104" width="100" height="10" fill="var(--brand)"/><rect x="150" y="114" width="100" height="6" fill="var(--border)"/><rect x="150" y="120" width="100" height="10" fill="var(--brand)"/><rect x="120" y="134" width="160" height="10" fill="var(--surface)" stroke="var(--border)"/><line x1="40" y1="100" x2="116" y2="100" stroke="var(--orange)" stroke-width="2"/><path d="M124 100 l-9 -4 v8 z" fill="var(--orange)"/><text x="62" y="92" font-size="12" fill="var(--orange)">Earthquake</text><text x="272" y="68" font-size="12" fill="var(--text-3)">Steel plates lock vertical bulge</text><text x="272" y="92" font-size="12" fill="var(--text-2)">Carries a thousand tonnes</text><text x="272" y="116" font-size="12" fill="var(--text-2)">Soft in horizontal shear</text><text x="256.6" y="140" font-size="12" fill="var(--text-3)">Period 0.5s→3s avoids quake band</text><text x="272" y="160" font-size="12" fill="var(--text-3)">Lead core / high-damping hysteresis</text><rect x="14" y="190" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="204" text-anchor="middle" font-size="12" fill="var(--on-brand)">Soft under hard — little energy enters</text></svg>
```

### 一句话
Rubber and thin steel plates are laminated and vulcanized: the steel layers restrain the rubber's vertical bulge (the stack carries a thousand tonnes vertically) while horizontal shear stays unconstrained (quake displacement travels through it) — period lengthening plus hysteretic dissipation let only a small part of the energy into the building.

### 演示注解
Figure note: the arrow pressing down from the building above is the vertical load, the orange side arrow is the earthquake — in the laminate the brand-color rubber layers deform sideways while the gray steel plates only translate.

### 正文分点
#### The mechanical magic of the "laminated sandwich"
A pure rubber block under compression "sits flat": rubber is almost incompressible in volume, so vertical compression can only bulge it sideways. Insert thin steel plates, vulcanized fast to the rubber, and each rubber layer's lateral bulge is held down — under vertical compression the rubber "wants to bulge and cannot", the laminate shows very high vertical stiffness, and the whole building's dead load presses without settling. Horizontally it is the opposite: the steel plates translate with the rubber, layer to layer only shear occurs, and horizontal stiffness is still set by rubber's low shear modulus. Restraining the vertical, freeing the horizontal — that is the whole ingenuity of the laminated design.

#### The double mechanism of "period lengthening + energy dissipation"
Earthquake damage to a building depends on the relation between ground motion frequency and the structure's natural period. An ordinary multi-storey building's natural period is often around 0.5s, right in the band where ground motion energy concentrates (predominant period 0.1–1s), and resonance amplification raises acceleration by multiples. The bearing's low horizontal stiffness stretches the whole structure's natural period from 0.5s to beyond 3s, into a band with less energy, and acceleration response falls with it. Lengthening the period alone is not enough: a longer period often brings larger displacement, so a lead core or high-damping rubber's hysteretic dissipation eats part of the input energy — in each cycle the area of the hysteresis loop enclosed by force and displacement is the energy dissipated.

#### The life requirement of "living as long as the building"
A bearing is buried under columns and enclosed by the building, almost unreplaceable once failed, so its design service life must match the building's (50 years+). Rubber aging comes from oxygen, ozone, ultraviolet and temperature: ozone bites crazes on tensioned surfaces, oxygen breaks molecular chains and makes the material hard and brittle; the countermeasures are anti-aging agents in the compound, a protective cover outside, and after installation no direct ultraviolet and no oil immersion. Aging performance is extrapolated long-term from test data, verified to the 100-year level of retention; creep must also be counted — rubber slowly thins under long dead load, and a change in bearing height affects the superstructure's elevation and load distribution. A maintenance passage is a hard requirement: room must be left to jack up and swap a bearing.

#### Damping routes and selection
Bearing damping is achieved by three routes: natural rubber bearing (LNR) is simplest and cheapest, lengthening the period by the bearing's own flexibility, with little self-dissipation, so displacement under a major quake may be large and dampers or displacement restrainers are needed; lead-rubber bearing (LRB) presses a lead rod into the center and dissipates through lead's plastic deformation, with a full hysteresis loop and high equivalent damping — lead recrystallizes at room temperature, so the same bearing serves repeatedly, at the cost of environmental and recycling concerns.

High-damping rubber bearing (HDR) raises internal loss with fillers in the compound, needs no metal core, and is better in durability and environment, but its damping is more sensitive to temperature and loading frequency. Selection order: strict displacement control picks LRB or HDR; cost-sensitive with displacement margin picks LNR.

### 使用场景
**什么时候用**

- Hospitals, schools, museums and other important public buildings and housing in high-intensity zones
- Isolation retrofit of existing buildings by underpinning, bridge isolation bearings (same principle)
- Telecom equipment rooms and precision instrument plants — sensitive to acceleration, often done together with equipment damping
- Subway lines and over-site developments — also isolating ground vibration and secondary noise to some degree

**什么时候不用**

- Ordinary low-rise buildings in low-intensity zones — cost and benefit do not pay
- Soft-soil long-period sites — lengthening the period may backfire
- Tall structures, storage tanks and works where an isolation seam is hard to set — special justification needed

### 容易混淆
- vs **au**：two lives of rubber products — polyurethane rubber makes wear parts (hard, wear-taking), isolation bearings use natural or high-damping rubber (low modulus, super soft); both in the rubber family, one "takes the wear", one "soft enough to sway".
- vs **damping-alloy**：two energy-dissipation routes — damping alloy "eats" vibration inside the structure (metal internal loss), isolation bearings "soften the structure" plus hysteretic dissipation; "adding damping" and "changing the period" are the two big schools of shock reduction engineering.
- vs **nr**：one base body with two orientations — ordinary compound for low-damping bearings (LNR, wanting high elasticity), modified compound for high-damping bearings (HDR, wanting damping); elasticity and damping trade off against each other, tuned by compound, not by changing the rubber.

### 选择题
An isolation bearing must be "very stiff" vertically and "very soft" horizontally. How does the thin steel interlayer achieve both at once?
- A. The steel plates raise the rubber's strength
- B. The thin steel plates restrain the rubber's lateral bulge — under vertical compression the rubber wants to flow sideways and the plates block it (vertical stiffness rises greatly); under horizontal shear the plates just translate and do not constrain slip between rubber layers (horizontal stiffness unchanged) — one constrained direction gives both stiffnesses at once
- C. The rubber is split into two layers
- D. The steel plates have springs

答案: B

解析: This is an engineering use of rubber's "volume incompressibility": under vertical compression the rubber is forced to bulge sideways and the plates intercept layer by layer, so the vertical stack hardens layer by layer; under horizontal shear the rubber deforms only within layers and the plates set no obstacle — "one material, two behaviors in two directions", the essence of laminated design.

### 接下来学什么
- [[nr]] —— the bearing's rubber body
- [[damping-alloy]] —— the other school of energy-dissipating shock reduction

### 来源
- GB/T 20688 and related rubber bearing standards system (general)
