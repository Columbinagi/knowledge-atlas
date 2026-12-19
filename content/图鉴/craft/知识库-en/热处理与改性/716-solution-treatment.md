## 716. Solution Treatment

- id: `solution-treatment`
- 主题: `t7`

### 你可能会说

> The aluminum alloy must age-harden — solution-treat first to freeze it.

### 是什么
Solution treatment heats an alloy high enough for the second phase to dissolve fully into the solid solution, then rapid-cools to "freeze" the supersaturated state — the base heat treatment of stainless steels, aluminum alloys and nickel alloys, and age hardening's prelude. It changes no composition, only the "way the second phase exists": dissolved back into the matrix, frozen fast; aluminum's T4/T6/T7 tempers, stainless's post-weld corrosion recovery and high-manganese steel's water toughening all start with it.

### 别名
Solution quenching、Solution annealing (stainless steel's usage)、Water toughening (high-manganese steel's usage)、Solutionizing

### 正文分点
#### Principle
An alloy's room-temperature structure is "matrix + precipitates" (the strengthening phase has come out of solution); heated high (above the solvus), the second phase dissolves back into a single-phase solid solution; fast cooling (water quench) leaves no time to precipitate — a "supersaturated solid solution": soft, ductile, unstable. "Dissolve hot + freeze fast" is solution treatment's two moves — its own output is a "soft, awaiting-strengthening" state; strengthening waits for aging (artificial or natural aging precipitates the phase finely — hardness and strength jump).

The solution temperature must sit above the solvus and below the solidus: too low leaves the second phase partly undissolved; too high melts the low-melting-point grain-boundary eutectic first — burning. "Lower limit keeps dissolution, upper limit prevents burning" are the window's two edges; fast cooling must beat the critical cooling rate for precipitation so the alloy stops in the supersaturated metastable state.

The supersaturated solid solution is "a wound-up spring": solute forced to stay in the lattice, lattice distorted, free energy high. It is soft and ductile — the best window for straightening and forming in the fresh-quenched temper (quench residual stress is still there, so thin-wall parts take care); the bulk of the strength waits for aging (the mechanism belongs to [[age-hardening|age hardening]]).

#### What it makes
Austenitic stainless's homogenization and corrosion recovery (welding precipitates chromium carbides causing intergranular attack — solution treatment redissolves the carbon and fast cooling keeps it in, restoring corrosion resistance); aluminum softening and aging prep (aluminum's "quench" — solution + aging is the standard treatment of 2xxx/6xxx/7xxx aluminum); high-manganese steel water toughening (wear steel — all-austenite after solution, work-hardening at the surface under impact); nickel alloy structure adjustment. "Dissolve — freeze — (age) precipitate" is heat-treatable aluminum's lifeline.

Stainless solution annealing usually sits around 1000–1100 °C (typical order of magnitude); the water quench keeps chromium carbides from precipitating in the sensitizing range and removes cold-work hardening along the way. Aluminum splits by alloy: 6xxx around 530 °C, 2xxx around 500 °C, 7xxx around 470 °C (typical windows, subject to alloy and temper); extruded profiles often quench in line (air, fog, water mist), plate and forgings water-quench. 6061-T6 is "solution plus water quench, then artificial aging at about 175 °C" (typical value).

High-manganese steel water toughening redissolves the as-cast grain-boundary carbides: soak around 1050–1100 °C and water-quench to single-phase austenite; if the cooling is too slow the carbides precipitate at the boundaries again and toughness drops. Nickel alloys' solution treatment sets grain size and the degree of γ′ dissolution; duplex stainless relies on solution plus water quench to balance the two phases and dodge σ phase; titanium's β solution and α+β solution map to different strength-toughness combinations.

#### Quench cooling and quench sensitivity
Cooling after solution is not "faster is always better" but the balance point between "fast enough" and "little distortion and cracking". The cooling-rate spectrum from fast to slow: brine, room-temperature water, warm water, polymer solution, fog, forced air, still air; the warmer the water and the poorer the agitation, the slower the cooling — the tank needs temperature control, circulation or stirring.

Quench sensitivity is the Achilles' heel of thick aluminum sections: the core cools slowly, the second phase precipitates during the cooling, and strength falls across the section (7xxx thick plate is the classic case). Countermeasures: raise the cooling rate, reduce the section, switch to a less quench-sensitive alloy; industry uses quench factor analysis to estimate the cooling-rate penalty.

Transfer time works the same way: the longer from furnace to quench, the lower the effective cooling rate — automatic quench systems and nitrate salt baths exist to compress that interval. Too fast cooling costs distortion and cracking: thin-wall and asymmetric parts need fixture quenching or press quenching, or warm water / polymer quench to slow the rate and then straighten.

