## 204. Ampere's Law and MMF

- id: `ampere-law-and-mmf`
- 主题: `t2`

### 你可能会说

> The winding data sheet says "excitation ampere-turns 800" — what is an ampere-turn, and why are turns and current multiplied together?

### 是什么
Wind a few dozen turns of wire on an iron ring and pass a current through the coil: flux immediately starts going round the ring. Raise the current and the flux grows; add turns and the flux grows too, multiplying with the turn count. Ampere's law turns this into one measurable statement: the "circulation" of the field around a closed loop equals the total current threading that loop. For a winding, that total current is turns times current, and engineering gives it a name — magnetomotive force.

Analogy: think of MMF as the "pressure" pushing flux along. Where the analogy fails: water pressure is sustained by a pump doing work and water actually flows; MMF is just a static accumulation of ampere-turns, the magnetic field has no mass, and nothing "flows away" inside the circuit.

### 别名
Ampere-turns、Magnetomotive force、Ampere's circulation law、Excitation MMF

### 正文分点

#### Run the experiment first
Wind N turns on the ring and pass a current I: flux appears. N is how many turns there are, dimensionless; I is the current in the wire, in amperes (A). While both stay moderate, flux grows in proportion to N or to I — that is where the "product" comes from. Write it as F = N·I, in ampere-turns (engineering often writes just A).

The quantity names, symbols and units follow GB/T 3102.5-1993 *Quantities and Units — Electricity and Magnetism*: magnetomotive force has the dimension of current and the unit ampere; "turn" is a dimensionless count, so 100 turns × 2 A = 200 A is written as 200 ampere-turns. The terms "excitation" and "magnetomotive force" as used for rotating machines follow GB/T 2900.25-2008 *Electrotechnical Terminology — Rotating Electrical Machines*.

#### Circulation and total current
The loop form of Ampere's law is ∮H·dl = ΣI: integrate the field intensity H around any closed path and the result equals the total current the path encircles (algebraic sum, sign by the right-hand rule). H is in amperes per meter (A/m); in plain words, "how many ampere-turns each metre of this segment carries". Currents the path does not encircle do not count; if the path encircles the same current twice, it counts twice — that is how a multi-turn coil accumulates current into N·I.

If the ring has a uniform cross-section and H is roughly constant along it, the integral collapses to a product: H·l = N·I, where l is the mean magnetic path length (m). This is the foundation of every magnetic-circuit calculation that follows. Mind the difference between H and B: in vacuum B = μ0·H, in iron B = μ0·μr·H; Ampere's law computes H.

#### Turns and current trade
100 turns at 1 A and 1 turn at 100 A deliver the same F and act identically on the circuit. The real trade is not magnetic: many turns mean thin wire, higher resistance, more copper loss but larger inductance; few turns mean thick wire and large current. That belongs to winding design, covered in t8.

#### From MMF to field intensity: a reproducible account
Put all of F across one air gap (ignoring the iron drop for now): H ≈ F / l. Take a typical design point: gap l = 1 mm = 1×10⁻³ m, excitation MMF F = 800 A.

H = 800 ÷ 1×10⁻³ = 8×10⁵ A/m; in vacuum B = μ0·H = 1.257×10⁻⁶ × 8×10⁵ ≈ 1.0 T — right inside the usual 0.8–1.0 T range for small and medium machines (typical values, varying with rating and cooling).

The same 800 A across a 0.5 mm gap gives H = 1.6×10⁶ A/m and, converted through μ0, B ≈ 2.0 T. That number has hit the saturation flux density of silicon steel (typically 1.8–2.0 T, varying with grade and process — the grades are classified in GB/T 2521.1-2016), so the core can no longer be treated as a free conductor: the extra MMF is eaten by the iron's own magnetomotive drop and the gap flux density will not climb. This is where "the smaller the gap the better" first meets its ceiling.

