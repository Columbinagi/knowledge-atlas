## 020. Regenerative Braking and Braking Coordination

- id: `regen-braking`
- 分类: `c10`

### 你可能会说

> "Lift off the accelerator and the car slows down by itself — does an EV never need the brake pedal?" "The publicity says recovery adds ten-odd percent of range — how is that number calculated?"

### 是什么

Regenerative braking makes the drive motor run backwards as a generator while decelerating, turning the wheels' kinetic energy into electricity and storing it back in the battery; braking coordination (blending) is the control layer deciding how much of one brake application comes from electrical recovery and how much from the friction brakes, and making the two hand over so seamlessly that the driver feels nothing.

### 详解

- Its essence is "the motor is reversible": under power the battery discharges and the motor pushes the car; under deceleration the wheels back-drive the motor through the driveline, the PMSM enters generating mode and turns kinetic energy into electricity, which is then stored as chemical energy in the battery — the braking force is not added from outside, it comes from "the burden of generating", and the larger the generating current, the larger the opposing torque and the harder the car decelerates.
- How much force recovery can provide first has to pass three gates: whether the battery will take it right now (charge acceptance worsens when full or cold, so recovery is limited — Tesla's owner's manual states plainly that "if the battery temperature is low or the battery is already full, regenerative braking may be limited"); how much the motor can generate (generating torque and power have ceilings); and whether the ride is comfortable (deceleration must not be abrupt, and a jolt makes passengers carsick).
- Braking coordination answers the allocation question: for everyday light deceleration electrical recovery can cover everything; when the demanded deceleration exceeds the recovery ceiling the friction brakes make up the difference; emergency braking is led by the friction brakes for safety. Bosch's current product-page wording: with a pedal-decoupled solution, up to about 0.3g of deceleration can still recover nearly all the braking energy, while a vacuum-booster-based solution in a hybrid manages about 0.15g.
- The hardware foundation that carries this coordination is "pedal decoupling" electronic braking: separating "how deep the driver pressed" from "how much hydraulic force comes out" is what lets the controller allocate the split between electricity and hydraulics freely without disturbing pedal feel; the mainstream integrated form today is One-box (boosting and stability control merged into one module).
- Why recovery can never replace the brakes: you cannot put energy into a full battery, a cold one takes it slowly, generating torque has a ceiling, and the safety floor requires the friction brakes to stand by independently — Tesla's manual says outright "do not rely on regenerative braking or the stopping mode to ensure safety".

### 先知道

- Energy Flow（见 [[energy-flow]]）
- Traction Battery（见 [[battery-system]]）

### 别名

