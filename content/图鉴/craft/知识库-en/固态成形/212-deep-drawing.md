## 212. Deep Drawing

- id: `deep-drawing`
- 主题: `t2`

### 你可能会说

> Where does a beverage can's cup shape come from — deep drawing.

### 是什么
Deep drawing is the press operation in which a punch pulls flat sheet into the die cavity, turning it into an open hollow part (cups, cans, boxes) — automotive body panels, sinks, cartridge cases and can cups all come from it.

In process classification it belongs to the material-flow family of forming — the sheet neither separates nor melts, it is only redistributed in shape.

### 别名
Draw forming、Drawing、Deep draw forming (mind: this "drawing" is not the tensile test)、Cup drawing

### 正文分点
#### Principle
The blank holder first clamps the sheet's outer rim; the punch descends and "drags" the center of the sheet into the die — the flange region flows between holder and die radius, shrinking and curling into the cavity. The metal is not "pushed" out by the punch but "pulled" in: the flange is in compression and wrinkles (hence the holder is mandatory), while the wall is the force-carrying zone in tension and tears (the wall cannot thin forever). Wrinkling and tearing are drawing's two mutually constraining failure modes; holder force, die radii and lubrication all find their balance inside this tension.

#### How the stress travels: flange compressed, wall stretched
The flange sees two forces at once: the punch drags it inward radially (tension), while its circumference must shrink (compression). The compression side loses stability first — too little holder constraint and the flange buckles out of plane into waves, the first site of wrinkling. The circumference shrinks toward the centre, so flange metal is essentially being squeezed inward in its own plane.

Once the metal crosses the die radius into the wall the job changes: the wall no longer shrinks in circumference but transmits the punch force down along the generatrix, paying for it by thinning. The wall is the force-carrying band; its failure mode is a longitudinal tear, usually near the punch radius where it is thinnest. Raising holder force raises friction and tightens the wall; relaxing it lets the flange wrinkle first.

#### Draw ratio and passes: how deep one stroke reaches
Capability is measured by the draw ratio: m is cup diameter divided by blank diameter; the smaller m, the more severe the deformation. The limit m is not a material constant — it moves with relative thickness, radii, lubrication and holder conditions; thicker, more ductile, better-lubricated stock allows a smaller m.

When one stroke is not enough, split the total deformation into passes by multiplying the pass ratios, with intermediate annealing between passes to restore the ductility lost to work hardening. For low-carbon steel the first-pass limit is of the order of 0.5 and later passes about 0.75 to 0.8 (handbook order, subject to material and trials); deep cups therefore run three to five passes.

Ironing forces the wall through a clearance smaller than the sheet, thinning it while improving dimensional accuracy and surface quality. Beverage can bodies and cylindrical cell cans take the draw-plus-iron route: draw a cup, then iron it long.

#### Choosing the material: r-value, n-value and earing
Deep drawing asks three things of sheet: a high r-value (plastic strain ratio) means strong resistance to through-thickness thinning; a high n-value (work-hardening exponent) means continued hardening during forming and delayed local necking; high elongation and a low yield ratio let the metal flow. Deep-drawing grades of low-carbon steel and IF steel are built in exactly this direction (specific grades per the ordering standard).

Anisotropy comes from rolling texture: different r-values in different directions make ears at the cup mouth, removed by trimming allowance; the yield plateau of low-carbon steel leaves Luders-band stretcher strains on the surface, broken up beforehand by temper rolling. Stainless work-hardens fast and needs multiple passes with intermediate annealing; aluminum and copper draw well but gall easily, so lubrication and surface treatment must be matched.

#### Radii, clearance and holder force: the die's three knobs
A small die radius raises flow resistance, invites tearing and galling; a large one leaves the flange unsupported and invites wrinkles. A small punch radius thins and splits the bottom radius; an oversized one leaves the bottom shape soft. The first-pass die radius is typically four to eight times the sheet thickness, decreasing in later passes, and the punch radius is slightly smaller than the die radius (handbook order).

Clearance is set from sheet thickness, slightly larger per side: too small thins and scores, too large wrinkles and loosens dimensions. Holder force is estimated as holder area times unit pressure — for low-carbon steel the unit pressure is of the order of one to three megapascals (handbook); panels then even the flow out with zoned holders and draw beads.

#### Lubrication: friction is both helper and enemy
Friction acts in three places: under the holder, at the die radius and at the punch radius. Some friction under the holder helps suppress wrinkles, but friction at the die radius directly raises the draw force and tears the wall sooner; overall friction coefficients are typically 0.05 to 0.15 (indicative, varying with oil and pressure).

