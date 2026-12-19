## 238. Metal Injection Molding (MIM)

- id: `metal-injection-molding`
- 主题: `t2`

### 你可能会说

> A SIM tray this small with side holes — MIM it: inject, then sinter.

### 是什么
Metal Injection Molding mixes fine metal powder with binder into feedstock, injects it like plastic, then debinds and sinters to density — borrowing injection molding's shape freedom to make small, complex metal parts; MIM is its universal abbreviation.

### 别名
MIM、Metal powder injection molding

### 正文分点
#### Principle
Four steps: ultra-fine powder (micron scale) and binder kneaded in a mixer into uniform feedstock — injectable like toothpaste; the feedstock is injected into a "green part" one size up (binder holding the shape); debinding strips most of the binder, leaving a fragile "brown part"; sintering takes the brown part to high temperature where sintering necks grow and pores close — the binder's volume leaves and the whole part shrinks (an order of 10–20%), dimensional control living entirely in feedstock formulation and the sintering curve. In one line: injection shapes it, sintering turns the plastic shell into solid metal.

The fine powder is not arbitrary: the smaller the particles, the larger the specific surface and surface energy, and only then is the sintering driving force enough to close the pores. MIM powders sit in the few-microns-to-ten-odd-microns range (typical order) — coarser will not sinter and leaves connected pores; finer raises feedstock viscosity, making mixing and debinding hard and the powder itself expensive. Gas-atomized spherical powder flows well, which is the precondition for an injectable feedstock.

The binder is a division of labour: backbone components hold the green shape, flow components supply injectability, lubricant and plasticizer components tune viscosity and protect the die. The components are designed to leave in stages — part is dissolved or catalytically cracked first to open venting passages, the rest pyrolyses as temperature rises. The formulation ties down both "injectable" and "debinds clean".

#### Feedstock: powder, solid loading, binder
The core of the feedstock recipe is solid loading — the metal powder's volume fraction, commonly around five to six tenths (indicative). High loading means less shrinkage and cheaper binder, but higher viscosity and a narrower process window; low loading injects and debinds easily, at the price of more shrinkage and easier distortion.

Compounding must knead out agglomerates and segregation: a powder cluster or a binder-rich pocket becomes a density gradient after injection, the part shrinks unevenly in sintering and simply bows or cracks. Changing feedstock lot, sinter a test coupon to calibrate shrinkage first — far cheaper than tuning the press afterwards.

#### Injection and tooling: constraints at the molder
The machine is the same family as plastic injection, the constraints are not: the cavity is enlarged by the shrinkage, so cavity size is roughly finished size divided by (one minus linear shrinkage); parting surfaces, draft angles and gate locations all give way to "low green strength". A green part is only a powder mass glued by binder, so ejection must be gentle and draft generous, otherwise it scores or tears; multi-cavity tools also need balanced runners.

The injection window: melt temperature commonly 150–200 °C, mould temperature a few tens of degrees, injection pressure tens to over a hundred MPa (indicative, wax-based feedstock). Too fast raises gate shear, separating powder and binder into two phases — density goes uneven first, distortion after sintering; too slow short-shoots or freezes off. Green-part weight is the cheapest process indicator.

#### Debinding: the solvent-then-thermal window
Industrial debinding usually runs three steps: solvent debinding soaks out the soluble components and opens connected pore channels; thermal debinding pyrolyses the remainder as temperature climbs, gas escaping through the channels; in the pre-sinter stage the particles grow their first necks and the brown part gains strength. Catalytic debinding is another volume route — an acidic atmosphere catalytically cracks the binder, fast with little distortion, but demanding on furnace and atmosphere.

The window is heat-up rate and atmosphere: too fast and internal gas pressure exceeds brown-part strength — blistering and cracks, thick walls and thick-thin transitions failing first; too slow burns furnace time, and components lingering hot leave carbon behind. Residual carbon and oxygen are the two hidden indicators; out of spec they shift hardenability, corrosion resistance and magnetics, limits set by grade and material specification (no public universal threshold).

#### Sintering: densification path and furnace window
Sintering splits by whether a liquid phase appears: stainless, low-alloy steels and titanium alloys mostly sinter in the solid state, diffusion thickening necks while pores spheroidize and shrink; carbides sinter through the cobalt liquid phase, which wets the tungsten carbide and pulls pores out by capillary force. What actually sets dimensions is furnace temperature uniformity and loading: a few degrees of spread in one furnace load shifts shrinkage by a notch from place to place.

Loading must guard against sag under self-weight, with local compensation where thickness varies wildly. As-sintered density is commonly above 95%, the good work around 98% (indicative); under-sintering leaves connected pores and drops strength and fatigue, over-sintering coarsens grains. Sintering sets grains, pore morphology and carbon/oxygen together; later heat treatment only rearranges structure on that base ([[quench-and-temper]], [[solution-treatment]]).

