## 1762. Nd:YAG Laser Crystal

- id: `nd-yag`
- 主题: `t7`

### 是什么
Nd:YAG is a laser crystal made by doping neodymium ions (Nd³⁺) into a yttrium aluminum garnet (Y₃Al₅O₁₂) single crystal - neodymium takes the place of some yttrium as the luminescent center, and it is the classic working medium of the 1064 nm near-infrared solid-state laser. It is a four-level system with a low threshold and high efficiency, and on a garnet host of high thermal conductivity and hardness the power can be scaled up; early pumping used flash lamps, and the mainstream today is a semiconductor laser near 808 nm. Delivery forms are round rods, slabs and thin disks, plus a transparent ceramic version in recent years. It is the decades-old workhorse of industrial marking and welding and of medical aesthetics; it loses to fiber lasers on electro-optical efficiency, and fiber loses to it on single-pulse energy. Selection looks first at pulse energy and peak power, then at repetition rate and beam quality.

### 别名
Neodymium-doped yttrium aluminum garnet, YAG laser rod

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Nd:YAG laser crystal: the YAG host conducts heat well and neodymium ions form a four-level system - pumped to a high level, they relax quickly to a metastable state and the transition emits 1064 nm infrared, and a doubling crystal converts it to 532 nm green; pulsed work uses YAG and continuous work uses fiber"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Nd:YAG: neodymium on a garnet stage</text><rect x="20" y="50" width="34" height="90" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><circle cx="32" cy="72" r="3" fill="var(--orange)"/><circle cx="40" cy="98" r="3" fill="var(--orange)"/><circle cx="31" cy="122" r="3" fill="var(--orange)"/><text x="61.8" y="158" text-anchor="middle" font-size="12" fill="var(--text-3)">YAG rod: Nd-doped, high k</text><line x1="86" y1="70" x2="60" y2="70" stroke="var(--text-3)" stroke-width="1.5"/><polygon points="62,66 62,74 54,70" fill="var(--text-3)"/><text x="73" y="62" text-anchor="middle" font-size="12" fill="var(--text-3)">Pump light</text><line x1="110" y1="56" x2="180" y2="56" stroke="var(--border)" stroke-width="1.5"/><line x1="110" y1="72" x2="180" y2="72" stroke="var(--border)" stroke-width="1.5"/><line x1="110" y1="118" x2="180" y2="118" stroke="var(--border)" stroke-width="1.5"/><line x1="110" y1="134" x2="180" y2="134" stroke="var(--border)" stroke-width="1.5"/><line x1="118" y1="132" x2="118" y2="62" stroke="var(--text-2)" stroke-width="1.5"/><polygon points="114,64 122,64 118,56" fill="var(--text-2)"/><text x="106" y="98" text-anchor="end" font-size="12" fill="var(--text-3)">Pump</text><line x1="166" y1="74" x2="166" y2="114" stroke="var(--brand)" stroke-width="2"/><polygon points="162,112 170,112 166,120" fill="var(--brand)"/><text x="176" y="98" text-anchor="start" font-size="12" fill="var(--brand)">1064 nm</text><rect x="280" y="56" width="96" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="328" y="74" text-anchor="middle" font-size="12" fill="var(--text-2)">1064 nm IR</text><line x1="312" y1="84" x2="312" y2="100" stroke="var(--border)" stroke-width="1.5"/><polygon points="308,98 316,98 312,106" fill="var(--border)"/><text x="324" y="96" text-anchor="start" font-size="12" fill="var(--text-3)">SHG</text><rect x="280" y="102" width="96" height="28" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="328" y="120" text-anchor="middle" font-size="12" fill="var(--on-brand)">532 nm green</text><text x="200" y="176" text-anchor="middle" font-size="12" fill="var(--text-2)">Four-level: low threshold, holds high-peak pulses</text><text x="200" y="190" text-anchor="middle" font-size="12" fill="var(--text-3)">Green tattoo removal is SHG: wavelength picks the target</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Pulsed: YAG; CW: fiber; 1064 doubles to 532 green</text></svg>
```

### 一句话
The YAG crystal is the highly conducting stage and the neodymium ion is the actor that emits - the four-level scheme keeps the population inversion easy to hold and the threshold low, the transition emits 1064 nm infrared, and a frequency-doubling crystal turns that into 532 nm green; high-peak pulses and Q-switching are where it holds its ground against fiber lasers.

### 演示注解
Figure note: the orange dots on the crystal rod at the left are the neodymium dopant; among the four energy-level lines in the middle, the brand-colored arrow is the main 1064 nm transition; the two boxes at the right show frequency doubling changing the color, which is where the green of medical aesthetics comes from.

### 正文分点
#### Garnet host plus neodymium emission
The YAG crystal does not emit light itself; what it provides is a good stage: high hardness, high thermal conductivity, good optical homogeneity and low phonon energy, which suppresses nonradiative loss from the excited state - heat from pumping is carried away more easily and only then can power scale up, and that is the job of the host. What actually emits is the neodymium ion: it absorbs pump light, is excited to a high level and then makes the transition that emits 1064 nm. Doping level is double-edged: too little and pump absorption is incomplete, too much and ion-to-ion energy transfer, concentration quenching and heating all rise, so rod diameter and doping level must be set together with the pumping scheme.

#### The efficiency edge of a four-level system
For a laser to oscillate, the upper level must hold more ions than the lower one, and that is population inversion. Neodymium works as four levels: the lower laser level lies far enough above the ground state to be nearly empty at room temperature, so ions pumped up invert immediately - low threshold, little heating, high efficiency; in a three-level material such as ruby the lower level is the ground state itself, and more than half the ions must be pumped away before inversion, which puts the threshold far higher. Once inversion exists the transition emits 1064 nm; send that infrared beam into a nonlinear crystal such as KTP or LBO for frequency doubling and the doubled frequency is 532 nm green - medical aesthetics uses it on red and orange pigment, while 1064 nm suits dark tattoos and melanin better.

#### Attack and defence of the veteran
Lamp-pumped Nd:YAG ruled alone for decades and was then pressed from two sides: diode pumping (DPSS) raised efficiency and life but still uses it as the gain medium; fiber lasers replaced the gain medium with ytterbium-doped fiber, and with higher electro-optical efficiency, maintenance-free operation and good beam quality they took the large continuous cutting and marking market. What YAG holds is the high-peak ground: a large mode volume stores more energy, so after Q-switching or mode locking the single-pulse energy and peak power are far above fiber, and deep-hole drilling, stripping, cleaning and research pumping still rely on it; slab and thin-disk geometries further relieve thermal lensing and push average power up.

#### Thermal lensing and geometry
The weak spot of YAG is heat: only part of the pump energy becomes laser light and the rest becomes heat, creating a temperature gradient in the crystal, and the refractive index shifts with temperature, which is equivalent to an extra thermal lens inside the cavity whose focal length drifts with power, with thermal birefringence and depolarization on top - the higher the power the harder beam quality is to keep. There are two answers: change the geometry, with slabs that make the light zigzag, thin disks cooled on one face only and fiber crystals that enlarge the cooling area, all aiming to shrink the thermal gradient; or use a composite rod with an undoped YAG end cap welded on as a heat-sink cap to lower end-face thermal stress. Transparent ceramic, which can be made large and with graded doping, is the supplementary route beyond single crystals.

### 使用场景
**什么时候用**

- Pulsed lasers for marking and welding, medical aesthetic lasers (doubled green, 1064 for melanin), ranging and research pump sources
- High-peak short-pulse work such as laser cleaning, drilling and stripping
- Medical equipment such as ophthalmic photocoagulation and skin treatment

**什么时候不用**

- High-power continuous cutting - fiber lasers win on both efficiency and maintainability
- Ultrafast fine processing - the Ti:sapphire or fiber femtosecond route
- Where mid-infrared wavelengths are needed - switch to another doping system such as erbium

### 容易混淆
- vs **yag-ceramic transparent ceramic**：Single crystal against polycrystal - YAG ceramic can be made large with uniform doping and is the challenger to single crystal, while conventional rods are still mostly single crystal.
- vs **fiber laser**：The form of the medium differs - YAG is a bulk crystal (strong on high-peak pulses) and fiber is a waveguide (strong on continuous high efficiency); pulsed means YAG and continuous means fiber.
- vs **Er:YAG (erbium-doped yttrium aluminum garnet)**：Same YAG host, but erbium emits at 2.94 μm mid-infrared - water absorbs it extremely strongly, so it suits dentistry and skin ablation; neodymium emits at 1064 nm for industry and medical aesthetics - same stage, different doping for a different wavelength.

### 选择题
Tattoo removal often uses the 532 nm green of a frequency-doubled Nd:YAG. What does the doubling do?
- A. Increases power
- B. Improves the spot shape
- C. Doubles the frequency of the 1064 nm infrared in a nonlinear crystal to 532 nm green - wavelength selects the pigment target
- D. Cools the crystal

答案: C

解析: A laser changes color through nonlinear optical frequency doubling - the fundamental 1064 nm is doubled in a crystal such as KTP to 532 nm; different pigments absorb different wavelengths, so wavelength is the tool for picking the target.

### 接下来学什么
- [[yag-ceramic]] —— the ceramic challenger of the same chemistry
- [[yag-phosphor]] —— the same host with another doping for lighting

### 来源
- GB/T 11295 and related laser crystal standards (general)
- Four-level mechanisms and the 1064/532 nm wavelength system are common solid-state laser practice (as of 2026-10)