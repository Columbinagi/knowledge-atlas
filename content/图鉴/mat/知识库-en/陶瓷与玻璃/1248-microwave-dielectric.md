## 1248. Microwave Dielectric Ceramic

- id: `microwave-dielectric`
- 主题: `t4`
- 分类: `c18`

### 是什么
Microwave dielectric ceramics are functional ceramics that work in the microwave band and select or filter frequencies by dielectric resonance. They differ from structural ceramics not in strength but in electrical properties: relative permittivity εr decides how small a component can be, quality factor Q×f decides how much signal is lost passing through it, and the temperature coefficient of resonant frequency decides whether the frequency drifts as temperature changes. A good material delivers high Q, a suitable εr and a near-zero drift at the same time, and the three constrain each other. It carries no structural load; it only makes the electromagnetic wave resonate as designed, so purity, density and dimensional precision matter more than strength. Common systems are the composite perovskite type and the titanate type — the former with high Q, the latter with mature process, traded by frequency band and cost. Component forms are dielectric resonators, filters, antennas and oscillators, and 5G base stations are its largest stage.

### 别名
Microwave ceramic, dielectric resonator material, dielectric ceramic

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Microwave dielectric ceramic: dielectric resonator material"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Microwave dielectric ceramic: 5G resonator</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">High Q, low loss selection</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Dielectric filters and resonators</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Signal resonates in ceramic — the 5G filter core</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Microwave dielectric ceramic: resonator material</text></svg>
```

### 一句话
Signal resonates inside the ceramic — the core material of 5G filters for high Q and low loss.

### 演示注解
Figure note: high Q and low loss for frequency selection.

### 正文分点
#### Q is the lifeline
Q is the ratio of stored energy to loss; in the microwave band materials are compared by the Q×f product: Q itself changes with frequency, and only when multiplied by frequency does it approximate a constant, so the ruler is read in how many GHz. A composite perovskite such as Ba(Zn,Ta)O3 reaches the 100,000 GHz class, which means the signal's energy almost does not run into heat while oscillating back and forth in the ceramic. The reciprocal of Q is the loss angle tangent, the fraction of energy lost per oscillation cycle, and smaller is better. Loss comes from lattice vibration and also from defects, impurities, grain boundaries and pores — however good the recipe, poor density or impurities in the grains drag Q down. For a filter, Q converts directly into insertion loss: higher Q means steeper pass-band skirts, lower insertion loss, and a better noise figure for the base-station receive chain.

#### εr and the inverse of size
εr is relative permittivity — how many times the material compresses the electric field. The size of a dielectric resonator is roughly proportional to 1/√εr: higher εr means a smaller component at the same frequency, which matters for base-station equipment with many channels and tight space. But higher εr is not simply better — high-εr materials tend to have lower Q and harder temperature stability, the field is more concentrated, and they are more sensitive to dimensional tolerances and assembly. So industry grades εr in bands from 6 to 90: the low band trades high εr for miniaturisation, the high band keeps εr low for low loss. In a dielectric filter several resonators are coupled and cascaded, and εr together with size sets coupling strength and the debugging window, so selection fixes the band and the volume budget first, then looks for the balance between Q and εr.

#### A recipe with near-zero temperature drift
The temperature coefficient of resonant frequency describes which way and how far the resonant frequency moves with temperature. A base station sits in an outdoor cabinet, sun-baked in summer and cold in winter, with power-amplifier heat inside, so the annual temperature span is wide; when drift is obvious the filter centre frequency moves off the pass band — insertion loss grows, and in the worse case the whole unit fails to lock. The way to zero it is positive and negative cancellation: materials with positive and negative coefficients are compounded in proportion so that the sum lands near zero. Manufacturers usually measure frequency shift over a temperature range rather than reading a single point. This is one of the core difficulties of microwave ceramic design — flattening the drift drags on εr and on Q, and the three parameters must be watched together. For a component maker, the drift spec is the gate to base stations.

#### Powder and sintering
Q of a microwave ceramic is extremely sensitive to process: the same recipe on different lines can differ by a notch. It starts with the powder: purity, particle size distribution and milling uniformity set the impurity and pore level after sintering; solid-phase synthesis is common, and wet-chemical routes are used when higher quality is required, with better uniformity and higher cost. Forming is chosen by component shape — dry pressing, tape casting or injection moulding; sintering temperature and holding time set density and grain size — pores are loss sources, and oversize grains bring local composition fluctuation. Process atmosphere and heating and cooling rate also affect oxygen vacancies and valence, and so loss. A sintered resonator still goes through metallising, assembly and tuning, with dimensional deviation compensated by grinding or tuning screws. Any step out of control on this chain eats the Q saved in the recipe.

### 使用场景
**什么时候用**

- Base-station dielectric filters and resonators
- Satellite communications and radar microwave parts
- Dielectric antennas and oscillators
- Communication front-end modules sensitive to insertion loss and dense in channels
- Millimetre-wave components that must be small without sacrificing frequency selection

**什么时候不用**

- Low-frequency circuits — ordinary capacitors are more economical
- Substrate cases needing large size and many components integrated — go to LTCC or PCB
- Disposable consumer modules extremely sensitive to cost — high-Q powder and sintering cost cannot be pressed down
- Cases needing flexibility or large-area curved mounting — ceramic is a hard material

### 容易混淆
- vs **mlcc**：MLCC is a multilayer capacitor (energy storage and filtering), microwave dielectric ceramic makes resonators (resonant frequency selection) — capacitor versus resonator.
- vs **alumina-substrate**：an alumina substrate is a circuit carrier (insulating support), microwave ceramic is a resonating functional part — carrier versus resonator.
- vs **ltcc**：LTCC is a low-temperature co-fired package substrate (passive components buried in ceramic), microwave dielectric ceramic is a high-Q resonating part — integrated carrier versus frequency-selection core; their sintering temperatures and conductor systems are entirely different and not interchangeable.

### 选择题
Why is high Q the life of microwave ceramics?
- A. Microwave ceramic is an insulating pad
- B. Microwave ceramic is better the more loss it has
- C. Microwave ceramic makes resonators — high Q keeps the resonant signal loss extremely low
- D. Microwave ceramic cannot select frequency

答案: C

解析: Q is the reciprocal of loss — the signal oscillates hundreds of millions of times a second inside the dielectric, and low Q means energy burns into heat (signal degradation); high-Q ceramic keeps filter insertion loss below 1 dB.

### 接下来学什么
- [[mlcc]] — MLCC comparison
- [[alumina-substrate]] — alumina substrate comparison

### 来源
- Industry-standard practice (as of 2026-11)