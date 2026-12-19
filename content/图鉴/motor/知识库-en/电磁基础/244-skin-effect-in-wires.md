## 244. Skin Effect in Wires

- id: `skin-effect-in-wires`
- 主题: `t2`

### 你可能会说

> The same wire is fine on DC, but on high-frequency current it seems to "shrink" — why is its AC resistance larger than its DC resistance?

### 是什么
Measure a copper wire on DC and you get one resistance; run high-frequency AC through it and you measure a larger one. The wire did not get thinner; what changed is how current distributes across the cross-section. At high frequency the current no longer fills the circle evenly but crowds toward the surface, leaving the center almost idle. Less conducting section means a larger equivalent resistance. This is the skin effect.

### 别名
Skin phenomenon、Surface current crowding、Skin-depth effect、AC-resistance rise

### 正文分点

#### Run one comparison: one wire, two resistances
Pass DC through a thick copper wire, then high-frequency AC at the same RMS current, and measure the heating. The high-frequency case heats more, so its equivalent resistance is larger. Diameter, material and length are unchanged; only frequency moved — which points the finger at how current sits in the cross-section.
Quantitatively: on DC R_dc = ρl/A with A the whole circular section; at high frequency only a surface layer conducts effectively, so R_ac > R_dc. Their ratio is the AC resistance factor k = R_ac/R_dc; once material, temperature and conductor shape are fixed, k depends only on the ratio of conductor radius r to skin depth δ. The comparison assumes equal temperature: copper resistivity changes by about 0.4% per K, so resistances measured at different temperatures prove nothing.

#### Why current is pushed to the surface
Current at the center of the conductor links the most flux. When the current changes, that flux induces the strongest opposing EMF at the center and pushes current outward; nearer the surface there is less enclosed flux and a weaker opposing EMF. Current density therefore decays from surface to center, the faster the higher the frequency and the thicker the conductor.
Writing "current makes flux" and "changing flux induces field" together in cylindrical coordinates gives the skin equation, whose solution decays as e^(−x/δ) from the surface inward. The dimensions of δ check out: δ = √(ρ/(πfμ)), and ρ/(f·μ) has units (Ω·m)/((1/s)·(H/m)); with H = Ω·s this reduces to m², whose square root is m — the formula is not a guess.

#### Two symbols: δ and R_ac
Skin depth δ: the depth at which current density has decayed to about 37% (1/e) of its surface value, in metres (m); in plain words "how far in you go before only a third of the current remains", marked by the small orange bracket in the figure. Definition δ = √(2/(ωμσ)) = √(ρ/(πfμ)); for copper (μr = 1) an engineering form is δ(mm) ≈ 66.1/√(f/Hz).
AC resistance R_ac: the wire's equivalent resistance at high frequency, in ohms (Ω); in plain words "the resistance after the section is reduced", always larger than the DC resistance at the same temperature. R_ac = k·R_dc, where k is set by r/δ and is not a constant.
This card adds only these two symbols; frequency is described in words, with no new symbol. Computed copper values (σ = 5.8×10⁷ S/m, μr = 1, 20 °C): δ ≈ 9.4 mm at 50 Hz; ≈ 3.3 mm at 400 Hz; ≈ 2.1 mm at 1 kHz; ≈ 0.66 mm at 10 kHz; ≈ 0.47 mm at 20 kHz. Aluminium's conductivity is about 3.5×10⁷ S/m, so its δ is roughly 1.3 times larger at the same frequency.

