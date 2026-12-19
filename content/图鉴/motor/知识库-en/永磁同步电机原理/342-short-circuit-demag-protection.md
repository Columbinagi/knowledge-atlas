## 342. Short Circuit and Demagnetization Risk

- id: `short-circuit-demag-protection`
- 主题: `t3`

### 你可能会说

> What happens when the three terminals of a spinning machine are shorted — and why is that harder on the magnets than normal braking?

### 是什么
Start with a demonstration: let a PMSM spin free, then short its three terminals. You feel strong braking and the ammeter jumps to a large value. The back-EMF now has nowhere else to go and drives current through the shorted loop; the field of that current points straight against the magnet field. A short circuit is a PMSM's harshest demagnetizing duty — it brings "large current" and "high temperature" together and can push the working point past the knee. Design answers with three defense lines: parameters, magnetic path, system. The check itself asks only one question: under the worst combination of temperature and current, do the magnets still come back?

Permanent-magnet flux linkage is written ψf (the total flux the magnets store in the winding, in webers, Wb); short-circuit impedance is written Z (the total opposition of the shorted loop to current, in ohms, Ω). Steady short-circuit current is roughly proportional to speed and ψf, and inversely proportional to Z.

### 别名
Short-circuit duty、Demag check、Short-circuit current、Anti-demag design

### 正文分点

#### Why this check exists
The magnet is the only part of a PM machine that cannot be repaired: an overheated winding can be rewound and a worn bearing replaced, but a magnet driven below the knee in reverse is not restored by cooling. The short-circuit check exists to stack the three worst conditions — winding thermal limit, magnet temperature and short-circuit current — and answer one question: does this magnet come back? Skip it and nothing shows at prototype stage; one batch-to-batch material spread or one misoperation then turns a production lot into hidden rejects that "still make torque but lose efficiency and run hotter".

#### Short the spinning terminals
Once a free-spinning machine is shorted, the back-EMF remains while loop resistance and inductance are small, so the current surges and produces strong braking torque — the energy burns in the winding resistance and wiring. The higher the speed, the larger the back-EMF and the current; this current is not supplied from outside, the machine generates it itself. Short circuit and normal braking must be kept apart: in normal braking the controller places the current at a controlled phase and amplitude and removing the command restores the machine; a terminal short lets the current find its own path, with the direction set by loop impedance and no operator input.

#### Where the current comes from, what bounds it
The back-EMF drives the current, and loop impedance is Z = √(R² + (ωL)²), with R the phase resistance in Ω, ω the electrical angular frequency in rad/s and L the relevant inductance in H. At low speed resistance dominates and the current rises with speed; at high speed reactance dominates, and because both back-EMF and reactance grow with speed, the steady short current saturates at I_sc ≈ ψf / Ld (peak, resistance ignored, calculated value). "Faster means more dangerous" therefore holds only at low speed; at high speed the amplitude stops growing and the danger shifts to iron loss, braking energy and heating time. Inductance also gives the current "inertia", so the rise time constant is τ = L/R.

#### One worked example: 267 A in 15 ms
Take a sample machine with ψf = 0.080 Wb, Ld = 0.30 mH and phase resistance R = 20 mΩ (values are worked example figures, not a catalogue part):
- Steady short-circuit peak I_sc ≈ 0.080 / 0.0003 ≈ 267 A;
- Rise time constant τ = 0.30 mH / 20 mΩ = 15 ms;
- At the worst closing angle the first peak reaches 1.8–2.0 times the steady peak (engineering estimate, the order of the impulse factor in sudden-short tests), so the demag check is usually taken at 2 × 267 ≈ 530 A.
For comparison, if this machine has Kt = 1.5·p·ψf = 0.36 N·m/A at p = 3, a rated torque of 110 N·m needs iq ≈ 306 A peak. The short-circuit peak is at least as large as rated current — and it lands almost entirely on the d-axis. That is the arithmetic behind "a short is worse for the magnets than rated load".

#### Why it targets the magnets
The short-circuit current's field lands almost entirely on the demagnetizing d-axis: the current self-aligns to the phase that maximizes both braking and demagnetization and pushes head-on against the magnet field. Stacked on operating temperature, this is the extreme form of the "temperature × current joint accident" in [[magnet-temperature-risk|Magnet Temperature Risk]]: temperature first pulls the knee inward, then the short current pushes the working point further in — two effects in the same direction. A surface-mounted machine exposes its magnets at the gap side, the demag flux passes straight through them and the margin is thinner; an interior machine hides them behind rotor iron and bridges, the bridges saturate first and absorb part of the demag flux, so it survives more current at equal conditions — at the cost of leakage flux and manufacturing complexity (t5's structural means).

#### Demag criteria: how irreversible loss is measured
GB/T 13560-2017 Sintered NdFeB permanent magnet materials defines two terms that fit this check exactly: irreversible flux loss (the part of the flux that does not return after one exposure to a demagnetizing field) and maximum operating temperature (the highest temperature at which irreversible loss stays within a specified value at a specified working point); the 2017 edition adds both terms and lists maximum operating temperature in its material parameter tables (Table B.1; the per-grade values are in the standard text). The check pairs the two: take the worst temperature (the insulation-side limit, H class = 180 °C per GB/T 11021-2014 Electrical insulation — Thermal classification and designation), add the demag magnetomotive force of the short-circuit current, and see whether the working point crosses the B-H knee at that temperature.

