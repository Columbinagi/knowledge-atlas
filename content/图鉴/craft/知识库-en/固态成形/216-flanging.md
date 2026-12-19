## 216. Flanging

- id: `flanging`
- 主题: `t2`

### 你可能会说

> Tapping a thread in thin sheet leaves barely a few turns — flange it first.

### 是什么
Flanging uses dies to turn the edge of a hole or the outer rim of sheet into a vertical wall — threaded pre-holes, rivet holes, stiffening rims and assembly flanges on thin sheet all rely on it.

It shares press forming with drawing and bending, but the deformation concentrates in a narrow band at the hole edge or outer rim — which is why one stroke often finishes the job.

### 别名
Hole flanging (pre-pierced hole)、Edge flanging、Outer-rim flanging、Stretch-draw flanging

### 正文分点
#### Principle
Hole flanging: on sheet with a pre-pierced hole, the punch turns the material around the hole edge into a vertical wall — the material around the hole stretches and thins, and wall height is set jointly by the pre-hole diameter and the flange diameter. Edge flanging: the outer rim is turned up or down into a flange, edge material in compression (inward) or tension (outward). Deformation concentrates in a narrow band around the hole; push the wall too high and the material thins to cracking — the limiting flanging ratio (pre-hole diameter to flange diameter) is the feasibility criterion.

In stress terms the hole-edge material is stretched both circumferentially and radially while its thickness is lost to thinning — biaxial tension in a narrow deformation band; push past the material's elongation limit and it cracks, and no extra press tonnage will save it.

#### Flanging ratio: the quantified feasibility criterion

Feasibility starts with the ratio K = pre-hole diameter to flanged diameter (d/D), known as the flanging ratio. The smaller K is, the more the hole must be opened in one pass and the thinner the wall gets; each material-gauge combination has a limit, and below it the answer is a different process, not a different die. Low-carbon steel commonly flanges at a limiting ratio around 0.6 in one pass; high-strength steel and stainless sit nearer 0.7 (indicative, varying with grade and hole-edge condition — set by trial before production).

Read it backwards: given a flanged bore D and a desired wall height h, check both the flanging ratio and the height ceiling — the straight-wall geometric ceiling is about (D−d)/2, plus corner-transition and thinning corrections, estimated then confirmed on trial. If one pass will not do, pre-form first, flange in two passes, or switch to a clinch nut or weld nut.

#### Pre-hole and hole-edge quality

The pre-hole decides the outcome: its diameter sets the flanging ratio, its position sets whether the wall is level, its edge condition sets whether the part cracks from the rim. Piercing is fastest, but leaves a shear zone with a torn band, burrs and a work-hardened layer, and cracks usually start at burrs; for large ratios or small batches, drill, ream or fine-blank to keep the edge clean. Cut holes carry a heat-affected layer and dross and need dressing before flanging.

Hard rules: burrs must go, or be placed on the side that is not stretched; excessive piercing clearance deepens the torn band and micro-cracks; the pre-hole and punch must be concentric — eccentricity gives one high side, one low side, and often an early crack. Bias the hole tolerance positive: slightly large is safer, at the price of a slightly lower wall.

#### Material and gauge: what moves the limit

The hole edge sees circumferential stretch and thinning, so how high it can be flanged is really a question of tensile ductility. A material with high elongation and a high work-hardening exponent n spreads the thinning and does not neck first, so the limiting ratio is smaller; half-hard or hard-rolled stock has spent that reserve up front and usually needs annealing before flanging. Thickness ratio t/d matters too: thicker stock resists cracking better, and thin stock with a large hole is the worst combination.

Anisotropy shows up as a familiar shop-floor sight: wall height varies around the circumference and one direction ears or micro-cracks first, driven by the r-value spread from the rolling direction — rotating the flanged hole relative to the rolling direction in the layout helps. After flanging the wall is only 70–80% of the original gauge, so tapping and riveting strength should be figured on the thinned wall.

#### Punch shape and die parameters

The punch nose sets how easily material opens up: a spherical nose makes point contact and opens gradually, spreading the deformation and lowering stress concentration, so it can achieve a smaller flanging ratio — at the cost of a longer stroke; conical and parabolic noses sit in between and are common at large ratios; a flat nose with a corner radius suits small deformation and tall, straight walls, but too small a radius will crack.

Three die details to watch: a die radius that is too tight scrapes the material thin; punch-die clearance too small squeezes the wall and scratches the surface, too large lets the wall bulge and lose control of the root radius; the blank holder must hold the sheet down against lifting and sliding — too little force leaves the wall uneven, too much stops material flowing. Lubrication delays cracking, but too much oil lets the part drift off location.

