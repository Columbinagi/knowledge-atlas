## 532. Hot Plate Welding

- id: `hot-plate-welding`
- 主题: `t5`

### 你可能会说

> A tail-lamp assembly's big cross-section — one touch of the plate, one press.

### 是什么
Hot plate welding presses an electrically heated plate against both plastic parts' joint faces, melting their surfaces, then withdraws the plate and presses the parts together under hold to fuse them — the fusion mainstay for large and irregular-section plastic parts, the industrial standard for pipes and coolant tanks.

It is one large family of thermoplastic fusion: no adhesive, no filler rod, just the parent melted to the same depth on both sides, so the joint is homogeneous with the parent. Ultrasonic and vibration welding heat by friction, laser transmission by absorbing transmitted light — the unique point here is "a plate shaped to the weld contour that melts both end faces at once, across their whole area".

### 别名
Hot melt welding、Hot tool welding、Heated plate welding、Butt fusion (pipe-trade slang)

### 正文分点
#### Principle
The heated plate sits between the two parts' end faces; both faces melt against it at once; the plate withdraws and the ends press together fast — the molten layers' molecules diffuse and entangle, and the joint solidifies into one body under hold. Four parameters decide quality: plate temperature, contact time, changeover speed and joining pressure — changeover must be fast (mate before the melt chills), pressure is staged (low against the plate to prevent squeeze-out, high at joining for fusion). The pipe trade runs dedicated "socket/butt fusion" machines (the field standard of PP/PE pipeline construction — the code process for gas and water line connections).

Heat comes from contact conduction: at the moment of touching, the true contact points are few, the plastic surface softens first and spreads under low pressure; only as the contact area grows does the melt layer grow steadily — so contact pressure is not optional: it sets how well the faces seat and how thick the melt becomes. Once the melt reaches the set depth, changeover begins: the plate leaves and the two molten faces mate within seconds; the melt is squeezed out into a bead, the chains on either side of the interface diffuse and entangle, and the interface gradually disappears. Diffusion needs temperature and time — the hotter the melt and the longer the hold, the closer the interface strength comes to the parent; then hold and cooling solidify it.

Beyond the four main parameters there are two hidden variables: melt depth (temperature times time, in practice usually read as displacement) and hold-cool time. Changeover speed is the harshest: the melt skins over and cools in air; be slow and diffusion cannot happen, leaving a cold weld.

#### What it makes
Fusion of large and complex sections: automotive tail-lamp assemblies (lens + housing — the classic hot-plate line), coolant expansion tanks, pipe runs (PP/PE socket and butt — municipal pipelines welded in the field), washer drain assemblies, energy-storage housings. Geometric freedom: the joint face can be any planar contour (the plate is shaped to it), better suited to large sections than ultrasonic's horn contact limits; material range: polyolefins (PP, PE) run smoothest. "Large section + regular mating face + medium/large batches" is its home ground.

Towards NEV three-electric parts its place becomes clearer: battery-pack upper covers, energy-storage housings and coolant bottles are all "large planar contour + airtight requirement + medium batch", exactly inside its shape domain. The material spectrum follows the weld requirement: PP and PE weld best; PC, PMMA and ABS serve lamp lenses; PA welds but must be dried first; PVC has poor thermal stability and decomposes easily, so adhesive bonding or socket fusion is preferred. The more filler, the harder — glass fiber does not participate in fusion and raises melt viscosity.

#### The strength view of filler-free fusion
Hot plate welding is "self-fusion of the parent" — joint strength reaches a good share of the parent (close to the bulk when the weld zone melts fully under sound design), introducing no third material (no adhesive layer, no filler rod) — plastic pipe's long-term pressure rating depends on this "homogeneous joint". The weld zone's weak points are "incomplete fusion" (cold welds — the two layers never fully diffused) and "overheat degradation" (plate too hot, chains scission, yellowing) — the temperature-time match is the quality core.

In magnitude terms, the short-term tensile strength of PP and PE butt joints often reaches 80–90% of the parent (illustrative); long-term strength depends on creep and slow crack growth — the value of a homogeneous joint is that stress does not concentrate at the interface, not that the weld beats the parent. Glass-filled grades must be reckoned separately: fibers do not cross the interface and the melt is viscous, so joint strength often falls to around half the parent (illustrative); do not carry parent strength over to the weld. The bead counts too: it is a stress-concentration notch, but keeping a moderate bead adds load-bearing area — in practice keep the root bead and trim only the visible face.

