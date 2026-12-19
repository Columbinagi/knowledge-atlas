## 382. Magnetic Powder Core

- id: `fesial-core`
- 主题: `t1`
- 分类: `c27`

### 是什么
A magnetic powder core is an annular soft magnetic core pressed from insulated iron powder — the particles are insulated from one another and the air gap is distributed along the magnetic path, making it the workhorse core that stays unsaturated at high frequency in PFC and energy-storage inductors. The process is powder metallurgy: an iron-based alloy is melted and atomized into 2–100 μm powder, the particle surfaces are coated with a phosphate or silicone insulation layer, and the powder is cold pressed and low-temperature annealed into a core with a distributed air gap built in. Against silicon steel sheet and ferrite, its permeability is low (tens range) but the B-H curve is sloped and very hard to saturate; against ferrite, its saturation flux and DC bias capability are stronger, so it suits power inductors carrying large current at high frequency with a large DC bias. By powder composition it splits into four families: iron powder core, iron-silicon-aluminum (sendust), iron-silicon (high flux) and iron-nickel-molybdenum — ranked by saturation, loss and price.

### 别名
Iron powder core, alloy powder core, pressed powder core

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Magnetic powder core: insulated powder particles pressed into a ring, the distributed air gap keeps permeability low yet saturation hard; division of labor with silicon steel and ferrite"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Powder core: soft magnetic with built-in gaps</text><rect x="30" y="40" width="200" height="76" rx="8" fill="var(--surface)" stroke="var(--border)"/><circle cx="130" cy="70" r="22" fill="none" stroke="var(--brand)" stroke-width="8"/><circle cx="130" cy="70" r="10" fill="var(--surface)"/><circle cx="118" cy="54" r="2.5" fill="var(--text-3)"/><circle cx="145" cy="62" r="2.5" fill="var(--text-3)"/><circle cx="150" cy="84" r="2.5" fill="var(--text-3)"/><circle cx="112" cy="86" r="2.5" fill="var(--text-3)"/><text x="130" y="110" text-anchor="middle" font-size="12" fill="var(--text-3)">Gray dots: insulated powder particles</text><rect x="252" y="40" width="130" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="317" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Distributed gap effect</text><text x="317" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Low permeability</text><text x="317" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">Hard to saturate</text><line x1="230" y1="78" x2="250" y2="78" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="140" text-anchor="middle" font-size="12" fill="var(--text-3)">Sendust / High Flux / FeSi / iron powder — ranked by saturation and loss</text><rect x="14" y="156" width="372" height="24" rx="6" fill="var(--brand)"/><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--on-brand)">PFC · storage · filter inductors — mainstay at high current</text><text x="200" y="198" text-anchor="middle" font-size="12" fill="var(--text-3)">Split: silicon steel line frequency, ferrite HF small current, powder cores HF high current</text><text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Powder metallurgy soft magnetic family (general)</text></svg>
```

### 一句话
Insulated powder particles pressed into a ring — a distributed air gap comes built in, so permeability stays modest yet saturation is very hard; the mainstay core for high-current high-frequency inductors (PFC and energy storage).

### 演示注解
Figure note: the gray dots in the ring are insulation-coated powder particles — they turn one lumped air gap into countless micro gaps; the two boxes on the right frame the trade of low permeability for hard saturation.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Powder</b><small>Sendust / FeSi / pure iron 2–100 μm</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Insulation coating</b><small>Phosphate / silicone insulation layer</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Pressing + annealing</b><small>Cold pressing then stress relief</small></div>
</div>
```

1. Powder (2–100 μm)：the alloy composition sets saturation flux and loss — sendust is the balanced choice, high flux (FeSi) saturates higher, pure iron powder is the cheapest
2. Insulation coating：particles are made resistive to each other — eddy current loss is cut at particle scale, so high frequency becomes usable
3. Pressing + annealing：density sets flux density, and annealing removes pressing stress to restore magnetic properties

### 正文分点
#### The Distributed Air Gap Is the Soul
To resist saturation, a ferrite inductor needs an external air gap; a powder core scatters the gap through the material itself — every pair of insulated particles leaves a micro gap, permeability is flattened to tens, and the B-H curve slopes so saturation is hard; inductance does not collapse under large ripple current, which is the first reason switching supplies pick it. The trouble with a lumped gap is leakage flux and fringing loss near the gap, and a winding placed close to it heats locally; the distributed gap spreads those effects down to particle scale, so the core is uniform throughout and temperature rise and noise are more controllable. The price is low effective permeability: the same inductance takes more turns or a larger size — a trade of volume for saturation headroom.

