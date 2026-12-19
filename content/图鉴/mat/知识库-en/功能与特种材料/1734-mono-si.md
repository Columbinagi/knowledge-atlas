## 1734. Monocrystalline Silicon

- id: `mono-si`
- 主题: `t7`

### 是什么
Monocrystalline silicon is silicon whose whole lattice is continuous with no grain boundary: the atoms sit in the diamond structure and the entire wafer has one crystal orientation, everywhere isomorphous. It is the common ground of the semiconductor industry and the photovoltaic industry — a chip wants a substrate with very few defects and consistent parameters, a solar cell wants a light-absorbing layer with high minority-carrier lifetime, and both land on monocrystalline silicon. Industrial production is mainly by the Czochralski (CZ) method: polysilicon charge is melted in a quartz crucible, a seed crystal is dipped and pulled, rotated, necked, shouldered, grown at constant diameter, and finally tailed into a cylindrical ingot; the float-zone (FZ) method serves a narrower demand for higher purity. Its basic parameters are crystal orientation, diameter, resistivity and minority-carrier lifetime; doping (boron or phosphorus) sets the conduction type, resistivity sets the device design, and orientation affects epitaxy and etching behaviour.

### 别名
Monocrystalline silicon rod and wafer, CZ silicon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Monocrystalline silicon schematic: the Czochralski method pulls a dislocation-free single-crystal ingot from molten silicon in a quartz crucible; in a single crystal the atoms line up with no grain boundary, while grain boundaries in polysilicon scatter electrons and recombine carriers; boron doping gives P type and phosphorus gives N type, the common ground of chip wafers and efficient photovoltaics"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Mono-Si: the CZ industry base</text><path d="M30 112 L120 112 L112 160 L38 160 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="38" y="142" width="76" height="14" fill="var(--brand)"/><text x="76" y="153" text-anchor="middle" font-size="12" fill="var(--on-brand)">Melt</text><rect x="66" y="66" width="18" height="76" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="68" y="54" width="14" height="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="75" y="50" text-anchor="middle" font-size="12" fill="var(--text-3)">Seed</text><line x1="98" y1="92" x2="98" y2="62" stroke="var(--border)" stroke-width="1.5"/><polygon points="94,64 102,64 98,56" fill="var(--border)"/><text x="104" y="78" text-anchor="start" font-size="12" fill="var(--text-3)">Pull & rotate</text><text x="76" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Quartz crucible</text><rect x="200" y="44" width="170" height="60" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="285" y="58" text-anchor="middle" font-size="12" fill="var(--text-2)">Mono: straight atoms, no GB</text><circle cx="230" cy="72" r="4" fill="var(--brand)"/><circle cx="270" cy="72" r="4" fill="var(--brand)"/><circle cx="310" cy="72" r="4" fill="var(--brand)"/><circle cx="350" cy="72" r="4" fill="var(--brand)"/><circle cx="230" cy="90" r="4" fill="var(--brand)"/><circle cx="270" cy="90" r="4" fill="var(--brand)"/><circle cx="310" cy="90" r="4" fill="var(--brand)"/><circle cx="350" cy="90" r="4" fill="var(--brand)"/><rect x="200" y="110" width="170" height="64" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="285" y="124" text-anchor="middle" font-size="12" fill="var(--text-2)">Poly: GBs scatter, recombine</text><circle cx="230" cy="140" r="4" fill="var(--text-3)"/><circle cx="260" cy="140" r="4" fill="var(--text-3)"/><circle cx="230" cy="158" r="4" fill="var(--text-3)"/><circle cx="260" cy="158" r="4" fill="var(--text-3)"/><circle cx="310" cy="140" r="4" fill="var(--text-3)"/><circle cx="340" cy="140" r="4" fill="var(--text-3)"/><circle cx="310" cy="158" r="4" fill="var(--text-3)"/><circle cx="340" cy="158" r="4" fill="var(--text-3)"/><path d="M285 130 Q280 140 285 148 Q290 156 285 168" stroke="var(--red)" fill="none" stroke-width="1.2"/><text x="200" y="188" text-anchor="middle" font-size="12" fill="var(--text-3)">B-doped = P, P-doped = N — pn junctions and solar cells</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">No GBs = free electrons — chips and efficient PV</text></svg>
```

### 一句话
Grain boundaries in polysilicon scatter electrons and recombine carriers, and monocrystalline silicon removes them entirely — near-perfect lattice periodicity is the precondition for chips and efficient photovoltaics; the CZ method pulls the crystal out of a quartz crucible while rotating it, boron doping gives P type and phosphorus gives N type, and designability is silicon's soft power.

### 演示注解
Figure note: the crucible–melt–seed–pull arrow on the left is the whole CZ sequence; in the right column the upper box of brand-colored dots in a row with no boundary and the lower box with a red wavy line as the grain boundary are where the electronic fates of the two crystals part.

### 正文分点
#### No grain boundary is its entire value
In polysilicon there are grain boundaries between grains, and the misaligned atoms on them become recombination centres and scattering sources — carriers that reach them are eaten, and device consistency, leakage and lifetime all suffer. Monocrystalline silicon removes this interference: one orientation over the whole wafer, no grain boundary, and carrier transport and device parameters highly consistent within the wafer. A chip draws its features at the nanometer scale, and any grain boundary can fail one transistor, so the wafer must be monocrystalline; photovoltaics tolerates much more, but a monocrystalline wafer's minority-carrier lifetime and conversion efficiency still beat a polycrystalline one, which is why the mono route became the mainstream.

#### The CZ method is the industry's standard move
The CZ sequence is fixed: polysilicon charge is loaded into a quartz crucible and melted, the seed crystal is dipped into the melt from above, first necked to "draw the crystal" and clear dislocations, then shouldered, grown at constant diameter and tailed — all the while rotating crucible and seed and pulling at a rate of the millimeter-per-minute class. Crystal diameter is controlled by pull rate and the temperature field, and mainstream ingots correspond to the 200 mm and 300 mm wafer classes. The float-zone (FZ) method uses no crucible and melts locally with a high-frequency coil: higher purity but smaller rod diameter and higher cost, left to high-voltage power devices and detectors. The bottleneck of CZ is the crucible: a quartz crucible brings in oxygen and impurities, and oxygen control is one of the core skills of crystal pulling.

#### Doping is the language of "modification"
Adding a trace of impurity to the melt during pulling turns silicon into two conduction types: boron doping (group III) gives P type with holes as the majority carrier, phosphorus doping (group V) gives N type with electrons. The two types joined make a pn junction — diodes, transistors, solar cells and MOS devices all stand on controlled doping. The doping level sets resistivity, and the span from heavy to light doping covers several orders of magnitude; which grade to take is decided by the device: a power device wants a low-resistance substrate, so heavy doping, while a logic chip's channel takes light doping. Silicon's "designability" is the soft power that beat germanium and the other semiconductors.

#### From ingot to wafer
An ingot is only a blank, and becoming a wafer that can enter a lithography tool takes several gates: crop the ends, grind the outer diameter to size, then slice thin with a wire saw, then lap and etch away the cutting-damage layer, and finally chemical mechanical polishing (CMP) brings the surface to nanometer-class flatness. Surface roughness, flatness and particle contamination directly decide whether lithography can focus, and wafer fabs hold incoming geometry and cleanliness to strict rules. Wafers are also epitaxially grown on demand — another monocrystalline silicon layer of a specified resistivity and thickness on the surface, for high-end CMOS and power devices. Test and reject wafers are reused by grade or downgraded to photovoltaics.

### 使用场景
**什么时候用**

- Integrated-circuit wafers, crystalline-silicon solar cells, power device substrates
- Sensors and MEMS devices — monocrystalline silicon is both the structural layer and the sensing element

**什么时候不用**

- High-frequency RF circuits — electron mobility is not enough, choose GaAs
- High-voltage power cases — a SiC substrate holds voltage better
- Flexible electronics and large-area displays — a silicon wafer is rigid and hard, so use thin film or organic semiconductors

### 容易混淆
- vs **Polysilicon**：the difference is the presence or absence of grain boundaries — polysilicon is the purification intermediate and the cheap cell route, monocrystalline silicon is the high-performance end point; "poly in the feedstock, mono in the product".
- vs **gaas**：a division of labour between mobility and band gap — GaAs excels at high-frequency optoelectronics, silicon stands on low cost and a huge market; silicon monopolizes logic chips and GaAs guards RF.
- vs **Amorphous silicon thin film**：amorphous silicon has no long-range order and many defects, but can be deposited at low temperature over a large area on glass, which suits thin-film photovoltaics and display backplanes; monocrystalline silicon has high efficiency and consistency but must be sliced, is rigid and costs more — the trade of "cheap large area" against "high performance".

### 选择题
A chip wafer must use monocrystalline silicon rather than polysilicon. The root reason is?
- A. Grain boundaries scatter carriers and introduce defects, destroying the electrical consistency and reliability of the device
- B. Monocrystalline silicon is cheaper
- C. Polysilicon cannot be cut
- D. Monocrystalline silicon has a more uniform color

答案: A

解析: A chip draws its circuit at the nanometer scale — misaligned atoms at a grain boundary let carrier behaviour run out of control and leakage and failure multiply; the perfect periodicity of a single crystal is the precondition for device physics to hold, which is a material-level rather than a process-level requirement.

### 接下来学什么
- [[quartz-crucible]] —— the "birth room" it comes from
- [[gaas]] —— the RF-route counterpart

### 来源
- GB/T 12962 and the related silicon single-crystal standard system (general)
- The CZ method and the doping system are the common position of the semiconductor materials industry (as of 2026-10)
