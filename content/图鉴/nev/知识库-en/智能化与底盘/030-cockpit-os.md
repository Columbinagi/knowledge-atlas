## 030. Vehicle OS & Ecosystem

- id: `cockpit-os`
- 分类: `c30`

### 你可能会说

> "Every carmaker claims a 'fully in-house operating system', so why are the apps still the same handful from a phone? And the instrument and the center screen sit right next to each other on one panel — why do they have to run two separate systems?"

### 是什么

The vehicle OS is the software foundation that sits above the cockpit hardware. Its first question comes from safety: the instrument has to show speed and warnings, it is a functional-safety part and must run on a real-time, certifiable system (the QNX family); center-screen entertainment needs an ecosystem and apps, so it runs on Android or a maker's own system (Huawei's HarmonyOS Cockpit, Xiaomi's HyperOS) — the two share one chip and are isolated by Hypervisor (the virtual machine monitor) virtualisation, which is what "several systems on one chip" means. The route argument is about the ecosystem: deeply customised Android is less work but leaves you dependent, a full in-house stack is controllable but you have to build the app ecosystem yourself, and in between sit "phone projection" solutions such as CarPlay and HiCar.

### 详解

- Several systems on one chip is not a money-saving trick but a consequence of safety isolation: the instrument carries safety information such as speed and warnings, and functional safety requires it to boot independently, render independently and not pass failures on — so it runs on a small, hard, certifiable real-time system (QNX being the most common choice); the center screen has to run navigation, video and an app store, and its richness of ecosystem comes from the Android family. A hypervisor cuts one cockpit SoC into two virtual machines that cannot see each other, each running its own system — if the instrument dies the center screen keeps playing music, and if the center screen crashes the instrument still shows speed.
- The three routes differ in who owns the ecosystem. The first is deeply customised Android — built on AOSP (the Android Open Source Project, the freely available Android base code), it has the most apps and the fastest development, and most traditional carmakers and many new forces sit here; the pain point is how much "in-house" there really is and how controllable it stays over the long run. The second is a full in-house stack — Huawei's HarmonyOS Cockpit (cockpit subsystem capabilities developed incrementally on HarmonyOS, with the whole framework published in the official developer documentation) and Xiaomi's HyperOS (which extends the phone and tablet desktop and app system straight into the car, official pages showing a visual and multitasking framework unified with the phone) are the representatives; the benefit is a consistent experience, a phone ecosystem that comes aboard smoothly and long-term independence, and the cost is that the app ecosystem has to be raised yourself. The third is phone projection — CarPlay, Huawei HiCar, ICCOA CarLink and the like put the phone screen onto the car, buying an ecosystem at almost zero cost, but the depth is limited by the interfaces the phone makers open up, and vehicle control and the instrument are largely out of reach.
- "In-house" is a spectrum, not a switch: from "an Android reskin" (changing the launcher and the UI, that is the user interface) to "framework-level customisation" (changing system services and the app framework) to "an in-house kernel and base" (your own kernel, or a deep rebuild), the cost differs by orders of magnitude. Facing the marketing it is worth asking one question: which layer is in-house — most "full-stack in-house" claims are in fact deep framework-level customisation, and the bottom layer still stands on AOSP or Linux; there is nothing wrong with that, but it is the yardstick for judging ecosystem autonomy.
- The real difficulty of the app ecosystem is that porting is not copying: a phone app assumes portrait orientation, multi-touch and an always-on network, while the vehicle OS is landscape, has a limited interaction area while driving and has to read vehicle signals such as speed and gear. For the same app, the car version has to build a landscape layout, voice takeover, offline usability and account linking — which is why apps on a vehicle OS are often a good deal fewer than on a phone, and why app stores have a separate "car edition" at all.
- Driving safety draws hard lines for interface design: video apps are restricted or shut off while driving, key information (navigation prompts, warnings) takes priority over entertainment content in pop-ups, and complex operations are routed to voice or left for when the car is parked — these constraints land as regulation or industry standards in different markets and, inside the industry, as carmaker specifications and app review rules (the details differ from one player to the next; there is no single global mandatory list yet, so the rules of each market and each maker govern). In one sentence: a phone may sacrifice everything for immersion, a vehicle OS may not.
- Boundaries: the cockpit SoC and the split of the two compute sets belong to [[smart-cockpit]] (760), while this entry covers the software layer above the hardware; how ASIL levels are defined and derived belongs to [[functional-safety]] (660); OTA signature and cybersecurity belong to [[automotive-cybersecurity]] (665); and the algorithm route on the driver-assistance side is another line, belonging to [[adas-algorithm]] (755).

