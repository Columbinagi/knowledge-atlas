## 1438. Carbon Fiber Preform

- id: `cf-preform`
- 主题: `t5`
- 分类: `c20`

### 是什么
A carbon fiber preform is a reinforcement skeleton in which "dry" carbon fiber is woven into shape for the final part: the fiber is not impregnated with resin but made into a three-dimensional fabric close to the part shape by weaving, braiding, stitching or needle punching, then placed in a mold, injected with resin and cured to give a carbon fiber composite part. The matching process is called liquid molding (RTM, VARI and the like) — the resin flows in a closed mold cavity or vacuum bag and wets out the fiber, rather than being made into a semi-cured sheet and laid up as with a prepreg. The preform brings two things: first, the shape is fixed first and fiber orientation can be laid along the load direction of the part, with little trim waste; second, Z-direction fibers can be added to stitch layer to layer, solving the delamination problem that laminates fear most. Common forms are two-dimensional fabric stacks, three-dimensional braided bodies and stitched preforms.

### 别名
CF preform, dry carbon fiber fabric body, RTM preform

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Carbon fiber preform: a dry three-dimensional carbon fiber woven skeleton for RTM liquid molding"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Preform: weave first, inject later</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Dry 3D carbon fiber skeleton</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Z-fibers: tougher between layers</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Fiber skeleton for RTM/VARI</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">General practice (as of 2026-10)</text></svg>
```

### 一句话
The fiber skeleton of liquid molding processes (RTM/VARI).

### 演示注解
Figure note: a dry carbon fiber three-dimensional woven skeleton.

### 正文分点
#### Dry three-dimensional weaving
A preform can be woven by several routes: weaving treats carbon fiber tows as yarns, interlacing warp and weft into cloth that is then stacked; braiding interlaces fiber bundles into tubes, blocks or profiled sections with good fiber continuity; stitching and needle punching insert fibers between the plies to turn a two-dimensional layup into a three-dimensional structure. Their common point is that "shape is fixed at weaving time": the finished preform is already close to the net shape of the part, and after resin injection and cure only a little machining is needed. This matters for expensive carbon fiber — conventional layup trims a lot of waste, while a preform follows near-net shaping with high material utilization. The difficulty of weaving is that the fiber easily fuzzes and breaks; the loom and tension control decide areal weight uniformity and the defect level.

#### Z-direction fibers for interlaminar reinforcement
The mechanical weak point of a laminate is through thickness: carbon fiber is laid only in plane, the layers are bonded by resin alone, and impact or fatigue loads easily cause delamination, which then spreads fast and takes away the load capacity of the structure. A preform can introduce fibers in the thickness direction — stitching, three-dimensional braiding and Z-pinning all follow this idea, known in the trade as Z-direction reinforcement. Z-direction fibers sew the layers into one body, raising interlaminar fracture toughness several times and clearly improving residual strength after impact. The price is a slight loss of in-plane properties: Z-fibers form resin-rich zones in plane that become stress concentrators, and the weaving and stitching process cost is high. Z-direction reinforcement is therefore not "the more the better": setting the density by load direction and delamination risk is the item most in need of a trade-off in preform design.

#### The dividend of dry storage and transport
A prepreg is a combination of "fiber + uncured resin"; the resin slowly reacts at room temperature, so it must be cold stored with a clear shelf life, shipped in a cold chain, and used within a set time after opening — the whole supply chain drags a freezer along. A preform is pure dry fiber, stored and shipped at room temperature with no cold requirement and no shelf-life countdown, and can travel on ordinary industrial logistics. This matters especially for large parts and remote factories: for preforms from a few meters to tens of meters, as with wind blades and ship structures, cold-chain transport is almost infeasible; dry transport both cuts cost and makes the division "preforms made centrally, resin injected locally" possible. The weakness is that dry fiber is bulky and easily deformed, so transport and storage must be guarded against moisture, dirt and crushing.

#### Where the dry route stands
Preform and prepreg are two parallel routes, not substitutes. The prepreg is the wet state: fiber already impregnated with resin and semi-cured, laid up and then heated to cure; its advantages are stable resin content and layup quality, fitting hand lay-up, complex curved surfaces and small batches; its disadvantages are cold chain, shelf life and much trim waste. The preform is the dry state: fiber is shaped first and resin injected later, fitting volume near-net-shape parts, thick parts and structures needing Z-direction reinforcement; its disadvantages are the large mold and weaving investment and the hard control of resin flow. Selection looks at three things: volume — large volume favors liquid molding; shape — complex curved surfaces and very small batches favor prepreg; load — delamination risk or through-thickness loading favors the preform.

### 使用场景
**什么时候用**

- Aerospace RTM/VARI molding
- Automotive lightweight volume parts
- Wind blade spar caps
- Structural parts that are thick or face delamination risk — Z-direction stitched reinforcement
- Complex skeleton parts with stable volume and a near-net-shape requirement

**什么时候不用**

- Hand lay-up single parts — use prepreg directly
- Very small batches — 3D printing
- Pilot parts with very small batches and frequently changing shapes — long mold and weaving lead time
- Field repair without resin injection and cure facilities — liquid molding needs molds and equipment

### 容易混淆
- vs **prepreg**：prepreg "fiber already impregnated with resin (wet route)", preform "dry fiber shaped first, resin injected later"; "wet then lay" versus "lay then inject".
- vs **cfrp**：CFRP is the "final part", the preform is an "intermediate semi-finished product" — preform + resin + cure = CFRP.
- vs **multiaxial-fabric**：multiaxial fabric is "cloth for two-dimensional layup", the preform is "a three-dimensional skeleton woven to part shape" — the former is a material form, the latter a near-net-shape intermediate.

### 选择题
What is the process advantage of a carbon fiber preform over prepreg?
- A. Cheaper
- B. The preform is "dry, storable and shippable + three-dimensional reinforcement (Z-direction fibers) + no cold chain after resin injection" — interlaminar strength and cost both beat a prepreg laminate
- C. Lighter
- D. Easier

答案: B

解析: Prepreg relies on resin bonding between layers (no fiber in Z); a preform can weave Z-direction fibers to stitch the layers, raising interlaminar fracture toughness (delamination resistance) several times, and dry storage and transport need no freezer.

### 接下来学什么
- [[prepreg]] —— the prepreg comparison
- [[cfrp]] —— the CFRP end product
- [[wind-blade]] —— the wind power application

### 来源
- General industry practice (as of 2026-10)