## 1728. Hydrogen Storage Alloy

- id: `hydrogen-alloy`
- 主题: `t7`

### 是什么
Hydrogen storage alloy is an intermetallic compound that absorbs and releases hydrogen reversibly, and industry works mainly with three families: LaNi5 rare-earth, TiFe titanium-iron and Mg2Ni magnesium. It stores hydrogen not by compressing it into a gas but by letting hydrogen atoms enter the gaps of the metal lattice and form a metal hydride — hydrogen is fixed chemically and released again by heating or lowering the pressure, so it is often called a solid hydrogen bottle. Volumetric hydrogen density can reach the same order as liquid hydrogen while the working pressure is only a few to a dozen MPa; the price is low gravimetric density and the alloy's own weight, and both absorption and release carry an obvious heat effect that needs a heat-exchange structure. In engineering it is used as powder or pressed block inside a sealed vessel, and the form itself is a design variable.

### 别名
Hydrogen-absorbing alloy, hydrogen storage material (metallic)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Hydrogen storage alloy schematic: hydrogen atoms enter the tetrahedral and octahedral gaps of the metal lattice to form a metal hydride; absorbing releases heat and releasing absorbs heat, and temperature and hydrogen pressure are the control switches; LaNi5 works at room temperature, TiFe is cheap, Mg2Ni is light but releases hot; the NiMH battery anode is its old home ground"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Hydrogen alloy: a solid bottle</text><text x="26" y="42" text-anchor="start" font-size="12" fill="var(--text-3)">Big = metal · small = H</text><circle cx="55" cy="72" r="13" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="101" cy="72" r="13" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="55" cy="118" r="13" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="101" cy="118" r="13" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="78" cy="95" r="4.5" fill="var(--orange)"/><circle cx="78" cy="72" r="4.5" fill="var(--orange)"/><circle cx="55" cy="95" r="4.5" fill="var(--orange)"/><text x="78" y="152" text-anchor="middle" font-size="12" fill="var(--text-3)">H enters lattice gaps</text><rect x="210" y="80" width="76" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="248" y="98" text-anchor="middle" font-size="12" fill="var(--text-2)">Alloy · gaps</text><line x1="288" y1="90" x2="316" y2="90" stroke="var(--border)" stroke-width="1.5"/><polygon points="316,85 316,95 324,90" fill="var(--border)"/><rect x="326" y="80" width="60" height="28" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="356" y="98" text-anchor="middle" font-size="12" fill="var(--on-brand)">Full hydride</text><text x="303" y="72" text-anchor="middle" font-size="12" fill="var(--text-2)">Absorb: pressure + heat</text><line x1="318" y1="120" x2="290" y2="120" stroke="var(--border)" stroke-width="1.5"/><polygon points="290,115 290,125 282,120" fill="var(--border)"/><text x="303" y="138" text-anchor="middle" font-size="12" fill="var(--text-2)">Release: heat it, take heat</text><text x="303" y="156" text-anchor="middle" font-size="12" fill="var(--text-3)">T & H pressure: the switch</text><text x="200" y="178" text-anchor="middle" font-size="12" fill="var(--text-3)">LaNi5 easy/pricey · TiFe cheap/fussy · Mg2Ni light/hot</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">NiMH anode home turf — beats gas bottles on volume</text></svg>
```

### 一句话
The radius of a hydrogen atom is tiny, so it fits exactly into the gaps of the metal lattice and is stored chemically — absorbing hydrogen releases heat and releasing it absorbs heat, and temperature and hydrogen pressure are the control switches; the three families LaNi5, TiFe and Mg2Ni each hold a place in the triangle of weight, temperature and cost, and the NiMH battery anode is their old home ground.

### 演示注解
Figure note: in the void enclosed by the large metal atoms on the left the small orange dots are hydrogen that has entered the gaps; the arrow going back and forth on the right is the reversible cycle of absorbing under pressure and releasing on heating, and the bottom row gives a one-line portrait of the three families.

### 正文分点
#### Interstitial solution is chemical storage
The radius of a hydrogen atom is tiny and the tetrahedral and octahedral gaps of a metal lattice fit it exactly, so hydrogen enters the lattice in atomic form and forms a metal hydride instead of adsorbing as a molecular layer on the surface. Absorbing hydrogen releases heat and releasing it absorbs heat: one alloy at a given temperature corresponds to one equilibrium hydrogen pressure, pressure absorbs and lower pressure releases, and raising the temperature pushes the plateau pressure up — temperature and hydrogen pressure are the two control switches. Reversibility comes from the lattice skeleton not collapsing: hydrogen going in and out changes only the occupancy of the gaps while the metal framework is largely preserved, and that is what distinguishes it from one-shot chemical hydrogen storage.

#### Three families each hold a place
LaNi5 rare-earth family: works near room temperature, flat plateau, easy activation, but it contains rare earth and nickel and is expensive — it is what the NiMH battery anode uses. TiFe titanium-iron family: cheap raw materials and slightly higher capacity, but fussy activation — the first activation needs high temperature and pressure, and the product is also sensitive to gaseous impurities, so engineering adds purification. Mg2Ni magnesium family: magnesium reserves are huge, the metal is light and theoretical capacity is the highest, but the release temperature is high, typically needing waste heat of the two-to-three-hundred-degree class, which is hard to arrange on a vehicle. Set together they are the triangle of weight, temperature and cost: choose the rare-earth family for room-temperature service, the titanium-iron family for cheap large tonnage, and the magnesium family for light weight and capacity at the price of high temperature.

#### The NiMH battery is its old home ground
The most successful commercial identity of the hydrogen storage alloy is the NiMH battery anode: the anode absorbs hydrogen on charge and releases it on discharge, the cathode is nickel hydroxide and the electrolyte is alkaline — in essence a battery that stores hydrogen inside an alloy. From the last decade of the twentieth century to the early years of this century the NiMH battery carried the main force of hybrid vehicles and consumer electronics, then fell behind lithium batteries on energy density and retreated to toys, emergency lights, power tools and industrial backup power, corners more sensitive to cost and safety. Its strengths are overcharge tolerance, good safety and cycle stability; its shortfalls are low energy density, the need for rare earth and a self-discharge rate clearly worse than lithium.

#### The two accounts of hydrogen capacity
Capacity has to be split into two accounts. Gravimetric hydrogen density is only of the few percent class — the alloy itself is a heavy metal, and a vehicle counted by how much hydrogen it carries loses badly, which is why it did not become the mainstream on board. Volumetric density is another matter: hydrogen is packed in atomic form into the lattice gaps, so hydrogen per unit volume can compare with liquid hydrogen, and a vessel of the same size holds more hydrogen as alloy than as high-pressure gas. Engineering therefore divides the work: cramped spaces and weight-insensitive cases look at the volumetric account, weight-sensitive mobile cases at the gravimetric one. Selection must also count the vessel and heat-exchange structure into system weight, or comparing only the capacity of the material itself will mislead.

### 使用场景
**什么时候用**

- NiMH battery anodes, small hydrogen sources and hydrogen safety experiments, distributed hydrogen storage demonstration units
- Hydrogen storage on submarines and underwater equipment — space is cramped and weight insensitive, exactly playing to its strengths

**什么时候不用**

- Large-scale on-board hydrogen storage — weight and release temperature fall short, and 70 MPa gas bottles remain the mainstream
- Long-life high-frequency charge-discharge main power — squeezed out by lithium
- Situations needing fast high-flow hydrogen supply — absorption and release go through heat exchange, and the response cannot keep up

### 容易混淆
- vs **High-pressure gas bottle**：physical compression vs chemical storage — a bottle holds molecular hydrogen by pressure, a hydrogen storage alloy holds atomic hydrogen by chemical bonds; safety is higher, but weight and temperature are constrained.
- vs **Lithium battery electrodes**：both are energy storage materials — lithium batteries produce current by intercalating and deintercalating ions, while the hydrogen storage alloy in a battery only serves as the hydrogen-bearing anode, a different mechanism.
- vs **Complex hydrides (NaBH4/LiBH4 and the like)**：gravimetric density is higher, but after hydrolysis release the material is hard to regenerate reversibly and often needs high temperature or a catalyst — the hydrogen storage alloy wins on reversible cycling and the complex hydride wins on gravimetric density.

### 选择题
The reversibility of absorbing hydrogen with heat release and releasing it with heat absorption in a hydrogen storage alloy means, in engineering terms?
- A. It can serve as a refrigerant
- B. Temperature and hydrogen pressure steer the direction of absorption and release — heat to release, cooling to absorb is the control switch
- C. The hydrogen gets purer
- D. The alloy never fails

答案: B

解析: Reversible reaction thermodynamics means controllability — temperature is the key to release and pressure is the valve to absorb; this thermal switch is exactly the principle basis of metal hydride heat pumps and small hydrogen sources.

### 接下来学什么
- [[niti-sma]] —— another intermetallic functional material
- [[lfp]] —— another main force on the energy storage track

### 来源
- The three alloy families and the absorption and release thermodynamics are the common position of the hydrogen storage materials industry (as of 2026-10)
