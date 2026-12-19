## 230. Cross Wedge Rolling (CWR)

- id: `cross-wedge-rolling`
- 主题: `t2`

### 你可能会说

> A stepped-shaft blank with no flash — CWR rolls it out.

### 是什么
Cross wedge rolling uses two rolls carrying wedge dies counter-rotating so a round bar is rolled segment by segment into a stepped-shaft shape between the wedges — the efficient forming of stepped-shaft blanks, beating die-forged blockers in both material yield and tempo.

It belongs to the "rotary forming" family: the billet turns while the dies press only locally; compression runs radially, elongation axially, and what grows is a shaft thick in one segment and thin in the next, not a constant-section profile.

### 别名
CWR、Wedge cross rolling、Rotary forging (a legacy umbrella term)

### 正文分点
#### Principle
Two wedge dies sit on parallel rolls rotating toward each other; the round bar passes between them: the wedge's "wedge-in zone" bites the bar and cuts the groove, the "forming zone's" steps squeeze material along segment by segment — diameter compressed, axis extended, a straight round bar becoming a multi-step shaft blank; the "sizing zone" trues the diameter and surface. The bar turns many revolutions between the rolls, pressed one layer per revolution. "The spatial unwrapping of the wedge's slope" carries all the forming logic — the wedge angle sets the compression rhythm.

The three zones are three unfoldings of the same wedge in space: wedge-in is the "tip", biting in and cutting the first groove; the forming zone is the "slope", pressing the diameter difference out layer by layer; sizing is the "flat", evening the final sizes on the last revolution. The steps are "grown" by accumulating over many revolutions, not pressed out in a single pass.

#### Wedge geometry: forming angle and spreading angle
Wedge die design is basically locked by two angles: the forming angle governs "how hard radially", the spreading angle governs "how fast axially".

A larger forming angle presses harder per revolution and raises core tensile stress, so porosity risk climbs; a smaller one deforms gently but needs more revolutions and time. A large spreading angle shortens the cycle but tends to leave spiral press marks on the surface; a small one keeps the surface calm but makes the die longer. The two angles must be matched with billet diameter, total reduction, step diameter ratio and material ductility; the magnitudes cited in the literature are roughly forming angles from the mid-twenties to forty degrees and spreading angles from a few to ten degrees, subject to the process file and tryout.

#### Bite-in and rotation conditions
CWR only works if the bar is "bitten and turns" between the rolls. The wedge-in tip touches the bar first; the wedge bites only when friction is enough to pull the bar into the roll gap. Insufficient friction (low temperature, thick scale) means slipping — the bar spins in place and no groove is pressed out.

The bar's self-rotation is driven by the friction torque of both rolls and must overcome the forming torque; the two rolls' phase, roll-gap symmetry and bar ovality all affect how steadily it turns — if one side bites first and the other lags, the bar skews and the steps shift. So it is more sensitive to incoming-material consistency than ordinary rolling, and synchronous drive keeps the two rolls strictly in phase.

#### Deformation split: how radial compression becomes axial elongation
Constant volume is the first key: volume pressed out radially can only go axially (plus a little circumferentially). The larger the step diameter difference, the more metal must be "herded" axially, so the spreading stretch must be longer and flatter — otherwise the metal cannot flow away in time and piles up as a fold at the step root or tears the core.

Multi-step parts usually split the total reduction across several wedges in sequence: first a shallow locating groove, then spreading step by step to the target diameter, finally sizing; if the order is wrong, steps formed earlier block the later metal's flow path. The other side of the flow line is fatigue resistance: at a rolled step transition the fibers run continuously around the fillet, unlike a machined part cut clean through.

