## 508. Blow Molding

- id: `blow-molding`
- 主题: `t5`

### 你可能会说

> Bottles and oil cans are hollow — inflate the parison and it grows.

### 是什么
Blow molding first makes plastic into a tubular "parison" (or injects a preform), sets it in a split die, blows in compressed air, and lets the hot parison inflate, seat on the wall and cool into a hollow container — beverage bottles, oil cans, drums and automotive fuel tanks mostly go this way. Its boundary with injection molding is the forming path: injection fills the cavity directly; blow molding "makes a parison first, then blows it big", and the final wall is set by parison thickness and blow ratio.

### 别名
Hollow blow molding、Inflation forming、Blow forming；by parison source: extrusion blow, injection blow, stretch blow (injection-stretch-blow)

### 正文分点
#### Principle
First make plastic into a tubular "parison" (extrusion blow: a continuously extruded tube; injection blow: a preform injected first), set the hot parison in a split die and blow in compressed air — the parison inflates like a balloon, seats against the cavity wall and cools into a hollow container matching the die's inner form. "Parison first, blow second" is the structure: the parison (preform) sets the base of material distribution, inflation sets the final shape. Stretch blow molding (injection-stretch-blow) draws the parison lengthwise with a stretch rod before inflating — biaxial molecular orientation, and bottles become much stronger and clearer.

Why not just inject the melt into the cavity? A hollow container needs a closed interior: injection molding can only make a closed hollow by welding two halves, while blow molding carries the interior out with one tube, and the die only forms the outer wall. The price is that wall thickness is now set by "parison thickness × blow ratio" — and that is the root of every blow-molding process problem.

On an extrusion-blow line: the die head hangs a hot tube, and once it is long enough the die closes on it (pinch edges cut and seal both ends), a blow pin pierces in, compressed air seats the tube on the wall, then hold, cool, open and trim. The die only sets the outer profile and the neck; the interior comes from inflation. Pressure is held through cooling to keep the part against the wall — there is no gate to feed material, so shrinkage is controlled by pressure, mold temperature and cooling time.

#### What it makes
The hollow-container family: beverage bottles (PET stretch blow — billions a day worldwide), oil cans, personal-care bottles, drums (tens of liters), large industrial hollows (chemical drums, automotive fuel tanks — multilayer coextruded blow tanks with barrier layers). Walls from tenths of a millimeter to several millimeters; sizes from milliliters to over ten thousand liters. Volume: bottle machines run in seconds (a stretch-blow line makes hundreds of thousands a day) while large hollows run slow per machine — spanning small to huge batches. "Hollow + thin wall + volume" is its shape and economic domain.

Automotive blow-molded parts include plastic fuel tanks, filler pipes, air-conditioning ducts and intake pipes, washer-fluid tanks; materials span HDPE, PP, PET, PVC, PC and PA, single layer and multilayer coex — in coextrusion several layers meet in the die head into a multilayer tube and blow into a container with a barrier layer in one shot.

#### Three routes: extrusion blow, injection blow and stretch blow
- Extrusion blow: the parison comes from an extruder, the tube runs continuously and the die cuts it off; simplest equipment and the widest size range, at the cost of pinch-off flash to trim and modest neck precision. Toiletry bottles, oil cans, chemical drums and coextruded fuel tanks take this route.
- Injection blow: inject a threaded-neck preform first, carry it on a core rod into the blow die and inflate; neck and bottom precision are fixed at the injection stage, no pinch-off flash, even walls, but an extra preform mold and low shape freedom — the route for medicine and cosmetic bottles.
- Stretch blow: inject the preform, reheat it to the rubbery state, draw it lengthwise with a stretch rod while air blows it circumferentially; biaxial orientation makes the wall thinner, stronger and clearer — the main route for PET beverage bottles, with the most complex temperature control and equipment (see [[stretch-blow-molding]]).
- Three questions pick the route: how tight the neck must be (tight → injection or stretch blow), whether oriented strength and barrier are needed (yes → stretch blow), how large the part and batch are (large parts → extrusion blow). Complex non-revolved hollows have variants such as 3D blow molding and suction blow molding.

#### Wall-thickness distribution is blow molding's lifeline
Inflation stretches each region differently (the body blows a lot and gets thin, the neck barely moves and stays thick) — distribution is managed by "parison wall-thickness control" (axial wall gradients on extrusion) and blow-ratio design: poor distribution means weak bodies or wasted material at the neck. The larger the blow ratio (part diameter / parison diameter), the harder the stretch, the thinner the wall and the harder the uniformity. "Calculating stretch ratios" is the core homework of blow-part design — container height, diameter and wall thickness all live in that arithmetic.

Under approximate volume conservation, final wall ≈ parison wall ÷ (circumferential blow ratio × axial draw ratio): at 3× circumferentially and 2× axially, the wall is down to one sixth of the parison (indicative). So the parison must be thick, and a thick parison cools slowly and wastes material — "the blow ratio cannot go unlimited" is an economic account of material and cooling.

