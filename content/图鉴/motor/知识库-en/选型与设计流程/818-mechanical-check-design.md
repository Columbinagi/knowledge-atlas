## 818. Mechanical Check

- id: `mechanical-check-design`
- 主题: `t8`

### 你可能会说

> Electromagnetics and heat have passed — is a separate mechanical check really needed? Do magnets actually fly off high-speed rotors?

### 是什么
The mechanical check runs the rotating parts' strength and deformation: magnet and bridge stress under centrifugal force at speed, shaft strength and stiffness, and interference-fit retention at hot conditions — electromagnetics may pass the thermal gate, but this mechanical gate follows; its difficulty rises with speed squared. A passed thermal check only says the winding stays below its limit; it does not say the rotor is still intact at top speed, which is why this gate stands on its own.

### 别名
Strength check、Rotor mechanical check、High-speed strength review、Structural verification

### 正文分点
#### What this gate checks, and who owns what
Electromagnetics and thermal checks answer "can it make torque, will it burn"; the mechanical check answers "will it come apart when spinning". Every doubling of speed quadruples the centrifugal effect: at 20,000 r/min the centripetal acceleration at a magnet's centre of mass reaches about 3.5×10⁴ g, so mechanical difficulty scales with the square of speed, not linearly. Boundary first: this card covers only how the three accounts are computed, how the criteria are set and how failures are recognised; structural selection of retention methods belongs to [[magnet-retention-methods|Magnet Retention Methods]], shaft segmentation and strength formulas to [[motor-shaft|Motor Shaft]], critical speed to [[critical-speed-check|Critical Speed Check]], and vibration/noise testing to t9.

#### Three accounts: inputs and outputs
The first is the magnet centrifugal account: inputs are magnet mass, radius of the centre of mass, check speed and load-carrying area; outputs are contact pressure and sleeve hoop stress. The second is the shaft account: inputs are peak torque, shaft diameter, span and air gap; outputs are torsional shear stress, deflection and the ratio to first critical speed. The third is the interference account: inputs are fit diameter, cold interference, both materials' elastic moduli and expansion coefficients, temperature rise and centrifugal unloading; outputs are cold assembly stress and hot residual interference. All three share one worst-case set — top speed × top temperature; none may pick a temperature that flatters itself.

#### Step one: set the check speed to the overspeed
Under GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles, the overspeed test runs at not less than 1.1 times the maximum working speed for at least 2 min; under GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, general rotating machines are over-speeded at 1.2 times the highest rated speed or 1.15 times the no-load speed, whichever is higher, for 2 min. If one machine must satisfy both the vehicle and industrial regimes, check at the stricter value, i.e. 1.2 times. There are two reasons: the test only guarantees 2 min while a vehicle may run near top speed for long periods, so the time dimension needs margin; and magnets, adhesives and sleeves are all fatigue-sensitive, so passing a 2 min test does not mean passing a 10⁴ h life.
With maximum working speed n_max=20,000 r/min: ω=2πn/60≈2094 rad/s, ω²≈4.39×10⁶ s⁻²; 1.1 times gives 22,000 r/min and scales centrifugal force by 1.21, while 1.2 times scales it by 1.44. The worked examples below use the 1.1× overspeed; for the industrial regime replace 1.21 with 1.44.

