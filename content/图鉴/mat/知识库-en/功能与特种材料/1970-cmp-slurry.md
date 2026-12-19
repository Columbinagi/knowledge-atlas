## 1970. CMP Slurry

- id: `cmp-slurry`
- 主题: `t7`

### 是什么

CMP slurry is the abrasive suspension used in the chemical mechanical planarization (CMP) step — the combination blow of chemical softening and mechanical polishing. It is not sand plus water: a typical formula consists of nanoscale abrasive (silicon dioxide, cerium oxide or aluminum oxide, commonly tens to hundreds of nanometers in particle size), an oxidizer (to oxidize and soften the surface being polished), a chelating agent (to complex metal ions and carry the reaction products away), a pH adjuster and a dispersion stabilizer. During polishing the liquid is fed onto a rotating polishing pad, pressure presses the wafer against the pad face, the chemistry softens only a thin surface layer and the abrasive then grinds the softened layer away — chemistry controls which materials are polished, mechanics control how flat it gets, and only both together deliver nanometer-level flatness. It is one of the few liquid consumables in semiconductors, and grades are matched to the film being polished and to the tool process.

### 别名

CMP slurry, chemical mechanical polishing slurry, slurry

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="CMP slurry: chemical mechanical planarization"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">CMP slurry: nanoscale planarization</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Chemical soften + mechanical polish</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Foundation of wafer interconnect</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">The foundation step of nanoscale flatness</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">CMP slurry: chemical mechanical planarization</text></svg>
```

### 一句话

Chemical softening with mechanical polishing — the foundation step for nanometer-level wafer flatness.

### 演示注解

Figure note: chemical softening + mechanical polishing.

### 正文分点

#### The three families of abrasive

The three abrasives each hold a stretch of film. Silica abrasive has moderate hardness, a negatively charged surface and stable dispersion; polishing oxide layers (interlayer dielectric, ILD), shallow trench isolation (STI) and tungsten plugs is its home ground; colloidal silica has a narrow particle size distribution and low scratch risk and is the workhorse of advanced nodes. Cerium oxide abrasive is harder and has a chemical affinity for oxide, and is often used for STI and trench oxide polishing with high removal rate and good selectivity; it is also the traditional abrasive for glass polishing. Aluminum oxide is the hardest and is much used for metal layers (copper, tungsten, aluminum), but a hard abrasive scratches easily, so the formula needs a corrosion inhibitor and surfactants. Choose the wrong abrasive and at best the rate will not come up and selectivity fails, at worst the whole wafer is scratched or the metal corrodes; the dispersion stability of the slurry also feeds straight into yield.

#### The engineering of selectivity

Selectivity is the core metric of CMP: the ratio of removal rates between different materials on the same wafer (oxide to silicon nitride, copper to barrier), and the rate difference parks the excess material at the target film. The ideal is polishing that stops by itself at the interface — STI polishing wants oxide to go fast and silicon nitride to hardly move, which the chemical selectivity of the formula and the abrasive deliver. Rate must also be read together with uniformity: nanometer-level flatness is judged on both at once, and a high local rate with poor within-wafer uniformity produces dishing and erosion; regions of different pattern density are polished by different amounts, so after CMP the film thickness map is measured, not just one point. The trade between rate and uniformity sets the process window: rate decides throughput, selectivity and uniformity decide yield, and selection looks at the latter first.

#### Credit for spent-slurry recovery

Spent polishing liquid carries metal ions, abrasive and oxidizer and is hazardous waste needing dedicated treatment. Copper-process spent slurry can be recovered: solid-liquid separation first to recover the abrasive, then ion exchange or electrolysis to pull the copper out and return it to copper smelting or plating; copper recovery is already established practice in advanced fabs, with both resource value and a lighter wastewater load. Recovery presupposes segregation: spent slurries from different films differ widely, copper slurry mixed with tungsten slurry is hard to treat, so piping and collection vessels are kept separate. For a materials engineer the point is that slurry selection also weighs the waste treatment path and the supplier's recovery service — green manufacturing here is not a slogan but an account of water volume, sludge volume and disposal cost.

#### Why every layer must be flattened

Multilevel wiring stacks higher and higher, and each layer passes the bumps of the layer below up: lithography has to expose the pattern inside a focal plane that is very shallow, and a surface off by a stretch blurs a whole patch of linewidth. So after a metal layer is polished the dielectric is flattened, and after the dielectric the metal again, and dozens of layers mean dozens of CMP steps — it produces no pattern at all, yet it is the foundation step that gives the upper lithography a plane to stand on. Planarization does two other jobs: it removes excess material (the copper damascene process grinds away the copper outside the trenches) and it thins the wafer (backside thinning for advanced packaging). With so many steps and so much consumed per wafer, slurry cost and supply stability go straight into the fab's bill of materials, which is also why domestic slurry development is a priority.

### 使用场景

**什么时候用**

- Interlayer dielectric planarization of wafers (ILD/STI)
- Flattening copper interconnects and tungsten plugs
- Wafer thinning for advanced packaging
- Shallow trench isolation (STI) and interlayer dielectric (ILD) planarization
- Copper and barrier polishing for copper damascene interconnects

**什么时候不用**

- Glass and ornament polishing —— cerium oxide or aluminum oxide is more economical
- Trying to correct pattern linewidth with slurry —— CMP only does global planarization, not local re-shaping
- Hand lapping or single-piece grinding in place of machine polishing —— without pressure and speed control, no slurry polishes evenly

### 容易混淆

- vs **cerium-oxide**：Cerium oxide polishing powder is coarse glass polishing (micrometer scale), CMP slurry is fine wafer polishing (nanometer scale plus chemical selectivity) —— glass polishing versus wafer planarization.
- vs **sputtering-target**：A sputtering target is a deposition source (plating on), CMP slurry is a removal source (grinding off) —— deposition versus removal.
- vs **cmp-pad**：The pad is the elastic layer that carries the abrasive and transmits pressure, the slurry is the consumable liquid that supplies the chemistry and the abrasive —— the pad handles mechanics, the liquid handles chemistry; the two are paired process consumables and neither alone produces an acceptable wafer.

### 选择题

Why is CMP called chemical mechanical?
- A. CMP is purely mechanical grinding
- B. CMP is used only for glass
- C. CMP uses no abrasive
- D. CMP is chemical softening plus mechanical polishing —— selectivity and flatness controlled together

答案: D

解析: The oxidizer softens the surface into an easily polished layer and the abrasive only grinds the softened layer away —— chemistry controls selectivity, mechanics control flatness; purely mechanical polishing scratches and purely chemical polishing never gets flat.

### 接下来学什么

- [[cerium-oxide]] —— cerium oxide polishing powder comparison
- [[sputtering-target]] —— sputtering target comparison

### 来源

- Industry consensus (as of 2026-11)
