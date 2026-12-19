## 736. Straightening

- id: `straightening`
- 主题: `t7`

### 你可能会说

> A slender shaft quenched into a bow — grinding stock only covers half; real correction needs straightening.

### 是什么
Straightening applies reverse plastic deformation or local heating to bent shafts and bars, bringing the distortion back inside tolerance — the final "course correction" of the heat-treatment distortion chain, the standalone step in card 708's Q&T flow. It changes no structure and aims at no property gain — it only brings the already-bent geometry back inside the tolerance band; straightening leaves fresh residual stress behind, so precision parts usually get a stress relief afterwards. A step counts as straightening if it presses the bow back through plastic deformation or local heating, and if geometry is its only acceptance target.

### 别名
Straightening、Correcting、Trueing

### 正文分点
#### Principle
Three technical routes, all essentially "introducing reverse distortion": press straightening — the bent point up on two supports, the ram presses a reverse plastic set, iterating "measure — press" toward straight; hot-spot straightening — rapidly heating a small patch on the bow's convex side, its expansion restrained by surrounding cold metal making compression, and on cooling the shrink pulls the part back straight (smaller spot, truer aim); transformation straightening — austenite is ductile near the transformation point, so quench and straighten simultaneously, riding transformation plasticity. Straightening corrects size but introduces new internal stress — so a low-temperature stress relief usually follows.

Whether a part can be straightened depends first on how much plastic reserve the material has left. The reverse press must pass the elastic range and drive the outermost fibres past yield before any permanent shape change survives; on unloading the elastic part springs back, and only the plastic part remains as correction — that is where overcorrection comes from: too little press and it springs straight back, too much and you cross the cracking limit. The usable window sits roughly between yield strength and tensile strength; quench-hardened parts have a very narrow window, which is why hot straightening becomes the usual route for them — raise the temperature and yield drops, ductility improves, and the same bend needs less force with less cracking risk.

Straightening changes not only shape but the stress field. A bowed shaft already carries a self-balanced stress network inside; the reverse press drives the tension side into compressive plasticity and the compression side into tensile plasticity, and after unloading the stress redistributes — the bow is corrected, yet the surface layer now carries residual stress of the opposite sign. That new stress can bow the part back over time in storage or service, and can combine with working stress to cut fatigue life. So straightening does not remove stress; it rearranges stress into a non-bowed shape, and the price of that rearrangement is paid by the post-straightening stress relief (card 722).

