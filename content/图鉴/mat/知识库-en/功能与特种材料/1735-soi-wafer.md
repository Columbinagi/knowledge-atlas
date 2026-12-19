## 1735. SOI (Silicon-on-Insulator) Wafer

- id: `soi-wafer`
- 主题: `t7`

### 是什么
An SOI wafer is a three-layer structure of silicon on silicon dioxide on silicon: the top layer is a monocrystalline silicon film from the micrometer to the hundred-nanometer class (the device layer), the middle is a buried silicon dioxide layer (BOX, which also serves as the lower cladding in an optical waveguide), and below is a thick silicon substrate. Electrically the buried oxide isolates the device from the substrate — lowering junction capacitance and suppressing leakage and substrate noise; optically it confines light in the top-silicon waveguide — the refractive-index difference between silicon and silica is large enough for light to run stably. It follows standard CMOS process, so silicon photonic chips can be volume-produced in existing fabs. In other words it is not a new element but monocrystalline silicon shaped for "light and high-speed circuits"; it is exactly the base material of AI data-centre silicon photonic engines and CPO co-packaging.

### 别名
SOI, silicon on insulator, silicon photonic wafer, silicon-on-insulator

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="SOI wafer three-layer schematic: the top thin silicon is etched into a strip optical waveguide, the buried oxide acts as optical cladding confining light in the silicon core, and the substrate carries the mechanical support"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">SOI: a BOX turns thin Si into a light path</text><rect x="30" y="40" width="150" height="30" rx="3" fill="var(--brand)"/><text x="105" y="59" text-anchor="middle" font-size="12" fill="var(--on-brand)">Strip waveguide</text><rect x="200" y="40" width="170" height="66" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/><text x="285" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Top Si ~220 nm</text><text x="285" y="76" text-anchor="middle" font-size="12" fill="var(--text-3)">Thickness sets uniformity</text><text x="285" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">1550 nm, single mode</text><rect x="30" y="78" width="150" height="28" rx="3" fill="var(--surface)" stroke="var(--border)"/><text x="105" y="96" text-anchor="middle" font-size="12" fill="var(--text-2)">BOX 1–3 μm</text><rect x="30" y="114" width="340" height="30" rx="3" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="133" text-anchor="middle" font-size="12" fill="var(--text-2)">Si substrate (mechanical)</text><rect x="14" y="160" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="174" text-anchor="middle" font-size="12" fill="var(--on-brand)">Total reflection in Si — CMOS fabs can build optics</text><text x="200" y="205" text-anchor="middle" font-size="12" fill="var(--text-3)">Si can't emit: lasers off-chip; modulation by carriers</text></svg>
```

### 一句话
A buried oxide layer holds a few hundred nanometers of thin silicon up as an optical waveguide — a semiconductor fab's standard process can build optical devices, and it is the base of the silicon photonic engine in the CPO era.

### 演示注解
Figure note: the lower left is the waveguide cross-section — the bright silicon core is wrapped by the buried oxide layer and light is locked inside the silicon by total reflection; the upper right marks top-silicon thickness and the single-mode condition, and this set of dimensions is the design origin of silicon photonics.

### 组成结构

```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Top Si</b><small>~220 nm, waveguide core</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>BOX</b><small>1–3 μm, optical cladding</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Si substrate</b><small>Mechanical support</small></div>
</div>
```

1. Top silicon：a monocrystalline silicon film about 220 nm thick, lithographed into a 450 nm wide strip waveguide — thickness and width uniformity directly set whole-wafer waveguide consistency
2. BOX buried oxide：1–3 μm of silicon dioxide, far lower in refractive index than silicon, confining light by total reflection inside the silicon core while electrically isolating the device layer
3. Silicon substrate：carries mechanical strength and wafer-level process compatibility — the whole wafer can run on a standard CMOS line

### 正文分点
#### How the sandwich is made
The mainstream route is Smart Cut: hydrogen is implanted into the surface of a donor wafer, the donor is bonded to a handle wafer that already carries an oxide layer, and a heat treatment follows — the hydrogen in the implant layer gathers into bubbles that tear the thin silicon layer off the donor and transfer it precisely onto the handle; top-silicon thickness is set by the implant energy, and uniformity can be held at the nanometer scale. The other route, SIMOX, uses a high-dose oxygen implant plus high-temperature annealing to grow the buried oxide directly inside the silicon: simpler process but harder defect control. Top-silicon thickness uniformity and the leakage behaviour of the BOX are the core acceptance indices; the thickness tolerance of this thin silicon is counted in nanometers.

#### Single mode is designed in
Waveguide dimensions are not casual: silicon has a refractive index of about 3.5 at the 1550 nm communication band and silica about 1.44, a difference large enough to confine light in a silicon core a few hundred nanometers thick. Etching a strip waveguide about 450 nm wide into 220 nm top silicon puts the single-mode condition roughly around this set of dimensions — change the size and both mode count and dispersion change with it. Sidewall etch roughness causes scattering loss, and a volume line must hold loss to the order of less than 1 dB per centimeter before hundreds of devices can be chained into a link. So half of silicon photonics yield lives in the wafer and half in etch control.

#### Two innate silicon weaknesses, one fix each
The first is "it does not emit light": silicon is an indirect bandgap, and momentum does not match when electrons and holes recombine, so it radiates almost no photons — a laser must therefore sit beside it, using an InP, GaAs or GaN laser as the source and coupling the light into the silicon waveguide. The second is "it cannot modulate light by field": a silicon crystal is centrosymmetric and has no linear electro-optic (Pockels) effect, so a modulator can only use plasma dispersion — inject carriers into the waveguide to change the refractive index, with rate limited by carrier lifetime. These two weaknesses set the architecture of a silicon photonic engine: the main chip is silicon, but there are always non-silicon members.

#### 2026: the base of the CPO volume year
CPO switches that co-package a silicon photonic engine with a switch chip entered full volume production in 2026 (200G per lane, the industry's "first year of CPO"), with shipments climbing from tens of thousands toward hundreds of thousands — and the SOI wafer's usage followed from "lab quantities" into "fab capacity terms" (as of 2026-11). CPO means moving the optical engine from a pluggable module to beside the switch chip, shortening the electrical path and cutting power; the SOI wafer also moved from R and D wafers to volume wafers, with capacity and yield accounted on semiconductor terms, which made packaging yield, heat removal and test the new gates.

### 使用场景
**什么时候用**

- CPO co-packaging and data-centre silicon photonic engines — the standard material for the waveguide base
- Coherent lidar (FMCW) and quantum photonic chips — they need wafer-level optical integration
- Modulator and wavelength-division device arrays in high-speed optical modules
- High-reliability and radiation-tolerant electronics (aerospace) — buried-oxide isolation tolerates single-event and transient radiation well

**什么时候不用**

- Making the light source itself — silicon does not emit, so the laser medium is InP/GaN
- Power and RF devices — that is the wide-bandgap home ground of SiC/GaAs, and SOI's thin silicon cannot hold high voltage
- Cost-sensitive consumer electronics — an SOI wafer costs more than bulk silicon

### 容易混淆
- vs **mono-si**：monocrystalline silicon is the bulk material of "one solid block of silicon", while SOI is the sandwich of a thin silicon layer plus insulating isolation — solar cells and most chips use bulk silicon, while optical waveguides and high-speed devices want SOI's light confinement and isolation.
- vs **sic-substrate**：a SiC substrate is the wide-bandgap power and RF base, holding high voltage and high temperature; SOI is the silicon base compatible with photonics and CMOS — one rules power, the other rules light and information.
- vs **gaas**：GaAs is the mainstay of light emission and detection (direct bandgap), while a silicon photonic chip does not emit by itself — the laser is usually hetero-integrated from GaAs/InP and then coupled into the SOI waveguide.
- vs **Silicon nitride (SiN) waveguide**：silicon nitride has a lower refractive index than silicon, lower loss and higher power tolerance, which suits passive devices and high-power cases; but it cannot do carrier modulation or detection and must be hybrid-integrated with silicon or III-V — "SOI integrates, SiN excels at low loss".

### 选择题
Why does a silicon photonic chip build its waveguide on an SOI wafer rather than a plain monocrystalline silicon wafer?
- A. SOI is cheaper
- B. SOI withstands higher temperature
- C. SOI can emit light directly
- D. Because the buried oxide has a far lower refractive index than silicon and can lock light by total reflection in the thin silicon waveguide — on a plain silicon wafer light leaks into the substrate

答案: D

解析: The condition for an optical waveguide to hold is "the core refractive index clearly above the cladding" — SOI's BOX is exactly that cladding, locking 1550 nm light into 220 nm thin silicon for single-mode transport; bulk silicon has no such optical boundary and light scatters straight into the substrate. SOI is no cheaper than bulk silicon and cannot emit light either (silicon's innate weakness).

### 接下来学什么
- [[mono-si]] —— the contrast: bulk silicon's home ground of power generation and computing
- [[gaas]] —— the contrast: why light emission does not fall to silicon
- [[sic-substrate]] —— the contrast: another substrate base on the power side

### 来源
- Common industry position (as of 2026-11: CPO silicon photonic switches in full volume production)
