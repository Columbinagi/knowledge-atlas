## 055. High-Voltage Safety

- id: `hv-safety`
- 分类: `c13`

### 你可能会说

> "An EV carries a few hundred volts of battery — will wading through water on a rainy day leak electricity? If there is a crash, will the rescuers get a shock?"

### 是什么

High-voltage safety is the whole set of mechanisms that keeps several hundred volts of drive voltage flowing only where it belongs: in normal use insulation monitoring patrols for leakage, when something is plugged or unplugged the high-voltage interlock cuts the power first, in a crash the system disconnects and bleeds off the residual voltage, and for servicing there is a physical service disconnect. What it answers is not "how high is the voltage" but "will the electricity get somewhere it should not".

### 详解

- The core variable of high-voltage safety is "insulation", not "high voltage". The high-voltage circuit is isolated from the body by insulation: a person sitting in the car or touching the body is not straddling both ends of the high-voltage circuit, so no circuit is formed; as long as the insulation is intact, several hundred volts and the human body stay "two separate layers". Insulation resistance has a legal floor: GB 18384-2020 requires no less than 100 Ω/V for DC circuits and 500 Ω/V for AC circuits at maximum working voltage, and it turned insulation monitoring from optional into a mandatory requirement.
- The confidence that rain and wading are "basically fine" comes from the same principle: for water to cause a shock, the high voltage must first form a path through it to the body; the standard sets dedicated water-proofing clauses for the vehicle and for components (GB 18384-2020), and insulation monitoring patrols the whole time — the risk is not absent, it is continuously watched, and once it drops below the threshold the system warns and may even refuse to energise the high-voltage system.
- The high-voltage interlock loop (HVIL) handles the "instant of unplugging": inside every high-voltage connector hides a small signal wire, strung into one continuous loop; when a connector is pulled apart or not fully seated, the loop opens first and the controller cuts the high voltage before the contacts separate — "cut the power first, unplug second" is a sequence written into the circuit itself.
- Crash disconnection handles the "worst moment": once a crash signal is confirmed the main relay opens immediately and the bleed circuit quickly discharges the residual voltage in the bus capacitors; post-crash electrical safety is assessed separately by GB/T 31498-2021 (insulation resistance and electric-shock protection), an extra paper an EV has to sit compared with a combustion car in crash safety.
- The "click-click" when powering up is the pre-charging mechanism: connecting the bus capacitors straight to the battery would amount to a momentary short circuit, so a small current is first fed through the pre-charge resistor to charge them, and only once the bus voltage is close to the battery's total voltage does the main relay close — this is also why it takes a second or two from pressing the start button to "Ready".

### 先知道

- Vehicle Control Unit (VCU)（见 [[vcu]]）
- Vehicle Safety（见 [[vehicle-safety]]）

### 别名

