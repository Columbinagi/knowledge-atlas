## 1900. Heat Pipe

- id: `heat-pipe`
- 主题: `t7`

### 是什么

A heat pipe is a sealed tube evacuated to vacuum, lined inside with a capillary wick and charged with a small amount of working fluid. It moves heat not by metal conduction but by a phase-change cycle of the fluid: the hot end absorbs heat and evaporates the liquid, the vapor carries latent heat to the cold end, condenses and releases heat there, and the capillary wick "pulls" the liquid back to the hot end — a four-step closed loop. Because it carries latent heat rather than sensible heat, its equivalent conductivity can reach the hundredfold level of copper — copper is about 400 W/(m·K), while heat pipes commonly report 10 000–100 000 W/(m·K). Structurally there are only three things: envelope, wick and working fluid, but each decides the temperature range and orientation it can serve. Another trait is near-uniform temperature: the fluid changes phase near its saturation temperature, so the spread along the whole pipe can be held small, and spacecraft use it for isothermalization precisely for this. In laptops, 5G base stations and spacecraft thermal control it is the standard part that carries heat from one place to another.

### 别名

Heat pipe, HP, two-phase heat pipe

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Heat pipe: evaporation-condensation two-phase transfer with hundredfold equivalent conductivity"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Heat pipe: a phase-change heat mover</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Evaporation-condensation · 10 000+ W/m·K</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Moving heat beats conducting it</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Core part of laptop and space thermal control</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

An evaporation-condensation cycle that "moves" rather than "conducts" heat — the core device of laptop and space thermal control.

### 演示注解

Figure note: evaporation-condensation cycle · equivalent conductivity 10 000+ W/m·K.

### 正文分点

#### The "equivalent conductivity" of phase-change heat transfer
Take the four-step cycle apart: the evaporator section absorbs heat, liquid evaporates at the wick surface and takes away the latent heat of vaporization; the vapor flows to the condenser under a tiny pressure difference; the condenser releases heat and the vapor condenses back to liquid; the liquid returns along the wick under capillary force. The latent heat of vaporization of water is about 2260 kJ/kg, while heating the same mass of water by 1°C through sensible heat carries away only about 4.2 kJ — two orders of magnitude apart, and that is the capital behind "moving heat" beating "conducting heat". Equivalent conductivity is not a material property but a composite figure for the device, tied to diameter, length, working fluid, wick and orientation; engineering cares more about thermal resistance (K/W) and the power limit than about that handsome equivalent number. Resistance must be broken down and summed: envelope wall, wick, vapor flow and interface contact — every segment can be the bottleneck.

#### Choosing the wick and the working fluid
The working fluid sets the temperature range. Water is the most common: good thermophysical properties in the 0–200°C band, large latent heat, cheap, but it freezes below 0°C and the expansion can burst the envelope. Lower ranges use ammonia, methanol, acetone or fluorocarbons; above several hundred degrees Celsius, liquid metals such as sodium and potassium; for deep cryogenics, nitrogen and neon. Choose the fluid first by working temperature, then by compatibility with the envelope material — copper–water is the classic pairing, while aluminum–water generates hydrogen and has a very short life, and must be avoided. The fluid also sets the internal pressure: at room temperature a water heat pipe is under negative pressure, so any leak means it draws air and fails, which makes gas tightness the lifeline of the device. Charge volume has a window too: too little and the evaporator dries out first; too much and the condenser is occupied by liquid, shrinking the heat-transfer area.

#### Wicking structure options
The wick is the source of the return force, and three structures are common. Sintered copper powder: copper powder sintered onto the tube wall gives fine pores and strong capillary force, can work against gravity to some degree, and delivers high power density; it is the mainstay of consumer-electronics and server cooling, and also the costliest. Grooves: fine axial channels drawn into the wall, cheap with good axial permeability, but weak capillary force, so essentially gravity-assisted or horizontal duty only. Fiber and mesh: metal wire mesh rolled into a wick is flexible and cheap, suits long and shaped tubes, with capillary force between the other two. There are also composite wicks stacking a fine-pore layer on a coarse-pore layer to balance capillary force against permeability — the two are a natural pair of opposites, and wick selection is finding the balance inside that pair. Selection goes orientation first, power density second, cost last.

#### Heat-transfer limits and mounting orientation
A heat pipe cannot serve any orientation at any power. Several power ceilings exist: the capillary limit — capillary force cannot pull enough liquid back and the evaporator dries out first; the boiling limit — heat flux so high that the fluid boils violently in the wick and bubbles block the return; the entrainment limit — vapor velocity so high that it blows the returning droplets back. In engineering the capillary limit is what one usually meets, so high power, long distance and against-gravity mounting all need a dedicated check. Orientation directly changes performance: gravity-assisted (condenser on top) is the most stable, horizontal next, against gravity the worst. Flattening a heat pipe in a laptop is how it fits the chassis, but flattening squeezes the vapor chamber, and flattened too far it stops transferring; the check keeps margin at the worst mounting angle.

### 使用场景

**什么时候用**

- Laptop CPU cooling
- Spacecraft thermal control (isothermalization)
- 5G base-station cooling
- Heat-pipe heat exchangers for industrial waste-heat recovery (flue gas–air)
- Even-temperature cooling of power electronics and motor windings

**什么时候不用**

- Gravity-direction limits (weak capillary pumping against gravity)
- Temperature range limited by the fluid (water 0–200°C)
- Against-gravity, long-distance horizontal transport — capillary force cannot carry it, so use a pump-driven two-phase loop instead
- Where field repair is needed — once it leaks and fails it is essentially replace-only

### 容易混淆

- vs **tim**：TIMs "fill gaps to conduct heat (conduction)", heat pipes "move heat by phase change (convection + phase change)" — the division between "conducting" and "moving" in cooling.
- vs **vapor-chamber**：vapor chambers change phase "in a two-dimensional plane", heat pipes "along a one-dimensional line" — the flattened upgrade of the heat pipe.
- vs **thermosyphon**：a thermosyphon has no wick and returns liquid by gravity, so the condenser must be on top; it is structurally simple with large heat-transfer capacity and is common in waste-heat recovery. A heat pipe has a wick and works in any orientation but costs more to build. Most heat-pipe heat exchangers in waste-heat recovery are in fact thermosyphons or gravity-assisted heat pipes.

### 选择题

Why is a heat pipe's "conductivity a hundredfold that of copper"?
- A. Evacuating the tube removes thermal resistance
- B. The wick "pumps" the heat away
- C. The envelope is a superconducting material
- D. It relies on phase change: evaporation absorbs heat → vapor flows → condensation releases heat — latent heat far exceeds sensible heat, so "moving heat" beats "conducting heat"

答案: D

解析: Copper conducts by "electron transport" (conductivity 400 W/m·K); a heat pipe relies on "liquid evaporating to absorb heat → vapor flowing → condensing to release heat" — phase-change latent heat (2260 kJ/kg for water) far exceeds sensible heat; equivalent conductivity is 10 000–100 000 W/m·K — "moving heat" is a hundredfold more efficient than "conducting heat".

### 接下来学什么

- [[tim]] — interface material comparison
- [[vapor-chamber]] — vapor chamber comparison

### 来源

- Industry-standard practice (as of 2026-10)
