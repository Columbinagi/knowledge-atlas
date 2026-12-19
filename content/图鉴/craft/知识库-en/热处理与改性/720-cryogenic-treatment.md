## 720. Cryogenic Treatment

- id: `cryogenic-treatment`
- 主题: `t7`

### 你可能会说

> A gauge block may not drift in ten years — cryo forces out every last bit of retained austenite.

### 是什么
Cryogenic treatment takes quenched steel down to tens to over a hundred degrees below zero, pushing retained austenite to finish transforming and fine carbides to precipitate — the supplementary treatment for dimensional stabilization of gauges and wear gains in tool steels. It changes no chemistry and never runs as a stand-alone step: it always sits on the quench — cryo — temper chain. It cannot rescue a part that quenching failed to harden; what it does is finish the step quenching left unfinished.

### 别名
Cold treatment、Ice treatment、Deep cryogenic (the colder tier)、Cryo treatment

### 正文分点
#### Principle

After quenching, some austenite always remains untransformed (retained austenite — the part that never cooled below the Ms/Mf lines): it converts slowly over time (the dimension drifts — gauges' drifting root). Cryo pushes the temperature lower (tens to over a hundred below zero), forcing the retained austenite to finish its martensite transformation; the cold also drives out micro-fine carbides (completed with later tempering). "Forcing the austenite + refining precipitates" is cryo's dual action — it never runs alone, always on the "quench — cryo — temper" chain.

How much retained austenite is left is set by the steel grade and the quench end point: the more carbon and alloying elements, the lower Ms and Mf (Mf can be pressed to over a hundred degrees below zero), and the more retained austenite survives when cooling stops at room temperature — high-carbon gauge steels and bearing steels commonly keep ten to twenty percent after quenching (typical order, varying with grade and process), while low-carbon steels leave next to nothing. It is a metastable phase, not an equilibrium structure: it still transforms slowly during long room-temperature standing, and the transformation comes with volume expansion (a few percent in order of magnitude) — which is exactly where a gauge block's drift comes from.

Cryo pushes this unfinished transformation on at a lower temperature: the martensitic transformation is shear-type and needs no carbon diffusion, and the driving force grows as temperature falls. But lower is not automatically better — the transformation stops below Mf, and cooling under Mf produces no more structure, only more thermal stress and cost; the tier is chosen against the steel's Mf, not by chasing -196 °C.

#### Temperature tiers: cold treatment and deep cryogenic

Industry splits the family by temperature into two tiers: ordinary cold treatment at about -40 to -80 °C, usually in a dry-ice and alcohol bath (dry ice sublimes at about -78 °C); deep cryogenic (also called ultra-cryogenic) at about -120 to -196 °C, where liquid nitrogen at -196 °C is the common cold source. The boundary is usually drawn near -80 °C — an industry habit, not a standard definition; the product specification governs.

Tier selection looks at the steel's Mf and the retained-austenite target: only when Mf sits above the chosen temperature is there room for further transformation; in the rare high-alloy steels whose Mf is itself extremely low, cryo cannot force it clean either, and only repeated tempering and thermal cycling can settle it. Cost and crack risk also climb with temperature — gauges, precision parts and tool steels use the deep tier, while general structural parts that only need dimensional stability are served by the cold-treatment tier.

#### Stabilization and the sequence discipline

"Quench → cryo → temper" is the standard order: retained austenite is unstable after quenching, and an intermediate temper before cryo prevents cracking (quench stresses are large) — then cryo (the trade's safe flow is "temper, cryo, temper") — direct cryo of untempered quench parts carries high crack risk. Cryo must be followed by tempering (the fresh martensite is brittle and stressed). Wrong order zeroes the gains and adds risk — "cryo's discipline is the sequence".

Behind the sequence sits a real contradiction: retained austenite shows stabilization — after a room-temperature hold, or a mid-way rise of tens of degrees, carbon atoms segregate in the austenite and further cooling no longer cleans it out. So two routes compete: cryo as soon as the quench ends, the most complete transformation but with quench stress unreleased and crack risk high; or a pre-temper (typically 120 to 150 °C) to release stress before cryo, safer but at the price of stabilization discounting the transformation. Choose by part: thin-wall, complex, high-alloy parts take the safe route, while simple high-carbon gauge parts can go quench-then-cryo directly.

Tempering after cryo has another reason: the freshly formed martensite is highly carbon-supersaturated, internally stressed and brittle — used or handled untempered, it may snap; tempering also lets the carbides that cryo encouraged actually precipitate and settles the structure. The tempering temperature follows the steel grade and hardness requirement, generally not below the conventional temper, so the cryo gains are not handed back — the process document governs.

#### Process window: temperature, soak, ramp and equipment

Temperature is set by the steel's Mf and the retained-austenite target, not by chasing the lowest number. Soaking aims to bring the core to temperature and finish the transformation, not to last longer: estimate from effective section and load — an industry order of about one hour per 25 mm of section and one to four hours in total (indicative; adjust to equipment and part shape); once at temperature the transformation completes quickly, and extra soaking only adds energy and condensation risk.

The ramp rate is cryo's most overlooked window: cooling too fast (liquid nitrogen straight onto the part) builds thermal stress and cracks thin-wall or section-change parts; shop practice holds the cooling rate at a few degrees per minute (typically 1 to 3 °C/min, set by part shape and equipment), soaks evenly at temperature, and ramps back up in controlled stages. Warming too fast also condenses moisture on the surface — a gauge that condenses will rust, a trap the shop keeps stepping into.

Equipment and loading: liquid-nitrogen immersion cools fast and hard; spray-type and programmable cryo chambers control temperature and rate. Leave gaps between parts, support thin-wall parts with fixtures, and warm back to near room temperature inside the chamber before drying and rust protection. Liquid nitrogen vaporizes into an oxygen-deficient atmosphere and freezes skin on contact — ventilation and protection are part of process safety.

#### Carbide precipitation and the limits of wear gains

The second gain is wear resistance: the cold shrinks the martensite lattice further and multiplies defects, so during tempering the carbides nucleate more densely and stay finer and more dispersed, which serves wear resistance and hot hardness. This is a different matter from the retained-austenite transformation — one is precipitation, the other transformation.

The mechanism details remain debated: whether cryo precipitates carbides directly or only improves the tempering precipitation is still argued. The usable evidence is mainly comparative testing — HSS tools, some die steels and bearing steels show life gains after cryo (industry-verified order); the size of the gain depends on the material and the wear mode, clear in abrasive wear and possibly insignificant under impact or high-temperature conditions.

#### What it makes

Dimensional stabilization of gauges and precision parts (retained austenite zeroed — micrometers and gauge blocks drift-free for decades), wear gains in tool and bearing steels (fine carbides — HSS tools' life gains after cryo are industry-proven), deep stabilization of carburized parts. Both selling points have clear physics, but cryo is often mythologized — "cryo fixes everything" is a misconception; its gains live mainly in those two scenarios.

The gain language differs by scenario: gauges are judged on retained-austenite content and dimensional-stability tests, tools and bearings on life comparison (tool life, die hits), carburized parts by service condition. Cryo barely moves hardness — selling it as harder sells it wrong.

#### Typical defects

Cracking: wrong sequence or cooling too fierce (liquid nitrogen straight onto thin walls). Size not stable: retained austenite not fully transformed (magnetic or X-ray measurement of its content). No visible gain: the material has little retained austenite to begin with (limited gains — measure the austenite content first and decide whether it is worth doing). Cryo acceptance: "retained austenite content + dimensional stability test + wear test" — do not take the marketing at its word.

Defect reading goes with testing: cracking is found with magnetic particle or penetrant on the surface (section changes and sharp corners are the hot spots — see [[magnetic-particle-testing]]); retained austenite that did not transform is measured by magnetic or X-ray diffraction methods, then checked again by re-measuring dimensions after thermal cycling. Three shop problems also get blamed on cryo: condensation rust (warming not completed), distortion (uneven clamping and cooling), and brittle fracture (handled or used untempered after cryo).

#### Verification and inspection

Retained-austenite content is the first acceptance item, with three measurement routes doing different jobs: X-ray diffraction gives quantity and high precision and is standard in the lab and in arbitration; the magnetic method exploits austenite's non-magnetic nature, converting saturation magnetization into content — fast and suited to shop sampling; metallography reaches only qualitative to semi-quantitative. A reported content must come with its method and sampling location, or the numbers are not comparable.

The dimensional-stability test is closest to service: measure the same dimension repeatedly before and after cryo and after aging; the stricter version thermal-cycles the part across the service temperature range and re-measures, checking for drift from any remaining transformation — the most direct simulation of no drift in ten years. Wear is covered by bench wear tests or service-life comparison; hardness cannot serve as the acceptance item — cryo barely changes it, so hardness alone cannot tell whether the treatment was done right.

#### Process chain and boundary

Cryo's place in the chain is fixed: upstream is quenching [[quenching]], with an optional pre-temper against cracking, then cryo and tempering [[tempering]], then straightening [[straightening]] and grinding. Cryo must come before finish machining — the distortion from transformation and stress release has to be absorbed in the grinding stock.

Gauges also need stabilizing tempering or low-temperature aging: cryo takes retained austenite to its minimum, and subsequent low-temperature tempers settle the fresh martensite and residual stress before the dimensions truly lock; cryo alone is not a stabilization scheme.

Boundary: this card covers the mechanism, temperature tiers, sequence, parameters and acceptance of cryo itself. Tempering belongs to [[tempering]], quench-and-temper to [[quench-and-temper]], vacuum heat treatment to [[vacuum-heat-treatment]], stress relief of unhardened parts to [[stress-relief-annealing]], carburizing to [[carburizing]], and martempering and austempering to [[martempering]] and [[isothermal-quenching]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cryogenic cycle: the quenched part drops below zero to force retained austenite to transform, then warms and tempers immediately">
  <line x1="60" y1="112" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="112" x2="372" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
  <path d="M74 96 L116 96 C140 140 160 168 184 172 L210 172" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M210 172 C240 168 262 140 282 128 L320 118 L348 116" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="38" y="116">Freezing point</text>
    <text font-size="12" x="30" y="196">Below zero (cryo)</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="60" y="84">In as-quenched</text>
    <text font-size="12" x="196" y="150">Retained austenite forced</text>
    <text font-size="12" x="292" y="100">Warm · temper</text>
    <text font-size="12" x="30.4" y="221.4">Cryo without temper = crack risk: sequence is discipline</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="200" y1="144" x2="212" y2="160"/>
    <line x1="316" y1="104" x2="322" y2="114"/>
  </g>
</svg>
```

### 一句话
Drop below zero after quenching and finish the retained austenite — the gauge's decade of no drift, with tempering always on cryo's heels.

### 使用场景
**什么时候用**
- Dimensional stabilization of gauges, gauge blocks, precision lead screws
- Wear gains in HSS tools and bearing parts
- Deep stabilization of carburized-quenched parts
- Long-term dimensional holding of precision bearing rings and precision mating parts
- Dimensional locking of inspection tools, fixtures and reference parts (with stabilizing temper)

**什么时候不用**
- Materials with little retained austenite anyway (limited gains)
- Thin-wall complex parts (crack risk outweighs the gain)
- Budget-sensitive ordinary parts (the cost does not pay)
- Parts under-hardened by quenching (cryo does not fix the quench)
- Parts that only need stress relief, not dimensional stability (stress-relief annealing is more direct)
- High-temperature service dominated by creep or oxidation (limited gain from cryo)

### 主线位置
当前: 1
标题: Cryo flow
说明: Quench — temper — cryo — temper; the sequence is discipline

1. Quench —— conventional quench (martensite + retained austenite)
2. Pre-temper —— release stress against cryo cracking
3. Cryo —— down to tens-to-over-a-hundred below zero, soak even
4. Warm up —— slow return (against thermal shock)
5. Final temper —— stabilize the fresh martensite, inspect

### 容易混淆
- vs **Tempering**：cold-forced transformation vs hot stress relief — cryo pushes temperature "down" to force retained austenite; tempering pushes it "up" to stabilize structure; the two complement in sequence. The difference is temperature direction and purpose.
- vs **Shrink-fitting (cold assembly)**：treatment vs assembly aid — cold assembly uses liquid nitrogen to shrink a part for fitting (no property change); cryo treatment changes structure (property goals); "cold fit is a means, cryo is a treatment". The difference is purpose.
- vs **Cryo stress relief**：transformation vs pure cooling — some cryo processes headline "residual stress removal" (low temperature relaxes by micro-plasticity), a different mechanism tier from "forcing transformation"; wear gains ride on transformation, stabilization on both. The difference is mechanism emphasis.
- vs **Ordinary cold treatment (ice treatment)**：the same process at two temperature tiers — ordinary cold treatment at about -40 to -80 °C (dry ice), deep cryogenic at about -120 to -196 °C (liquid nitrogen); same mechanism, and the difference is transformation completeness, cost and risk, not two different processes. The difference is the temperature tier.

### 选择题
A precision gauge block adds cryogenic treatment after quenching. What is it most directly eliminating?
- A. Surface oxide scale
- B. Retained austenite — it converts slowly at room temperature to martensite with volume expansion, drifting the block's size continuously; cryo finishes the transformation in one go and tempering stabilizes it
- C. Surface hardness
- D. Magnetic permeability
答案: B
解析: A gauge's lifeline is "no drift in ten years" — retained austenite's slow change is the drift source, and cryo + temper zeroes it; scale goes to grinding (A), hardness is gained not removed (C), and permeability is irrelevant (D). On sequence, cryo is placed after quenching and before tempering, and it still needs tempering after — cryo without temper leaves the drift unfixed and adds crack risk.

### 接下来学什么
- [[quenching]] —— cryo's upstream: quenching
- [[tempering]] —— the temper that brackets cryo
- [[stress-relief-annealing]] —— another stabilizer: stress-relief annealing