Drawing oils therefore have to be extreme-pressure types that survive boundary lubrication under high pressure; stainless and aluminum gall easily, so high-viscosity oil or a protective film is used. Too little lubrication is a common route to galling and tearing; too much weakens the holder's grip on the flange and makes the flow uneven.

#### Speed, temperature and hydro-mechanical drawing: edges of the window
Speed is a process parameter too: on a conventional mechanical press line, panel drawing at a dozen-plus strokes per minute is the typical order; running too fast brings friction heat, breaks the lubricant film and destabilizes the flow.

At the temperature end, warm drawing heats the blank into the range where ductility improves but recrystallization has not begun. Hydro-mechanical drawing uses fluid counter-pressure to press the sheet onto the punch, raising the limit draw ratio and suppressing bottom tearing; it suits aluminum and deep cavities, and is not the same as tube hydroforming.

#### Springback and restriking: the drawn shape still needs correcting
Drawn parts spring back after ejection too: elastic recovery plus residual-stress release open or close the mouth diameter, warp the flange and bulge the wall; uneven wall thickness and clearance amplify it, and thin deep cups are the hardest.

The answer is restriking and compensation: a restrike presses the part home with negative clearance or small radii; panels cancel springback with draw beads, over-forming and die compensation. Ironing, because the whole wall is squeezed, gives better dimensional stability.

#### What it makes
The open-hollow family: automotive fenders and door inners (panel drawing), kitchen sinks, lamp housings, cartridge cases, can cups, motor housings. Thickness from tenths to several millimeters; deep, high draw-ratio cups need multiple passes (draw once, anneal, draw again). Accuracy: contour and depth usually tenths of a millimeter; wall thickness varies (thick at the cup mouth, thin at the bottom radius), springback and warp are the norm, mating areas collected by restriking. Volume: heavy die investment, medium batches and up — the same "die replication" volume logic as blanking.

#### Why panel drawing is hard
Automotive body panels (doors, fenders) are not regular cups — complex curvature, uneven depth, free outlines, so flange flow varies everywhere: one side wrinkles while the other tears. Countermeasures: addendum surfaces (grow the part into process shapes so flow evens out), draw beads (local resistance strips tuning the flow), and multiple simulation rounds to tune the die. Panel dies are among the dearest of press dies — several million to ten million yuan a set — which is why "body panels" are the difficulty benchmark of the die industry.

#### Typical defects
Wrinkles: wavy folds on flange or wall — holder force too low or uneven flow. Tears: longitudinal splits near the bottom radius — deformation past the limit, radius too small, poor lubrication. Ears: four symmetric ears at the cup mouth, the signature of the sheet's rolling anisotropy. Galling: lubrication failure scratches the surface. Read defect location to ask "where did the flow go wrong": mouth problems point to the holder, bottom problems to force transmission.

#### Process chain: from coil blank to finished part
The typical volume chain is: coil blanking, draw the main form, trim, pierce, flange, restrike; panels often need four to six operations on progressive dies, transfer presses or tandem press lines. Die spotting and tryout tuning of the draw beads and holder zones are unavoidable before volume production.

The division of labour with the neighbours is clean: blanking separates, bending folds a line, flanging turns up a local wall, drawing turns the whole sheet solid. Fenders, door inner and outer panels and sinks, and on NEVs aluminum battery shells and cylindrical steel cell cans, are all typical parts on this chain.

#### Quality criteria: when a drawn part passes
Pass or fail splits into what you see and what you measure: no tears, no wrinkles, no galling or press marks, a level mouth are the floor; contour and depth, wall-thinning rate and springback deviation are the hard numbers — panel practice commonly keeps maximum thinning around two tenths, subject to company standards.

