## 428. Interference Fit (Press Fit / Shrink Fit)

- id: `interference-fit`
- 主题: `t4`

### 你可能会说

> The bearing housing needs concentricity and big torque — make the shaft a touch fatter and press it in.

### 是什么

An interference fit makes the shaft "slightly larger" than the hole, the mutual squeeze between bore and shaft after assembly generating the friction that transmits — no bolts, no welds; the size itself is the joint. It is a friction lock rather than a form lock: force passes through face pressure and friction, not through keys, pins or teeth, so its capacity drifts with temperature, speed and time.

### 别名

Press fit、Press fitting、Shrink fit (heating the bore)、Cold shrink assembly、Interference mounting

### 正文分点

#### Principle
The shaft exceeds the hole by an "interference" (microns to tenths of a millimeter); assembly presses it in (press fit), or the bore is heated to expand and shrunk on (shrink fit), or the shaft deep-cooled to shrink (cold assembly) — after assembly the bore is stretched, the shaft compressed, and enormous radial pressure builds between the faces, its friction carrying torque and thrust. "Trading dimensional difference for joint force" is the essence: design the interference and the friction is calculable. Assembly mode follows interference and part size (large interference wants shrink fitting — hard pressing galls). Both parts are elastic bodies: the interference is "eaten" jointly by the shaft shrinking and the bore stretching, and the split depends on their stiffness — a solid shaft is stiff, so more deformation lands in the bore wall; a hollow shaft is compliant, so the same interference yields markedly lower contact pressure.
With pressure roughly uniform, transmissible torque is about μ·p·π·d·L·d/2 (d fit diameter, L fit length) and axial force about μ·p·π·d·L; capacity is set jointly by interference, fit length and friction coefficient. More critically, once slip starts the sliding friction coefficient is below static friction, capacity falls further and slip accelerates — so the design must keep a safety margin rather than run at the limit.

