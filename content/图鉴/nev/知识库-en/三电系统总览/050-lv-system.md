## 050. HV & LV Electrical Systems

- id: `lv-system`
- 分类: `c10`

### 你可能会说

> Isn't an EV running on that big battery under the floor? Then why is a little 12V battery still hiding in the car — and why does the car die just the same once it goes flat?

### 是什么

High voltage and low voltage are two electrical systems running side by side in an EV: the high-voltage side (above 60V DC, i.e. voltage class B in the standard) carries the traction battery's energy to high-power loads such as the drive motor and the electric A/C compressor; the low-voltage side (below 60V DC, i.e. voltage class A, commonly 12V, with 48V on some models) serves the controllers, the head unit, the lights and other everyday consumers, and it is what actually "boots" the vehicle. This entry covers how the two worlds divide the work, what connects them, and why the 12V auxiliary battery still has to stay.

### 详解

- The two worlds are split by voltage class: GB 18384-2020 puts everything below 60V DC in voltage class A and 60–1500V in voltage class B — 12V and 48V both sit in class A, while the traction battery and the drive motor are both class B. What the industry calls "high voltage" is class B and needs dedicated electric-shock protection; "low voltage" is class A, which already sits inside the safety-voltage range.
- The 12V auxiliary battery is still here not because the technology is backward, but because three reasons stack up: decades of a 12V parts ecosystem (controllers, lights, door locks and tyre-pressure monitoring are all mature parts designed around 12V, and swapping the whole set would cost a fortune); safety redundancy (when the high-voltage system fails, the low-voltage side must still keep basic control alive); and the decisive causality — closing the high-voltage main relay itself takes low-voltage power to drive the coil, so with a flat auxiliary battery the car cannot even "boot". That is "low voltage wakes high voltage".
- On the move, the low-voltage side draws its power from the high-voltage side: the traction battery is stepped down to 12V by the DC-DC converter, which feeds the low-voltage loads and tops up the auxiliary battery at the same time; the auxiliary battery only takes over when parked and in the instant of power-up. During long storage the DC-DC is off, and the quiescent current (anti-theft monitoring, the telematics unit and other standby drains) keeps pulling the auxiliary battery down; once it is flat the vehicle cannot be woken — that is the mechanism behind "an EV can be stranded by its little battery too".
- Two boundaries: electrical safety on the low-voltage side rests on the single layer of "the voltage itself is below the limit" — interlock and insulation monitoring belong to the class B side, see [[hv-safety]]; 48V is a low-voltage tier, but a 48V mild hybrid has no large-capacity traction battery and cannot drive on electricity alone, so it is not part of the "three electrics".

### 先知道

- Energy Flow（见 [[energy-flow]]）
- Vehicle Control Unit (VCU)（见 [[vcu]]）

### 别名