#### Worked example: the r/δ ratio decides everything
What decides AC resistance is the radius-to-skin-depth ratio q = r/δ, not frequency by itself:
- q far below 1: current is nearly uniform, R_ac ≈ R_dc; for small q the approximation R_ac/R_dc ≈ 1 + q⁴/48 holds.
- q ≈ 1: R_ac is about 2% above R_dc — this is the practical "negligible" boundary.
- q above 2: the approximation fails; Bessel functions or numerical computation are needed. For q far above 1 only a ring of thickness about δ conducts, giving the annular approximation R_ac/R_dc ≈ r/(2δ) = q/2.
Example one, 2 mm copper wire (r = 1 mm):
- 50 Hz: q = 1/9.4 = 0.11; the approximation gives 1 + 0.000003 — negligible.
- 4.4 kHz: q = 1, about +2%. This is the crossover of a 2 mm wire, found by setting δ = r: f = (66.1/r_mm)² ≈ 4.4 kHz.
- 10 kHz: q = 1.5; the approximation gives about +10%, already at its validity edge, and the exact value needs the Bessel-function kernel (not quoted here).
- 20 kHz: q = 2.1; the approximation fails and numerical computation is required.
Example two, 20 mm copper conductor (r = 10 mm, busbar or high-current link):
- 50 Hz: q = 10/9.4 = 1.06, just past the boundary.
- 2 kHz: q = 10/1.48 = 6.8; the annular approximation gives R_ac/R_dc ≈ 3.4 — the AC resistance is more than three times the DC value.
Conclusion: for one wire, frequency only enters through δ; "how thick the conductor is" must be read together with "how high the frequency is", and neither alone is conclusive.

#### When a motor cares
- 50 Hz power frequency: common wire diameters of 0.5–2 mm give q far below 1 and errors under 1% — DC resistance is often good enough, which is exactly why standards measure only DC resistance.
- Inverter supply: carriers of 4–20 kHz push the high-frequency ripple components toward the surface; if a flat-wire winding is thicker than δ in the thickness direction, q rises.
- High-speed machines: electrical frequency f = p·n/60. With 4 pole pairs at 15000 r/min, f = 1000 Hz; with 8 pole pairs at 30000 r/min, f = 4000 Hz — δ is then only 1–3 mm and thick conductors start to feel it.
- Three cures: many thin strands in parallel (stranded or Litz wire — each strand insulated and transposed so its own r/δ stays below 1), flat wire with the thickness direction kept inside δ, and transposition of conductor layers in the slot.
- Proximity effect: neighbouring conductors' fields crowd current to one side and empty the other, worst in slots. It shares its origin with skin effect (both are induced eddy currents) and is often the dominant extra loss at high frequency; the factor varies with slot shape, frequency and winding scheme (typical values, computed per design) — never look at a single wire's k alone.

#### How the AC loss account reaches temperature rise
Copper loss must use P_cu = I²·R_ac, not I²·R_dc; the difference is the extra loss. Example (worked): a winding with R_dc = 0.1 Ω and k = 1.3 at high frequency, carrying 100 A, has P_dc = 1000 W and P_ac = 1300 W — the extra 300 W becomes heat through the same cooling surface, so the temperature rise goes up.
Hot spots usually sit at the end turns and slot openings, where leakage flux is strongest and cooling worst; an "average temperature rise" underestimates the local hot spot. Temperature-rise limits are judged by insulation heat class (GB/T 11021-2014, classification and designation of thermal endurance) and by rating/performance requirements (GB/T 755-2025); this card only settles the step "book the loss on AC resistance", while the actual limits are in the standard text.

#### Failure modes and field criteria
An electromagnetic "failure" is not a broken wire; it is a departure of AC resistance or loss that can be measured. Four symptoms and criteria:
1. Temperature rise over the limit that DC resistance cannot explain. Symptom: measured copper loss or steady-state rise exceeds the I²R_dc expectation, more so at higher frequency. Criterion: run the same load once on sinusoidal mains and once on the inverter carrier and compare steady-state temperature rises; a clearly higher rise on the inverter (a common field rule is 5–10 K, varying with cooling) points first to AC resistance and harmonic extra loss.
2. Local overheating with insulation discolouring first. Symptom: end-turn or slot-opening insulation discolours and embrittles while the average slot temperature looks normal. Criterion: compare end-turn and in-slot temperatures by IR or embedded thermocouples; an end-turn excess (about 10 K by field experience) says the extra loss concentrates at the ends — check end leakage, proximity effect and circulating current between parallel strands.
3. Measured AC resistance too high. Criterion: measure winding impedance at the target frequency with an impedance analyser, subtract reactance to get resistance and compare with DC resistance; a ratio above about 1.1–1.2 (field rule, varying with frequency and winding type) calls for recomputing copper loss on the AC value and checking whether the strand is too thick or untransposed.
4. Circulating current between parallel strands. Symptom: parallel strands without transposition link different flux and develop unequal EMFs, producing a loop current and overheating individual strands. Criterion: uneven strand temperatures (one strand clearly hotter) or total loss above the value computed for independent strands; the cure is transposition or Litz wire.
In one line: measure "temperature-rise difference at the same current" and "AC/DC resistance ratio" — far more useful than repeating "high frequency gets hot".

