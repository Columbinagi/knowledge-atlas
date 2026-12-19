## 706. Common & Differential Mode

- id: `common-differential-mode`
- 主题: `t7`

### 你可能会说

> Why do filters come in "differential-mode" and "common-mode" flavors?

### 是什么
Common and differential mode (the classification of disturbance paths: differential-mode current flows between the two wires; common-mode current returns via ground/body/stray capacitance) is EMC treatment's "diagnostic premise". It exists because the same filtering remedy works completely differently on the two modes; installing a filter without identifying the mode is often "filtering makes it worse". It also has computable criteria: half the sum of the two wire currents is the common-mode component, half the difference is the differential-mode component.

### 别名
Common/differential mode interference、Noise mode classification、Conducted path identification、Common-mode and differential-mode noise

### 正文分点
#### Principle
The two modes' physics: differential (current flows "out → load → back" between the wires — the normal form of signal and supply currents, disturbance flows this way too); common (current flows "both wires same-direction → returning via ground/body/stray capacitance" — not design intent, a product of parasitic paths). Identification: a current probe on each wire (same direction = common, opposite = differential), or disconnecting one end to watch the disturbance change. Treatment differs: differential uses X capacitors and differential inductors (between the wires); common uses Y capacitors and common-mode chokes (both wires wound same-direction on one core — high impedance to common mode, transparent to differential), see [[emi-filtering]].

The component form makes it clearer: with the two wire currents I1 and I2 taken in the same reference direction, the common-mode component is half the sum and the differential-mode component half the difference. Differential current is equal and opposite, the two wires' magnetic fields cancel and radiation is weak; common-mode current runs same-direction, the fields add, and the whole bundle behaves like one antenna — which is why common mode is harder to treat than differential.

Why the same filter performs differently lies in the connection: an X capacitor bridges the two wires — under differential mode the wires carry a voltage difference and it is a low-impedance bypass; under common mode both wires rise and fall together, there is almost no voltage across it, as good as absent. A Y capacitor ties one end to the body and bleeds common mode; under differential mode the two sit in series and the effective capacitance halves. A common-mode choke winds both wires in the same direction — differential flux cancels, the inductance is small; common-mode flux adds, the impedance is high. Connection and mode correspond one to one; that is what "treating the right disease" means.

#### What it does
Precise path identification (the diagnostic premise of filter design), the basis of filter configuration (targeted remedy), and path localization in troubleshooting (which route the disturbance entered). It is also a design-review tool — asking "is this branch common or differential" settles faster than arguing component values; the same holds for planning measurements: conducted emissions should be read as two curves, common and differential.

#### Sources and forms of differential mode
A switching converter's pulsating current circulates in the loop formed by the input capacitor and the harness — the most typical differential-mode disturbance source. Load current is differential in form too, but DC and power-frequency content within design intent is not disturbance — the criterion goes back to the spectrum: the switching frequency and its harmonics, and rectifier spikes, are what must be treated. Differential-mode radiation efficiency is set by loop area: the smaller the loop, the harder the field escapes — placing the input capacitor close to the switch and keeping power and signal loops apart is essentially loop-area reduction (see [[pcb-layout-emc]]).

Above the resonance set by the loop's parasitics, the differential current falls off and the disturbance turns common-mode dominated — one reason broadband disturbance must be judged in bands. Differential treatment is the X capacitor plus the differential inductor: the capacitor shunts, the inductor blocks in series; typical magnitudes are X capacitors in the microfarad range and differential inductors in the microhenry to millihenry range (typical magnitudes; device datasheets and the program specification govern).

#### Common-mode sources and return paths
Common-mode current is driven by voltage steps through parasitic capacitance: the switching node has capacitance to the heatsink, the enclosure and the harness, the high change rate injects displacement current into each, and that current returns to the source via the body or ground. Displacement current is proportional to capacitance and voltage change rate — the physical reason "switching a little slower lowers common mode" (see [[emi-emissions]]). The return path is not an ideal zero impedance either: bonding points, ground screws and shield connections all have impedance; common-mode current flowing through them drops voltage on "ground", and that drop becomes another circuit's common-mode source — common-mode problems infect each other inside the system (see [[grounding-design]]).

