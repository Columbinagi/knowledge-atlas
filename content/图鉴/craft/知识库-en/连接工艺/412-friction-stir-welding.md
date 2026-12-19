## 412. Friction Stir Welding (FSW)

- id: `friction-stir-welding`
- 主题: `t4`

### 你可能会说

> An aluminum tank with zero porosity allowed — friction stir it.
> Why not fusion-weld the long seams of a battery tray? The tool only "stirs" — how is the strength enough?

### 是什么
Friction Stir Welding presses a spinning tool into the joint and stirs the metal together with friction heat — a solid-state weld: no melting, no porosity, the disruptor of aluminum welding. It belongs to the solid-state joining family — the base metal never melts; the parts bond through plastic deformation and interfacial metallurgical bonding — and the essential divide from fusion welding is whether a weld pool exists. A complete pass is built from three elements: rotation, plunge and travel.

### 别名
FSW、Friction stir welding、Solid-state friction welding (the broad family)、Solid-state welding (the parent class)

### 正文分点
#### Principle
The tool (a hard cylinder with shoulder and pin) spins fast and plunges into the seam; friction from shoulder and pin heats the aluminum to a thermoplastic state (soft, not molten); the pin carries plasticized metal from the advancing side to the retreating side — the tool passes and the metal cools and forges together behind it. The metal never melts — "solid-state joining" is the essential divide from fusion welding: no pool means no porosity, no solidification cracks, no alloy burn-off, with HAZ and distortion an order smaller. "Stir + solid state" is the whole physics.

The tool is a combination of three duties — heat, containment, stirring. The shoulder presses on the workpiece surface, generates most of the friction heat and caps the plasticized metal so it cannot escape; the pin enters the seam, breaks up the oxide film on the faying surfaces and carries material from one side to the other. Rotation plus travel produces two asymmetric sides: on the advancing side the material sees a higher relative speed, higher temperature and violent flow; on the retreating side the relative speed is low — the asymmetric distribution of tunnel voids and flash starts here. One pass has four stages — plunge, dwell, travel, retract — and quality must be read stage by stage.

The bond is not "sticking": the oxide films on both faying surfaces are sheared, broken and dispersed by the pin; fresh metal meets fresh metal under high temperature and forge pressure, and the plasticized metal undergoes dynamic recrystallization into a fine equiaxed weld nugget. Interface breaking, plastic flow and recrystallization together make a true metallurgical bond — FSW can weld "hard-to-weld" aluminum because it shatters the oxide film mechanically instead of burning it off with melting.

#### What it makes
Long straight and girth seams in aluminum, magnesium, copper: high-speed rail car panels, marine aluminum plate, rocket tank barrel girth seams, EV battery trays, water-cooled cold plates. Thickness a millimeter or two to tens (dedicated machines for thicker). Weld quality: strength to the parent's greater part, good sealing, low distortion, a regular fish-scale surface. Limits: only straight and regular curved seams (the tool must "walk the path"), an exit keyhole (a hole at the end — run-out tabs needed), bounded material hardness (steel tool life is the problem; titanium and nickel exist but with high thresholds). "Solid state + soft metals + regular seams" is its comfort zone.

The material palette is wider than fusion welding: aluminum (2xxx, 5xxx, 6xxx and 7xxx series, plus cast aluminum), magnesium and copper are mature; titanium, nickel and steel are possible but with high tool and process thresholds; dissimilar joints such as aluminum-steel and aluminum-copper are a research hotspot — FSW's low heat input makes the brittle intermetallic layer at the interface thinner, but "thin" is not "absent", and joint toughness remains limited (indicative). Joint types go beyond butt: lap, T-joints and corner joints are all done, and friction stir spot welding (FSSW) can replace resistance spot welding for spot connections; bobbin tools work from both sides and need no backing, which suits hollow extrusions. The thickness ceiling is set by pin length and machine rigidity.

#### Why it disrupts aluminum welding
Fusion welding aluminum's old triple curse: oxide film (Al2O3 hard to remove), porosity (hydrogen's solubility swings with temperature), hot cracks (a wide freezing range) — fusion-aluminum scrap rates and process difficulty were the trade's long pain. FSW skips melting and all three vanish; aluminum structures (rail, marine, aerospace) embraced it fast. "Not melting" retires a whole family of defects, not one parameter — a model case of process innovation: change the physics, not the settings.

Take the "triple curse" apart: the oxide film melts far above aluminum (Al2O3 around the 2000 °C magnitude), and if not removed it becomes slag inclusions or lack of fusion; hydrogen dissolves far more in liquid aluminum than in solid aluminum, so it precipitates as porosity on freezing; aluminum alloys freeze over a wide range and shrink a lot, so they are hot-crack sensitive. FSW creates no weld pool, so the first link of each causal chain never forms — not because the settings are better, but because the physical path is different. The price is that difficulty moves from "metallurgical control" to "fixturing and motion control": clamping, backing, zero gap and path accuracy are all still mandatory, and the equipment and tooling are not cheap.

