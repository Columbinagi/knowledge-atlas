## 110. Brushless DC Motor

- id: `brushless-dc-motor`
- 主题: `t1`

### 你可能会说

> Drones, power tools, cooling fans — all BLDC — they and PMSMs both say "permanent magnet" in the name, so where is the real difference?

### 是什么
A brushless DC motor (BLDC: a permanent-magnet motor in which power transistors replace the brushes and commutator) keeps magnets on the rotor and energizes the stator's three phases in sequence by rotor position, typically with a trapezoidal back-EMF and square-wave drive — essentially the brushed machine's commutator moved into the controller.

### 别名
BLDC、Brushless motor、Electronically commuted DC motor、Square-wave PM motor

### 正文分点
#### The idea: electronic commutation
The root weakness of a brushed machine is a wearing, sparking commutator. BLDC's answer: hand the commutation duty to the controller — power transistors energize the three phases in order according to rotor position, so the current follows the magnets exactly as a commutator would, with no mechanical wear. That one sentence fixes its whole engineering envelope: the position must be measured (Hall sensors, an encoder, or a sensorless algorithm), the switching sequence must match the magnet polarity, and the transistors must survive the current step at each commutation instant.
#### What it looks like
The body is a permanent-magnet synchronous machine: three-phase stator winding, magnet rotor; the usual addition is Hall sensors (Hall elements that sense pole position) on the stator reporting rotor position to the controller, which switches current in a 120-degree conduction pattern. Three Halls are spaced 120 electrical degrees apart around the circumference (mechanical spacing = 120°/pole pairs) and their outputs form 6 valid combinations, exactly the six commutation sectors — the cheapest possible implementation of "position feedback".

#### Six-step commutation: only two phases conduct at any instant
Six-step commutation cuts 360 electrical degrees into 6 sectors of 60 degrees. At any instant only two transistors conduct (one phase in, one phase out); the third phase floats. Each transistor stays on for 120 electrical degrees, so one phase is always "idle". Taking phases A, B and C:

| State | Conducting pair | Floating phase | Electrical angle |
|---|---|---|---|
| 1 | A in, B out | C | 0°–60° |
| 2 | A in, C out | B | 60°–120° |
| 3 | B in, C out | A | 120°–180° |
| 4 | B in, A out | C | 180°–240° |
| 5 | C in, A out | B | 240°–300° |
| 6 | C in, B out | A | 300°–360° |

The key point: the stator MMF does not rotate continuously — it **jumps one step every 60 electrical degrees**. That jump is the source of BLDC torque ripple, and the reason position feedback is mandatory: if the jump lands at the wrong moment, the current pushes on the *side* of the rotor — less torque, more heat.
Electrical and mechanical angles relate by θe = p·θm (p = pole pairs). A 4-pole machine (p=2) maps one mechanical revolution to 720 electrical degrees, so the rotor commutates every 30 mechanical degrees; more pole pairs means more commutations at the same shaft speed, loading the controller's switching losses and the Hall resolution.

#### Trapezoidal back-EMF and what "DC" really means
The "DC" in brushless DC refers to the drive waveform: the controller outputs square-wave voltage, switching only once per 60 electrical degrees, so the phase current is nearly rectangular. Driving this way without large torque ripple requires the back-EMF to be essentially flat over 120 electrical degrees — exactly the trapezoid that concentrated windings (fractional-slot, slots per pole per phase q<1) with tile magnets produce easily. If the flat top is shorter than 120 degrees, the commutation points fall on the slopes and torque "drops into a pit"; the wider the flat top, the more justified square-wave drive is. Conversely, if the back-EMF is genuinely sinusoidal (distributed winding, shaped magnets), forcing square waves produces visible ripple on the slopes, and sine-wave current (FOC) pays off instead.
Commutation advance angle: in practice the switching point leads the back-EMF zero crossing by 0–30 electrical degrees (typical value, varies by manufacturer and speed), compensating the current build-up lag caused by winding inductance. Too much advance pushes current into the falling back-EMF slope, producing negative torque and extra heating — the symptom is higher current and a hotter frame at the same load.
Speed still follows n = 60·fe/p (fe = electrical frequency in Hz). With six-step drive the top speed is also capped by the DC bus: with two phases conducting, approximately nmax ≈ Udc/(2·Ke,ph), where Ke,ph is the per-phase back-EMF constant in V·s/rad, ignoring transistor and resistive drops — double the bus voltage and the base speed roughly doubles, which is the arithmetic behind 12 V tools giving way to 48 V tools that are smaller and faster.

#### Key numbers and the two constants' definitions
- Hall placement: three sensors 120 electrical degrees apart, mechanical spacing = 120°/p; a mounting error of ±5 electrical degrees (typical value) already shifts every commutation point, showing up as more torque ripple and higher current spikes.
- Torque ripple: typically 5%–15% with six-step square-wave drive (typical value, varies by manufacturer and operating point); the same body under sine-wave FOC drops to 1%–3% (typical value) — when you need less ripple, changing the drive is easier than changing the motor.
- Back-EMF constant Ke and torque constant Kt are two spellings of one quantity, and their units are a classic trap: Ke may be written in V·s/rad, V/krpm, phase or line, peak or RMS, and conversions differ by factors such as 2π/60×1000 ≈ 104.7, √2 and 2; Kt in N·m/A (peak) or N·m/A (RMS) must be aligned too. A specification that says only "Ke = xx" without its definition is the most common source of disputes.
- DC-bus capacitor and braking: six-step switching steps the current hard at every commutation, so the bus needs low-ESR capacitors for the ripple; frequent emergency stops need a brake resistor or regeneration, otherwise bus overvoltage destroys the capacitors and transistors first.

