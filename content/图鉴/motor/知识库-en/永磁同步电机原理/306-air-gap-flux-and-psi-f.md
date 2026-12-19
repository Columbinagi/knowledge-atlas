## 306. Air-Gap Flux and Flux Linkage

- id: `air-gap-flux-and-psi-f`
- 主题: `t3`

### 你可能会说

> The design sheet says “ψf = 0.08 Wb”. That number is neither a magnet dimension nor a winding resistance — where is it actually measured from?

### 是什么

Sweep a gauss meter along the air gap and the flux density is not uniform: densest facing the magnet centre, thinnest near the inter-pole gap. Adding the density under one pole gives the total flux that pole sends across the gap; those flux lines then link the stator winding turn by turn and become the ψf on the design sheet. So ψf is not a property of the magnet alone — it is what magnet, gap and winding produce together. It deserves its own card because the machine's torque coefficient and back-EMF coefficient both derive from this single number — the next two cards merely substitute it into the torque and voltage equations.

### 别名
PM flux linkage、ψf、Linked flux、Permanent-magnet linkage

### 正文分点

#### First measure the gap density
Put a gauss meter in the gap: the reading peaks facing the magnet centre and falls toward the pole boundary. Take the average under one pole as the gap flux density Bg, in teslas (T). Multiply by the area that pole faces and you get the per-pole flux Φ, in webers (Wb) — in plain words “how much flux this pole sends into the gap”. This is where t2's magnetic-circuit account ends; this card picks up.

That pole area is not the magnet surface but the pole-pitch area on the gap cylinder: A = πDL/(2p), where D is the gap diameter and L the stack length (both in metres) and p the pole-pair number. Three numbers in the dimensional chain set Bg: gap length δ, typically 0.5–1.0 mm; magnet thickness, typically 2–5 mm; and the saturation level set by tooth width and yoke thickness (all typical values, machine-dependent). Closing δ from 0.8 mm to 0.5 mm raises Bg by roughly 10%–20% (an estimate; thinner magnets are more sensitive), at the price of tighter assembly tolerances, rotor eccentricity and a higher risk of rubbing. None of these are standard-mandated numbers — they are degrees of freedom in the magnetic-circuit design.

#### From one pole's flux to per-phase linkage
The stator tooth carries a winding; flux crossing the tooth links the winding turn after turn. Let the series turns per phase be N (unit: turn), then multiply by a winding factor kw below 1 — dimensionless, because short pitching and distributed coils keep the turns from lining up perfectly and discount the flux they catch. The per-phase PM flux linkage ψf, in webers (Wb), is in plain words “how much magnet flux each phase winding has caught in total”, written ψf = per-pole flux Φ × series turns per phase N × winding factor kw. Units: Wb × 1 × 1 = Wb. This is the amplitude convention of the per-phase fundamental linkage — “convention” here means the choice of basis: the fundamental amplitude, harmonics excluded; switch to another basis (such as RMS) and the formula gains a constant.

Worth remembering the magnitude of kw: distributed windings typically 0.92–0.96, concentrated windings typically 0.85–0.92 (typical values). So for the same Φ and N, a concentrated winding inherently catches a few percent less flux, in exchange for a short end turn and lower copper loss. Integer turns also make ψf discrete: each extra turn jumps ψf by about Φ·kw, roughly 6.6 mWb, an 8% step in the example below — coarse adjustment comes from turns, fine adjustment from magnet thickness and gap.

#### A worked example: where 0.080 Wb comes from
Take a 6-pole (p = 3) sample machine with gap diameter D = 160 mm, stack length L = 105 mm, average gap density Bg = 0.81 T, 12 series turns per phase and kw = 0.93. First the pole-pitch area: A = π×0.160×0.105/6 = 8.80×10⁻³ m². Per-pole flux Φ = 0.81×8.80×10⁻³ = 7.13 mWb. Hence ψf = 7.13×10⁻³×12×0.93 = 0.0796 Wb, rounded to 0.080 Wb on the design sheet.

Convert it into two coefficients: torque constant Kt = 1.5·p·ψf = 1.5×3×0.0796 = 0.358 N·m/A (newton-metres per ampere of peak current); back-EMF constant in line-to-line RMS per 1000 r/min, Ke = √(3/2)·p·ψf·(2π×1000/60) = 1.2247×3×0.0796×104.72 ≈ 30.6 V/krpm (volts of line voltage per thousand rpm). Both come from the same source; the ratio is fixed at about 85.5 V/krpm per 1 N·m/A (three-phase sinusoidal, line-to-line RMS convention). Leave the convention unstated and this number shifts by √2 or √3 — the detail belongs to [[kt-and-ke-constants]].

