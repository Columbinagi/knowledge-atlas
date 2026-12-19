## 342. Gear Honing

- id: `gear-honing`
- 主题: `t3`

### 你可能会说

> Quieter transmission gears — hone them once after hardening.

### 是什么
Gear Honing rolls an abrasive-resin honing wheel in mesh with the gear, micro-grinding and polishing hardened flanks — the hardened gear's volume finishing step, built on efficiency and noise. It does not reshuffle the dimension chain — it only closes out the surface state and small deviations hardening left behind.

### 别名
Gear honing operations、Honing-wheel finishing、Threaded honing (the worm-shaped wheel variant)

### 正文分点
#### Principle
The honing wheel takes ring-gear or worm form, its body resin-bonded abrasive (cousin to honing stones), rolling with the gear in mesh and feeding radially — abrasive grains micro-cut the flanks while the resin's elasticity adds a burnish: "cut, squeeze, polish" stacked. Because the motion is continuous meshed generation, not tooth-by-tooth indexing, tempo is naturally fast; and because grain engagement is tiny, it mainly removes scale, nicks and small profile deviations — big-error correction is beyond it.

The wheel's resin body is an elastic pad: commanded feed is not the actual depth of cut — part of the squeeze is absorbed by the wheel and bleeds back out during the dwell. That cushion keeps the contact from gouging the flank, and it is also why honing can only take a very small stock.

#### Crossed axis and sliding

The wheel axis is deliberately skewed against the workpiece axis (the crossed-axis angle, commonly in the low tens of degrees — indicative), so the mesh carries an extra relative slide along the tooth length. In pure conjugate rolling there is almost no relative velocity near the pitch point — a grain can only rub, not cut; with the crossed axis the grains get dragged across the flank and scribe fine grooves.

That slide runs diagonally, which is why a honed flank carries a diagonal crosshatch instead of grinding's straight lead-wise lines. Cutting speed is also far below grinding's — a resin bond cannot survive grinding heat; honing cuts slowly on pressure and slide, with a single-grain depth of only microns.

#### What the wheel is made of

A honing wheel is a steel core plus a resin-bonded abrasive layer. The abrasive is usually a corundum-family micro-powder such as white fused alumina; only power honing goes to superabrasives like CBN, and the grit is finer than a grinding wheel's. The resin holds the grains semi-fixed: dull grains leave with a thin resin layer, so the wheel self-sharpens.

Two forms: the internal ring wheel meshes inside with the work gear — a large contact zone, the automotive transmission favourite; the worm form generates continuously like a threaded grinding wheel — higher overlap, faster still. The body must be balanced, or run-out prints straight onto the flanks.

#### What it makes
Hardened gears' (post-carburize-quench) final machining: better flank roughness, quench scale and dents removed, small heat-treatment distortions trued, contact-pattern spread improved. The precision gain runs "one-two accuracy grades" — collecting the pre-hard stock and smoothing heat distortion, but never grinding's full profile rebuild. Its headline value is noise: transmission noise's main excitation is flank waviness and roughness, and honing's crosshatch grind marks with smooth flanks cut it markedly — mass adoption in automotive transmissions.

#### Its slot in the gear chain
The volume chain runs "hob (or shape) → shave → carburize-quench → hone": shaving finishes the soft flanks (cheap, efficient), leaving quench distortion and surface degradation to honing. Chains without shaving run "hob → quench → grind or hone" — the routes divide on volume and precision budget: high volume, noise-sensitive, controlled distortion — hone; extreme precision, small batches, heavy loads — grind. Honing wheels need dressing wheels as they wear; wheel precision is volume stability's precondition.

#### Stock, feed and dwell

Honing stock, measured on tooth thickness, is usually only a few hundredths of a millimetre (indicative) — just enough to cover carburize-quench distortion, scale and the previous step's waviness. Too much and the wheel wears fast, the cycle stretches, burn risk rises; too little and the distortion survives, profile and lead still out of tolerance.

