## 010. Vehicle Composition

- id: `vehicle-systems`
- 分类: `c5`

### 你可能会说

> What is a car actually made of? Are the "three electrics" the whole story of a vehicle?

### 是什么

Vehicle composition is the mental framework that breaks a car into big blocks by "who is responsible for what": the body carries and protects, the chassis drives and handles, the three electrics store energy and deliver power, and the cockpit & electronics handle interaction and information. It is not a parts list — it answers only two things: which blocks exist, and where to look when something goes wrong.

### 详解

- It answers "which blocks make up the car and what each one does", not "which parts are on it". Parts inside the same block can sit in completely different places — in the three electrics the battery lies under the floor, the e-drive sits on the axles and the electronics live in the front bay, yet they all do one job: turning electricity into motion.
- The boundary is drawn by responsibility, not by location. The easiest way to place a part is to ask "what symptom appears when it fails": a frozen head unit is cockpit & electronics, floating over bumps is the chassis, range dropping fast is the three electrics, a deformed cabin after a crash is the body.
- The four blocks are not peers — they are layered: the body is the shell and skeleton that carries the other three; the three electrics serve the power chain only — they decide neither how stable the car drives nor how good the screen looks. Mixing up "three electrics" with "the whole vehicle" is the easiest way to get misled when shopping for a car or reading spec sheets.
- This split differs from the textbook one. The textbook's four parts are "engine, chassis, body, electrical equipment", because the engine used to be the power source; after electrification the power source is the three electrics, so this entry redraws the blocks accordingly.

### 先知道

- Three-Electric Overview（见 [[three-electric]]）
- Vehicle & Platform（见 [[vehicle-platform]]）
- The basic meanings of body, chassis and assembly

### 别名

