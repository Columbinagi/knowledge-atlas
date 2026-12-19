## 120. Squeeze Casting

- id: `squeeze-casting`
- 主题: `t1`

### 你可能会说

> Die castings can't be heat treated? Switch to the squeeze casting route.

### 是什么
Squeeze casting is a casting method that pours a metered charge of molten metal into an open die, closes it, and squeezes at low speed under high pressure so the metal fills and solidifies under pressure — the middle ground between casting and forging; dense, heat-treatable castings come from it.

### 别名
Liquid forging、Liquid die forging、Squeeze forming

### 正文分点
#### Principle
Direct method: a metered charge is poured into the lower die; the upper punch descends — metal is "squeezed" slowly to fill the cavity and solidifies under high pressure throughout, the punch pressing the solidification shrinkage closed like forging. Indirect method: a shot chamber like die casting's but with very low speed and very high pressure — calm filling followed by intensification. Both routes share "slow filling + high-pressure solidification": slow means no entrapped gas (few pores), high pressure means thorough feeding (little shrinkage), dense structure. "Low speed + high pressure" stands exactly between die casting (fast + high pressure) and forging (no liquid phase).

Timing is the skeleton: metered pour, die close, punch descent (or slow shot), pressure build-up before the surface skins over, pressure held until the gate and the last solidifying zone freeze, then release and open. Pressurize too late and the punch punches through a hard shell, the feed channel is cut off, and cold shuts and punch marks arrive together; pressurize too early and the melt folds over and carries gas back in. Pressure must be established within this narrow window and held until solidification finishes — that is what separates it from gravity processes that feed from a riser.

Pressure is not evenly distributed across the cavity: it is highest where the punch faces the casting and decays along the flow path and across thickness changes, so thin-wall far ends and the bottom of deep pockets receive only a fraction. That is why the process favors thick walls, large flat faces and axisymmetric parts; in a thin-wall long-flow part the metal freezes before the pressure arrives.

