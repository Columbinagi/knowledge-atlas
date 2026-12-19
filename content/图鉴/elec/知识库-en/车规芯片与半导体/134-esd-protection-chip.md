## 134. Chip-Level ESD Protection

- id: `esd-protection-chip`
- 主题: `t1`

### 你可能会说

> Can a human touch really kill a chip? Is static that dangerous?

### 是什么
Chip-level ESD (electrostatic discharge — charge released in a nanosecond-scale high-voltage transient) protection is the pre-built protection structure at each device pin: clamping diodes, triggered MOS clamps, series current-limiting resistors. It exists because static from a human body or equipment can release voltage spikes far beyond device tolerance in nanoseconds — without a pre-built discharge path, the very first touch can puncture gate oxides or destroy IO structures.

### 别名
ESD protection circuit、Electrostatic protection structure、Pin protection、Electrostatic discharge protection、On-chip protection、IO protection circuit

### 正文分点
#### Principle
The idea is "give the static a safe way out": clamping devices sit near every external pin — when the spike arrives, the protection fires first, steering current to the supply rails or ground while holding the pin voltage below what the core circuits can survive. The structure must respond within nanoseconds, absorb surge currents of hundreds of milliamps or more, and stay invisible to normal signals — protection capability versus signal integrity is a permanent balancing act.

Static is nasty because three traits stack: high voltage, fast rise, and modest total energy — it need not burn the whole chip, yet it can puncture a thin insulating layer. So protection can only work by firing before the core circuits; a workable path must do three things at once: trigger before the core loses the race; conduct at low resistance once on, steering the peak current to a rail or ground; and hold the pin voltage below the core's tolerance during the discharge, then switch off by itself when the event ends. In-device protection is therefore a network rather than a single device: one clamp from pin to supply, one from pin to ground, and one between supply and ground — otherwise the static current has no loop to follow.

#### What it does
In-vehicle ESD threats come from three places: production-line static sources (people and equipment — see [[esd-manufacturing-control]]), user contact (charge ports, door handles, buttons), and inter-vehicle discharges (the spark when leaving the car). Chip-level protection is the first line; the board adds TVS diodes (transient voltage suppressors — clamp devices built to absorb surges) and port design (see [[esd-immunity]]), forming the "in-device + on-board + system" three-layer defense.

The three layers are in series: the in-device structure fires first and absorbs the least; the board TVS handles what the harness carries into other modules, absorbing more with a slightly slower response; the system layer owns the enclosure, grounding and harness routing (see [[esd-immunity]]).

#### Key metrics or failure modes
Two anchors: HBM (human body model) and CDM (charged device model) ratings — the industry's grading of protection capability; and the protection window — the clamp voltage must sit below the core circuits' tolerance. Typical failure scene: an IO pin "soft-fails" — abnormal function, pristine appearance — because the protection absorbed most of the surge but residual energy wounded a small part of the core circuitry; complete breakdown is actually the "cleanest" failure, while soft failure is far harder to trace.

The two models mirror two realities: the human body model is "a person touches a pin" — charge stored on the body's large capacitance travels through an impedance path into the pin; the charged device model is "the device carries its own charge" — a chip tribocharges on a conveyor belt or in packaging and discharges the moment it touches ground, with a steeper edge and a higher peak current. The same chip may pass the first and be destroyed by the second, so the two ratings must be read separately; automotive-grade parts commonly reach the kilovolt-class human-body grade and the hundreds-of-volts-class charged-device grade (industry-typical ranges — see the datasheet and qualification documents). Failure splits into hard and soft: hard failure (gate-oxide breakdown, metal fusing) is easy to localize; soft failure (leakage growth, threshold drift) shows as "works but unstable", diagnosed by leakage over spec, parameter drift or functional test failure (thresholds per the datasheet and OEM failure-judgement documents).

#### When not to use it
Protection is necessary redundancy, not infinite stacking: every structure adds parasitic capacitance, and on high-speed interfaces (fast SerDes) over-protection eats signal bandwidth outright — protecting high-speed pins is fine work of "just enough", never "more is better".

Another common inversion: chip-level protection cannot paper over board-level design gaps. Static current takes the lowest-impedance path; when the board ground return is long and narrow, the energy hits something else before reaching the chip. Pins across an isolation barrier (see [[isolated-supply]]) are the same story — in-chip protection cannot reach the other side.

