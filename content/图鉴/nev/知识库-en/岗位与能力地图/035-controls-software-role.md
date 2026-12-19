## 035. Control Software Engineer

- id: `controls-software-role`
- 分类: `c34`

### 你可能会说

> "Control software in a car is code too — is it the same thing as a software role in the internet industry? And why does changing one line of torque strategy have to go through such a long validation chain?"

### 是什么

The control software role turns control requirements into code that actually runs in a controller: requirements are first built into a control model that can be simulated in closed loop in a modeling tool, then realized through a mix of code generation and hand-written code, integrated into the AUTOSAR layered architecture (AUTomotive Open System ARchitecture, the industry's common layering standard), verified layer by layer along the V-model (requirements decomposed layer by layer on the left, verification done layer by layer on the right) from SIL (software-in-the-loop) and HIL (hardware-in-the-loop) to the bench and the vehicle, and finally calibrated so that the same code becomes different cars. Its interface with hardware roles is resources and timing, and its dividing line from internet software is real-time behavior and safety — the cost of failure determines the weight of the process.

### 详解

- The chain from requirement to code has five steps: the control requirement is first built into a control model in a modeling tool (Simulink-like) and hooked up to a vehicle model for closed-loop simulation, to check whether the strategy holds at different speeds, states of charge and temperatures; once the strategy is frozen it is realized through a mix of code generation and hand-written code; it is then integrated into the AUTOSAR layered architecture — the application layer holds the control strategy, the middleware provides services and abstraction, the basic layer talks to the hardware, and standardized interfaces let software from different suppliers be assembled like building blocks; then comes layer-by-layer testing; and the last link is calibration — the same code with different parameters (MAP tables, thresholds, timing) is a different car, and calibration engineers spend their time at the proving ground and on the chassis dynamometer (a rolling-road test bench that lets the car run on rollers and reproduce road conditions), tuning what the code "can do" into the "feel" the user gets.
- Test levels unfold along the V-model: unit tests look at functions, integration tests at how modules join up, SIL (software-in-the-loop) runs the model on a computer, HIL (hardware-in-the-loop) pairs a real controller with a simulated vehicle environment, and the bench and the vehicle close in on the real thing — the further along, the more expensive a problem found there, so the engineering direction is to push verification down to the SIL and HIL levels as far as possible: SIL catches strategy-logic errors, HIL catches errors in the code implementation and in the controller's timing, and both kinds of error can hide at the model level.
- The interface between software and hardware roles is "resources and timing": how compute and memory are split between functions, how sampling periods and interrupt priorities are ordered, how message timeouts are handled, who degrades and who takes over when a fault occurs — these rulings do not go to whoever negotiates loudest; they follow the functional safety goals, so functions with a higher safety level get priority in resources and timing, and the division of responsibility ultimately comes back to the safety goal.
- Two fundamental differences from internet software: real-time behavior — control software must finish its computation within a defined deadline, and missing the deadline is not "slow" but "wrong"; and safety — the consequence of failure is physical harm rather than a degraded experience. Hence the heavy process, the cautious change control and the evidence kept under a functional safety process — process weight is a function of the cost of failure, not a measure of technical sophistication; cockpit software sits between the two, judged on ecosystem and experience, with a light cost of failure and a cadence closer to the internet.
- Boundaries: the functional safety framework belongs to [[functional-safety]], domain control and computing hardware to [[domain-controller]], the technical account of the VCU and torque arbitration to [[vcu]] and [[torque-request]], and cockpit software and its ecosystem to [[cockpit-os]] — this entry covers the working chain and the deliverables of the control software role, not those systems again.

### 先知道

- Torque Request & Arbitration（见 [[torque-request]]）
- Functional Safety (ISO 26262-2018)（见 [[functional-safety]]）

### 别名

control software engineer、embedded software engineer (automotive)

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the control software role's working chain, left to right — ① model &amp; simulate (control model and closed-loop simulation), ② code &amp; test (code generation, AUTOSAR integration, SIL/HIL verification), ③ calibration (MAP tables, thresholds and timing tuned on the real car), ④ OTA iteration; an orange dashed line loops from the OTA stage back to code &amp; test, meaning a change has to re-run the second half; the band at the bottom lists each stage's deliverables by number."><defs><marker id="mk-b9g2-035-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b9g2-035-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b9g2-035-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b9g2-035-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b9g2-035-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b9g2-035-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="124" width="384" height="52" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="10" y="40" width="84" height="68" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="52" y="78.55" text-anchor="middle" fill="var(--text-2)">Model+sim</text><rect x="110" y="40" width="84" height="68" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="152" y="78.55" text-anchor="middle" fill="var(--text-2)">Code+test</text><rect x="210" y="40" width="84" height="68" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="252" y="78.55" text-anchor="middle" fill="var(--text-2)">Calibration</text><rect x="310" y="40" width="84" height="68" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="352" y="78.55" text-anchor="middle" fill="var(--text-2)">OTA loop</text><line x1="95" y1="74" x2="109" y2="74" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-035-b)"/><line x1="195" y1="74" x2="209" y2="74" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-035-b)"/><line x1="295" y1="74" x2="309" y2="74" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-035-b)"/><line x1="352" y1="106" x2="352" y2="116" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="352" y1="116" x2="152" y2="116" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="152" y1="116" x2="152" y2="107" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#mk-b9g2-035-o)"/><text x="200" y="146" font-size="12" text-anchor="middle" fill="var(--text-2)">Outputs: ① control model　② code + SIL/HIL evidence</text><text x="200" y="168" font-size="12" text-anchor="middle" fill="var(--text-2)">③ MAP + thresholds　④ OTA pack + regression</text></g></svg>
```

### 一句话

The control software role turns control requirements into code inside a controller: closed-loop modeling and simulation, code generation plus hand-written code, AUTOSAR layered integration, layer-by-layer SIL and HIL verification, and calibration to close — its interface with hardware roles is resources and timing, ruled by functional safety goals, and its line from internet software is real-time behavior and safety; the weight of the process is a function of the cost of failure, and the value of this role lies in a complete evidence chain, not in writing fast.

### 演示注解


Figure note: Flow view — model & simulate, code & test, calibrate, plus an OTA loop.

Schematic: only the spine of the working chain — ① model & simulate, ② code & test, ③ calibration, plus ④ OTA iteration; the orange dashed line loops from the OTA stage back to code & test, meaning a one-line strategy change must be re-run from SIL all the way to calibration. Details dropped from the old figure are kept here: verification levels unfold along the V-model — unit, integration, SIL (the model runs on a computer), HIL (a real controller paired with a simulated vehicle environment), bench, vehicle — the later a problem surfaces the more it costs, so the engineering direction is to push verification down to SIL and HIL (SIL catches strategy-logic errors, HIL catches code-implementation and controller-timing errors); the software-hardware interface is resources and timing — how compute and memory are split, how sampling periods and interrupt priorities are ordered, how message timeouts and fault degradation are handled — ruled by functional safety goals; the two fundamental differences from internet software are real-time behavior (missing a deadline is wrong, not slow) and safety (failure causes physical harm), so process weight is a function of the cost of failure; cockpit software sits between the two, judged on ecosystem and experience with a light cost of failure. Deliverables: ① the control model and closed-loop simulation report, ② code and AUTOSAR integration plus SIL/HIL evidence, ③ calibration parameters (MAP tables, thresholds, timing) and the calibration report, ④ a new software package and regression records — the same code with different calibration parameters is a different car.

How the working chain is split into stages and which tools are chosen (modeling tool, AUTOSAR version, test-level naming) differ by company and platform, and some teams subdivide or merge the levels; dividing the software-hardware interface by resources and timing is a common way to organize it, and the actual split differs with the E/E architecture (distributed ECUs or domain control). This entry describes the role's working methods and its deliverables, and does not constitute personal career advice.

### 主线位置

当前: 3

标题: Where this term sits in the "Career & Skills Map" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Organization first —— how OEMs, suppliers and startups divide up
2. How a motor is designed —— the motor design role and the system integration role
3. Specialist technical roles —— thermal management, NVH and control software
4. Validation and process roles —— test, project management and quality
5. Check yourself —— capability items and the basis for self-assessment
6. How to get in —— the path of a role switch and skill transfer

### 正文分点

#### The life of a control requirement: regenerative braking as the example

Take the "regenerative braking strategy for when the accelerator pedal is released" as the example and walk the whole chain: the requirement is written down first — over what speed range, how strong a deceleration, how it hands over to hydraulic braking; the engineer builds a control model in the modeling tool, hooks it to a vehicle model for closed-loop simulation and checks whether the strategy is sound at different speeds, states of charge and temperatures; once the strategy is frozen it is realized through code generation plus hand-written code, integrated into the AUTOSAR architecture and interfaced with the low-level drivers and diagnostics; then it is verified layer by layer along the V-model — SIL checks the logic, HIL checks the timing on the real controller, and the bench and the vehicle confirm real-car behavior; and finally the calibration engineer brings out the recuperation strength and the smooth feel at the proving ground and on the chassis dynamometer. If the strategy is later changed over the air, what changes is the code or the parameters, but the back half of the chain, from SIL to calibration, has to be walked again — that is the engineering price of the "software-defined vehicle".

#### The software-hardware interface: resources and timing

The line between software and hardware roles is not "who writes code" but resources and timing: how processor compute and memory are split between functions, how the control period and the sampling cadence are set, which interrupts get priority, how message timeouts are handled — these are at once the boundary of the hardware's capability and a constraint on the software's behavior. More critical still is the moment of failure: when a sensor fails, who degrades, who takes over, how torque is safely withdrawn — that division of responsibility cannot be decided by either side alone; it goes back to the functional safety goals for a ruling, and functions with a higher safety level get priority in resources and timing. As domain control packs more functions into the same chip, this interface moves from "between boards" to "inside the chip", and the rulings become both more frequent and more quantified. These deadlines are not arbitrary: in a typical powertrain domain controller the control period is on the order of 10 ms (100 Hz) and CAN message-timeout criteria are commonly set at 20–50 ms, while ISO 26262-2018 "Road vehicles — Functional safety" requires the fault-tolerant time interval (FTTI) to be derived from the safety goal, with the control period, message timeout and degradation response decomposed layer by layer inside that budget — the actual figures follow the vehicle safety concept and the text of the standard. The field criterion can be quantified too: engineering practice commonly takes a control-period jitter beyond 10% of the nominal period, or a message-timeout counter that keeps growing within one power-up cycle, as the red line — when either shows up, suspect task scheduling and interrupt preemption first rather than retuning the control parameters — check task execution time and interrupt latency first, then the timeout counter, and only then the calibration parameters.

#### Two fundamental differences from internet software

The first is real-time behavior: control software must finish its computation within a defined deadline, and missing the deadline is not "a bit slow" but "wrong" — with the same code, one millisecond early and one millisecond late are two different physical outcomes. The second is safety: the consequence of failure is physical harm rather than a degraded experience, so development keeps evidence under a functional safety process, changes are reviewed one by one, and verification before release sets up checkpoint after checkpoint. The heavy process is a direct corollary of those two points — the cost of failure determines the weight of the process, and it is not a comparison of technical level: an internet product can test on a gray release and iterate fast, while powertrain software has to catch every problem before the car is built. Cockpit software sits between the two: judged on ecosystem and experience, with a light cost of failure and a cadence closer to the internet; lumping the two kinds of role together is the most common mismatch in career moves and in hiring.

### 使用场景

**什么时候用**

- When comparing automotive and internet software roles, use this to position them by "cost of failure": the consequence decides the weight of the process, not whose technology is more advanced

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Automotive vs internet software roles</span><span class="mk-tag blue">position by cost of failure</span></div><div class="mk-row between"><span class="mk-tag gray">powertrain: real-time + safety</span><span class="mk-tag gray">internet: gray-release trial and error</span></div></div>
```

