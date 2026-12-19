## 726. Work Hardening (Strain Hardening)

- id: `work-hardening`
- 主题: `t7`

### 你可能会说

> Cold-drawn wire grows harder with every pass — work hardening is strength for free.

### 是什么
Work hardening is the phenomenon and process in which a metal gains strength and hardness and loses ductility during room-temperature plastic deformation — "deformation itself is the strengthening", the source of strength for free in cold-drawn, cold-rolled and cold-headed parts. It needs no heating and no alloying elements: just deform the metal until it hardens — strain is the dose, annealing the antidote. Unlike strengthening by transformation or precipitation (quenching, aging), it happens at room temperature and takes effect the moment the deformation does.

### 别名
Strain hardening、Cold work strengthening、Deformation strengthening

### 正文分点
#### Principle
Room-temperature plastic deformation multiplies dislocations (line defects) inside the metal and tangles them — the denser the tangle, the harder further deformation becomes (dislocations must move to deform; the tangle blocks the way) — strength and hardness rise, elongation falls. A universal law of metals (most visible in FCC austenitic stainless, copper, aluminum; present in BCC iron-carbon steels too). "Dislocation tangle" is work hardening's entire physics; conversely, annealing clears the tangle (softening) — cold hardening and annealing are two faces of one coin.

Zoom into the chain: plastic deformation proceeds by dislocation glide; gliding dislocations cut and tangle with one another, and are blocked by grain boundaries and second phases — dislocations are consumed and multiplied at once, so the density climbs from the annealed state (roughly 10¹⁰–10¹² m⁻² up to 10¹⁴–10¹⁶ m⁻² after heavy cold work; typical magnitudes, illustrative). Their long-range stress fields interfere and the mean free path shrinks, so the flow stress rises roughly with the square root of density — the Taylor relation (τ ∝ √ρ, illustrative).

The hardening curve is not a straight line: at high strain dislocations arrange into walls and cells, forming deformation cells and subgrains, and the hardening rate slackens. In low stacking-fault-energy metals (austenitic stainless steel, Hadfield steel) dislocations cannot cross-slip easily and tangle more densely, so hardening is steeper; deformation twinning can lift the curve another notch. Metastable austenitic stainless has one more trick — cold deformation induces α′ martensite, strength jumps and ductility drops, and a cold-rolled 301/304 strip being picked up by a magnet is the shop-floor check.

Thermodynamically, cold work stores part of the deformation work inside the metal as dislocations and defects (stored energy, a few percent of the deformation work — illustrative), so the material becomes harder and less stable. Below the recrystallization temperature, dislocations rearrange and opposite-sign dislocations annihilate (recovery); above it (about 0.4 of the melting point on the absolute scale, illustrative; for steel on the order of four to five hundred Celsius) new grains grow inside the deformed grains and swallow the old structure, wiping the hardening out. Hence the shelf life of work hardening is set by temperature — the reason cold-worked parts make poor high-temperature service parts ([[annealing]]).

#### What it makes
Strength gains by design: cold-drawn wire (drawing's hardening doubles high-carbon wire strength — tire cord, spring wire), cold-rolled sheet (hardened strength + surface quality), cold-headed bolts (shank strength for free — noted in the cold heading entry), manganese steel tracks and crusher jaws (Hadfield steel "hardens as it is struck" — surface deformation hardens under impact while the core stays tough; water toughening plus impact hardening in combo), austenitic stainless strengthening (cold-rolled strip). The limit: ductility exhausts and annealing must restore it (the chain's "hard-soft cycle").

By part: prestressed wire and strand reach design strength through many cold-drawing passes; cold-rolled strip ships in hard, half-hard and similar tempers (industry convention, per the product standard and purchase agreement); cold-headed and cold-extruded parts gain strength from upsetting hardening; cold-drawn copper and aluminium busbars gain strength and lose a little conductivity.

NEV use cases are just as dense: the drive motor's silicon-steel laminations harden at punched and sheared edges and lose magnetic performance, so they are annealed back ([[annealing]]); thin-wall cold stamping of battery housings and trays must account for forming hardening and springback; AHSS body stampings are valued by as-formed properties. But heat-treatment-free has limits: cold work gives strength and takes ductility and toughness, raising the yield-to-tensile ratio; for high strength grades (high-strength bolts) quenching and tempering are still needed ([[quenching]], [[tempering]]).

#### Work hardening is a double-edged sword
Uses: heat-treatment-free strengthening (low cost and energy), spring relaxation resistance (cold-work stabilization), manganese steel's self-hardening. Troubles: further deformation gets harder (every pass takes more force — the root of intermediate anneals), machining gets harder (the hard layer wears tools — parameters and tool choice must account for it), stress-corrosion sensitivity (residual stress + hardened structure). Managing work hardening = "use its strength, guard against its troubles".

