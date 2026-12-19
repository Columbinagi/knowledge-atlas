## 418. Slot Fill Factor

- id: `slot-fill-factor`
- 主题: `t4`

### 你可能会说

> In a design review someone says "the slot fill is too high, this will not wind in" — what counts as high, and where is the wall?

### 是什么
Slot fill factor is the ratio of net conductor area to usable slot area — a measure of how much copper the slot actually holds; enamel, insulation and insertion process jointly cap it, making it the hard gate of whether a winding proposal can be built.

### 别名
Slot fill ratio、Copper share of slot、Winding fill coefficient、Slot utilization

### 正文分点
#### Defining it: pin the numerator and denominator first
Fill factor = conductor area ÷ net slot area. One sentence, yet three conventions must be nailed down, or two proposals cannot be compared:
- Bare copper or over-enamel: bare copper is the conductive section (it sets current density and copper loss); the over-enamel diameter is the occupied space (it decides whether the wire fits). Check insertability with the insulated outer diameter, electromagnetic performance with bare copper — the same slot then yields two numbers.
- Slot profile area or net slot area: net area = profile area − liner − wedge − interlayer insulation. Using the profile as denominator instantly drops the number by several points.
- Circle area or circumscribed square for round wire: circle area is copper, the square is the space actually squeezed — the latter is what insertion has to fit.

A reproducible example (calculated, assuming a 150 mm² net slot, 2 strands in hand, 40 turns per slot, φ1.0 mm): bare copper = 80 × π/4 × 1.0² = 62.8 mm², i.e. 41.9%; with grade-2 enamel at roughly 1.05 mm outer diameter the occupied area is 80 × π/4 × 1.05² = 69.3 mm², i.e. 46.2% of the same net area. Four points apart on one winding — a number without its convention says nothing.

#### Why round wire tops out near forty percent
Geometry alone explains it: equal circles pack at most 90.7% in hexagonal packing and only 78.5% in a square array; subtract enamel (3%–8% over the bare diameter at the same nominal size, depending on grade and wire size — typical values), liner and interlayer insulation, plus the clearance a winder keeps, and random round-wire windings land at 35%–45% (typical, varying by maker and slot shape).
Why flat wire climbs: rectangular conductors lie side by side against the wall, filling close to 100% of their envelope, leaving only enamel and liner, so 60%–70% is real (typical). Three tenths more copper in the same slot is not "better technology" but "a shape that fits better". That same geometry is the base of short hairpin ends and high power density (see [[hairpin-winding|Hairpin Winding]]).

#### Key values and the standards behind them
- Wire and enamel: round wire per GB/T 6109.1-2025 "Enamelled round winding wire — Part 1: General requirements" (nominal diameter series and enamel grades 1, 2, 3); flat wire per GB/T 7095.1-2008 "Enamelled rectangular copper winding wire — Part 1: General requirements". At the same nominal section a higher enamel grade means a larger outer diameter, more occupied space and lower fill — the two numbers move together when the wire is chosen.
- Thermal endurance: the insulation system is named by thermal class per GB/T 11021-2014 "Electrical insulation — Thermal endurance and designation" (B/F/H etc.); a higher class allows a higher temperature rise but usually needs a thicker liner, shrinking the net area.
- Temperature-rise limits: an over-high fill blocks varnish, raises slot thermal resistance and finally shows as excess temperature rise, judged by the limits of GB/T 755-2025 "Rotating electrical machines — Rating and performance" (resistance method: 80 K class B, 105 K class F, 125 K class H).
- Turn insulation: enamel scratched during insertion is exposed by the surge test per JB/T 9615.1-2000 "Test methods for turn insulation of random windings in low-voltage AC machines"; the criterion is the waveform difference exceeding the allowance of that standard series — exact limits are in the standard text.
- One point that must be stated: no public national standard was found that sets a universal limit for "slot fill factor". It is a process-window parameter, not a national number; any figure quoted outward must carry its convention and the maker's process validation — never "the standard requires 40%".

#### Too full and too empty: both fail
Overfull: enamel is scratched by the slot mouth and neighbouring wires, planting turn-short risk; there is no varnish path, so even vacuum impregnation cannot penetrate and slot thermal resistance climbs; a forced press can rupture the liner and the hipot test breaks down. Underfull: less copper means either too few turns (flux density and torque fall) or current density already at its ceiling (copper loss and temperature rise exceed limits); the void is an air layer whose conductivity is far below varnish, so the same copper runs hotter.
The design order is therefore fixed: set conductors per slot and the wire from the electromagnetic design (turns and gauge in t8 [[turns-and-wire-sizing]]), compute net area from slot shape and insulation, then check fill against the reachable process window. Reversing it — fixing a fill target and hunting for turns — never converges.