#### How to read skin effect out of the standards
- GB/T 1032-2023, Test methods for three-phase induction motors (issued 2023-09-07, effective 2024-04-01): winding resistance is measured by the DC method — the source of R_dc — and the heat test gives temperature rise. The standard does not hand out R_ac as a nameplate parameter; AC resistance must be measured or computed separately.
- GB/T 755-2025, Rotating electrical machines — Rating and performance (issued 2025-08-01, effective 2026-02-01, identical to IEC 60034-1): temperature-rise limits and ratings are judged against it, which is the final criterion for whether a rise in AC resistance is acceptable.
- GB/T 11021-2014, Electrical insulation — Thermal endurance properties and designation (issued 2014-05-06, effective 2014-10-28, identical to IEC 60085:2007): thermal class and designation decide the permitted operating temperature and hot-spot margin.
- No public clause was found that fixes a general "AC-to-DC resistance ratio must not exceed" limit; in practice the judgement rests on the heat test and measured impedance rather than on a single number.
- Also note: the δ formula is basic electromagnetism, not content of those product standards; the δ values here are computed from 20 °C copper σ and μ — computed values, not standard values.

#### Common variants (typology)
Five conductor forms facing the same high-frequency current, and what each costs:

| Form | How effective thickness is controlled | Typical use | Advantage | Cost |
| --- | --- | --- | --- | --- |
| Single round wire | by keeping r/δ below 1 | power and low frequency | cheap, high slot fill, easy ends | effective section capped by δ at high frequency |
| Stranded bundle (untransposed) | thin strands, but strands not transposed | low to medium frequency | flexible, mature process | strand-to-strand circulating current, proximity remains |
| Litz wire | each strand insulated and transposed, each r/δ below 1 | high frequency (a few kHz to tens of kHz) | low AC resistance | expensive, low slot fill, hard end termination |
| Flat wire (hairpin) | thickness direction kept inside δ | medium-high frequency, high fill | high slot fill, good cooling, short ends | proximity still in the width direction, complex welding and twisting |
| Copper tube / hollow conductor | only the surface layer used, coolant inside | high-current high-frequency busbars | saves copper, direct internal cooling | needs a water circuit, complex construction |

#### Where the "current only on the skin" picture breaks
Saying current "only travels on the skin" is vivid, but the real distribution has no sharp boundary: current density decays continuously inward, and δ is a convention (where density falls to about 37 percent of the surface value), not a physical edge. The conductor's geometry is unchanged too; only the effective conducting section shrinks.

Boundary: this card covers only the skin distribution of current in a wire and the AC resistance; eddy currents in the core belong to [[eddy-current-loss]], hairpin winding structure belongs to t4, the copper-loss account to t3, and whole-machine temperature-rise and cooling calculations to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section view (perpendicular to the wire axis): left circle shows DC current filling the whole section, right circle shows high-frequency current crowded into a surface ring with the centre nearly idle, and a small orange bracket marks the skin depth δ">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="105" cy="100" r="46" fill="var(--green)" fill-opacity=".5" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="105" y="104" text-anchor="middle" fill="var(--text-2)">DC</text>
  <circle cx="295" cy="100" r="46" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <circle cx="295" cy="100" r="46" fill="none" stroke="var(--green)" stroke-width="12" stroke-opacity=".65"/>
  <circle cx="295" cy="100" r="34" fill="none" stroke="var(--green)" stroke-width="7" stroke-opacity=".35"/>
  <circle cx="295" cy="100" r="24" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="295" y="104" text-anchor="middle" fill="var(--text-3)">AC</text>
  <line x1="329" y1="96" x2="329" y2="104" stroke="var(--orange)" stroke-width="1.4"/>
  <line x1="341" y1="96" x2="341" y2="104" stroke="var(--orange)" stroke-width="1.4"/>
  <line x1="329" y1="100" x2="341" y2="100" stroke="var(--orange)" stroke-width="1.4"/>
  <text x="8" y="40" fill="var(--text-3)">Conductor</text>
  <line x1="70" y1="44" x2="74" y2="67" stroke="var(--text-3)" stroke-width="1"/>
  <text x="8" y="166" fill="var(--green)">DC: whole section conducts</text>
  <line x1="60" y1="152" x2="83" y2="140" stroke="var(--green)" stroke-width="1"/>
  <text x="130" y="140" fill="var(--green)">AC: skin only</text>
  <line x1="226" y1="141" x2="262" y2="126" stroke="var(--green)" stroke-width="1"/>
  <text x="210" y="44" text-anchor="middle" fill="var(--orange)">Skin depth δ (m)</text>
  <line x1="260" y1="48" x2="330" y2="96" stroke="var(--orange)" stroke-width="1"/>
  <text x="316" y="44" fill="var(--red)">R_ac rises</text>
  <line x1="330" y1="48" x2="327" y2="67" stroke="var(--red)" stroke-width="1"/>
  <text x="232" y="200" fill="var(--purple)">Section shrinks</text>
  <line x1="270" y1="186" x2="292" y2="142" stroke="var(--purple)" stroke-width="1"/>
  <text x="200" y="218" text-anchor="middle" fill="var(--text-3)">R_ac exceeds DC; thinner δ crowds harder</text>
  </g>
