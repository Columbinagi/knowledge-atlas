## 316. d-Axis and q-Axis

- id: `dq-axes-concept`
- 主题: `t3`

### 你可能会说

> Design reports and test data are full of id, iq, Ld and Lq, as if the motor really had two axes inside. It is only a change of coordinates — why do motor engineers insist on pinning the frame to the rotor?

### 是什么

Start with a test table: on one machine at fixed speed, the controller slowly swings the current vector from facing the magnets to lying across them; id in the table falls, iq rises, and torque changes with them. To describe this set of numbers consistently you need two axes that turn with the rotor: one along the magnet's magnetization, called the direct axis; one across it, called the quadrature axis. Projecting current onto them gives the two components id and iq.

### 别名
Direct and quadrature axes、dq frame、Rotating reference frame、d/q decomposition

### 正文分点

#### First, a set of report numbers
A surface-machine test report often reads "id = 0, iq = 100 A". That does not mean current flows through half the winding; it means the whole current is projected on the quadrature axis. An interior machine may read "id = −30 A, iq = 95 A" — a deliberate slice pushed toward the negative direct axis. To read either, first know where the two axes point.

#### How the two axes are fixed
The d-axis (direct axis) follows the N-pole magnetization of the magnets and turns with the rotor; the q-axis (quadrature axis) is 90 electrical degrees ahead of d, perpendicular to the magnet field. Because the frame turns with the rotor, the magnet linkage projects as the constant ψf on d and as zero on q. A rotating frame turns something that keeps changing into something that stays constant.

#### Why a rotating frame at all
Three-phase currents and linkages all vary sinusoidally in time; watched directly, they are three waves. Sit on the rotor and the magnet field stands still, while the current becomes two numbers that no longer swing — like watching another horse on a carousel, it seems parked. The analogy fails in one place: a coordinate transform changes only the description, not the physics; scenery looks still from the carousel, but its forces and motion are all still there.

#### Splitting the current into two roads
id is the direct-axis current, in amperes (A), in plain words "the part of the current pushing along the magnets"; iq is the quadrature-axis current, in amperes (A), "the part pushing across them". iq is perpendicular to the linkage and produces the main torque; id is parallel to it and reshapes the field — positive id magnetizes, negative id demagnetizes, which is field weakening. A surface machine gives maximum torque with all current in iq; an interior machine keeps some negative id to earn reluctance torque.

#### Angles count in electrical degrees
The d and q axes turn with the rotor, but their angles are electrical: electrical angle = mechanical angle × p, where p is the pole-pair count (dimensionless). One mechanical revolution is p electrical revolutions, so a multi-pole dq frame out-spins the rotor. ψf, Ld, Lq, id and iq are all defined in this electrical frame; mixing in mechanical angle errs by a factor of p.

What the body can hand to control is ψf, Ld, Lq and the winding resistance. ψf is the magnet flux linkage, in webers (Wb); Ld and Lq are the d- and q-axis inductances, in henries (H); winding resistance is in ohms (Ω). Control uses them to compute torque, efficiency and weakening. Ld and Lq are outputs of magnetic design, ψf of magnets and turns — "what the body gives the controller" is exactly this parameter list.

#### Worked example: electrical angle and resolution for an 8-pole machine at 3000 r/min
Take p=4 (8 poles) and n=3000 r/min, and put numbers on the electrical-angle language:
- mechanical angular speed ω_m=2π·3000/60≈314.2 rad/s; electrical angular speed ω_e=p·ω_m≈1256.6 rad/s; electrical frequency f_e=p·n/60=4×3000/60=200 Hz.
- one mechanical revolution is 360°×4=1440° electrical and takes 1/50 s (3000 r/min), so the electrical angle sweeps at about 72000 °/s.
- position-feedback resolution: a 17-bit absolute encoder counts 2¹⁷=131072 per mechanical revolution, i.e. 360/131072≈0.00275° mechanical per count, which times p=4 is about 0.011° electrical. That is the smallest current-angle step; real calibration accuracy also depends on mounting eccentricity, interpolation and sampling delay, and is commonly 0.05°–0.1° electrical in production (typical values / engineering experience, varying with encoder and mounting process).
- torque side: ψf=0.06 Wb, iq=100 A, id=0, p=4 gives T=1.5·4·0.06·100=36.0 N·m. With a 10° electrical rotor-angle error (surface machine, commanded id=0, iq=100 A), the currents in the true frame become id′≈−17.4 A and iq′≈98.5 A, and torque falls to 1.5·4·0.06·98.5≈35.5 N·m (−1.4%); current magnitude and copper loss are unchanged, but less of the current is useful, so every newton-metre costs more copper loss.

Each number has a job: 200 Hz decides whether the control bandwidth and sampling rate suffice (at 10 kHz switching there are only 50 samples per electrical cycle); 1440° reminds you that mechanical and electrical angles differ by p; 0.011° shows that resolution is not the bottleneck — zero-offset calibration and delay compensation are.