vehicle makeup、the four main blocks、car construction

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic: right side outline of a BEV with four leader callouts pointing to the body shell and panels, the cockpit and electronics, the three electrics (battery under the floor) and the chassis (wheel assemblies); the four blocks are split by responsibility, not by part location."><defs><marker id="mk-vehicle-systems-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-systems-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-systems-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-systems-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-systems-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-systems-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M36,148 L36,118 Q36,110 48,108 L74,104 L106,72 Q112,64 124,64 L230,64 Q242,64 248,74 L280,104 L330,108 Q344,110 344,120 L344,148 Z" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><line x1="100" y1="148" x2="280" y2="148" stroke="var(--gray-4)" stroke-width="1.4"/><rect x="70" y="124" width="238" height="16" rx="4" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><rect x="148" y="82" width="98" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.3"/><circle cx="100" cy="148" r="22" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="100" cy="148" r="9" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="280" cy="148" r="22" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="280" cy="148" r="9" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><line x1="58" y1="46" x2="68" y2="100" stroke="var(--text-3)" stroke-width="1"/><text x="58" y="40" text-anchor="middle" fill="var(--text-2)">Body</text><line x1="210" y1="50" x2="210" y2="81" stroke="var(--text-3)" stroke-width="1"/><text x="210" y="44" text-anchor="middle" fill="var(--text-2)">Cockpit &amp; electronics</text><line x1="62" y1="208" x2="88" y2="167" stroke="var(--text-3)" stroke-width="1"/><text x="62" y="214" text-anchor="middle" fill="var(--text-2)">Chassis</text><line x1="300" y1="206" x2="300" y2="142" stroke="var(--text-3)" stroke-width="1"/><text x="300" y="214" text-anchor="middle" fill="var(--text-2)">Three electrics</text></g></svg>
```

### 一句话

Four blocks, four jobs: the body holds it together, the chassis makes it drive, the three electrics make it move, the cockpit & electronics connect it — to give any new term a home, file it into one of the four first.

### 演示注解


Figure note: Orthographic view — a car split by responsibility into body, chassis, three electrics and cockpit & electronics.

Schematic: the body is drawn as an outline, covering only the "frame and panels" meaning; panel and weld details of the body-in-white are not shown. The three electrics are drawn as one block under the floor, though battery, e-drive and electronics actually sit in three different locations. The legend on the right represents scopes of responsibility, not parts counts.

The four blocks are a way of reading the car, not a mandatory standard; the positions marked here show roughly where each block sits, not where every part is mounted — a harness or a coolant loop can cross several blocks.

### 主线位置

当前: 1

标题: Where this term sits in the "Vehicle & Platform" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Vehicle Composition —— what big systems a car breaks into
2. Powertrain Types —— how BEV, PHEV and EREV differ
3. Platform & Chassis —— one base, many models
4. Segments & Attributes —— size classes, drag and mass
5. Development Process —— from kickoff to mass production
6. Body & Manufacturing —— body structure to giga casting
7. Vehicle Safety —— safety framework to crash testing

### 正文分点

#### The cut is "who is responsible for what", not "where the part sits"

The textbook split is four parts: engine, chassis, body, electrical equipment. That was the ICE-era cut — the engine was the power source, the chassis handled driving, the body carried loads and the electrical equipment handled auxiliaries. Electrification replaced the first block entirely, so this atlas redraws the four as: body, chassis, three electrics, cockpit & electronics. The three electrics take over from the engine and gearbox as the power source; cockpit & electronics replace "electrical equipment" as the main battleground of human-machine interaction and information processing.

The boundary between the four is a responsibility boundary, not a location boundary. The easiest way to place a part is to ask what symptom its failure produces: a laggy head unit or a black screen is cockpit & electronics; floating over bumps or soft brakes is the chassis; fast range loss or low charging power is the three electrics; a deformed cabin or body rattles after a crash is the body. Location misleads — one harness can cross three blocks, one cooling loop can serve both the three electrics and the cockpit. So this framework is for locating problems, not for registering parts.

The four-way split is not a mandated classification, but each block has standards that define how its contents are accepted. Body terms and body-structure zoning follow GB/T 4780-2020 Motor vehicle body terminology; vehicle-level and electrification terms follow GB/T 19596-2017 Electric vehicle terminology; whether the body has failed after a crash is judged from the occupant-protection acceptance results of GB 11551-2014 The protection of the occupants in the event of a frontal collision for passenger car; and whether the pack inside the three electrics is safe follows GB 38031-2025 Electric vehicles traction battery safety requirements. Be clear about how far a standard reaches: standards say how the contents of each block are accepted, not how many blocks a car must be divided into. The four blocks here are a reading map, not a compliance checklist. For example, judging body failure after a crash means looking at the integrity of the passenger-compartment structure and the acceptance results of the restraint system; GB 11551-2014 sets graded requirements for occupant protection in a frontal collision, and the specific limits and test conditions are subject to the standard text itself. A battery pack is judged failed by test results such as thermal propagation and external fire, again subject to the standard text itself.

#### What electrification really replaced is the power chain

On a pure electric car the engine, the gearbox and the fuel tank all disappear, and the power chain shortens to: battery → electronics → e-drive → reducer → wheels. Part counts drop sharply. Renault's own tech column gives the comparison: an internal combustion engine alone has 200–300 moving parts, and a whole ICE powertrain with exhaust and gearbox can reach tens of thousands of parts, while a pure-electric drive motor has only 20–30 moving parts (Renault official tech blog, 2026-09-07). Fewer parts means fewer friction-and-wear failure points — the physics behind "EVs need less maintenance".

The second structural change is where the battery sits: flat under the floor, between the axles. That lowers the center of gravity, makes front-rear weight balance easier, and frees up the engine bay and rear-row space. The industry calls this layout — "battery + e-drive + suspension below, a body stamped on top" — a skateboard chassis. One direct consequence: the three electrics and the chassis are physically stacked, yet responsibility-wise still two blocks — exactly why the previous point insists on drawing boundaries by responsibility.

#### Why cockpit & electronics deserve their own block

In the ICE textbook that block was "electrical equipment": battery, starting, lighting, instruments — a supporting role. After electrification its nature changed: it became the only interface between car and user, and one of the biggest cost items. At a public talk in April 2026, Yu Zhuoping of Tongji University traced the trend: electronics' share of vehicle value rose from about 10% in the 1960s–70s to about 40% (talk figures, not statistics, trend reference only). The direction is clear — this no longer fits in the old "electrical equipment" basket.

Software's share is rising too, though today it shows up more as forecasts than statistics — a July 2026 article by the China EV100 cites institutions' high forecasts for software's share of vehicle value (forecast figures, not statistics; see source). What it already supports is the point of this split: screens, controllers, harnesses and software — the "connecting" parts — deserve their own fourth block.

### 使用场景

**什么时候用**

- When you meet an unfamiliar term, use this as the first-level locator: which block, then find the entry inside it

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Infotainment freezes</span><span class="mk-tag blue">Cockpit & electronics</span></div><div class="mk-row between"><span>Floats over bumps</span><span class="mk-tag orange">Chassis</span></div><div class="mk-row between"><span>Range drops fast</span><span class="mk-tag gray">Three electrics</span></div></div>
```

