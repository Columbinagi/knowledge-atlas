## 828. ESD Control in Manufacturing

- id: `esd-manufacturing-control`
- 主题: `t8`

### 你可能会说

> The invisible "touch-and-it-dies" static in the shop — how is it actually managed?

### 是什么
ESD control in manufacturing (grounding, static-dissipative materials, ionization, personnel dress and monitoring that press electrostatic-discharge risk to a controlled level across the whole production flow) is the defense line against an invisible killer. It exists because static accumulated on people, equipment and packaging can instantly punch through semiconductor gates or wound devices — and much of that damage is "latent" (passes outgoing test, fails weeks or months in the vehicle), so it must be prevented by a system rather than caught by testing. The harder part is that static is invisible: its only evidence is a failure that shows up afterwards, so the levers are not one machine but the environment made of people, materials and process.

### 别名
ESD protection system、Anti-static management、Electrostatic discharge control、Static-safe workplace、ESD protected area

### 正文分点
#### Principle
A three-line defense: grounding (the foundation — wrist straps, benches, equipment frames and floors all bond to a common ground at equal potential; charge drains away instead of accumulating) → static-dissipative materials (surface resistance controlled — work mats, totes and shielding bags let charge bleed slowly rather than discharge abruptly; black totes and silvery shielding bags are the visible tokens) → charge neutralization (ionizers blow balanced ions to neutralize insulators that cannot be grounded — the only answer for insulating materials). Management elements: personnel dress (ESD garments and wrist straps, no ordinary synthetics), entry testing (wrist-strap monitors verified at every shift), zone marking (ESD-protected areas — entering means obeying).
Where static comes from: two materials touch, then separate, charge crosses the interface and each surface walks away with its share. Plastic, synthetic fibre and glass cannot move charge freely; the charge sits on the surface and grounding will not remove it. Dry, clean surfaces bleed even more slowly, which is why static incidents cluster in winter when the shop air is dry.
The human body is the largest moving static source: body capacitance is on the order of a hundred pF (typical magnitude), and walking, standing up or taking off a jacket all charge it; in a dry room the voltage can reach several thousand volts (typical magnitude). The moment a hand touches a device, that charge drains through the device to ground — one human-body model (HBM) discharge. The other path is easy to overlook: devices sliding in plastic tubes or tape charge themselves, and when they are picked up they discharge from device to ground — the charged-device model (CDM), faster and with a higher peak current. So withstand voltage must state which model it is measured under.
Damage morphology: the classic case is gate-oxide punch-through — the gate dielectric is extremely thin, and once the field exceeds the breakdown strength a pinhole is burned in and leakage becomes permanent; there are also junction damage and melted metallization. In between lies a band of "latent damage": the part is wounded but not dead, leakage rises and threshold drifts, electrical test passes within tolerance, and in the vehicle temperature, vibration and voltage stress push it into early failure — that is why ESD is called an invisible killer.

#### Key parameters and typical magnitudes
These numbers are magnitudes for judging and auditing, not exact specifications; the governing documents are the company ESD plan, material standards and device datasheets:
- Humans and discharge: body capacitance is on the order of a hundred pF, and HBM models a human discharge with a hundred-pF-class capacitor in series with a kilo-ohm-class resistor (typical magnitude). At 100 pF and 1 kV the energy of one discharge is about 50 µJ (calculated: ½CV²) — tiny in total, but released in nanoseconds, so the peak power is enough to punch through gate oxide.
- Grounding and current limiting: the path from wrist strap and bench to common ground carries a resistor of about 1 MΩ (typical practice), which drains static yet keeps people safe — if someone touches a live 220 V part, current is limited to the 0.22 mA range (calculated). Grounding is about equal potential, not about the smallest possible resistance.
- Material classes (common industry practice; follow the company material standard): conductive materials are roughly below 10⁴ Ω surface resistance, dissipative materials roughly 10⁴–10⁹ Ω, insulators roughly above 10¹¹ Ω; ESD benches are usually specified in the 10⁶–10⁹ Ω band — slow enough to bleed, fast enough not to snap.
- Ionizers: watch the balance voltage (residual offset from unequal ion output, typically ±tens of volts, indicative) and the decay time (time to bleed to a given fraction, typically seconds, indicative); both are monitored periodically.
- Environment: shops commonly hold 40%–60% RH (typical practice) — too dry and charge builds, too humid and product suffers; humidity is an aid, never a substitute for grounding.

