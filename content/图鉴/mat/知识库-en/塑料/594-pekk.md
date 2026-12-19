## 594. PEKK Polyetherketoneketone

- id: `pekk`
- 主题: `t2`
- 分类: `c9`

### 是什么
PEKK (polyetherketoneketone) is a member of the polyaryl ether ketone (PAEK) family; its backbone alternates ketone bonds, ether bonds and benzene rings, and the difference from PEEK lies in the monomers: it condenses two diacid chlorides, terephthaloyl chloride and isophthaloyl chloride, with diphenyl ether at a T/I ratio, so the chain carries a higher ketone ratio while performance stays on the same level as PEEK. The strong dipole interaction between ketone groups raises both glass transition and melting point, yet crystallization is clearly slower than PEEK — after melting the chains need longer to pack into the lattice. That is good news in processing: injection molding, extrusion and FDM printing all have a relaxed fill window, with little warpage and low interlayer stress. It is also one of the few high-performance polymers whose Tg and Tm can be "designed" by monomer ratio, and aviation carbon fiber prepreg tape and automated lay-up parts plus dental and orthopedic 3D printing are its two breakthroughs.

### 别名
Polyetherketoneketone, PAEK family PEKK grade

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PEKK schematic: same family as PEEK but slow crystallization kinetics; after melting there is ample time to flow and fill, injection, extrusion and printing are all relaxed, and the monomer ratio tunes Tg and Tm"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PEKK: slow crystallization is a plus</text><rect x="14" y="34" width="180" height="104" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="104" y="52" text-anchor="middle" font-size="12" fill="var(--text-2)">PEEK: fast · narrow window</text><rect x="34" y="66" width="70" height="12" fill="var(--brand)"/><rect x="104" y="66" width="70" height="12" fill="var(--brand)"/><text x="104" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">Melt locks fast · warp</text><rect x="220" y="34" width="166" height="116" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><text x="303" y="52" text-anchor="middle" font-size="12" fill="var(--text-2)">PEKK: slow · fills calmly</text><rect x="240" y="66" width="70" height="12" fill="var(--brand)"/><rect x="318" y="70" width="30" height="8" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/><text x="303" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">Spreads well · low stress</text><text x="104" y="126" text-anchor="middle" font-size="12" fill="var(--text-3)">T/I ratio tunes Tg and Tm</text><text x="220" y="120" font-size="12" fill="var(--text-2)">Quench to set crystallinity</text><text x="220" y="140" font-size="12" fill="var(--text-2)">Aviation prepreg · dental</text><text x="220" y="160" font-size="12" fill="var(--orange)">PEEK: mature data, cheaper</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">More heat resistance · better wetting — slow wins</text></svg>
```

### 一句话
Same family as PEEK but with slow crystallization kinetics: after melting there is ample time to flow and fill, so injection, extrusion and 3D printing are all relaxed with little warpage and low interlayer stress — the T/I ratio also tunes Tg and Tm, and high crystallinity gives more heat resistance.

### 演示注解
Figure note: the two bright bars in the left box that lock up fast are PEEK's narrow window, while the bright bar with loose small blocks in the right box is PEKK spreading calmly — this fast-versus-slow contrast is the whole reason 3D printing favors PEKK.

### 正文分点
#### Slow Crystallization Turns Out to Be an Advantage
PEEK crystallizes fast: once the melt enters the cavity it starts to crystallize and viscosity climbs quickly, so thin walls and long flow paths are easily short-shot; PEKK crystallizes slowly, keeps its low viscosity longer at the same temperature, pressure reaches the end of the flow path, and the injection window is therefore a notch wider. In 3D printing the difference is more visible: every layer goes through a melt and re-crystallize cycle, and PEEK's fast crystallization locks shrinkage stress between layers, so parts curl and interlayer bonding is weak; PEKK's slow crystallization lets layers diffuse and entangle while still soft, so internal stress and warpage are both small. Slow does not mean it never crystallizes — after printing it still needs annealing to raise crystallinity, but that step can be moved afterwards, and the forming moment is more relaxed.

#### Tg and Tm Can Be Designed
The T/I ratio means the proportion of terephthaloyl and isophthaloyl structural units: the T unit makes a regular segment that crystallizes easily and gives high heat resistance, while the I unit kinks the chain and lowers melting point and crystallinity. By adjusting the two ratios, one name "PEKK" can cover a range of glass transition and melting points, and suppliers state a temperature band per grade. There are two consequences: selection cannot look at the name alone — ask for the T/I ratio and the matching Tg and Tm; conversely, one base can be customized to the part — high T for heat resistance, high I for easy processing. PEEK has a single chemical structure and no such adjustable room. Treat the grade as a performance coordinate, not a fixed material name.

#### Market Division with PEEK
The two sit at the same performance level, and the contest is mostly in the supply chain: PEEK was industrialized early, has complete grades, deep mechanical and chemical resistance data and familiar certification paths, and for routine scenes it is the lowest-risk pick with a unit price that is often lower too. PEKK's selling points concentrate in two places — better heat resistance at high crystallinity, and better wetting of carbon fiber: its melt behavior penetrates fiber bundles more easily, which is why aviation automated fiber placement (AFP) prepreg tape and laminated structures favor it. In medicine it is used for craniomaxillofacial implants and dental restorations, relying on the wide printing window and individual formability. The selection order is: first check whether an existing PEEK grade covers the need, then ask whether printing or lay-up is required.

#### Processing and Crystallinity Control
Injection and extrusion run on standard high-temperature machines with melt temperature at the 350 °C class and above, and mold temperature set by the target crystallinity: a high mold temperature (about 200 °C) gives high crystallinity, good heat resistance but large shrinkage; a low mold temperature or quenching gives low crystallinity, good toughness and more stable dimensions, with annealing afterwards as needed. Printed parts follow the same logic — high nozzle temperature and a heated chamber, then anneal. Drying before processing is not optional: PAEK absorbs little moisture, but at high temperature water vapor still brings bubbles and degradation. Two design reminders: crystallinity is a performance knob, not that higher is always better; shrinkage and warpage rise with crystallinity, so precision parts need machining allowance or simply the low-crystallinity route.

### 使用场景
**什么时候用**

- Aviation carbon fiber prepreg tape and automated lay-up structural parts, dental and orthopedic 3D printing, high-heat injection molded parts
- Craniomaxillofacial implants, surgical guides and dental restorations (printable, individualizable)
- Pump and valve seals and wear parts (high temperature and chemical resistance, replacing some metals)

**什么时候不用**

- Routine scenes with a mature PEEK supply chain — lower data and certification cost
- PEEK's traditional strongholds such as ultra-high-wear gears — unless there is a special reason for crystallinity control
- High-volume, price-sensitive general structural parts — PAEK unit price is high, switch to PPS or metal
- Parts needing transparency or high appearance — PAEK is yellowish in natural color and opaque after crystallization

### 容易混淆
- vs **PEEK**：same family, different crystallization kinetics — PEKK has a wide, adjustable processing window and better heat resistance at high crystallinity; PEEK has mature data and supply chain and is cheaper.
- vs **PPS**：two levels apart in temperature and toughness — PPS is a 200°C class electronic material, PEKK is a structural material above 250°C.
- vs **PEI**：PEI is an amorphous polyetherimide, amber transparent, a notch cheaper and easy to process, but long-term heat resistance is around the 170 °C class and its alkali and solvent resistance is weak; PEKK is a semi-crystalline PAEK with heat resistance at the 250 °C class and above and stronger chemical resistance — "cheap and transparent goes to PEI, high temperature and chemical resistance goes to PAEK".

### 选择题
PEKK is favored over PEEK in 3D printing; what is the core reason?
- A. PEKK is cheaper
- B. PEKK's melting point is much lower
- C. PEKK crystallizes slowly, so warpage and interlayer stress during printing are small and the process window is more forgiving
- D. PEKK does not need high-temperature printing

答案: C

解析: A highly crystalline material crystallizes fast during printing, which produces large warpage and weak interlayer bonding; PEKK's slow crystallization gives the melt time to spread and lowers internal stress — "slow" here is a process advantage rather than a defect.

### 接下来学什么
- [[peek]] —— the family baseline and industry contrast
- [[pps]] —— the electronic material two notches lower

### 来源
- ISO 1043-1 (plastic abbreviation code PEKK, of the PAEK family)
- Crystallization kinetics and 3D printing suitability are the common industry convention for high-performance polymers (as of 2026-10)
