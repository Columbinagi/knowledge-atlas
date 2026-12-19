## 045. Air Suspension & Active Suspension

- id: `air-suspension`
- 分类: `c31`

### 你可能会说

> "Air suspension sounds like nothing but expensive — what does it actually do better than an ordinary spring? And that 'magic carpet suspension' in the ads: how does the car know there is a speed bump ahead?"

### 是什么

A suspension decides how the wheels and the body are "connected": the spring element handles cushioning, the damper handles sway and the linkage handles geometry. Air suspension replaces the fixed-stiffness steel spring with an air spring that can be inflated and deflated — height and stiffness both become adjustable quantities; add CDC (continuous damping control) and the firmness of the damping becomes adjustable at millisecond level too, so "passively taking a pothole" is upgraded to "actively responding". Road preview (the "magic carpet" of advertising) has a camera or lidar scan the road about half a second ahead so that the suspension acts in advance. Localization has been the biggest variable of the past two years: Konghui, Tuopu and Baolong together hold about 85% (industry basis) and pushed air suspension from the RMB 500,000 class down onto RMB 250,000-class models.

### 详解

- The three adjustable quantities of a suspension, taken apart before being combined: the spring governs "how soft and how high" (load capacity and body height), the damper governs "how fast the sway is absorbed" (compression and rebound damping force), and the geometry governs "how the wheel angle changes with travel". On a passive suspension all three are fixed at the factory; air suspension unlocks the first (stiffness and height vary with air pressure); CDC unlocks the second (solenoid-valve dampers adjust the damping orifice at millisecond level); combining the two and adding preview plus domain control gives what advertising calls "active suspension / intelligent suspension".
- The gains of an air spring have to be told scene by scene: on a bad road it rises to improve clearance; at speed it lowers the center of gravity and the drag (that range account belongs to [[drag-coefficient]]); it levels itself under load (with the rear seats full and the trunk packed, the nose does not point up); and it lowers for welcome to make getting in and out easier. The fact that stiffness varies with air pressure also brings "soft and firm at once": fully loaded it does not sag and empty it does not bounce — a steel spring can only compromise around its rated load, while an air spring adapts to the load in real time.
- CDC (continuous damping control) is the switch of firmness: a solenoid valve on the damper's piston valve adjusts the orifice the damping oil flows through at a rate of hundreds of times per second — bracing the outer side in a corner (limiting roll) and opening up over bumps (keeping pliancy). The faster form is the magnetorheological damper (the damping fluid changes viscosity instantly under a magnetic field). However fast the damping is adjusted, it can only respond after the event: the wheel has to press onto the pothole before anything starts to move.
- "Magic carpet" = preview plus acting in advance: the road recognition of a camera or lidar is wired into the suspension control and scans speed bumps and potholes about 0.5 s ahead (industry-report basis), so the suspension completes its attitude adjustment before the wheel arrives — turning "responding after the event" into "preparing beforehand". This is why preview suspensions often share hardware with driver-assistance sensors: perception belongs to [[sensor-suite]], and the suspension is only one of the actuators consuming the perception result.
- Localization is the real driver of air suspension's spread: air springs were long monopolized by foreign players such as Vibracoustic and the whole system appeared only on models above RMB 500,000; after Konghui, Tuopu and Baolong localized the air spring, the air-supply unit, the sensors and the ECU item by item, their combined share has reached about 85% (industry basis; on Konghui's official basis cumulative deliveries have passed a million air springs), installations of air suspension/active suspension reached the million-set order in 2025 and equipped models came down to the RMB 250,000 price band (securities-firm report basis). The lower price also brings expectation management: air suspension is a durable part and an expensive one to repair, and the long-term reliability of the air-pressure system and the repair cost after a burst are accounts that belong in a purchase decision.
- Boundaries: where the suspension is packaged and how its hard points are designed belong to [[car-platform]] (240); how steering, braking and suspension are coordinated as one belongs to [[chassis-domain]] (785); the basis of sprung and unsprung mass belongs to [[vehicle-mass]] (270); the account of trading height for drag at speed belongs to [[drag-coefficient]] (260); and the calibration of feel belongs to [[chassis-tuning]] (790).

### 先知道

- Vehicle Platform（见 [[car-platform]]）
- Vehicle Mass（见 [[vehicle-mass]]）

### 别名

