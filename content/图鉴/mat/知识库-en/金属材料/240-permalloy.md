## 240. Permalloy (1J79 type)

- id: `permalloy`
- 主题: `t1`
- 分类: `c6`

### 是什么
Permalloy is a class of high-nickel iron-nickel soft-magnetic alloys, 1J79 being the common domestic representative, with a nickel content of about 79% and iron making up most of the rest. Its strength is not how strongly it magnetizes but how easily it magnetizes: the initial permeability reaches the order of tens of thousands, the coercivity is as low as a few amperes per meter, and a feeble field is enough to set the domains moving, so it is called a magnetic magnifier for small signals. This comes from the composition point — around 79% nickel, magnetocrystalline anisotropy and magnetostriction both approach zero, the lattice is not particular about the direction of magnetization, and domain walls meet very little resistance. The price is modest saturation flux density (on the order of 0.7–0.8 T, only a third of silicon steel), plus no high resistivity and an appreciable eddy-current loss at high frequency, so it is not made into high-power cores. The typical forms are cold-rolled thin strip and stamped covers, the magnetic properties are guaranteed by the last heat treatment, and assembly stress pulls them down sharply.

### 别名
1J79, iron-nickel soft-magnetic alloy, high-permeability alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Permalloy schematic: a high-permeability cover draws low-frequency flux into itself and forms a bypass around the protected zone; at about 79 percent nickel the magnetocrystalline anisotropy and the magnetostriction approach zero, so domains move readily, while stress makes the permeability dive"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Permalloy: a bypass for the flux</text><rect x="110" y="42" width="180" height="100" fill="var(--surface)" stroke="var(--brand)" stroke-width="2.5"/><circle cx="200" cy="92" r="16" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="96" text-anchor="middle" font-size="12" fill="var(--text-2)">Zone</text><path d="M 20 92 C 60 60 130 48 200 48 C 270 48 340 60 380 92" fill="none" stroke="var(--brand)" stroke-width="1.5"/><path d="M 20 92 C 60 124 130 136 200 136 C 270 136 340 124 380 92" fill="none" stroke="var(--brand)" stroke-width="1.5"/><line x1="20" y1="92" x2="96" y2="92" stroke="var(--orange)" stroke-width="1" stroke-dasharray="4 3"/><line x1="304" y1="92" x2="380" y2="92" stroke="var(--orange)" stroke-width="1" stroke-dasharray="4 3"/><text x="200" y="158" text-anchor="middle" font-size="12" fill="var(--text-3)">Flux prefers the high-perm wall — orange line led away</text><rect x="14" y="170" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="187" text-anchor="middle" font-size="12" fill="var(--text-2)">Ni ~79%: anisotropy and magnetostriction both near zero</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--brand)">Precision shields, heads — a small-signal magnifier</text></svg>
```

### 一句话
The high permeability of permalloy comes from domains that obey: around 79% nickel the magnetocrystalline anisotropy and the magnetostriction both approach zero, so a tiny external field moves the domain walls a long way; a shielding cover works by opening a bypass for low-frequency flux — the flux runs along the high-permeability wall and around the protected zone, and a static field cannot be stopped by reflection, only led away.

### 演示注解
Figure note: the square shell is the thin-walled permalloy cover, the two bright arcs run along the shell, the orange dashes are the straight flux lines being led away, and the small circle in the middle is the protected zone where flux density collapses.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Fe</b><small>The iron base</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Ni79</b><small>Nickel ~79% — the ratio where anisotropy dies</small></div>
</div>
```

1. Fe (Iron base)：the soft-magnetic chassis
2. Ni79 (Nickel ~79%)：around this composition the magnetocrystalline anisotropy and the magnetostriction both approach zero — the domains come when called

### 正文分点
#### Domains That Obey Mean High Permeability
Permeability measures how readily a material responds to an external field: the field arrives, the domains turn and the walls move, and only then does the flux rise; the two hurdles in the way are magnetocrystalline anisotropy and magnetostriction. The composition point of permalloy happens to press both hurdles very low, the direction of magnetization is hardly particular, the resistance to wall motion is low, and the initial permeability can therefore reach tens of times that of silicon steel, with a visible flux change already in a weak field. The price lies on the other side: low saturation flux density, so it saturates early in a strong field; low resistivity, so eddy-current loss is large at high frequency. It therefore guards the stretch of weak signal, low frequency and high sensitivity, not the power stretch.

