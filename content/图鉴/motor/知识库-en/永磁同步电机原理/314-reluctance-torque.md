## 314. Reluctance Torque

- id: `reluctance-torque`
- 主题: `t3`

### 你可能会说

> Put an asymmetric iron piece in a field and it turns to a posture of its own; an interior-PM rotor hides the same instinct. The rotor is not connected to any supply — where does this torque come from, and why is it not free?

### 是什么
Reluctance torque comes from the rotor's asymmetric magnetic path: the d-axis (direct axis, along the magnet flux) has high reluctance, the q-axis (quadrature axis, 90° electrical ahead of d) has low reluctance. The stator field tries to push flux into the least-reluctant path, pulling the rotor toward "flux on the q-axis". It coexists with magnet torque and cashes in through the product of id and iq: T_rel ∝ (Ld−Lq)·id·iq. It is not free: it is bought with current-angle freedom and limited by saturation and leakage.

### 别名
Reluctance term、Salience torque、The second torque、Reluctance torque component

### 正文分点

#### Start with an asymmetric iron piece
Put an iron bar or an asymmetric iron piece in a field and let go: it turns to the "easiest flux path" posture and stops. No winding, no current — the cause is the difference in reluctance between two directions. This instinct is the physical prototype of reluctance torque; a SynRM (synchronous reluctance machine) lives entirely on it.

Where the analogy fails: in a uniform field the iron piece stops at equilibrium and produces no average torque; a motor must keep the stator field ahead of the rotor so the "pull to align" persists.

#### Why an interior rotor is salient
An IPM rotor buries its magnets in the core. The magnets block the d-axis path (permeability close to air), so d-axis flux must cross a piece of magnet and sees high reluctance; the q-axis mostly stays in iron and sees low reluctance. The inductances differ: Ld is the d-axis inductance, Lq the q-axis inductance, both in henries (H); an interior machine usually has Ld < Lq, with a saliency ratio Lq/Ld of about 1.5–3. A surface machine glues magnets on the surface, the two directions have almost the same reluctance, Ld≈Lq, and the term is zero.

#### Negative id is the switch, β the dial
The magnet field is fixed on the d-axis; to use the salience, the resultant field must leave the d-axis — apply a negative id (the direct-axis demagnetizing component, in amperes, A). iq is the quadrature-axis current (in A), responsible for the main torque with the magnet flux. The angle by which the current vector leaves the q-axis is the current angle β (in degrees, °), positive toward −d: β=0° gives all iq, β=90° gives all −id. A larger β makes id more negative and the reluctance term larger, but it also gives up iq and lowers magnet torque. The angle of maximum net torque is maximum torque per ampere (MTPA), see [[current-angle-and-mtpa|Current Angle and MTPA]].

#### Gains and costs: not free
Gain: a little more torque for the same current, slightly lower copper loss, slightly higher efficiency. Three costs: first, it is bought with current-angle freedom — pushing id negative gives up part of iq, so magnet torque falls; second, strong salience usually comes with leakage and saturation, Ld and Lq drift with the operating point, and calibration gets harder; third, negative id raises voltage and squeezes the field-weakening margin. So the "free" bonus holds only when the current angle has room and the salience is well designed.

#### Who has it
Surface machines Ld≈Lq: the term is zero, nothing to exploit; interior machines Ld<Lq: a positive contribution only with negative id; the SynRM has no magnets and lives on it; the permanent-magnet-assisted synchronous reluctance machine (PMaSynRM) makes it the lead. Reluctance torque is the salient family's common currency.

#### Worked example: what negative id actually buys
Take p=4 (8 poles), ψf=0.06 Wb (typical), Ld=0.20 mH, Lq=0.45 mH (typical, drifting with rotor structure and saturation), and fix the current magnitude at |I|=126.5 A. Three ways to spend it:
- all iq (id=0, β=0°): T=1.5·4·0.06·126.5≈45.5 N·m, reluctance term zero;
- id=−40 A, iq=120 A (current angle β=arctan(40/120)≈18.4°): magnet term 1.5·4·0.06·120=43.2 N·m, reluctance term 1.5·4·(0.20−0.45)×10⁻³·(−40)·120≈7.2 N·m, total 50.4 N·m, reluctance share 14%;
- push β to the MTPA point (solving dT/dβ=0 gives β≈22° here): id≈−47 A, iq≈117 A, total ≈50.6 N·m.

Three readings: at the same 126.5 A, negative id beats all-iq by about 11% (45.5→50.4 N·m) — "not free, but worth buying"; the curve is flat near MTPA, so pushing from 18.4° to 22° earns only another 0.4%, which is why production mapping usually leaves 2°–3° of margin around MTPA instead of trimming for the last drop — calibration and angle errors cost more than the gain; and the size of the term is set entirely by the difference (Ld−Lq): with little salience, no amount of current-angle tuning extracts torque. Check: T=1.5p[ψf·iq+(Ld−Lq)·id·iq], with ψf·iq in Wb·A=N·m; Ld−Lq is negative and id negative, so their product is positive — an IPM needs negative id.

