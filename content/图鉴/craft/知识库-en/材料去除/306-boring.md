## 306. Boring

- id: `boring`
- 主题: `t3`

### 你可能会说

> Several bores must share one axis — bore them true in one setup.

### 是什么
Boring enlarges and refines existing holes with a boring tool — the hole's diameter set precisely by the tip's rotation radius; the house craft of hole-pattern position accuracy and large bores.

### 别名
Boring operations、Cylinder boring (the automotive service term)、Bore enlarging、Boring mill

### 正文分点
#### Principle
The tool fixes on a rotating bar (or the work spins and the bar feeds) — the tip's distance from the spindle axis IS the hole's radius — nudge the tip's overhang and the diameter moves by microns. This "adjustable radius" is boring's soul: drill diameters are born fixed, reamers are fixed-size tools; only the boring bar tunes on the tool by the hair — so large, non-standard and precision holes all come to it. The bar's overhang rigidity is the focal tension — the deeper the hole the longer the bar, the more it deflects; deep boring wants support bushings or damped bars.

Seen as motion, boring takes three common layouts: the bar spins and feeds (the boring mill and machining centre case), the work spins while the bar only feeds (lathe-type, for large rotational parts), or the tool head orbits while work and bar stay put (a facing head boring large holes). The layouts differ; the dimensional chain is one: diameter from the tip's radial position, position from the relation between spindle axis and work datum — split those two and it is clear why boring holds size and position knobs at once.

