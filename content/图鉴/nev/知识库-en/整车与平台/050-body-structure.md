## 050. Body Structure

- id: `body-structure`
- 分类: `c9`

### 你可能会说

> Everyone says this car's body is "stiff enough" — do they mean thick sheet metal, or a stiff skeleton?

### 是什么

Body structure is how a car's skeleton is put together: whether the car uses a separate frame (unibody or body-on-frame), how the occupant cell is enclosed into a safety cage, how much space front and rear is left as crumple zones, and how steel and aluminum divide the work — all of it is decided here. Its physical embodiment is the body-in-white — the bare body shell welded up from structural parts and panels before painting; what [[vehicle-systems|Vehicle Composition]] calls "the body handles load-bearing and safety" lands exactly on this skeleton.

### 详解

- It answers "which route do weight and crash forces take", not "does it look good". Panels (doors, fenders, hood) decide appearance; structural parts (longitudinal members, A/B/C pillars, rocker sills) decide survival; sheet-metal thickness has no necessary relation to crash safety — the key is how the load path is designed.
- The fork in the road is "is there a separate frame". A unibody makes the body serve as the frame too: light, low center of gravity, roomy — the absolute mainstream for passenger cars; body-on-frame mounts the body on a stout frame, resisting torsion and impact, and survives to this day in hardcore off-roaders and pickups. For BEVs, with the battery flat under the floor and a low center of gravity the goal, unibody is even more one-sided.
- Hard and soft are a division of labor, not a contradiction: the front and rear crumple zones deform along preset paths, trading deformation for crash time; the occupant cell is enclosed in a safety cage of high-strength and hot-formed steel, using hardness to hold survival space. This "three-stage" idea has run from a 1951 patent to today.
- Electrification poses new questions: with the pack flat under the floor, the floor longitudinal members and rocker sills must be reinforced and the center of gravity drops with them; the share of high-strength steel rises and aluminum alloy moves into panels and bumper beams — but steel and aluminum weld poorly together, so self-piercing rivets and other mechanical joints plus structural adhesive are needed; going one step further, the battery pack takes part in load-bearing (CTB/CTC), which the traction battery topic will unfold.

### 先知道

- Vehicle Composition（见 [[vehicle-systems]]）
- Vehicle Platform（见 [[car-platform]]）

### 别名