- When reading spec sheets or teardown diagrams, file every part first — know which layer it belongs to

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Which block is it in</span><span class="mk-line" style="width:46%"></span></div><div class="mk-row"><span>Which card covers it</span><span class="mk-line" style="width:34%"></span></div></div>
```

**什么时候不用**

- Don't use it to nitpick part ownership: on a skateboard chassis the three electrics and the chassis are physically stacked — split by "who is responsible", not by where it sits

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Battery: chassis or 3E?</span><span class="mk-tag red">both, by position</span></div><div class="mk-row between"><span class="mk-tag gray">Better question</span><span class="mk-tag gray">what breaks when it fails</span></div></div>
```

- Don't treat it as a mandatory standard: the textbook "four parts" was the ICE-era split, and after electrification every maker draws it differently

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Force the ICE four blocks</span><span>engine box sits empty</span></div><div class="mk-row between"><span class="mk-tag gray">Redraw for EVs</span><span class="mk-tag gray">3E + cockpit electronics</span></div></div>
```

### 容易混淆

- vs **Three electrics**：the three electrics are one of the four blocks, serving the power chain only; a vehicle also includes body, chassis and cockpit electronics. Asking "does this belong to the three electrics" equals asking "is it the power chain's job".
- vs **Chassis**：the chassis is the set that receives power and makes the car move as the driver intends (suspension, steering, braking, axles) — one of the four; the vehicle is all four together. A skateboard chassis stacks the three electrics and the chassis physically, but they remain two different responsibilities.
- vs **Vehicle platform**：a platform is about "how one base spawns several models" — vertical reuse; vehicle composition is about "which blocks are in one car" — horizontal cutting. Both live in this topic but answer different questions.

### 选择题

Which statement about "vehicle composition" is correct?

- A. On a BEV the engine, gearbox and fuel tank still exist, just converted to electric drive
- B. The three electrics are one of the four blocks, covering the power chain; body, chassis and cockpit electronics are not part of them
- C. The "four blocks" split is mandated by national standards, so all carmakers must use the same one

答案: B

解析: A pure electric car has no engine, gearbox or fuel tank (plug-in hybrids and EREVs are another matter — see the next entry). The "four blocks" is a textbook and industry convention, not a mandatory standard, and boundaries vary by maker — this entry redraws them as body, chassis, three electrics and cockpit & electronics, following the actual responsibilities after electrification.

### 告诉 AI

Explain what a new-energy vehicle is made of using the four blocks "body / chassis / three electrics / cockpit & electronics", one sentence per block on what it is responsible for, then point to the entries that go deeper into the three electrics. Whenever you cite electronics' or software's share of vehicle value or cost, state whether it is a statistic or a forecast, with source and year; if no authoritative source exists, write "not disclosed" instead of an industry average.

### 接下来学什么

- [[powertrain-forms]] —— next stop: how BEV, PHEV and EREV differ — it decides whether the car still has an engine at all
- [[edrive-system]] —— to go deep on one block first: the most concrete assembly inside the three electrics

### 来源

- The "four parts" split of overall vehicle construction (engine, chassis, body, electrical equipment) — an Introduction to Automobiles textbook chapter (teaching source)：https://www.wsbookshow.com/uploads/bookfile/201612/9787517047513_1.pdf
- Popular explanation of the "four main blocks" and their duties (Beijing Auto Museum "Know Cars 101", 2025-12-04)：https://peking.bjd.com.cn/content/s6931278fe4b0377c883a2392.html
- BEV parts-count comparison, skateboard layout and three-electric composition (Renault official tech blog, 2026-09-07)：https://www.renault.es/blog/tecno-tendencias/partes-coche-electrico.html
- Electronics & software share of vehicle value (China EV100, "China's Road for the NEV Industry" by Miao Wei, 2026-07-13; shares are Morgan Stanley estimates and VW forecasts, not statistics)：https://www.chinaev100.com/focus/detail/2866
- Review of electronics' share of vehicle value (Securities Daily "2026 Securities Market Annual Meeting · Auto Capital Conference", talk by Yu Zhuoping of Tongji University, 2026-04-27; talk figures, not statistics)：https://finance.sina.com.cn/wm/2026-04-27/doc-inhvxath9063845.shtml
- GB/T 4780-2020 Motor vehicle body terminology (《汽车车身术语》): the reference basis for body-structure and body-zoning terms
- GB 11551-2014 The protection of the occupants in the event of a frontal collision for passenger car (《汽车正面碰撞的乘员保护》): the acceptance basis for frontal-crash occupant protection
