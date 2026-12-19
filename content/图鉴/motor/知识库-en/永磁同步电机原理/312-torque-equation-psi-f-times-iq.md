## 312. Torque Equation

- id: `torque-equation-psi-f-times-iq`
- 主题: `t3`

### 你可能会说

> Two magnets a few millimeters apart already give that "want to turn" pull when you push them. Put that pull on a shaft — why does more current mean more torque?

### 是什么
Torque comes from two accounts: how much flux linkage the magnets have stored in the winding (ψf), and how much of the winding current is pushing sideways (iq). The first is not a geometric thickness; it is the per-pole flux referred to the winding by its turns. The second is the part of the current that actually pushes across the field. Multiply the two, then apply the three-phase and pole-pair factors, and you have the shaft torque. The formula comes later — first see what each account is.

### 别名
Electromagnetic torque equation、Torque formula、T=ψf·iq、dq torque equation

### 正文分点

#### Start with one conductor
The gap has flux density B (T); a conductor of length L (m) in a slot carries current I (A); when the two are perpendicular the force is F = B·I·L (N) — B is the gap flux density, I the conductor current, L the conductor length in the field; the moment arm r is in m. The force points along the tangent of the circle and acts at radius r, so its contribution to the shaft is F×r (see [[torque-generation-basics|How Torque Is Produced]]). The direction of F follows the left-hand rule (motor convention): four fingers point along the current, the field lines enter the palm, and the thumb gives the force. A motor's job is to add up F×r over many conductors.

#### Split the current into two roads
The winding current is a vector and can sit at any angle relative to the magnet field. Splitting it into two roads is simplest: one along the field, called id (direct-axis current), which only changes the field strength and does not directly produce the main torque; one across the field, called iq (quadrature-axis current), which is entirely used for pushing and produces torque. In plain words, iq is "how much current is pushing sideways", in amperes (A). A surface-mounted machine gives maximum torque with all current in iq; an interior machine also keeps some negative id to earn reluctance torque (see [[current-angle-and-mtpa|Current Angle and MTPA]]).

The green dot in the conductor in the top slot of the figure shows only the direction of the whole current I (out of the page); it is not iq itself. iq is the part of that current pushing sideways in the dq frame.

#### Two symbols: ψf and iq
ψf is the permanent-magnet flux linkage, in webers (Wb). It is not a geometric thickness of the magnet; it is the per-pole flux referred to each phase winding by its turns: ψf = flux per pole × series turns per phase × winding factor. The flux per pole is in Wb, while turns and the winding factor are dimensionless, so the product is still in Wb. A stronger magnet, more turns, a smaller gap all raise ψf; the orange magnet in the figure supplies this number.

iq is the sideways-pushing current above, in amperes (A); it is a component of this current in the dq frame, not a separate arrow in the figure.

Multiply the two and check the units first: Wb × A = (V·s) × A = W·s = J = N·m, exactly torque. This uses 1 Wb = 1 V·s — the flux linked by 1 V of induced voltage sustained for 1 second. The physics also lines up: a larger flux linkage lets the same sideways current grip more force; with either one missing, torque is zero. So write one step, T = ψf × iq, and leave the factors for the next step.

This card adds only ψf and iq. id is the other half of the same current, also in amperes (A); p is the pole-pair count (see [[pole-pairs-in-pmsm|Pole Pairs in a PMSM]]); Ld and Lq are the inductances along d and q, in henries (H) (defined in [[dq-axes-concept|d-Axis and q-Axis]]).

#### Where 3/2 and p come from
3/2 is the resultant factor for a symmetric three-phase winding: when the dq transform is defined with equal amplitude (dq currents taken as phase-current peaks), the three phases together contribute 3/2; with the equal-power transform the factor becomes 1 and the current definition changes with it. The two are not contradictory — check which convention a formula uses before comparing.

p is the pole-pair count, countable in the figure as "how many N poles there are". The step above gives the torque of one pole pair; the real shaft torque multiplies by p. Electrical angle = mechanical angle × p; so one electrical revolution turns the mechanical angle by only 1/p.

#### The second term is the iron trying to "line up"
When the rotor's d and q directions have different reluctance (interior type), flux prefers the low-reluctance road and drags the iron toward alignment — this is reluctance torque, written (Ld−Lq)×id×iq. It appears only when id is non-zero, and its sign matters: in a conventional interior machine the magnets are buried in the rotor and block the d-axis path, so d-axis flux must cross a piece of magnet (permeability close to air); the d-axis inductance is therefore smaller and the q-axis inductance larger, Ld < Lq, so Ld−Lq is negative. A negative id then gives positive torque; reverse the sign and the term subtracts instead of adding. Details in [[reluctance-torque|Reluctance Torque]].

