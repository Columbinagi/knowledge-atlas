## 1194. Chemically Strengthened Glass

- id: `chem-strengthened-glass`
- 主题: `t4`
- 分类: `c19`

### 是什么
Chemically strengthened glass is glass strengthened by ion exchange, which presses a compressive stress layer into the surface — "thin glass that still takes a hit", the technical base of phone cover glass (Corning Gorilla Glass and the like). The route: dip formed glass into a hot molten salt and let the large-radius ions in the salt (usually potassium) replace the small-radius sodium in the surface layer; the big ions are wedged into small sites, so the surface is propped into compression while the interior keeps a balancing tensile stress. Glass is brittle: far stronger in compression than in tension, and cracks grow only under tension — hold the surface in compression and cracks cannot start. Against thermal tempering (air quenching) its stress layer is much thinner and its compressive stress higher, and it is not limited by thickness, which made it the mainstream cover-glass route in the thin-plate era.

### 别名
ion-exchange strengthened glass, chemically strengthened glass, cover-glass strengthening layer

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Chemically strengthened glass diagram: large potassium ions from the molten salt squeeze into sodium sites at the surface, leaving a thin layer of several hundred MPa compressive stress balanced by interior tension, which is why even thin glass resists impact and can still be edge-cut"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Chemical strengthening: stress built into the surface</text><rect x="60" y="66" width="280" height="54" fill="var(--surface)" stroke="var(--border)"/><rect x="60" y="66" width="280" height="12" fill="var(--brand)" stroke="var(--brand)"/><text x="200" y="60" text-anchor="middle" font-size="12" fill="var(--brand)">Compressive layer (tens of um, hundreds of MPa)</text><circle cx="130" cy="72" r="6" fill="var(--on-brand)"/><text x="130" y="75" text-anchor="middle" font-size="12" fill="var(--on-brand)">K</text><circle cx="170" cy="72" r="4" fill="var(--text-3)"/><text x="170" y="75" text-anchor="middle" font-size="12" fill="var(--bg-soft)">Na</text><path d="M150 72 h12" stroke="var(--orange)" stroke-width="1.5"/><text x="150" y="98" text-anchor="middle" font-size="12" fill="var(--text-3)">Big K+ squeezed into small Na+ sites = stress</text><text x="200" y="138" text-anchor="middle" font-size="12" fill="var(--text-2)">Interior tension balances; cracks pushed back at surface</text><text x="200" y="154" text-anchor="middle" font-size="12" fill="var(--text-3)">Thermal tempering needs thick glass; exchange is post-forming</text><text x="200" y="170" text-anchor="middle" font-size="12" fill="var(--text-3)">down to 0.5mm it still takes a hit</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--orange)">Hours in salt bath are costly - only for small premium parts</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Must-have in the thin-glass era - the base of phone cover glass</text></svg>
```

### 一句话
Glass is dipped in molten salt at about 400°C: small sodium ions in the surface are replaced by larger potassium ions, and the surface is "propped" into a compressive layer of hundreds of MPa — the layer is only tens of micrometers, so 0.5mm cover glass still takes a hit, and its edges can be cut after forming.

### 演示注解
Figure note: the brand-colored band on the top of the glass bar is the compressive stress layer, the K⁺/Na⁺ dots inside show "a big ion squeezed into a small site", and the sentence below compares it with thermal tempering by thickness.

### 正文分点
#### The stress-generating art of "ion swapping"
Glass is dipped into molten salt at about 400℃ (potassium nitrate) — the small sodium ions of the surface are replaced by larger potassium ions; the potassium is "squeezed" into the sodium sites, and the surface layer, like a case stuffed full of luggage, is propped into compressive stress (hundreds of MPa); the interior holds a balancing tensile stress — a crack reaching the compressive layer is pushed back shut. The exchange is driven by the concentration difference: potassium is rich in the salt and sodium rich at the glass surface, so ions trade places down the gradient; the temperature must be high enough for sodium to move, yet not so high that the glass softens and deforms. The exchanged depth grows with diffusion time, so soaking time is the main process parameter.

#### The two-way duel with thermal tempering
Thermal tempering (air quenching) gives a stress layer of tens to a hundred-plus micrometers and needs glass thick enough; chemical strengthening gives a layer of only 20–100μm but a higher surface compressive stress — 0.5mm cover glass can only take the chemical route; "thickness decides the route", so chemical strengthening took the throne in the thin-plate era. Mechanism decides character: thermal tempering builds stress from the temperature difference of "cold outside, hot inside", which needs thickness; chemical strengthening builds stress from "ions squeezed in", which does not. Side effects differ too — thermal tempering has a deep layer and breaks into relatively blunt granules; chemically strengthened glass has a shallow layer and a different fracture pattern, so its safety level must be assessed per application.

#### The engineering dividend: "thin, transparent, edge-cuttable"
Ion exchange runs after forming — the optical quality of a thin plate is untouched by quenching distortion; the thin stress layer allows fine cutting and hole drilling (plenty of room for deep processing); the price is a long molten-salt process (hours of soaking) and a cost above air quenching — affordable for small premium parts, not for large architectural panels. The line is batch work: racking, preheating, salt bath, holding, unloading, cleaning, inspection, every step affecting yield; over time the salt bath is contaminated by sodium and loses activity, so salt must be replenished or replaced. The cost therefore sits not in the glass itself but in the process and the yield.

#### How stress is measured
Quality is not "it looks sturdy" but two measurable numbers: surface compressive stress and stress-layer depth. Stressed glass becomes birefringent, so shining polarized light through it and reading the fringe displacement measures surface compressive stress non-destructively; depth is measured by optical waveguide or layer-by-layer etching. Both must be read together: high stress in too thin a layer loses its protection once a scratch passes the layer depth; a deep enough layer with too little stress and cracks still grow. Writing them into drawings and incoming inspection is what makes the process stable — salt temperature, soaking time, salt purity and moisture all change these two numbers directly.

### 使用场景
**什么时候用**

- Phone and tablet cover glass, watch crystals, thin touch panels — thin yet strong
- Aircraft windows, premium instrument windows — uniform stress, no distortion
- Viewing windows and optical windows needing high transmittance and low distortion — ion exchange introduces no quenching streaks

**什么时候不用**

- Large architectural glazing — air-quenched tempered glass is cheaper
- Safety situations that demand blunt fragments — the fracture pattern differs from tempered glass, so safety grade is assessed per code
- Smash- and impact-resistance — what rises is bending and scratch resistance, not the brittle nature; smash protection still relies on lamination or polycarbonate

### 容易混淆
- vs **tempered-glass**：two strengthening mechanisms — thermal tempering uses the quenching temperature difference (thick layer, thick glass, spontaneous breakage), chemical strengthening uses ion exchange (thin layer, thin glass, no NiS breakage source); "thick-plate architecture" and "thin-plate electronics" each rule their own field.
- vs **laminated-glass**：different safety logic — lamination holds the shards with a film (thick system), chemical strengthening resists cracking through compressive stress (thin system); phone cover glass will not choose lamination.
- vs **glass-ceramic**：two roads of strengthening versus modifying — chemical strengthening changes the "stress state", and the glass is still glass; glass-ceramic changes the "internal structure", precipitating crystals for low expansion and high strength, with far better thermal shock resistance than strengthened glass. "Pre-stress" versus "crystallization".

### 选择题
Why can 0.6mm phone cover glass not use thermal tempering and must use chemical strengthening?
- A. Thermal tempering is not transparent
- B. Thermal tempering breaks
- C. Chemical strengthening is cheaper
- D. Air quenching gives a stress layer tens of micrometers or more — a thin plate is "stressed" through its whole body, warping and distorting with strength still insufficient; ion exchange can build a high compressive layer precisely at the surface, so a thin plate still takes a hit

答案: D

解析: Matching stress-layer thickness to glass thickness is the invisible threshold of strengthening — a thin plate cannot bear the geometric effect of a quenching temperature difference; chemical strengthening "writes" the stress into a few tens of micrometers of surface, giving thin glass high surface compression while the body is undisturbed — a must-have of the cover-glass era.

### 接下来学什么
- [[tempered-glass]] —— the comparison point of physical tempering
- [[soda-lime-glass]] —— the glass body being exchanged

### 来源
- Glass ion-exchange strengthening is common industry practice (as of 2026-10)