Back-calculation is just as common: for a target Kt = 0.35 N·m/A, ψf = 0.35/(1.5×3) = 0.0778 Wb, so N = 0.0778/(7.13×10⁻³×0.93) ≈ 11.7, rounded to 12 turns; 11 turns would give ψf = 0.0729 Wb and Kt = 0.328 N·m/A. One turn is an 8% torque step, which is why prototypes usually fix the turns first and trim with magnet thickness afterwards.

The voltage side is equally computable: on a 400 V bus in the linear SVPWM region, the phase-voltage peak ceiling is about Udc/√3 = 231 V. At 6000 r/min the phase back-EMF peak is e = p·ψf·ωm = 3×0.0796×628.3 = 150 V, still with headroom; around 9200 r/min e reaches 231 V (an estimate ignoring resistance and inductance drops), and in practice the ceiling arrives one or two tenths earlier because of those drops and modulation margin. Beyond that point the drive must field-weaken or the design must use a smaller ψf (see [[voltage-equation-and-emf-limit]] and [[field-weakening-concept]]).

#### Four movable knobs, and what each one costs
Four things set ψf, and each has a backlash:
- Magnet grade and thickness: the grade sets remanence Br and coercivity Hcj, the thickness sets the operating point. A thicker magnet raises both gap density and demagnetization withstand, but magnet cost, leakage, cogging torque and rotor inertia all rise.
- Gap length δ: closing δ directly lifts Bg, but tolerances, eccentricity, rubbing and electromagnetic noise rise; the typical 0.5–1.0 mm window is squeezed out of exactly that trade.
- Series turns per phase N: ψf is proportional to N, and back-EMF and voltage demand rise with it; slot fill, end-turn length and copper loss change too, and N moves only in integer steps.
- Winding factor kw: short pitching and distribution suppress harmonics and make the back-EMF more sinusoidal, at a small cost in kw; concentrated windings do the reverse. The trade is waveform quality versus copper loss and manufacturability.
Turn those costs into one number: 20% less ψf needs 25% more current for the same torque and raises copper loss by about 56% (I²R, ignoring the temperature change); 20% more ψf raises the same-speed back-EMF by 20% and hits the voltage ceiling earlier on the high-speed end.

#### Why ψf is the central trade variable
Torque constant Kt = 1.5pψf and back-EMF E ∝ pψfω: raise one and the other rises too, with no free single-objective optimum. The design point is squeezed between two forces — low-speed high torque wants more linkage, the high-speed voltage ceiling wants less. Base speed (the speed at which the voltage ceiling is first reached) can be estimated as n_b ≈ (Udc/√3)/(p·ψf)·60/(2π): with 400 V, p = 3 and ψf = 0.0796 Wb from above, n_b ≈ 9200 r/min (calculated value, drops ignored); raise ψf to 0.12 Wb and the same bus only reaches about 6100 r/min. That is the arithmetic version of “change ψf and both force and speed change together”.

#### When it changes: temperature, saturation, demagnetization
Rising temperature lowers magnet remanence and ψf reversibly: the Br temperature coefficient of NdFeB is about −0.11%/K (typical value, grade-dependent), so a magnet going from 20 ℃ to 120 ℃ loses about 11% of ψf; holding the same torque then needs about 12% more current and raises copper loss by about 25% (1.12²). Design margin is held at the worst operating point, not at a room-temperature bench value.
Severe demagnetization makes the drop permanent. Field criteria: back at the same magnet temperature and speed, the line voltage measured by back-driving is more than 5% below the factory baseline, the current for the same torque has risen noticeably (a common engineering recheck line is 10%), and the three-phase open-circuit line voltages are unbalanced by more than 2% (an empirical threshold; public standards give no unified figure). All three together point to local demagnetization or an inter-turn short — see [[magnet-temperature-risk]]. Saturation takes another route: at high current the teeth and yoke saturate and the effective ψf falls a few percent with operating point, confirmed by load-test back-calculation or field analysis.

