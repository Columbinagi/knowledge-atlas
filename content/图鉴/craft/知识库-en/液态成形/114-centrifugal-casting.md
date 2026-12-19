## 114. Centrifugal Casting

- id: `centrifugal-casting`
- 主题: `t1`

### 你可能会说

> A tube's bore needs a core? Just spin it out.

### 是什么
Centrifugal casting pours metal into a mold spinning at high speed, using centrifugal force to fling the liquid metal against the mold wall where it solidifies — a specialist for tubes and rings, gaining a hollow bore with no core at all.

In centrifugal casting the spin does three jobs at once: filling, feeding shrinkage and skimming dross off — the most fundamental split from gravity-fed casting processes.

### 别名
Centrifugal pouring、Rotary casting

### 正文分点
#### Principle
The mold spins about its own axis; metal poured in is flung against the mold wall by centrifugal force, solidifying as it rotates into a tube or ring — the bore needs no core: it is a free surface "spun out" by rotation, while slag and gas, lighter than melt, are displaced toward the inner surface and simply machined off afterwards. That is centrifugal casting's unique logic: one force fills the mold, densifies the metal and "auto-skims" the dross. By axis direction: horizontal (tubes) and vertical (rings, bushings).

Put numbers on the force: at radius r the liquid metal feels a centrifugal body force of ρω²r per unit volume; radial pressure builds up along the radius and peaks at the mold wall — that pressure is the feeding force, freezing the outer ring first and the inner ring last. Engineering practice describes spin intensity with the equivalent gravity multiple G = ω²r/g, which in rpm form runs about G ≈ n²D/1790 (n in rpm, D the mold bore in metres; a dimensional approximation, indicative). Typical magnitudes are a few tens of g (indicative).

Horizontal and vertical differ in more than the product. A horizontal axis leaves gravity perpendicular to it, so gravity sags the free surface into an eccentric bore of roughly g/ω²: for a φ200 mold at 500 r/min that is about 28 g equivalent and some 3.6 mm of eccentricity (calculated, indicative) — which is exactly why horizontal tube bores must keep a machining allowance. A vertical axis keeps radial pressure even but stacks a pressure head along the height: the taller the part, the higher the pressure at the bottom and the worse the feeding at the top, so vertical machines suit short rings, bushings and gear blanks.

#### What it makes
The home ground of rotationally symmetric tubes, rings and bushings: iron water pipes, cylinder liners, roll shells, bearing bushes, bronze sleeves, stainless tube blooms, bimetallic roll claddings. Length and diameter can run large (meters-long pipe) with a wide wall range. Dense structure is its signature — under centrifugal pressure, shrinkage and gas are pressed out or flung to the bore, giving pressure-tight tubing. Accuracy is typically a few tenths of a millimeter; the bore is a free solidified surface, the OD takes the mold material's finish. Batches from one-offs to full production lines.

#### How spin speed and peripheral speed are set
What really needs controlling is the peripheral speed of the mold wall, not the rpm: v = πDn/60 — at one peripheral speed a large diameter runs at low rpm and a small diameter at high rpm, so "how many rpm" cannot be compared across parts and must be converted to the wall. The procedure is to fix the lower limit that guarantees filling and soundness from alloy, wall thickness and bore, then check the upper limit against segregation and machine risk, and take the window between; there is no unified tabulated value (sources differ), so the shop's process document rules.

Each side of the window has a price: too slow and the metal is not flung out — the bore forms badly and wall thickness variation plus gravity eccentricity show up; too fast and gravity segregation is amplified (especially in leaded and tin-bearing copper alloys) while vibration and power rise, so "just enough" wins. Speed must also match the pouring rhythm: when casting tubes horizontally the ladle travels along the axis, and its speed, flow rate and spin together set wall uniformity; an interrupted pour leaves a helical or ring ripple on the bore.

#### Mold and coating
The mold is not always metal: high-volume pipe and liner lines use steel or cast-iron metal molds (water-cooled outside, the tube can even be pulled hot), while one-off large pipe uses sand or resin-sand linings. A metal mold conducts fast and can be reused, at the cost of a strong chill and demanding coatings; a sand lining is cheap and gives way better, at the cost of being rebuilt every part and one grade less consistent — same centrifugal part, one outside looks turned and the other sandy, and the mold material is the root.

