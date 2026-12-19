## 932. Winding Burnout and Insulation Failure

- id: `winding-burnout-insulation-failure`
- 主题: `t9`

### 你可能会说

> The winding burned — is "rewind it" really the whole answer? Skip the cause and it burns again.

### 是什么
Winding burnout is insulation failure's endpoint: thermal aging, turn shorts, ground breakdown and phase-to-phase shorts all converge — the analysis must find the starting point (which path, what trigger), or a rewind merely buys a rerun. The goal is therefore not to describe how badly it burned but to work back from the endpoint to the origin.

### 别名
Winding failure analysis、Burnout reading、Insulation-failure diagnosis、Rewind cause analysis

### 正文分点


#### Four failure paths

Burnout is the endpoint; four routes converge on it, each with its own origin, evidence and fix:

- Thermal: chronic overheating → film aging → weak turns → short. Triggers: overload, failed cooling (blocked fan, blocked duct, high ambient), frequent starting. Signature: uniform discoloration, brittle film, burnt smell but no local bright spot.
- Electrical: voltage spikes → turn breakdown, or partial discharge in the slot → film perforation. Triggers: steep PWM edges and reflected waves, switching overvoltages, surge. Signature: concentrated burning at end turns or the first turn, often with grey-white corona powder.
- Mechanical: slot looseness and end-winding vibration → film abrasion → ground or turn fault. Triggers: loose slot wedges, poor impregnation, frequent reversing. Signature: abrasion marks aligned with vibration nodes, burning spreading out from the worn spot.
- Manufacturing: film defects, incomplete impregnation, poor lead soldering → built-in weak points. Triggers: incoming material, winding tension, drying process. Signature: the same model and batch failing repeatedly at the same location.

The paths often chain: heat embrittles the film, vibration wears it through, electrical stress finishes the breakdown. So rank by time order, not by "the most charred spot".

#### The failure tree: decomposing from burnout backwards

Treat "winding burnout" as the top event and decompose intermediate and basic events:

- Top event: winding burnout (smoke, trip, insulation breakdown).
- Intermediate 1: bulk overheating — basic events: overload, poor cooling, high ambient, voltage unbalance.
- Intermediate 2: turn-to-turn short — basic events: thermal aging, voltage spikes, film defects, mechanical abrasion.
- Intermediate 3: ground breakdown — basic events: damaged slot liner, abraded lead insulation, moisture, foreign matter.
- Intermediate 4: phase-to-phase short — basic events: insufficient end-winding phase insulation, winding deformation, wiring error.
- Intermediate 5: open circuit — basic events: poor solder joint, broken lead, thermal fusing.

The tree prevents "saw burnout, wrote burnout": every intermediate event needs a check action and evidence, and only the branch supported by evidence survives.

#### Field reading

Follow a fixed teardown order to avoid anchoring:

1. Location: in-slot, slot mouth, end winding or lead root. In-slot points to slot liner and debris; end winding to phase insulation, vibration and electrical stress; lead root to poor contact and soldering.
2. Pattern: uniform charring vs a local bright spot. Uniform charring points to bulk overheating; a local bright spot (one small charred patch, the rest normal-colored) points to a turn short starting there.
3. Color and smell: dark brown suggests long-term thermal aging; bright copper with spattered droplets suggests arcing; a pungent burnt smell with brittle film suggests aging has been going on for a while.
4. Three measurements: ground insulation resistance, three-phase DC resistance, impulse turn waveform. These fix "where the short is" — see the next section for criteria.

A local bright spot with normal surroundings is the typical turn-short origin; but once a turn shorts, current concentrates and burning spreads both ways, so the original origin may be a tiny patch — photograph it the moment the winding is opened.

#### What to measure and how

This card gives criteria only; measurement detail belongs to [[test-overview|Test Overview]] and card 902:

- Insulation resistance: not below 5 MΩ cold (GB/T 14711-2025, General safety requirements for small and medium rotating electrical machines, Clause 22.2). Dry and retest below that to exclude moisture; only a still-low value after drying condemns the insulation.
- Withstand voltage: 1000 V + twice rated voltage, minimum 1500 V, for 1 min without breakdown (withstand requirements of IEC 60034-1:2022 and GB/T 755-2025, Rotating electrical machines — Rating and performance; wiring and criteria in card 902). Hipot is a pass/fail test, not a probe for fault location.
- Three-phase DC resistance: phase-to-phase deviation within 2% (typical criterion, machine- and accuracy-dependent); the deviating phase may have a turn short or a bad joint. Measure per the DC-resistance method of GB/T 1032-2023, Test methods for three-phase asynchronous motors.
- Impulse turn test: waveform comparison per JB/T 9615.1-2000, Test methods for turn insulation of random-wound windings in low-voltage AC machines; a clear waveform difference means abnormal turn insulation, and the detailed criterion follows the standard text.
- No-load current and temperature rise: excessive no-load current and a temperature rise above the insulation-class limit (Class B 80 K, Class F 105 K, Class H 125 K, resistance method, GB/T 755-2025) mean shorted turns inside.

