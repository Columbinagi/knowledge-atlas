## 020. Vehicle Platform

- id: `car-platform`
- 分类: `c6`

### 你可能会说

> People keep saying "these two cars are on the same platform" — what exactly do cars on one platform share? And how can one platform spawn several different models?

### 是什么

A vehicle platform is an engineering base that fixes the chassis, the three-electric layout and the electronics/electrical underlayer, to be shared by several models: one shared base underneath, while bodies, interiors and equipment differ above — that is how one platform spawns sedans, SUVs and MPVs.

### 详解

- What it fixes is not any single part but the "relations": how far the wheelbase and track can stretch, which stretch of floor the battery pack occupies, where the suspension mounting points land, and what topology the electronics/electrical underlayer follows. Once these are set, every later model works on its size and styling inside these constraints.
- The purpose of a platform is reuse and scale: one base spread over many models means larger purchase volumes, fewer bespoke parts, and new models inheriting already-validated pieces. As for how much the commonality ratio improves or the development cycle shortens — every maker counts differently, and this entry gives no unified number.
- By "whether the base was designed for pure electric from the start" there are two kinds: a native BEV platform lays the battery pack flat on the floor between the axles; a car converted from an ICE structure (the industry's "oil-to-electric") can only squeeze the battery into the spaces once occupied by the engine bay, fuel tank and driveline tunnel.
- A platform's dimensional freedom has legal bounds: wheelbase and track may vary by model, but overall dimensions and axle loads remain subject to GB 1589-2016 "Limits of overall dimensions, axle loads and masses for motor vehicles, trailers and combination vehicles" — the standard sets limits by vehicle category, with exact figures per the standard text. "Variable wheelbase" is therefore a range traded off inside a compliance ceiling, not arbitrary stretching.

### 先知道

- Vehicle Composition（见 [[vehicle-systems]]）
- Powertrain Types（见 [[powertrain-forms]]）
- Three-Electric Overview（见 [[three-electric]]）

### 别名

platform、model platform、platforming

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic view: a shared platform base plate at the bottom with the battery pack laid flat between the axles and a double arrow marking the variable wheelbase; above the plate stand three body outlines — sedan, SUV and MPV — showing that one base can carry several bodies."><defs><marker id="mk-car-platform-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-car-platform-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-car-platform-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-car-platform-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-car-platform-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-car-platform-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="148" width="368" height="26" rx="7" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="60" cy="184" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="60" cy="184" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="340" cy="184" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="340" cy="184" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><rect x="96" y="151" width="208" height="20" rx="5" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><text x="200" y="165.5" text-anchor="middle" fill="var(--text-2)">Battery</text><path d="M26,148 L26,135 Q26,131 32,130 L51.92,127 L60.56,102 Q62.720000000000006,100 67.03999999999999,100 L92.96,100 Q97.28,100 99.44000000000001,102 L108.08,127 L128,130 Q134,131 134,135 L134,148 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="80" y="129" text-anchor="middle" fill="var(--text-2)">Sedan</text><path d="M145,148 L145,135 Q145,131 151,130 L171.4,127 L180.2,90 Q182.4,88 186.8,88 L213.2,88 Q217.60000000000002,88 219.8,90 L228.6,127 L249,130 Q255,131 255,135 L255,148 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="200" y="123" text-anchor="middle" fill="var(--text-2)">SUV</text><path d="M270,148 L270,135 Q270,131 276,130 L296.4,127 L305.2,78 Q307.4,76 311.8,76 L338.2,76 Q342.6,76 344.8,78 L353.6,127 L374,130 Q380,131 380,135 L380,148 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="325" y="117" text-anchor="middle" fill="var(--text-2)">MPV</text><line x1="60" y1="197" x2="60" y2="203" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="340" y1="197" x2="340" y2="203" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="60" y1="204" x2="340" y2="204" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-car-platform-b)"/><line x1="340" y1="204" x2="60" y2="204" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-car-platform-b)"/><text x="200" y="218" text-anchor="middle" fill="var(--text-2)">Wheelbase</text></g></svg>
```

### 一句话

What a platform really shares is the invisible relations — "how the battery sits, how far the wheelbase stretches, where the suspension mounts"; the visible body shells can be swapped several times over one platform.

### 演示注解


Figure note: Orthographic view — one base plate carries three bodies, with the battery flat between the axles and a variable wheelbase.

Schematic: the three body outlines and the platform base are simplified; the battery pack, wheelbase and suspension are not to scale; the electronics/electrical underlayer of the platform is not drawn.

The new figure folds the old top title (one platform, many bodies) and its wheelbase ticks into the note, cutting labels to five; the battery sits between the axles and the double arrow means the wheelbase can be adjusted within a range. The three things a platform really fixes — where the battery sits on the plate, where the suspension mounts, how the E/E underlayer is wired — are not drawn; the plate and the battery pack only stand in for them.

### 主线位置

当前: 3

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

#### A platform fixes "relations", not parts

What a platform actually pins down on a car is not a specific part but the positional and interface relations between parts: how far wheelbase and track can stretch, which stretch of floor the battery pack occupies, where the suspension mounting points land, what topology the E/E underlayer follows. Once these are fixed, every model on the platform works inside the constraints — what can change is the outer layer, what cannot is the skeleton inside. So to judge whether two cars share a platform, looks are useless: two cars of different sizes, segments or even body types can share one base.

This also explains why a platform is not "the same car with different trims". Trims are options on one car and affect only that car; a platform is a base shared across several models, where any change touches the development, validation and purchasing of all of them. Looked at the other way, once a platform is set, its quality is no longer carried by one car — how many models a platform can spawn and how many segments it covers is itself the test of how well the base was designed.

#### Why makers build platforms: turning development into "reuse"

The first result of a shared base is reuse: a new model need not design the chassis and three-electric layout from zero — validated interfaces, mounting points and test processes carry over. The second is scale: the same parts are purchased in volume across models, pushing unit cost and supply risk down. When Volkswagen launched the MEB platform globally on September 19, 2018, its stated figure was about 10 million electric vehicles built on the platform by 2025 (Volkswagen official newsroom, 2018-09-19) — platform value only reads at that scale.

But figures like "how much the commonality ratio improves" or "how much the cycle shortens" are counted differently by each maker: some count part varieties, some purchase value, some only visible parts. So this entry gives no unified number. Only the direction can be stated qualitatively — reuse up, bespoke parts down, volume up; to cite a specific ratio you must first ask what it counts and at what baseline, otherwise numbers from different makers cannot be compared.

#### From "oil-to-electric" to native BEV: where the battery goes, the body follows

The [[battery-system|battery pack]] is the bulkiest and heaviest part of a BEV, and where it sits basically decides the car's proportions. A native BEV platform lays the battery flat on the floor between the axles — so the wheelbase can stretch and the floor can go flat, giving the "short overhangs, long wheelbase" shape. The Volkswagen MEB places the battery in the chassis between the axles with flexible wheelbase and track, so one platform fits bodies from compact cars to SUVs and MPVs (Volkswagen brand official material, 2022-12-21).

A car converted from an ICE structure (the industry's "oil-to-electric") has no such freedom: the engine bay, fuel tank and driveline tunnel are already claimed, so the battery is wedged in wherever it fits — often raising the floor or eating into cabin height, with the pack's casing hard to keep flat (Gasgoo, 2021-09-30). Precisely because the battery is laid out first at the base level, native BEV platforms mostly grow into "one platform, many bodies": when Geely's SEA architecture launched on September 23, 2020, its stated figures were a wheelbase variable from 1,800 mm to 3,300 mm covering A- to E-segment, carrying sedans, SUVs, MPVs and even sports cars (Geely Holding official release, 2020-09-23); BYD's e-Platform 3.0 arrived in September 2021, officially stressing the integration of the Blade battery with the body and an eight-in-one powertrain covering different segments (BYD official material, 2023-01-02).

### 使用场景

**什么时候用**

- When reading "how many models one platform spawns", read the platform as a purchasing and R&D unit, not as a model name

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>One shared base</span><span class="mk-tag blue">shared parts & process</span></div><div class="mk-row between"><span>Sedan / SUV / MPV</span><span class="mk-tag gray">tops designed separately</span></div></div>
```

