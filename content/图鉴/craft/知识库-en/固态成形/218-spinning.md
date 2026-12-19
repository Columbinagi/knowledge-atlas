## 218. Metal Spinning

- id: `spinning`
- 主题: `t2`

### 你可能会说

> A several-meter head with no giant press — spin it out slowly.

### 是什么
Metal spinning mounts sheet or a tubular blank on a rotating mandrel and squeezes it round by round with a roller, making the material flow over the mandrel into shape — dedicated to thin-wall revolved parts; heads, lamp shades, wheel rims and missile bodies are its classics.

### 别名
Metal spinning、Hand spinning (the manual origin)、Spin forming、Flow forming (the thinning variant's cousin term)

### 正文分点
#### Conventional versus shear spinning: where the line runs
The two are not different machines but two feeding logics on the same spinning machine. In conventional spinning the roller-to-mandrel gap is larger than the wall, so the material is not thinned — it contracts circumferentially and hugs the mandrel round by round, which is why the blank's outer rim tends to buckle. In shear spinning the gap is smaller than the wall: the roller rolls the material thinner and longer along the meridian, and the wall follows the gap and the geometry.

Three questions decide the route: must the finished wall be thinner than the blank, must strength come from work hardening, must the inner form copy the mandrel exactly? If all three are yes, shear spinning. If only the outer shape matters, the wall stays as-is and the part is wide and shallow, conventional spinning is simpler. Shear spinning itself splits into two: shear forming for cones and heads, flow forming for tubes such as wheel rims and gas-cylinder liners.

#### Principle
The blank spins with the mandrel at speed while the roller feeds along its path, herding the material onto the mandrel face little by little — the metal version of throwing pottery. Conventional spinning (no thinning): the material contracts circumferentially, wall thickness roughly unchanged, sheet becoming cone or cylinder. Shear (power) spinning (with thinning): the roller's infeed exceeds the gap, rolling the material thinner and longer, wall thinning by the sine law (cone wall = sheet × sine of half-angle). Spinning's essence is "local, continuous deformation" — at any instant only the small patch under the roller deforms, so forming force is far below integral drawing: big parts on small machines.

Unfold the causal chain: roller and blank touch only across a narrow contact band, and the deformation zone stays near that band, so the instantaneous forming force is far below integral forming; the material is rolled over and over, its grains stretch along the circumference and the meridian, building a fibre structure that follows the revolved surface. Friction heat and deformation heat concentrate in the contact band, so even cold spinning has a local temperature rise that cannot be ignored — lubrication and feed speed must match it.

#### The sine law: wall thickness is calculated, not chosen
Shear spinning has a geometric constraint it cannot dodge: the material flows essentially along the meridian and barely moves radially, so the wall is set by the shape — a cone's wall equals the blank thickness times the sine of the angle between the cone face and the axis. The smaller that angle, the thinner the wall; to get a thicker wall at a given angle you cannot tune parameters, only change the blank or the process route.

Real walls wobble around the sine law: roller gap, springback, material pile-up and uneven feed all make spots thicker or thinner. Engineers describe each pass by its reduction — the larger the single-pass reduction, the more violent the deformation and the higher the cracking risk; when ductility runs short, split the work into more passes with annealing in between to reset work hardening. For one shape, the pass schedule for aluminium and for stainless steel is not interchangeable.

#### What it makes
The thin-wall revolved family: pressure-vessel heads (diameters to several meters), cookware, lamp shades, cymbals, gas cylinder liners, spun automobile wheel rims, missile bodies, fan cowls. Diameters from tens of millimeters to meters, walls from tenths to tens of millimeters (shear spinning). Accuracy: shear spinning's wall precision reaches hundredths of a millimeter, the inner surface copied from the mandrel — spun parts' signature is "uniform wall, precise inner form, high strength (work hardening plus sensible fiber direction)". Volume: from one-offs (the only tool is a mandrel — cheap) to automated mass production.

#### Pass schedules and the process window
The pass schedule is spinning's program: each pass thins the wall a little and pushes the shape a step closer to the mandrel, while fixing the start point, the feed direction, the feed per revolution and the inter-pass annealing. Too few passes and a single heavy reduction cracks the part; too many and work hardening accumulates while the surface is rolled over and over — it cracks anyway and the cycle time drags.

The window has several handles: feed per revolution too high leaves waves and pile-up, too low means excessive rolling passes and faster hardening; spindle speed is limited by the rim linear speed of a large blank; lubrication must keep a continuous film in the contact band to prevent sticking and scratching. For materials with poor room-temperature ductility, such as titanium and high-strength steel, the window moves to hot spinning — heat first, then spin, and temperature uniformity decides quality.

#### The "small machine, big part" ledger
To make a two-meter head: drawing needs a giant press and a full die set; spinning needs one spinning machine and one mandrel — forming force is distributed onto the roller's contact point. That is why spinning is irreplaceable for large-diameter thin-wall revolved parts: low tonnage, cheap tooling, and a product change is just a mandrel swap. The price is slow tempo (round-by-round), shapes limited to bodies of revolution, and material limits on heavy thinning.

#### Mandrel, roller and tailstock
The mandrel sets the inner form — and decides whether the part can come off at all. Accuracy, roundness and surface roughness of the inner form are all copied from the mandrel, so the mandrel is made to finished-part accuracy and hardened against wear; for closed-in parts (heads and bottle bodies with a narrow mouth and a wide belly) a segmented or collapsible mandrel is needed, or the part cannot be stripped. That decision belongs to process design, not to the shop floor.

The roller is the hand: its nose radius sets the contact area and the unit pressure — too small and it scores grooves, too large and it fails to press the wall home; two rollers working together cancel the radial force. The tailstock clamps the blank against the mandrel face: too little force and the blank slips and wrinkles, too much and a thin sheet is dented. CNC spinning turns these motions into a path program, with repeatability far above hand spinning.

#### Typical defects
Wrinkling and puckering: the blank's outer rim buckles in conventional spinning, folds rolled into the wall. Wall out of tolerance: shear spinning feed ratio off, thinning deviating from the sine law. Cracks: thinning past the material's limit or bad pass planning. Chatter marks: machine vibration or uneven feed, ring patterns on the surface. Poor mandrel contact: springback leaves a gap between inner form and mandrel. Sort defects by "thinned or not" first — wrinkles belong to conventional spinning; wall and cracks to shear spinning.

Match the defect to the parameter and the search has a direction: wrinkles — check tailstock force, feed ratio and whether a pass bites too hard; wall out of tolerance — check roller gap and mandrel contact; cracks — compute whether the single-pass reduction overran the material's ductility and whether an anneal was skipped; chatter — check spindle runout, machine stiffness and speed; poor contact — check springback and over-pressure. When several defects appear at once, fix the most upstream one first: with the pass plan wrong, later parameter tweaks only hide it.

#### Materials and what spinning does to them
The material map is broad: aluminium and its alloys, low-carbon steel, stainless steel, copper and brass, titanium and its alloys. Three things matter: room-temperature ductility, work-hardening rate, springback. Aluminium is soft and ductile — easy to spin but easy to scratch; stainless hardens fast and needs annealing between passes; titanium has low room-temperature ductility and heavy springback, so it mostly goes to hot spinning.

The material that comes out is not the material that went in: work hardening raises strength and lowers ductility, fibres run continuously along the revolved surface; residual stress is unevenly distributed, so later welding or machining distorts, and critical parts get a stress-relief anneal. For safety parts such as heads and cylinder liners, post-forming properties and non-destructive testing follow the applicable codes — the actual acceptance criteria rest with the standard and the design documents, and this card does not go into them.

#### Accuracy, springback and inspection
Accuracy has three layers: the inner form is copied from the mandrel, so the mandrel's accuracy is the ceiling; wall thickness is governed by gap and the sine law, with local deviations from springback and pile-up; roundness and coaxiality depend on machine stiffness, clamping and the tailstock. Springback is the thin-wall complaint — after unloading the outer surface springs back, leaving the wall thin and the fit to the mandrel poor; over-pressure, gap compensation or a post-spin sizing pass are the usual fixes.

Inspection follows the batch: one-offs use templates, calipers and ultrasonic thickness gauges, with heads measured on a grid of points to record the wall distribution; production parts use dedicated gauges or laser scanning against the model; surface cracks are found visually and by penetrant testing. The point is not an acceptable average wall but the thinnest spot and the wall-thickness spread — spun parts usually fail from the thinnest point first.

#### The family, and where this card stops
Spinning is a family, not one process: hand spinning is the ancestor, conventional spinning its mechanised version, CNC spinning hands the path to a program, shear forming does cones and heads, flow forming does tubes, hot spinning handles difficult materials; further out sit mandrel-less spinning and spin-turn combinations. Many names, one mechanism underneath: local, continuous deformation.

The boundary deserves a line too: this card covers how the part is formed, how passes are planned and how defects are read; strengthening mechanisms belong to the materials atlas (mat), servos and CNC controls to the automotive-electronics atlas (elec); the trade-off with deep drawing is in [[deep-drawing]], the division of labour with rolling in [[rolling]], and the borders with flanging and hydroforming in [[flanging]] and [[hydroforming]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Metal spinning: the sheet spins with the mandrel while the roller feeds round by round, pressing the material onto the mandrel's curved face into a thin-wall shell">
  <path d="M236 56 q54 34 54 76 q0 42 -54 76 v-24 q34 -26 34 -52 q0 -26 -34 -52 Z" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M96 158 h96 q42 -8 58 -44" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>
  <circle cx="150" cy="140" r="17" fill="none" stroke="var(--brand)" stroke-width="3"/>
  <circle cx="150" cy="140" r="3" fill="var(--brand)"/>
  <path d="M286 66 A62 62 0 0 1 302 106" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M302 106 l-8 -2 M302 106 l1 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="296" y="48">Mandrel (spin)</text>
    <text font-size="12" x="84" y="96">Roller (round by round)</text>
    <text font-size="12" x="120" y="176">Blank pressed to the curve</text>
    <text font-size="12" x="96" y="208">Heads, shades, rims: one mandrel, one shape</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="106" y1="100" x2="136" y2="108"/>
    <line x1="150" y1="172" x2="152" y2="160"/>
  </g>
</svg>
```

### 一句话
A roller presses the spinning sheet onto the mandrel round by round — small machines make large thin-wall revolved parts, and all the capability lives in the mandrel.

### 使用场景
**什么时候用**
- Large-diameter thin-wall revolved parts: heads, end caps, lamp shades, cookware, rims
- One-offs, small or medium batches — the mandrel is cheap and changeover fast
- Tubes wanting wall precision and work-hardened strength (shear spinning)
- Seamless thin-wall tubular parts: gas-cylinder and hydrogen-tank liners, wheel rims (shear or flow spinning)

**什么时候不用**
- Non-revolved shapes — spinning only does axisymmetric bodies
- Mass small parts — drawing or pressing runs far faster
- Thick walls or parts with big flanges and complex structure — spinning cannot do abrupt shape changes
- Parts needing local bosses, openings or non-axisymmetric structure — spinning only revolves about an axis

### 主线位置
当前: 1
标题: Spinning flow
说明: Herd the metal round by round; pass planning decides success

1. Mount the blank —— clamped between mandrel and tailstock
2. Spin up and set —— mandrel to speed, roller set to the start point
3. Spin pass by pass —— roller feeds along its path, material flows onto the mandrel
4. Shear-thin —— shear-spinning passes roll the wall down, thickness controlled
5. Trim and unload —— trim to size, release the part

### 容易混淆
- vs **Deep Drawing**：both hollow revolved parts — drawing forms a large area in one die stroke, fast at volume, non-revolved shapes OK; spinning forms locally round by round, cheap per piece, owns large-diameter thin walls. The difference is deformation mode, volume and the diameter ceiling.
- vs **Roll forming of rims**：wheel rims commonly go to shear spinning or rim rolling — spinning thins the whole body round by round; rolling expands the rim locally; the two are substitutes in the wheel industry. The difference is deformation location and equipment.
- vs **Manual sheet forming**：spinning is "mechanized herding" — the master craftsman's hand spinning is its ancestor; modern CNC spinning replaces feel with programs; hand work for samples, spinning for products. The difference is automation and consistency.
- vs **Turning**：turning cuts material away from a solid blank, wasting stock and cutting the fibre; spinning presses sheet or tube into shape, wasting almost nothing and keeping the fibre continuous around the revolved surface. Both make revolved parts — one subtracts, one forms.

### 选择题
Why is a two-meter pressure-vessel head usually spun rather than drawn?
- A. Spun surfaces are rougher and nicer
- B. Spinning distributes forming force onto the roller's contact point — small machines make big parts, and a mandrel is far cheaper than a drawing die set
- C. Spinning needs no material ductility
- D. Spinning can make square heads
答案: B
解析: Integral drawing of a large-diameter part needs a giant press and dear dies; spinning's local-deformation principle collapses the tonnage requirement, and changeover is just a mandrel — the economics behind choosing spinning for large, small-batch parts; spinning only does revolved bodies (D wrong) and still needs ductility (C wrong).

### 接下来学什么
- [[deep-drawing]] —— the counterpart choice at high volume
- [[rolling]] —— another revolved forming: rolling
