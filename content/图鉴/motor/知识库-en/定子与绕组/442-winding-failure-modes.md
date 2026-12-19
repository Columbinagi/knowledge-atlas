## 442. Winding Failure Modes

- id: `winding-failure-modes`
- 主题: `t4`

### 你可能会说

> A motor burned out and the winding is blackened over a patch — where did it start? Is there a fixed "burn chain"?

### 是什么
The typical winding failure chain: the thinnest insulation (usually turn enamel) breaks down first → local short-circuit circulation heats the spot → overheating carbonizes and spreads → escalation to ground or phase-to-phase fault → burnout; the usual origins are enamel damage, impregnation voids and thermal aging.

### 别名
Winding burnout、Turn-short chain、Insulation failure path、Winding fault escalation

### 正文分点
#### The typical burn chain
Step one: the enamel film breaks down somewhere (the thinnest layer — see [[slot-and-phase-insulation|Slot and Phase Insulation]]), forming a small loop of shorted turns. Step two: circulating current in that loop runs several times normal, and local temperature spikes. Step three: overheating carbonizes the surrounding enamel and resin, and the short spreads turn by turn. Step four: it reaches ground or another phase, current explodes, protection trips or the winding burns open — the whole chain can run from minutes to a few hours.

Why so fast: with roughly one turn shorted, the little loop's induced EMF is only the per-turn voltage (a few volts), but its resistance is only milliohms — the circulating current can reach several times the phase rated current (typical values, depending on shorted turns and contact resistance). The heat concentrates in a few square millimetres, so the temperature gradient is extreme. Enamel comes in class B (130 ℃), F (155 ℃) and H (180 ℃) (GB/T 11021-2014, Electrical Insulation — Thermal Classification and Designation), while the short-circuit spot can run far hotter; copper itself melts at 1083 ℃. And the enamel is the thinnest layer on the whole chain: enamelled round wire is classified by enamel grade (grade 1/2/3), and the thickness values are found in the enamel-thickness tables of GB/T 6109.1-2025 (Enamelled round winding wires — Part 1: General requirements) — the single-side thickness is only on the order of tens of micrometres (typical values, depending on nominal diameter and grade). Once carbonized, the insulation turns from insulator into conductor: the short grows from a point into an area, and the chain no longer stops by itself.

#### Three classes of origin
Mechanical damage: insertion scratches, end vibration wear, burrs punching through (see [[end-turns-and-forming|End Turns and Forming]]). Process voids: bubbles left by under-filled impregnation, eroded by partial discharge in service (see [[varnish-impregnation|Varnish Impregnation]]). Thermal aging: sustained over-temperature or frequent thermal shocks embrittle the enamel (rise management in [[insulation-class|Insulation Class and Thermal Margin]]). Damage and voids are the stealthiest; aging the most common.

One more channel accelerates the ignition: the PWM voltage edges of a variable-frequency drive. Voltage steps travel down the cable to the winding end turns, where the voltage distribution is uneven, the first few turns see the highest stress, and the peak grows with cable length. This does not punch through healthy enamel by itself, but it makes partial discharge in an impregnation void much easier to start — turning a "process defect" into an "in-service breakdown source". The evaluation framework for insulation electrical stress is Chapter 7 of GB/T 21209-2025, Guide for the application of AC motors in power drive systems; the numerical limits are per the standard text. Whole-machine electrical stress paths belong to Volume 9; this card only covers how it shortens this chain's incubation.

#### Field criteria
Three measurable signals: unbalanced three-phase DC resistance (a shorted phase reads lower); falling insulation resistance or failed withstand test (ground insulation damaged); running odor (overheated insulation smells before it burns). Catching a resistance anomaly early often saves the stator before burnout.

