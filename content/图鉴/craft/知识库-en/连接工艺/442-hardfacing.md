## 442. Hardfacing

- id: `hardfacing`
- 主题: `t4`

### 你可能会说

> A worn roll — overlay some wear alloy, turn it back on the lathe, far cheaper than new.

### 是什么
Hardfacing deposits wear- and corrosion-resistant alloy onto a part's surface with an arc, forming a metallurgically bonded layer — welding's take on wear repair and surface strengthening, the deposition-efficiency king. It grows on the same branch of the welding family tree, but its aim is not to join two parts; it adds a layer to one part's surface: the substrate skin melts slightly, deposited metal stacks layer upon layer, and the whole fuses together on cooling. When reading a hardfacing procedure, check three things first: dilution, preheat and interpass temperature, and whether the consumable matches the wear type.

### 别名
Surface overlay、Wear-facing、Deposition overlay、Build-up welding (repair slang)、Hard facing (trade slang)

### 正文分点
#### Principle: arc deposition and dilution
An arc source (stick electrodes, SAW strips, flux-cored wire, plasma powder) melts the overlay material together with the substrate's skin — deposited metal stacks layer upon layer, metallurgically bonded into a wear/corrosion layer. The soul metric, shared with laser cladding: dilution — the deeper the substrate melts, the more the substrate dilutes the overlay's alloy and discounts its properties. Hardfacing's heat input is large and its dilution naturally higher than laser cladding's, bought with absolute advantages in deposition rate (kilograms per hour) and cost — "large-area repair goes hardfacing, demanding thin layers go cladding" is the brothers' dividing line.

Unfold that sentence and you get a causal chain: the higher the arc power and the deeper the pool, the more carbon and iron from the substrate mix into the deposited metal and the higher the dilution; raise dilution and the carbides and alloy content are watered down, so hardness, wear resistance and corrosion resistance fall together. Conversely, lower power and thinner passes bring dilution down at the cost of lower deposition rate, more layers and a higher risk of interpass defects. Typical magnitudes (indicative, per process and procedure qualification): manual and gas-shielded hardfacing around one to three tenths, submerged-arc strip lower, plasma powder and laser cladding down to single-digit percentages — the same phrase "low dilution" is not the same number across processes.

#### Process family: who deposits, and how fast
Hardfacing is not one process but a family of welding methods aimed at deposition: manual hardfacing uses covered electrodes — flexible, simple equipment, suited to small areas and field repair, but electrode changes and slag removal cap efficiency; submerged-arc hardfacing buries wire or strip under a flux layer — smooth beads, low dilution, high efficiency, the workhorse for large areas and roll build-up; flux-cored hardfacing sits in between with continuous wire feed and easy alloy adjustment; plasma powder hardfacing melts a synchronously fed alloy powder with a transferred arc — low dilution, controllable layer thickness and composition, common on small high-demand faces such as valve seats. Laser cladding is a different heat-source route, contrasted in [[laser-cladding]]. Choosing a process asks four questions: how large is the area, how much efficiency is needed, how low must dilution be, and is machining needed afterwards?

Typical deposition rates (indicative, by equipment and process): manual hardfacing around one to two kilograms per hour; submerged-arc and strip hardfacing up to the low teens of kilograms per hour; plasma powder and laser cladding an order of magnitude lower. An order of magnitude in efficiency changes the whole cost structure — the ledger of large-area repair is mainly deposition rate × consumable price × machining allowance, not the consumable price alone.

#### What it makes
Remanufacturing's workhorse: roll surface repair, valve seat wear layers, excavator teeth and bucket edges (worn too fast to replace — overlay high-chrome alloy and keep digging), coal-mill rolls, crusher hammers. One repair saves one new part — the remanufacturing industry's cornerstone process.

In the NEV industry, hardfacing shows up mostly on tooling and dies: trimming edges, draw beads and guide faces of stamping dies rebuilt by overlay and ground back to size; wear pre-strengthening of line wear parts (guide rails, grippers, feed rollers). It is not a joining process on the body-in-white welding line but a remanufacturing tool that lets expensive tooling survive several more life cycles.

