## 438. Projection Welding

- id: `projection-welding`
- 主题: `t4`

### 你可能会说

> Weld a nut's four corners at once — stamp four bosses first.

### 是什么
Projection welding pre-stamps bosses on the work so current concentrates through them, welding multiple points in one shot — spot welding's "multi-point edition": the industrial standard for weld nuts, harness brackets and cross-wire grids.
It suits batch fastening points welded many at a time with position guaranteed by the die; the price is that every boss has to be formed first.

### 别名
PW、Resistance projection welding、Multi-projection welding、Nut welding (the application's name)

### 正文分点
#### Principle
Small bosses are pressed into the work's surface; clamp and energize — current passes only through the boss contacts (contact resistance concentrates there), the bosses melting and forging into nuggets; several bosses weld at once, or an annular collar welds all round. "The contact is pre-made by the bosses" is the divide from spot welding: spot welding's electrodes create the contact (one place, one weld); projection welding's parts carry their own (many points at once, the electrode no longer sets position). Electrodes are flat plates (no pointed tips — low wear, shallow marks).

Why bosses at all: current entering the sheet through a flat electrode spreads over the whole contact face, yet between the two sheets only the boss tops truly touch — the current is forced through a small cross-section, so current density climbs, and the boss's own section is small too, letting resistance heat pile up both inside the boss and at the boss-to-sheet interface. The boss runs red and soft before the surrounding sheet does; projection welding deliberately lets the weakest link — the boss — melt first, then forges it flat into a nugget.

The instant the boss flattens, the current path turns from a point into a face: contact area and conducting section both jump. If the interface never got hot enough before the boss collapsed, heat vanishes and the joint comes out cold or unfused; too much current and the molten boss is squeezed out as expulsion. The window is therefore a choreography of force and current in time: pre-clamp makes contact, the force follows up during the pulse, and at the moment the boss collapses a forging force holds the faying faces together until the nugget sets.

#### Boss forms and current paths
The "boss" is not one shape; how current flows and how the nugget grows depends on it. Three common kinds:

- Stamped bosses: small domes stamped or coined into thin sheet, several to a dozen per shot. The total current divides among them, and how much each gets depends on height and contact state — uneven heights mean the tall ones melt and collapse first, the current then shifting to the rest, so multi-boss welding above all fears "boss height scatter".
- Ring collars: the boss drawn into one closed ridge, used on flanged parts such as nuts and studs. Current runs round the circumference, the fusion line is a full ring, and torsion and sealing both beat discrete spots; the price is that zinc vapour gets trapped inside the ring, so vent notches are needed.
- Wire crossings: two wires crossing, where the contact face is set by the wires' own curvature and no extra boss is needed — grilles, guards and condenser tube networks are all this class; one press of flat electrodes and each crossing welds in a shot.

#### What it makes
Weld nuts and studs (hundreds per car body — the stamping's threaded anchors; a weld nut's flange IS the ring), harness clips and brackets (multi-point at once — tempo), cross-wire grids (one shot per crossing), refrigerator condenser tubing. Volume: stamping plus a projection press runs parts per second. Its edge covers exactly spot welding's weak zone: spot electrodes aim point by point, while projection parts self-locate (wherever the boss is, it welds).

Projection welding has a further advantage: flat electrodes leave shallow, even indentation, so visible faces and anti-corrosion coatings suffer little.

"Multi-point + self-locating" is where projection welding's efficiency comes from.

#### Ring-collar nut welding is its ace
Weld nuts: the nut's flange is an annular boss, fusing to the stamping all round in one shot — a ring of welds equal to "a ring of nuggets", high torsion strength, flat back with no protrusion (body-in-white's threaded anchors all ride on it). Body practice splits: "spot welding owns structure, projection welding owns nuts" — the two resistance processes divide by object. Nut quality rides on "boss height consistency" (uneven collars melt preferentially — torsion scatter).

The collar on the nut side cannot be arbitrary: the common practice is to extrude a ring boss on the nut flange, its height matched to sheet thickness and nut size — too tall and it bears before the press lands, current taking only a few contact points; too short and it flattens before reaching the interface. During welding a locating pin on the electrode passes through the nut's thread to centre it and plugs the thread bore against spatter; the lower electrode — a flat plate or a copper block with relief holes — backs the sheet flat.

