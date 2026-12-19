## 120. Servo Motor

- id: `servo-motor`
- 主题: `t1`

### 你可能会说

> The purchase list says "750 W servo motor" — but is a servo a kind of motor or a whole system? And why does it cost so much more?

### 是什么
A servo motor (Servo Motor, a closed-loop system of motor plus encoder plus drive that follows commands) = the machine body + encoder + drive working as one loop: the controller issues a position command, the encoder reports the actual position in real time, and the drive keeps correcting current so the output tracks the command exactly.

### 别名
Servo system、Closed-loop servo、AC servo、Servo drive set

### 正文分点
#### The idea: closed-loop tracking
"Servo" describes tracking ability, not a motor type: the host controller issues a command (position, speed or torque), an encoder on the motor's tail sends the actual value back in real time, and the drive keeps correcting current against "command minus actual". An open-loop system goes exactly as far as it is told and drifts silently once load or friction changes; the loop turns "make the motor turn" into "hold the shaft at this position", with the error measured, corrected and kept inside a range the host can see — that is the whole reason a servo exists. The price is the three-piece set (body + encoder + drive) and a controller that has to be tuned.
#### Why the loop is not optional
Positioning by open-loop counting loses a step and stays permanently short — the axis drifts further with every move, and the system never knows it. Cutting force, gravity and friction all turn straight into position error when no one measures them. A stepper walks open-loop by steps and loses steps under load; a VFD holds speed but never reaches "stop within 0.01 mm". Without the loop the alternatives are blunt: crash into a mechanical stop, or clear the error by re-homing, and both cap accuracy and cycle time.
#### Key metrics: torque, precision, response
- Torque: a 750 W, 3000 r/min unit gives T = 9550P/n ≈ 2.39 N·m (calculated, efficiency ignored); the catalogue's rated torque is continuous and its peak is short-time, with short-time overload commonly 2–3 times rated (typical values, varying with maker) — enough for the acceleration phase and a sudden load, not a basis for continuous temperature rise.
- Precision: a 17-bit encoder has 2^17 = 131072 positions per revolution, i.e. 360/131072 ≈ 0.00275° (calculated). Resolution is not accuracy: the final error also carries coupling backlash, screw lead error and thermal growth, and the encoder only guarantees that the shaft knows where it is.
- Response: read speed-loop and position-loop bandwidth and the following error — how far the actual lags a commanded profile; the inertia ratio (load inertia ÷ motor inertia) is in practice held below 5 (engineering practice, not a standard clause), and an excessive ratio forces the gain down, which slows the response.
#### Selection: servo, VFD or stepper
- Must "stop somewhere and report where" → servo (closed-loop position).
- Only "roughly right speed", a pump or fan with a square-law load → VFD plus a standard induction motor is cheaper.
- Low speed, small torque, very cost-sensitive, lost steps acceptable → open-loop stepper.
- The criterion is not price but whether the error is measurable and correctable: repeatable positioning, multi-axis interpolation or electronic camming, and torque-mode force limiting (press-fitting) make the servo the default; without those needs, a servo is over-design.
#### Standards: body and system are assessed separately
- GB/T 30549-2014 General specification for permanent magnet AC servo motors covers the machine body: scope frame sizes 40–500, with classification, technical requirements, test methods, inspection rules, delivery preparation and user service; its temperature-rise limits are set by the product's dedicated specification, not copied from the insulation class.
- GB/T 16439-2024 General specification for AC servo systems covers the "drive + motor" system, applicable to servo systems at AC up to 1000 V and DC up to 1500 V; system-level acceptance (bandwidth, following error, protection functions) should cite this one rather than the body standard alone.
- Heat and protection each have their own source: insulation thermal classes follow GB/T 11021-2014, where classes B, F and H have class temperatures of 130 °C, 155 °C and 180 °C; enclosure protection follows the IP code of GB/T 4942-2021. A class temperature is a material capability limit, not a permitted temperature rise — design margin sits between the two.
- Terms and classification follow GB/T 2900.25-2008; do not write "servo motor" and "servo system" interchangeably.
#### Common variants (typology)
- Rotary servo: the commonest form, flange-mounted with a shaft extension, driving a screw, gear or belt for linear motion.
- Linear servo: a rotary servo unrolled (see [[linear-motor]]), removing the transmission for higher accuracy and acceleration, at the cost of stroke and protection.
- Torque motor (direct drive): large diameter, many poles, low speed, no gearbox — good for rotary tables and indexing.
- Integrated joint module: motor + encoder + drive + gearbox + brake in one housing, common in robot joints.
- Feedback splits into incremental (loses zero on power-off, needs re-homing) and absolute (remembers position, ready at power-up, dearer); small brushed DC servos still exist but are now rare.
- Selection order: decide direct-drive and absolute first, then torque and inertia, then check whether encoder resolution suffices.
#### Assembly and commissioning
- Align the coupling first: radial and angular deviation per the coupling maker's data, radial commonly in the 0.05 mm range (typical requirement, varying with coupling type); misalignment kills the bearing first.
- Use shielded twisted pair for the encoder cable with the shield grounded at one end, and route power and signal cables separately (common practice, spacing set by the local noise level) — otherwise pulses are lost.
- Check phase order and encoder direction before power-up; run inertia identification or auto-tuning first, then trim the gain by hand; limits, emergency stop and the brake circuit must be independent of the controller's software limits.
- On a vertical axis with a brake, the wrong order of "drop enable / apply brake" lets the load fall: at commissioning, confirm the brake applies before enable is dropped.
#### Failures and field criteria
- Encoder interference and lost pulses: from axis drift and position-deviation alarms up to runaway. Criteria: the position-deviation counter keeps growing, the A/B quadrature shows glitches on the oscilloscope, and the fault disappears with the power cable disconnected and only control power on — meaning power-line coupling.
- Overload and overheating: continuous output above rating with poor cooling heats the winding. Criteria: drive overload or over-temperature alarms, unbalanced three-phase winding resistance measured cold, hot spots at the end windings on a thermal camera.
- Excessive gain: after tuning there is squeal, current noise or position overshoot. Criterion: dropping the gain one step makes it disappear; a wrong inertia estimate is the commonest cause.
- Coupling misalignment or bearing failure: the vibration spectrum shows running speed and its second harmonic, bearing temperature rises, and a periodic knock is audible.
- Wrong brake timing: the vertical axis falls on power loss or the brake wears out; criterion is a drop distance on power-off beyond design.
#### Using the standard clauses
Match four questions to four documents: buying a body looks at frame size and technical requirements in GB/T 30549-2014; buying a system looks at system-level metrics in GB/T 16439-2024; temperature rise uses class temperatures from GB/T 11021-2014 but limits from the dedicated specification; protection is written with the IP code of GB/T 4942-2021. The classic misuses are taking the insulation class temperature as the rise limit, or using the body standard to accept a whole system's bandwidth.