</svg>
```

### 一句话
One section: DC fills the circle, AC only a ring — R_ac rises.

### 使用场景
**什么时候用**
- Estimating winding AC resistance and extra loss under high-speed or carrier frequencies
- Choosing between a single thick wire, stranded bundles and flat wire
- Understanding why flat wire and Litz wire exist

**什么时候不用**
- Power-frequency thick busbars — the effect is mild; consult handbook data
- DC field windings — no alternation, no skin effect
- Core lamination problems — eddies in iron, not in wire

### 主线位置
当前: 2
标题: Grasp the principles
说明: Twenty-third card: high-frequency current's "skin life", the physical root linking wire sizing and flat-wire windings

1. Run the comparison —— one wire, two resistances
2. See the origin —— most flux at the center, strongest opposing EMF
3. Name the symbols —— what δ and R_ac are
4. Learn the cures —— parallel strands, flat wire, transposition
5. Know the limits —— the decay is continuous, with no hard boundary

### 容易混淆
- vs **Core eddy currents**：eddies whirl inside the iron body; skin redistributes current inside the wire — both from electromagnetic induction, different homes.
- vs **Proximity effect**：skin comes from the conductor's own flux, proximity from neighbours' fields — high-frequency windings often stack both; never count just one.
- vs **"Thicker is better"**：thick wire wins on DC resistance and cooling; at high frequency δ caps the effective section and parallel thin strands do better.

### 选择题
At 50 Hz a 2 mm copper wire's AC resistance nearly equals its DC resistance; switch to a 20 mm copper bar at 2 kHz (r/δ about 6.8) — what most likely happens?
- A. Resistance falls
- B. AC resistance clearly exceeds DC, with notable extra loss
- C. Nothing changes
- D. The conductor turns into an insulator
答案: B
解析: See "Worked example": at q = r/δ = 6.8 the annular approximation gives R_ac/R_dc ≈ 3.4, so the AC resistance is more than three times the DC value — heating and cooling design must use the AC value.

### 接下来学什么
- [[hairpin-winding]] —— how t4's flat-wire windings turn the rectangular section to advantage
- [[copper-loss]] —— t3 books the AC resistance into copper loss
- [[lamination-thickness]] —— the same slice-thin logic on the iron side, in t7

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 5 "Electromagnetic Induction and Transients": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines" (deep-bar rotor and skin effect): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 1032-2023, Test methods for three-phase induction motors, issued 2023-09-07, effective 2024-04-01, issued by SAMR and SAC (winding DC resistance measurement, heat test)
- GB/T 755-2025, Rotating electrical machines — Rating and performance, issued 2025-08-01, effective 2026-02-01, identical to IEC 60034-1 (temperature-rise limits and rating requirements)
- GB/T 11021-2014, Electrical insulation — Thermal endurance properties and designation, issued 2014-05-06, effective 2014-10-28, identical to IEC 60085:2007 (thermal class and designation)
- GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines, issued 2008-05-28, effective 2009-01-01, identical to IEC 60050-411:1996