#### What it makes
Shape recovery after quenching for slender shafts, lead screws, tie rods, thin-wall tubes; puller straightening of drawn and hot-extruded profiles off the die (step four in card 208's flow is its continuous version); the forming bends of leaf springs and spring bars. Accuracy reaches hundredths of a millimeter — finer than most machining tolerances.

By part type, straightening covers four families: shaft-like parts (motor shafts, lead screws, tie rods, camshafts — quench bow is a major scrap source), profile parts (drawn bars and tubes, hot-extruded profiles, aluminium extrusions — straightened and cut to length online off the die), elastic parts (leaf springs, spring bars, diaphragm springs) and large structures (welded beams and columns, machine beds). Straightening accuracy is limited by measurement and springback, and also by the following operations: press marks, ovality and surface damage all have to be covered by grinding stock, so accuracy and grinding allowance are set together, not as independent targets.

#### Typical defects
Over-straightened: reverse set uncontrolled, oscillating back and forth or snapping. Support marks: contact too narrow, impressions pressed in (pad soft shims on finish-ground faces). New cracks: high-hardness low-ductility quenched parts pressed too hard — cracked outright. Stress springback: straightening stress unreleased, the part bows again in service or after sitting — close out with post-straightening stress relief (card 722).

A few more are easily missed: section distortion — a thin-wall tube pressed oval or a profile twisted, straightness passing yet the part will not fit; surface damage — chips carried in by the ram or supports scratching grooves into the surface; delayed cracking — high-strength and quench-hardened parts cracking hours to days after straightening, because straightening stress stacks on quench stress and hydrogen, so such parts need a holding period and re-inspection. Acceptance is checked twice: straightness right after straightening, and again after stress relief — relief lets the shape spring back a little, so a first pass does not guarantee a second.

#### Its place in distortion management
Heat treatment's distortion management is a four-item loop: grinding stock (allowance as the safety net), press quenching (constraint during the quench — prevention), straightening (correction after the quench — the cure), stress-relief annealing (unload the stress straightening introduced — stabilization). Card 704's "distortion management is part of process-chain design" lands as exactly this combination.

Of the four items, straightening is the only after-the-fact remedy and the worst for cost and consistency: press quenching can be designed and batched, while straightening is part-by-part and depends on the incoming parts. Hence prevention comes first — distortion that press quenching, fixture quenching or clamped quenching can hold down is not left to straightening. Straightening and grinding stock must be accounted together: if distortion is below the stock, straightening can be skipped; if above, straightening pulls the part back inside; and the press marks and ovality it leaves eat stock again — the allowance has to cover three accounts: distortion, straightening marks and stress-relief movement.

#### Key Parameters and Typical Ranges

The first operation in straightening is measurement. Shafts are set on V blocks and a dial indicator is run along the full length to find the highest point and the bow direction; batch parts use a bench-centre or a dedicated gauge, precision parts go to a CMM. Acceptance follows the drawing's straightness or radial runout, or the technical agreement where there is no drawing — how much bow counts as out of tolerance is not decided at the machine.

Overcorrection is set at roughly 1.2–1.5 times the original bow (indicative), taking the upper end where springback is high, then trimmed from re-measurement after trial presses. The force needed can be estimated from three-point bending: F ≈ 4Wσ/L (W = section modulus, σ taken at yield-strength level, L = support span); a larger span needs less force but more ram travel.

Temperature is the key parameter for the heating routes. Hot-spot straightening stays in the band that is soft enough but below the transformation point — for carbon steel typically in the 600–700 °C range (indicative), and below the original tempering temperature to avoid local softening; an oxy-acetylene neutral flame or an induction coil moves quickly over spot, strip or triangular patterns, and the smaller the spot the truer the aim. Transformation straightening works around Ms (a few hundred °C for carbon steel, indicative): too cold and there is not enough ductility, too hot and the part will not harden. Roller straightening commonly uses five to eleven rolls (indicative), each adding a little bend so a large bow is broken into small ones; tension straightening stretches the section by a few tenths of a percent to about one percent (indicative), yielding the whole section together.

#### Process Routes and Equipment

Equipment follows three questions — batch, accuracy, section: one-offs, large sections and high accuracy use a hydraulic press with dial indicators, run by hand; shaft batches use an automatic straightener with a measure-compute-press closed loop, its cycle and consistency set by program; continuous bar, tube and profile lines use roller straighteners inline; aluminium extrusion uses an inline tension straightener; large parts on site use flame straightening, no press needed.

An automatic straightener turns the old hand feel into reproducible parameters: it measures the phase and amplitude of the bow, computes where and how deep to press, presses, measures again and loops into tolerance — provided the incoming bow is stable; if incoming parts vary widely or batch hardness swings, the program is just as wrong. Hand straightening is not about force but about reading the bow: for the same amount, a bow in the middle and a bow at the ends need different press and support positions; a spatial bow with components in two directions has to be resolved and corrected in passes.

#### Materials and Applicability

Steel is straightening's main ground, and hardness decides the route: Q&T medium-carbon and alloy steels still have enough ductility for cold press straightening; quench-hardened parts with little plastic reserve go to hot, transformation or hot-spot straightening first. Check for cracks before pressing — a microcrack in a hard part propagates the moment it is pressed, so magnetic-particle or penetrant inspection comes before, and again after (cards 810 and 812).

Aluminium straightening happens almost entirely on the extrusion line: inline quench off the die, tension straighten while still soft, then artificial ageing; the order cannot be reversed — age first and straighten later, and the stress from straightening releases slowly, drifting the size again. After straightening stainless steel, watch the side effects of residual stress: tensile stress in the surface of austenitic stainless steel plus a chloride environment raises stress-corrosion cracking risk. Brittle materials are not straightened — cast iron, cemented carbide and ceramics have no plastic reserve, and the first press brings a crack rather than a bend.

#### Boundary Statement

Boundary: this card covers only the routes, parameters, defects and chain position of straightening. Where bending distortion comes from and how quenching controls it belongs to [[quenching]]; unloading the stress afterwards belongs to [[stress-relief-annealing]]; what tempering does to properties belongs to [[tempering]]; measuring residual stress belongs to [[residual-stress-testing]]; crack detection before and after straightening belongs to [[magnetic-particle-testing]] and [[penetrant-testing]]; the finishing that follows the grinding stock straightening consumes belongs to [[grinding]]; shot peening belongs to [[shot-peening]]. Plate levelling is a different craft from shaft straightening and is not covered here. Specific values follow the design document, process document and equipment manual.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Press straightening: a slightly bowed slender shaft, bend point up on two V supports, the ram pressing straight down onto the bend, reverse force returning it to line">
  <path d="M64 128 Q150 96 236 128" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
  <path d="M150 48 V110 M144 104 l6 6 6 -6" fill="none" stroke="var(--red)" stroke-width="2.5"/>
  <g fill="var(--gray-4)">
    <path d="M62 130 L76 156 L48 156 Z"/>
    <path d="M238 130 L252 156 L224 156 Z"/>
  </g>
  <path d="M40 156 H260" stroke="var(--gray-4)" stroke-width="1"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="118" y="42">Ram (reverse press)</text>
    <text font-size="12" x="30" y="88">Bend point up</text>
    <text font-size="12" x="284" y="120">V supports</text>
    <text font-size="12" x="62" y="190">Workpiece (quench-bowed)</text>
    <text font-size="12" x="96" y="210">Press straightening: pressed back to line</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="132" y1="46" x2="148" y2="50"/>
    <line x1="86" y1="85" x2="144" y2="108"/>
    <line x1="282" y1="117" x2="250" y2="140"/>
    <line x1="100" y1="184" x2="72" y2="132"/>
  </g>
</svg>
```

### 一句话
Don't scrap the bow — press it back, spot-heat it straight, and the quenched shaft returns to line.

### 使用场景
**什么时候用**
- Quench-distortion correction of slender shafts, lead screws, tie rods
- Straightening and sizing drawn or hot-extruded profiles
- Forming bends of leaf springs and spring bars
- Inline tension straightening of aluminium extrusions
- Flame correction of local distortion in welded structures

**什么时候不用**
- Short stiff parts — distortion is small anyway
- High-hardness thin-edge parts — crack risk too high; leave grinding stock instead
- Large flat sheets — that is flattening's job, a different craft
- Brittle parts such as cast iron and cemented carbide — no plastic reserve, they crack under the first press
- Parts with detected cracks — straightening opens them up; scrap or repair first

### 主线位置
当前: 1
标题: Straightening flow
说明: Measure — reverse press — recheck; correct the shape while managing new stress

1. Measure and locate —— dial indicator finds the highest bend point
2. Set the supports —— bend point up on V blocks
3. Reverse press —— the ram presses with slight overcorrection
4. Recheck and approach —— measure and press repeatedly into tolerance
5. Post-straightening stress relief —— low-temperature annealing stabilizes the shape

### 容易混淆
- vs **Stress-Relief Annealing**：prevention vs cure — stress relief prevents distortion (low slow cooling unloads the stress root, card 722); straightening cures it (called in after the part is already bent); "prevent bows with stress relief, correct bows with straightening". The difference is chain position and purpose.
- vs **Tempering**：structure vs shape — tempering removes quench brittleness and tunes properties (card 706); straightening corrects only geometry, barely touching structure; "wrong properties go tempering, wrong shape goes straightening". The difference is the object acted on.
- vs **Plate Levelling**：object differs — straightening corrects one-dimensional bow (straightness) of shafts and bars, plate levelling corrects two-dimensional warp and waviness (flatness) of sheet and strip; the equipment differs too, presses and roller straighteners for straightening, levellers for plate. "Bows go to straightening, warps go to levelling".
- vs **Shot Peening**：shape vs life — shot peening introduces compressive stress through surface plastic deformation to raise fatigue strength (card 802), while straightening corrects geometry through reverse plastic deformation; peening can help shape a part but cannot replace straightening, and peening after straightening is a common combination.

### 选择题
Hot-spot straightening heats a small patch on the bow's convex side. Why does the part "pull straight"?
- A. Heating softens the metal and it sags
- B. The convex side's rapid expansion is restrained by surrounding cold metal, and on cooling the shrink pulls the part back
- C. Heating changes the steel's transformation point
- D. Heating re-quenches the whole part
答案: B
解析: Hot-spot straightening is the mechanical process of "restrained local expansion, reverse pull on cooling" (B); it is not softening sag (A), touches no transformation point (C), and one small patch is far from a re-quench (D).

### 接下来学什么
- [[quenching]] —— distortion's main source: quenching
- [[quench-and-temper]] —— its chain's upstream: quench and temper
- [[stress-relief-annealing]] —— the closing step straightening always needs: stress relief
- [[residual-stress-testing]] —— how the stress straightening leaves is measured
- [[magnetic-particle-testing]] —— how cracks are found after straightening