Boundary: this card covers only the servo loop, body metrics and field criteria; control algorithms and inverters belong to Part 4, encoder principles and synchronism to [[position-sensing-and-synchronism]], the linear form to [[linear-motor]], and selection and inertia matching to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Servo closed-loop flowchart (block diagram, not a section): a position command enters the drive, the drive powers the motor body, and an encoder on the motor's tail feeds actual position back to the drive so the error is corrected in real time.">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="14" y1="112" x2="60" y2="112" stroke="var(--gray-5)" stroke-width="2.2"/>
    <path d="M66 112 L56 107 L56 117 Z" fill="var(--gray-5)"/>
    <rect x="66" y="84" width="84" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="190" y="76" width="88" height="72" rx="8" fill="var(--brand)"/>
    <rect x="310" y="84" width="76" height="56" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="150" y1="112" x2="180" y2="112" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M190 112 L180 107 L180 117 Z" fill="var(--brand)"/>
    <line x1="278" y1="112" x2="300" y2="112" stroke="var(--gray-4)" stroke-width="2.2"/>
    <path d="M310 112 L300 107 L300 117 Z" fill="var(--gray-4)"/>
    <path d="M348 140 V170 H108 V146" stroke="var(--green)" stroke-width="1.6" fill="none"/>
    <path d="M108 140 L103 152 L113 152 Z" fill="var(--green)"/>
    <text x="10" y="100" font-size="13" fill="var(--text-3)">command</text>
    <text x="76" y="108" font-size="13" fill="var(--text-2)">Drive</text>
    <text x="200" y="104" font-size="13" fill="var(--on-brand)">Motor</text>
    <text x="320" y="108" font-size="13" fill="var(--text-2)">Encoder</text>
    <text x="140" y="186" font-size="13" fill="var(--green)">position feedback</text>
    <line x1="200" y1="174" x2="200" y2="170" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="12" y="212" font-size="12" fill="var(--text-3)">Body is mostly a PMSM; the cost is encoder plus loop.</text>
  </g>
