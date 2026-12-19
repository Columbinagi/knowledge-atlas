## 424. End Turns and Forming

- id: `end-turns-and-forming`
- 主题: `t4`

### 你可能会说

> Everyone keeps stressing that the coil "trumpet" sticking out of the core must be pressed tight and tied well — what is so scary about the end turns?

### 是什么
End turns are the coil portions reaching out of both core ends: they set the axial length of the whole machine, endure the huge electromagnetic forces of starting and short circuit, and keep their shape through forming and binding — the main battlefield of winding mechanical strength.

### 别名
End winding、Coil overhang、End-turn trumpet、Overhang region

### 正文分点
#### What end turns are
The parts of a coil inside the slots are active sides (where force is made); the parts outside connecting them are end turns. End turns do no work — pure "wiring" — yet they own axial length, copper mass, and the title of the most fragile hanging structure in the winding: three identities in one. Two accounting items are easily missed: end-turn copper makes no torque, but it carries the same current as in-slot copper, so longer ends mean higher phase resistance, higher copper loss and lower efficiency; and the leakage flux around the ends is part of the winding leakage reactance, so overhang length also shifts power factor and field-weakening capability. Shorter ends therefore buy copper and reactance as well as length — until insulation distances and assembly clearances have to be paid back.

#### What forming does
After insertion the ends are formed: controlling overhang length (it enters the machine's axial size and end-bell clearance directly), pressing a regular trumpet shape (clearing the rotor and end bell, leaving ventilation and creepage paths), and aligning coil sides at fixed spacing. Round wire uses forming tools and hands; hairpin relies on forming precision — without regular shape, binding and assembly all suffer. Forming effectively locks three dimensions: the overhang per side (core end face to the outermost end-turn point), the maximum end-turn diameter (it sets the electrical clearance to the end-bell bore and frame wall), and the phase-to-phase and layer-to-layer spacing (it decides whether inter-phase blockers can be inserted at all). Any one out of tolerance is not just "ugly": excess overhang jams against the end bell, excess diameter eats the clearance to ground, and short phase spacing means blockers cannot be fitted and binding cannot be pressed home.

#### The dimension chain and axial length
The overhang is the first link of the machine's axial dimension chain: machine length ≈ core length + 2 × overhang per side + 2 × end-bell axial thickness + fan and fan-cover space (schematic formula, tolerances and shims not counted). Example: a stator with a 120 mm core and 35 mm overhang at each end spans 190 mm across the ends; adding a 25 mm end bell at each side puts the frame at about 240 mm axially (example values, to be checked against the actual structure). That is why trimming 5 mm off each end shortens the machine by 10 mm — shortening the ends in automotive hairpin designs converts directly into axial power density.

Typical overhang: 20–50 mm per side for small and medium random-wound machines, varying with core diameter, voltage class and end-bell design (typical values, supplier-dependent); high-voltage form-wound windings are usually longer to satisfy main insulation and creepage. The sizing order is the reverse of intuition: first set the minimum overhang from insulation distance and end-bell bore, then check the axial budget, and only then talk about "making it shorter".

#### What end turns endure
At stall or short circuit the current reaches several times rating, and the electromagnetic force between adjacent end conductors explodes with the square of current — the whole bundle is squeezed and stretched repeatedly. Unconstrained, coils shift, rub enamel, and create turn shorts. That is exactly why ends must be bound, blocked and varnish-cured. The multiplier is worth computing: locked-rotor current of small and medium induction machines is commonly 5–8 times rated; at 7 times, the end force is about 49 times rated (7², calculated value) — checking binding at rated duty means checking only 1/49 of the load.

The ends face a second gate: thermal cycling. A 100 mm end-turn conductor stretches by about 0.17 mm when it heats by 100 K (copper expansion ≈ 17×10⁻⁶/°C × 100 mm × 100 K, calculated value), while the binding tape and cured varnish barely follow; the mismatch must be absorbed as shear in the varnish film and the tape. Impregnation glues the bundle into one solid only as strongly as the cured resin bonds, and that resin embrittles under long-term heat. End-turn failure is therefore rarely one short circuit: electromagnetic force pushing + thermal cycling swelling + resin embrittling add up, and the bundle lets go during one stall or start.

#### Fixing and checking
Common practice: inter-phase blockers, binding tapes or cords over the ends, and full impregnation curing the bundle into one solid (see [[varnish-impregnation|Varnish Impregnation]]); checks look at overhang, binding tightness and post-cure hardness. Loose binding or rattling ends is a classic origin of winding failure (the chain lives in [[winding-failure-modes|Winding Failure Modes]]).

Assembly order: insert coils → form (set overhang and trumpet) → fit inter-phase blockers → bind (radial and axial both restrained; tape must not ride on slot-mouth burrs) → pre-bake to drive off moisture → vacuum impregnate → cure → re-measure end dimensions and appearance. The order cannot be reversed: binding after impregnation makes the tape a decoration glued on the resin shell, and the bundle shifts as a whole under load; binding laid over uncleaned slot-mouth burrs is cut through within the first vibration cycles.

Inspection in three steps: dimensions (overhang and maximum end-turn diameter against the drawing; electrical clearance from ends to end bell and frame checked against the graded requirements of GB/T 14711-2025 "General safety requirements for small and medium rotating electrical machines", exact values per the standard text), appearance (no loose tape, no shifted blockers, no cracked varnish, no exposed copper), and electrical (DC resistance and turn-insulation tests, next section).

#### Failure and field criteria
- Loose binding, shifted ends: teardown shows broken tape, displaced blockers, bright rubbed copper on coil sides; running shows end-turn rattle and higher frame vibration. Criterion: visible rub marks plus slack tape; once copper is exposed, treat it as a turn-insulation hazard.
- Turn-to-turn short: enamel rubbed through at the ends, adjacent conductors break down; symptoms are three-phase current imbalance, local overheating, and failure in the withstand or turn-insulation test. Test methods: form-wound windings per GB/T 22714-2008 "Specification for turn insulation test of form-wound windings in AC low-voltage machines" (applies up to 1140 V rated; test parameters and limits per the standard text); impulse voltage withstand levels for main and turn insulation per GB/T 22715-2016 "Impulse voltage withstand levels of form-wound stator coils for rotating AC machines" (exact peak values by voltage class in the standard text); random-wound round-wire windings by the impulse-waveform comparison method of JB/T 9615.1-2000 "Test method for turn insulation of random-wound windings in AC low-voltage machines".
- Ends hitting the end bell: axial interference at assembly, rubbing noise when barring over, ring-shaped rub marks on the end varnish at teardown. Criterion: the axial gap between overhang and end-bell bore; the assembly drawing must state it — "try fitting it" is not a criterion.
- High temperature rise: ends cool worse than slots, and over-tight binding or thick varnish turns them into an insulating blanket. Criterion: margin against the temperature-rise limits of GB/T 755-2025 "Rotating electrical machines — Rating and performance" (resistance method: Class B 80 K, Class F 105 K, Class H 125 K).
- Insulation ageing: check the long-term end temperature against the thermal classes of GB/T 11021-2014 "Electrical insulation — Thermal classification and designation" — classes A/E/B/F/H correspond to 105/120/130/155/180 °C; running above the class temperature embrittles varnish and tape together, ending in a withstand-voltage breakdown.

#### Common variants (typology)
Four families by how the end is made, each with its own mechanical and process price:
- Random-wound round wire with hand forming: round wires are inserted one by one, the ends are pressed into a trumpet with a forming tool and hands, then bound and impregnated. Most flexible, cheapest tooling; the price is the lowest end stiffness and overhang consistency that depends on the operator — suited to small and medium batches and low-voltage machines.
- Form-wound (moulded) coils: coils are wound, insulated and hot-pressed in a mould, then dropped into the slots as a unit. Short, stiff ends with thick insulation; the price is mould cost and long changeover, so it is used for high-voltage and large/medium machines.
- Hairpin (flat wire): U-shaped conductors are inserted and the other end is twisted and welded. Shortest ends and high slot fill; the price is many welds, which makes weld quality and end insulation new failure points (structure in [[hairpin-winding|Hairpin Winding]]).
- Concentrated winding: coils are wound directly on each tooth, so the end is a short arc bridging one tooth. Shortest ends, no inter-phase blockers; the price is a low winding factor and harmonics that must be absorbed by the slot/pole combination (see [[winding-factor|Winding Factor]] and [[slots-per-pole-per-phase|Slots per Pole per Phase q]]).

#### How to use the standard clauses
GB/T 22715-2016 governs "how much impulse voltage the end main and turn insulation must withstand, and how to test it" — match it when choosing test levels; GB/T 22714-2008 governs "test methods, parameters and limits for turn insulation of low-voltage form-wound windings", with a scope of 1140 V rated and below; GB/T 11021-2014 governs "thermal classes of insulation systems" — use it to check the long-term end temperature instead of guessing; GB/T 14711-2025 governs "electrical clearance and creepage distance from ends to end bell and frame", with graded requirements and exact values in its text; GB/T 755-2025 governs "temperature-rise limits", where poor end cooling finally shows up; GB/T 1032-2023 "Test methods for three-phase induction motors" governs "how DC resistance and temperature rise are measured", turning electrical symptoms into data. One honest note: overhang length and the number of binding ties have no unified national limit — they come from company drawings and process specifications; cite them as "per drawing", not "per national standard".

Boundary: this card only covers what an end turn is, how it is formed, the axial dimension chain, how it is loaded, and how it is fixed. Slot and phase insulation belongs to [[slot-and-phase-insulation]], impregnation parameters to [[varnish-impregnation]], and the place of end-turn failure in the failure chain to [[winding-failure-modes]]; how overhang enters the machine's overall axial dimension chain belongs to the mechanical-structure volume.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Upper-half longitudinal section of stator end turns (cut along the axis through one slot centre): the core is hatched at the top, the active side and the end-turn copper share a dense diagonal hatch, the end turns flare out of the slot into a trumpet pressed by orange binding straps, and the dimension line at the bottom marks the overhang L; the blank space below the axis is the slot opening and air-gap cavity">
  <defs>
    <pattern id="h424-iron" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h424-cu" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--brand)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="30" y1="178" x2="370" y2="178" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="9 4 2 4"/>
    <rect x="150" y="50" width="110" height="86" fill="url(#h424-iron)" stroke="var(--text-2)" stroke-width="2"/>
    <line x1="150" y1="137" x2="260" y2="137" stroke="var(--orange)" stroke-width="1.6"/>
    <rect x="150" y="139" width="110" height="16" fill="url(#h424-cu)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M150 139 C130 132 112 118 98 98 L88 104 C104 124 126 142 150 155 Z" fill="url(#h424-cu)" stroke="var(--text-2)" stroke-width="1.6"/>
    <path d="M260 139 C280 132 298 118 312 98 L322 104 C306 124 284 142 260 155 Z" fill="url(#h424-cu)" stroke="var(--text-2)" stroke-width="1.6"/>
    <line x1="100" y1="102" x2="108" y2="118" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>
    <line x1="310" y1="102" x2="302" y2="118" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>
    <line x1="88" y1="104" x2="88" y2="200" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="150" y1="136" x2="150" y2="200" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="88" y1="196" x2="150" y2="196" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="88" y1="191" x2="88" y2="201" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="150" y1="191" x2="150" y2="201" stroke="var(--text-2)" stroke-width="1.2"/>
    <text x="8" y="82" fill="var(--text)">End turn</text>
    <line x1="68" y1="80" x2="93" y2="101" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="142" fill="var(--text)">Strap</text>
    <line x1="48" y1="138" x2="104" y2="110" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="276" y="46" fill="var(--text)">Core</text>
    <line x1="274" y1="50" x2="252" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="170" fill="var(--text)">Active side</text>
    <line x1="298" y1="168" x2="252" y2="148" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="158" y="203" font-size="12" fill="var(--text-2)">Overhang L</text>
    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-2)">Half longitudinal section: overhang L sets length</text>
  </g>