regenerative braking、kinetic energy recovery、regeneration、braking energy recovery、regenerative braking system、coordinated regenerative braking、CRBS

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the top bar splits deceleration demand into a light segment the generating motor can recover in everyday slowing and a dark segment filled in by the friction brakes for hard stops, with the split marked at about 0.3g; below, the energy chain runs from the wheels through the generating motor back to the battery."><defs><marker id="mk-regen-braking-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-regen-braking-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-regen-braking-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-regen-braking-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-regen-braking-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-regen-braking-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="44" width="220" height="34" fill="var(--brand-light)"/><rect x="250" y="44" width="120" height="34" fill="var(--gray-5)"/><rect x="30" y="44" width="340" height="34" rx="4" fill="none" stroke="var(--border)" stroke-width="1.4"/><text x="140" y="65" text-anchor="middle" fill="var(--text)">Regen</text><text x="310" y="65" text-anchor="middle" fill="var(--text-2)">Friction</text><line x1="250" y1="38" x2="250" y2="84" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3"/><text x="250" y="30" font-size="12" text-anchor="middle" fill="var(--text-3)">≈0.3g</text><line x1="150" y1="80" x2="196" y2="142" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen-braking-b)"/><rect x="24" y="146" width="78" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="63" y="168.55" text-anchor="middle" fill="var(--text-2)">Wheels</text><line x1="104" y1="164" x2="146" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen-braking-b)"/><rect x="150" y="146" width="96" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="198" y="168.55" text-anchor="middle" fill="var(--text-2)">Motor (gen.)</text><line x1="248" y1="164" x2="280" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen-braking-b)"/><rect x="282" y="146" width="78" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="321" y="168.55" text-anchor="middle" fill="var(--text-2)">Battery</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: wheel energy passes three gates in turn — whether the battery takes the charge, how much the motor can generate, whether the ride stays comfortable — to become recovery output; tighten any gate and the friction brakes fill the gap."><defs><marker id="mk-regen2-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-regen2-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="140" y="8" width="120" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="27.55" text-anchor="middle" fill="var(--text-2)">Kinetic energy</text><line x1="200" y1="40" x2="200" y2="52" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="120" y="54" width="160" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="73.55" text-anchor="middle" fill="var(--brand)">Battery in?</text><line x1="200" y1="86" x2="200" y2="98" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="120" y="100" width="160" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="119.55" text-anchor="middle" fill="var(--brand)">Motor cap?</text><line x1="200" y1="132" x2="200" y2="144" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="120" y="146" width="160" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="165.55" text-anchor="middle" fill="var(--brand)">Comfort?</text><line x1="200" y1="178" x2="200" y2="190" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-regen2-b)"/><rect x="140" y="192" width="120" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.5"/><text x="200" y="211.55" text-anchor="middle" fill="var(--on-brand)">Regen out</text><line x1="280" y1="69" x2="293" y2="102" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#mk-regen2-t3)"/><line x1="280" y1="115" x2="293" y2="118" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#mk-regen2-t3)"/><line x1="280" y1="161" x2="293" y2="134" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="3 3" marker-end="url(#mk-regen2-t3)"/><rect x="294" y="90" width="102" height="56" rx="8" fill="var(--gray-5)" stroke="var(--border)" stroke-width="1.5"/><text x="345" y="122.55" text-anchor="middle" fill="var(--text-2)">Brakes fill in</text></g></svg>
```

### 一句话

Electrical recovery is "the deceleration that saves power", the friction brakes are "the deceleration that saves lives": everyday slowing goes to the generating motor, and the moment demand exceeds the ceiling the hydraulics step in — handing over seamlessly is what braking coordination is.

### 演示注解


Figure note: Flow view — everyday slowing is recovered by the motor, hard stops by the friction brakes.

Schematic: the bar splits deceleration demand into two segments, the light one being the everyday slowing electrical recovery can cover; the split takes Bosch's official figure of about 0.3g, and the real ceiling differs by model and solution. The chain below is the energy path — the wheels turn the motor as a generator, which charges the battery. Recovery output must also pass three gates (battery temperature, SOC window, motor speed and torque ceiling); tightening any one shifts the dividing line left as a whole, with the gap filled instantly by the friction brakes; the actual allocation strategy is set by each maker's calibration, and the drawing only shows the shape of it.

Figure note: Flow view — the three gates recovery output must pass.

Schematic: the three gates are in series; tightening any one limits recovery, and the dashed lines into "brakes fill in" mean the gap is taken by the friction brakes. The conditions at each gate are in the main text "The physics of recovery".

### 主线位置

当前: 1

标题: Where this term sits in the "Three-Electric Overview" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Energy & Voltage —— where the electricity comes from and at what level
2. Control & Roles —— who manages what, and who gives the orders
3. Hybrids & EREVs —— after the engine joins in
4. Dual Motors & AWD —— configurations with more than one motor
5. Temperature Window —— the thermal constraints on the three electrics
6. LV & HV Electrical —— why the 12V battery is still there
7. High-Voltage Safety —— interlock and insulation

### 正文分点

#### The physics of recovery: the wheels back-drive the motor to generate

The [[energy-flow|Energy Flow]] card covered the forward path, "electricity flows from the battery to the wheels"; this card is about the reverse path: under deceleration the wheels back-drive the motor rotor through the driveline, the PMSM enters generating mode, current is induced in the windings and flows back through the power electronics into the high-voltage battery — kinetic energy becomes electrical energy, then chemical energy; the braking force comes from "the burden of generating", the larger the generating current, the larger the opposing torque and the harder the car decelerates. Bosch puts it plainly: the motor switches to generator mode and, like a bicycle dynamo, turns part of the kinetic energy into electricity stored in the high-voltage battery, while the generating resistance slows the car (Bosch official product page, retrieved 2026-10).

But how much force recovery can provide first has to pass three gates (see the gate diagram at the top): whether the battery will take the charge right now — charge acceptance varies with state, and Tesla's owner's manual puts it bluntly: "if the battery temperature is low or the battery is already full, regenerative braking may be limited"; when limited, the car automatically applies conventional braking when you lift off the accelerator, filling in the deceleration (tesla.cn owner's manual, retrieved 2026-10). How much the motor can generate — generating torque and power have ceilings, and generating ability is also limited at very low speed. Whether the ride is comfortable — the change in deceleration must be smooth, and an abrupt jolt makes passengers uncomfortable. Tighten any one gate and recovery is limited, with the gap filled instantly by the friction brakes. The temperature and state-of-charge details of "why it will not go in, why it goes in slowly" belong to [[temp-window|Temperature Window]] and [[battery-system|Traction Battery]]; this card only touches on them. How recovery (generating) operation is assessed follows GB/T 18488-2024, Electric vehicle drive motor systems — its technical conditions and test methods, as set out in the standard text.

#### Braking coordination: how electricity and hydraulics split one brake application

What the driver wants is one total deceleration, pieced together from two parts: the share handled by electrical recovery plus the share handled by the friction brakes. The coordination controller (the industry usually calls it CRBS, coordinated regenerative braking system) allocates by demand: for everyday light deceleration recovery covers everything; when demand exceeds the recovery ceiling the hydraulics fill in the difference; emergency braking is led by the friction brakes for safety. How high is that ceiling? Bosch's current product page gives the wording: with a pedal-decoupled solution (iBooster combined with ESP hev, or an integrated power brake that merges boosting and stability control) up to about 0.3g of deceleration can still recover nearly all the energy — 0.3g is roughly one unhurried, gentle brake application on a city road; whereas a vacuum-booster-based solution in a hybrid can only reach about 0.15g (Bosch official product page, retrieved 2026-10). In other words, electrical recovery is enough for the vast majority of everyday deceleration, and full friction-brake intervention is squeezed into hard deceleration, very low speed and standstill.

The freedom to allocate comes from "pedal decoupling": separating "how deep the driver pressed" from "how much hydraulic force actually comes out" is what lets the controller distribute freely between electricity and hydraulics without disturbing the driver's foot. The hardware carrying this logic is, in today's mainstream form, the One-box — merging brake boosting and ESP stability control into one module (chassis-by-wire industry report wording, 2026-03). And even if coordination fails, the friction brakes are still there: Tesla's manual states clearly that even if regenerative braking is unavailable, pressing the brake pedal still stops the car normally. So remember this division of labour: recovery is "the deceleration that saves power", the brakes are "the deceleration that saves lives". On terminology there is no need to agonise: "energy recovery", "kinetic energy recovery" and "regenerative braking" all describe the same process, and GB/T 19596-2017, Terminology of electric vehicles, is the national terminology basis; this card follows it and common industry usage (the specific term entries are as set out in the standard text).

#### One-pedal driving and how to read the publicity numbers

Recovery has two trigger paths: coasting recovery triggered by releasing the accelerator pedal, and braking recovery triggered by pressing the brake pedal — in regulatory wording these are type A and type B electric regenerative braking respectively (MIIT draft for comment on "Technical requirements and test methods for passenger car braking systems", public consultation May 2024). What is commonly called "one-pedal mode" is simply coasting recovery turned up very strong: lifting off decelerates hard enough to replace the brake pedal part of the time, so the driver mostly works one pedal. The place it is most easily misread has to be stated precisely: one-pedal mode does not mean there is only one pedal — the brake pedal is always on the car, and hard deceleration and emergency braking are still backed by it. The national-standard draft above is exactly why a requirement was added that "braking produced by releasing the accelerator pedal must not decelerate the vehicle to a standstill", and why type A regeneration is positioned as "auxiliary braking", steering drivers to keep the habit of pressing the brake (The Paper, 2024-05-31).

Publicity numbers have to be checked for their basis before you decide how much to believe them. "Braking energy recovery rate" means the share of recovered energy in the total braking energy — Bosch's "nearly full recovery up to about 0.3g" is that kind of wording; "how much range recovery contributed" is a different denominator, and the figure can differ several-fold between operating conditions — city or highway, CLTC (China Light-Duty Vehicle Test Cycle, the laboratory test cycle used for official range and consumption ratings) or your own measurement. As of this card's writing (2026-10), this atlas has not found any mainstream carmaker or authoritative body publishing a "recovery's share of range" figure on a unified basis — such numbers are treated as "not disclosed"; the next time you see "recovery adds X% range", ask three questions first: what is the denominator, which operating condition, and who is the source.

### 使用场景

**什么时候用**

- When you see "recovery adds X% range" publicity, check the basis before deciding how much to believe it

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"Recovery adds X% range"</span><span class="mk-tag blue">ask the denominator</span></div><div class="mk-row between"><span>Recovery rate ≠ range contribution</span><span class="mk-tag orange">ask the condition too</span></div></div>
```