#### The magnet centrifugal account: a full worked example
Take a rotor of 80 mm outside diameter (centre-of-mass radius r=0.04 m), total magnet mass m=0.10 kg, axial length L=50 mm, working speed 20,000 r/min:
- ω≈2094 rad/s; F=m·r·ω²=0.10×0.04×4.39×10⁶≈17.5 kN; at 1.1× overspeed multiply by 1.21, F≈21.2 kN;
- contact area A=2πrL=2π×0.04×0.05≈0.0126 m², so the radial pressure the sleeve must provide is p=F/A≈21.2×10³/0.0126≈1.69 MPa;
- thin-ring hoop stress σ=p·r/t; with wall thickness t=1.5 mm, σ≈1.69×0.04/0.0015≈45 MPa — the centrifugal term alone is small, so the sleeve's strength bottleneck is not centrifugal force but interference assembly stress (next section).
Criterion: sleeve hoop stress (centrifugal plus interference) ≤ 1/1.5 to 1/2 of tensile strength. Titanium sleeves run 800–900 MPa tensile, carbon-fibre hoops 1300–1500 MPa (typical values, varying by supplier).
If there is no sleeve and structural adhesive does the holding: one magnet of 40 mm×30 mm (1200 mm²) sees about 2.7 kN, giving about 2.2 MPa of bond shear — below the 15–30 MPa typical shear strength of structural adhesives, so room temperature looks generous. But that account may not stop at room temperature: low-speed surface-magnet motors can rely on adhesive alone, while high-speed ones need a sleeve; the dividing line is not the size of the centrifugal force but hot-state behaviour and fatigue.

#### The interference account: why room-temperature-pass turns hot-loose
Interference δ relates to contact pressure by δ=p·d·(1/E₁+1/E₂), with d the fit diameter and E the two elastic moduli; the hot-state change is Δδ=d·(α₁−α₂)·ΔT.
Continuing the same rotor: d=80 mm, titanium sleeve α=8.6×10⁻⁶/K and E=110 GPa, NdFeB magnet α=5.0×10⁻⁶/K and E=160 GPa (typical values, varying by grade and orientation), temperature rise ΔT=110 K, cold interference δ=30 μm.
- Thermal mismatch: Δδ=0.08×(8.6−5.0)×10⁻⁶×110≈31.7 μm;
- Cold contact pressure: p=δ/(d·(1/E₁+1/E₂))=30×10⁻⁶/(0.08×1.53×10⁻¹¹)≈24 MPa;
- Cold sleeve hoop stress: σ=24×0.04/0.0015≈640 MPa, only 1.2–1.4 times the 800–900 MPa titanium strength — already low;
- Hot residual interference: 30−31.7=−1.7 μm, so the contact opens when hot.
Conclusion: the design fails both criteria — cold assembly stress is too high and hot contact opens. Write the criteria as two lines: (1) cold σ≤(0.5–0.6)×tensile strength; (2) at every condition residual interference >0, and the pressure left after centrifugal unloading ≥ the minimum retention pressure. In this example torque is T=9550×30/6000≈47.8 N·m, so at r=0.04 m the tangential force is 1195 N; with friction coefficient 0.15 the normal force must be 7967 N, i.e. about 0.63 MPa; with a factor of 2 that is 1.3 MPa, plus 1.69 MPa of centrifugal unloading, so the hot pressure must be at least 3.0 MPa.
Two fixes and their costs: thicken the sleeve to 2.5 mm and raise cold interference to 40 μm; cold stress drops to about 520 MPa (factor 1.5–1.7), hot residual is 8.3 μm, about 5.1 MPa after centrifugal unloading — it passes, at the cost of more inertia, more air-gap space and more sleeve eddy-current loss. Wrapping carbon fibre raises hoop strength to 1300–1500 MPa, but the material is brittle, weak in interlaminar shear and a poor heat conductor, and its expansion mismatch against steel is larger, so the hot account must be redone. If the structure stays as is, the only lever is temperature: oil cooling takes ΔT from 110 K to 60 K, thermal mismatch falls to about 17 μm, and 30 μm of cold interference becomes sufficient — this is exactly where the mechanical and thermal checks couple.

#### The shaft account: criteria only, no re-derivation
The torque formula τ=T/(0.2d³) and the 25–45 MPa allowable for 45 steel belong to [[motor-shaft|Motor Shaft]]; this card adds only the two criteria that link to the mechanical check. First, deflection δ≤0.1×air gap: with a 0.5–1.0 mm gap the single-side allowance is 0.05–0.10 mm, and exceeding it creates uneven gap, rising unilateral magnetic pull and more deflection — a positive feedback. Second, working speed ≤0.7×first critical speed (rigid-shaft convention), or critical speed ≥1.25×top working speed; details belong to [[critical-speed-check|Critical Speed Check]]. For a 30 kW/6000 r/min shaft: T≈47.8 N·m, 2.5× overload is 119 N·m, and at d=25 mm τ=119/(0.2×0.025³)≈38 MPa, already near the allowable; d=28 mm brings it to about 27 MPa. Shaft diameter is often set not by rated torque but by peak torque, deflection and critical speed together.