#### How the three lines land on the floor
Grounding must be equal potential, not a resistance contest: benches, equipment frames, floors and carts bond to the same ESD ground; the wrist strap sits on bare skin, its cord must be continuous, its clip on bare metal — clipped to paint or an oxide layer is the same as not connected. The evidence is continuity and resistance inside the band, not "it looks connected".
Dissipative materials: work mats, totes, trays, bags. Flux, oil and dust form films that shift surface resistance, so clean and re-test on schedule; black totes conduct through carbon black, so scuffs that expose white and cracks may fail; pink bags only reduce tribo-charging and bleed slowly, while silver shielding bags carry a metallized layer acting as a Faraday cage — the two are not interchangeable.
Ionizers are only for insulators and parts that cannot be grounded — plastic housings, connector bodies, lenses, board edges. Mount them to cover critical stations; airflow must not blow parts away or dust into the product; emitter pins collect dirt and unbalance the ions, so clean and re-test on schedule. Ionization supplements grounding, never replaces it.
Environment and flow: mark ESD-protected areas and put a test point and signage at each entrance; ban insulators inside (ordinary plastic bags, tape, foam, plastic cups, synthetic jackets); open shielding bags only at the station; placement, conveyor and test equipment must be grounded and checked regularly.

#### People and floor management
Dress and behaviour: ESD garments (woven with conductive yarn), wrist straps, heel straps, finger cots or gloves; ordinary synthetics, sweaters and scarves stay outside. The strap goes on bare skin and never over a sleeve; handle boards by the edges and never touch gold fingers or pins.
Shift entry and monitoring: every shift starts with a wrist-strap test, logged; critical stations use continuous monitors that alarm in real time; instruments are calibrated on schedule; new hires and visitors are trained and tested before entry.
Audit and metrics: treat compliance as the KPI — wrist-strap monitoring execution, audit findings, packaging and grounding spot checks, ionizer balance logs. System failure lives in people more than in things: buy all the right equipment and have nobody wear, test or manage it, and there is no system at all.

#### What it does
Source interception of latent damage (killing "fails-in-the-vehicle" on the line), stable batch quality (ESD damage is intermittent and hard to attribute — systematic control drastically reduces such "ghost failures"), and a clear split with device-level protection (built-in TVS is the "last line" (see [[esd-protection-chip]]); manufacturing control is the "first line" — complementary, never interchangeable).
Turning "untestable" into "manageable": damage is hard to catch in outgoing test, but grounding resistance, surface resistance, ion balance and wrist-strap compliance can all be measured, audited and trended — controlling process conditions is an indirect control on the result.

#### Key metrics or failure modes
Four anchors: grounding resistance (wrist-to-ground, bench-to-ground — controlled resistance drains static without endangering people), surface resistance (material ESD class — too conductive discharges too fast, too insulative accumulates), monitoring compliance (wrist-strap tests and instrument calibration rates — system failures live in people more than things), and damage attribution (microscope morphology of suspected ESD punctures). Typical failure scene: "a device dies at the test station" — a failed or absent wrist strap (charged human touches the part); the online monitor's alarm log is the evidence. "Latent damage in transit" — ordinary plastic packaging (highly insulating) tribo-charges parts; switching to ESD packaging ends it.
Troubleshooting order: people (straps, dress, behaviour) → things (packaging, totes, benches) → ground (continuity and resistance) → environment (humidity, ionizers) — people are the most active and the most likely to fail.
Common "fake ESD control": a strap clipped to a sleeve, a broken ground wire nobody noticed, a bag labelled ESD-safe that cannot show its resistance band, an ionizer installed but switched off, a tester never calibrated — these are what an audit should catch. Latent damage leaves no clear morphology; attribution relies on batch correlation (same station, same lot, same window) and process audit.

#### When not to use it
Vehicle-assembly floors (makers run their own, looser rules — integrated protection already exists once inside a controller); this card covers "electrostatic control in electronics manufacturing", device-level protection at [[esd-protection-chip]], vehicle-level immunity at [[esd-immunity]].