Single-wire loads are an often-missed common-mode source: lamps and sensors that return via the body carry current "out on the wire, back through the body", which is common-mode current itself; it DC-biases a common-mode choke in series with that line into saturation and filtering fails — the mechanism behind "switch on a big load and the disturbance appears". The isolation barrier's parasitic capacitance is another path; the Y capacitor bridging it is the low-impedance branch left for common-mode current (see [[isolated-supply]]). Unequal line-to-ground capacitance and asymmetric winding also convert differential mode into common mode.

#### Identification methods and measurement
A current probe is the most direct tool: clamp each wire in turn and compare direction and magnitude — same direction is common mode, opposite is differential; clamping the whole bundle reads the common-mode current, because the differential flux cancels inside the probe jaw. In conducted-emission tests the easier route is a mode separator: split the artificial mains network's output into common- and differential-mode components and give each its own curve; treat whichever approaches or exceeds the limit — turning "guess" into "look".

Adding or removing Y and X capacitors and watching the disturbance is corroboration — common mode responds to Y capacitors, differential to X; temporarily disconnecting one end changes the loop itself and can only corroborate, not measure. Identification must also carry frequency: the low band may be differential-dominated and the high band common-dominated; concluding from a single frequency point is a common misjudgement.

#### Key parameters and typical magnitudes
Conducted disturbance is assessed over roughly 150 kHz to 30 MHz in common industry practice; above 30 MHz radiation dominates (this split is the division of test methods and treatment means — per program specification). Above that band filtering yields little; switch to shielding and layout (see [[shielding-design]]).

X capacitors are in the microfarad range, bridging the two wires, and must withstand line-to-line voltage and transients; Y capacitors are in the nanofarad range, with capacitance capped by leakage-current limits — the body is touchable and leakage must be controlled, so common mode cannot be solved by "bigger Y capacitors". Common-mode chokes are in the millihenry range and differential inductors in the microhenry to millihenry range (typical magnitudes); a choke's impedance rises with frequency, but winding parasitic capacitance makes it fall back at high frequency — one of the high-frequency failure points. Insertion loss is given in dB and depends on source and load impedance: the same filter feeding a high-impedance common-mode source and a low-impedance differential source gives completely different curves.

#### Design window and assembly points
The filter must sit near the port; the long harness after it still picks up and radiates disturbance. The Y capacitor's ground lead must be short and land on a low-impedance reference — lead inductance makes it "do nothing" at high frequency, the easiest place to lose points at assembly.

A common-mode choke must wind both wires in the same direction with symmetric turns; imbalance introduces differential leakage inductance (sometimes deliberately kept as a differential inductor); the core must be protected from DC-bias saturation — a body-return single-wire load must not share one common-mode choke with a sensitive line. On the board, shrink the differential loop area; in the harness, use twisted pairs to shrink the common-mode loop area and bond shields at both ends with low impedance (see [[shielding-design]]); filtering, grounding and shielding are not three separate things but one low-impedance path design (see [[grounding-design]]).

#### Key metrics or failure modes
Three identification anchors: mode share (is the disturbance common- or differential-dominated — deciding the filter configuration), path identification (where the common-mode return runs — stray capacitance and grounding), frequency dependence (mode share may differ by frequency — broadband disturbance judged in bands). Typical failure scene: "installing a differential filter leaves the common-mode disturbance unchanged" — filtering without mode identification, medicine for the wrong disease; conversely "oversized Y capacitors breaching leakage limits" is the other imbalance.

The remaining failures fall into four classes by mechanism: mode mismatch — a differential configuration is useless against common mode, and parasitic resonance can make some frequencies worse; high-frequency component failure — parasitics flip a component's role at high frequency, and the measured insertion-loss curve shows a dip or a rise; core saturation — single-wire DC bias, and the disturbance returns under heavy load; resonance amplification — resonance with source and load impedance puts new spikes into the spectrum. The troubleshooting order is fixed: identify the mode, localize the path, change filtering or routing, retest in the same setup (see [[emc-test-execution]]).

#### When not to use it
Radiated coupling identification (spatial fields have no common/differential split — that is a field problem); common/differential is the classification tool of "conducted paths", not a universal label. Problems already attributed to on-board signal integrity (see [[signal-integrity]]) or pure software logic should not borrow this vocabulary either.