Axial thickness is "programmed" at the die head: the die gap varies in steps along the height (parison wall control) to give a thick bottom, thin body and thick neck, with dozens of control points (indicative); circumferential offsets are handled by a non-round die. The parison hangs under its own weight and sags thinner, worse on large parts; the countermeasures are higher melt strength, a shorter parison and faster die closing — sag is the physical reason large parts are harder than small bottles.

The bottom pinch-off is the thinnest wall and also a load path; a recessed or petal base adds strength through geometry.

#### Typical defects
Too-thin rupture: blow ratio too large or local over-stretch; parting-line flash: worn trim edges; bubbles and dull marks: air trapped in the parison or uneven mold temperature; out-of-round (sucked-in) body: demolded too early, insufficient vacuum or cooling; damaged neck threads: threads form at the preform stage (in injection-stretch-blow, neck precision lives on the preform). Blow defects mostly concern "inflation geometry" — parison-to-die matching is the troubleshooting spine.

Parting-line cracking: low pinch temperature, dull pinch edges or a parison not clamped solid, so the bottom seam is weak and splits along it on impact or under internal pressure — the most typical failure. Sag thins the upper body: parison temperature too high, melt strength too low or die closing too slow. Inner-wall wrinkles: insufficient inflation or air blown too late, so the parison sets before reaching the wall.

Troubleshooting order: first wall distribution (parison profile and blow ratio), then the temperature window (sag and wrinkles), then the die.

#### Key parameters and typical magnitudes
The following are typical magnitudes (indicative), subject to material data sheets and process cards:
- Blow ratio (part diameter / parison diameter): extrusion blow commonly 2–4; lower for large drums, higher for narrow-neck bottles (indicative).
- Wall thickness: tenths of a millimeter to several millimeters; the parison is scaled up by the blow ratio, commonly 1–5 mm (indicative).
- Blow pressure: extrusion blow commonly 0.2–0.8 MPa, stretch blow 1–3 MPa; rigid and carbonated bottles take the upper end (indicative).
- Melt temperature: HDPE about 180–220 °C, PP about 200–240 °C, PVC about 170–200 °C (indicative; material data sheets prevail).
- Mold and cooling-water temperature: commonly 10–30 °C (indicative); PET stretch-blow dies run colder to keep clarity.
- Cycle: a few seconds to teens of seconds for small bottles, tens of seconds to a minute for large drums (indicative).
- Neck: injection-blow and stretch-blow necks form in one shot on the preform; extrusion-blow necks are sized by the blow pin and die insert; hygroscopic resins such as PET must be dried before preform injection.

#### Material and parison: melt strength is key
Extrusion blow needs a resin that "hangs hot": high melt strength, high molecular weight and broad distribution, so the parison does not sag. Blow-grade HDPE typically runs 0.2–0.8 g/10min in melt index (indicative), lower for large parts — the opposite of injection grades that favor flow; the two grades are not interchangeable, and this is the easiest material-selection trap.

Common materials: HDPE for detergent bottles, oil cans, chemical drums and the structural layer of fuel tanks — impact toughness and environmental stress crack resistance (ESCR) are the keys; PP for medical/food containers and automotive ducts; PET goes stretch-blow for beverage bottles; PVC is clear but chlorinated and restricted for recycling; PC for large water bottles; PA for oil- and heat-resistant parts.

Detergent bottles cracking weeks to months after filling is a typical failure: molecular weight, comonomer, residual stress and surface scratches all lower crack resistance — selection must look at ESCR. Barrier comes from layers: HDPE does not block gasoline permeation, and EVOH blocks but fears water and impact, so EVOH is sandwiched between two HDPE layers with tie layers, commonly five to six layers in coextrusion (indicative).

#### Tuning the process window
Tuning order: first stabilize melt temperature and parison extrusion, then set blow pressure and timing, then die closing/pinching and cooling time, finally trimming; the criteria are the thinnest point in spec, an unbroken parting line and a neck within tolerance.

The wall profile is the main knob: set parison thickness in steps along part height, like cutting a key by height. Pre-blow (low-pressure early inflation) lets the parison swell slightly before the die closes and improves wall contact on complex parts; main blow pressure and hold time set contact and cooling, and too little air leaves inner wrinkles and undersized parts.

On cooling, a cold mold gives a fast cycle but higher internal stress; a hot mold gives better appearance at longer cycles. A large inlet-to-outlet cooling-water difference means an uneven mold-face temperature, which turns directly into uneven wall and distortion. Stable production relies on locked parameters and patrol checks — "a good set of numbers someone dialed in" is not a standard, and material or mold changes call for re-confirmation.

#### Inspection and acceptance
First-piece inspection looks at three things: wall distribution (points along height and circumference to find the thinnest spot), capacity and weight (weight as an indirect wall check), and neck dimensions. Routine inspection covers appearance (parting line, flash, black spots, color), drop and stacking, sealing and pressure resistance (pressure vessels tested with water or air under internal pressure).