- To tell whether a BEV is native, first check whether its battery pack lies flat between the axles

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Battery flat under floor</span><span class="mk-line" style="width:72%"></span></div><div class="mk-row"><span>Uses driveline channel</span><span class="mk-line" style="width:34%"></span></div></div>
```

**什么时候不用**

- Don't read a platform name as a class badge: the same platform can produce both a compact car and a mid-large car

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Same platform</span><span class="mk-tag gray">compact car</span></div><div class="mk-row between"><span>Same platform</span><span class="mk-tag gray">mid-large car</span></div></div>
```

- Don't merge "platform" with "vehicle segment": one asks whether the base can be shared, the other asks which size class the car lands in

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Platform</span><span class="mk-tag orange">shared base</span></div><div class="mk-row between"><span>Segment</span><span class="mk-tag red">size class</span></div></div>
```

### 容易混淆

- vs **E/E Architecture**：a platform is the vehicle-level base — chassis, three-electric layout and the E/E underlayer together; the E/E architecture is only one layer of it. This atlas lists it as its own topic (see [[eea-system]]), so "XX platform" and "XX E/E architecture" sometimes refer to the same base cut at different layers.
- vs **Vehicle segments**：a segment asks "how big is this car, which class" (A, B, C — see [[vehicle-segments]]); a platform asks "can this car's base be shared with others". One platform spanning several segments is normal, and equally two same-segment cars can come from two platforms.
- vs **Oil-to-electric**：the two are not parallel "kinds of platform" — the difference is whether the base was rearranged for pure electric. In a converted car the battery can only be wedged into the old engine-bay, fuel-tank and driveline spaces, so the real gap shows in body proportions and space efficiency, not in the powertrain type itself.

### 选择题

What does "one platform spawns several models" most directly tell you about what a platform does?

- A. Cars on the same platform always share the same size and segment
- B. One shared base can serve many bodies, amplifying purchasing and R&D scale
- C. The platform's name decides the model's final price

答案: B

解析: The value of a platform is the shared base: chassis, three-electric layout and E/E underlayer are shared, while bodies and equipment are designed separately — so one platform can produce both a compact sedan and an SUV or MPV. Segment and price are decided by positioning, size and equipment, not directly by the platform name; and conversely, the same platform does not mean the same size or segment.

### 告诉 AI

When explaining a vehicle platform, first state when it launched and its official definition, then which layers are shared (chassis, three-electric layout, E/E underlayer), and which models ride on top and how they differ. For wheelbase ranges, battery capacities, commonality ratios and the like, note the source and time anchor; write "not disclosed" where nothing is found instead of an industry average, and never apply one platform's figures directly to its other models.

### 接下来学什么

- [[vehicle-segments]] —— vehicle segments: what separates A-, B- and C-segment cars
- [[eea-system]] —— related: the E/E architecture inside the platform's lower layer

### 来源

- Volkswagen brand MEB modular e-drive platform global launch (official release, 2018-09-19)：https://newsroom.vw.com.cn/Home/PressReleaseDetail?id=102
- Volkswagen brand MEB technical material and MEB+ plan (official material, 2022-12-21)：https://www.vw.com.cn/Home/StoryDetail?id=25
- BYD e-Platform 3.0 official explanation (official release, 2023-01-02)：https://www.byd.com/eu/blog/Why-is-BYDs-e-Platform-3-0-so-special
- Geely Holding SEA architecture launch (official release reprint, 2020-09-23)：https://www.automotiveworld.com/news-releases/geely-holding-launches-open-source-electric-vehicle-architecture/
- Native BEV platforms vs "oil-to-electric" analysis (Gasgoo, 2021-09-30)：http://auto.ce.cn/auto/gundong/202109/30/t20210930_36961742.shtml
