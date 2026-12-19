## 402. Tungsten Inert Gas Welding (TIG/GTAW)

- id: `tig-welding`
- 主题: `t4`

### 你可能会说

> The stainless pipe welds need to look clean inside and out — TIG for the root pass.

### 是什么
TIG welding is a precision welding method that uses a non-consumable tungsten electrode to strike the arc, argon to shield it all the way, and an optional filler wire — the first choice for high-quality welding of thin sheet, stainless steel, aluminum and titanium. Its essence is splitting heat control and filler-amount control into two separate jobs: the tungsten never melts and the filler is fed separately (or no filler at all for autogenous welding), so it can weld thin, clean and controllable. It is slow, fears wind and demands skill; it only gets serious where a weld really needs to be serious.

### 别名
TIG welding、Argon arc welding、Tungsten inert gas welding、GTAW、Heliarc welding (colloquial)、Helium-arc welding (when helium is used for shielding)

### 正文分点
#### Principle
An arc burns between a tungsten rod (non-consumable electrode) and the workpiece while the nozzle keeps feeding argon that shrouds the weld pool, the electrode and the filler wire. Argon is inert — it does not react with hot metal, so the weld is clean and slag-free; the filler wire is fed separately by hand (or automatically) into the pool edge. "Non-consumable electrode + inert gas shielding" is what makes precise heat control possible: current down to a few amperes (welding sheet of a few tenths of a millimeter), stable arc length (the tungsten never burns back or deforms), and a clearly visible pool — every hallmark of precision welding comes from these two facts.

The arc is the conductive path of ionized gas, and the heat concentrates in the arc column; the TIG filler metal does not pass through the arc, so how much base metal melts and how much wire is fed can be adjusted independently. The heat is small and adjustable, the pool is shallow, dilution is low, the weld composition stays close to the base metal and the heat-affected zone (HAZ) is narrow. How that heat is distributed is set by polarity: direct current electrode negative (DCEN) puts the bulk of the heat into the workpiece, the setting for steel, stainless steel, titanium and nickel alloys; direct current electrode positive (DCEP) burns the tungsten and is avoided except on very thin parts; aluminum and magnesium rely on alternating current (AC) and its cathodic cleaning. Arc length cannot be left loose either — a longer arc raises voltage and scatters the gas shield; a short arc is discipline.

#### What it makes
Thin sheet and precision work: stainless steel tubing (food, pharmaceutical and semiconductor industries want those polished welds), aluminum products (bicycle frames, kettles), titanium (aerospace), nickel alloys, and some dissimilar-metal pairs; root passes (pipe welding root layer — TIG root plus SMAW fill is the standard pipe procedure); autogenous welding without filler (thin-sheet butt joints). Thickness from a few tenths of a millimeter to several millimeters (too slow and uneconomical for thick plate). Quality: dense, good-looking welds, nearly spatter-free, small distortion (controllable heat input) — "cleanliness you can see" is the TIG label. It is slow and demands real skill; the cost sits in labor and shielding gas.

In new-energy-vehicle manufacturing it is not a high-volume workhorse — body and structural parts belong to MIG/MAG, laser welding and resistance welding; but small-batch stainless and aluminum lines, sensor housings, prototypes and repair work often call it in. Once volumes climb, manual TIG cannot keep up: the answer is automated TIG or a different process.

#### AC TIG for aluminum
Aluminum carries a refractory alumina film (melting point far above that of aluminum itself) that DC TIG cannot remove. AC TIG removes it: in the half-cycle where the workpiece is negative, positive ions bombard the surface and "cathodic cleaning" strips the oxide — the physical reason aluminum TIG must run AC; when welding aluminum, both oxide cleaning and heat balance are handled inside the AC waveform. Modern variable-frequency square-wave AC TIG makes the waveform parameters (cleaning width, balance ratio) adjustable — understand this and you can read an aluminum welder panel.

Turn the balance toward the cleaning side and oxide removal is stronger while penetration gets shallower; toward the penetration side and the opposite happens. Aluminum conducts heat fast, tends to hot-crack and has a narrow window, so the parameters can only be found by trial.

