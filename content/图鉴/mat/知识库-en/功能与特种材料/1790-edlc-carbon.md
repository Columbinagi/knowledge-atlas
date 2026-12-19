## 1790. EDLC Activated Carbon

- id: `edlc-carbon`
- 主题: `t7`

### 是什么
EDLC activated carbon is a high specific surface area porous activated carbon - the electrode material of electric double layer capacitors, storing charge rather than chemical reactions, with second-level charging and a life of hundreds of thousands of cycles. Its storage happens at the electrode-electrolyte interface: on charge the ions are adsorbed onto the carbon surface into a double layer, on discharge they desorb, with no valence change and no phase change throughout. Hence the high power density, the good low-temperature behavior and the extremely long cycle life, while the energy density is one to two orders of magnitude below a battery. The product is micron porous powder coated with conductive additive and binder onto a current collector to make an electrode; by electrolyte there are the aqueous and the organic routes, the former with a narrow voltage window and the latter with higher energy but far more sensitive to moisture.

### 别名
Double layer carbon, capacitor activated carbon, EDLC carbon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="EDLC activated carbon: ions adsorb on the huge carbon surface as a double layer, purely physical storage with no electrochemical reaction and hundreds of thousands of cycles; high power and low energy, paired with batteries as the power type, and no reaction means no aging"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">EDLC carbon: charge, not reaction</text><circle cx="90" cy="100" r="55" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/><circle cx="65" cy="80" r="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="105" cy="70" r="9" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="120" cy="105" r="7" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="75" cy="120" r="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="100" cy="132" r="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="35" cy="100" r="3.5" fill="var(--orange)"/><circle cx="48" cy="65" r="3.5" fill="var(--orange)"/><circle cx="80" cy="46" r="3.5" fill="var(--orange)"/><circle cx="118" cy="52" r="3.5" fill="var(--orange)"/><circle cx="140" cy="77" r="3.5" fill="var(--orange)"/><circle cx="145" cy="100" r="3.5" fill="var(--orange)"/><circle cx="138" cy="127" r="3.5" fill="var(--orange)"/><circle cx="109" cy="152" r="3.5" fill="var(--orange)"/><line x1="44" y1="48" x2="37" y2="94" stroke="var(--orange)" stroke-width="1" stroke-dasharray="3 2"/><text x="20" y="42" text-anchor="start" font-size="12" fill="var(--orange)">Double-layer adsorption</text><text x="90" y="186" text-anchor="middle" font-size="12" fill="var(--text-3)">Surface area 1500–2500 m2/g</text><text x="300" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Capacitor vs battery</text><text x="222" y="66" text-anchor="start" font-size="12" fill="var(--text-2)">Power: kW, seconds</text><text x="222" y="86" text-anchor="start" font-size="12" fill="var(--text-2)">Energy: Wh, little</text><text x="222" y="106" text-anchor="start" font-size="12" fill="var(--brand)">Life: hundreds of thousands</text><text x="300" y="132" text-anchor="middle" font-size="12" fill="var(--brand)">No reaction, no aging</text><text x="200" y="156" text-anchor="middle" font-size="12" fill="var(--text-2)">Pores: micropores hold, mesopores flow</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-3)">Capacitor power, battery energy</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Physical storage: long life by nature</text></svg>
```

### 一句话
The charge is simply adsorbed in the double layer on a huge carbon surface - charging is pure ion rearrangement, and with no electrochemical reaction there is no structural fatigue, so hundreds of thousands of cycles and second-level power are its two aces against a battery; the price is that it stores little, and it teams up with a battery as a power plus energy hybrid system.

### 演示注解
Figure note: the big circle at left is a porous carbon particle with smaller pores inside, and the ring of orange ions on its surface is the double layer - moving only, never reacting; the three lines at right lay out its division of labor with a battery, and the bottom line names the root of its long life.

### 正文分点
#### The chemical inertness of physical storage
Charge is adsorbed in the double layer on the carbon surface - no electrochemical reaction occurs, and charging is pure ion rearrangement; cycle life is on the hundreds of thousands order and low-temperature behavior is good - life and power are its two aces against a battery.

Because the electrode body takes no part in the reaction, no amount of cycling produces the phase change and volume expansion of a battery, and capacity fade comes mainly from electrolyte decomposition, impurity side reactions and electrode compaction. The price is self-discharge: ions always diffuse slowly back into the bulk, so the voltage drops after a few days of rest and backup power designs must evaluate a recharge strategy. Its speed comes from ions migrating in the electrolyte, unconstrained by reaction rate, so a second-level full charge and a heavy-current discharge never damage the body.

#### The trade-off of surface area and pore structure
Specific surface area is on the 1500–2500 m²/g order - more pores mean more capacity, but pore size must match the electrolyte ions (micropores hold, mesopores conduct); pore engineering balancing capacity against resistance is the core of every formulation.

Micropores contribute most of the surface and capacity, but ions enter and leave slowly with high resistance; mesopores act as express lanes that lift high-current performance while diluting surface area. A high-power formulation therefore uses a graded structure of micropores dominating with mesopores threading through, not a pure pile-up of surface area. Pore size distribution is designed around the electrolyte ion size, and aqueous and organic ions differ, so formulations are not interchangeable. Ash and impurities are hard specs too: high ash plugs pores and catalyzes electrolyte decomposition, with a large effect on cycle life.

#### The division of labor with batteries
A battery stores energy and a supercapacitor stores power - bus launch recuperation, grid frequency regulation and backup power taking over within seconds all rely on it; a hybrid system of capacitor for power and battery for energy is the engineering norm.

The typical hybrid puts the two in parallel: transient power such as hard acceleration and braking is taken by the capacitor, while the battery handles range and steady delivery; the peak throughput of the capacitor frees the battery from frequent heavy currents, and its life benefits too.

There are also standalone scenes: short support for UPS and wind pitch systems, pulse supply for smart meters and the internet of things, braking energy recovery on rail and cranes - the common point is power wanted, long range not.

#### Precursors and activation processes
Industrial carbon sources run along a few main lines: biomass such as coconut shell has a fine pore structure and low ash and suits high surface area; coal and petroleum coke are cheap and supply-stable; polymers such as phenolic resin are high purity with tunable pores at a higher cost.

Pores are made by activation: physical activation opens pores with steam or carbon dioxide at high temperature, a clean process with low yield; chemical activation etches with alkali, reaching higher surface area but requiring washing off residue and treating wastewater. Activation is followed by acid washing to reduce ash, ball milling to control particle size and drying to prevent oxidation. On the electrode side the keys are compaction density and the conductive network: too loose and resistance is high, too tight and pores collapse so ions cannot enter.

### 使用场景
**什么时候用**

- Bus start-stop energy recuperation, grid frequency regulation and UPS, backup power for smart meters and the internet of things
- Braking energy recovery on rail and cranes, elevator potential energy recovery
- Short power support for wind pitch systems

**什么时候不用**

- The main power source for long range - energy density is not enough
- Very long-rest energy storage - self-discharge is higher than a battery
- Large-scale storage priced by energy - unit energy cost far exceeds a battery

### 容易混淆
- vs **lfp lithium iron phosphate**：The division of energy and power - LFP stores much and delivers slowly, EDLC carbon delivers fast and stores little; energy type and power type is the basic classification of storage devices.
- vs **graphene**：Both in the carbon family - graphene is the ideal electrode material (high performance in the lab) and EDLC carbon is the industrialized present (cheap and usable); the gap between industrial reality and the research frontier.
- vs **activated carbon for adsorption**：Both porous carbon but different specs - adsorption carbon looks at iodine value, methylene blue value and adsorption capacity, capacitor carbon looks at specific capacitance, resistance and ash; adsorption carbon can have finer pores and tolerates more impurity, capacitor carbon must be low in ash and impurity - the same name, two sets of acceptance criteria.

### 选择题
The cycle life of hundreds of thousands for a supercapacitor far exceeds that of a lithium battery, and the materials root is?
- A. Double-layer storage is pure physical adsorption - no phase change or structural fatigue from electrochemical reaction, so the electrode body does not wear out
- B. Carbon is harder
- C. The voltage is higher
- D. No separator is needed

答案: A

解析: A battery falls short of its expected cycle count because every charge and discharge has the electrode material reacting and swelling and shrinking; the double layer just moves ions along and never alters the electrode - no reaction, no aging is the gift of physical storage.

### 接下来学什么
- [[lfp]] —— the contrast of an energy type battery
- [[graphene]] —— the research frontier of carbon materials

### 来源
- GB/T 37386-2019《超级电容器用活性炭》(general)
- Surface area ranges and the double layer mechanism are general industry practice (as of 2026-10)
