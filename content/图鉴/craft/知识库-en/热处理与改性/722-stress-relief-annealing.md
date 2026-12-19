## 722. Stress Relief Annealing

- id: `stress-relief-annealing`
- 主题: `t7`

### 你可能会说

> Afraid of distortion after rough machining — insert a stress relief pass.

### 是什么
Stress relief annealing heats the workpiece to the low-temperature region below the transformation point and cools slowly, removing internal stress while leaving structure and properties untouched — precision parts' "insurance operation" against distortion. It changes neither hardness nor structure; its only goal is to bring residual stress down to a safe level. Whether a step counts as stress relief annealing is read from two things: the temperature stays below the transformation point, and heating, soak and cooling are all slow. It usually appears as an insert in the process chain.

### 别名
Low-temperature annealing、Stress-relieving、SR treatment (welding's PWHT core content)

### 正文分点
#### Principle
Machining accumulates internal stress (cutting, welding, cold forming, casting), held as a "taut net" — release the constraint (deep slots, holes, removing fixtures) and the stress redistributes, warping the part. Stress relief heats one-two hundred degrees below the transformation point: atoms gain slight mobility and micro-plastic flow "relaxes" the stress net — structure and hardness essentially unchanged (below the transformation point). "Relax the net without changing it" is the essence: stress gone, structure as-was.

Residual stress has three sources: thermal stress from uneven heating and cooling (welding, casting and quenching are the classics), transformation stress from the volume change that accompanies a phase change, and mechanical stress from cutting, cold forming, straightening and assembly. The three superpose into a self-balancing stress field — tension and compression cancelling out, nothing visible from outside; cut away part of the material and the balance breaks, the stress redistributes, and only then does the part bow, twist or shrink.

Why stress bleeds below the transformation point: there the atoms diffuse well enough — carbon migrates, dislocations climb and rearrange — so stress relaxes through micro-plastic flow and creep; yet the temperature is too low to re-austenitize the structure, so grains and hardness stay as they were. Relaxation speed is extremely temperature-sensitive — a lower soak cannot be bought back with time; relaxation also has a limit, so the soak is set by "through heat + target residual stress", not by "longer is better".

Cooling is part of the process too: cool too fast and the surface contracts first, the core later, creating a fresh layer of stress — "bleed old stress, add new stress" is the classic directional error. For quenched-and-tempered parts the temperature must also stay below the original tempering temperature, or it is a second temper.

#### What it makes
Post-weld stress relief of welded structures (pressure-vessel PWHT — a code-mandated item), stabilization of precision parts after rough machining (semi-finish → stress relief → finish — forestalling later distortion), cold-formed parts (cold-coiled springs stress-relieved to set, cold-drawn stock), castings' casting-stress relief, blank stabilization before machining. Result: subsequent distortion risk plummets, dimensional stability rises. "Stress-relieve after semi-finish, before finish" is the precision machining chain's standard insert — precision spindles and lead screws all run it.

One more inlet that is easiest to miss: straightening. Straightening pushes the part back through local plastic deformation and leaves new stress in the surface layer, so for precision parts "straighten → relief" must run as a pair. Relief's benefit has only two landing points: dimensional stability and cracking resistance — residual tensile stress is an important condition for stress corrosion and delayed cracking; relief raises no strength and changes no structure.

#### "Where will it distort" decides where to insert the relief
Precision distortion usually appears "after big material removal" (stress release) or "after heating in service" (stress-relaxation warp) — so stress relief goes "after heavy removal, before finishing", leaving the finished part no "internal-stress inventory". Welded structures' stress lives in the weld zone (from the weld thermal cycle) — PWHT unbinds the whole seam. "Predict where distortion will happen and bleed the stress early" is stress relief's positioning logic in chain design.

How many passes depends on distortion sensitivity — not necessarily one: a relief before roughing the casting blank, one after roughing, one after semi-finishing, and a look before finishing. Every heavy step re-creates stress, so precision parts often get two or three.

Leave allowance for the relief itself: it brings slight distortion (stress release, surface scaling/decarburization), so it must sit before finishing and the finishing allowance must cover that change; cutting away a lot of material afterwards simply rebuilds the stress that was just bled.

#### Key parameters and typical magnitudes
Temperature is bounded by three ceilings: the transformation point (never cross it — the structure starts over), the original tempering temperature (quenched-and-tempered parts stay below, or it is a second temper), and the recrystallization temperature (cold-worked parts stay below, or the work hardening is wasted). Carbon and low-alloy steels commonly stress-relieve in the five-to-six-hundred-degrees-Celsius band (550–650 ℃ as a typical magnitude, indicative); aluminium alloys only in the one-to-two-hundred band (indicative), a narrow window; copper alloys likewise low-temperature only. Actual values follow the material spec and process documents.

Soak time is set by "through heating": hold after the core reaches temperature until the stress has relaxed. Shops often estimate by effective thickness — about one hour per 25 mm with a minimum soak (indicative); large loads, stacks and poor conductors take the upper end. Insufficient soak is the most common cause of incomplete relief, while over-long soak charges grain growth and scaling/decarburization.

Heating and cooling rates are hard constraints for thin-wall, slender and complex parts: process codes cap the rate in the hot range (a common magnitude of one to two hundred degrees Celsius per hour, indicative), and the more asymmetric the shape or the larger the wall-thickness difference, the slower it must go. Load on pads and supports, leaving channels between parts against sagging at temperature. Furnace uniformity decides whether a whole load qualifies: multi-point measurement, workpieces not directly facing burners or heating elements; acceptance reads the furnace record curve and the furnace sample, not just the setpoint.

#### Process window and selection criteria
Whether to insert a pass at all runs through four questions: where the stress comes from; how distortion-sensitive the part is (precision and slender parts often get two or three passes); how hot the material may go (take the lowest of tempering, recrystallization, aging and coating tolerance temperatures); and what furnace is available. Common combinations: rough → relief → semi-finish → relief → finish; post-weld → hydrogen release → relief → machining. The second relief is the one most often cut — it looks free for a while, then shows up as distortion after finishing or in service. Finished precision faces and stainless steel need protective atmosphere or vacuum.

#### Post-Weld Heat Treatment (PWHT) Essentials
Stress relief on weldments shows up as post-weld heat treatment (PWHT), with three aims: relax residual stress in the weld and heat-affected zone (against distortion and stress-corrosion cracking); temper the hardened weld structure; and team with hydrogen release against delayed cracking. Essentials: the heating band covers the weld and enough width on both sides (by wall-thickness multiples, per the applicable code); thermocouples on both the weld zone and the base metal; integral furnace treatment is preferred, and on-site local electric heating must guard against the new gradient stress between the hot band and the cold ends.

#### Typical defects
Incomplete relief: temperature low or soak short (residual stress still high — verify by blind-hole or X-ray diffraction measurement). Over-temperature changing properties: temperature straying above the transformation point (structure changed — control the domain). Scale: unprotected heating (fine before roughing; protect precision faces). Distortion worsening: heating/cooling too fast (thin walls' thermal stress — rate control). Acceptance: "measured residual stress + dimensional stability" — X-ray diffraction stress measurement is a routine outsourced test.

A few more defects tied to the relief itself: reheat cracking — precipitation-strengthened Cr-Mo-V steels crack in the coarse-grained weld HAZ within the relief temperature range; it must be prevented by material and process assessment, not fixed by raising the temperature. Property overshoot — a temperature above the original tempering or recrystallization temperature softens quenched-and-tempered parts a second time or recrystallizes cold-worked ones; a missing furnace record or a faulty thermocouple leaves the load treated as unverified.

#### Boundary
Boundary: this card covers only the mechanism, window, insertion logic, PWHT essentials and defect recognition of stress relief annealing; the annealing family's common principles belong to [[annealing]], tempering to [[tempering]], cryogenic stabilization to [[cryogenic-treatment]], work hardening to [[work-hardening]], scale-free heating to [[vacuum-heat-treatment]], residual-stress measurement to [[residual-stress-testing]], straightening to [[straightening]], and age hardening to [[age-hardening]]. Actual process values follow design and process documents.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Stress relief cycle: the workpiece heated to the low-temperature region below the transformation point and cooled slowly — stress removed, structure and properties unchanged">
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="72" x2="370" y2="72" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <path d="M78 184 C104 130 124 110 150 108 L240 106 C270 130 300 162 340 184" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="276" y="68">Never crossed</text>
    <text font-size="12" x="118" y="94">Low soak · slow cool</text>
    <text font-size="12" x="60" y="221.4">Relief after roughing — banked release by release</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="170" y1="102" x2="180" y2="108"/>
  </g>
</svg>
```

### 一句话
Below the transformation point, slow and low — structure untouched, internal stress bled out; the precision part's anti-distortion insurance.

### 使用场景
**什么时候用**
- Post-weld heat treatment of welded structures (pressure-vessel codes)
- Precision stabilization after rough machining (semi-finish → relief → finish chain)
- Setting cold-coiled springs, cold-drawn stock, cold-formed parts
- Large castings' casting-stress relief
- Re-relief after straightening (straightening introduces new stress)
- Post-weld stabilization of aluminium weldments such as e-drive housings and battery trays

**什么时候不用**
- Ordinary parts with little stress (not worth the cost)
- Parts keeping the as-quenched state (over-temperature softens — control it)
- Gauges better served by cryo (cryo + relief combination)
- Quenched parts needing property adjustment — that is tempering, not relief
- Parts already plated or painted — the relief temperature may damage the surface (go low-temperature or vibratory stress relief)

### 主线位置
当前: 1
标题: Stress relief flow
说明: Low-temperature relaxation; structure untouched

1. Load with rate control —— thin walls' heat-up rate limited
2. Low soak —— one-two hundred below the transformation point
3. Soak and relax —— the stress net slackens and bleeds
4. Slow cool out —— cooling rate controlled against new stress
5. Inspect —— measured residual stress and dimension confirmation

### 容易混淆
- vs **Full Annealing**：low relax vs high restart — stress relief below the transformation point (structure and properties kept); full annealing above it (structure starts over); "keep properties goes low, thorough softening goes full". The difference is temperature domain.
- vs **Tempering**：both low-temperature heating — tempering treats quenched martensite (quench stress + martensite decomposition); stress relief treats worked parts (no phase change, working stress only); "temper follows quench, relief follows machining". The difference is the partner process.
- vs **Aging**：two low-temperature families — stress relief relaxes the net by "micro-plastic flow"; aging strengthens by "precipitation"; temperature ranges may overlap but the mechanisms differ entirely. The difference is mechanism.
- vs **Cryogenic Treatment**：both are dimensional-stability aids — relief relaxes the stress net by heating, cryo forces retained austenite to transform by cooling; one treats "stress", the other treats "phase"; often combined, never interchangeable. The difference is the object acted on.

### 选择题
A precision lead screw's chain inserts stress relief between rough turning and finish grinding. What does it prevent?
- A. The screw rusting
- B. Bowing from stress rebalancing after heavy roughing removal — bleed the stress first and finish grinding holds its straightness
- C. The material hardening
- D. Surface roughness
答案: B
解析: A high length-to-diameter screw is extremely stress-sensitive — "rough → relief → finish" is the standard anti-distortion insert; hardness is essentially unchanged by stress relief (C), and roughness is grinding's business (D).

### 接下来学什么
- [[annealing]] —— the annealing family's parent: full annealing
- [[cryogenic-treatment]] —— another stabilization road: cryogenic treatment
- [[residual-stress-testing]] —— whether the relief worked: how residual stress is measured
- [[vacuum-heat-treatment]] —— heating that keeps precision faces unoxidized
- [[straightening]] —— straightening re-introduces stress; relieve again after it