#### How standards and handbooks are used here
ψf is not a rated value in any standard; standards govern how to measure and how to judge:
- Measurement: GB/T 22669-2008《三相永磁同步电动机试验方法》 Test procedures for three-phase permanent magnet synchronous machines, Clause 6 (no-load test) gives the no-load procedure; the back-EMF (open-circuit voltage) measurement falls under its “other tests” category, exact clauses per the standard text. GB/T 1029-2021《三相同步电机试验方法》 Test procedures for three-phase synchronous machines, Clause 6 (general tests) and Clause 14 (tests to determine parameters) also support parameter back-calculation.
- Thermal judgement: GB/T 755-2025《旋转电机 定额与性能》 Rating and performance of rotating electrical machines sets temperature-rise limits by insulation class; the commonly used resistance-method limits are 80 K for class B, 105 K for class F and 125 K for class H, per the standard text. It constrains how hot the magnet may get, and with it the reversible ψf drop and demagnetization margin.
- Material: GB/T 13560-2017《烧结钕铁硼永磁材料》 Sintered neodymium iron boron permanent magnet materials defines the grade system (graded by remanence, coercivity and so on; specific grade values per the standard text) — check it before the supplier curves when choosing a grade.
- Automotive: GB/T 18488-2024《电动汽车用驱动电机系统》 Drive motor system for electric vehicles, Clause 5.2 specifies how input/output characteristics are declared and Clause 6.3 how they are measured; Clause 5.4.6.5 sets the peak torque/power duration at 10 s for M1 and N1 vehicles and 30 s for others. It reminds us that a short-time peak is the joint result of thermal capacity and linkage margin, not a decision ψf makes alone.
Conversely, no public standard states “ψf shall be X Wb” — it is back-calculated from the vehicle voltage platform, base speed and torque demand. It is a design freedom, not a compliance item.

#### Common variants (typology)
Same-family designs differ in how the magnet is placed and the winding is laid out; the ψf skeleton stays the same, but the same magnet cashes out as different effective linkage:
- Surface-mounted SPM: magnets sit on the rotor surface, so gap density follows magnet thickness and δ directly and ψf is closest to the formula above; Ld ≈ Lq and field weakening relies on id alone, with limited range.
- Interior IPM: magnets are buried in the rotor; flux barriers and ribs add leakage, so the effective ψf is usually lower than SPM for the same magnet size (leakage factor on the order of 1.05–1.3, typical value). In exchange you get Ld < Lq reluctance torque and much stronger field weakening — see [[reluctance-torque]].
- Axial flux: the gap is an annular plane, so pole area is a ring sector; ψf is still area × density × turns × kw, but three-dimensional end effects and leakage are more prominent.
- Concentrated versus distributed winding: kw typically 0.85–0.92 versus 0.92–0.96 (typical values). The former has short end turns, low copper loss and more back-EMF harmonics; the latter is more sinusoidal and has higher kw, but long end turns. The choice sets how well ψf is utilised and the waveform quality discussed in [[back-emf-waveform-sine-vs-trapezoid]].

Where the analogy breaks: calling ψf “the total flux the winding catches” is useful, but it is not a simple sum over turns: each turn sits in a different place and catches a different amount, and kw patches exactly that difference. The real linkage is an integral distributed along the winding, not a thickness you can measure with a ruler. A second break: Φ is not all the flux the magnet emits either — inter-pole and end leakage sit outside it and an engineering leakage factor is applied, so the formula above is strictly the effective per-pole flux.