#### Magnitudes: Ld, Lq and saliency ratio
Typical magnitudes (they vary with power level, rotor structure and saturation; typical/calculated values): Ld and Lq 0.1–0.5 mH; difference |Ld−Lq| 0.1–0.4 mH; saliency ratio Lq/Ld 1.5–3 for interior machines, higher for synchronous reluctance machines (commonly 3–8, design dependent); reluctance share of rated torque commonly 15%–30% for interior machines, close to 100% for a SynRM. All three drift with current: the more negative id and the larger iq, the more saturated the core, and Lq usually falls faster than Ld, so part of the salience is eaten. Use saturated Ld and Lq (finite-element calculation or parameter identification) for the rated point, not the small-current linear values.

#### Checking against standards
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors: clause 6.3 no-load back-EMF measurement recovers ψf (conversion in [[torque-equation-psi-f-times-iq]]); chapter 7 locked-rotor test measures locked-rotor current and torque and can indirectly check torque capability at low speed and high current. The standard applies to line-start PM synchronous motors; inverter-fed adjustable-speed PMSMs may refer to it, with the scope as stated in the standard text.
- GB/T 18488-2024 Drive Motor System for Electric Vehicles judges system-level figures — peak torque, rated torque, efficiency map; the reluctance contribution lives inside those numbers and is not listed separately; limits and test conditions are as stated in the standard text.
- Ld and Lq are not a directly assessed national-standard quantity, and current standards have no "saliency ratio" clause; the two numbers come from the manufacturer's finite-element calculation, parameter identification, or back-calculation from load tests, so quote them with their basis (calculated / identified / measured).
- Counter-example: using GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines for type tests of a PM machine is a mismatch — the standard does not apply to synchronous machines without a DC excitation winding, and items such as excitation current and excitation-winding resistance have no counterpart in a PMSM.

#### Failure modes and field criteria
Four mechanisms, each with a signal on site:
1. Saturated flux bridges and excess leakage. The design expected (Ld−Lq) to earn 20%, but identified Lq/Ld sits clearly below design and torque at the same current is 5%–10% below the calculation (an engineering threshold that varies by manufacturer and operating point), more visible at high speed and high current. Criterion: torque 5%–10% low at the same condition, and Lq falling with iq faster than the design predicted; at teardown the flux bridges show local overheating discoloration.
2. Wrong id sign or wrong current-angle calibration inverts the term. Symptom: "negative id makes torque drop", or low torque at the same current with high copper loss and temperature rise. Criterion: on an IPM (Ld<Lq) an id step should raise torque; if it lowers torque, the sign convention or angle calibration is wrong (mixing equal-amplitude and equal-power transforms produces the same symptom).
3. Magnet demagnetization mistaken for insufficient salience. When back-EMF is more than 5% below delivery and the same torque needs more iq, both the magnet term and the reluctance term shrink — do not stare only at salience; criteria and handling in [[magnet-temperature-risk]].
4. The reluctance bonus disappears in the field-weakening region. At high speed the negative id is conscripted by the voltage limit to weaken flux rather than to make torque; symptom: gain at low speed, none at high speed, and in the extreme field-weakening runaway with torque collapse. Voltage limits in [[voltage-equation-and-emf-limit]].

#### Common variants (typology)
| Machine | Rotor structure | Ld vs Lq | Reluctance share (typical) | Saliency Lq/Ld (typical) | Typical use | Common pitfall |
|---|---|---|---|---|---|---|
| SPM surface-mounted | magnets glued on the rotor surface | Ld≈Lq | ≈0 | ≈1 | servos, low-speed direct drive | plugging the IPM formula in invents a torque term |
| IPM single-layer | one row of buried magnets | Ld<Lq | 15%–30% | 1.5–2.5 | traction, wide-speed drives | saturated flux bridges eat the salience |
| IPM V / double-V | V-shaped or double-V magnets | Ld<Lq, stronger salience | 20%–35% | 2–3 | high torque density | more leakage and harder manufacturing |
| SynRM | multi-layer flux barriers, no magnets | Ld≪Lq | ≈100% | 3–8 | efficient pumps, fans | low power factor, needs an inverter |
| PMaSynRM | flux barriers plus a little magnet | Ld<Lq | dominant, magnet term auxiliary | 2.5–5 | efficient adjustable-speed drives | both magnet and reluctance parameter sets need calibration |

