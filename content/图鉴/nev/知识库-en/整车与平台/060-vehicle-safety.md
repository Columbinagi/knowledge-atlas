## 060. Vehicle Safety

- id: `vehicle-safety`
- 分类: `c9`

### 你可能会说

> Everyone says this car is safe — does that mean it can avoid the crash, or that it holds up when the crash happens? And why do cars that score top marks in crash tests still end up in horrific crashes in the news?

### 是什么

Vehicle safety is a car's whole system for "fewer accidents, less injury when one happens". Active safety acts before the accident: from mechanical chassis capabilities such as braking, ABS and ESC, through to the electronic extensions of ADAS — AEB automatic emergency braking, lane keeping and the rest. Passive safety covers during and after the accident: the body's energy-absorbing structure and the occupant cell, restraint systems such as seat belts and airbags, and on an EV also high-voltage cutoff after a crash and battery protection. Two gates stand in the way: GB mandatory standards are the floor — fail them and the car cannot go on sale; ratings such as C-NCAP and C-IASI score above that floor, measuring the ceiling.

### 详解

1. The layers are split by timing. Active safety acts before the accident happens; passive safety covers the moment of the accident and afterwards. To place any feature, ask one question — does it act before the collision or after it? AEB brakes before the impact, so it is active safety; an airbag inflates during the crash, so it is passive safety.
2. The term "active safety" carries two meanings, old and new. Traditionally it meant mechanical and chassis capabilities such as braking, ABS and ESC; what we now call ADAS — AEB, lane keeping and the like — is its electronic extension: perception and decision-making have moved to sensors and software, while the parts executing the action are still those chassis mechanisms, braking and steering. Both meanings coexist; when you read older material, read it with the older one.
3. Beyond the two-layer framework, an EV adds two dimensions: high-voltage electrical safety (disconnecting the high-voltage circuit after a crash, insulation monitoring) and battery thermal-runaway protection. They are not a third layer but a widening of passive safety on an EV — the protected object extends from "the occupants' bodies" to "the occupants' bodies plus electrical hazards".
4. The boundary: functional safety (ISO 26262) governs an E/E system itself failing without causing unreasonable harm, while vehicle crash safety is about structural protection in a crash. Two sets of standards, two sets of vocabulary — do not ask about them as one thing.

### 先知道

- Vehicle Composition（见 [[vehicle-systems]]）
- Three-Electric Overview（见 [[three-electric]]）

### 别名