#### Polarity, waveform and current
Start with polarity by material: DCEN for steel, stainless steel, titanium and nickel alloys; AC for aluminum and magnesium; DCEP only in a few cases such as very thin parts and repair work. Then set current by thickness: thin sheet starts at tens of amperes, a few tenths of a millimeter can go down to the teens; medium-thick plate takes one to two hundred amperes with a groove and multiple passes (typical magnitudes, subject to procedure qualification and machine capability).

Pulsed TIG alternates peak and background current: average heat input drops and the pool gets time to freeze, which is how thin sheet, overhead work and heat-sensitive parts stay weldable and even; low-frequency pulsing (a few to the teens of hertz, typical magnitude) makes fish-scale ripples, high-frequency pulsing (hundreds of hertz and above, typical magnitude) stabilizes the arc and refines the structure (typical magnitudes, subject to equipment capability). High-frequency starting never touches the workpiece; at the end of the weld the current must decay to fill the crater before the gas post-flow — stainless and nickel crater cracks mostly start here.

#### Shielding gas and gas lines
Argon is the default choice, at high-purity grade (typically 99.99% or better) — moisture and oxygen are the direct source of porosity and darkening; thick aluminum and copper use argon-helium mixtures to raise arc voltage and heat power, and small-batch austenitic stainless is sometimes welded with a little hydrogen added (ratio and applicability subject to procedure qualification). Flow is not "the more the better": too little does not shroud, too much rolls air in and blows the pool around; typically single digits to the teens of liters per minute, adjusted with nozzle, gas lens and position (typical magnitude).

Gas-line management is the lifeline: cylinder, regulator, hose and fittings checked one by one for leaks; a contaminated nozzle or spatter-blocked holes throws the flow into disorder; workshop drafts and fans blow the shield away — when "it welded fine and then suddenly porosity", check the wind first. Pre-flow purges the line, post-flow protects the just-frozen weld; this is discipline, not an optional step. The back of stainless and titanium is protected by argon back-purging; silvery to pale gold is acceptable, black or gray means the shielding was insufficient.

#### Groove, cleaning and fit-up
Cleaning covers more than with consumable-electrode processes: the groove and 20 mm on each side down to bare metal, with no oil, rust, paint, oxide film or moisture left. Stainless steel gets a dedicated stainless brush and acetone, never a carbon-steel brush (iron contamination leaves rust spots); aluminum needs the oxide film removed and the weld made soon after; titanium is the most sensitive — grease and fingerprints must come off and the surface must be thoroughly dry. Groove and fit-up decide root formation: thin sheet uses an I-groove with a small gap, medium plate a V or U groove with a root face; for one-side welding with two-side formation, gap, root face and mismatch are controlled together. Tack welds use the same filler grade and the same parameters, and the tacks must be fused through by later passes — a tack that is not fused through is the seed of lack of penetration.

#### Heat input and distortion control
Heat input is proportional to current and voltage and inversely proportional to travel speed, estimated in kJ/mm (Q≈60·U·I/v, U in volts, I in amperes, v in mm/min) — an estimation convention, not an acceptance value. Distortion is controlled with low current and fast travel, pulsing, back-step and balanced welding, rigid fixturing and interpass temperature control; stainless steel held too long in the sensitization range precipitates chromium carbides and loses corrosion resistance; thin-sheet distortion is held down by fixtures and weld sequence, and post-weld straightening is the last resort.

#### Filler wire and metallurgy
Filler wire must match the base metal and the service environment: austenitic stainless uses ultra-low-carbon 308L, 316L class (316L contains molybdenum for better corrosion resistance), dissimilar steel or high-temperature service uses a nickel-base wire as a transition; aluminum uses 4043, 5356 class (Al-Si flows well and resists cracking, Al-Mg is stronger and shows less color mismatch); titanium uses a matching-grade titanium wire; grades are subject to filler-metal standards and manufacturer datasheets. TIG dilution is low and its pool is shallow, so the filler composition reaches the weld more intact — an advantage and a responsibility: if the base metal, the wire or the gas is dirty, the defect stays right in the weld; feed the wire to the front edge of the pool, do not poke it into the arc column.