#### Ranking Table of the Four Families
Iron powder (cheap, low frequency) → sendust (Kool Mμ class, balanced) → FeSi (High Flux class, high saturation) → iron-nickel-molybdenum (MPP class, lowest loss but expensive) — ranked on the saturation-loss-price triangle, and PFC inductors usually land between sendust and high flux. Iron powder uses pure iron and costs the least, but has the highest loss of the four and only suits low frequency and cost-sensitive spots; sendust is the all-rounder with balanced loss and saturation and is the most used for PFC and energy-storage inductors; FeSi high flux saturates higher and suits large current; iron-nickel-molybdenum has the lowest loss and the best temperature stability, but its nickel and molybdenum content pushes the price up step by step. The selection order is first the inductance required under DC bias, then loss and temperature rise, and only last the price.

#### Three-Way Split with Silicon Steel and Ferrite
Line-frequency motors and transformers belong to silicon steel sheet; high-frequency small signals (transformers and resonance) belong to ferrite; the squeezed band of high frequency plus large DC bias is exactly where powder cores live — the three do not conflict, they split territory by frequency and current bias. Silicon steel sheet leans on grain orientation and thin laminations to suppress eddy currents, with high permeability and high saturation flux, but it only fits line frequency up to a few hundred hertz; ferrite has high resistivity and low high-frequency loss but low saturation flux, so any large DC bias forces an air gap, and the gap brings leakage and noise; powder cores fill exactly the segment that needs high frequency and bias tolerance, at the cost of low permeability and a larger size. In practice you first draw a frequency-versus-bias map, and each of the three materials takes one block.

### 使用场景
**什么时候用**

- PFC inductors, energy-storage inductors, differential-mode filter inductors
- Annular cores for high-current high-frequency inductors
- PFC and DC-DC power inductors in PV inverters, onboard chargers and server supplies (tens to hundreds of kilohertz)
- Energy-storage and differential-mode filter inductors in continuous current mode with large ripple — DC bias is the main constraint

**什么时候不用**

- Line-frequency transformers — use silicon steel sheet
- High-frequency low-current transformers — use ferrite
- Small-signal inductors that need high permeability — ferrite or amorphous
- Space-limited cases demanding small size with high inductance — with low permeability, a powder core holds no size advantage

### 容易混淆
- vs **mnzn**：two paths in soft magnetics — MnZn ferrite has high permeability but saturates easily (used with an air gap), while a powder core has low permeability but resists saturation; "is there a large DC bias" is the watershed.
- vs **silicon-steel**：laminated silicon steel sheet serves line-frequency motors, powder cores serve high-frequency inductors; both are ferromagnetic, and how far the material is broken into particles sets the frequency ceiling.
- vs **amorphous/nanocrystalline cores**：two high-frequency routes — amorphous ribbon has high permeability and low loss and suits common-mode chokes and mid-frequency transformers; but it is sensitive to DC bias, saturates easily at large current, and the ribbon is hard and difficult to form into complex shapes. A powder core has low permeability yet carries bias, so power inductors pick it; common-mode chokes, signal transformers and mid-frequency transformers pick amorphous.

### 选择题
Why does a switching-supply PFC inductor pick a powder core instead of a ferrite with an air gap?
- A. The powder core has higher permeability
- B. Ferrite cannot be given an air gap
- C. The powder core has no loss
- D. The distributed air gap keeps the core from saturating under large DC bias — inductance stays stable, no gap assembly is needed, and temperature rise and noise are better

答案: D

解析: A PFC inductor carries a large DC bias — even with an air gap, a ferrite still suffers local saturation and fringing loss; the distributed gap of a powder core spreads saturation down to particle scale, and that is a structural advantage.

### 接下来学什么
- [[mnzn]] —— soft ferrite comparison
- [[silicon-steel]] —— line-frequency soft magnetic comparison
- [[amorphous-alloy]] —— amorphous ribbon route

### 来源
- Industry general wording (as of 2026-10)
