## 035. Drag Coefficient

- id: `drag-coefficient`
- 分类: `c8`

### 你可能会说

> Launch events keep quoting "a drag coefficient of 0.2-something" — what exactly is being compared? And why can two cars both badged 0.23 differ noticeably in highway consumption?

### 是什么

The drag coefficient (Cd) is a unitless number measuring how efficiently a car's shape "cuts the oncoming air" — drag divided by "½ × air density × speed² × frontal area". Because the frontal area is already divided out, Cd alone does not tell you the size of the drag: what actually sets it is Cd times the frontal area A, a product the industry writes as CdA.

### 详解

- It describes shape efficiency, not drag magnitude. Drag F = ½ × ρ × v² × Cd × A: Cd says how smoothly the airflow is "combed", A says how big the car's face is, and only their product is the wind you must push against. At the same speed, however low the Cd, a bigger and taller body can still mean more actual drag.
- Speed amplifies it enormously. Drag grows with the square of speed, and the power needed to overcome it grows with the cube: from 60 km/h to 120 km/h speed only doubles, drag becomes 4×, power 8×. The same Cd is invisible in the city and hugely amplified on the highway.
- It means nothing until the measurement basis is aligned. Cd is not an intrinsic property of the car: the same Avatr 12, in China Automotive Research's public wind-tunnel livestream of May 9, 2025, measured between 0.2172 and 0.2972 across configurations and vehicle states. Different wheels, mirrors out, air-suspension height, open or closed grille — each moves the number.

### 先知道

- Vehicle Composition（见 [[vehicle-systems]]）
- Vehicle Segments（见 [[vehicle-segments]]）
- What frontal area and air density mean

### 别名