Two more troubles top the shop-floor list: residual stress and dimensional stability — a cold-worked part carries self-balanced tension and compression, and later milling or cutting breaks the balance so the part distorts (a cold-rolled plate warps after milling, a cold-drawn bar bows after being cut short), which is why precision parts get stress relief after rough machining ([[stress-relief-annealing]]); and welding — the heat-affected zone is heated into the recrystallization range, the hardening is lost and the joint softens locally, so important joints are qualified by joint testing (governed by the applicable standard and procedure qualification).

#### Key parameters and typical magnitudes
The dose of work hardening is strain, expressed in engineering as true strain or reduction in area. Convert the tensile curve to true stress–true strain and fit the Hollomon relation (σ = Kεⁿ); n is the strain-hardening exponent and K the strength coefficient: the larger n, the more uniformly the material deforms and the later necking arrives (uniform elongation in true strain is numerically close to n, illustrative), which favours deep drawing; a small n means local necking as soon as it deforms. Typical magnitudes: low-carbon steel n around 0.2, austenitic stainless up to 0.4–0.5 (typical magnitudes, illustrative, varying with state and direction).

How much strength is gained depends on the material and the accumulated strain: cold rolling 304 strip from the annealed state to a medium reduction can multiply yield strength several-fold while elongation drops from the 40% range to single digits (illustrative); multi-pass drawing of high-carbon wire can also double strength. Hardness is the handiest proxy on the floor — a microhardness gradient across depth shows how hard and how deep the hardened layer is; but hardness reflects only the local spot, so acceptance pairs it with tensile testing (strength, elongation, n) plus bend and impact.

Temperature defines "cold": below the recrystallization temperature is cold working, above it hot working (deformation with dynamic recrystallization, so hardening does not accumulate), and the middle ground is warm working. Work hardening decays with temperature: the hotter and the longer the service, the fuller the recovery — high-temperature parts are selected on properties at service temperature, not on the room-temperature cold-worked state.

#### Process window and selection criteria
Multi-pass forming is the main battlefield: drawing, cold rolling and cold extrusion split the total deformation into passes, each pass's reduction held within the remaining ductility (wire drawing commonly 15%–25% per pass, illustrative); between passes two signals decide whether an intermediate anneal is due — accumulated true strain nearing the ductility limit, or hardness and breakage rate over the cap. Anneal too soft and earned strength is lost; too little and the next pass will not pull — which is exactly where the "hard-soft cycle" turns.

Criteria differ by process: cold heading needs spheroidizing first for enough ductility ([[spheroidizing]]) plus phosphating and soap lubrication, with the heading ratio and die fillets deciding whether one blow suffices; cold stamping looks at n and r values (plastic strain ratio) — a large n resists necking, a large r resists thinning, and springback is compensated for the hardened state; cold rolling watches rolling force and shape; shot peening and burnishing harden only the surface, trading residual compression for fatigue life ([[shot-peening]], [[burnishing]]).

Selection closes on four questions: will there be more heavy deformation (yes — cap the accumulated hardening and leave room for an anneal); does service need ductility and toughness (yes — do not spend all the hardening); will it be welded (yes — avoid the hardened zone or qualify by joint test); will service temperature be high (yes — switch to heat-treatment strengthening). One window is easily overlooked — critical reduction: parts deformed only a few percent (illustrative) recrystallize into abnormally coarse grains on annealing, and end up more brittle instead.

#### Typical defects
Cracking: deformation past the ductility limit (multi-pass + intermediate anneals). Growing springback: hardening raises elastic recovery (press-brake compensation must track the hardening state — one die, different springbacks). Anisotropy: rolling's directional flow lines (sampling direction management). Residual-stress distortion: cold-work internal stress (stress relief afterwards). Acceptance: "hardness (tracking the hardening degree) + property directionality" — hardness is the shop-floor index of how hardened the part is.

Fracture form gives another identifier: drawing breaks often show cup-and-cone fractures and a bamboo-like surface (excessive per-pass reduction, poor lubrication); cold-rolled cracks start mostly at the edges; cold-heading cracks sit at head folds or the bulge — the form points to the match of reduction, lubrication and die fillets, not to a vague "bad material". Beyond hardness and directionality, critical parts get hardened-layer depth (microhardness gradient or metallography), residual stress ([[residual-stress-testing]]), n and uniform elongation ([[mechanical-testing]]), and metastable austenitic steels also get a strain-martensite check ([[metallographic-analysis]]).

