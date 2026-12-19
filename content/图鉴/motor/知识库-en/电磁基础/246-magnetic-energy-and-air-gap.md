## 246. Magnetic Energy and the Air Gap

- id: `magnetic-energy-and-air-gap`
- 主题: `t2`

### 你可能会说

> The "trading hall" of a motor's energy conversion turns out to be that few-millimetre air gap — why does the energy hide in air of all places?

### 是什么
Turn an unpowered permanent-magnet rotor slowly by hand and you feel a periodic "pull toward a certain position". The pull is not friction but energy stored in the field: as the rotor turns, the field shape in the gap changes, the stored energy changes with it, and the difference flows in or out through the shaft. Iron conducts flux well but stores almost no energy; air conducts poorly yet stores more. That is why the electromechanical "trading hall" sits in the gap.

"Almost no energy" refers to density, not total: iron's volume is far larger than the gap's, so the total account has to be done separately — the body text keeps the two accounts apart.

### 别名
Gap energy storage、Coupling field、Energy density、Conversion field

### 正文分点

#### Turn the rotor first: where the "self-centring" pull comes from
With power off, turning a permanent-magnet rotor feels light at some angles and heavy at others, and letting go pulls it back to a position. The field behaves like an invisible spring: deviation raises the stored energy, returning lowers it. The strength of the pull depends on how fast storage changes with angle — and the fastest change happens in the gap.

The order of magnitude first: a typical permanent-magnet servo rotor uses NdFeB with remanence of about 1.2–1.45 T (typical values, see [[flux-density-and-permeability]]) and runs a gap density of 0.8–1.0 T; that density corresponds to an air energy density near 0.4 J/cm³ (the next section shows the arithmetic). The "notch by notch" feel under the fingers is the derivative of a few joules of storage over one cogging period — a few joules is less than lifting a phone (about 2 N) by 1 m, so the feel is obvious but the total is small.

#### Iron carries flux, the gap stores energy
At the same flux density, iron and air do not hold the same energy density. Energy density rises with the square of flux density and falls with permeability: iron's permeability is thousands of times air's, so at the same density iron stores only a few thousandths as much. The core's job is to carry flux where it belongs; air is where the energy is stored.

Numbers (computed values): for air μ0 = 4π×10⁻⁷ ≈ 1.257×10⁻⁶ H/m, at B = 1.0 T
w = B² ÷ (2μ0) = 1.0² ÷ (2 × 1.257×10⁻⁶) ≈ 3.98×10⁵ J/m³ = 0.398 J/cm³ ≈ 0.4 J/cm³.
At the same B = 1.0 T in silicon steel with μr = 5000 (μ = 5000 × 1.257×10⁻⁶ ≈ 6.28×10⁻³ H/m),
w ≈ 1.0² ÷ (2 × 6.28×10⁻³) ≈ 79.6 J/m³ — exactly 1/5000 of air.
Raise the gap density to 1.8 T (near the saturation knee of grain-oriented silicon steel) and w grows by the square to ≈ 1.29×10⁶ J/m³, 3.2 times the 1.0 T value — the energy-side explanation of "higher density buys torque potential".

The total account matters too, otherwise "lower density" is mistaken for "smaller total". Take a 0.5 mm gap and 0.01 m² of flux path per branch: the gap volume is only 5×10⁻⁶ m³; the stator teeth and yoke easily reach 5×10⁻⁴ m³ (about 100 times more). Then gap storage ≈ 3.98×10⁵ × 5×10⁻⁶ ≈ 2 J, while iron storage ≈ 79.6 × 5×10⁻⁴ ≈ 0.04 J — the gap still holds about 50 times more. A density ratio of 5000 and a volume ratio of 100 multiply into the total ratio; remembering only "density differs by thousands" puts the total account off by an order of magnitude.

#### Two symbols: w and B
Magnetic energy density w: magnetic energy stored per unit volume, in joules per cubic metre (J/m³); in plain words "how much energy is packed into this space", the highlighted gap ring in the figure.
Flux density B: flux through unit area, in tesla (T); in plain words "how strong the field is", shown by the flux arrows in the figure.

In w = B² ÷ (2μ), μ is the permeability of the medium (in H/m, equal to μ0·μr), B is the local flux density and w the energy density. The dimensions check themselves: T² ÷ (H/m) = (Wb/m²)² ÷ (H/m), and with H = Wb/A, Wb = V·s this gives A·V·s/m³ = J/m³ — correct.

