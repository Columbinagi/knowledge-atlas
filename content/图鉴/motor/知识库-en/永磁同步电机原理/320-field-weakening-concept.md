## 320. Field Weakening Concept

- id: `field-weakening-concept`
- 主题: `t3`

### 你可能会说

> Isn't the magnet field fixed? How can "field weakening" push the speed higher — what actually happens in the body?

### 是什么

Drag a permanent-magnet motor up to speed without feeding it drive current and measure the winding terminals: the faster it turns, the higher the voltage, until it reaches the ceiling the inverter can supply. Once it hits that ceiling, the drive can no longer push current in, and torque stalls. Field weakening is the move that, at this point, splits off a share of the stator current to cancel the magnet field: the effective air-gap flux linkage is thinned, back-EMF at the same speed drops, voltage margin returns, and the speed can climb further. It does not alter the magnets; it makes the winding build an opposing field of its own. Whether a machine can extend speed by weakening depends on Ld and the current budget, not on the magnet grade.

The formula comes later. First keep the direction of the operation: part of the current produces no torque and only presses the field down.

### 别名

Field-weakening operation、Demagnetizing speed extension、Flux weakening、Flux-thinning mode

### 正文分点

#### See the ceiling on the bench first
Drive the motor as a generator with the winding open and measure the line voltage: it rises almost in proportion to speed. Connected to an inverter, the bus voltage and modulation seal the deliverable voltage at a fixed value; at some speed the back-EMF alone eats that whole allowance, and the drive has no margin left to push current. That point is base speed. To go faster, the back-EMF itself must come down.

#### Where the opposing field comes from
The stator current can be split by direction. The component along the magnet field is the direct-axis current id, in amperes (A); make it negative and it builds an MMF on the direct axis (the magnet-field direction) that opposes the magnets. The magnets are not demagnetized; the effective flux linked by the winding is merely reduced by this opposing MMF. Remove id and the linkage returns at once — a reversible vector superposition, not a damaged magnet.

#### How the effective linkage is computed
The linkage the magnets themselves provide is the permanent-magnet flux linkage ψf, in webers (Wb); the direct-axis current id adds a further share Ld·id through the direct-axis inductance Ld, in henries (H). Their sum is the total linkage the stator actually links (in webers, Wb):

total linkage = ψf + Ld·id

With id negative, the second term is negative and the total linkage shrinks. Back-EMF is proportional to "speed × linkage", so a shorter linkage means lower back-EMF at the same speed. This card adds only Ld and id; ψf and "speed" have appeared in earlier cards, and only their units are restated here.

#### How far weakening pushes the speed: a worked example
Put numbers into one example machine (all typical or calculated values): p = 4 pole pairs, ψf = 0.08 Wb, Ld = 0.10 mH, Lq = 0.25 mH, peak phase-current magnitude Is = 200 A, 400 V bus. The phase-voltage magnitude limit in the SVPWM linear range is about Umax = Udc/√3 ≈ 231 V.

Base speed (id = 0, iq = 200 A, resistance ignored first): phase-voltage magnitude = ωe·√(ψf² + (Lq·iq)²) = ωe·√(0.08² + 0.05²) = 0.0943·ωe (V). Setting it equal to 231 V gives electrical angular speed ωe ≈ 2449 rad/s; dividing by 4 pole pairs gives a mechanical angular speed of 612 rad/s, or n ≈ 5847 r/min (calculated). That is base speed.

At 8000 r/min the mechanical angular speed is 837.8 rad/s and ωe = 4 × 837.8 ≈ 3351 rad/s. The linkage magnitude the voltage allows is √(λd² + λq²) = Umax/ωe ≈ 0.0689 Wb. Take id ≈ −167 A, so the direct-axis linkage λd = 0.08 + 0.0001 × (−167) ≈ 0.0633 Wb; the quadrature axis is left with only λq ≈ √(0.0689² − 0.0633²) ≈ 0.0273 Wb, hence iq = λq/Lq ≈ 109 A. Then Is = √(167² + 109²) ≈ 199 A, exactly using up the current budget.
Torque T = 1.5p·[ψf·iq + (Ld − Lq)·id·iq] = 6 × [0.08 × 109 + 0.00015 × 167 × 109] ≈ 68.7 N·m (calculated), about 72% of the 96 N·m at base speed; power 68.7 × 837.8 ≈ 57.6 kW, essentially level with the 96 × 612 ≈ 58.8 kW at base speed — that is the arithmetic behind the "constant-power zone".

