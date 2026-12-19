## 1886. TiO₂ Photocatalyst

- id: `tio2-photocatalyst`
- 主题: `t7`

### 是什么

Titanium dioxide photocatalysis is the functional material that uses TiO₂ to generate electron-hole pairs under ultraviolet light, which in turn create reactive oxygen species that degrade organics and kill bacteria; it is commonly called photocatalyst. It does not use pigment-grade micron TiO₂ but nanoscale anatase (or a mixed crystal of anatase with a little rutile): larger specific surface, more active surface sites. Its defining feature is a band gap of about 3.2 eV, so only UV light with a wavelength below 387 nm can excite it; the catalytic process itself consumes no material, making it a light-driven "chemical shovel". Common forms are powder, sol, self-cleaning glass and tile coatings, and purification modules loaded on filter screens. It is cheap, weather-resistant and non-toxic, one of the few photocatalytic materials already built into construction products and home appliances.

### 别名

Photocatalyst, TiO₂ photocatalysis, titanium dioxide self-cleaning

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="TiO2 photocatalysis: anatase excited by UV to produce ROS and degrade organics"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">TiO₂ photocatalysis: light-driven chemical shovel</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Anatase TiO₂ · UV excites ROS</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Band gap 3.2 eV: UV only</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Self-cleaning surfaces and air purification</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

Self-cleaning surfaces and air purification.

### 演示注解

Figure note: anatase TiO₂ excited by UV to produce ROS.

### 正文分点

#### Band gap and photoresponse range
A UV photon (≥3.2 eV) excites an electron jump, creating e⁻-h⁺ pairs. Anatase has a band gap of about 3.2 eV, corresponding to wavelengths below 387 nm, while sunlight holds only a few percent of UV, so outdoors daylight is barely enough and indoors the material largely "goes hungry". Rutile's band gap is about 3.0 eV with a slightly wider visible-light response, but its photocatalytic activity is often below anatase's; a mixed crystal of anatase with a little rutile often shows higher activity because the band alignment promotes charge separation. The modification route is to push the response toward visible light: nitrogen or carbon doping, noble-metal deposition, coupling with narrow-band-gap semiconductors — lab data are plentiful, but schemes that truly balance efficiency, stability and cost remain few.

#### Electron-hole pairs and ROS (reactive oxygen species)
h⁺ oxidizes water into ·OH radicals (an extremely strong oxidizer); e⁻ reduces O₂ into O₂⁻ — a "dual active species" attack that degrades organics. Holes and electrons also run a series of reactions that yield intermediates such as H₂O₂, eventually oxidizing most organics into CO₂ and water, and can also break bacterial cell membranes. The key limitation is recombination: electrons and holes may recombine on picosecond-to-nanosecond scales, and the recombined share does no work, so activity depends on crystallinity, particle size, surface defects and the loading method. Nanoscaling raises the specific surface but also adds defects, so a balance must be struck between surface area and crystallinity. The reaction needs light, water or oxygen, and the pollutant to meet at the surface at the same time; once the coating is covered by oily soil it stops working.

#### Self-cleaning and purification applications
Self-cleaning glass (TiO₂ coating + light + rain = automatic cleaning) — a real application on hospital facades. The mechanism has two legs: photocatalysis breaks organic soil into small molecules, and UV exposure makes the surface hydrophilic, so rain spreads into a water film that washes the dust away rather than forming beads that roll off. Curtain walls, tunnel lamp covers, noise barriers, and the inner and outer walls of hospitals and schools all use it to cut cleaning frequency. Air purifiers load TiO₂ on a filter screen with a UV lamp to degrade formaldehyde and VOC; water treatment uses it to break down dyes, pesticides and other hard-to-degrade organics. Its strength is low concentration, slow reaction and long-term upkeep, not fast treatment of high-concentration pollution; engineering must pair it with a UV source and enough residence time, otherwise it is merely "a white coating that was installed".

#### Crystal phase and coating process
The general order of photocatalytic activity is anatase above rutile, with mixed crystals often above both (industry practice; it depends on preparation). For powder, look at phase ratio, crystallite size and specific surface; for coatings, look at film thickness, adhesion, weather resistance and whether it is doped. Application routes include sol-gel dip or spin coating, spraying, magnetron sputtering and powder coating; self-cleaning glass is mostly coated in-line on the float line, where high-temperature film formation gives good adhesion and suits large volume. When selecting, do not stare at a single "degradation rate" figure: test light source, initial concentration and reaction time differ, so results differ several-fold, and lab numbers sit even further from outdoor reality. The carrier must also resist UV and hydrolysis, or the coating will age first.

### 使用场景

**什么时候用**

- Self-cleaning glass and tiles (facades/hospitals)
- Air purification (formaldehyde/VOC degradation)
- Water treatment (organic pollutant degradation)
- Antibacterial self-cleaning surfaces in public buildings such as hospitals and schools — paired with daylight or UV lamps, cutting disinfection and cleaning frequency
- Advanced treatment of industrial waste gas and wastewater — degrading organics that conventional biological treatment struggles with, as a final gatekeeper

**什么时候不用**

- Only UV light works (anatase Eg 3.2 eV) — visible-light utilization <5%
- Low efficiency (quantum efficiency <10%) — the gap from lab to engineering
- Indoor low-light or night duty — no UV means no activity, and adding UV lamps raises running cost
- Fast treatment of high-concentration, high-flow pollution — the reaction is slow and the footprint large; use adsorption, biological treatment or incineration first

### 容易混淆

- vs **white-silica**：TiO₂ "white pigment (physical hiding)", TiO₂ photocatalysis "nano anatase (chemical degradation)" — one compound, two uses.
- vs **antimicrobial-material**：antibacterial materials "silver ions kill (contact type)", TiO₂ photocatalysis "UV-excited ROS (light-induced)" — two mechanisms of antibacterial action.
- vs **zno**：zinc oxide is also a wide-band-gap semiconductor photocatalyst, with a band gap of the same order as anatase and a similar visible-light response; but ZnO dissolves easily in acidic or water-bearing environments and photodegrades, so its stability trails TiO₂. TiO₂ is cheap, weather-resistant and already industrialized, so self-cleaning building products almost all use TiO₂, and ZnO stays largely in labs and special coatings.

### 选择题

Why does TiO₂ photocatalysis "need UV light"?
- A. Anatase has a band gap of 3.2 eV — only UV light with a wavelength below 387 nm can excite the electron jump; visible light does not carry enough energy
- B. UV light is powerful and can burn pollutants away directly
- C. Visible light is filtered out by glass, so UV is simply handier in the lab
- D. TiO₂ only reflects UV light

答案: A

解析: Anatase TiO₂ has a band gap of 3.2 eV — only UV light with a wavelength <387 nm can excite electrons from the valence band to the conduction band; visible light (>400 nm) does not carry enough energy — the band gap sets the photoresponse range.

### 接下来学什么

- [[white-silica]] — white carbon black comparison
- [[antimicrobial-material]] — antibacterial material comparison

### 来源

- Industry-standard practice (as of 2026-10)