air suspension、air spring、active suspension、CDC suspension、magic carpet suspension

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Longitudinal section view: one air suspension strut is cut open between the body and the wheel, showing the air spring (bellows) and the lower arm it sits on; at the lower right is the air-supply chain — the compressor charges the reservoir, and the reservoir feeds the valve block, which inflates or deflates the bellows on command; a height sensor on the arm measures ride height and sends its signal (dashed) back to the valve block, closing the height-control loop."><defs><marker id="mk-air-suspension-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-air-suspension-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-air-suspension-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-air-suspension-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-air-suspension-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-air-suspension-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker><pattern id="hat-air-suspension-body" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="22" width="242" height="18" fill="url(#hat-air-suspension-body)" stroke="var(--gray-4)" stroke-width="1"/><rect x="84" y="46" width="56" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><rect x="80" y="40" width="64" height="6" rx="2" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="80" y="118" width="64" height="6" rx="2" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><line x1="90" y1="60" x2="102" y2="60" stroke="var(--brand)" stroke-width="1"/><line x1="122" y1="60" x2="134" y2="60" stroke="var(--brand)" stroke-width="1"/><line x1="90" y1="76" x2="102" y2="76" stroke="var(--brand)" stroke-width="1"/><line x1="122" y1="76" x2="134" y2="76" stroke="var(--brand)" stroke-width="1"/><line x1="90" y1="92" x2="102" y2="92" stroke="var(--brand)" stroke-width="1"/><line x1="122" y1="92" x2="134" y2="92" stroke="var(--brand)" stroke-width="1"/><line x1="8" y1="198" x2="250" y2="198" stroke="var(--border)" stroke-width="1.2"/><circle cx="52" cy="172" r="24" fill="none" stroke="var(--text-2)" stroke-width="1.8"/><circle cx="52" cy="172" r="9" fill="none" stroke="var(--text-2)" stroke-width="1.2"/><line x1="52" y1="172" x2="110" y2="124" stroke="var(--gray-4)" stroke-width="9"/><rect x="124" y="152" width="26" height="14" rx="2" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/><line x1="124" y1="159" x2="114" y2="132" stroke="var(--text-3)" stroke-width="1.2"/><rect x="286" y="30" width="102" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="337" y="54.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Compressor</text><rect x="286" y="86" width="102" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="337" y="110.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Reservoir</text><rect x="286" y="148" width="102" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="337" y="174.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Valve block</text><line x1="337" y1="70" x2="337" y2="86" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-air-suspension-b)"/><line x1="337" y1="126" x2="337" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-air-suspension-b)"/><line x1="286" y1="170" x2="264" y2="170" stroke="var(--orange)" stroke-width="1.6"/><line x1="264" y1="170" x2="264" y2="100" stroke="var(--orange)" stroke-width="1.6"/><line x1="264" y1="100" x2="140" y2="100" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-air-suspension-o)"/><line x1="150" y1="163" x2="286" y2="186" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-air-suspension-t3)"/><text x="150" y="60" font-size="12" fill="var(--brand)">Air spring</text><line x1="148" y1="58" x2="140" y2="58" stroke="var(--gray-4)" stroke-width="1"/><text x="20" y="140" font-size="12" fill="var(--text-2)">Wheel</text><line x1="44" y1="138" x2="46.5" y2="148.6" stroke="var(--gray-4)" stroke-width="1"/><text x="156" y="160" font-size="12" fill="var(--text-2)">Height sensor</text><line x1="154" y1="158" x2="150" y2="159" stroke="var(--gray-4)" stroke-width="1"/></g></svg>
```

### 一句话

The two adjustable quantities of a suspension — the air spring's height and stiffness, the CDC damper's firmness — plus the "half a second ahead" of road preview turn passively taking potholes into actively responding; localization pushed this system from the RMB 500,000 class down to the RMB 250,000 class, and the "magic carpet" has gone from a flagship exclusive to an option worth considering seriously.

### 演示注解


Figure note: Longitudinal section — inflating or deflating the air spring sets ride height, with the compressor and valve block closing the loop.

The schematic is a longitudinal section through one air suspension strut (the spring and the damper are in fact arranged coaxially; the figure draws only the "how height is adjusted" chain, and the firmness side handled by CDC is not in it): the height sensor measures the relative height of body and wheel and sends the signal to the valve block, which opens and closes the air path to the target — the compressor charges the reservoir and the valve block then inflates the bellows to raise the car or deflates it to lower it, closing the loop; the supply unit on the right is schematic and its real packaging varies by platform. What the old figure showed and no longer draws moves here: the four ride-height states are "rough road up" (more clearance), "standard", "highway down" (lower centre of gravity and drag) and "welcome down" (easier entry and exit), and a height change alters the bellows stiffness and the ground clearance together; the CDC damper governs firmness and adjusts the damping orifice at millisecond level; the "magic carpet" preview has a camera or lidar read the road about half a second ahead so the suspension acts early (industry-report basis); localization (Konghui, Tuopu and Baolong about 85% combined, industry basis) took air suspension from the RMB 500,000 class down to the RMB 250,000 class. The old simplified section only indicated that spring and damper are coaxial, and the four states only indicated changes in body height, not the travel figures of any particular model; the preview delay of "about 0.5 s" changes with system generation. The penetration and share figures are securities-firm or industry-statistics bases that change quickly with time — re-check before citing them.

### 主线位置

当前: 5

标题: Where this term sits in the "ADAS & Chassis" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Who is responsible —— ADAS levels and the responsibility divide
2. What it sees with and how it thinks —— perception hardware and decision algorithms
3. How it interacts —— smart cockpit and the vehicle-OS ecosystem
4. How it executes —— steer-by-wire and brake-by-wire
5. Suspension and the chassis domain —— how firmness and height are adjusted, and who coordinates them
6. Feel and noise —— chassis tuning and vehicle NVH
7. The parking loop —— the scenario where perception plus by-wire closes most easily

### 正文分点

#### The three adjustable quantities of a suspension: spring, damper, geometry

Before understanding "active suspension", take the suspension apart. The spring decides "how soft and how high": low stiffness is comfortable but wallowy, high stiffness is stable but harsh, and a steel spring's stiffness is fixed at the factory and can only compromise around the rated load. The damper decides "how fast the sway is absorbed": however soft the spring, without damping it rolls like a boat, and the damper is the part that dissipates the spring's reciprocating motion. The geometry decides "how the wheel angle changes with travel": the hard-point design of the linkage (that belongs to [[car-platform]]) controls how toe and camber change with travel, and this layer is fixed at the factory and not adjustable day to day. Making a suspension "active" means turning the first two quantities from "fixed at the factory" into "adjustable in real time": the air spring unlocks height and stiffness, CDC unlocks firmness — the two work independently and together: in a corner the spring maintains height and the damper braces against roll; on a bad road the spring rises for clearance and the damper opens up for pliancy.

#### Air springs: turning a compromise into self-adjustment

Every property of a steel spring comes from the physical shape of a piece of metal, while an air spring works by inflating and deflating: the shorter the air column in the bag (the higher the pressure), the greater the stiffness, and inflating or deflating changes body height directly. Four scene-by-scene gains: raised on a bad road for a better breakover angle; lowered at speed — the center of gravity drops and stability improves while drag and energy consumption improve too (that account belongs to [[drag-coefficient]]); self-levelling under load — with the rear seats full and the trunk loaded the tail does not sag; lowered for welcome — a more composed posture for getting in and out. More fundamental is the adaptive stiffness: it does not sag when fully loaded and does not bounce when empty, which is a "recalibration to the live load" that a steel spring cannot do. The cost has to be recorded honestly as well: the air-pressure system is a durable part (the compressor, the valves and the air bags are all potential repair points) and its repair cost is significantly higher than a steel spring — "whether to have air suspension" is a long-term ownership account as well as an experience.

#### CDC and preview: from responding after the event to preparing beforehand

CDC (continuous damping control) fits a solenoid valve on the damper's piston valve and adjusts the damping force hundreds of times per second: bracing the outer side in a corner to limit roll, opening up over bumps in a straight line to stay pliant; the magnetorheological damper goes further — the damping fluid changes viscosity instantly under a magnetic field and responds faster. But however fast the damping, it is still "after the event": the wheel presses onto the pothole and only then does the action begin. The "magic carpet" preview fills the time gap: a camera or lidar recognises the road ahead (speed bumps, potholes, manhole covers) and hands the road information to the suspension controller about half a second in advance (report basis), so that the damping and the height are already in place before the wheel arrives — passengers barely feel the impact. This is also the connecting point of the "intelligent chassis" narrative: the suspension starts to consume the perception data of driver assistance and becomes one of the perception's actuators (the coordination layer belongs to [[chassis-domain]]). The effect of roll control ultimately has to be quantified in tests: China's GB/T 6323-2014 (Test methods for vehicle handling and stability) specifies test methods such as the steady-state circular test and the transient steering-response test, and the roll angle and body-attitude response of an active-suspension model are accepted in these tests — the actual limits are set by the OEM's own standards, subject to the text of the standard and the OEM specification.

#### Localization: the inflection point of the price curve

The spread of air suspension is almost a history of localization. Previously the whole system was dominated by foreign makers such as Vibracoustic and appeared only on models above RMB 500,000; after Konghui, Tuopu and Baolong worked through the air spring, the air-supply unit, the sensors and the ECU item by item, the three together hold about 85% (industry basis; on Konghui's official basis cumulative deliveries have passed a million units and it works with more than 35 models) and foreign share has fallen sharply. The price curve came down steeply with it: in 2025 installations of air suspension/active suspension reached the million-set order and three-year compound growth was high (securities-firm report basis), equipped models came down to the RMB 250,000 price band, and by-wire suspension is probing further towards the RMB 150,000 class (2026 report basis). A basis reminder for reading industry data: penetration has two denominators, "models above RMB 250,000" and "all passenger cars" — the former has reached the 30% order and the latter is still in single digits, so a citation must carry its basis.

#### Failure modes and field criteria: leaks, sensors and damping

Air suspension is not merely a comfort part that reveals itself only when it breaks; it is a safety-related system that can change body attitude: a failed controller, height sensor, compressor or control valve can make ride height change abnormally while the car is moving. Under the method of ISO 26262-2018 "Road vehicles — Functional safety", such a system first goes through hazard analysis and risk assessment to determine an ASIL level and safety goals, and then has safety mechanisms designed in item by item (dual-channel plausibility checks on height signals, lowering actions limited to a speed threshold, and falling back to a fixed height on failure, for example) — the actual ASIL level and safety goals are defined in the OEM's safety case, and the standard supplies the methodological framework. The three failure classes seen most often in the field, read as "symptom → criterion → action":

- Air-path leak: the symptom is the tail sinking onto the bump stop after a night parked, one side staying low after a bump, or the compressor starting frequently; the criterion is, after setting tyre pressures and finding level ground, a drop of more than 10 mm from wheel arch to wheel centre after about 12 h parked, or a left-right height difference above 5 mm on the same axle, which identifies an air leak or a height-sensor zero drift (a workshop-experience threshold, not a standard limit); the action is a hold-pressure leak test with sections blocked off and soapy water to find the leak, then a check of the height-sensor calibration and the compressor dryer (moisture icing up can block a valve).
- Height-sensor failure: the symptom is a suspension fault on the cluster, ride height stopping at one position and no longer adjusting, or the left and right heights contradicting each other; the criterion is to read the raw voltage/height outputs of the four height sensors — one channel deviating from the other three beyond the calibration tolerance, or jumping non-linearly; the action is to replace the sensor and re-zero it, and prevention is waterproof harness connectors and routing away from exhaust heat.
- CDC damping failure: the symptom is noticeably longer residual oscillation after one wheel crosses a bump, a body that wallows like a boat, or a sudden increase in roll through a corner; the criterion is that a de-energised solenoid valve lets the damper fall back to its default damping, and a diagnostic tool can compare the damping command with the actual current (command present, current absent = valve or harness fault); the action is to replace the valve or the damper assembly, and prevention is avoiding the softest setting for long stretches on bad roads and checking the dampers for oil seepage.

### 使用场景

**什么时候用**

- When reading a spec sheet, use it to break the four words "air suspension" into verifiable items: is there CDC, is there preview, single chamber or dual chamber (the number of air chambers in the air spring) — the equipment behind one label differs widely

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>The ad says "air suspension"</span><span class="mk-tag blue">break it into verifiable items</span></div><div class="mk-row between"><span class="mk-tag gray">CDC or not</span><span class="mk-tag gray">preview or not · chamber count</span></div></div>
```

