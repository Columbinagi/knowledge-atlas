## 324. Cogging Torque

- id: `cogging-torque`
- 主题: `t3`

### 你可能会说

> Turning the rotor by hand with no power, there is a ratcheting "click"; let go and it settles into one position. Where does this force come from?

### 是什么

Cut the power and leave the drive disconnected; turn the shaft of a permanent-magnet motor slowly. Every tooth pitch you feel one "grip–release"; let go and the rotor settles at a fixed position by itself. This is not bearing friction and not remanence; it is the magnets and the stator slots "seeking the position of least reluctance." Magnet flux prefers the high-permeance path, and as the rotor turns, teeth and slots sweep past the magnet edges, so the air-gap magnetic energy rises and falls with angle; the rate at which that energy falls with angle is the cogging torque. It needs no current, so it exists unpowered.

The formula comes later; first remember: this is a positioning torque that stays on without power.

### 别名

Detent torque、Cogging、Slot-positioning torque、Cogging effect

### 正文分点

#### The period you can feel by hand
With no power, turn the rotor slowly and record the resistance with a torque sensor (or by hand): it is not constant but rises and falls periodically with angle, repeating several times per revolution. The count depends on how teeth and poles are paired, not simply on the tooth count. This periodicity is cogging's most direct signature. Do not rely on feel, though: GB/T 30549-2014, General specification for permanent magnet AC servo motors, defines cogging torque as the periodic torque produced during one revolution with the windings open-circuited, because the slotted armature core makes the rotor seek the minimum-reluctance position; its test clauses give the measurement items (lever method and torque-transducer method). With a torque transducer, drop the speed to a few revolutions per minute so the rotor is quasi-static; at higher speed rotor inertia and sensor filtering flatten the peaks and the reading comes out low. The measurement procedure and pass/fail reading belong to [[cogging-torque-test]] (t9).

#### Flux looking for the easiest path
Stator teeth are iron with high permeance; slots are air and copper with low permeance. When a magnet edge faces a tooth, flux passes easily and the air-gap energy is low; when it faces a slot, flux must detour and the energy is high. As the rotor turns, each magnet edge swings between "facing tooth" and "facing slot," so the energy rises and falls. The system always moves toward lower energy, so the rotor is pulled toward the "facing tooth" position. That is the physical origin of the positioning torque.

#### Writing it as energy versus angle
Let W be the air-gap magnetic energy in joules (J) and θ the rotor mechanical angle in radians (rad); the cogging torque T_cog, in newton-metres (N·m), equals the rate at which energy falls with angle:

T_cog = −dW/dθ

The minus sign says the torque points toward decreasing energy. The dimension is J/rad = N·m, consistent with torque. This card adds only T_cog; W and θ have already appeared in [[magnetic-energy-and-air-gap]].

Writing the energy as a sine of angle gives an order-of-magnitude estimate: W(θ) = W̄ + (ΔW/2)·cos(N_c·θ), where ΔW is the peak-to-peak energy swing (J) and N_c the number of cogging cycles per revolution. Substituting into T_cog = −dW/dθ gives T_cog,pp = ΔW·N_c. Worked example: a 12-slot 10-pole motor with ΔW = 0.8 mJ and N_c = 60 gives T_cog,pp = 0.8×10⁻³ × 60 = 0.048 N·m; against a 2 N·m rating that is 2.4%. This is an order-of-magnitude estimate that ignores saturation and end effects; measurements usually scatter around it.

#### Cycle count fixed by the slot-pole combination
The cogging cycle count is not the tooth count; it is fixed by the least common multiple of slot number Q and pole number 2p: N_c = LCM(Q, 2p) cycles per revolution, mechanical period θ_c = 360°/N_c, which is 2p/gcd(Q, 2p) cycles per tooth pitch (θ_s = 360°/Q). Three common combinations:
- 12 slots, 10 poles: N_c = 60, 6° period, 5 cycles per tooth pitch; at 60 r/min the base frequency is f_c = N_c·n/60 = 60 Hz.
- 9 slots, 8 poles: N_c = 72, 5° period, 8 cycles per tooth pitch.
- 48 slots, 8 poles: N_c = 48, 7.5° period, 1 cycle per tooth pitch.

The larger N_c, the more cycles the same energy swing is spread over and the lighter each "click" — the geometric reason fractional-slot concentrated-winding servos feel smoother at low speed. Conversely, an integer-slot design (48/8) aligns only once per tooth pitch, the attraction is concentrated, and the cogging peak is usually larger (typical values; depends on air gap and magnet shape). The base frequency also explains NVH tracing: as n changes, the frequency of this pure tone moves linearly with speed in proportion to N_c/60.