How far each of the three signals can be quantified:
- DC resistance: check the deviation of three-phase (or three-terminal) resistance from the average. Above 2% for star connection or 1.5% for delta, re-measure. GB/T 22670-2018 (Test methods for three-phase cage induction motors fed by converters) makes these 2% and 1.5% the precondition for converting terminal resistance to phase resistance; using them as a field screening threshold for turn shorts is an engineering practice, not the standard's pass criterion. Subtract lead and contact resistance first, or you will misjudge.
- Insulation resistance: per GB/T 1032-2023 (Test methods for three-phase induction motors), motors rated 1000 V and below are measured with a 500 V megohmmeter; clause 22.2 of GB/T 14711-2025 (General safety requirements for small and medium rotating machines) requires cold insulation resistance of at least 5 MΩ for such motors. Note that a passing insulation resistance does not prove the turns are sound — with a turn short the ground insulation is often still fine (exactly the situation in this card's quiz).
- Turn insulation: GB/T 22714-2008 (Specification for impulse voltage withstand tests on form-wound windings of low-voltage AC machines) compares impulse waveforms; the apparent wavefront time of the first voltage peak is preferably 0.2 μs (+0.3/−0.1 μs tolerance), or 1.2 μs (±30%). The test voltage peak is selected by the grades in the standard text. A waveform comparison exposes the shorted turns at once and is far more sensitive than resistance.
- Temperature and smell: resistance-method temperature-rise limits per GB/T 755-2025 (Rotating electrical machines — Rating and performance) are 80 K for class B, 105 K for class F and 125 K for class H. Temperature rise is a slow signal, but "a dozen K higher than the same duty in history" is a hard warning; the burnt smell of overheated insulation usually comes before visible carbonization.

#### Defense in design
Four defense lines: thermal margin from the insulation class; impregnation that fills and kills bubbles; end binding that stops enamel rubbing; production-side turn withstand and impulse testing (test methods in part 9 — see [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]]). Each line guards one link; the missing one is where the chain breaks through.

For converter-fed duty, add one more line: verify the winding against the impulse-voltage insulation class and apply anti-corona treatment at the end turns — the electrical-stress framework is Chapter 7 of GB/T 21209-2025. Without this line, the four above are all discounted under PWM duty.

#### Failure mode typology
A "failed winding" does not look the same when opened up, and the criteria differ; classify first, then trace the origin:
- Turn-to-turn short: between adjacent turns of the same phase. Signs: a low DC resistance on one phase, a local hot spot, burnt smell. Criteria: three-phase resistance unbalance beyond the threshold, abnormal impulse-waveform comparison. This is the most common starting point.
- Phase-to-phase short: between two phases (phase separator punctured, or end-turn phase insulation damaged). Signs: two phase currents surge together while the third drops, overcurrent protection trips. Criteria: phase-to-phase insulation resistance very low or zero, and a carbon bridge across phases on teardown.
- Ground short: between winding and core or frame. Signs: falling insulation resistance, live frame, earth-leakage protection tripping. Criteria: the 5 MΩ threshold and power-frequency withstand test. In most cases this is the chain's ending, not its start.
- Open circuit / lost phase: a broken end-turn joint, lead or link bar. Signs: one phase current zero or tiny, torque ripple, load capability collapsing. Criteria: infinite DC resistance. In single-phasing, the other two phases draw more current and are easily burnt too.
- Joint contact overheating: a poor end-turn weld or a poor lead crimp. Signs: locally discoloured joint, embrittled insulation nearby. Criteria: infrared temperature difference within the same group (engineering practice; above 10 K, tear down) and contact resistance after removal (micro-ohm level).
- End-turn abrasion: loose binding lets the end turns rub against the end bell or air baffle and wear through the enamel. Signs: rub marks and powder at the ends. It does not burn directly, but thins the enamel into the seed of the next turn short (mechanical end-turn loads belong to [[end-turns-and-forming]]).

