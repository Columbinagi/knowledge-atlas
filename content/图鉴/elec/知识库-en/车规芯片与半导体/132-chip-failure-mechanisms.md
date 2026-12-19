## 132. Chip Failure Mechanisms

- id: `chip-failure-mechanisms`
- 主题: `t1`

### 你可能会说

> Does a chip wear out even sitting still? What exactly is "aging"?

### 是什么
Chip failure mechanisms are the physical degradation processes that devices undergo under electrical, thermal and mechanical stress: electromigration, hot-carrier injection, TDDB (time-dependent dielectric breakdown — the gate oxide slowly degrading under field until it punctures), NBTI (negative-bias temperature instability), and latch-up (a parasitic thyristor triggered into self-destructive conduction). The question they answer is this: "chip lifetime" is not mysticism — every mechanism has a defined stress, path and diagnostic signature, and reliability design is defense built mechanism by mechanism. First, separate two terms: failure mode says "how it breaks" — open, short, parameter drift; failure mechanism says "why it breaks" — atomic migration, interface-state generation, dielectric breakdown. This card covers mechanisms; mode criteria and field flow belong to the neighbouring cards.

### 别名
Failure physics、Aging mechanisms、Degradation processes、Reliability physics、Failure mechanisms、Device degradation physics

### 正文分点
#### Principle
Four main mechanisms, each owning a location: (1) electromigration — under high current, metal atoms are blown along by the electron wind, wires thin into voids and open, mostly on high-current paths; (2) hot carriers and NBTI — carriers inject into the oxide under heat and field, shifting threshold voltages, mostly on transistors under sustained load; (3) TDDB — the gate oxide accumulates defects under long-term field until it breaks down; (4) latch-up — a parasitic path between supply and ground is triggered by a transient, forming a low-resistance short, mostly at IO pins under disturbance. Temperature is the common amplifier: most mechanisms accelerate exponentially with heat.
Together they form one degradation chain: stress (electrical, thermal, moisture, mechanical) → defect generation and transport (vacancies, interstitials, interface states, trapped charge, corrosion products) → slow parameter drift (threshold voltage, leakage, interconnect and contact resistance) → crossing the criterion, or a sudden open/short at end of life. Most mechanisms do not break at once: parameters drift first and the hard failure comes last, which is why reliability qualification treats parameter drift as the primary failure signature. On one die several mechanisms compete in parallel; life is set by whichever reaches its criterion first — competitive failure.

#### What it does
Mechanism knowledge drives three practices: design (derate current density and voltage, add protection structures — see [[derating-design]]), qualification (each AEC-Q test locks down one mechanism class — see [[aec-q100]]), and diagnosis (the "symptom → mechanism → stress source" inference chain). A failure-analysis lab's core work is turning "it broke" into "which layer, which mechanism, why" via cross-sectioning, staining and microscopy.
On the design side the mechanisms become rules: current-density limits and via redundancy for wiring, an IR-drop budget for the power grid, IO clamping and well/substrate contact density (against latch-up), gate-oxide area and gate-voltage derating (against TDDB), and an aging corner in timing analysis (ten-year NBTI/HCI drift folded into delay budgets, see [[chip-design-flow]]).
Reading reports and field diagnosis are two ends of the same table: temperature cycling forces solder-joint and bond fatigue, high-temperature life forces electromigration, TDDB and NBTI, damp heat forces corrosion and delamination; in the field you first narrow the location from symptom and stress history, then confirm the mechanism with hot-spot localisation, decapsulation, cross-section, microscopy and EDX (see [[field-failure-analysis]]).

#### Key metrics or failure modes
Three diagnostic criteria: the symptom-mechanism mapping (opens lean electromigration or bond-wire breaks; parameter drift leans hot carriers or NBTI; instant damage leans latch-up or ESD), temperature correlation (the same fault worsening in heat → aging mechanism; temperature-independent → structural defect), and stress history (failure right after a high-current event → electromigration suspect). Typical failure scene: a lamp controller opens intermittently on the high-power setting, more often when hot; cross-section shows voided metal lines — electromigration confirmed, root cause being current density beyond the design margin.
The criteria also reduce to two dimensions: drift or sudden, recoverable or permanent — latch-up may temporarily recover after a power cycle and NBTI partly rebounds when bias is removed; TDDB breakdown, electromigration voids and solder cracks are permanent. Layer on the location: interconnect-type faults mostly show rising resistance before an open, gate-oxide-type rising leakage before breakdown, package-type rising contact resistance, delamination or solder cracking.
The quantitative criterion is not "only when it is broken": a parameter that leaves the datasheet spec counts as a failure — typically threshold shift of tens of mV, leakage rising by a factor, interconnect resistance up by a few percent (typical order of magnitude; the spec and customer requirements govern).