#### What it makes
The vertical-edge family on thin sheet: threaded pre-holes before tapping (sheet-metal threads above roughly 2 mm gauge commonly flange first, gaining thread length beyond the sheet thickness), countersunk rivet flanges, stiffening rims for doors and covers, connection flanges of water and oil tanks, hemmed stiffening on architectural panels. Sizes from a few-millimeter hole flange to meter-wide rims. Accuracy usually tenths of a millimeter — flange height and hole position both hold. Volume: shares the press-die economics of blanking and drawing, medium batches and up; CNC turret punches can flange small batches too.

In industry flanging is everywhere: door frames and wheel-arch edges of body panels gain stiffness from outer-rim flanges, appliance and electronics sheet parts make their threaded bosses by hole flanging, and ducting and enclosures produce mating flanges directly by flanging. In volume production it usually runs in a progressive die lined up with blanking, drawing and tapping — the value being that the edge is stood up without adding a part.

#### Why "flange then tap" ranks high in sheet design
Tap directly into thin sheet and the effective thread length is just the gauge (1–3 mm) — a few turns and done, weak. Flanging stands the material around the hole up to 2–3 times the gauge, doubling the thread turns and greatly strengthening the joint, while saving material (no nut needed) — flanging's most practical gift to sheet-metal design. Design checkpoints: the flanged wall thins (a hole flange's wall runs 70–80% of the original gauge), so thread size must match flange height.

From a joint-reliability view, flanging delivers a thread with wall thickness behind it: the thread root is backed by a full ring of material, so it resists pull-out far better than a thread floating in thin sheet; and the hole edge becomes a radiused transition, so stress concentration is lower than at a plain hole. That is why flange-then-tap is often written into sheet-metal design rules.

#### Flange height vs thread size

Flange-then-tap means lining up two things first: the flanged bore is the tapping drill size, and coarse threads run roughly M3 at 2.5 mm, M4 at 3.3 mm, M5 at 4.2 mm and M6 at 5.0 mm (tap-drill handbook values, adjusted for tolerance class and material). Once the bore is fixed the height ceiling is essentially fixed too; the number of thread turns is roughly wall height divided by pitch.

The real dilemma is at both ends: thinner sheet allows a smaller absolute wall height, so small threads gain few turns; tighter space wants longer threads, yet a taller wall is thinner and easier for the tap to burst, with worse torque strength. Sizing the height for three to four full turns is enough; beyond that, switch to a clinch nut, a blind rivet nut or a locally thickened pad.

#### Outer-rim flanging: compressive vs stretch

Outer-rim flanging splits into two stress cases: turning the outer rim inward (a box end drawn in) puts the edge in circumferential compression, and the risk is wrinkling — once compressive stress passes the buckling limit the edge buckles into waves; turning it outward (a cover edge flared into a flange) puts the edge in circumferential tension, and the risk is the same as hole flanging: cracking and thinning.

The criteria differ too: the compressive case checks whether the ratio of rim radii exceeds the buckling limit, the stretch case whether the stretch-flanging ratio falls below its limit. The compressive case needs a blank holder or anti-wrinkle plate on the edge, and often two passes with a small angle first; the stretch case needs a generous radius, ductile material and a lower height. Once waves appear, restriking cannot flatten them out — the material is already surplus.

#### Typical defects
Flange mouth cracks: pre-hole too large, the flanging ratio over the limit, or burr micro-cracks on the hole edge — the wall top splits around the circumference. Uneven flange: eccentric pre-hole or poor locating, the wall height varies around the circle. Excessive thinning: stretching an under-ductile material too far. Wavy wrinkles on outer-rim flanges: compressive edge flanging buckling. The troubleshooting order is fixed: pre-hole quality first, flanging ratio second, die alignment last.

Defects map onto operations: pre-hole problems can be caught before flanging, flanging-ratio problems by process check, die-alignment problems show as eccentricity on the first part. Fix those three checkpoints and almost no flanging defect reaches the tapping stage.

#### Restriking, inspection and common tolerances

Flanging is not one hit and done: the wall springs back after stripping, flaring or closing in, the root radius springs back too, and squareness and height drift. Demanding parts get a restrike with a punch carrying a sizing offset; height consistency depends on the press bottom dead centre and the punch stroke, and die wear lets the height creep down — hold it with first-off checks and patrol inspection.

