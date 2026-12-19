## 202. Die Forging

- id: `die-forging`
- 主题: `t2`

### 你可能会说

> Tens of thousands of crankshafts and connecting rods — one die set copies them all.

### 是什么
Die forging places a heated billet inside a forging die with a machined cavity and presses until the metal is forced to fill the cavity — one die set replicates the same shape thousands of times, the mainstay for volume forgings like automotive crankshafts and connecting rods. Compared with open die forging, it moves shape control from the smith's hands into the die cavity — accuracy and consistency step up a level, at the price of die investment and a volume threshold.

### 别名
Impression die forging、Closed die forging (the closed-die variant)、Hot die forging

### 正文分点
#### Principle
The billet at forging temperature goes into the lower die's cavity; the upper die comes down and the metal flows under the cavity's confinement, filling every corner — surplus metal is squeezed out into the flash gutter (open die forging), and the flash acts like a ring "clamp" holding metal inside to guarantee filling; the flash is trimmed off after forging. The die work splits into blocker cavities (fullering, edging, bending) and a finisher cavity: first distribute the metal close to each region's requirement, then finish to the precise shape. "Distribute first, form second" is the key to reading complex die forgings (crankshafts, connecting rods).

The flash holds the metal in because of the resistance of the flash gutter's land: the land is narrow and thin, so metal passing through it rubs hard and cools fast, its flow stress climbs sharply and the pressure inside the cavity rises — the thinner the land, the easier the deep corners fill. Flash is therefore not scrap but a pressure regulator in the process design.

#### What it makes
Typically a few kilograms to a few hundred kilograms, shapes can be quite complex: crankshafts, connecting rods, gear blanks, universal joints, shift forks, turbine discs. Steel, aluminum, titanium and superalloys all have mature applications. Accuracy is usually tenths of a millimeter (an order above open die), the surface carries oxide scale needing cleaning, and mating faces still carry allowance. Volume threshold: forging dies are dear (life of thousands to tens of thousands of pieces), so usually several hundred pieces break even; automotive parts at hundreds of thousands are die forging's home ground.

It favors thick, load-bearing, parting-line-symmetric shapes: crankshafts, connecting rods, front axles, steering knuckles and gear blanks are regulars on cars; aluminum control arms and knuckles are replacing castings for higher fatigue performance; turbine discs and blades in aerospace use titanium and superalloys.

#### The die-vs-open-die ledger
Die forging invests heavily once (die design and manufacture) in exchange for three things: per-piece cycle in seconds, contour precision that saves machining, and grain flow following the cavity contour for better properties. The more pieces, the thinner the die cost spreads. Open die is the mirror: no die investment, every piece paid in labor and machine time. The dividing line is volume and shape complexity: one-off large parts go open die, volume complex parts go die forging — the same line reappears in stamping and die casting later; it is the universal logic of forming-process selection.

The ledger has three lines: die cost (design, manufacture, trial runs, repair), piece cost (material yield, energy, labor and depreciation), and quality cost (less allowance means less machining; consistency means fewer rejects).

#### Typical defects
Unfilled (missing metal): billet short or gas trapped deep in the cavity — sharp corners unfilled. Folding: bad blocker distribution, metal flows back and laps into the surface, becoming linear cracks after machining. Mismatch: upper and lower dies misaligned, the forging shifts along the parting line. Overheating, burning and cracks: same causes as open die (temperature runaway). Unfilling asks "where is metal missing", folding asks "where is the line" — the two common scrap reasons for die forgings.

Folds mostly come from poor blocker distribution, too-small fillets or a tilted billet: metal flows back and laps an already-formed surface together with its oxide scale, showing as a mark after forging and a linear crack after machining. Mismatch comes from worn guides, off-center die mounting or insufficient frame stiffness — a step at the parting line, with the offset varying along the height.

#### Key parameters and typical magnitudes

Temperature window first: for steel the initial forging temperature sits around 1150–1200 °C and the final forging temperature around 800–850 °C, an order-of-magnitude guide that depends on the grade — too hot coarsens grains and worsens oxidation and decarburization, too cold underfills and overloads the die.

Deformation and allowance next: one heat delivers only so much deformation, and once the billet drops below the final forging temperature it must go back to the furnace; complex parts often need two or more heats, each paying in oxidation and grain coarsening. Die-forged parts carry a smaller allowance per side than open-die work, and the die cavity is made to the hot-part dimensions so that it shrinks back to nominal size on cooling (shrinkage depends on the material; indicative).

