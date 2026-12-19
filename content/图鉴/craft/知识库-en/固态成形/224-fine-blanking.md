## 224. Fine Blanking

- id: `fine-blanking`
- 主题: `t2`

### 你可能会说

> A gear plate's cut face must be all burnish, burr-free — fine blanking.

### 是什么
Fine blanking is precision blanking under a triaxial compressive state created by a stinger (V-ring) force plate and counterpunch force, separating the sheet with an extremely small clearance — a 100% burnished cut face and dimensional accuracy good enough for mating parts straight off the press; gear plates, pawls and precision shims come from it. Its value is not speed of cutting but a part ready off the press — milling, grinding and the whole deburring line disappear.

### 别名
Precision blanking、FB fine blanking、Fineblanking with V-ring、V-ring clamping fine blanking

### 正文分点
#### Principle
Ordinary blanking's cut face carries a fracture band; fine blanking suppresses tearing with three means: first, the V-ring force plate — a plate with a V-shaped stinger bites into the sheet first, clamping the material near the edge laterally; second, counterpunch force — the ejector presses the sheet hard against the punch from behind; third, minimal clearance — punch-die clearance is only a few tenths of a percent of sheet thickness (an order below ordinary blanking). The material, compressed throughout, is "squeezed" apart by the dies rather than "torn" — an all-burnished, perpendicular cut face. "Triaxial compression suppresses tearing" is fine blanking's entire secret.

#### Zones of the cut face and the crack path
A blanked cut face runs from rollover through burnish band and fracture band to burr. Ordinary blanking separates by cracks that start at the upper and lower cutting edges and run toward each other along the maximum shear stress: with a suitable clearance the two cracks meet mid-thickness, leaving a short burnish band and a fracture band that takes most of the depth; with too much clearance the cracks miss each other, the face shears first and tears after, leaving a secondary-shear step.

Fine blanking cuts that path off at the source: the V-ring plate clamps the material beside the edge laterally and the counterpunch pins the sheet against the punch face, so hydrostatic pressure in the separation zone rises and tensile stress is pushed down; crack opening is restrained, the material separates more by plastic shear, and the burnish band can stretch from about a third of the depth in ordinary blanking to nearly the full depth. Lose the clamp and the face falls straight back to ordinary blanking.

#### How the three forces divide the work
A fine-blanking press is normally triple-action: the main slide supplies the blanking force, the plate supplies the V-ring clamping force, and the counterpunch cylinder supplies the counterpunch force. The three do not move in step — the plate lands first, bites in and clamps the sheet, the counterpunch then builds up and pins the sheet to the punch face, and the main slide cuts last. Get the sequence wrong and the cut starts before the clamp has bitten, which is a triple-action press doing an ordinary blanking job.

In magnitude, the common industry rule of thumb is a plate force of roughly 30–50% of the blanking force and a counterpunch force of roughly 10–20% (indicative; it varies with thickness, material and die, and press selection follows the force-travel curve and the die design file). The thicker or harder the stock, the higher the plate share; too little counterpunch force leaves rollover uncorrected, too much raises friction and die wear. These are magnitudes, not standard values — setting is always judged by the trial cut's face.

#### The V-ring: teeth, layout and press marks
The V-ring is fine blanking's first hand: its V-shaped teeth bite into the sheet face first, lock the material outside the cutting edge laterally, and close off a pressure zone around the edge. Tooth parameters — height, pitch, V angle, distance from tooth to cutting edge — follow thickness and contour, with tooth height in the fraction-of-a-millimeter to just-over-a-millimeter range (indicative, per the die design); thin stock and small parts often use a single or double ring, and the ring has to stand back where the contour is narrow so teeth and edge do not interfere.

The press mark must fall on the scrap side — once it reaches the part face it is a cosmetic defect and an assembly interference, so the strip layout must leave the mark zone to scrap and carrier. A mark that is too deep is a direct signal of excessive plate force, showing as visible dimples or even collapsed thin walls; a mark too shallow fails to bite and the fracture band returns. Mark depth is the most direct setting observable, more telling than the pressure gauge.

#### Clearance, cutting edges and the die
Clearance is fine blanking's second hand: ordinary blanking commonly runs a one-side clearance of 5–10% of stock thickness, fine blanking presses it to a few tenths of a percent (commonly quoted as 0.5–1%), an order of magnitude smaller (indicative, per the die design). Only a small clearance lets the upper and lower cracks line up and run through; but smaller is not automatically better — too small raises edge friction and die wear and demands a harder clamp. It is a window, not an extreme.

How long that window holds depends on the cutting edge and die material: fine-blanking dies commonly use cemented carbide or powder-metallurgy high-speed steel, with a PVD coating on the edge to cut friction and pick-up, and regrinding intervals set by stroke count and material (commonly thousands to tens of thousands of strokes, indicative). Once the edge dulls, the burnish share drops first and burrs follow — the early signal that the die needs regrinding.