### 先知道

- Smart Cockpit（见 [[smart-cockpit]]）
- Functional Safety (ISO 26262)（见 [[functional-safety]]）

### 别名

vehicle OS、in-vehicle OS、cockpit OS、vehicle OS ecosystem

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Layer view (top to bottom): the app layer (nav, music, car controls) on top, then the framework and middleware layer, the kernel and virtualization layer (Hypervisor), and the cockpit SoC hardware layer at the bottom; a bracket on the right marks the middle two layers as where the vehicle OS sits."><defs><marker id="mk-cockpit-os-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-cockpit-os-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-cockpit-os-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-cockpit-os-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-cockpit-os-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-cockpit-os-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="24" width="250" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="145" y="45.55" text-anchor="middle" fill="var(--text-2)">App layer (nav, music, AC)</text><rect x="20" y="64" width="250" height="34" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="145" y="85.55" text-anchor="middle" fill="var(--brand)">Framework / middleware</text><rect x="20" y="104" width="250" height="34" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="145" y="125.55" text-anchor="middle" fill="var(--brand)">Kernel / VM (Hypervisor)</text><rect x="20" y="144" width="250" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="145" y="165.55" text-anchor="middle" fill="var(--text-2)">Cockpit SoC (hardware)</text><line x1="280" y1="64" x2="280" y2="138" stroke="var(--brand)" stroke-width="1.6"/><line x1="274" y1="64" x2="280" y2="64" stroke="var(--brand)" stroke-width="1.6"/><line x1="274" y1="138" x2="280" y2="138" stroke="var(--brand)" stroke-width="1.6"/><text x="290" y="105" font-weight="600" fill="var(--brand)">OS: these two</text></g></svg>
```

### 一句话

The heart of the vehicle OS is a question of safety isolation: the instrument runs on a certifiable real-time system and the center screen on Android or a maker's own system, with a hypervisor letting them share one chip without dragging each other down; the route argument is really about who owns the app ecosystem — customised Android, a full in-house stack (HarmonyOS Cockpit, HyperOS) and phone projection each carry their own price.

### 演示注解


Figure note: Layer view — the OS is the middle two layers: kernel/virtualization and framework/middleware.

The schematic draws the layered skeleton of the mainstream several-systems-on-one-chip architecture; a specific model may implement it differently — some use two physical chips, one for the instrument and one for the centre screen (a more thorough isolation), and some split further virtual machines on the centre-screen side; QNX stands for a class of real-time systems rather than being the only choice. The three ecosystem routes the figure no longer draws are: deeply customised Android, a full in-house stack (HarmonyOS Cockpit, HyperOS), and phone projection (CarPlay / HiCar / CarLink) — the difference lies in who owns the app ecosystem; “in-house” is a spectrum from a reskinned UI through framework customisation to a self-built kernel base, with ecosystem autonomy rising at each step. The hard driving-safety constraints also move here: video restricted while driving, warnings ahead of entertainment, complex operations routed to voice or the parked state. The details follow each market’s regulation and each maker’s specification, and the figure lists only the common items.

### 主线位置

当前: 3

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

#### Several systems on one chip: why the instrument must have a system of its own

What the instrument displays is speed, gear and warnings — safety information, and a mistake there misleads the driver directly. Functional safety asks something different of it: a certifiable real-time system, deterministic boot and render times, and a degraded display when something fails. A general-purpose system such as Android is built for experience, with unpredictable scheduling and a large component stack, so certifying and trimming it costs a great deal; a real-time system such as QNX is built for determinism but has no app ecosystem. The mainstream answer is therefore to have both: a hypervisor carves two isolated virtual machines out of one cockpit SoC, the instrument running a QNX-class system and the center screen running Android or a maker's own system — and the acceptance test for that isolation is "failures do not spread": the center screen crashes and restarts while the instrument keeps showing speed, and if the instrument misbehaves the navigation keeps running. This layer of isolation is the most important safety design in the cockpit software architecture, and it is where the name "several systems on one chip" comes from.

#### Three routes: whose hands the ecosystem sits in

Customised Android, a full in-house stack and phone projection differ not in how advanced the technology is but in whose hands the ecosystem sits. Deeply customised Android stands on AOSP and a mature developer ecosystem: the fullest apps and the fastest iteration, and the mainstream choice of carmakers worldwide; the price is dependence on Google's stack and sameness — anyone can build a usable vehicle OS, and a different one is hard. A full in-house stack: Huawei's HarmonyOS Cockpit extends the phone side's distributed capabilities into the car (the official developer documentation publishes the whole system from the framework to the application programming interface (API)), and Xiaomi's HyperOS unifies the desktop and app system of phone, tablet and car (official pages show a flexible multitasking framework and cross-device connectivity); the price is raising the app ecosystem yourself and carrying the long-term maintenance. Phone projection (CarPlay, HiCar, ICCOA CarLink) puts the whole phone ecosystem onto the car at almost no cost, with the experience upgrading along with the phone; the price is limited depth — vehicle control, the instrument and multi-screen linking are largely out of reach, and the carmaker is reduced to a display in the experience. The three routes also get mixed: plenty of vehicle OSes have both an in-house desktop and CarPlay and HiCar compatibility.

#### "In-house" is a spectrum: the question is which layer

A carmaker's advertised "full-stack in-house operating system" is worth taking apart. The spectrum runs from shallow to deep: reskinning (changing the launcher, the theme and the UI, with the bottom layer untouched) → framework customisation (changing system services, the app framework and the vehicle-signal interfaces, with the app compatibility layer still there) → an in-house kernel and base (your own microkernel, or a deep rebuild of Linux, as HarmonyOS Cockpit extends from the HarmonyOS base). The deeper the layer, the stronger the ecosystem autonomy and long-term control, and the greater the cost and the time. Judging a cockpit's autonomy comes down to three things: where the apps come from (Android APK package compatibility or an ecosystem of its own), who decides system upgrades (following the Android version or evolving independently), and whether cross-device capability is its own system. For a learner, this spectrum is far more useful than the binary question of "in-house or not".

#### Driving safety's hard constraints: a vehicle OS is not a phone

The biggest divide between a vehicle OS and a phone is the safety boundary. The constraints they share include: video content is restricted or shut off while driving (some markets make this explicit in regulation, others enforce it through maker specifications — the details differ from one player to the next and there is no single global mandatory list); safety information (speed, warnings, key navigation prompts) outranks all entertainment content; pop-ups and advertisements must not cover driving information; complex operations while driving are routed to voice or left for when parked; and when driver monitoring detects distraction the load is actively reduced. These constraints shape the interaction design philosophy of a vehicle OS: not "the more information the better" but "the less you have to look while driving, the better". Porting an app is not copying it for the same reason: landscape layout, voice takeover, offline degradation, and accounts and vehicle state linked up — miss one and it is not a passable "car edition", which explains why the car edition of an app often looks plainer: the plainness is designed-in safety.

#### Failure phenomena and field criteria: how to confirm that isolation really holds

"Failures do not spread" is one sentence in the architecture, and in engineering terms it has to be measurable. What ISO 26262-2018 "Road vehicles — Functional safety" asks of safety-related software is, in essence, that it detect failures in itself and in its dependencies and enter a defined safe state or degradation (the standard sets graded requirements for software-level safety mechanisms; the specific clauses are subject to the standard text). In the cockpit that boils down to three testable phenomena and criteria:

- **Common-cause failure (the most typical one)**: at the very moment the center-screen app hangs or restarts, the instrument goes black while its warning lamps and speed readout flicker together. This means the two virtual machines share something they should not — the GPU render path, the display controller, the audio clock or a power domain — and the isolation exists only in the configuration. Criterion: restart the center screen three times in a row and watch a 60 s window for zero black screens and zero interruptions of the speed refresh on the instrument; a single occurrence counts as a common-cause failure.
- **Boot timing out of spec**: the instrument needs more than 2000 ms from KL15 (ignition power-on) to a readable first frame, or it shows the picture first and fills in the warning icons afterwards (rendering in two beats with a visible gap). Criterion: the complete first frame with the warning self-check finished ≤ 2000 ms; an overrun means the real-time system's boot chain is being slowed by the center-screen side, which is resource pre-emption across the isolation boundary.
- **Scheduling jitter leaking out**: while the center screen runs navigation rendering and video decoding at the same time, the instrument needle shows visible dropped frames. Criterion: at a 60 Hz refresh, single-frame render jitter ≤ 10 ms; above that, CPU and GPU resources were not reserved for the instrument virtual machine (core pinning and time slices).

Handling and prevention follow a fixed order: first audit the passthrough list across virtual machines and make shared resources such as display, GPU and audio exclusive or time-sliced; then pin CPU cores and reserve GPU time slices for the instrument VM; and route critical warnings through an independent render path that does not share one compositor with the app layer. The thresholds above are common engineering practice in the industry; the exact values vary with the model and the chip platform and are ultimately governed by the project's safety goals (the safety case).

### 使用场景

**什么时候用**

- When a carmaker advertises an "in-house operating system", use it to take the claim apart: ask whether the in-house layer is a reskin, the framework or the kernel, and whether the app ecosystem is Android-compatible or its own

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>advertised: "full-stack in-house"</span><span class="mk-tag blue">ask which layer</span></div><div class="mk-row between"><span class="mk-tag gray">reskin → framework → kernel</span><span class="mk-tag gray">autonomy rises step by step</span></div></div>
```