#### Assembly sequence changes the answer
The standard sequence for an interference sleeve: magnetise and bond the magnets to the core → shrink the sleeve on (heated to 200–250 ℃) → cool and measure residual interference → balance → overspeed test. Shrink temperature needs its own calculation: the sleeve bore must grow enough, yet the magnets must not be baked into irreversible demagnetisation (irreversible loss in NdFeB grows with temperature; the exact threshold varies by grade). Reversing the order traps you: magnetising after the sleeve is on leaves the magnetiser unable to reach magnets that the sleeve now covers. After cooling, re-measure sleeve runout and residual unbalance: per GB/T 9239.11-2025 Mechanical Vibration — Rotor Balancing — Part 11: Procedures and Tolerances for Balancing Rigid Rotors, balance grade G2.5, rotor mass 6 kg and 20,000 r/min give a permissible residual unbalance U≈9549×G×M/n≈9549×2.5×6/20,000≈7.2 g·mm; only at that level does 1× running-speed vibration have a chance to meet the acceptance limits of GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits (limits are tabulated by frame size and mounting; not copied here).

#### Failure symptoms and field criteria
- Magnet loosening or circumferential creep: on teardown the bond line between magnet and core is whitened, magnets are circumferentially displaced, and the sleeve bore shows rubbing marks; the early running signal is 1× amplitude growing with oil or winding temperature. Criterion: hot residual interference ≤0, or hot pressure after centrifugal unloading below the minimum retention pressure.
- Sleeve cracking: usually delayed cracking 24–72 h after assembly (titanium and carbon fibre are sensitive to stress corrosion and notches), with cracks starting at the sleeve end fillet. Criterion: cold σ>0.6×tensile strength; inspect the sleeve surface and ends with fluorescent penetrant or dye penetrant.
- Rubbing (core-to-stator contact): uneven single-side gap, with 1× and 2× running-speed components rising together in the spectrum and running-speed modulation in current. Criterion: deflection >0.1×air gap, or post-assembly gap deviation >±10%.
- Balance out of tolerance: vibration velocity above the GB/T 10068-2020 limits with 1× dominant. Criterion: residual unbalance >U_per.
- Adhesive shear fatigue: after −40 to 150 ℃ thermal cycling the shear strength drops 30%–50% (typical values, varying by adhesive and cure), so passing a room-temperature lap shear does not mean passing life.

#### How to use the standard clauses
- Overspeed: the GB/T 18488-2024 "1.1 times, 2 min" is a test regime; design checks still stack the three worst values — top temperature, maximum interference, top speed — and never check only at the rated point.
- Dual certification: the GB/T 755-2025 "1.2 times or 1.15 times, whichever is higher" is stricter than the vehicle regime; export or industrial projects check at 1.2 times, otherwise the test passes but long-term overspeed at the customer does not.
- Fits and tolerances: interference is not a guessed number, it comes from the ISO fit code (e.g. H7/u6) defined in GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits; minimum interference governs hot-state non-opening, maximum interference governs cold-state non-cracking, and both extremes must be checked.
- Vibration and balancing: GB/T 10068-2020 sets acceptance limits (the result) while GB/T 9239.11-2025 sets balancing tolerances (the means); one is a factory criterion, the other a process target, and they do not replace each other.
- Material strength: magnets are brittle and take safety factors based on statistical strength and defect sensitivity, not the shaft steel's "yield → ultimate" logic; a carbon-fibre sleeve additionally needs separate hoop and interlaminar checks because it is anisotropic.