drag coefficient、air-drag coefficient、Cd value

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic view: side outlines of a low sedan on the left and a tall SUV on the right, both badged Cd 0.23; an orange vertical bracket at each nose marks the frontal height, small for the sedan and large for the SUV; two short leaders under the ground line mark the small and the large frontal area; the top line reads CdA = Cd × A, so at the same Cd the bigger frontal area means more drag to fight."><defs><marker id="mk-drag-coefficient-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-drag-coefficient-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-drag-coefficient-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-drag-coefficient-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-drag-coefficient-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-drag-coefficient-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="10" y1="172" x2="390" y2="172" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M40 172 L40 146 Q40 139 49 137 L74 133 L100 108 Q106 101 114 101 L150 101 Q159 101 163 108 L176 133 L176 172 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="66" cy="172" r="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="66" cy="172" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="150" cy="172" r="11" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="150" cy="172" r="4.5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><path d="M224 172 L224 120 Q224 112 232 110 L236 110 L244 84 Q248 77 256 77 L333 77 Q341 77 345 84 L352 110 L363 110 Q371 112 371 120 L371 172 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="244" cy="172" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="244" cy="172" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><circle cx="352" cy="172" r="12" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.6"/><circle cx="352" cy="172" r="5" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1"/><line x1="126" y1="46" x2="126" y2="99" stroke="var(--text-3)" stroke-width="1"/><text x="126" y="40" text-anchor="middle" fill="var(--text-2)">Sedan · Cd 0.23</text><line x1="300" y1="42" x2="300" y2="75" stroke="var(--text-3)" stroke-width="1"/><text x="300" y="36" text-anchor="middle" fill="var(--text-2)">SUV · Cd 0.23</text><line x1="30" y1="103" x2="30" y2="170" stroke="var(--orange)" stroke-width="1.4"/><path d="M30 99 L27 106 L33 106 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><path d="M30 174 L27 167 L33 167 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><line x1="210" y1="79" x2="210" y2="170" stroke="var(--orange)" stroke-width="1.4"/><path d="M210 75 L207 82 L213 82 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><path d="M210 174 L207 167 L213 167 Z" fill="var(--orange)" stroke="none" stroke-width="1.6"/><line x1="30" y1="196" x2="30" y2="175" stroke="var(--text-3)" stroke-width="1"/><text x="6" y="210" fill="var(--text-2)">Small frontal area</text><line x1="210" y1="196" x2="210" y2="175" stroke="var(--text-3)" stroke-width="1"/><text x="186" y="210" fill="var(--text-2)">Large frontal area</text><text x="200" y="20" font-size="12" text-anchor="middle" fill="var(--text-3)">CdA = Cd × A</text></g></svg>
```

### 一句话

Cd says how efficient the shape is; the frontal area says how big the car is — multiply them and you get the wind the car actually fights. So don't compare two cars by Cd; convert to CdA first.

### 演示注解


Figure note: Orthographic view — at the same Cd 0.23, the bigger frontal area gives the bigger CdA.

Schematic: both body outlines and frontal heights are illustrative; the two cars share the badge "Cd 0.23" to make the point that Cd alone does not decide drag (sedans and SUVs badged at the same Cd do exist on the market). Airflow separation at the tail, vortices, and details like the underbody, wheel arches and mirrors are not drawn.

The full drag formula of the old figure (drag = ½ × air density × speed² × Cd × A) and the point that the power to beat drag grows with the cube of speed are no longer shown; the two cars share Cd 0.23 only to make the point that Cd alone does not decide drag, and the outlines and frontal-height brackets are simplified.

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

#### Cd is "efficiency"; CdA is "drag"

Cd's formula already divides the frontal area out: Cd = drag ÷ (½ × air density × speed² × frontal area). In other words it answers "how much drag per square meter of frontal face, per unit of dynamic pressure" — a pure dimensionless efficiency figure. This explains a counter-intuitive fact: some downforce-seeking sports cars have a higher Cd than ordinary family sedans yet are not necessarily thirstier — their frontal area is much smaller, and they never intended to "let the air pass" anyway. Conversely, an SUV with a lovely Cd may still drag more than a sedan with a mediocre one.

So to compare two cars' air drag, first convert Cd to CdA: CdA = Cd × frontal area, in square meters — at the same speed, smaller means less drag. The trouble: makers publish Cd often and frontal area rarely — area is measured in the wind tunnel together with the drag and is seldom a publicity figure. If you cannot find it, write "not disclosed" instead of back-calculating a precise-looking number from width × height: that is an estimate, not data, and the two get conflated downstream.

#### Why it suddenly becomes the protagonist at highway speed

Drag goes with the square of speed and power with the cube: 60 → 120 km/h doubles the speed, makes drag 4× and the power to overcome it 8×. At low speed most of the energy goes to rolling resistance and acceleration; past 100 km/h, air drag becomes the largest share of running resistance — China Automotive Research's wind-tunnel center's public statement on highway conditions (2025-09-16).

For a BEV this lands directly on range. Citing an ICCT white paper, China Automotive Research gives: a 10% drag reduction cuts fuel consumption by about 2.6% and CO₂ by about 3%; for new energy vehicles a low Cd means lower consumption, longer range, and possibly a smaller battery to carry. But "10% buys how much" is very sensitive to the test cycle: the combined cycle and a 120 km/h constant-speed run are not the same thing. NIO engineers' calculation for a 700 km BEV sedan: a 10% drag reduction adds about 3% on the combined cycle but about 8% at 120 km/h constant speed (Economic Daily relay, 2025-05-12) — always quote the cycle, or the number cannot be reproduced.

#### Why two "0.2-somethings" cannot be compared directly

Because the conditions behind the number are not standardized. Domestic drag-coefficient testing mainly follows the China SAE group standard T/CSAE 146—2020 "Automotive aerodynamics — wind tunnel test methods", whose baseline condition is 120 km/h with road and wheel rotation simulated; 160 km/h is also common in the industry. The same model measured in different tunnels, at different speeds and in different vehicle states can deviate visibly — exactly the focus of the 2025 Avatr 12 controversy, where one car measured across six conditions in a public livestream spanning about 0.08.

So for any Cd you read, ask three things: what wind speed, what vehicle state (wheels, mirrors, suspension height, grille), and whether it is the production configuration. Publicity usually picks the best-looking setup: NIO's official production figure for the ET7 is 0.208 (2021-10-19), BYD's Seal is officially 0.219 Cd (2023) — such numbers correspond to specific wheels and aero parts, and change with the configuration. As for how the number comes down, the toolbox is a list of nouns: closed front face, flush door handles, low-drag wheels, a flat underbody, mirror styling — each contributes only a little, which is why the lower you go, the harder it gets.

#### When a production car's drag "drifts": symptom, criteria, handling

Symptom: the wind-tunnel target in development is Cd 0.21, yet the production car measures around 0.23 on the same basis and falls short on highway range; or two cars of the same configuration, one with normal Cd and one clearly high.

Criteria (how to check on the spot): in the same tunnel, at the same wind speed (120 km/h, the baseline of T/CSAE 146—2020) and the same vehicle state, run three comparisons — ① temporarily tape over the front grille, door seams and underbody-panel joints and re-measure; a Cd drop of ≥0.005 (about 2%) marks that area as the main leak; ② a measured gap of >0.01 Cd (4%–5% relative) between the production car and the engineering prototype is out of tolerance; ③ measure body height at all four wheels with a height gauge; a deviation of >10 mm from design, or >5 mm left-to-right, is a suspension/assembly tolerance issue — re-adjust and re-measure. For range, using "at 120 km/h constant speed, 10% less Cd ≈ 8% more range", a 5% Cd rise costs roughly 4% range (these thresholds are internal engineering practice, not national-standard limits).

Handling and prevention: restore the aero parts to the declared configuration (wheels, mirrors, grille state, underbody panels) and re-measure to confirm; an active grille should be closed at 120 km/h — if it sticks open, recalibrate or replace the actuator; put aero parts into the configuration matrix and lock them in the BOM, add Cd/CdA to production-sample testing, and include front-face and door-seam flushness and gaps in end-of-line inspection.

### 使用场景

**什么时候用**

- When comparing two cars' highway consumption, convert Cd to CdA first

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Cd alone</span><span class="mk-tag gray">shape efficiency</span></div><div class="mk-row between"><span>Cd × frontal area</span><span class="mk-tag blue">actual drag (CdA)</span></div></div>
```

