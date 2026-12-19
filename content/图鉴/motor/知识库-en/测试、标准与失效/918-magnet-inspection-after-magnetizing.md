## 918. Magnet Inspection After Magnetizing

- id: `magnet-inspection-after-magnetizing`
- 主题: `t9`

### 你可能会说

> How is magnetizing "success" proven? Do we measure every magnet position on every rotor?

### 是什么
Post-magnetizing inspection judges "is every position magnetized, and uniformly": flux/moment per position (full or sampled), back-EMF verification, plus appearance and handling checks — the acceptance gate of the magnetizing process and the first scene of magnetic-circuit problems (see [[magnetizing-process|Magnetizing Process]]). It exists as a separate gate because magnetizing is a one-shot transformation from "non-magnetic" to "magnetized": any deviation in pulse energy, fixture alignment or magnet position is frozen into the rotor, and the machine-level EMF, torque and temperature rise will only amplify those deviations, never correct them.

### 别名
Post-magnetizing inspection、Magnet-position check、Magnetizing acceptance、Flux spot check

### 正文分点
#### First, separate the three "magnetic" quantities
More than one magnetic quantity can be measured after magnetizing, and each answers a different question:
- Per-position flux Φ (unit Wb, weber): the flux through the effective cross-section of one magnet position, directly determining that position's contribution to back-EMF — only this quantity can answer "which position is under-magnetized".
- Surface flux density B (unit mT, millitesla): what a teslameter reads at a fixed distance above the magnet surface; fast and portable, but the reading depends strongly on stand-off distance and probe angle, so it suits only relative comparison under identical conditions, not acceptance on its own.
- Magnetic moment m (unit A·m²): magnetization times volume, suited to material-level checks and incoming sorting, not to per-position rotor checks.
The measurement methods follow GB/T 3217-2013 Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties (which modified and adopted IEC 60404-5:1993), covering closed-circuit and open-circuit measurement; no public standard sets a unified quantitative criterion for per-position sampling after magnetizing — that is normally fixed by company process specifications and customer agreements (no public clause found).

#### Per-position flux and moment
Use a fluxmeter with a search coil to read Φ at each position (or per the sampling rule): keep the probe at the same position and orientation for every reading, and record ambient temperature and instrument range. The criterion is consistency, not an absolute number: deviation from the mean within ±5% (typical production-line criterion, varying by manufacturer and product), and any position below the lower limit is judged "under-magnetized". Per-position inspection earns its cost through localization: machine EMF only says "the whole is low", per-position flux says "it is position No. X"; whether to check every rotor, the first piece only, or sample on a schedule depends on line takt and customer agreement. The moment method (Helmholtz coil) measures a whole magnet block and suits incoming acceptance — it cannot replace per-position checks on the rotor.

#### Machine-level EMF verification
With the rotor assembled, a drive motor brings it to the specified speed and the three-phase back-EMF is captured; three verdicts are judged: magnitude (normalized per 1000 r/min so speed differences do not mix in), waveform sinusoidity and harmonics, and three-phase balance. The method follows the no-load back-EMF determination in Cl. 6 (no-load test) of GB/T 22669-2008 Test procedures for three-phase permanent magnet synchronous machines; common production criteria are three-phase deviation ≤2% and magnitude within ±5% of design (typical criteria, varying by manufacturer and product). EMF is the "system check": it superposes the deviations of magnets, magnetizing and assembly air gap, so it can only confirm "the machine's magnetic circuit is off", never replace per-position spot checks; conversely, if every position passes flux yet EMF still misses, look at assembly and air gap.

#### Appearance, position and magnetic safety
The magnetizing pulse's high current and strong magnetic attraction can chip magnets, damage plating, shift magnets in slots, or attract iron debris — appearance and position re-checks are not optional. A magnetized rotor is a strong magnet: transport it with non-magnetic tooling, keep it away from iron parts, and prevent it from grabbing tools and chips; demagnetize or protect it before inspection. Visual criteria: chipping that exposes the base material, peeling plating, or magnet-to-slot offset beyond the drawing tolerance means rejection; a strongly magnetized rotor must not go on an ordinary micrometer or a magnetic base — use non-magnetic fixtures for the measuring points.

