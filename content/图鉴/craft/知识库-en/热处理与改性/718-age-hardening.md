## 718. Age Hardening (Precipitation Hardening)

- id: `age-hardening`
- 主题: `t7`

### 你可能会说

> Aluminum gets harder just sitting there — aging precipitates the strength.

### 是什么
Age hardening makes a supersaturated solid solution precipitate a fine, dense strengthening phase at room temperature or under heat, raising alloy strength sharply — the source of the "harder as it sits" behavior in aluminum alloys, titanium alloys and maraging steels.

Two preconditions must hold: the alloy's solid solubility drops as temperature falls (so the solute dissolves in when hot but cannot stay in solution once cold), and cooling is fast enough to outrun precipitation, freezing the high-temperature state into a supersaturated solid solution. Aging merely releases the trapped solute by temperature and time — how large and how dense the precipitates grow sets the strength level.

### 别名
Precipitation hardening, precipitation strengthening, aging treatment, age strengthening, T6/T7 temper treatment (aluminum's temper-code system)

### 正文分点
#### Principle
Solution treatment "freezes" the alloy as a supersaturated solid solution (soft and unstable); aging (natural aging at room temperature, or artificial aging with a heated soak) makes the supersaturated solute precipitate as "nanoscale fine precipitates" — their size is comparable to matrix dislocations, and dislocations passing them must cut through or loop around them at great stress — strength rises sharply. "Nanoprecipitates pin dislocations" is the physical essence of age hardening: the finer and denser the precipitates, the stronger the alloy (over-aging coarsens them and spreads them out — strength falls back). The "time-temperature" curve is the conductor of the strength curve.

The theoretical root is the solid-solubility curve: the hotter the alloy, the more solute dissolves, and on cooling the matrix can no longer hold it. Most age-hardenable alloys (aluminum, titanium) follow this curve, while maraging steel instead quenches to martensite, locking the solute in the matrix. That gives the solution temperature two bounds — too low and the second phase never dissolves, too high and you hit the low-melting eutectics (burning); quenching must also beat the precipitation kinetics, or a coarse second phase runs out along the grain boundaries first and spends the strength ceiling early.

Precipitation is not a one-step event; the typical path is "solute clustering (GP zones) → metastable transition phase (coherent or semi-coherent with the matrix) → equilibrium phase (incoherent)". Strength comes mainly from the transition phase: the coherent lattice misfit strains the matrix, so a dislocation must do extra work to get through. There are two ways a dislocation is stopped — when precipitates are small and cuttable they are cut through, and cutting destroys coherency at extra energy cost; once grown past cutting, dislocations can only loop around (Orowan bowing), and strength is set by precipitate spacing — the closer the spacing, the stronger. The peak falls exactly in the "cutting-to-looping" transition band: past it, precipitates coarsen and spacing widens, strength falls back — that is over-aging. The precipitates differ by alloy (θ'', β'', η', α, Ni3Mo and so on), but the strengthening logic of "fine, coherent, dispersed" is the same.

#### What it makes
Final strengthening of heat-treatable alloys: 6xxx aluminum (window profiles — online quench after extrusion + artificial aging), 2xxx/7xxx aerospace aluminum (T6/T7 tempers), titanium (Ti6Al4V aged), maraging steels (ultra-high-strength dies and structures), Inconel nickel alloys (turbine disks — aging is hot strength's pillar). "Temper codes" (T4 solution + natural, T6 solution + artificial, T7 over-aged stabilized) are aluminum ordering's common language — read the T-temper and you read the property promise.

Temper codes turn "how it was processed" into ordering language: T5 is cooled after hot forming then artificially aged (no separate solution step); T3/T8 are cold-worked tempers; T73/T76 are over-aged grades; T351/T651 carrying the "51" have been stretch stress-relieved. Same alloy, different temper — strength, corrosion resistance and formability differ by a wide margin: choose by temper code first, look up the numbers in the material standard.

Onto new-energy vehicles: 6xxx extruded profiles (battery-pack frames, rocker rails, subframes) ship as T5/T6; cast Al-Si alloys (such as A356) in T6 go to subframes and steering knuckles; large integrated die-castings have internal porosity that cannot survive a high-temperature solution treatment (they blister), so they take the "non-heat-treatable alloy" route. Among copper alloys, beryllium copper, copper-nickel-silicon and copper-chromium-zirconium are age hardened into high-voltage connector terminals and busbars.

#### Under-aging and over-aging's "mountain curve"
Aging strength rises then falls with time (precipitates from none to fine to coarse) — the peak at "fine and uniform": under-aged (insufficient precipitation, not yet peaked) can be aged further; over-aged (coarsened, strength falling) is irreversible (re-solution required). Production keys: oven temperature uniformity (temperature spread becomes strength spread), the solution-to-aging time window, loading thickness consistency. "Aging is precise cooking" — the heat decides hard or soft.

In practice two-step aging is common: a low-temperature first step creates a dense population of fine nuclei, and a higher-temperature second step grows them to the optimum size; 7xxx's three-step aging (the T73 route) adds a further over-aging step that tunes the grain-boundary precipitates into a corrosion-resistant morphology. There is also retrogression and re-aging (RRA), which keeps strength while improving corrosion resistance: after peak aging, a short high-temperature excursion redissolves the GP zones, then a low-temperature re-age brings the strength back — the window is narrow and it is less common in industry than T7x (indicative). The two axes are not equal either: temperature decides where the peak sits and how high it is, time only decides which part of the curve you are on; diffusion is controlled exponentially by temperature, so an oven running ten-odd degrees low often cannot be compensated by a longer soak.

#### The solution-quench-aging window
The solution temperature has two bounds: below is the solvus (the second phase must dissolve), above is the low-melting eutectic and burning temperature (over-shooting causes "sweating" and grain-boundary melting, irreversibly scrapping the part). Typical magnitudes (indicative, set by alloy and furnace): 6xxx about 500–560 °C, 7xxx about 460–490 °C, 2xxx about 490–500 °C; furnace temperature uniformity matters more than the setpoint.

Quenching must beat the critical cooling rate. Thin 6xxx parts are fine with air cooling or a water mist; 7xxx thick sections are quench-sensitive — if the core cools too slowly, coarse η phase precipitates and strength and toughness drop together: low-quench-sensitivity alloys (7050, 7085 and the like) and spray quenching of large parts exist for exactly this. Faster is not always better: too violent a quench builds residual stress at thickness transitions and invites distortion and cracking; quench media therefore come in water, polymer, mist and air grades, and thick plate gets a stretch pre-deformation after quenching to relieve stress (that is what the "51" in T351/T651 means).

Transfer and parking are the windows that get overlooked: the transfer from solution furnace to quench tank is counted in seconds (typically a few seconds); between quench and aging, 6xxx natural-ages at room temperature, and a natural-then-artificial route peaks lower than direct artificial aging; 2xxx natural-ages faster, so straightening and riveting must be finished before natural aging completes. Artificial aging follows a single- or two-step curve by alloy (indicative: 6xxx about 170–180 °C, 7xxx about 120 °C, 2xxx about 190 °C); load parts on spacers to leave airflow channels, calculate soak by effective section, and remember that the furnace display reaching temperature is not the part reaching temperature.

#### Typical defects
Strength short: under-aged (extend aging) or temperature low (check oven uniformity). Strength scatter: load position and airflow (oven uniformity is the aging oven's core metric). Over-aged: too hot or too long (re-solution treat). Intergranular corrosion sensitivity: 2xxx/7xxx under-aged (T7 over-aging trades a little strength for corrosion resistance — aerospace plate's tradeoff). Acceptance: "mechanicals + conductivity (an indirect aging-state monitor)" — conductivity monitoring of aerospace aluminum is industry practice.

A few more looks to recognize: blistering — the coarse-grain surface layer of extrusions, or subsurface porosity in die castings, expands at solution temperature and raises small blisters on the surface; distortion and cracking — uneven quench cooling, abrupt section changes or poor loading posture, with thin-wall parts most sensitive, and straightening must happen before aging; dimensional drift — precipitation brings a slight volume change and residual-stress relief, so precision parts put finish machining after aging. Triage order: furnace records and loading first, then quench medium and transfer, then material and solution treatment; most "bad aging" actually comes from the first two.

#### Acceptance and criteria
Acceptance of aged parts runs on two tracks, "mechanical properties + state monitoring": mechanicals take tensile, yield, elongation and hardness per the drawing; hardness must be taken below the surface layer, away from the edges, averaged over the specified number of points, and converted strength is for reference only. State monitoring usually uses electrical conductivity: the more complete the precipitation, the smaller the lattice distortion, the higher the conductivity — under-aged reads low and over-aged reads high, so a same-batch comparison reveals the aging state (criteria per the material specification). Metallography shows grain size, second phase, burning and the coarse-grain layer; nanoscale precipitates need transmission electron microscopy; differential scanning calorimetry measures precipitation and reversion heat effects and can tell whether solution and aging were on target. Sample with furnace-load test coupons and record their positions — that record is itself the evidence of oven uniformity. Criteria follow the drawing, material standard and technical agreement; this card gives method, not limits.

#### Scope statement
This card covers the mechanism of precipitation strengthening and the aging process (window, defects, acceptance). Solution treatment itself belongs to [[solution-treatment]]; the room-temperature tier belongs to [[natural-aging]]; cryogenic treatment and dimensional stability belong to [[cryogenic-treatment]]; steel's quenching and tempering belong to [[quenching]] and [[tempering]]; stress relief to [[stress-relief-annealing]]; vacuum heat treatment to [[vacuum-heat-treatment]]; hot isostatic pressing to [[hot-isostatic-pressing]]. Full definitions of alloy grades and temper codes are in the material standards.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Aging strength-time curve: the supersaturated solution precipitates strengthening phases, strength climbing to a peak then falling back over-aged">
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <path d="M72 180 C120 170 170 140 214 108 C244 86 274 82 300 88 C322 94 340 108 352 126" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="274" cy="82" r="5" fill="var(--orange)"/>
  <line x1="274" y1="82" x2="274" y2="192" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="40" y="32">Strength</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="256" y="66">Peak strength</text>
    <text font-size="12" x="96" y="150">Under-aged (more to gain)</text>
    <text font-size="12" x="300" y="140">Over-aged</text>
    <text font-size="12" x="60" y="221.4">T6 peaks, T7 dips a bit for corrosion resistance</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="266" y1="70" x2="272" y2="78"/>
  </g>
</svg>
```

### 一句话
Let the supersaturated solution sit and it precipitates fine strength — climbing to a peak, and past the peak is over-aging.

### 使用场景
**什么时候用**
- Heat-treatable aluminum's final strengthening (profiles, forgings, plate)
- Titanium and nickel-alloy strengthening
- High strength-to-weight structures (aerospace, sporting goods)
- Automotive lightweighting's 6xxx extrusions and cast Al-Si parts (battery-pack frames, rocker rails, subframes)

**什么时候不用**
- Non-heat-treatable aluminum (pure Al, Al-Mg) — only work hardening
- Structures whose strength must survive welding (aged material's HAZ softens — re-age)
- Dimensional-stability-first precision parts (over-age or cryo-cycle instead)
- Large die castings (subsurface porosity blisters during the high-temperature solution treatment — take non-heat-treatable alloys)
- Parts still facing heavy cold forming or riveting (peak-aged plasticity drops; finish within the natural-aging window)
- Long service near the aging temperature (continues to over-age and soften)

### 主线位置
当前: 1
标题: Aging flow
说明: Solution first, aging sets the peak; the heat is everything

1. Solution treat —— dissolve hot, quench frozen (the prelude)
2. Transfer fast —— manage the solution-to-aging window
3. Artificial aging —— soak per the curve (oven uniformity is the lifeline)
4. Peak call —— pull parts per the time curve's peak
5. Inspect —— mechanicals + conductivity double check

### 容易混淆
- vs **Tempering**：hardening up vs softening down — aging precipitates and strengthens (hardness up); tempering decomposes martensite (hardness down); "aging goes strong, tempering goes tough". The difference is mechanism and hardness direction.
- vs **Solution Treatment**：precipitating vs dissolving — aging precipitates the strength (hard); solution redissolves the second phase (soft); the two are the combo's two moves. The difference is the direction of structural change.
- vs **Natural vs Artificial Aging**：room temperature vs heated — natural aging (T4, days to years at room temperature, slow to peak); artificial aging (T6, hours hot, faster and higher peak); "natural is slow, artificial is fast". The difference is temperature and time scale.
- vs **Quenching**：phase transformation vs precipitation hardening — steel's quench relies on the martensitic transformation (no precipitation; hardness from carbon supersaturation and lattice distortion), while aging relies on second-phase precipitation (no transformation; hardness from precipitates blocking dislocations). Both start from a fast quench, but the strengthening source differs.

### 选择题
7xxx aerospace aluminum sometimes ships as T7 (over-aged) rather than T6 (peak-aged), giving up a little strength for what?
- A. Better machinability
- B. Stress-corrosion and exfoliation resistance — the peak-aged precipitate distribution is intergranular-corrosion sensitive; over-aging tunes the precipitates into a corrosion-proof state, the balance aerospace thick plate usually takes
- C. Higher strength
- D. Lower cost
答案: B
解析: High-strength aluminum's "strength vs corrosion" tension is tuned by temper — T6 peaks strength, T7 trades a little for corrosion resistance (thick-section stress corrosion is a serious matter); over-aged strength is actually lower (C backwards), and the longer cycle costs more (D).

### 接下来学什么
- [[solution-treatment]] —— aging's prelude: solution treatment
- [[cryogenic-treatment]] —— the cold treatment: cryogenic treatment
- [[natural-aging]] —— the room-temperature tier: natural aging