#### Common variants (typology)
- **Surface magnet + interference sleeve (titanium/stainless)**: load path = sleeve hoop tension clamps the magnets onto the core; check focus = hot residual interference, sleeve hoop stress; main cost = eddy-current loss, air-gap space, shrink-fit process.
- **Surface magnet + carbon/glass fibre wrap**: load path = fibre hoop tension; check focus = hoop strength, interlaminar shear, mismatch against steel; main cost = brittleness, poor heat conduction, high cost.
- **Surface magnet + structural adhesive (low speed)**: load path = bond shear; check focus = bond shear and thermal-cycle fatigue; main cost = high-temperature creep, non-repairability.
- **Interior magnet + bridges**: load path = core bridges in tension; check focus = bridge-root stress concentration and fatigue; main cost = leakage flux, torque ripple, complex process.
- **Dovetail slots / wedges**: load path = mechanical interlock; check focus = tooth-root bearing and contact stress; main cost = machining cost, stress concentration.

#### Stating the footing
Security factors are not one fixed number: metal sleeves take 1.5–2 on tensile strength, brittle materials such as magnets take more conservative statistical values, and the exact footing follows company standards and design handbooks. The dimensions, material data and worked examples here are demonstration values that show the full chain of input → formula → result → criterion; they describe no specific product, and all supplier data are marked "typical values, varying by supplier".

Boundary: this card covers only which three accounts the mechanical check verifies, how they are computed and how criteria are set; retention methods belong to [[magnet-retention-methods|Magnet Retention Methods]], shaft structure and strength formulas to [[motor-shaft|Motor Shaft]], critical speed to [[critical-speed-check|Critical Speed Check]], and vibration/noise testing to t9.
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor radial cross-section (one view): shaft, rotor core, surface magnets and interference sleeve as four concentric parts; centrifugal force throws the magnets outward and the sleeve holds them by shrink fit; section hatching distinguishes adjacent parts">
  <defs>
    <pattern id="h818mag" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--orange)" stroke-width="1"/>
    </pattern>
    <pattern id="h818core" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
    <pattern id="h818shaft" width="8" height="8" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="8" y2="0" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <path fill-rule="evenodd" d="M135 49 A63 63 0 1 1 134.9 49 Z M135 94 A18 18 0 1 1 134.9 94 Z" fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <path fill-rule="evenodd" d="M135 49 A63 63 0 1 1 134.9 49 Z M135 94 A18 18 0 1 1 134.9 94 Z" fill="url(#h818core)"/>
    <path fill-rule="evenodd" d="M135 37 A75 75 0 1 1 134.9 37 Z M135 49 A63 63 0 1 1 134.9 49 Z" fill="var(--orange)" fill-opacity="0.12" stroke="var(--orange)" stroke-width="1.2"/>
    <path fill-rule="evenodd" d="M135 37 A75 75 0 1 1 134.9 37 Z M135 49 A63 63 0 1 1 134.9 49 Z" fill="url(#h818mag)"/>
    <path fill-rule="evenodd" d="M135 31 A81 81 0 1 1 134.9 31 Z M135 37 A75 75 0 1 1 134.9 37 Z" fill="var(--purple)" fill-opacity="0.28" stroke="var(--purple)" stroke-width="1.4"/>
    <line x1="193.2" y1="87.9" x2="204.3" y2="83.3" stroke="var(--surface)" stroke-width="3"/>
    <line x1="159.1" y1="53.8" x2="163.7" y2="42.7" stroke="var(--surface)" stroke-width="3"/>
    <line x1="110.9" y1="53.8" x2="106.3" y2="42.7" stroke="var(--surface)" stroke-width="3"/>
    <line x1="76.8" y1="87.9" x2="65.7" y2="83.3" stroke="var(--surface)" stroke-width="3"/>
    <line x1="76.8" y1="136.1" x2="65.7" y2="140.7" stroke="var(--surface)" stroke-width="3"/>
    <line x1="110.9" y1="170.2" x2="106.3" y2="181.3" stroke="var(--surface)" stroke-width="3"/>
    <line x1="159.1" y1="170.2" x2="163.7" y2="181.3" stroke="var(--surface)" stroke-width="3"/>
    <line x1="193.2" y1="136.1" x2="204.3" y2="140.7" stroke="var(--surface)" stroke-width="3"/>
    <circle cx="135" cy="112" r="18" fill="url(#h818shaft)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="135" y1="26" x2="135" y2="198" stroke="var(--gray-4)" stroke-width="0.8" stroke-dasharray="8 3 2 3"/>
    <line x1="52" y1="112" x2="218" y2="112" stroke="var(--gray-4)" stroke-width="0.8" stroke-dasharray="8 3 2 3"/>
    <line x1="135" y1="31" x2="135" y2="12" stroke="var(--orange)" stroke-width="2.2"/>
    <polygon points="135,5 129,15 141,15" fill="var(--orange)"/>
    <line x1="146" y1="18" x2="136" y2="14" stroke="var(--orange)" stroke-width="1"/>
    <text x="148" y="18" fill="var(--orange)">Centrifugal force</text>
    <line x1="228" y1="60" x2="192" y2="55" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="232" y="60" fill="var(--purple)">Sleeve (shrink fit)</text>
    <line x1="228" y1="88" x2="200" y2="88" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="232" y="88" fill="var(--text)">Magnet</text>
    <line x1="228" y1="106" x2="189" y2="102" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="232" y="106" fill="var(--text)">Core</text>
    <line x1="228" y1="124" x2="147" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="232" y="124" fill="var(--text)">Shaft</text>
    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-3)">Radial section: F=m·r·ω²; hot growth weakens the fit</text>
  </g>