What if we do not weaken: at 8000 r/min the back-EMF E = ωe·ψf ≈ 268 V, already about 37 V above the 231 V ceiling, so no current can be forced in and the speed cannot be reached. Weakening spends 167 A on the direct axis, which produces no torque, and leaves only 109 A to work with — the cost is right there on the balance sheet.

The extension limit: give all the current to the direct axis (id = −200 A, iq ≈ 0) and λd = 0.08 − 0.02 = 0.06 Wb, ωe = 231/0.06 ≈ 3850 rad/s, or n ≈ 9190 r/min (calculated, resistance ignored, and torque is zero at that point). Raise Ld to 0.15 mH and the same 200 A can press λd down to 0.05 Wb, lifting the limit to about 11,030 r/min — Ld's contribution to speed extension is, in this equation, "how much speed per millihenry". Real designs keep margin for demagnetization and temperature rise; the extension ratio is typically taken in the 1.2–2.5 range (typical values).

#### What the standards assess in the weakening zone
Field-weakening control itself has no national-standard clause; the torque, speed and temperature rise in the weakening zone have to be assessed against the drive-system or rotating-machine standards:
- GB/T 18488-2024《电动汽车用驱动电机系统》, issued and effective 2024-05-28: specifies model designation, technical requirements, test methods, inspection rules and marking for drive motor systems; maximum speed, peak and continuous torque, efficiency and similar items are assessed under it. The exact items and limits are given in the standard text.
- GB/T 755-2025《旋转电机 定额与性能》, issued 2025-08-01, effective 2026-02-01: covers ratings and performance; the weakening zone is a continuous-duty condition, and temperature rise is graded by insulation class — the specific limits are given in the standard text. Temperature rise below base speed and in the weakening zone must be measured separately; one operating point does not represent the whole range.
- GB/T 22669-2008《三相永磁同步电动机试验方法》, issued 2008-12-31, effective 2009-11-01: gives test items and methods for PM synchronous machines, including measurement of pull-out torque, pull-in torque and minimum torque, and may be referenced for synchronous machines fed from variable-frequency supplies. Torque capability and the loss-of-synchronism boundary in the weakening zone can be logged on the bench following its torque-measurement convention.

#### Common variants (typology)
Weakening capability is set first by rotor structure, then by the implementation:
| Rotor type | What weakening relies on | Extension ratio (typical) | Main cost |
|---|---|---|---|
| Surface-mounted SPM | Ld and Lq are both small and close, so only negative id is available | 1.2–1.5 | Large weakening current, high copper loss, small demag margin |
| Interior IPM | Flux barriers make Ld large, so the same id cancels more flux | 2–3 or higher | Barriers take space, more leakage, complex process |
| PM-assisted synchronous reluctance | Very high saliency, wide weakening range | Above 3, varies widely by design | Low power factor, torque ripple, saturation sensitivity |

The implementation is not unique either: current weakening (negative id, body side, this card) adds no hardware but costs copper loss; raising the bus voltage (an 800 V platform or a boost stage) raises Umax from the system side and extends speed without weakening current, at the cost of device voltage rating and cost; series/parallel or star-delta winding switching changes turns per phase, which directly changes ψf and Ld, at the cost of contactors and extra failure points. The three can be stacked, so engineering starts with the voltage budget and then decides which side to spend on.