#### Typical magnitude: peak-to-peak as a share of rated torque
Datasheets and papers usually quote the peak-to-peak value T_cog,pp in mN·m or N·m; for comparison across motors use the ratio T_cog,pp/T_N. Well-designed PM servos typically sit at 0.5%–3% (typical values; varies with frame size, air gap and magnet shape); unoptimised integer-slot designs without skew can exceed 5%. Direct-drive and torque motors have large rated torque and a large air gap, so the absolute peak may be hundreds of mN·m while the ratio stays low. Never judge by the absolute number alone: 0.1 N·m of cogging is 5% of a 2 N·m rating but only 0.5% of 20 N·m. Test speed also changes the reading: quasi-static (a few r/min) gives the largest peak; loaded high-speed measurements are flattened by inertia and filtering.

#### How to press it down
Three routes. First, skewing or segmenting the magnets: phase-shift the cogging waves of the axial segments so they cancel when stacked, at the cost of axial force and process (see [[rotor-skew-and-segmentation]]). Second, choose a slot-pole combination that raises the cogging base frequency and spreads its amplitude, so the winding and magnetic path filter it more easily (see [[slot-pole-combination]]). Third, auxiliary slots or tooth-tip shaping: add a deliberate anti-phase perturbation to cancel the main wave. All three act on "how energy varies with angle," not on the current.

An analogy: cogging is like pushing a door with detent balls, clicking at every notch. Where it fails: a detent is a mechanical catch, while cogging is magnetic energy varying with angle; a door's catch can be removed, but cogging can only be reduced by changing the magnetic path — never to zero.

#### Design trade-offs: the cost of the three suppression routes
- Skewing or skewed slots: phase-shifts the cogging wave along the axis so the segments cancel. The costs: the skew factor reduces the fundamental back-EMF (a few percent for one tooth-pitch skew), axial magnetic pull and end leakage grow, and magnet segmentation plus stacking complicate the process. In a 48-slot motor one tooth pitch is 7.5° mechanical; a typical skew removes 70%–90% of the fundamental but not the second harmonic.
- Slot-pole combination: fractional-slot concentrated windings (12/10, 9/8) give large N_c and low cogging, at the cost of a lower winding factor (about 0.933 for 12/10 and 0.945 for 9/8, typical values), rich MMF harmonics, and higher rotor eddy-current loss and high-frequency noise risk; integer-slot designs (48/8) have a high winding factor and good torque density, at the cost of a high cogging peak that must be recovered by skew.
- Auxiliary slots and magnet shaping: 1–3 small slots in the tooth tip, a rounded tooth crown, a magnet pole-arc ratio of 0.8–0.9, or chamfered magnet edges add an anti-phase permeance perturbation to cancel the main wave. Costs: a larger effective air gap, a small drop in average torque, and more complex stamping and stacking.
- Selection rule: low-speed direct drive and servo favour fractional slots plus skew; high-speed high-torque duty favours integer slots plus skew; low-volume cost-sensitive designs use auxiliary slots or pole-arc shaping. All three change the magnetic path, not the current.

#### How the tolerance chain amplifies cogging
Cogging is very sensitive to air-gap uniformity. A small servo has a typical air gap δ of 0.5–0.8 mm (0.3–0.5 mm on smaller frames), while magnet thickness tolerances of ±0.05 mm, rotor runout of 0.03–0.05 mm and stator bore concentricity of about 0.05 mm stack up to a local air-gap deviation of 5%–10%. A 10% air-gap deviation typically raises the cogging peak by 10%–20% (estimate; depends on saturation) and adds a unilateral magnetic pull. Skew angle errors are equally damaging: ±0.5° mechanical per magnet segment leaves the segment waves out of phase, so cancellation is incomplete. The drawing should therefore control the inputs — air gap, magnet angle, skew angle, concentricity — and leave the resulting cogging torque to prototype measurement.