- When hesitating over "should I have air suspension", use it to reckon the whole account: the experiential gains (height self-adjustment, attitude control) and the long-term account (repair cost, durability) together

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Should I have air suspension</span><span class="mk-tag blue">experience and repair, both</span></div><div class="mk-row between"><span class="mk-tag gray">levelling · less drag · comfort</span><span class="mk-tag gray">durability of bags, pump and valves</span></div></div>
```

**什么时候不用**

- Do not take "magic carpet" for a type of suspension: it is a preview function — the same air suspension plus CDC becomes a magic carpet only once preview is added, and without preview it is still an ordinary adaptive suspension

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">magic carpet = a new suspension type</span><span>it is a preview function</span></div><div class="mk-row between"><span class="mk-tag gray">hardware: air suspension + CDC</span><span class="mk-tag gray">preview is what makes it a magic carpet</span></div></div>
```

- Do not apply the air-suspension penetration rate to "all cars": the above-RMB-250,000 basis and the whole-market basis differ several-fold, and a cited figure must carry its denominator

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">30% penetration = it is everywhere</span><span>that is the RMB 250k+ basis</span></div><div class="mk-row between"><span class="mk-tag gray">the whole market is still single digits</span><span class="mk-tag gray">ask the denominator before citing</span></div></div>
```

### 容易混淆

- vs **Air suspension and CDC damping**：the air spring governs "height and stiffness" and CDC governs "firmness and speed" — two independent adjustable quantities that can exist separately or be combined. A suspension with an air spring but no CDC has adjustable height while its damping is still fixed or staged.
- vs **Active suspension and magic carpet suspension**：active suspension is the umbrella term for "adjustable" (air suspension, CDC and magnetorheological all included), while magic carpet refers specifically to the functional form of "road preview with action in advance". Magic carpet is built on top of active suspension: a function, not a category.
- vs **Adjustable suspension and suspension geometry**：what is adjustable is the two quantities of spring and damper; the wheel-alignment geometry (toe, camber) is fixed by the hard-point design and cannot be adjusted day to day — "adjustable firmness" does not mean "variable geometry".
- vs **Air suspension height and off-road lifting**：the height-adjustment travel of air suspension is limited (centimeter level, in the service of clearance and attitude) and is not the same as the lift kit of an off-road vehicle — treating air suspension as off-road equipment is a common mismatch of expectations.

### 选择题

Advertising claims "magic carpet suspension: the camera recognises a speed bump in advance and the body passes over it almost imperceptibly". What is the most accurate technical make-up of this capability?

- A. A new kind of spring material, softer than a steel spring
- B. The hardware base of air suspension plus CDC adjustable damping, together with road preview that feeds driver-assistance perception data into the suspension controller — "knowing the road half a second ahead" is the work of software and perception, and the hardware itself is still those two adjustable quantities
- C. Only more cameras are needed; the suspension hardware is the same as an ordinary steel-spring suspension

答案: B

解析: The magic carpet is a combination of "adjustable hardware plus perception preview": the air spring and CDC provide millisecond-level actuation capability, the camera or lidar provides the road ahead, and the controller connects the two — completing the attitude adjustment before the wheel arrives. A mistakes a functional innovation for a material innovation; C is missing a key link — if the suspension cannot adjust quickly (CDC and an adjustable spring), seeing the speed bump still leaves no time to act, and "knowing in advance" does not by itself remove the impact.

### 告诉 AI

Please explain "air suspension & active suspension" as "two adjustable quantities plus one layer of preview". A suspension has three quantities: the spring (stiffness and height), the damper (how fast the sway is absorbed) and the geometry (hard-point design, not adjustable); the air spring unlocks the first (inflating and deflating change height and stiffness: raised on a bad road, lowered at speed, levelled under load, lowered for welcome, with stiffness adapting to load), CDC continuous damping unlocks the second (solenoid valves adjusting firmness hundreds of times per second, magnetorheological faster), and "magic carpet" = road preview (camera or lidar about 0.5 s ahead, report basis, with the suspension acting in advance — turning reaction after the event into preparation beforehand). The industry line: localization (Konghui, Tuopu and Baolong about 85% combined on the industry basis; on Konghui's official basis cumulative deliveries have passed a million units) pushed air suspension from the RMB 500,000 class to the RMB 250,000 class; penetration bases must be separated into "models above RMB 250,000" (the 30% order) and "all passenger cars" (single digits); 2025 installations were at the million-set order (securities-firm basis). Record the cost honestly: the durability of the air bags, the pump and the valves, and the repair cost. Every cited figure must carry its basis and date; do not write investment advice and do not rank companies (makers appear only as factual examples). Boundaries: hard points and packaging belong to 240 car-platform, domain coordination to 785 chassis-domain, the mass basis to 270 vehicle-mass, the drag account to 260 drag-coefficient, and feel calibration to 790 chassis-tuning.

### 接下来学什么

- [[chassis-domain]] —— next in line: who commands all these suspension actions as one
- [[drag-coefficient]] —— a cross-check: how the drag gain bought by lowering at speed is accounted for
- [[chassis-tuning]] —— further: however many adjustable quantities there are, feel is still decided by calibration

### 来源

- Wikipedia "Air suspension" (further reading: an overview of the composition and working principle of air suspension)：https://en.wikipedia.org/wiki/Air_suspension
- Wikipedia "Suspension (vehicle)" (further reading: what a vehicle suspension is made of — spring element, damping and linkage)：https://en.wikipedia.org/wiki/Suspension_(vehicle)
- Wikipedia "Shock absorber" (further reading: the principle of the damper and the technical background of adjustable damping)：https://en.wikipedia.org/wiki/Shock_absorber
- National Standards Full-Text Public Service Platform search page: GB/T 6323-2014《汽车操纵稳定性试验方法》(current recommended national standard; test methods including the steady-state circular test and transient steering response): https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=6323
- ISO 26262-2018 "Road vehicles — Functional safety" (international standard; the methodology framework for functional safety management and ASIL classification)