#### Magnitudes and the parameter list
Typical values (varying with power level, cooling and design): ψf 0.05–0.15 Wb; Ld and Lq 0.1–0.5 mH; winding phase resistance from a few milliohms (high-power traction machines) to a few ohms (small servos), always measured with the connection and temperature basis stated; peak current 100–400 A (traction, typical); base speed 3000–6000 r/min (typical); field-weakening multiple 1.2–2.5. These are not independent: f_e=p·n/60 converts speed to electrical frequency, ω_e=p·ω_m converts mechanical to electrical angular speed, Ld and Lq set the size of the ω_e·L·i term in the voltage equation, and ψf sets the back-EMF at a given speed. Get p wrong once and every quantity is off by an integer factor.

#### Checking against standards
- GB/T 2900.25-2008 Electrical Terminology — Rotating Electrical Machines: the source of the definitions of direct axis and quadrature axis. A terminology standard fixes names and definitions, not the transform form, and gives no numbers.
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, clause 6.3 no-load back-EMF measurement: measure the back-EMF waveform and amplitude at a known rotor position, recover ψf and verify that the encoder zero agrees with the d-axis definition; test conditions and connections as stated in the standard text.
- GB/T 18488-2024 Drive Motor System for Electric Vehicles: sets requirements on torque response and control accuracy; the figures and test methods are as stated in the standard text. The coordinate transform itself has no national-standard clause — it is an engineering method, with formulas and coefficients fixed by the controller implementation.
- Counter-example: GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines does not apply to synchronous machines without a DC excitation winding; excitation-current and excitation-winding-resistance items have no counterpart in a PMSM.

#### Failure modes and field criteria
- Encoder zero / initial-angle offset. Criterion: the back-EMF zero crossing (or the d-axis alignment position) departs from the encoder zero by more than 1°–2° electrical (engineering threshold, depending on bandwidth and operating point); symptoms: low torque at the same current, low-speed torque ripple, measured id non-zero with id commanded zero (dq cross-coupling). At 5°–10° the machine shakes in the starting direction and load capability drops visibly.
- Wrong pole-pair count or electrical-angle calibration. Criterion: f_e/n is not p/60 — check the back-EMF frequency on a scope, or count electrical cycles per mechanical revolution (should equal p); symptoms: loss of synchronism at high speed, stall, and voltage saturation early in the field-weakening region.
- Angle filtering and computation delay. Criterion: with id commanded zero, measured id grows linearly with speed (the ω_e·Lq·iq cross-coupling is uncompensated), the drive saturates in voltage early in the field-weakening region and torque collapses; delay compensation belongs to part 4.
- Wrong sign convention (d-axis on the N pole or the S pole; current positive direction). Criterion: with a small open-loop iq>0 command the measured torque direction must match the command; otherwise the position loop becomes positive feedback — judder, creep, even runaway.

#### Common variants (typology)
| Variant | Definition or coefficient | Torque expression | Used where | Common pitfall |
|---|---|---|---|---|
| Equal-amplitude dq | phase-current peak = √(id²+iq²) | T=1.5p[ψf·iq+(Ld−Lq)·id·iq] | mainstream controllers and engineering calculations | mixing with equal-power errs by 1.5× |
| Equal-power dq | transform coefficient √(2/3) | T=p[ψf·iq+(Ld−Lq)·id·iq] | some simulation libraries and academic derivations | Kt and current base must be recomputed |
| d-axis on the N pole | ψf>0, negative id demagnetizes | as above | the usual convention | encoder zero must be aligned to the N pole |
| d-axis on the S pole | differs from the N-pole convention by 180° electrical, ψf negative | as above, signs follow | a few manufacturers | mixing the two conventions flips the torque sign |
| Stationary αβ frame | does not turn with the rotor, α on phase A | cannot give steady torque directly | the intermediate transform step | using αβ as if it were dq yields oscillating quantities |
| Rotating dq frame | turns with the rotor at ω_e | id and iq are DC in steady state | control and steady-state analysis | angle error becomes dq cross-coupling |
| SPM and IPM dq | Ld≈Lq versus Ld<Lq | the latter adds the reluctance term | pick the form by rotor structure | one formula for both miscomputes one of them |