#### Typical defects
Porosity: interrupted argon shielding (wind, empty bottle, contaminated nozzle) lets the pool absorb gas — dense fish-scale porosity at the surface. Tungsten inclusions: careless touch of the electrode into the pool embeds bright tungsten points (white and shiny on X-ray). Undercut: current too high, travel too fast — a groove along the edge. Root oxidation: no back shielding on stainless or titanium leaves the root oxidized black (solved by argon back-purging). TIG quality is tied directly to shielding-gas purity — gas-line discipline (flow, leak-tightness, nozzle) is the core of process control.

A few more: lack of fusion and lack of penetration — current too low, travel too fast, oxide film in the groove or a wrong gap, especially common on root passes, and only radiography or ultrasonic testing sees them; crater cracks — the current decay is insufficient and the arc breaks before the crater is filled; arc strikes — striking outside the groove leaves a corrosion source on stainless steel; abnormal color — the weld moves from silvery pale gold to blue, purple, gray and black, meaning the shielding was insufficient or the heat input too high. Inspection follows the technical agreement: visual, penetrant, radiographic or ultrasonic testing, plus leak and hydrostatic tests for piping.

#### Scope
This card covers the TIG principle, polarity, gas lines, fit-up and cleaning, and defect criteria; MIG/MAG welding, shielded metal arc welding, submerged arc welding, plasma arc welding, high-energy-beam welding and brazing belong to [[mig-mag-welding]], [[smaw]], [[submerged-arc-welding]], [[plasma-arc-welding]], [[laser-welding]], [[brazing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="TIG welding principle: a non-consumable tungsten electrode strikes the arc, the nozzle feeds argon that shrouds the weld pool, and filler wire is fed in from the side">
  <!-- Workpiece -->
  <rect x="60" y="170" width="280" height="26" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <!-- Weld pool -->
  <ellipse cx="200" cy="170" rx="26" ry="8" fill="var(--orange)" opacity="0.9"/>
  <!-- Shielding-gas shroud (gas flows from both sides of the nozzle and wraps the pool) -->
  <path d="M176 102 C168 142 186 162 200 166" fill="none" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.55"/>
  <path d="M224 102 C232 142 214 162 200 166" fill="none" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.55"/>
  <ellipse cx="200" cy="128" rx="30" ry="44" fill="var(--brand)" opacity="0.07"/>
  <!-- Torch body -->
  <rect x="188" y="18" width="24" height="58" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <!-- Nozzle -->
  <path d="M182 76 h36 l-8 26 h-20 Z" fill="var(--surface)" stroke="var(--border)"/>
  <!-- Tungsten electrode -->
  <path d="M198.2 42 h3.6 L200 108 Z" fill="var(--brand)"/>
  <!-- Arc -->
  <path d="M195 110 L205 110 L200 162 Z" fill="var(--orange)" opacity="0.75"/>
  <!-- Filler wire -->
  <line x1="136" y1="116" x2="184" y2="162" stroke="var(--gray-4)" stroke-width="3" stroke-linecap="round"/>
  <!-- Labels -->
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="218" y="38">Torch</text>
    <text font-size="12" x="86" y="48">Tungsten</text>
    <text font-size="12" x="258" y="112">Shielding</text>
    <text font-size="12" x="216" y="136">Arc</text>
    <text font-size="12" x="236" y="200">Weld pool</text>
    <text font-size="12" x="84" y="112">Filler</text>
    <text font-size="12" x="62" y="212">Workpiece</text>
  </g>
  <!-- Leader lines -->
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="112" y1="45" x2="196" y2="48"/>
    <line x1="256" y1="114" x2="229" y2="128"/>
    <line x1="214" y1="140" x2="204" y2="140"/>
    <line x1="240" y1="192" x2="214" y2="176"/>
    <line x1="112" y1="114" x2="134" y2="118"/>
  </g>
</svg>
```

### 一句话

A tungsten electrode that never melts, argon that shrouds the pool all the way — heat and filler controlled separately; that is the capital behind its precision welds; the price is slow, wind-sensitive and skill-hungry.

### 使用场景
**什么时候用**
- Precision thin-sheet welding: stainless steel, aluminum, titanium and nickel alloy products, thickness from a few tenths of a millimeter to a few millimeters
- Pipe root passes and pipelines that demand all-position, high quality (TIG root plus SMAW or MIG/MAG fill and cap)
- Appearance welds on polished products (food, pharmaceutical and semiconductor equipment, sanitary tubing)
- Small-batch welding of aluminum, titanium, nickel alloys and some dissimilar-metal combinations
- Prototypes, repair work and low-volume runs with high quality demands

**什么时候不用**
- Medium-thick plate in high volume — too slow, too costly; that belongs to MIG/MAG or submerged arc
- Outdoor work in wind — argon shielding fears wind; field sites need wind screens, and stick electrodes are tougher
- Very thick structures — multi-pass efficiency is unacceptable; go to submerged arc or laser
- Low-cost, high-volume plain carbon steel thin sheet — MIG/MAG is more economical

### 主线位置
当前: 1
标题: TIG process flow
说明: Shielding first, and fill the crater on the way out

1. Cleaning and fixturing —— joint cleaned 20 mm on both sides, held by dedicated fixtures
2. Gas pre-flow —— argon flows early to purge air from the line
3. Arc start and weld —— high-frequency start, steady arc length, travel or feed wire
4. Crater fill —— current decays to fill the crater, gas lags on
5. Inspection —— weld color (silvery-gold is best on stainless), NDT

### 容易混淆
- vs **MIG/MAG welding**：whether the electrode melts — TIG's tungsten never melts (heat and filler controlled separately, precise), MIG's wire melts and becomes the filler (efficient, coarser control); "TIG for precision, MIG for speed". The difference is the electrode's role and efficiency.
- vs **Shielded metal arc welding (SMAW)**：gas shielding vs flux coating — argon gives clean, slag-free welds (thin sheet, stainless, aluminum); the coating shields with slag (steel, field work); TIG fears wind, stick rods stand up to it. The difference is the shielding medium and environmental tolerance.
- vs **Plasma arc welding**：free arc vs constricted arc — plasma constricts the arc further (more concentrated energy, deeper penetration); it is TIG's "reinforced" sibling; regular thin sheet is fine with TIG, deep high-quality welds go to plasma. The difference is the degree of arc constriction.
- vs **Oxy-fuel gas welding**：arc heating vs flame heating — TIG concentrates the heat and shields the pool with argon; oxy-fuel gas welding uses an oxy-acetylene flame, spreads the heat and lets the flame take part in metallurgy. Gas welding of thin stainless and aluminum long ago gave way to TIG. The difference is the heat source and the shielding method.

### 选择题
Stainless steel pipe welding commonly combines "TIG root pass + stick (or MIG/MAG) fill and cap". Why must the root pass be TIG?
- A. TIG is cheaper
- B. The root bead forms on the pipe's inside — TIG allows argon back-purging so the root stays clean and unoxidized; flux-coated electrodes cannot shield the inside
- C. TIG is faster
- D. SMAW cannot weld stainless steel
答案: B
解析: The root quality gate is inside-wall formation and oxidation — TIG can back-purge argon from inside the pipe, which coated electrodes cannot; a TIG root also gives one-side welding with two-side formation and a slag-free root; fill passes have low demands on looks and speed, so a cheap, efficient process fits (A and C are backwards), and SMAW welds stainless just fine (D is wrong).

### 接下来学什么
- [[mig-mag-welding]] —— the high-efficiency sibling among gas-shielded processes: MIG/MAG welding
- [[smaw]] —— the flux-coated counterpart for comparison
- [[plasma-arc-welding]] —— the constricted, intensified version of the arc: plasma arc welding
- [[laser-welding]] —— the high-energy-beam representative: more concentrated heat input, less distortion
