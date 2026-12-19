## 1872. Underfill Adhesive

- id: `underfill`
- 主题: `t7`

### 是什么

Underfill adhesive is the epoxy injected into the gap between chip and substrate in flip-chip packaging, called in the trade the hidden bumper of the chip: the chip sits on the substrate on solder bumps, the gaps between bumps are tens of micrometres high, the adhesive is drawn in by capillary action and, once cured, ties chip, bumps and substrate into one body. Its core task is not adhesion but spreading the shear stress the bumps carry over the whole adhesive layer — silicon has a CTE of about 3 ppm and an organic substrate about 15 ppm, so over a thermal cycle the two stretch apart by more than ten ppm, and the underfill is what kneads that difference away. As a material it belongs to the electronic-grade epoxy system: low viscosity, silica micro-powder filler, low thermal expansion, a fairly high glass transition temperature, commonly supplied as a single-component frozen syringe.

### 别名

Underfill, flip-chip underfill, capillary underfill

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Underfill adhesive: epoxy drawn into the chip gap to spread thermal stress"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Underfill: the chip's hidden bumper</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Low-viscosity epoxy · cured to lock and spread stress</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Drop life up 5–10×</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard for flip-chip packaging</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话

Cured in place, it locks chip and substrate together and spreads the thermal stress, lifting drop life by 5–10×.

### 演示注解

Figure note: low-viscosity epoxy is injected and cures to lock the chip down, spreading the stress instead of leaving it all to the bumps.

### 正文分点

#### The Hidden Bumper That Spreads Thermal Stress
The solder bumps of a flip chip are both the electrical connection and the mechanical support, and chip and substrate differ in CTE by more than ten ppm, so every thermal cycle shears the bumps again; solder-joint fatigue cracks start at the edge and finally the whole part fails. Cured underfill fills the gaps between bumps and constrains the relative displacement of chip and substrate, the shear strain is shared by the adhesive layer and the stress the bumps see drops sharply, so both drop life and thermal-cycle life lengthen noticeably. To do any of this the adhesive must meet three things at once: bond firmly to chip and substrate, have a modulus high enough to constrain displacement, and have a CTE as close as possible to the bumps and substrate. The silica filler is there to press the epoxy's thermal expansion from several tens of ppm down to the twenty ppm order (a typical order), at the cost of higher viscosity and poorer flow.

#### Capillary Flow and the Build Process
Underfill is applied by capillary action: one or two lines of adhesive are dispensed at the chip edge and surface tension draws it along the gap until the whole underside is filled, with a fillet left around the edge. To keep it flowing the substrate is usually preheated to several tens of degrees Celsius before dispensing so the viscosity drops; the narrower the gap and the longer the fill distance, the slower the flow and the likelier it is to entrap air. If moisture or flux residue is mixed in, gas comes out during cure and forms voids, and a void concentrates stress and becomes the starting point of failure. Cure usually runs a stepped profile — low temperature to level out first, higher temperature to crosslink; after cure an ultrasonic scan is commonly used to check delamination and voids. The narrow process window makes this the most failure-prone step of underfilling.

#### The Halogen-Free Environmental Trend
The environmental line for electronic packaging has tightened year after year: after lead-free reflow, halogen-free has become a common requirement for underfill. Halogens (chlorine, bromine) release ions under humid heat and bias, inducing corrosion and electromigration, so the industry sets an upper limit on the halogen content of the compound and requires a test report with the goods. Halogen-free does not mean harmless: the formulation must still control ionic content and outgassing, or long-term reliability fails anyway. Another trend is low stress together with high heat resistance: lead-free reflow peaks higher, so the adhesive must survive reflow without popcorn cracking, and its glass transition temperature must sit above the service range so the modulus does not collapse and the constraint fail at high temperature. When selecting, read the environmental clause together with the reliability data.

#### From Capillary to Pre-Applied Forms
Underfill is not only capillary dispensing. Capillary underfill (CUF) is the most general, filling by flow, suiting narrow gaps and small batches; no-flow underfill (NUF) dispenses first and places the chip afterwards, so adhesive and solder go through reflow together and the dispensing step is saved, at the cost of higher demands on wetting and outgassing; molded underfill (MUF) merges underfill with encapsulation, wrapping the whole device in molding compound in one shot, with high throughput for large volumes; pre-applied underfill film is laminated at wafer level and travels with the chip through dicing and assembly, suiting panel-level and high-density packaging. Which one depends on bump pitch, throughput, rework requirements and equipment — narrow gaps favour capillary, big volumes favour molded.

### 使用场景

**什么时候用**

- Flip-chip (FC) underfill
- BGA/CSP bottom fill
- Mobile AP/CPU chip packaging
- Automotive electronics and power modules — long solder-joint life required over a wide temperature range
- Wafer-level and panel-level packaging — narrow bump gaps and high density, filled by capillary or pre-applied film

**什么时候不用**

- Application demands are high (vacuum plus capillary flow)
- Rework is difficult (cannot be taken apart after cure)
- Large gaps or very high throughput — capillary fill is too slow, so molded underfill or pre-applied film is used instead

### 容易混淆

- vs **EMC**：EMC "wraps the whole chip in molding compound", underfill "fills only the gap between chip and substrate" — two protective layers of a package.
- vs **EP**：EP epoxy resin is "general adhesive and coating", underfill is "low viscosity + low thermal expansion + high reliability" — the electronic-grade tailoring of epoxy.
- vs **Potting compound**：potting soaks the whole device in compound, mainly against moisture and vibration and for insulation; underfill fills only the narrow gap between chip and substrate, mainly against thermal stress — "wrap it up" versus "fill it in".

### 选择题

Why can underfill adhesive lift the chip's drop life by 5–10×?
- A. The adhesive absorbs impact energy like an airbag
- B. The CTE difference between chip and substrate generates shear stress, and the underfill locks the chip down and spreads that stress — the bumps no longer carry shear alone
- C. The adhesive glues the bumps solid so that they do not move in a drop
- D. The adhesive layer lowers the centre of gravity of the board, so the impact is smaller

答案: B

解析: the CTE difference between chip and substrate (Si 3 ppm vs organic substrate 15 ppm) generates shear stress over thermal cycles and the bumps fatigue and crack; underfill locks the chip down and spreads the stress — the bumps no longer carry shear alone.

### 接下来学什么

- [[emc]] —— molding compound comparison
- [[ep]] —— the epoxy system extended

### 来源

- Industry consensus (as of 2026-10)
