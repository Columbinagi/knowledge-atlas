## 436. Plasma Arc Welding (PAW)

- id: `plasma-arc-welding`
- 主题: `t4`

### 你可能会说

> Weld one side, form both — plasma's keyhole punches through.

### 是什么
Plasma Arc Welding squeezes the arc through a nozzle orifice into a "plasma arc", welding deep with higher energy density — TIG intensified: a stiffer arc, deeper penetration, stronger punch. Compression gathers the spread arc heat into one slim column — an energy density a tier above a free arc, so penetration grows and arc length turns forgiving. Its signature is keyhole mode: the arc pushes through the pool into a through hole, metal flows around it and freezes behind, and one pass forms both faces at once. The price is more complex equipment, higher heat input than laser, and more distortion.

### 别名
PAW、Plasma welding、Keyhole/melt-in plasma (by mode)、Micro-plasma welding、Variable polarity plasma arc (VPPA, the aluminum variant)

### 正文分点
#### Principle
TIG's free arc passes through a water-cooled nozzle's narrow orifice — squeezed mechanically (orifice effect), thermally and electromagnetically into a "stiff plasma jet": small section, high energy density, strong directionality; shielding argon rings the pool from the outer nozzle. Compression's direct gains: deep penetration (keyhole mode — the plasma punches through the part, metal flowing around the hole and solidifying behind, one pass through a whole layer, like laser's deep fusion), arc-length insensitivity (a stiff arc barely notices length wander — forgiving by hand), stability even at low current (micro-plasma welds tenths-of-a-millimeter foil). "Pinch the arc thin and stiff" is the whole of it.

Each of the three constrictions does its share: the nozzle orifice cinches the column's cross-section (mechanical constriction), the water-cooled nozzle chills the gas at the wall so conduction stays in the hot central channel (thermal constriction), and the current's own magnetic field pinches the column inward (electromagnetic constriction). Stack the three and current density and temperature both climb — arc voltage is higher and the column stiffer.

Starting happens in two stages: a pilot arc first ignites by high frequency between electrode and nozzle, then the arc root transfers to the workpiece (transferred arc: workpiece positive, electrode negative) and the nozzle drops out of the circuit, left only to constrict — so the process can strike without touching the part. The torch carries two gas streams: the inner "plasma gas" leaves through the orifice and constrains the column, the outer "shielding gas" covers the pool; gas type and flow are set separately.