Boundary: this card covers only how the two axes are fixed and why they rotate; the optimal current angle is in [[current-angle-and-mtpa]], how negative id thins the field in [[field-weakening-concept]], pole-pair counting and calibration in [[pole-pairs-in-pmsm]], position sensing, zero calibration and synchronism criteria in [[position-sensing-and-synchronism]], and transforms and current-loop implementation in part 4.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic projection of the dq axes along the shaft axis: the grey circle is the rotor core, the centre is the shaft, the orange rectangle is the magnet; the N-pole direction is the d-axis and 90 electrical degrees ahead is the q-axis; the blue current vector Is projects into id along d and iq along q">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="150" cy="112" r="58" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.2"/>
  <circle cx="150" cy="112" r="13" fill="var(--text-3)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="166" y="98" width="30" height="28" rx="2" fill="var(--orange)" fill-opacity=".7" stroke="var(--orange)" stroke-width="1.2"/>
  <text x="181" y="117" text-anchor="middle" fill="var(--on-brand)">N</text>
  <line x1="150" y1="112" x2="250" y2="112" stroke="var(--purple)" stroke-width="2"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--purple)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(250 112) rotate(0)"/>
  <line x1="150" y1="112" x2="150" y2="40" stroke="var(--green)" stroke-width="2"/>
  <path d="M -5 -4.5 L 5 0 L -5 4.5" fill="none" stroke="var(--green)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(150 40) rotate(-90)"/>
  <line x1="150" y1="112" x2="222" y2="70" stroke="var(--brand)" stroke-width="3" stroke-linecap="round"/>
  <path d="M -5.2 -4.68 L 5.2 0 L -5.2 4.68" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(222 70) rotate(-30)"/>
  <line x1="150" y1="112" x2="222" y2="112" stroke="var(--purple)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="222" y1="112" x2="222" y2="70" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="150" y="30" text-anchor="middle" fill="var(--green)">q-axis</text>
  <line x1="150" y1="34" x2="150" y2="40" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="262" y="116" fill="var(--purple)">d-axis</text>
  <line x1="258" y1="112" x2="250" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="232" y="52" fill="var(--brand)">Is (current)</text>
  <line x1="228" y1="56" x2="212" y2="76" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="236" y="150" fill="var(--purple)">id (d component, A)</text>
  <line x1="232" y1="146" x2="220" y2="113" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="240" y="86" fill="var(--green)">iq (q component, A)</text>
  <line x1="236" y1="82" x2="222" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
d-axis on the N pole, q-axis 90° ahead; the current splits into id and iq.

### 演示注解

Figure note: Orthographic projection along the shaft axis. The grey circle is the rotor core and the small centre circle the shaft; the orange rectangle is the magnet with its N pole on the positive d-axis. The purple arrow is the d-axis (direct axis) and the green arrow the q-axis (quadrature axis), 90 electrical degrees ahead; the blue vector Is is the resultant current, and the two dashed lines project it into id along d and iq along q.

### 使用场景
**什么时候用**
- Reading any design file or test report containing id, iq, Ld, Lq
- Understanding the body-side definitions behind MTPA and weakening
- Handing ψf, Ld, Lq and winding resistance to control

**什么时候不用**
- Single-conductor force direction — the left-hand rule is more direct
- Cogging and mechanical-angle questions — those speak mechanical coordinates
- Time-domain analysis of three-phase waveforms — abc coordinates are natural there

### 主线位置
当前: 2
标题: Grasp the principles
说明: Eighth card: building the rotating frame where the torque equation's language is finalized

1. Fix the axes —— d along magnetization, q 90 electrical degrees ahead
2. Grasp the rotation —— the frame turns with the rotor, AC quantities become DC
3. Split the current —— iq for force, id for the field
4. Hand over parameters —— ψf, Ld, Lq and winding resistance form the interface list

### 容易混淆
- vs **Mechanical angles**：dq counts electrical degrees; one mechanical turn is p electrical turns, so mixing them errs by a factor of p.
- vs **The abc frame**：abc is the static windings' measured quantities; dq is a projection rotating with the rotor — transforms belong to control, the body only supplies parameters.
- vs **The older longitudinal/transverse names**：textbook "longitudinal" and "transverse" axes are the same pair under different names; seeing Ld, Lq, read direct and quadrature.

### 选择题
An 8-pole PMSM (p=4): the rotor turns one mechanical revolution — how many electrical degrees does the dq frame sweep relative to the stator?
- A. 360°
- B. 720°
- C. 1440°
- D. 90°
答案: C
解析: Electrical angle = mechanical angle × p: 360° mechanical with p=4 gives 1440° electrical — a multi-pole dq frame out-spins the rotor.

### 接下来学什么
- [[current-angle-and-mtpa]] —— finding the optimal current angle on the dq plane
- [[field-weakening-concept]] —— how negative id thins the field
- [[torque-equation-psi-f-times-iq]] —— the torque equation's form on this frame, revisited

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors" §3 dq-axis model of the sine-wave PMSM: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrical Terminology — Rotating Electrical Machines, Standardization Administration of China, 2008 (definitions of direct and quadrature axes; a terminology standard, no transform form or numbers)
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, issued 2008-12-31, effective 2009-11-01 (clause 6.3 no-load back-EMF measurement, used to recover ψf and check the rotor-position definition)
- GB/T 18488-2024 Drive Motor System for Electric Vehicles, Standardization Administration of China, effective 2024-05-28 (torque response and control accuracy requirements; figures as stated in the standard text)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, Standardization Administration of China, 2021 (scope excludes synchronous machines without a DC excitation winding; cited here as a counter-example of using the wrong standard)