vehicle safety、car safety、automotive safety、active and passive vehicle safety

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the active-safety block on the left acts before the crash (AEB, ESC, lane keeping), the passive-safety block on the right covers the crash and after it (body crumple zones, airbags, high-voltage cutoff), and a vertical dashed line between the two marks the moment of impact; the two layers are split by when the accident happens."><defs><marker id="mk-vehicle-safety-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-safety-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-safety-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-safety-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-safety-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-safety-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="66" width="182" height="88" rx="10" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><rect x="204" y="66" width="182" height="88" rx="10" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.6"/><text x="105" y="44" text-anchor="middle" font-weight="700" fill="var(--brand)">Active safety</text><line x1="105" y1="50" x2="105" y2="66" stroke="var(--brand)" stroke-width="1"/><text x="295" y="44" text-anchor="middle" font-weight="700" fill="var(--orange)">Passive safety</text><line x1="295" y1="50" x2="295" y2="66" stroke="var(--orange)" stroke-width="1"/><text x="200" y="44" font-size="12" text-anchor="middle" fill="var(--text-3)">Impact</text><line x1="200" y1="52" x2="200" y2="204" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="105" y="97" font-size="12" text-anchor="middle" fill="var(--brand)">acts before the crash</text><text x="105" y="123" font-size="12" text-anchor="middle" fill="var(--text-2)">AEB, ESC, lane keeping</text><text x="295" y="97" font-size="12" text-anchor="middle" fill="var(--orange)">acts during &amp; after</text><text x="295" y="123" font-size="12" text-anchor="middle" fill="var(--text-2)">body, airbags, HV cutoff</text></g></svg>
```

### 一句话

Active safety pushes the probability of an accident down, passive safety pushes the ceiling of injury down; regulations decide whether a car may go on sale, ratings decide where it ranks among its peers — one word, "safety", stands on these four things.

### 演示注解


Figure note: Flow view — the moment of impact splits vehicle safety into active and passive layers.

Schematic: cutting safety into two blocks with a single vertical "moment of impact" line is a teaching simplification — the reach of an active system such as AEB can extend to the instant of the collision, and after the airbag fires the restraint system is still working, so the boundary between the two layers is not always clean. Braking, AEB, body and airbag are only representative items, not a complete list.

The two gates are not drawn: GB mandatory standards decide whether a car may go on sale, ratings (C-NCAP, C-IASI) score above that floor — clear the floor first, then measure the ceiling. Features listed are representative only; the full list is in the card body.

### 主线位置

当前: 7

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

#### Two layers by "when the accident happens", each answering one question

The first cut through vehicle safety is the time axis: active safety acts before the accident happens, passive safety covers the moment of the accident and afterwards. Active safety answers "how do we keep the accident from happening, or from happening as often" — traditionally the mechanical and chassis capabilities such as the braking system with ABS anti-lock braking and ESC electronic stability control; what we now call AEB automatic emergency braking, lane keeping and other ADAS functions are the electronic extension once perception and decision-making were handed to sensors and software, while the chassis mechanisms that execute the action have not themselves changed. Passive safety answers "when the accident cannot be dodged, how do we hold the injury ceiling down" — front and rear crumple zones dissipate the crash energy and the occupant cell stays intact, while restraint systems such as seat belts and airbags hold people in protected positions. The two layers relay to each other: active safety brings the crash energy down as far as it can, and passive safety then catches the harm the remaining energy would do to people.

This timing cut has a practical payoff too: for any safety feature, ask first when it acts and you can hang it on the framework — pre-crash warning and automatic braking go on the left (before the accident), body structure and restraint systems on the right (during and after), while cutting the high voltage after a crash or unlocking the doors are extension items of passive safety on an EV and in the regulations.

#### Two gates: regulations are the floor, ratings the ceiling

Every car on sale must first clear the regulatory floor. Mandatory national standards set the minimum safety requirements: occupant protection in a frontal collision is GB 11551-2014 "Occupant protection in passenger cars in frontal collision" (published 2014-09-03, effective 2015-01-01, current); rear collision is GB 20072-2024 "Safety requirements for passenger cars in rear collision" (published 2024-12-31, effective 2026-07-01, replacing GB 20072-2006 — the old version was titled "Safety requirements for fuel systems of passenger cars in rear collision", and the 2024 version dropped "fuel systems" from the name). A car that does not meet the mandatory standards cannot be sold, so "on sale" already means the floor has been cleared.

Ratings then add a further tier above that floor. C-NCAP's first version was released by CATARC on 2006-03-02, making China the sixth country/region in the world to establish an NCAP system; the protocol has been revised several times since, the latest being the 2024 version of the management rules (including MPDB frontal impact, side pole impact, pedestrian protection, AEB and other appendix conditions). C-IASI (China Insurance Automotive Safety Index) is run by the China Insurance Research Institute for Automotive Technology (CIRI), rating five dimensions: crashworthiness and repair economy, in-vehicle occupants, out-of-vehicle pedestrians, vehicle assistance safety, and the new energy vehicle-specific index; its "Test and Evaluation Protocol (2026 version)" was published 2026-08-13 and takes effect 2027-03-01. What the rating bodies test are conditions beyond the regulations or stricter than them; the results serve cross-model comparison and buying decisions, not as a legal threshold — how the ratings crash and how to read the stars is left to the next card.

#### The extra dimensions on an EV: high voltage and thermal runaway

The same two-layer framework, and an EV has two more questions to answer. The first is high-voltage electrical safety: at the instant of a crash the high-voltage circuit must disconnect automatically, working with insulation monitoring to prevent a second electric shock; when GB 38031-2025 was revised it refined the insulation-resistance requirements and added an insulation-resistance requirement covering battery systems with AC circuits. The second is battery thermal-runaway protection: GB 38031-2025 "Safety requirements for traction batteries for electric vehicles" was published in April 2025 and takes effect 2026-07-01, tightening the technical requirement of the thermal propagation test from "provide a thermal-event warning signal 5 minutes before fire or explosion" to "no fire, no explosion (a warning is still required), and no smoke harmful to occupants", while adding a bottom-impact test and a safety test after fast-charging cycles (an external short-circuit test after 300 fast-charge cycles, requiring no fire and no explosion) (gov.cn relay of Xinhua, 2025-04-15). The direction of the change fits in one sentence: from "leave time to escape before it catches fire" to "no fire at all is allowed".

### 使用场景

**什么时候用**

- When reading a review or a piece of marketing copy, first work out which layer is being described: features on a specification sheet are mostly active safety, while crash scores and star ratings belong to passive safety

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>AEB &amp; lane keeping</span><span class="mk-tag blue">active safety</span></div><div class="mk-row between"><span>Body, airbags, stars</span><span class="mk-tag orange">passive safety</span></div></div>
```