Boundary: this card covers only how gap flux becomes ψf; the torque equation belongs to [[torque-equation-psi-f-times-iq]], the definition of back-EMF to [[back-emf-basics]], magnet temperature and demagnetization to [[magnet-temperature-risk]], and the voltage budget and field weakening to [[voltage-equation-and-emf-limit]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Partial cross-section (radial cut through one pole): the magnet sends flux across the gap into a stator tooth and both windings link it into ψf; labels show per-pole flux, gap density, linkage and the conversion formula">
  <defs>
    <pattern id="hStator" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="0.7"/>
    </pattern>
    <pattern id="hMagnet" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="0.7"/>
    </pattern>
  </defs>
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="150" y="40" width="100" height="118" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.4"/>
  <rect x="150" y="40" width="100" height="118" fill="url(#hStator)" fill-opacity=".55"/>
  <rect x="126" y="58" width="20" height="82" rx="2" fill="var(--green)" fill-opacity=".35" stroke="var(--green)" stroke-width="1.2"/>
  <rect x="254" y="58" width="20" height="82" rx="2" fill="var(--green)" fill-opacity=".35" stroke="var(--green)" stroke-width="1.2"/>
  <rect x="140" y="158" width="120" height="8" fill="var(--red)" fill-opacity=".18"/>
  <rect x="132" y="166" width="136" height="26" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.4"/>
  <rect x="132" y="166" width="136" height="26" fill="url(#hMagnet)" fill-opacity=".5"/>
  <line x1="180" y1="163" x2="180" y2="88" stroke="var(--brand)" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(180 88) rotate(-90)"/>
  <line x1="200" y1="163" x2="200" y2="88" stroke="var(--brand)" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(200 88) rotate(-90)"/>
  <line x1="220" y1="163" x2="220" y2="88" stroke="var(--brand)" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(220 88) rotate(-90)"/>
  <text x="6" y="44" fill="var(--green)">Winding (N turns/phase)</text>
  <line x1="145" y1="46" x2="140" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="270" y="56" fill="var(--text-2)">Stator tooth</text>
  <line x1="266" y1="60" x2="245" y2="80" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="270" y="150" fill="var(--red)">Air-gap Bg (T)</text>
  <line x1="266" y1="152" x2="252" y2="161" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="285" y="108" fill="var(--brand)">Linkage ψf (Wb)</text>
  <line x1="281" y1="112" x2="266" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="6" y="205" fill="var(--orange)">Magnet (Φ per pole)</text>
  <line x1="112" y1="201" x2="140" y2="180" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="221" text-anchor="middle" fill="var(--text-3)">ψf = Φ × N × kw (Wb)</text>
  </g>
</svg>
```

### 一句话
Magnet flux rises across the gap into the tooth and links both windings

### 使用场景
**什么时候用**
- Estimating ψf from magnets and turns, or back-calculating design parameters from a ψf target
- Weighing torque density against the voltage ceiling
- Discussing how magnet temperature affects performance

**什么时候不用**
- The magnet's demagnetization curve itself — t5's material card
- Fine decomposition of leakage and harmonic linkage — field analysis
- q-axis inductance and the reluctance term — the dq-axes and reluctance cards

### 主线位置
当前: 2
标题: Grasp the principles
说明: Fourth card: gap flux cast into the design constant ψf, shared lead of torque and back-EMF

1. Measure the density —— add it under one pole to get per-pole flux
2. Multiply the turns —— apply the winding factor, get per-phase linkage
3. Name the knobs —— grade, gap, turns, kw
4. See the trade —— ψf's size weights torque against voltage

### 容易混淆
- vs **Per-pole flux Φ**：Φ is how much flux crosses one pole face (Wb); ψf is the part each phase winding catches, already multiplied by turns and winding factor.
- vs **Remanence Br**：Br is a material property (T); ψf is a machine parameter (Wb) — the same Br with different turns gives different ψf.
- vs **Torque constant KT**：KT derives from ψf and also carries phase and scaling factors, in N·m/A; it is not ψf itself.
- vs **Effective per-pole flux**：Φ counts as the flux actually entering the stator only after a leakage factor is applied; the raw value is a magnet-side estimate, and the two differ by 5%–30% (typical).

### 选择题
All else unchanged, series turns per phase rise by 20 percent — what happens to ψf and the same-speed back-EMF?
- A. Both unchanged
- B. ψf up 20 percent, back-EMF up about 20 percent
- C. ψf unchanged, back-EMF up 20 percent
- D. Both decrease
答案: B
解析: ψf is proportional to series turns, and back-EMF is proportional to ψf; twenty percent more turns lifts both by about twenty percent, at the price of a matching rise in voltage demand.

### 接下来学什么
- [[back-emf-basics]] —— ψf cashed into back-EMF
- [[torque-equation-psi-f-times-iq]] —— ψf cashed into torque
- [[magnet-temperature-risk]] —— how temperature pulls ψf down

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.4 (magnetic-circuit analysis): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings, Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008《三相永磁同步电动机试验方法》Test procedures for three-phase permanent magnet synchronous machines: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2008
- GB/T 1029-2021《三相同步电机试验方法》Test procedures for three-phase synchronous machines: State Administration for Market Regulation; Standardization Administration of China, 2021
- GB/T 755-2025《旋转电机 定额与性能》Rating and performance of rotating electrical machines: State Administration for Market Regulation; Standardization Administration of China, 2025 (effective 2026-02-01)
- GB/T 13560-2017《烧结钕铁硼永磁材料》Sintered neodymium iron boron permanent magnet materials: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2017
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive motor system for electric vehicles: State Administration for Market Regulation; Standardization Administration of China, 2024