## 214. Bending

- id: `bending`
- 主题: `t2`

### 你可能会说

> Fold up a U bracket — two moves on the press brake.

### 是什么
Bending is the press operation that folds sheet, sections or tube along straight lines to an angle with dies or brake equipment — folded brackets, U parts and rolled cylinders all come from it, the basic forming means of sheet-metal work.

### 别名
Press braking、Folding、Roll bending (revolved cylinders)、Stretch bending

### 正文分点
#### Principle
The punch presses the sheet into the die: inside the bend the metal is compressed, outside stretched, with the neutral layer (the one that keeps its length) in between. On unloading the outer layers spring back and the angle opens — springback is bending's number-one variable: harder material, larger bend radius and thinner sheet all mean more springback, and the die angle must be pre-compensated by the predicted amount. The minimum bend radius concept: when the inner radius drops too far the outer layer cracks, and harder materials demand larger minimum radii (bending across the rolling direction gives better ductility; along the grain it cracks easily).

Springback can be understood as a ratio of elastic recovery: the outer layer is stretched close to yield, and the strain that comes back on unloading is roughly the yield strength divided by the elastic modulus — the higher the strength and the lower the modulus, the larger the share recovered. That is why high-strength steel and aluminium spring back so much; it is not the operator's craftsmanship.

#### Bend allowance and the neutral layer
The flat length of a bent part is the sum of the straight segments plus the arc length of the neutral layer through the bend zone. The neutral layer is not at mid-thickness: the smaller the r/t ratio, the further it shifts inwards, and in practice a K-factor describes its position as a fraction of the thickness from the inner surface — commonly 0.3 to 0.5 (indicative, varying with material, r/t and tooling).

The flat pattern is therefore a job calibrated to the shop's own conditions: change the material, the V die or the inner radius and the developed length changes. Bend one trial piece, measure the actual allowance, freeze the coefficient into the process sheet or CAM, and only then blank in volume.

Designers should give the inner radius or state 'per die R', not just the outside angle; and dimension from one common side, otherwise blanking and bending work from different datums and the dimension chain fights itself.

#### Compensating springback
Shops compensate springback in four ways: cut the die angle smaller than the target (overbending); press the punch to bottom dead centre so the whole bend zone goes plastic (bottoming); correct the punch angle during tryout; or let a CNC brake compensate angle by angle from a material library. The first two live in the tooling, the last two in the machine and its parameters.

Another route is not to let springback happen freely: stretch bending applies axial tension while bending, driving the whole section plastic and squeezing springback to a minimum — at the cost of dedicated equipment and grippers, suited to long section and tube parts.

#### Tools and press brakes
Press brakes are hydraulic or servo-electric by drive, and the heart of the setup is a die pair: the upper punch and the lower V die. The V opening is usually six to ten times the sheet thickness (typical magnitude, varying with material and target radius); the narrower the V, the higher the tonnage and the smaller the inner radius it can produce.

Punches come as sharp tips or goose-necks, the goose-neck clearing bends already made; lower dies come as single-V, multi-V or with a radius. Die selection asks first whether the punch can get in without interference, then about radius and tonnage — not the other way round.

Bending force rises with the square of thickness, with bend length and material strength, and falls as the V widens — so thin, long parts can still run out of tonnage. The back gauge locates the part, but if its stop face rests on an already-bent edge it pushes the part off position, so the locating strategy belongs in the program too.

#### What it makes
Straight-line folded parts: enclosures and cabinets, brackets, angle irons, clamps, heat-sink fins, electrical boxes; bent tube and sections: exhaust pipes, handles, frames. Thickness from tenths to over ten millimeters, lengths of meters. Angle accuracy usually a few tenths of a degree, dimensions tenths of a millimeter — CNC brakes hold this stably. Volume elasticity is extreme: brake tooling changes fast, so small batches and even one-offs pay (fabrication shops do this daily); large volumes use progressive dies that punch and bend together.

The size range is enormous: the same machine bends thin sheet for a phone bracket today and thick plate for a cabinet tomorrow — what changes is the tooling and the program, not the machine, and that is the root of a sheet-metal shop's scheduling flexibility.

#### Material and temper
Mild steel bends best: small minimum radius, moderate springback; stainless work-hardens fast, springs back more and marks easily; aluminium has a low elastic modulus and high springback, and hard tempers crack, so annealed (O) or half-hard temper is usual; high-strength steel springs back most and is the harshest on radius and compensation.