Boundary: this card covers only where reluctance torque comes from, how it is switched on and what it costs; the optimal current angle is in [[current-angle-and-mtpa]], the structural origin of salience is back in [[interior-pm-rotor-salience]], and flux barriers and bridges are in t5; magnet-demagnetization criteria are in [[magnet-temperature-risk]] and voltage limits and field weakening in [[voltage-equation-and-emf-limit]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Reluctance torque, orthographic projection along the shaft axis: interior rotor seen face-on, d-axis on the magnet N pole and q-axis 90 degrees electrical ahead; current vector Is leans toward negative d, with negative id and positive iq; the note on the right gives the sign condition for the reluctance term (Ld−Lq)·id·iq">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="150" cy="108" r="54" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="150" cy="108" r="12" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="110" y="98" width="24" height="20" rx="3" fill="var(--purple)" opacity=".85"/>
  <rect x="166" y="98" width="24" height="20" rx="3" fill="var(--orange)" opacity=".85"/>
  <text x="104" y="126" text-anchor="end" fill="var(--purple)">S</text>
  <text x="196" y="126" fill="var(--orange)">N</text>
  <line x1="150" y1="108" x2="240" y2="108" stroke="var(--purple)" stroke-width="2" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--purple)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(240 108) rotate(0)"/>
  <text x="244" y="126" fill="var(--purple)">d-axis</text>
  <line x1="150" y1="108" x2="150" y2="38" stroke="var(--green)" stroke-width="2" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--green)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(150 38) rotate(-90)"/>
  <text x="150" y="30" text-anchor="middle" fill="var(--green)">q-axis</text>
  <line x1="150" y1="108" x2="98" y2="56" stroke="var(--brand)" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(98 56) rotate(-135)"/>
  <text x="86" y="52" text-anchor="end" fill="var(--brand)">Is (A)</text>
  <line x1="150" y1="108" x2="98" y2="108" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="94" y="104" text-anchor="end" fill="var(--purple)">id&lt;0 (A)</text>
  <line x1="150" y1="108" x2="150" y2="56" stroke="var(--green)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="156" y="64" fill="var(--green)">iq&gt;0 (A)</text>
  <path d="M150 80 A28 28 0 0 0 130 88" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
  <text x="136" y="72" text-anchor="middle" fill="var(--orange)">β</text>
  <rect x="288" y="58" width="102" height="100" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="294" y="80" fill="var(--text-2)">Reluctance term</text>
  <text x="294" y="100" fill="var(--text-2)">(Ld−Lq)·id·iq</text>
  <text x="294" y="124" fill="var(--orange)">needs id&lt;0</text>
  <text x="294" y="146" fill="var(--text-3)">Ld, Lq: H</text>
  </g>
</svg>
```

### 一句话
Flux prefers the low-reluctance q-axis; the term turns positive only with negative id.

### 演示注解

Figure note: Orthographic projection along the shaft axis. The centre is the shaft, the outer circle the rotor core, and the purple and orange rectangles are the two magnets; the purple arrow is the d-axis (on the magnet N pole) and the green arrow the q-axis (90° electrical ahead); the blue vector Is leans toward negative d, the dashed lines split it into id<0 and iq>0 components, and the small orange arc marks the current angle β; the box on the right gives the reluctance-term expression and its sign condition.

### 使用场景
**什么时候用**
- Estimating an IPM's torque and efficiency gains (the reluctance share)
- Designing current-angle strategy and grounding MTPA in physics
- Reviewing saliency-ratio (Lq/Ld) metrics in proposals

**什么时候不用**
- Surface-machine control — zero salience, plain amplitude control
- Cogging torque — present with no current, its own card
- SynRM rotor structure design — t5 and its structure cards

### 主线位置
当前: 2
标题: Grasp the principles
说明: Seventh card: the torque equation's second term explained alone, pricing the salient family's common currency

1. Meet the instinct —— iron turns toward the easy path
2. Find the switch —— negative id activates the term
3. Weigh gains —— more torque per ampere, paid in current angle and saturation
4. Split the family —— none in SPM, bonus in IPM, staple of SynRM

### 容易混淆
- vs **Magnet torque**：the magnet term ∝ ψf·iq ignores salience; the reluctance term ∝ (Ld−Lq)·id·iq is fully independent — addable, each with its own sign bookkeeping.
- vs **Cogging torque**：cogging is the magnet-slot positioning torque (no current); reluctance torque needs current — both "extra torques" with different origins.
- vs **Hysteresis torque**：the tiny torque from hysteresis loss (self-start cases) — a different mechanism and magnitude altogether.

### 选择题
For an IPM's reluctance torque to contribute positively, what sign should the d-axis current id take?
- A. Positive id (magnetizing)
- B. Negative id (demagnetizing)
- C. Either
- D. Only iq matters
答案: B
解析: The term ∝ (Ld−Lq)·id·iq with Ld−Lq negative for an IPM, so only negative id gives a positive contribution; positive id magnetizes, pushes voltage, and loses.

### 接下来学什么
- [[current-angle-and-mtpa]] —— how to find the optimal current angle
- [[interior-pm-rotor-salience]] —— back to salience's structural origin
- [[flux-barriers-and-bridges]] —— how t5's barriers build the salience

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 rotor magnetic-circuit structures, §6.4 magnetic-circuit analysis; Ch. 7 "Adjustable-Speed PM Synchronous Motors" §3 dq-axis model of the sine-wave PMSM: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, issued 2008-12-31, implemented 2009-11-01 (clause 6.3 no-load back-EMF measurement; chapter 7 locked-rotor test)
- GB/T 18488-2024 Drive Motor System for Electric Vehicles, State Administration for Market Regulation and Standardization Administration of China, 2024 (implemented 2024-05-28)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, State Administration for Market Regulation and Standardization Administration of China, 2021 (scope excludes synchronous machines without a DC excitation winding)
