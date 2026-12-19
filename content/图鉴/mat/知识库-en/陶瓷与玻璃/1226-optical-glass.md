## 1226. Optical Glass

- id: `optical-glass`
- 主题: `t4`
- 分类: `c19`

### 是什么

Optical glass is not one glass but a large family — high-purity glass precisely graded by refractive index nd and Abbe number vd, with homogeneity at optical grade. nd decides how much a ray bends, vd decides how much the bending differs between colours; plotting the common grades on the nd-vd plane yields a "glass alphabet", and lens design is picking a few glasses from that table and building with bricks so that the aberrations cancel each other. Its threshold is not a mysterious recipe but "controllability": every batch of a grade must hold nd to several decimal places, with striae, bubbles and internal stress suppressed to very low levels, or the image quality of the lens is moot. Camera, phone, microscope and telescope lens elements all start from this glass.

### 别名

Optical lens glass, crown/flint glass, precision optical glass

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Optical glass diagram: refractive index nd and Abbe number vd set the classification — crown (low dispersion, vd>50) and flint (high dispersion, vd&lt;50); high nd with low vd means strong refraction plus strong dispersion, needing achromatic pairing; homogeneity (striae/bubbles) is the optical-grade threshold; lens design = several glasses of different nd/vd combined to cancel aberrations; a century of evolution from natural quartz to engineered recipes"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Optical glass: the lens-design alphabet</text><rect x="18" y="40" width="164" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Crown glass</text><text x="100" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">Low dispersion vd &gt; 50</text><text x="100" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">nd 1.50–1.65</text><rect x="218" y="40" width="164" height="64" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="300" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Flint glass</text><text x="300" y="78" text-anchor="middle" font-size="12" fill="var(--on-brand)">High dispersion vd &lt; 50</text><text x="300" y="94" text-anchor="middle" font-size="12" fill="var(--on-brand)">nd 1.60–1.95 Pb/RE</text><line x1="182" y1="72" x2="216" y2="72" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-3)">Lens = different nd/vd glasses stacked like bricks</text><rect x="14" y="148" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="165" text-anchor="middle" font-size="12" fill="var(--text-2)">Phone · camera · microscope · fibre preform</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--brand)">Homogeneity: striae/bubbles — optics-grade ticket</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">GB/T 903 optical glass classification (general)</text></svg>
```

### 一句话

Refractive index nd plus Abbe number vd form the "glass alphabet": lens design is building bricks out of glasses of different nd/vd to cancel aberrations.

### 演示注解

Figure note: the two families in contrast (low dispersion vs high dispersion); the middle line gives the design logic of combined aberration cancellation, the bottom rows give the homogeneity threshold.

### 正文分点

#### The nd+vd glass alphabet
Refractive index nd (for the yellow D line) decides the bending angle of a ray entering the glass — the higher the value, the thinner the element can be and the more design freedom; the Abbe number vd is the reciprocal of dispersion, the larger vd the smaller the dispersion — for the same incident light, blue and red focus closer together. The two combine into a point on the nd-vd plane, and one grade is one "letter"; the international grade tables list more than 300, and lens design is choosing points and pairing them on that plane. High nd usually comes with low vd (high refraction often means high dispersion), so lanthanum glasses that are both high-refraction and low-dispersion are especially expensive — and especially welcome to lens designers.

#### The century-old formula "crown + flint = achromat"
A single lens cannot avoid chromatic difference: glass refracts different wavelengths differently, blue bends harder than red, and colour fringes appear in the image. The cure is pairing two glasses — a low-dispersion crown as the convex lens, a high-dispersion flint as the concave — so their dispersions cancel and the foci rejoin; this is the cemented achromatic doublet, made practical in 1765 and still the basic brick of lens design. Modern lenses add low-dispersion and high-index special glasses on top, pressing spherical aberration, coma, astigmatism and field curvature down one by one — "several glasses of different nd/vd combined" is the main line of optical design.

#### The homogeneity threshold of optical grade
Homogeneity of optical glass means the fluctuation of refractive index inside one block, usually written Δn; striae (transparent streaks from local index gradients), bubbles and stones are fatal — the wavefront is disturbed as light passes and the image blurs with stray light. Optical grade requires Δn held at the 10⁻⁶ level, which ordinary architectural glass never controls at all — this is the process gap between optical grade and building grade. Reaching it needs raw-material purity, stirring and fining during melting, and precision annealing: the cooling rate sets the final stability of internal stress and refractive index, and the temperature-field uniformity of the annealing furnace is often harder than the recipe itself.

#### Melting and cold working
Optical glass is a long chain of melting, forming, annealing and cold working: the batch is melted in a high-purity crucible or platinum tank, fined (bubbles out), homogenised (striae out), then dropped or pressed into blanks; the key is precision annealing — a set cooling curve through the annealing zone, taking internal stress to the minimum and holding nd within the grade tolerance. Only then comes cold working: cutting, rough grinding, fine grinding, polishing to the surface figure and fringe requirement, then anti-reflection and reflective coatings. A fault at any step wastes all the previous ones, so the core competence of an optical glass plant is stable batch production, not mixing one good glass in the lab.

### 使用场景

**什么时候用**

- Multi-element design of phone / camera lenses
- Microscope objectives, telescopes, projection lenses
- Element groups of automotive and security-monitoring lenses
- Prisms, filters and other optical components

**什么时候不用**

- Windows and protective covers — ordinary glass / quartz
- Optical fibre — high-purity quartz fibre
- Windows needing thermal-shock resistance — borosilicate / quartz glass
- Cover plates needing high hardness and scratch resistance — sapphire / glass-ceramic

### 容易混淆

- vs **soda-lime-glass**：optical grade vs daily grade — soda-lime glass has uncontrolled homogeneity plus green edge from iron, optical glass has homogeneity at 10⁻⁶ and is colourless; the gap between a window and a lens.
- vs **sapphire**：glass vs single crystal — sapphire has single-crystal hardness but anisotropic refraction, optical glass has isotropy plus a tunable recipe; natural hardness and design freedom each has its strength.
- vs **quartz-glass**：recipe glass vs single-component glass — quartz glass is pure SiO₂, UV-transmitting and thermal-shock resistant, but its nd and dispersion are both low and it has a single grade; optical glass is a recipe system, nd from low to high, vd tunable, so it can be ordered to the design, but its thermal-shock resistance and UV transmission are below quartz. Choose quartz for windows, optical glass for imaging lenses.

### 选择题

A phone lens uses "six or seven different glasses combined" rather than one high-index glass: why?
- A. It looks better
- B. Several pieces are cheaper
- C. One piece would be too thin
- D. A single lens has spherical aberration + chromatic aberration + astigmatism — no single glass can remove them; combining glasses of different nd/vd lets the aberrations cancel each other — optical design is essentially aberration management

答案: D

解析: The alphabet of optical design is glasses of different nd/vd — a single element, however optimised, cannot cancel all aberrations at once; several elements combined are like a multi-variable equation where every aberration has a solution — that is why the recipe family of optical glass exists.

### 接下来学什么

- [[soda-lime-glass]] —— daily-glass reference
- [[sapphire]] —— single-crystal reference
- [[optical-fiber]] —— the other extreme of glass (optical fibre)

### 来源

- GB/T 903 《无色光学玻璃》 (general)
- General industry convention (as of 2026-10)