#### Failure modes and field criteria
- Low-speed crawl: with a 1–10 r/min setpoint the actual speed jerks, and the position trace shows N_c steps per revolution. Criterion: low-speed speed ripple above the application limit (e.g. ±5%, a typical acceptance line), or q-axis current spikes repeating N_c times per revolution; rule out guideway friction and speed-loop gain before blaming cogging.
- Position error: with power off or zero-current hold, the rotor snaps to the nearest aligned position, so bidirectional repeatability shows a fixed error pattern repeating N_c times per revolution. Criterion: the error period matches the number of clicks counted by hand.
- NVH pure tone: at low speed a narrowband tone at f_c = N_c·n/60 appears whose frequency moves linearly with speed; order analysis shows a peak at order N_c. Bearing fault frequencies do not move this cleanly with speed, which distinguishes the two.
- Degradation after assembly: after a magnet batch change or re-stacking, cogging rises more than 30% above the prototype (typical criterion) while no-load current and vibration grow — re-measure air gap and rotor runout instead of retuning the controller.
- Misdiagnosed as bearing roughness: bearing roughness repeats once per revolution, is irregular and temperature-dependent; cogging repeats strictly at N_c, exists unpowered, and barely changes between cold and hot.

#### How to use the standard clauses
The most direct clause set is GB/T 30549-2014, General specification for permanent magnet AC servo motors: it defines cogging torque in its terminology and gives the measurement items (lever method, torque-transducer method) in its test clauses; a product-specific technical specification then sets the limit. Three standards cover different ground and must not be mixed: GB/T 30549-2014 covers terminology, technical requirements and tests for servo motors; GB/T 22669-2008, Test methods for three-phase permanent magnet synchronous motors, covers no-load back-EMF and torque measurement (its torque transducer accuracy is not lower than class 0.5 for general tests) but sets no cogging limit; GB/T 755-2025, Rotating electrical machines — Rating and performance, covers rating and performance. Judging cogging against a temperature-rise clause, or vibration against a cogging limit, is citing the wrong standard. The detailed test procedure, speed and inertia handling belong to [[cogging-torque-test]] in t9.

#### Common variants (typology)
By magnet location: surface-mounted (SPM) cogging comes mainly from the permeance step at magnet edges and slot openings; with a large air gap and thin magnets T_cog,pp/T_N is typically 1%–3%. Interior (IPM) magnets sit inside the core, so cogging comes from the combined reluctance of the flux barriers and stator slots, the waveform is more complex, and reluctance-torque ripple is superimposed — read it together with [[torque-ripple]].
By slot-pole combination: integer-slot designs have small N_c and a high cogging peak but a high winding factor and good torque density; fractional-slot concentrated windings have large N_c and low cogging but rich MMF harmonics and higher rotor loss and noise risk. The three combinations 12/10, 9/8 and 48/8 give N_c = 60, 72 and 48 — the row most often compared at selection time.
By back-EMF waveform: sine-wave machines (SPM with a sine winding) show low-speed ripple dominated by cogging and the 6th harmonic; in trapezoidal BLDC the commutation torque step is usually an order of magnitude larger, so cogging is often masked by commutation ripple (see [[pmsm-vs-bldc-boundary]]).
By suppression route: skew or skewed slots, pole-arc shaping, auxiliary slots and slot-pole choice — four routes that change axial phase shift, circumferential permeance, stator-side permeance and N_c itself, with different costs, usually combined in pairs.

