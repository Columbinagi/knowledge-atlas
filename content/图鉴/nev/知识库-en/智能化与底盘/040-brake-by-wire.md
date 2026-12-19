## 040. Brake-by-Wire

- id: `brake-by-wire`
- 分类: `c31`

### 你可能会说

> "An ICE car's brakes work through vacuum boost — where is an EV supposed to get vacuum without an engine? I hear the pedal and the caliper may not even be connected by hydraulics any more — so is the feeling under my foot real?"

### 是什么

Brake-by-wire unwinds the direct mechanical and hydraulic link between "pressing the pedal" and "the calipers clamping": pedal travel is read by a sensor as a braking request, a controller decides how much force energy recovery and hydraulic friction braking each contribute, and the build-up is executed either by a motor (wet EHB, electro-hydraulic braking) or by a motor clamping the caliper directly (dry EMB, electro-mechanical braking). For an EV it began as catching up — with no engine vacuum source, electronic boosting is not optional — and then turned into a dividend: decoupling lets kinetic-energy recovery and hydraulic braking be blended seamlessly, lets pedal feel be calibrated independently and lets AEB respond faster. The landscape (as of 2026): wet EHB in its One-box form is the mainstream (in the first half of 2026 domestic passenger-car EHB factory fitment was about 64%, of which One-box about 52%, industry-report basis); dry EMB entered its first year of volume production in 2026.

### 详解

- Why an EV cannot get around electronic braking: an ICE car's vacuum boost comes from the negative pressure in the engine's intake manifold, and an EV has no such ready-made vacuum source (an EREV or a PHEV has one only while the engine is running). So an EV has to build pressure with a motor or boost with a motor — this is not an option, it is the baseline that the powertrain form dictates. The early transitional scheme of "a vacuum pump plus a conventional booster" was quickly replaced by electronic solutions.
- The evolution of the wet EHB form: Two-box (an eBooster electronic booster and an ESP stability-control unit as two boxes) → One-box (pressure build-up and stability control integrated into one part, saving weight and cost and decoupling the pedal more thoroughly). Bosch's IPB and similar solutions turned One-box into the industry benchmark and domestic makers followed quickly (Bethel was the first in China to put One-box into volume production, in 2021); per an industry report of September 2026, domestic passenger-car EHB factory fitment in the first half of the year was about 63.7%, of which One-box about 52.3% — it is already mainstream equipment rather than a high-end option.
- The direct dividend of decoupling is that recovery and hydraulics can be allocated freely: a conventional brake gives as much friction braking as you press for, while after decoupling the controller first works out from your pedal intent how much the motor can recover by back-driving (that coordination strategy belongs to [[regen-braking]]), and only the remaining difference goes to the hydraulic calipers — the two forces blend seamlessly, the pedal feel is unchanged and only the source of the deceleration has moved. This is also why the one-pedal experience of "lift off and the car slows down" became possible on EVs.
- Dry EMB is the next step: a motor on each wheel drives the brake caliper (or the friction pad) directly, and the hydraulic fluid and brake lines disappear altogether — faster response (no line-pressure delay; on the industry basis several times faster than hydraulics), control precision independent at each wheel, and no brake-fluid maintenance; the price is high reliability and power-supply requirements (all four actuators need redundant supply) and a large body of safety argument. 2026 is called the first year of EMB volume production in the industry: domestic suppliers' solutions went into production first, and the solutions of international players such as ZF and Bosch are also moving forward (models and timing per company announcements).
- Pedal feel is calibrated, not felt: once decoupled, the pedal only drives a feel simulator (a spring-and-damper combination, or a motor), and how firm it feels, how much free play it has at the start and how it springs back are all decided by calibration — good brake-by-wire can feel more linear than a mechanical brake, while poor examples feel like stepping on cotton. It is the same sentence as steering feel in steer-by-wire: feel has turned from a physical property into a calibration skill (that belongs to [[chassis-tuning]]).
- Redundancy and regulation: braking is the actuator with the highest safety level on the vehicle, so every step towards by-wire has to pass the safety gate — the One-box keeps an independent hydraulic redundancy circuit inside (on failure it falls back to pure hydraulics), and EMB has to give every actuator an independent power supply and backup control. China's mandatory national standard GB 21670-2025 "Technical requirements and test methods for passenger car braking systems" takes effect on 2026-01-01, replacing the 2008 version, and the technical requirements and test methods for passenger-car braking systems now follow the new standard.
- Boundaries: the strategy layer of how recovery and hydraulics blend belongs to [[regen-braking]] (350), and this entry covers the actuator and the decoupling; what recovery does to range and to the battery belongs to [[battery-degradation]] (610) and [[energy-flow]] (330); overall coordination in the chassis domain belongs to [[chassis-domain]] (785); the platform form of the skateboard chassis belongs to [[skateboard-chassis]] (245); and the safety methodology of redundancy belongs to [[functional-safety]] (660).