#### What it makes
Deep and precise at once: stainless and titanium tube deep welds (keyhole one-pass — a tier faster than TIG), fine foil welding (micro-plasma — sensor diaphragms, bellows), overlay (plasma powder welding — wear layers' mainstream), quality fusion beyond cutting. Materials overlap TIG's (stainless, titanium, nickel alloys, copper too — copper's conduction makes the stiff arc even handier). "Everything TIG does, faster and stiffer; the deep fusion TIG cannot, plasma does" is its niche.

Concretely: orbital root passes on heat-exchanger tubes and tube sheets, fine sealing of bellows and capsules (micro-plasma). What they share is a joint that must penetrate in one pass and form on the back, at a volume too small to justify a laser line. In new-energy-vehicle manufacturing it is not a high-volume workhorse — bodies belong to spot, laser and MIG welding, batteries to laser; it shows up mostly on small-batch stainless and titanium lines, hermetic seals on sensors and actuators, valve overlays, prototypes and repairs.

#### Keyhole versus melt-in
Melt-in: the arc melts but does not pierce (shallow, TIG-like — thin fine work). Keyhole: the arc pierces the part, the pool flowing around the hole and solidifying behind (one side welded, both formed — medium plate in one pass, far faster than TIG's multi-pass). Keyhole stability is the craft's core — the triangle of current, plasma gas and speed; lose the hole and you burn through or fail to penetrate. "Can you stand up a keyhole" is the watershed between PAW and TIG.

The keyhole stands because two forces balance: the dynamic pressure of the arc and plasma gas pushes liquid metal aside and down, while surface tension and the pool's own weight push back. The thicker the plate and the heavier the pool, the more push is needed — that is where keyhole mode's thickness ceiling (a few millimetres, typical order, indicative) comes from.

The keyhole is dynamically stable: the front pushes metal aside, the side walls melt, metal behind swirls in and freezes, and the hole travels with the torch. Travel too slowly and the hole keeps widening until it burns through; too fast and it never establishes, leaving penetration short; unstable plasma gas or a worn nozzle makes the hole open and close in cycles and roll gas into the weld — most centreline porosity starts here.

#### Three working modes: micro-plasma, melt-in, keyhole
By current and the way it penetrates, PAW comes in three tiers; pick by plate thickness and whether both faces must form in one pass. Micro-plasma: current from fractions of an ampere to the teens (typical order); the arc is pinched small and steady — TIG's arc wanders at such low current, micro-plasma still holds; it welds foil, diaphragms and bellows from tenths of a millimetre to about a millimetre (indicative), with a tiny HAZ. Melt-in: tens to just over a hundred amperes, melting without piercing, a narrower weld than TIG and a more forgiving arc length. Keyhole: hundreds of amperes with more plasma gas, the arc pressing through the pool and penetrating a few millimetres in one pass — one pass replacing several TIG passes. The three tiers are not a switch: they are where the combination of current, gas flow, travel speed and nozzle lands.

#### The parameter triangle and process window
The core parameters are current, plasma-gas flow and travel speed, plus nozzle height (arc length). Current sets penetration and hole size; too much and the hole is forced wide, spatter and undercut come with it. Plasma-gas flow sets how stiff the arc is: too little and the arc cannot hold itself and tends to lay onto the nozzle wall (double arcing); too much and the flow turns turbulent, rippling and blowing the pool. Travel and current must be tuned as a pair — change one alone and the usual result is a jump from lack of penetration straight to burn-through. Nozzle height is held by arc-voltage feedback (AVC): a rising arc voltage means the nozzle is too far or the orifice has worn; the first is fixed by lowering the height, the second by changing the nozzle — arc-voltage drift at fixed parameters is an early signal of nozzle wear.

Typical orders (indicative): plasma gas of a few litres per minute, shielding gas in the teens, keyhole travel of one to two hundred millimetres per minute; heat input estimated as Q≈60·U·I/v, so 200 A, 30 V, 150 mm/min gives about 2.4 kJ/mm (calculated) — an order of magnitude above laser, which is also why distortion is larger. Tune by setting current and plasma gas from plate thickness, finding the lowest current that still stands a keyhole, then trimming penetration with travel and polishing with pulsing and gas mix.

#### Torch, nozzle and gas lines
The electrode is tungsten (pure or oxide-doped grades), its tip recessed inside the orifice (setback): too little setback and the arc root sits outside the orifice, burning the nozzle quickly; too much and arc voltage climbs and starting gets hard. The nozzle is a water-cooled copper part; its orifice diameter sets the degree of constriction and the thickness it can weld. Consumable care is daily work: a burned orifice grows and turns oval, constriction degrades, penetration drops and arc voltage drifts; spatter or tungsten vapour on the inner wall disorders the flow and invites double arcing; cooling water cut off for tens of seconds can burn a nozzle through. Gas lines follow the same discipline as TIG: two streams set separately, lines leak-checked, purity and nozzle cleanliness controlled, and argon back-purge behind titanium and stainless.

#### Materials and metallurgy
The material family overlaps TIG's, leaning toward what can take a keyhole: austenitic stainless (lines and vessels; a little hydrogen in the plasma gas raises heat power and wetting), titanium and its alloys (aerospace, medical), nickel alloys, copper and its alloys (conduction too fast — the stiff arc and helium make up the heat), reactive metals such as zirconium, aluminium (the keyhole is hard — the variable-polarity VPPA route, whose reverse half-cycle cathodically cleans the oxide), and carbon and low-alloy steels (usually less economical than TIG roots). Metallurgically it goes "deeper" than TIG: the keyhole pool is deep and freezes fast, the weld is narrow and parallel, the HAZ narrower than multi-pass TIG; autogenous welds take their composition from the base metal, and filler is matched to base metal and service. Hydrogen in the plasma gas raises heat power but is forbidden for hydrogen-hungry metals such as titanium and zirconium, and must be assessed for some steels; helium in the shielding gas raises voltage and heat power for thick copper and aluminium.

#### Typical defects
Burn-through: the keyhole destabilizes and grows (energy high or speed slow). Lack of penetration: the hole never establishes (current or gas short). Undercut: arc too stiff, speed too fast. Double arcing (the arc splitting to the nozzle): worn nozzle or gas mismatch — an equipment-damage signal. Parameters orbit "current — plasma gas — travel"; nozzle condition is maintenance's focus (a burned orifice changes the arc itself).

A few more of its own: strings of porosity along the centreline are the keyhole opening and closing in cycles and rolling gas in (unstable plasma gas, worn nozzle); tungsten inclusions come from the electrode touching the pool or burning back; lack of fusion shows up on thick multi-pass joints and groove sidewalls; a keyhole not properly filled at the end leaves shrinkage and crater cracks — the finish needs current and plasma gas to slope down, with wire added to fill the hole when needed. Inspection follows the technical agreement: appearance and root formation, penetrant for the surface, radiography or ultrasonic for the interior and penetration, helium leak or hydrostatic tests on gas-tight parts. The parameter window is narrow: combinations not covered by the procedure qualification cannot go straight onto the line.

#### Scope
Scope: this card covers the three PAW modes, the mechanics that keep a keyhole standing, the parameter triangle, torch consumables and defect criteria. The free-arc contrast belongs to [[tig-welding]], high-energy beams to [[laser-welding]] and [[electron-beam-welding]], the same arc used to cut to [[plasma-cutting]], plasma powder overlay to [[hardfacing]], and the laser-arc hybrid to [[laser-hybrid-welding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Plasma arc welding: the arc compressed through the nozzle orifice into a high-density plasma, piercing the part into a keyhole, one side welded and both formed">
  <rect x="176" y="18" width="48" height="40" rx="4" fill="var(--gray-4)" opacity="0.5"/>
  <path d="M184 58 h32 l-8 16 h-16 Z" fill="var(--brand)" opacity="0.85"/>
  <rect x="80" y="136" width="240" height="26" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M192 74 L197 160 L207 160 L208 74 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M193 160 q7 8 14 0" fill="none" stroke="var(--orange)" stroke-width="3" opacity="0.8"/>
  <rect x="196" y="162" width="8" height="14" fill="var(--orange)" opacity="0.6"/>
  <g stroke="var(--orange)" stroke-width="1.6" fill="none" opacity="0.8">
    <path d="M214 148 q14 -4 20 -14 M186 148 q-14 -4 -20 -14"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="240" y="34">Torch (orifice)</text>
    <text font-size="12" x="246" y="86">Arc pinched stiff</text>
    <text font-size="12" x="66" y="126">Workpiece</text>
    <text font-size="12" x="238" y="192">Keyhole · both faces</text>
    <text font-size="12" x="60" y="221.4">TIG intensified: denser energy, deeper fusion</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="258" y1="30" x2="226" y2="42"/>
    <line x1="258" y1="82" x2="216" y2="92"/>
    <line x1="262" y1="188" x2="222" y2="164"/>
  </g>
</svg>
```

### 一句话
The nozzle squeezes the arc into one stiff plasma column — deeper fusion, one side welded and both faces formed. The price is complex equipment, consumables to maintain, and more distortion than laser.

### 使用场景
**什么时候用**
- Medium stainless/titanium tube deep welds (keyhole, both faces formed)
- Micro-plasma foil (0.1 mm class — where TIG struggles)
- Plasma powder overlay of wear layers (valve seats)
- High-conductivity metals like copper (the stiff arc resists conduction)
- Orbital root passes on heat-exchanger tubes and tube sheets
- Hermetic sealing of bellows, capsules and sensor housings

**什么时候不用**
- Ordinary thin sheet — TIG is cheap enough
- Volume medium steel — GMAW or laser is more economical
- Outdoor wind — all gas shielding fears wind
- Field joints whose gap and mismatch cannot be held — keyhole also demands fit-up
- High-volume battery and body thin sheet — laser is faster with less distortion

### 主线位置
当前: 1
标题: PAW flow
说明: Strike — establish the keyhole — travel — close

1. Clamp and pre-flow —— shield gas flowing, arc struck
2. Keyhole up —— current and gas rise, the arc pierces
3. Travel —— steady movement, the hole advancing stably
4. Close the hole —— down-slope fills it, guarding the tail end
5. Inspect —— profile, penetration and NDT

### 容易混淆
- vs **TIG Welding**：free arc vs compressed — TIG's free arc (cheap, general, thin-sheet mainstay); plasma's compressed arc (stiffer, deeper, keyhole one-side); "everyday TIG, deep-fusion plasma". The difference is arc form and penetration.
- vs **Laser Welding**：arc vs beam — laser's density is higher (narrower welds, less distortion, dearer); plasma's keyhole is the arc family's deep-fusion limit (moderate cost); "the extreme goes laser, economical deep fusion goes plasma". The difference is energy density and investment.
- vs **Plasma Cutting**：same arc, different fate — cutting melts through and blows metal away (separating); welding melts through a controlled hole to join; one family, two purposes. The difference is process goal.
- vs **Electron Beam Welding**：open-air arc vs beam in vacuum — the beam reaches deeper and makes a narrower weld, but needs a vacuum chamber; plasma's keyhole works in shielding gas, flexible and a tier cheaper. "Open environment goes plasma, extreme penetration goes electron beam". The difference is the environment and the penetration ceiling.

### 选择题
Medium stainless tube demands "one side welded, both faces formed", faster than TIG multi-pass. The best process?
- A. Stick welding
- B. Keyhole-mode plasma arc — the compressed arc pierces and stands a stable keyhole, metal solidifying behind it, one pass through with a sound underside
- C. Spot welding
- D. Brazing
答案: B
解析: "One side, both faces + efficiency" aims exactly at keyhole PAW's core ability; stick takes many passes (A), spot welding makes lap points (C), brazing is weak (D).

### 接下来学什么
- [[tig-welding]] —— the free-arc contrast: TIG
- [[laser-welding]] —— the higher-density contrast: laser welding
- [[plasma-cutting]] —— the same plasma arc used to cut
- [[hardfacing]] —— plasma powder overlay: the arc family's deposition use
