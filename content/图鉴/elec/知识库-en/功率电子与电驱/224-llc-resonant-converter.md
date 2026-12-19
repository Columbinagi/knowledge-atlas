## 224. LLC Resonant Converter

- id: `llc-resonant-converter`
- 主题: `t2`

### 你可能会说

> Why do premium chargers all love this unpronounceable "LLC"?

### 是什么
The LLC resonant converter (an isolated DC-DC topology whose resonant tank of two inductors L, L and one capacitor C operates near resonance) is the mainstream choice for high-power isolated conversion. It exists because hard switching pays a "collision tax" every cycle — voltage and current overlapping during transitions — while LLC arranges each switching event at a voltage zero-crossing (zero-voltage switching, ZVS), collapsing switching loss and letting frequency and density rise. The two L's and one C in the name are exactly its resonant tank — series resonant inductor Lr, magnetizing inductor Lm and resonant capacitor Cr — and how those three divide the work decides why LLC can soft-switch and why its regulation must ride on frequency.

### 别名
LLC resonant circuit、LLC topology、Soft-switched converter、Resonant DC-DC

### 正文分点
#### Principle
The resonant tank (series resonant inductor, magnetizing inductor, resonant capacitor) makes current quasi-sinusoidal: switches turn on at current zero-crossings when the voltage across them has been naturally pulled to zero by their parasitic capacitance — "zero-voltage turn-on", loss approaching zero. Regulation works by deviating from resonance: above the resonant frequency steps down, below steps up — frequency is the control variable. Wide gain range and high efficiency make it the default for OBC downstream stages, server power and charger modules.

Start with the name: the two L's are the series resonant inductor Lr and the magnetizing inductor Lm; the one C is the resonant capacitor Cr. Lr and Cr sit in series between the switch bridge output and the transformer primary, turning the square wave into a sinusoidal current; Lm is the transformer's magnetizing inductance — it takes part in resonance and, during the commutation dead time, holds a nearly constant current that charges and discharges the switches' parasitic capacitance. That is the physical basis of zero-voltage turn-on.

Why the extra L? Leave only Lr and Cr and you have an ordinary series resonant converter: frequency shifts can change gain, but at light load the tank carries almost no current, the output grows insensitive to frequency and regulation collapses. Fold Lm into the resonance and the magnetizing branch keeps gain alive at light load, so wide input and wide output become possible. That is the key improvement over the series resonant converter, and where the second L comes from.

#### The resonant tank and its two resonant frequencies
The three elements form a two-port: the square wave enters from the switch bridge, the sinusoidal current crosses the transformer to the secondary. Lr and Cr define the series resonant frequency fr1 = 1/(2π√(Lr·Cr)), the anchor of the whole design; including Lm gives fr2 = 1/(2π√((Lr+Lm)·Cr)). With Lm added to the denominator, fr2 always sits below fr1, and fr2/fr1 = 1/√(1+k), where k = Lm/Lr is the magnetizing-to-series inductance ratio.

The two frequencies cut the operating area into three zones: above fr1 is step-down, gain below 1, secondary current discontinuous — the zone where efficiency and ZVS feel best and where the converter normally lives; between fr2 and fr1 is step-up, gain above 1, but light load can slip into the capacitive region and lose ZVS; pressing toward fr2 raises gain steeply, so it serves only as the peak-capability boundary. Day-to-day frequency control uses a narrow band on either side of fr1.

#### Where the gain comes from: frequency control and the first-order approximation
Engineers apply first harmonic approximation (FHA) to the tank: keep only the fundamental of the square-wave voltage and current, refer the secondary rectifier load to a primary AC resistance Rac, and out comes the gain-versus-frequency curve. A common form is M = 1/√{[1 + (1/k)(1 − 1/fn²)]² + [Q(fn − 1/fn)]²}, where M is the voltage gain referred to the primary, fn = fs/fr1 the normalized frequency, Q = Z0/Rac the quality factor and Z0 = √(Lr/Cr) the characteristic impedance. Check the dimensions: the square root of Lr/Cr comes out in ohms, the same unit as Rac; fn, k and M are dimensionless.