### 先知道

- Regenerative Braking and Braking Coordination（见 [[regen-braking]]）
- Steer-by-Wire（见 [[steer-by-wire]]）

### 别名

brake-by-wire system、electronic braking、EHB、EMB、One-box

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: pedal travel is read by the pedal sensor as an electrical signal and enters the One-Box controller, which splits braking force by pedal intent into two paths — the energy-recovery path lets the motor back-drive and generate first, and the shortfall is built up by the pressure motor, which drives the caliper to clamp. There is no direct mechanical or hydraulic link between pedal and caliper; pedal feel is generated separately by a simulator."><defs><marker id="mk-brake-by-wire-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-brake-by-wire-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-brake-by-wire-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-brake-by-wire-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-brake-by-wire-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-brake-by-wire-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="40" width="92" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="54" y="64.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Brake pedal</text><line x1="54" y1="80" x2="54" y2="108" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="8" y="108" width="92" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="54" y="132.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Pedal sensor</text><line x1="100" y1="128" x2="124" y2="128" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="124" y="84" width="148" height="88" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="198" y="132.55" text-anchor="middle" fill="var(--on-brand)">One-Box controller</text><line x1="272" y1="100" x2="292" y2="64" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="292" y="40" width="100" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="342" y="64.2" font-size="12" text-anchor="middle" fill="var(--brand)">Regen</text><line x1="272" y1="140" x2="292" y2="140" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="292" y="120" width="100" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="342" y="144.2" font-size="12" text-anchor="middle" fill="var(--brand)">Pressure motor</text><line x1="342" y1="160" x2="342" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-brake-by-wire-b)"/><rect x="292" y="178" width="100" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="342" y="200.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Caliper</text></g></svg>
```

### 一句话

Brake-by-wire decouples the pedal from the caliper: the pedal only expresses intent, the controller first lets the motor back-drive to recover and the hydraulics make up the shortfall — and the pedal feel is calibrated. An EV has no vacuum source so electronics is the baseline, One-box is already mainstream, and dry EMB, which removes the brake fluid, enters its first year of volume production in 2026.

### 演示注解


Figure note: Flow view — pedal travel becomes a signal; the controller splits force between recovery and hydraulics.

The schematic is a flow in three stages from left to right: the brake pedal (travel read by the pedal sensor, feel generated separately by a feel simulator) → the One-Box controller (allocates by pedal intent, with stability control and a redundancy circuit inside) → two force paths: the energy-recovery path lets the motor back-drive and generate, using that force first; the hydraulic pressure path has the motor push the piston so the caliper clamps and fills in the shortfall. What the old signal-chain figure showed and no longer draws moves here: the pedal only reads intent and force is split between recovery and hydraulics on demand, with pedal feel unchanged — only the source of deceleration changes, recovery first and hydraulics to fill in. Three further conclusions stay in the text: an EV has no engine vacuum source, so electronics is the baseline and One-Box is mainstream (about 64% factory fitment in the first half of 2026, industry-report basis); EMB is the dry next step (a motor clamps each wheel directly, no brake fluid or lines, volume production began in 2026); and the redundancy floor is that mechanical braking must remain if the electrics fail, with the requirements in GB 21670-2025 (in force 2026-01-01). The old figure drew the signal-chain skeleton of the One-Box form: in real solutions the relationship between the stability-control (ABS/ESC) logic and the pressure build-up unit, and the topology of the redundancy circuit, all differ and the figure does not go into them; the feel simulator is a spring-and-damper mechanism in some solutions and motor-driven in others. Fitment rates and the pace of EMB production change quickly with time, and the basis is industry reporting as of September 2026 — re-check before citing it.

### 主线位置

当前: 4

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

#### From vacuum boost to electronic pressure build-up: electrification forced by the powertrain form

An ICE car's brake boost is a clever free lunch: while the engine runs, the intake manifold produces negative pressure, and pressing the brake uses it to multiply leg force — simple in structure and extremely low in cost. An EV has no engine, so that free lunch is gone: while driving on electricity alone there is no vacuum source, and an EREV or PHEV has one only while the engine is running. Electrification therefore moves from an upgrade item to a mandatory one: either an electronic booster that mimics the feel of vacuum boost, or the by-wire route outright. That is why brake-by-wire is high-end equipment on an ICE car and the default baseline on an EV — not a matter of technical faith but a necessity of the powertrain form. In form it went from Two-box (booster and stability unit as two boxes) to One-box (integrated into one part), and the higher integration brought three improvements at once in weight, cost and the degree of pedal decoupling; after international majors set the benchmark with One-box, domestic makers replaced them in volume (Bethel was the first in China to put it into volume production, in 2021).

#### The value of decoupling: recovery, hydraulics and pedal feel go their separate ways

Before decoupling the pedal is mechanically linked to the caliper — "as much as you press is as much hydraulic force as you get" — and kinetic-energy recovery can only be stacked on top of pedal travel (in an ICE car the friction brake and recovery fight each other). After decoupling the three things become independent: the pedal only reads "how much speed you want to shed"; the controller first arranges for the motor to generate by back-driving (the recovery ceiling is constrained by battery temperature, SOC (state of charge, the remaining battery energy) and power, and the strategy belongs to [[regen-braking]]), with the motor building pressure to push the calipers and make up the difference; and the pedal feel is generated independently by a feel simulator, decoupled from the real hydraulic pressure. Three direct results: first, the switch between recovery and friction braking is imperceptible — this is where the EV experience of "one brake application, half of it charging" comes from; second, automatic emergency braking such as AEB builds pressure directly without going through the pedal and responds faster; third, the pedal feel can be calibrated to a model's character — sporty on the firm side, comfortable on the linear side, with one set of hardware calibrated into different characters.

#### Dry EMB: taking the brake fluid away as well

One-box is still "wet" — the hydraulic oil and the brake lines are still there, only the pressure build-up has moved to a motor. EMB (electro-mechanical braking) goes further: a motor on each wheel drives the brake caliper directly and the hydraulic system disappears as a whole. The gains are structural — no line delay in the response (on the industry basis several times faster than hydraulics), four-wheel braking force controlled independently at each wheel (naturally merging with stability control), no brake-fluid maintenance, and savings in weight and packaging space; the difficulty is in safety — each of the four actuators needs redundant power and backup control, the safety argument for the failure modes is a large body of work, and the thermal management of a motor clamping the caliper directly under high-temperature conditions is a new subject. 2026 is called the first year of EMB volume production in the industry: domestic suppliers went into volume production first and the solutions of international majors are following (models and timing per company announcements). From vacuum boost to One-box to EMB, the braking line, like steering, travels the same road of "mechanics and hydraulics retiring step by step while electrical signals take over completely".

#### Redundancy and standards: braking is the floor of safe actuation

Braking is one of the actuators with the highest safety level on the whole vehicle, so every step towards by-wire has to clear the safety gate. The floor design of One-box is that "mechanical braking remains even if the electronic control fails completely": an independent hydraulic redundancy circuit is kept inside, and when the controller fails it falls back to pure hydraulic mode (the pedal goes firm and the boost disappears, but braking capability remains); EMB in turn requires every wheel actuator to have an independent power supply and communication backup. China's mandatory national standard for passenger-car braking, GB 21670-2025, takes effect on 2026-01-01 and replaces the 2008 version — published just before the first year of EMB volume production, it provides the current basis for the technical requirements and test methods of new electronic braking solutions (wording per the text of the standard). A basis reminder for readers looking at a spec sheet: on an EV, "brake-by-wire" is close to standard equipment (EHB is already the baseline), so the selling point to look at is whether it is One-box or EMB and how the redundancy is designed — not whether there is by-wire at all.

### 使用场景

**什么时候用**

- When reading an EV spec sheet, use it to tell the generations of braking solutions apart: the vacuum-pump transition, One-box, EMB — the four words "brake-by-wire" on a spec sheet need the follow-up question "which generation"

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>The ad says "brake-by-wire"</span><span class="mk-tag blue">ask which generation</span></div><div class="mk-row between"><span class="mk-tag gray">One-box: the wet mainstream</span><span class="mk-tag gray">EMB: dry, just starting</span></div></div>
```

