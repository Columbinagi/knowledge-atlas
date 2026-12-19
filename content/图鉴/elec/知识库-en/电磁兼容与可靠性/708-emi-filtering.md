## 708. EMI Filtering

- id: `emi-filtering`
- 主题: `t7`

### 你可能会说

> Can a "filter at the power port" really block disturbance? What is inside?

### 是什么
EMI filtering (inserting a frequency-selective network into disturbance paths — a circuit design that lets useful signals pass while reflecting or bleeding disturbance away: combinations of X/Y capacitors, common-mode chokes and differential-mode inductors) is the main treatment for conducted disturbance. It solves this: disturbance enters and leaves through power and signal ports, and filtering builds a frequency gate at the port — low-frequency working current flows through, high-frequency disturbance is blocked back or bled to ground. Forms range from discrete parts to integrated modules and feed-through components, but the criterion stays the same: hold the disturbance band at the port without sacrificing the useful signal or safety.

### 别名
EMI filter、Power-line filter、Port filter、Low-pass network、EMC filter、Input filter、Feed-through filter

### 正文分点
#### Principle
The basic structure is an LC low-pass network (series inductor plus shunt capacitor): an inductor presents high impedance at high frequency (series block), a capacitor low impedance (shunt divert). Common and differential modes are treated separately (see [[common-differential-mode]]): common-mode chokes (both wires wound in the same direction — high impedance to common mode, transparent to differential) plus Y capacitors (line-to-ground, bleeding common mode, leakage-limited); differential-mode inductors plus X capacitors (line-to-line, bleeding differential mode). Insertion loss (the filter's attenuation of disturbance, rising with frequency) is the core metric; parasitics (an inductor's stray capacitance, a capacitor's stray inductance) decide the real high-frequency performance — "the filter dies at high frequency" is a common pitfall.

Deeper still, filtering works through impedance mismatch: a series inductor blocks best when source impedance is low and load impedance high, a shunt capacitor diverts best when source impedance is high and load impedance low. The same filter between different sources and loads can differ by over a dozen dB of insertion loss — attenuation from a component datasheet cannot be read directly as system performance.

A second-order LC turns over at f0 = 1/(2π√(LC)) and then rolls off at roughly 40 dB per decade; more stages make it steeper. For example, with L = 1 mH and C = 0.47 μF, f0 is about 7.3 kHz (calculated value).

#### Two sets of components: common mode and differential mode
X capacitors bridge the two lines and bleed differential-mode disturbance; their failure cannot bring live potential to a touchable part, so their capacitance may be larger, commonly metallized film (self-healing after local breakdown), in the range of tenths of a microfarad to a few microfarads (indicative, depending on safety class and product).

Y capacitors bridge each line to ground (chassis) and bleed common-mode current; they connect directly to touchable conductors and ground, so their capacitance is capped by leakage current — I ≈ 2πfCV, about 0.07 mA per 1 nF at 230 V/50 Hz (calculated value), so a few tens of nanofarads approach safety limits (typical magnitude, per equipment class and certification documents). Failure must be open-circuit.

A common-mode choke winds both lines in the same direction on one core: common-mode flux adds up and gives high impedance, differential flux cancels and does not affect working current, and leakage inductance can serve as differential-mode inductance. A differential-mode inductor is wound on a single line, commonly on a gapped core or iron-powder core to avoid DC saturation.

#### What it does
Conducted-disturbance treatment at power and signal ports (emission suppression), blocking incoming external disturbance (immunity hardening), and local digestion of switching noise (keeping it off the harness). In the treatment order, filtering is "path blocking": once source layout and switching behaviour are fixed, it is the most cost-effective step; but it only suppresses disturbance travelling along conductors and can do nothing about fields already radiated.

#### Key metrics or failure modes
Four anchors: insertion-loss curve (sufficient attenuation in target bands), parasitic resonance (component parasitics creating resonance points — the filter fails or amplifies there), leakage current and safety (Y-capacitor capacitance limited by leakage), and rated current with drop (filter inductor's rating and DC resistance). Typical failure scene: a filter "effective on paper, ineffective measured" — parasitics kill the high band; measuring the insertion-loss curve (rather than reading component specs) is the acceptance discipline.

Four more field failures: Y-capacitor leakage climbs with damp-heat aging and safety retests fail; the common-mode choke saturates under DC bias and inductance collapses; the ground lead is too long and the Y capacitor floats at high frequency; the filter sits too far from the port with input and output leads parallel, letting disturbance couple around it through space and capacitance. The common thread: the parts are not broken — installation and parasitics ate the effect.

#### Key parameters and typical magnitudes
- Rated current and drop: size for load current with a temperature-rise margin; the filter inductor's DC resistance turns directly into drop and heat, often the first constraint at high current (HV bus, on-board charger).
- Insertion loss: specify per target band; common practice leaves a margin of a few dB to over a dozen dB (empirical, defined per project).
- Leakage current: set by Y capacitors and equipment class; on the low-voltage AC side typically in the tenths of a milliamp (typical magnitude, per safety documents).
- Capacitance and inductance: X capacitors often tenths of a microfarad to a few microfarads, Y capacitors a few nanofarads, common-mode chokes from millihenries down to hundreds of microhenries (indicative, varying with platform and saturation needs); HV-side Y capacitors are distinctly smaller.

#### Reading insertion loss
Insertion loss is the net difference between installed and not installed: IL = 20 lg(V without / V with), measured under specified source and load impedances — the industry commonly uses a 50 Ω/50 Ω system (industry convention; method per test specification). It is a system quantity — a lab's 50 Ω differs from a real circuit's source/load impedance, readings differ noticeably, and a beautiful bench curve may halve in the finished product.

Read the curve for four things: corner frequency, roll-off slope, whether a resonance peak turns back up, and whether the high band turns downward; measure common and differential separately or they mask each other. More credible acceptance: re-measure at the finished product's port with the actual harness routing (in-situ), or read the improvement in the unit's conducted emissions.

#### Selection and design window
Design order: determine mode and target band (see [[common-differential-mode]]) → set corner frequency (well below the lowest frequency needing attenuation, with a severalfold frequency gap, indicative) → allocate common and differential attenuation → select parts for rated current, safety class, saturation and temperature rise → fix layout and bonding → measure and iterate.

One or two stages: a single stage suffices for a narrow band with modest attenuation; to cover a wide band from hundreds of kHz to tens of MHz or over a dozen dB, two stages in series are common (watch damping and coupling between stages). More stages is not automatically better — each carries its own parasitics and resonances.

Damping and absorption: adding damping near the corner (damping resistors, lossy cores) suppresses the resonance peak at the cost of some low-frequency insertion loss.

Working with protection devices: filters absorb no energy — load dump, ESD and surge must be discharged by clamping devices (see [[automotive-transients]], [[esd-immunity]]); practice usually clamps first and filters after, so filter parts do not take transient energy directly (industry convention, verified by test).

#### Component parasitics and high-frequency failure
An inductor's stray capacitance comes from turn-to-turn and layer-to-layer coupling and forms a parallel resonance with the inductance: above self-resonance the inductor becomes a capacitor and impedance falls with frequency — the main cause of high-frequency filtering failure. Suppressing stray capacitance takes sectional or single-layer winding, fewer turns and high-resistivity cores, at the cost of size and low-frequency inductance.

A capacitor's stray inductance comes from leads and internal construction; above self-resonance the capacitor becomes an inductor and high-frequency bypass fails. Smaller capacitors self-resonate higher, so paralleling large and small values covers a band; but between the two self-resonant frequencies an anti-resonance raises impedance, leaking more at some frequencies.

Grounding and layout are parasitics too: a few centimetres of Y-capacitor ground lead is already tens of nanohenries (indicative), enough to neutralize the Y capacitor at high frequency; bond short, wide and at multiple points with low inductance, straight to chassis or ground plane. Mount the filter at the port or shielding boundary, split input and output compartments, and avoid long parallel runs, or disturbance couples around it through space (see [[pcb-layout-emc]], [[grounding-design]]).

#### Automotive-specific constraints
Automotive filter parts must pass electrical, safety and environmental lines at once. Electrically, 400 V/800 V platforms set voltage rating and creepage by platform voltage, and HV-side Y capacitance to chassis is doubly constrained by insulation monitoring and leakage current (industry convention, per OEM safety specifications).

Environmentally, temperature cycling, vibration and damp heat change film-capacitor capacitance, crack cores, and age potting and bonding — a part that passed at build may lose margin years later; acceptance reads insertion loss and leakage after aging (criteria per project specification); production consistency is backed by insertion-loss sampling plus leakage and dimensional checks.

#### When not to use it
Disturbance outside the filter's band (radiated problems — filtering is useless, shielding's job, see [[shielding-design]]); signal bandwidth conflicting with the filter cutoff (filtering must not eat the useful signal). Transient energy (load dump, ESD) is not filtering's job, and low-frequency ripple and voltage regulation belong to regulators and DC-DC — the filter owns only the frequency-selection slice.

#### Boundary statement
This card covers only port EMI filters (passive LC networks): principle, components, parameters, selection, layout and failure criteria. Common/differential discrimination belongs to [[common-differential-mode]], radiated treatment to [[shielding-design]], board-level layout to [[pcb-layout-emc]], bonding and return to [[grounding-design]], transients and ESD to [[automotive-transients]] and [[esd-immunity]], test interpretation to [[emc-test-execution]]; active filtering and vehicle-level schemes belong to their own topics.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="LC low-pass structure: series inductors blocking high frequency, shunt capacitors diverting it, common and differential configured separately (choke + Y caps, differential inductor + X caps); parasitic resonance as the high-frequency failure source">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Filtering: a frequency gate at the port</text>
  <line x1="30" y1="90" x2="150" y2="90" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M 70 90 q 0 -16 8 -16 q 8 0 8 16 q 0 16 8 16 q 8 0 8 -16 q 0 -16 8 -16 q 8 0 8 16" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="95" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">series inductor</text>
  <line x1="150" y1="90" x2="230" y2="90" stroke="var(--gray-4)" stroke-width="2"/>
  <line x1="190" y1="90" x2="190" y2="60" stroke="var(--gray-4)" stroke-width="2"/>
  <line x1="176" y1="60" x2="204" y2="60" stroke="var(--brand)" stroke-width="3"/>
  <line x1="176" y1="66" x2="204" y2="66" stroke="var(--brand)" stroke-width="3"/>
  <line x1="190" y1="66" x2="190" y2="90" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="190" y="48" font-size="12" fill="var(--text-2)" text-anchor="middle">shunt capacitor</text>
  <line x1="230" y1="90" x2="360" y2="90" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="40" y="106" font-size="12" fill="var(--text-2)">disturbance in</text>
  <text x="345" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">clean out</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="130" width="160" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="110" y="146" text-anchor="middle">common: choke + Y caps</text>
    <text font-size="12" x="110" y="162" text-anchor="middle">differential: diff L + X caps</text>
  </g>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="182" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="145.2" y="199" text-anchor="middle">acceptance: measure the insertion-loss curve</text>
    <rect x="214" y="182" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="185" text-anchor="middle">parasitic resonance = HF failure</text>
  </g>
  <text x="200" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">effective on paper ≠ effective measured</text>
</svg>
```

### 一句话
EMI filtering builds a frequency gate at the port with "series inductors blocking, shunt capacitors bleeding" — common and differential configured separately; parasitic resonance kills the high band, so acceptance means measuring the insertion loss.

### 使用场景
**什么时候用**
- Conducted-disturbance treatment at power/signal ports
- Port filtering for immunity hardening
- Filter selection and measured acceptance
- "Still over limit after filtering" troubleshooting: check mode, parasitics and bonding first
- Filter schemes for HV bus and on-board charger ports

**什么时候不用**
- Radiated disturbance — shielding's domain
- Cutoff conflicting with signal bandwidth
- Transient energy (load dump and ESD) — the clamp's job
- Low-frequency ripple and voltage regulation — the regulator/DC-DC's job

### 主线位置
当前: 3
标题: EMC and reliability chain: disturbance to quality loop
说明: Filtering is the suppression stage's conducted mainstay

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Filtering versus regulation**：filtering removes "high-frequency disturbance" (frequency-selective); regulation stabilizes "voltage amplitude" — EMI filters do not fix voltage wobble.
- vs **EMI filter versus power filter**：the same thing, two names — EMI filtering targets disturbance bands, power filtering targets ripple, design goals differ.
- vs **Insertion loss versus attenuation**：insertion loss is the "net improvement with the filter installed" (including source/load impedance); component attenuation is the "component's theoretical value" — acceptance reads the former.
- vs **Filtering versus transient suppression**：filtering is frequency selection and absorbs no energy; load-dump and ESD energy must be discharged by clamping devices — the two are partners and cannot substitute for each other.

### 选择题
A filter's "component specs show 40dB attenuation at 100MHz, but measurement shows only 8dB". The likeliest explanation?
- A. Instrument error
- B. Component parasitics (inductor's stray capacitance, capacitor's stray inductance) forming resonances at high frequency — the real insertion loss falls far below component theory
- C. Too strong a disturbance
- D. Mis-labeled frequency
答案: B
解析: "High theory, low measurement" is the textbook parasitics phenomenon — at high frequency parasitics turn inductors into capacitors and vice versa; acceptance measures the curve, never reads component specs.

### 接下来学什么
- [[common-differential-mode]] —— the mode basis of filter configuration
- [[shielding-design]] —— the radiated-side partner
- [[emc-test-execution]] —— the test verification of filter effect
- [[pcb-layout-emc]] —— filter layout and bypass-coupling control
- [[grounding-design]] —— Y-capacitor bonding and common-mode return

### 来源
- EMI filter design textbook (name reference)
- Power filter acceptance guide (name reference)
