## 1988. Nanocrystalline Soft Magnetic

- id: `nanocrystalline`
- 主题: `t7`

### 是什么

A nanocrystalline soft magnetic ribbon is an iron-based amorphous ribbon annealed to a grain size of 10 nm, that is, "an amorphous blank with a nanocrystalline heart": it is melt-quenched into amorphous ribbon first, then annealed under control to precipitate nanocrystals, so high saturation flux density and high permeability are won together, and it upgrades silicon steel / ferrite for high-frequency inductors and common-mode chokes. It sits in the "double high" grade of soft magnetic materials: saturation flux density about 1.2 T, permeability can reach 10 times ten thousand or more, and high-frequency loss far below ferrite. Two core features: the grains are smaller than the ferromagnetic exchange length, so domain walls see averaged properties; and the ribbon is only 14–25 μm thick, so eddy-current loss is small. It is usually compared with ferrite and silicon steel: ferrite has low high-frequency loss but low saturation flux density, silicon steel has high saturation flux density but large high-frequency loss, and the nanocrystalline sits between and fills the gap from 10 kHz to 1 MHz; delivery form is a ribbon coil, and cores are wound, annealed and varnish-impregnated downstream.

### 别名

Nanocrystalline ribbon, Finemet type, nanocrystalline ribbon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Nanocrystalline ribbon: high-frequency core material"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Nanocrystalline ribbon: double high</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">10 nm grains average out anisotropy</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">High-frequency inductance cores</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">At power frequency silicon steel still wins</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Nanocrystalline ribbon: high-frequency core material</text></svg>
```

### 一句话

10 nm grains of soft magnetism —— the upgrade ribbon for high-frequency inductors, high flux and high permeability together.

### 演示注解

Figure note: 10 nm grains average out anisotropy.

### 正文分点

#### The averaging magic of 10 nm

The ribbon is made amorphous first: the melt is quenched fast, the atoms have no time to line up, and a thin ribbon with no grains comes out. Then it is annealed at a controlled temperature and nanocrystals precipitate inside the amorphous matrix —— copper first gathers into copper-rich clusters as nucleation points, niobium holds the grains back from growing, and fine grains of 10 nm scale come out. How small is small enough? Smaller than the ferromagnetic exchange length: when a domain wall sweeps past it feels the averaged anisotropy of many grains, the effective anisotropy approaches zero, and only then can permeability be high. The clever design of the five-element FeSiBCuNb composition, with copper and niobium forcing grains to 10 nm fine size —— composition design is the key, and a ratio that drifts shifts both grain size and magnetic properties. The annealed grains are very sensitive to temperature: overshoot and they grow to tens of nanometers, and the averaging effect weakens with them.

#### Low loss at high frequency

The selling point of nanocrystalline is "double high": permeability above 10 times ten thousand while keeping a saturation flux density of about 1.2 T; and high-frequency loss far below ferrite, with 10 kHz to 1 MHz its home ground. Against ferrite it has a much higher saturation flux density, so a core can be smaller for the same power; against silicon steel it has higher resistivity and lower eddy-current loss, and the advantage shows once the frequency climbs. Loss splits into hysteresis and eddy current: nanocrystalline resistivity is far above silicon steel, so eddy-current loss is small; fine grains also keep hysteresis loss low, and it holds both ends. In the high-frequency band its overall performance is clearly ahead; the price is a thin, brittle ribbon, cores need dedicated winding and annealing, and the unit price is not low.

#### The amorphous-anneal process

The ribbon is made by single-roller rapid quenching and is only 14–25 μm thick: the thinner the ribbon, the smaller the eddy-current loss, but too thin makes winding and slitting hard. The core route is to wind the ribbon into a toroid or stack it into a block, then anneal it to crystallize —— the order cannot be reversed, because the material turns brittle after crystallization and can hardly be wound again. Before crystallization the ribbon still has some toughness and can be slit and wound; after crystallization brittleness comes in, so the final core shape must be fixed before annealing. Annealing temperature, heating rate and hold time decide grain size, permeability and loss, and the magnetic properties are set in this step, so the heat-treatment schedule is the core process of every core maker. The finished core is varnish-impregnated or glue-bonded to stop the ribbon loosening and to cut vibration noise.

#### From ribbon to core

The nanocrystalline ribbon is a semi-finished product; what customers buy is a core: toroidal cores for common-mode chokes and current transformers, cut cores (C-type, U-type) for high-power inductors and transformers. Winding quality decides performance directly: if ribbon burr, flatness and tension are not controlled, air gaps are left between layers, fill factor falls, and loss and noise both rise. Toroidal core sizes and window areas follow an industry series, and selection checks the table by inductance and DC bias; core size, window and mounting must also be chosen together with the circuit, and gap position and size affect DC bias capability. So competition in this industry is not only metallurgy but the fit of winding, heat treatment and core design.

### 使用场景

**什么时候用**

- High-frequency transformers and common-mode chokes
- Switching power supplies and new-energy vehicle OBCs
- Current transformer cores
- Filter inductors and medium-frequency transformers of PV inverters and energy-storage converters —— the volume gain grows clear at high frequency
- Wireless charging and resonant converters —— high permeability and low loss together

**什么时候不用**

- Power-frequency high power —— silicon steel sheet is more economic
- Power inductors under large DC bias —— saturation flux density is only about 1.2 T, powder cores (FeSiAl, FeNi) take bias better
- Cost-sensitive power-frequency transformers —— silicon steel sheet is cheaper

### 容易混淆

- vs **amorphous-alloy**：Amorphous alloy is the base material (fast-solidified, no grains), nanocrystalline precipitates 10 nm grains from that amorphous ribbon on annealing —— "amorphous blank" and "nanocrystalline product".
- vs **hard-ferrite**：Hard ferrite is hard magnetic (keeps its magnetism), nanocrystalline is soft magnetic (easily magnetized) —— "hard magnet" and "soft magnet".
- vs **silicon steel (electrical steel)**：Silicon steel has higher saturation flux density and lower cost, but low resistivity and large high-frequency eddy-current loss; nanocrystalline is the other way round —— saturation flux density about 1.2 T and low high-frequency loss. So power-frequency high power uses silicon steel, and only above 10 kHz does nanocrystalline come in.

### 选择题

Why is nanocrystalline "soft magnetic double high"?
- A. Grains of 10 nm are smaller than the exchange length —— domain walls see averaged properties, permeability soars while a 1.2 T high saturation flux density is kept
- B. Nanocrystalline is a hard magnetic material
- C. The larger the nanocrystalline grains the better
- D. Nanocrystalline is used in permanent-magnet motors

答案: A

解析: Grains of 10 nm are smaller than the exchange length —— domain walls see averaged properties (no anisotropy barrier), permeability soars; the iron-based composition keeps a 1.2 T high saturation flux density.

### 接下来学什么

- [[amorphous-alloy]] —— amorphous alloy comparison
- [[hard-ferrite]] —— hard ferrite comparison

### 来源

- Industry consensus (as of 2026-11)