- Before comparing how safe two cars are, align the layer and the basis first: comparing active features, comparing crash scores and comparing the battery-specific safety index are three different things, and a mixed comparison means nothing

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span style="font-size:12px">Compare on which layer</span><span class="mk-line" style="width:52%"></span></div><div class="mk-row"><span style="font-size:12px">Compare on which basis</span><span class="mk-line" style="width:38%"></span></div></div>
```

**什么时候不用**

- Don't read "never tested" as "unsafe": C-NCAP picks models by year and buys them anonymously for testing, so not appearing on a list does not mean falling short, and the regulatory floor applies to every car on sale

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Untested = unsafe</span><span class="mk-tag red">does not hold</span></div><div class="mk-row between"><span class="mk-tag gray">Floor: regulations</span><span class="mk-tag gray">Ranking: ratings</span></div></div>
```

- Don't infer crash safety from a functional-safety level: ISO 26262 covers E/E system failure, not how the body deforms in a crash

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>High functional-safety level</span><span class="mk-tag gray">that is E/E failure</span></div><div class="mk-row between"><span>Not a good crash score</span><span class="mk-tag red">two vocabularies</span></div></div>
```

### 容易混淆

- vs **Crash testing**：crash testing is the measuring instrument, vehicle safety is the object and the system being measured; how the tests crash and how to read the stars is what the next card unfolds in detail.
- vs **Functional safety**：functional safety (ISO 26262) governs an E/E system itself failing without causing unreasonable harm — another system adjacent to vehicle crash safety, and it says nothing about crash structures or occupant protection.
- vs **ADAS**：ADAS is the electronic extension of active safety and covers only the "avoid the crash" layer; a high ADAS specification does not mean a good passive crash score, and the reverse does not hold either.

### 选择题

A model on sale advertises that its "C-NCAP overall score rate exceeds 90%". Which of the following readings is the correct one?

- A. It shows the car performs well in the extra, stricter conditions tested above the regulations; permission to go on sale depends on meeting GB mandatory standards, and a rating is not an entry threshold
- B. It shows the car was only allowed on sale because it took part in the C-NCAP assessment, and cars that skip the assessment cannot be sold
- C. It shows that in a real accident the occupants have a 90% probability of escaping any injury

答案: A

解析: Mandatory standards are the floor every car on sale must meet, while ratings (C-NCAP, C-IASI and the like) are extra tests above that floor using more and stricter conditions (such as MPDB frontal impact, side pole impact, pedestrian protection and AEB scenarios), and the score rate is used to compare models across the board. A score rate measures performance under specific test conditions; it is neither a condition for going on sale nor convertible into a probability of injury in a real accident.

### 告诉 AI

Please explain "vehicle safety" with the two-layer framework: active safety (braking with ABS/ESC, AEB automatic emergency braking, lane keeping and so on) and passive safety (the energy-absorbing body and occupant cell, restraint systems such as seat belts and airbags, high-voltage cutoff after a crash), and make clear the difference between the regulatory floor (GB mandatory standards) and the rating ceiling (C-NCAP, C-IASI). Whenever a national standard is cited, give its number, version year and publication/implementation dates; whenever a test result is cited, give the organisation and the protocol version year. For any figure without an authoritative source, write "not disclosed" — do not fill the gap with an industry average, and do not convert a test score into a real-world accident risk.

### 接下来学什么

- [[crash-testing]] —— next stop: crash testing and safety ratings — how safety is measured and how to read the stars
- [[battery-system]] —— related: battery safety is an added dimension of vehicle safety on an EV, to be unfolded in the Traction Battery topic

### 来源

- GB 38031-2025 "Safety requirements for traction batteries for electric vehicles": published April 2025, effective 2026-07-01; the thermal propagation requirement changed to "no fire, no explosion (a warning is still required)", with a bottom-impact test and a safety test after fast-charging cycles added (gov.cn relay of Xinhua, 2025-04-15)：https://www.gov.cn/lianbo/bumen/202504/content_7018797.htm
- GB 11551-2014 "Occupant protection in passenger cars in frontal collision" is current, published 2014-09-03, effective 2015-01-01 (National Standards Full-Text Public System, queried as of 2026-09)：https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=290A78A7D1665437A160104DCE7FA380
- GB 20072-2024 "Safety requirements for passenger cars in rear collision" is current, published 2024-12-31, effective 2026-07-01, replacing GB 20072-2006 in full (National Standards Full-Text Public System, queried as of 2026-09)：https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=DC53F4F01C79EF0B11F993B4ABD78BEC
- C-NCAP's first version published 2006-03-02; China the sixth country/region in the world to establish an NCAP system; the 2024 version is the latest generation of the assessment protocol (CATARC C-NCAP official site "About us", as of 2026-09)：https://www.c-ncap.org.cn/aboutus?columnId=7b969748ec9f442da3e708a0fa56c0f9
- C-IASI "Test and Evaluation Protocol (2026 version)" published 2026-08-13, effective 2027-03-01; assessment dimensions cover crashworthiness and repair economy, in-vehicle occupants, out-of-vehicle pedestrians, assistance safety and the new energy vehicle-specific index (CIRI C-IASI official site, 2026-08-13)：https://ciasi.org.cn/news/show-125.html
