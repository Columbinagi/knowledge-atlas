## 030. Vehicle Segments

- id: `vehicle-segments`
- 分类: `c7`

### 你可能会说

> What are "A-segment, B-segment cars" actually based on? And why does a salesperson call a smallish car "C-segment spacious"?

### 是什么

Vehicle segmentation is the industry habit of sorting passenger cars from small to large into six classes — A00, A0, A, B, C, D — using size parameters like wheelbase and length, matching the Chinese labels "mini / small / compact / mid-size / mid-large / large". It is a ruler the industry shares — not a mandatory standard that decides a vehicle's legal type.

### 详解

- Segmentation is a "habit", not a "regulation". Registration and market access follow GB/T 3730.1—2022's definitions of passenger cars, buses and trucks; passenger-car class grading sits in that standard's "informative annex", explicitly for reference by makers — and a car fitting several classes is placed by the maker according to configuration and target customers.
- The criteria are mainly wheelbase and length; displacement and power only assist. Hatchbacks and sport-utility passenger cars are judged mainly by wheelbase or length, three-box sedans mainly by length. A pure electric car has no engine displacement, so in practice only length and wheelbase remain as measures.
- Track is the parameter usually mentioned alongside wheelbase: the distance between the center planes of the left and right wheels. It governs the lateral direction — within the same class, a wider track gives better lateral stability and a roomier cabin width.

### 先知道

- Vehicle & Platform（见 [[vehicle-platform]]）
- What wheelbase and length mean
- What track means
- Body types (sedan, SUV, MPV)

### 别名

