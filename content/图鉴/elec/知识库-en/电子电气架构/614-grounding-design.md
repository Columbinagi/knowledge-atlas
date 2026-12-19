## 614. Grounding Design

- id: `grounding-design`
- 主题: `t6`

### 你可能会说

> Isn't "grounding" just bolting to the body? What is there to design?

### 是什么
Grounding and return design (the path planning of vehicle circuits returning to body or dedicated return lines — equipotential principles, return paths and ground-point placement) is the vehicle electrics' "return discipline". It exists because current must form loops, and the return path's impedance and interference directly set supply quality and EMC behavior; "random grounding" manufactures potential differences, interference coupling and chaotic returns. It is the invisible road home behind the harness: when current cannot get back where it should, faults surface as "unexplainable" behavior.

### 别名
Grounding design、Earth system、Grounding system、Return-path planning、Return design、GND network

### 正文分点
#### Principle
Three disciplines: equipotential (separating high-current return points from small-signal references — preventing high-current drops from "polluting" small-signal references), traceable return paths (every loop's physical path trackable — unclear returns make interference coupling uncontrollable), single-point and multi-point combined (safety equipotential uses multi-point grounding, signal references use star single-point — guarding ground loops, see [[common-differential-mode]]). The body is both conductor and antenna — return design writes directly into EMC behavior (see [[emi-emissions]]).

One physical fact underlies all three: a return path is not an infinite conductor but a real path with resistance and inductance. Starter current can reach the 100–200 A order at the instant of cranking (illustrative; refer to the model's manual); with a main return of a few milliohms, the body sits a few tenths of a volt away from battery negative — every segment of high-current return lifts the ground, and a small-signal reference sharing that segment is measured wrong.

At high frequency, inductance adds: reactance rises with frequency and the return tends toward the path of least impedance. So a return is not fixed by thicker wire alone — it must also be short, wide and enclose a small area; high-frequency loads ground nearby at multiple points, sensitive signals merge at one point on their local reference.

#### The four return classes: how the grounding system layers
Vehicle grounding is not one net; it is layered by current magnitude and signal sensitivity. The main return runs battery negative → body → engine/motor housing, carrying starter and alternator return, typically 25–50 mm² order (illustrative); body loads such as lamps and wipers ground nearby, typically 0.5–2.5 mm² order (illustrative).

The signal return is the third class: sensors and actuators run a dedicated wire back to their controller, so sensor reference and controller reference share a point and common-mode drop stays out of the measurement, typically 0.35–0.5 mm² order (illustrative). The fourth class is HV equipotential bonding: the HV negative is floating, not tied to the body; only housings and shields are bonded to the body for equipotential, while working current takes a dedicated HV return and never the body — this is the line between "grounding" and "equipotential bonding" (see [[hv-safety-discharge]]).

The criterion is blunt: a return carrying large current must be short, thick and direct; one carrying small interfering-sensitive current must be dedicated, single-point and close to the signal. Tie both to one point and the small-signal reference is strung across the resistance of a high-current path — that is common-impedance coupling.

#### Key parameters and typical magnitudes
Commonly cited magnitudes (all illustrative or industry practice; limits follow the vehicle electrical specification and project documents): ground-point count — tens per car body, order of magnitude; contact resistance — a good point in the milliohm order, rising to tens or hundreds of milliohms when corroded or loose; 12 V loaded voltage drop — a single-point circuit commonly judged at the 0.1 V order, starter circuits relaxed to the 0.2–0.3 V order.

HV has its own set: equipotential bonding resistance commonly judged below the 0.1 Ω order (per project specification); bonding conductor cross-section sized from fault current and duration, typically a few to a dozen mm² order (illustrative). These numbers drive order-of-magnitude judgment: a 12 V drop clearly above the same circuit's normal value points to bad contact first; a few ohms between an HV housing and the body points to a failed bond.

#### Placing and selecting ground points
The first rule is proximity: the closer the point to the load, the shorter the return, the smaller the drop and loop area; but proximity is not "any weld spot" — body welds are affected by adhesive and coatings and do not guarantee electrical connection, so a ground point must be a purpose-designed electrical joint (weld stud, bolt or rivet nut).

Second is grading: high-current loads such as starter, fan and headlamps ground separately or in nearby groups, as close to the supply as possible; sensitive signals such as sensors, communication and audio take dedicated returns. Third is traceability: every point goes into drawings and lists with an ID, its circuit and its allowed drop — that is what maintenance and end-of-line tests rely on.

Materials must pass three gates: conduction (copper terminals, tin plating, serrated washers cutting paint and oxide), loosening (spring washers, threadlocker, torque control) and corrosion (conductive anti-seize paste, avoiding water traps and exhaust heat). Aluminum bodies are a special case: oxide insulates, structural adhesive does not conduct, and copper against aluminum corrodes galvanically — use bimetallic transition terminals and keep a reliable contact face (see [[corrosion-protection]], [[connector-technology]]).

#### Manufacturing and assembly process window
Ground reliability is half design, half process. In body-in-white, ground studs are welded before paint, with parameters guaranteeing penetration and position; in paint, ground points must be masked — e-coat is an insulator, and a masking failure seals the point off. In assembly, poorly masked points are ground to bare metal before tightening, with torque per specification plus anti-loosening.

Three common traps: paint over the ground point (a repaint after repair raises contact resistance at once), a missing washer or anti-seize paste, and torque too low or too high. The backstop is end-of-line sampled drop measurement, plus salt spray, temperature cycling, vibration and repeated re-torque validation (test methods belong to [[reliability-testing]]).

#### What it does
The base of supply quality (ground impedance bounds the drop floor), EMC's first line (return paths set emissions and immunity), and the safety foundation (equipotential grounding is the fault current's safe channel).

Three layers. Supply: ground impedance sits in series with harness resistance and sets the load's voltage floor — dim lamps, weak cranking, ECU resets; many "not enough power" cases start in the return. Interference: common-impedance coupling feeds high-current drops into small-signal references, showing as "one load moves, another signal twitches"; ground loops act as an antenna and couple ambient interference in. Safety: low-voltage fault current must return to battery negative through the body — the lower the return impedance, the faster and more reliable the protection; HV systems use bonding to hold housings at body potential.

#### How to use it for diagnosis and validation
Diagnosis order: first ask whether it is common ground — several devices in one area failing together points to their shared ground point; then whether it is the return — a single device failing points to its own return and ground point; only then suspect the device. Measure with a loaded drop test: with the load energized, a multimeter across the ground point and battery negative, or across the ground point itself; 0 V measured with no current is an illusion.

Contact resistance is measured more precisely by the four-wire method (milliohmmeter), but the loaded drop is more practical in the field. Fix in order of cost: clean and re-torque → replace terminal or washer, add conductive paste → add or move a ground point, give the small signal a dedicated return. Re-measure the loaded drop afterwards — "the lamp lights" is not a pass.

#### Key metrics or failure modes
Four anchors: ground-point impedance (contact and corrosion — body ground points' rust is the failure regular), return-path separation (high current versus small signal), ground loops (potential-difference loops between multi-point grounds — a coupling source), safety equipotential (low-resistance fault-current return).

The failure chain usually grows like this: contact face oxidizes or loosens → contact resistance rises → loaded drop grows → load voltage falls short or the reference drifts → devices misbehave, reset, communication errors → in severe cases the contact heats, arcs and burns. Typical failure scene: a corroded body ground point — "all devices on that loop supply abnormally, intermittently"; when "multiple devices in one area misbehave", check their shared ground first. Another class is the fault you repaired in: paint over the ground point or a bolt not re-torqued after a repair shows up weeks later.

The criterion watches whether contact resistance and loaded drop stay within limit after life and tests: a good new part does not mean a good aged part — the change after salt spray, temperature cycling and vibration is the real criterion (limits per project specification). Design should put ground points into FMEA: contact failure is hard to detect, so prevention and end-of-line testing carry the load (see [[fmea-fta]]).

#### When not to use it
Return design is not "the more complex the better" — the discipline is "clear paths, equipotential, no loops"; over-segmenting grounds manufactures loops. Grounding complexity follows interference risk grading.

It also cannot decide several neighbors: on-board GND belongs to PCB layout ([[pcb-layout-emc]]), shield bonding to shielding design ([[shielding-design]]), protection settings to power distribution ([[power-distribution]]), HV work and discharge to HV safety ([[hv-safety-discharge]]). Grounding design answers only "which way the return current goes, and is that path low-resistance enough".

#### Boundary and adjacent content
This card covers the vehicle-scale return system: return classes, ground-point placement, process and diagnosis. Neighboring divisions: power distribution and protection in [[power-distribution]], power budget and quiescent current in [[power-budget]], harness routing in [[wiring-harness]]; EMC emissions, common/differential mode and shielding in [[emi-emissions]], [[common-differential-mode]], [[shielding-design]]; corrosion in [[corrosion-protection]], reliability in [[reliability-testing]]; HV safety in [[hv-safety-discharge]], antenna ground in [[vehicle-antenna]], CAN tolerance to ground offset in [[can-bus]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Grounding's three disciplines: equipotential (high current separated from small-signal reference), traceable returns, single/multi-point combination against ground loops; corroded body ground points are the failure regular">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Grounding: design the current's road home</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="50" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="83" y="68" text-anchor="middle">① equipotential</text>
    <text font-size="12" x="83" y="84" text-anchor="middle">separate current/ref</text>
    <rect x="147" y="50" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="68" text-anchor="middle">② traceable loops</text>
    <text font-size="12" x="200" y="98" text-anchor="middle">paths not tangled</text>
    <rect x="264" y="50" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="317" y="68" text-anchor="middle">③ no ground loops</text>
    <text font-size="12" x="317" y="84" text-anchor="middle">single ref + multi safety</text>
  </g>
  <path d="M 60 130 q 140 30 280 -10" fill="none" stroke="var(--gray-4)" stroke-width="3" opacity="0.4"/>
  <text x="83.2" y="178" font-size="12" fill="var(--text-2)">body = common return conductor (also an antenna)</text>
  <circle cx="330" cy="124" r="7" fill="var(--orange)" opacity="0.6"/>
  <text x="261.4" y="146" font-size="12" fill="var(--text-2)">corroded ground point</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="192" width="170" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="195.4" y="208" text-anchor="middle">rule: many devices wrong in one area → check the shared ground</text>
    <rect x="214" y="192" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="194" text-anchor="middle">EMC's first line</text>
  </g>
</svg>
```

### 一句话
Grounding design governs "the current's road home" — equipotential separation, traceable loops, no ground loops; when many devices fail in one area, check the shared ground first.

### 使用场景
**什么时候用**
- Vehicle ground-point placement and return planning
- Tracing "multiple devices abnormal in one area" and "occasional interference"
- Early EMC design input (return paths)
- Supply voltage-drop budget and main return cross-section sizing
- Grounding concept review for aluminum or composite bodies where "the body is no longer a reliable conductor"

**什么时候不用**
- On-board GND design — a PCB topic (see [[pcb-layout-emc]])
- Treating "more grounds" as insurance — loop risk first
- Protection settings and fuse selection — go to [[power-distribution]]
- Shield and shielding design — go to [[shielding-design]]

### 主线位置
当前: 3
标题: Vehicle architecture chain: function to vehicle
说明: Grounding is hardware landing's return discipline

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Ground versus negative terminal**：the negative terminal is a supply notion (potential reference); grounding is a structural notion (body connection points) — "connected to negative" is not "well grounded".
- vs **Vehicle grounding versus PCB ground**：the vehicle is a "conductor network" (body plus harness); the PCB is a "ground plane" (designable) — scale and controllability both differ.
- vs **Ground loops versus coupling**：loops are "surplus currents driven by inter-point potential differences"; coupling is "interference transferred via paths" — loops are one coupling mechanism.
- vs **Equipotential bonding versus working return**：bonding keeps "housing and body at the same potential" (a safety purpose, carrying only fault current); a working return is "letting load current get back to the supply" (a functional purpose, carrying rated current) — HV systems do exactly that: housings bonded, working current on a dedicated return.

### 选择题
Three different devices in one area show "intermittent anomalies at the same times", each with independent supply. The soundest first check?
- A. Replace all three devices
- B. Check their shared body ground point — corrosion or loosening drifts the common-ground impedance
- C. Upgrade vehicle software
- D. Replace the battery
答案: B
解析: The common factor of "multiple devices, one area, intermittent, independent supplies" is only the ground — common-ground impedance drift is the prime suspect; the rule "many devices wrong in one area → check the shared ground".

### 接下来学什么
- [[common-differential-mode]] —— return paths and interference mechanics
- [[emi-emissions]] —— grounding's effect on emissions
- [[wiring-harness]] —— the ground wire's carrier
- [[power-distribution]] —— grounding is the return half of power distribution
- [[corrosion-protection]] —— why a ground point rusts first

### 来源
- Vehicle grounding design specification (name reference)
- EMC-grounding co-design guide (name reference)