Read it backwards: for 1 T in the gap you need H = B/μ0 ≈ 7.96×10⁵ A/m, so a 1 mm gap costs 796 A ≈ 800 A. This gives a field rule of thumb: about 800 ampere-turns per millimetre of gap per tesla (with μ0 = 1.257×10⁻⁶ H/m). Add 5%–10% for the iron and saturation, and a 800 A design point is safely estimated at 850–900 A.

All of the above are calculated values, excluding leakage and saturation; how F is shared between segments in a real machine is set by reluctance — see [[magnetic-circuit-concept]].

#### When Ampere's law holds: from steady to time-varying fields
∮H·dl = ΣI is the steady-current form. In general a displacement-current term must be added: ∮H·dl = I + dΨ/dt (Ψ the electric displacement flux) — the Maxwell–Ampere law. At 50 Hz the displacement current is negligible beside the conduction current, so using the steady form for magnetic circuits does not go wrong for that reason; the real errors come from two places: saturation makes μr fall with B, so H is unevenly distributed in the iron; and leakage means part of N·I never reaches the gap. So H·l = F is only a lumped-parameter approximation; the accurate method integrates segment by segment along the circuit and checks each against the magnetisation curve (see [[magnetization-curve]]).

The other condition is "encircling": the path must close and must enclose the current. To compute the magnetomotive drop of one iron segment, the path must follow that segment; pick a line that does not link the coil and the two sides of the equation no longer balance.

#### Turns versus current: copper loss barely changes, voltage and inductance do
In one slot, with the same copper fill, how should N and I split? Take 40 mm² of total copper area and F = 800 A:

- N = 100 turns: 0.4 mm² per turn (about φ0.71 mm enamelled wire), with I = 8 A;
- N = 200 turns: 0.2 mm² per turn (about φ0.5 mm), with I = 4 A.

Total wire length doubles with N while the cross-section halves, so resistance R ∝ N² becomes 4 times larger; halving the current gives I²R = (1/4) × 4 = 1, so copper loss is essentially unchanged (a calculated value, ignoring skin effect and end-winding differences). "Many thin turns" and "few thick turns" are therefore equivalent in MMF and copper loss; what actually changes is:

- Voltage level: back-EMF is proportional to N, so few turns suit low-voltage high-current platforms (such as 48 V systems) and many turns suit high-voltage low-current designs; building one rating at different voltage classes uses exactly this freedom;
- Inductance and leakage reactance: L ∝ N², so many-turn windings have larger leakage reactance and smaller short-circuit current, while switching or commutation transients are "softer";
- Manufacturing and slot fill: thin wire is hard to wind, insulation takes more room, and a high slot fill factor is hard to reach; thick wire winds easily but has a larger bend radius.

#### MMF around the circumference: concentrated and distributed
N·I is a total, but how it is arranged around the stator circumference sets the field waveform. A full-pitch coil's MMF around the gap is a rectangular (stepped) wave with many harmonics; raising the slots per pole per phase q, spreading the coils and applying a suitable short pitch makes the steps denser and the waveform nearly sinusoidal, with harmonic amplitudes discounted by the distribution and pitch factors. Harmonic fields produce no useful average torque, only torque ripple, extra loss and electromagnetic noise — that is the reason distributed windings exist. Three-phase windings 120° electrical apart in space, with currents 120° apart, produce a rotating resultant MMF; that layer belongs to [[rotating-magnetic-field]].

#### Failure modes and field criteria
When the MMF goes wrong, the field sees current, temperature, vibration and sound first, not "ampere-turns" itself. Three common cases:

