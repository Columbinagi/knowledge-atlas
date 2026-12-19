## 536. Rotor Failure Modes

- id: `rotor-failure-modes`
- 主题: `t5`

### 你可能会说

> How does a rotor fail? Demagnetization, loosening, bridge fracture, stator strike — which is most dangerous, and how do I tell them apart in the field?

### 是什么
Four typical rotor failures: magnet demagnetization (gradual performance fade), magnet loosening (noise up to stator strike), flux-bridge fracture (high-speed catastrophe), and stator strike as a chain reaction (bearing or deformation induced) — each has signals, and the earlier the catch, the smaller the loss.

### 别名
Rotor fault modes、Rotor failure analysis、Demag and loosening、Rotor accident chain

### 正文分点
#### Demagnetization: slowly weaker
Heat stacked on demag current pushes the working point past the knee (where the demag curve bends sharply down) and the magnet permanently weakens (mechanism in [[temperature-effects-on-magnets|Temperature Effects on Magnets]]). Signals: more current for the same torque, falling EMF constant, declining efficiency. Confirmation: re-measuring back-EMF against birth data. Cause hunt: cooling loss, long stalls, unprotected shorts.

#### Loosening: from noise to disaster
Aging adhesive, broken binding, creeping sleeves let magnets shift: first periodic abnormal noise and vibration (asymmetric circuit), then the magnet rubbing the stator bore — a stator strike. Signals: new noise at start or speed change, speed-locked components in the vibration spectrum, rub marks on teardown. The fixing criteria live in [[magnet-retention-methods|Magnet Retention Methods]].

#### Bridge fracture: the high-speed risk
The flux bridge fatigues under repeated centrifugal stress and snaps: the sudden change unbalances the rotor, usually ending in a stator strike. The risk concentrates in fast, large-diameter rotors (stress view in [[rotor-laminated-core|Rotor Laminated Core]]). Defenses: bridge-width margin, overspeed verification (tests in [[test-overview|Test Overview]]), overspeed control.

#### Stator strike: the final chain
A strike is usually the "result", not the origin: bearing failure (see [[bearing-failure-analysis|Bearing Failure Analysis]]), shaft bending or deformation collapses the gap on one side and the rotor rubs the stator — a bang, current surging, both parts often scrapped. Telling "who broke first" needs rub direction and bearing state read together.

#### Common variants (typology)
All are "a broken rotor", but the scripts sort by development speed and measurability, and the actions differ completely:
- Slow fade (demag): months to years; electrical quantities move first while mechanical ones stay near normal. The criterion is the back-EMF and current re-test; the action is to check cooling and protection and derate by the remaining margin, not to tear down first.
- Intermittent (loosening): hours to days; noise and vibration lead while electrical quantities stay normal. The criterion is the vibration spectrum plus displacement at teardown; the action is to stop and inspect the fixing and the sleeve.
- Instantaneous (bridge fracture): milliseconds with no warning; only strength margin and the overspeed test prevent it. After the test the bridge root must be inspected — "nothing flew off" is not a pass.
- End state (stator strike): a chain over seconds; teardown hunts the first cause. Replacing rotor and stator without that hunt simply installs the next accident.
Topology changes the weak link: surface PM usually starts at the sleeve, binding or adhesive (see [[surface-pm-rotor-structure|Surface PM Rotor Structure]] and [[magnet-retention-methods|Magnet Retention Methods]]); interior PM at the flux-bridge root (see [[interior-pm-rotor-structure|Interior PM Rotor Structure]] and [[flux-barriers-and-bridges|Flux Barriers and Bridges]]); a high-speed slender rotor at bearings and critical speed (see [[rotor-balancing|Rotor Balancing]] and [[critical-speed-check|Critical Speed Check]]). That topology-to-weak-link table beats reciting four names.