body construction、body configuration、body skeleton

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic side view: a unibody body-in-white skeleton. Front and rear are deformable crumple zones (orange zigzags), the middle is a high-strength occupant-cell safety cage (A/B/C pillars and rocker sills, blue), and the battery pack lies flat under the floor (green); wheels and the ground line are omitted and a body-on-frame structure is not drawn."><defs><marker id="mk-body-structure-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-body-structure-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-body-structure-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-body-structure-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-body-structure-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-body-structure-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M 36,150 L 36,124 Q 36,114 48,111 L 140,106 L 176,62 L 244,62 L 280,106 L 340,110 Q 352,113 356,124 L 356,150 L 324,150 A 22 22 0 0 0 280,150 L 126,150 A 22 22 0 0 0 82,150 L 36,150 Z" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><polygon points="140,141 140,106 176,62 244,62 280,106 280,141" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><line x1="140" y1="106" x2="176" y2="62" stroke="var(--brand)" stroke-width="4"/><line x1="210" y1="62" x2="210" y2="141" stroke="var(--brand)" stroke-width="4"/><line x1="244" y1="62" x2="280" y2="106" stroke="var(--brand)" stroke-width="4"/><line x1="176" y1="62" x2="244" y2="62" stroke="var(--brand)" stroke-width="3"/><rect x="140" y="141" width="134" height="8" rx="3" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><rect x="150" y="152" width="130" height="18" rx="4" fill="var(--green-light)" stroke="var(--green)" stroke-width="1.4"/><line x1="182" y1="153" x2="182" y2="169" stroke="var(--green)" stroke-width="1"/><line x1="215" y1="153" x2="215" y2="169" stroke="var(--green)" stroke-width="1"/><line x1="248" y1="153" x2="248" y2="169" stroke="var(--green)" stroke-width="1"/><polyline points="42,134 50,126 58,140 66,126 74,140 80,126" fill="none" stroke="var(--orange)" stroke-width="2"/><polyline points="312,128 320,120 328,134 336,120 344,134 350,124" fill="none" stroke="var(--orange)" stroke-width="2"/><text x="76" y="34" text-anchor="middle" fill="var(--orange)">Front crumple zone</text><line x1="66" y1="42" x2="66" y2="126" stroke="var(--orange)" stroke-width="1"/><text x="196" y="34" text-anchor="middle" fill="var(--brand)">Safety cage</text><line x1="196" y1="42" x2="196" y2="62" stroke="var(--brand)" stroke-width="1"/><text x="330" y="34" text-anchor="middle" fill="var(--orange)">Rear crumple zone</text><line x1="330" y1="42" x2="336" y2="120" stroke="var(--orange)" stroke-width="1"/><text x="144" y="216" text-anchor="middle" fill="var(--brand)">Rocker sill</text><line x1="144" y1="202" x2="144" y2="149" stroke="var(--brand)" stroke-width="1"/><text x="300" y="216" text-anchor="middle" fill="var(--green)">Battery pack</text><line x1="300" y1="202" x2="280" y2="161" stroke="var(--green)" stroke-width="1"/></g></svg>
```

### 一句话

The whole art of a body structure is making one skeleton behave in two ways: front and rear trade deformation for crash time, while the occupant cell buys survival space with hardness.

### 演示注解


Figure note: Orthographic view — front and rear crumple zones trade deformation for time, the cabin buys space with stiffness.

Schematic: this shows the typical layout of a unibody passenger car — the occupant cell enclosed in a high-strength cage, crumple zones front and rear, the battery flat under the floor; a body-on-frame structure with a separate frame, the steel-aluminum material distribution and the giga-casting process are all not drawn, and the zones stand for load-path duties, not part counts.

This redraw follows the body-in-white basis: wheels and the ground line are omitted, and the old in-figure title and small zone labels are gone; the old footer line, "battery pack flat under the floor, the centre of gravity drops with it", is kept here. Orange zigzags mark the deformable crumple zones, blue marks the high-strength safety cage (A/B/C pillars and rocker sills) and green the battery pack.

### 主线位置

当前: 6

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

#### Body-in-white: the base of everything, but "what it includes" is not one thing

The press shop stamps steel and aluminum sheet into parts, and the welding shop welds them into that silver-gray skeleton — that is the body-in-white. National standard GB/T 4780-2020 defines it as "the body before painting, the collective term for body structural parts and panels" (effective 2021-02-01); its place in body engineering is like the frame structure of a building — paint, interior, closures, the three electrics and the chassis all end up mounted onto this skeleton. The two scorecards usually used to judge it are torsional stiffness and bending stiffness, and the China SAE group standard builds its lightweight-design evaluation method around exactly these two metrics.

But the boundary of "body-in-white" is not drawn the same way by everyone. The China SAE group standard states explicitly that it "excludes the four doors and two lids, the window glass and the detachable subframe", while other material counts doors, hood and trunk lid in; whether the battery pack takes part in load-bearing further strips the numbers of comparability. So the next time you see "body-in-white torsional stiffness XX N·m/°", the first reaction should be to ask about the basis: what is included, what is excluded, under what condition it was measured — figures on different bases cannot be compared directly.

#### A separate frame or not: where unibody and body-on-frame diverge

The national standard draws the line very cleanly: a unibody is "an integral body structure with no separate frame", a body-on-frame is "a body structure mounted on a frame". A unibody makes the body serve as the frame too, buying lighter weight, a lower center of gravity and more space, and stamping plus spot welding suits high-volume production — the great majority of passenger cars on sale today take this route. Body-on-frame relies on a stout frame to take torsion and impact; if the body is damaged the frame can still work on its own, which is why hardcore off-roaders and pickups keep it to this day, and a few new-energy off-road platforms have brought the frame back. Neither route is above the other; they differ by scenario.

Electrification tips the balance further towards unibody: with the pack flat under the floor, the floor longitudinal members and rocker sills must be reinforced, and the car's center of gravity drops with them; lay a frame underneath as well and the floor rises, the battery space is squeezed, and the price is higher. One step further is to let the battery pack take part in load-bearing outright — BYD's CTB fuses the battery top cover with the body floor, with an official figure of 40,500 N·m/° for whole-vehicle torsional stiffness (BYD official site, 2023), and Tesla's "structural battery pack" is another take on the same idea. Unfolding this line is left to this atlas's traction battery topic.

#### The safety cage: a division of hard and soft, seventy years old

The idea traces back to a patent: on 1951-01-23 Mercedes engineer Béla Barényi filed a "three-stage safety body" patent (DE 854157 C), and it first went into production in 1959 on the W111 range (Mercedes-Benz official history). The principle divides the body into three stages: front and rear are crumple zones that fold along preset paths, turning crash kinetic energy into deformation work and stretching the crash time; the middle is a rigid occupant cell, a ring-shaped skeleton of high-strength and hot-formed steel that holds the survival space. Today's advertised "safety cage" and "safety cell" are contemporary versions of that 1951 idea.

Materials follow the division of labor: the occupant cell's key points (A-pillar, B-pillar, rocker sills) use hot-formed steel, while the front and rear energy-absorbing zones use low-strength steel or aluminum alloy whose deformation is controllable. Taking the NIO ES9 as an example, its body uses 2,000 MPa-class hot-formed steel, with aluminum alloy and ultra-high-strength steel making up 91% (a carmaker's single-model basis, 2026-06). As the high-strength steel share rises overall, aluminum alloy makes deep inroads into panels and bumper beams — but steel and aluminum differ hugely in weldability, so mixed steel-aluminum bodies generally switch to self-piercing rivets, flow drill screws and other mechanical joints backed by structural adhesive, and the welding process is far more complex than for an all-steel body.

#### What failure looks like: from squeaks to occupant-cell intrusion — field criteria

Body-structure failure rarely happens overnight; it shows up along two lines: degraded stiffness and joints, or structural failure after a crash.

Degraded stiffness is common in older cars, cars that have bottomed out badly, and repaired cars: after spot welds open, structural adhesive debonds, or the rocker sills and floor rails are bent by a hard bottom-out, the car squeaks and groans over bumps and in cross-axle situations (diagonally opposite wheels off the ground), door gaps open and close unevenly, wind and water leak past the seals, and the doors become stiff to open and close. The field check is "can all four doors and the tailgate still open and close smoothly with one corner jacked up": raise one corner so the diagonally opposite wheel leaves the ground, then work each door and the tailgate in turn — a sound body should show only a slight change in effort; if a door clearly binds, the latch misaligns, or, after a repair, a three-dimensional measurement shows the door-aperture diagonal deviating from the undamaged side by more than the tolerance in the model's repair manual (commonly in the millimetre range, on the order of ±3 mm; the specific model's manual governs), the body has taken a permanent set and needs a straightening bench.

The post-crash criteria are more direct: GB 11551-2014, "Occupant protection in frontal impact", sets requirements on occupant-cell integrity and door opening after a frontal crash (the specific clauses are governed by the standard text). Three rough field checks — whether the A-pillar and rocker sills show visible bending or creases, whether the footwell and instrument panel have been pushed into the occupant cell, and whether the doors can be opened without tools after the crash. If any one of them fails, the car must not be treated as a sheet-metal repair; a three-dimensional body measurement should come first, confirming that the rail reference points and door-aperture dimensions are still within tolerance.

Handling and prevention: once deformation is confirmed, restore the load path with the original spot-weld and structural-adhesive process; hot-formed steel parts (A/B pillars, rockers) must not be flame-straightened locally — heat severely anneals them, in effect swapping the safety cage for ordinary steel. Prevention rests on two things: an alignment check and a body-dimension measurement after any crash or serious bottom-out; and watching for bottom-out marks under the rocker sills and the floor instead of dismissing every squeak as loose trim.

### 使用场景

**什么时候用**

- When reading body-related marketing material, first work out which layer is meant: body-in-white stiffness, the safety cage, or a crash-test result — different bases make the numbers incomparable

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Body-in-white torsional stiffness</span><span class="mk-tag blue">structural-part basis</span></div><div class="mk-row between"><span>Door sheet-metal thickness</span><span class="mk-tag gray">panels, a different thing</span></div></div>
```