- Turn-to-turn short: a few turns' insulation breaks down, effective N falls and F drops, so the same load demands more current; a circulating current in the shorted turns overheats them locally — you smell varnish and see discolouration. Criteria: the impulse-voltage turn-insulation test in GB/T 1032-2023 *Test Methods for Three-Phase Induction Motors* (a steep-front impulse across the winding, comparing waveform damping and oscillation) detects it; three-phase DC resistance imbalance is usually held within 2% (a typical acceptance figure; the manufacturer's specification governs), and a badly shorted phase reads noticeably lower resistance; no-load current runs high and temperature rise exceeds the limits of GB/T 755-2025 *Rotating Electrical Machines — Rating and Performance*.
- Field open circuit or reversed polarity (electrically excited or hybrid-excitation machines): F = 0 or partly cancelled, a synchronous machine pulls out of step and the back-EMF collapses. Criteria: field current reads zero, reactive power reverses, terminal voltage sags; with reversed parallel branches the DC resistance is normal but no-load current is high and parts overheat — check winding polarity (start and finish).
- Over-excitation and saturation: F is added but Φ refuses to grow, excitation current climbs nonlinearly and iron loss and temperature rise follow. Criteria: a knee point appears on the no-load characteristic, no-load current exceeds the design value at the same speed, and temperature rise assessed against GB/T 755-2025 exceeds its limits.

Read the criteria as a group: current alone confuses "heavy load" with "turn short", and temperature rise alone confuses "poor cooling" with "insufficient F".

#### Common variants (typology)
Three ways of writing "current makes magnetism", with different jobs:

- Ampere's circuital law (integral form, ∮H·dl = ΣI): gives the circulation, suited to symmetric lumped-parameter circuit estimates; it yields the sum of H, not the B at a given point.
- Biot–Savart law (superposition form, dB = μ0·I·dl×r̂/(4πr²)): gives B at every point, suited to coil ends and gap fringes where the field distribution matters, at the cost of an integral.
- Magnetic Ohm's law (lumped parameters, F = Φ·Rm): reduces the first two for a specific geometry to "push = flow × resistance", suited to hand calculation, not to strongly saturated or leaky cases.

Two easily confused quantities: MMF F (A, ampere-turns) versus EMF E (V) — both are "push", but F is a static accumulation of ampere-turns with no "open-circuit voltage", while an EMF is backed by energy conversion. A single-phase winding's MMF pulsates (amplitude varying in time, position fixed in space); only the three-phase resultant rotates, and that belongs to [[rotating-magnetic-field]]. Separate steady from quasi-steady fields as well: at power frequency ∮H·dl = ΣI is enough; at high frequency (switching frequency, PWM edges) displacement current and eddy currents cannot be ignored, and the full-current form with skin effect is required.

#### Where the analogy breaks
Thinking of MMF as "pressure" holds only at the level of "thrust budget". Water pressure is sustained by a pump doing work, and water really flows, leaks and heats up through friction; MMF is only a static accumulation of ampere-turns, the magnetic field has no mass, and nothing "flows away" inside the circuit. Flux is not a fluid but a state of the field; "flow" is only an analogy, and what is actually conserved is flux continuity (∮B·dA = 0), while MMF gets divided by reluctance.

Boundary: this card only turns N·I into a magnetomotive force F and gives the F-to-H conversion; how reluctance allocates the flux belongs to [[magnetic-circuit-concept]], converting H into B and material magnetisation belongs to [[flux-density-and-permeability]] and [[magnetization-curve]], the three-phase rotating field belongs to [[rotating-magnetic-field]], winding structure and connections to t8, and test procedures to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Schematic (front view): a coil of N turns on an iron ring, current I through each turn, flux clockwise around the ring; on the right, a formula panel F = N×I, 100 turns at 1 A equals 1 turn at 100 A">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="128" cy="112" r="48" fill="none" stroke="var(--gray-4)" stroke-width="20"/>
    <ellipse cx="80" cy="82" rx="8" ry="10" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <ellipse cx="80" cy="96" rx="8" ry="10" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <ellipse cx="80" cy="110" rx="8" ry="10" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <ellipse cx="80" cy="124" rx="8" ry="10" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <ellipse cx="80" cy="138" rx="8" ry="10" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <line x1="96" y1="64" x2="150" y2="64" stroke="var(--brand)" stroke-width="2"/>
    <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(150 64) rotate(0)"/>
    <line x1="160" y1="160" x2="106" y2="160" stroke="var(--brand)" stroke-width="2"/>
    <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(106 160) rotate(180)"/>
    <text x="176" y="74" fill="var(--text-2)">Iron core</text>
    <line x1="172" y1="78" x2="160" y2="88" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="4" y="88" fill="var(--orange)">N-turn coil</text>
    <line x1="80" y1="90" x2="72" y2="92" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="4" y="130" fill="var(--text-2)">Current I</text>
    <line x1="54" y1="126" x2="72" y2="124" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="176" y="150" fill="var(--brand)">Flux</text>
    <line x1="172" y1="146" x2="160" y2="138" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="226" y="42" width="166" height="126" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="240" y="68" fill="var(--text)">MMF F = N × I</text>
    <text x="240" y="94" fill="var(--text-2)">100 turns × 1 A</text>
    <text x="240" y="116" fill="var(--text-2)">1 turn × 100 A</text>
    <text x="240" y="142" fill="var(--brand)">Same F, same effect</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Schematic, front view: coil N turns, flux clockwise</text>
  </g>