#### Boundary of this card
This card covers only the classification, sources, identification and treatment differences of common and differential mode on conducted paths. Disturbance sources: [[emi-emissions]]; filter selection and insertion-loss measurement: [[emi-filtering]]; shielding and grounding: [[shielding-design]] and [[grounding-design]]; board layout: [[pcb-layout-emc]]; transients and ESD: [[automotive-transients]] and [[esd-immunity]]; test execution: [[emc-test-execution]]. A radiated field has no common/differential split — that is another language.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two modes: differential current flows between the wires (X capacitors and differential inductors treat it), common-mode current returns via ground/body (Y capacitors and chokes treat it); current probes identify same/opposite direction">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Common/differential: the premise of targeted treatment</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="46" width="160" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="110" y="64" text-anchor="middle">differential</text>
    <text font-size="12" x="110" y="80" text-anchor="middle">flows between wires</text>
    <text font-size="12" x="110" y="96" text-anchor="middle">→ X cap + diff inductor</text>
    <rect x="210" y="46" width="160" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="290" y="64" text-anchor="middle">common mode</text>
    <text font-size="12" x="290" y="80" text-anchor="middle">returns via ground/body</text>
    <text font-size="12" x="290" y="96" text-anchor="middle">→ Y cap + choke</text>
  </g>
  <path d="M 60 128 h 60" stroke="var(--brand)" stroke-width="2"/>
  <path d="M 120 132 h -60" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="90" y="146" font-size="12" fill="var(--text-2)" text-anchor="middle">round trip (differential)</text>
  <path d="M 240 128 h 60 M 300 132 v 14 h -120 v -14" fill="none" stroke="var(--orange)" stroke-width="2"/>
  <text x="175.6" y="158" font-size="12" fill="var(--text-2)">same direction via ground (common)</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="176" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="135.3" y="193" text-anchor="middle">identify: probe each wire (same = common)</text>
    <rect x="216" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="284.5" y="179" text-anchor="middle">no identification = worse filtering</text>
  </g>
  <text x="200" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">choke: high impedance to common, transparent to differential</text>
</svg>
```

### 一句话
Common/differential is the "targeted classification" of conducted disturbance — differential between wires, common via ground; a current probe identifies the mode so the filter cures the right disease.

### 使用场景
**什么时候用**
- Conducted disturbance path identification (before filter design)
- Re-checking modes when "filters installed but still disturbed"
- The basis of filter configuration (X/Y capacitors, inductor choice)
- Reading conducted-emission curves as separate common/differential components
- Reviewing harness and grounding plans (is the common-mode return low-impedance?)

**什么时候不用**
- Radiated coupling identification — field problems
- Digital signal integrity — SI territory
- Confirmed software logic defects or component damage
- ESD path analysis — belongs to the ESD immunity card

### 主线位置
当前: 2
标题: EMC and reliability chain: disturbance to quality loop
说明: Common/differential is the coupling-path stage's classification diagnosis

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Differential mode versus normal signals**：differential disturbance shares the form of normal currents (both between wires) — the difference is "design intent or not", judged by spectrum not shape.
- vs **Common-mode choke versus plain inductor**：the choke winds both wires same-direction (high-Z to common, low-Z to differential); the differential inductor winds one wire — the winding direction is the essence.
- vs **Y versus X capacitors**：Y caps go line-to-ground (bleed common, leakage-limited); X caps go line-to-line (bleed differential) — position and safety requirements both differ.
- vs **Common mode versus Y-capacitor leakage**：both flow through the Y capacitor to the body; common mode is high-frequency disturbance current (to be bled), leakage is power-frequency current (to be limited to the safety value) — one component, two constraints.

### 选择题
A device's "conducted disturbance refuses to drop, even rises, after a filter is installed"; the spectrum shows common-mode dominance. The likeliest cause?
- A. Poor filter quality
- B. Filter configuration mismatched to the disturbance mode — differential-styled filtering is ineffective against common mode, and can worsen it via parasitic resonance
- C. Stronger disturbance source
- D. Measurement error
答案: B
解析: "Filtering without mode identification" is the classic failure — common-mode disturbance needs Y capacitors and a choke, and differential configuration can amplify via parasitic resonance; identify the mode before configuring.

### 接下来学什么
- [[emi-filtering]] —— the filter implementations per mode
- [[emi-emissions]] —— the disturbance's source
- [[grounding-design]] —— the architectural treatment of common-mode returns
- [[shielding-design]] —— the spatial-side partner for common-mode problems
- [[emc-test-execution]] —— how mode separation lands in the test

### 来源
- EMI principles textbook (name reference)
- Power filter design application notes (name reference)
