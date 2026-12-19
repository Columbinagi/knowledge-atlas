## 904. Winding Resistance Measurement

- id: `winding-resistance-measurement`
- 主题: `t9`

### 你可能会说

> Does measuring a resistance really need technique? How much three-phase difference counts as "unbalanced"?

### 是什么
Winding DC-resistance measurement uses four-wire (Kelvin) sensing per phase: it is both a routine item (turn-count and joint consistency, see [[test-overview|Test Overview]]) and the temperature probe of the rise test (resistance method) — criteria are three-phase balance and deviation from design values.

### 别名
DC resistance test、Phase resistance measurement、Basis of resistance thermometry、Winding consistency check

### 正文分点
#### What it measures: three layers of "built right"
The DC resistance of a phase compresses winding workmanship into a single number: resistance ≈ turns × per-turn resistance ÷ parallel paths. It therefore answers three things at once: whether the turn count is right (one missing turn is a visible step on a small resistance), whether the parallel paths are symmetric (one path fewer doubles the resistance), and whether joints and lead-outs are really connected (a weak joint adds its contact resistance on top). Phase resistance of automotive PM machines typically sits around 10–50 mΩ (typical values, varying by manufacturer and winding scheme); at that level, a 10 mΩ fixture contact resistance is a 20%–100% error — which is exactly why four-wire sensing exists (see [[turns-and-wire-sizing|Turns and Wire Sizing]] and [[wire-gauge-and-parallel-paths|Wire Gauge and Parallel Paths]]).

#### Why four wires: lead error is not small
Two-wire sensing puts leads, probes and fixture contacts all in series with the reading. Contact resistance is typically 5–20 mΩ and varies with clamping force, oxide layer and current (typical values, depending on fixture and plating): on a 10–50 mΩ phase that is a double-digit percentage error, and swapping fixtures changes the reading on the same machine — repeatability collapses before accuracy does, and the criterion loses its meaning. Four-wire separates the current loop from the voltage loop: the current source injects at both winding ends, the voltmeter taps the two inner points, and the reading covers only the copper between them. That is what allows a tight criterion (commonly judged as ≤2% relative unbalance); otherwise fixture error alone would consume the margin.

#### How to connect and how to read
Order matters: attach the current leads to the outer ends of the winding, then clip the voltage taps to the inner side of the same ends, as close to the winding body as possible. Measure each phase separately, and first confirm the connection — in a star connection the line resistance is R_line = 2R_phase, in delta R_line = (2/3)R_phase; mix up the basis and the balance verdict is judged against the wrong scale. Use a fraction of rated current (commonly below 10%, or a 1 A-class current source): enough for milliohm resolution, low enough that Joule heating does not drift the value. Wait for the reading to settle (seconds), then measure in both current directions and average — the difference is mainly thermal and contact EMF, and a large difference means dirty contacts or oxidised clips. Records must carry winding and ambient temperature: a cold resistance without a temperature has no baseline and cannot be compared with the next batch.

#### Temperature conversion: the 235 basis
Copper resistance is nearly linear in temperature, and engineering practice converts any reading to a reference temperature with R₂/R₁ = (235 + T₂)/(235 + T₁), using 225 instead of 235 for aluminium windings; this is the linear relation behind the resistance method in GB/T 755-2025 (identical to IEC 60034-1:2022), with the exact formula, reference temperature and applicability per the standard text and the agreement. The numbers show why conversion is mandatory: a reading at 20 ℃ becomes ×(235+80)/(235+20) = 1.235 at 80 ℃, a 23.5% difference; a shop floor at 10 ℃ in winter versus 35 ℃ in summer still differs by about 10%. Comparing an unconverted reading with the design value turns ambient temperature into a manufacturing defect. Conversion is only the data-handling step here — the test method, limits and failure criteria of resistance thermometry belong to [[temperature-rise-test|Temperature Rise Test]].

