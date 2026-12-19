## 116. Continuous Casting

- id: `continuous-casting`
- 主题: `t1`

### 你可能会说

> Tens of thousands of tonnes a day at the steel plant — the caster pulls without stopping.

### 是什么
Continuous casting pours molten metal into a water-cooled mold without pause, withdrawing the strand as it solidifies — the product is not parts but constant-section blooms; the source operation of modern steel and aluminum processing. The section is set by the mold, and length is limited only by cutting and line layout, so the product is material, not parts.

### 别名
Strand casting、Continuous pouring、Con-cast bloom production

### 正文分点
#### Principle
Melt flows from the tundish through a submerged entry nozzle into the copper water-cooled mold, where a shell of solidified metal forms against the walls; withdrawal rolls pull the shelled strand down at a matched rhythm, and water sprays give secondary cooling until the core fully freezes; the strand is cut to length. The whole system is a dynamic balance — "pouring above, pulling below, solidifying while moving" — the solidification front (sump depth) must stay stable; mismatched speed and cooling means a breakout.

The steady-state causality is worth unpacking: shell thickness grows roughly with the square root of solidification time, so a faster casting speed leaves the strand less time in the mold and a thinner shell at mold exit; a shell too thin cannot hold the ferrostatic pressure of the liquid core — it bulges, or even breaks out — while one too thick leaves the sump too deep, so the core is still liquid when the strand is straightened. Casting speed is therefore not an independent knob: it must be balanced against superheat, secondary cooling water and mold heat transfer. What the floor calls constant casting speed is really keeping the sump end pinned at its set position.

Why copper, and why oscillate: copper conducts heat fast, pulling the steel's heat out quickly to freeze a shell; but the shell sticks to the wall, so the mold oscillates at small amplitude and high frequency, using negative strip (the mold moving down slightly faster than the strand, so the shell slides relative to the wall) to release it, while mold flux seeps into the gap to lubricate. The flux floats on the meniscus and does four jobs at once — insulation, sealing against air and reoxidation, absorbing floating inclusions, and lubricating the shell. Without this pairing, continuous casting can neither pull nor pull well.

#### What it makes
The product is stock, not parts: blooms, slabs, rounds and near-net shapes (beam blanks); steel is the giant, with mature aluminum and copper lines too. Constant section, very long lengths (cut to any size), dense structure and uniform composition (electromagnetic stirring homogenizes further). It does not chase part accuracy — rolling, forging and machining handle that; it chases metallurgical quality and throughput: one caster yields thousands of tonnes of bloom a day, a scale all batch casting combined cannot reach.

Sections follow downstream demand: billets and rectangular blooms feed sections, bar and wire; slabs feed plate and hot-rolled coil; rounds feed tube rounds or forgings; beam blanks deliver a cross-section close to the final product. The scale is "metre-size section, hundred-metre length" — slabs around 150–250 mm thick and over a metre wide, billets around 100–200 mm square (typical magnitudes, varying with product and caster); casting speed around 1–2 m/min on slabs and higher on small billets (typical magnitudes), with a single caster capable of a million tonnes a year.

Near-net-shape casting (thin-slab and strip casting) pulls casting and rolling closer together, saving part of the reheating and roughing.

#### Where it sits in the process chain
Continuous casting is the boundary between materials plants and parts plants: upstream furnaces deliver liquid steel, the caster turns it into regular blooms; downstream rolling mills work blooms into plate and sections, and machine shops cut parts from them. Read the chain and the point is clear: bloom quality (segregation, inclusions, surface cracks, inner porosity) sets the ceiling for everything after — defects in the bloom ride into the steel, and no part plant can remove them later.

Zoom the chain out once more: ironmaking or scrap → steelmaking furnace → secondary metallurgy → continuous casting → rolling or forging → parts. Continuous casting is the last station of the liquid and the first of the solid: refining upstream decides how clean the steel is, and solidification here decides whether that cleanliness survives — reoxidation or slag entrainment in the tundish or mold wastes all the refining effort.

It swept away ingot casting plus primary rolling in the second half of the twentieth century because one heat became one long strand, skipping ingot casting, stripping, reheating and primary rolling, and winning on yield and energy (industry-level statement; the numbers vary widely with grade and line). Hot strands can also go straight to rolling or into the reheating furnace, saving one more reheat.

