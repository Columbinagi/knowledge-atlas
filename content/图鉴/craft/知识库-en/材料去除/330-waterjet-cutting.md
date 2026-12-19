## 330. Waterjet Cutting

- id: `waterjet-cutting`
- 主题: `t3`

### 你可能会说

> Glass and stone fear heat — jet them.

### 是什么
Waterjet cutting erodes material with a jet of ultra-high-pressure water carrying abrasive particles — a cold process: no heating, no material limit; glass, stone and composites, the sheets that fear heat and hardness, are its beat. The name covers two variants: the one with abrasive is the abrasive waterjet (AWJ), the workhorse for hard stock; the pure waterjet carries no grit, runs at higher pressure with a finer jet, and cuts only soft stock. Look at a machine or a quote and first ask whether it has sand — the first fork in the waterjet world.

### 别名
Water jet cutting、Abrasive waterjet、AWJ (abrasive water jet)、sand-added waterjet、water cutting

### 正文分点
#### Principle
Water pressurized to hundreds of megapascals (the four-to-five hundred class) sprays from a sapphire orifice as a near-sonic jet; abrasive (garnet) is drawn in and accelerated, the grains striking the material at extreme speed — not cutting but eroding, grain by grain micro-shaving the material away. An abrasive waterjet cuts almost anything (metal, stone, glass, composites, rubber); a pure waterjet cuts soft stock (foam, leather, food). Temperature rise through the whole cut is tiny — cold cutting is its biggest identity tag.

Abrasive is not a blade and has no continuous cutting edge: brittle materials (glass, stone, ceramics) fail by impact cracks that spread and spall, ductile ones (metals) by grain micro-cutting and repeated impact fatigue. So waterjet is insensitive to hardness — hardened steel and rubber both cut, and the speed difference comes mainly from fracture toughness.

#### Where the pressure comes from
Pressure is not built by the pump directly but through an intensifier chain: a hydraulic pump builds oil pressure to the twenty-megapascal class, pushing a large-area plunger that in turn compresses a small-area water chamber — the area ratio is the intensification ratio (twenty to one class), and the water is driven to hundreds of megapascals. Plunger reciprocation brings pulses, absorbed by an accumulator at reversals so the cutting head sees steady pressure.

Pressure is the first lever on cutting speed and the enemy of component life: higher pressure cuts faster but wears seals, high-pressure lines and the nozzle faster. Mainstream systems sit in the two-to-four-hundred-megapascal band (typical magnitude, per the machine manual); piercing and entry often run at reduced pressure to avoid splash-back chipping.

#### Abrasive and the cutting head
The mainstream is the entrainment (post-mixing) type: high-pressure water first shoots from the sapphire orifice, creates a vacuum in the mixing chamber that draws abrasive in, and water and grit mix and accelerate in the mixing tube before hitting the work. The nozzle passes only water, the mixing tube passes the grit; matching orifice and tube diameters sets cutting speed, kerf width and taper.

Garnet is the star abrasive: moderate hardness (around Mohs seven), controllable price, still angular after crushing. Grit is graded by mesh — coarse (sixty to eighty mesh class) cuts fast with a rough face, fine (one hundred twenty mesh and up) gives a smoother face at lower speed; abrasive flow runs in the tenths-of-a-kilogram-per-minute class and is a major running cost. Damp, caked abrasive makes the feed intermittent, and the kerf shows broken-cut marks at once.

#### What it makes
Blanking of heat-fearing sheet: laminated glass (heat shatters it), stone inlay, composites (heat delaminates carbon fiber), hardened steel (heat tempers it), rubber, leather, foam. Thickness range extreme: tenths of a millimeter to two hundred plus (thick metal and stone both cut). Precision: cut faces in the tenths-of-a-millimeter class, with natural taper and trail (jet spread and lag); precision work tunes speed and tilt to compensate. Slowness is the main price (far below laser and plasma), cost reckoned in machine hours plus abrasive.

Two boundaries to remember: tempered glass cannot be cut — cutting after tempering breaks the stress balance and the pane shatters into grains, so all waterjet glass work happens before tempering; and waterjet cuts contours, not faces — taper and roughness along the thickness are left to later operations, so leave stock and grind when a mating fit is needed.

#### Setting the parameters
Four knobs: pressure, cutting speed, abrasive flow, standoff. A small standoff keeps the jet tight — narrow kerf, little taper — but raises splash-back and collision risk; a large standoff is safe but the jet spreads, widening and roughening the kerf. Piercing has its own parameter set: thick and hard stock pierces at reduced pressure, or pierces in scrap first, otherwise the entry chips.