#### Key parameters and typical magnitudes
The following are typical magnitudes (illustrative); the material data sheet, the machine's process card and the pipe construction procedure govern:
- Plate surface temperature: polyolefins (PP/PE) about 190–230 °C; PC and ABS engineering plastics about 230–280 °C (illustrative).
- Single-side melt depth: 1 mm to a few mm (illustrative), set by wall thickness and weld requirement; pipes scale with wall thickness.
- Contact time: seconds to tens of seconds, longer for thicker walls (illustrative).
- Changeover time: automated lines usually within seconds; pipe butt fusion is harsher, within about ten seconds (illustrative).
- Contact pressure: low, a fraction of the joining pressure, just enough to seat the melt (illustrative).
- Joining pressure: on the order of 0.1 to a few tenths of a megapascal, by projected area and machine capability (illustrative).
- Hold and cooling: seconds to tens of seconds, on the order of the melt layer thickness (illustrative).
- Plate temperature uniformity: face-to-face spread within a few kelvin (illustrative), otherwise melt depth varies.

#### Process window and equipment
The setup main line is the four-piece set of "temperature — time — pressure — changeover": first set the plate temperature window by material grade, then contact pressure and melt depth (controlled by displacement or time), then measure changeover time and joining pressure, and finally set hold and cooling. The window has three boundaries: a too-thin melt leaves the interface under-diffused (cold weld, flat fracture); a too-thick melt squeezes out excess material, wastes length and fattens the bead, and thin-wall parts may collapse; a too-high temperature degrades the melt — yellow and brittle.

Equipment splits into two families. Pipe field work uses hydraulic butt-fusion machines: first face both ends with a milling cutter — stored plastic oxidizes and contaminates its surface, so without milling the bond will not hold — then insert the heater plate, withdraw, and hydraulically butt. Production lines use hot-plate welders: servo or pneumatic open/close, forming plates made to the weld contour, multi-station rotary tables to raise cycle time, and a plate face coated with PTFE or glass cloth to prevent sticking. Advanced machines log a displacement-time curve, so melt depth is read directly from displacement — closer to the true melt amount than watching time alone.

Design work must leave three things: material room on both sides of the weld face (somewhere for the squeezed melt to go), locating features between the parts (a spigot or guide pins — misalignment means less effective weld area), and weld loss in the dimension chain (the welded length is shorter than nominal).

#### Reading typical defects
Cold weld (false weld): changeover too slow or pressure too low, so the melt layers never fuse (tensile failure separates flush along the seam — a flat fracture is the false-weld fingerprint); overheat degradation: plate temperature or time over the limit, the weld yellows and turns brittle; excess flash: joining pressure too high, melt expelled (big scars, weakened section); misalignment: poor registration. Acceptance for hot plate welding is "tensile/burst test + fracture examination" — the fracture morphology (ductile drawing versus flat brittle break) directly reflects fusion quality.

Attributing defects by "heat — changeover — pressure — cooling" is easier. Heat stage: plate temperature low or contact time short, melt depth insufficient and the interface survives — cold weld; plate temperature high or contact too long, material degrades, the weld yellows, smells and embrittles. Changeover stage: slow action skins the melt, and the two cold skins are trapped at mating — again a cold weld; wet or oily faces roll contaminants and bubbles into the melt. Pressure stage: too little joining pressure leaves the melt uneven and voids at the interface; too much squeezes the melt away, fattening the bead while the weld thins. Cooling stage: demoulding before the hold ends loads the joint in tension as it cools, leaving residual stress that later warps or cracks.

Two misdiagnoses are common: bubbles and voids are often blamed on low pressure, yet they mostly come from moisture in the material (PA and PC especially must be dried) or from contaminated faces; the whitish streaks beside the weld are melt-flow marks, and should be judged together with the fracture and leak tests. Hot plate weld defects are generally not reworkable — rewelding means cutting out the whole seam, so getting the parameters right the first time beats sorting afterwards.

#### Inspection and acceptance
Acceptance has three layers: appearance checks whether the bead is uniform and continuous and whether there is scorch or short melt; dimensions check overall length, flatness and misalignment; performance checks sealing and strength. Sealed parts such as lamp assemblies and coolant bottles get air or water leak tests (pressure-decay method, criteria per the product standard and customer specification); pressure pipes get strength and tightness tests per the construction procedure, plus destructive sampling — tensile, back-bend and fracture examination. The fracture remains the most direct criterion: ductile drawing and failure on the parent side mean fusion went through; flush separation along the seam with a shiny break is a cold weld.

On production lines, watch the first-off part and every material change: plate temperature drift, coating wear and fixture looseness all shift melt depth.