Hot-fill bottles add heat shrinkage and temperature resistance, food-contact parts add migration and odor, fuel tanks and barrier parts add permeation rate; acceptance follows drawings, material data sheets and technical agreements. Leak and seal test methods belong to [[leak-testing]].

#### Boundaries
This card covers ordinary blow molding (mainly extrusion blow): parison making, inflation, wall control, defects and acceptance. Biaxial orientation and preform temperature control belong to [[stretch-blow-molding]]; the parison's source (extruder and die head) to [[extrusion]]; meter-scale thick-wall stress-free hollows to [[rotomolding]]; solid plastic parts to [[injection-molding]]; sheet sucked into open shells to [[thermoforming]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Blow molding: the extruded tubular parison enters the closed die, compressed air blown from above inflates it against the cavity wall, cooling into a hollow container">
  <rect x="130" y="48" width="50" height="130" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="220" y="48" width="50" height="130" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M180 58 h40 v116 h-40 Z" fill="var(--orange)" opacity="0.8"/>
  <path d="M193 30 h14 v28 h-14 Z" fill="var(--orange)" opacity="0.85"/>
  <rect x="193" y="30" width="14" height="34" fill="var(--orange)" opacity="0.85"/>
  <path d="M200 22 v6 M194 22 l6 6 6 -6" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="76" y="70">Left half die</text>
    <text font-size="12" x="278" y="70">Right half die</text>
    <text font-size="12" x="226" y="34">Blow pin ↓</text>
    <text font-size="12" x="140" y="118">Parison inflates to wall</text>
    <text font-size="12" x="76" y="200">Wall is the lifeline: most stretch, most thin</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="96" y1="66" x2="126" y2="76"/>
    <line x1="268" y1="66" x2="238" y2="76"/>
    <line x1="238" y1="38" x2="210" y2="44"/>
  </g>
</svg>
```

### 一句话
The tube clamped in the die, one puff of air and it seats on the wall — bottles and drums are "blown" this big.

### 使用场景
**什么时候用**
- Mass hollow containers: beverage bottles, toiletry bottles, oil drums, chemical drums
- Containers wanting thin light walls with a sealed neck
- Large industrial hollows (better strength and tempo than rotomolding)
- Automotive hollows: plastic fuel tanks, filler pipes, air-conditioning ducts and intake pipes, washer-fluid tanks
- Containers needing a multilayer barrier structure (fuel tanks, pesticide bottles, etc.)

**什么时候不用**
- Non-hollow parts — injection molding does them directly
- Complex non-revolved hollows — rotomolding is freer (but slow)
- Small batches of special containers — blow dies and parison systems cost too much
- Meter-scale thick-wall tanks — rotomolding or hand lay-up fit better
- Very small trial batches — tooling and setup cannot be amortized; use 3D printing or machining instead

### 主线位置
当前: 1
标题: Blow molding flow
说明: Parison — inflate — cool, three beats

1. Make the parison —— extruded tube or injected preform
2. Load and inflate —— parison into the die, compressed air seats it on the wall
3. Hold and cool —— air or water cooling sets the form
4. Open and trim —— container out, excess trimmed
5. Inspect —— wall distribution, capacity and seal checks

### 容易混淆
- vs **Injection Molding**：hollow vs solid — blow molding makes hollow containers (inflated parison); injection makes solid parts (melt fills the cavity); "empty bottles blow, solid parts inject". The difference is forming path and output structure.
- vs **Rotational Molding**：blow vs rotate — blow inflates a pressurized parison fast (thin-wall bottles); rotomolding sinters rolling powder (large thick walls, slow but stress-free); "small bottles blow, big tanks rotate". The difference is part size and tempo.
- vs **Thermoforming**：sheet vs parison — thermoforming sucks sheet into open thin shells (open, single wall); blow molding makes closed hollows (double wall); cups and lids thermoform, bottles and drums blow. The difference is blank form and closure.
- vs **Extrusion**：parison source is not the product — the tube in extrusion blow does come from an extruder, but extrusion is about continuous profiles (pipe, sheet, film, filament); blow molding treats the tube as a semi-finished blank and inflates it into discrete containers; "extrusion makes continuous stock, blow molding makes discrete containers".

### 选择题
Why do PET beverage bottles use "injection-stretch-blow" rather than plain blow molding?
- A. Stretch-blow machines are cheaper
- B. Lengthwise drawing plus circumferential blowing orients molecules biaxially — strength, clarity and pressure resistance jump, and the bottle can go thinner, saving material
- C. Stretch blow needs no preform
- D. Stretch blow needs no dies
答案: B
解析: Biaxial orientation is the physics behind PET bottles being "thin, strong and clear" — plain blow molding's unoriented walls are weak; preforms are still injected (C wrong), dies still exist (D wrong), and stretch-blow equipment is more complex (A wrong).

### 接下来学什么
- [[rotomolding]] —— the large-hollow rival: rotomolding
- [[extrusion]] —— the parison's source: extrusion
- [[stretch-blow-molding]] —— the oriented branch: injection preform, biaxially oriented bottle