Ring welding wants the whole circle fused: leave one arc unfused and torque rides on the remaining arc — first it slips, then it fails. Collar height, sheet flatness and nut squareness set how current distributes round the circle, so incoming-part consistency matters more than the dialled parameters.

#### Parameters, electrodes and equipment
A projection welder is essentially a vertical press plus a resistance-welding transformer: the upper electrode is one flat plate (or a copper-alloy block with a locating pin and relief holes), the lower electrode backs the work, and a pneumatic, hydraulic or servo cylinder drives the force; the controller sequences the current as pre-clamp — pulse — forge — hold. The difference from spot tongs lies in force and electrode form: the total force must flatten every boss at once and is far higher than spot welding at the same thickness; face contact instead of a ball tip concentrating current means slow wear and shallow marks, but the work must sit flat on the electrode — a warped sheet turns directly into uneven force.

Read the parameters together: total current (then divided among the bosses), pulse time, total force, boss geometry and electrode area. Too little current or too short a time and the boss sets before the interface melts; too much and bosses burst, expelling metal and bruising the face; too little force leaves contact resistance unstable, while too much collapses the boss before the pulse. The order is: set force and electrode from the boss design, then walk current up on coupons from low until you find the window that "fuses reliably with least expulsion", then confirm with torque or a cross-section.

Flat electrodes fail by bruising, copper and zinc pickup and edge collapse; once they deform the force distribution changes, so water cooling and periodic dressing are mandatory. A worn locating pin lets the nut sit off-centre.

#### Materials, coatings and thickness stack-ups
Low-carbon and low-alloy steels are projection welding's home ground: the bosses are ductile and collapse predictably. Zinc-coated sheet is the body's default yet the hard case — the zinc layer melts at about 419 °C, so during the pulse it melts and vaporises first; the vapour either escapes through boss gaps or gets trapped inside a ring collar as porosity and expulsion. Zinc also picks up on the copper electrodes, changing contact resistance and force distribution. Countermeasures: vent notches in ring collars, a pre-heat pulse to condition the zinc, and higher current density for a shorter pulse.

High-strength and advanced high-strength steels are hard at the heat-affected zone: projection welding is concentrated and short, so the HAZ is narrower than in arc welding, but temper softening still occurs — the weakest spot can move from the nugget out into the base metal — and the current window is narrow. Aluminium and copper alloys conduct heat and current too well and their oxide films are unstable: bosses must be bigger and energy higher; aluminium sheet body structures therefore more often go to self-piercing riveting, adhesive bonding and laser welding. Thickness mismatch should stay modest, and the more bosses, the more the equipment is the limit.

