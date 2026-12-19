## 1828. Nonlinear Optical (NLO) Crystal

- id: `nlo-crystal`
- 主题: `t7`

### 是什么
Nonlinear optical crystals are crystals that change frequency under intense light——represented by KTP, BBO and LBO, the colorist of the laser, the material that turns a 1064nm laser into green light. The gate is that the crystal structure must be non-centrosymmetric: only then can the strong optical field drive a polarization proportional to the square of the field strength, which in turn radiates light at twice the frequency. They do not emit or amplify; they only convert frequency——a relay pair with the laser gain medium in the industry chain. The common form is a bare crystal (cut to the phase-matching angle, end faces polished and coated), also packaged as devices; the metrics are nonlinear coefficient, damage threshold, transmission band and phase-matching behavior.

### 别名
Frequency-conversion crystal, KTP/BBO/LBO crystal, frequency-doubling crystal

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Nonlinear optical crystal: two 1064nm infrared photons enter a non-centrosymmetric KTP crystal and undergo second-order nonlinear polarization, merging into one 532nm green photon at half the wavelength; phase matching lets energy accumulate, KTP is standard for green, BBO strong in UV, LBO for high power"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">NLO crystal: the colorist of laser</text><rect x="14" y="32" width="372" height="96" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="70" y="52" text-anchor="middle" font-size="12" fill="var(--text-3)">Two 1064nm photons</text><line x1="26" y1="62" x2="114" y2="62" stroke="var(--text-3)" stroke-width="1.5" stroke-dasharray="5 3"/><polygon points="114,59 121,62 114,65" fill="var(--text-3)"/><line x1="26" y1="78" x2="114" y2="78" stroke="var(--text-3)" stroke-width="1.5" stroke-dasharray="5 3"/><polygon points="114,75 121,78 114,81" fill="var(--text-3)"/><rect x="128" y="46" width="78" height="62" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="167" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">KTP</text><text x="167" y="88" text-anchor="middle" font-size="12" fill="var(--text-3)">Centro-asymm</text><line x1="212" y1="76" x2="330" y2="76" stroke="var(--brand)" stroke-width="2.5"/><polygon points="330,72 338,76 330,80" fill="var(--brand)"/><text x="278" y="64" text-anchor="middle" font-size="12" fill="var(--brand)">One 532nm photon·half λ</text><text x="200" y="122" text-anchor="middle" font-size="12" fill="var(--text-3)">Phase matching: birefringence syncs speeds——energy adds up</text><rect x="14" y="140" width="372" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="153" text-anchor="middle" font-size="12" fill="var(--text-2)">Pick by band and power: KTP all-round (green standard)</text><text x="200" y="168" text-anchor="middle" font-size="12" fill="var(--text-3)">BBO strong in UV·LBO high power</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">Uses: YAG green pointer·OPO tunable·entangled photon source</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Not fluorescence——two IR photons merge coherently</text></svg>
```

### 一句话
Under strong light the polarization gains a quadratic term——a non-centrosymmetric crystal merges two 1064nm photons into one 532nm photon, halving the wavelength and changing the color; nonlinear coefficient, damage threshold and phase matching form a selection triangle, with KTP for green, BBO for UV and LBO for high power.

### 演示注解
Figure note: the two gray dashed lines are infrared photons entering the crystal, the merge happens inside the brand-colored crystal, and the thick solid line coming out is the wavelength-halved green light; the long bar below is the division of labor among the three representative crystals.

### 正文分点
#### The frequency magic of nonlinear polarization
Under a strong laser field the polarization of the medium is no longer linear——the quadratic term produces frequency doubling (1064nm→532nm green), sum frequency, difference frequency and parametric oscillation; a non-centrosymmetric crystal structure is the necessary condition for second-order nonlinearity——centrosymmetric crystals cannot do the job. An intuitive picture: the optical field pushes the electron cloud away from equilibrium, and under ordinary intensity the rebound is symmetric; once the field is large enough the asymmetric term of the rebound is amplified, the electron cloud oscillates at twice the frequency, and light at twice the frequency is radiated. Doubling, sum, difference and optical parametric oscillation are different uses of the same quadratic term; changing the input wavelength and phase-matching condition gives all sorts of new wavelengths from UV to mid-IR.

#### The triangle of coefficient, threshold and matching
A large nonlinear coefficient means high conversion efficiency; a high damage threshold means it survives laser power; phase matching (using birefringence to keep fundamental and second harmonic at the same speed) lets energy accumulate; KTP is the all-round compromise (the standard for green lasers), BBO is strong in the UV, LBO resists high power——pick by band and power. The three often constrain each other: crystals with large coefficients often have poorer absorption and damage thresholds, and crystals that take power are not necessarily efficient. Another unavoidable factor is walk-off——birefringence separates ordinary and extraordinary light, the longer the crystal the harder the beams overlap and the lower the efficiency; crystal length is therefore a compromise between power and beam diameter, not the longer the better.

#### From Nd:YAG green to quantum optics
A 1064nm YAG laser doubles to 532nm green (laser pointers and stage lights), OPOs give tunable output (spectroscopy and medicine), entangled photon sources (quantum communication)——frequency conversion runs through every laser application from entertainment to quantum. Green light works well in medicine (ophthalmology, dermatology), laser ranging and lidar because water and tissue absorb it moderately and it is visible and easy to aim. An OPO splits one pump photon into signal plus idler and tunes the output wavelength continuously by crystal angle or temperature, covering a spectral band with one fixed laser. Spontaneous parametric down-conversion in quantum optics is the same quadratic term——only working in the extremely low-efficiency regime where one pump occasionally yields a photon pair.

#### Growth and fabrication
Such crystals are mostly grown by high-temperature solution (flux) or hydrothermal methods, and the as-grown boule is cut along the phase-matching direction, ground, polished, coated and mounted on a stage. Fabrication precision directly sets device performance: a small tilt of the cut deviates phase matching and drops efficiency a notch; end-face flatness and coating quality affect damage threshold and insertion loss. Crystals also fear moisture, knocks and sudden temperature change, so packaging and storage have their rules. On selection, check stable supply and fabrication capability as well——the same grade from different growers can differ a notch in transmission and damage threshold.

### 使用场景
**什么时候用**

- Green/UV lasers (frequency doubling), tunable lasers (OPO)
- Entangled light sources for quantum, harmonic output for precision laser processing
- 532nm/355nm harmonic sources for lidar and ranging
- Deep-UV harmonics for UV lithography, wafer inspection and fluorescence excitation (BBO class)

**什么时候不用**

- Direct-output lasers with no wavelength change——skip the crystal stage
- High-power industrial cutting——use fiber lasers at 1070nm directly
- Low-power continuous light——conversion efficiency is too low, and a laser of the right wavelength is cheaper
- Wide continuous tuning at high repetition rate——the complexity and cost of an OPO system must be counted separately

### 容易混淆
- vs **nd-yag**：gain versus conversion——Nd:YAG emits (the gain medium gives 1064nm), an NLO crystal recolors (frequency conversion); in a green laser pointer the two relay one after the other and neither works alone.
- vs **linbo3**：the crossover identity of lithium niobate——LN is both an electro-optic modulation crystal and a frequency doubler (periodically poled PPLN), more general; KTP/BBO/LBO represent dedicated conversion——select by wavelength and power.
- vs **KDP/DKDP (phosphate crystals)**：they also do doubling and electro-optic switching, and the KDP family can grow to large size and take large energy pulses, often used for large-aperture doubling in high-energy laser facilities; the price is a lower nonlinear coefficient than KTP/BBO and a fear of moisture. Efficiency means KTP/BBO, aperture and energy mean the KDP family is the common division of labor.

### 选择题
A 1064nm infrared laser becomes 532nm green through a KTP crystal. What is the physical mechanism?
- A. The crystal absorbs IR and emits green (fluorescence)
- B. Temperature dispersion
- C. A green filter
- D. Second-order nonlinear polarization produces frequency doubling——the quadratic term of the strong optical field radiates light at twice the frequency (half the wavelength); the non-centrosymmetric structure plus phase matching keeps transferring energy into the new frequency

答案: D

解析: Doubling is not the red-in green-out fluorescence process but a coherent one in which two 1064nm photons merge into one 532nm photon——energy is conserved (frequencies add); non-centrosymmetry and phase matching are the two necessary conditions at the crystal level, the textbook core of nonlinear optics.

### 接下来学什么
- [[nd-yag]] —— the upstream gain-medium relay
- [[linbo3]] —— the versatile one for electro-optics and conversion

### 来源
- The nonlinear optical crystal system (KTP/BBO/LBO) is common industry practice (as of 2026-10)
