## 404. MIG/MAG Welding

- id: `mig-mag-welding`
- 主题: `t4`

### 你可能会说

> Weld steel all day in the shop — the wire never stops feeding.

### 是什么
MIG/MAG welding melts its own wire as filler under gas shielding while feeding continuously — with CO2 or mixed gas shielding, the wire spools through the feeder and deposits without a break, the arc burning between the wire tip and the work; it is the most efficient general welding method of the modern steel shop. Its shop nickname "CO2 welding" comes from carbon-dioxide shielding; today it covers two families — plain CO2 and argon-rich mixed gas.

### 别名
Gas metal arc welding (GMAW)、GMAW (international short form)、CO2 welding (with CO2 shield)、MAG (active gas)、MIG (inert gas)、Gas-shielded welding

### 正文分点
#### Principle
Fine wire (tenths of a millimeter to about 1.5 mm) feeds continuously from the gun, takes current through the contact tip, and arcs to the work — the wire itself melts into droplets transferring to the weld pool (electrode and filler in one); shielding gas pours from the nozzle over the arc and pool. As the gun travels, the pool solidifies into a fish-scale bead, with no arc break and no consumable change — the rhythm is all in "continuous".

"The wire is both electrode and filler" is the essential divide from TIG — it buys efficiency and spends fineness: TIG's current and filler are set independently; in MIG/MAG the deposition is set by wire feed speed while current and arc length couple, so tuning means turning three knobs together.

Why it thrives on robots comes from the power source's constant-voltage characteristic and arc self-regulation: once wire feed speed is set, a shorter arc raises current steeply and melts wire faster, a longer arc drops current and slows melting — the arc finds its own balance. Current, voltage and wire feed speed then lock the deposition into a reproducible, copyable state.

MAG uses active gas (CO2 or argon+CO2) for steel; MIG uses inert gas (argon or helium) for aluminum and other nonferrous metals; the shop-floor "CO2 welder" means CO2 or argon-rich mixed gas on steel. Gas composition sets arc stability, droplet transfer and weld oxidation — it is the first parameter group when choosing a process.

#### What it makes
General welding of medium steel plate: structural steel, robot welding (the most mainstream robotic process — car bodies, construction machinery), aluminum structures (MIG). Thickness from a millimeter or two to tens of millimeters, all compatible: thin sheet runs short-circuit transfer, thicker plate runs multi-pass with spray or pulsed transfer; deposition rate far beyond stick, and both semi-automatic (handheld) and fully automatic (robots) are mature.

Quality: mixed-gas welds beat pure CO2 on toughness and spatter; cleanliness and toughness are set jointly by shielding gas, wire and heat input. "Robot welding = MAG" mostly holds; modern welding automation's territory is largely its conquest.

On new-energy vehicles: body-in-white and subframes run robotic MAG, battery-pack aluminum housings and trays run MIG, chassis and seat frames run medium-plate welding; thin cosmetic panels and high-tightness battery-shell welds go to laser and hybrid laser-arc instead. What it owns is structural load-carrying plus volume tempo, not cosmetic precision.

#### Spatter and transfer modes
CO2's classic problem is spatter — unstable transfer snaps the wire and scatters droplets, parts and nozzles crusted. Fixes: argon mixes (spatter slashed), fine-wire short-circuit transfer (thin sheet), pulsed power (pulse MIG's "one pulse, one droplet" control). Spatter carries away alloying elements and adds cleanup hours — both cost; "a little dearer gas, a lot less spatter" is the shop's usual ledger.

Droplets cross from wire tip to pool in four basic transfer modes; choosing the mode is choosing the process window:
- Short-circuit transfer: low current and voltage; the droplet touches the pool, the arc extinguishes and re-ignites; low heat input, suited to thin sheet and vertical/overhead work.
- Globular transfer: the typical form at medium current with pure CO2; coarse droplets with poor axiality, heavy spatter — where pure CO2's dirt mostly comes from.
- Spray transfer: argon-rich gas plus high current; fine droplets shoot axially into the pool, deep penetration, good profile, little spatter; the efficient zone for flat thick plate.
- Pulsed spray transfer: the power source alternates high and low current, one droplet per pulse under control; lower average current and all-position capability; matching pulse parameters to wire feed speed is the tuning focus.

Transfer mode is set jointly by current density, gas composition and power-source behavior: pure CO2 struggles to reach true spray transfer, which is exactly why argon-rich mixes exist; at the same current, more argon means smoother transfer and less spatter, at the price of penetration profile and wind tolerance.

#### Shielding gas and wire
Carbon-steel MAG commonly uses pure CO2 or argon-rich mixed gas (argon plus 15%–25% CO2, typical class, indicative): pure CO2 is cheap, penetrates well and tolerates wind slightly better, but spatters heavily and gives a coarse profile; argon-rich gas holds a steadier arc, spatters less and gives better toughness, at the cost of gas price and some wind tolerance. Aluminum and stainless MIG use pure argon or argon-helium mixes.