- While driving, use "pedal feel" to tell the two sources of deceleration apart and judge whether recovery is working

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Drag felt when lifting off</span><span class="mk-tag blue">electrical recovery working</span></div><div class="mk-row between"><span>Firm feel of pressing the brake deep</span><span class="mk-tag gray">friction brakes take over</span></div></div>
```

**什么时候不用**

- Don't read one-pedal mode as "no brake pedal", and never rely on recovery for emergency deceleration

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>One pedal = the brakes are gone</span><span class="mk-tag red">misreading</span></div><div class="mk-row between"><span class="mk-tag gray">Fact</span><span class="mk-tag gray">the brake pedal is always there</span></div></div>
```

- Don't assume the recovery force is the same as usual when the battery is full or the weather is cold

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Full · cold, recovery just as strong</span><span class="mk-tag red">wishful thinking</span></div><div class="mk-row between"><span class="mk-tag gray">Fact</span><span class="mk-tag gray">recovery limited, conventional braking fills in</span></div></div>
```

### 容易混淆

- vs **One-pedal mode**：one-pedal mode is a driving mode with coasting recovery turned up very strong, not the deletion of the brake pedal — there are still two pedals down there, and hard deceleration and emergency braking are still backed by the brake pedal; regenerative braking is the underlying technology, and one-pedal is only one calibrated form of it.
- vs **Engine braking / retarder**：an ICE car uses engine pumping resistance or a retarder to grind kinetic energy straight into heat and dump it; regenerative braking turns kinetic energy into electricity stored back in the battery — the feel of decelerating is similar, where the energy goes is completely different, and the latter "earns" the harder you brake.
- vs **One-box / Two-box**：these are not two braking principles but two integration forms of electronic brake hardware — a One-box merges boosting and stability control into one module, a Two-box splits them into a booster and a stability-control module; both can do coordinated recovery, and the difference lies in integration level, cost and redundancy design, not in "whether there is recovery".

### 选择题

The same car, with a full battery, feels slightly "softer" than usual when the accelerator pedal is released. Which explanation below is correct?

- A. The recovery system is broken, the car has lost its ability to decelerate and must stop immediately for repair
- B. When the battery is full its charge acceptance is limited, so electrical recovery is restricted; the system uses conventional braking to fill the gap automatically, so the deceleration felt when lifting off can stay consistent
- C. It shows the car has no One-box, so electrical recovery and the friction brakes cannot be coordinated

答案: B

解析: Recovery being limited when the battery is full or cold is the working of "will the battery take it", the first of the three constraints; Tesla's owner's manual states clearly that when it is limited the car automatically applies conventional braking, keeping the deceleration felt when lifting off the accelerator consistent. Limited recovery does not mean the brakes have failed — the friction brakes always stand by independently; whether there is a One-box only affects the hardware integration form of coordination and has no direct bearing on this phenomenon.

### 告诉 AI

When explaining regenerative braking and braking coordination, cover it in three layers: the physics of recovery (generator mode, kinetic energy into electricity and then into chemical energy), the three constraints (battery charge acceptance, motor generating ceiling, occupant comfort), and the split between electricity and hydraulics (blending / CRBS and its deceleration-ceiling wording). When citing figures such as the deceleration ceiling, recovery efficiency or range contribution, state the source, the year and the denominator basis (is it a "recovery rate" or a "range contribution"), and where no authoritative source can be found write "not disclosed" rather than filling the gap with industry averages. When explaining one-pedal mode you must make clear that the brake pedal still exists and is the safety floor, and the phrases "no brakes" or "brakes removed" are forbidden.

### 接下来学什么

- [[three-electric-division]] —— next stop: range, power and charging speed — which system is responsible for each
- [[battery-system]] —— look back: how the battery's charge acceptance limits recovery

### 来源

- Bosch official "Modular and integrated braking systems" product page (the integrated power brake IPB merges brake boosting and ESP functions into a single unit with no vacuum dependence; up to about 0.3g of deceleration can recover nearly all braking energy; the vacuum-booster solution in hybrids manages about 0.15g; retrieved 2026-10)：https://www.bosch-mobility.com/en/solutions/driving-safety/modular-and-integrated-braking-systems
- Bosch official "Regenerative braking systems" page (the principle of switching the motor into generating mode; generating braking is already sufficient in most situations, and the friction brakes fill in when torque is insufficient, with full friction braking reserved for hard deceleration, very low speed and standstill; the recovery system helps extend the range of electric and hybrid models; retrieved 2026-10)：https://www.bosch-mobility.com/en/solutions/driving-safety/regenerative-braking-systems/
- Tesla owner's manual (tesla.cn, Model Y "Braking and Stopping · Regenerative Braking" section: releasing the accelerator pedal recovers, and pressing the brake pedal may also recover; "if the battery temperature is low or the battery is already full, regenerative braking may be limited", and when limited the car automatically applies conventional braking; "do not rely on regenerative braking or the stopping mode to ensure safety"; retrieved 2026-10)：https://www.tesla.cn/ownersmanual/modely/zh_cn/GUID-3DFFB071-C0F6-474D-8A45-17BE1A006365.html
- The Paper (2024-05-31, report on the MIIT draft for comment on five mandatory national standards including "Technical requirements and test methods for passenger car braking systems": accelerator-pedal recovery is commonly called one-pedal mode and corresponds to type A electric regenerative braking; a requirement was added that "braking produced by releasing the accelerator pedal must not decelerate the vehicle to a standstill"; type A is positioned as auxiliary braking; one-pedal mode does not mean there is only an accelerator pedal)：https://m.thepaper.cn/newsDetail_forward_27575387
- EE Times China, "2026 chassis-by-wire special report" (2026-03-24: EHB One-box is currently the mainstream solution; fully by-wire EMB is on the way to mass production)：https://www.eet-china.com/mp/a482811.html
- GB/T 18488-2024《电动汽车用驱动电机系统》 (Electric vehicle drive motor systems): basis for the technical conditions and test methods of drive motor systems (which recovery/generating items are assessed is as set out in the standard text).
- GB/T 19596-2017《电动汽车术语》 (Terminology of electric vehicles): basis for the braking and energy-recovery terminology used in this card (the specific term entries are as set out in the standard text).