Three takeaways from the formula: at fn = 1, M is exactly 1 regardless of load, which is why fr1 is the anchor; fn > 1 gives M < 1 (step-down), fn < 1 can give M > 1 (step-up), but step-up drives the operating point toward the resonant peak and eats the ZVS margin; the lighter the load (the smaller Q), the flatter the high-frequency side of the curve — to pull the voltage down at light load you must push frequency far out.

Walk a set of illustrative parameters through it: Vin = 400 V, fr1 = 100 kHz, k = 6, full-load Q = 0.4, Rac = 200 Ω, giving Z0 = Q·Rac = 80 Ω, Lr = Z0/(2πfr1) ≈ 127 µH, Cr = 1/(2πfr1Z0) ≈ 19.9 nF, Lm = k·Lr ≈ 764 µH and fr2 ≈ 37.8 kHz (0.378 times fr1, matching 1/√(1+k)). Per the formula, M = 1 at fn = 1; M ≈ 0.87 at fn = 1.5; M ≈ 0.78 at fn = 2; M rises to 1.18 at fn = 0.65, with a peak of about 1.28 near fn = 0.5. The so-called gain range is simply the span of M the curve can cover.

Design then fixes four things in order: set the transformer turns ratio from the bus range and the battery voltage range so the usual operating point sits near fr1 (M ≈ 1); choose k and full-load Q and use the FHA formula to check the curve covers the range; back out Z0, Lr, Cr and Lm; finally check light-load ZVS, resonant-capacitor RMS current and the frequency limits. Leave more turns-ratio margin on the high-voltage end and the low-voltage end must move into the step-up zone, costing light-load ZVS and secondary stress; the upper frequency limit is usually capped at 2–3 times fr1 (typical practice); gain margin of 10%–15% (engineering convention, not a standard clause) is common. FHA keeps only the fundamental — dead time and parasitics live outside the approximation, so the calculated curve is not a measurement.

#### How ZVS happens: dead time, magnetizing current and parasitic capacitance
Zero-voltage turn-on is not computed by the control loop; it happens naturally during the dead time. When the bridge commutates, the midpoint voltage starts to swing while the resonant current has not yet reversed; that current discharges the parasitic capacitance of the switch about to turn on and charges the other. Given enough dead time and enough current, the midpoint reaches the opposite rail before turn-on, and the switch turns on with its drain-source voltage already near zero — both turn-on loss and dv/dt are sheared off.

Whether the swing completes is an energy question: during dead time the magnetizing current is nearly constant, and the energy it stores, ½·Lm·Im², must be enough to move the switch-node capacitance from one rail to the other (roughly Coss·Vin², plus transformer parasitic capacitance). Fall short and the midpoint stalls halfway, the rest being hard-switched at turn-on — most likely at light load, where only the magnetizing current is left to do the work.

Dead time and Lm thus pull against each other: too short and the transition is unfinished at turn-on, losing ZVS and raising ringing; too long and the magnetizing current makes an extra lap as circulating loss. Dead time is typically in the hundreds of nanoseconds (typical order of magnitude), set from the device Coss, bus voltage and measured Lm; a small k means large magnetizing current, robust light-load ZVS but high circulating loss, while a large k is efficient but loses ZVS easily at light load — the tension runs through every LLC tune.

#### What it does
On-vehicle post: the OBC's isolated DC-DC stage (converting the PFC bus into battery charging voltage, wide gain covering different battery platforms) and boost/buck conversion on HV platforms. Wide gain, high efficiency and small magnetics are its three cards — the core player of the fast-charge density race.

In products, the typical landing spots also include DC fast-charger power modules (single modules in the 20–40 kW range, typical order of magnitude), the isolated stage of server and telecom supplies, the on-board HV-to-LV auxiliary supply, and the isolated stage in PV and storage converters; power spans a few hundred watts to tens of kilowatts.