#### What it makes
Small, complex, high-volume, hard-to-machine parts — all three at once is its home ground: phone SIM trays and hinge parts, medical devices (forceps tips, minimally-invasive instrument parts), watch parts, firearm components, small automotive and office-equipment parts. The material span covers stainless, low-alloy steels, titanium alloys, carbides, soft magnetic alloys — especially materials conventional cutting and casting both dread. Clean surfaces (as-sintered nearly usable), homogeneous structure without casting segregation. Mainstream part weight under a few dozen grams — shape freedom is the core weapon it buys: side holes, undercuts, thin ribs in one shot, eliminating heavy machining.

The shape boundary: side holes, cross-drilled blind holes, internal threads, thin ribs, knurled textures and stepped sections all form in one shot, because the feedstock flows and the die can slide; axial ultra-long holes, deep blind holes, extreme length-to-diameter, wildly varying wall thickness and parts spanning a huge size range cannot — the shrinkage spread is unbearable. This is exactly the mirror of die pressing: a press ejects along one axis and cannot make cross holes, so [[powder-metallurgy]]'s weakness is MIM's opening.

#### Cost structure and shrinkage control
MIM's ledger is peculiar: feedstock (fine powder + binder) is dear, dies are dear, debind-sinter runs long — small batches never pay, only volume spreads it; but what it saves is the machining hours and material waste of complex parts (chipless). The core process difficulty is shrinkage control: sintering shrink of 10–20% means die sizes back-calculate from the magnification, and shrink uniformity rides on density distribution, sintering fixtures and gravity — parts with wildly varying thickness shrink unevenly and warp; uniform-wall design is MIM's first commandment.

The shrinkage account is a volume matter: after sintering the binder is gone and most porosity is closed, and that volume loss spread over three directions is the linear shrinkage — a tenth to a fifth is exactly the order estimated that way. The more fully the powder packs, the higher the green density, the smaller the shrinkage and the steadier the dimensions — loading is the first dial on the dimensional chain.

#### Reading typical defects
Cracks and blisters: debinding too fast lets binder gas burst the green part, or sintering heat-up too fast (cracking at edges and thick-thin transitions). Warp: uneven shrinkage — gravity, fixturing and density gradients together (sintering trays and placement need design). Excess porosity: under-sintering or high powder oxygen, low density (poor densification also spoils later heat treatment). Carbon runaway: wrong debind atmosphere carburizes or decarburizes, properties drifting from spec. MIM's inspection chain: dimensions (is shrink controlled) → density (did it densify) → metallography (pore morphology) → properties.

Injection-side defects have their own names: short shot (high viscosity, low mould temperature, insufficient pressure); jetting (small gate, high shear, the melt stream spitting in bursts and leaving a snake trace); weld line (where two fronts meet, strength and appearance both weak); phase separation (powder and binder stratify, density uneven, distortion after sintering).

Troubleshooting walks the process backwards: injection (weight, appearance, mould temperature and speed) → debinding (heat-up, atmosphere, residual carbon) → sintering (furnace uniformity, loading, atmosphere) → post-processing.

#### Tolerance, post-processing and acceptance
As-sintered tolerance is process capability, not die precision: dimensional tolerance is commonly quoted at three to five thousandths of the dimension (indicative, industry convention, varying with size, material and agreement), with an absolute floor on small parts. Critical mating faces keep machining allowance; coining can pull local dimensions back but introduces residual stress.

The post-processing list: coining, machining and tapping on critical faces, solution-and-age or quench-and-temper, HIP to close residual porosity ([[hot-isostatic-pressing]]), blasting, polishing, shot peening, passivation and plating. Plating demands sealing the pores first, or plating solution seeps into residual porosity and blisters and corrodes later. Acceptance follows the drawing and material specification: dimensions by CMM ([[cmm-measurement]]), density by Archimedes, metallography for pore morphology and grains ([[metallographic-analysis]]), internal defects by industrial CT ([[industrial-ct]]), surface-breaking defects by penetrant testing ([[penetrant-testing]]).