**Applicability matters**: the formula holds only for a linear medium — μ independent of B, i.e. unsaturated, with hysteresis and eddy losses neglected in a quasi-static field. Once the core saturates, μ falls with B and μr can no longer be plugged in as a constant; use w = ∫₀ᴮ H dB along the actual B-H curve instead. The gap itself has μr ≈ 1 and is extremely linear, so substituting μ0 is accurate to a fraction of a percent — a technical consequence of "storage lives in the gap": the gap's storage is easy to compute accurately, and the iron's is not, but the iron's is small anyway.

#### Worked example: how much energy one gap actually stores
Take the numbers forward from density to total; this is the step design estimates most often skip:
- Gap length g = 0.5 mm, flux-path area per branch A = 0.01 m² (a 10 cm × 10 cm pole face), so gap volume V = A·g = 0.01 × 0.5×10⁻³ = 5×10⁻⁶ m³.
- At B = 1.0 T, w = 3.98×10⁵ J/m³, so total storage W = w·V ≈ 1.99 J — about 2 J in one gap.
- A 4-pole machine has several parallel flux paths around the circumference; with 0.04 m² of total pole area at the same gap, total storage is about 8 J.
- What 2 J means: lifting 1 kg by 0.2 m takes about 2 J; the stored field energy in one gap buys only that much mechanical work. A motor delivering tens of newton-metres does not do it by "storing a lot" — the supply keeps refilling the storage, and that energy is continuously converted in the gap.

The derivative: turn the rotor through one pole-pitch angle and let storage go from W₁ to W₂; the average torque is T ≈ ΔW/Δθ. With ΔW = 2 J and Δθ = 0.35 rad (roughly half of the 90° mechanical pole pitch of a 4-pole machine), T ≈ 5.7 N·m — an order-of-magnitude estimate; saturation, leakage and magnet operating point usually make the actual value lower.

#### Torque is the derivative of stored energy with respect to angle: two bookkeeping forms
Torque is the derivative of stored energy with respect to angle: turn the rotor a little, see how much storage changed, and that much energy is exchanged with the shaft. Iron's storage is sizeable in total but barely moves with rotor position, so its derivative is zero; only the field crossing the gap changes noticeably with position.

Strictly there are two bookkeeping forms, with different conditions and identical results:
- Constant flux linkage (short-circuited or superconducting loop): T = −∂W/∂θ, the partial derivative of stored energy W with a minus sign.
- Constant current (most common — the winding current is held by the supply): T = +∂W′/∂θ, using coenergy W′ = ∫ψ di.
The two differ by a Legendre transform, hence the sign change; in engineering the constant-current coenergy form is handier because current is easier to control than flux linkage.

Back-EMF is another bookkeeping of the same account: an induced voltage e = −dψ/dt at the electrical port, a storage rate at the mechanical port; current times voltage divided by angular speed gives the same power. That is why the chain "higher gap density → higher back-EMF → more torque at the same current" is consistent.

#### Maxwell stress: how large the forces in the gap are
The energy view converts into force. The force per unit area in the gap comes from the Maxwell stress tensor:
- Normal stress σn = B² ÷ (2μ0), pulling the two iron faces together; at B = 1.0 T, σn ≈ 1.0² ÷ (2×1.257×10⁻⁶) ≈ 3.98×10⁵ Pa = 0.398 MPa ≈ 40 N/cm².
- Tangential stress σt = Bn·Bt ÷ μ0 (Bn, Bt the normal and tangential components of gap density), the part that produces torque; with Bn = 0.9 T and Bt = 0.35 T, σt ≈ 0.9×0.35 ÷ 1.257×10⁻⁶ ≈ 2.51×10⁵ Pa = 0.25 MPa = 25 N/cm².

Two lessons: the force density in the gap is megapascal-class, comparable to the allowable stress of many structural parts, so the gap is not "empty space" but a highly loaded region. With 0.01 m² pole area and a 0.1 m lever arm, the tangential force is about 2500 N and the torque about 250 N·m (computed illustration; actual values fall with density distribution and saturation). The normal component produces no torque, but it becomes unilateral magnetic pull and vibration — the next-but-one section.

