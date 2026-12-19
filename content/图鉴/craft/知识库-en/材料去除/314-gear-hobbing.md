## 314. Gear Hobbing

- id: `gear-hobbing`
- 主题: `t3`

### 你可能会说

> Spur and helical gears at volume — a hob cuts one in seconds.

### 是什么
Gear hobbing meshes a worm-like hob with the blank at a fixed ratio, generating the tooth form continuously — the mainstay of external spur and helical gears, the most efficient of gear-cutting processes.
It puts a meshing gear pair on the machine: the hob plays the worm, the blank plays its mate — except the worm is gash-cut and ground into cutting edges, eating the tooth space out as it meshes. One clamping, one continuous pass round the whole blank.

### 别名
Hobbing、Hob milling、Generating-type gear cutting (the principle class)

### 正文分点
#### Principle
The hob is a worm relieved with gashes, its tooth profile that of a rack; the hob "mills" the blank while both rotate in strict ratio (one hob turn, one blank tooth) — the hob's rows of teeth sweep past, enveloping the involute. "Tool and part turning in ratio" is generation: the form is not pressed in by the tool's shape but enveloped from countless tool positions, so one standard hob cuts any tooth count at its module. Helical gears add a differential (or NC axis interpolation) to rotate the blank into the helix.

Think of the envelope as photography: every fraction of a hob turn exposes the tooth profile at one tool position; countless positions stack up, and what remains is the tooth form. So profile accuracy depends not on one edge shape but on the linkage ratio, the hob's accuracy and the machine's rigidity — drift in any of them tilts the involute.

#### What it makes
Rough and finish of external cylindrical gears: spur, helical, crowned, small-taper; racks (hobbing's special case); sprockets and splines (with the right hobs). Modules from tenths of a millimeter to tens. Precision: hobbing reaches the mid-high grades (shaving and grinding above); tooth surfaces mid-roughness. Efficiency: continuous cutting, one pass — a medium gear in minutes, the efficiency champion of gear cutting. Limits: internal gears cannot hob (the tool cannot enter), teeth beside shoulders are hard (retract space), and precision tops out below grinding.

In volume terms, hobbing owns "one gear, tens of thousands of pieces": transmission and axle gears, motor-shaft gears, reducer gears, agricultural and construction-machinery gears are all hobbing country.

#### Generation versus forming
Gear cutting's two schools: generation (hobbing, shaping, shaving) — tool and work mesh in ratio, the form enveloped, one tool any count; forming (form milling, form grinding) — the tool's edge IS the tooth space, indexed tooth by tooth. Generation gives consistency, efficiency and generality; forming gives profile-modification freedom (form dominates in grinding). Read this divide and gear-process selection falls into place.

The divide also sets the economics: forming drops the linkage, so the machine is simple and rigid, but every change of tooth form needs a new or reshaped cutter — fit for one high-volume product; generation's machine is costly and the setup involved, but one standard tool covers all counts, fit for many variants. Ask first how many variants, then what precision grade.

#### Typical defects
Profile error: hob wear or blank eccentricity, flanks off-involute — judged by single-profile testers or gear measurement centers. Lead error: differential or feed trouble, teeth skewing across the width. Base-tangent variation: blank geometric eccentricity, uneven tooth thickness. Digging and chatter: unsteady feed or weak arbor. Gear quality walks professional measurement (profile, lead, pitch, runout — the big four), the biggest equipment difference between gear shops and ordinary machine shops.

Troubleshooting splits three ways — blank, machine, tool: profile and thickness problems first check blank eccentricity and hob wear; lead problems first check the differential and axial feed; chatter and digging first check arbor rigidity, clamping and cutting data. Only after all three do you question the measuring instrument's calibration.

#### Inside the hob
At heart it is a worm: gashes milled at an angle across the thread, their intersection with the thread forming rows of teeth, rake and clearance produced by relieving. By starts, a single-start hob cuts one tooth per revolution while a multi-start cuts several, multiplying the feed — but a multi-start hob's lead error maps straight onto the gear's lead, so high precision stays with single-start. By build there are solid, inserted-blade and shell types; large-module hobs go inserted or indexable to save tool material.

Hob accuracy grade, gash count and lead angle all shape the teeth: fewer gashes mean a heavier chip per tooth and harder chip evacuation, more gashes mean thin, less rigid teeth; the lead angle sets how far the arbor is tilted at setup. Roughing and finishing take different hob grades; a dull hob is reground on the rake face only and measured again afterwards.

#### Ratio and differential
"Turning in ratio" means: one turn of a single-start hob, one tooth of the blank — the ratio is one over the tooth count; an n-start hob cuts n teeth per turn, so the ratio is n over the count. The generating train (change gears or an electronic gearbox) holds it; a ratio error spreads into pitch error, which is why a hobber asks far more of its train and its setup than an ordinary milling machine.

Helical gears add a motion: as the hob feeds axially along the face width, the blank turns a little extra, set by helix angle and feed — that extra rotation is the differential. Old machines use differential change gears; CNC hobbers compute it across axes in an electronic gearbox, so changing the helix angle is a parameter edit, not a gear change. Linkage faults read clearly: cumulative pitch error, skewed lead, regular ripples across the flank.

#### Clamping and setup
Clamping locates the blank first: bore or OD on an arbor, centres or a chuck at both ends, radial runout held to a very small magnitude (per workpiece accuracy, indicative). Blank eccentricity turns straight into uneven tooth thickness and runout — no hob can save it.

Setup has three parts: centring — the hob's mid-plane must pass through the blank's axis, or the profile goes asymmetric; timing — a hob gash must line up with the blank's tooth space so thickness stays even; centre distance — set with the hob and blank pitch circles tangent, the sum of their pitch radii; too wide thins the teeth, too narrow thickens them. Cut one or two trial pieces, check base-tangent length or span measurement, and start the batch once thickness is in tolerance.

#### Cutting data and coolant
Cutting speed is the hob's peripheral speed, set mainly by workpiece and hob materials: HSS hobs on ordinary steel run in the tens of metres per minute as a typical magnitude, carbide a tier above, actual values varying with material and coating (indicative; the tool maker's tables govern). Axial feed is how far the hob advances per blank revolution — coarse work takes more, finishing less; small modules cut to full depth in one pass, large modules in two or three.