HV & LV electrical systems、12V auxiliary battery、low-voltage battery、low-voltage system、dual-voltage architecture

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the top band is high-voltage class B, where the battery feeds the traction motor and the air conditioner; the HV bus is stepped down by the DC-DC converter in the middle into the low-voltage class A band below, supplying the 12 V battery plus controllers, cabin electronics and lights; the orange dashed line is the 12 V battery waking the HV main relay."><defs><marker id="mk-lv-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-lv-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-lv-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-lv-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-lv-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-lv-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="12" width="368" height="64" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="366" y="28" font-size="12" text-anchor="end" fill="var(--text-3)">HV · B grade</text><rect x="34" y="40" width="96" height="34" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="82" y="61.55" text-anchor="middle" fill="var(--text-2)">HV battery</text><line x1="132" y1="57" x2="166" y2="57" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-lv-system-b)"/><rect x="170" y="40" width="196" height="34" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1.6"/><text x="268" y="61.55" text-anchor="middle" fill="var(--text-2)">Traction motor / AC</text><rect x="146" y="92" width="116" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="204" y="111.55" text-anchor="middle" fill="var(--text-2)">DC-DC converter</text><line x1="204" y1="77" x2="204" y2="90" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-lv-system-b)"/><line x1="204" y1="122" x2="204" y2="136" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-lv-system-b)"/><rect x="16" y="138" width="368" height="74" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="366" y="156" font-size="12" text-anchor="end" fill="var(--text-3)">LV · A grade</text><rect x="34" y="166" width="96" height="30" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1.6"/><text x="82" y="185.55" text-anchor="middle" fill="var(--text-2)">12 V battery</text><line x1="132" y1="181" x2="166" y2="181" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-lv-system-t3)"/><rect x="170" y="166" width="196" height="30" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1.6"/><text x="268" y="185.55" text-anchor="middle" fill="var(--text-2)">ECUs / cabin / lights</text><line x1="82" y1="165" x2="82" y2="78" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-lv-system-o)"/><line x1="77" y1="120" x2="81" y2="120" stroke="var(--orange)" stroke-width="1"/><text x="76" y="120" font-size="12" text-anchor="end" fill="var(--orange)">LV wakes HV</text></g></svg>
```

### 一句话

High voltage carries the power and low voltage carries the control, with the DC-DC as the bridge between the two worlds — with a flat auxiliary battery, several hundred volts of traction battery still cannot wake the car.

### 演示注解


Figure note: Flow view — HV feeds LV via DC-DC; the 12 V battery wakes LV.

Schematic: the two bands only separate voltage classes (B and A), not physical layout; each side lists typical loads only, not a complete inventory; the DC-DC is drawn as a one-way step-down, while real architectures also include bidirectional and multi-output variants; the power-up sequence is compressed into one wake arrow, whereas in practice it also includes the pre-charge resistor, the main relay and the VCU; 12 V and 48 V both belong to voltage class A, the 48 V side (electric supercharger, active suspension, mild-hybrid ISG) exists on some models only, and a mild hybrid is not one of the three electrics.

### 主线位置

当前: 6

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

#### Two "electrical worlds": high voltage for power, low voltage for control

The dividing line is drawn by the national standard. GB 18384-2020 "Safety requirements for electric vehicles" (published 2020-05-12, effective 2021-01-01) splits circuits into two classes by maximum working voltage: 0–60V DC is class A, and 60–1500V DC is class B. What the industry calls "high voltage" means class B — the nominal voltage of a passenger-car traction battery generally lands in the several-hundred-volt stretch; "low voltage" means class A — 12V has been used for decades, and 48V falls in this class too. The split is not formalism: it directly decides whether a component has to be designed to high-voltage safety, and the insulation requirements, water-proofing grades and servicing qualifications all differ.

Load division follows the voltage. The high-voltage side takes high-power motive and thermal loads such as the drive motor, the electric A/C compressor and the high-voltage heater; the low-voltage side takes control and information loads such as the vehicle control unit (VCU), the body controller, the head unit, lights, door locks and tyre-pressure monitoring. Why insist on two systems? Suppose the whole car ran on one voltage: build everything to low voltage and, to carry the same power, the current would be tens of times larger and the harness too thick to route anywhere; build everything to high voltage and every control chip and every bulb would need high-voltage insulation, with costs spiralling. Splitting by step-down is the answer that power and cost compromise on. One safety point while we are here: in general electrical practice, China's 1983 "Safety voltages" (GB 3805—83) already set the rated safety voltages at 42V, 36V, 24V, 12V and 6V; the automotive industry's own line is more direct — voltage class A (below 60V DC) is itself inside the safety-voltage range, so the low-voltage side needs none of the electric-shock protection that the high-voltage side does.

#### Why the 12V auxiliary battery has to stay

The first reason is the ecosystem. The number 12 is not arbitrary: a lead-acid cell is about 2V, six in series make exactly 12V, and over a century of combustion-vehicle accumulation left windows, central locking, the head unit, lights and power steering all built as 12V standard parts. As a latecomer, the EV simply carries this system over, which minimises R&D and supply-chain cost — replacing the whole low-voltage ecosystem with another voltage saves one small battery and loses the redevelopment of every low-voltage part (EET-China, 2025-10-14).

The second reason is the sequence, and it is the causality this entry most wants to make clear: "switching the car on" is not one switch but a relay race. The auxiliary battery first powers the low-voltage controllers such as the VCU and the body controller; once their self-check is clean, they drive the coil of the high-voltage main relay to close it, and only then is the traction battery connected to the vehicle. In other words, for several hundred volts of motive power to get on the road, the first step has to be made with 12V — "low voltage wakes high voltage". With the auxiliary battery flat, the relay cannot close and the controllers do not run, so a fully charged traction battery can only lie under the floor. This also explains why the third reason (safety redundancy) holds: when the high-voltage side fails, the low-voltage side must still keep basic control and warnings alive, and only two independent systems can catch each other. CATL's publicly announced 2025 scheme to "drop the separate small battery" does the same thing — using the traction battery, through a conversion circuit, to output 12V and drive the pre-charge relay — because there is no getting round the logic that "low voltage must come first before high voltage can go live" (EET-China, 2025-10-14).

#### Where the auxiliary battery's power comes from, and why it runs flat

While driving, the traction battery is stepped down to 12V by the DC-DC converter, which continuously supplies the low-voltage loads and tops up the auxiliary battery; the auxiliary battery only steps in when parked and in the instant of power-up. For where this DC-DC branch sits in the vehicle's energy flow, see [[energy-flow]]. A healthy auxiliary battery therefore hardly ever "works": it is more like an uninterruptible UPS, dedicated to the two moments the DC-DC cannot cover — after the car is parked and shut down, and the first second before power-up.

Running flat happens precisely when parked. During long storage the DC-DC is off while anti-theft monitoring, the telematics unit, the clock and other quiescent loads keep drawing current — the smarter the car and the more controllers stay on standby, the larger the quiescent current usually is. The auxiliary battery only gives and never takes, its voltage slowly drops below the level at which the controllers can work, and the car "goes to sleep": no response to unlocking, no screen, no power-up. Combustion cars have the same problem, but an EV's standby loads are heavier, which is why "an EV stranded by its small battery" gets mentioned more often. The fix is just as plain: jump-start it or replace the auxiliary battery — the traction battery is not involved.

The shift away from lead-acid has begun, but is far from finished. Lithium-ion low-voltage batteries are lighter and last more cycles than lead-acid, and Tesla is the showcase — according to its owner's manual, Model 3 cars built at the Shanghai plant from about October 2021 and at Fremont from about December 2021 switched to a lithium-ion low-voltage battery (lead-acid before that). More radical approaches are being explored at the same time: feeding 12V straight out of the traction battery through a conversion circuit and dropping the separate small battery altogether (CATL's integrated scheme made public in 2025). Even so, as of 2025 the separate low-voltage battery is still the industry's mainstream pattern, and a "flat small battery" remains one of the most common reasons an EV is stranded.

#### The failure chain of a flat auxiliary battery, and the field test

A flat auxiliary battery does not "die" in an instant; it follows a reproducible failure chain: long storage → the quiescent current keeps draining → the open-circuit voltage falls → the low-voltage controllers brown out or fail to wake → the high-voltage main relay never closes → the vehicle cannot power up. The field symptoms are very consistent: the remote unlocking does nothing, the instrument cluster and head unit stay dark, and pressing the start button produces no relay click — while the traction battery may still be well charged. No high-voltage data appears simply because the low-voltage system never came up; this is not a high-voltage fault.

The field test needs only a multimeter on the DC voltage range: let the car sit for at least 4 hours, then measure the open-circuit voltage across the auxiliary battery terminals. For a common 12V lead-acid battery, a charged battery reads about 12.6–12.8V; a reading below 12.4V means a noticeable loss of charge; and below 12.0V means severe depletion that needs recharging at once, and on an EV the controllers often can no longer wake reliably at that voltage, which shows up as the car "going to sleep" (Autohome, "How to accurately test a battery"). The order of action is to jump-start or replace the auxiliary battery to restore power-up first, then trace the cause: if it runs flat again soon after charging, check added electrical accessories and whether the door locks or head unit fail to sleep (excessive quiescent current), and whether the DC-DC tops the auxiliary battery up while driving. As prevention, top up the battery periodically or disconnect the negative terminal during long storage, and avoid using the head unit and lights for long periods while the car is not powered up.

#### Where 48V sits: a middle tier, but not part of the three electrics

Why have 48V at all? Again a trade-off between power and current: on a 12V system a large power draw means a large current, and the harness grows thick and heavy. Raise the voltage to 48V and the current for the same power falls to a quarter of the 12V system's (P = UI, so for equal power current is inversely proportional to voltage), which keeps harness heating and cross-section manageable and gives high-power loads somewhere to live. Typical 48V loads include parts needing a burst of high power, such as the electric supercharger and active suspension; mild-hybrid models use 48V to drive an integrated starter-generator for launch assistance and energy recuperation. 12V handles the basic loads, 48V handles the high-power loads, and the two work together through a DC-DC: that is the dual-voltage architecture (PCauto, 2025-09-22).

The boundary has to be drawn clearly: a 48V mild hybrid has no large-capacity traction battery and cannot drive on electricity alone, so under China's new energy vehicle rules it does not count as one and cannot get an NEV plate — it is managed as a combustion vehicle (PCauto, 2025-09-22). So although the word "48V" turns up in discussions of electrical architecture, a car with a 48V mild hybrid is outside the scope of the "three electrics" — it does not have the traction battery that is the very core of the three. Some new pure-electric architectures are also bringing in 48V to feed high-power low-voltage loads such as a by-wire chassis (EET-China, 2025-10-14); that is an extension of the low-voltage system itself and a different matter from a mild hybrid.

### 使用场景

**什么时候用**

- Judging an "EV that will not start": no response to unlocking, no screen, no power-up — think of the 12V auxiliary battery first, not the traction battery

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>No response after two weeks in the garage</span><span class="mk-tag orange">Check the 12V aux battery first</span></div><div class="mk-row between"><span>Traction battery still has charge</span><span class="mk-tag gray">Nothing to do with a flat aux battery</span></div><div class="mk-row between"><span>What to do</span><span class="mk-tag gray">Jump-start or replace the aux battery</span></div></div>
```