A surface-mounted machine has magnets on the surface, so the d and q directions have almost the same reluctance (Ld≈Lq); the second term vanishes and the expression reduces to T = (3/2)·p·ψf·iq — torque strictly proportional to iq. That is one reason servos favour surface machines: one less variable to control.

Putting both terms together gives the complete torque equation: T = (3/2)·p·[ψf·iq + (Ld−Lq)·id·iq].

The "field thickness" picture needs a discount: the field is not a slab with a thickness; it is continuously distributed across the gap and changes with rotor position. ψf is an equivalent value obtained by referring that distribution to the winding turns, not a measured geometric thickness.

#### Worked example: a 21 kW, 4-pole-pair interior machine
Take p=4 (8 poles), ψf=0.06 Wb, Ld=0.20 mH, Lq=0.45 mH (the last three are typical values that vary with power level and rotor structure; where Ld and Lq come from is covered in [[reluctance-torque|Reluctance Torque]]). Let the machine run at iq=150 A and id=−60 A (a current angle of about 21.8°, leaning from the q axis toward negative d):
- main torque 1.5×4×0.06×150 = 54.0 N·m;
- reluctance torque 1.5×4×(0.20−0.45)×10⁻³×(−60)×150 = +13.5 N·m;
- total 67.5 N·m, with the reluctance term at 20%.

Units check: ψf×iq is Wb×A = V·s×A = W·s = J = N·m, as it should be. Now the current and speed: the current magnitude is |I| = √(60²+150²) ≈ 161.6 A, so torque per ampere is 67.5/161.6 ≈ 0.42 N·m/A (including the reluctance contribution; with id=0 the number is 1.5·p·ψf = 0.36 N·m/A). At 3000 r/min the mechanical power is P = T·2πn/60 = 67.5×314.2 ≈ 21.2 kW.

There is a trade-off hidden in these numbers: at the same 161.6 A magnitude, giving all of it to iq yields only 1.5×4×0.06×161.6 ≈ 58.2 N·m; keeping 60 A of negative id earns about 9.3 N·m more (+16%). The price is a current angle that must follow the operating point, and a d-axis current that consumes part of the voltage margin — exactly the problem [[current-angle-and-mtpa|Current Angle and MTPA]] solves.

#### Magnitudes and the temperature caveat
Magnitudes used in first-pass sizing (typical values; they vary with power level, cooling and magnet grade): ψf 0.05–0.15 Wb; Ld and Lq 0.1–0.5 mH; Kt = 1.5·p·ψf about 0.2–0.5 N·m/A; Ke about 10–30 V/krpm (line back-EMF RMS convention; conversion in [[kt-and-ke-constants|Kt and Ke Constants]]). ψf is not a constant: magnet grades are designated under GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnet Materials, and the actual remanence and coercivity values must be taken from the standard text and the supplier datasheet. The remanence temperature coefficient of NdFeB is typically about −0.11%/°C (grade dependent), so a 50–110 K magnet temperature rise lowers ψf by 5%–12%. A torque measured cold therefore cannot be used as a hot rating — the same torque needs more iq when hot, and that extra current heats the magnets further (mechanism in [[magnet-temperature-risk|Magnet Temperature Risk]]).

#### Checking against standards
The torque equation itself has no clause in a national standard — it is a basic machine-theory relation. But both quantities in it can be checked against standard tests:
- ψf: GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, clause 6.3 "no-load back-EMF measurement", measures the no-load phase back-EMF at a known speed; convert back with ψf = √2·E_phase/(2π·f_e), where f_e = p·n/60. Example: p=4 at 1000 r/min gives f_e≈66.7 Hz; a measured phase back-EMF of 17.8 V RMS has a peak of 25.2 V, the electrical angular speed is ω_e=2πf_e≈418.9 rad/s, and ψf≈25.2/418.9≈0.060 Wb — consistent with the worked example above.
- Current–torque relation: clause/chapter 7 "locked-rotor test" of the same standard measures locked-rotor current and torque. The standard applies to line-start permanent-magnet synchronous motors; inverter-fed PMSMs may refer to it — the exact scope is as stated in the standard text.
- For traction drive systems, GB/T 18488-2024 Drive Motor System for Electric Vehicles sets requirements on peak torque, rated torque and torque response; the limits and test conditions are as stated in the standard text.

Conversely, using GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines for type tests of a PM machine is a common mismatch: that standard does not apply to synchronous machines without a DC excitation winding, so ψf and id have no "excitation" counterpart and the measured excitation current has no physical meaning. Check the scope before choosing a test standard.