#### Key parameters and the process window
The operating window is bounded by a few quantities: superheat (how far the melt sits above the liquidus) is usually held within tens of K (typical magnitude 15–30 K) — too much superheat coarsens columnar grains (long grains growing from the wall toward the center) and worsens centerline segregation, too little freezes the nozzle and destabilizes the meniscus; secondary cooling water is set per grade and section (typical magnitude around 1 L per kg of steel) — too much cracks the shell, too little bulges it; casting speed is tied to section and grade, slabs typically around one to two metres per minute with small billets higher.

Mold oscillation and mold flux together set lubrication and heat transfer: amplitude of a few millimetres at a frequency of well over a hundred cycles per minute (typical magnitudes), with enough negative-strip time to release the shell without tearing it. Flux is chosen for grade and speed — low viscosity at high speed, while peritectic steels (a class with unusual solidification shrinkage) need heat transfer controlled against longitudinal cracks. These knobs interact: raise the speed and the shell thins and the mold heat load rises, so secondary cooling, flux and meniscus control must follow. The floor discipline is constant speed, constant level, constant secondary cooling — level fluctuation kept to a few millimetres (typical magnitude), because a big wave drags flux into the steel.

#### Typical defects
Surface longitudinal and transverse cracks: uneven mold cooling or speed fluctuation. Bulging: a shell too weak for the ferrostatic pressure bulges outward. Centerline porosity and segregation: under-fed at the sump end — porous centers, elements enriched mid-thickness. Slag entrapment and pinholes: mold powder carried in or poor deoxidation. Judgment relies on macro-etch, ultrasonics and sulfur print — bloom inspection is already finishing-and-inspection territory.

A breakout is the accident unique to continuous casting: the shell tears near mold exit and liquid steel runs out, wrecking equipment. The signs are a sudden drop in mold level and abnormal withdrawal resistance and heat flux; the causes usually lie in a shell too thin (speed too high, superheat too high, unsuitable flux heat transfer) or in a misdirected nozzle jet washing the wall. Prevention rests on stable level and speed, plus matching mold taper and oscillation parameters.

Several more defects to recognize: rhomboidity — a billet section turning diamond-shaped, often from uneven mold cooling or misaligned foot rolls; transverse cracks — often in the straightening zone, where shell temperature falls into the brittleness range and straightening strain is applied; centerline segregation and porosity — under-feeding at the solidification end, which soft reduction (a small reduction at the solidification end to compact the core) and final electromagnetic stirring target; slag entrapment and large inclusions — from level fluctuation or a wrong nozzle immersion depth. Read them in order: macro-etch for macrostructure and segregation, sulfur print for sulfur distribution, ultrasonics for internal defects, metallography for inclusions and grains.

#### Levers of quality control
Continuous-casting quality comes down to four levers: clean steel — secondary metallurgy, tundish covering flux, submerged entry nozzle and shrouded pouring to prevent reoxidation and slag entrainment; stability — constant speed, constant level and constant secondary cooling to pin the sump end in one place; solidification structure — electromagnetic stirring breaks up columnar grains and eases segregation, while soft reduction compensates end shrinkage; equipment precision — mold taper, roll and foot-roll alignment, oscillator accuracy. Quality is not sorted out by final inspection; it is stabilized by these levers.