Coolant and chip evacuation decide the day: wet cutting flushes chips, carries heat away and keeps the flank steady; dry cutting uses compressed air and coatings, skips coolant handling and runs faster, but asks more of machine protection and chip removal. Chips that cannot leave pack in the gashes and score the flank — the commonest non-tool failure in a hobbing shop.

#### Hob wear and shifting
Wear lands on the flank face; past a point the profile leaves the involute, roughness worsens and cutting force climbs. Shop criteria are flank wear-land width and flank quality, limits set by tool and workpiece (indicative) — then regrind or change.

A hob can also be shifted along its own axis: a small axial step brings fresh teeth into the cut, spreading wear over the full length and stretching life between regrinds — standard practice on long face widths. The shift must dodge the hob's periodic errors, or the hob's manufacturing error is copied onto the flank as ripples. Regrinding touches only the rake face; afterwards profile and thickness are measured again and the hob reset on the machine.

#### Precision grades and the heat-treat chain
Hobbing is soft cutting: the form is cut before heat treatment. Gear accuracy is graded on the international flank-tolerance system (ISO 1328, with GB/T 10095 as its Chinese counterpart), where hobbing holds a mid-to-upper grade steadily; higher grades go to shaving, grinding or honing. The four inspection items are profile, lead, pitch and runout, measured in one clamping on a gear measuring centre.