#### Process window: temperature, soak and furnace loading
The limits come from the phase diagram and the burning temperature; in practice furnace temperature uniformity is the other control point: a temperature spread in the furnace becomes a property spread in the batch, amplified by aging into strength scatter, so the solution furnace needs uniformity surveys and zone control. Soak time is estimated from effective thickness and furnace type, aiming at "second phase dissolved, grains not grown"; stretch it and grain coarsening, clad layer diffusion and energy consumption all climb.

Two loading disciplines: airflow and attitude — leave channels between parts, hang thin-wall parts or rack them, avoid free deformation during heating and quenching; and no mixed-loading contamination — aluminum parts must not touch copper-alloy parts (the Al-Cu eutectic is low-melting; local erosion is possible), and stainless parts must be degreased before charging to prevent carburization. Aluminum parts mostly use forced-circulation air furnaces or nitrate salt baths; stainless in an air furnace oxidizes, so a protective atmosphere, vacuum or a later acid pickle is needed (acid pickling belongs to [[acid-pickling]]).

#### Solution + aging is "one combination punch"
Aluminum's strength rides on aging precipitation: solution treatment (dissolve and freeze) → aging (fine dense precipitation strengthens). Solution without timely aging, or the wrong aging temperature/time, and properties miss (under-aged weak, over-aged also weak — the precipitates coarsened). This "time-window sensitivity" is heat-treatable aluminum's management key (machine within the aging window after solution — even delay matters).

The time window is the core of production management: aluminum starts natural aging the moment it is quenched; 2xxx climbs noticeably within hours to days at room temperature, so straightening, forming and leveling must be done in the fresh-quenched temper — miss the window and the part must be re-solution treated; artificial aging sets temperature and time by alloy (T6 peak, T7 over-aging for corrosion resistance).

The repair route is "re-solution + re-age", but repeated solution treatment costs — grain growth, clad layer consumption, accumulated distortion, so it is usually limited in number; burnt parts cannot be saved. Temper designations are the instruction sheet: T4 natural aging, T6 artificial aging, T7 over-aging (see [[age-hardening|age hardening]]).

#### Sensitization and recovery in stainless steel
Stainless steel's solution treatment is called "solution annealing", and the problem it solves is sensitization: dwelling in the sensitizing range around 450–850 °C (typical order of magnitude), carbon precipitates as chromium carbides along the grain boundaries and "pulls" chromium away from the boundaries; the boundary loses corrosion resistance (intergranular corrosion). The weld heat-affected zone lands right in this range, which is why post-weld corrosion loss is a classic problem.

Recovery is solution treatment itself: heat above 1000 °C to redissolve the chromium carbides, then cool fast so the carbon cannot precipitate, and boundary chromium and corrosion resistance come back. Three preconditions are all required — hot enough, fast enough, and no later return to the sensitizing range. Stabilized steels (Ti, Nb) and low-carbon L grades are the material-side route; testing follows the stainless intergranular corrosion test method (standard name for reference), with bent specimens plus etching to look for cracks and weight loss.

#### Typical defects
Under-solution: temperature short, second phase not fully dissolved (uneven properties, poor aging response). Burning: temperature too high melts grain boundaries (aluminum burning is scrap — metallographic judgment). Quench distortion and cracks: solution quench's fast cool (thin aluminum's distortion management — fixture quenching). Intergranular corrosion persists: post-solution cooling too slow (chromium carbides precipitated again — fast-cool discipline). Checks: "metallography (burning/precipitates) + mechanicals + corrosion tests (stainless intergranular test)".

Defects split first into recoverable and unrecoverable. Under-solution and slow cooling are recoverable: the former by longer soak or higher temperature, the latter by changing the medium, stirring the tank, shortening the transfer. Overheating (coarse grains) is irreversible — re-solution cannot refine grains, only cold work plus recrystallization or reclassification can. Burning is unrecoverable: the low-melting grain-boundary eutectic remelts, and metallography shows remelted globules, thickened blackened boundaries, triangular boundary junctions.

Different materials check different items: aluminum checks burning and precipitates (metallography), strength and elongation, clad layer diffusion; stainless checks intergranular corrosion and σ phase (duplex); high-manganese checks whether it is single-phase austenite. Acceptance criteria and sampling follow drawings, technical agreements and process documents; don't take "hardness passed" as the only release basis — most defects live in the structure.

#### Process chain and boundaries
Solution treatment generally sits "after forming, before finish machining": cast/forge/extrude/roll → solution → quench → straighten/level → age → finish machine. Downstream, schedule aging first (the longer the delay after quench, the deeper natural aging), then straightening (belongs to [[straightening]]), stress relief (belongs to [[stress-relief-annealing]]) and acid pickling (belongs to [[acid-pickling]]). Welded structures put solution after welding and before pickling; large weldments that cannot go into a furnace whole can only lean on stabilized or low-carbon material.