- Reading electrical-architecture material: sort it into "high voltage for power / low voltage for control" first, then hang the components on each side

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Drive motor, A/C compressor</span><span class="mk-tag blue">HV side</span></div><div class="mk-row between"><span>TPMS, door locks, head unit</span><span class="mk-tag orange">LV side</span></div><div class="mk-row between"><span>DC-DC</span><span class="mk-tag gray">The bridge between the two worlds</span></div></div>
```

**什么时候不用**

- Don't bring high-voltage safety mechanisms (interlock, insulation monitoring) into a low-voltage discussion — those are rules for the class B side

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Insulation monitoring on a 12V circuit</span><span class="mk-tag red">Mixing up the two</span></div><div class="mk-row between"><span class="mk-tag gray">The LV side relies on</span><span class="mk-tag gray">class A voltage below the limit</span></div></div>
```

- Don't treat a 48V mild hybrid as a "three-electric" system or a new energy vehicle — it has no large-capacity traction battery and cannot drive on electricity alone

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>48V mild hybrid</span><span class="mk-tag red">Read as a new energy vehicle</span></div><div class="mk-row between"><span class="mk-tag gray">Actual rule</span><span class="mk-tag gray">Managed as a combustion car</span></div></div>
```

### 容易混淆

- vs **Traction battery (the big battery)**：the traction battery sits on the high-voltage side and handles power — it is the source of energy; the 12V auxiliary battery sits on the low-voltage side and handles control and power-up — it is the car's "power button". A flat auxiliary battery will strand the car, but that does not mean the traction battery is broken; conversely, a fully charged traction battery cannot rescue a flat auxiliary battery — each governs its own world, and neither can stand in for the other.
- vs **48V mild hybrid**：48V is only a voltage tier; a mild hybrid is a dual-voltage architecture that "keeps 12V and adds 48V". It has no large-capacity traction battery and cannot drive on electricity alone, and under Chinese rules it is managed as a combustion vehicle. It is an extension of the low-voltage system, not part of the "three electrics".
- vs **High-voltage safety mechanisms**：interlock (HVIL) and insulation monitoring are electric-shock protection measures on the class B side, see [[hv-safety]]; the low-voltage side (voltage class A) relies on the one layer of "the voltage itself is below the limit". The two logics must not be mixed: the low-voltage side needs no interlock, and the high-voltage side must never rely on "the voltage is not that high" alone.

### 选择题

An EV has been parked in an underground garage for two weeks: it does not respond to unlocking, the screen stays dark and it will not power up, while the traction battery still shows 60% charge. What is the most likely cause?

- A. The traction battery is low, so the vehicle has entered a protection state and refuses to power up
- B. The 12V auxiliary battery is flat, so the low-voltage system cannot power up and the main relay cannot close, leaving the vehicle unable to wake
- C. The high-voltage interlock has tripped and the high-voltage system is permanently locked out

答案: B

解析: During long storage the DC-DC is off and the auxiliary battery only gives, never takes; the quiescent current drains it until it is flat. The controllers do not power up and the main relay coil has nothing to drive it, so the car "will not start" — this has nothing to do with the traction battery's charge, and a full big battery cannot save the small one; a jump-start or a new auxiliary battery puts it right. A high-voltage interlock is a protection that reacts to a bad connection in the high-voltage circuit; parking will not trigger it, and there is no such thing as a "permanent lockout".

### 告诉 AI

Please explain an EV's electrical architecture as two systems — "high voltage for power, low voltage for control": start with the class A / class B voltage split in GB 18384-2020 (class A below 60V DC, class B 60–1500V), then list the typical loads on each side, then describe the power-up sequence in which "low voltage wakes high voltage" — the auxiliary battery powers the controllers, the controllers close the main relay, and once high voltage is in, the DC-DC takes over the supply. When explaining 48V, note that it is a middle tier inside voltage class A and that a 48V mild hybrid is not part of the three electrics. Whenever citing which models and dates moved from lead-acid to lithium, a list of 48V loads, or a safety-voltage figure, give the source and the year; if no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[hv-safety]] —— next stop: back to the high-voltage side, and how its safety mechanisms make it trustworthy
- [[energy-flow]] —— look back: where the DC-DC branch sits in the vehicle's energy flow

### 来源

- Full text of GB 18384—2020 "Safety requirements for electric vehicles" (published 2020-05-12, effective 2021-01-01; voltage classes: class A 0–60V DC, class B 60–1500V DC)：https://gxj.sxjz.gov.cn/Upload/jxw/InfoPublicity/PublicInformation/File/2024/08/09/%E7%94%B5%E5%8A%A8%E8%BD%A6%E6%B1%BD%E8%BD%A6%E5%AE%89%E5%85%A8%E8%A6%81%E6%B1%82.pdf
- Tesla Model 3 owner's manual, "Replacing the low-voltage lead-acid battery" page (cars built at the Shanghai plant before about October 2021 and at Fremont before about December 2021 carry a lead-acid low-voltage battery, later ones a lithium-ion low-voltage battery)：https://www.tesla.com/ownersmanual/2017_2023_model3/en_us/GUID-2588F809-41E3-43F1-84E5-6745C7C18DBE.html
- EET-China, "Doing away with the vehicle's 12V low-voltage battery? Inside CATL's innovative high- and low-voltage integrated scheme" (2025-10-14; 12V comes from six lead-acid cells in series; the 12V battery carries the high-voltage pre-charge supply and peak-power compensation; the pre-charge relay coil needs 12V; CATL's scheme to drop the separate low-voltage battery)：https://www.eet-china.com/mp/a444507.html
- Kepuchina entry on "safety voltages" (GB 3805—83 sets China's rated safety voltages at 42V, 36V, 24V, 12V and 6V, chosen by workplace)：https://cloud.kepuchina.cn/h5/detail?id=6972639866124951552
- PCauto, "What exactly does a 48V mild-hybrid system mean" (2025-09-22; 12V handles the basic loads, 48V drives high-power equipment such as the A/C compressor and active suspension, the two coordinated through a DC/DC in a dual-voltage architecture; a 48V mild hybrid still counts as a combustion vehicle and cannot get an NEV plate)：https://m.pcauto.com.cn/note/851286429514342737.html
- "How to accurately test a battery" (Autohome; field criteria for the static voltage of a 12V lead-acid battery: measured after at least 4 hours at rest, about 12.6–12.8V when fully charged, below 12.4V a noticeable loss, below 12.0V severe depletion; retrieved 2026-11): https://www.autohome.com.cn/ask/26303592.html