#### Process Window and Parameters
The temperature window sits below the solidus: peak temperatures in aluminum FSW are commonly in the 400–500 °C magnitude (typical magnitude), so the metal is thermoplastic rather than molten. Heat input is roughly friction power divided by travel speed: higher rpm or slower travel means more heat input; too little gives insufficient flow (tunnel voids, lack of penetration), too much widens the softened zone and raises flash and distortion — the window is a "heat-input sweet spot", not "hotter is better". Main parameters:
- Rotation speed: commonly several hundred to two thousand rpm in aluminum (indicative); too low and plasticization is insufficient, too high and flash, surface gouging and tool wear climb.
- Travel speed: commonly in the 100–1000 mm/min magnitude (indicative); too fast invites lack of penetration and kissing bonds, too slow widens softening and distortion.
- Plunge depth and pin penetration: a short pin leaves the root unwelded, a long pin damages the backing, and a shoulder pressed too deep thins the section and makes flash.
- Shoulder tilt: a 2°–3° forward tilt (typical magnitude) lets the shoulder's trailing edge press down and forge the plasticized metal; too much tilt leaves gouging and flash.
The parameters are coupled: raising travel speed usually calls for raising rpm to keep heat input, and thick plate wants a larger shoulder and higher axial force; position control is sensitive to plate-thickness tolerance while force control is sensitive to fixture stiffness. The final window is set by trial welds plus metallography and mechanical testing, and is governed by the qualified welding procedure.

#### Joint Zones and Properties
Across the cross-section an FSW joint splits into four zones: the weld nugget, fine equiaxed grains from dynamic recrystallization (grains of a few to some ten micrometers, typical magnitude); the thermo-mechanically affected zone (TMAZ), sheared by the tool but not recrystallized, with elongated grains; the heat-affected zone (HAZ), heated only, where strengthening precipitates coarsen or dissolve into a "soft zone"; and the base metal beyond. Hardness often traces a "W": a softened valley on each HAZ flank and a higher nugget in the middle (typical distribution). Joint efficiency — weld strength over parent strength — is commonly in the 0.6–0.9 magnitude for 6xxx alloys (indicative), and artificial aging after welding can partly restore precipitation strengthening. Leak-tightness is naturally better than fusion welding — dense, pore-free metal, exactly why tanks and cold plates pick it; but a tunnel void or kissing bond vetoes it outright.

#### Tooling, Fixtures and Variants
The tool is FSW's "cutter" and also its cost boundary: hot-work tool steel (H13 class) for aluminum; cobalt- or nickel-based and tungsten-based alloys for copper and titanium; cubic boron nitride (PCBN) class superhard materials for steel, expensive and with life measured in meters (typical magnitude); tool wear is slow in aluminum — one tool can weld hundreds to thousands of meters (typical magnitude). Fixtures are the second lead: a backing plate takes the forge force and stops the root sagging, full-length clamping holds joint gap and mismatch near zero, and run-out tabs at both ends keep the plunge zone and the keyhole in scrap. Variants patch the weak spots: bobbin tools need no backing and weld hollow extrusions, stationary shoulders improve surface finish, and a retractable pin removes the keyhole.

#### Typical defects
Tunnel voids: plasticized metal flow insufficient, continuous or broken cavities inside the weld (X-ray or ultrasonic). Kissing bond (interface never stirred through): penetration too shallow — looks welded on top, the interface intact within; fatal in tension. Flash and burrs: shoulder pressure too high, metal squeezed out both sides. Keyhole: the end-of-pass hole (designed around with run-out tabs). FSW quality lives on "internal continuity" — X-ray and ultrasound are standard kit.

Three more common defects: lack of root penetration or lack of fusion — the pin is too short or the plate is out of tolerance, the root interface is never stirred through, and the fracture shows a flat "false weld" face; the S-line (oxide residue line) — the faying-surface oxide is broken up but not fully dispersed, lining up as a curved fine line through the nugget, a defect particular to aluminum FSW and a crack path when severe; surface gouging — too little heat input or plunge, leaving an unfilled groove behind the shoulder, the opposite of flash. Inspection has a classic blind spot: X-ray is sensitive to volumetric defects but not to planar interfaces such as kissing bonds and lack of fusion, where the metal is "touching but not bonded"; FSW inspection therefore often combines radiography, ultrasound and metallography. Acceptance covers four families — internal continuity, mechanical properties, leak-tightness and dimensions — with values per drawing and qualified procedure.