This card covers only the solution step: aging belongs to [[age-hardening]], natural aging to [[natural-aging]], steel's quench hardening to [[quenching]], slow-cool softening to [[annealing]], vacuum heating to [[vacuum-heat-treatment]], cryogenic treatment and stabilization to [[cryogenic-treatment]]. Neighboring steps are chosen per process documents and part geometry.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Solution treatment: the alloy heated high so the second phase dissolves into the matrix, then rapid-cooled to freeze the supersaturated solid solution">
  <rect x="60" y="40" width="310" height="52" fill="var(--brand)" opacity="0.06"/>
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <path d="M76 184 C96 108 110 74 130 70 L200 68 C216 118 228 158 242 180 L282 178" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <g fill="var(--gray-4)" opacity="0.7">
    <circle cx="150" cy="90" r="2"/><circle cx="168" cy="84" r="2"/><circle cx="184" cy="90" r="2"/>
  </g>
  <g fill="var(--orange)" opacity="0.9">
    <circle cx="252" cy="156" r="2"/><circle cx="264" cy="150" r="2"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="94" y="58">Hot: phase dissolves in</text>
    <text font-size="12" x="238" y="132">Fast cool freezes it</text>
    <text font-size="12" x="60" y="221.4">Solution is a "reset": aluminum, stainless, nickel</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="112" y1="62" x2="140" y2="78"/>
    <line x1="256" y1="140" x2="264" y2="152"/>
  </g>
</svg>
```

### 一句话
Dissolve the second phase clean at temperature, freeze it supersaturated on the quench — age hardening's first half.

### 使用场景
**什么时候用**
- Austenitic stainless post-weld corrosion recovery and post-cold-work softening (solution annealing)
- Heat-treatable aluminum's softening and aging prep (6xxx/2xxx/7xxx, in-line quench of extrusions)
- High-manganese steel water toughening (wear parts)
- Nickel superalloy structure adjustment and pre-aging solution
- Duplex stainless solution plus water quench to balance the phases and avoid σ phase

**什么时候不用**
- As-cast Al-Si alloys (non-heat-treatable) — age or use directly
- Carbon steel — solution treatment is not carbon steel's strengthening system
- Thin-wall distortion-sensitive parts — quench with care (fixture quench)
- Pure aluminum and Al-Mg alloys (non-heat-treatable) — no strengthening to await
- Already burnt parts — grain-boundary remelting is irreversible, re-solution won't save them

### 主线位置
当前: 1
标题: Solution flow
说明: Dissolve hot — freeze fast — await aging

1. Load and ramp —— heat to the solution temperature (burning strictly controlled)
2. Soak and dissolve —— the second phase fully into solution
3. Quench fast —— water quench freezes the supersaturated state
4. Correct shape —— straighten thin parts while soft (fresh-quenched ductility is best)
5. Age —— natural or artificial aging strengthens; inspect

### 容易混淆
- vs **Age Hardening**：prelude vs finish — solution "freezes" the alloy supersaturated (soft); aging grows the precipitates fine and dense (hard); "solution paves, aging strengthens". The difference is step and hardness direction.
- vs **Quenching (steel)**：both rapid-cool with opposite aims — steel quenching yields martensite (hard at once); aluminum solution quenching yields a supersaturated solution (soft, awaiting aging); "steel hardens on quench, aluminum awaits hardness". The difference is material system and product.
- vs **Annealing**：solution's fast cool yields a "supersaturated soft state", annealing's slow cool an "equilibrium soft state" — both soft but internally opposite (supersaturated vs equilibrium), with different fates (aging strength vs direct use). The difference is cooling speed and internal state.
- vs **Homogenization**：homogenization is long high-temperature diffusion and slow cooling to level dendritic segregation (ingot pre-treatment); solution treatment dissolves the second phase then fast-cools to freeze the supersaturated state. One seeks "uniform composition", the other "a supersaturated state", and the cooling directions are opposite.

### 选择题
6061-T6 (solution + artificial aging) is far stronger than the annealed state. Which step does the strengthening?
- A. The solution heating step
- B. The aging step — the supersaturated solution precipitates fine strengthening phases that pin dislocations, strength jumps; solution only "freezes" the material ready to precipitate
- C. The quench's instant
- D. Storage and transport
答案: B
解析: Heat-treatable aluminum strengthens by "aging precipitation" — solution plus quench only creates the supersaturated precondition, and aging's fine precipitation is the strength source; the material is softest right after solution and quench (A, C backwards), natural delay does strengthen (natural aging) but T6 is artificial aging's spec product (D imprecise).

### 接下来学什么
- [[age-hardening]] —— solution's partner: age hardening
- [[annealing]] —— the slow-cooled contrast: annealing
- [[quenching]] —— steel's fast-cool contrast: quenching
- [[stress-relief-annealing]] —— the follow-up for quench stress and distortion: stress relief annealing