#### What it makes
Housing hole patterns (engine block bores, gearbox bearing seats), large diameters (tens of millimeters to meters), coaxial multi-bores (one setup bores an axis-true family), precision position holes (jig borers set hole-pattern accuracy's ceiling), spigots and internal grooves. Precision: ordinary boring at hundredths of a millimeter, jig/diamond boring to microns; the cylinder bore's pre-honing datum is set by it. "Are the holes where they should be, are they coaxial" — boring answers.

#### Why hole-pattern precision rides on boring
Whether gears mesh after assembly, whether cylinder bores run parallel to main bearings — all rides on hole-pattern position and geometry, beyond a drill's guidance (drills wander). Boring trues it cut by cut inside a rigid coordinate system: position from machine coordinates, diameter from tip radius, coaxiality from one setup. Read "hole-pattern precision = boring precision" and the boring mill's weight in the finishing shop explains itself.

Turn it around: drilling's trouble is not that it "will not go straight" but that it has too few constraints — a twist drill guides on two margins only, and at a large length-to-diameter ratio it wanders. Boring adds the constraints one by one: a datum face first, a fixture or boring jig locking the work into the machine frame, the bar constrained by spindle and guide bushing, the tip's radial position adjustable. The error budget then becomes calculable: machine geometry, fixture location, bar stiffness, thermal growth each hold a share; whichever exceeds its share, measurement points at the link to fix.

#### Typical defects
Taper and bellmouth: bar overhang deflecting, the hole shrinking with depth (or flaring at the mouth). Chatter: insufficient bar rigidity self-exciting, ripples on the bore. Diameter drift: tip wear or thermal growth, batch sizes wandering. Coaxiality out: datum conversion error between two setups. Boring's defects mostly orbit "rigidity" — look at bar, support and clamping.

#### Boring tool and bar construction
A boring tool is essentially a single-point lathe tool sent into a hole to cut. The common forms are solid high-speed steel, brazed carbide and indexable carbide; where precision justifies it, an adjustable boring head pushes the tip's radial position outward in small steps — differential screw, wedge or eccentric sleeve — with adjustment resolution down to the micron scale (typical magnitude). A twin or opposed-twin cutter lets the radial forces cancel, so the bar carries no one-sided thrust and the hole resists deflection; the price is that both edges must be ground to the same radius, and adjustment is less flexible than with a single edge.

The bar is the skeleton: solid carbide for small holes, steel or modular extensions for large ones, damped bars for long overhangs (a damping mass inside the bar eats the vibration energy). Tip geometry matters just as much: the lead angle sets radial force and chip thickness, the nose radius sets roughness and deflection, edge honing and a negative chamfer set resistance to chipping. Chip evacuation is steadiest with internal coolant — high-pressure fluid delivered down the bar to the tip. Read the tool as "an adjustable lathe tool" and the bar as "a cantilever", and the construction falls into place.

#### Overhang stiffness and the deflection account
Treat the bar as a cantilever: tip deflection grows with the cube of the overhang and falls with the section's second moment of area, which itself grows with the fourth power of diameter. Double the overhang and deflection grows about eightfold; thicken the bar slightly and stiffness climbs fast. Hence large-hole bars are short and stout while small-hole bars are slender and fragile, and deep boring must add intermediate supports or guide bushings — not a process nicety but mechanics forcing the issue.

The consequence is a bore that shrinks with depth — taper; as stock varies, the pre-hole's ovality and eccentricity are "copied" proportionally into the bored hole — error copying. The usual counters: rough-bore to even out the stock, finish-bore with light cuts at high speed, twin cutters to cancel radial force, reverse feed so the tip unloads on the return, and a boring jig to constrain both ends of the bar when needed. Read this account and the word "rigidity" in the defect section stops being a slogan.

#### Key parameters and typical magnitudes
The range is wide: precision holes a few millimetres across up to floor-borer work measured in metres; rough boring removes tenths of a millimetre to about a millimetre per side, finish boring leaves only hundredths to a tenth of a millimetre per side (typical magnitudes, per material, tool and process sheet). Cutting speed follows tool and work hardness — carbide finish boring runs a step above high-speed steel, coated grades a step further; feed must match the nose radius, since too much feed ruins roughness at once.

Ordinary boring mills and machining centres commonly hold hundredths down to a hundredth of a millimetre in size, jig borers and diamond boring reach microns; roughness runs from a few microns Ra down to sub-micron, depending on finish parameters and whether honing follows. But keep one dividing line in mind: position accuracy comes from machine geometry, fixture and clamping, not from the tool — the same boring head on an ordinary mill and on a jig borer will hold diameter equally well and hole position nothing alike.

#### Process route and fixturing: lining up rough and finish boring
A common route: cast or forge the pre-hole (or drill it) → rough bore → semi-finish bore → finish bore → (as required) hone, burnish or ream. Stock allocation follows "rough boring removes the error, finish boring holds the size": rough boring pulls hole position back toward tolerance and evens out the stock; finish boring takes only a thin layer, pressing deflection and error copying to a minimum. Clamping follows "face first, holes after; one datum set" — machine the locating face, then lock the work into the coordinate system with a face-and-two-pin scheme, and let every later hole share that datum.

Hole families with tight coaxiality or position must be bored in one setup; refixturing necessarily introduces datum-conversion error. When the part outruns the machine's travel and must be turned end for end, boring jigs, alignment and in-process measurement "join" the two setups. Setting the tool translates drawing positions into machine coordinates: dial indication, edge finders, jig bushings; small batches mostly cut, measure, correct. Thermal balance belongs in the route too: spindle and work warm up and the bore drifts, so volume production often runs a warm-up cycle and measures the first piece hot-stable.

#### Inspection, acceptance and batch control
Inspection covers more than diameter: roundness, cylindricity, coaxiality, position, perpendicularity of the hole axis to the datum face, roughness, mouth chamfer and burr — each mapped to a tolerance on the drawing. Gauges follow precision: inside micrometers and bore gauges for shop-floor quick checks, air gauging for high-volume thin-wall bores, CMM and roundness instruments for first pieces and disputed parts. For hole families, coaxiality and position are usually harder to hold than diameter, and likelier to surface only at assembly.

Batch control is about catching drift early: full inspection of the first piece, sampling by piece count, control charts watching the bore mean and range; tools changed on a life basis rather than after oversize; spindle thermal growth and coolant temperature on the daily check list. Drift direction carries information too — a steady rise usually means tool wear, a jumpy pattern usually heat and vibration.

#### Scope: what this card covers and what it does not
This card covers cutting-type boring: enlarging, repositioning and truing an existing hole with a boring tool, as done on boring mills, machining centres, special-purpose machines and portable boring machines. Neighbouring operations are not expanded here — opening solid stock belongs to [[drilling]], fixed-size finishing of small holes to [[reaming]], the surface cross-hatch finishing of cylinder bores to [[honing]], internal turning of rotational parts to [[turning]], high-pressure internal-coolant drilling of deep holes to [[gundrilling]], and grinding of hardened bores to [[grinding]]. The dividing rules are set out in the confusion section further down; follow the links for detail.

What it also leaves out: machine model selection, fixture and jig design, full parameter tables — these belong to tooling and process sheets and vary widely with part, material and volume; this card gives magnitudes and criteria only. Every "typical magnitude" here serves orientation; production must follow the shop's own process sheet and tool catalogue, and figures without a public source are deliberately not pinned down.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Boring: the bar reaches into the existing hole spinning, the tip removing stock at its rotation radius, truing the hole's position and size">
  <rect x="110" y="56" width="200" height="130" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="182" y="56" width="56" height="130" fill="var(--surface)" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <rect x="200" y="14" width="22" height="76" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M222 90 l16 8 -16 8 Z" fill="var(--brand)" opacity="0.85"/>
  <path d="M266 44 A40 40 0 0 1 280 76" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M280 76 l-8 -2 M280 76 l0 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="20">Boring bar (spins)</text>
    <text font-size="12" x="248" y="102">Tip (radius = bore)</text>
    <text font-size="12" x="120" y="48">Workpiece</text>
    <text font-size="12" x="128" y="208">One setup bores the coaxial family</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="128" y1="52" x2="142" y2="62"/>
    <line x1="262" y1="98" x2="240" y2="94"/>
  </g>
</svg>
```

### 一句话
The bar reaches into the existing hole, the tip sweeping it true — the bore's diameter answers to the tip's rotation radius.

### 使用场景
**什么时候用**
- Housing hole-pattern finishing: blocks, gearboxes, headstock bearing seats
- Large and non-standard diameters (when no reamer exists)
- Coaxial families and tight position tolerances — bored in one setup
- Correcting a cast or forged pre-hole with uneven stock or drifted position (rough boring pulls it back)

**什么时候不用**
- Small-hole finishing — reaming is faster and steadier (small boring bars lack rigidity)
- Opening solid stock — boring presumes a hole (drill the pre-hole)
- Volume small holes — drill-ream lines outproduce it
- Precision bores in hardened steel — grinding is the normal road; hard boring is a niche

### 主线位置
当前: 1
标题: Boring flow
说明: After the pre-hole, precision comes one cut at a time

1. Drill the pre-hole —— rough hole by the stock to remove
2. Rough bore —— heavy cuts clear stock, correct position error
3. Finish bore —— micro-adjust the tip radius; hold diameter and roundness
4. Mouth work —— chamfer, bore spigots and internal grooves
5. Measure —— bore gauge checks diameter, cylindricity and coaxiality

### 容易混淆
- vs **Drilling**：opening vs truing — drilling opens from solid (rough precision); boring corrects an existing hole (fine, adjustable radius); "have a hole, want it true — bore; no hole, want one — drill". The difference is the starting point and precision capability.
- vs **Reaming**：fixed-size vs adjustable — a reamer is fixed-size (one diameter, one tool, fast); a boring head tunes (one tip bores a family, flexible); small holes ream quickly, large and odd diameters bore. The difference is tool nature and diameter range.
- vs **Honing**：boring trues geometry, honing trues surface — boring sets diameter and position; honing follows with cross-hatch texture and roundness (cylinder bores "bore, then hone"). The difference is sequence position and surface goal.
- vs **Internal turning**：tool moves, hole stays vs hole turns, tool stays — in boring the bar spins and feeds while the work stays put (boring mill/machining centre); internal turning spins the work and feeds the tool (lathe). Large rotational parts turn internal bores more efficiently on a lathe; housing hole families must be done on a boring mill or machining centre. The difference is the motion layout and the part shape it suits.

### 选择题
A gearbox's bearing seats demand high coaxiality. Why "bore both in one setup" rather than "drill, flip, drill again"?
- A. Boring is cheaper than drilling
- B. Coaxiality rides the setup — within one setup the machine coordinates never change, so both bores share an axis by construction; refixturing adds datum-conversion error
- C. Boring tools outlast drills
- D. Drills cannot drill deep
答案: B
解析: Position precision is boring's core value — coaxial families come from one setup plus machine accuracy; refixturing rebuilds the datum and error must stack; cost and tool life are not the point (A, C), and twist drills reach deep without the precision (D).

### 接下来学什么
- [[reaming]] —— small-hole precision's other road: reaming
- [[honing]] —— the surface finish after boring: honing
- [[drilling]] —— the step before boring: open the pre-hole first