Sequence: do the non-destructive tests first (insulation resistance, DC resistance, impulse, no-load), hipot last — otherwise a repairable defect may be driven into a ground breakdown.

#### Thermal aging account and temperature-rise margin

Insulation life is a temperature account. GB/T 11021-2014, Electrical insulation — Thermal classification and designation, grades materials by thermal class (common Class B 130, Class F 155, Class H 180, in degrees Celsius); the class is the material's long-term thermal basis, not the permissible temperature rise. Permissible rise is given by GB/T 755-2025 per class and measurement method (resistance method: Class B 80 K, F 105 K, H 125 K).

An engineering rule adds: every 10 K rise at the hot spot roughly halves thermal life (engineering value; material systems differ). That explains two field patterns: motors with "enough design margin" still burn because the actual ambient exceeded the assumption; and "burns in summer, fine in winter" is not chance — ambient temperature enters the hot-spot temperature. So when reading the thermal path, check the actual hot spot, not just the nameplate class.

#### Electrical stress: inverter duty and partial discharge

Inverter supply raises the weight of the electrical path. Steep PWM edges reflect on long cables, and the motor-terminal peak can approach twice the DC-bus voltage (typical value, depending on cable length, rise time and impedance matching); turn insulation sees repeated impulse stress far above power-frequency stress. IEC 60034-18-41:2014 addresses Type I insulation systems fed from voltage converters and specifies qualification and quality-control tests for discharge-free systems — the basis for corona-resistant magnet wire and inverter-duty insulation.

Field criteria: burning concentrated at the first end turns, grey-white corona powder, and etched pits in adjacent film — suspect partial discharge first; if several machines of the same batch fail at the same location, random overload is essentially excluded. Countermeasures: corona-resistant film (see [[magnet-wire-overview|Magnet Wire]]), better end-winding insulation, and an output reactor or dv/dt filter if needed.

#### The trigger checklist

Tick every item before rewinding; one missed item can replay the failure:

1. Supply: voltage unbalance, harmonics, inverter carrier frequency and cable length, surge records.
2. Load: overload history, start frequency, stall records, mechanical binding.
3. Cooling: fan, ducts, dust on heatsinks, ambient temperature, altitude.
4. Insulation environment: moisture, dust, oil mist, corrosive gases.
5. Manufacturing and repair: incoming batch, impregnation records, drying curve, the last rewind process.

Only after all five is it possible to converge "four paths" onto one; otherwise the second life after rewinding is typically shorter than the first.

#### Layered countermeasures

- Usage side: limit overload and start frequency, improve ventilation and ambient, add surge protection, periodically measure insulation resistance and DC resistance.
- Design side: raise the insulation class or thermal margin, use corona-resistant film for inverter duty (see [[magnet-wire-overview|Magnet Wire]]), strengthen impregnation and end-winding tying (see [[varnish-impregnation|Varnish Impregnation]]), improve slot insulation.
- System side: review protection settings (overcurrent, thermal, negative sequence), inverter parameters (carrier frequency, ramp times), cabling and grounding; see [[inverter-matching|Matching with the Inverter]] for motor–inverter matching.

All three layers must land together: design-only leaves field overload untouched; usage-only leaves the next batch inherently weak.

#### Common variants (typology)

The same "winding is gone" has different forms, criteria and fixes:

| Failure form | Typical symptom | Key evidence | Confirmation test | Fix direction |
|---|---|---|---|---|
| Bulk thermal aging | Uniform dark brown winding, brittle film, burnt smell | Rise above limit, high ambient, overload history | Temperature-rise test, aging assessment | Derate, improve cooling, raise class |
| Turn-to-turn short | Local bright spot, high no-load current, DC-resistance deviation | Impulse waveform difference, resistance unbalance | Impulse test, no-load test | Corona-resistant wire, better impregnation |
| Ground breakdown | Burning channel in slot or at lead root, resistance near zero | Hipot breakdown, low insulation resistance | Hipot (destructive) | Slot liner, lead insulation, drying process |
| Phase-to-phase short | Burning between two phases at end winding, carbonized phase insulation | Phase-to-phase resistance, end-winding inspection | Phase-to-phase hipot | End insulation design, tying process |
| Partial discharge (corona) | Grey-white powder at first end turns, etched film | Inverter supply, low PDIV | Partial-discharge test | Corona-resistant film, filter |
| Mechanical abrasion | Wear marks at vibration nodes, mechanically broken film | Loose wedges, vibration records | Vibration test, teardown | Wedge tightness, end tying, impregnation |
| Manufacturing defect | Same batch, same location, incomplete impregnation | Incoming and process records, cross-section | Process audit, sample sectioning | Incoming inspection, impregnation/drying process |

Reading order: classify the form into one row, confirm with that row's key evidence, then talk about the fix; a "combined failure" spanning rows is split into primary cause and trigger by time order.