Solid wire is a copper-coated spooled wire, commonly 0.8, 1.0 and 1.2 mm in diameter (typical class); coarse wire is faster, fine wire suits thin sheet and all-position work; the wire is matched to base-metal strength, with common carbon-steel wire's deposited metal around the 500 MPa class (typical class, chosen per base metal and procedure qualification). Aluminum wire is soft and feeds hard; aluminum MIG commonly uses a push-pull gun.

Wire dry storage, cylinder residual pressure and gas-line leak checks matter more to first-pass yield than parameter tweaks — damp, rusty wire and a leaking gas path both carry hydrogen and oxygen into the pool.

#### Key parameters and typical magnitudes
Remember parameters as magnitudes and the process has a footing (the following are typical magnitudes or indicative; procedure qualification and the equipment manual govern):
- Current: short-circuit transfer on thin sheet 60–150 A class; spray or pulsed transfer on medium plate 200–350 A class.
- Voltage: short-circuit transfer 16–22 V class; spray transfer 26–34 V class; too high gives undercut and porosity, too low gives wire stubbing and spatter.
- Wire feed speed: 3–12 m/min class, roughly linear with current — adjusting current is in essence adjusting wire feed speed.
- Shielding gas flow: 15–20 L/min class; too much drags in air and turns turbulent.
- Stick-out: 10–20 mm class; too long adds resistance heating and weakens shielding, too short crusts the nozzle with spatter.
- Travel speed: semi-automatic 0.2–0.6 m/min class; robots set it by bead size and cycle time.
Heat input is estimated as voltage times current divided by travel speed (times an efficiency factor): more heat input means more distortion and a wider HAZ — thin sheet and high-strength steel press it down, thick plate needs it for penetration; the two pull against each other on the parameter sheet.

#### Process window and steps
The chain: groove and cleaning, tack welding, parameter setting and trial run, root/fill/cap passes, interpass cleaning and temperature control, visual and NDT. The trade-offs:
- Groove and cleaning: degrease, descale and dry 20–30 mm each side of the groove (typical class); moisture and oil are porosity's first source.
- Tacking: short, symmetric tacks against being torn by the weld; fixtures and pre-set distortion decide final dimensions.
- Parameters: pick the transfer mode by thickness and position, match current, voltage and wire feed speed, then set gas flow; production parts follow procedure qualification.
- Welding: thin sheet runs push (forehand) to cut penetration and burn-through; thick plate runs drag (backhand) for penetration; vertical and overhead rely on short-circuit or pulsed transfer plus weaving to hold the pool.
- Interpass and crater: clean slag and spatter each pass, hold interpass temperature per material and qualification; fill the crater at the end to prevent crater cracks.
A robot cell adds fixture location, seam finding, positioner coordination and gas saving — half of robot welding quality is the fixture.

#### Typical defects
Porosity: shielding interrupted (wind, empty cylinder, clogged nozzle, gas leak), damp or rusty wire — dense pores on or inside the bead. Spatter inclusions: spatter stuck at the weld edge welded over. Lack of fusion: low current, fast travel, narrow groove or uncleaned passes — layers never joined. Lack of penetration: insufficient root current or too tight a gap. Undercut: high voltage and fast travel, off-angle gun. Burn-through: excessive current or gap on thin sheet. Poor profile (humping, narrow-tall, snake): speed-current mismatch, unsteady feeding. Thick high-strength steel adds hydrogen cracking risk — preheat, low-hydrogen wire and interpass control are the three gates.

The patrol focus: nozzle and contact-tip condition (blocked or worn tip kills the shield, a worn tip lets the arc wander), gas flowmeter and gas path — "shield failure" is porosity's first suspect; the feeder (drive-roll pressure, liner wear) sets feeding stability, and a shaky feed shakes profile and penetration with it.

Acceptance follows drawings and weld class: visual (undercut, reinforcement, profile) plus NDT (surface cracks by MT or PT, internal porosity and lack of fusion by UT or RT), with final defect identification going to metallography. On the process side the quality criteria are "procedure qualification + welder/operator qualification + equipment and gas condition" — if any one slips, the whole batch's verdict is in question.

