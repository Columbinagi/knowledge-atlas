## 536. Laser Transmission Welding

- id: `laser-transmission-welding`
- 主题: `t5`

### 你可能会说

> No weld mark allowed on the visible face — laser-weld it from inside.

### 是什么
Laser transmission welding passes a laser through the laser-transparent upper plastic, absorbed by the laser-absorbing lower plastic and turned to heat, fusing the two from within — a mark-free, fume-free, non-contact plastic "hidden weld". It works only when three things hold at once: the upper layer lets the laser through, the lower layer turns that light into heat, and the two parts stay in contact at the interface — miss one and the heat never lands where it should.

### 别名
LTW、Through-transmission laser welding、TT LW、Infrared transmission welding (same band family)

### 正文分点
#### Principle
The upper plastic is "transparent" to the laser (near-infrared — ordinary plastics pass it naturally); the lower is doped with an absorber (carbon black or specialty dye); the laser crosses the upper layer to the interface — the lower absorbs and melts instantly, conduction melts the upper's contact face, and the two fuse; clamping pressure keeps contact and they cool as one. "Heat generated from inside" is the fundamental divide from hot plate welding (external conduction): the weld hides in the interface — zero appearance trace, no flash, no vibration (precision internals unharmed).

Near-infrared passes plastics because unfilled or lightly filled thermoplastics absorb and scatter little in this band; carbon black and absorbing dyes absorb strongly and turn the light into heat on the spot. Absorption stays in a very thin layer at the lower part's surface (absorption depth from tens of micrometres to a few tenths of a millimetre, order of magnitude) and the heat sits at the interface — the physical basis of "heat generated from inside".

The interface heats until the lower layer melts; conduction brings the upper's contact face to weld temperature, the two layers' molecular chains diffuse and entangle across the interface, and on cooling the interface disappears. Clamp pressure holds the layers together and squeezes melt across the full weld width; if the clamp is short the seam is "joined here, open there". Heat forms only in the narrow interface zone, so the heat-affected zone stays small and warpage low; the price is two hard constraints — the optical path and the material pairing.