#### Key dimensions and numerical basis
- Air gap: small and medium PM machines typically run 0.5–0.8 mm single-side (typical values, varying by maker and rating). The strike criterion is not "you hear it" but the minimum single-side gap reaching zero, with same-direction rub marks on rotor and stator; once the gap is uneven, the one-sided magnetic pull adds in phase with unbalance and vibration crosses its limit first.
- Demag: the back-EMF constant is the most direct readout of the flux linkage ψf. Take the birth or type-test record as baseline; a clear drop under identical test conditions (field cases often run about 8% low — an example value, threshold per the maker's specification) together with rising current at the same torque flags demag. Final proof needs magnet teardown: re-measure Br, HcJ and (BH)max per GB/T 3217-2013 "Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties", then compare with the grade limits of GB/T 13560-2017 "Sintered neodymium-iron-boron permanent magnet materials": below the grade floor means nonconforming material; above the floor but below the birth value means service demagnetization.
- Bridge fracture: bridge-root stress scales with speed squared. GB/T 755-2025 "Rotating electrical machines — Rating and performance" requires the overspeed test to raise speed to 1.2 times the highest rated speed or 1.15 times the no-load speed, whichever is higher, for 2 min; afterwards re-measure outer-diameter run-out and balance and inspect the bridge root visually or by magnetic-particle testing. Passing the test does not prove a crack-free root — a micro-crack may have just started.
- Temperature: heat drives demag. Whole-machine temperature rise is assessed against the limits of GB/T 755-2025 (graded by thermal class and cooling method; exact values in the standard text); magnet coating and slot insulation thermal class follows GB/T 11021-2014 "Electrical insulation — Thermal classification and designation": class B 130 °C, F 155 °C, H 180 °C. The usual field order is coating first, magnet later — when you smell scorching the magnets often still have life, but once back-EMF has dropped the magnet itself is gone.
- Loosening: the early signal is the shaft-frequency component and its sidebands. Vibration is assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits" (limits vary with frame size and mounting; see the standard text), not by "it does not feel shaky".

#### Field reading order
1. Triage on the report's first sentence: "weaker" goes to demag; "new noise" to loosening; "sudden bang" straight to bridge fracture or a strike.
2. Measure electrical quantities: back-EMF, no-load current and current at the same duty point, item by item against the birth record; rule out winding turns and connections before blaming magnets.
3. Measure mechanical quantities: vibration severity and spectrum (shaft frequency, 2× shaft frequency, sidebands), and re-check balance drift; a sudden balance shift usually means a part moved or broke.
4. Teardown for the first cause: rub-mark direction (rotor rubbed first or stator), bearing races, bridge-root cracks, magnet displacement and adhesive state; when the four disagree, the one with a gradual precursor wins.
5. Material check: re-measure magnetic properties per GB/T 3217-2013 against the grade limits of GB/T 13560-2017, separating "bad incoming material" from "service demag" — the responsibility and the action differ completely.

#### How to use the standard clauses
- GB/T 13560-2017 owns magnet grades, magnetic properties and acceptance — the material floor of a demag call;
- GB/T 3217-2013 owns how Br, HcB, HcJ and (BH)max are measured — the method, not the criterion itself;
- GB/T 755-2025 owns rating, temperature rise and the overspeed test — the verification condition for bridge and fixing failures;
- GB/T 10068-2020 owns vibration measurement and evaluation — the early criterion for loosening;
- GB/T 11021-2014 owns the thermal classes of coating and insulation — which layer failed first.
Two common misuses: judging whole-machine back-EMF against a grade's Br floor (the machine also depends on turns, air gap and leakage); judging demag by vibration limits (demag usually runs smooth). Each standard owns one segment; using it across segments is wrong.

Boundary: this card covers only the identification, signals and reading order of the four rotor-side failure types; the demag curve and working-point mechanism belong to [[temperature-effects-on-magnets|Temperature Effects on Magnets]] and [[demag-curve-working-point|Demagnetization Curve and Working Point]], bridge width and leakage to [[flux-barriers-and-bridges|Flux Barriers and Bridges]], fixing methods to [[magnet-retention-methods|Magnet Retention Methods]], balance and overspeed detail to [[rotor-balancing|Rotor Balancing]] and [[critical-speed-check|Critical Speed Check]], bearing-failure detail to [[bearing-failure-analysis]], and the whole-machine distribution to [[failure-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Failure-chain flow diagram (not to scale): three paths and one meeting point — demagnetization fades alone; loose magnets and cracked flux bridges each send an arrow into stator rubbing">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <!-- demag: magnet stays, field fades layer by layer (no arrow: never rubs) -->
    <rect x="56" y="62" width="28" height="16" fill="var(--orange)"/>
    <line x1="60" y1="56" x2="80" y2="56" stroke="var(--orange)" stroke-width="1.6" stroke-opacity="0.8"/>
    <line x1="63" y1="50" x2="77" y2="50" stroke="var(--orange)" stroke-width="1.6" stroke-opacity="0.5"/>
    <line x1="66" y1="45" x2="74" y2="45" stroke="var(--orange)" stroke-width="1.6" stroke-opacity="0.3"/>
    <line x1="70" y1="40" x2="70" y2="44" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="56" y="36" font-size="13" fill="var(--text)">Demagnetization</text>
    <!-- loosening: magnet lifts off the iron -->
    <circle cx="190" cy="84" r="18" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="180" y="48" width="20" height="10" fill="var(--orange)"/>
    <line x1="170" y1="74" x2="170" y2="58" stroke="var(--text-2)" stroke-width="1.6"/>
    <path d="M170 50 L165.5 60 L174.5 60 Z" fill="var(--text-2)"/>
    <line x1="190" y1="40" x2="190" y2="47" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="176" y="36" font-size="13" fill="var(--text)">Loose magnet</text>
    <!-- bridge crack: the flux bridge splits at the middle (orange = crack) -->
    <rect x="284" y="58" width="52" height="26" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="288" y1="71" x2="304" y2="71" stroke="var(--green)" stroke-width="4"/>
    <line x1="316" y1="71" x2="332" y2="71" stroke="var(--green)" stroke-width="4"/>
    <path d="M304 71 l3 -4 l3 6 l3 -5 l3 3" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="310" y1="40" x2="310" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="296" y="36" font-size="13" fill="var(--text)">Bridge crack</text>
    <!-- rubbing: rotor touches the stator, friction marks at the contact -->
    <circle cx="240" cy="166" r="24" fill="none" stroke="var(--border)" stroke-width="2.2"/>
    <circle cx="248" cy="163" r="17" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="266" y1="150" x2="273" y2="145" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="272" y1="157" x2="278" y2="154" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="262" y1="143" x2="268" y2="139" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="196" y1="166" x2="215" y2="166" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="170" y="166" font-size="13" fill="var(--text)">Rubbing</text>
    <!-- arrows: loosening and bridge crack both feed into rubbing -->
    <line x1="190" y1="104" x2="221.0" y2="142.1" stroke="var(--text-2)" stroke-width="1.6"/>
    <path d="M225.0 147.0 L215.8 142.9 L222.8 137.2 Z" fill="var(--text-2)"/>
    <line x1="310" y1="86" x2="260.1" y2="143.2" stroke="var(--text-2)" stroke-width="1.6"/>
    <path d="M256.0 148.0 L258.5 138.3 L265.3 144.2 Z" fill="var(--text-2)"/>
    <text x="30" y="210" font-size="12" fill="var(--text-2)">Demag fades alone</text>
    <text x="170" y="210" font-size="12" fill="var(--text-3)">Rubbing: ends both paths</text>
  </g>
</svg>
```

### 一句话
Demag fades alone; loose magnets and cracked bridges end in rubbing.

### 使用场景
**什么时候用**
- Locating the root cause during failed-motor teardown
- Setting rotor reliability tests and acceptance items
- Sorting field reports of "weaker torque", "new noise", "bang and scrap"

**什么时候不用**
- Winding-side failures — the winding failure card (t4)
- Bearing failure details — the bearing analysis card (t9)
- Magnet physics — the magnet physics chain

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotor-side closing failure card: four scripts and their signals

1. Memorize the four —— demag, loosening, bridge fracture, strike
2. Keep the signals —— EMF fall, new noise, spectral parts, bang and surge
3. Order the causes —— strikes are chain ends; check bearings and deformation first
4. Set defenses —— margin, fixing, overspeed test, protection

### 容易混淆
- vs **Winding failure**：the winding runs an electro-thermal chain (breakdown, shorts); the rotor a mechanical-magnetic chain (demag, loosening) — odor and noise are their respective heralds.
- vs **Stator strike**：the strike is the end state, not the cause; the cause hides in bearings, deformation, loosening — teardown hunts the "first cause".
- vs **Bearing failure**：a failed bearing can trigger a strike, but bearing analysis is its own book (t9) — interlinked, not re-told.

### 选择题
After two years a user reports "weaker torque but no abnormal noise"; back-EMF re-test reads about 8% below birth data. The likely failure type?
- A. Irreversible magnet demagnetization
- B. Magnet loosening
- C. Flux-bridge fracture
- D. Bearing wear
答案: A
解析: A falling EMF constant means ψf shrank — demagnetization; loosening and bridge fracture would add vibration and noise, and bearing wear does not touch EMF — the re-test is the direct evidence.

### 接下来学什么
- [[bearing-failure-analysis]] —— reading the most common "first cause"
- [[failure-overview]] —— place rotor failure in the whole-machine distribution

### 来源
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, ed., Ch. "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors", 6.2 Structure of PM synchronous motors: Tang Renyuan et al., China Machine Press, 1997 (reprinted 2016), ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. "Synchronous Machines", 6.1 Basic structure and operating states of synchronous machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 13560-2017 Sintered Neodymium-Iron-Boron Permanent Magnet Materials, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017 (grades, magnetic properties, temperature characteristics and acceptance)
- GB/T 3217-2013 Permanent Magnet (Magnetically Hard) Materials — Methods of Measurement of Magnetic Properties, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013 (measurement of Br, HcB, HcJ and (BH)max)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (graded temperature-rise limits; overspeed test at 1.2 times the highest rated speed or 1.15 times the no-load speed, whichever is higher, for 2 min)
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (class B 130 °C, F 155 °C, H 180 °C)