- When you meet a Cd figure, ask the wind speed and vehicle state first

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Wind speed (120 or 160 km/h)</span><span class="mk-line" style="width:58%"></span></div><div class="mk-row"><span>Wheels &amp; mirrors</span><span class="mk-line" style="width:46%"></span></div><div class="mk-row"><span>Suspension &amp; grille state</span><span class="mk-line" style="width:36%"></span></div></div>
```

**什么时候不用**

- Don't take Cd as an overall verdict on the car: it only covers aero efficiency

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Cd 0.21</span><span class="mk-tag blue">aero efficiency</span></div><div class="mk-row between"><span>"So this car is better overall"</span><span class="mk-tag red">does not follow</span></div></div>
```

- Don't rank cars by Cds measured under different bases

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Car A 0.208 (aero wheels)</span><span class="mk-tag orange">specific config</span></div><div class="mk-row between"><span>Car B 0.29 (production trim)</span><span class="mk-tag red">different basis</span></div></div>
```

### 容易混淆

- vs **CdA**：Cd is a dimensionless efficiency coefficient; CdA is Cd multiplied by the frontal area, in square meters, and maps directly to actual drag. Same Cd with different CdA is normal — the bigger and taller the car, the bigger the area. When you see "drag 0.23", first find out which one it means; between them stands a frontal area.
- vs **Wind noise**：drag asks "can it be pushed" (consumption and range); wind noise asks "is it loud" (aero noise, part of NVH). Both originate in the airflow around the body and are often measured in the same wind-tunnel session, but they are not the same thing: China Automotive Research ranks "low drag" and "low noise" as separate ten-car lists (2025-09-16) precisely because one styling change can lower drag while raising noise.
- vs **Downforce (aero lift)**：drag is the force along the driving direction; downforce is the vertical part pressing the car to the road. They usually trade off — cutting drag often costs downforce, and cars chasing high-speed stability accept a higher Cd on purpose. So low drag is one goal of aero design, not the measure of better design.

### 选择题

Two cars both claim a drag coefficient of 0.23. Can you conclude they produce the same air drag at the same speed?

- A. Yes — same Cd, same speed, same drag
- B. No — you must also know each car's frontal area A; actual drag is decided by Cd × A (CdA)
- C. No — you would first have to convert the speed into m/s to compare

答案: B

解析: Drag F = ½ × air density × speed² × Cd × A — Cd is only one factor in the product, and the frontal area A sits inside it too. Two cars with the same Cd but different sizes produce different drag. Two more premises: both Cds must have been measured under comparable wind speeds and vehicle states, otherwise even the Cds themselves should not be compared directly.

### 告诉 AI

When explaining a car's drag, first state at what wind speed and in what vehicle state (wheels, mirrors, suspension height, grille) the Cd was measured, and whether it was the production configuration; to compare two cars, convert Cd to CdA (Cd × frontal area) first — write "not disclosed" if the area cannot be found, and don't back-calculate a precise figure from width × height. Cite official or third-party sources with time anchors for any figure; when saying "drag down X%, range up Y%", always state the test cycle.

### 接下来学什么

- [[vehicle-mass]] —— vehicle mass: another whole-vehicle attribute that decides consumption and performance (curb mass / maximum authorized total mass)
- [[vehicle-segments]] —— look back: why a sedan and an SUV differ so much in frontal area

### 来源

- Wind-tunnel baseline condition 120 km/h and T/CSAE 146—2020, and the long-standing lack of a unified national standard for drag testing (Yicai "Inside the wind-tunnel testing world", CNR reprint, 2025-05-12)：http://auto.cnr.cn/2015xc/20250512/t20250512_527166609.shtml
- China Automotive Research "2025 ten best low-drag low-noise models": Chinese-brand new models at 0.2–0.3 Cd, ICE era typically 0.25–0.4 Cd, drag the largest share of forces at highway speed, and the ICCT figure of 2.6% fuel saving per 10% drag cut (Science and Technology Daily, 2025-09-16)：http://www.stdaily.com/web/gdxw/2025-09/16/content_401807.html
- Avatr 12 public wind-tunnel livestream: one car, six conditions, 0.2172–0.2972; NIO engineers' "120 km/h constant speed: 10% less drag ≈ 8% more range" relay (Economic Daily, 2025-05-12)：https://www.jingjiribao.cn/static/detail.jsp?id=585705
- NIO ET7 drag coefficient 0.208 (NIO official blog, 2021-10-19)：https://us.nio.com/blog/nios-continuous-innovations-and-power-solutions
- BYD SEAL drag coefficient 0.219 Cd (BYD official specifications, 2023)：https://www.byd.com/material/byd-site/zm/product/seal-rhd/BYD%20SEAL%20Vehicle%20Specifications.pdf