#### Why conversion can only happen in the gap
Three reasons answer "why the gap of all places":
1. High energy density: at the same B, air's w is thousands of times iron's; thin as it is, the gap is where the field's energy density peaks.
2. Storage changes with angle: the iron field is set jointly by stator current and magnets and barely changes shape as the rotor turns; the field crossing the gap changes markedly with relative position, so ∂W/∂θ comes mostly from the gap.
3. The force acts at the gap: tangential stress acts on the two iron surfaces flanking the gap, and torque is the moment of those surface forces about the axis.
Back-EMF is another bookkeeping of the same account — an induced voltage at the electrical port, a storage change at the mechanical port. Both describe one event.

#### Gap tolerance and unilateral pull: how the design trades off
Gap length is the rare dimension in this topic that pulls electromagnetic, mechanical and acoustic behaviour at once, so choosing it is a genuine multi-objective trade.

Smaller gap buys: lower reluctance (that side belongs to [[magnetic-circuit-concept]]), less excitation ampere-turns for the same density, lower magnetizing current, higher power factor, lower iron and copper loss, more output from the same frame.
Smaller gap costs: (1) tighter manufacturing and assembly tolerance — spigot concentricity, bearing clearance, rotor run-out all tighten with it; (2) sharply rising unilateral magnetic pull; (3) higher risk of rubbing (rotor touching stator) and more noise; (4) uneven thermal expansion eats the gap more easily.

Order of magnitude for unilateral pull (linear estimate): eccentricity e makes the minimum gap g − e and raises the density on that side to about B·g/(g−e) by the reluctance approximation, giving a net pull F ≈ (B²A/2μ0)·[(g/(g−e))² − 1].
- At B = 1.0 T and A = 0.01 m² the baseline normal force is about 3980 N ≈ 4 kN.
- 10% eccentricity (e = 0.1g): F ≈ 3980 × 0.235 ≈ 0.94 kN — already like a 94 kg sideways load, enough to excite vibration.
- 50% eccentricity (e = 0.5g): F ≈ 3980 × 3 ≈ 12 kN, comparable to a bearing's rated load, accelerating wear and risking rub.
Real values are below the linear estimate because saturation caps the peak density, but the trend and order of magnitude hold.

Typical gap values (manufacturer catalogue typical values, varying with centre height, rating, cooling and bearing arrangement): small induction motors 0.25–0.5 mm; medium 0.6–1.2 mm; large or high-speed 1.5–3 mm; frameless torque motors 0.5–1.5 mm for ease of assembly. These are not standard values — use the specific catalogue when selecting.

#### Failure modes and field criteria
An electromagnetic "failure" is not a broken part but an observable consequence of gap-related electromagnetic state departing from design. Four symptoms and criteria:
1. **Uneven gap (eccentricity / non-concentric end shields).** Symptom: a twice-electrical-frequency (2f) component in vibration and noise, present even at no load. Criterion: measure vibration severity (velocity RMS in mm/s) per GB/T 10068-2020, Mechanical vibration of machines with centre heights 56 mm and above — measurement, evaluation and limits; exceeding the limit for the centre height and mounting arrangement fails it (grades and exact values per the standard text). In the spectrum a prominent 2f peak that barely changes with load points to eccentricity rather than electromagnetic force waves.
2. **Oversized gap causing under-excitation.** Symptom: high no-load current, low power factor, high temperature rise. Criterion: no-load test per GB/T 1032-2023 measures no-load current and loss; compare with the sister machine or factory value — a no-load current 10–15% higher (field rule of thumb) calls for checking gap oversize or magnet weakening.
3. **Rubbing.** Symptom: scoring on rotor outside diameter and stator bore, iron particles, local discolouration. Criterion: visual inspection on teardown plus gap measurement at 4–8 points around the circumference with feeler gauges or a dedicated gap meter; a deviation beyond ±10% of the mean gap (field criterion, not a standard) means uneven gap — check spigot, bearing clearance and rotor run-out.
4. **Magnet weakening / turn-to-turn short.** Symptom: lower back-EMF, less torque at the same current, higher magnetizing current (induction machines). Criterion: three-phase back-EMF imbalance and abnormally high no-load loss; compare no-load and locked-rotor data per GB/T 1032-2023 against history.
In one line: on site, measure "2f vibration component, no-load current, circumferential gap uniformity" and the gap problem is localised without waiting for a teardown.

