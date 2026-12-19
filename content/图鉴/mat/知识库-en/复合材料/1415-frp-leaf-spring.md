## 1415. GFRP Leaf Spring

- id: `frp-leaf-spring`
- 主题: `t5`
- 分类: `c20`

### 是什么
GFRP leaf spring is a tapered single-leaf spring of glass-fiber reinforced resin — `one leaf replacing many` in commercial vehicle lightweighting, half the weight of a steel leaf spring class and more fatigue resistant.

It is a compression molded composite elastic element: glass fiber is laid along the leaf length, resin cures into one body, and the material's own elastic deformation stores energy, without the interleaf friction of a steel multi-leaf spring. The common form is the single tapered leaf, connected at the center by a center bolt to the axle housing and eye-ended or flat-ended at the two ends, with few-leaf variants too. Its selling point is not absolute strength but weight and corrosion resistance; stiffness and overload capacity must be designed and checked item by item against the vehicle parameters, not copied from steel leaf spring data.

### 别名
GFRP leaf spring, composite leaf spring, FRP spring plate

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="GFRP leaf spring related systems (general)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">GFRP leaf spring: one for many</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Tapered section — even stress</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Density 2.0 vs steel 7.85 — half the weight</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Unsprung weight loss — ride and grip</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Fatigue proven · creep guarded</text></svg>
```

### 一句话
A tapered GFRP single-leaf spring, half the weight class of a commercial vehicle suspension.

### 演示注解
Figure note: tapered section — even stress along the leaf.

### 正文分点
#### Tapered Section Design
Leaf thickness tapers along the length — thick in the middle (the largest moment) and thin at the ends, letting stress distribute evenly along the leaf and putting material where it is needed; a constant-section beam has low material utilization, so tapering is the first design point of a composite leaf spring.

A steel multi-leaf spring gets damping from interleaf friction; a GFRP single-leaf has none, its damping comes from the resin matrix and must be tuned with the shock absorbers — the design logic shifts from `stacking` to `tapering`. Tapering demands high process quality: thickness change must transition smoothly and avoid local stress concentration; the ends and eye regions need thickening or reinforcement to prevent interlayer peeling.

#### The Lightweighting Account
GFRP composite density is about 2.0 (a quarter of steel's 7.85) — more than half the weight saved at equal stiffness; lighter unsprung mass improves tire contact and ride, and drive energy use falls too. `One kilogram below the spring outranks ten above it` says how unsprung mass levers dynamic response.

The weight account is systemic: a lighter leaf spring lowers the loads on the axle housing, brackets and fasteners, which can be optimized in turn; but low composite modulus means a larger section or more plies to reach the same stiffness, so the saving is not as dramatic as the density ratio. The real gain is unsprung: smaller tire bounce inertia, steadier contact pressure, faster braking and handling response.

#### Twin Gateways: Fatigue and Creep
Composite fatigue performance is good (not notch sensitive), so cracks do not grow from notches the way they do in metal; but resin creeps under sustained load — deformation grows with time at the same load, and suspension height sinks slowly.

The countermeasures are pre-bending to release residual stress and designing the initial camber by a creep safety factor, so the design height holds at end of life; high temperature accelerates creep, so layouts near heat sources must be assessed for temperature resistance. `Fatigue proven, creep guarded` is the twin gateway of a composite spring: one governs life under cyclic load, the other governs shape keeping under long-term static load.

#### Trade-offs against Steel Leaf Springs
A steel leaf spring is the mature heavy-load solution: 65Mn multilayer stacks, interleaf friction damping for free, large overload redundancy, low cost, simple repair and replacement; the drawbacks are weight and rust, with coating maintenance needed in salt-spray environments.

The GFRP leaf spring sells lightweighting and corrosion resistance: unsprung weight loss directly improves ride and contact, it does not rust, and needs no coating maintenance; the price is a higher unit cost, weaker overload capacity, and a brittle fracture failure mode (no obvious yield warning). Selection is by scenario: fleets with heavy trunk lines and frequent overload are steadier on steel; trailers and bus chassis with lightweighting and corrosion requirements can cover the price gap with the weight saving.

### 使用场景
**什么时候用**

- Commercial vehicle front suspension and trailer suspension — unsprung weight loss improves ride
- Bus and light truck chassis — corrosion resistant, no coating maintenance
- Trailer chassis in salt-spray and damp environments — no rust, long life
- Towed and caravan chassis — corrosion-resistant lightweight scenarios

**什么时候不用**

- Ultra-heavy main suspension — a steel multi-leaf spring is more reliable in overload redundancy
- Long-term high-temperature environments — the resin matrix temperature ceiling must be assessed

### 容易混淆
- vs **frp-bolt**：the FRP rock bolt is a one-way tension support member (primarily must not pull apart); the leaf spring is a repeated bending elastic member (primarily must not bend to failure) — both FRP products, but the load mode is `pull` versus `bend`.
- vs **65mn**：the 65Mn steel leaf spring is the cheap mature heavy-load solution (multilayer stack + interleaf friction damping); the GFRP leaf spring sells lightweighting and corrosion resistance — for heavy-load value pick steel, for unsprung weight loss pick composite.
- vs **smc**：SMC is sheet molding compound for compression molding (chopped fiber, making flat parts like water tank panels), the GFRP leaf spring is a structural part with long fiber laid directionally — the same `glass fiber + resin` family, with completely different fiber form and load design.

### 选择题
The GFRP leaf spring weighs more than half less than a steel leaf spring: besides fuel saving, what is the biggest gain?
- A. Unsprung mass loss directly improves tire contact and whole-vehicle ride and handling — suspension response is faster, `one kilogram below the spring outranks ten above it`
- B. The GFRP leaf spring is stiffer
- C. Steel leaf springs cannot lose weight
- D. The GFRP leaf spring is maintenance free

答案: A

解析: Lighter unsprung suspension mass directly improves vehicle dynamics — better tire contact, improved ride and handling, faster suspension response in acceleration and braking; `one kilogram below, ten kilograms above` is the classic account of suspension design.

### 接下来学什么
- [[frp-bolt]] —— FRP product contrast —— FRP rock bolt
- [[65mn]] —— steel leaf spring contrast —— 65Mn spring steel

### 来源
- Industry general convention (as of 2026-11)