#### Protection structures: four mainstream approaches
On-chip protection falls roughly into four kinds, by what it relies on to conduct. The most basic is diode clamping: one diode from pin to supply, one from pin to ground, plus another clamp between supply and ground to close the loop — simple, low parasitics, but it only carries current away, it does not limit voltage by itself.

The second is the grounded-gate NMOS (an NMOS transistor with its gate tied to ground, whose parasitic bipolar across drain and source conducts on overvoltage): fast triggering and good area efficiency, but the trigger voltage is set by the process. The third is the SCR (silicon-controlled rectifier, a four-layer structure that latches on once triggered): the highest discharge capability per unit area, but once triggered it enters low-resistance latch and only releases after the current falls below the holding current — if the supply is still on after the event, it can degrade into latch-up. The fourth is the RC-triggered big-transistor clamp: an RC delay confirms it is a static event, then a large MOS shorts the rail to ground. No class is absolutely better.

#### How to set the clamping window
Protection design is a chain of inequalities: normal operating voltage must stay below the protection trigger voltage, which must stay below the clamp voltage, which must stay below the core circuit tolerance; the narrower the window, the harder the design.

Operating voltage sets the floor: protection must stay fully off within the normal swing, or signals get clipped and leakage rises; the common 3.3 V and 5 V automotive IO classes must also budget for overshoot. Core tolerance sets the ceiling: take the minimum of gate-oxide breakdown, junction breakdown and metal-spacing breakdown, then derate for margin — tolerance scatters batch to batch and tends to drop with temperature.

The layers in between pull against each other: more sensitive means easier false triggering, deeper conduction means slower recovery. Temperature and process corners need budget too: trigger voltage, leakage and tolerance all drift hot and cold; design is verified on the worst-case combination.

#### Parasitics and signal integrity
A protection structure hangs on a signal pin, which means adding parasitic capacitance and a little leakage to every line: capacitance forms a low-pass with the line impedance and eats high-frequency content; leakage causes offsets on high-impedance nodes and shows up as accuracy loss on analog channels.

Typical magnitudes (illustrative, varying with process and structure): the parasitic capacitance of a single IO protection structure is commonly in the picofarad range. For low-speed signals such as buttons or LIN it is all but invisible; for high-speed differential links such as automotive Ethernet, SerDes or camera links (see [[lvds-serdes]]) it is bandwidth and eye-diagram loss in cash. The answer on high-speed interfaces is not more protection but a different structure and a division of labor: low-capacitance structures to cap parasitics, with the bulk energy handed to the board TVS. Protection capability and parasitic capacitance compete for the same area.

#### Layout and board-level coordination
Protection is half design, half layout: from pad through protection structure to supply and ground, the current path must be short, wide and symmetric; if that path carries a couple hundred milliohms (illustrative), the peak-current drop lands directly on the core and gives back part of the window the protection just won.

Two more layout moves: put the protection structures in the IO ring, tight against the pads, so static current is intercepted before it enters the internal circuitry; add guard rings and substrate contacts around sensitive circuits to suppress injected substrate current. On the board, the TVS at the connector belongs at the entry point where discharge enters the board (see [[esd-immunity]]), and the ground plane must stay continuous (see [[pcb-layout-emc]]).

#### How to verify protection actually works
Verification runs in three layers. Device level happens before the chip ships: every pin is stressed under the human body model and the charged device model, and the result is judged by parameter drift and functional failure — this is where the datasheet rating comes from (the qualification item belongs to [[aec-q100]]). Board level happens on the module: the assembled board takes discharges in its real mounting state, and the port function must recover.

System level happens on the vehicle: every user-accessible point is zapped, and function class and recovery are checked (see [[esd-immunity]]). Only when all three pass is the protection real. Watch for cumulative effects too: interface states and trapped charge left by repeated discharges shift the trigger voltage and raise leakage; high-reliability programs fold this into qualification as well (qualitative; event counts and criteria per qualification documents and OEM requirements).

