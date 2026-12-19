## 338. Gear Grinding

- id: `gear-grinding`
- 主题: `t3`

### 你可能会说

> Aerospace gears, hardened — grinding sets the precision.

### 是什么
Gear Grinding grinds the hardened flanks with wheels — gear precision's ceiling, the final operation of aerospace and high-precision transmission gears. It is not merely “finishing”: profile crowning, lead correction and tip relief are ground straight into the flanks — the only operation after heat treatment that can still change tooth geometry.

### 别名
Gear wheel grinding、Flank grinding、Hard-gear grinding、Hard-gear finishing (a positioning description)

### 正文分点
#### Principle
Two routes: generating grind (the wheel simulating a rack or worm, meshing in generation — threaded-wheel grinding continuous and efficient; conical-wheel grinding tooth by tooth) and form grind (a dresser shapes the wheel into the exact tooth space, indexed tooth by tooth — big modification freedom, efficient per flank). Hardened flanks (HRC 58+ after carburizing) yield only to grinding (and its light cousin honing) — "rebuilding precision after hardening" is grinding's entire reason. Crowning (profile crowning, lead spiral correction) is written straight into the wheel-dressing program, the lever for noise and load optimization.

#### Generating vs Form Grinding: Choosing the Route

Generating grinding moves wheel and workpiece in a gear-meshing relationship, so the profile is “grown” from the motion rather than from the wheel's cross-section. The workhorse is threaded-wheel grinding: the wheel is dressed as a worm and meshes continuously with the workpiece, one pass across the full face width, highly efficient — the mainstay for small and medium modules in volume. Conical-wheel grinding indexes tooth by tooth and grinds one flank at a time; the machine is simpler and suits large modules and one-offs.

Form grinding dresses the wheel to the exact tooth-space section, indexes tooth by tooth and grinds one space at a time. Its strength is modification freedom — crowning, tip relief and root transition go straight into the dressing program; internal gears, herringbone teeth and large modules that generating grinding handles poorly are within reach. The price is efficiency spread over the tooth count: more teeth, slower; it dominates where precision and modification come first and volume is modest.

