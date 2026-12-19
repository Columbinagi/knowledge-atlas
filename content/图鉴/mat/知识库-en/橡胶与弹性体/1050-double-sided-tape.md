## 1050. Double-Sided Tape

- id: `double-sided-tape`
- 主题: `t3`
- 分类: `c16`

### 是什么
Double-sided tape is a sandwiched adhesive article with pressure-sensitive adhesive coated on both faces of a base material and separated by a release liner: peel the liner, stick face A to adherend A and the other face to adherend B, bonding by pressure-wetting the surface — no heating, no solvent, no curing time. Its performance is decided by three layers together — the adhesive on both faces (initial tack, holding power, temperature resistance), the base in between (thickness, rigidity, cushioning), and the release liner (construction convenience). The base runs from a base-free pure adhesive film, non-woven cloth and PET film all the way to foamed bodies: base-free is thinnest and suits screens and precision parts; foam base has thickness that absorbs tolerances and vibration, and suits trim strips, nameplates and vibration-damping load-bearing. Selection looks at two hard indexes: peel force governs "does it stick fast", static shear creep governs "does it hold", and temperature resistance data decides how long it can hold.

### 别名
double-sided tape, double-side tape, PSA double-sided

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Double-sided tape schematic: pressure-sensitive double-sided bonding"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Double-sided tape: the invisible fitter</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Double-sided tape: both sides stick, load bearing</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Screens, trim strips, damping</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Double-sided tape: the invisible mounting</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Double-sided tape schematic: pressure-sensitive double-sided bonding</text></svg>
```

### 一句话
The invisible mounting of two-sided adhesive — the "bonding class" from release paper to load-bearing foam.

### 演示注解
Figure note: two-sided adhesive sandwiching a base, load-bearing.

### 正文分点
#### The Base Material Is the Backbone
The base material decides the "mechanical personality" of double-sided tape. Base-free double-sided tape is in fact a single pressure-sensitive adhesive film, sticky on both faces with no carrier in between — thinnest and most conformal, suited to precision bonding where the bonding face is flat and the gap is measured in microns, such as screens and lens modules. Non-woven cloth or paper base is soft and compressible, good on rough and curved surfaces, a common grade for nameplates, gaskets and foam pads. PET film is rigid and dimensionally stable with high die-cutting precision, suited to electronic parts that need die-cut forming. Foamed bodies (PE, PU, acrylic foam) are the thickest, fill gaps, absorb tolerances, disperse stress and damp vibration — the main force for automotive trim strips and load-bearing bonding. The thickness spectrum runs from 0.05 mm to 2 mm, essentially answering one question: how much gap do you want it to fill, how much load to carry.

#### Creep Is the Invisible Enemy
Pressure-sensitive adhesive is a viscoelastic body: under load it behaves both like a spring and like a viscous liquid, and over time it flows slowly. What load-bearing bonding fears most is not "not sticking" but "sliding slowly after hanging for a long time" — the static shear creep test simulates exactly this: record displacement against time under a constant shear load, and only months without slip counts as passing. Temperature is the accelerator: at higher temperature the adhesive's modulus drops and creep speeds up, so the temperature-resistance curve of a load-bearing part matters more than room-temperature peel force. Design should actively lower long-term shear stress: increase bonding area, convert load into tension or compression, add mechanical claws as insurance. Foam base disperses stress by thickness, and high-internal-cohesion formulas resist flow; only the two together is load-bearing double-sided tape — adhesive tack alone cannot carry weight.

#### Surface Treatment Is the Prerequisite
Pressure-sensitive adhesive bonds by "wetting": the adhesive must flow into the microscopic hollows of the surface and form enough contact points for the bond to exist. Low-surface-energy materials — PP, PE, silicone face, powder coating, parts with mould release residue — are not wetted by the adhesive: initial tack is low and off it drops over time. The treatment order is: clean off oil and release agent first, then apply a primer to build a "bridge" on the surface and raise surface energy; on high-volume lines plasma or flame treatment works. Pressure and dwell time matter equally: when applying, roll-press to expel air and let the adhesive make full contact — many "adhesive failures" are in fact incomplete pressing during construction. At low temperature the adhesive hardens and wets more slowly, so give enough pressure and resting time by adhesive type.

#### Selection and Verification
Selection of double-sided tape has a fixed order: first the adherend and its surface energy (metal, glass, ABS, PP all differ), then the load form (shear, tension or peel) and size, then the environment (temperature, humidity, UV, plasticiser migration), and only then thickness and die-cut shape. Verification cannot be room-temperature peel only: run high-temperature shear, humid ageing and thermal cycling re-tests under the actual service conditions. There are also several hidden traps — plasticiser in PVC parts migrates into the adhesive layer and makes it soft and failing; foam tape under long compression takes a permanent set; for transparent parts watch adhesive layer haze and bubbles. Double-sided tape is not "stick it and it is done": it is a connecting part that needs designing for the service conditions.

### 使用场景
**什么时候用**

- Phone screen and battery fixing
- Automotive trim strips and nameplates
- Foam-base vibration-damping load-bearing bonding
- Internal fixing of electronic products — screens, batteries, camera modules and FPC stiffening, ultra-thin base-free grade
- Foam-base vibration-damping bonding for appliances and automotive interiors — dispersing stress and absorbing tolerance

**什么时候不用**

- Long-term high-temperature high-humidity load bearing — structural adhesive is more reliable
- Joints needing easy disassembly and repair — pressure-sensitive adhesive leaves residue or damages the adherend on removal, so repair design must be separate
- Low-surface-energy materials (PP, PE, silicone) not amenable to primer — it will not stick; switch to mechanical fixing or welding

### 容易混淆
- vs **cloth-tape**：cloth duct tape is single-sided fixing (hand tear, temporary), double-sided tape is a sandwich structure for bonding (long-term installation) — "single-face temporary" vs "double-face structural".
- vs **hotmelt**：hot melt adhesive is applied hot (box sealing), double-sided tape sticks at room temperature (electronics assembly) — "hot application" vs "cold stick".
- vs **structural adhesive**：structural adhesive is a paste or two-part adhesive, load-bearing after cure and amenable to strength calculation; double-sided tape is pressure-sensitive, does not cure, carries load by area and adhesive mass, wins in thinness, no drilling and stick-and-peel — "structural connection that needs strength" vs "thin connect-detach connection"; for critical load-bearing parts do not rely on tape alone.

### 选择题
How does load-bearing double-sided tape carry static load?
- A. Foam base material disperses stress plus high-internal-cohesion adhesive resists creep — no slip under static load comes from "base backbone plus adhesive formula" as double insurance
- B. Double-sided tape is all thin paper base
- C. Double-sided tape carries unlimited load
- D. Double-sided tape withstands unlimited high temperature

答案: A

解析: Foam/non-woven base disperses stress plus high-internal-cohesion formula resists creep — the adhesive layer not slipping under static load is the key, and both temperature and time will test it.

### 接下来学什么
- [[cloth-tape]] —— the cloth duct tape comparison
- [[hotmelt]] —— the hot melt adhesive comparison

### 来源
- General industry convention (as of 2026-11)