The classic chain is "hob — shave — heat — grind": hobbing cuts the form and leaves stock, shaving micro-corrects before heat, heat treatment (case carburising and hardening, etc.) distorts, and grinding restores the hard flank to grade. Grinding stock follows distortion and grinding capability, typically a few tenths of a millimetre (indicative). Shorter chains — "hob — heat — grind" and "hob — shave" — serve high-precision hard-flank gears and cost-sensitive mid-precision gears respectively.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hobbing: the worm-like hob and blank counter-rotate in ratio, the tooth form generated continuously">
  <circle cx="238" cy="122" r="56" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <g stroke="var(--gray-4)" stroke-width="2">
    <path d="M238 66 v10 M238 168 v10 M182 122 h10 M284 122 h10 M198 82 l7 7 M271 155 l7 7 M278 82 l-7 7 M205 155 l-7 7"/>
  </g>
  <g transform="rotate(-14 148 74)">
    <rect x="92" y="58" width="112" height="32" rx="8" fill="var(--brand)" opacity="0.85"/>
    <path d="M100 58 q10 16 0 32 M120 58 q10 16 0 32 M140 58 q10 16 0 32 M160 58 q10 16 0 32 M180 58 q10 16 0 32" fill="none" stroke="var(--surface)" stroke-width="2.4" opacity="0.9"/>
  </g>
  <path d="M96 26 A30 30 0 0 1 124 22" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M124 22 l-8 1 M124 22 l-2 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M304 92 A40 40 0 0 1 306 142" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M306 142 l-8 -2 M306 142 l1 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="60" y="16">Hob (worm-like)</text>
    <text font-size="12" x="300" y="126">Gear blank</text>
    <text font-size="12" x="86" y="206">Turning in ratio: one hob turn, one tooth</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="80" y1="22" x2="96" y2="34"/>
    <line x1="298" y1="120" x2="290" y2="122"/>
  </g>
</svg>
```

### 一句话
A worm-like hob and the blank turn in ratio — continuous generation, gear cutting's most efficient door.

### 使用场景
**什么时候用**
- External spur and helical gears at any volume: transmission gears, reducers, sprockets
- Where cutting efficiency leads (hobbing is first)
- As shaving/grinding's upstream: hob the form, leave the stock
- Multi-variant production at one module: a standard hob covers any tooth count

**什么时候不用**
- Internal gears — shaping or broaching
- Teeth against shoulders — no retract room; shape them
- Top precision (aerospace) — hob, then grind to collect
- Already-hardened flanks — beyond the tool; grind instead
- One-off repair — setup outweighs cutting; mill instead

### 主线位置
当前: 1
标题: Hobbing flow
说明: Set — mesh — cut; continuous generation

1. Clamp the blank —— arbor located, runout checked
2. Set —— hob-to-blank center distance and axial position set
3. Generate —— hob and blank in ratio, axial feed cutting the full width
4. Reverse pass —— two strokes complete the profile (large modules)
5. Inspect teeth —— profile, lead and pitch checks; on to shaving/grinding or heat

### 容易混淆
- vs **Gear Shaping**：tool form and motion — the hob spins continuously (efficient, any width); the shaper strokes (internal gears and shoulder-side teeth, slower); external gears hob fast, internal and shouldered shape. The difference is tool motion and reach.
- vs **Form Milling**：generation vs forming — hobbing envelops the form (one tool, any count); form cutters press the space directly (indexed tooth by tooth, precision bound by tool form); volume gears all generate. The difference is where the tooth form comes from.
- vs **Gear Shaving**：hobbing cuts (with stock); shaving finish-cuts (micro-truing profile and lead, lowering roughness); "hob — shave — heat — grind" is the high-precision chain. The difference is sequence position and precision tier.
- vs **Gear Grinding**：hobbing cuts soft, grinding grinds hard — hobbing forms before heat treatment, grinding collects precision after it, and the top grade is grinding's to hold. The difference is hardness state and precision ceiling.

### 选择题
Why can one hob cut any tooth count at its module?
- A. The hob's teeth adjust on the machine
- B. Generation links tool and part by ratio, the form enveloped — tooth count only changes the ratio, never the tool form
- C. The hob is elastic and deforms
- D. Tooth count has nothing to do with the tool, by coincidence
答案: B
解析: Generation simulates a meshing gear pair — change the ratio and the count changes, the envelope principle untouched; forming must match a cutter to every count (the schools' divide); hobs are rigid tools (C wrong).

### 接下来学什么
- [[gear-shaping]] —— the answer for internal and shouldered teeth: gear shaping
- [[broaching]] —— even faster gear making: broaching
- [[gear-shaving]] —— soft-flank finishing before heat: gear shaving
- [[gear-grinding]] —— top precision after hardening: gear grinding