#### Common variants (typology)
| Variant | Position feedback | Drive | Typical use | When not to choose it |
|---|---|---|---|---|
| Hall six-step | 3 Halls, 120 electrical degrees | Square wave, two phases on | Fans, power tools, e-bikes | Very low speed smoothness or very low ripple |
| Sensorless (BEMF zero crossing) | Back-EMF zero-cross detection | Square wave, needs a start ramp | Pumps, fans, low-cost high speed | Low-speed or heavy starting duty |
| Encoder/resolver + FOC | High-resolution encoder or resolver | Sine-wave vector control | Servos, robot joints | Cost-sensitive consumer products |
| Outer rotor | Hall or encoder | Square wave or FOC | RC models, hub direct drive, gimbals | High speed with low inertia required |
| Same body, sine drive | As above | FOC sine | Noise- and vibration-sensitive duty | Limited controller compute or cost |

#### Failure modes and field checks
- Lost or mis-phased Hall signal: with power off, turn the rotor by hand and read the three Hall outputs — they should change once every 60 electrical degrees, with the three channels 120 degrees apart. A channel that never changes points to the Hall, the magnet or the harness; uneven step spacing points to mounting error. On the machine the symptoms are judder at start, occasional reverse rotation and a collapse in load capability.
- Open phase or shorted transistor: measure the three phase-to-phase DC resistances; a deviation above 2% is abnormal. On a current probe an open phase shows only half a waveform, and an asymmetric bridge shows unequal positive and negative half-cycles.
- Magnet demagnetization: back-drive the rotor and measure the no-load back-EMF; a drop above 5% at the same speed versus the factory value means demagnetization, accompanied by weak torque and a clear rise in current at the same load.
- Low-speed speed-loop oscillation: the Halls resolve only 60 electrical degrees, so at low speed there are too few speed samples per electrical cycle and the speed loop hunts; the signature is periodic surging at low speed with a saw-toothed current-loop output, needing an observer or low-frequency filtering to recover resolution.

#### How to use the clauses
- GB/T 21418-2008 "General specification for permanent magnet brushless motor systems": specifies requirements for the *system* (motor + drive), including continuous operation under the specified supply conditions and maximum ambient temperature with correct actions and functions. Put motor-body data and drive protection functions in the same technical agreement — do not specify the motor alone.
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": the general basis for ratings, temperature-rise limits and performance guarantees; BLDC continuous torque and temperature-rise criteria follow it.
- GB/T 4942-2021 "Degrees of protection provided by the integral design of rotating electrical machines (IP code)": for fans and outer-rotor machines exposed to dust and moisture, write the IP grade into the selection conditions (IP54/IP55 are common).
- IEC 60034-1:2017 "Rotating electrical machines — Part 1: Rating and performance": the international counterpart of GB/T 755, used to align export projects.

#### Where it is used
Cooling fans, drones, power tools, e-bikes, home-appliance compressors — any DC-bus (battery or adapter) application demanding long life without maintenance is its home turf, from milliwatts to tens of kilowatts.
#### How it differs from a PMSM
The machines are nearly identical; the boundary is electrical convention: BLDC usually means a near-trapezoidal back-EMF driven with square waves (six-step), PMSM a sinusoidal back-EMF driven with sine currents (vector control). Real products fall in between — a convention, not a hard wall; details in [[pmsm-vs-bldc-boundary|The PMSM/BLDC Boundary]].

Boundary: this card covers only BLDC’s electronic commutation and position feedback; the waveform boundary against PMSMs belongs to [[pmsm-vs-bldc-boundary]], back-EMF to [[back-emf-basics]], and controller hardware and protection logic to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Six-step commutation timing diagram (chart view): the horizontal axis is electrical angle 0–360 degrees with a dashed gridline every 60 degrees; the A, B and C phase currents are square waves 120 degrees apart, each conducting 120 degrees positive, then 60 floating, then 120 negative; at any instant only two phases conduct and the third floats">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="100" y1="44" x2="100" y2="172" stroke="var(--text-3)" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.7"/>
    <line x1="157" y1="44" x2="157" y2="172" stroke="var(--text-3)" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.7"/>
    <line x1="213" y1="44" x2="213" y2="172" stroke="var(--text-3)" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.7"/>
    <line x1="270" y1="44" x2="270" y2="172" stroke="var(--text-3)" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.7"/>
    <line x1="326" y1="44" x2="326" y2="172" stroke="var(--text-3)" stroke-width="0.8" stroke-dasharray="3 4" opacity="0.7"/>
    <path d="M44 68 V56 H157 V68 H213 V80 H326 V68 H382" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M44 124 H100 V108 H157 V96 H270 V108 H326 V124 H382" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <path d="M44 156 H100 V168 H213 V156 H270 V144 H382" fill="none" stroke="var(--green)" stroke-width="2.2"/>
    <text x="40" y="72" font-size="12" text-anchor="end" fill="var(--text-2)">A</text>
    <text x="40" y="116" font-size="12" text-anchor="end" fill="var(--text-2)">B</text>
    <text x="40" y="160" font-size="12" text-anchor="end" fill="var(--text-2)">C</text>