#### How to read the gap out of the standards
- GB/T 755-2025, Rotating electrical machines — Rating and performance (issued 2025-08-01, effective 2026-02-01, identical to IEC 60034-1): ratings, performance, tolerances and temperature-rise limits. Gap length itself is not specified there, but performance loss caused by gap deviation (efficiency, power factor, temperature rise) is finally judged against its tolerances and limits.
- GB/T 10068-2020, Mechanical vibration of machines with centre heights 56 mm and above — measurement, evaluation and limits: the most direct quantitative criterion for gap eccentricity is vibration severity, graded by centre height and mounting; exact limits per the standard text.
- GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines (issued 2008-05-28, effective 2009-01-01, identical to IEC 60050-411:1996): normative definitions of air gap, flux density, flux; cite it when writing reports.
- GB/T 3102.5-1993, Quantities and units — Electromagnetism: the basis for the units and dimensions of B (T), Φ (Wb), H (A/m), μ (H/m) and w (J/m³); the dimensional check above follows it.
- GB/T 1032-2023, Test methods for three-phase induction motors (issued 2023-09-07, effective 2024-04-01): no-load, locked-rotor and heat tests — the data source for criteria 2 and 4.
- No public clause was found that directly specifies a "gap non-uniformity limit" or a "unilateral magnetic pull limit"; engineering practice judges indirectly through manufacturer specifications and vibration standards, and exact values follow the manufacturer's technical conditions.

#### Common variants (typology)
**Four gap configurations** (how the gap is laid out decides where storage and force point):

| Form | How the gap runs | Typical gap | Storage/force character | Main cost |
| --- | --- | --- | --- | --- |
| Radial gap (standard induction/PM) | along the radius, cylindrical surface | 0.25–3 mm (by centre height) | tangential stress makes torque, normal stress makes unilateral pull | uneven gap turns straight into vibration |
| Axial gap (disc machine) | along the axis, two flat faces | 0.5–2 mm | large pole faces, high torque density; twin gaps cancel normal pull | flatness and axial stiffness critical, disc machining hard |
| No gap (transformer, solid magnetic path) | iron to iron, closed | ≈ 0 (only interlaminar gaps) | almost all flux alternates in iron, no electromechanical conversion | no torque, only loss and heat |
| Deliberately large gap (torque motors, magnetic bearings) | widened on purpose | 1–5 mm or more | total storage grows with volume, linearity good, tolerances loose | excitation ampere-turns and magnet material grow, power factor drops |

**Three "storage" forms compared** (all called storage, different physics):

| Storage form | Density formula | Key quantities | Order-of-magnitude example | Interface with the machine |
| --- | --- | --- | --- | --- |
| Magnetic storage | w = B²/(2μ) | B (T), μ (H/m) | air at 1 T → 0.4 J/cm³; silicon steel at the same B → 8×10⁻⁵ J/cm³ | exchanged directly with the shaft in the gap |
| Electric storage | w = ½εE² | E (V/m), ε (F/m) | comparable density needs kV/mm-class fields in capacitors | not used in motors; belongs to the DC-link capacitor |
| Mechanical spring storage | W = ½kθ² | k (N·m/rad), θ (rad) | k = 100 N·m/rad twisted 0.1 rad → 0.5 J | shaft torsional oscillation, coupled to gap storage |

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section view (perpendicular to the axis) of air-gap energy: the orange band between stator and rotor is the gap ring, flux arrows cross it, and the gap length g and the energy density formula w = B² ÷ (2μ) are labelled">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="170" cy="108" r="82" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <circle cx="170" cy="108" r="58" fill="var(--bg)"/>
  <circle cx="170" cy="108" r="52" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <circle cx="170" cy="108" r="55" fill="none" stroke="var(--orange)" stroke-width="6" stroke-opacity=".6"/>
  <circle cx="170" cy="108" r="12" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <line x1="170" y1="60" x2="170" y2="46" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(170 46) rotate(-90)"/>
  <line x1="170" y1="156" x2="170" y2="172" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(170 172) rotate(90)"/>
  <text x="16" y="44" fill="var(--text-2)">Stator core</text>
  <line x1="60" y1="48" x2="100" y2="65" stroke="var(--text-3)" stroke-width="1"/>
  <text x="238" y="52" fill="var(--orange)">Air gap: energy home</text>
  <line x1="236" y1="56" x2="210" y2="70" stroke="var(--orange)" stroke-width="1"/>
  <text x="188" y="182" fill="var(--brand)">Flux Φ</text>
  <line x1="188" y1="178" x2="172" y2="170" stroke="var(--brand)" stroke-width="1"/>
  <text x="300" y="124" fill="var(--text-3)">Rotor</text>
  <line x1="296" y1="120" x2="222" y2="113" stroke="var(--text-3)" stroke-width="1"/>
  <text x="238" y="170" fill="var(--orange)">g ≈ 0.5 mm</text>
  <line x1="234" y1="166" x2="209" y2="147" stroke="var(--orange)" stroke-width="1"/>
  <text x="200" y="20" text-anchor="middle" fill="var(--text)">w = B² ÷ (2μ)</text>
  <text x="200" y="198" text-anchor="middle" fill="var(--text-2)">Gap energy varies with rotor angle</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">High permeability: lower energy density at the same B</text>
  </g>