#### Cavities and the flash gutter: how the die is designed

A die set splits into blocker cavities and a finisher: fullering, edging, bending and blocking each do one job — distributing volume to match what each region needs; only the finisher forms the precise shape and fills it. To read a forging drawing, read the blocker route first, then the fillets, draft and parting line of the finisher.

The parting line decides whether the forging can be taken out, which surface carries the flash and how deep the cavity is — shallower fills more easily. The flash gutter has a land and a gutter: the narrow, thin land provides resistance and raises cavity pressure, while the bulky gutter takes the surplus. Closed-die (flashless) forging does away with the gutter, but demands tighter billet-volume accuracy, better die-set guidance and a stiffer press.

#### Equipment and deformation speed: hammer or press?

Die forging equipment is mainly the die forging hammer, the hot die forging press and the screw press. A hammer works by impact energy: fast, hard-striking, deformation biased to the surface layer, cheap to install but noisy and vibration-heavy; a press has a slow ram and a fixed stroke, deforms the interior evenly, suits high-volume precision parts and multi-station automatic lines, costs more and loads the die steadily.

Speed also changes flow and recrystallization: too fast and deformation heat cannot dissipate while recrystallization lags; too slow and friction and heat absorption by the die grow. A fixed press stroke carries a hidden requirement — the billet volume must be exact: too much and the flash thickens with insufficient cavity pressure, too little and the cavity simply does not fill.

#### Die material, preheating and die life

A forging die works under combined heat, impact and thermal cycling, so hot-work tool steels (5CrNiMo, H13 and the like) are common, needing red hardness, thermal-fatigue resistance and impact toughness. Four failures dominate: thermal-fatigue cracking starting at cavity fillets and thin walls, wear beginning at the flash land, sinking of load-bearing surfaces, and cracking from impact or poor preheating.

The die must be preheated before use: a cold die meeting a hot billet builds a large temperature difference, a common cause of early cracking (the preheat level depends on the die steel and the forging; no universal value is published). Lubricant both releases the forging and reduces friction, and the die is cooled intermittently; at end of life it can be repaired by welding, dressing or re-sinking, with repair cost and downtime both entering the amortization.

#### Process chain and control points

The main line gives the five-step skeleton; in production every step has control points: cutting controls billet weight and end quality (weight tolerance sets flash thickness and whether the cavity fills); heating records furnace and initial-forging temperature and limits time at temperature; blocking and preforming check metal distribution; finishing watches energy or pressure and die temperature; trimming is hot or cold — hot trimming distorts less but tends to burrs and trimming cracks.

After trimming comes correction (hot or cold) to press back parting-line mismatch and bending; then post-forging heat treatment (normalizing, quench-and-temper or annealing) to refine grains, relieve residual stress and reach the required hardness; finally cleaning and inspection before stock. Multi-heat parts go back to the furnace and are cleaned between heats, and one temperature excursion is amplified downstream into scrap.

#### Inspection and rejection criteria

Die forgings are accepted on three levels: dimensions and appearance (tolerances, mismatch, flash residue, folds and cracks), internal quality (ultrasonics for inclusions and internal cracks, magnetic particle or penetrant for surface and near-surface cracks), and properties and structure (hardness, tensile and impact, grain size, decarburized depth). One check is unique to die forging — flow-line inspection: section the forging, macro-etch it and see whether the flow lines run continuously along the contour.

The process-side criteria boil down to five classes: underfill, laps, mismatch, overheating and cracks; scrap or repair depends on the nature and location of the defect — surface folds can be dressed and re-inspected, internal cracks and burning are normally scrapped outright, and any repair needs process approval and re-inspection. In volume production, watch the dimensional drift caused by die wear; first-piece and periodic sampling exist for exactly that.

#### Boundary: what this card covers

This card covers only hot die forging of solid metal in a die cavity: open-die (with flash) and closed-die (flashless) both count; cold and warm forging are out. Open die forging is the contrast; cold heading, cold extrusion and hot extrusion are relatives at other temperatures or flow directions; roll forging usually serves as blocker preparation, stamping is sheet forming, and die casting is the liquid route — each has its own card.

