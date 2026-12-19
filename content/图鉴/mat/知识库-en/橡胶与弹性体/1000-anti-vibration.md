## 1000. Rubber Anti-Vibration Mount

- id: `anti-vibration`
- 主题: `t3`
- 分类: `c12`

### 是什么
A rubber anti-vibration mount is an isolation element in which a rubber body and a metal skeleton are vulcanized into one piece; it is also called a damping pad, machine-foot rubber or isolator. It works on two levels: one is the "spring" — under load the rubber deforms recoverably, softening the force path between equipment and foundation so the system natural frequency falls below the excitation frequency; the other is "damping" — internal friction between rubber molecular chains turns part of the vibration energy into heat and dissipates it, suppressing the resonance peak. Both levels come from the viscoelasticity of rubber, a combination a metal spring cannot achieve. It usually consists of a rubber body, a metal skeleton and connecting parts; the skeleton carries the static load and constrains the rubber in the shear or compression direction. The core selection parameters are static stiffness, hardness (Shore A 40–70 is common) and damping characteristics, matched to equipment weight, excitation frequency and allowable displacement.

### 别名
Damping pad, isolator, machine-foot rubber

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Rubber anti-vibration mount schematic: the rubber body is viscoelastic, turning vibration energy into molecular friction heat (damping); low-frequency isolation relies on the spring behavior, with natural frequency below the excitation frequency divided by √2; the metal skeleton is vulcanized as one piece to carry static load; hardness (Shore A 40-70) sets static stiffness; engine foot and equipment base"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Mount: vibration eaten by molecules</text><rect x="30" y="40" width="200" height="66" rx="8" fill="var(--brand)" opacity="0.85"/><rect x="20" y="34" width="220" height="10" rx="3" fill="var(--text-3)"/><rect x="20" y="102" width="220" height="10" rx="3" fill="var(--text-3)"/><text x="130" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Viscoelastic rubber body</text><text x="130" y="128" text-anchor="middle" font-size="12" fill="var(--text-3)">Vibration → friction → heat</text><rect x="252" y="40" width="130" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="317" y="60" text-anchor="middle" font-size="12" fill="var(--text-2)">Isolation condition</text><text x="317" y="78" text-anchor="middle" font-size="12" fill="var(--text-3)">fn &lt; f/√2</text><text x="317" y="96" text-anchor="middle" font-size="12" fill="var(--text-3)">Low frequency needs soft</text><line x1="230" y1="78" x2="250" y2="78" stroke="var(--border)" stroke-width="1.5"/><rect x="14" y="148" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-2)">Engine foot · AC base · instrument bench</text><text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--text-3)">Shore A 40–70: stiffness vs displacement</text><text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">NR: moderate damping, long life — butyl/NBR for high</text></svg>
```

### 一句话
Rubber's viscoelasticity turns vibration energy into molecular friction heat: the natural frequency is pushed below the excitation frequency — the "mechanical silencer" of engines and equipment.

### 演示注解
Figure note: the rubber body is sandwiched between two metal plates (vulcanized as one piece), and the vibration path is "intercepted" by viscoelasticity; the right side gives the frequency condition for isolation to hold.

### 正文分点
#### The "Energy Recipe" of Viscoelasticity
An ideal spring stores energy when loaded and returns it unchanged on unloading, consuming nothing over a cycle; rubber is different: on loading the chain segments stretch and slide past one another, unloading lags behind, and part of the energy becomes heat. That lag is damping, described in engineering by the loss factor tan δ — the larger the value, the higher the fraction dissipated per cycle. What a mount usually wants is "moderate damping": too low and the resonance amplitude cannot be held down; too high and the rubber stiffens, isolation efficiency drops, and heat build-up is large and life short. The rubber type sets the damping ceiling: natural rubber has mild damping and a balanced overall profile, while butyl and nitrile rubbers have high damping. Choosing the rubber type is essentially choosing a "damping recipe".

#### The "Isolation Zone" and the "Amplification Zone"
Isolation is not "put rubber under it and it works"; it has a definite condition: the system natural frequency must be below about 1/√2 of the excitation frequency for the transmissibility to be less than 1 and the system to enter the isolation zone; when the natural frequency is above that line, the mount actually amplifies vibration — the "amplification zone", which is why many a machine with a pad under it shakes more. The natural frequency is set by stiffness and mass together: once equipment mass is fixed, only lowering stiffness can push the natural frequency down, so a mount must be "soft". But soft has a price: static displacement grows, the equipment may hit its limit stops, and displacement under start-up and shock is amplified too. The final stiffness is a compromise between those two constraint lines.

#### The Structural Meaning of Bonded Vulcanization
Rubber and the metal skeleton are vulcanized together, not glued on: during vulcanization the rubber chemically bonds with the adhesive layer on the skeleton surface, and the interface is strong enough to transmit static load and shock without debonding under long-term load as an adhesive joint would. The skeleton geometry sets how the rubber is loaded: the compression type (common machine feet) loads the rubber mainly in compression, giving high load capacity and good vertical stiffness; the shear type (bushings) loads it in shear, giving large lateral flexibility; the inclined type combines compression and shear to cover both directions. The same compound built on different skeletons can differ in stiffness several-fold — so a mount is "a structural part plus a material part", and selection must look at both rubber type and hardness and skeleton type.

#### Three Tests of Long-Term Service
A mount is installed for years, and besides initial stiffness there are three things to watch. The first is creep: rubber deforms slowly under long-term static load, static stiffness falls with time, the equipment settles, and the isolation frequency drifts with it — heavy static loads need height compensation and limit stops. The second is fatigue: repeated alternating loads build heat inside the rubber and extend microcracks until a crack opens at a stress concentration; the formulation answer is higher tear strength, the structural answer is avoiding sharp corners and excessive local strain. The third is temperature and aging: rubber modulus and damping vary with temperature — it stiffens when cold, softens when hot and ages faster. Only with all three considered together is the life adequate.

### 使用场景
**什么时候用**

- Engine/compressor foot isolation
- Passive isolation of precision instrument benches
- Suspended mounting of in-vehicle electronic modules and precision meters — low-frequency, small-amplitude isolation
- Base isolation of fans, pumps and air-conditioning units — blocking the steady-state vibration of continuous operation

**什么时候不用**

- High-temperature (>150°C) environments — wire-mesh mounts
- Very low frequency (<2 Hz) — air springs
- Equipment that also takes large shock and large displacement — use hydraulic mounts or air springs instead

### 容易混淆
- vs **damping-alloy**：two routes to damping — metal damping alloys dissipate internally at grain boundaries, rubber mounts dissipate viscoelastically and are easy to replace; instruments favor rubber, aircraft favor alloys.
- vs **seismic-bearing**：equipment level versus building level — a mount handles vibration at the kilogram scale, a seismic bearing handles earthquakes at the kiloton scale; they differ by six orders of magnitude.
- vs **air-spring**：both isolate vibration — a mount's stiffness is fixed at the factory and isolation is passive through material and structure, cheap and reliable; an air spring adjusts stiffness and height by air pressure, adapts to load changes, but needs an air supply and control. "Fixed stiffness" versus "adjustable stiffness".

### 选择题
The engine's idle vibration (25 Hz) transmitted to the body is too large — can a softer machine-foot rubber solve it?
- A. Yes, the softer the better
- B. A harder one is better
- C. Not entirely — the natural frequency must be pushed below 25/√2≈17.7 Hz for isolation; but too soft makes engine displacement too large and it hits the limit stops — "isolation efficiency and displacement control" must be calculated together
- D. It has nothing to do with rubber

答案: C

解析: The "√2 rule" of isolation theory makes softness necessary; but static and shock displacement constraints limit how soft it can be — mount design is finding the balance point between these two constraint lines.

### 接下来学什么
- [[nr]] —— the main rubber type for mounts
- [[seismic-bearing]] —— building-level seismic isolation
- [[butyl-damping]] —— the damping specialty material

### 来源
- General industry convention (as of 2026-10)
