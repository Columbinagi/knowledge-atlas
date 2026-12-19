## 222. Drawing

- id: `drawing`
- 主题: `t2`

### 你可能会说

> Steel wire wants thin, straight and bright — one pass through the drawing die.

### 是什么
Drawing pulls metal billet through the die hole, shrinking the section and lengthening the piece — the finishing operation for steel wire, copper wire, bright bar and precision seamless tube; "wire drawing" is exactly this. Ambient cold drawing dominates; warm and hot drawing also exist for materials with very poor ductility (some tungsten and titanium products), at the cost of heavier equipment and energy use.

### 别名
Wire drawing、Cold drawing、Cold pulling、Stretching (shop usage; not the tensile test)、Tube drawing (tube)、Cold-drawn stock (product form)

### 正文分点
#### Principle
The billet's (wire rod or tube's) pointed end threads through the die hole; the puller grips and draws — the metal is dragged through the narrowing cone, exiting smaller and correspondingly longer. Deformation happens in a short zone inside the die cone, the material radially compressed and axially stretched. One pass reduces the area only so much (tens of percent per pass for wire); fine wire takes many passes: draw one, anneal one (to remove hardening), until the target diameter. Dies are carbide or diamond draw dies, and the hole's precision prints directly onto the product.

#### What it makes
Slender constant-section wire, bar and tube: from millimeter wire rod to ultra-fine steel wire tens of microns across (tire cord, steel cord), bright precision bar (cold-drawn steel: tight tolerance, bright surface, installable as-is), precision seamless tube (hydraulic lines, gas cylinders, heat-exchanger tube). Precision is its signature: cold-drawn bar at hundredths of a millimeter tolerance, clean surface needing no machining — "cold-drawn bright stock" is a material form born to save cutting. Volume: from a few kilograms of R&D stock to continuous production lines.

#### Drawing's limit is the pull itself
Drawing is driven by tensile force, but the material's tensile strength is the ceiling — exceed it and the wire snaps. So per-pass reduction is limited and intermediate anneals must restore ductility; lubrication (drawing powder, phosphate films) spends the pull on deformation rather than friction. This mechanical logic decides: drawing suits "thin, long, small-section" sizes; chunky work yields to rolling and extrusion (they push and press — unafraid of snapping).

#### Typical defects
Wire breaks: pull over the limit or lubrication failure — frequent breaks mid-draw signal multi-pass parameter trouble. Scratches and bambooing: worn die or debris, axial scratches and periodic diameter waves. Oversize: a worn die hole lets the product grow. Hydrogen embrittlement: improper pickling charges the metal with hydrogen and embrittles it (a mortal sin for high-strength wire). Look at lubrication and the die first — drawing quality's two great variables.

#### Stress in the Deformation Zone: Two Compressions, One Pull
The deformation zone sits in a short stretch inside the die cone: the wall compresses the stock radially, the gripper pulls it axially, and the bearing adds extra friction at the exit — the billet sits in a "two compressions, one pull" stress state. That map sets drawing's built-in weakness: hydrostatic pressure is not high enough, so ductility is used less fully than in extrusion, and a slightly bold reduction will neck and snap at the exit.
The pull is eaten by three parts: the work to yield and harden the material, friction on the die wall, and extra friction at the bearing. The first two scale with reduction and die angle; the third depends on lubrication and bearing design. Die angle has an optimum: too small and the contact length (hence friction) grows; too large and extra shear concentrates at the entry, with centre cracking at the exit (centre burst). Wire dies usually run only a few to about a dozen degrees of half angle (indicative).

#### Per-Pass Reduction and Pass Scheduling
Per-pass reduction (the percentage cut in cross-section) is the first process parameter: a big bite means few passes and high output, but the drawing stress soon nears the exit material's tensile strength, so breakage risk and die wear jump; a small bite means many passes and anneals, and cost will not come down. Carbon steel wire typically runs from the high teens to the thirties of a percent per pass (typical magnitude; varies with grade, lubrication and pass sequence) — it is not a standard value, but the window each plant tunes by breakage rate.
Pass scheduling strings those reductions into a route from coarse to fine: at the rough stage ductility reserves are ample, so bites can be larger; at the finishing stage tolerance tightens and hardening has piled up, so bites must shrink. Bad scheduling shows up as an abnormally high break rate at one pass — the fault is often not that machine but the hardening handed over by the pass before. Reduction also couples with speed: at high speed the deformation heat cannot escape, the die heats up, the lubricant film fails, and the allowable bite must come down.