Radial feed runs in three stages: approach, feed, dwell. The dwell looks idle but eats the few microns the elastic deflection held back — the wheel springs back, keeps the grains pressed, flattens the waviness and polishes the texture. Skimp on the dwell and roughness and waviness stay high.

#### Honing oil and burn control

Honing runs on low-viscosity honing oil: high flow flushes the swarf, carries the cutting heat away and cools the resin wheel. The oil must be filtered fine — swarf left in it loads the wheel face and scratches the flanks; the oil temperature must hold steady, since workpiece expansion shows up directly in tooth thickness.

Burn is hardened-flank finishing's red line: once the wheel loads and the grains dull, friction heat tempers the flank, and hardness and contact-fatigue life fall together. Burn is not always visible; volume production backs it with temper-etch (acid) inspection and micro-hardness spot checks.

#### Dressing and wheel life

The resin wheel is soft and holds form poorly: run long and the tips collapse and the profile distorts, so it is dressed periodically with a dressing wheel or a diamond dresser. Intervals follow piece counts or power monitoring, and a first-piece check is mandatory after dressing — the wheel's form error copies one-to-one onto the workpiece.

The honing wheel is a consumable: one wheel takes only so many dresses, and once the abrasive layer is too thin it is scrapped — life usually counted in thousands of pieces (indicative). Spread over pieces it is honing's main tool cost; the bigger the volume, the more the dressing strategy and wheel management pay.

#### Why honing closes out the noise

Whine's main excitation is transmission error — the gap between the actual mesh position and the ideal conjugate one — driving the housing at mesh orders. Flank waviness, roughness and contact-pattern spread all feed it; honing flattens the waviness and spreads the pattern, cutting the excitation at the source.

The crosshatch also holds an oil film, lowering friction and scuffing — a second contribution to quiet. But honing cannot touch the macro side: centre-distance error, axis parallelism, housing stiffness stay loud however bright the flanks — on a noise complaint, read the orders first to tell flank problems from assembly ones.

#### Limits and power honing

The limits are set by stock and wheel accuracy: honing collects small distortion and surface defects and lifts accuracy one-to-two grades, but not large profile or lead errors, nor big-module heavy gears — that work goes to [[gear-grinding]], soft flanks to [[gear-shaving]].

Power honing is another tier: superabrasive wheels, higher speed and removal, able to correct profile and in some cases replace grinding; the price is a step up in machine stiffness and cost, plus tighter stock discipline. For polish-and-quiet only, take resin-wheel honing; for form correction and accuracy, look at power honing.

#### Typical defects
Noise above spec: a worn, undressed honing wheel "smearing" crowns, hollows or waves into flanks (visible at a glance on the profile trace). Profile distortion: honing stock too heavy or the wheel too soft, the profile running away. Burn and loading: the resin bond clogging grains, cutting falling, friction tempering flanks soft. Poor contact pattern: shaft angle or overlap ratio mis-set, patterns piling at the edges. Diagnose on the profile/lead traces and the contact pattern first, then infer the honing wheel's state.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Gear honing: the abrasive-resin honing wheel rolls in mesh with the hardened gear, micro-grinding and polishing the flanks quieter">
  <g transform="rotate(-16 190 72)">
    <circle cx="190" cy="72" r="38" fill="var(--orange)" opacity="0.75"/>
    <circle cx="190" cy="72" r="38" fill="none" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="190" cy="72" r="24" fill="none" stroke="var(--surface)" stroke-width="1.4" stroke-dasharray="5 4"/>
    <g fill="var(--surface)" stroke="var(--border)" stroke-width="0.5">
      <circle cx="178" cy="58" r="1.2"/><circle cx="202" cy="62" r="1.2"/><circle cx="208" cy="82" r="1.2"/><circle cx="174" cy="84" r="1.2"/>
    </g>
  </g>
  <circle cx="242" cy="138" r="48" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <g stroke="var(--gray-4)" stroke-width="2">
    <path d="M242 90 v9 M242 177 v9 M194 138 h9 M281 138 h9 M209 105 l6 6 M269 165 l6 6 M275 105 l-6 6 M215 165 l-6 6"/>
  </g>
  <path d="M100 28 A26 26 0 0 1 126 22" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M126 22 l-8 1 M126 22 l-2 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M300 108 A40 40 0 0 1 302 158" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="16">Honing wheel (abrasive + resin)</text>
    <text font-size="12" x="296" y="132">Hardened flanks</text>
    <text font-size="12" x="104" y="132">Rolling micro-cut + polish</text>
    <text font-size="12" x="60" y="221.4">Continuous meshing: fast, trims errors, cuts noise</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="86" y1="24" x2="124" y2="44"/>
    <line x1="292" y1="128" x2="288" y2="132"/>
  </g>
