## 410. Resistance Seam Welding

- id: `seam-welding`
- 主题: `t4`

### 你可能会说

> The fuel tank must hold gas — roll a sealed seam with the wheels.

### 是什么

Seam welding replaces spot-welding electrodes with rotating wheel electrodes, letting the spots overlap continuously into a sealed weld — fuel tanks, vessels and radiators get their gas-tight seams from it. It is spot welding made continuous: the heat is still the resistance heat of the contact resistance, the electrodes become rolling copper wheels, and the work feeds through continuously. What it solves is not "a stronger weld" but "a continuous, leak-free weld."

### 别名
Roll welding、Roller welding、Resistance seam welding

### 正文分点
#### Principle
Spot welding's rod electrodes become two rotating wheels (copper-alloy discs); the work passes between them: current crosses the wheel-work contact intermittently or continuously, laying a string of head-to-tail overlapping nuggets — spots overlapped until "no spot is visible" is a continuous sealed seam. The rhythm of force and current decides the seam's form: wide pitch (low overlap) leaks; high overlap seals. "Spot welding, made continuous" summarizes all of it — same resistance heat, electrodes become wheels, spots become a seam.

The life of a nugget is tied to wheel speed: roll too fast and the nugget is carried out of the heating zone before it grows, cooling into a "half-cooked" spot; roll too slow and heat piles up locally until the thin sheet burns through. The copper wheels conduct heat well and are water-cooled inside, carrying away much of the heat on the sheet surface, so the nugget sits at the sheet interface; adjacent nuggets must overlap head to tail — if any stretch of the interface is merely in contact and never melted, gas has a path.

#### Current path: shunting and the welded stretch
The seam-welding current circuit is upper wheel → upper sheet → faying interface → lower sheet → lower wheel. The wheels always rest on a stretch of seam already welded: besides the new spot being formed, current also flows straight through the welded seam behind the wheel — that is shunting. The welded zone has low resistance, and the shunted fraction grows as the seam lengthens and the sheet conducts better; the current actually used for a new nugget is therefore below the set value, and seam welding usually runs a notch higher current than spot welding of the same thickness. Shunting also constrains lap width — the wider the lap, the larger the bypass path, the harder to penetrate, and the more material is wasted.

#### Three current modes: continuous, intermittent, step
By how current is applied, seam welding has three modes. Continuous seam welding: current flows all the time and the wheels roll at constant speed, nuggets joining into one line; heat input is high and it is the fastest, suited to thin sheet. Intermittent seam welding (pulsed seam welding): current switches on and off on a cycle while the wheels keep rolling; each pulse makes one nugget and the spot pitch is set by "roll speed × pulse period"; heat input is lower, distortion smaller and wheel life longer, making it the commonest mode for thin-sheet sealed seams — provided the controller can trigger pulses in step with wheel rotation. Step seam welding: the wheels stop, current flows, force holds, then the work advances one pitch; the nugget solidifies under static pressure, giving the most stable quality, and it suits thick plate and aluminium, at the cost of slow cycle time.

#### Key parameters and typical magnitudes
The parameters are current, wheel force and roll speed (or pulse frequency); change one and the other two must follow. Thickness is mostly thin-sheet lap (commonly a few tenths of a millimetre up to two or three millimetres, typical magnitude); current from thousands to tens of thousands of amperes (typical magnitude); wheel force from hundreds to thousands of newtons (indicative); roll speed from a few tenths to a few metres per minute (indicative), with doubled speed roughly halving the heat input per unit seam length; the nugget overlap ratio of a sealed seam is usually 30–50% (typical magnitude). These numbers are only a starting point: parameters are set on process coupons — weld a stretch of the same material, thickness and surface condition, peel and leak test it, then lock the values into the welding procedure; a new batch, coating or wheel needs a fresh first-piece confirmation.

#### Wheel electrodes: material, cooling and dressing
The wheel is both electrode and pressure roll: it must conduct current and heat, resist wear and resist softening at temperature, so a copper alloy such as chromium-zirconium copper is common; conductivity and hardness pull against each other, which makes the wheel a consumable rather than permanent tooling. Water cools the wheel inside; insufficient cooling lets the rim anneal and flatten, the contact area grows, current density falls, and the seam runs cold. Daily care is dressing: zinc pickup (galvanized sheet), aluminium pickup or burned pits make contact resistance unstable, bringing spatter, marks and virtual spots; dressing turns the rim back to its original width and radius. A narrow rim gives high current density, deep penetration and deep marks; a wide rim gives a shallow, wide nugget. The two wheels must be aligned; eccentricity makes one side of the seam press deeper than the other.