#### What it makes
Concentric load-bearing joins: bearing inner rings on shafts (bearing pressing — machine assembly's daily bread), gears on shafts (keyless — sparing the shaft from keyway weakening), wheel tires shrunk on centers (the railway classic), bushings pressed into housings, thin-wall part joins. Superb concentricity (a full-circle joint face, no keyway side-loading), even stress distribution, big torque capacity. "Interference replacing keys" is common in high-speed precision shaft design — keyways' stress concentration is a fatigue hazard on fast shafts. "Interference centres itself" has preconditions: with too short a fit length a skewed bore steers the shaft off, true centring relies on the roundness of the fit faces and the coaxiality datums of the two parts, and a long fit invites over-constraint. Motor rotor laminations, gearbox gears and hydraulic tool holders also use this joint — what they share is the need to carry torque, hold concentricity, and avoid a keyway weakening the section.

#### Interference design is everything
Too little interference slips (torque will not carry); too much overstresses (bore cracks or the journal yields) — interference tolerance is usually held at hundredths of a millimeter, with grinding-grade face finishes. Assembly temperature calculation (how hot to expand the bore clear) and assembly speed control are craft essentials. "A joint you can calculate" is interference fit's engineer character: everything designable, computable, predictable. Designing interference means solving a two-sided constraint: the lower limit comes from load — back-calculate the minimum contact pressure from torque and axial force, convert to minimum interference and add a safety margin; the upper limit comes from material — hoop tensile stress in the bore member and compressive stress in the shaft member stay below yield (brittle materials: maximum tensile stress). The feasible band is often narrow, and fit tolerance, geometric tolerance and roughness all eat into it.
Nominal interference is not effective interference: pressing flattens and shears off the roughness peaks, so the interference actually at work is below drawing value; the coarser the surface and the smaller the interference, the larger the share lost — hence fit faces are usually ground grade (Ra 0.4–0.8 micrometre magnitude, indicative). Within the elastic range contact pressure is roughly proportional to interference, the ratio set by diameter, wall thickness and elastic modulus — the conclusion of the thick-walled cylinder solution (Lamé solution), and the ground on which this joint can be "calculated". Shrink-fit heating temperature is back-calculated from the assembly clearance: clearance ≈ coefficient of thermal expansion × bore diameter × temperature rise, about 1.1×10⁻⁵/K for steel (typical magnitude), and the ceiling is set by the tempering temperature.

#### Assembly modes and process window
The three assembly routes have different windows: press fitting suits small interference, small-to-medium parts and volume production — simple equipment, fast cycle, but the most damage to the fit faces; shrink fitting suits large interference, big parts, thin walls or brittle bore members — heating expands the bore out of the way so assembly sees almost no friction, at the cost of heating equipment, oxidation and distortion control; cold assembly suits cases where the shaft must not be heated or the bore cannot be heated (coated parts, housings with bearings already in) — at the cost of cryogenic expense and low-temperature brittleness risk.
Press fitting has three rules: slow, steady ram speed (millimetres per second magnitude, indicative), lubrication on the faces (oil or molybdenum disulphide), and a ram square to the bore (skew is the first cause of galling); a force-displacement curve rises monotonically when normal, a jump means surface seizure, a low force means insufficient interference or oversize dimensions. Shrink fitting turns on "even" and "fast"; cold assembly must guard against frost and low-temperature brittle fracture.

#### Fit surface and surface quality
The load capacity of an interference fit sits almost entirely on the fit faces, so surface condition is a design variable: roughness sets the loss of effective interference, roundness and cylindricity set whether contact is even — an oval bore concentrates pressure at the ends of the long axis and yields locally first; coaxiality and face squareness decide whether assembly "fights", and a fighting press always galls. Fit faces are usually ground or finish-turned, and hardness matters: two very hard parts seize easily, while one softer member (a bushing, say) embeds better.

#### Stress, temperature and service conditions
Stress is not uniform: the bore member's inner wall carries the largest hoop tensile stress, the shaft member is in compression throughout, and the danger point is almost always the bore surface; plastic materials are checked against yield, brittle ones such as cast iron against maximum tensile stress. Service temperature changes the interference: with an aluminium housing on a steel shaft the bore grows more than the shaft on heating, so interference rises and may burst the bore; with a steel housing on an aluminium shaft interference falls and may slip; at speed the bore member grows under centrifugal force and interference falls with the square of speed, so high-speed rotors must check residual interference.

#### Material pairing and surface treatment
Material pairing sets the interference ceiling, the friction coefficient and thermal-expansion matching: steel on steel is commonest, but like-on-like seizes easily, held back by lubrication and a hardness difference; steel on cast iron has good friction but the iron is brittle, so keep interference small and heating even; steel on aluminium differs in hardness and expansion, so guard the aluminium bore from scoring and check at temperature; stainless on stainless tends to cold-weld, so use dedicated lubricant or a coating barrier. Coatings and platings also change actual size and friction: hard platings resist seizure, black oxide and phosphate films get scraped off during pressing, and reducing friction and raising friction are opposite demands here.

#### Typical failures
Slip (creep): insufficient interference or overload, faces sliding and galling — check assembly records and interference design. Galling: skewed pressing or no lubrication scoring axial scratches. Cracking: interference too large, the bore member bursting. Disassembly damage: shrink-fit parts wrongly removed (induction heating, not hammering). Failures trace to two sources: interference design or assembly practice. Slip is the quietest failure: at first torque merely drops a little and the faces fret, barely visible; by the time reddish-brown oxide powder (the product of fretting) and black corrosion appear, the damage usually means replacing parts. The criterion is not "does it slip" but whether slip torque is below design demand. Cracking mostly hits brittle bore members or thin walls, starting at the bore surface and running radially; galling almost always leaves evidence in the press record — a juddering force-displacement curve or an abnormally high press force.

#### Inspection, acceptance and disassembly
Quality cannot be judged by "it went in": measure dimensions before assembly, log press force-displacement and heating temperature during, and measure slip torque, bore growth, runout and concentricity after. Interference parts are designed as permanent, so the correct service route reverses the assembly physics — induction heating or oil injection for shrink fits, letting the shaft warm back for cold assemblies; hammering galls the faces and damages bearings and journals.

#### Boundary
Boundary: this card covers only the mechanics, interference design and press/shrink/cold assembly of cylindrical interference fits; taper interference and hydraulic shrink discs are another family, and dimensional tolerance and limit-fit systems belong to their own entry, cited here only as conclusions. Removable threaded joints are on [[threaded-fasteners]], plastic snap fits on [[snap-fit]], and permanent bonding and friction welding on [[adhesive-bonding]] and [[friction-welding]] respectively.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Interference fit: the shaft slightly larger than the bore, pressed in so bore and shaft squeeze each other, friction carrying torque and thrust">
  <rect x="130" y="52" width="150" height="120" rx="4" fill="var(--gray-4)" opacity="0.35"/>
  <rect x="170" y="52" width="70" height="120" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="168" y="30" width="74" height="164" rx="3" fill="var(--brand)" opacity="0.8"/>
  <path d="M168 30 v164 M242 30 v164" stroke="var(--red)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M306 110 h20 M316 102 l12 8 -12 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="308" y="94">Press in →</text>
    <text font-size="12" x="240" y="40">Bore member</text>
    <text font-size="12" x="60" y="120">Shaft (slightly larger)</text>
    <text font-size="12" x="228.4" y="188">Interference = joint force</text>
    <text font-size="12" x="10.6" y="221.4">Top concentricity and big torque: the housing-shaft classic</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="272" y1="44" x2="280" y2="56"/>
    <line x1="70" y1="116" x2="172" y2="116"/>
    <line x1="258" y1="182" x2="240" y2="176"/>
  </g>
</svg>
```

### 一句话

The shaft is a touch fatter than the hole and they squeeze each other — no bolts, no welds; the size itself is the joint.

### 使用场景

**什么时候用**
- Hub-shaft joins of high-speed precision spindles (keyless design)
- Pressing bearings and bushings
- Shrink-fit big parts like wheel tires; load-carrying joins demanding top concentricity
- Keyless rotor-lamination-to-shaft and gearbox-gear-to-shaft joins (torque, concentricity, no keyway weakening)
- Joints where the fit face also seals (cylinder liner into block, valve seat into head)

**什么时候不用**
- Frequent disassembly (shrink fits come apart hard) — threads or keys
- Rough-machined fits that cannot hold interference tolerance
- Thin-wall outer surfaces (distortion uncontrollable)
- Large temperature swings with a big expansion mismatch between the two parts (interference drifts)
- Thin-wall or brittle bore members that cannot be heated evenly

### 主线位置

当前: 1
标题: Interference assembly flow
说明: Compute the interference, choose the assembly mode

1. Measure the fit —— precision-measure shaft and bore, verify interference
2. Choose the mode —— small interference cold-pressed; large shrunk or cold
3. Heat or chill —— heat the bore member evenly (induction/furnace)
4. Align and assemble —— one-shot alignment, no stopping midway
5. Cool and verify —— after shrink, check torque and concentricity

### 容易混淆

- vs **Threaded Fastening**：size interlock vs clamp — interference interlocks by elastic deformation (great concentricity, poor removability); bolts clamp by force (removable, stress concentrations); "concentric load goes interference, disassembly goes bolts". The difference is mechanism and removability.
- vs **Keyed Joints**：full-face friction vs key-side pressure — interference carries over the whole circle (no stress concentration, balanced); keys press on keyway walls (concentration, simple assembly); high-speed shafts use interference, general work uses keys. The difference is stress distribution and assembly cost.
- vs **Shrink vs Press**：one family, different assembly — press fits press hard (small interference, thin walls); shrink fits heat the bore (large interference, big parts); cold assembly deep-chills the shaft (protecting coatings). The difference is assembly means and interference range.
- vs **Spline Joints**：full-circle friction vs tooth-flank drive — interference is permanent, clearance-free and concentric; splines slide axially, come apart, carry high torque, but have clearance and tooth-flank stress concentration. Shafts that must slide or be serviced often use splines; fixed high-speed shafts use interference. The difference is removability and whether sliding is allowed.

### 选择题

A high-speed spindle's gear often interferences onto the shaft rather than keying. The main consideration?
- A. Interference assembly is easier
- B. Keyways bring stress concentration and imbalance at speed — interference carries symmetrically over the full circle, better in both concentricity and dynamic balance
- C. Keys cost more than gears
- D. Interference parts need no machining
答案: B
解析: High-speed shafts fear two things: stress concentration (fatigue) and eccentricity (vibration) — keyways introduce both and interference introduces neither; the price is tight machining precision and assembly craft (A, D wrong).

### 接下来学什么

- [[threaded-fasteners]] —— the removable contrast: threaded fastening
- [[snap-fit]] —— plastics' interference cousin: snap fits