Speed runs against quality: at a given thickness, the faster the cut the heavier the lower striations and the bigger the trail; only when speed drops into the band where the smooth zone clearly dominates does quality hold. So programming grades by contour — outer contours fast, mating faces slow. The compensation value shifts with material, thickness and speed, so trial-cut a stretch of new stock, measure kerf width and taper, then write it back into the program.

#### Grading cut quality
Read the fracture face: from top to bottom the kerf has two zones — the upper smooth zone (plenty of energy, flat face, shallow striation) and the lower striation zone (energy fading, slanted striations and trail); the higher the share of the smooth zone in the depth, the better the quality. The trade reads that share first, then taper, burr and entry chipping.

Taper and trail share one origin: the jet weakens with depth and grains collide again inside the kerf, so the kerf is naturally wider at the top than at the bottom — more so the thicker and faster the cut. So "waterjet cannot make mating faces" is not a precision shortfall; the face is simply not straight along the thickness — and the trade has no uniformly cited quality scale like thermal cutting, describing results mostly by roughness, squareness and smooth-zone share.

#### The industry standing cold cutting buys
Composites and glass "die of heat": carbon laminates delaminate and resin ablates, laminated glass shatters, titanium's structure suffers. Waterjet removes the cutting-temperature variable outright — for these materials' blanking there is almost no alternative. Stone inlay is an industry waterjet raised: complex curved marquetry rides on arbitrary contours plus cold cut. "Remembered when there is no alternative" is waterjet's market slot — slow and dear make it a specialty process, not general blanking.

The harder reason is that it leaves the structure alone: hardened steel comes out untempered and needs no re-heat-treatment, titanium shows no HAZ or oxide discoloration, composites burn no resin. For parts already heat-treated or formed, waterjet is one of the few blanking routes that needs no return trip through the furnace — the price is speed and cost, so it becomes the default only for heat-fearing, odd-shaped, thick, low-volume work.

#### Typical defects
Kerf taper: the jet spreads, the kerf wide on top (slower speed, less taper). Trail lines: the jet lags at corners, arc marks inside curves. Striations: slanted marks on the cut's lower face (the fading-energy zone). Broken-cut marks: pressure fluctuation. Tuning orbits pressure — speed — abrasive flow — standoff, and quality control's core is even speed; any surge shows on the edge at once.

Two more defects are off-contour: pierce blow-out — when a thick plate is pierced at full pressure, water and grit splash back and leave a chipped entry or crater, so precision parts drill first or pierce at low pressure; and abrasive embedment plus moisture — composites, porous and laminated parts must be rinsed and dried after cutting, or bonding, coating and insulation suffer.

#### Safety, environment and cost
The first risk is the ultra-high pressure itself: water at hundreds of megapascals leaking from a pinhole is an invisible blade that can cut through skin and gloves, so high-pressure lines, fittings and burst discs are inspected to procedure and service starts with depressurizing; the cutting zone needs guarding and interlocks, and hands never enter the jet path.

Noise and dust: abrasive waterjets run clearly louder than ordinary machining, so sound enclosure and hearing protection are required (actual levels per measurement); the fine dust and mist from crushed abrasive need extraction. Water use is modest (a few liters per minute class, indicative), and the environmental burden sits mainly in spent grit and wastewater. On cost the machine is dear and machine hours are dear; abrasive, nozzle and mixing-tube consumables, power and maintenance dominate — quotes are reckoned in machine hours, abrasive and downstream operations, not by weight.

#### Scope statement
This card covers waterjet as a cutting process only: where pressure and abrasive come from, parameters, quality, defects and boundaries. The rest of the family is elsewhere: abrasive flow machining extrudes a viscoelastic abrasive medium through passages to deburr and polish, cutting no contour (see [[abrasive-flow-machining]]); deburring and surface finishing are under [[deburring]].

Read the card by separating "cutting through sheet" from "dressing a surface" — both use abrasive, but the process logic and the machines are entirely different; the thermal-cutting contrast is left to [[laser-cutting]] and [[plasma-cutting]], and the line between waterjet and them is "no heat-affected zone", not "higher precision".

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Waterjet cutting: ultra-high-pressure water with abrasive spraying from the nozzle, cold-eroding through the sheet">
  <path d="M182 26 h40 l-8 24 h-24 Z" fill="var(--brand)" opacity="0.8"/>
  <line x1="202" y1="50" x2="202" y2="148" stroke="var(--brand)" stroke-width="3"/>
  <g fill="var(--orange)" opacity="0.9">
    <circle cx="199" cy="76" r="1.4"/><circle cx="205" cy="96" r="1.4"/><circle cx="199" cy="116" r="1.4"/><circle cx="205" cy="134" r="1.4"/>
  </g>
  <rect x="88" y="148" width="228" height="30" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="196" y="148" width="12" height="30" fill="var(--surface)"/>
  <path d="M188 186 q14 10 28 0" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="4 3"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="234" y="40">Nozzle (ultra-high P)</text>
    <text font-size="12" x="228" y="96">Water + abrasive jet</text>
    <text font-size="12" x="60" y="140">Glass · stone · composite · steel</text>
    <text font-size="12" x="246" y="196">Kerf without heat</text>
    <text font-size="12" x="10.6" y="210">Cold cut: no HAZ — hardened, composite, glass all fair game</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="250" y1="92" x2="212" y2="104"/>
    <line x1="278" y1="190" x2="220" y2="190"/>
  </g>
