## 025. Skateboard Chassis

- id: `skateboard-chassis`
- 分类: `c6`

### 你可能会说

> How can one chassis carry a sedan, a pickup and a van? The body changes completely — how do the brakes and steering still connect?

### 是什么

A skateboard chassis integrates the battery, e-drive, suspension and the steering-and-braking actuators into one flat base, so that the body and the chassis become two separable wholes: the chassis itself can carry the four wheels and drive on its own, and the upper body is mounted — or swapped — whole, like changing a shell. The industry also calls it a skateboard platform or a split upper/lower chassis.

### 详解

- The test is "can upper and lower separate", not "is the battery flat under the floor". Most BEVs today lay the battery under the floor and push the wheels to the corners — they look like a skateboard, but body and chassis are still one welded, load-bearing structure. Only when the mechanical links between wheel, pedal and actuators are also removed, so the chassis becomes a complete unit that can drive by itself, does it deserve the name.
- Splitting top from bottom changes who develops what: the chassis side owns energy and motion, the body side owns space, styling and the cabin — the two halves are developed in parallel and iterate separately. Makers report shorter development cycles and lower R&D costs, but such figures mostly come from the solution suppliers themselves — label them as vendor claims when quoting.
- It depends on by-wire: in a conventional car the steering column and the hydraulic brake lines are mechanical paths that tie body to chassis. Steer-by-wire and brake-by-wire turn the commands into electric signals, and only then can the mechanical links be removed (see below).
- Adoption is staged: cases where the chassis is delivered as a product appear first on commercial vehicles, autonomous driving and custom bodies; on passenger cars it is still advancing in a limited set of brands and models.

### 先知道

- Vehicle Platform（见 [[car-platform]]）
- Powertrain Types（见 [[powertrain-forms]]）
- Unibody vs body-on-frame construction
- Steer-by-wire and brake-by-wire

### 别名