</svg>
```

### 一句话
Ends set machine length; straps hold them

### 使用场景
**什么时候用**
- Reviewing winding drawings for overhang length and end-bell clearance
- Mechanical checks of the winding under stall and short-circuit duty
- Tracing winding vibration, enamel rubbing and turn-short origins

**什么时候不用**
- Choosing in-slot insulation structure — the slot-insulation card
- Impregnation process parameters — the varnish card
- Fine end thermal analysis — the thermal design cards

### 主线位置
当前: 3
标题: 拆解部件
说明: From slot exit to the end bell: forming and fixing decide winding mechanics

1. Know the two segments —— active sides work in slots; end turns hang out wiring
2. Understand forming —— set overhang, press the trumpet, align coil sides
3. Face the forces —— stall/short currents multiply force by the square
4. Fit triple insurance —— blockers and binding, varnish cure, hardness checks

### 容易混淆
- vs **Active sides**：active sides lie in slots making torque; end turns hang outside merely connecting — two identities of the same coil.
- vs **End bell**：the end bell is structure holding bearings; end turns are part of the winding — both say "end", nothing else in common.
- vs **Binding vs varnish**：binding is mechanical fixing, varnish is curing and insulation — different jobs that complete each other.

### 选择题
After repeated deep stalls a motor develops turn shorts; teardown shows loose binding and shifted coils rubbing enamel. Which failure chain fits?
- A. End turns shifted by electromagnetic force → enamel rubbed through → turn short
- B. The bearing failed first and dragged the ends
- C. Over-thick varnish crushed the core
- D. Slot fill was too high
答案: A
解析: Stall current is several times rating and end forces grow with its square; once binding loosens, coils shift and rub enamel until a turn short — the classic end-fixing failure chain.

### 接下来学什么
- [[varnish-impregnation]] —— how varnish cures the ends into one solid
- [[winding-failure-modes]] —— where end failure sits in the whole chain

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Principles and classification of AC windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25 Electrotechnical Terminology: Rotating Electrical Machines: Standardization Administration of China, 2008
- GB/T 22715-2016 Impulse voltage withstand levels of form-wound stator coils for rotating AC machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016 (published 2016-02-24, effective 2016-09-01; test voltages and procedures for main and turn insulation)
- GB/T 22714-2008 Specification for turn insulation test of form-wound windings in AC low-voltage machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008 (published 2008-12-30; applies up to 1140 V rated; test methods, parameters and limits)
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2014 (published 2014-05-06, effective 2014-10-28; classes A/E/B/F/H at 105/120/130/155/180 °C)
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: State Administration for Market Regulation, Standardization Administration of China, 2025 (published 2025-05-30, effective 2025-12-01; replaces GB/T 14711-2025; Clause 11 electrical clearance and creepage distance)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; temperature-rise limits, resistance method Class B 80 K, Class F 105 K, Class H 125 K)
- GB/T 1032-2023 Test methods for three-phase induction motors: State Administration for Market Regulation, Standardization Administration of China, 2023 (DC resistance and temperature-rise test methods)
- JB/T 9615.1-2000 Test method for turn insulation of random-wound windings in AC low-voltage machines: State Bureau of Machinery Industry, 2000 (published 2000-04-24, effective 2000-10-01; applies up to 1140 V rated)
