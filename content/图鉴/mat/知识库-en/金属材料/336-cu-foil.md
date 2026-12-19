## 336. Electrodeposited Copper Foil

- id: `cu-foil`
- 主题: `t1`
- 分类: `c5`

### 是什么
Electrodeposited copper foil is copper foil deposited by electrolysis on a titanium roll (the cathode) — copper ions deposit from a copper sulfate electrolyte onto the rotating roll surface and are peeled off in coils; the side against the roll is bright and the grown side is rough, and common thicknesses run in the 6–70 μm band. It is the world's biggest-volume material by use, serving both as the negative electrode current collector of lithium batteries and as the substrate of flexible circuits (FPC). By use it splits into two camps: lithium battery foil thins to 6–9 μm chasing energy density, while electronic foil starts from 9–35 μm chasing etch precision and bond strength. Its properties are not tuned by rolling or heat treatment but grown by the electrodeposition process — current density sets the grain, additives set the morphology, deposition time sets the thickness — so foils of the same grade from different makers can differ noticeably in strength and roughness.

### 别名
lithium battery copper foil, electronic copper foil, ED copper foil

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Electrodeposited copper foil: copper ions deposit on a titanium cathode roll into foil — a bright side and a rough side, the peaks gripping the graphite coating or adhesive; 6-9 μm for lithium batteries, 9-35 μm for FPC; strength, elongation and oxidation resistance are the three gates"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Electrodeposited foil: one sheet, two faces</text><rect x="30" y="40" width="340" height="66" rx="6" fill="var(--surface)" stroke="var(--border)"/><rect x="40" y="48" width="320" height="50" fill="var(--brand)" opacity="0.85"/><text x="200" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Bright side (against the roll)</text><text x="200" y="84" text-anchor="middle" font-size="12" fill="var(--on-brand)">Smooth · circuit face or bond layer</text><rect x="40" y="108" width="320" height="14" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="70" cy="115" r="3" fill="var(--orange)"/><circle cx="130" cy="113" r="3.5" fill="var(--orange)"/><circle cx="200" cy="116" r="3" fill="var(--orange)"/><circle cx="270" cy="113" r="3.5" fill="var(--orange)"/><circle cx="330" cy="115" r="3" fill="var(--orange)"/><text x="200" y="140" text-anchor="middle" font-size="12" fill="var(--text-3)">Rough side: peaks grip the coating or adhesive — the source of bond strength</text><rect x="14" y="156" width="372" height="24" rx="6" fill="var(--brand)"/><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--on-brand)">Li-ion collector 6–9 μm · FPC 9–35 μm · thick foil 70 μm class</text><text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--text-3)">Tensile, elongation, oxidation resistance, roughness — three outgoing specs</text><text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Versus rolled foil: electrodeposited is cheap at volume, rolled is dense and bend-resistant</text></svg>
```

### 一句话
Copper ions deposit on a titanium roll to form foil: one side bright and one side rough, with the peaks and valleys of the rough side gripping the negative electrode coating or the adhesive layer — the copper skeleton of lithium batteries and flexible circuits.

### 演示注解
Figure note: the highlighted band in the middle is the bright side, and the dotted rough band below it is the matte side — this two-sided structure is exactly why it satisfies both flat circuits and coating adhesion.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Cathode roll</b><small>Bright titanium roll (cathode)</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Electrodeposition</b><small>Copper sulfate bath forms foil</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Peel and treat</b><small>Nodulize, passivate, coil</small></div>
</div>
```

1. Cathode roll (titanium roll)：the mold of the foil — roll surface quality sets the quality of the bright side
2. Electrodeposition (CuSO4 system)：current density controls the grain — foil thickness is set by deposition time
3. Peeling and treatment (nodulizing + anti-oxidation)：one side roughened for adhesion, both sides zinc/chrome plated against oxidation

### 正文分点
#### The Twin Lives of Electrodeposition
The side against the roll copies the mirror finish of the titanium roll and becomes the bright side: flat and fine, it holds line width steady when fine circuits are etched, and it gives laminating presses a regular bonding face to the resin. The grown side is crystal that grows freely in the electrolyte, its particles and peaks forming a matte surface: a large specific surface that grips the graphite coating of the negative electrode and the adhesive by mechanical interlocking, for high peel strength. The two faces each do their own job, and they are not produced by later processing but are born of the electrodeposition itself — which is also why it is hard to replace completely with rolled foil. Controlling matte-side roughness means adjusting additives and current density; too low a roughness gives insufficient adhesion, too high affects fine circuits and coating uniformity.