</svg>
```

### 一句话
Command, actuate, sense, correct: the loop keeps the output on command.

### 使用场景
**什么时候用**
- Robot joints and machine-tool feeds where position and repeatability are hard targets
- Multi-axis synchronization and electronic camming needing real-time tracking
- Lines switching flexibly between torque, speed and position modes

**什么时候不用**
- Pumps and fans that only need roughly right speed — an inverter with a standard motor is cheaper
- Low-cost positioning that an open-loop stepper already covers
- Extreme heat and vibration that make encoder reliability doubtful

### 主线位置
当前: 1
标题: Know the machine
说明: Eleventh type card: steps outside "motor kinds" to see the system view and the boundary between controller and body

1. Split the idea —— servo is a closed-loop system, not a motor type
2. Name the parts —— body, encoder, drive as a three-piece set
3. Read the specs —— torque, inertia, response bandwidth
4. Draw the boundary —— algorithms to part 4, the body to this atlas

### 容易混淆
- vs **A bare PMSM**：the electromagnetic body can be identical; the difference is encoder feedback plus a closed-loop drive — a bare machine is only a motor, the set is a servo.
- vs **Stepper systems**：steppers walk open-loop by steps and can lose steps; servos correct in real time through the loop, at a higher price.
- vs **Inverter (VFD) systems**：an inverter mainly controls speed to RPM-level accuracy; a servo controls position down to encoder-pulse level.

### 选择题
A line needs 0.01 mm positioning accuracy, 60 reciprocations per minute, and carries a large load inertia — stepper or servo?
- A. Stepper, for low cost
- B. Servo: the closed loop eats errors and the bandwidth is sufficient
- C. They are equivalent
- D. Brushed DC motor
答案: B
解析: High-frequency reciprocation, large inertia and high precision exceed open-loop stepping; a servo's loop corrects errors in real time with enough bandwidth — the standard answer for this combination.

### 接下来学什么
- [[permanent-magnet-synchronous-motor]] —— the electromagnetic heart inside a servo body
- [[position-sensing-and-synchronism]] —— why a synchronous machine must know its rotor angle
- [[traction-motor]] —— the other "defined by duty" machine, a contrast to "defined by system"

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 9 "Control Motors": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-1:2017《旋转电机 第1部分：定额和性能》Rotating Electrical Machines - Part 1: Rating and Performance: International Electrotechnical Commission, 2017
- GB/T 30549-2014《永磁交流伺服电动机 通用技术条件》General specification for permanent magnet AC servo motors: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (frame sizes 40–500; temperature-rise limits per the product's dedicated specification)
- GB/T 16439-2024《交流伺服系统通用技术规范》General specification for AC servo systems: State Administration for Market Regulation and Standardization Administration of China, 2024 (issued 2024-08-23, effective 2025-03-01; AC up to 1000 V, DC up to 1500 V)
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical insulation - Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (class temperatures B 130 °C, F 155 °C, H 180 °C)
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Degrees of protection provided by the integral design of rotating electrical machines (IP code) - Classification: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 2900.25-2008《电工术语 旋转电机》Electrical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