#### What it makes
Stepped-shaft blanks: automotive gearbox shafts, engine camshaft blanks, steering knuckles, motor shafts, twist-drill shanks. Diameters from tens to over a hundred millimeters, multiple steps possible. High material yield (no flash, near-net — a tenth-plus saved over die forging), extremely fast (seconds per piece), long die life. Precision: diameters at tenths of a millimeter (blank grade), step positions stable. "Axisymmetric + variable section + large volume" is its golden domain. Limits: only revolved stepped shapes; flanged discs or asymmetric sections are out (die forging's), and wedge die design is complex (long tryout cycles).

Its typical replacement target is the "turned stepped shaft": roll the steps first and leave only finish-turning allowance, saving both material and hours; for shafts with small diameter changes and simple shapes, turning straight from bar is cheaper.

#### Materials, billets and the temperature window
The main battlefield is carbon and alloy structural steels — gear-shaft steels such as 40Cr, 20CrMnTi and 42CrMo, plus medium-carbon quenched-and-tempered steels such as 45 steel; they are ductile at forging temperature with moderate resistance, and wedge parameters have mature experience to draw on. Stainless steels and superalloys have high resistance and a narrow ductility window — feasible but with more conservative parameters and larger tonnage, and rarely applied.

Billet quality is inherited directly: bars with surface cracks, folds or severe decarburization will mostly roll out cracked again; burrs and slant on the cut end cause off-center loading at wedge-in, so incoming bars are usually peeled or turned bright and chamfered at the ends. Conventional CWR is reduction-dominated: billet diameter is chosen by the largest step diameter; hollow parts need a mandrel and belong to another route.

Hot forming relies on medium-frequency induction heating: fast, low scale, even temperature, easily wired into automatic lines; for steel the common start-rolling temperature is on the order of 1100–1200 °C, and the finish cannot be too low or resistance soars and the core is more prone to cracking (typical magnitudes, subject to the process file). Uneven temperature turns straight into defects — a large cross-section gradient concentrates deformation in the surface layer and raises core tensile stress.

#### Core porosity is its dedicated topic
CWR's deformation "squeezes and extends the outer layers while the core tends to tear" — under heavy deformation the core can develop porosity or micro-cracks (repeated tensile stress at the axis). Countermeasures: control the wedge geometry (forming angle, spreading angle) and deformation distribution, reduce single-pass deformation when needed. The "dense surface, risky core" distribution resembles drawing somewhat — both stem from "surface deforms first" stress states. Core quality is gated by ultrasonic sampling.

The factors rank in order: the larger the total reduction, the steeper the forming angle, the lower the billet temperature and the poorer the material ductility, the higher the core risk; the spreading angle and the deformation split decide how evenly the stress is distributed along the axis.

#### Typical defects
Core porosity: bad wedge parameters or over-deformation, abnormal ultrasonic echoes at the axis. Spiral marks: roll misalignment or phase error, helical surface traces. Step offset: roll phase mismatch, steps shifted axially. End-face cracks: end metal flow out of control. CWR tuning orbits the two core wedge angles (forming angle, spreading angle) — they decide core stress state and surface quality.

Two more are common: surface folds — an insufficient wedge-tip fillet or pre-existing billet defects pressed into the metal, showing as axial linear laps; bending and ovality — caused by uneven temperature, an asymmetric roll gap or cut-off squeezing, showing as a bent axis or an oversize diameter difference in one section. Inspection: the core by ultrasonic, the surface by magnetic particle or fluorescent penetrant, dimensions by calipers and laser scanning.

#### Dies and equipment
The mainstream equipment is the two-roll CWR mill: two parallel rolls with synchronous drive, bar in on one side and out the other, suited to medium-to-large batch shafts. The other type is the plate (flat-wedge) mill: two plates carrying wedge dies move relative to each other and roll the bar to shape in a straight stroke — simple, suited to small parts and short steps, but stroke and single-piece length are limited.

Wedge dies are usually made of hot-work die steel with hardened working surfaces; the wedge tip and step transitions wear first; life is counted in "ten-thousands of pieces", in practice heavily affected by billet temperature, scale, cooling and lubrication, and reduction (typical magnitudes). Dies are the biggest fixed cost: design, machining and tryout often take weeks, so economics naturally favor large batches of stable shape.

#### Precision, allowance and downstream
CWR produces a blank, not a finished part: typically 1.5–3 mm per side of finish-turning allowance radially, with axial step positions also left allowance, and final dimensions guaranteed by later turning (typical magnitudes, varying with part shape and tolerance, subject to the process file). Hot-rolled diameter tolerance is broadly at the tenths-of-a-millimeter level; length tolerance is larger, affected by thermal expansion and cut-off.

After rolling, cut to length (shear or saw), straighten when needed, then normalize, isothermal anneal or quench-and-temper, and finally go to machining; the residual heat from induction heating can also feed later heat treatment.

#### How to choose: economics and boundaries
To decide whether CWR fits, ask four questions: is it a revolved stepped shaft? is the batch big enough to amortize the dies? is the step diameter ratio within the normal range? does the core quality requirement exceed blank grade? If all four pass, it is usually the best option among peers for material yield and tempo.

Compared with neighbouring processes: die forging is shape-free but has dear dies and flash; roll forging suits varied blocking; extrusion suits hollow and variable-section tubes; machining is the most flexible but wastes material. CWR's slot is "large batch, solid, revolved stepped shaft". This card covers solid-shaft forming only — non-revolved parts with flange discs belong to [[die-forging]], tubes and hollow variable sections to [[hot-extrusion]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross wedge rolling: wedge-die rolls counter-rotate, the round bar rolled segment by segment into a stepped shaft between the wedges">
  <circle cx="200" cy="62" r="42" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M150 96 L182 100 L206 96 Z" fill="var(--brand)" opacity="0.55"/>
  <circle cx="200" cy="164" r="42" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M150 130 L206 130 L182 126 Z" fill="var(--brand)" opacity="0.55"/>
  <rect x="66" y="106" width="120" height="16" fill="var(--orange)" opacity="0.9"/>
  <rect x="186" y="103" width="90" height="22" fill="var(--orange)" opacity="0.9"/>
  <rect x="276" y="99" width="60" height="30" fill="var(--orange)" opacity="0.9"/>
  <path d="M254 30 A76 76 0 0 1 276 58" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M276 58 l-8 -1 M276 58 l1 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="258" y="20">Rolls counter-rotate</text>
    <text font-size="12" x="60" y="94">Round bar</text>
    <text font-size="12" x="196" y="146">Wedges press</text>
    <text font-size="12" x="278" y="150">Stepped shaft</text>
    <text font-size="12" x="17.2" y="208">No parting, no flash — 10%+ more material than die forging</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="238" y1="140" x2="230" y2="126"/>
  </g>
</svg>
```

### 一句话
Two wedge dies counter-rotate and the round bar rolls into a stepped shaft segment by segment — the flash-free king of shaft blanks.

### 使用场景
**什么时候用**
- Mass stepped-shaft blanks: gearbox shafts, camshafts, motor shafts
- Long shafts sensitive to material yield (flash-free near-net)
- Blank supply matched to later machining (finish-turning allowance left)
- Shafts needing continuous fiber lines and high fatigue resistance (flow lines follow the step transitions, uncut)

**什么时候不用**
- Parts with flange discs or non-revolved sections — die forging
- Small batches — wedge die development time and cost will not pay
- Critical shafts demanding extreme core quality — forging routes with stricter reduction management
- Hollow shafts and thin-walled parts — conventional solid CWR cannot make them; a mandrel or another route is needed

### 主线位置
当前: 1
标题: CWR flow
说明: Wedge-in, spread, size — the three wedge zones

1. Heat the bar —— medium-frequency induction to forging temperature
2. Wedge in —— the wedge-in zone cuts the locating groove
3. Spread and form —— the forming steps squeeze and extend segment by segment
4. Size —— the sizing zone trues diameter and surface
5. Cut and inspect —— separate the pieces, ultrasonic the core

### 容易混淆
- vs **Roll Forging**：wedge rolls vs segmental dies — CWR's twin rolls roll stepped shafts obliquely (special-purpose, extremely fast); roll forging's segmental cavities are general (flexible blocking); "dedicated stepped shafts go CWR, varied blocking goes roll forging". The difference is die form and product domain.
- vs **Die Forging**：continuous rolling vs one-shot cavity — CWR is flash-free, material-saving, fast (revolved stepped shapes only); die forging is shape-free (flash, dear dies); "shafts go CWR, complex bodies go die forging". The difference is shape domain and material yield.
- vs **Extrusion blocking**：rolling vs extruding — extrusion makes hollow variable sections (tube class); CWR makes solid stepped shafts; both run the "near-net blank" race. The difference is billet form.
- vs **Skew Piercing**：both are in the cross-rolling family and the billet spins between the rolls — piercing uses a plug to pierce a solid billet into a hollow tube, chasing penetration depth and wall-thickness uniformity; CWR is solid reduction, rolling a round bar into a stepped shaft. One wants to "pierce a hole through", the other to "keep the hole out".

### 选择题
A gearbox input shaft blank switches from die forging to CWR and material yield rises sharply. What material is saved?
- A. Machining allowance
- B. Die forging's flash — CWR rolls the shape segment by segment with no parting-line flash; metal between the steps is no longer "squeezed out" as waste
- C. Drilling scrap
- D. Oxidation loss
答案: B
解析: Die forging's big material loss is the flash (the band squeezed out at the parting line) — CWR has no parting and no flash, the steps rolled directly by the wedges; machining allowance is left in both (A), oxidation loss is similar in both (D).

### 接下来学什么
- [[die-forging]] —— the shape-domain contrast: die forging
- [[hot-extrusion]] —— another near-net blanking route