Before pouring the wall is cleaned, preheated and coated: the coating isolates the metal, helps release and tunes heat transfer — thick coats hold heat for thin walls, thin coats cool fast for heavy sections; a damp coat releases gas and is a top source of subsurface porosity, while a patch that spalls off drags and scores. A mold lives through cycles of heating, cooling and scouring; wall cracking, ovality and bearing wear all write their error into the casting, so the wall is measured and dressed periodically — when wall thickness varies, suspect the mold first.

#### Three centrifugal variants
The word covers three processes, and the test is who defines the bore: in true centrifugal casting the cavity axis coincides with the spin axis and the bore is a free surface — tubes, cylinders and bushings are this kind; semicentrifugal casting also spins about the part's own axis, but the cavity is formed by the mold and the spin only raises density — wheels, hubs and gear blanks take this route; centrifuging arranges several small cavities around a central pouring cup and uses the spin to distribute the metal, good for many small bushings and bearing shells poured at once.

The line "no core needed" holds only for true centrifugal casting; in classification terminology the centrifugal-pouring branch means the multi-cavity distribution process specifically (centrifuging).

#### Bimetallic cladding is its signature trick
Pour the outer alloy, then the inner before it fully solidifies (or bond by centrifugal pressure) — the two metals metallurgically join at the interface. Rolls, bimetallic cylinder liners, wear-clad pipes are made this way; other casting processes struggle to do it: centrifugal force presses the two liquid metals tightly together and shoves the interface oxide film aside. Sometimes the choice of centrifugal casting is not for shape at all, but for this cladding.

Interface quality is set by the pour interval: outer alloy first, then the inner one while the bore has a solidified shell of some thickness and the core is still liquid, so the inner pour remelts the interface skin and the two bond metallurgically; too short an interval mixes them, too long oxidizes the interface and drops bond strength. The window follows the outer material, wall thickness and cooling capacity, fixed by trial pours and interface metallography (specific values not published).

#### Where it lands on cars and NEVs
The most direct landing point in the NEV industry is the engine cylinder liner: hybrids and range-extender models still carry an ICE, and liners mostly start as centrifugal-cast grey iron, alloy iron or ductile iron blanks; an aluminum block with pressed-in iron liners is a mature solution, and a bimetallic liner makes the wear-resistant inner layer and the strong outer layer in one centrifugal pass, with the bore then honed ([[honing]]) to a plateau texture. A pure-electric platform has no engine, so liner demand follows the hybrid and range-extender mix — the boundary to straighten out before reading this line.

#### Typical defects
Inner-surface inclusions: light slag and gas flung to the bore stay there if not cleaned — inspect the bore first. Segregation: alloy elements unevenly distributed radially (density difference) — watch for it in thick-wall alloy tubes. Cracks: mold cooling too fast or spin stopped too early. Wall thickness variation: unbalanced rotation or off-center pouring. Read defects by "are they circumferentially symmetric" — centrifugal defects carry rotation's symmetry.

A few more frequent shapes. Cold shuts and misruns: low pouring temperature, an interrupted pour or too little spin freezes the metal before the wall, leaving a rounded seam on the bore. Chill (white iron) on an iron skin: too strong a metal-mold chill turns the surface hard and brittle, chipping the cutting tool. Bore ripples: a discontinuous pour or uneven launder travel leaves a helical or ring texture. Gravity segregation concentrates heavy elements such as lead and tin radially; ovality and wall thickness variation come not just from gravity eccentricity but from mold ovality, rotating unbalance and off-center pouring — measure wall thickness at several points around the circumference and look for broken symmetry.

#### Quality and acceptance
Acceptance splits by part type: pipes take a hydraulic or air pressure test plus wall thickness and bore inspection; liners take bore size and cylindricity, hardness and metallography; bimetallic rolls take outer-layer hardness uniformity and the bond zone. The bore is a free surface, so wall thickness distribution is measured on first-off and after a tooling change — never inferred from the OD alone.