Boundary: this card covers only the four burnout routes and the layered countermeasures; prevention of intact insulation belongs to [[insulation-class|Insulation Class and Thermal Margin]], test triage to [[test-overview|Test Overview]], and magnet or bearing failures to their own cards.
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow diagram of four winding-burnout failure paths: thermal aging, voltage breakdown, mechanical wear and inherent manufacturing weakness merging into burnout, with the pre-rewind check method noted below">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
    <g fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6">
      <rect x="14" y="32" width="104" height="32" rx="8"/>
      <rect x="14" y="74" width="104" height="32" rx="8"/>
      <rect x="14" y="116" width="104" height="32" rx="8"/>
      <rect x="14" y="158" width="104" height="32" rx="8"/>
    </g>
    <text x="66" y="53" text-anchor="middle">Heat: aging</text>
    <text x="66" y="95" text-anchor="middle">Voltage spike</text>
    <text x="66" y="137" text-anchor="middle">Wear</text>
    <text x="66" y="179" text-anchor="middle">Factory flaw</text>
    <g stroke="var(--gray-4)" stroke-width="1.6" fill="none">
      <line x1="118" y1="48" x2="160" y2="48"/>
      <line x1="118" y1="90" x2="160" y2="90"/>
      <line x1="118" y1="132" x2="160" y2="132"/>
      <line x1="118" y1="174" x2="160" y2="174"/>
      <line x1="160" y1="48" x2="160" y2="174"/>
      <line x1="160" y1="111" x2="190" y2="111"/>
    </g>
    <path d="M196 111 l-10 -5 v10 Z" fill="var(--gray-4)"/>
    <rect x="196" y="86" width="100" height="50" rx="8" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="246" y="116" text-anchor="middle" fill="var(--orange)">Burnout</text>
    <text x="200" y="208" text-anchor="middle" font-size="12" fill="var(--text-3)">Before rewinding: spot, pattern, three tests</text>
  </g>
</svg>
```

### 一句话
Four routes to one end, but different origins: the reading works back from the burnout pattern to the first broken path.

### 使用场景
**什么时候用**
- Teardown reading and repair decisions for burned windings
- Root-cause investigation of clustered burnouts
- Justifying insulation upgrades in the rewind scheme

**什么时候不用**
- Preventive insulation care — see [[insulation-class|Insulation Class and Thermal Margin]]
- Impulse turn methods — per the current standard
- Magnet or bearing failures — their own cards

### 主线位置
当前: 5
标题: Verify on the ground
说明: Insulation failure's terminus: locating the origin among four paths, then layered countermeasures

1. Know the paths —— thermal / electrical / mechanical / manufacturing
2. Read the scene —— location, pattern, three tests
3. Check the triggers —— the five-item list
4. Layer the fixes —— usage / design / system

### 容易混淆
- vs **Turn vs ground vs phase shorts**：three locations with different origins (turns usually the start, ground/phase usually consequences) — layer the reading first.
- vs **Uniform heat vs local spots**：uniform charring points to cooling/overload; local spots point to a turn-short origin — pattern is the fastest triage evidence.
- vs **Rewind vs replace**：rewinding small motors is uneconomic, common for large ones — price the actual repair quote (see [[cost-awareness-design|Cost Awareness]]).

### 选择题
Teardown shows burning concentrated in a small patch at one slot-mouth end turn, the rest normal-colored. The likeliest origin?
- A. Bulk overload overheating
- B. A local turn-insulation defect igniting a local short
- C. Magnet demagnetization
- D. A clogged fan
答案: B
解析: A local bright spot with normal surroundings marks a local turn-short origin (slot mouths and end turns are stress-concentration zones); bulk overheating chars uniformly (A), and C, D produce no localized burn pattern.

### 接下来学什么
- [[winding-failure-modes]] —— the design-side mirror of these paths
- [[failure-analysis-loop]] —— the reading's conclusion entering the loop

### 来源
- IEC 60034-18-1:2010 Rotating electrical machines – Part 18-1: Functional evaluation of insulation systems – General guidelines, International Electrotechnical Commission, 2010.
- IEC 60034-1:2017 Rotating electrical machines – Part 1: Rating and performance, International Electrotechnical Commission, 2017.
- IEC 60034-1:2022 Rotating electrical machines — Part 1: Rating and performance, International Electrotechnical Commission, 2022 (current Edition 14, superseding the 2017 edition; the withstand clause in this card follows the current edition).
- GB/T 755-2025 Rotating electrical machines — Rating and performance, State Administration for Market Regulation and Standardization Administration of China, 2025.
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014.
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines, State Administration for Market Regulation and Standardization Administration of China, 2025.
- GB/T 1032-2023 Test methods for three-phase asynchronous motors, State Administration for Market Regulation and Standardization Administration of China, 2023.
- JB/T 9615.1-2000 Test methods for turn insulation of random-wound windings in low-voltage AC machines, State Machinery Industry Bureau, 2000.
- IEC 60034-18-41:2014 Partial discharge free electrical insulation systems (Type I) used in rotating electrical machines fed from voltage converters — Qualification and quality control tests, International Electrotechnical Commission, 2014.