#### Read order and evidence
Opening a burnt motor, gather evidence before concluding, working from irreversible morphological evidence to repeatable electrical measurement:
1. Read the carbonization pattern: one local bright spot or pit points to a turn short or a joint as the starting point; uniform blackening over all three phases points to long-term overheating or overload. This step is engineering practice — it sets direction, not the verdict.
2. Measure DC resistance: all three phases and between phases, deducting lead and contact resistance. Low points to turn short, infinite points to open circuit, close but still unbalanced means check the joints.
3. Measure insulation resistance: judge against the cold 5 MΩ threshold first, then separate power-frequency withstand from impulse testing. The order cannot be reversed — a withstand test "hunts" weak spots and, applied to an already shorted winding, may enlarge the fault and erase the evidence.
4. Compare with history: temperature rise, current and vibration trends at the same duty, to tell a sudden event from a gradual one. Sudden usually means external mechanical damage or a manufacturing defect; gradual usually means thermal aging plus impregnation voids.

#### How to use the standards clauses
- GB/T 11021-2014: thermal classes and material temperature limits (A/E/B/F/H = 105/120/130/155/180 ℃). Tells whether a carbonized area is "whole-machine overheating beyond the material class" or "burnt by a local short".
- GB/T 755-2025: temperature-rise limits (class B 80 K, F 105 K, H 125 K, resistance method). Tells whether the machine has been running overheated for long.
- GB/T 1032-2023: test methods and instruments (500 V megohmmeter for insulation resistance up to 1000 V, plus DC resistance, heat test, impulse turn-insulation test and power-frequency withstand test).
- GB/T 14711-2025: the safety floor (cold insulation resistance at least 5 MΩ, clause 22.2; clearances and creepage per the numerical tables in the standard text).
- GB/T 22714-2008: the waveform rules for turn-insulation impulse testing (apparent wavefront preferably 0.2 μs, tolerance +0.3/−0.1 μs; or 1.2 μs ±30%) — the most direct criterion for a turn short.
- GB/T 22670-2018: the 2%/1.5% precondition for converting terminal resistance to phase resistance, borrowed in the field for unbalance screening.
- GB/T 21209-2025: the electrical-stress framework for converter-fed duty (Chapter 7), used to judge whether PWM peaks have shortened this chain's incubation.
Two typical misuses: judging a turn short with the 5 MΩ limit (ground insulation may be perfectly fine during a turn short); treating the power-frequency withstand test as a turn test (the voltages, waveforms and purposes differ — the withstand test checks ground insulation only).

Boundary: this card only covers the typical failure chain, the three triggers plus the electrical-stress acceleration channel, the failure typology, and the field evidence order and measurable signals. The three insulation levels belong to [[slot-and-phase-insulation]], end-turn loads to [[end-turns-and-forming]], impregnation to [[varnish-impregnation]], and thermal margin to [[insulation-class]]. The whole-machine view of the four failure paths (thermal / electrical / mechanical / manufacturing), the cause-check list and the countermeasure layers belong to Volume 9 ([[winding-burnout-insulation-failure]]); this card does not repeat that catalogue and only makes the chain itself clear.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow diagram (four-step failure chain, not a section view): three triggers — mechanical damage, impregnation voids and thermal ageing — break the thinnest turn enamel; the shorted loop heats up; carbonization spreads turn by turn; finally a ground fault and burnout. Arrows show the one-way progression; the bottom line lists the early measurable signals">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="76" y="64" width="70" height="54" rx="8" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="111" y="95" text-anchor="middle" font-size="12" fill="var(--text-2)">Breakdown</text>
    <rect x="156" y="64" width="70" height="54" rx="8" fill="var(--brand)" fill-opacity="0.45"/>
    <text x="191" y="95" text-anchor="middle" font-size="13" fill="var(--on-brand)">Turn loop</text>
    <rect x="236" y="64" width="70" height="54" rx="8" fill="var(--brand)" fill-opacity="0.75"/>
    <text x="271" y="95" text-anchor="middle" font-size="13" fill="var(--on-brand)">Carbonize</text>
    <rect x="316" y="64" width="70" height="54" rx="8" fill="var(--orange)"/>
    <text x="351" y="95" text-anchor="middle" font-size="13" fill="var(--on-brand)">Burnout</text>
    <defs>
      <marker id="arr-442" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0 0 L6 3 L0 6 Z" fill="var(--gray-4)"/>
      </marker>
    </defs>
    <line x1="147" y1="91" x2="153" y2="91" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#arr-442)"/>
    <line x1="227" y1="91" x2="233" y2="91" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#arr-442)"/>
    <line x1="307" y1="91" x2="313" y2="91" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#arr-442)"/>
    <text x="76" y="44" font-size="12" fill="var(--text-2)">Triggers: damage · voids · ageing</text>
    <line x1="100" y1="50" x2="100" y2="63" stroke="var(--gray-4)" stroke-width="1" marker-end="url(#arr-442)"/>
    <text x="24" y="186" font-size="12" fill="var(--text-2)">Early signs: low R, low IR</text>
  </g>