</svg>
```

### 一句话
Mmf = N×I: 100 turns at 1 A equals 1 turn at 100 A.

### 使用场景
**什么时候用**
- Reading winding data and estimating "how much field this winding can buy"
- Working out the N·I budget before computing gap flux density
- Understanding why a three-phase winding is staggered in space

**什么时候不用**
- Circuit current and voltage problems — Ampere's law governs field circulation, not circuits
- Changing fields inducing voltage — Faraday's territory, see [[faraday-law|Faraday's Law]]
- Exact field solutions in saturated iron — field analysis needed

### 主线位置
当前: 2
标题: Grasp the principles
说明: Third card: answering "where the field comes from" — turns times current is the circuit's power source

1. Run the experiment —— wind a coil, pass current, flux appears
2. Read the law —— circulation equals the encircled current
3. Meet N·I —— turns trade with current
4. Reach the gap —— N·I over gap length gives H

### 容易混淆
- vs **Faraday's law**：Ampere's law makes fields from currents, Faraday's law makes voltage from changing fields — one runs electricity to magnetism, the other magnetism to electricity.
- vs **Flux**：MMF is the push, flux is the flow; N·I divided by reluctance yields flux.
- vs **Current alone**：current alone is not enough — the same 1 A over 10 turns versus 1 turn differs tenfold in MMF; the circuit only reads N·I.

### 选择题
Only enough wire remains for 50 turns; to reach the original design's MMF of 100 turns at 2 A, what current is needed?
- A. 2 A unchanged
- B. 4 A
- C. 1 A
- D. 8 A
答案: B
解析: MMF reads N·I only: the design is 200 ampere-turns; halving turns to 50 demands doubling current to 4 A to buy back the same N·I.

### 接下来学什么
- [[flux-density-and-permeability]] —— convert H into gap flux density
- [[magnetic-circuit-concept]] —— how reluctance allocates the flux N·I drives
- [[rotating-magnetic-field]] —— how three-phase windings arrange N·I in space to make it rotate

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 4 "Steady Magnetic Field": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits" §1.1 (basic laws of magnetic circuits): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 3102.5-1993《电学和磁学的量和单位》Quantities and Units — Electricity and Magnetism：国家技术监督局，1993，中国标准出版社
- GB/T 2900.25-2008《电工术语 旋转电机》Electrotechnical Terminology — Rotating Electrical Machines：中华人民共和国国家质量监督检验检疫总局、中国国家标准化管理委员会，2008，中国标准出版社
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带(片)》Fully Processed Cold-Rolled Electrical Steel — Part 1: Non-Oriented Grain Silicon Steel Strip (Sheet)：中华人民共和国国家质量监督检验检疫总局、中国国家标准化管理委员会，2016，中国标准出版社
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Induction Motors：国家市场监督管理总局、国家标准化管理委员会，2023，中国标准出版社
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance：国家市场监督管理总局、国家标准化管理委员会，2025，中国标准出版社
