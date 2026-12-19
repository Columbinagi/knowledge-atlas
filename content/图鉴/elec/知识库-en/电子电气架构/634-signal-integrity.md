## 634. Signal Integrity

- id: `signal-integrity`
- 主题: `t6`

### 你可能会说

> Hundreds of Mbps to Gbps of data on the harness — why does the "eye diagram close" sometimes?

### 是什么
Signal integrity (SI — the ability of high-speed digital signals to keep correct levels and timing along the transmission path: impedance matching, crosstalk control, loss management) is the physical-layer quality science of SerDes/Ethernet links. It exists because GHz signals' wavelengths rival the wiring's "electrical length" — reflections, crosstalk and loss corrupt data directly; "how fast the link runs" is capped by the physical layer, and no protocol rescues bad routing. Swapping chips or adding retries cannot rescue a trace whose impedance is out of control — SI is the earliest line item in the link budget and the most easily underestimated.

### 别名
Signal integrity、SI、High-speed routing design、Eye-diagram engineering、High-speed interconnect design

### 正文分点
#### Principle
Three enemies: reflections (signals bouncing at impedance discontinuities — connectors, vias and width changes are all discontinuities; matched impedance is the first discipline), crosstalk (electromagnetic coupling between adjacent lines — spacing and reference planes), losses (dielectric and conductor attenuation at high frequency — bounding length and rate). The engineering language is the "eye diagram" (countless bit waveforms overlaid into an "eye" — open equals readable, closed equals errors; the diagnosis in [[lvds-serdes]]).

Whether to treat a net as SI first depends on electrical length: signals travel roughly 10-plus cm per nanosecond on a PCB and about 20 cm per ns in a harness (calculated values); once the trace length is comparable to the wavelength of the highest effective frequency (a rule of thumb is one-tenth to one-sixth of the wavelength), reflections and delay stop being rounding errors. A 1 Gbps NRZ stream concentrates its energy from hundreds of MHz to 1 GHz; at a few Gbps the same trace has turned from "a wire" into "a transmission line with a characteristic impedance". Reflections and loss eat the vertical opening first, crosstalk adds noise, and jitter eats the horizontal opening — all three converge on how much eye height and eye width is left.

#### Transmission lines, characteristic impedance and reflections
A transmission line is fundamentally distributed: its inductance and capacitance per unit length set both the propagation speed and the characteristic impedance (Z₀ is roughly the square root of L/C). Change the trace width, dielectric thickness or permittivity and the impedance changes with it; the industry's common targets are 50Ω single-ended and 100Ω differential (typical magnitudes — automotive Ethernet and most automotive SerDes run 100Ω differential, while certain link families specify other values; follow the spec).

The reflection coefficient follows the ratio of load to line impedance: equal means zero reflection, and the further apart they are the more bounces back — a 100Ω differential line entering a 110Ω section reflects about 5% of the voltage, entering an 80Ω section about 11% (calculated values), and out-and-back echoes pile up into ringing. The discontinuity checklist: connector transitions, via stubs, width changes, reference-plane switches, harness branches, AC-coupling capacitor pads, ESD junction capacitance, test points. A single step is not scary; a chain of steps is. A few millimeters of via stub can already resonate near 5 GHz (a quarter wavelength in FR-4 is about 7 mm, calculated value); TDR converts echo time into distance — 1 ns is roughly 7.5 cm one-way (calculated value) — so wherever the curve jumps, that is where the discontinuity is.

#### Crosstalk and reference planes
Crosstalk is electromagnetic "chat" between adjacent lines: capacitive and inductive coupling arrive together, and a fast edge on the aggressor induces a narrow pulse on the victim; the longer the parallel run, the tighter the spacing, the steeper the edge, the larger the crosstalk. Control it with spacing (rule of thumb: separation of about three times the trace width starts to flatten noticeably), parallel length and the reference plane; the reference plane is SI's foundation — a trace crossing a plane split forces the return current to detour, the loop grows, and crosstalk, radiation and reflections all degrade together (see [[pcb-layout-emc]]). Differential pairs also need equal length, equal spacing and the same layer within the pair, or differential mode turns into common mode.