#### When not to use it
"Sudden failure" is usually not aging but an external event (ESD, overvoltage, latch-up) or a manufacturing defect — attributing everything to aging lets the real culprit escape. Aging mechanisms explain "wore out over time", not "died at first power-up".
Nor should you use them to foretell a single device: the models give distributions and percentiles, not "it will fail in year N". And never mix acceleration data from different mechanisms into one lifetime — under competitive failure that amounts to assuming a single mechanism, and extrapolation can be off by orders of magnitude.

#### Acceleration models and lifetime projection
Weeks of testing standing in for a decade of service works by pushing one mechanism harder, letting it run to completion, then folding back with a physical model. Temperature uses the Arrhenius model: acceleration factor AF = exp[Ea/k × (1/T_use − 1/T_stress)], with k the Boltzmann constant (8.617×10⁻⁵ eV/K); for Ea = 0.7 eV, 125 ℃ vs 55 ℃ use is about 4.4× and 150 ℃ vs 85 ℃ about 3.5× (calculated values, indicative). Other stresses have paired models: temperature cycling uses the Coffin-Manson power law AF = (ΔT_stress/ΔT_use)^m, with m about 2–3 for solder (typical order of magnitude); damp heat uses Peck-type models; electromigration uses the Black equation; TDDB uses field acceleration (E-model or 1/E-model). The model must match the mechanism — with the wrong one, extrapolated life can be off by an order of magnitude.
Projection has three disciplines: (1) same mechanism — no mechanism switch inside the extrapolated range (hot carriers dominate more at low temperature, NBTI and TDDB at high temperature; mixing them is wrong); (2) a real mission profile — temperature distribution, duty cycle and voltage ripple set the factors (see [[mission-profile]]); (3) enough statistics — zero-failure samples give only an upper confidence bound, not a point value (the 90% confidence upper bound for zero failures is about 2.3/n, indicative). These three are the checklist for reading reports and the premise for designing accelerated tests (see [[reliability-testing]]).

#### Mechanism by mechanism: location, stress and criteria
Electromigration: the electron wind transports metal atoms along the current direction, piling a hillock at the anode and leaving voids at the cathode; when a void cuts the cross-section, the line opens. Life follows the Black equation MTTF∝J⁻ⁿexp(Ea/kT) (exponent n about 1–2); activation energy is about 0.5–0.7 eV for aluminium and higher for copper (typical order of magnitude). Engineering first lowers current density — aluminium wiring is commonly limited to the 10⁵ A/cm² order, copper can be about an order higher (typical order of magnitude). Short interconnects also show the Blech length effect: below a threshold j·L, back-stress cancels the electron wind and no migration occurs.
Hot carriers and NBTI: hot carriers inject into the gate oxide in the high-field drain region, creating interface states and showing up as threshold drift and transconductance loss; NBTI/PBTI is interface-state generation and charge trapping under gate bias and temperature, raising the PMOS threshold magnitude and lowering drive current. NBTI is characterised by recovery — part of the drift rebounds after stress removal, so measurements must follow the specified delay and recovery protocol; in design the ten-year drift goes into the timing aging corner (tens of mV order, per process and spec).
TDDB: the gate oxide generates traps under long-term field until they form a percolation path and it breaks down. Statistics use the Weibull distribution; the larger the area the earlier the failure — a single-die ppm target therefore demands a very low failure rate per unit area; voltage acceleration is steep, so gate-voltage margin is the first lever. Soft breakdown shows first as rising leakage, hard breakdown as a short; extrinsic defects such as pinholes and particles are screened out, and intrinsic breakdown is the lifetime issue.
Latch-up: in CMOS the n-well/p-substrate and adjacent n⁺/p⁺ regions form a parasitic thyristor (pnpn); an IO transient (overvoltage, negative voltage, wrong power-up order) injects substrate current that triggers it, forming a low-resistance supply-to-ground path; current can reach hundreds of mA (typical order of magnitude), causing anything from a reset to a burnout. Countermeasures are two-layer: in layout, guard rings, dense well and substrate contacts, epitaxial substrate; in the system, IO clamping and power-up sequencing.
Packaging and moisture: the bond interface grows intermetallic compounds and then weakens through Kirkendall voids (rising contact resistance, bond pull-off); solder joints crack from the corner under temperature cycling (CTE-mismatch fatigue); mould compound absorbs moisture and delaminates under reflow thermal shock, in the worst case "popcorn" cracking; moisture plus bias and ionic contamination also cause aluminium corrosion and electrochemical migration. The stress here is mechanical and moisture rather than field, forced out by temperature cycling, damp heat and high-temperature storage (see [[ic-packaging]], [[advanced-packaging]]).