The verdict is not "does it still feel magnetic" but a measurable quantity: measure open-circuit back-EMF before and after the short — clause 6.3 "open-circuit back-EMF measurement" of GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors is a PMSM-specific item — and at the same speed and temperature, a drop of more than 5 % counts as irreversible demagnetization (engineering acceptance line, tightened or relaxed by the product specification); it comes with more current for the same torque and a higher temperature rise. Local demag shows up as unequal three-phase open-circuit voltage peaks; a spread above 2 % should be re-measured and traced to the magnet batch (experience line, compared against the factory baseline).

#### The three defense lines, quantified
Parameter line: pick a high-Hcj grade (GB/T 13560-2017 grades the SH, UH families by intrinsic coercivity) and leave knee clearance at "worst temperature plus short-circuit current". The cost: a higher Hcj usually comes with slightly lower Br or a higher price, so torque constant drops a few percent at the same volume and magnet cost rises.
Magnetic-path line: use barriers and bridges to route the demag flux aside (t5's structural means); the bridge cross-section decides whether the bridge saturates first or the magnet takes the hit.
System line: inverter gating and protection timing plus speed limits, shrinking the back-EMF "current source". This line acts fastest — shortening the current duration saves more magnet than lowering its amplitude.

The two most commonly compared options are "more inductance" and "higher Hcj". More Ld cuts I_sc proportionally, but the cost lands on the voltage budget: at 6000 r/min with p = 3 the electrical frequency is 300 Hz, and raising Ld from 0.30 mH to 0.40 mH gives X = 2π×300×0.0004 ≈ 0.75 Ω, i.e. about 226 V of reactance drop at 300 A peak (calculated value) — already close to the 230 V phase-voltage peak of a 400 V bus, leaving almost no field-weakening headroom at high speed. A higher Hcj does not touch the voltage budget; it costs magnet price and Br. In practice, do the voltage budget first, then choose the line.

#### Common variants (typology)

| Short type | Current path | Demag risk | Field signature |
|---|---|---|---|
| Terminal three-phase short | Three phases closed through an external short | High: large current, self-locked on the demag phase | Back-EMF down after the event, more current per torque |
| Phase-to-phase short | Two phases closed through the fault point | Medium-high, depends on fault resistance | Two abnormal phase currents, fuse operates |
| Turn-to-turn short | Local closed loop inside the winding | Local overheating that can spread to demag | Unbalanced phase resistance, heat concentrated locally |
| Earth fault | Winding to earth through the frame | Depends on the earthing point and system | Insulation resistance drops, earth-fault protection trips |

A second family follows magnet mounting: surface-mounted magnets face the air gap and the demag flux crosses them over its whole path, giving the highest risk at equal current; interior magnets have iron and bridges to share the flux, so the bridge must saturate before the magnet suffers — better demag resistance, but more leakage and higher process cost. By short-circuit process, steady-state shorts are judged by the I_sc ≈ ψf/Ld saturation value, while sudden shorts additionally take the 1.8–2.0 impulse factor and the decaying DC component.

#### Where the "pipe suddenly blocked" picture fails
A blocked pipe is a pressure transient, and the pipe recovers once released; short-circuit demag locks domains in reverse, and cooling does not undo it. The pipe's danger is a pressure peak; the magnet's danger is permanent damage left after the working point crosses the knee — two different kinds of "broken".

#### How to use the clauses
- GB/T 13560-2017 Sintered NdFeB permanent magnet materials covers the magnet side: irreversible flux loss, maximum operating temperature, grade families — "how hot can this magnet run" is answered here.
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors covers the test side: clause 6.3 open-circuit back-EMF (the before/after baseline), clause 7 locked-rotor, clause 12 pull-out torque, clause 15 other tests — "how to measure it" is answered here.
- GB/T 1029-2021 Test methods for three-phase synchronous machines, clause 11 "overcurrent and mechanical strength tests", is the method source for short-circuit-class overcurrent tests (the object is the three-phase synchronous machine; the exact test items and criteria are in the standard text).
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation covers the insulation side: H class 180 °C is the upper limit when picking the "worst temperature".
A typical misapplication: using the temperature-rise limits of GB/T 755-2025 Rotating electrical machines — Rating and performance to judge magnet demag. That standard governs winding insulation life; the magnet working point is not in its clauses.

Boundary: this card covers only the terminal three-phase short as a demag duty and what each of the three defense lines handles; controlled weakening in normal operation is [[field-weakening-concept]], magnetic-path means belong to t5, inverter protection timing to part 4, and post-fault diagnosis to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section view: the machine cut perpendicular to its axis, stator core and rotor core shown with hatch patterns in different directions, magnets as orange arcs on the rotor surface; the orange arrow is the magnet field pointing outward and the purple arrow is the demag field from the short-circuit current pointing inward, directly opposing it">
  <defs>
    <pattern id="hatch-342-st" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-342-rot" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-342-sh" width="4" height="4" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-5)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <circle cx="200" cy="100" r="76" fill="url(#hatch-342-st)" stroke="var(--gray-4)" stroke-width="2.2"/>
    <circle cx="200" cy="100" r="54" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.4"/>
    <circle cx="200" cy="100" r="50" fill="url(#hatch-342-rot)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <circle cx="200" cy="100" r="14" fill="url(#hatch-342-sh)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M176 58.4 A 48 48 0 0 1 224 58.4" fill="none" stroke="var(--orange)" stroke-width="8"/>
    <path d="M176 141.6 A 48 48 0 0 0 224 141.6" fill="none" stroke="var(--orange)" stroke-width="8"/>
    <line x1="200" y1="166" x2="200" y2="38" stroke="var(--text-2)" stroke-width="1" stroke-dasharray="6 4"/>
    <line x1="196" y1="68" x2="196" y2="44" stroke="var(--orange)" stroke-width="2"/>
    <path d="M196 41 L191.5 48 L200.5 48 Z" fill="var(--orange)"/>
    <line x1="204" y1="40" x2="204" y2="60" stroke="var(--purple)" stroke-width="2"/>
    <path d="M204 63 L199.5 56 L208.5 56 Z" fill="var(--purple)"/>
    <line x1="94" y1="42" x2="148" y2="50" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="12" y="38">Stator core</text>
    <line x1="44" y1="106" x2="174" y2="60" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="12" y="104">Magnet</text>
    <line x1="78" y1="164" x2="164.6" y2="135.4" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="12" y="170">Rotor core</text>
    <line x1="276" y1="30" x2="206" y2="42" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="276" y="22" fill="var(--purple)">Demag flux</text>
    <line x1="276" y1="70" x2="201" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="276" y="72" fill="var(--text-3)">d-axis</text>
    <text x="200" y="196" text-anchor="middle" font-size="12" fill="var(--text-2)">Short-circuit field opposes the magnet field</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Temperature × current; past the knee it is irreversible</text>
  </g>
</svg>
```

### 一句话
The purple arrow is the demag field from the short-circuit current, pointing straight against the magnet field shown by the orange arrow.

### 使用场景
**什么时候用**
- Design-review demag checks (worst temperature plus short-circuit combination)
- Joint design of inverter protection strategy and machine parameters
- Building expectations and safety assessment before a short-circuit test

**什么时候不用**
- Normal field weakening (controlled) — see [[field-weakening-concept|Field Weakening Concept]]
- The full magnet-selection method — t5 and t8
- Post-fault diagnosis and repair — t9's failure analysis

### 主线位置
当前: 2
标题: Grasp the principles
说明: The harshest demagnetizing duty: the short-circuit current's source and the three defenses

1. Trace the current —— back-EMF drives, inductance bounds
2. Know the danger —— d-axis demag stacked on heat
3. Lay the defenses —— parameter, magnetic path, system
4. Set the check —— the worst combination stays below the knee

### 容易混淆
- vs **Field-weakening operation**：weakening current is controlled and vanishes on removal; the short-circuit current is runaway and self-locked on the demag axis — the danger is loss of control, not only magnitude.
- vs **Phase-to-phase and turn-to-turn shorts**：winding-internal turn shorts are insulation-failure events (t4 and t9); this card covers terminal three-phase shorts as a demag duty.
- vs **"Shorts always kill magnets"**：with adequate margin and protection, a short circuit is survivable — passing the check means no fear-mongering needed.

### 选择题
The most effective body-side parameter for lowering the three-phase short-circuit current is?
- A. Larger winding inductance
- B. Smaller winding resistance
- C. Higher magnet Br
- D. A thicker frame
答案: A
解析: Steady short current is roughly back-EMF divided by impedance, and inductance dominates the impedance — larger inductance means a smaller short current (at the cost of a larger reactance drop and a tighter voltage budget, a global trade).

### 接下来学什么
- [[magnet-temperature-risk]] —— the joint temperature-demag risk revisited
- [[flux-barriers-and-bridges]] —— laying the magnetic-path defense, in t5
- [[failure-overview]] —— the short's place in the failure panorama, in t9

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials" (demag checks and knee margin): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 13560-2017 Sintered NdFeB permanent magnet materials: General Administration of Quality Supervision, Inspection and Quarantine / SAC, 2017 (terms irreversible flux loss and maximum operating temperature; Table B.1 maximum operating temperature; intrinsic-coercivity grade families)
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: AQSIQ / SAC, 2008 (6.3 open-circuit back-EMF; 7 locked-rotor; 12 pull-out torque; 15 other tests)
- GB/T 1029-2021 Test methods for three-phase synchronous machines: SAMR / SAC, 2021 (clause 11 overcurrent and mechanical strength tests)
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: AQSIQ / SAC, 2014 (H class 180 °C)