#### Failure phenomena: how to judge runaway weakening and demagnetization
Runaway weakening is a chain: voltage saturates first → the current loop then saturates → current commands can no longer be met → torque collapses and speed oscillates. Bench criteria:
- The modulation index is pinned at 1 (the SVPWM linear range fully used, phase-voltage fundamental near Udc/√3 ≈ 231 V at a 400 V bus); on a scope the phase voltage starts to clip.
- At the same speed, pushing the id command further negative makes torque fall rather than rise, or the speed shows a periodic swing.
- Bus current rises abnormally while output power does not: the current is being spent on weakening and copper loss, and the efficiency map shifts down across the high-speed region.

Irreversible demagnetization versus weakening past the limit:
- No-load back-EMF more than 5% below the factory value, with the current needed for the same torque rising in step and the effect stronger when hot; re-zeroing the angle or adding more weakening does not recover it. See [[magnet-temperature-risk]] and [[short-circuit-demag-protection]].
- High temperature stacked on a large negative id is the most dangerous combination: temperature moves the magnet working point toward the knee, and a little more weakening crosses it, so the weakening zone needs tighter temperature protection than the base-speed zone.

Weakening too deep (no limit crossed, but uneconomical):
- At the same speed and torque the rms phase current is higher than necessary and copper loss and temperature rise climb; the criterion is a lower high-speed efficiency and higher current than a comparable platform, not a hard fault.

#### Costs and limits
Negative id makes no torque yet still occupies current and heats the copper, so efficiency drops in the weakening zone. Too much id can push the magnet's working point past the knee of the demagnetization curve into irreversible demagnetization — an accident, not normal weakening. Weakening capability roughly scales with "current capacity × Ld": the larger Ld, the more flux a given id cancels; high-speed machines often deepen their flux barriers precisely to raise Ld.

An analogy: weakening is like drawing a gauze curtain over an over-bright room. Where the analogy fails: a curtain blocks light, while weakening makes the winding build an opposing field to cancel it, leaving the magnets untouched; and a curtain can be pulled back at any time, whereas crossing the demagnetization limit cannot be undone.

Boundary: allocating current between the direct- and quadrature-axis currents is control work, part 4; the magnet demagnetization curve itself belongs to t5's [[demag-curve-working-point]]; how base speed is calculated from the voltage equation belongs to [[voltage-equation-and-emf-limit]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PM rotor cross-section view (single transverse-section view): circular laminated rotor core, shaft as concentric circles, V-shaped magnet slots with magnets hatched in the opposite direction, dash-dot d-axis through the pole centre; orange arrow is the magnet linkage ψf, green opposing arrow is the negative-id MMF">
  <defs>
    <pattern id="h320-core-en" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h320-shaft-en" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h320-mag-en" width="6" height="6" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--orange)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="200" cy="120" r="78" fill="url(#h320-core-en)" stroke="var(--text-2)" stroke-width="2.4"/>
  <rect x="194" y="52" width="12" height="34" fill="url(#h320-mag-en)" stroke="var(--orange)" stroke-width="2" transform="rotate(25 200 120)"/>
  <rect x="194" y="52" width="12" height="34" fill="url(#h320-mag-en)" stroke="var(--orange)" stroke-width="2" transform="rotate(-25 200 120)"/>
  <rect x="194" y="52" width="12" height="34" fill="url(#h320-mag-en)" stroke="var(--orange)" stroke-width="2" transform="rotate(155 200 120)"/>
  <rect x="194" y="52" width="12" height="34" fill="url(#h320-mag-en)" stroke="var(--orange)" stroke-width="2" transform="rotate(205 200 120)"/>
  <circle cx="200" cy="120" r="24" fill="url(#h320-shaft-en)" stroke="var(--text-2)" stroke-width="2.4"/>
  <line x1="200" y1="34" x2="200" y2="206" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="8 3 2 3"/>
  <line x1="192" y1="40" x2="192" y2="16" stroke="var(--orange)" stroke-width="2.4"/>
  <path d="M -5.2 -4.68 L 5.2 0 L -5.2 4.68" fill="none" stroke="var(--orange)" stroke-width="2.4" transform="translate(192 16) rotate(-90)"/>
  <line x1="208" y1="16" x2="208" y2="40" stroke="var(--green)" stroke-width="2.4"/>
  <path d="M -5.2 -4.68 L 5.2 0 L -5.2 4.68" fill="none" stroke="var(--green)" stroke-width="2.4" transform="translate(208 40) rotate(90)"/>
  <text x="40" y="116" font-size="12" fill="var(--text-2)">Rotor core</text>
  <line x1="108" y1="117" x2="146" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="40" y="150" font-size="12" fill="var(--text-2)">Magnet</text>
  <line x1="84" y1="146" x2="164" y2="158" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="298" y="192" font-size="12" fill="var(--text-3)">d axis</text>
  <line x1="294" y1="190" x2="203" y2="186" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="138" y="26" font-size="12" fill="var(--orange)">ψf</text>
  <line x1="156" y1="27" x2="188" y2="26" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="28" font-size="12" fill="var(--green)">−id</text>
  <line x1="234" y1="27" x2="212" y2="27" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Cross-section: V magnets, ψf opposed by −id</text>
  </g>