Boundary: this card covers only the mechanism, period, magnitude, suppression routes and field criteria of cogging. Test procedures and limit interpretation belong to [[cogging-torque-test]] (t9); the loaded total fluctuation belongs to [[torque-ripple]]; skew process and segmentation belong to [[rotor-skew-and-segmentation]] (t5); slot-pole selection belongs to [[slot-pole-combination]] (t8).

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cogging torque, cross-section perpendicular to the motor axis: left, magnet boundary aligned with a stator tooth at maximum permeance; right, rotor offset by half a tooth pitch with the magnet pulled back; schematic, not to scale">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <text x="8" y="14" fill="var(--text-3)">Cross-section (⊥ to axis), not to scale</text>
  <text x="8" y="30" fill="var(--text-3)">orange = N pole, purple = S pole</text>
  <circle cx="96" cy="112" r="58" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="96" cy="112" r="52" fill="var(--bg)"/>
  <rect x="90" y="60" width="12" height="10" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="90" y="154" width="12" height="10" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="44" y="106" width="10" height="12" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="138" y="106" width="10" height="12" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="96" cy="112" r="38" fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M96 84 A28 28 0 0 1 96 140 L96 150 A38 38 0 0 0 96 74 Z" fill="var(--orange)" fill-opacity=".6" stroke="var(--orange)" stroke-width="1"/>
  <path d="M96 84 A28 28 0 0 0 96 140 L96 150 A38 38 0 0 1 96 74 Z" fill="var(--purple)" fill-opacity=".6" stroke="var(--purple)" stroke-width="1"/>
  <circle cx="96" cy="112" r="9" fill="var(--gray-4)"/>
  <line x1="86" y1="48" x2="92" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="8" y="52" fill="var(--text-2)">stator tooth</text>
  <line x1="158" y1="96" x2="136" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="160" y="92" fill="var(--text-3)">air gap</text>
  <line x1="156" y1="144" x2="121" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="160" y="148" fill="var(--orange)">magnet</text>
  <circle cx="296" cy="112" r="58" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="296" cy="112" r="52" fill="var(--bg)"/>
  <rect x="290" y="60" width="12" height="10" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="290" y="154" width="12" height="10" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="244" y="106" width="10" height="12" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <rect x="338" y="106" width="10" height="12" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="296" cy="112" r="38" fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1"/>
  <g transform="rotate(45 296 112)">
    <path d="M296 84 A28 28 0 0 1 296 140 L296 150 A38 38 0 0 0 296 74 Z" fill="var(--orange)" fill-opacity=".6" stroke="var(--orange)" stroke-width="1"/>
    <path d="M296 84 A28 28 0 0 0 296 140 L296 150 A38 38 0 0 1 296 74 Z" fill="var(--purple)" fill-opacity=".6" stroke="var(--purple)" stroke-width="1"/>
  </g>
  <circle cx="296" cy="112" r="9" fill="var(--gray-4)"/>
  <path d="M353 79 A66 66 0 0 0 307 47" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
  <path d="M307 47 L318 44 L316 54 Z" fill="var(--orange)"/>
  <text x="396" y="34" text-anchor="end" fill="var(--orange)">pulled back</text>
  <text x="96" y="196" text-anchor="middle" fill="var(--text-2)">aligned: max permeance</text>
  <text x="296" y="196" text-anchor="middle" fill="var(--text-2)">offset by half pitch</text>
  </g>
</svg>
```

### 一句话
Teeth aligned grip the magnets; offset half a tooth, the rotor is pulled back.

### 使用场景
**什么时候用**
- Servo and direct-drive low-speed smoothness, or NVH (noise, vibration, harshness) whine tracing
- As a low-speed quality metric when reviewing slot-pole and skew proposals
- Explaining field symptoms like "granular when turned by hand, settles when released"

**什么时候不用**
- Total torque fluctuation under load — that is [[torque-ripple]]
- High-speed, high-torque duty where cogging is negligible — do not over-engineer
- Cogging test methods — t9

### 主线位置
当前: 2
标题: Grasp the principles
说明: The currentless positioning torque, the core metric of low-speed quality

1. Feel the period —— present by hand, varying with angle
2. Find the root —— flux seeks the highest-permeance path between teeth and slots
3. Write the relation —— torque equals the fall rate of energy with angle
4. Learn suppression —— skew, slot-pole choice, auxiliary slots

### 容易混淆
- vs **Torque ripple**：cogging exists unpowered and is one ingredient of ripple; ripple is the loaded total, including harmonics and reluctance components.
- vs **Bearing roughness**：bearing roughness is mechanical friction with an irregular per-revolution pattern; cogging is magnetic and repeats by the slot-pole period.
- vs **Remanence**：remanence is the magnet's own magnetic state; cogging is a positioning force from magnetic-path geometry, not the same thing as "having remanence."

### 选择题
One of the most direct structural means to cut cogging torque is?
- A. Increasing winding resistance
- B. Rotor skewing or segmented magnet offset
- C. A thicker shaft
- D. Higher bus voltage
答案: B
解析: See "How to press it down": skew and segmentation phase-shift the segment cogging waves and cancel them, cutting the peak directly; resistance, shaft size and bus voltage do not change "how energy varies with angle."

### 接下来学什么
- [[torque-ripple]] —— placing cogging in the loaded-fluctuation panorama
- [[rotor-skew-and-segmentation]] —— skew's costs and process (t5)
- [[slot-pole-combination]] —— choosing the combination at the source (t8)

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 30549-2014 General specification for permanent magnet AC servo motors: General Administration of Quality Supervision, Inspection and Quarantine (AQSIQ), Standardization Administration of China, 2014 (terminology and test methods for cogging torque, torque constant and back-EMF constant)
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: AQSIQ, Standardization Administration of China, 2008 (no-load back-EMF, torque measurement)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation (SAMR), Standardization Administration of China, 2025