</svg>
```

### 一句话
The abrasive-resin wheel rolls against hardened flanks — micro-cutting plus polish, the transmission's noise-reduction finish.

### 使用场景
**什么时候用**
- Final machining of volume hardened gears: transmissions, differentials
- Noise-critical drivetrain gears (passenger transmissions are home)
- Small distortion, only stock and scale to collect
- Gears left with only small profile/lead deviations after carburize-quench (indicative)

**什么时候不用**
- Extreme precision or big-module heavy gears — grinding
- Soft-flank finishing (pre-quench) — shaving is cheaper
- Big distortion needing a profile rebuild — honing lacks the muscle
- Big-module, wide-face industrial heavy gears — wheel size and machine stiffness fall short

### 主线位置
当前: 1
标题: Gear honing flow
说明: Hardened flanks in; the honing wheel rolls the finish

1. Post-quench prep —— wash after carburize-quench; check distortion
2. Roll in mesh —— abrasive wheel engaged, radial feed
3. Hone and polish —— grains micro-cut while the resin burnishes
4. Dress the wheel —— a dresser trues the honing wheel's form
5. Accept —— profile, lead, contact pattern and noise checked

### 容易混淆
- vs **Gear Shaving**：different tools and flank states — the shaving cutter is hardened steel with cutting edges, cutting soft flanks (pre-quench) with relatively big removal; the honing wheel is resin-abrasive, polishing hardened flanks (post-quench) by microns. The difference is sequence (pre/post-quench) and tool system.
- vs **Gear Grinding**：forming and precision tier — grinding's wheel grinds the form tooth by tooth: top precision, profile rebuilding, slow; honing generates continuously: fast, nice texture, bounded correction. The difference is precision ceiling and volume tempo.
- vs **Honing (bores)**：similar names, different objects — honing finishes cylindrical bores with stones; gear honing finishes gear flanks; one is a bore's precision, the other a tooth's polish. The difference is the workpiece and the tool form.
- vs **Power Honing**：close in name, another capability tier — power honing runs superabrasive wheels (CBN, say) at higher speed and removal and can correct the profile; resin-wheel honing removes microns and majors on polish and noise. The difference is removal muscle and machine stiffness.
- vs **Gear Lapping**：both fine-finish after hardening and both say gear — lapping runs a matched gear pair with loose abrasive between them to tune the contact pattern, mostly on bevel gears; honing generates with a bonded abrasive wheel on cylindrical gears at volume. The difference is abrasive state and gear type.

### 选择题
A passenger transmission's carburized-quenched gears (volume, noise-critical, distortion well controlled) choose honing over grinding for finishing. The main reason?
- A. Honing's precision ceiling is higher
- B. At volume tempo honing is far more efficient, its crosshatch and smooth flanks cut noise, and with distortion small there is no need for grinding's correction power
- C. Grinding cannot machine hardened gears
- D. Honing needs no tool
答案: B
解析: Volume plus noise-sensitivity is honing's home ground — continuous meshed generation runs fast and the flank texture quiets; grinding is more precise but indexes tooth by tooth, overkill for controlled-distortion volume parts (A backwards, B right). Grinding is precisely hardened gears' mainstay (C wrong), and the honing wheel IS the tool (D wrong).

### 接下来学什么
- [[gear-shaving]] —— the pre-quench partner: shaving
- [[gear-grinding]] —— the higher-precision contrast: gear grinding- [[honing]] —— the similarly named bore process: honing