</svg>
```

### 一句话
Negative id opposes the d-axis field and pulls back-EMF below the voltage ceiling.

### 使用场景
**什么时候用**
- Explaining what keeps an EV drive accelerating above base speed
- Assessing the weakening speed ratio, copper loss and efficiency drop
- Handing Ld and ψf to the control side as weakening parameters

**什么时候不用**
- How current is split between the direct and quadrature axes — part 4
- Fixed-speed small surface machines — weakening never engages
- The magnet demagnetization curve and working point — t5

### 主线位置
当前: 2
标题: Grasp the principles
说明: Body-side physics above base speed: negative id thins linkage and buys speed, at the cost of efficiency and demag margin

1. See the ceiling —— back-EMF rises with speed into the inverter voltage
2. Build the opposing field —— negative id cancels part of the magnet MMF on the d-axis
3. Compute the linkage —— ψ_total = ψf + Ld·id, shorter when id is negative
4. Keep the costs —— current occupied, efficiency down, irreversible demag to avoid

### 容易混淆
- vs **Demagnetization risk**：weakening is controlled, reversible superposition with the working point still safe; a short or overcurrent pushing past the knee is irreversible demagnetization.
- vs **MTPA**：MTPA finds the angle for maximum torque at a given current below base speed; weakening keeps voltage inside the limit above it — relay stages, not the same job.
- vs **"The magnets get erased"**：weakening changes no magnet; it only reduces the effective flux linked by the winding, and removing id restores it.

### 选择题
During field weakening, how does the total linkage seen by the stator relate to the direct-axis current id?
- A. total linkage = ψf + Ld·id; with negative id the total linkage shrinks
- B. The total linkage is independent of id and set only by the magnets
- C. The total linkage grows with the magnitude of id
- D. The total linkage always equals ψf
答案: A
解析: See "How the effective linkage is computed": the d-axis linkage sums the magnet's ψf and the current's contribution Ld·id; negative id makes the second term negative, shortening the total and lowering back-EMF.

### 接下来学什么
- [[voltage-equation-and-emf-limit]] —— the voltage budget weakening must satisfy
- [[magnet-temperature-risk]] —— demag risk when weakening meets high temperature
- [[speed-range-design]] —— how the extension ratio becomes a design target (t8)

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 18488-2024《电动汽车用驱动电机系统》Electric drive motor systems for electric vehicles: SAMR / SAC, 2024 (technical requirements and test methods; items and limits per the standard text)
- GB/T 755-2025《旋转电机 定额与性能》Rotating electrical machines — ratings and performance: SAMR / SAC, 2025 (ratings, performance and temperature-rise grading; limits per the standard text)
- GB/T 22669-2008《三相永磁同步电动机试验方法》Test methods for three-phase permanent magnet synchronous motors: SAC, 2008 (includes pull-out / pull-in / minimum torque measurement)