#### Key parameters and typical magnitudes
Numbers to watch in a design review: fr1 sits from tens of kHz to the 200–300 kHz range (typical order of magnitude) — silicon at the low end, SiC/GaN pushing higher; the inductance ratio k = Lm/Lr is typically 3–8, a small k buying peak gain and wide range at the cost of circulating loss; Q = Z0/Rac is typically 0.3–0.7 at full load; Lr runs from tens to hundreds of µH and Cr from the teens to tens of nF (typical order of magnitude, varying with power and fr1). The resonant capacitor must be chosen for RMS current and dV/dt — metallized film is common, and ordinary electrolytics cannot take the ripple; full-stage peak efficiency often reaches the 97%–98% range (typical design target).

#### Key metrics or failure modes
Four anchors: gain range (must cover the full battery voltage span), resonant frequency (size and loss), ZVS hold range (whether soft switching survives light load — losing it snaps loss back up), and magnetics design (transformer and resonant inductor dominate size and temperature rise). Typical failure scene: battery voltage near the top of the design gain range — the LLC hits its frequency limit and still cannot make the voltage, "charging power plateaus"; first check the battery voltage demand against the designed gain span.

Lay the clues out as symptom—mechanism—what to check first: power drooping at the top of the battery voltage range usually means insufficient gain with frequency already at its limit — check turns ratio, k and the battery's top voltage first; a sudden light-load efficiency drop, switch heating or worse EMI usually means ZVS was lost at light load — check the dead time and whether Lm was set for light load; an overheated resonant capacitor or drift in capacitance calls for its RMS current and temperature rise; primary current spikes or magnetics saturation at start-up or short circuit call for soft start and protection speed; rectifier reverse recovery and voltage spikes say the operating point fell into the fs < fr1 continuous region — move to SiC Schottky and check synchronous-rectification timing; light-load audible noise means the frequency entered the audio band or burst mode is cycling.

#### When not to use it
Small-power, cost-sensitive, low-requirement isolation uses flyback or forward converters; LLC's resonant design and custom magnetics carry a real engineering bar — over-designing simple applications with LLC wastes effort.

Two more cases to route around: bidirectional energy flow (V2G, bidirectional OBC) — the LLC secondary is a rectifier and inherently one-way, so CLLC or DAB is the tool; and output that must start from zero over an extremely wide range — LLC regulates by frequency, and deep step-down pushes far from resonance, losing ZVS and efficiency together.

#### Boundary: what this card covers
This card covers LLC's resonant principle, gain and ZVS, key parameters and typical failures only; the DC-DC topology landscape belongs to [[dc-dc-converter]], front-end power-factor correction to [[pfc-circuit]], the OBC's two-stage whole and charging flow to [[onboard-charger]], devices and drivers to [[sic-mosfet]] and [[gate-driver-ic]], magnetics and switch thermal design to [[power-thermal-design]], and EMI/filtering to [[emc-overview]]; bidirectional topologies such as CLLC and DAB are out of scope here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="LLC structure and soft switching: a switch bridge feeds an L-L-C resonant tank whose sinusoidal current couples through the transformer to the secondary rectifier; below, hard-switching overlap loss versus LLC's zero-voltage switching">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">LLC: stepping on the voltage zero-crossing</text>
  <rect x="18" y="60" width="56" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="46" y="86" font-size="12" fill="var(--text-2)" text-anchor="middle">switch bridge</text>
  <rect x="88" y="66" width="10" height="32" rx="3" fill="var(--brand)" opacity="0.5"/>
  <text x="93" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">Lr</text>
  <rect x="106" y="66" width="10" height="32" rx="3" fill="var(--brand)" opacity="0.5"/>
  <text x="111" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">Lm</text>
  <rect x="124" y="70" width="14" height="24" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="131" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">Cr</text>
  <circle cx="176" cy="82" r="20" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
  <text x="176" y="86" font-size="12" fill="var(--text-2)" text-anchor="middle">transformer</text>
  <rect x="210" y="66" width="52" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="236" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">rect + filter</text>
  <rect x="276" y="66" width="52" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="302" y="86" font-size="12" fill="var(--text-2)" text-anchor="middle">battery</text>
  <line x1="74" y1="82" x2="88" y2="82" stroke="var(--gray-4)"/>
  <line x1="134" y1="82" x2="156" y2="82" stroke="var(--gray-4)"/>
  <line x1="196" y1="82" x2="210" y2="82" stroke="var(--gray-4)"/>
  <line x1="262" y1="82" x2="276" y2="82" stroke="var(--gray-4)"/>
  <path d="M 40 140 q 20 -10 40 0 t 40 0" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="36" y="130" font-size="12" fill="var(--text-2)">resonant sinusoid</text>
  <path d="M 230 140 h 24 l 0 -26 h 24 l 0 26 h 24" fill="none" stroke="var(--gray-4)" stroke-width="1.5"/>
  <text x="226" y="130" font-size="12" fill="var(--text-2)">square-wave drive</text>
  <text x="60" y="182" font-size="12" fill="var(--text-2)">ZVS: switching at voltage zero → loss ≈ 0</text>
  <text x="200" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">gain range · ZVS hold · magnetics rise: three design points</text>