Keep the bend line across the rolling direction or at an angle to it; bending along the grain makes the outer layer crack more easily. Burrs and micro-cracks on the sheared edge are crack starters — deburr after blanking before bending.

Surface condition also decides: galvanized sheet cracks and powders its zinc layer when bent, so exposed bends need allowance; pre-painted and coil-coated sheet needs a larger bend radius or the coating cracks. Form-then-coat versus coat-then-form is often settled by the appearance grade.

#### Bend sequence and interference
Complex folded parts need a bend sequence: later bends may collide with finished faces or the tooling — which edge bends first is daily process planning; narrow U cavities also raise the question of whether the punch fits in. "Inside before outside, small before large" is the common mantra, but every part gets its own sequence. The lesson for sheet-metal designers: design each fold to be actually reachable, in a feasible order.

Sequencing also has to consider die shape and locating method together: a goose-neck punch clears a finished edge but with limited clearance; a back-gauge stop face that can only rest on a slope loses locating accuracy. The sequence sheet is not just which stroke comes first — it includes which die per stroke, how to locate, and whether the part is turned over in between.

#### Tube bending
Tube bending is the other branch of the family: rotary draw bending (the bender clamps the tube end and swings it round a die), roll bending (three rolls), push bending and stretch bending. Bend radius is usually quoted in tube diameters, commonly one to three diameters for air-conditioning and exhaust parts (typical magnitude); the smaller the multiple, the harder the job.

The tube must be supported against collapse: fill it with sand, insert a mandrel, or heat it locally. Without internal support the inside of the bend wrinkles, the outside thins and the section ovals; ovality and wall-thinning rate are the acceptance criteria for bent tube.

Tube bending springs back too, the harder the larger the diameter-to-wall ratio; after bending the part is calibrated and stress-relieved, and welded tube needs the bend zone kept away from the weld seam so the seam does not become a crack starter.

#### Bend rules for designers
The inner radius must not be below the material's minimum bend radius, generally at least equal to the sheet thickness (indicative: softer stock can go smaller, harder stock needs more). The flange needs enough height — too short and it cannot be held, and the die collides; a common requirement is flange height no less than thickness plus inner radius (indicative).

Holes and cut-outs need distance from the bend line; too close and they distort. As a rule of thumb, keep hole edges at least two thicknesses outside the bend zone (indicative). A bend line running straight through a hole or notch is the most common cause of rework in sheet-metal design.

Symmetric parts should be bent symmetrically to limit twist; bends in different directions need the flat direction and datum face marked on the drawing; and tolerances should not exceed what the die can hold — bend angles are usually toleranced in degrees, lengths in millimetres.

#### Typical defects
Cracks: radius too small or the bend line runs with the rolling direction — the outer layer splits. Springback out of tolerance: inaccurate compensation; batch-to-batch material variation can make one die yield different angles. Marking: die radius too sharp or debris embedded, printing impressions on the outer face. Twist: asymmetric sections or asymmetric bending warp the part. Sheet-metal defects mostly resolve around three things: radius, springback, bend-line direction.

Defects split into one-off and progressive kinds: cracking usually means design and material do not match, and only a radius change or another material cures it; springback drift and marking are usually progressive — die wear, batch variation, cleanliness — and are caught by first-off checks and sampling. Sorting them this way keeps troubleshooting off the wrong level.

#### Inspection and batch stability
First-off inspection checks angles with a protractor or template and sizes with calipers or a CMM. What is inspected is the finished angle after springback, not the die angle; sampling continues mid-batch because die wear and material batch drift move the angle slowly.

Cracks are sampled visually and with penetrant testing (PT); marks and scratches are graded against the appearance spec; twist is checked on a surface plate with feeler gauges. Bending an already-bent spot work-hardens it and makes cracking more likely, so rework is limited to fine adjustment.

#### Boundaries with neighbouring processes
This card covers cold bending of sheet, sections and tube: press braking, roll bending and stretch bending. Continuously curved parts belong to deep drawing, upstanding walls at hole edges and rims belong to flanging, continuous forming of a section from coil belongs to roll forming, and hot bending is a different window under heated conditions.