#### Loss, dispersion and the link budget
Loss comes in two parts: conductor loss from the skin effect rises with the square root of frequency (copper's skin depth at 1 GHz is on the order of 2 µm, calculated value); dielectric loss is set by the laminate's loss tangent and rises linearly with frequency (FR-4 is on the order of 0.02, while low-loss laminates can be an order of magnitude lower — typical magnitudes, follow the laminate datasheet). A digital link does its accounting at the Nyquist frequency: NRZ energy concentrates near half the data rate, and eye height is decided mostly by loss at that frequency. Double the rate and the loss climbs with it — that is the physical reason for "long links run slower; go faster and change the cable or the board".

The link budget balances both sides: transmit swing and equalization gain on one side; channel loss, crosstalk, reflection ringing, jitter and noise on the other; whatever remains is the eye height and width margin. Equalization can recover loss but not reflections or crosstalk, and it amplifies noise along with the signal — when a link "only just works with equalization maxed out", the problem is usually impedance and coupling.

#### Jitter, eye diagram and BER
Jitter is the time deviation of an edge from its ideal position, split into random jitter (RJ — thermal and phase noise, unbounded) and deterministic jitter (DJ — periodic and data-dependent, bounded); total jitter at a target BER is taken as "DJ + n×RJ", and the 10⁻¹² magnitude corresponds to roughly seven standard deviations (calculated value, subject to the link-family spec). Eye height is the vertical opening, eye width the horizontal opening, and the eye mask comes from the link-family spec and receiver tolerance — touching the mask means insufficient margin. BER translates the eye into probability: at 1 Gbps, waiting for 10¹² bits takes over a thousand seconds (calculated value), so the bathtub curve is extrapolated instead — "ten minutes on the bench with no errors" does not prove a link is good.

#### Key parameters and typical magnitudes
Common targets (all typical magnitudes, ultimately subject to the link-family spec, laminate datasheet and vehicle technical specification): 50Ω single-ended and 100Ω differential; impedance-control tolerances at board houses commonly around ±10%; intra-pair skew held to the picosecond order; insertion loss estimated at a few tenths of a dB to 1 dB per inch on boards and per meter in harnesses; BER targets in the 10⁻¹⁰ to 10⁻¹² range. Rate, length and loss form a triangle: the higher the rate, the shorter the allowed length, and any "extension cable, adapter board or branch" must be re-budgeted.

#### What it does
The design discipline of high-speed links (100Ω-class differential impedance targets, matched-length routing, continuous reference planes), the link budget's accounting (the length-rate-loss triangle), and failure localization (eye tests plus TDR impedance scans locating discontinuities).

At review time three more things: component selection review (connectors, harnesses, laminates, equalization capability), the test plan (channel compliance, eye and BER, temperature and voltage corners), and problem triage (translate the symptom into impedance, loss, crosstalk or jitter, then bisect in the order of [[lvds-serdes]]).

#### Design and process window
Board level: signal layers sit directly against a solid ground plane; impedance is controlled by the board house and verified on coupons; vias are back-drilled or stub-controlled, with return-path ground vias placed next to every layer change; connector fanout is short and symmetric; AC-coupling capacitors sit near the receiver; ESD devices are chosen for low capacitance; traces never cross a split, differential pairs stay equal-length and equal-spaced, and test points are deleted wherever possible. Harness level: the connector's impedance-matched section must match the harness's impedance system (twisted-pair and coax are two systems and cannot be budgeted as one); shields are terminated 360°, and a "pigtail" left hanging before ground is a sin; crimp quality decides contact-resistance stability (see [[wiring-harness]], [[connector-technology]]). Process tolerances let trace width, contact resistance and laminate permittivity drift, so volume production is defended by impedance control, incoming consistency and sampling.

#### Key metrics or failure modes
Four anchors: impedance continuity (100Ω differential throughout — TDR flatness), insertion loss (high-frequency attenuation — length and laminate decide), crosstalk suppression (spacing and shielding), jitter margin (eye opening — the sum of timing noise). Typical failure scene: connector-transition impedance mismatch — "the link will not negotiate up, BER drifts"; TDR locates the discontinuity, then replace the connector or optimize the via.

Failures have fingerprints: reflection types show edge ringing and a fixed-position TDR jump — change the connector or rework the via and it heals; loss types shrink eye height and width together, fail first on long links and at high temperature, and recover when the rate drops; crosstalk types show BER varying with activity on neighboring channels; jitter types show a narrow eye and periodic peaks in the jitter spectrum. The criterion is not "any errors yet?" but "is the margin enough?": eye, BER and S-parameters all need a drift budget against the spec, and only what still stands after temperature and aging is qualified.

#### Diagnosis and testing
The order is "state first, bisect second, instruments last": read link training and error counters, then swap cables, connectors and modules for a physical-layer bisection, and only then bring out the instruments. TDR shows impedance and position, a VNA shows S-parameters (insertion loss, return loss, crosstalk), and an oscilloscope shows the eye and the jitter breakdown. Say what reference plane and fixture a measurement used, or the numbers cannot be compared.

#### When not to use it
Low-speed signals (CAN, kHz-class) have no SI concerns — wavelength vastly exceeds wire length and reflections are negligible; SI is a GHz-world subject, not a bogeyman for slow designs.

Nor is SI a cure-all: protocol and software issues live above the physical layer; EMC emissions and immunity belong to the EMC topic; power integrity (PI) governs the power delivery network's impedance and noise — a different object and a different budget. Low-speed, short-reach, cost-sensitive designs do not need the full high-speed discipline; once the rate reaches GHz and the link crosses a harness, the SI investment stops being optional.

#### Boundary and adjacent content
Boundary: this card covers only the fidelity of digital signals along the transmission path — the general rules of transmission lines, reflections, crosstalk, loss, jitter, the eye diagram and the link budget. SerDes link families, encoding and clock recovery belong to [[lvds-serdes]]; automotive Ethernet and the physical layer to [[automotive-ethernet]] and [[ethernet-phy]]; in-board return paths and layout discipline to [[pcb-layout-emc]]; EMC emissions and immunity to [[emi-emissions]] and [[immunity-ems]]; common-mode versus differential-mode discrimination to [[common-differential-mode]]; connectors, harnesses and chassis-ground return to [[connector-technology]], [[wiring-harness]] and [[grounding-design]]. Vehicle-level placement and model differences belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SI's three enemies: reflection (impedance discontinuities), crosstalk (adjacent coupling), loss (high-frequency attenuation); the eye diagram from open to closed mapping link quality, with TDR and eye tests as the diagnostic pair">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SI: the GHz world's three enemies</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">① reflection</text>
    <text font-size="12" x="79" y="82" text-anchor="middle">impedance jumps</text>
    <rect x="146" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="66" text-anchor="middle">② crosstalk</text>
    <text font-size="12" x="199" y="82" text-anchor="middle">adjacent coupling</text>
    <rect x="266" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">③ loss</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">HF attenuation</text>
  </g>
  <g>
    <ellipse cx="100" cy="140" rx="34" ry="22" fill="none" stroke="var(--brand)" stroke-width="2"/>
    <ellipse cx="200" cy="140" rx="26" ry="14" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
    <ellipse cx="290" cy="140" rx="16" ry="7" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="4 3"/>
  </g>
  <text x="100" y="176" font-size="12" fill="var(--text-2)" text-anchor="middle">eye open</text>
  <text x="200" y="176" font-size="12" fill="var(--text-2)" text-anchor="middle">margin falling</text>
  <text x="298" y="176" font-size="12" fill="var(--text-2)" text-anchor="middle">closed = errors</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="192" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="114" y="208" text-anchor="middle">diagnostics: eye test + TDR scan</text>
    <rect x="204" y="192" width="162" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="285" y="194" text-anchor="middle">low-speed signals have no SI woes</text>
  </g>
</svg>
```

### 一句话
Signal integrity manages the three enemies of "reflection, crosstalk, loss" — the link's rate ceiling is set by the physical layer, and the eye diagram with TDR is its diagnostic pair.

### 使用场景
**什么时候用**
- Routing and connector reviews for SerDes/Ethernet links
- Tracing "rate won't negotiate, BER drifts" link problems
- Accounting the link budget (length-rate-loss triangle)
- Component reviews for high-speed connectors, harnesses and PCB laminates
- Channel compliance plus eye and TDR test planning
- Margin re-checks under high temperature and vibration

**什么时候不用**
- Low-speed bus design — no SI woes
- Software/protocol issues — above the physical layer, look elsewhere
- Pure EMC emission or immunity fixes — the EMC topic
- Power-integrity problems — the object is power delivery, not signals

### 主线位置
当前: 4
标题: Vehicle architecture chain: function to vehicle
说明: Signal integrity is the communication-signals stage's physical-layer science

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **SI versus EMC**：SI governs "your own signal's quality" (on the board/in the link); EMC governs "emissions to and immunity from the outside" (system versus environment, see [[emi-emissions]]) — neighbors, often mutual causes.
- vs **Impedance matching versus resistor matching**：impedance is the "transmission line's characteristic parameter" (geometry and media); a resistor is a component — matching impedance, not soldering a resistor.
- vs **Closed eye versus software bug**：a closed eye is physical-layer (test the eye first), not software — "physics before logic".
- vs **SI versus PI (power integrity)**：SI governs signal fidelity along the transmission line; PI governs the power delivery network's impedance and noise — sharing reference planes and return paths, but different budgets and criteria.

### 选择题
A SerDes link "won't negotiate up, BER drifts"; the scope shows a clearly closed eye. The priority check?
- A. Upgrade the link-protocol software
- B. The physical layer — TDR-scan impedance for discontinuities (connectors/vias/routing) and treat reflections and loss
- C. Replace the camera
- D. Lower the resolution
答案: B
解析: A closed eye points straight at physical-layer quality — reflection, crosstalk or loss over spec; TDR locating the impedance jump is the standard move, and protocol software (A) cannot rescue bad routing.

### 接下来学什么
- [[lvds-serdes]] —— the links SI serves
- [[pcb-layout-emc]] —— the in-board layout discipline
- [[emi-emissions]] —— the neighboring EMC view
- [[connector-technology]] —— the number-one real-world source of impedance jumps and contact failures
- [[wiring-harness]] —— the carrier of high-speed links and its shield termination

### 来源
- High-speed signal integrity textbook (name reference)
- Vehicle high-speed link validation practice (name reference)