high-voltage safety system、electrical safety、high-voltage protection、electric-shock protection、high-voltage electrical safety

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: a top-to-bottom event timeline links five lines of defence — routine insulation monitoring, pre-charge and discharge around power-up, the HV interlock at the moment of plugging, main-relay cutoff and residual-voltage bleed on a crash, and the MSD service switch before anyone works on the vehicle."><defs><marker id="mk-hv-safety-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-hv-safety-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-hv-safety-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-hv-safety-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-hv-safety-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-hv-safety-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="56" y1="30" x2="56" y2="186" stroke="var(--text-3)" stroke-width="2" marker-end="url(#mk-hv-safety-t3)"/><text x="56" y="20" font-size="12" text-anchor="middle" fill="var(--text-3)">Sequence</text><line x1="59" y1="40" x2="76" y2="40" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="40" r="3.2" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><rect x="76" y="27" width="280" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="216" y="44.55" text-anchor="middle" fill="var(--text-2)">Insulation monitoring — routine</text><line x1="59" y1="72" x2="76" y2="72" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="72" r="3.2" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><rect x="76" y="59" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1.6"/><text x="216" y="76.55" text-anchor="middle" fill="var(--text-2)">Precharge / discharge — power-up</text><line x1="59" y1="104" x2="76" y2="104" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="104" r="3.2" fill="var(--orange)" stroke="var(--orange)" stroke-width="1.6"/><rect x="76" y="91" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--orange)" stroke-width="1.6"/><text x="216" y="108.55" text-anchor="middle" fill="var(--orange)">HV interlock — plugging</text><line x1="59" y1="136" x2="76" y2="136" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="136" r="3.2" fill="var(--red)" stroke="var(--red)" stroke-width="1.6"/><rect x="76" y="123" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--red)" stroke-width="1.6"/><text x="216" y="140.55" text-anchor="middle" fill="var(--red)">Crash cutoff — worst moment</text><line x1="59" y1="168" x2="76" y2="168" stroke="var(--gray-4)" stroke-width="1"/><circle cx="56" cy="168" r="3.2" fill="var(--text-3)" stroke="var(--text-3)" stroke-width="1.6"/><rect x="76" y="155" width="280" height="26" rx="6" fill="var(--bg)" stroke="var(--text-3)" stroke-width="1.6"/><text x="216" y="172.55" text-anchor="middle" fill="var(--text-2)">Service switch MSD — before work</text></g></svg>
```

### 一句话

High-voltage safety is not a component but a defence in depth — monitoring for everyday use, an interlock for plugging, disconnection in a crash, a switch for servicing; and there is only one thing for the rest of us to remember: orange means do not touch, and everything else is the system's job.

### 演示注解


Figure note: Flow view — five lines of defence, each guarding one moment.

Schematic: the five lines are ordered by event, and each bar only marks the moment it covers, not how many mechanisms it has or how strong it is; the insulation thresholds of DC ≥100 Ω/V and AC ≥500 Ω/V come from GB 18384-2020, and post-crash electrical safety assessment from GB/T 31498-2021, with the clauses themselves in the body text and sources; "orange = high voltage" is an industry convention; the service-disconnect (MSD) location and procedure follow that vehicle manual, and ordinary users should leave faults to the system and the pros rather than touching orange parts.

### 主线位置

当前: 7

标题: Where this term sits in the "Three-Electric Overview" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Energy & Voltage —— where the electricity comes from and at what class
2. Division of Labor & Control —— who owns what, and who commands
3. Hybrids & EREVs —— after the engine joins in
4. Dual Motors & AWD —— configurations with more motors
5. Temperature Window —— the thermal constraints of the three electrics
6. HV & LV Electrical —— why the 12V battery is still there
7. High-Voltage Safety —— interlock and insulation

### 正文分点

#### Why the shock risk is smaller than intuition suggests: no circuit, no harm

For electricity to hurt a person, current must flow through the body, and current only flows in a circuit. GB 18384-2020 governs exactly vehicles "whose on-board drive system has a maximum working voltage of class B": several hundred volts of drive voltage are shut completely inside the insulation system — the high-voltage positive and negative buses are each insulated from the body (the electrical chassis), and a person sitting in the car or leaning on the body never touches both ends of the high-voltage circuit at once, so a single-point touch forms no circuit. "Touching the car will not shock you" rests on system design, not on luck. This system also has a tireless eye: insulation monitoring (IMS, insulation monitoring system) continuously measures the insulation resistance between the high-voltage circuit and the body and converts it against voltage — no less than 100 Ω/V for DC circuits and 500 Ω/V for AC circuits at maximum working voltage, and below the threshold it warns and may even refuse to energise the high-voltage system (GB 18384-2020, effective 2021-01-01).

The sense of safety in rain and when wading lies here too: the standard has water-proofing clauses for the whole vehicle and for components, and the insulation must still meet the mark after a simulated downpour or wading; insulation monitoring patrols in real time on top of that. So the right reading of "an EV is basically fine in water" is not "water does not conduct" but "water-proofing design and continuous monitoring keep the leakage risk inside the system" — if an insulation alarm appears on the dash, it means this line of defence has found something abnormal, and the right action is to stop using the car and book a service.

#### Plugging and power-up: writing "cut the power first" into the circuit

The high-voltage interlock loop (HVIL, High-Voltage Interlock Loop) solves the "contradiction between the order of action and live parts": inside every high-voltage connector sits a small signal wire, strung into one continuous low-voltage loop that the controller watches — only while the loop is complete is the high voltage allowed on; when a connector is pulled apart or not fully seated, the loop opens first and the controller finishes cutting the power before the high-voltage contacts part. "Cut the power first, unplug second" does not rely on human discipline; it is an order the circuit guarantees by itself.

The matching mechanism on the power-up side is pre-charging: the bus capacitors in the e-drive controller normally sit almost directly across the high-voltage bus, and if the main relay closed directly, the inrush current as the capacitors charge would amount to short-circuiting the battery for an instant, enough to damage contacts and power devices. So the power-up sequence is: close the main negative and pre-charge contactors first, letting current flow through the pre-charge resistor to charge the bus capacitors at a limited small current; when the difference between the bus voltage and the battery's total voltage comes inside the set value (industry articles commonly give ≤50 V or ≤10% of total voltage, and each maker sets its own; a MBB community technical article, 2025-03-04), close the main positive contactor and open the pre-charge path. The second or two between pressing the start button and "Ready", and the one or two clicks of the relay you hear, are the sound of this sequence; the whole power-up and power-down sequence is commanded centrally by the VCU (see [[vcu]]). After power-down, the bleed circuit (active bleeding as the main path, passive bleeding as the backstop) discharges the residual voltage in the bus capacitors, leaving a safe window for servicing.

#### Crashes and servicing: the two backstops for the worst moment and the hands-on moment

A crash is the most extreme paper in the high-voltage safety exam: once a crash signal is confirmed the main relay opens at once and the bleed circuit then releases the residual bus voltage, preventing leakage or fire through the body after the high-voltage harness is damaged; the response speed of disconnection and bleeding is generally publicised by makers in the millisecond range (no unified standard value disclosed), while what the regulation assesses is the outcome after the crash — whether insulation resistance and electric-shock protection meet the mark, which GB/T 31498-2021 "Safety requirements for electric vehicles after a crash" lays down separately (effective 2022-03-01). In other words, beyond conventional crash safety (see the timeline in [[vehicle-safety]] and [[crash-testing]]), an EV has one more separate paper: "after the crash, the electricity must be cut clean".

Servicing and rescue are the last layer of defence: the high-voltage circuit has an MSD (Manual Service Disconnect) for a physical disconnection by hand before work starts; "orange harness = high voltage" is a visual convention used across the industry; and the standard rescue procedure is to cut the low voltage first (the 12V auxiliary battery, see [[lv-system]]) — whose mechanism is exactly the nature of a relay: cut the low-voltage control supply and the high-voltage relay coil loses power and opens by itself. For an ordinary person the boundary this entry draws is clear: do not take apart or touch any orange part yourself, and after an insulation alarm stop using the car and book a service — everything else is the system's job; as for the chemical safety of the battery itself, such as thermal-runaway protection, that belongs to another system (see [[battery-system]]) and is unfolded under the traction battery topic.

### 使用场景

**什么时候用**

- When you worry about leakage after rain, wading or a car wash, use it to understand "why it is basically fine", and what an insulation alarm on the dash means

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Rain / wading / after a wash</span><span class="mk-tag blue">Insulation monitoring is on patrol</span></div><div class="mk-row between"><span>Insulation fault on the dash</span><span class="mk-tag orange">Stop driving · book a service</span></div></div>
```

