## 122. Traction Motor

- id: `traction-motor`
- 主题: `t1`

### 你可能会说

> Vehicle packaging sends torque and speed demand points and asks for a "traction motor" selection — which word actually makes it different from an ordinary motor?

### 是什么
A traction motor (Traction Motor, the umbrella term for a propulsion-duty motor and its duty cycle) means the motor that propels vehicles, locomotives and ships: not a new motor type but a motor "defined by application" — today's mainstream is the PMSM, stressing a wide speed range, high peak overload and harsh-environment endurance.

### 别名
Propulsion motor、EV traction motor、Vehicle drive motor、Traction machine

### 正文分点
#### Named by application
"Traction motor" answers "where it is installed and what it does", not "what principle": the same hat has sat on different bodies — railway traction ran on induction machines for decades, early EVs used DC and induction, and today's passenger-car mainstream is the permanent-magnet synchronous machine (PMSM), with some models returning to induction or wound-field machines to avoid rare earths. So on seeing "traction motor", ask three things first: what the body is, what the cooling is, and how it integrates with the reducer — not what the principle is. This card covers the current passenger-car PMSM form; other bodies appear only as contrasts.
#### Why application defines it
An industrial motor is designed for "one rated point, continuous duty": the catalogue gives rated power, rated speed and efficiency, and selection means placing the load near that point. A vehicle has no rated point: acceleration demands a large torque for seconds, hill climbing a sustained large torque, cruising only ten-odd kilowatts, and regenerative braking turns the motor into a generator — one machine walks the whole duty spectrum in a day. Sizing at an industrial single point doubles the machine for a few seconds of acceleration and then runs it inefficiently at low load; sizing by the vehicle duty spectrum is what lets peak and continuous be separated and cooling and insulation be checked at the worst point. Skip that and the results are concrete: over-temperature alarms, magnet demagnetisation, or a machine that is both big and heavy.
#### Duty and two ratings: peak and continuous
- Peak torque: the maximum torque allowed for a short time (seconds to tens of seconds, the duration set by the maker's thermal model), carried by the thermal capacity of stator and rotor — copper loss stores heat in the conductors faster than it can leave. The catalogue's 220 N·m is this class.
- Continuous torque: the torque usable indefinitely under cycle heat balance, carried by heat removal (oil or water flow and temperature difference). The catalogue's 90 N·m is this class; the ratio is about 2.4 (calculated), and that ratio itself reflects the thermal design.
- Base speed and power: below base speed the machine is in constant torque (enough voltage, enough flux); above it, field weakening brings constant power. At a 4500 r/min base speed and 220 N·m peak, peak power is P = T·n/9550 ≈ 103.7 kW (calculated); torque falls in the high-speed region while power is largely held.
- Rating discipline: using peak torque as a continuous value overheats within minutes; using the continuous value as peak wastes acceleration. The two numbers must be read with a time scale attached.
#### Size and power density: why high speed
- Power density: automotive traction motors commonly reach 4–5 kW/kg peak power density (typical values, varying with maker and cooling); the weight saving at equal power comes from raising speed and electromagnetic loading together.
- The high-speed route: maximum speed reaches the 16000 r/min class (typical value), with a single-stage reducer multiplying wheel torque; a faster machine is smaller for the same power, but bearings, rotor strength, oil seals, NVH and inverter switching frequency are all pushed up with it.
- Hairpin wire and slot fill: hairpin (bar-wound) windings reach 70–75% slot fill against 40–45% for round wire (typical values), packing more copper into the same slot and cutting DC resistance, temperature rise and losses; the price is complex end-turn forming and demanding insulation processes.
- Pole count: more pole pairs give higher torque density at the same volume but higher iron-loss frequency as speed rises (iron loss grows roughly with frequency, close to square-law in the high-speed region), so low pole counts suit high speed; high-speed machines therefore trade "more poles to save copper" against "fewer poles to save iron loss".
#### Standards: what this machine is assessed against
- GB/T 18488-2024 Drive motor system for electric vehicles is the governing standard, issued and effective 2024-05-28 and replacing GB/T 18488.1-2015 and GB/T 18488.2-2015; it specifies model designation, technical requirements, test methods, inspection rules and marking; type tests and performance acceptance for vehicle motor systems cite it.
- General rules for rating and performance still follow GB/T 755-2025 Rotating electrical machines - Rating and performance; heat follows GB/T 11021-2014, where class H has a class temperature of 180 °C; protection follows the IP code of GB/T 4942-2021, and the IP67 common in vehicles is a purchasing requirement, not a mandatory standard value.
- GB/T 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors addresses industrial motors; automotive traction motors do not use that efficiency grading — vehicle energy is assessed at the whole-vehicle level. State this boundary, or the wrong standard gets applied.
- Magnet temperature limits come from the grade: NdFeB grades N, H, SH and UH have maximum working temperatures roughly in the 80, 120, 150 and 180 °C classes (typical values, varying with maker and grade definition), not one number fixed by a standard.
#### Common variants (typology)
- By body: permanent-magnet synchronous (IPM interior magnets mostly, SPM surface magnets for some high-speed or low-cost designs), induction (weaker at high speed, cheap, rare-earth-free), wound-field or electrically excited (controllable excitation, no rare earths, slightly lower efficiency), switched reluctance (research and small series).
- By layout: central drive (one motor plus reducer, the commonest), dual motor (front/rear axle or coaxial), wheel-side and in-wheel (no transmission, with unsprung mass and sealing as the difficulties).
- By cooling: water (jacket in the housing, mainstream), oil (direct spray on end turns, higher continuous power), air (small power or range-extender).
- By voltage platform: 400 V and 800 V (800 V with SiC devices cuts current and copper loss but raises insulation and safety requirements).
- Selection order: body first (rare-earth and efficiency stance) and cooling (continuous power demand), then voltage platform and maximum speed, and finally check together with the reducer ratio.
#### Assembly and the dimension chain
- The reducer interface is the critical link in the dimension chain: a spigot centres it, a spline or flange carries torque; excessive misalignment wears the spline and leaks the oil seal. Shaft-extension to reducer-input coaxiality and face runout must be re-measured after assembly.
- Guide the rotor into the stator to keep the magnets from snapping onto the bore; gap uniformity comes from end-cover spigots and bearing location, and the assembly should be turned by hand afterwards to listen for rubbing.
- The resolver (position sensor) zero must be calibrated after assembly; a wrong zero offsets the commutation angle, cutting efficiency and even reversing the start.
- In a three-in-one unit (motor + reducer + controller) the cooling oil circuit and the electrical connectors are routed apart; the usual order is rotor and bearings → end cover → resolver → mate with reducer → oil circuit and vent → withstand-voltage and end-of-line test.
#### Failures and field criteria
- Demagnetisation from heat plus field weakening: magnet temperature above the grade limit combined with sustained high current in the field-weakening region irreversibly drops magnet strength. Criteria: back-EMF below the factory value at the same speed, three-phase imbalance, an external-characteristic curve below the rating, and discoloration near magnet ends or the flux barrier on teardown.
- Shaft voltage and bearing electrical erosion: PWM common-mode voltage induces shaft voltage, which discharges once it breaks the oil film. Criteria: corrugated "washboard" grooves on the bearing raceway, rising vibration and noise, and shaft-voltage pulses synchronous with the switching frequency.
- Oil-cooling blockage or low flow: the end windings heat first. Criteria: outlet oil temperature and flow off design, winding hot-spot alarms, and end insulation discoloured and brittle on teardown.
- Electromagnetic noise: force waves from the pole-slot combination resonate at particular speeds. Criteria: one order stands out in order analysis and peaks during a speed sweep; changing the current angle or adding slot wedges can ease it.
- Overload and inverter current limiting: the controller reports overcurrent or desaturation, showing up as weak acceleration rather than a damaged body; the criterion is DC-bus current and modulation index hitting their limits together.
#### Using the standard clauses
Four documents for four kinds of question: type tests and performance acceptance cite GB/T 18488-2024; general rating, temperature-rise and test rules cite GB/T 755-2025; insulation heat cites class temperatures in GB/T 11021-2014; protection cites GB/T 4942-2021. The commonest mistakes are applying the industrial efficiency grades of GB/T 18613-2020 to a traction motor, or writing IP67 into acceptance clauses as a mandatory standard value without the test method.

Boundary: this card covers only the use-defined position of traction motors, the peak/continuous rating discipline, structural variants and field criteria; electromagnetic theory belongs to t3, NVH and thermal management to t6, requirement translation and selection to t8, and whole-machine assembly order to [[motor-exploded-view]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve view (not a section): torque-speed envelope of a traction motor (schematic); the peak and continuous curves hold constant torque up to base speed and fall as speed rises beyond it, with the peak curve always above the continuous one.">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="56" y1="182" x2="368" y2="182" stroke="var(--gray-5)" stroke-width="1.6"/>
    <path d="M372 182 L362 178 L362 186 Z" fill="var(--gray-5)"/>
    <line x1="56" y1="182" x2="56" y2="48" stroke="var(--gray-5)" stroke-width="1.6"/>
    <path d="M56 44 L52 54 L60 54 Z" fill="var(--gray-5)"/>
    <line x1="168" y1="60" x2="168" y2="182" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="3 4"/>
    <path d="M56 64 H168 L210 72 L250 87 L290 106 L330 130 L368 152" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <path d="M56 104 H168 L210 113 L250 128 L290 145 L330 160 L368 171" fill="none" stroke="var(--purple)" stroke-width="2.2"/>
    <text x="8" y="50">Torque</text>
    <text x="330" y="200">Speed</text>
    <text x="96" y="56" fill="var(--orange)">Peak</text>
    <text x="96" y="96" fill="var(--purple)">Cont.</text>
    <text x="140" y="196" font-size="12" fill="var(--text-3)">Base speed</text>
  </g>
  <text x="40" y="218" font-size="12" fill="var(--text-3)">Curve view: peak vs continuous torque (schematic)</text>
</svg>
```

### 一句话
Peak torque lasts seconds; continuous torque follows the duty cycle.

### 使用场景
**什么时候用**
- The vehicle side hands over duty points or a duty spectrum to be translated into motor specs
- Discussing EV drive systems and fixing the vocabulary for the "motor body" layer
- Comparing where automotive and industrial motors put their design weight

**什么时候不用**
- Deep dives into special rail or marine traction structures (induction traction, linear thrust)
- Learning PMSM electromagnetics itself — that is t3's job
- Vehicle architecture, batteries or power electronics — parts 1, 6 and 4 respectively

### 主线位置
当前: 1
标题: Know the machine
说明: Closing type card: after a dozen machine types, see how application defines a motor — the bridge into the structural cards

1. Fix the vocabulary —— traction motor is named by application, not by new principle
2. Look at the form —— high speed, hairpin wire, oil cooling, multi-pole interior magnets
3. Understand duty —— peak and continuous kept apart, heating folded over the cycle
4. Turn to the machine —— from types to "how one motor is assembled"

### 容易混淆
- vs **Servo motor**：both stress dynamics; a servo is defined by control precision as a system, a traction motor by vehicle duty as a body — different metric systems.
- vs **Industrial inverter-duty motors**：industrial motors are designed at one rated point, automotive motors across a duty cycle; cooling and insulation checks follow different rules.
- vs **In-wheel motors**：that is a packaging choice placing the motor inside the wheel, still usually a PMSM body; this card covers body and duty, not mounting.

### 选择题
An automotive traction motor is quoted "peak 220 N·m / continuous 90 N·m" — how should the two numbers be used?
- A. Interchangeably, current is all that matters
- B. Peak for short bursts (seconds to tens of seconds), continuous for sustained duty set by cycle heating
- C. Peak only downhill
- D. Both are 30-minute ratings
答案: B
解析: Vehicle duty is layered by time scale: peaks ride on system thermal capacity, continuous ratings come from long-term heat balance; mixing the two causes either overheating or wasted design.

### 接下来学什么
- [[motor-exploded-view]] —— types done; start the machine view with the exploded diagram
- [[pmsm-body-overview]] —— the electromagnetic panorama of the mainstream body, in t3
- [[requirements-and-specs]] —— how duty requirements become design specs, in t8

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines", 6.1 Basic Structure and Operating States: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 18488.1-2015《电动汽车用驱动电机系统 第1部分：技术条件》Drive Motor System for Electric Vehicles - Part 1: Technical Requirements: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2015
- GB/T 18488-2024《电动汽车用驱动电机系统》Drive Motor System for Electric Vehicles: State Administration for Market Regulation and Standardization Administration of China, 2024 (issued and effective 2024-05-28, replacing GB/T 18488.1-2015 and GB/T 18488.2-2015; model designation, technical requirements, test methods, inspection rules, marking)
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines - Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical insulation - Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (class H class temperature 180 °C)
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Degrees of protection provided by the integral design of rotating electrical machines (IP code) - Classification: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 18613-2020《电动机能效限定值及能效等级》Minimum allowable values of energy efficiency and energy efficiency grades for motors: State Administration for Market Regulation and Standardization Administration of China, 2020 (industrial motors; not applied to traction motors)
