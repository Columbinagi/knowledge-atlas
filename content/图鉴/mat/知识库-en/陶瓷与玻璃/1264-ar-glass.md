## 1264. Anti-Reflective Glass

- id: `ar-glass`
- 主题: `t4`
- 分类: `c19`

### 是什么
Anti-reflective glass is architectural and PV glass coated with a low-reflection interference film, and its job is one sentence: let the light through instead of bouncing it back. Ordinary glass loses about 8% to reflection across its two faces; AR glass presses reflectance below 1% with the film, and transmittance rises with it. The principle is thin-film interference: with the film about a quarter of a light wavelength thick and its refractive index between air and glass, the reflections from the film's upper and lower surfaces are in antiphase and cancel each other. The mainstream route is a sol-gel porous SiO2 film on the glass surface, with a refractive index as low as about 1.2. The film is very thin, invisible to the eye, and shows only a faint tint at certain angles — that is residual reflection, not contamination. PV module cover glass, display cases and shop windows, and high-end curtain walls are its main destinations.

### 别名
AR glass, anti-reflective coated glass, anti-reflective glass

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Anti-reflective glass: a transmission-boosting interference coating on glass"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">AR glass: the anti-glare coating</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Quarter-wave interference cancels it</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">PV cover glass, more light</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Reflectance 8% to 1%: more PV output</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Anti-reflective glass: transmission coating</text></svg>
```

### 一句话
Reflectance pressed from 8% to 1% — the coating that lets PV cover glass generate more.

### 演示注解
Figure note: quarter-wave interference cancels the reflection.

### 正文分点
#### The magic of a quarter wavelength
Anti-reflection rests on thin-film interference. Light reaching the glass surface splits: part reflects at the film's upper surface and part passes through the film and reflects at the glass interface, and the two reflected beams recombine; when the film's optical thickness is just about a quarter of the light wavelength the two beams are in antiphase and cancel, so reflection weakens and the energy that was not reflected enters transmission. The film must also meet a refractive-index condition — between air and glass, with its square about equal to the product of the two — to press down both interface reflections at once; air is about 1 and glass about 1.5, which puts the film index near 1.2. Dense SiO2 cannot go that low, so the film is made porous: the pores pull the effective index down. That is why AR films are almost all porous silica.

#### The porous silica route
The mainstream process is sol-gel: a silicon alkoxide is made into a sol, laid on the glass by roller coating, dip coating or spraying, hydrolysed and condensed into a gel film, then cured into a porous SiO2 layer. The pores are left on purpose — the solvent escapes during drying and curing and leaves nanometre pores, dropping the effective index to about 1.2, just right for the cancellation condition. The advantages of the route are low cost, continuous production and suitability for large-area PV glass; the difficulty lies in control: film thickness must be even and the pore structure stable, or reflectance will not come down and the transmission gain is discounted. Transmittance rises 2%–3%, which for a PV module is a direct gain in output per watt, and the return on the plant investment can be counted on it.

#### Weathering and stain resistance
A porous film is delicate by nature: many pores and a large specific surface leave it mechanically weaker than the glass, easy to scratch with hard objects and vulnerable to strong acid cleaning, which attacks the porous structure and shifts the refractive index. Film design therefore has to consider weathering: the sol-gel film is applied after tempering and bonds chemically to the glass surface for good adhesion, and some products add a wear-resistant or hydrophobic top layer to make up stain and scratch resistance. A decade outdoors without delamination or decay rests on the film matching the glass in thermal expansion and on its chemical stability, not on its hardness. Users must respect two rules: do not scrape with hard objects, and do not use strongly acidic or alkaline cleaners — keep those two and film life stops being the weak point.

#### Coating routes and film design
AR glass has more than one process route. Sol-gel is cheap and suits large areas and is the mainstream for PV cover glass; vacuum routes (magnetron sputtering, evaporation) give a dense film with better wear and weather resistance but need heavy equipment investment and are limited in panel size, so they serve displays and high-end architecture. In film design a single layer works only within one wavelength band; broadband low reflection needs multiple layers — films of different index stacked alternately to flatten the reflection curve. The price is process complexity and cost, so PV mostly uses the cost-effective single-layer porous film, and only optical instruments and high-end displays use multilayer stacks. Ask the use first at selection time: is the target cost per watt, or the ultimate optical spec?

### 使用场景
**什么时候用**

- PV module cover glass (double-glass, transmission gain)
- Display cases and picture frames, anti-glare
- High-end curtain walls and sunrooms
- Screens and instrument covers, anti-glare and transmission gain
- Optical instruments and lens protection windows, transmission gain

**什么时候不用**

- Where a mirror effect is wanted — AR glass exists to remove reflection
- Strong acid or alkaline cleaning and high-friction environments — the porous film tolerates little
- Where sight must be blocked or one-way viewing provided — transmission gain and blocking are opposite demands

### 容易混淆
- vs **low-e-glass**：Low-E reflects infrared (insulation and energy saving), AR glass suppresses visible reflection (transmission gain) — reflecting heat versus cutting reflection.
- vs **ultra-clear**：Ultra-clear relies on low-iron material (bulk transmission), AR relies on film interference (surface anti-reflection) — the body versus the surface.
- vs **insulated-glass**：Insulated glass uses the air layer between two panes to cut heat transfer (thermal and acoustic insulation), AR glass uses a surface film to cut reflection (transmission gain) — the cavity blocks heat versus the surface passes light; do not take the two energy-saving glasses for the same thing.

### 选择题
What is the physics behind the anti-reflection of an AR film?
- A. AR film interference cancels light — reflectance pressed from 8% below 1%
- B. AR glass reflects more strongly
- C. AR glass relies on low-iron material
- D. AR glass is plastic

答案: A

解析: The film thickness is exact to 1/4 of the light wavelength — the reflections off the film's upper and lower surfaces are in antiphase and interfere destructively, the two beams cancelling each other, and transmittance rises with them.

### 接下来学什么
- [[low-e-glass]] —— Low-E glass cross-reference
- [[ultra-clear]] —— Ultra-clear glass cross-reference

### 来源
- Industry general practice (as of 2026-11)