Boundary: this card covers FSW's physical mechanism, process window, joint structure, tooling and fixtures, defects and acceptance criteria; the triple curse of aluminum fusion welding belongs to [[mig-mag-welding]], other solid-state comparisons to [[diffusion-welding]], [[friction-welding]] and [[ultrasonic-welding]], and the spot-joining variant to [[spot-welding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Friction stir welding: the spinning tool plunges into the butt seam, the shoulder generating friction heat and the pin stirring the metal into a solid-state join">
  <rect x="70" y="130" width="130" height="22" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="200" y="130" width="130" height="22" fill="var(--bg-soft)" stroke="var(--border)"/>
  <circle cx="200" cy="112" r="34" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="192" y="108" width="16" height="34" rx="3" fill="var(--brand)" opacity="0.9"/>
  <rect x="186" y="40" width="28" height="62" rx="4" fill="var(--brand)" opacity="0.7"/>
  <path d="M252 66 A46 46 0 0 1 268 100" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M268 100 l-8 -2 M268 100 l0 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M322 141 h24 M336 133 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <path d="M178 152 q22 14 44 0" fill="none" stroke="var(--orange)" stroke-width="3" opacity="0.7"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="228" y="34">Tool (spinning fast)</text>
    <text font-size="12" x="248.2" y="112">Shoulder friction heats</text>
    <text font-size="12" x="96" y="188">The seam stirred solid</text>
    <text font-size="12" x="322" y="126">→ forward</text>
    <text font-size="12" x="60" y="221.4">No melting = no pores or cracks: why tanks pick it</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="246" y1="40" x2="216" y2="52"/>
    <line x1="256" y1="108" x2="232" y2="118"/>
  </g>
</svg>
```

### 一句话
The tool spins and stirs the metal into one — no melting, no fusion defects; aluminum welding's disruptor.

### 使用场景
**什么时候用**
- Volume aluminum long seams: rail car bodies, ship superstructures, battery trays, cold plates
- Tank girth seams demanding extreme weld reliability
- Aluminum structures wanting low distortion and low defect rates
- Continuous leak-tight welding of thin-wall hollow aluminum extrusions (bobbin tool or profile splicing)
- Long seams in copper, magnesium and other hard-to-fusion-weld metals (heat sinks, conductive parts)
- Exploratory joining of thin dissimilar-metal layers (aluminum-copper, aluminum-steel; needs procedure qualification)

**什么时候不用**
- Cramped sites (the tool needs rigid clamping and backing) — hand welding flexes
- High-hardness materials (regular steel) — tool life is uneconomic
- Complex 3D irregular seams — the path is constrained
- One-offs and small batches with short, variable seams — tooling and programming costs never pay back
- Very thin plate or abrupt thickness changes — fast heat loss and burn-through risk (indicative)
- Groove-and-filler joints or overall joining of high-hardness materials — FSW adds no filler and tool life forbids it

### 主线位置
当前: 1
标题: FSW flow
说明: Spin — plunge — travel; three factors set quality

1. Clamp and back —— rigid fixtures clamp, a stiff backing supports
2. Spin the tool —— speed set, shoulder touches the work
3. Plunge and travel —— the pin enters the seam, steady along the path
4. Forge solid —— plasticized metal cools and joins behind
5. Finish the keyhole —— run-out tab, then check internal continuity

### 容易混淆
- vs **MIG/MAG (aluminum)**：fusion vs solid — fusion aluminum's triple curse (oxide, pores, cracks) all bypassed by FSW; it wins efficiency and quality alike, but path and tooling are constrained; "fusion flexes, FSW delivers quality". The difference is melting and process limits.
- vs **Brazing**：parent plasticized metallurgically vs filler join — FSW weld strength reaches the parent's greater part; brazing is capped by the filler. The difference is bond mechanism and strength.
- vs **Friction Welding (inertia)**：same family, different form — traditional friction welding spins the whole workpiece (shaft butt joints: rod to rod); FSW stirs locally with a tool (plate seams); "spinning shafts go friction welding, plate seams go stir". The difference is workpiece form and relative motion.
- vs **Diffusion Welding**：solid-state both, different path — diffusion welding relies on atomic diffusion across the contact faces under high temperature and pressure, in vacuum with bulk heating, and suits dissimilar materials and complex shapes; FSW breaks the interface mechanically with a pin plus local plastic flow, is fast and heats only locally, but needs a tool that can "walk the path". The difference is the bonding driver and productivity.

### 选择题
Rocket tank barrel girth seams switched en masse from fusion welding to FSW. The key quality reason?
- A. FSW equipment is cheaper
- B. Solid-state joining never melts — fusion aluminum's porosity, hot cracks and burn-off simply do not exist in FSW, and weld reliability jumps
- C. FSW needs no fixtures
- D. The welds look nicer
答案: B
解析: A tank is a high-reliability vessel — "not melting" retires an entire family of fusion defects, the core logic of aerospace's switch; FSW's fixture and rigidity demands are high (C wrong), looks are a by-product not the reason (D), and the equipment is not cheap (A).

### 接下来学什么
- [[mig-mag-welding]] —— aluminum fusion welding's contrast
- [[ultrasonic-welding]] —— solid-state too, the plastics edition: ultrasonic welding
- [[friction-welding]] —— the family's whole-rotation version: friction welding