Inspection has three layers: look for cracks — fine splits around the top of the wall under the eye and a magnifier, penetrant testing on critical parts; measure height, squareness and bore with calipers, height gauge and plug gauge; prove the thread — a go/no-go thread gauge on flanged tapped holes, go through and no-go not. Thinning rate is the process indicator; section the part or use ultrasonic thickness checks to keep it in bounds.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flanging: the edge of a pre-pierced hole is turned up into a vertical wall, adding thread length and stiffness">
  <rect x="70" y="140" width="260" height="14" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M166 140 v-34 q0 -9 9 -9 h10 q9 0 9 9 v34" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linejoin="round"/>
  <rect x="182" y="52" width="36" height="34" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M200 34 v12 M193 40 l7 7 7 -7" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="224" y="70">Flanging punch ↓</text>
    <text font-size="12" x="120" y="96">Turned-up wall</text>
    <text font-size="12" x="62" y="178">Sheet</text>
    <text font-size="12" x="252" y="178">Pre-hole raised</text>
    <text font-size="12" x="70" y="208">Tap the wall: extra turns of thread on thin sheet</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="140" y1="92" x2="162" y2="106"/>
    <line x1="286" y1="172" x2="204" y2="136"/>
  </g>
</svg>
```

### 一句话
The hole edge turns up into a wall — doubling the thread turns available in thin sheet; flange-then-tap is standard sheet design practice.

### 使用场景
**什么时候用**
- Holes to be threaded in sheet parts — flanging extends the effective thread length
- Positions needing vertical assembly rims, stiffening rims or rivet countersinks on thin sheet
- Combined in-die with blanking and drawing (flange stations in progressive dies)
- Connection flanges on tubes and enclosures — flanging makes the mating face directly
- Load-bearing holes that want a smooth, radiused hole-edge transition
- Door, cover and bracket edges that need stiffness — outer-rim flanging saves the space a bead would take

**什么时候不用**
- High walls beyond the flanging ratio — pre-draw then flange, or weld a bushing
- Flanging holes in thick plate — thick stock has little ductility in reserve; drill and tap directly
- Joints needing full-length thread strength — flanged walls are thin; weld a nut instead
- Holes that will be finish-machined afterwards (bearing bores) — flanged walls are thin and out of round; machine instead
- Hard high-strength steel or magnesium that cannot be annealed — too little ratio margin; draw or machine instead
- One-offs with complex shape — a flanging die is not economic; bend and weld instead

### 主线位置
当前: 1
标题: Flanging flow
说明: Pre-hole quality decides the flange's fate

1. Pierce the pre-hole —— size it by the flanging ratio, pierce a clean hole
2. Deburr —— hole-edge burrs are crack seeds; remove them
3. Flange —— the punch descends, hole-edge material stands up into a wall
4. Restrike —— square the flange root, hold the height uniform
5. Tap or assemble —— thread the flanged hole, or straight to riveting

### 容易混淆
- vs **Deep Drawing**：deformation extent — drawing flows the whole flange into a cup (large-area deformation); flanging engages only the ring around the hole (local); deep cups take multiple passes, a flange one stroke. The difference is deformation extent and depth capability.
- vs **Hemming**：edge treatment — flanging stands a straight wall; hemming curls the edge into a round hook (hand-safe, wrapped stiffening); hemming is flanging's "curled variant". The difference is edge shape.
- vs **Bending**：bending folds straight outer edges (long, uniform deformation); flanging turns curved hole edges (circumference varying around the ring, tensile concentration); both draw a wall on the drawing but dies and deformation differ entirely. The difference is deformation location and stress state.
- vs **Beading**：flanging stands a vertical wall at the sheet edge, a bead presses a raised rib in the middle of the panel; neither adds material and both raise stiffness by changing the section, but flanging works the boundary and beading the interior. The difference is the stiffened location and the die form.

### 选择题
An M4 threaded hole is needed in 2 mm sheet. Why flange before tapping?
- A. Flanged holes look nicer
- B. Flanging raises the effective thread length from about one sheet gauge to two or three, greatly strengthening the joint
- C. The flanged hole is larger and easier to tap
- D. Flanging removes the need to drill
答案: B
解析: Direct tapping in thin sheet yields too few turns — flanging stands up a wall to lengthen and strengthen the thread, the standard sheet-design move; the flanged bore is about the same as a drilled hole (C), the pre-hole must still be pierced or drilled (D), and looks are not the goal (A).

### 接下来学什么
- [[bending]] —— flanging's straight-line sibling: press braking
- [[riveting]] —— flanged countersinks often prepare for riveting