One layer is often overlooked: guiding and die-plate stiffness. A tiny clearance is extremely sensitive to punch-die alignment; loose guiding or flexible plates let the clearance drift during the stroke, so the same die runs good and bad — mostly not a miscalculated clearance but guiding that will not hold. The fourth element is lubrication: fine-blanking oil builds a film under high pressure that separates the edge from the fresh cut face, cutting friction and pick-up.

#### What it makes
Precision flat parts up to a few millimeters thick: plate gears, ratchets and pawls, cam plates, precision firearm and sewing-machine parts, seat-recliner tooth plates, hard-disk actuator bases. Materials lean to low-carbon steel (medium/high carbon needs spheroidize annealing) and soft-temper alloys. Precision: dimensions usually at hundredths of a millimeter, cut face fully burnished and usable directly as a mating face with no cutting — a generational advantage over ordinary blanking. Volume: dedicated fine-blanking presses and dies are dear, worthwhile only for mass precision parts (hundreds of thousands of pieces and up).

#### Material window: spheroidize annealing and hardness
Fine blanking wants material that will flow evenly: good ductility, a low yield-to-tensile ratio and a uniform structure, so tearing can be held down. Medium/high-carbon steel as delivered is often lamellar pearlite with network carbide — hard and brittle — and fine blanking it straight away means chipped edges and cracks; spheroidize annealing first ([[spheroidizing]]), rounding the lamellar cementite into spheroids, brings hardness down and ductility up until the material enters the window.

Judge the window by hardness and structure, not by grade: the common rule of thumb is to bring hardness down to the one-hundred-plus HBW range before blanking (indicative; the thicker or more complex the part, the softer it must be, and the actual limit is agreed between material supplier and die shop in the specification — no unified public threshold, not published). High-silicon electrical steel, hardened steel and brittle alloys sit outside the window, and forcing them means frequent edge chipping.

#### Material is fine blanking's hidden threshold
Fine blanking demands uniform ductility (suppressed tearing presumes the material will flow uniformly): low-carbon soft steel runs smoothest, medium/high carbon needs spheroidized carbides, stainless and copper alloys in soft temper. High-silicon electrical steel and low-ductility alloys crack and chip edges if forced through. Many "fine blanking won't do it" cases are not die problems but material state outside the fine-blanking window — assess material first.

#### Typical defects
Fracture bands on the face: insufficient ductility or grown clearance, dark tearing inside the burnish. Oversized rollover: worn punch edge. Burrs: enlarged clearance or dull edges (same roots as ordinary blanking). Stinger marks too deep: plate force too high, leaving visible impressions. Scrap-rate management centers on "cut-face patrols" — burnish share is the dashboard.

#### Precision, cut face and acceptance
Fine-blanked parts are accepted along two lines: dimensions and form (hole size, tooth form, flatness, squareness), and the cut face (burnish share, tearing, burr height, rollover). Dimensional tolerance is often quoted orally as the IT7–IT9 range, but the figure varies with thickness and contour, and acceptance always follows the drawing and technical agreement (no unified published grade); the general criterion for the cut face is the burnish share, commonly required at about nine-tenths of the stock thickness or more (indicative, per the agreement).

Measuring is worth spelling out: burnish share is measured on a metallographic section or a face projection, burr height with a profile projector or profilometer, flatness and squareness on a CMM ([[cmm-measurement]]), roughness sampled to the drawing ([[roughness-measurement]]). The first-off gets full dimensions plus face criteria, production samples the face at patrol frequency — fine-blanking scrap is gradual (edge wear, plate-force drift), so trend management is cheaper than catching it at final inspection.

#### Troubleshooting order and failure criteria
When tearing or burrs appear, do not suspect the die dimensions first. The order is material — die — press — lubrication: confirm the material's hardness and structure are inside the window, then look at edge dulling, clearance grown by wear, a flattened V-ring, then check plate and counterpunch force drift and oil supply. Most fine-blanking defects are one of the three elements dropped, not a miscalculated die.

Failure criteria come down to four: burnish share below the agreed figure, burr height out of tolerance, a V-ring mark crossing onto the part face, and a chipped cutting edge (chipping immediately leaves longitudinal scratches and local tearing on the face). Chipping is irreversible — stop, change or repair the edge; tearing and burrs are gradual failures that setting and regrinding can pull back. At volume, also watch feed pitch and strip width — the V-ring makes the strip swell, and poor feeding puts the marks out of position.

