## 1156. ZnO Varistor Ceramic

- id: `zno-varistor`
- 主题: `t4`
- 分类: `c18`

### 是什么
ZnO varistor ceramic is a nonlinear resistor ceramic based on zinc oxide — above a threshold voltage its resistance drops by several orders of magnitude, the 'overvoltage floodgate' of power and electronic circuits.

Its nonlinearity comes from the microstructure: the zinc oxide grains themselves conduct, and the barrier formed by additives segregating at the grain boundaries separates neighbouring grains, so the whole ceramic is a series-parallel network of countless 'grain boundary diodes'. At normal voltage the barrier holds the current back and the leakage current is small; when an overvoltage arrives the barrier is broken down, current floods through the grain boundaries, the energy is discharged, and the voltage is clamped near the threshold.

Device forms are disc, square plate and valve element strings, chosen by voltage class and current capacity — power arresters use large valve plates, electronic circuits use small chip components.

### 别名
Zinc oxide varistor, MOV (metal oxide varistor)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="ZnO varistor ceramic diagram: conducting grains separated by grain boundary barriers, at low voltage the barrier blocks and the part is high resistance, above the threshold the barrier breaks down by tunnelling and the resistance drops by orders of magnitude, a nanosecond purely physical response"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">ZnO varistor: the boundary barrier switches</text><rect x="30" y="52" width="60" height="34" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="102" y="52" width="60" height="34" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="90" y1="52" x2="102" y2="86" stroke="var(--orange)" stroke-width="2"/><text x="150" y="98" text-anchor="middle" font-size="12" fill="var(--text-3)">Boundary is barrier</text><line x1="60" y1="118" x2="96" y2="118" stroke="var(--border)" stroke-width="1.5"/><text x="78" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">Low V</text><text x="78" y="136" text-anchor="middle" font-size="12" fill="var(--text-2)">High R</text><line x1="140" y1="118" x2="176" y2="118" stroke="var(--brand)" stroke-width="2"/><text x="158" y="112" text-anchor="middle" font-size="12" fill="var(--brand)">Over threshold</text><text x="158" y="136" text-anchor="middle" font-size="12" fill="var(--brand)">Low R, orders drop</text><rect x="210" y="52" width="166" height="96" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="293" y="74" text-anchor="middle" font-size="12" fill="var(--text-2)">Countless grain diodes</text><text x="293" y="94" text-anchor="middle" font-size="12" fill="var(--text-3)">Breakdown is electronic</text><text x="293" y="112" text-anchor="middle" font-size="12" fill="var(--brand)">Nanosecond response</text><text x="293" y="132" text-anchor="middle" font-size="12" fill="var(--orange)">Ageing: fuse or trip</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-2)">Every surge costs life — rating says how many hits</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Overvoltage floodgate — must still fail safe</text></svg>
```

### 一句话
Between conducting grains sits a grain boundary barrier formed by doping: it blocks at low voltage and shows high resistance, and above the threshold it breaks down by tunnelling and drops by orders of magnitude — a nanosecond physical switch of 'countless grain boundary diodes in parallel', the first response of power supply lightning protection.

### 演示注解
Figure note: the two squares at upper left are grains and the orange line between them is the grain boundary barrier; below, the two resistance states at low voltage and above threshold are compared side by side, and the right box adds the response speed and the failure defence line.

### 正文分点
#### The grain boundary barrier is the source of nonlinearity
The zinc oxide grains themselves conduct, and the doped grain boundary layer carries a barrier — at low voltage the barrier blocks the current (high resistance), and above the breakdown region the barrier breaks down by tunnelling (low resistance); 'microscopically countless grain boundary diodes' in a parallel network.

The bismuth, antimony, manganese, cobalt and other oxides in the additives enrich at the grain boundaries and form acceptor states and the barrier; the formula and the sintering schedule decide the barrier height, and therefore the varistor voltage. The nonlinear coefficient is its core index: a slight change in voltage can change the current by several orders of magnitude — that is what lets it 'clamp' an overvoltage without affecting the normal working voltage.

The varistor voltage of a device also depends on thickness: the more grain boundaries in series, the higher the voltage, so the same formula can be cut to different thicknesses for different voltage classes.

#### First response to lightning and switching surges
Arrester valve plates, surge protection in power sockets — a nanosecond response discharges the overvoltage energy into the earth; every discharge consumes life, and 'how many surges of what size it can take' is rated by current capacity and energy class.

Surges come from two sources: the large amplitude short pulse of a lightning strike, and the oscillating overvoltage from switching operations and inductive load disconnection — the energy and waveform differ, so selection has to look at them separately.

A varistor usually does not work alone: a gas discharge tube or spark gap at the front stage takes the large energy, a TVS at the back stage does the fine protection, and the varistor sits in the middle doing 'discharge plus clamp'. The fast response is an intrinsic behaviour of the material: breakdown happens at the level of electron transport across the grain boundary and needs no mechanical action.

#### The failure modes have to be defended against
After ageing the varistor voltage drifts, and after several large energy strikes it may short — in engineering a fuse or thermal trip must be connected in series, so that the varistor can exit safely when it 'sacrifices itself'.

Under a continuous working voltage the leakage current slowly degrades the barrier and the varistor voltage drifts down; when it has drifted far enough the normal working voltage can make it heat up and go into thermal runaway. Short circuit failure is the most dangerous mode: once it loses the clamping ability and becomes a low resistance path, energy keeps pouring in, so a series fuse or thermal trip is standard practice.

When selecting, besides voltage and current capacity, look at energy withstand and ageing behaviour, and leave a life margin per the site conditions.

#### Additives and the barrier
A pure zinc oxide sintered body has no varistor behaviour; the nonlinearity is 'doped in': bismuth, antimony, manganese, cobalt and other oxides segregate at the grain boundaries, form acceptor states and the barrier, and only then does the grain boundary have nonlinearity.

The formula is each maker's core: the type and proportion of additives, the sintering temperature and atmosphere together decide barrier height, grain size and current capacity; grain size also matters — coarse grains mean fewer grain boundaries per unit thickness and a lower varistor voltage; for a high voltage class, besides making it thicker, the process can also control the grains finer.

So 'varistor voltage' is not a constant of one formula but the joint result of formula, grains and geometric thickness.

### 使用场景
**When to use**

- Power supply lightning protection and surge protection, relay contact arc suppression, motor start-stop overvoltage absorption
- First stage surge protection at an AC power inlet — coordinated with a back stage TVS and discharge tube for staged discharge

**When not to use**

- Continuous voltage clamping — a varistor does not stand continuous power dissipation, choose a TVS or a regulator solution
- High frequency precision signals — the nonlinear capacitance disturbs the waveform
- Precision circuits that need accurate voltage limiting — varistor voltage tolerance is wide, leave it to a TVS or a regulator

### 容易混淆
- vs **Ordinary resistors**：one is linear and the other nonlinear — an ordinary resistor has voltage proportional to current, a varistor flips 'like a cliff' at the threshold voltage, and this switch character is given by the grain boundary barrier.
- vs **PTC thermistors**：one responds to voltage and the other to temperature — the varistor guards against overvoltage, the PTC against overcurrent and overheating; the sensor nature is completely different.
- vs **TVS diodes**：both are overvoltage protection — a TVS is a semiconductor PN junction with high clamping accuracy, fast response and small energy; a varistor has large current and energy withstand and low cost but wide clamping tolerance, so the division is 'first stage discharge' and 'final stage fine protection'.

### 选择题
Why can a varistor respond to an overvoltage in nanoseconds?
- A. Breakdown of the grain boundary barrier is a purely physical electronic process, no mechanical action or signal processing needed
- B. It has an intelligent chip control
- C. Its capacitance is large
- D. Its resistance is always zero

答案: A

解析: The response time of a protection device decides the survival rate — the 'switch' of a varistor happens at the level of electron transport across the grain boundary, it is an intrinsic behaviour of the material, orders of magnitude faster than mechanical and software protection.

### 接下来学什么
- [[mlcc]] —— the neighbour that is also an electronic functional ceramic
- [[thermoelectric]] —— the energy side of the functional ceramic family

### 来源
- GB/T 10193 (varistors for electronic equipment, general)
- The grain boundary barrier model and surge life are common industry practice for varistor ceramics (as of 2026-10)