skateboard platform、split upper/lower chassis、intelligent integrated chassis

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic view: the upper body outline on top; the skateboard chassis below — a flat base plate with the battery pack flat inside, a by-wire actuator unit at the left end and one wheel at each end; a dashed line between them with a vertical double arrow marks that they can separate."><defs><marker id="mk-skateboard-chassis-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-skateboard-chassis-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-skateboard-chassis-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-skateboard-chassis-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-skateboard-chassis-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-skateboard-chassis-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="148" width="280" height="34" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="68" cy="182" r="13" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="68" cy="182" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="272" cy="182" r="13" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="272" cy="182" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><rect x="96" y="153" width="152" height="24" rx="5" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.3"/><text x="172" y="169.5" text-anchor="middle" fill="var(--text-2)">Battery</text><rect x="32" y="149" width="20" height="22" rx="4" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.3"/><line x1="44" y1="124" x2="44" y2="148" stroke="var(--text-3)" stroke-width="1"/><text x="16" y="118" fill="var(--text-2)">By-wire</text><line x1="300" y1="199" x2="300" y2="183" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="212" fill="var(--text-2)">Skateboard</text><path d="M80,112 L80,98 Q80,92 88,90 L108,86 L130,66 Q136,60 146,60 L242,60 Q252,60 258,66 L280,86 L300,90 Q308,92 308,98 L308,112 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="194" y="99" text-anchor="middle" fill="var(--text-2)">Upper body</text><line x1="80" y1="124" x2="308" y2="124" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="210" y1="120" x2="210" y2="146" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-skateboard-chassis-o)"/><line x1="210" y1="146" x2="210" y2="120" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-skateboard-chassis-o)"/><text x="222" y="140" fill="var(--orange)">Separable</text></g></svg>
```

### 一句话

What a skateboard chassis really changes is not "the battery lies under the floor" — it is that the chassis becomes, for the first time, a complete product that can drive on its own, be delivered on its own, and take a whole new body on top.

### 演示注解


Figure note: Orthographic view — the upper body and the skateboard chassis separate vertically; the battery and by-wire actuators sit inside the chassis.

Schematic: the upper shell and the lower skateboard are both simplified outlines; wheel positions, battery thickness and the separation gap are not to scale; the e-drive assembly, suspension and by-wire actuators inside the chassis are not drawn item by item.

The new figure folds the old title and the two footer lines into the note and labels: the upper body on top, the skateboard chassis below, and the dashed line with the vertical double arrow means they separate vertically; inside the chassis one battery pack and one by-wire actuator stand in for the rest. “The steering wheel and pedals only send signals” is carried by the by-wire actuator: once the mechanical links are gone, the upper body can be lifted on or swapped as a whole.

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

#### Its relation to the "vehicle platform": making the base a deliverable, complete unit

A platform fixes "relations" — how far wheelbase and track can stretch, where the battery sits on the floor, where the suspension mounting points land (see [[car-platform]]). The skateboard chassis pushes this to the extreme: not just several models sharing one base, but integrating battery, e-drive, suspension and by-wire actuators into one flat chassis that can drive and be delivered on its own, with the body as another independent "part" mounted on top. "One platform, many models" becomes "one chassis, many top bodies" — the same chassis can carry a sedan, an SUV, a pickup or a van, and body and chassis can be developed in parallel and iterate separately.

For a carmaker this changes the division of labor, not a single part: the chassis side owns energy and motion, the body side owns space, styling and cabin, and the interface between the halves (mechanical mounting points and electrical interfaces) becomes the design core. Be careful with the benefit figures — most come from the solution suppliers themselves: when CATL launched its Qilin ["Panrock"] CIIC chassis on December 24, 2024, its stated figure was that time to mass production could shrink from 36 months or more to 12–18 months (official release, 2024-12-24). Such numbers are neither third-party measurements nor an industry-standard algorithm — always cite source and time anchor.

#### Why it cannot exist without by-wire: mechanical links are the biggest obstacle to splitting

In a conventional car there is a solid steering column between wheel and wheels, hydraulic lines between the brake pedal and the brakes, and mechanical or hydraulic links between the accelerator and the powertrain. These paths bind body to chassis: as long as they exist, the body cannot be lifted off as a whole and the chassis cannot drive alone. So however cleverly the split is designed, it always hits the same question — can these mechanical links be removed. By-wire is stressed so much because it is not a bonus feature of this architecture; it is the precondition.

By-wire solves exactly this link: steering and braking turn commands into electric signals executed by sensors, controllers and actuator motors — the wheel and the pedals are no longer part of a mechanical path. Removing the mechanical links brings a safety-redundancy requirement: if power or communication fails, the by-wire system must degrade gracefully, so steer-by-wire normally carries redundant design to keep failure consequences bounded. The mandatory national standard GB 17675—2025, approved on December 2, 2025 and effective July 1, 2026, removed the mandatory requirement that "a mechanical link must be kept between the steering wheel and the steered wheels", and refined the failure provisions for steer-by-wire and the functional-safety requirements of the steering electronic control system (China Automotive Standardization Research Institute standard interpretation). This is both the regulatory precondition for putting steer-by-wire on production cars and the precondition that makes architectures like the skateboard chassis possible.

#### Who uses it: commercial and autonomous vehicles first, limited passenger-car adoption

The skateboard chassis is not a new idea. GM showed the AUTOnomy concept at the 2002 North American International Auto Show and proposed the architecture; its Hy-Wire prototype made it drivable on hydrogen fuel cells — the body could separate from the chassis and be swapped whole, with steer- and brake-by-wire already in place (EE Times China industry analysis, 2025-07-23; Economic Daily, 2023-04-03). The turning point to a production product came two decades later: Rivian put the electric pickup R1T and electric SUV R1S into production in 2021, regarded as the first mass-produced skateboard-chassis vehicles (EE Times China industry analysis, 2025-07-23; its teardown data from the third-party firm Boqi Data).

On the domestic side, Youxia [U-Power] launched the UP super chassis and super-cabin concept in January 2022, and in March 2023 announced what it called China's first mass-producible fully-by-wire skateboard chassis (Economic Daily, 2023-04-03); CATL released its CIIC integrated intelligent chassis ["Panrock"] on December 24, 2024, with Avatr announcing it would adopt it first (CATL official release, 2024-12-24). The order of adoption is telling: cases where the chassis is delivered as a product to others appear first on commercial and autonomous vehicles — in April 2026, Pony.ai and CATL jointly released an L4 autonomous light truck based on CATL's commercial-vehicle chassis platform (Xinhua, 2026-04-27). On passenger cars it is still advancing in a few brands and models; a unified figure for scale adoption has not been published.

### 使用场景

**什么时候用**

- When looking at a "chassis solution", first ask whether it delivers a complete chassis or only parts

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Skateboard chassis (assembly level)</span><span class="mk-tag blue">split · swappable body</span></div><div class="mk-row between"><span>By-wire chassis (layered)</span><span class="mk-tag gray">still part of the vehicle</span></div></div>
```