#### What it makes
Appearance and precision plastic parts: automotive tail lamps and headlamps (traceless visible face — hot plate's upgrade replacement), electronic housings (waterproof seal welds — phone and watch case sealing lines), medical devices (clean and particle-free — fluid filters, sensor housings), sensor packaging. "The weld follows any curve" (the head scans the path — free complex contours) is its flexibility edge over hot plate (plate shaped per part); "no particles, no smoke" admits it to cleanrooms. Materials: upper transparent, lower absorbing — same base material with different dosing; both layers meltable (thermoplastic).

In cars that means lamp assemblies (a clear PC or PMMA lens over a black housing) and camera or radar sensor housings; medical and microfluidic parts value the particle-free, adhesive-free process — a clear cover over a black substrate fits the transmitting/absorbing pairing exactly. It suits thin-to-medium section overlaps, and robots or galvo scanners trace three-dimensional weld paths.

#### The "transparent + absorbing" pairing is its threshold
The upper must pass the laser: carbon-black filled, heavily glass-filled, high-crystallinity materials transmit poorly — upper material is constrained; the lower must absorb: doped with carbon black (a black weld — where appearance matters, switch to transparent absorbing dyes, dearer). Formulation and weld window are designed together — "material choice is process choice" is LTW's entry gate, and why it carries "one more material-management job" than hot plate.

Transmission is a veto: carbon black absorbs almost everything, glass fibre and talc scatter light away (worse as loading rises), white pigments and foam cells scatter too; the upper layer is therefore limited to unfilled or lightly filled PC, PMMA, PA, PP, PE, ABS. For the lower layer carbon black is the cheapest absorber at a fraction of a percent to about one percent by weight (order of magnitude); it blackens the weld, so under a clear cover a dark line shows — switch to a near-infrared absorbing dye (nearly colourless, expensive) or hide the weld behind a rib. Same base material with only the absorber changed is best; dissimilar materials differ in melting point and compatibility and lose interface strength. The absorber sets melt depth and the scorch window, so any material or colour change means re-qualifying the window.

#### Lasers and scanning modes
Semiconductor lasers dominate plastic welding (near-infrared 808, 940 and 980 nm are common options, order of magnitude) — the wavelength matches common absorbers and efficiency is high; fibre lasers (around 1070 nm) offer more power for large parts and high speed. Spots come as points or lines: a point spot with a galvo is flexible, a line spot evens out long straight seams; defocus sets spot size and is the third knob beyond power and speed.

Scanning modes split four ways: contour welding steps point by point along the seam — the commonest, with free curves; quasi-simultaneous welding sweeps the galvo rapidly back and forth over the whole seam so it heats almost at once, with less warpage; simultaneous welding illuminates the whole seam in one shot — fastest cycle, dedicated tooling; mask welding forms complex patterns through a mask in a single exposure. Tooling needs clamping and a transparent pressure pad (glass or clear plastic). Near-infrared is invisible and powerful, so equipment needs guarding, interlocks and eye protection matched to the laser class.

#### Key parameters and typical magnitudes
Figures below are typical magnitudes (indicative); the material datasheet, machine manual and process card govern.
- Wavelength: semiconductor lasers commonly 808, 940, 980 nm; fibre lasers around 1070 nm (indicative).
- Upper-layer transmission: the higher the better; industry practice wants well above half (indicative).
- Absorber loading: a fraction of a percent to about one percent in the lower layer (indicative).
- Weld line width: order 1–3 mm; melt depth a few tenths of a millimetre (indicative).
- Laser power: tens to a hundred watts for small parts, hundreds of watts for large (indicative).
- Scan speed: fractions of a metre to several metres per minute in contour welding (indicative).
- Clamp pressure: order 0.1–1 MPa (indicative).
- Interface gap: contact to within tens of micrometres (indicative).
- Cycle time: seconds to tens of seconds for small parts; a few to a dozen seconds for lamps (indicative).

#### Tuning the process window
Start from energy: line energy (J/mm) is roughly power divided by (scan speed × spot size) — essentially the coupling of power, speed and spot; too little under-welds, too much scorches, degrades or blisters. Hence the "power — speed — clamp" tuning triangle: the first two govern heat input, the third governs whether heat gets across.

Sequence: set the power range for the material (absorber, upper thickness and colour) → set clamp and contact → fix spot and defocus, then sweep power–speed combinations → set hold, cooling and cycle time. Judge by fracture melt depth and width, tensile-shear or peel strength, and leak tightness. The boundaries are concrete: low power or too-fast scan under-welds; high power or too-slow scan scorches; too little clamp leaves patchy virtual welds; too much clamp indents, squeezes melt out and flashes. Any change of material, colour or machine means re-qualifying the window.

#### Joint design and tooling
The basic joint is a lap: the upper layer over the lower, weld lines along the overlap edge; butt joints are awkward (the beam must reach the interface and the absorbing layer is hard to place), so laps with ribs dominate. The lower part gets raised ribs (weld ribs) that concentrate pressure and energy, rib width matched to weld-line width; leave room for displaced melt (flash grooves) or it lifts the layers or flashes onto the visible face.

Upper thickness is a compromise: too thick and energy never reaches the interface, too thin and the visible face scorches. Put the clamping face on non-visible upper areas, or press through a transparent pad (glass, clear plastic). Sealing welds must close: too much spot overlap at corners scorches, too little leaves a gap; differential expansion and cooling shrinkage bring warpage and residual stress — compensate with ribs, post-weld ageing or annealing.

#### Typical defects
Under-weld: too little absorber or laser power low (weak tensile — delaminating fracture). Burn and degrade: absorption or power excessive (yellow, carbonized weld). Virtual weld (poor contact): clamp force short or weld line width insufficient. Under-weld from poor transmission: upper filler too thick or dense. Tuning is the "power — speed — clamp" triangle; strength judged by tensile tests and fracture melt depth.

Sort defects into four buckets: material (transmission, absorber, contamination and moisture) — light (power, speed, spot) — pressure (clamp, contact) — cooling (hold, cooling). Bubbles usually come from interface moisture, release agent or entrained air; flash means pressure too high or no room for melt; a grey-dark line through the weld is the carbon-black layer showing under the clear top; warpage comes from uneven cooling shrinkage. The most insidious is "looks perfect, not welded" — being traceless is an advantage and a trap; appearance cannot replace fracture and tensile checks.

#### Inspection and acceptance
First articles check three things: appearance (no scorch, no flash, no visible dark line), dimensions, seal. Destructive sampling runs tensile-shear or peel tests — a parent-material fracture means full fusion, a clean separation along the interface is a virtual weld; cross-sections show melt depth, width and voids. Sealing parts get pressure-decay or helium leak tests, pressure vessels burst tests, with criteria per drawing, datasheet and customer specification. Log power, speed, clamp pressure and displacement curves; lock parameters, confirm first article, then patrol.

#### Boundaries
This card covers laser transmission welding of thermoplastics only (material pairing, equipment, window, defects, acceptance). Metal laser welding is [[laser-welding]], hot plate welding [[hot-plate-welding]], ultrasonic welding [[ultrasonic-welding]], adhesive bonding [[adhesive-bonding]], upstream moulding [[injection-molding]], and integral two-shot parts [[two-shot-molding]]; thermosets cannot be melt-welded — use adhesive or mechanical joining.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Laser transmission welding: the laser passes through the transparent upper plastic, absorbed by the lower and turned to heat, fusing the two at the interface">
  <rect x="96" y="92" width="210" height="34" rx="3" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="96" y="126" width="210" height="34" rx="3" fill="var(--brand)" opacity="0.7"/>
  <path d="M196 126 h84 v10 h-84 Z" fill="var(--orange)" opacity="0.9"/>
  <path d="M188 30 L196 128 M212 30 L204 128 M236 30 L228 128" stroke="var(--orange)" stroke-width="1.8" opacity="0.85"/>
  <rect x="180" y="16" width="60" height="16" rx="3" fill="var(--gray-4)" opacity="0.5"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="256" y="26">Laser sweep</text>
    <text font-size="12" x="316" y="110">Transmits</text>
    <text font-size="12" x="316" y="150">Absorbs</text>
    <text font-size="12" x="150" y="188">Interface weld (traceless)</text>
    <text font-size="12" x="60" y="221.4">"Transparent + absorbing" pairing is the gate</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="320" y1="104" x2="288" y2="108"/>
    <line x1="320" y1="148" x2="288" y2="146"/>
  </g>
</svg>
```

### 一句话
The laser crosses the transparent top, turns to heat in the absorbing bottom — fused from within, the visible face untouched.

### 使用场景
**什么时候用**
- Seal welds demanding a traceless face: lamps, electronic housings, wearables
- Clean, particle-free medical and food-contact parts
- Complex curved weld paths (the laser roams freely)
- Microfluidic chips and sensor packages
- Clear covers over black bases in two-colour assemblies
- Precision parts with sensitive internals (no vibration, flexible lines)

**什么时候不用**
- Large thick sections (laser penetration is limited — hot plate)
- Pairs where the upper cannot transmit (heavy glass fill, carbon black — vibration weld)
- Ultra-low-cost lines (equipment above hot plate)
- Thermoset plastics (they cannot be melt-welded)
- Dissimilar materials too far apart in melting point and compatibility (interface strength drops)
- Parts that cannot be clamped in the fixture (clamping is the premise of fusion)

### 主线位置
当前: 1
标题: LTW flow
说明: Light passes in — absorption heats — fused and sealed

1. Pair materials —— confirm upper-transmitting, lower-absorbing
2. Clamp —— layers mated, frame pressure on
3. Laser scan —— the beam traces the weld path through the top
4. Fuse —— lower melts, conduction melts the upper's face
5. Cool and inspect —— hold and cool; seal and tensile checks

### 容易混淆
- vs **Hot Plate Welding**：internal heat vs conducted heat — LTW generates heat inside the interface (traceless, particle-free, free paths, dear equipment); hot plate conducts from outside (economical, flash, plate shaped per part); "traceless precision laser, economical large-part hot plate". The difference is heat source and weld appearance.
- vs **Ultrasonic Welding**：vibration vs light energy — the horn contacts and vibrates (fast, custom horns, stresses); the laser is non-contact (precision internals unshaken); "parts with sensitive internals avoid ultrasound". The difference is contact.
- vs **Vibration (Friction) Welding**：friction heat vs light heat — vibration welding rubs the two parts together (large parts, 3D seams, but flash and debris); LTW is non-contact and debris-free (but needs the transmitting pairing). The difference is heat source and cleanliness.
- vs **Adhesive Bonding**：self-fusion vs glued — laser welding is parent-material fusion (no third phase, solvent-proof); adhesive introduces a glue layer (any material pair, but aging and heat limits); "same thermoplastic goes laser, dissimilar goes glue". The difference is the joining essence.

### 选择题
A smartwatch case's waterproof seal weld chooses LTW over hot plate. The soundest reason pair?
- A. Laser welding needs no clamping
- B. Precision components sit inside — hot plate's whole-body heat and vibration would harm them; the laser heats only the weld line, non-contact and vibration-free, and the seal can follow any curve
- C. Laser welding has no material limits
- D. Hot plate cannot seal
答案: B
解析: "Sensitive internals + sealing + appearance" promotes "local heat, non-contact" to the key requirement — exactly LTW's signature; clamping is still required (A), the upper must transmit (C backwards), and hot plate seals fine (D wrong).

### 接下来学什么
- [[hot-plate-welding]] —— the economical contrast: hot plate welding
- [[laser-welding]] —— the metal laser-welding contrast
- [[ultrasonic-welding]] —— the fine-part welding contrast
- [[two-shot-molding]] —— moulding route for transmitting/absorbing two-colour parts