- When reading publicity about "OTA upgrades to powertrain functions", use it to judge how long the chain behind it is: what changes is the code or the parameters, what is walked again is verification and calibration

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>OTA changes a powertrain strategy</span><span class="mk-tag blue">the back half of the chain again</span></div><div class="mk-row between"><span class="mk-tag gray">SIL/HIL regression, layer by layer</span><span class="mk-tag gray">calibration rechecked and retuned</span></div></div>
```

**什么时候不用**

- Do not lump the cockpit software role together with this one: cockpit is judged on ecosystem and experience with a cadence close to the internet, while control software is judged on safety and real time — the two roles have different capability models

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">cockpit role = control software role</span><span>one ecosystem, one safety</span></div><div class="mk-row between"><span class="mk-tag gray">cockpit: internet cadence</span><span class="mk-tag gray">powertrain: process by safety level</span></div></div>
```

- Do not evaluate the control software role by "how fast the code is written": its value lies in a complete evidence chain — every line of code can be traced back to a requirement, every conclusion back to a verification

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">evaluating by iteration speed</span><span>value is a complete evidence chain</span></div><div class="mk-row between"><span class="mk-tag gray">code traces back to requirements</span><span class="mk-tag gray">conclusions trace back to verification</span></div></div>
```

### 容易混淆

- vs **SIL and HIL**：SIL runs the model on a computer and verifies the strategy logic; HIL connects a real controller to a simulated vehicle environment and verifies the code implementation and the controller's timing — SIL catches logic errors, only HIL catches implementation and timing errors, and the two levels cannot substitute for each other.
- vs **control software and cockpit software**：control software runs in the powertrain and chassis domains, is developed to functional safety and fails into physical harm; cockpit software runs in the infotainment domain, is judged on ecosystem and experience and moves at an internet cadence (the ecosystem and the layering are in [[cockpit-os]]) — both the capability model and the transfer path differ.
- vs **calibration and coding**：the code decides "what it can do" (functional logic and safety mechanisms), calibration decides "how it feels" (MAP tables, thresholds, timing) — the same code with different parameters is a different car; the two meet at the end of the chain, but the responsibility belongs to two different roles.

### 选择题

A team changes one line of torque control code and, with only a SIL regression test done, is about to put it in a car. By this entry's working chain, what is most missing at this step?

- A. HIL and bench verification plus a real-car calibration recheck — SIL cannot catch timing and implementation problems on the real controller, and the calibration parameters have to be retuned along with it
- B. Run the SIL regression several more times; the more runs, the safer
- C. Nothing is missing — only one line changed, so passing SIL is enough to put it in the car

答案: A

解析: SIL runs at the model level and catches strategy-logic errors; errors in the code implementation and timing problems on the real controller only surface at HIL (a real controller with a simulated vehicle environment) and on the bench — "the later a problem is found the more it costs, and yet every level still has to be passed" is exactly the line between automotive and internet software. Changing torque control also changes how the real car feels, so the calibration parameters need to be rechecked and retuned. B mistakes repeating one level of testing for covering the levels; C ignores that verification levels cannot substitute for one another.

### 告诉 AI

Explain the "control software engineer" as the working chain of "how requirements become code": the control requirement is first built into a control model in a modeling tool (Simulink-like) and simulated in closed loop, then integrated through code generation plus hand-written code into the AUTOSAR layered architecture (application layer, middleware, basic layer, with standardized interfaces that let software from different suppliers be assembled), and then verified layer by layer along the V-model — unit, integration, SIL (the model running on a computer), HIL (a real controller with a simulated vehicle environment), bench, vehicle — with calibration closing the chain: the same code with different parameters (MAP tables, thresholds, timing) is a different car. The interface between software and hardware roles is resources and timing (compute and memory, sampling period, interrupt priority, who takes over when a fault degrades the function), ruled by functional safety goals; the two fundamental differences from internet software are real-time behavior (missing a deadline is wrong, not slow) and safety (failure means physical harm), and the weight of the process is a function of the cost of failure. Boundaries: the functional safety framework belongs to 660 functional-safety, domain control and computing hardware to 630 domain-controller, the technical account of the VCU and torque arbitration to 370 vcu and 670 torque-request, and cockpit software and its ecosystem to 765 cockpit-os.

### 接下来学什么

- [[test-validation-role]] —— next in the main line: the test & validation engineer — whose hands the evidence chain passes into after HIL
- [[functional-safety]] —— a look back: where the weight of the process comes from — how ASIL levels translate into development requirements
- [[vcu]] —— a look back: the software role's first customer — what the vehicle control unit is responsible for

### 来源

- ISO 26262 series official page (ISO; functional safety sets the development process and the verification depth for safety-related software)：https://www.iso.org/standard/68383.html
- AUTOSAR official website (the AUTomotive Open System ARchitecture partnership; the layering standard for the application, middleware and basic layers)：https://www.autosar.org/