Boundary: this card covers only fine blanking's separation mechanism, the three forces and the V-ring, clearance and the die, the material window and face criteria. Ordinary blanking goes to [[blanking]]; spheroidize annealing of medium/high-carbon steel to [[spheroidizing]]; deburring and vibratory finishing to [[deburring]], [[vibratory-finishing]]; finishing the teeth of plate gears to [[gear-hobbing]], [[gear-grinding]]; thick-plate small-batch cutting to [[laser-cutting]]; combined fine blanking (with cold extrusion or flanging) to [[cold-extrusion]], [[flanging]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Fine blanking: the V-ring plate bites the sheet first, the punch shears under triaxial compression from plate and counterpunch forces, leaving an all-burnished face">
  <rect x="66" y="112" width="86" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="216" y="112" width="92" height="16" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="158" y="56" width="44" height="56" rx="3" fill="var(--brand)" opacity="0.85"/>
  <g stroke="var(--brand)" stroke-width="1.6" fill="none">
    <path d="M118 96 l8 6 8 -6 8 6 8 -6"/>
    <path d="M150 96 h60 M150 96 l8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6"/>
  </g>
  <rect x="150" y="96" width="60" height="14" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="158" y="128" width="44" height="16" fill="var(--orange)" opacity="0.92"/>
  <path d="M180 172 v-20 M173 160 l7 -9 7 9" stroke="var(--orange)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="128" y="44">Punch ↓</text>
    <text font-size="12" x="58" y="88">V-ring (bites in)</text>
    <text font-size="12" x="216" y="188">Counterpunch ↑</text>
    <text font-size="12" x="216" y="104">Sheet clamped, then cut</text>
    <text font-size="12" x="17.2" y="208">Triaxial compression stops crack spread — no fracture band</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="96" y1="84" x2="130" y2="98"/>
    <line x1="244" y1="176" x2="214" y2="146"/>
  </g>
</svg>
```

### 一句话
V-ring plate plus counterpunch clamps the sheet dead, cutting in a squeeze at minimal clearance — a cut face 100% burnished. No clamp, no burnish.

### 使用场景
**什么时候用**
- Mass precision flat parts: plate gears, tooth plates, cams, precision shims
- Parts whose cut face is a mating face, wanting to skip milling and grinding
- Thick-gauge parts (versus ordinary blanking) demanding consistency and squareness
- Flat parts with small holes, narrow slots or teeth to form in one hit

**什么时候不用**
- Small batches — dedicated presses and dies cost too much; laser cut plus grind the edge
- High-hardness or high-silicon materials — the ductility window fails
- 3D forming needs — fine blanking is essentially a flat process
- Prototype stage with no die yet — laser or waterjet the samples first

### 主线位置
当前: 1
标题: Fine blanking flow
说明: Three forces (plate, blanking, counterpunch) act together in one separation

1. Load and lube —— coat the sheet with fine-blanking oil, build the pressure film
2. Ring bites in —— the V-ring presses in first, locking the material
3. Three-force blanking —— plate, punch and counterpunch act at once; tiny clearance shears
4. Eject and strip —— the ejector pushes the part out, scrap stripped
5. Wash and deburr —— clean the oil, vibratory-finish the micro-burrs

### 容易混淆
- vs **Ordinary Blanking**：stress state and clearance — ordinary blanking compresses one side and tears; fine blanking's triaxial compression yields all-burnish; an order of magnitude more precise, a tier dearer in press and die. The difference is face quality and volume threshold.
- vs **Laser Cutting**：fine blanking gives a fully burnished face cheap at volume; laser needs no die and flexes per piece; small batches or thick plate go laser, mass precision goes fine blanking. The difference is batch economics and heat effect.
- vs **Milling the contour**：fine blanking separates in a second with consistent faces; milling is slow but shape-free. When contour complexity exceeds the die's reach, fall back to milling. The difference is tempo and shape freedom.
- vs **Cold Extrusion**：both "form under pressure", but fine blanking shears the sheet apart and leaves a ready-to-use face; cold extrusion redistributes volume into a 3D shape. Face or form — that is the divide.

### 选择题
What process element decides that a fine-blanked face can be fully burnished?
- A. An especially fast blanking speed
- B. The V-ring plate + counterpunch create triaxial compression, and with minimal clearance the material is sheared rather than torn
- C. The material was quenched
- D. The punch is gold plated
答案: B
解析: Fine blanking's essence is "cutting in a squeeze" — triaxial compression stops lateral crack growth and minimal clearance lets the upper and lower cracks run straight through; quenched material is brittle and unfit for fine blanking (C backwards), and speed or plating decide nothing (A, D).

### 接下来学什么
- [[blanking]] —— look back at ordinary blanking to see where the gap comes from
- [[gear-hobbing]] —— fine-blanked plate gears often still get hobbed to finish the teeth
- [[cold-extrusion]] —— to step from flat into 3D, see cold extrusion