#### What it makes
Thick-wall dense parts: aluminum wheels (some routes), pistons (eutectic Al-Si — direct squeeze's traditional territory), metal-matrix composite parts (pressure infiltration), thick-wall structural castings (armor, suspension parts). Alloys: aluminum mainly, magnesium and copper too; ferrous exists but die life limits it. Its differentiating selling points: castings can be heat treated for strength (die castings cannot — porosity; squeeze casting has few pores so the taboo is gone), and mechanical properties near forgings (pressure-solidified dense structure). When you want "casting's shape freedom with forging's density", it is one of the few answers.

Volume and shape limits: the press is general-purpose, the die and gating/venting are simpler than a die-casting die, and changeover is flexible, so medium to high volume both work; but the punch presses in one direction only, so undercuts, deep internal cavities and complex parting lines need cores, inserts or later machining, and overall complexity stays below die casting. Dimensional accuracy sits between die casting and sand casting — it trades shape freedom for density and heat-treatability, replacing "forging plus machining" and "low-pressure or gravity casting plus heat treatment", not high-volume thin-wall die casting.

#### "Heat-treatable" is the watershed from die casting
Die castings carry subsurface gas pores — heat them and they blister; solution and aging are permanently off the table. Squeeze casting fills slowly without entrapping gas — the casting can be heat treated with confidence, unlocking aluminum's full precipitation-strengthening (T6) and lifting performance another tier. This contrast is the first criterion for choosing between the two routes: a part needing T6 properties should not go traditional die casting. The price: slow cycles (close, hold until solidified), strict die-life management under high pressure, and shape complexity below die casting (long thin walls fill less capably).

Take an Al-Si-Mg alloy such as A356: as-cast tensile strength is typically over 200 MPa, and after T6 it commonly lands on the order of 300 MPa (indicative; varies with alloy, wall thickness and defect level); fine dendrites and few pores make that performance easier to hold consistently. Conversely, thick-wall centers the pressure never reaches may still retain shrinkage porosity and delaminate or lose a grade after T6 — "heat-treatable" is a qualification, not a guarantee.

#### Typical defects
Cold shuts and misruns: at slow filling the melt cools fast (a front far slower than die casting's freezes early). Slag inclusions: oxide dross poured in with the charge (direct method — pouring-system design and dross management). Soldering and drag: coating failure under heat and pressure. Segregation: solute unevenly distributed under pressure in thick sections. Read defects first through "fill speed and pressure timing" — the soul of squeeze casting's parameters.

Match each defect to its test: internal pores and shrinkage porosity by radiographic testing ([[radiographic-testing]]) or industrial CT ([[industrial-ct]]), pressure-tight parts additionally by leak testing ([[leak-testing]]), near-surface cracks by penetrant testing ([[penetrant-testing]]), structure and dendrite arm spacing by metallography ([[metallographic-analysis]]), mechanical properties by batch sampling ([[mechanical-testing]]), dimensions by CMM ([[cmm-measurement]]) — acceptance criteria per the drawing and technical agreement.

#### What the pressure actually does
The first job is feeding. Metal shrinks as it solidifies; gravity processes feed from a riser downward, while squeeze casting holds the punch or shot plunger directly against still-liquid metal, and the pressure gradient pushes interdendritic liquid toward the shrinking regions — shrinkage cavities and porosity are squeezed shut when "pressure is sufficient and the channel is open". The second job is heat transfer and structure: pressure presses the casting against the die wall and collapses the interface gas gap, so the heat-transfer coefficient rises several-fold (indicative); solidification is faster and the temperature gradient steeper, and both dendrites and eutectic structure refine — fine grains, few pores and low segregation add up to near-forging properties.

The third job is gas suppression. Pressure raises the solubility of gas in the aluminum melt and also raises the internal pressure a bubble needs to nucleate, so pores are shrunk, flattened or even driven back into solution — the reason squeeze castings both have few pores and can safely enter a heat-treatment furnace. But "few" is not "zero": when coating outgassing, entrained dross or excessive hydrogen is present, pressure can only shrink the defect, not remove it, and the excess gas still blisters during solution treatment.

#### Key parameters and process window
Parameters revolve around temperature, speed, pressure and time: aluminum pouring temperature typically 680–730 °C and die preheat 200–300 °C (indicative); punch descent speed on the order of a few to tens of millimetres per second; specific pressure calculated over the projected area, commonly tens to over a hundred MPa for aluminum and higher for thick walls and composite parts (indicative); pressure must be established within seconds of pouring and held until the gate and the last solidifying zone freeze (per each plant's process card).

Whether the window is right shows up in three places: cold shuts at the end of fill — pressure applied late, low die temperature, slow speed; shrinkage porosity in thick-wall centers — insufficient specific pressure or an early-broken feed channel; soldering and drag after ejection — high die temperature, coating failure, excessive hold time. Tune in order: first keep the surface from skinning over and the pressure path open, then talk about more pressure — where pressure cannot reach, adding more is wasted. The indirect route has two more knobs: shot speed slow enough not to entrain gas yet not so slow the melt cools too much; and a gate thin enough to freeze early cuts off feeding, while one too thick leaves a large biscuit that costs time to remove.

#### Equipment, dies and materials
The direct machine is a hydraulic press: a four-column or frame press with lower ejection and an upper punch, tonnage chosen as projected area times specific pressure plus a safety margin. The indirect machine is close to a die-casting machine but needs both slow-shot and high-pressure intensification capability. Dies are hot-work die steel; the main failure modes are thermal-fatigue cracking, soldering and collapse of the parting surface. Unlike a die-casting die, gating and venting are simple and venting relies on the parting line and ejector clearances, but pressure-bearing faces need extra thickness, and die-temperature control directly decides cold shuts and soldering.

Aluminum dominates: Al-Si-Mg grades (A356 and the like) are ductile and T6-capable, used for wheels, brackets and structural parts; Al-Si-Cu grades (ZL108, ZL109 and the like) balance hot strength and low expansion and are the traditional piston material; magnesium cuts weight clearly but needs protective gas during melting; ferrous alloys see research and small-volume use, with die life the hard constraint. Metal-matrix composites are its special territory: a preform goes into the cavity and the melt infiltrates under pressure and closes porosity — the hard parts are preform preheat and interface-reaction control.

#### Quality and failure criteria
Acceptance runs in three layers: appearance and dimensions against mating faces by CMM; internal soundness by radiography or industrial CT, with leak testing added for pressure-tight parts; mechanical properties and structure by sectioning from the part and metallography. The advantage sits in the second layer — the same limits are easier to meet, but "easier" is not "exempt from inspection", and thick-wall centers remain a shrinkage-porosity hotspot. Failures fall into two classes: process-related cold shuts, soldering, punch marks, flash and shrinkage porosity, solved by parameters and die upkeep; service-related fatigue cracks and leaks, mostly starting from residual voids and coarse structure. Porosity can be vacuum-impregnated; critical load-bearing parts are scrapped rather than welded (per the technical agreement).

#### Scope: what this card covers
This card keeps to the "slow filling, high-pressure solidification, heat-treatable" main line: the two routes, pressure mechanisms, parameter window, dies, materials and defect criteria. Fast high-pressure die casting belongs to [[high-pressure-die-casting]], low-pressure with a pressurized crucible to [[low-pressure-casting]], gravity permanent-mold casting to [[permanent-mold-casting]], semi-solid slurry to [[semi-solid-forming]]; the solid-forging end belongs to [[die-forging]]; solution and aging to [[solution-treatment]] and [[age-hardening]]; the NDT overview to [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Squeeze casting: after the charge is poured into the lower die, the punch descends at low speed and holds high pressure until solidification, giving a dense heat-treatable casting">
  <rect x="120" y="96" width="160" height="92" rx="6" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="136" y="112" width="128" height="76" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="136" y="112" width="128" height="34" fill="var(--orange)" opacity="0.9"/>
  <rect x="170" y="42" width="60" height="58" fill="var(--brand)" opacity="0.85"/>
  <path d="M200 20 v12 M192 26 l8 8 8 -8" stroke="var(--brand)" stroke-width="2.5" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="30">Punch pressing low</text>
    <text font-size="12" x="86" y="86">Upper punch</text>
    <text font-size="12" x="262" y="132">Melt</text>
    <text font-size="12" x="130" y="210">Lower die · solidifies under pressure</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="106" y1="82" x2="164" y2="72"/>
    <line x1="258" y1="128" x2="240" y2="126"/>
  </g>
</svg>
```

### 一句话
Pour the charge, close the die and squeeze — slow speed entraps no gas, high pressure feeds fully; dense parts die casting cannot make, it does.

### 使用场景
**什么时候用**
- Heat-treatable thick-wall aluminum parts: pistons, suspension components, structural parts
- Parts wanting near-forged properties with casting's shape freedom
- Pressure-infiltration manufacture of metal-matrix composites
- Production lines that already have a general-purpose hydraulic press and want to enter near-forged properties at medium volume

**什么时候不用**
- Thin-wall complex parts at high volume — die casting's cycle and thin-wall capability win
- Intricate fine-detail parts — slow filling copies detail one tier worse
- Ferrous at high volume — die life is uneconomical
- Parts with complex shape, many undercuts and deep cavities — the punch cannot reach and pressure cannot travel
- Precision small parts whose accuracy must match die casting — accuracy is one tier lower

### 主线位置
当前: 1
标题: Squeeze casting process flow
说明: Low-speed filling — high-pressure solidification; pressure spans the whole cycle

1. Pour the charge —— a metered melt poured into the lower die (direct method)
2. Close and squeeze —— the punch descends, filling the cavity at low speed
3. Hold pressure —— pressure held until fully solidified and fed
4. Open and eject —— pressure released, die opened, casting pushed out
5. Heat treat —— solution and aging applied freely (few pores)

### 容易混淆
- vs **High-pressure die casting**：opposite fill speed — die casting fills fast and entraps gas (no heat treatment; thin walls, complex, huge volume), squeeze fills slow under pressure (dense, heat-treatable; thick walls, medium volume); "thin-wall huge volume goes die casting, dense thick walls go squeeze". The difference is fill speed and the heat-treatment taboo.
- vs **Die forging**：liquid phase or not — squeeze casting forms from liquid (shape freedom comes from flow), forging works solid metal (grain flow and property ceilings higher); "between casting and forging" is exactly its position. The difference is the stock state.
- vs **Low-pressure casting**：pressure scale and where it acts — low-pressure's pressure only lifts the melt (limited pressure at solidification), squeeze's pressure compacts and feeds throughout solidification; one tier denser and stronger. The difference is what the pressure is for.
- vs **Semi-solid forming**：stock state differs — squeeze casting pours fully liquid metal and then compacts it, while semi-solid forming fills with a semi-solid slurry or billet; both pursue the dense thick-wall route, semi-solid fills at lower temperature, shocks the die less and leaves a more globular structure, while squeeze casting's equipment is more general-purpose. The difference is stock state and structure morphology.

### 选择题
An aluminum structural part needs T6 heat treatment — why is traditional high-pressure die casting immediately out?
- A. Die casting machines cannot run aluminum
- B. Gas entrapped by fast filling blisters on heating — porosity is die casting's birthmark and heat treatment is taboo; squeeze casting fills slowly without gas, so heat treating is safe
- C. Die castings are dimensionally unstable
- D. Die casting cannot make thick walls
答案: B
解析: The "porosity — blister" chain is the physical root of die castings' heat-treatment ban — a part needing T6 must switch to squeeze casting or low-pressure casting; die casting runs aluminum maturely (A), dimensions are stable (C), and thick walls are weak but not an absolute ban (D).

### 接下来学什么
- [[high-pressure-die-casting]] —— the opposite pole of fill speed: die casting
- [[die-forging]] —— the other end's contrast: die forging
- [[semi-solid-forming]] —— a near relative in the heat-treatable casting family: semi-solid forming
- [[low-pressure-casting]] —— also pressure-assisted feeding, but at that tier pressure only lifts the melt surface
- [[metallographic-analysis]] —— read back from dendrites and pores whether the pressure was enough