</svg>
```

### 一句话
LLC steps each switch onto the voltage zero-crossing — soft switching returns the loss to zero, buying efficiency, frequency and wide gain.

### 使用场景
**什么时候用**
- The OBC's isolated DC-DC stage (wide voltage adaptation across battery platforms)
- Charger power modules and high-power supplies
- High-efficiency high-density isolated conversion
- Wide input or wide output span with a controllable turns ratio
- Designs where soft switching raises frequency and cuts switching loss
- Projects with magnetics capability and room to pay design cost for efficiency

**什么时候不用**
- Small, low-requirement isolation — flyback/forward is simpler
- Bidirectional energy flow — CLLC or DAB fits better
- Output starting from zero over an extremely wide ratio — deep frequency step-down loses ZVS
- Extremely cost-sensitive teams without resonant tuning skill — the bar is real

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: LLC is the soft-switched representative topology of the conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Hard-switched topologies**：hard switching pays overlap loss and EMI; LLC trades design complexity for near-zero switching loss.
- vs **PFC**：PFC shapes input current and builds the bus (see [[pfc-circuit]]); LLC converts that bus with isolation — the OBC's front and back hands.
- vs **Phase-shifted full bridge**：another soft-switched isolated topology — phase-shift controlled, strong at heavy current; LLC frequency-controlled, strong at wide gain — different strengths.
- vs **CLLC and DAB**：CLLC puts capacitors on both sides of the tank and is bidirectional by nature; DAB steers power flow by phase shift, strong in both bidirectionality and range. The LLC secondary is rectifier-only and one-way — bidirectional duty is its boundary (see Boundary above).

### 选择题
An LLC charging module cannot reach rated power when battery voltage nears its upper limit. The most likely design-level cause?
- A. PFC input stage failure
- B. Gain range not covering the battery's top voltage — frequency limit reached, gain still short
- C. Rectifier diode drops too high
- D. Control chip compute shortage
答案: B
解析: LLC regulates by deviating from resonance — beyond the designed gain ceiling, even the frequency limit cannot make voltage; verify battery demand against the gain span first. A would kill the whole module, not just the top segment; C/D do not match "only fails at high voltage".

### 接下来学什么
- [[onboard-charger]] —— the PFC + LLC two-stage whole
- [[pfc-circuit]] —— the upstream partner
- [[sic-mosfet]] —— the device basis of high-frequency resonance
- [[dc-dc-converter]] —— where it sits in the DC-DC landscape, isolated or not

### 来源
- Resonant converter design textbook (name reference)
- LLC design application notes (name reference)