- When weighing "swap the body, keep the base", count development and validation separately for top body and chassis

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Chassis reused · small change</span><span class="mk-line" style="width:24%"></span></div><div class="mk-row"><span>Top body redone · big change</span><span class="mk-line" style="width:74%"></span></div></div>
```

**什么时候不用**

- Don't treat the skateboard chassis as the universal architecture for all BEVs: most passenger cars only "look like one"

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Battery flat under the floor</span><span class="mk-tag orange">common to most BEVs</span></div><div class="mk-row between"><span>Body separable from chassis as a whole</span><span class="mk-tag red">only a few solutions achieve it</span></div></div>
```

- Don't confuse it with battery swap: they are not the same thing

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Skateboard chassis</span><span class="mk-tag blue">a structural split</span></div><div class="mk-row between"><span>Battery swap</span><span class="mk-tag gray">a recharging method</span></div></div>
```

### 容易混淆

- vs **Vehicle platform**：one contains the other. A platform is the whole set of base relations that can spawn several models (see [[car-platform]]); the skateboard chassis is an extreme form within native BEV platforms — the chassis made into a self-driving complete skateboard, separable from the body as a whole. So a native BEV platform is not necessarily a skateboard chassis, but a skateboard chassis always comes from the native-BEV way of thinking.
- vs **Battery swap**：one says how the structure splits (top/bottom, swappable body), the other says how energy is replenished (swapping the pack). Skateboard solutions often reserve swap interfaces — because the chassis is independent and the battery is integrated in it, swap and shared chassis tend to appear together — but structure and recharging are two different things.
- vs **The name "skateboard"**：it comes from the look — battery flat, wheels pushed to the corners, the whole base resembling a skateboard on four wheels. It is not a suspension type, nor any single company's proprietary technology.

### 选择题

Why does the skateboard chassis place so much weight on being "fully by-wire"?

- A. By-wire systems cost less to purchase than mechanical ones
- B. Only without mechanical links between wheel, pedals and actuators can body and chassis truly separate as wholes
- C. By-wire directly raises the drive motor's output power

答案: B

解析: The obstacle to splitting is not how the battery is laid out but the mechanical paths from wheel and pedals into the chassis — while the steering column and hydraulic lines exist, the body cannot come off and the chassis cannot drive alone. By-wire turns the commands into electric signals, which makes the split possible; the failure-degradation and redundancy requirements that follow become the hard entry bar for steer-by-wire. Cost and motor power are not the key constraints of this architecture.

### 告诉 AI

When explaining the skateboard chassis, first say it is one form of the "vehicle platform" idea (the chassis made into a complete unit that can drive on its own and take a whole new body), then explain the cause-and-effect between the top/bottom split and full by-wire. For any figure on a solution's development cycle, cost or crash performance, state whether it is a vendor claim or a third-party measurement, with the release date; write "not disclosed" where nothing is found. Do not call an ordinary BEV that merely lays its battery under the floor a skateboard chassis.

### 接下来学什么

- [[vehicle-segments]] —— vehicle segments: what separates A-, B- and C-segment cars
- [[car-platform]] —— look back: where the skateboard chassis sits within the "vehicle platform"

### 来源

- GM's original skateboard concept (2002 NAIAS and Hy-Wire), Rivian's 2021 R1T/R1S production, and domestic commercialization attempts (Economic Daily, 2023-04-03)：http://www.ce.cn/cysc/newmain/yc/jsxw/202304/03/t20230403_38476841.shtml
- Skateboard chassis definition, upper/lower decoupling, by-wire relations and Rivian R1T as first production case (EE Times China, 2025-07-23; teardown data from third-party firm Boqi Data)：https://www.eet-china.com/mp/a423286.html
- CATL CIIC integrated intelligent chassis launch (official release, 2024-12-24; including upper/lower decoupling and the 12–18-month vendor claim)：https://www.catl.com/news/8210.html
- Interpretation of GB 17675—2025 "Steering system — basic requirements" (China Automotive Standardization Research Institute; published 2025-12-02, effective 2026-07-01; removed the mandatory mechanical link, refined steer-by-wire failure provisions)：https://www.catarc.ac.cn/mobile/detail/00919546117c4f4d91ee9db5d9cb62e1
- Pony.ai and CATL joint L4 autonomous light truck on CATL's commercial chassis platform (Xinhua, 2026-04-27)：http://www.news.cn/tech/20260427/c16df3610be546ba81972e46739cdecc/c.html