</svg>
```

### 一句话
Ultra-high-pressure water carrying abrasive erodes the material — no heating, no material limit; heat- and hardness-fearing sheets are its beat.

### 使用场景
**什么时候用**
- Heat-fearing materials: composites, laminated glass, stone, hardened steel, rubber
- Extra-thick blanking (thick metal, stone)
- Arbitrary-contour inlay and odd shapes (stone, metal art)
- Parts already heat-treated or formed — no re-heat-treatment after cutting
- Stacked sheets and honeycomb or foam cores (cut through in one pass)
- Low-volume, variant-heavy odd shapes — no tooling, a new program changes the job

**什么时候不用**
- Volume thin steel — laser is far faster
- Cut faces as mating surfaces — taper and trail need post-machining
- Heat-tolerant thin ordinary stock — no reason to pay the cold premium
- Many small holes in volume — every hole costs a pierce plus rapid moves, machine time lost to non-cutting motion
- Straight cut-off of thick plate in volume — sawing, flame and plasma are cheaper
- Small parts with very tight size tolerance — positioning and taper compensation are limited; grinding, milling and wire EDM are steadier

### 主线位置
当前: 1
标题: Waterjet flow
说明: High-pressure system + abrasive + cutting head

1. Draw and program —— CAM nests, speed and offsets set
2. Build pressure —— the intensifier pumps; water and abrasive feed
3. Cut —— the head tracks the path, grains eroding continuously
4. Ramp pressure —— piercing and slow zones auto-adjust
5. Wash and inspect —— rinse the abrasive; check contour and edge

### 容易混淆
- vs **Laser Cutting**：cold vs hot — waterjet has no HAZ and no material limit (composites, glass, stone); laser is faster, cheaper, a touch more precise; "heat-fearing goes waterjet, fast and cheap goes laser". The difference is heat effect and efficiency-cost.
- vs **Plasma Cutting**：both metal blanking — plasma is fast (thick carbon steel) with a clear HAZ; waterjet is slow, heat-free, cuts thick too but at dear machine hours; thick carbon goes plasma, precision and heat-sensitivity go waterjet. The difference is speed and heat.
- vs **Sawing**：jet vs teeth — band saws cut straight blanks fast and rough; waterjet does any contour + cold; straight rough blanks go to the saw, odd shapes and heat-sensitivity to the jet. The difference is contour capability.
- vs **Wire EDM**：both sell "no high-temperature softening" — wire EDM erodes by spark, cuts only conductive stock, holds straight edges and tighter precision, but is very slow and dear and leaves a recast layer; waterjet has no material limit and no HAZ, but its kerf tapers. Conductive precision work goes wire EDM; non-conductive, heat-fearing, large contours go waterjet. The difference is conductivity and precision.

### 选择题
Why do carbon-fiber laminate boards almost always waterjet rather than laser blank?
- A. Waterjets are cheaper than lasers
- B. Heat cutting ablates the resin and delaminates carbon laminates — the waterjet's cold cut produces no HAZ, leaving interlaminar strength intact
- C. Waterjet edges are smoother
- D. Carbon fiber is non-conductive, so lasers cannot cut it
答案: B
解析: Composites' lifeline is "heat" — the resin matrix degrades and delaminates hot, and cold cutting is the only safe way to keep the material's properties; waterjet's machine hours and abrasive outcost laser (A wrong), its taper and trail are actually worse (C wrong), and lasers can cut carbon fiber — heat damage is the obstacle, not conductivity (D wrong).

### 接下来学什么
- [[laser-cutting]] —— the hot-cutting world's contrast
- [[plasma-cutting]] —— thick carbon steel's fast answer
- [[abrasive-flow-machining]] —— same abrasive plus fluid, but it deburrs and polishes instead of cutting
- [[deburring]] —— burrs and post-treatment after a waterjet cut
- [[wire-edm]] —— the cold precision contrast for conductive stock
