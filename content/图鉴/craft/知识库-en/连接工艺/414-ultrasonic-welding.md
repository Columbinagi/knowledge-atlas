## 414. Ultrasonic Welding

- id: `ultrasonic-welding`
- 主题: `t4`

### 你可能会说

> Weld a plastic housing all round in a second — press the horn down.

### 是什么
Ultrasonic welding joins by solid-state bonding: ultrasonic-frequency mechanical vibration under pressure makes the joint faces rub and generate heat — the mainstay of plastics welding, and how battery tabs and electronics metal joints are made too. Here "ultrasonic" means mechanical vibration above ten or twenty thousand cycles per second (plastics welding commonly runs around twenty thousand, typical order of magnitude): the vibration is not the heat source; heat comes from friction at the interface.

### 别名
Ultrasonic welding、Ultrasonic fusion (the plastics trade's usage)、Ultrasonic metal welding、Ultrasonic plastics welding (plastics context)

### 正文分点
#### Principle
A transducer converts ultrasonic electrical power into mechanical vibration; the horn presses it into the work — the joint faces rub tens of thousands of times a second, friction heat locally melting the plastic (plastics version) or breaking oxide films to cold-weld metal (metal version); hold under pressure, cool, joined. Time runs in seconds, heat concentrates at the interface (the faces vibrate hardest) — "vibration friction + interface focus + mostly solid state" is its physical trio. Plastics weld by fusion (local melting); metals cold-weld (no melting, diffusion); two mechanisms under one name.
The vibration chain, one layer down: a generator turns mains power into an ultrasonic-frequency electrical signal, the transducer (a stack of piezoceramics) converts it into mechanical vibration at the same frequency, the booster amplifies the amplitude, and the horn drives the vibration into the work — the whole chain resonates; frequency and amplitude are set jointly by the transducer, booster and horn, so changing the horn changes the amplitude. Why heat favours the interface: of two plastic parts only the energy director's tip touches first, the contact area is small, ultrasonic energy concentrates into friction and stress, the tip reaches melting point first and the melt spreads; plastics conduct heat poorly, so heat cannot travel into the bulk — "interface melts first, bulk stays cool", which is exactly why it can weld a plastic housing that contains electronics. A horn a few millimetres from the joint is near-field welding; one tens of centimetres away that drives vibration through the part body is far-field, and only stiff amorphous plastics carry it.

#### What it makes
Plastics welding's mainstream: appliance housings, automotive interiors (clusters, door panels), filters, toys, medical housings — molded plastic parts need assembly and ultrasonic welding is the standard answer. Fine metal work: lithium battery tab stacks of aluminum/copper foil (the power cell's core operation), enameled-wire terminals, sensor leads. Volume: under a second per weld, automation-line friendly (the assembly line's standard fitting). Shape constraints: the horn is custom per part (one horn set per product) and the part must conduct vibration (large soft parts are hard).
The material map has soft spots: amorphous plastics (ABS, PC, etc.) carry vibration well and have a wide melting range — easiest to weld; semi-crystalline plastics (PP, PE, etc.) have a narrow melting point and low melt viscosity, needing higher amplitude and a shear joint to hold; glass-fibre filler eats vibration, and hygroscopic nylon must be dried before welding; dissimilar plastics depend on melting points and compatibility — too far apart, switch to adhesive bonding or mechanical fastening.

#### The horn is plastics ultrasonic welding's soul
Horns are custom-shaped to the part and must resonate at the ultrasonic frequency (or vibration efficiency collapses) — design and manufacture are ultrasonic's core cost: aluminum or titanium CNC plus frequency tuning. Change product, change horn (like changing a die). That makes ultrasonic fit "high-volume single assembly" — variant switching costs run die-class. "The horn IS the mold" is the key to its economics.
Two hard requirements: length designed to a half wavelength (the lower the frequency, the longer), and the clamp point on a node where amplitude is zero — clamp it wrong and the fixture eats the vibration, the horn heating and cracking itself; the face is shaped to the weld outline as a point, line, area or ring. Materials are mostly aluminium (light, easy to machine) and titanium (high acoustic intensity, wear-resistant); after CNC, measure the resonant frequency and tune by removing mass; face wear drifts the amplitude, so production re-measures amplitude periodically.

#### Joint design: energy directors and shear joints
The joint in plastics ultrasonic welding is a design item. The commonest is the energy director: a triangular ridge on one part so contact starts on a line — energy concentrated, fast melting; typically a few tenths of a millimetre high with a 60°–90° included angle (size set by design guides or trial welds per material and wall thickness — indicative), its volume matched to the melt needed for the joint — too small and it will not fill, too large and it flashes. For airtightness or strength, use a shear joint: a tongue on one part enters a groove in the other with a few tenths of a millimetre of interference at the side; vibration makes the walls rub and melt, the groove walls contain the melt, and cooling leaves a closed weld — semi-crystalline plastics and pressure-tight or sealing parts take this route, at the cost of higher tooling precision and pressure. There are also step joints that self-locate, ultrasonic staking (a plastic stud pressed into a rivet head) and ultrasonic insertion (a nut embedded in plastic).

#### Equipment and parameters: the amplitude–pressure–energy triangle
The machine is a generator, transducer, booster, horn, press mechanism, anvil tooling and controller; four process quantities are adjustable: amplitude, pressure, weld time (or energy) and hold time. Amplitude is a hardware property — changing it means changing hardware or a setting. Pressure decides whether the parts touch truly: too little and vibration cannot pass, the weld stays soft; too much and the parts distort, amplitude is absorbed; time and energy set total heat input, and hold time lets the melt set under pressure. Controllers offer three modes: time mode (simple, but mains voltage and horn temperature drift change the actual energy), energy mode (cuts off at a joule count, good batch consistency), and distance/collapse mode (welds to a set downward travel, controlling the stack-up). Typical magnitudes: 15–40 kHz (20 kHz commonest; small parts use 30–40 kHz for lower noise and damage), amplitude of tens of microns (indicative), pressure of a few bar to over ten bar (indicative), a weld of a few tenths of a second to one second (indicative). The anvil must support the back of the weld to shape — a part hanging free rings and wastes energy.

#### Typical defects
Over- and under-weld: energy mismatch — over-welding flashes and distorts plastic, crushing internals; under-welding joins weakly (one pull and it opens). White marks and cracks: vibration damaging the visible face (lower amplitude, add cushions). Foil tearing in metal welds: pressure too high or horn knurl wrong. Plastics tuning's three variables: energy/time, pressure, amplitude — lock the parameter window with "tensile tests + appearance" before production.
Read them by cause chain: too little energy, too little pressure, a discontinuous energy director → under-weld (breaks flat along the joint face, no fusion); too much energy, too long, too high amplitude → over-weld (flash, collapse out of tolerance, yellowing, crushed internals). White marks and cracks mostly come from vibration stress concentrating at sharp corners, gates and thin walls — lower amplitude, add cushions, round the corners; deep horn marks point to face shape and pressure. Leak-test airtight parts; a shear joint that leaks usually lacks interference or the groove was not filled. Metal welds have their own set: foil tearing (pressure too high, knurl too sharp), unbonded layers (too little energy, oil or oxide too thick), over-weld hardening and cracking, aluminium sticking to the horn. Before production, run a step test to set the window: raise energy step by step, find upper and lower limits by tensile/peel strength and cross-section; acceptance follows the process documents.

#### Ultrasonic metal welding: the battery tab's other logic
Power-cell tabs stack tens of aluminium or copper foils to carry current out. Thin foil stacks cannot be soldered (solder will not penetrate, interface resistance is high), and spot welding tends to spark and spatter between layers — ultrasonic metal welding is the mainstream answer: a knurled sonotrode presses on the stack, an anvil supports it, vibration rubs the foil interfaces, breaks the oxide films and brings metal faces into plastic contact, solid-state diffusion bonding them into one; the base metal does not melt (interface temperature far below melting — hence "cold welding"). The parameters are still amplitude, pressure and energy/time, but they act on layer count and total thickness: more and thicker foils need more energy and a stiffer anvil, or the surface bonds while inner layers delaminate. Quality is judged by peel strength, bonded area and the fusion pattern in cross-section; production uses destructive sampling plus appearance. Its strengths are exactly what a battery needs: no solder or flux (no contamination, low interface resistance), a small heat-affected zone (no damage to the electrode or separator) and vibration fatigue resistance; the limit is that the bonded area per weld is small — thick copper busbars go to laser welding.

#### Boundary: what this card covers
This card covers only the process family that joins workpieces by ultrasonic-frequency vibration under pressure: the plastics version's principle, material map, horn and joint design, parameters and acceptance, and the metal-foil version's battery-tab application. Large-section plastic parts go to [[hot-plate-welding]], mark-free transmission welding to [[laser-transmission-welding]], thin-metal spot joining to [[spot-welding]], continuous welding of thick metal to [[laser-welding]], and cold joining of dissimilar or heat-sensitive parts to [[adhesive-bonding]]; material removal goes to [[ultrasonic-machining]] and ultrasonic inspection to [[ultrasonic-testing]] — one "ultrasound", three different jobs: welding, machining, inspection.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Ultrasonic welding: the transducer delivers vibration and force through the horn onto the plastic parts, the energy director focusing friction heat into one body">
  <rect x="176" y="16" width="48" height="34" rx="4" fill="var(--gray-4)" opacity="0.5"/>
  <path d="M176 50 L224 50 L206 84 L194 84 Z" fill="var(--brand)" opacity="0.7"/>
  <rect x="182" y="84" width="36" height="40" rx="3" fill="var(--brand)" opacity="0.85"/>
  <rect x="150" y="124" width="100" height="18" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="150" y="142" width="100" height="18" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M170 142 h60 v4 h-60 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M150 160 h100 v26 h-100 Z" fill="var(--gray-4)" opacity="0.35"/>
  <path d="M142 106 h12 M140 98 l8 8 -8 8" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <path d="M258 106 h12 M262 98 l8 8 -8 8" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="240" y="30">Transducer (ultrasonic)</text>
    <text font-size="12" x="228" y="74">Welding horn</text>
    <text font-size="12" x="260" y="152">Energy director</text>
    <text font-size="12" x="66" y="156">Two plastic parts</text>
    <text font-size="12" x="37" y="221.4">Solid-state, bulk unmelted: plastics welding's mainstay</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="256" y1="26" x2="226" y2="42"/>
    <line x1="262" y1="148" x2="232" y2="144"/>
    <line x1="86" y1="102" x2="136" y2="104"/>
  </g>
</svg>
```

### 一句话
The horn presses ultrasonic vibration onto the plastic joint faces, the energy director focusing friction heat — a weld all round in a second; the metal version consolidates by interface friction and plastic deformation, bulk metal unmelted.

### 使用场景
**什么时候用**
- Plastics assembly welding: appliances, auto interiors, medical, toys (volume)
- Battery tabs' and enameled-wire terminals' metal lamination welding
- Sealing welds on plastic housings, connectors and sensor cases (shear joint for airtightness)
- Plastic stud staking and nut insertion (ultrasonic staking, insertion)
- Continuous sealing of film and tubing (roll welding)

**什么时候不用**
- Small batches, many variants — custom horn costs will not spread
- Large rigid parts — vibration will not carry; hot plate or vibration welding
- Primary structural welds — plastics' main structure goes to threaded inserts
- Assemblies with sensitive electronics that cannot take vibration — laser transmission or adhesive bonding
- Large pressure-tight welds in semi-crystalline plastics (PP/PE tanks, pipe fittings) — hot plate when ultrasonic cannot penetrate
- Thick metal and large copper busbars — ultrasonic suits thin foil only; laser or resistance welding

### 主线位置
当前: 1
标题: Ultrasonic welding flow
说明: Done in a second: press — vibrate — hold — release

1. Load and locate —— parts into the locating fixture
2. Press —— the horn descends to the work
3. Vibrate and weld —— ultrasound under pressure, faces fuse
4. Hold and cool —— vibration stops, pressure sets the weld
5. Release and check —— horn up, tensile sampling

### 容易混淆
- vs **Hot Plate Welding**：vibration heat vs contact conduction — ultrasonic's heat is local to the interface (fast, no bulk heating); hot plate presses the whole joint face onto a heated plate (large parts, large areas); "small fast parts ultrasonic, large parts hot plate". The difference is heat source and size range.
- vs **Laser Transmission Welding**：vibration vs laser — ultrasonic needs horn contact (custom shapes); laser transmission passes light top-to-bottom contact-free (flexible for complex shapes); volume simple parts go ultrasonic, complex parts go laser. The difference is contact and horn cost.
- vs **Ultrasonic Machining (344 related entry: ultrasonic erosion)**：same ultrasound, utterly different mechanism — welding joins by vibration friction; machining (see [[ultrasonic-machining]]) removes material by abrasive impact; one joins, one cuts. The difference is process purpose.
- vs **Resistance Spot Welding**：both are metal joining — spot welding melts a nugget with contact resistance heat (base metal melts); ultrasonic consolidates the interface by vibration friction and plastic deformation (base metal stays solid); multilayer foils and copper-to-aluminium favour ultrasonic, thick plate goes to spot welding. The difference is heat source and melting.

### 选择题
Power-cell tab stacks (copper/aluminum foil) join by ultrasonic metal welding rather than soldering. The key advantage?
- A. Ultrasonic equipment is cheaper
- B. Solid-state cold welding with no solder — no low-melting alloy or flux residue, the foil layers metallurgically bonded, low resistance and vibration-proof
- C. Ultrasonic is slower and more careful
- D. Soldering cannot join aluminum
答案: B
解析: Battery joints demand "low resistance + vibration-proof + no contamination" — solid-state welding introduces no solder interface or flux, the ideal form of an electrical joint; soldering can join aluminum but interface resistance and reliability suffer (D partly true but not the key), and ultrasonic runs in seconds (C backwards).

### 接下来学什么
- [[ultrasonic-machining]] —— ultrasound's other face: machining, not welding
- [[adhesive-bonding]] —— plastics joining's other road: adhesive bonding
- [[laser-transmission-welding]] —— non-contact plastics welding: laser transmission
- [[hot-plate-welding]] —— large-section plastics: hot plate welding
- [[spot-welding]] —— thin metal: resistance spot welding