#### The Thinning Race and the Strength Red Line
As lithium battery energy density climbs, copper foil moves from 9 μm to 6 μm and then tries 4.5 μm — every step thinner leaves room for a little more active material in the same volume. But the thinner the foil, the tighter tensile strength and elongation become: coating, roll pressing, slitting and winding each pull on it, and one break scraps a whole coil. So thinning is not simply reducing thickness; it means tuning grain morphology to fine and tough with additives and process, so thin foil has both strength and elongation. The high-tensile, high-elongation foils the industry talks about are essentially a race on the process window. In selection, thickness is only the entry ticket; tensile strength, elongation, roughness and high-temperature oxidation resistance must be looked at together.

#### Division of Labor with Rolled Copper Foil
Rolled copper foil is made by rolling and annealing a copper ingot thin again and again — the grains elongate along the rolling direction into fibers, giving high density and bending endurance; the hinge areas of dynamically bent FPC and camera module flex cables use it. Its drawbacks are a long process route, high cost and a thickness floor less free than electrodeposited foil. Electrodeposited copper foil is cheap, wide in web width and broad in thickness choice, with lithium batteries and ordinary circuit boards as its main battlefield. The two orientations offset each other exactly: rolled foil wins on bending endurance and density, electrodeposited foil wins on volume, cost and thinness. FCCL material choice therefore starts with one question — will this board be bent repeatedly? If yes, rolled; if not, electrodeposited; comparing prices while mixing the two means nothing.

#### Nodulizing and Anti-Oxidation in Post-Treatment
Freshly peeled matte foil cannot ship as it is; it goes through a post-treatment line. The matte side is nodulized (the industry calls it roughening), growing micrometer-scale copper nodules to increase specific surface further and improve interlocking with the coating; both sides then get an anti-oxidation layer, usually zinc plating, chrome plating or organic passivation, to keep the foil from oxidizing black in storage and in the battery baking step. Post-treatment decides directly how well the foil works: over-nodulized sides are too sharp and can pierce the separator or hurt coating; too thin a passivation layer lets the copper face oxidize after high-temperature baking, and then it neither solders nor bonds. Purchasing therefore cannot look at thickness and tensile strength alone — roughness Rz and heat resistance are acceptance items specified separately by use.

### 使用场景
**什么时候用**

- Negative electrode current collector of lithium-ion batteries (6–9 μm)
- Copper foil for flexible and high-frequency circuits, standard PCB inner layers
- Cases needing an extremely thin copper layer — the 4.5–6 μm band is basically achievable only by the electrodeposition route

**什么时候不用**

- FPC hinge areas with extreme dynamic bending — rolled copper foil
- High-current busbars — copper busbar or copper strip
- Cases needing extremely high density and mirror finish — rolled foil or polished copper strip fits better

### 容易混淆
- vs **fccl**：the rolled copper foil mentioned under FCCL is the rival to electrodeposited foil — electrodeposited foil has columnar grains, is cheap and high-volume; rolled foil has fibrous grains, resists bending and is dense; bending endurance and cheap volume each hold one end.
- vs **cca-wire**：copper clad aluminum is the conductor solution that saves copper, electrodeposited copper foil is the functional skeleton that spends copper — one belongs in cables, the other in batteries and circuits; do not confuse them just because both are copper.
- vs **al-8011**：aluminum foil is light and cheap but clearly behind in electrical and thermal conductivity and corrosion resistance, and oxidizes easily; it mainly serves lithium battery positive current collectors and packaging, while copper foil serves negative current collectors and circuits — aluminum for the positive and copper for the negative is the default division in lithium batteries.

### 选择题
What roles do the bright side and the rough side of a lithium battery current collector foil each play?
- A. The bright side is flat, which helps even lamination and conduction; the peaks and valleys of the rough side grip the graphite coating mechanically and raise peel strength
- B. The two sides make no difference
- C. The rough side is for insulation
- D. The bright side is for heat dissipation

答案: A

解析: The two-sided structure of electrodeposition is a functional design: the bright side serves flatness, the rough side serves adhesion — shedding of the negative coating is a great enemy of battery yield, and matte-side roughness is a key outgoing indicator.

### 接下来学什么
- [[al-8011]] —— the aluminum foil route for comparison
- [[fccl]] —— the flexible board laminating copper foil with PI film
- [[cca-wire]] —— the copper composite answer on the conductor side

### 来源
- GB/T 5230《电解铜箔》(general)