#### Scope boundaries
This card covers only the centrifugal-fill line. Mold hardware belongs to permanent mold casting ([[permanent-mold-casting]]), long-bloom comparison to continuous casting ([[continuous-casting]]), and other filling forces to low-pressure casting ([[low-pressure-casting]]), high-pressure die casting ([[high-pressure-die-casting]]) and vacuum suction casting ([[vacuum-suction-casting]]); internal cores to core-making ([[core-making]]); bore finishing to turning ([[turning]]), boring ([[boring]]) and honing ([[honing]]); stress relief to [[stress-relief-annealing]]; inspection to radiography ([[radiographic-testing]]), ultrasonic testing ([[ultrasonic-testing]]) and leak testing ([[leak-testing]]). Spinning also spins, but it is solid-state forming ([[spinning]]) and not this card.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Centrifugal casting: metal poured into a fast-spinning mold is flung by centrifugal force against the mold wall and solidifies into a tube, the bore needing no core">
  <circle cx="172" cy="112" r="74" fill="var(--gray-4)" opacity="0.35"/>
  <circle cx="172" cy="112" r="74" fill="none" stroke="var(--border)" stroke-width="2"/>
  <circle cx="172" cy="112" r="56" fill="var(--surface)"/>
  <circle cx="172" cy="112" r="62" fill="none" stroke="var(--orange)" stroke-width="13" opacity="0.85"/>
  <circle cx="172" cy="112" r="52" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 4"/>
  <path d="M262 40 A100 100 0 0 1 296 96" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M296 96 l-8 -2 M296 96 l0 -9" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="256" y="30">Mold spinning fast</text>
    <text font-size="12" x="248.2" y="120">Metal flung to the wall</text>
    <text font-size="12" x="120" y="212">Bore = free surface (no core)</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="250" y1="114" x2="214" y2="118"/>
  </g>
</svg>
```

### 一句话
Spinning centrifugal force flings metal against the mold wall to solidify — the tube's bore is born hollow, and the core is saved.

### 使用场景
**什么时候用**
- Rotationally symmetric tubes, rings and bushings: pipes, cylinder liners, bearings, rolls, rollers, tube blooms
- Pressure-tight tubes wanting dense structure — no core, bore built in
- Bimetallic parts: wear-resistant outside with tough inside, or conductive outside with wear-resistant inside
- High-volume pipe and liner lines — tooling and equipment only amortize once the pace is high enough

**什么时候不用**
- Non-rotational shapes — centrifugal force only helps axisymmetric parts
- Parts with a precision bore — the bore is a free surface finished by machining
- Very thin-wall small parts — spin-system vibration and balance control do not pay
- Tube ends with bells, flanges or bosses — centrifugal only yields a round cylinder; shaped ends need a core ([[core-making]])

### 主线位置
当前: 1
标题: Centrifugal casting process flow
说明: Rotation spans pouring to solidification; spin speed is the core parameter

1. Mold preparation —— clean the tube mold, coat it, mount it on the spinner
2. Spin up —— the mold accelerates to working speed, rotation stable
3. Pour —— metal flows evenly along the launder, flung to the wall
4. Spin and solidify —— rotation held until fully solid; slag and gas drift to the bore
5. Stop and extract —— slow and stop, pull the tube out and clean the bore

### 容易混淆
- vs **Sand-cast tubes**：where the bore comes from — sand casting props the bore with cores, paying in cost and accuracy; centrifugal spins the bore out, dense and core-free. Both make tubes, but pressure-tightness and structure favor centrifugal. The difference is bore formation and density.
- vs **Continuous casting**：both yield long blooms — continuous casting pulls constant-section strand from a mold, a metallurgical plant's making stage; centrifugal is one mold, one part, freer in section and length. The difference is production mode (continuous pulling vs piece-by-piece) and product form.
- vs **Vacuum suction casting**：both "naturally dense in-mold" — suction draws metal into the cavity by negative pressure, suiting small copper-alloy bushings; centrifugal flings with positive force. The difference is the drive and the part size.
- vs **Permanent mold casting**：both commonly use metal molds — permanent mold casting feeds metal into the cavity by gravity, the shape set entirely by the mold; centrifugal casting fills by spinning force with a free-surface bore. The difference is filling force and where the bore comes from.

### 选择题
Why does centrifugal casting gain a hollow bore with no core?
- A. A foam pattern vaporizes, leaving the bore
- B. Under centrifugal force the metal solidifies against the mold wall; the region near the axis naturally stays hollow
- C. The machine has a built-in vacuum pump evacuating the center
- D. The sand core is shattered by the spinning
答案: B
解析: Spinning presses the liquid metal against the wall; only the outer ring of metal remains, and the free surface at the center solidifies into the bore; lighter slag and gas float to the bore and are cut away (the very source of its density). Vaporizing patterns are lost foam's mechanism (A), vacuum is suction casting (C).

### 接下来学什么
- [[continuous-casting]] —— the other long-bloom route; see how continuous pulling works
- [[rolling]] —— cast blooms usually roll next
- [[vacuum-suction-casting]] —— another powered fill: pressure difference as the driver
- [[permanent-mold-casting]] —— the same metal-mold family, filled by gravity rather than spin
- [[honing]] —— where a liner bore goes from free surface to plateau texture