#### The material spectrum: pick by wear type
Overlay life depends not on "how hard" but on matching material to wear mechanism (systems by duty, no specific grades here): abrasive wear (sand and ore scratching) takes tungsten-carbide composites — hard grains set in a tough matrix, the anti-scratch king; high-chrome iron types — chromium carbide hard phases as the workhorse value pick. Metal-to-metal wear (shaft on bushing, roll on piece) takes martensitic types — hard enough and machinable. Impact wear (hammer heads, crusher walls) takes austenitic manganese steel — work-hardening the more you strike, machinable before service, harder in service. Corrosion plus wear takes stainless and nickel-base underlays. The iron rule: meeting impact with high hardness is the rookie's classic crash — carbide resists scratching but fears blows, cracking then shedding under impact. Classify the duty first, then open the spectrum.

One level finer, by base element: iron-based (high-chrome iron, martensitic steel, manganese steel) is cheap and wear-led, the volume workhorse; nickel-based resists corrosion and heat, for corrosion plus wear; cobalt-based keeps hot hardness — hard even when hot, common for hot wear such as valve seats. Tungsten-carbide composites rely on hard grains in a tough matrix against scratching, but are nearly grind-only and crack-sensitive in thick layers, so use them cautiously under impact. The second-level call is the hardness-to-toughness ratio: chase hardness alone and the layer is brittle, impact-shy and expensive to grind; too little hardness and it wears fast — both tie directly to how much impact the duty carries, and the most expensive material is not automatically the right one.

#### Process window: preheat, interpass, passes
Preheat follows the substrate's carbon equivalent and the consumable, typically 150–350 ℃ (indicative, per procedure qualification); its purpose is to slow cooling, give hydrogen time to escape and avoid heat-affected-zone cracking — high-carbon, high-alloy substrates (rolls, die steels) crack readily if deposited cold. Interpass temperature needs an upper limit: high-chrome iron types fear interpass overheating followed by fast cooling, so use short passes and clean and inspect each layer before the next. Single-layer thickness is typically in the millimetre range (indicative); multi-pass deposition builds to target thickness, with bead overlap of roughly three to five tenths of the bead width (indicative) to avoid misses and grooves. A buffer layer between the substrate and a hard top layer is common, easing composition and thermal-expansion mismatch and lowering spalling and cracking risk. Cool slowly after welding; for critical parts, post-heat or stress-relieve per procedure. A hard top layer is usually not heat-treated as a whole afterwards, or the hardness — and the whole effort — is lost. Plan machining allowance before depositing (typically a few tenths of a millimetre to one or two millimetres, indicative): high-chrome and carbide layers are mostly ground rather than turned, and "deposit to size" and "deposit to allowance, then grind" are two different ledgers.