#### Boundary: what this card covers
This card covers gas-shielded arc welding with solid wire only: principle, transfer modes, gas and wire, parameters and steps, defect recognition. Stick welding belongs to [[smaw]], TIG to [[tig-welding]], flux-cored wire to [[fcaw]], submerged-arc with granular flux to [[submerged-arc-welding]], laser and hybrid laser-arc to [[laser-welding]] and [[laser-hybrid-welding]], spot and seam welding to [[spot-welding]] and [[seam-welding]], plasma arc to [[plasma-arc-welding]], brazing (base metal unmelted) to [[brazing]]; groove preparation and cutting to [[laser-cutting]] and [[plasma-cutting]], inspection to the NDT cards.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="MIG/MAG: continuous wire fed through the gun melts into filler, shielding gas covering the pool, laying a fish-scale bead">
  <rect x="60" y="164" width="280" height="28" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g transform="rotate(18 208 92)">
    <rect x="178" y="56" width="34" height="76" rx="6" fill="var(--gray-4)" opacity="0.5"/>
    <rect x="186" y="34" width="18" height="24" rx="3" fill="var(--brand)" opacity="0.8"/>
  </g>
  <line x1="196" y1="10" x2="196" y2="118" stroke="var(--orange)" stroke-width="2.4" stroke-dasharray="7 4" transform="rotate(18 196 10)"/>
  <path d="M186 128 L206 128 L196 160 Z" fill="var(--orange)" opacity="0.8"/>
  <ellipse cx="204" cy="164" rx="24" ry="9" fill="var(--orange)" opacity="0.9"/>
  <path d="M64 162 q10 5 20 0 q10 -5 20 0 q10 5 20 0 q10 -5 20 0" fill="none" stroke="var(--gray-4)" stroke-width="1.8"/>
  <path d="M300 118 q10 -22 -2 -40" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 4"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="252" y="26">Gun (continuous wire)</text>
    <text font-size="12" x="252" y="108">Gas shield</text>
    <text font-size="12" x="196" y="196">Molten pool</text>
    <text font-size="12" x="60" y="146">Fish-scale bead →</text>
    <text font-size="12" x="60" y="221.4">Current, voltage, wire speed — automation-friendly</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="284" y1="30" x2="236" y2="56"/>
    <line x1="262" y1="104" x2="224" y2="126"/>
  </g>
</svg>
```

### 一句话
The wire melts itself into filler under gas shielding throughout — continuous feed, the steel shop's efficiency king.

### 使用场景
**什么时候用**
- Volume welding of medium steel structures: robot cells, semi-auto handheld
- Aluminum structures (MIG + inert gas)
- General manufacturing's workhorse process (best efficiency-cost balance)
- Robotic MAG on body-in-white, subframes and construction-machinery structures
- MIG on battery-pack aluminum housings and trays (tightness checked later by leak test)

**什么时候不用**
- Windy field work — gas shielding fails in wind; stick survives sites
- Thin-sheet cosmetic welds — TIG is cleaner
- Reactive metals (titanium, magnesium) — active gas or atmosphere control too demanding; TIG's argon box instead
- Extra-thick plate long straight seams — SAW is steadier in both efficiency and quality
- Distortion-sensitive precision parts and thin high-tightness battery shells — energy density and heat input unsuitable; laser or hybrid welding instead

### 主线位置
当前: 1
标题: MIG/MAG flow
说明: Feed — shield — transfer, three in lockstep

1. Clamp and locate —— fixture positioning, tacks if needed
2. Set parameters —— current/voltage/wire-speed matched, gas flow set
3. Weld —— continuous feed, angle and travel controlled
4. Interpass cleanup —— spatter off, multi-pass temperature held
5. Inspect —— profile, spot NDT

### 容易混淆
- vs **TIG Welding**：the wire's role — MIG/MAG's wire melts as filler (efficient, robots' choice); TIG's tungsten only heats (precise, hand-controlled); "volume goes MIG, precision goes TIG". The difference is whether electrode and filler are one.
- vs **Stick Welding (SMAW)**：continuous vs rod-by-rod — MIG/MAG feeds continuously at multiples of stick's tempo but fears wind; stick's rods are independent, wind-proof and portable; sites and shops divide. The difference is efficiency and environment tolerance.
- vs **Flux-Cored Arc Welding**：solid wire vs cored — FCAW looks like MIG/MAG (continuous feed) but carries flux inside the wire (self- or slag-shielded), better in wind, common on site steelwork. The difference is wire structure and shield source.
- vs **Submerged Arc Welding**：continuous feed vs continuous feed — SAW beds granular flux over the seam and buries the arc under it, giving high thermal efficiency and deep penetration for long straight flat seams (ship hulls, pipe, thick plate); MIG/MAG keeps its gas exposed and stays all-position flexible for robots and medium plate. "Long straight thick plate goes SAW, all-position structures go MIG/MAG". The difference is shielding medium and position domain.

### 选择题
Automotive body robot lines run almost entirely MAG (mixed-gas) rather than stick. The decisive reason?
- A. MAG welds are stronger
- B. Continuous wire + fixed parameters make the process replicable — robots need "a parameterized stable process"; a hand welder's feel cannot be automated
- C. MAG needs no shielding gas
- D. MAG equipment is simpler
答案: B
解析: Automation presumes parameterization — continuous wire deposition is fully determined by current, voltage and wire speed, precisely reproducible by robot; weld strength is guaranteed by material and process in both (A), gas shielding needs its gas (C), and gas equipment adds feeders and plumbing (D wrong).

### 接下来学什么
- [[tig-welding]] —— the family's precision edition: TIG
- [[laser-welding]] —— efficiency one more tier: laser welding
- [[fcaw]] —— flux packed into the wire: FCAW
- [[smaw]] —— the oldest and toughest veteran: stick welding