#### Failure modes and field criteria
Even with the equation right, measurements may disagree on site. Three common cases:
1. Demagnetization (ψf has dropped). Symptoms: no-load back-EMF at a given speed is lower than at delivery, and the same torque needs visibly more iq with a higher temperature rise. Criterion: re-measure the no-load back-EMF per GB/T 22669-2008 clause 6.3; a converted ψf or Ke more than 5% below the delivery or same-model baseline is a demagnetization suspect, to be located together with magnet temperature history and short-circuit events (mechanisms in [[magnet-temperature-risk|Magnet Temperature Risk]] and [[short-circuit-demag-protection|Short-Circuit Demagnetization Protection]]).
2. Magnetic saturation. At large iq the T–iq curve bends and its slope falls. Criterion: measured torque 5%–10% below the value calculated above at the same current (an engineering threshold that varies by model), or Lq falling clearly with current; adding more iq then buys less and less torque while copper loss grows with the square of current.
3. Mixed conventions. The equal-amplitude and equal-power dq transforms differ by a factor 1.5 in torque (3/2 versus 1). The symptom is a systematic 50% (or 33%) gap between the calculation sheet and the dynamometer that follows the machine — not a fault: align the current definitions and the Kt convention first.

One more trap: current-sensor offset or rotor-angle error makes the measured id and iq differ from the true ones, showing up as "low torque at the same current plus large torque ripple"; calibration and criteria belong to [[position-sensing-and-synchronism|Position Sensing and Synchronism]].

#### Common variants (typology)
The same physical relation is written differently across machine types and conventions; check which set a formula uses before comparing:

| Form / machine | Torque expression | Second term | Typical use | Pitfall |
|---|---|---|---|---|
| Equal-amplitude dq (this card) | T = 1.5p[ψf iq + (Ld−Lq)id iq] | present | mainstream control and simulation | dropping 3/2 makes torque one third low |
| Equal-power dq | T = p[ψf iq + (Ld−Lq)id iq] | present | some simulation libraries and academic derivation | mixing it with equal-amplitude gives a 1.5× error |
| Surface-mounted SPM | T = 1.5pψf iq | zero | servos, low-speed direct drive | using the interior formula adds a phantom term |
| Interior IPM | both terms | present, often 15%–30% | traction, wide-speed drives | a sign slip on id makes the term subtract |
| Trapezoidal BLDC (120° conduction) | different factor from the sine machine | — | fans, appliances | plugging in 1.5pψf is wrong (waveform in [[back-emf-waveform-sine-vs-trapezoid|Back-EMF Waveform: Sine vs Trapezoid]]) |

Boundary: this card covers the torque equation only; the reluctance term is expanded in [[reluctance-torque]], the geometric definition of the d and q axes in [[dq-axes-concept]], the current angle and maximum-torque-per-ampere in [[current-angle-and-mtpa]], the conversion between torque and back-EMF constants in [[kt-and-ke-constants]], and controller implementation in part 4.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section showing where torque comes from (cut perpendicular to the shaft axis): outer stator core and inner rotor core are distinguished by two hatch directions, with the air gap left blank; two permanent magnets are embedded in the rotor, a conductor in the top slot takes the tangential electromagnetic force F, the moment arm r runs from the shaft centre to that conductor, and torque T acts about the shaft centre">
  <defs>
    <pattern id="hatch-312-st" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-312-rt" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
  <circle cx="150" cy="112" r="96" fill="url(#hatch-312-st)" stroke="var(--gray-4)" stroke-width="2.2"/>
  <circle cx="150" cy="112" r="78" fill="var(--surface)"/>
  <circle cx="150" cy="112" r="78" fill="none" stroke="var(--text-2)" stroke-width="2.4"/>
  <g fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.2">
    <rect x="144" y="18" width="12" height="18"/>
    <rect x="144" y="18" width="12" height="18" transform="rotate(60 150 112)"/>
    <rect x="144" y="18" width="12" height="18" transform="rotate(120 150 112)"/>
    <rect x="144" y="18" width="12" height="18" transform="rotate(180 150 112)"/>
    <rect x="144" y="18" width="12" height="18" transform="rotate(240 150 112)"/>
    <rect x="144" y="18" width="12" height="18" transform="rotate(300 150 112)"/>
  </g>
  <circle cx="150" cy="112" r="60" fill="url(#hatch-312-rt)" stroke="var(--text-2)" stroke-width="2"/>
  <rect x="100" y="92" width="16" height="40" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.4"/>
  <rect x="184" y="92" width="16" height="40" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.4"/>
  <circle cx="150" cy="112" r="18" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="150" y="116" text-anchor="middle" font-size="12">Shaft</text>
  <line x1="150" y1="112" x2="150" y2="34" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <circle cx="150" cy="29" r="4" fill="var(--green)"/>
  <line x1="156" y1="29" x2="214" y2="29" stroke="var(--red)" stroke-width="2.6" stroke-linecap="round"/><path d="M -5.2 -4.68 L 5.2 0 L -5.2 4.68" fill="none" stroke="var(--red)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(214 29) rotate(0)"/>
  <path d="M163 90 A 26 26 0 0 1 172 127" fill="none" stroke="var(--purple)" stroke-width="2.4"/>
  <path d="M -5.2 -4.68 L 5.2 0 L -5.2 4.68" fill="none" stroke="var(--purple)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(172 127) rotate(125)"/>
  <text x="150" y="12" text-anchor="middle">Conductor I (out of page)</text>
  <line x1="150" y1="15" x2="150" y2="24" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="252" y="28">Stator core</text>
  <line x1="248" y1="32" x2="220" y2="46" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="252" y="74">Magnet</text>
  <line x1="248" y1="78" x2="200" y2="96" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="157" y="50">r</text>
  <text x="218" y="33" fill="var(--red)">F</text>
  <text x="252" y="168">T (torque)</text>
  <line x1="248" y1="164" x2="172" y2="128" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Magnet field pushes the conductor (force F); F times the arm r gives torque T.