#### Boundaries
This card covers only the ESD prevention system on the manufacturing floor — how static is generated, how the defenses land on the floor, the parameter windows and the management criteria. Port clamping and TVS design belong to [[esd-protection-chip]], system-level ESD immunity test methods to [[esd-immunity]], microscope attribution of failed parts to [[field-failure-analysis]], the line's overall flow position to [[pcba-flow]], and incoming packaging and suppliers to [[incoming-quality]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three ESD lines: grounding drains, dissipative materials bleed slowly, ionizers neutralize insulators; wrist-strap monitoring and packaging evidence flagged">
  <text x="200" y="15" font-size="12" fill="var(--text-2)" text-anchor="middle">ESD control: a three-line system</text>
  <rect x="4" y="22" width="124" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="66" y="44" font-size="12" fill="var(--text-2)" text-anchor="middle">1 grounding</text>
  <text x="66" y="58" font-size="12" fill="var(--text-2)" text-anchor="middle">straps · benches ·</text>
  <text x="66" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">frames bonded</text>
  <rect x="136" y="22" width="124" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="198" y="37" font-size="12" fill="var(--text-2)" text-anchor="middle">2 dissipative</text>
  <text x="198" y="51" font-size="12" fill="var(--text-2)" text-anchor="middle">materials</text>
  <text x="198" y="65" font-size="12" fill="var(--text-2)" text-anchor="middle">slow-bleed mats ·</text>
  <text x="198" y="79" font-size="12" fill="var(--text-2)" text-anchor="middle">totes · bags</text>
  <rect x="268" y="22" width="124" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="330" y="44" font-size="12" fill="var(--text-2)" text-anchor="middle">3 ionizer</text>
  <text x="330" y="58" font-size="12" fill="var(--text-2)" text-anchor="middle">the only answer</text>
  <text x="330" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">for insulators</text>
  <path d="M 128 54 h 8 M 260 54 h 8" stroke="var(--gray-4)"/>
  <rect x="4" y="90" width="190" height="64" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="99" y="105" font-size="12" fill="var(--text-2)" text-anchor="middle">Wrist monitors:</text>
  <text x="99" y="119" font-size="12" fill="var(--text-2)" text-anchor="middle">tested every shift</text>
  <text x="99" y="133" font-size="12" fill="var(--text-2)" text-anchor="middle">system failures live</text>
  <text x="99" y="147" font-size="12" fill="var(--text-2)" text-anchor="middle">in people</text>
  <rect x="202" y="90" width="190" height="64" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="297" y="105" font-size="12" fill="var(--text-2)" text-anchor="middle">Packaging tokens:</text>
  <text x="297" y="119" font-size="12" fill="var(--text-2)" text-anchor="middle">black totes · bags</text>
  <text x="297" y="133" font-size="12" fill="var(--text-2)" text-anchor="middle">ordinary plastic =</text>
  <text x="297" y="147" font-size="12" fill="var(--text-2)" text-anchor="middle">latent damage</text>
  <rect x="4" y="158" width="388" height="36" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-dasharray="4 3"/>
  <text x="200" y="173" font-size="12" fill="var(--text-2)" text-anchor="middle">Latent damage: passes outgoing test, fails in the</text>
  <text x="200" y="187" font-size="12" fill="var(--text-2)" text-anchor="middle">vehicle — test cannot catch it, only prevention can</text>
  <text x="200" y="205" font-size="12" fill="var(--text-2)" text-anchor="middle">line split: manufacturing control (first)</text>
  <text x="200" y="219" font-size="12" fill="var(--text-2)" text-anchor="middle">↔ device protection (last)</text>
</svg>
```

### 一句话
ESD control rests on "grounding plus dissipative materials plus ionization" — latent damage is untestable so only prevention works, and system failures live in people (straps, dress, packaging) more than in things.

### 使用场景
**什么时候用**
- Building and auditing a line's ESD system (zones, materials, monitoring)
- Tracing "ghost failures" and "early in-vehicle failures" to ESD
- Designing the split between device-level and vehicle-level protection
- ESD risk assessment before a new station, tool or packaging goes live
- Auditing suppliers and incoming packaging for static safety

**什么时候不用**
- Gate protection inside devices — a chip-design topic
- Whole-vehicle electromagnetic immunity — the EMC domain
- System-level ESD immunity test methods and pass criteria — a test-card topic
- Cleanliness and particle contamination control — a cleanroom topic

### 主线位置
当前: 1
标题: Electronics manufacturing chain: bare board to delivery
说明: Static control spans the whole line; risk exists from incoming onward

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **Manufacturing ESD control versus device ESD protection**：control governs "the production environment" (so static never happens), device protection governs "chip ports" (taking what arrives) — first line versus last line.
- vs **ESD puncture versus overvoltage damage**：ESD "instant high voltage, tiny energy" (gate punch-through, pinholes), overvoltage "sustained stress" (thermal damage) — different morphology and attribution paths.
- vs **Latent versus immediate damage**：latent "passes test, fails later" (the dangerous one), immediate "dead on arrival" (easy to trace) — ESD's terror is its latent form.
- vs **Anti-static, dissipative and shielding**：anti-static means "charge less", dissipative means "bleed slowly", shielding means "block the field" (a metallized Faraday cage) — often needed together, never interchangeable.

### 选择题
A controller "passes every line test yet batches of chips fail two months in the vehicle"; failure analysis shows gate punch-through morphology. The manufacturing-stage problem that best fits?
- A. Reflow profile drift
- B. Latent ESD damage — the morphology (tiny punctures, passing initial test) matches delayed failure; audit wrist-strap monitoring, dress and packaging
- C. Wrong software version
- D. Poor wave hole fill
答案: B
解析: "Passes at birth + delayed failure + gate-punch morphology" is the textbook signature of latent ESD damage — reflow-class failures (A/D) show up on the line, not later; the remedy is the whole-flow static defense, above all the people loop.

### 接下来学什么
- [[esd-protection-chip]] —— the last line at device ports
- [[esd-immunity]] —— vehicle-level ESD immunity testing
- [[field-failure-analysis]] —— microscope attribution of puncture morphology
- [[pcba-flow]] —— static control across the whole flow
- [[incoming-quality]] —— the first gate at incoming and packaging

### 来源
- ESD control system standards guide (name reference)
- Electrostatic protection engineering textbook (name reference)