- To tell what a car is built for, first see whether it has a separate frame: unibody favors low weight and efficiency, body-on-frame favors off-road work and payload

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Unibody · comfort and efficiency</span><span class="mk-line" style="width:70%"></span></div><div class="mk-row"><span>Body-on-frame · off-road and payload</span><span class="mk-line" style="width:38%"></span></div></div>
```

**什么时候不用**

- Don't judge safety by the sheet-metal thickness of panels such as doors and fenders: a crash is about structural parts and the load path

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Judging safety by door-panel thickness</span><span class="mk-tag red">panels don't take the hit</span></div><div class="mk-row between"><span class="mk-tag gray">Ask instead</span><span class="mk-tag gray">how rails and pillars carry the load</span></div></div>
```

- Don't conflate body structure with body electronics: one handles mechanical load-bearing and safety, the other the electricals such as lights and door locks

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Body electronics</span><span class="mk-tag red">electricals, not load-bearing</span></div><div class="mk-row between"><span class="mk-tag gray">Body structure</span><span class="mk-tag gray">load-bearing and safety</span></div></div>
```

### 容易混淆

- vs **Body-in-white**：the body-in-white is the physical embodiment of the body structure — the shell welded up from structural parts and panels; body structure is a concept at the design level. When a carmaker advertises "body-in-white torsional stiffness", it measures this shell's resistance to deformation, not vehicle safety itself.
- vs **Chassis**：on a body-on-frame vehicle the separate frame plays the role of the chassis, which makes the two easy to conflate; on a unibody car the suspension, steering and brakes mount directly to the body, so the body does the frame's job. On a skateboard chassis the three electrics and the chassis are physically stacked together, and the boundary has to be read by responsibility instead.
- vs **Vehicle safety**：body structure is the material basis of passive safety, but whole-vehicle safety also includes restraint systems such as seat belts and airbags, plus active prevention. A stiff skeleton is a necessary condition, not the whole of it.

### 选择题

Which of the following statements about unibody and body-on-frame bodies is correct?

- A. A unibody is stiffer than body-on-frame, which is why hardcore off-roaders have all switched to it
- B. A body-on-frame vehicle has a separate frame, with the body mounted on it; the great majority of passenger cars use unibody
- C. Battery electric cars can only use body-on-frame, because the battery is too heavy

答案: B

解析: National standard GB/T 4780-2020 defines it: a unibody has "no separate frame", a body-on-frame is "mounted on a frame". Hardcore off-roaders and pickups keep body-on-frame for its torsion resistance and impact tolerance; BEVs, precisely because the pack lies flat under the floor and they want a low center of gravity and a low floor, are overwhelmingly unibody. Besides, panel thickness has no necessary relation to crash safety — what matters is the structural parts and the load path.

### 告诉 AI

When explaining a car's body structure, first separate three things: the body-in-white's basis (whether the four doors and two lids are included, whether the battery pack takes part in load-bearing), unibody or body-on-frame, and how the occupant-cell safety cage and the front and rear energy-absorbing zones are laid out. For any figure you cite — high-strength steel share, hot-formed steel strength grade, body-in-white torsional stiffness — state whether it is one carmaker's figure for one model or an industry statistic, and give the date and the source; if no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average. When comparing unibody with body-on-frame, describe the difference by use scenario instead of saying in general terms which is better.

### 接下来学什么

- [[giga-casting]] —— next stop: giga casting, and how the "one whole piece" way of building a body is changing this skeleton
- [[vehicle-systems]] —— look back: the block in Vehicle Composition that says "the body handles load-bearing and safety" — this entry is its deep dive

### 来源

- Automotive body terminology GB/T 4780-2020, full glossary reprint (reprint page of the national standard text; issued 2020-07-21, effective 2021-02-01; definitions of "body-in-white", "unibody" and "body-on-frame")：https://www.njqcpg.com/m/news_views.asp?ArticleId=1122
- China SAE group standard "Lightweight design and evaluation method for passenger-car body-in-white", Chapter 3 terms and definitions (SAE standard draft for comment, 2020; the basis under which body-in-white excludes the four doors and two lids, window glass and subframe, and the definitions of torsional and bending stiffness)：https://old-csae.sae-china.org/download.php?id=26468
- Mercedes-Benz Group official site, "140 Years Milestones" (carmaker's official history; Barényi's safety body patented 1951-01-23 as DE 854157 C and first mass-produced in 1959 on the W111 — rigid occupant cell plus front and rear crumple zones)：https://group.mercedes-benz.com/company/tradition/company-history/140-years-milestones.html
- NIO official site, "Withstanding the industry's first four-way 100 km/h crash: inside the NIO ES9's body strength" (carmaker official, single-model basis, 2026-06-10; 2,000 MPa-class hot-formed steel, aluminum alloy and ultra-high-strength steel at 91%, three-dimensional safety cage and staged energy-absorbing structure)：https://www.nio.cn/smart-technology/20260610001
- BYD official site model news, "BYD SEAL: Dynamic and Intelligent" (carmaker official, 2023-04-12; the Seal is the first model with CTB, fusing the battery top cover with the body floor, whole-vehicle torsional stiffness 40,500 N·m/°)：https://www.byd.com/eu/news-list/BYD_SEAL_Dynamic_and_Intelligent
- Occupant protection in frontal impact, GB 11551-2014, national standard (requirements for occupant protection after a frontal crash; this entry cites its general requirements on occupant-cell integrity and door opening, and the specific clauses are governed by the standard text): searchable in the national standards full-text system openstd.samr.gov.cn, no direct link given