- When discussing "one-pedal mode" and brake pedal feel, use it to understand where they come from: the split between recovery and hydraulics is worked out by the controller from intent, and the pedal feel is calibrated by a simulator

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Lift off and the car slows</span><span class="mk-tag blue">recovery first · hydraulics back it up</span></div><div class="mk-row between"><span class="mk-tag gray">pedal feel = calibration</span><span class="mk-tag gray">decoupled from hydraulic pressure</span></div></div>
```

**什么时候不用**

- Do not blame "soft brake pedal feel" on brake-by-wire directly: after decoupling the feel is decided by calibration, and soft is a calibration choice, not a technical defect

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">soft pedal = bad by-wire</span><span>it is a question of calibration choice</span></div><div class="mk-row between"><span class="mk-tag gray">one set of hardware</span><span class="mk-tag gray">can be calibrated into different characters</span></div></div>
```

- Do not treat "no brake fluid" as an absolute advantage: what EMB saves is maintenance and lines, and what it buys instead are brand-new problems of redundant power supply and thermal management — a generational advantage has to be read together with its cost

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">EMB beats EHB across the board</span><span>the cost is in power and heat</span></div><div class="mk-row between"><span class="mk-tag gray">response and control are real gains</span><span class="mk-tag gray">and the safety argument is larger</span></div></div>
```

### 容易混淆

- vs **Brake-by-wire and energy recovery**：recovery is an energy strategy of "using generation to decelerate" while brake-by-wire is an actuation architecture of "decoupling the pedal from the caliper" — decoupling lets the two work together smoothly, but recovery is not brake-by-wire itself (the strategy belongs to [[regen-braking]]).
- vs **EHB and EMB**：both are brake-by-wire, but EHB is still "wet" (a motor builds pressure and hydraulics carry the force to the caliper) while EMB is "dry" (the motor clamps the caliper directly, with no brake fluid). One-box is an integrated form of EHB, not the same thing as EMB.
- vs **Feel simulator and real hydraulics**：once decoupled, the feeling under your foot is simulated while the real braking force is at the caliper — "feels soft" does not mean "will not stop", and braking capability is judged by test results rather than by pedal feel.
- vs **Brake-by-wire and brake failure**：by-wire does not mean unreliable — the One-box keeps an independent hydraulic redundancy circuit and EMB carries an independent power-supply backup, and "mechanical braking remains even if the electronic control fails completely" is the floor design; the failure logic is governed by the methodology of [[functional-safety]].

### 选择题

In winter, the driver of an EV with a low battery lifts off the accelerator and finds that the deceleration from regenerative braking is much weaker than usual. Explained with this entry's framework, which account is the most reasonable?

- A. The brake-by-wire system failed in the cold and braking capability has dropped
- B. Recovery strength is constrained by battery state (in the cold, or at a high SOC, the power that can be charged in is limited), so the controller reduces the motor's back-driving — while the total deceleration the pedal intent calls for is made up by the hydraulic difference, so braking capability is unchanged and only "that recovery force" has become smaller
- C. It shows this car has no brake-by-wire, and recovery and hydraulics are two independent systems

答案: B

解析: Under a decoupled architecture the controller arranges recovery first according to pedal intent and the hydraulics make up the difference — recovery strength is adjusted dynamically with battery temperature and SOC (in the cold, or when full, the chargeable power is limited), so what weakens is "that recovery force", the total deceleration is completed by the hydraulics, and braking capability is unaffected. A confuses "a recovery-strength adjustment" with "braking failure"; C says exactly the opposite — it is precisely because brake-by-wire decouples the pedal that recovery and hydraulics can be blended imperceptibly.

### 告诉 AI

Please explain "brake-by-wire" in two layers: "forced by the powertrain form" plus "the dividend of decoupling". First layer: an EV has no engine vacuum source, so electronic braking is the baseline rather than an option; the form went from Two-box to One-box (Bosch's IPB as the benchmark, Bethel the first in China to put it into volume production in 2021), with domestic passenger-car EHB factory fitment at about 63.7% and One-box at about 52.3% in the first half of 2026 (industry-report basis, September 2026); dry EMB (a motor clamping each of the four wheels directly, brake fluid removed) enters its first year of volume production in 2026, with domestic suppliers producing first and international makers following (per company announcements). Second layer: the dividend of decoupling — recovery goes first and hydraulics make up the difference (the strategy belongs to regen-braking), AEB builds pressure directly and responds faster, and pedal feel is calibrated independently by a feel simulator; the cost and the floor — redundancy design (One-box keeps an independent hydraulic circuit, EMB carries an independent power supply), and China's mandatory national standard GB 21670-2025, in force from 2026-01-01, replacing the 2008 version. When citing fitment rates or phrases such as "the first year of EMB", note the industry-report basis and the date, do not write investment advice and do not rank companies (makers appear only as factual examples). Boundaries: the coordination strategy between recovery and hydraulics belongs to 350 regen-braking, chassis-domain coordination to 785 chassis-domain, the skateboard chassis to 245 skateboard-chassis, pedal-feel calibration to 790 chassis-tuning, the redundancy methodology to 660 functional-safety, and the effect on range and the battery to 610 battery-degradation.

### 接下来学什么

- [[air-suspension]] —— next in line: the third block of the actuation layer — how the firmness and height of the suspension are adjusted
- [[regen-braking]] —— deeper: how the allocation strategy between recovery and hydraulics is decided
- [[functional-safety]] —— deeper: where the safety methodology behind braking redundancy comes from

### 来源

- National Standards Full-Text Public Service Platform search page: GB 21670-2025 "Technical requirements and test methods for passenger car braking systems" (mandatory national standard; issued 2025-05-30, in force 2026-01-01, replacing GB 21670-2008)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=21670
- Wikipedia "Regenerative brake" (further reading: the principle of braking by back-driving the motor to generate, and its in-vehicle application background)：https://en.wikipedia.org/wiki/Regenerative_brake
- Wikipedia "Anti-lock braking system" (further reading: the technical foundation of wheel anti-lock control and electronically controlled braking)：https://en.wikipedia.org/wiki/Anti-lock_braking_system