#### The design trade: more copper or more process margin
For one output there are two roads, each with its bill:
- Raise fill: same slot, more copper, lower copper loss, higher efficiency and density; the bill is slower insertion, more enamel damage, harder impregnation, and extra turn-surge and hipot testing on the line.
- Lower fill: easy insertion, reliable insulation, full impregnation; the bill is less copper in the same slot — either give up power or enlarge the frame, adding weight and cost.
Automotive drives take the first road (flat wire makes 60%–70% manufacturable), general industrial motors the second (round wire near 40%, buying reliability and cost). Neither is more advanced; the products weight density and cost differently (impregnation effects in [[varnish-impregnation|Varnish Impregnation]]).

#### Field criteria
- Hard insertion, high enamel damage: measure the first-off fill against the process window, then check slot-mouth radii and the wedge for scraping; do not press harder.
- Turn short: surge-test waveform difference over the allowance (method per JB/T 9615.1-2000), or unbalanced three-phase current and local overheating in service; teardown shows scratched enamel and darkened copper.
- High temperature rise with normal electromagnetic data: check whether varnish penetrated and whether voids remain; compare headroom against GB/T 755-2025 limits, not absolute temperature alone.
- Unbalanced three-phase DC resistance: work through the DC resistance measurement and imbalance criteria of GB/T 1032-2023 "Test methods for three-phase asynchronous motors" (the standard grades the criterion by rating; exact limits in its text) — the odd phase usually maps to enamel damage or a wrong strand count.

#### How to use the standard clauses
GB/T 6109.1-2025 and GB/T 7095.1-2008 own "the wire" — nominal size and enamel grade; GB/T 11021-2014 owns "thermal class of the insulation system"; JB/T 9615.1-2000 owns "how turn insulation is tested"; GB/T 755-2025 owns "temperature-rise limits"; GB/T 1032-2023 owns "how a winding fault is measured". Judging fill against a national limit uses the wrong object — there is no universal limit, only a maker's process window.

#### Common variants (typology)
By "how copper enters the slot", four types with different fill windows and bills (ranges typical):
- Random round wire: enameled wires hand- or machine-inserted, 35%–45%; most flexible and cheapest tooling, paid for in copper and end length.
- Flat-wire insertion (hairpin/I-pin): rectangular bars inserted and welded, 60%–70%; paid for in welding and high-frequency AC loss (see [[hairpin-winding|Hairpin Winding]]).
- Preformed winding: coils wound on a form and dropped in whole, fill and end length in between; paid for in tooling and changeover, common in high-voltage machines.
- Concentrated winding: coils wound directly on teeth, with the denominator often the tooth-shoe window, so the convention differs; suits fractional-slot concentrated windings and gives the shortest ends.