#### Criteria and disposition
One verdict sorts into three dispositions:
- A single weak position: re-magnetize that position where the process allows, then re-test its flux and the machine EMF; release only when both return inside the tolerance band.
- Systematic machine-level bias: go back to fixture alignment and pulse parameters (capacitance, voltage, coil turns); per-position patching cannot fix it.
- Appearance/position damage: repair or scrap, never release with damage — chips from a chipped magnet enter the air gap and a shifted magnet changes the magnetic circuit.
Every verdict must record position number, reading, temperature and equipment parameters; otherwise it is impossible to trace whether the cause is incoming magnet material, magnetizing parameters or assembly (disposition paths via [[change-management-design|Change Management]]).

#### Common variants (typology)
| Method | Measures (unit) | Strength | Limitation |
|---|---|---|---|
| Surface-field method (teslameter) | Surface flux density B (mT) | Fast, per-position, portable | Strongly affected by stand-off and angle; relative comparison only |
| Flux method (fluxmeter + search coil) | Flux per pole Φ (Wb) | Quantitative, repeatable, localizes positions | Search coil must be built and calibrated; mounting is slow |
| Moment method (Helmholtz coil) | Magnetic moment m (A·m²) | Suited to material and incoming sorting | Large equipment; not for per-position rotor checks |
| Machine back-EMF method | Phase EMF E (V) | System-level; shows waveform and balance | Gives only overall bias, cannot localize a position |
| Load method (torque/current) | Torque (N·m), current (A) | Close to real operating conditions | Indirect; affected by controller and temperature |

Two more variant pairs: full inspection vs sampling (per line takt and customer agreement); immediate post-magnetizing check vs post-aging re-check (the latter belongs to the reliability plan and to the degradation assessment in [[magnet-temperature-risk|Magnet Temperature Risk]]).

#### Failure phenomena and criteria
- Under-magnetizing (a position not fully charged): machine EMF low with three-phase imbalance, torque ripple at low speed, higher current at the same load; mechanism is insufficient pulse energy, fixture-to-position misalignment, or mixed magnet grades; evidence is that position's flux below the lower limit and its surface field clearly below neighbours; reproduce by re-testing that position against its neighbours; correction is re-magnetizing where allowed, or re-checking fixture and parameters — never masking it by changing winding turns.
- Over-magnetizing: cogging torque and no-load iron loss increase, temperature rise and noise worsen; mechanism is excessive capacitor voltage or repeated re-charging of the same rotor; evidence is surface field/flux above the upper limit and high no-load current; correction is lowering parameters and, if needed, demagnetizing before re-charging.
- Uneven magnetizing (adjacent poles asymmetric): vibration, noise and torque ripple, distorted EMF waveform; criterion is adjacent-position difference and waveform harmonics exceeding limits together; correction is fixture alignment and magnet grade sorting.
- Mechanical damage: chipping, plating damage, magnet shift in the slot; criteria are visual and dimensional out-of-tolerance; correction is repair or scrap — debris entering the air gap will secondarily damage windings and bearings.