#### Typical defects
Debonding: a diluted brittle layer or poor interlayer bond, the overlay shedding in sheets (runaway dilution's signal). Cracks: hydrogen cracking in high-hardness overlays (preheat + low-hydrogen consumables are discipline). Distortion: heavy heat input bowing slender parts (symmetrical passes, back-step control). Porosity and slag: damp consumables or interpass slag left in. Acceptance: "appearance + thickness + hardness + NDT" — bond quality gated by ultrasonic or bend coupons.

Two more recognition notes: a spall's fracture usually sits near the fusion line, where metallography shows lack of fusion or a brittle diluted layer; cracks split by timing into hot cracks — solidification cracking along grain boundaries, to which high-chrome high-carbon materials are sensitive — and cold cracks that appear hours to days later, driven by hydrogen and restraint. One often-missed criterion is the hardness profile: hardness swinging within a layer usually means uneven dilution or interpass tempering rather than the wrong consumable, so a hardness gradient through the depth says more about process stability than a single point. Service wear morphology is another clue: even ploughing is normal abrasive wear; spall pits or chunky layer loss mean going back to bond quality and toughness.

#### Boundary: where this card stops
This card covers only hardfacing that uses an arc or plasma heat source to deposit wear- and corrosion-resistant alloy onto a steel substrate: dilution, material spectrum, process window and defect criteria. Laser-source equivalents belong to [[laser-cladding]]; stick welding for joining belongs to [[smaw]], automated long straight seams to [[submerged-arc-welding]], flux-cored wire to [[fcaw]]; arc additive building of components belongs to [[waam]], and powder-fed directed energy deposition to [[ded]]. Thermal spraying also strengthens surfaces, but it is mechanical interlocking rather than metallurgical bonding and is not expanded here. Specific hardness and NDT methods and acceptance levels belong to inspection cards such as [[hardness-testing]] and [[ndt-overview]]; this card only points the direction.

### 使用场景
**什么时候用**
- Large-area wear repair: rolls, bucket teeth, valve seats (efficiency and cost first)
- Pre-strengthening new parts: overlay the wear face at manufacture
- Weldable steel substrates (the precondition of metallurgical bonding)
- Dimensional restoration of expensive tooling and dies: cheaper to repair than replace
- Field repair with limited equipment: manual hardfacing needs only a simple set, and large parts need not be shipped out

**什么时候不用**
- Thin-wall and heat-sensitive parts — heavy heat input distorts
- Low-dilution high-spec layers — laser cladding
- Non-steel substrates (copper/aluminum need special practice)
- Thin surface function only (microns to tens of microns) — thermal spraying is more economical
- Substrates already badly damaged or fatigue-cracked — hardfacing cannot restore structural integrity; assess for scrap first

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hardfacing: the arc melts overlay material with the substrate's skin, deposited metal stacking into a bonded wear layer, dilution the key metric">
  <g transform="rotate(10 196 60)">
    <rect x="174" y="28" width="44" height="38" rx="4" fill="var(--gray-4)" opacity="0.5"/>
    <rect x="188" y="20" width="16" height="14" rx="2" fill="var(--brand)" opacity="0.8"/>
  </g>
  <path d="M190 96 L202 96 L196 122 Z" fill="var(--orange)" opacity="0.85"/>
  <rect x="76" y="126" width="250" height="40" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M96 126 h180 v12 h-180 Z" fill="var(--orange)" opacity="0.85"/>
  <path d="M96 126 h120 v6 h-120 Z" fill="var(--surface)" stroke="var(--border)" stroke-width="0.8"/>
  <ellipse cx="196" cy="126" rx="17" ry="7" fill="var(--orange)" opacity="0.9"/>
  <path d="M300 66 h26 M314 58 l13 8 -13 8" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="228.4" y="34">Overlay gun (arc deposits)</text>
    <text font-size="12" x="228" y="92">Deposited layers (stacked)</text>
    <text font-size="12" x="130" y="186">Substrate (skin melted = dilution)</text>
    <text font-size="12" x="30.4" y="221.4">Big heat = efficiency + dilution: the line from cladding</text>
    <text font-size="12" x="300" y="56">Travel →</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="252" y1="30" x2="222" y2="44"/>
    <line x1="246" y1="88" x2="210" y2="108"/>
  </g>
</svg>
```

### 一句话
The arc deposits wear alloy onto the substrate layer by layer — surface repair's highest efficiency, with dilution as its lifeline.

### 主线位置
当前: 1
标题: Hardfacing flow
说明: Preheat — deposit — interpass control — machine back

1. Surface prep —— turn off the worn layer, NDT the substrate
2. Preheat —— temperature per the overlay material against cracks
3. Deposit —— layer by layer, interpass temperature controlled
4. Interpass check —— slag off and inspect; repair any exceedance
5. Machine and verify —— turn and grind to size, NDT, deliver

### 容易混淆
- vs **Laser Cladding**：heat input and dilution — hardfacing is efficient and cheap (large-area repair); cladding is low-dilution with pure layers (demanding thin coats). The difference is heat-source class and cost structure.
- vs **Stick Welding**：joining vs depositing — stick joins two parts; hardfacing "piles" material onto a surface (same power sources and electrodes, different purpose). The difference is the weld's object.
- vs **Laser Hardening**：adding material vs changing structure — hardfacing grows a new alloy layer (composition and dimensions change); laser hardening only transforms the surface (no composition change). The difference is whether material is added.
- vs **Thermal Spraying**：metallurgical bonding vs mechanical interlocking — hardfacing melts the substrate skin and bonds metallurgically, carrying impact in thick layers; thermal spraying interlocks high-speed particles, with weaker bonding, thin layers and poor resistance to heavy impact. The difference is bonding mechanism and layer-thickness capability.

### 选择题
Repairing a large roll's worn face, why does the industry mainline hardfacing over laser cladding?
- A. Hardfaced layers out-quality cladding
- B. Rolls are large-area wear parts — hardfacing's deposition rate (kilograms per hour) and low cost hit the target; higher dilution is compensated by consumable selection and parameters
- C. Cladding cannot weld steel
- D. Hardfacing needs no preheat
答案: B
解析: Large-area repair's ledger is efficiency and cost — the dilution short board is managed by consumables and parameters (A backwards, C wrong, D backwards — preheat is precisely the anti-crack discipline).

### 接下来学什么
- [[laser-cladding]] —— the same-family contrast pole: laser cladding
- [[smaw]] —— hardfacing consumables' stick root: SMAW
- [[hardness-testing]] —— how to measure hardness on a hardfaced layer