</svg>
```

### 一句话
Centrifugal force pulls the magnet out; the sleeve's interference holds it.

### 使用场景
**什么时候用**
- After fixing top speed: rotor strength and retention verification
- Comparing mechanical cost when choosing surface vs [[interior-pm-rotor-structure|Interior PM Rotor Structure]] routes
- Reviewing sleeve and bridge designs of high-speed proposals

**什么时候不用**
- Retention structure options — see [[magnet-retention-methods|Magnet Retention Methods]]
- Shaft and key structures — see [[motor-shaft|Motor Shaft]] and [[shaft-key|Shaft Key and Keyway]]
- The worked example — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: Gate three of the check chain: the mechanical gate tightens with speed squared

1. Fix the worst case —— top speed × top temperature
2. Check centrifugal and retention —— separation vs holding
3. Check shaft strength and stiffness —— torsion and deflection
4. Split footings by brittle/ductile —— safety factors follow material type

### 容易混淆
- vs **General structural design**：rotors add the "centrifugal × temperature × interference" coupling; the check combinations exceed an ordinary shaft train.
- vs **Critical speed**：mechanical check covers static strength; critical speed covers resonance — both gates, different criteria (see [[critical-speed-check|Critical Speed Check]]).
- vs **Magnet safety factors**：brittle materials take statistical and defect-sensitive approaches, not the "yield → ultimate" logic of ductile steel.

### 选择题
A surface-magnet high-speed rotor passes retention checks at room temperature, yet magnets loosen in operation. What was most likely missed?
- A. Rated current
- B. The hot-state expansion mismatch weakening sleeve-to-core retention
- C. Winding turns
- D. Slot fill
答案: B
解析: Retention must be verified at the worst temperature combination of "centrifugal separation + thermal expansion mismatch": room-temperature-pass but hot-loose is the classic omission of the temperature term. A, C, D are unrelated to retention.

### 接下来学什么
- [[bearing-life-design]] —— gate four: bearing life
- [[critical-speed-check]] —— the resonance gate at high speed

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 §6.2 "Structure of PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: SAMR/SAC, 2024 (supersedes GB/T 18488.1-2015)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: SAMR/SAC, 2025
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: SAMR/SAC, 2020
- GB/T 9239.11-2025 Mechanical Vibration — Rotor Balancing — Part 11: Procedures and Tolerances for Balancing Rigid Rotors: SAMR/SAC, 2025
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: SAMR/SAC, 2020