- When you see a crash rescue, or get a DIY urge of your own, use it to draw the boundary for an ordinary person

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Seeing orange harnesses and parts</span><span class="mk-tag red">Hands off</span></div><div class="mk-row between"><span class="mk-tag gray">Crash rescue</span><span class="mk-tag gray">Cut LV first · wait for the pros</span></div></div>
```

**什么时候不用**

- Don't use "high-voltage safety" to explain a battery catching fire or smoking: thermal runaway is chemical safety, and its line of defence is inside the pack, not at the electrical layer

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Using HV safety to explain thermal runaway</span><span>Two different systems</span></div><div class="mk-row between"><span class="mk-tag gray">Battery safety</span><span class="mk-tag gray">See the traction battery topic</span></div></div>
```

- Don't take "no insulation alarm" as permission to open high-voltage parts yourself: the threshold is a design floor, not an operating licence

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Insulation light never came on</span><span class="mk-tag red">≠ licence to open HV parts</span></div><div class="mk-row between"><span class="mk-tag gray">Servicing</span><span class="mk-tag gray">MSD first · certified hands only</span></div></div>
```

### 容易混淆

- vs **Battery safety**：high-voltage safety is the electrical line of defence — against shock and short circuits, through insulation monitoring, the interlock and crash disconnection; battery safety also covers chemical safety such as thermal runaway (a cell overheating and triggering a chain of fire), assessed against GB 38031-2025 (effective 2026-07-01, requiring "no fire, no explosion"). The first keeps "electricity off people", the second keeps "the battery from burning itself".
- vs **Crash safety**：crash safety deals with the body structure absorbing energy and the restraint systems protecting people (see [[vehicle-safety]]); high-voltage safety deals with the electrical risk at and after the moment of impact — disconnection, bleeding residual voltage, insulation that does not fail. EV crash safety carries this extra electrical item over a combustion car, and the two hand over to each other along the same timeline; they are not the same thing.
- vs **Low-voltage electrical system**：the 12V auxiliary battery and the low-voltage system of lights and head unit (see [[lv-system]]) run at a voltage low enough that the shock risk is basically nil, and their safety rests on fusing and wire-gauge design; high-voltage safety governs the class B voltage system. The point where the two meet is the rescue procedure — "cut the low voltage first" exploits exactly the mechanism by which the high-voltage relay loses power when the low-voltage supply is cut.

### 选择题

After driving through standing water on a heavy-rain day, the dash shows "insulation fault, service immediately". Which of the following statements is correct?

- A. The body is already live, so abandon the car and get away at once — any touch will give a shock
- B. Insulation monitoring has found that the insulation resistance between the high-voltage circuit and the body is below the legal threshold, and the system is warning and limiting the high voltage — the right action is to stop using the car and book a service as the manual directs
- C. It is only rainwater wetting the 12V auxiliary battery's wiring, nothing to do with the high-voltage system; wipe it dry and drive on

答案: B

解析: Insulation monitoring (IMS) continuously measures the insulation resistance between the high-voltage circuit and the body; GB 18384-2020 requires no less than 100 Ω/V for DC and 500 Ω/V for AC at maximum working voltage, and below the threshold the system warns and may even limit the high voltage. The alarm shows that the line of defence is working, not that the body is live, so the car should be taken out of use and booked in for service; the exact steps follow the vehicle manual and professional staff. Even if the 12V side gets damp there is basically no shock risk, so it cannot explain a high-voltage insulation alarm.

### 告诉 AI

When explaining high-voltage safety in an EV, treat insulation monitoring, the high-voltage interlock, crash disconnection, pre-charging and the MSD as one defence system, and set out the scenario and the mechanism of each; when citing insulation-resistance thresholds, give the standard number and version (GB 18384-2020: 100 Ω/V DC, 500 Ω/V AC, effective 2021-01-01); for post-crash electrical safety, cite GB/T 31498-2021 separately (effective 2022-03-01); for chemical safety such as battery thermal runaway, follow GB 38031-2025 (effective 2026-07-01) and make clear that it is another system, not to be mixed into the high-voltage safety account; if there is no authoritative source for disconnection response speed, write "not disclosed" rather than filling the gap with marketing lines or an average.

### 接下来学什么

- [[start-here]] —— the "Three-Electric Overview" topic wraps up here: look back over the whole knowledge map and pick the next topic
- [[battery-system]] —— extension: the battery's own safety (thermal-runaway protection) is unfolded under the traction battery topic

### 来源

- Full text of GB 18384-2020 "Safety requirements for electric vehicles" (relayed in Lu'an municipal government information disclosure; original published 2020-05-12, effective 2021-01-01; insulation resistance ≥100 Ω/V DC and ≥500 Ω/V AC, insulation monitoring made mandatory, water-proofing clauses for the vehicle and for components)：https://www.luan.gov.cn/group4/M00/0F/13/wKgSHGN_Jm6AaUBOALTl9zuaLBQ637.pdf
- "The new national standard for EV batteries takes effect on 1 July 2026" (gov.cn relay of Xinhua, 2025-04-15; the publication of GB 38031-2025 and revised points such as "no fire, no explosion" in thermal propagation)：https://www.gov.cn/lianbo/bumen/202504/content_7018797.htm
- GB/T 31498-2021 "Safety requirements for electric vehicles after a crash", standard details (National Standard Information Public Service Platform; published 2021-08-20, effective 2022-03-01, replacing GB/T 31498-2015, a current recommended standard)：https://std.samr.gov.cn/gb/search/gbDetailed?id=CA6C0E542C8FC983E05397BE0A0AED11
- "From key insertion to Ready: how an electric car starts" (EET-China "Automotive Electronics & Software" column, 2024-12-20; VCU/BMS power-up and power-down sequence, and where the high-voltage interlock and pre-charging sit in it)：https://www.eet-china.com/mp/a370595.html
- "High-voltage power-up steps for new energy vehicles" (EET-China MBB community technical article, 2025-03-04; pre-charge circuit principle, residual bus-capacitor voltage and active/passive bleeding, and pre-charge thresholds set differently by each maker)：https://mbb.eet-china.com/tech/t2/171791.html