#### The balance criterion and three kinds of unbalance
A common acceptance value is a maximum deviation of ≤2% from the three-phase average, tightened to 1% by agreement in stricter cases (typical acceptance values; the exact limit, definition of unbalance and method of assessment follow the standard text, the agreement and the manufacturer's specification); GB/T 755-2025 sets requirements on the DC resistance and unbalance of three-phase windings, with the values per the standard text. The three kinds must be told apart: (1) stably high and unequal — wrong turns, wrong wire gauge or a broken parallel path; (2) reading drifts with current or vibration — a weak solder or crimp whose contact resistance is changing; (3) all phases balanced but high — suspect unconverted temperature or an overall thin wire gauge before blaming the winding. The easiest one to miss: a single-turn short is nearly invisible in DC resistance (one turn is a few parts in a thousand of several hundred), so it must be caught by impulse or back-EMF testing (see the turn section of [[insulation-resistance-hipot|Insulation Resistance and Hi-Pot Test]] and [[back-emf-test|Back-EMF Test]]).

#### When a reading looks wrong
Follow symptom → mechanism → evidence → reproduction → correction: one phase ≥5% high and repeatable → missing turns, wrong gauge or a broken path → compare against design values and the connection diagram, open the end shield and count parallel strands → rewind or repair the joint; unbalance over limit with a wandering reading → weak joint → the reading rises at higher current and an IR camera shows a hot spot → re-solder and retest; all phases high but balanced → temperature not converted or a thin gauge → check the temperature record and the strand count; one phase open (overflow reading) → broken wire or unsoldered lead → continuity check and visual inspection; hot resistance converting to a rise well above design → high losses or poor cooling → move to the rise test and check the air path (see [[temperature-rise-test]]). Read it in reverse as well: perfectly normal DC resistance does not mean the winding is healthy — turn shorts, local hot spots and insulation defects are outside this quantity's sensitivity, which is the division of labour between this card, [[insulation-resistance-hipot]] and [[winding-failure-modes]].

#### How to use the clauses
GB/T 1032-2023 governs how the DC resistance of three-phase induction machines is measured (method, test conditions, cold-resistance and temperature records); GB/T 755-2025 governs the basis and conversion of the resistance method for temperature rise and the resistance-unbalance requirements for three-phase windings (identical to IEC 60034-1:2022; exact clauses per the text); IEC 60034-2-1:2014 governs how cold and hot resistance are taken and corrected when losses and efficiency are determined by test; GB/T 18488-2024 governs automotive drive-motor systems, whose voltage platform, reference temperature and acceptance basis differ from industrial machines — the 2% and the 235 must not be copied blindly. State which purpose a citation serves (consistency verdict, temperature-rise basis, efficiency test): one reading on one machine maps to three different criteria across three standards.

#### Common variants (typology)

| Method | Resistance range | Main error source | Typical use | Note |
|---|---|---|---|---|
| Two-wire (multimeter) | above 1 Ω | Leads + contact, 5–20 mΩ | Continuity checks | Unusable at mΩ level |
| Four-wire (source + voltmeter) | 1 mΩ–100 Ω | Thermal EMF, drift | Routine and type tests | Average both current directions |
| Kelvin double bridge | 1 μΩ–10 Ω | Bridge ratio error | Laboratory reference | Accurate, slow |
| Pulsed micro-ohmmeter | 1 μΩ–1 Ω | Pulse width and sampling | Large low-resistance windings | Suppresses heating |
| Hot-resistance method | Same points as cold | Cooling-curve extrapolation | Temperature rise test | Same points, same method |

Boundary: this card covers only DC resistance measurement and criteria; the flow and limits of resistance thermometry belong to [[temperature-rise-test]], failures behind abnormal resistance to [[winding-failure-modes]], and insulation and turn-to-turn criteria to [[insulation-resistance-hipot]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Wiring schematic of four-wire DC resistance measurement (flow view, drawn along the current path): a current source injects through the outer ends of the winding while the voltmeter taps only the two inner points, so lead resistance stays out of the reading">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="150" y="90" width="100" height="50" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="200" y="120" text-anchor="middle" fill="var(--text)">Winding Rx</text>
    <rect x="160" y="20" width="80" height="32" fill="none" stroke="var(--purple)" stroke-width="1.6"/>
    <text x="200" y="41" text-anchor="middle" fill="var(--text)">Voltmeter</text>
    <line x1="175" y1="52" x2="175" y2="90" stroke="var(--purple)" stroke-width="1.6"/>
    <line x1="225" y1="52" x2="225" y2="90" stroke="var(--purple)" stroke-width="1.6"/>
    <polyline points="150,115 50,115 50,185 183,185" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
    <polyline points="217,185 350,185 350,115 250,115" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
    <circle cx="200" cy="185" r="15" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/>
    <text x="200" y="190" text-anchor="middle" fill="var(--text)">I</text>
    <text x="252" y="172" font-size="12" fill="var(--text-2)">Current source</text>
    <line x1="252" y1="176" x2="215" y2="184" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M300 181 l9 4 -9 4 Z" fill="var(--orange)"/>
    <path d="M90 181 l9 4 -9 4 Z" fill="var(--orange)"/>
    <text x="200" y="220" text-anchor="middle" font-size="12" fill="var(--text-3)">Inner taps keep lead resistance out</text>
  </g>
</svg>
```

### 一句话
Current through outer leads, voltage across inner taps: lead resistance is excluded.

### 演示注解

Figure note: Wiring schematic (flow view, drawn along the current path). The current source injects through the outer current leads at both winding ends while the voltmeter taps the two inner points — current leads outside, voltage leads inside; the two orange arrows mark the current direction, so lead and fixture contact resistance fall outside the voltage reading.

### 使用场景
**什么时候用**
- Routine and type-test winding consistency verdicts
- The rise test's baseline (cold resistance capture)
- First-pass screening for turn shorts or broken paths

**什么时候不用**
- Insulation quality — that is [[insulation-resistance-hipot|Insulation Resistance and Hi-Pot Test]]
- Impulse turn testing — see the turn section of [[insulation-resistance-hipot]]
- Deriving temperature coefficients — textbook footing

### 主线位置
当前: 5
标题: Verify on the ground
说明: Second stop of the routine list: resistance is the common yardstick of consistency and temperature

1. Four-wire hookup —— remove lead error
2. Cold capture —— with ambient temperature
3. Check balance and deviation —— localize build defects
4. Convert to reference —— dialogue with design values

### 容易混淆
- vs **Insulation resistance**：DC resistance measures copper (the conductive path); insulation resistance measures insulation (the leakage path) — opposite objects.
- vs **AC impedance**：DC resistance has no inductive component; running impedance is computed separately (see [[reactance-and-impedance|Reactance and Impedance]]).
- vs **Unbalance criteria**：resistance unbalance and current unbalance are different criteria — resistance is a build-side check, current an operating-side symptom.

### 选择题
The main error source of two-wire measurement of small resistances?
- A. Supply ripple
- B. Lead and contact resistance included in the reading
- C. Ambient magnetic field
- D. Winding inductance
答案: B
解析: Two-wire sensing puts lead and contact resistance in series with the sample, visibly inflating milliohm-scale winding readings; four-wire puts the voltmeter directly across the sample's inner points, eliminating the error — that is why "four-wire" exists.

### 接下来学什么
- [[temperature-rise-test]] —— the full resistance-thermometry flow
- [[winding-failure-modes]] —— failure paths behind abnormal resistance

### 来源
- 《三相异步电动机试验方法》Test methods for three-phase induction motors, GB/T 1032-2023: Standardization Administration of China, 2023
- 《旋转电机 第2-1部分：确定损耗和效率的标准方法》Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests, IEC 60034-2-1:2014: International Electrotechnical Commission, 2014
- 《旋转电机 定额与性能》Rotating electrical machines — Rating and performance, GB/T 755-2025: State Administration for Market Regulation, Standardization Administration of China, 2025 (identical to IEC 60034-1:2022; resistance-method temperature conversion and three-phase winding resistance requirements, exact clauses per the standard text)
- 《电动汽车用驱动电机系统》Electric drive motor systems for electric vehicles, GB/T 18488-2024: State Administration for Market Regulation, Standardization Administration of China, 2024 (test and acceptance basis for automotive drive-motor systems)