.
    <path d="M44 50 V46 H157 V50" fill="none" stroke="var(--text-3)" stroke-width="0.9"/>
    <text x="100" y="40" font-size="12" text-anchor="middle" fill="var(--text-3)">120° on</text>
    <text x="200" y="210" font-size="12" text-anchor="middle" fill="var(--text-3)">Timing: one commutation per 60°; two phases on, one floats</text>
    <text x="44" y="184" font-size="12" text-anchor="start" fill="var(--text-3)">0°</text>
    <text x="100" y="184" font-size="12" text-anchor="middle" fill="var(--text-3)">60°</text>
    <text x="157" y="184" font-size="12" text-anchor="middle" fill="var(--text-3)">120°</text>
    <text x="213" y="184" font-size="12" text-anchor="middle" fill="var(--text-3)">180°</text>
    <text x="270" y="184" font-size="12" text-anchor="middle" fill="var(--text-3)">240°</text>
    <text x="326" y="184" font-size="12" text-anchor="middle" fill="var(--text-3)">300°</text>
    <text x="382" y="184" font-size="12" text-anchor="end" fill="var(--text-3)">360°</text>
  </g>
</svg>
```

### 一句话
The controller commutates by hall-reported position; six transistors replace the commutator.

### 演示注解

Figure note: chart view — three square-wave currents and the six-step sequence.

### 使用场景
**什么时候用**
- Battery- or adapter-fed fans, tools and appliances that must run long without service
- Drones and e-bikes, where weight, efficiency and dynamics all matter on a DC bus
- Equipment already on a DC bus that wants no rectifier or frequency-conversion stage

**什么时候不用**
- Straight three-phase grid supply — rectifying first just to run BLDC is wasteful
- Precision servos needing ultra-low torque ripple — a sine-driven PMSM fits better
- Simplest-possible setups with no commutation logic — a brushed motor is easier

### 主线位置
当前: 1
标题: Know the machine
说明: Sixth type card: it moves commutation from mechanics to electronics — the shortest path to seeing why a controller must know rotor position

1. Find the root —— brushed machines die from commutator wear and sparks
2. See the substitute —— transistors energize phases in turn, same function, no wear
3. Meet the feedback —— Hall sensors tell the controller where the rotor is
4. Draw the boundary —— against PMSM the difference is waveform and driving habit

### 容易混淆
- vs **Permanent magnet synchronous motor (PMSM)**：nearly the same body; the split is back-EMF waveform and drive — trapezoid with square waves versus sine with vector control; in practice a continuous spectrum, not a wall.
- vs **Brushed DC motor**：same force principle; brushed uses mechanical commutation and needs service, BLDC uses electronic commutation and must carry a controller.
- vs **Stepper motor**：both step the current, but a stepper walks open-loop at fixed step angles while a BLDC must close the loop on rotor position — a huge difference in dynamics.

### 选择题
A BLDC fan develops periodic judder and noise, and the Hall sensor output comes and goes. What is the most likely cause?
- A. Insufficient bearing lubrication
- B. Lost Hall signal causes wrong commutation, current out of step with the rotor
- C. Voltage too low
- D. Dust on the blades
答案: B
解析: BLDC commutation depends on position feedback; losing the Hall signal puts current out of phase with the rotor — judder, noise and efficiency collapse. Low voltage usually shows as weak starting, not periodic judder.

### 接下来学什么
- [[pmsm-vs-bldc-boundary]] —— the closing t3 card: sine versus trapezoid in one pass
- [[permanent-magnet-synchronous-motor]] —— look back at the main-line type and its strengths
- [[back-emf-basics]] —— to unpack "back-EMF waveform", start at the t3 waveform origin

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 8 "Single-Phase Series Motors, Permanent-Magnet Motors and Switched Reluctance Motors": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-1:2017《旋转电机 第1部分：定额和性能》Rotating Electrical Machines - Part 1: Rating and Performance: International Electrotechnical Commission, 2017
- GB/T 21418-2008 "General specification for permanent magnet brushless motor systems": National Technical Committee for Standardization of Rotating Electrical Machines, 2008 (assesses the motor + drive system as a whole: supply conditions, continuous operation at maximum ambient temperature, correct actions and functions)
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": State Administration for Market Regulation and Standardization Administration of China, 2025 (general basis for ratings, temperature-rise limits and performance guarantees)
- GB/T 4942-2021 "Degrees of protection provided by the integral design of rotating electrical machines (IP code)": State Administration for Market Regulation and Standardization Administration of China, 2021 (IP grading, the selection basis for fans and outer-rotor machines in exposed environments)