#### Intermediate Annealing and Recrystallization
Every die passage piles up more dislocations: strength and hardness rise, ductility and toughness fall — that is work hardening (see [[work-hardening]] for the mechanism). Once hardening reaches its limit, the next pull necks and snaps at the exit; intermediate annealing lets dislocations rearrange and recrystallize into fresh equiaxed grains, restoring ductility. Too cool and recrystallization is incomplete; too hot and grains coarsen, so later passes produce orange peel and strength drops too far.
For high-carbon wire (tire cord, spring wire, prestressing wire), intermediate softening is often more than "annealing": lamellar pearlite is converted into fine, even pearlite (sorbite; the old shop name is lead patenting, now mostly replaced by alternative media) so the cementite lamellae become fine and uniform — the wire then draws without cracking and tolerates larger reductions.

#### Surface Preparation and Lubrication: Phosphating and Soaping
Friction conditions in drawing almost decide the outcome. Before the die, the stock gets a carrier film: acid pickling removes scale (see [[acid-pickling]]), phosphating grows a porous phosphate film that both separates metal from die and holds lubricant, and soaping (dipping in sodium stearate) lays a soap layer on top. What actually lubricates is the film-and-soap combination, not oil wiped on by hand.
Lubricants split into dry and wet routes: dry drawing uses soap powders (calcium and sodium soaps), suited to high-speed continuous wire drawing; wet drawing uses emulsions or drawing oils for heavy coils, high line speeds and cooling. Failure signs are blunt: pull rises, the die heats, the surface dulls and roughens, die consumption doubles. Mismatches such as too thin a phosphate film or uneven soaping account for more breakage and scratching than the die itself.

#### The Die: Hole Zones and Life
A wire die hole is not a simple cone but a set of zones: entry (lead-in and lubricant build-up), lubrication zone (holds lubricant), approach (the working cone where reduction happens), bearing (final sizing) and back relief (avoids exit scratching). Bearing length balances size against friction — too long and friction and pull climb; too short and size holding and die life suffer.
Die materials tier by product: cemented carbide balances wear and cost and is the mainstay for steel and copper wire; polycrystalline diamond (PCD) suits fine wire, high speed and long life; natural diamond is the most wear-resistant and is kept for ultra-fine wire. The direct result of a worn hole is a product drifting over the upper size limit — so on "size out of tolerance", check the die first, not the raw stock.

#### Tube Drawing: Sink Drawing and Mandrel Drawing
Tube drawing has one more degree of freedom than wire or bar: sinking (no mandrel, wall stays about the same or thickens slightly) reduces diameter only, while mandrel drawing (fixed short plug, long mandrel or floating plug) reduces diameter and wall together. Sinking is simple and cheap but gives poor inner surface and wall control; mandrel drawing holds wall and bore tolerance and is the mainstream route for precision seamless tube (hydraulic cylinder barrels, gas cylinder tube, heat-exchanger tube).
The floating plug is a key tube-drawing technique: the plug is not fixed — it floats in the deformation zone on the balance between tube wall and plug forces; long tubes can be drawn continuously with a clean bore, but the window is narrow — a drifting plug scratches the inside, a bad one snaps the tube. Precision tube often runs "cold pilger rolling + drawing": rolling brings the wall close to size, drawing trims dimensions and surface.