#### What it makes
Sealed seams of lapped thin sheet: fuel tanks, water tanks, radiators, extinguisher bottles, food cans, bellows, lithium battery cases. Thickness tenths to a few millimeters (thin sheet mainly — wheel force and current transmission want it). Efficiency: continuous through-type welding, fast (tens of millimeters of seam a second). Limits: only straight or circumferential lap seams the wheels can roll (longitudinal and ring seams need dedicated machines), monolithic structures (not spots) — "seams a wheel can roll" is its geometry. Quality core: seam overlap ratio and leak testing (water pressure or gas-tight tests verify directly).

Its value is not an upper bound on strength but sealing reliability and cycle time: one seam in a single pass, no filler wire, no shielding gas, no arc fume; the price is two-sided contact, a lap flange and indentation marks on the surface.

#### Lap and structural design
Seam welding only joins lap seams. The first design task is the lap flange: its width must take the wheel path, the edge margin and the heat-affected zone (HAZ) — too narrow and the sheet edge collapses, spatters or burns through; too wide and material is wasted and shunting grows. Second, leave a wheel channel: both faces must admit a wheel, so a closed cavity needs an opening or the seam must sit on the outer edge; a structure accessible from one side only cannot be seam welded and must move to laser welding or brazing. Third, the thickness stack: two equal sheets are the most stable; with unequal thickness the nugget shifts to one side, the thin sheet burns through easily and the thick one may not penetrate. Fourth, surface condition: oil, rust and coating all change contact resistance, so clean before welding.

#### Tuning the process window: the current–force–speed triangle
On the shop floor, fix force and speed first, then move current: too little current or too high a speed gives a small nugget with insufficient overlap — the seam looks continuous and leaks on the first pressure test, the most dangerous case because the appearance is almost normal; too much current or too slow a speed gives spatter, burn-through and warping, with thin sheet especially sensitive. The signal of low force is spatter and contact arcing; of high force, deep marks and dented sheet. Tuning order: find the current floor that penetrates stably on coupons → slow down or raise pulse frequency to lift the overlap ratio → confirm with a leak test → then back the current down to find the centre of the window.

#### The verification logic of gas-tight seams
Seam-welded parts (tanks, vessels) do not accept by "sampling and peeling" — the whole part takes a water-pressure or gas-tight test: does the seam leak, one measurement answers. That is the biggest difference from spot welding's nugget peeling: spot welding judges "points", seam welding judges "the continuity of the whole seam". The shop floor watches "wheel condition" — worn working faces, zinc pickup (galvanized sheet) directly break the seam; wheel dressing is routine maintenance.

A whole-part leak test answers only whether it leaks, not whether it is strong enough. Production therefore runs two tracks: destructive coupons are peeled to see whether nuggets form one continuous line and whether the fracture runs in the base metal or along the interface (base-metal tearing means good fusion), plus a macro-section to measure overlap and penetration; the whole part gets an air or water pressure test, and battery cases may use helium mass-spectrometry leak detection. The criteria are layered: appearance, sealing (the leak-rate threshold follows the product technical specification, per the document), strength, microstructure.

#### Typical defects
Leaks: insufficient overlap or one virtual spot — pinhole leaks along the seam. Burn-through: overcurrent melting holes in thin sheet. Wheel marks: excessive force or eccentric wheels, over-deep spiral indentations. Seam mismatch: the two sheets feed out of step. Seam defects concentrate in "broken continuity" — anything that would make one spot virtual (dirty surface, worn wheel, current fluctuation) scraps the whole seam.

The mechanisms fall into three groups: too little heat (low current, high speed, large shunting, wide fit-up gap, dirty surface) → lack of fusion, virtual spots, leaks, with an appearance that may be perfectly normal; too much heat (high current, low speed, failed cooling) → burn-through, spatter, warping; mechanical misalignment (eccentric wheels, feed wandering) → mismatch and uneven width. Read back from the defect and its variation along the seam: a uniformly leaking seam points to the parameters, a local pinhole to oil or gap.