#### Boundary
This card covers only hot plate welding of thermoplastics (including pipe socket and butt fusion). Small fine welds belong to [[ultrasonic-welding]], traceless internal fusion to [[laser-transmission-welding]], cold joining to [[adhesive-bonding]], and the upstream of plastic forming to [[injection-molding]] and [[extrusion]]. Thermoset plastics and thermoset composites cannot be fusion welded — use adhesive bonding or mechanical fastening.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hot plate welding: the heated plate sits between two plastic parts' faces, both melting simultaneously; the plate withdraws and the ends press together fast to fuse">
  <rect x="56" y="96" width="120" height="44" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="224" y="96" width="120" height="44" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="186" y="58" width="28" height="120" rx="3" fill="var(--brand)" opacity="0.8"/>
  <rect x="170" y="96" width="16" height="44" fill="var(--orange)" opacity="0.85"/>
  <rect x="214" y="96" width="16" height="44" fill="var(--orange)" opacity="0.85"/>
  <path d="M286 30 A56 56 0 0 1 306 76" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="282" y="20">Heated plate</text>
    <text font-size="12" x="46" y="88">Plastic part 1</text>
    <text font-size="12" x="316" y="88">Part 2</text>
    <text font-size="12" x="120" y="164">Melted face</text>
    <text font-size="12" x="23.8" y="221.4">Withdraw and press fast: a slow changeover is a cold weld</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="292" y1="26" x2="232" y2="48"/>
    <line x1="140" y1="158" x2="168" y2="144"/>
  </g>
</svg>
```

### 一句话
The plate melts both faces at once, withdraws, and the parts press together — the fusion mainstay of large-section plastics.

### 使用场景
**什么时候用**
- Large-section plastic butt joints: lamp assemblies, coolant bottles, pipe modules
- Municipal pipeline field joints (PE/PP butt fusion — the code process)
- Automated weld stations on medium/large lines
- NEV three-electric housings (large flat face + airtight + medium batch)

**什么时候不用**
- Small fine welds (ultrasonic is faster)
- Parts that cannot take whole-body heating distortion (laser transmission welding)
- Dissimilar plastics (melting points and compatibility clash — glue or mechanical instead)
- Parts needing a traceless look with no flash to trim (laser transmission welding)
- Thermoset plastics and thermoset composites (cannot be fusion welded)
- Heavily glass-filled parts whose weld is a primary load path (strength discount, needs dedicated validation)

### 主线位置
当前: 1
标题: Hot plate flow
说明: Touch — changeover — press; speed decides all

1. Clamp and align —— both parts into the welding fixture
2. Melt on the plate —— faces touch the plate, melt layers form
3. Fast changeover —— plate out, parts mate quickly (against cold welds)
4. Press and cool —— high pressure fuses, hold while cooling
5. Inspect —— tensile test and fracture check

### 容易混淆
- vs **Ultrasonic Welding**：whole-face contact vs horn vibration — hot plate suits large sections of any contour (plate shaped to the face); ultrasonic suits small fine parts (horn resonance limits); "large parts hot plate, small parts ultrasonic". The difference is part size and section complexity.
- vs **Laser Transmission Welding**：contact vs non-contact — hot plate clamps both parts (visible squeeze-out); laser transmission melts internally, top transmits bottom absorbs (no external trace, free contours); "economical hot plate, traceless laser". The difference is weld appearance and equipment investment.
- vs **Vibration Welding**：conduction vs friction heat — vibration welding generates heat by friction (no plate dwell, deep fast melts); hot plate conducts (even temperature, stable on irregular sections); "deep cavities vibrate, thin flanges plate". The difference is the heat source.
- vs **Hot-gas Welding**：hot plate contacts the parent and self-fuses without filler; hot-gas welding heats the faces with a hot gas stream and adds a filler rod, a manual or semi-automatic repair process. Both use heat, but the joint differs: one self-fuses, the other carries filler.

### 选择题
Why do automotive tail-lamp assembly lines (lens + housing) generally choose hot plate welding over ultrasonic?
- A. Hot plate welding is quieter
- B. Tail lamps are large-section, complex-contour parts — the plate can be shaped to the contour and weld the whole face at once; ultrasonic horns need resonance design and struggle to cover large sections
- C. Hot plate welds are always the strongest
- D. Ultrasonic cannot weld PC
答案: B
解析: "Large section + complex contour" jams ultrasonic's horn-resonance logic — hot plate's "contour-customized heating face" fits exactly; PC can be ultrasonically welded but with heavy attenuation (D), both processes reach design strength (C), and noise is secondary (A).

### 接下来学什么
- [[ultrasonic-welding]] —— the small-part contrast: ultrasonic welding
- [[adhesive-bonding]] —— the cold-joining alternative: adhesive bonding
- [[laser-transmission-welding]] —— the traceless internal-fusion contrast: laser transmission welding
- [[extrusion]] —— the upstream of pipes and profiles: extrusion
