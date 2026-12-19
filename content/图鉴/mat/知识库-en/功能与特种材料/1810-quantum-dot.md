## 1810. Quantum Dot (QD)

- id: `quantum-dot`
- 主题: `t7`

### 是什么
Quantum dots (QDs) are semiconductor nanocrystals 2–10 nm in size; because all three dimensions are smaller than the exciton Bohr radius, the energy levels change from a continuous band into discrete levels, producing the quantum confinement effect——the emission color is continuously tunable with particle diameter. They are usually built from II-VI or III-V compounds, most typically cadmium selenide (CdSe), with a wider-bandgap shell (such as ZnS) outside to raise emission efficiency and organic ligands on the surface to keep colloidal stability. Product forms include colloidal solutions, quantum dot films and quantum dot diffuser plates, mainly used as color conversion layers in displays and also studied in photodetection, biofluorescence labeling and photovoltaic absorber layers. What sets them apart from traditional phosphor materials is that color is decided mainly by size, not only by composition.

### 别名
QD, semiconductor nanocrystal, colloidal quantum dot

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Quantum dots: the smaller the CdSe particle the wider the bandgap and the bluer the light, the larger the redder; a narrow 20–30 nm peak far narrower than the 50–100 nm phosphor peak, and color purity pushes DCI-P3 coverage over 95%"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Quantum dots: size is the color knob</text><rect x="14" y="32" width="372" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="80" cy="66" r="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><circle cx="200" cy="66" r="11" fill="var(--bg-soft)" stroke="var(--green)" stroke-width="1.5"/><circle cx="320" cy="66" r="16" fill="var(--bg-soft)" stroke="var(--red)" stroke-width="1.5"/><line x1="94" y1="66" x2="180" y2="66" stroke="var(--border)" stroke-width="1.5"/><polygon points="180,63 186,66 180,69" fill="var(--border)"/><line x1="220" y1="66" x2="296" y2="66" stroke="var(--border)" stroke-width="1.5"/><polygon points="296,63 302,66 296,69" fill="var(--border)"/><text x="80" y="92" text-anchor="middle" font-size="12" fill="var(--text-2)">Small, blue</text><text x="200" y="92" text-anchor="middle" font-size="12" fill="var(--text-2)">Medium, green</text><text x="320" y="92" text-anchor="middle" font-size="12" fill="var(--text-2)">Large, red</text><text x="200" y="108" text-anchor="middle" font-size="12" fill="var(--text-3)">Same CdSe: smaller size, wider bandgap</text><rect x="14" y="124" width="372" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Narrow peaks: FWHM comparison</text><line x1="30" y1="172" x2="382" y2="172" stroke="var(--border)" stroke-width="1"/><path d="M120 172 Q150 146 180 172" stroke="var(--brand)" fill="none" stroke-width="2"/><text x="150" y="160" text-anchor="middle" font-size="12" fill="var(--brand)">QD 20–30nm</text><path d="M240 172 Q300 154 360 172" stroke="var(--text-3)" fill="none" stroke-width="1.5"/><text x="300" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Phosphor 50–100nm</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Narrower peak, purer color——DCI-P3 over 95%</text></svg>
```

### 一句话
When the particle is smaller than the exciton Bohr radius its energy levels become discrete——the same CdSe glows blue at small diameter and red at large diameter; size replaces composition as the color knob; a 20–30 nm narrow peak brings high color purity and props up the QLED gamut.

### 演示注解
Figure note: the top row of particles from small to large is the color knob, and the arrow points along the red shift; the two peak shapes below compare——the brand-colored narrow peak is the quantum dot, the broad peak is the traditional phosphor.

### 正文分点
#### Size tuning by quantum confinement
When a semiconductor particle shrinks to the order of the exciton Bohr radius, electrons and holes are confined in a small space, the formerly continuous band splits into discrete levels, and the bandgap widens as the size shrinks——the smaller the particle, the bluer the emission; the larger the particle, the redder the emission.

The same CdSe material can cover the full spectrum from blue to red by controlling nucleation and growth time during synthesis, not by changing composition. This is the opposite of traditional phosphors: phosphor color is set by the host lattice and the activator ion, so changing color means changing the recipe. Quantum dots also rely on a core-shell structure and surface ligands to preserve quantum yield and colloidal stability; otherwise surface defects make excitons recombine non-radiatively and brightness drops sharply.

#### The display revolution of narrow-peak emission
The emission peak of a quantum dot is very narrow, with a typical full width at half maximum of 20–30 nm, while traditional phosphors mostly sit in the 50–100 nm class. The narrower the peak, the purer the red, green and blue primaries and the wider the gamut of the mixed white——this is the material basis for QLED TVs reaching a DCI-P3 coverage above 95%.

The mainstream use in displays is photoluminescent color conversion: a blue LED or blue OLED emits blue light, excites the quantum dot film to convert part of the blue into red and green, and the three colors make white; the quantum dots themselves carry no current and only translate blue into purer red and green. This route concentrates its demands on quantum yield, peak-position accuracy and stability——a spectral drift shows up directly as a color shift of the whole set.

#### Two environmental routes: Cd and InP
Cadmium is a constraint quantum dots cannot avoid in commercialization. The CdSe system has the best efficiency and color purity, but cadmium is toxic and regulations restrict it; the display field continues to use it under exemption clauses, and acceptance of cadmium-containing products differs between markets, which directly affects the route choice of set makers.

The cadmium-free route is represented by indium phosphide (InP): the bandgap of InP quantum dots must cover visible light, which takes size and shell design to fill in; early efficiency lagged, and in recent years shell engineering and ligand optimization have brought it to commercial level. Further out there are perovskite quantum dots, efficient and simple to synthesize, but lead content and stability remain unsolved. This route contest is essentially a trade-off between color efficiency and environmental regulation.

#### Stability and packaging
Quantum dots fear water, oxygen and ultraviolet light. Once the surface is oxidized, non-radiative recombination increases, quantum yield drops first and the spectrum also drifts; photo-oxidation under blue excitation is especially harsh because blue photons carry high energy. The engineering answer is packaging: sandwich the quantum dot film between two high-barrier films, control the water and oxygen transmission rate, add a diffuser or brightness enhancement film outside, and design optics and barrier together.

Reliability metrics include brightness retention and color coordinate drift after high-temperature high-humidity aging; for a set, the life of the quantum dot film must match the panel life. Only when efficiency, stability and cost all pass at once is a quantum dot material truly usable.

### 使用场景
**什么时候用**

- High-end TVs and monitors (QLED, QD-OLED color conversion layers)
- Wide-gamut upgrades for laptops, monitors and automotive screens (quantum dot film)
- Fluorescent labels for in-vitro diagnostic strips and bioimaging (quantum dot microspheres)
- Photodetection, biofluorescence labeling, photovoltaic absorber layers (research)

**什么时候不用**

- Low-cost displays——phosphor backlights are cheap and sufficient
- Outdoor large screens needing ultra-high brightness——inorganic phosphors resist decay better
- Children's and wearable products with zero tolerance for cadmium——choose a cadmium-free route or traditional phosphors

### 容易混淆
- vs **yag-phosphor**：the color-tuning logic of two phosphor generations——YAG phosphor color is set by the composition lattice (fixed), quantum dot color is continuously tunable by particle size; two tuning paths, recipe and size.
- vs **oled-material**：a division of labor in emission mechanisms——OLED is electroluminescence of organic molecules (self-emissive), while QDs in displays mainly do photoluminescent color conversion (turning blue into red and green); the name QLED carries LED but most are still in the color filter role.
- vs **carbon dot**：both are nanoscale luminescent materials——a quantum dot is a semiconductor nanocrystal that tunes its bandgap by size, with narrow peaks and high color purity, suited to displays; a carbon dot is carbon-cored, heavy-metal-free and biocompatible, but its full width at half maximum is usually broader and quantum yield lower, better suited to bioimaging and sensing. Color purity or no metal——that is the line between them.

### 选择题
Making the same CdSe material emit across the full spectrum from blue to red works by which mechanism?
- A. Doping different impurities
- B. Changing the temperature
- C. Changing the nanocrystal diameter——quantum confinement makes the bandgap vary with size; a small particle means large level spacing and blue emission; a large particle means red emission
- D. Changing the excitation power

答案: C

解析: This is exactly the core that separates quantum dots from traditional phosphor materials——size is the bandgap: when all three dimensions are smaller than the exciton Bohr radius, the band becomes discrete levels, and continuous size tuning means continuous color tuning; tuning color at the same composition is the signature demonstration of nanotechnology.

### 接下来学什么
- [[yag-phosphor]] —— the contrast with traditional phosphors
- [[oled-material]] —— the other half of display emission

### 来源
- Quantum dot synthesis and display applications are common industry knowledge (as of 2026-10)