#### Boundary: what this card covers
This card covers only the physical process, stress and criteria of device-level mechanisms. Qualification items and grades belong to [[aec-q100]], derating and margin rules to [[derating-design]], chip-level ESD protection circuits to [[esd-protection-chip]], package structure and processes to [[ic-packaging]] and [[advanced-packaging]], materials and processes to [[semiconductor-materials]] and [[chip-process-nodes]], system-level statistics to [[reliability-overview]], field analysis flow to [[field-failure-analysis]], and soft errors and on-chip safety mechanisms to [[chip-level-safety]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four chip failure mechanisms mapped to locations: open metal lines from electromigration, threshold drift from hot carriers and NBTI, gate-oxide breakdown from TDDB, instant IO damage from latch-up, with temperature as the common amplifier">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Failure mechanisms: location mapping</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="24" y="40" width="164" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="106" y="56" text-anchor="middle">metal lines thin and open</text>
    <text font-size="12" x="106" y="72" text-anchor="middle">→ electromigration</text>
    <rect x="212" y="40" width="164" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="56" text-anchor="middle">threshold voltage drifts</text>
    <text font-size="12" x="294" y="72" text-anchor="middle">→ hot carriers / NBTI</text>
    <rect x="24" y="96" width="164" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="106" y="112" text-anchor="middle">gate oxide breaks down</text>
    <text font-size="12" x="106" y="128" text-anchor="middle">→ TDDB</text>
    <rect x="212" y="96" width="164" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="112" text-anchor="middle">IO dies instantly, conducting</text>
    <text font-size="12" x="294" y="128" text-anchor="middle">→ latch-up</text>
  </g>
  <rect x="60" y="152" width="280" height="30" rx="6" fill="var(--brand)" opacity="0.2" stroke="var(--brand)"/>
  <text x="200" y="171" font-size="12" fill="var(--text-2)" text-anchor="middle">temperature = common amplifier (exponential for most)</text>
  <text x="200" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">symptom → mechanism → stress source: the inference chain</text>
</svg>
```

### 一句话
"Chip aging" is four identifiable physical processes — electromigration, hot carriers/NBTI, TDDB, latch-up — with temperature amplifying them all; life is set by whichever mechanism reaches its criterion first in the competition.

### 使用场景
**什么时候用**
- Failure analysis: inferring mechanism and root cause from symptoms and temperature correlation
- Design reviews: checking derating and protection against the mechanism list
- Qualification reports: seeing which mechanism each test targets
- Lifetime projection: choosing the right model and checking sample size

**什么时候不用**
- Attributing "died at power-up" to aging — check external events and defects first
- Explaining everything with one mechanism — several mechanisms coexist in reality
- Predicting the failure year of a single device — models give distributions, not individual prophecies
- Applying consumer-grade acceleration data to an automotive profile — temperature and duty cycle differ, factors cannot be copied

### 主线位置
当前: 3
标题: Chips from requirement to vehicle
说明: Failure mechanisms are the theory under qualification — every test targets a mechanism

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **ESD/overvoltage damage**：those are instant external events; aging mechanisms are gradual degradation under sustained stress — "how long until it fails" and "what struck it" must be attributed separately.
- vs **Manufacturing defects**：early-life failures from design or process flaws (the bathtub curve's infancy, see [[reliability-overview]]) coexist with wear-out on the same part — screening and burn-in target the former.
- vs **Latch-up vs ESD**：both are transient-triggered sudden death, but latch-up is a triggered parasitic conduction (may temporarily recover after power cycle) while ESD is direct breakdown — the protection designs and diagnosis paths differ.
- vs **NBTI vs hot carriers**：both appear as threshold drift, but NBTI occurs on PMOS under gate bias plus temperature and partly recovers; hot carriers occur at the high-field drain end and are usually permanent — bias conditions and recovery behaviour separate them.

### 选择题
A lamp controller's failed unit shows voided, open metal lines in cross-section, with failure rates rising sharply on the high-power setting. The matching mechanism?
- A. TDDB gate-oxide breakdown
- B. Electromigration
- C. Latch-up
- D. Mechanical stress cracking
答案: B
解析: "Voided lines + current path + temperature correlation" is the electromigration triad — the electron wind moves metal atoms, heat accelerates. TDDB lives in the oxide not the lines, latch-up shows as instant shorting, and mechanical cracking explains neither the current-path nor the temperature link well.

### 接下来学什么
- [[aec-q100]] —— the mechanism list behind each qualification test
- [[derating-design]] —— suppressing these mechanisms directly with margin
- [[field-failure-analysis]] —— the full analysis flow for field-failed units
- [[reliability-testing]] —— how accelerated tests are designed and models chosen

### 来源
- Failure physics and reliability engineering textbook (name reference)
- Chip failure analysis case collection (name reference)