Bending is not isolated either: flat length depends on blanking quality, and bending is usually followed by welding, deburring and coating. Weld heat input can move the bend angle again, so parts bent before welding need allowance for post-weld correction; bent tube goes on to hydroforming, see [[hydroforming]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Bending: the punch presses the sheet into a V die to the set angle; dashed lines show the sprung-back position after unloading">
  <path d="M104 158 L168 112 L232 158" fill="none" stroke="var(--gray-4)" stroke-width="12" stroke-linejoin="round" opacity="0.35"/>
  <path d="M116 146 L176 106 L236 146" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linejoin="round"/>
  <path d="M126 140 L178 102" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M232 148 L186 118" fill="none" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M150 52 h52 v30 l-26 20 l-26 -20 Z" fill="var(--brand)" opacity="0.85"/>
  <path d="M176 20 v14 M168 27 l8 7 8 -7" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="168" y="14">Punch ↓</text>
    <text font-size="12" x="96" y="186">V die</text>
    <text font-size="12" x="240" y="96">Sheet</text>
    <text font-size="12" x="120" y="128">Springback (dashed)</text>
    <text font-size="12" x="63.4" y="208">Angles compensate springback; batches shift, retune</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="120" y1="182" x2="130" y2="162"/>
    <line x1="252" y1="100" x2="232" y2="110"/>
  </g>
</svg>
```

### 一句话
The sheet is pressed to an angle along a straight line — it springs back a little on unloading, and the die angle exists to compensate exactly that.

### 使用场景
**什么时候用**
- Straight folded sheet parts: enclosures, brackets, panels, clamps — the standard sheet-metal operation
- Spatial bends of tube and sections: pipes, frames, handles
- Small batches through large — CNC brake flexibility makes even small runs cheap
- Large parts that need local stiffness: one folded edge as a stiffener is cheaper than thickening the whole sheet

**什么时候不用**
- Continuously curved surfaces — that belongs to drawing or roll forming
- Inner radii below the material's minimum bend radius — redesign or use a softer alloy
- Complex closed 3D bodies — bending cannot close a section
- One-piece parts needing a closed section or a continuous curved transition — welded assemblies or deep drawing fit better

### 主线位置
当前: 1
标题: Press brake flow
说明: Tens of seconds a piece on CNC; springback compensation is the key

1. Blank —— laser or blank out the flat pattern (bend allowance included)
2. Locate —— back gauge positions each bend consistently
3. Bend —— program bends each angle stroke by stroke, inside first
4. Inspect —— CMM or calipers on angles and sizes, correct the compensation
5. Surface prep —— deburr and wash, on to welding or coating

### 容易混淆
- vs **Deep Drawing**：line vs surface — bending folds angles along straight lines (local deformation); drawing pulls the sheet into curved hollow bodies (large-area flow); both form sheet but in different deformation domains. The difference is deformation extent and output shape.
- vs **Roll Bending**：both bending — the brake presses straight corners; the 3-roll machine curves sheet into cylinder arcs (continuous curvature). Large-diameter, continuous-curvature shells go to roll bending. The difference is curvature character.
- vs **Flanging**：bending folds straight outer edges; flanging turns up hole edges or curved rims into short walls; folded and flanged parts look alike on drawings but deformation and dies differ. The difference is deformation location.
- vs **Hemming**：Bending folds an angle; hemming folds the edge back 180° to wrap another layer — both use bending equipment, but hemming is an assembly-forming step whose job is wrapping and locking. The difference is the fold angle and the function.
- vs **Roll Forming**：Bending presses one part at a time; roll forming runs strip through successive roll stands to build a section continuously, coil-fed. One is per part, the other is per coil. The difference is continuity and volume.

### 选择题
The same brake die on the same material batch now yields angles consistently too open (excess springback). The likeliest cause?
- A. The batch's hardness or tensile strength rose, raising elastic recovery
- B. The die is worn out
- C. The shop lighting dimmed
- D. The sheet is too thick
答案: A
解析: Springback grows with material strength and hardness — batch hardness drift is the common cause of springback drift; the fix is recompensation or a new batch; sheet thickness changes the deformation zone size, not the "more open" direction (D), and die wear usually drifts dimensions rather than systematically opening angles (B).

### 接下来学什么
- [[flanging]] —— another member of the bending family: hole and edge flanges
- [[deep-drawing]] —— from straight folds into curved forming
- [[hydroforming]] —— the bent tube's next step: hydroforming