#### Boundary: what this card covers
This card covers resistance seam welding only: thin-sheet lap, wheel electrodes, the three current modes, wheels and the process window, leak verification and defects. Spot welding belongs to [[spot-welding]]; projection welding and stud welding are resistance-welding family but not seams, see [[projection-welding]] and [[stud-welding]]; laser sealed seams to [[laser-welding]]; brazing to [[brazing]]; solid-state routes to [[friction-stir-welding]] and [[ultrasonic-welding]]. No standard numbers are given here: procedure qualification, weld quality grading and leak-rate thresholds follow the product technical specification and current standard documents; figures tagged "typical magnitude" or "indicative" are scale references, not acceptance values.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Seam welding: a pair of rotating wheel electrodes carry the sheet forward continuously, spots overlapping into a continuous gas-tight seam">
  <circle cx="200" cy="76" r="42" fill="none" stroke="var(--brand)" stroke-width="4" opacity="0.85"/>
  <circle cx="200" cy="188" r="42" fill="none" stroke="var(--brand)" stroke-width="4" opacity="0.85"/>
  <rect x="70" y="118" width="260" height="14" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="70" y="132" width="260" height="14" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--orange)" opacity="0.9">
    <ellipse cx="140" cy="132" rx="8" ry="6"/><ellipse cx="158" cy="132" rx="8" ry="6"/>
    <ellipse cx="176" cy="132" rx="8" ry="6"/><ellipse cx="194" cy="132" rx="8" ry="6"/>
    <ellipse cx="212" cy="132" rx="8" ry="6"/><ellipse cx="230" cy="132" rx="8" ry="6"/><ellipse cx="248" cy="132" rx="8" ry="6"/>
  </g>
  <path d="M320 124 h26 M334 116 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <path d="M124 38 A44 44 0 0 1 152 44" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="252" y="44">Wheels (spinning)</text>
    <text font-size="12" x="96" y="100">Sheet feed</text>
    <text font-size="12" x="86" y="176">Spots overlap → gas-tight</text>
    <text font-size="12" x="330" y="146">→ forward</text>
    <text font-size="12" x="60" y="221.4">Spot welding, chained: tanks, vessels, radiators</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="98" y1="94" x2="140" y2="114"/>
    <line x1="96" y1="172" x2="134" y2="140"/>
  </g>
</svg>
```

### 一句话
The wheels roll and the spots pile one onto another into a seam — fuel tanks and vessels' gas-tight welds all ride on it; what it sells is continuity, not single-spot strength.

### 使用场景
**什么时候用**
- Gas/water-tight seams of lapped thin sheet: fuel tanks, vessels, radiators, battery cases
- Continuous automated welding of barrel body seams and end-cap ring seams
- Volume thin-wall containers: food cans, chemical drums, extinguisher bodies
- Bellows and liquid-storage vessels — rotary or long straight sealed parts
- Sealed seams in coated thin sheet — with wheel dressing and process trials

**什么时候不用**
- Structures where spot strength suffices — spot welding is faster and cheaper
- Complex 3D curved surfaces — the wheels cannot roll there
- Thick high-strength plate — limited penetration; fusion welding instead
- Closed structures accessible from one side only — the wheels cannot reach in
- Aluminium and copper thin sheet of high conductivity — heavy shunting, narrow window

### 主线位置
当前: 1
标题: Seam welding flow
说明: The wheels roll; spots chain into a sealed seam

1. Lap and clamp —— two sheets lapped, the feeder locates them
2. Align the wheels —— set wheel force and position
3. Weld on the roll —— current pulses overlapping, the work feeds evenly
4. Seam forms —— nuggets overlap continuously, the seal completes
5. Leak test —— whole-part water pressure or gas-tight test

### 容易混淆
- vs **Resistance Spot Welding**：spots vs seam — spot welding makes discrete points (structural joins); seam welding makes continuous seams (seals); a tank's seams, a body's spots. The difference is electrode form and sealing demand.
- vs **Brazed Seams**：seam welding melts the base metal into a metallurgical seam (strong); brazing flows filler into the joint (weaker but joins dissimilar metals); high-strength vessel seams weld, radiator assemblies braze. The difference is what melts and strength.
- vs **Laser Welding**：wheels vs beam — seam welding is bound by wheel geometry (seams a wheel can roll); laser welds continuous sealed seams along any path (body laser seams replacing some seam welding); laser's per-meter cost is higher but its path is free. The difference is path capability and cost.
- vs **Friction Stir Welding**：both "make a seam that does not leak", but friction stir welding does not melt the base metal — the pin stirs it into a seam by plastic flow, suited to thick aluminium plate and long straight seams, though it needs a rigid backing anvil and fixture; seam welding melts nuggets and needs two-sided contact. The difference is solid vs liquid state and material domain.

### 选择题
Why do radiators and fuel tanks use seam welding rather than spot welding plus sealant — the root reason?
- A. Seam welding needs no quality inspection
- B. Overlapping nuggets form a metallurgically continuous sealed seam — gas-tightness is guaranteed by the weld itself, not by auxiliary sealing materials
- C. Seam welding is cheaper than spot welding
- D. Seam welding can weld thick plate
答案: B
解析: Sealing is seam welding's reason to exist — overlapping nuggets are "the material's own continuous seal"; gaskets and glue age and fail, metallurgical seams do not; spot-plus-sealant adds a step and an aging risk; cost and thickness are not the deciders (C, D).

### 接下来学什么
- [[spot-welding]] —— seam welding's foundation: spot welding
- [[laser-welding]] —— the one-side, free-path answer for sealed seams
- [[brazing]] —— the low-temperature sealing route that fills the joint by capillary action
- [[projection-welding]] —— also resistance welding, but it welds projections, not seams
- [[friction-stir-welding]] —— the solid-state answer for sealed seams: friction stir welding