#### Properties After Drawing and Where It Fits
Drawing is cold deformation, so the product carries work hardening: cold-drawn high-strength wire gains tensile strength from the amount of reduction (prestressing wire, strand, spring wire), but ductility and toughness fall together, and later cold bending, heading or coiling may crack. Whether to keep the hardening, and how much, depends on use — prestressing wire wants strength, while cold-drawn fastener stock is annealed soft before heading.
Uneven deformation (skin against core, extra shear from the die angle) leaves residual stress, so slender products bend easily; straightening and a low-temperature stress relief are the usual post-treatments. Where it fits: fine, long, constant-section, high-precision and clean goes to drawing; high-volume plate and sections go to [[rolling]], thick stock for precise cups to [[cold-extrusion]], hollow complex sections to [[hydroforming]], and threads to [[thread-rolling]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Drawing: the billet is pulled through the die's conical hole, smaller and longer; intermediate anneals restore ductility between passes">
  <path d="M170 78 h60 v70 h-60 Z" fill="var(--gray-4)" opacity="0.4"/>
  <path d="M170 92 L206 108 L206 118 L170 134 Z" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="70" y="103" width="100" height="18" fill="var(--orange)" opacity="0.88"/>
  <rect x="206" y="107" width="130" height="10" fill="var(--orange)" opacity="0.88"/>
  <path d="M348 112 h20 M358 105 l11 7 -11 7" stroke="var(--brand)" stroke-width="2.4" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="352" y="88">Pull →</text>
    <text font-size="12" x="92" y="88">Billet</text>
    <text font-size="12" x="176" y="70">Die (conical hole)</text>
    <text font-size="12" x="252" y="140">Exit thinner, longer</text>
    <text font-size="12" x="70" y="196">The pull is the ceiling: anneal between passes</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="196" y1="74" x2="196" y2="90"/>
    <line x1="272" y1="134" x2="272" y2="118"/>
  </g>
</svg>
```

### 一句话
The bar is pulled through the die hole — smaller and longer; wire, bar and tube all rely on it for finishing.

### 使用场景
**什么时候用**
- Production of wire, fine bar and precision tube: steel/copper wire, tire cord, cold-drawn bright bar, precision hydraulic tube
- Bar and tube wanting tight tolerance, clean surface and no machining
- Small, high-strength wire (cold-drawn work hardening is free strength)
- Cut-to-length delivery of bright precision bar and tube: hydraulic cylinder barrels, heat-exchanger tube, gas cylinder tube
- Wire as an intermediate: drawing before stranding, coating or coiling feeds the next process

**什么时候不用**
- Chunky sections — the pull cannot carry them; rolling and extrusion's territory
- Variable sections — drawing only makes constant sections
- One-shot heavy reduction — hot extrusion instead; do not force the pull
- Parts whose surface is already precision-formed — drawing would destroy the profile
- Very short, very thick billets — traction and gripping cost more than the part; extrude or machine instead

### 主线位置
当前: 1
标题: Drawing flow
说明: A multi-pass cycle; every pass pairs with annealing and lubrication

1. Point and thread —— swage the billet's end through the hole, engage the puller
2. Lubricate —— phosphate or drawing powder builds the lubricant film
3. Draw —— pass by pass through the die, section down, precision up
4. Intermediate anneal —— restore ductility for the next pass
5. Cut and inspect —— straighten and cut to length, check diameter and surface

### 容易混淆
- vs **Cold Extrusion**：pull vs push — drawing pulls the billet through the hole (in tension, so not too thick); cold extrusion pushes metal out the orifice (in compression, handles thick stock and cups); both yield high-precision small sections from different mechanical boundaries. The difference is drive direction and applicable sizes.
- vs **Rolling**：die hole vs roll gap — drawing's single-hole dies are precise (hundredths of a millimeter) and suit fine sizes; rolling's gap is efficient and suits big output. Fine wire and precision bar go drawing; plate and sections go rolling. The difference is precision, efficiency and size domain.
- vs **Deep Drawing**：both say "drawing" in Chinese, utterly different — wire drawing changes section (wire/bar/tube); deep drawing turns sheet into cups and shells; one lives in the metallurgical plant, the other in the press shop. Close names, different worlds.
- vs **Surface Brushing**：same name in Chinese, different trade — surface brushing is a grained finish (stainless and aluminium sheet appearance work) that changes texture, not size; drawing is plastic forming that changes section. Check whether the part's dimensions changed and they separate at once.

### 选择题
Ultra-fine steel wire (tire cord, say) must be drawn below tenths of a millimeter. Why "draw one, anneal one"?
- A. Annealing makes the wire harder and stronger
- B. Each cold-draw pass work hardens; once ductility is spent the wire snaps — annealing restores ductility so drawing can continue
- C. Annealing is for rust removal
- D. Annealing enlarges the die hole
答案: B
解析: Drawing's mechanical ceiling is tensile strength — hardening accumulates to the break point; intermediate recrystallization anneals are mandatory for multi-pass fine drawing; annealing is precisely softening (A has it backwards), rust removal is pickling's job (C), and the die hole has nothing to do with annealing (D).

### 接下来学什么
- [[fine-blanking]] —— the sheet version of the same high-precision route
- [[work-hardening]] —— the mechanism behind drawing's strength itself
- [[acid-pickling]] —— upstream descaling and the hydrogen-embrittlement discipline: acid pickling
- [[rolling]] —— the upstream high-volume thickness reduction: rolling
- [[cold-extrusion]] —— cold forming by pushing instead: cold extrusion