</svg>
```

### 一句话
The orange ring is the air gap: flux crosses it, and energy is stored here.

### 使用场景
**什么时候用**
- Assembling the full reason "the gap is the motor's heartland"
- Estimating the square-law payoff of raising flux density on torque
- Converging the magnetic, loss and mechanical lines at the gap

**什么时候不用**
- Looking up torque values — t3's torque equation and t8's design flow
- Energy inside magnets — the magnet account follows the demagnetization curve
- Transformers (no motion) — no gap-storage exchange

### 主线位置
当前: 2
标题: Grasp the principles
说明: The closing card of electromagnetic basics: the energy view ties the topic together and unveils the gap as the "trading hall"

1. Turn it —— the self-centring pull in your hand
2. Keep the formula —— w = B² ÷ (2μ) favours air
3. Fix the venue —— only gap storage changes with angle
4. Thread three identities —— reluctance, storage and precision constrain each other
5. Know the limits —— storage is a field density, not goods piled in air

### 容易混淆
- vs **Iron's storage**：iron carries more flux but stores less energy (high permeability); the gap carries less flux yet stores more — "flux" and "energy" live apart.
- vs **Gap flux density**：density is intensive, storage is density times volume; widening the gap keeps density but changes the total with volume.
- vs **Capacitor storage**：electric storage scales with εE², magnetic storage with B²/μ — a dual relationship; machines use the magnetic one.
- vs **Coenergy**：stored energy W and coenergy W′ are different thermodynamic potentials and their torque expressions differ by a sign; use coenergy at constant current, energy at constant flux linkage.

### 选择题
All else equal, shortening the gap from 0.5 mm to 0.3 mm while holding the same gap flux density — how does the total gap magnetic storage change?
- A. Unchanged
- B. Roughly 0.6 times
- C. Roughly 1.7 times
- D. Fourfold
答案: B
解析: See "Worked example": total storage = energy density × gap volume. With density fixed, volume scales with gap length, 0.3 ÷ 0.5 = 0.6. But the MMF needed to hold the same density also drops sharply, so the shorter gap still wins overall.

### 接下来学什么
- [[pmsm-body-overview]] —— t3 opens: gap storage inside the PMSM's full magnetic picture
- [[air-gap-flux-and-psi-f]] —— how t3's ψf inherits the gap density
- [[magnetic-circuit-concept]] —— the gap's other face as reluctance king

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2 (magnetic-circuit calculation, coenergy and torque, Ch. 1)
- 《电磁学》Electromagnetics, 4th ed., Ch. 4 "Steady Magnetic Field" (magnetic energy and energy density): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 755-2025, Rotating electrical machines — Rating and performance, issued 2025-08-01, effective 2026-02-01, identical to IEC 60034-1 (performance tolerances and temperature-rise limits)
- GB/T 10068-2020, Mechanical vibration of machines with centre heights 56 mm and above — measurement, evaluation and limits (vibration criterion for gap eccentricity)
- GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines, issued 2008-05-28, effective 2009-01-01, identical to IEC 60050-411:1996 (air gap, flux density terminology)
- GB/T 3102.5-1993, Quantities and units — Electromagnetism (units and dimensions of T, Wb, A/m, H/m, J/m³)
- GB/T 1032-2023, Test methods for three-phase induction motors, issued 2023-09-07, effective 2024-04-01 (no-load, locked-rotor and heat test methods)