A00、A0、A-segment、B-segment、C-segment、D-segment、mini、small、compact、mid-size、mid-large

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic view: three side outlines in the same style, side by side, with the front-to-rear axle distance (wheelbase) growing step by step, marked by dashed projections and double arrows below the wheels; a leader above each car names its class: A — compact, B — mid-size, C — mid-large."><defs><marker id="mk-vehicle-segments-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-segments-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-segments-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-segments-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-segments-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-segments-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M8,150 L8,137 Q8,133 14,132 L31.04,129 L38.72,106 Q40.64,104 44.480000000000004,104 L67.52,104 Q71.36,104 73.28,106 L80.96000000000001,129 L98,132 Q104,133 104,137 L104,150 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><circle cx="29.12" cy="150" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="29.12" cy="150" r="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="82.88" cy="150" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="82.88" cy="150" r="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><path d="M112,150 L112,137 Q112,133 118,132 L141.76,129 L151.68,100 Q154.16,98 159.12,98 L188.88,98 Q193.84,98 196.32,100 L206.24,129 L230,132 Q236,133 236,137 L236,150 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><circle cx="139.28" cy="150" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="139.28" cy="150" r="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="208.72" cy="150" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="208.72" cy="150" r="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><path d="M244,150 L244,137 Q244,133 250,132 L280.48,129 L292.64,94 Q295.68,92 301.76,92 L338.24,92 Q344.32,92 347.36,94 L359.52,129 L390,132 Q396,133 396,137 L396,150 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><circle cx="277.44" cy="150" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="277.44" cy="150" r="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="362.56" cy="150" r="10" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="362.56" cy="150" r="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><line x1="29.12" y1="161" x2="29.12" y2="176" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="82.88" y1="161" x2="82.88" y2="176" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="29.12" y1="178" x2="82.88" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-segments-b)"/><line x1="82.88" y1="178" x2="29.12" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-segments-b)"/><line x1="139.28" y1="161" x2="139.28" y2="176" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="208.72" y1="161" x2="208.72" y2="176" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="139.28" y1="178" x2="208.72" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-segments-b)"/><line x1="208.72" y1="178" x2="139.28" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-segments-b)"/><line x1="277.44" y1="161" x2="277.44" y2="176" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="362.56" y1="161" x2="362.56" y2="176" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="277.44" y1="178" x2="362.56" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-segments-b)"/><line x1="362.56" y1="178" x2="277.44" y2="178" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-segments-b)"/><line x1="56" y1="50" x2="56" y2="104.5" stroke="var(--text-3)" stroke-width="1"/><text x="56" y="44" text-anchor="middle" fill="var(--text-2)">A — Compact</text><line x1="174" y1="50" x2="174" y2="98.5" stroke="var(--text-3)" stroke-width="1"/><text x="174" y="44" text-anchor="middle" fill="var(--text-2)">B — Mid-size</text><line x1="320" y1="50" x2="320" y2="92.5" stroke="var(--text-3)" stroke-width="1"/><text x="320" y="44" text-anchor="middle" fill="var(--text-2)">C — Mid-large</text><line x1="56" y1="188" x2="56" y2="179.5" stroke="var(--text-3)" stroke-width="1"/><text x="56" y="202" text-anchor="middle" fill="var(--text-2)">Wheelbase</text></g></svg>
```

### 一句话

A class is measured into existence: measure the wheelbase, then the length, then look up which table you are reading — change the table or the body type, and the same car may land in the neighboring class.

### 演示注解


Figure note: Orthographic view — the three cars' wheelbases grow step by step, and the class rises with them.

The diagram lines up three same-style outlines by wheelbase scale; outlines and figures are illustrative, not any specific model. Real class judgment also considers length, body type and the maker's own classification.

The old figure labelled each car on two lines (class name plus the A / B / C letter) and printed wheelbase figures 2.7 / 2.9 / 3.1 m; the new figure puts the class on one line and keeps only the relative wheelbase — the entry gives no boundary values for these three bands, so the old figures were illustrative ticks only. The three cars are lined up by wheelbase proportion to express “longer wheelbase, higher class”, not any specific model.

### 主线位置

当前: 4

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

#### A class is an industry ruler, not a mandatory standard

The A00/A0/A/B/C/D labels began as German carmakers' internal product bands and were adopted by the Chinese market as common usage, conventionally written "mini / small / compact / mid-size / mid-large / large". They carry no legal weight — registration and access follow GB/T 3730.1 "Terms and definitions of automobiles, trailers and vehicle trains — Part 1: Types" for passenger cars, buses and trucks. The current edition, GB/T 3730.1—2022, was published on December 30, 2022 and took effect on July 1, 2023, replacing the 2001 edition; passenger-car class grading sits in its "informative annex", explicitly for makers' reference.

The "informative annex" status sets how loose this is: a model fitting several classes is placed by the maker according to configuration and target customers. Add that statistics agencies and media platforms each keep their own tables — the CPCA and others publish sales and share by their own A00/A0/A/B bands, while car-shopping platforms maintain finer interval tables that visibly disagree — so the same car landing in different classes at different agencies is normal, not an error. Before reading any report with the word "class" in it, confirm which table it uses; that beats memorizing any wheelband boundary.

#### What to look at: wheelbase is the hard ruler; length is easily stretched by styling

Wheelbase is the distance between the centers of the two adjacent wheels on one side; length is the distance between the vertical planes of the frontmost and rearmost points. Under the annex's criteria, hatchbacks and sport-utility passenger cars are judged mainly by wheelbase or length, three-box sedans mainly by length, and displacement and max net engine power only assist — a clause that matters most for EVs, which have no displacement, leaving length and wheelbase as the only practical measures.

Why practitioners look at wheelbase first: length can be stretched by the styling of nose and tail — a thicker bumper, a longer trunk overhang, and the number goes up while rear legroom does not. Wheelbase is a chassis parameter fixed at platform design and cannot be changed later; it more directly caps the cabin's longitudinal room. It also affects two easily overlooked things: turning radius — a longer wheelbase sweeps a larger circle at the same steering angle, making U-turns and tight-lane maneuvering harder — and straight-line stability — a longer wheelbase gives calmer pitch and yaw responses. Track, the distance between left and right wheel center planes, governs the lateral direction: within a class, wider track means better lateral stability and a roomier cabin.

#### After electrification: short overhangs and the "class-crossing" feel

An ICE front bay must hold engine, gearbox, radiator and exhaust, so the nose is hard to shorten; a pure-electric bay only holds the e-drive, the inverter and a few auxiliaries, occupying far less length — so the "overhangs" (wheel center to body end) can be compressed hard. The result: in the same overall length, the wheelbase takes a larger share — the industry's "short overhangs on native EV platforms". When the BYD Qin L EV launched in March 2025, its stated figures were a 2,820 mm wheelbase with an 84.8% "cabin-to-length ratio", giving more of the length to the cabin (China Economic Net, 2025-03-24, industry reporting of a maker's launch figures).

Hence an observation that needs careful wording: by the old ruler, some compact (A-segment) EVs have wheelbases near the lower bound of what used to be mid-size (B-segment) cars, and "class-crossing" has become a market catchphrase. Two caveats — first, classes are an industry convention; agencies have not uniformly adjusted their tables, and the claimed class is still usually the maker's own call. Second, a long wheelbase only speaks for longitudinal space and platform grade; chassis tuning, sound insulation and suspension design are all outside the class table. So "wheelbase of the class above" is a space clue, not a verdict that the whole car is a class above.

#### How mixed tables fail: symptom, criteria, handling

Symptom: one model lands in neighbouring classes on two charts, so its share and ranking do not line up; or the sedan table is applied to an SUV, concluding "it is only A-segment", which contradicts its actual size position among SUVs.

Criteria (how to check on the spot): for any report that says "class", run three checks — ① the header or footnote names the table: the national-standard informative annex, a statistics agency such as the CPCA, or a shopping-platform table of its own; ② plug the disputed model's wheelbase and length in, and if the two tables put it ≥1 class apart, that is mixed tables, not a data error; ③ for a model whose wheelbase sits right on a class boundary (one shopping platform caps A00 at a 2.2 m wheelbase, which disagrees with the standard interpretation), falling into the neighbouring class when the table changes is inevitable — not the model changing.

Handling and prevention: when citing, name the table and its publication date; before comparing across tables, convert both sets of boundaries to one coordinate (wheelbase or length) and then rank; when defining a product, write the target class as "interval X under table Y" rather than a bare class name.

### 使用场景

**什么时候用**

- When reading sales or share reports, confirm whose class table is being used

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Statistics agency</span><span class="mk-tag blue">A00 / A0 / A / B</span></div><div class="mk-row between"><span>Shopping platform</span><span class="mk-tag gray">its own finer intervals</span></div></div>
```