The shop-floor order is usually first-piece full inspection, batch sampling and die-condition checks; die tuning moves the holder zones first, then draw-bead height, and only then clearance and lubrication. When tears and wrinkles appear together, reduce the draw severity first (change the blank or add a pass), then adjust the holder — the two trade off against each other.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Deep drawing: the punch pulls the sheet into the die cavity into a cup, the blank holder clamping the flange against wrinkles">
  <rect x="196" y="42" width="30" height="72" rx="3" fill="var(--brand)" opacity="0.85"/>
  <rect x="196" y="114" width="30" height="34" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M120 96 h64 v10 h-10 v52 q0 8 8 8 h48 q8 0 8 -8 v-52 h-10 v-10 h64" fill="none" stroke="var(--orange)" stroke-width="4" stroke-linejoin="round"/>
  <rect x="150" y="86" width="34" height="10" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="238" y="86" width="34" height="10" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="186" y="96" width="50" height="76" fill="none" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.9"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="232" y="34">Punch ↓ pulls sheet</text>
    <text font-size="12" x="66" y="92">Sheet (flange)</text>
    <text font-size="12" x="146" y="78">Holder (anti-wrinkle)</text>
    <text font-size="12" x="288" y="128">Die</text>
    <text font-size="12" x="150" y="204">Holder: low wrinkles, high tears</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="300" y1="124" x2="282" y2="122"/>
    <line x1="170" y1="82" x2="162" y2="86"/>
  </g>
</svg>
```

### 一句话
The punch pulls the sheet into the die and it becomes a cup — the holder clamps the flange so it cannot wrinkle; that tension is all of drawing.

### 使用场景
**什么时候用**
- Volume production of open hollow parts and complex curved panels
- Shell parts wanting a seamless body with continuous wall (not welded up)
- Ductile materials (low-carbon steel, stainless, aluminum, copper) with volume enough to carry the die
- Thin-walled deep cavities such as aluminum battery shells and cylindrical steel cell cans
- Shell parts that want one-piece forming with few welds and few operations

**什么时候不用**
- Small batches — the die will not amortize; spin (revolved shapes) or weld sheet instead
- Closed parts with closed bottoms — drawing makes open parts; closure comes later or by assembly
- Over-deep cups (high depth-to-diameter) — multi-pass cost is high; spin or extrude instead
- Deep stainless cups of poor ductility and fast work hardening — multi-pass annealing is costly; compare hydro-mechanical drawing or weld-up
- Very thin parts demanding strict wall uniformity — plain drawing varies the wall; choose another process

### 主线位置
当前: 1
标题: Deep drawing flow
说明: Hold, draw, restrike; deep cups cycle multiple passes

1. Blank —— blank out a round or shaped sheet
2. Hold —— the blank holder clamps the flange against wrinkles
3. Draw —— the punch pulls the sheet into the die into a cup
4. Redraw —— deep cups anneal and draw again, deepening pass by pass
5. Restrike and trim —— correct springback, trim the excess, pierce to finish

### 容易混淆
- vs **Blanking**：separating vs forming — blanking cuts the sheet apart; drawing flows the sheet continuously into a solid body; the two often appear in sequence in one progressive die. The difference is whether material separates.
- vs **Metal Spinning**：both hollow revolved parts — drawing forms in one die stroke, economical at volume, complex shapes OK; spinning herds the metal round by round with a roller, fast per piece, revolved shapes only. Small-batch deep cups go spinning, volume complex parts go drawing. The difference is volume and shape domain.
- vs **Flanging**：direction — flanging turns a hole edge or rim up into a short wall (local small deformation); drawing drags the whole sheet into a cup (large-area flow); flanging often follows drawing. The difference is deformation extent and location.
- vs **Cold Extrusion**：sheet flow versus volume distribution — cold extrusion (impact extrusion) squeezes metal out through a die opening, with wall thickness set by cavity and clearance, a bulk-forming route; drawing flows the whole sheet into a hollow part at nearly constant thickness. Short thick-walled cups in small batches can go cold extrusion; volume thin deep cavities go drawing. The difference is sheet flow versus volume distribution.

### 选择题
The flange edge wrinkles during drawing. The most direct countermeasure?
- A. Raise the punch speed
- B. Increase blank holder force (add draw beads if needed) to suppress flange buckling
- C. Heat the sheet to melting
- D. Reduce the sheet thickness
答案: B
解析: Wrinkling is compressive buckling of the flange — holder force exists exactly for it; but too much holder force tears — the two form drawing's core tension; heating is a special hot-drawing measure far short of melting (C), and thinner sheet wrinkles even easier (D wrong).

### 接下来学什么
- [[spinning]] —— the small-batch alternative for revolved deep cups
- [[flanging]] —— a common follow-up to drawn parts: flanging
- [[blanking]] —— the step before drawing: blank out the sheet
- [[annealing]] —— intermediate annealing between draw passes
- [[cold-extrusion]] —— the other route to cup shapes: bulk forming
- [[hydroforming]] —— replacing part of the rigid die with fluid pressure