#### Boundary statement
Boundary: this card covers the work-hardening mechanism itself — principle, parameters, process window, defects and selection criteria. Softening belongs to [[annealing]]; low-temperature stress relief alone to [[stress-relief-annealing]]; spheroidizing pre-treatment to [[spheroidizing]]; surface-only equivalents to [[shot-peening]] and [[burnishing]]; transformation strengthening to [[quenching]] and [[tempering]]; precipitation strengthening to [[age-hardening]]; downstream processes to [[cold-upsetting]], [[drawing]], [[rolling]], [[cold-extrusion]], [[blanking]], [[bending]], [[deep-drawing]]; testing to [[hardness-testing]], [[metallographic-analysis]], [[residual-stress-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Work-hardening stress-strain curve: plastic deformation past yield demands ever greater stress, the hardening slope rising with strain">
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <path d="M60 192 L118 92 C126 80 134 78 142 80 C180 92 236 116 320 138" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="118" y1="92" x2="118" y2="192" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="60" y1="92" x2="118" y2="92" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
  <circle cx="118" cy="92" r="4" fill="var(--orange)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="36" y="34">Stress</text>
    <text font-size="12" x="352" y="208">Strain</text>
    <text font-size="12" x="60" y="84">Yield point</text>
    <text font-size="12" x="180" y="100">Hardening slope: ever harder</text>
    <text font-size="12" x="120" y="208">Plastic strain</text>
    <text font-size="12" x="10.6" y="221.4">Cold work gains free strength; annealing restores ductility</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="128" y1="92" x2="176" y2="96"/>
  </g>
</svg>
```

### 一句话
Plastic deformation itself makes the metal harder and stronger — dislocations tangle ever denser; cold-worked parts get strength for free.

### 使用场景
**什么时候用**
- Strength gains in cold drawing, rolling, heading (heat-treatment-free)
- Hadfield steel impact parts (self-hardening wear)
- Spring relaxation stability after cold forming
- Austenitic stainless strengthening

**什么时候不用**
- Follow-on forming that needs ductility (hardening is the obstacle — anneal)
- High-temperature service (heating past recrystallization erases it — the hot-service caveat for Hadfield steel)
- Fatigue- and residual-stress-sensitive precision parts (pair with stress relief)
- Critical joints in welded structures (the HAZ anneals soft; use joint-tested strength)
- Seismic and impact-resistant structures (higher yield-to-tensile ratio, less plastic reserve)

### 主线位置
当前: 1
标题: Work hardening factors
说明: Deformation sets the hardening; annealing manages recovery

1. Design the strain —— set deformation degree for target strength
2. Pass by pass —— heavy reduction split into passes, per-pass amounts controlled
3. Intermediate anneal —— soften when ductility runs out
4. Stress relief —— remove residual stress when needed
5. Inspect —— hardness and property directionality

### 容易混淆
- vs **Quench Hardening**：deformation vs transformation — work hardening rides dislocation tangles (room temperature, no heating); quenching rides the martensite transformation (heat and rapid cooling); "cold hardening skips the furnace, quench hardening demands the quench". The difference is mechanism and energy.
- vs **Age Hardening**：tangles vs precipitates — work hardening acts immediately (deform and it hardens); aging waits for precipitation (a time-temperature curve); "cold hardening is instant, aging follows the schedule". The difference is the time dimension and mechanism.
- vs **Solid-Solution Strengthening**：defect vs solute — work hardening is a dislocation-density effect; solid-solution strengthening is a solute-atom effect (alloying elements dissolved in the matrix); they stack. The difference is the strengthening carrier.

### 选择题
Hadfield steel crusher jaws "harden in service". What is the self-strengthening mechanism?
- A. Friction heat quenches the surface
- B. Impact plastically deforms the surface layer into work hardening — surface hardness climbs in service while the core stays tough against fracture; "self-strengthening in service" by design
- C. Abrasives polished the surface
- D. The material age-hardens with heat
答案: B
解析: Hadfield steel (all-austenite after water toughening) is designed as "tough core, hardening face by impact" — service impact IS deformation, deformation IS hardening; friction heat is nowhere near quenching conditions (A), polishing changes no hardness (C), and aging is another mechanism (D).

### 接下来学什么
- [[shot-peening]] —— surface work hardening in engineering: shot peening
- [[annealing]] —— the antidote to hardening: annealing
- [[stress-relief-annealing]] —— the antidote to cold-work residual stress: stress relief annealing
- [[cold-upsetting]] —— a typical downstream of work hardening: cold heading
- [[drawing]] —— the harden–anneal loop of "draw a pass, anneal a pass"