</svg>
```

### 一句话
Enamel breaks, turns short, carbonize, then ground fault

### 使用场景
**什么时候用**
- Failure analysis: locating the origin as mechanical, process or thermal
- Building winding reliability defenses link by link
- Reading field signals: resistance, insulation resistance, odor

**什么时候不用**
- Bearing failures — the bearing failure card (t9)
- Magnet demagnetization — the rotor failure card (t5)
- Insulation test methods themselves — the test cards in part 9

### 主线位置
当前: 3
标题: 拆解部件
说明: The stator-side closing card: all previous knowledge lands in this chain

1. Memorize the chain —— breakdown, circulation, carbonizing, burnout
2. Know three origins —— damage, impregnation voids, thermal aging
3. Learn the signals —— resistance, insulation resistance, odor
4. Defend every link —— margin, impregnation, binding, withstand testing

### 容易混淆
- vs **Bearing failure**：bearings fail on a mechanical chain (vibration, wear); windings fail on an electro-thermal chain (breakdown, shorts) — each can trigger the other but the chains differ.
- vs **Ground fault**：it is usually the "ending", not the "beginning" — most burnouts start turn-to-turn and finish to ground.
- vs **Overload burnout**：overload is a whole-machine thermal event; winding failure can happen at rated load from a local defect — overload is not required to burn.

### 选择题
Three-phase DC resistance reads clearly low on phase U while insulation resistance is still normal. The best judgment?
- A. Ground insulation has already broken down
- B. Phase U has a turn short at an early stage — investigate promptly and it can be saved
- C. Everything is normal
- D. Scrap it immediately
答案: B
解析: A turn short lowers the phase's effective turns and resistance while ground insulation is untouched — the early signal of chain step two, worth handling before escalation.

### 接下来学什么
- [[winding-burnout-insulation-failure]] —— the same chain from the test and analysis side
- [[failure-overview]] —— place winding failure in the whole-machine distribution

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 10 "Heating and cooling of electrical machines", on overtemperature and thermal ageing of insulation: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-1 Rotating Electrical Machines, Part 1: Rating and Performance, on winding temperature-rise limits and insulation systems: International Electrotechnical Commission, 2017
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation: State Administration for Market Regulation, Standardization Administration of China, 2014 (A/E/B/F/H = 105/120/130/155/180 ℃)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (issued 2025-08-01, effective 2026-02-01)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: State Administration for Market Regulation, Standardization Administration of China, 2023
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Machines: State Administration for Market Regulation, Standardization Administration of China, 2025 (issued 2025-05-30, effective 2025-12-01, replaces GB/T 14711-2013)
- GB/T 22714-2008 Specification for Impulse Voltage Withstand Tests on Form-Wound Windings of Low-Voltage AC Machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008 (issued 2008-12-30, effective 2009-10-01)
- GB/T 22670-2018 Test Methods for Three-Phase Cage Induction Motors Fed by Converters: State Administration for Market Regulation, Standardization Administration of China, 2018 (issued 2018-09-17, effective 2019-04-01)
- GB/T 6109.1-2025 Enamelled Round Winding Wires — Part 1: General Requirements: State Administration for Market Regulation, Standardization Administration of China, 2025 (issued 2025-10-05, effective 2026-05-01)
- GB/T 21209-2025 Guide for the Application of AC Motors in Power Drive Systems: State Administration for Market Regulation, Standardization Administration of China, 2025 (issued 2025-08-01, effective 2026-02-01)