#### Typical defects
Failure under torque: boss height short or current-time mismatched, small nuggets — torque sampling is standard acceptance (a torque wrench on sampled nuts). Expulsion: bosses too tall, force short. Deep indentation: electrode force excessive (projection's shallow-mark advantage gone). Uneven melting: multi-boss heights unequal. Acceptance: "torque sampling + peel tests" — nut torque standards are the body plant's core metric.

Sort defects by cause: too little heat gives an unfused joint; bosses too tall or force too low gives expulsion; electrode and force mismatch gives deep indentation — nearly every projection defect maps back to the three inputs of boss, force and current.

#### Quality inspection and failure criteria
A projection nugget is as invisible as a spot one; acceptance leans on destructive sampling plus process curves. For nut-type parts the core criterion is torque: tighten to the specified value without spinning, then load further and read the failure mode — the ring shears all round, the nut body breaks, or the sheet tears out; a push-out test and a peel (tearing the ring nugget off to leave a ring-shaped button) show the fused area; a metallographic section measures ring width, penetration, lack of fusion and porosity.

Rejection is traced backwards input–process–output: inputs are boss height, sheet flatness, cleanliness and coating; process is current, time and force curves plus electrode condition; outputs are ring width, penetration, indentation depth and torque. A ring nugget that has not closed, penetration so short that the interface fails flat, spatter reaching the thread, and an over-deep back mark or broken coating are the usual criteria; first-off, per-shift sampling, and re-confirmation after a lot change or electrode dressing are fixed moves.

#### Boundary: what this card covers
This card covers only resistance projection welding of steel sheet and fasteners: bosses and ring collars, parameters and equipment, coating and material difficulties, torque and section acceptance. Spot welding is its parent process ([[spot-welding]]), seam welding the resistance family's continuous form ([[seam-welding]]), stud welding swaps the nugget for an arc-drawn fastener ([[stud-welding]]); demountable threads are [[threaded-fasteners]], and aluminium-body alternatives are [[riveting]] and [[adhesive-bonding]]. This card names no standard numbers: acceptance criteria follow the product's technical specification.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Projection welding: pre-stamped bosses on the sheet, flat electrodes clamp and energize, current concentrating through the bosses into nuggets at once">
  <rect x="90" y="70" width="220" height="26" rx="3" fill="var(--brand)" opacity="0.8"/>
  <rect x="106" y="96" width="90" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="216" y="96" width="90" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M136 96 h30 l-6 -8 h-18 Z" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M246 96 h30 l-6 -8 h-18 Z" fill="var(--bg-soft)" stroke="var(--border)"/>
  <ellipse cx="151" cy="112" rx="12" ry="7" fill="var(--orange)" opacity="0.9"/>
  <ellipse cx="261" cy="112" rx="12" ry="7" fill="var(--orange)" opacity="0.9"/>
  <rect x="90" y="112" width="220" height="26" rx="3" fill="var(--brand)" opacity="0.8"/>
  <g stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="5 4" fill="none">
    <path d="M151 70 v54 M261 70 v54"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="250" y="60">Flat electrodes</text>
    <text font-size="12" x="120" y="60">Pre-stamped bosses</text>
    <text font-size="12" x="168" y="140">Nuggets at once</text>
    <text font-size="12" x="60" y="221.4">Ring-collar nut welding: projection's ace play</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="268" y1="56" x2="270" y2="66"/>
    <line x1="196" y1="146" x2="164" y2="118"/>
  </g>
</svg>
```

### 一句话
Bosses pre-stamped on the part, current funneling through them — flat electrodes weld many points at once; the nut's standard join.

### 使用场景
**什么时候用**
- Weld nuts and studs onto stampings (bodies, appliances, frames)
- Multi-point simultaneous welds (harness brackets, clips — tempo wins)
- Cross-wire welding (grilles, guards, condensers)
- Batch nuts and studs on stampings (position set by the die, several per part in one shot)
- Thin lapped sheet needing many points at once and a flat back — shallow marks

**什么时候不用**
- Single-point joins with no bosses (plain spot welding)
- Thick large parts (projection's current concentration suits thin lapped sheet)
- A gas-tight continuous seam — that belongs to seam or laser welding
- High-mix lines where points keep changing — dedicated tooling is less flexible than robot spot welding

### 主线位置
当前: 1
标题: Projection welding flow
说明: Bosses locate; many points form at once

1. Pre-stamp —— press bosses or use collared nuts
2. Align and clamp —— flat electrodes grip, bosses contact
3. Energize —— current funnels through the bosses, nuggets form
4. Forge and cool —— bosses flatten, nuggets set
5. Inspect —— torque sampling and indentation checks

### 容易混淆
- vs **Resistance Spot Welding**：electrode-located vs boss-located — spot electrodes aim one point at a time (flexible, point by point); projection parts carry their own bosses, many at once (efficient, thin lapped sheet); "spot by spot, projection by batch". The difference is contact origin and tempo.
- vs **Stud Welding (arc)**：resistance heat vs arc — stud welding draws an arc to the stud (large studs, thick parts); projection welds nuts by resistance heat (small nuts, thin sheet); "big studs arc, small nuts project". The difference is heat source and part class.
- vs **Seam Welding**：discrete points vs continuous seam — projection makes discrete nuggets (locating joints); seam welding makes continuous sealed seams (gas-tight); both are the resistance family's "electrode transformations". The difference is nugget form.

### 选择题
A four-corner bracket must weld onto a body stamping. Why projection weld (four bosses at once) over spot welding point by point?
- A. Projection current is smaller
- B. The bosses self-locate — one pulse forms four nuggets together, halving-plus the tempo, position guaranteed by the die; spot welding re-aims its electrodes point by point
- C. Projection welding needs no electrodes
- D. Projection nuggets are bigger
答案: B
解析: "Multi-point at once + self-location" is projection's tempo crush of spot welding (the stamping line's ledger); flat electrodes still exist (C), nugget size is set by boss design (D), and instantaneous current is actually larger (A wrong).

### 接下来学什么
- [[spot-welding]] —— projection's parent: resistance spot welding
- [[seam-welding]] —— the family's continuous version: seam welding
- [[stud-welding]] —— arc-drawn stud fastening: stud welding