#### How Magnetic Shielding Works and What It Looks Like
A static or low-frequency magnetic field passes through metal almost without obstruction — hold up an aluminium or copper plate and the lines go straight through; this is the watershed between electromagnetic shielding and magnetic shielding. The effective way is to open a bypass for the flux: make the cover from a high-permeability material, and since flux prefers the path of least reluctance it is drawn into the permalloy wall and travels along it, so the flux density inside the cover collapses. The effect depends on permeability, wall thickness and the number of layers; a single thin cover generally presses low-frequency interference such as the earth's field and transformer leakage down by one or two orders (a typical order, to be checked against the structure and the field type). Seams and holes are the big leaks — the lid and the body must overlap tightly; the cover cannot double as a load-bearing structure, and a knock makes the local permeability dive.

#### Stress Sensitivity and Heat-Treatment Discipline
The magnetic properties of permalloy are given by heat treatment and can also be taken away by stress. The residual stress left by cold rolling, stamping and shearing pins the domain walls and the permeability drops sharply, so a final anneal follows forming — held at high temperature in pure hydrogen or high vacuum, which both relieves stress and lowers impurities such as carbon and sulphur, then cooled slowly per procedure; this step is usually placed after the part is formed and before assembly. After annealing it must not be hammered, straightened or force-fitted: an over-tightened bolt or a dent in the cover lets the local stress drop that patch of permeability by a grade. Nickel is the bulk of the cost, and permalloy is far more expensive than silicon steel — the practical reason it can only hold small-signal posts.

### 使用场景
**什么时候用**

- Magnetic shielding covers (precision instruments, magnetic heads), cores of magnetic amplifiers and chokes, flux concentrators for Hall sensors
- Weak-signal detection front ends — shielding and flux concentration for sensors, heads and precision instruments, where the need is high sensitivity rather than large flux
- Static and low-frequency shielding from the earth's field and mains-frequency leakage — covers for medical instruments and metering equipment

**什么时候不用**

- High-power cores — low saturation flux density and expensive; silicon steel or amorphous takes over
- High-frequency duty — eddy-current loss is large, ferrite suits better
- Parts that take impact or vibration, or that also serve as structural members — the moment stress arrives the permeability drops; soft magnetic material is not a structural material

### 容易混淆
- vs **silicon-steel**：one champion each in the two dimensions of permeability and saturation flux density — permalloy is the sensitive one, silicon steel the strong one; for transformers look to silicon steel, for shielding look to permalloy.
- vs **alnico**：soft magnet versus hard magnet, a difference of direction — permalloy demagnetizes when the field is removed (soft), Alnico keeps its magnetism (hard); one is a channel, the other a warehouse.
- vs **ferrite**：a division between low and high frequency — ferrite has high resistivity and low high-frequency loss but permeability a grade lower; above tens of kilohertz look to ferrite, for low-frequency weak signals and high sensitivity under DC bias look to permalloy.

### 选择题
A magnetic shielding cover uses permalloy rather than an aluminium plate — which kind of field is it aimed at?
- A. High-frequency electromagnetic waves
- B. Static electric fields
- C. Light radiation
- D. Low-frequency / static magnetic fields — reflection shielding fails, and a high-permeability material must open a bypass for the flux around the protected zone

答案: D

解析: A static magnetic field passes through a good conductor almost unhindered — the reflection route fails; a high-permeability material draws the flux into itself and forms a bypass, the flux density in the protected zone collapses, and this is the watershed between magnetic and electromagnetic shielding.

### 接下来学什么
- [[silicon-steel]] —— the power-core contrast
- [[alnico]] —— the hard-magnet family contrast

### 来源
- The magnetic property level of 1J79 and its magnetic shielding applications are general practice for the precision alloy industry (as of 2026-10)