#### Scope note
Scope: this card covers only MIM's feedstock, injection, debinding, sintering, tolerance and defect criteria. Die-pressed powder metallurgy belongs to [[powder-metallurgy]]; plastic injection only lends its forming method and belongs to [[injection-molding]]; investment casting to [[investment-casting]]; layer-by-layer binder jetting to [[binder-jetting]]; closing porosity to [[hot-isostatic-pressing]]; heat treating sintered parts to [[quench-and-temper]], [[solution-treatment]] and [[age-hardening]]; surfaces and inspection to [[polishing]] and [[shot-peening]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Metal injection molding in three steps: powder and binder mixed into feedstock, injected into a green part one size up, debinded, then sintered to a shrunk dense metal part">
  <rect x="44" y="80" width="90" height="30" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="50" y="86" width="78" height="18" fill="var(--orange)" opacity="0.85"/>
  <g fill="var(--surface)" stroke="var(--border)" stroke-width="0.7">
    <circle cx="62" cy="95" r="2.4"/><circle cx="76" cy="92" r="2.4"/><circle cx="90" cy="96" r="2.4"/>
    <circle cx="104" cy="92" r="2.4"/><circle cx="70" cy="99" r="2.4"/><circle cx="96" cy="99" r="2.4"/>
  </g>
  <rect x="150" y="72" width="72" height="46" rx="4" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <path d="M240 95 h26 M256 87 l11 8 -11 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <rect x="286" y="78" width="60" height="34" rx="4" fill="var(--orange)" opacity="0.9"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="42" y="66">Feedstock (powder + binder)</text>
    <text font-size="12" x="36" y="134">Injected green part</text>
    <text font-size="12" x="146" y="148">~20% oversize</text>
    <text font-size="12" x="242" y="76">Debind → sinter</text>
    <text font-size="12" x="278" y="134">Dense metal (-20%)</text>
    <text font-size="12" x="60" y="196">Injection owns the shape; sintering owns the metal</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="52" y1="122" x2="60" y2="112"/>
    <line x1="160" y1="128" x2="168" y2="120"/>
  </g>
</svg>
```

### 一句话
Metal powder plus binder injected like "plastic", then debinded and sintered back into metal — the three-step route for small complex parts.

### 使用场景
**什么时候用**
- Small, complex, high-volume, hard-to-machine metal parts (phones, medical, watches, light firearms)
- Complex small parts where machining hours are dear and material waste heavy
- 3D complex forming of powder-metallurgy materials: carbides, soft magnetics
- Complex small parts with side holes, cross blind holes, thin ribs and textures — trading several machining steps for shape freedom

**什么时候不用**
- Large parts (tens of grams to kilograms) — sintering distortion and cost both turn hostile
- One-offs and small batches — feedstock and die upfront costs never spread
- Primary load-bearing parts with zero tolerance for porosity — residual pores need HIP remediation
- Simple shapes that turning, milling or stamping do cheaper — MIM's shape freedom is waste here
- Parts with wildly varying wall thickness or extreme length-to-diameter — debinding venting and sintering shrinkage both fight back

### 主线位置
当前: 1
标题: MIM flow
说明: Inject the shape, debind the shell, sinter into metal

1. Mix feedstock —— fine powder plus binder kneaded injectable
2. Inject the green part —— the molder forms it ~20% oversize
3. Debind —— strip most binder, yielding the fragile brown part
4. Sinter —— high temperature shrinks and closes pores into a metal part
5. Post-process —— size, heat treat or HIP; inspect and deliver

### 容易混淆
- vs **Powder Metallurgy**：shape freedom — conventional PM presses in rigid dies (axisymmetric, simple shapes, porous parts its strength); MIM injects for 3D complexity. The difference is forming method and the complexity ceiling, with sintering shared.
- vs **Injection Molding**：borrowed form, not substance — injection molding yields plastic parts; MIM borrows only the forming method, adding debinding and sintering, with 20% shrink. The difference is material and process-chain length.
- vs **Investment Casting**：both volume routes for complex small parts — investment suits medium/large parts and casting alloys (possible casting defects inside); MIM suits small parts and powder-metallurgy materials (carbides, uncastable) with more uniform structure. The difference is part-weight range and material span.
- vs **Binder Jetting**：the same chemistry of "powder + binder + debind + sinter", with the opposite forming route — jetting spreads powder layer by layer and prints binder, needing no die and scaling to large parts, but usually lower in density and tolerance than MIM. The difference is layer-by-layer build versus cavity forming.

### 选择题
A phone SIM tray (stainless, a few grams, side holes and thin ribs, a million a month) — why MIM over investment casting?
- A. Casting cannot do stainless
- B. At this size, gating and mis-run problems dominate casting, while MIM's injection gives 3D freedom — side holes and ribs in one shot, good surfaces, volume spreading the feedstock and die costs
- C. MIM needs no dies
- D. Castings cannot be machined
答案: B
解析: A few-gram complex small part at high volume is MIM's textbook scenario — injection's shape freedom plus sinter densification; stainless is a routine casting alloy (A wrong), MIM absolutely needs dies (C wrong), and castings machine perfectly well (D wrong).

### 接下来学什么
- [[powder-metallurgy]] —— the same-origin ancestor: die-pressed PM
- [[hot-isostatic-pressing]] —— the remedy for residual porosity: HIP
- [[injection-molding]] —— the injection end's home: plastic injection molding