Die steel grades and heat treatment belong to the material atlas, and forging tolerance grades and acceptance standards follow the current standard documents (this card gives no standard numbers). This card answers only why a die forces metal into shape, and how die and process work together.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Die forging: a heated billet is pressed inside the cavities of upper and lower dies, surplus metal extruding along the parting line as flash">
  <rect x="112" y="46" width="176" height="58" rx="4" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="112" y="118" width="176" height="58" rx="4" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M150 104 q50 -34 100 0 q-8 14 -50 14 q-42 0 -50 -14 Z" fill="var(--orange)" opacity="0.9"/>
  <rect x="126" y="100" width="148" height="4" fill="var(--orange)" opacity="0.75"/>
  <path d="M200 22 v18 M192 33 l8 8 8 -8" stroke="var(--brand)" stroke-width="2.5" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="76" y="34">Blow ↓</text>
    <text font-size="12" x="64" y="80">Upper die</text>
    <text font-size="12" x="64" y="148">Lower die</text>
    <text font-size="12" x="216" y="88">Cavity · forging</text>
    <text font-size="12" x="286" y="110">Flash</text>
    <text font-size="12" x="103" y="208">Flash ring at the parting line, trimmed later</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="88" y1="76" x2="120" y2="74"/>
    <line x1="88" y1="144" x2="120" y2="146"/>
    <line x1="282" y1="106" x2="258" y2="104"/>
  </g>
</svg>
```

### 一句话
The billet is forced into shape inside the cavity — one die replicates millions, and the flash is the "material tax" it pays.

### 使用场景
**什么时候用**
- Steel, aluminum or titanium complex load-bearing parts at hundreds of pieces and up: crankshafts, connecting rods, gear blanks, aerospace structurals
- Parts wanting grain flow along the contour and high mechanical properties
- Blanks needing tight consistency and small machining allowance
- Aluminum chassis parts (control arms, steering knuckles) moving from castings to forgings for higher fatigue performance

**什么时候不用**
- One-offs and small batches — the die cost will not spread; go open die
- Oversize parts — die forging equipment lacks the tonnage; still open die territory
- Thin-sheet parts — that belongs to stamping, not die forging's shape domain
- Shapes with internal cavities, deep holes or undercuts — the cavity cannot form or release them; go to casting or powder metallurgy

### 主线位置
当前: 1
标题: Die forging flow
说明: Blocker cavities distribute the metal; the finisher sets the shape

1. Cut and heat —— shear or saw the bar, induction-heat to forging temperature
2. Block —— distribute metal in fullering, edging and bending cavities
3. Preform —— approach the final shape, even out metal flow for finishing
4. Finish —— high pressure fills the cavity, flash clamps the metal
5. Trim and correct —— cut the flash, hot-correct distortion, inspect and stock

### 容易混淆
- vs **Open Die Forging**：die confinement or not — die forging is precise, fast, with a volume threshold; open die is flexible, unconfined, the domain of large parts. The difference is die investment, volume tier and contour capability.
- vs **Cold Heading**：temperature and part class — die forging heats the billet for medium/large complex parts; cold heading works small fasteners at room temperature; both share the "die-confined forming" idea. The difference is forming temperature and part-size domain.
- vs **Precision (flashless) die forging**：die forging's "finishing trim" — little or no flash, higher precision, less machining, but dies and equipment are more demanding; ordinary die forging leaves allowance for machining to finish. The difference is precision target and cost structure.
- vs **High-Pressure Die Casting**：both copy a shape in a die, but die casting is liquid metal filling at speed while die forging is solid metal plastic flow — die casting excels at thin-walled complex parts and larger volumes, die forgings are thicker, denser and more uniform in mechanical properties. The difference is state, wall-thickness capability and internal quality.

### 选择题
What is the role of "flash" on a die forging?
- A. Pure waste, the product of design error
- B. A ring clamp that confines metal in the cavity to guarantee filling, while accommodating the surplus
- C. It helps the forging release from the die
- D. Machining allowance reserved on the forging
答案: B
解析: Open die forging relies on flash resistance to force metal into the deep cavity, trimmed off afterwards — it is part of the process design, not an error; release comes from draft angles and ejectors (C wrong), and machining allowance is calculated separately into the forging's dimensions (D wrong).

### 接下来学什么
- [[cold-upsetting]] —— the same die-confined idea, pushed at room temperature
- [[roll-forging]] —— die forging's upstream blocker often uses it
- [[sawing]] —— the first cut of blocker prep: sawing
- [[free-forging]] —— its contrast: what confines shape when there is no die
- [[high-pressure-die-casting]] —— the liquid-state counterpart of the same die-copying idea
- [[normalizing]] —— the first post-forging heat treatment: refine grains, relieve stress