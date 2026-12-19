## 1210. NiZn Ferrite

- id: `nizn-ferrite`
- 主题: `t4`
- 分类: `c18`

### 是什么

NiZn ferrite is a soft-magnetic ceramic of nickel-zinc oxides — resistivity ten thousand times higher, made for the MHz band, the "high-frequency soft-magnetic expert" of anti-interference rings and wireless-charging coils. "Soft magnetic" here means easy to magnetize and demagnetize: once the external field is removed the magnetism mostly disappears — not the same class as the permanent ferrite in loudspeakers and motors. The material itself is NiO, ZnO and Fe₂O₃ ball-milled by recipe, granulated, press-formed, and sintered at high temperature into a spinel-structure ceramic body — black, hard and brittle, grindable but not machinable. Its forte is resistivity: MnZn sits at the 10² Ω·cm level, NiZn reaches 10⁶ Ω·cm, and the high-frequency eddy current is stopped by that resistance so the core does not run hot. Shapes are mainly rings, beads and doctor-bladed thin sheets — a ring on a cable does EMI suppression, a sheet behind a wireless-charging coil guides flux.

### 别名

NiZn ferrite, NiZn ferrite core, anti-interference ring

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="NiZn ferrite diagram: soft-magnetic nickel-zinc oxide sintered — resistivity 10^6 ohm-cm class (ten thousand times MnZn) so eddy loss is very low; suits 1MHz-1GHz high frequency; permeability low (10-1500) but frequency cap high; anti-interference rings on data cables, wireless charging, antenna rods; divided from MnZn at the two frequency bands"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">NiZn ferrite: high-freq low-loss expert</text><rect x="18" y="40" width="164" height="64" rx="6" fill="var(--brand)" stroke="var(--brand)"/><text x="100" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Resistivity 10⁶ Ω·cm</text><text x="100" y="78" text-anchor="middle" font-size="12" fill="var(--on-brand)">Eddy loss very low</text><text x="100" y="94" text-anchor="middle" font-size="12" fill="var(--on-brand)">Freq cap 1 GHz class</text><rect x="218" y="40" width="164" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="300" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Low permeability</text><text x="300" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">μᵢ 10–1500 (MnZn high)</text><text x="300" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">But no heat at high freq</text><line x1="182" y1="72" x2="216" y2="72" stroke="var(--border)" stroke-width="1.5"/><text x="200" y="130" text-anchor="middle" font-size="12" fill="var(--text-3)">High freq, resistivity decides — eddy grows with f²</text><rect x="14" y="148" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="165" text-anchor="middle" font-size="12" fill="var(--text-2)">EMI ring (on data line) · wireless coil · antenna rod</text><text x="200" y="194" text-anchor="middle" font-size="12" fill="var(--brand)">The black ring on the charging cable is NiZn</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">GB/T 11436 soft ferrite chemical analysis (general)</text></svg>
```

### 一句话

Resistivity ten thousand times higher leaves the eddy current "nowhere to flow": the low-loss expert of the 1 MHz–1 GHz band — the black ring on a data cable is it.

### 演示注解

Figure note: the high-light box gives resistivity and the frequency edge, the right box the permeability trade-off; the middle line spells out the f²-growing eddy current, and the bottom line lets the reader match it to the part in hand.

### 正文分点

#### "Resistivity decides life or death" as the high-frequency rule
MnZn's resistivity is at the 10² Ω·cm level — above 1 MHz eddy-current heating turns severe; NiZn at the 10⁶ Ω·cm level — the high-frequency eddy is "stopped by high resistance"; "frequency cap = a function of the material's resistivity" — that is the physical root of why soft-magnetic materials are split by frequency band. Eddy loss rises with the square of frequency: double the frequency, quadruple the loss, so "is the resistivity enough" is not an optimization item but a usability question. Ferrite conducts by electrons hopping between Fe²⁺ and Fe³⁺ in the lattice: in the MnZn recipe there is more Fe²⁺ and the hopping is easy, so resistivity is low; in NiZn, nickel keeps iron at trivalency, the hopping paths are few, and resistivity is naturally several orders of magnitude higher. The price is that permeability cannot be made high — the two pull against each other by nature.

#### Permeability is the "low-frequency traded for high-frequency" deal
NiZn's initial permeability is 10–1500 (MnZn can reach 20000+) — at the same turn count the inductance is lower; but "no heating at high frequency" is a scarcer quality than inductance; "low frequency wants μ, high frequency wants ρ" is the first formula of core selection. Low permeability means more turns for the same inductance and a slightly bigger core; but in the MHz band, an MnZn core burns before it can deliver. Saturation flux is the other short board: NiZn sits a notch below MnZn and saturates more easily at large current, so it guards small signals and high frequency, not the main force of power transfer. Curie temperature spreads by grade, and high-nickel recipes can go higher than MnZn — again paid for with lower permeability.

#### The "foolproof" anti-interference ring
A NiZn ring snapped on a data cable — high impedance to high-frequency noise (absorbed and burnt as heat), low impedance to the signal (passes through); "no circuit change, just snap it on" — the EMC engineer's last trick. The mechanism is no mystery: the ring treats the common-mode current on the cable as a primary winding, the high-frequency component dissipates in the core, the energy turns into heat, and noise cannot get back. Selection looks at the impedance-frequency curve: rings of the same size differ in impedance by several times at 25 MHz and at 100 MHz, and those two points in the spec sheet matter more than "permeability". Position matters too — the closer to the noise source or the interface the better the suppression; in the low-frequency band it cannot help, and there shielding and filter capacitors must do the job.

#### From powder to core
The process chain is not complex, but every step touches the magnetic performance: oxide raw material is batched and ball-milled to the micron level, pre-fired so the solid-state reaction forms spinel, ball-milled again, granulated with binder, dry-pressed into rings or beads, and finally sintered into ceramic. Sintering temperature and atmosphere decide grain size and defect density — high-frequency grades chase fine grains and low porosity, and coarse grains push eddy loss up; high-permeability grades go the other way, wanting well-grown grains and clean boundaries. Wireless-charging sheets take another route: slurry is doctor-bladed into a green tape tens of microns thick, laminated and co-fired into a thin brittle square. The fired core is hard and brittle, only grindable, and assembly must leave a cushion — no hard pressing.

### 使用场景

**什么时候用**

- Anti-interference rings (USB/LAN cable-end rings)
- Wireless charging (Qi) coil sheets, antenna rods
- Transformers and inductive cores of MHz switching supplies and RF circuits (the higher the frequency, the more they lean here)
- Flux-concentrating sheets of NFC/RFID antennas and wireless charging (doctor-bladed laminated sheets)

**什么时候不用**

- Power-frequency transformers (50 Hz) — silicon-steel sheets
- Switching-supply transformers (20–500 kHz) — MnZn ferrite
- High-current power inductors — saturation flux is below MnZn; count the flux margin first
- Strong vibration and impact environments — the ceramic body is brittle, assembly needs a cushion

### 容易混淆

- vs **mnzn**：the two soft-magnetic frequency bands — MnZn "low frequency, high permeability" (<1 MHz), NiZn "high frequency, high resistivity" (1 MHz+); the dividing line is where "the eddy current starts to burn". At the same size NiZn has lower permeability and several orders higher resistivity, and the two hand over near 1 MHz.
- vs **fesial-core**：powder core vs ceramic — the powder core "distributes the air gap for large current", NiZn "high resistivity for small signals"; "inductance energy storage" and "EMI suppression" are different posts. A powder core relies on the insulation layer between metal particles to hold high frequency, has high saturation flux and takes a large DC bias; NiZn cannot take large DC, but its impedance is high and its loss low.
- vs **zno-varistor**：both are "protective ceramics" in a circuit — the ZnO varistor dumps a surge by its nonlinear V-I curve (overvoltage protection), the NiZn ring absorbs noise into heat by high-frequency impedance (EMI suppression); "clamping voltage" and "absorbing noise" often coexist on one board and cannot replace each other.

### 选择题

What is the "magnetic ring" at both ends of a USB data cable for, and why not use MnZn ferrite?
- A. Decoration
- B. Boosts the signal
- C. Adds weight against drops
- D. Suppresses MHz common-mode noise (EMI) — NiZn has high impedance and low eddy loss in this band; MnZn heats up badly and cannot work effectively at MHz

答案: D

解析: Common-mode noise sits at MHz and above — NiZn matches "high impedance + low loss" in this band perfectly; "NiZn for EMI rings, MnZn for power cores" is the first lesson of EMC engineering.

### 接下来学什么

- [[mnzn]] —— low-frequency reference
- [[fesial-core]] —— powder-core reference
- [[emi-shielding]] —— EMI family

### 来源

- GB/T 11436-2012 《软磁铁氧体材料成品、半成品化学分析方法》 (general)