#### How to use the standard clauses
Three standards each cover one segment and cannot substitute for one another: GB/T 3217-2013 covers "how to measure material magnetic properties"; GB/T 13560-2017 Sintered neodymium iron boron permanent magnets covers "grades and magnetic property ranges" (for example N42's Br of about 1.29–1.33 T, a typical value in manufacturer grade tables and varying by manufacturer); GB/T 22669-2008 covers "how to measure machine no-load back-EMF". No public standard directly specifies the pass criterion for per-position sampling after magnetizing — that segment relies on company process specifications and customer agreements (no public clause found, stated as such). Using a material standard to judge machine EMF, or a machine test method to judge a material grade, is using the wrong clause.

Boundary: this card covers only how to prove that every magnet position is fully magnetized after charging — what to measure, how, criteria and disposition; magnetizing parameters (capacitance, voltage, coil) belong to [[magnetizing-process|Magnetizing Process]], incoming sorting to [[magnet-measurement-sorting|Magnet Measurement and Sorting]], demagnetization assessment to [[magnet-temperature-risk|Magnet Temperature Risk]], and the method detail of machine EMF to [[back-emf-test|Back-EMF Test]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Per-position flux readout bar chart (curve-type view, schematic): the horizontal axis is nine magnet positions and the vertical axis is flux per pole Φ; two horizontal dashed lines bound the tolerance band, most bars sit inside it, and two orange bars fall below the lower limit, i.e. those positions are under-magnetized">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="200" y="26" text-anchor="middle" fill="var(--text)">Per-position flux (schematic)</text>
    <line x1="56" y1="44" x2="56" y2="182" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="56" y1="182" x2="368" y2="182" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="60" y="46" font-size="12" fill="var(--text-3)">Flux Φ (Wb)</text>
    <text x="360" y="200" text-anchor="end" font-size="12" fill="var(--text-3)">Position</text>
    <line x1="64" y1="86" x2="356" y2="86" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <line x1="64" y1="104" x2="356" y2="104" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <text x="350" y="70" text-anchor="middle" font-size="12" fill="var(--text-2)">Tolerance band</text>
    <line x1="344" y1="74" x2="326" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <g fill="var(--brand)">
      <rect x="72" y="96" width="22" height="86"/>
      <rect x="104" y="90" width="22" height="92"/>
      <rect x="136" y="99" width="22" height="83"/>
      <rect x="200" y="93" width="22" height="89"/>
      <rect x="264" y="97" width="22" height="85"/>
      <rect x="296" y="89" width="22" height="93"/>
      <rect x="328" y="95" width="22" height="87"/>
    </g>
    <g fill="var(--orange)">
      <rect x="168" y="154" width="22" height="28"/>
      <rect x="232" y="158" width="22" height="24"/>
    </g>
    <text x="64" y="207" font-size="12" fill="var(--text-3)">Orange = under-magnetized</text>
  </g>
</svg>
```

### 一句话
Per-position flux, machine EMF, appearance: three gates; a flux bar under the band means under-magnetized.

### 使用场景
**什么时候用**
- Acceptance after magnetizing-parameter changes
- Magnet-position-level localization when machine EMF misses
- Setting line sampling rules and tolerance bands

**什么时候不用**
- Incoming magnet sorting — see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]
- Magnetizing process design — see [[magnetizing-process|Magnetizing Process]]
- Aging re-verification — scheduled separately by the reliability plan

### 主线位置
当前: 5
标题: Verify on the ground
说明: The magnetic circuit's line gate: spot + system + visual, three stations one gate

1. Per-position spot check —— the flux tolerance band
2. Machine system check —— EMF three verdicts
3. Appearance and position —— shock damage
4. Disposition path —— re-magnetize or back to the fixture

### 容易混淆
- vs **Incoming sorting**：sorting tests "initial material performance"; this gate tests "each position's final state on this rotor" — different time points and objects.
- vs **Demagnetization assessment**：this gate asks "was it fully magnetized"; demag assessment asks "did it fade in use" (after heat/shorts) — two directions, two time points (see [[magnet-temperature-risk|Magnet Temperature Risk]]).
- vs **The EMF test**：EMF is this gate's second station, not a substitute — per-position flux can localize "which magnet", EMF only gives "the overall bias".

### 选择题
Machine EMF reads low with good three-phase balance; per-position flux shows two clearly weak positions. The most sensible disposition?
- A. Scrap the whole rotor
- B. Re-magnetize those positions if the process allows, then re-verify flux and EMF before release
- C. Change the winding turns directly
- D. Re-magnetize the whole rotor at higher voltage
答案: B
解析: Local weakness prefers local re-magnetizing where allowed, with re-verification before release — disposition minimizes the defect scope. A is overweight, C masks the issue and disturbs the performance window, D risks over-magnetizing the healthy positions.

### 接下来学什么
- [[magnetizing-process]] —— the process upstream of this gate
- [[back-emf-test]] —— the system-check method in detail

### 来源
- GB/T 3217-2013 Magnetic test methods for permanent (hard) magnetic materials, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2013: the basis for flux/moment measurement.
- IEC 60404-5:1993 Magnetic materials — Part 5: Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties, International Electrotechnical Commission (IEC), 1993: the source standard that GB/T 3217-2013 modified and adopted, defining the closed/open-circuit measurement system.
- GB/T 13560-2017 Sintered neodymium iron boron permanent magnets, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2017: grades and magnetic property ranges (N42's Br of about 1.29–1.33 T is a typical value in manufacturer grade tables).
- GB/T 22669-2008 Test procedures for three-phase permanent magnet synchronous machines, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2008: Cl. 6 no-load test (the method basis for no-load back-EMF determination).