#### Boundaries
This card covers only the principles, structure types, clamping window, parasitics, layout and board-level coordination, and verification layers of ESD protection inside a chip. Board-level TVS and system-level immunity belong to [[esd-immunity]], production-line static control to [[esd-manufacturing-control]], millisecond transients and load dump to [[automotive-transients]], chip failure physics to [[chip-failure-mechanisms]], automotive qualification to [[aec-q100]], packaging and pin forms to [[ic-packaging]], PCB layout and ground planes to [[pcb-layout-emc]], and isolation devices to [[isolated-supply]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="ESD protection: the static spike enters a pin, the clamp structure fires first and dumps current to ground, the residual voltage held below the core circuits' tolerance; the right side contrasts soft failure with hard failure">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">ESD: give the static a safe way out</text>
  <path d="M 30 96 h 26" stroke="var(--orange)" stroke-width="3"/>
  <text x="36" y="80" font-size="12" fill="var(--text-2)">static spike</text>
  <path d="M 56 84 l 0 24" stroke="var(--border)" stroke-width="2"/>
  <circle cx="56" cy="96" r="5" fill="var(--orange)"/>
  <rect x="66" y="82" width="80" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="106" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">clamp structure</text>
  <rect x="170" y="82" width="76" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="208" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">core circuits</text>
  <path d="M 146 96 L 170 96" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M 106 110 L 106 148" stroke="var(--orange)" stroke-width="3" stroke-dasharray="6 4"/>
  <text x="118" y="132" font-size="12" fill="var(--text-2)">fires first → current dumped</text>
  <rect x="80" y="148" width="120" height="18" rx="4" fill="var(--surface)" stroke="var(--gray-4)"/>
  <text x="140" y="161" font-size="12" fill="var(--text-2)" text-anchor="middle">ground</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="262" y="70" width="122" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="317.5" y="86" text-anchor="middle">clamp &lt; core tolerance</text>
    <text font-size="12" x="323" y="104" text-anchor="middle">→ core unharmed</text>
    <rect x="262" y="128" width="122" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
    <text font-size="12" x="310.9" y="146" text-anchor="middle">residual energy wounds core</text>
    <text font-size="12" x="294.4" y="162" text-anchor="middle">→ soft failure (harder to trace)</text>
  </g>
  <text x="221.1" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">high-speed pins: balance protection against bandwidth — just enough</text>
</svg>
```

### 一句话
ESD protection is the lightning rod pre-built into every chip: steering nanosecond spikes to ground, holding clamp voltage below what the core can take.

### 使用场景
**什么时候用**
- Auditing HBM/CDM ratings against the vehicle's static environment during selection
- Tracing "soft failure" faults suspected of residual ESD damage
- Layering port protection: in-device structure plus board TVS plus system paths
- Choosing the type and placement of connector TVS during board design

**什么时候不用**
- Piling protection onto high-speed interfaces — parasitic capacitance eats bandwidth
- Substituting board TVS for chip-level protection — the layers are depth, not substitutes
- Expecting chip protection to handle sustained overvoltage, reverse polarity or shorts — that is another circuit (see [[automotive-transients]])
- Discharge events across an isolation barrier — that belongs to the isolation device's own tolerance

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: Protection belongs to board integration — port strategy and in-device structures co-designed

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Board-level TVS**：the TVS is an external second line with larger surge capacity but slightly slower response; the two form defense in depth — the in-device structure always fires first.
- vs **System-level ESD immunity**：that is vehicle verification (whether ports survive discharge events, see [[esd-immunity]]); chip-level protection is one layer of it, not a guarantee of vehicle-level pass.
- vs **Overvoltage protection**：ESD is a nanosecond static transient, overvoltage is sustained or millisecond-level anomaly (see [[automotive-transients]]); the protective devices and thresholds are entirely different.
- vs **Latch-up**：latch-up is a fault state where a parasitic four-layer structure inside the chip latches on and draws large supply-to-ground current; ESD can trigger it, but overvoltage or power-up sequencing can too — ESD is a one-shot transient, latch-up is a lasting state.

### 选择题
After line assembly, an IO port shows "intermittent malfunction, flawless appearance"; static is suspected. Under soft-failure logic, where is the most likely wound?
- A. The package shell
- B. A small part of the core circuits behind the clamp structure
- C. The PCB solder joints
- D. The external harness
答案: B
解析: Soft failure means the protection absorbed most of the surge while residual energy wounded a slice of the core — appearance intact, function intermittent; complete breakdown (hard failure) is actually easier to localize. A/C/D do not match the intermittency signature.

### 接下来学什么
- [[esd-immunity]] —— how vehicle-level static immunity is verified
- [[esd-manufacturing-control]] —— managing static sources on the production line
- [[automotive-transients]] —— telling millisecond transients from nanosecond static
- [[chip-failure-mechanisms]] —— where the energy the protection cannot stop ends up

### 来源
- ESD protection design textbook (name reference)
- Automotive port ESD application notes (name reference)