#### Scope: what this card covers
This card covers the principle, process window, quality levers and defect recognition of continuous casting. Rolling the bloom into stock belongs to [[rolling]]; the centrifugal route to long stock belongs to [[centrifugal-casting]]; low-pressure, counter-pressure and die casting of near-net parts belong to their own cards. NDT methods and acceptance for defects belong to [[ndt-overview]] and [[ultrasonic-testing]], while macro-structure and inclusion analysis belong to [[metallographic-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Continuous casting: melt flows from the tundish into the water-cooled mold, a shell freezes on the surface, and the strand is withdrawn downward with spray secondary cooling">
  <path d="M150 12 h100 v10 h-100 Z" fill="var(--gray-4)" opacity="0.3"/>
  <rect x="160" y="22" width="80" height="14" fill="var(--orange)" opacity="0.9"/>
  <path d="M162 36 h76 v30 q0 4 -4 4 h-68 q-4 0 -4 -4 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <rect x="176" y="36" width="48" height="30" fill="var(--orange)" opacity="0.9"/>
  <path d="M180 66 h40 v96 q0 5 -5 5 h-30 q-5 0 -5 -5 Z" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
  <rect x="184" y="70" width="32" height="92" fill="var(--orange)" opacity="0.35"/>
  <g fill="var(--brand)" opacity="0.6">
    <circle cx="128" cy="110" r="2"/><circle cx="136" cy="124" r="2"/><circle cx="272" cy="110" r="2"/><circle cx="264" cy="124" r="2"/>
  </g>
  <path d="M200 172 v18 M194 184 l6 8 6 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="254" y="18">Tundish · metal</text>
    <text font-size="12" x="252" y="54">Water-cooled mold</text>
    <text font-size="12" x="96" y="98">Spray cooling</text>
    <text font-size="12" x="240" y="150">Solidified shell</text>
    <text font-size="12" x="222" y="200">Strand withdrawn</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="140" y1="102" x2="152" y2="106"/>
    <line x1="240" y1="146" x2="218" y2="146"/>
  </g>
</svg>
```

### 一句话
Melt in continuously, strand out continuously, solidifying on the move — the product is blooms, not parts: the steel plant's first operation.

### 使用场景
**什么时候用**
- The production source of bulk metals: bloom supply for steel and aluminum plants
- Constant-section, super-large-volume stock: feedstock for sections, plate, bar and wire
- Metallurgical products with systematic demands on composition uniformity and density
- Integrated mills tying steelmaking to rolling capacity: the caster turns furnace steel straight into the rolling mill's standard stock
- Lines feeding continuous rolling or hot charging: hot blooms go straight on, saving one more reheat

**什么时候不用**
- Part-level production — the caster makes blooms, not parts; rolling, forging and cutting follow
- Small batches, many varieties, varying sections — batch casting fits better
- Labs and prototyping — a casting line is a nine-figure investment
- Blanks for very thick sections or forgings with extreme core demands — usually ingot casting plus forging; centerline quality is harder to control in continuous casting
- Complex, near-net-shape cast products — die casting, investment casting and the like own that ground

### 主线位置
当前: 1
标题: Continuous casting process flow
说明: Unlike batch casting, pouring, withdrawal and solidification run as one continuous stream

1. Receive melt —— furnace steel arrives in the tundish, distributed to strands
2. Mold solidification —— steel enters the water-cooled copper mold, a shell freezes on
3. Withdraw and spray —— strand pulled down continuously, sprays cool it to a solid core
4. Cut to length —— the strand cut to order by torch or saw
5. Inspect and hand over —— surface check and NDT, blooms sent to the rolling line

### 容易混淆
- vs **Semi-continuous casting**：both "pour while pulling" — semi-continuous stops at a set length (common for large aluminum and copper ingots), while continuous casting runs in principle without end. The difference is continuity and product scale.
- vs **Centrifugal casting**：both yield long tubes/blooms — centrifugal is one mold per piece with free sections; continuous pulls constant sections at orders-of-magnitude higher efficiency. The difference is production rhythm and section flexibility.
- vs **Rolling**：adjacent operations, not substitutes — casting changes state (liquid to solid), rolling deforms stock into shape; bloom quality is rolling's precondition. See the division and the confusion disappears.
- vs **Ingot casting**：both make stock, but ingot casting pours one ingot per heat in batch and needs stripping, reheating and primary rolling; continuous casting pulls without end and feeds rolling directly, winning on yield and energy. The difference is continuity and whether primary rolling is needed.

### 选择题
What do centerline porosity and segregation in a cast bloom mean for downstream parts?
- A. Nothing — rolling presses all defects away
- B. Internal bloom defects stay in the rolled stock; the ceiling for part quality is set by the bloom
- C. They only affect the caster, not the steel
- D. Crop the head and tail and they are gone
答案: B
解析: Rolling can weld some porosity but cannot remove segregation or inclusions — metallurgical defects travel down the chain, so quality is gated at the source; cropping only removes defects in specific zones (D), and "pressing everything away" is a myth (A).

### 接下来学什么
- [[rolling]] —— the bloom's next stop: rolled into stock
- [[centrifugal-casting]] —— the other long-bloom route; compare batch vs continuous
- [[ultrasonic-testing]] —— how internal bloom defects are found
- [[metallographic-analysis]] —— macro and micro views of the cast structure