Boundary: this card only covers how the copper-to-slot area ratio is computed and what caps it. Wire diameter and turn count are covered in t8 [[turns-and-wire-sizing]], and hairpin structure and end turns in [[hairpin-winding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Slot fill comparison (orthographic end view: looking along the slot axis, schematic scale): round wires in the left slot leave gaps between circles; rectangular bars in the right slot lie against the walls, occupying more copper in the same slot; the orange line is the slot liner and the grey outline the slot wall">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="46" y="42" width="104" height="136" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="50" y="46" width="96" height="128" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <circle cx="75" cy="66" r="7.5" fill="var(--brand)"/>
    <circle cx="92" cy="66" r="7.5" fill="var(--brand)"/>
    <circle cx="109" cy="66" r="7.5" fill="var(--brand)"/>
    <circle cx="126" cy="66" r="7.5" fill="var(--brand)"/>
    <circle cx="75" cy="83" r="7.5" fill="var(--brand)"/>
    <circle cx="92" cy="83" r="7.5" fill="var(--brand)"/>
    <circle cx="109" cy="83" r="7.5" fill="var(--brand)"/>
    <circle cx="126" cy="83" r="7.5" fill="var(--brand)"/>
    <circle cx="75" cy="100" r="7.5" fill="var(--brand)"/>
    <circle cx="92" cy="100" r="7.5" fill="var(--brand)"/>
    <circle cx="109" cy="100" r="7.5" fill="var(--brand)"/>
    <circle cx="126" cy="100" r="7.5" fill="var(--brand)"/>
    <circle cx="75" cy="117" r="7.5" fill="var(--brand)"/>
    <circle cx="92" cy="117" r="7.5" fill="var(--brand)"/>
    <circle cx="109" cy="117" r="7.5" fill="var(--brand)"/>
    <circle cx="126" cy="117" r="7.5" fill="var(--brand)"/>
    <circle cx="75" cy="134" r="7.5" fill="var(--brand)"/>
    <circle cx="92" cy="134" r="7.5" fill="var(--brand)"/>
    <circle cx="109" cy="134" r="7.5" fill="var(--brand)"/>
    <circle cx="126" cy="134" r="7.5" fill="var(--brand)"/>
    <circle cx="75" cy="151" r="7.5" fill="var(--brand)"/>
    <circle cx="92" cy="151" r="7.5" fill="var(--brand)"/>
    <circle cx="109" cy="151" r="7.5" fill="var(--brand)"/>
    <circle cx="126" cy="151" r="7.5" fill="var(--brand)"/>
    <rect x="250" y="42" width="104" height="136" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="254" y="46" width="96" height="128" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <rect x="256" y="47" width="92" height="15" fill="var(--purple)"/>
    <rect x="256" y="65" width="92" height="15" fill="var(--purple)"/>
    <rect x="256" y="83" width="92" height="15" fill="var(--purple)"/>
    <rect x="256" y="101" width="92" height="15" fill="var(--purple)"/>
    <rect x="256" y="119" width="92" height="15" fill="var(--purple)"/>
    <rect x="256" y="137" width="92" height="15" fill="var(--purple)"/>
    <rect x="256" y="155" width="92" height="15" fill="var(--purple)"/>
    <text x="98" y="30" text-anchor="middle" fill="var(--text)">Round wires</text>
    <text x="302" y="30" text-anchor="middle" fill="var(--text)">Flat bars</text>
    <text x="8" y="100" font-size="12" fill="var(--text-3)">Liner</text>
    <line x1="44" y1="97" x2="52" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="197" text-anchor="middle" font-size="12" fill="var(--text-2)">Fill = copper area ÷ net slot area</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Schematic: round ≈ 35%, flat ≈ 70%</text>
  </g>
</svg>
```

### 一句话
Rounds leave gaps; bars fill the slot

### 使用场景
**什么时候用**
- Design review: checking whether the winding can physically be inserted
- Quantifying the copper difference between round- and flat-wire proposals
- Debugging excessive temperature rise: slot thermal resistance and varnish quality

**什么时候不用**
- Setting wire gauge and turns — the turns-and-wire-sizing card in design
- Computing current density itself — the copper-loss and thermal cards
- Choosing insulation materials and enamel — the materials topic

### 主线位置
当前: 3
标题: 拆解部件
说明: The hard gate of feasibility: the slot is fixed, and three walls cap the copper

1. Learn the ratio —— conductor area over slot area, align definitions first
2. Remember magnitudes —— round wire near 40%, flat wire past 60%
3. Name the walls —— insulation, insertion process, varnish penetration
4. Keep the order —— set copper by current density, then verify fill

### 容易混淆
- vs **Current density**：current density is amps per square millimeter inside the conductor; fill factor is a geometric ratio — together they decide how much current the slot carries.
- vs **Stacking factor**：stacking factor measures iron share in the core, fill factor measures copper share in the slot — one is the magnetic circuit, the other the electric.
- vs **Winding factor**：the winding factor is an electromagnetic discount, utterly unrelated to how much copper fits — same word "factor", different worlds.

### 选择题
A round-wire proposal checks out at 52% fill, but the line reports difficult insertion and high enamel damage. What is the reasonable next step?
- A. Force the insertion and fix it after ramp-up
- B. Lower the fill target (more slot area or a wire/turns adjustment) back into the reachable window
- C. Higher is always better; insist on 52%
- D. Switching to single layer will certainly fix it
答案: B
解析: Round-wire insertion above roughly fifty percent already presses the process limit, so return to the reachable window; forcing it nicks enamel and plants risks, and single layer is no guarantee.

### 接下来学什么
- [[wire-gauge-and-parallel-paths]] —— once copper is set, how gauge and parallel strands divide
- [[hairpin-winding]] —— how flat wire pushes fill upward

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Principles and classification of AC windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电机学》Electrical Machinery, 5th ed., Ch. 10 "Heating and cooling of electrical machines" on slot thermal resistance and impregnation: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 6109.1-2025 Enamelled Round Winding Wire — Part 1: General Requirements, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-10-05, effective 2026-05-01; nominal diameter series and enamel grades)
- GB/T 7095.1-2008 Enamelled Rectangular Copper Winding Wire — Part 1: General Requirements, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (effective 2009-03-01)
- GB/T 11021-2014 Electrical Insulation — Thermal Endurance and Designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (thermal classes B/F/H)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; resistance-method limits 80 K class B, 105 K class F, 125 K class H)
- GB/T 1032-2023 Test Methods for Three-Phase Asynchronous Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (DC resistance measurement and imbalance criteria)
- JB/T 9615.1-2000 Test Methods for Turn Insulation of Random Windings in Low-Voltage AC Machines, State Bureau of Machinery Industry, 2000 (published 2000-04-24, effective 2000-10-01)