- When comparing two cars' cockpit experience, use it to separate the sources of the ecosystem: how much is native and how much is projection, and how each behaves when the network drops or while driving

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>is the vehicle OS any good</span><span class="mk-tag blue">first ask where the ecosystem comes from</span></div><div class="mk-row between"><span class="mk-tag gray">native: deep but must be fed</span><span class="mk-tag gray">projection: ready-made but shallow</span></div></div>
```

**什么时候不用**

- Do not blame a laggy vehicle OS on "not enough chip": with several systems on one chip, center-screen lag is mostly an app and scheduling problem, while the instrument's safety display runs on a different system

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">a laggy center screen = a laggy instrument</span><span>isolated, neither spreads</span></div><div class="mk-row between"><span class="mk-tag gray">instrument: a real-time system</span><span class="mk-tag gray">center screen: an ecosystem system</span></div></div>
```

- Do not hold a vehicle OS to a phone's standard of "all the apps, updated fast": the interaction constraints of driving safety are deliberate, not backwardness

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">the vehicle OS is less open than a phone</span><span>the safety limits are by design</span></div><div class="mk-row between"><span class="mk-tag gray">video limited while driving</span><span class="mk-tag gray">warnings always come first</span></div></div>
```

### 容易混淆

- vs **Vehicle OS and phone OS**：both are "operating systems" but the requirements differ — a vehicle OS needs an extremely short boot time, wide-temperature operation and functional-safety certification, while a phone needs an ecosystem and smoothness. Moving a phone OS into a car is not that nobody does it; it is that the instrument side still has to have a separate real-time system.
- vs **In-house work and reskinning**："in-house" covers the whole spectrum from changing the UI to writing your own kernel; judging autonomy means asking which layer is in-house and where the app ecosystem comes from, not reading the marketing words.
- vs **Several systems on one chip and dual chips**：several systems on one chip isolates two systems on a single chip through a hypervisor, while dual chips (see [[smart-cockpit]]) separate them physically and more thoroughly. Both forms exist, and the acceptance test for isolation is the same: failures do not spread.
- vs **Phone projection and a native vehicle OS**：projection such as CarPlay and HiCar puts the phone onto the car screen, with the ecosystem following the phone; a native vehicle OS runs apps inside the car system and can read vehicle state and control the car. Projection is a supplement, not a replacement.

### 选择题

A model is advertised as having a "fully in-house vehicle OS". On this entry's framework, which question best helps you judge how much substance is behind it?

- A. Whether the interface looks good and the animations run smoothly
- B. Which layer is in-house (UI, framework or kernel), where the apps come from (Android APK compatibility or an ecosystem of its own), and whether system upgrades and cross-device connectivity sit inside its own system
- C. Whether the vehicle OS can install every phone app

答案: B

解析: "In-house" is a spectrum, not a switch: from a reskin to framework customisation to an in-house kernel, ecosystem autonomy and cost differ by orders of magnitude. B's three questions map to the depth of in-house work, the ownership of the ecosystem and long-term controllability — exactly the yardstick for judging how much substance there is. A reflects only polish at the experience layer and says nothing about autonomy; C takes "many apps" for the mark of a good vehicle OS and ignores the interaction constraints of driving safety and the difference in where the ecosystem comes from.

### 告诉 AI

Please explain "vehicle OS & ecosystem" as two things — safety isolation and ecosystem ownership. Isolation: the instrument is a functional-safety part and runs a certifiable real-time system such as QNX (independent boot, failures do not spread); the center screen runs Android or a maker's own system and carries the ecosystem; hypervisor virtualisation is what makes several systems on one chip possible, and the mainstream alternative is physical isolation on two chips. Ecosystem: three routes — deeply customised Android (the fullest ecosystem, dependent on AOSP), a full in-house stack (Huawei's HarmonyOS Cockpit developing cockpit capabilities incrementally on HarmonyOS, Xiaomi's HyperOS extending the phone ecosystem into the car, per official documentation and official sites), and phone projection (CarPlay, HiCar, ICCOA CarLink: an ecosystem ready-made but limited in depth); "in-house" is a spectrum (reskin → framework customisation → in-house kernel), and substance is judged by which layer is in-house, where the apps come from and who decides the upgrade path. Driving-safety hard constraints: video limited while driving, warnings first, complex operations routed to voice or to when parked (the details follow each market's regulation and each maker's specification; there is no single global mandatory list yet). Porting an app is not copying it: landscape layout, voice takeover, offline degradation, accounts and vehicle state linked up. Write no investment advice and rank no companies. Boundaries: cockpit hardware and the compute split belong to 760 smart-cockpit, ASIL methodology to 660 functional-safety, OTA and cybersecurity to 665 automotive-cybersecurity, and driver-assistance algorithms to 755 adas-algorithm.

### 接下来学什么

- [[steer-by-wire]] —— the natural next step: from "how you interact in the car" to "how the car executes" — steer-by-wire
- [[smart-cockpit]] —— looking back: which compute set the OS and the ecosystem run on
- [[functional-safety]] —— deeper: where the methodology comes from that forces the instrument onto a system of its own

### 来源

- Huawei Developer Alliance, "Smart Cockpit" official documentation (the official line on the HarmonyOS cockpit framework, APIs and scenario solutions)：https://developer.huawei.com/consumer/cn/overview/ICS-v5
- Xiaomi EV official site, "Xiaomi HyperOS Smart Cockpit" (the official line on the multitasking framework and the visual unification with phone and tablet after HyperOS came aboard)：https://www.xiaomiev.com/smartcabin
- Securities Times, "HarmonyOS vehicle OS to launch within the year" (the report's line on Huawei developing 12 cockpit subsystems incrementally on HarmonyOS)：https://www.stcn.com/article/detail/389788.html
- Wikipedia, "QNX" (further reading: automotive-grade real-time operating systems and the safety-certification background)：https://en.wikipedia.org/wiki/QNX