- When screening for space, look at wheelbase first, length second

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Wheelbase</span><span class="mk-line" style="width:56%"></span></div><div class="mk-row"><span>Length</span><span class="mk-line" style="width:82%"></span></div></div>
```

**什么时候不用**

- Don't use class as a stand-in for price or luxury: class only describes size

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"Mid-size"</span><span class="mk-tag blue">a size measure</span></div><div class="mk-row between"><span>"So pricier, plusher"</span><span class="mk-tag red">does not follow</span></div></div>
```

- Don't apply the sedan class table directly to an SUV or MPV

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Both "mid-size"</span><span class="mk-tag orange">sedan vs SUV sizes differ</span></div><div class="mk-row between"><span>Compare wheelbase directly</span><span class="mk-tag red">align body type first</span></div></div>
```

### 容易混淆

- vs **Body type**：class tables are mostly written for sedans; SUVs and MPVs are judged by length or by reference classes. The same "mid-size" covers different wheelbase and length ranges for a sedan and an SUV — don't measure an SUV with the sedan ruler.
- vs **Price bands**：class is a size measure with no fixed conversion to price — one class can span a wide price band. In sales reports, class and price band are two independent statistical cuts (the CPCA and others publish by their own tables); a higher class does not mean a higher price.
- vs **Platform**：a platform is a base that can spawn several models (see [[vehicle-platform]]); the same platform can produce cars across classes. A class is a measured size band — the two are different things.

### 选择题

Two cars are both 4.8 m long; one has a 2.70 m wheelbase, the other 2.85 m. Judging only from these numbers, which one generally has more cabin room lengthwise?

- A. Same length, so the same space
- B. The 2.85 m one — wheelbase is the distance between axle centers, while length can be stretched by the front and rear styling
- C. Impossible to tell — class is decided by price

答案: B

解析: Length consists of wheelbase plus the front and rear overhangs, and overhangs can be stretched by styling without adding cabin space; wheelbase is the axle-to-axle distance that directly caps the cabin's longitudinal room — and it is the hardest criterion in class grading. But wheelbase is only a space clue: seat layout, body type and cushion thickness all shape the actual feel, and the class itself is placed by the maker against whichever table it follows.

### 告诉 AI

Use wheelbase, length and track to explain why a model is classified where it is, and name the classification table you are citing (national-standard annex / statistics agency / media platform) with its publication date; give sources for any specific model's wheelbase and length. If an EV's wheelbase approaches the class above, say this is a class-crossing phenomenon within that table — do not conclude that the whole car is a class above.

### 接下来学什么

- [[drag-coefficient]] —— next stop: the drag coefficient, another whole-vehicle attribute that decides consumption and range
- [[vehicle-platform]] —— vehicle platform: how one base spawns cars across classes

### 来源

- Reference basis and "informative annex" status of passenger-car class grading (China Automotive Standardization Research Institute, "Standard interpretation: passenger-car grading in three minutes", on the GB/T 3730.1—2022 annex)：https://www.catarc.ac.cn/detail/37accff4322f42ddae5115cdf3e482bd
- GB/T 3730.1—2022 standard information (published 2022-12-30, effective 2023-07-01, replacing GB/T 3730.1—2001; national standards query)：https://std.samr.gov.cn/gb/search/gbDetailed?id=F159DFC2A7F747EFE05397BE0A0AF334
- CPCA NEV passenger-car wholesale volumes and shares by A00/A0/A/B class bands (Cailian Press, 2026-05-12)：https://www.cls.cn/detail/2368797
- Third-party shopping platform's class intervals example (wheelbase 2.0–2.2 m as A00 etc., differing from the standard interpretation; Pacific Auto, 2026-05-04)：http://www.pcauto.com.cn/gl/143244.html
- Industry explanation of short overhangs and wheelbase gains on BEV platforms (China Economic Net, 2025-03-24)：http://auto.ce.cn/auto/gundong/202503/24/t20250324_39328795.shtml