### 演示注解

Figure note: Cross-section (cut perpendicular to the shaft axis). Two hatch directions and spacings distinguish stator core from rotor core, and the air gap is left blank; the green dot is the conductor section (current out of the page), the red arrow F is the tangential electromagnetic force on it, and the purple arc T is the torque that F forms about the shaft centre.

### 使用场景
**什么时候用**
- Estimating torque capability from ψf, Ld, Lq in design reports
- Seeing why control splits the current into id and iq
- Reviewing proposal metrics like "reluctance-torque share"

**什么时候不用**
- Cogging torque — the currentless positioning torque with its own card
- Controller implementation (current loops, transforms) — part 4
- Transients and dynamic simulation — the full dq model and field analysis

### 主线位置
当前: 2
标题: Grasp the principles
说明: The topic's core card: t2's physical chain condensed into a design formula, the confluence of all cards

1. Force first —— one conductor F = B·I·L
2. Then the arm —— F times r makes torque
3. Split the current —— iq for main torque, id for field and reluctance torque
4. Add the factors —— what 3/2 and p each do
5. Add the second term —— reluctance torque of interior machines

### 容易混淆
- vs **F = BIL (single conductor)**：that is the microscopic step; the torque equation is the macroscopic ledger over three phases and all windings, after the pole-pair factor.
- vs **The reluctance term's sign**：an interior machine's d-axis crosses the magnets and Ld < Lq, so Ld−Lq is negative and yields positive torque only with negative id; a sign slip makes the term "pay instead of earn".
- vs **The power equation**：P = T·ω is another ledger; the torque equation owns T alone — never mix power factors in.

### 选择题
A surface-mounted PMSM (Ld≈Lq) keeps its current magnitude fixed but changes from "all iq" to "half id, half iq". What happens to torque?
- A. Almost unchanged
- B. Roughly halves
- C. Roughly doubles
- D. Falls to zero
答案: B
解析: See "Split the current into two roads" and "The second term is the iron trying to line up": with Ld≈Lq the second term is zero, and only the sideways half of the current produces torque; the magnitude is unchanged but iq halves, so torque is about half. This is the most direct consequence of "iq makes torque, id manages the field".

### 接下来学什么
- [[reluctance-torque]] —— the second term, explained on its own
- [[dq-axes-concept]] —— the geometric definition and division of d and q
- [[current-angle-and-mtpa]] —— how the same current is angled for maximum torque

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors" §3 (dq-axis mathematical model of the sine-wave PMSM): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Appendix B "Electromagnetic Torque" §B.1 (forces on current-carrying conductors and ferromagnetic bodies in a magnetic field): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, issued 2008-12-31, implemented 2009-11-01 (clause 6.3 no-load back-EMF measurement; chapter 7 locked-rotor test)
- GB/T 18488-2024 Drive Motor System for Electric Vehicles, State Administration for Market Regulation and Standardization Administration of China, 2024 (implemented 2024-05-28)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, State Administration for Market Regulation and Standardization Administration of China, 2021 (scope excludes synchronous machines without a DC excitation winding)
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnet Materials, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017