#### What it makes
The most precise gears: aerospace reduction gears, precision machine-tool spindle gears, high-speed NVH-sensitive automotive gears, robot reducer gears (RV/harmonic — precision at its limit). One-two grades above the hob-shave chain (the top tier of the gear accuracy system), low roughness. Volume: one-offs to medium batches (threaded-wheel grinding's tempo makes medium batches economic). Cost: grinders and wheels are dear, minutes per part — far dearer per piece than the shaving chain; only precision and NVH demands carry it.

#### Before Grinding: Stock, Datum and Distortion

Grinding follows hobbing or shaping and heat treatment. Hobbing already uses a pre-grind hob to leave stock — tooth thickness thinned, root deepened — so a uniform allowance survives quenching distortion: too little and the grind does not clean up, leaving black skin; too much and the cycle lengthens, burn risk and wheel consumption rise. Allowance is set by module, distortion and drawing, commonly in the tenths of a millimetre per flank (indicative).

More critical are datum and distortion: grinding locates on the bore and faces (or centres), and after quenching the datum has distorted and carries oxide scale — it must be reground first, or “a wrong datum makes even a perfect grind crooked”. Ovality, taper and lead twist from heat treatment must be held upstream by press quenching and fixturing; grinding can only remove what lies inside the allowance.

#### The Wheel and Dressing: Grinding's “Tool”

Grinding's “tool” is the wheel: abrasive, bond, grit and grade decide whether it can bite the hardened flank. Carburized hardened steel mostly takes alumina abrasives (white alumina, chrome alumina) in a vitrified bond; high-volume, long-life work uses cubic boron nitride (CBN) wheels — dearer, but harder grains, better form retention and longer dressing intervals.

A wheel cannot be used as mounted: form grinding dresses the tooth-space section, generating grinding dresses the worm profile, and a dulled wheel must be dressed again. Diamond rollers dress the wheel sharp and true; the dressing interval follows grinding force and burn tendency — dress too seldom and the grains glaze, force and heat climb together, and burn usually starts with “the dress that was skipped”.

#### Grinding burn is gear grinding's dedicated risk
Carburized cases are thin (millimeter class) — grinding heat tempers the skin (hardness drops) or re-quenches it (brittle), and flank contact fatigue suffers directly: control the grinding doses and cooling, gate with burn detection (etch inspection or Barkhausen). The "carburize — quench — grind" chain's value chain is long, and burn at grinding is the last step's way to fall — everything invested upstream rides on it.

#### Doses and Cooling: Three Levers on Burn

Burn control comes down to three things: make less heat, carry it away fast, do not let it linger. Less heat means a sharp wheel and a small depth of cut; carrying it away means high-flow, high-pressure coolant (grinding oil or emulsion) aimed at the contact zone, breaking through the air barrier the fast wheel drags in; not lingering means a higher workpiece feed, shortening how long the heat source sits in one spot. Wheel speed is double-edged: faster gives a finer surface, but more frictional heat per unit time and a narrower burn window.

Parameters are not “the higher the better”; they balance surface quality, efficiency and burn. Volume work often splits rough and finish passes — heavy parameters on the rough pass while stock remains to absorb the heat. Blue chips, excess sparks and a dull grinding sound all signal heavy heat or a glazed wheel, but the final verdict is the post-grind burn inspection.

#### Typical defects
Grinding burn: flank discoloration or abnormal hardness (etch shows dark — temper colors). Grinding cracks: burn's companion network (magnetic particle — case cracks). Profile waves: unbalanced wheels or dresser trouble. Cumulative pitch error: index-chain error. Acceptance runs the gear measurement center in full (profile, lead, pitch, runout) + burn checks — gear grinding carries the most complete "physical" of any gear process.

#### Acceptance: The Full Set

Acceptance is not a single tooth-thickness reading but a full set: total profile deviation and profile form deviation (is the flank right, is the crowning enough), total lead deviation (is the face width straight, is it twisted), pitch and cumulative pitch deviation (is indexing right), and runout (is the geometric centre off). Together they make the accuracy grade; one item alone can miss the real error source.

Measurement runs on a gear measuring centre: the part sits on a rotary axis, the probe follows the theoretical flank and the software plots the deviation as an error curve. High-precision parts also get single-flank mesh testing for transmission error; volume lines sort quickly by double-flank mesh or dedicated gauges. In-machine measurement on the grinder closes the loop without unclamping — the key to volume precision; ground flank roughness usually sits in the tenths-of-a-micron Ra range (indicative).

#### Tracing Defects: Reading the Flank Back to the Process

Black, blue or softened flanks are burn — trace back to a glazed wheel, excessive depth of cut or poor cooling; fine network cracks are grinding cracks that accompany burn, visible only after magnetic particle or etching; a concave profile or collapsed tip means a worn wheel losing form, with dressing overdue.

A lead that is deep at one end and shallow at the other means clamping tilt or uncorrected heat distortion; pitch that wanders points to indexing or synchronisation (on threaded-wheel grinding, the electronic gearbox and workpiece axis); regular waves usually mean an unbalanced wheel, spindle vibration or dresser runout — the spectrum lines up with wheel or dress frequency. Separate grinding defects from handling scratches, nicks and dents; do not chase loading/unloading problems as parameter problems.

#### Economics: Where the Money Goes

Grinding is expensive in three places: machine, wheel, cycle time. A gear grinder is a high-precision machine with high investment and upkeep; wheels and dressing rollers are continuous consumables, CBN dearer but longer-lived; cycle time is measured in minutes — a medium-module gear on a threaded-wheel grinder often takes tens of seconds to minutes (indicative), and form grinding spreads longer over tooth count.

Grinding pays where precision and NVH carry the cost — aerospace, robot reducers, precision machine tools, premium e-drive gears; mid-volume soft gears and farm parts are served by the hob-shave chain. Another route is hard turning and hard milling: CBN tools cut the hardened flank directly, efficient and cheaper on equipment, but modification capability and the precision ceiling fall short of grinding, and white layer must be guarded against — “use it where it fits; the limit still goes to grinding”.

Boundary: this card covers only grinding's route choice, pre-grind preparation, wheel dressing, doses and cooling, acceptance and defect tracing; the general mechanics of abrasive cutting belong to [[grinding]], shaving and honing to [[gear-shaving]] and [[gear-honing]], hobbing to [[gear-hobbing]], and carburizing and distortion to [[carburizing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Gear grinding: the wheel grinds the hardened flanks tooth by tooth, rebuilding precision directly on the hard surface">
  <circle cx="228" cy="134" r="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <g stroke="var(--gray-4)" stroke-width="2">
    <path d="M228 73 v9 M228 177 v9 M167 134 h9 M271 134 h9 M182 88 l8 6 M266 168 l8 6 M274 88 l-8 6 M188 168 l-8 6"/>
  </g>
  <circle cx="146" cy="58" r="30" fill="var(--gray-4)" opacity="0.5"/>
  <circle cx="146" cy="58" r="30" fill="none" stroke="var(--border)" stroke-width="2"/>
  <path d="M166 82 L182 100" stroke="var(--orange)" stroke-width="2.5"/>
  <path d="M118 26 A34 34 0 0 1 146 20" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M146 20 l-8 2 M146 20 l-2 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M290 176 A62 62 0 0 1 262 194" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="76" y="16">Wheel (dish/worm)</text>
    <text font-size="12" x="286" y="120">Hardened gear</text>
    <text font-size="12" x="96" y="126">Grinding dose + coolant</text>
    <text font-size="12" x="286" y="196">Indexed by tooth</text>
    <text font-size="12" x="17.2" y="221.4">Burn is the last step's fall — etch or Barkhausen gates it</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="100" y1="22" x2="128" y2="42"/>
    <line x1="112" y1="120" x2="146" y2="108"/>
  </g>
</svg>
```

### 一句话
The wheel builds precision directly on hardened flanks — generating or forming; gear precision's ceiling lives here.

### 使用场景
**什么时候用**
- High-precision and NVH-sensitive gears: aerospace, machine tools, robot reducers, premium axles
- Gears whose post-carburizing distortion outran the shaving chain
- Hard-flank crowning optimization (load and noise design)
- Hardened gears needing modification: crowning, tip relief and lead correction for noise or load capacity
- Lines with controlled pre-grind stock and datum, chasing stable volume precision

**什么时候不用**
- Medium-volume soft gears — the shaving chain is far cheaper
- Mid-precision farm parts — the hob-shave chain suffices
- Small shops without burn management (one ground-scrap gear costs more than a shaved batch)
- Internal ring gears and other awkward clamping cases — check form grinding or hard turning first
- One-off repair gears at modest precision — a general grinder and hand fitting are more practical

### 主线位置
当前: 1
标题: Gear grinding flow
说明: Generating or forming; ground tooth by tooth to the peak

1. Prepare the blank —— after carburize-quench, clean the datum faces
2. Dress the wheel —— to the profile-crowning curve
3. Grind —— generating or forming, tooth by tooth, burn controlled
4. In-machine check —— profile and lead measured, loop closed
5. Burn inspect —— etch or Barkhausen; deliver

### 容易混淆
- vs **Gear Shaving**：hard vs soft faces — grinding builds precision after quenching (dear, slow, top); shaving crowns before quenching (fast, cheap, lower ceiling); "precision's limit goes grinding, volume economics go shaving". The difference is sequence and cost structure.
- vs **Gear Honing**：metal cutting vs abrasive polish — honing micro-grinds hardened flanks bright (weak correction, efficient, quieter); grinding cuts deep and forms (strong correction, top precision); "honing for polish, grinding for precision". The difference is removal and correction power.
- vs **Form vs Generating grind**：grinding's internal two schools — generating is efficient (continuous generation); form grinding owns modification freedom (efficient per flank); pick by volume and crowning needs. The difference is forming principle and efficiency spread.
- vs **Gear Hobbing**：the hob cuts the profile in the soft state (efficient, leaves grinding stock); grinding removes that stock after hardening to build final precision — one forms, one finishes, usually in the same chain. The difference is sequence and what is being cut (soft vs hard).

### 选择题
Robot reducer gears demand extreme precision. Why "carburize-quench + grind" rather than "shave + heat treat"?
- A. Grinding runs faster
- B. Harmonic/RV reducers' transmission precision lives in the gears' micron accuracy — the shaving chain's heat distortion eats it, while grinding rebuilds top precision after hardening
- C. Grinding needs no heat treatment
- D. Shaving cannot cut helical gears
答案: B
解析: High-ratio robots' life and backlash are decided by gear precision — "forming after hardening" is grinding's irreplaceable value; tempo is actually slower (A), heat treatment happens all the same (C), and shaving handles helicals fine (D).

### 接下来学什么
- [[carburizing]] —— grinding's upstream: carburizing and quenching
- [[gear-shaving]] —— the cost contrast: shaving
- [[gear-hobbing]] —— grinding's upstream: hobbing and grinding stock
- [[gear-honing]] —— post-grind finishing: honing
