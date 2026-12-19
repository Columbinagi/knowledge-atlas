## 1816. CdTe Thin Film

- id: `cdte-thin-film`
- 主题: `t7`

### 是什么
Cadmium telluride (CdTe) is a II-VI compound semiconductor with a zinc blende structure and a direct band gap of about 1.5 eV; it is the most mature and most industrialized absorber material in thin-film photovoltaics. A CdTe module is built as a thin film grown on glass: on a glass substrate are deposited in sequence a transparent conductive oxide (TCO), a cadmium sulfide (CdS) window layer, a CdTe absorber and a back contact, then laminated and encapsulated. Because CdTe has a direct gap and a high absorption coefficient, the absorber needs only 1–2μm of thickness, far less material than crystalline silicon. Its industrial position is clear: not the efficiency champion but the thin-film route with the lowest levelized cost of electricity, with ground-mount plants as its main market. Cadmium content is the controversy it cannot avoid, managed through encapsulation to bind it and a recycling system.

### 别名
CdTe solar cell, CdTe module, thin-film PV (CdTe family)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="CdTe thin film: cross-section of the glass/TCO/CdS/CdTe/back-contact stack; a direct gap absorbs within 1–2μm versus crystalline silicon's indirect gap needing 150μm of stacked thickness, cadmium bound by encapsulation plus recycling, mainly for ground-mount plants">
<text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">CdTe film: the material-saving champion</text>
<rect x="14" y="30" width="180" height="122" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>
<text x="104" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-2)">Stack cross-section</text>
<rect x="26" y="52" width="144" height="15" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/>
<rect x="26" y="67" width="144" height="15" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/>
<rect x="26" y="82" width="144" height="15" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/>
<rect x="26" y="97" width="144" height="15" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/>
<rect x="26" y="112" width="144" height="15" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/>
<text x="98" y="63" text-anchor="middle" font-size="12" fill="var(--text-3)">Glass</text>
<text x="98" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">TCO</text>
<text x="98" y="93" text-anchor="middle" font-size="12" fill="var(--text-3)">CdS</text>
<text x="98" y="108" text-anchor="middle" font-size="12" fill="var(--on-brand)">CdTe absorber</text>
<text x="98" y="123" text-anchor="middle" font-size="12" fill="var(--text-3)">Back contact</text>
<text x="104" y="141" text-anchor="middle" font-size="12" fill="var(--text-2)">On glass, fast line</text>
<rect x="206" y="30" width="180" height="122" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/>
<text x="296" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">Absorber thickness</text>
<text x="296" y="62" text-anchor="middle" font-size="12" fill="var(--text-2)">c-Si 150μm+, indirect gap</text>
<text x="296" y="77" text-anchor="middle" font-size="12" fill="var(--text-2)">Needs bulk thickness</text>
<rect x="222" y="84" width="148" height="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/>
<text x="296" y="112" text-anchor="middle" font-size="12" fill="var(--brand)">CdTe 1–2μm, direct gap</text>
<rect x="222" y="118" width="10" height="8" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/>
<text x="296" y="140" text-anchor="middle" font-size="12" fill="var(--text-3)">Absorption orders higher</text>
<rect x="14" y="158" width="372" height="32" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/>
<text x="200" y="170" text-anchor="middle" font-size="12" fill="var(--text-2)">Module 22%+, near c-Si: lowest LCOE</text>
<text x="200" y="185" text-anchor="middle" font-size="12" fill="var(--text-3)">Cadmium sealed and recycled——ground mounts first</text>
<rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/>
<text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">1.5eV ideal gap, microns absorb——cheapest film PV</text>
</svg>
```

### 一句话
A direct gap and an absorption coefficient about two orders higher——1–2μm of film already absorbs enough, while crystalline silicon has an indirect gap and must stack 150μm+ of thickness; a naturally good gap plus fast deposition on glass makes it the LCOE champion of thin film, and its cadmium is paid back through encapsulation and recycling.

### 演示注解
Figure note: the left box is the thin-film stack cross-section, with the brand-colored band as the CdTe absorber; the right box makes the thickness contrast obvious——the long crystalline-silicon bar and the short CdTe block differ by orders; the bar below is the efficiency and the cadmium environmental ledger.

### 正文分点
#### The physical coincidence of a 1.5 eV gap
A single-junction solar cell has a theoretical optimum gap range of roughly 1.3–1.5 eV: if the gap is too narrow, the excess photon energy above it is wasted as heat; if too wide, there are not enough absorbable photons. The 1.5 eV of CdTe falls right in this range——a naturally good gap.

More important, it is a direct-gap semiconductor: photons excite electrons without phonon assistance, so the absorption coefficient is high and a 1–2μm film absorbs most of the usable sunlight. Crystalline silicon is indirect-gap with an absorption coefficient about two orders lower, so it must stack 150μm+ of wafer thickness to build up the absorption probability. This single physical difference sets the two technologies' completely different cost structures.

#### Commercial proof of low-cost modules
The low cost comes from the process route: the absorber is deposited on glass, mainly by evaporation processes such as close-spaced sublimation (CSS), with fast deposition and uniform films, and the whole line is a continuous glass-in, module-out flow with fast takt and low energy use. Module efficiency has reached 22%+, close to mainstream crystalline-silicon modules, while keeping the lowest LCOE in the thin-film camp.

Another advantage is a friendlier temperature coefficient than crystalline silicon: less power is lost in hot environments, which suits hot regions; low-light output is also relatively good. Modules ship as whole glass panels, large in size and with few installation steps, fitting the large-scale laying of big ground-mount plants. This combination of material thrift, fast process and large scale is what holds its ground in the thin-film camp.

#### The cadmium ledger, seen from both sides
Cadmium is a heavy metal, the most questioned point of CdTe. Look at it from both sides: on one hand, the module binds the cadmium inside the semiconductor layer, which does not leach out in normal use or in the discarded state——encapsulation and back sheets exist to separate it from the environment; on the other hand, the industry must prepare a recycling system for extreme cases such as fire, breakage and disposal, separating glass from the semiconductor layers and recovering cadmium and tellurium, which is both an environmental requirement and a resource strategy.

Across the life cycle, cadmium exposure per kWh is far below the emissions of coal fly ash, a comparison supporters often cite. The practical consequence of containing cadmium is market access: rooftop residential, schools and similar settings accept cadmium-containing products poorly, and certification and insurance are more cautious, so CdTe mainly serves ground-mount plants and commercial rooftops.

#### Tellurium's resource constraint
The scale ceiling of CdTe is set, to some degree, by tellurium. Tellurium is a by-product of copper smelting with very low crustal abundance and limited annual global output, so supply elasticity is small; the more CdTe modules are produced, the more rigid the demand for tellurium.

That is why the CdTe industry must do both saving and recycling of tellurium: an absorber only 1–2μm thick is itself a control on tellurium use per unit of generating area, and recycling purifies the tellurium back into use, keeping the resource in the loop. Like CIGS with indium and gallium, thin-film PV is constrained by rare-metal supply——both a cost risk and one reason for high industry concentration. When evaluating a CdTe project, tellurium supply and recycling support deserve as much attention as module efficiency.

### 使用场景
**什么时候用**

- Ground-mount and distributed plants——low LCOE first
- Low-light and high-temperature regions——CdTe's temperature coefficient is friendlier than crystalline silicon
- Phased expansion of large ground-mount plants——high single-line capacity, fast module ramp-up

**什么时候不用**

- Rooftop residential (BIPV certification and owner acceptance)——crystalline silicon dominates
- Public buildings and household roofs with strict cadmium limits——high certification and insurance bars
- Aerospace needing the highest efficiency——III-V multijunction cells

### 容易混淆
- vs **perovskite-pv**：two generations of thin-film PV——perovskite's lab efficiency soars but stability is unproven, CdTe has been commercial for three decades with mature stability; the newcomer's potential versus the veteran's reliability.
- vs **mono-si**：the route contest between thin film and crystalline silicon——crystalline silicon has higher efficiency and a bigger chain; CdTe modules cost less with better low-light and temperature behavior; LCOE versus efficiency ceiling.
- vs **cigs**：the two commercial thin-film routes——CdTe is a binary compound with a thin absorber, a wide process window and low cost; CIGS is a quaternary alloy with higher efficiency but hard composition control and indium/gallium content. Both compete in ground-mount plants; CdTe is more the standardized commodity, CIGS more the high-performance flexible option.

### 选择题
A CdTe cell absorbs most sunlight with only a 1–2μm absorber, while crystalline silicon needs 150μm+. What is the materials reason?
- A. CdTe is more expensive
- B. CdTe is a direct-gap semiconductor——photon absorption needs no phonon and the absorption coefficient is about two orders higher; silicon is indirect-gap and must accumulate absorption probability through a thick film
- C. Glass transmits better
- D. Silicon reflects strongly

答案: B

解析: A direct-gap material absorbs through direct electronic transitions with an absorption coefficient of the 10⁵ cm⁻¹ order——a few microns suffice; indirect-gap silicon needs phonon-assisted transitions, its absorption coefficient is far lower and only thickness can compensate——this is the fundamental reason thin-film PV chooses direct-gap materials (CdTe, CIGS, perovskite).

### 接下来学什么
- [[perovskite-pv]] —— the reference point of the new thin-film PV generation
- [[mono-si]] —— the dividing line with the crystalline-silicon route

### 来源
- CdTe thin-film PV is common industry knowledge (as of 2026-10)
