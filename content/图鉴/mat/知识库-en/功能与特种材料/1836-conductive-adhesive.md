## 1836. Conductive Adhesive (ICA)

- id: `conductive-adhesive`
- 主题: `t7`

### 是什么
Conductive adhesive is a polymer adhesive filled with conductive filler such as silver powder——low-temperature bonding and conduction in one, the connection material for heterogeneous integration. It has three parts: a resin matrix (epoxy, silicone or acrylic systems) for bonding and environmental resistance, a conductive filler (mostly silver flakes, also silver-coated copper, nickel or carbon systems) for conduction, and curing agents, coupling agents and rheology additives for process control. Unlike the metallurgical joint of solder, it builds a conductive path by filler particles touching each other, so resistance is one order higher and heat resistance is limited by the resin——in exchange it gets low-temperature curing and compatibility with heat-sensitive parts and flexible substrates. Common forms are one- or two-part adhesives, conductive adhesive films, and anisotropic conductive film (ACF) in roll form.

### 别名
Isotropic conductive adhesive (ICA), anisotropic conductive film (ACF), silver glue

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Conductive adhesive: once the silver volume fraction passes the 15%–25% percolation threshold, particle contacts connect into a conductive network; ACF micron conductive particles conduct up-down and stay insulated left-right after bonding along Z only; 150℃ low-temperature curing serves heat-sensitive parts and flexible packaging"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Conductive adhesive: low-temp bond + conduction</text><rect x="14" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Percolation 15%–25%</text><rect x="30" y="58" width="70" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="46" cy="72" r="3.5" fill="var(--text-3)"/><circle cx="72" cy="84" r="3.5" fill="var(--text-3)"/><circle cx="52" cy="90" r="3.5" fill="var(--text-3)"/><text x="65" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">No path·off</text><rect x="114" y="58" width="70" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><circle cx="124" cy="78" r="3.5" fill="var(--brand)"/><line x1="128" y1="76" x2="138" y2="70" stroke="var(--brand)" stroke-width="1.2"/><circle cx="142" cy="68" r="3.5" fill="var(--brand)"/><line x1="146" y1="71" x2="154" y2="82" stroke="var(--brand)" stroke-width="1.2"/><circle cx="158" cy="85" r="3.5" fill="var(--brand)"/><line x1="162" y1="82" x2="172" y2="74" stroke="var(--brand)" stroke-width="1.2"/><circle cx="175" cy="72" r="3.5" fill="var(--brand)"/><text x="157" y="112" text-anchor="middle" font-size="12" fill="var(--brand)">Contacts·on</text><text x="104" y="134" text-anchor="middle" font-size="12" fill="var(--text-3)">More Ag, less resin——R vs solder</text><rect x="206" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">ACF: Z on · X-Y off</text><rect x="246" y="58" width="100" height="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="296" y="69" text-anchor="middle" font-size="12" fill="var(--text-2)">Chip</text><rect x="246" y="76" width="100" height="26" fill="var(--surface)" stroke="var(--brand)" stroke-width="1"/><line x1="266" y1="58" x2="266" y2="116" stroke="var(--brand)" stroke-width="1.2"/><line x1="296" y1="58" x2="296" y2="116" stroke="var(--brand)" stroke-width="1.2"/><line x1="326" y1="58" x2="326" y2="116" stroke="var(--brand)" stroke-width="1.2"/><circle cx="266" cy="89" r="3.5" fill="var(--brand)"/><circle cx="296" cy="89" r="3.5" fill="var(--brand)"/><circle cx="326" cy="89" r="3.5" fill="var(--brand)"/><rect x="246" y="102" width="100" height="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="296" y="113" text-anchor="middle" font-size="12" fill="var(--text-2)">Substrate</text><text x="293.5" y="148" text-anchor="middle" font-size="12" fill="var(--text-3)">Particles in Z only——no solder flip</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-2)">Cures at ~150℃——for heat-sensitive parts</text><text x="200" y="182" text-anchor="middle" font-size="12" fill="var(--text-3)">Roles: LED, fingerprint module, COG/COF display driver, FPC</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Higher R buys low-T——polymer route for flexible joins</text></svg>
```

### 一句话
Once the silver volume fraction passes the 15%–25% percolation threshold, 'silver flake contacts + resin bridges' form a conductive network——resistance is one order higher than solder, in exchange for curing at around 150℃; ACF goes further, packing conductive particles only in Z, so after bonding it is 'connected up-down, insulated left-right', a solder-free interconnect for display driver chips.

### 演示注解
Figure note: the left box contrasts before and after the percolation threshold——gray dots are isolated silver flakes, the brand-colored chain is the contact network; the right box is an ACF bonding cross-section——brand-colored vertical lines pass through chip and substrate along Z, while the horizontal direction stays insulating.

### 正文分点
#### The conductive design of the percolation threshold
Once the silver volume fraction passes about 15%–25% (the percolation threshold), particles touch and form a conductive network——conduction and bond strength trade off (more silver, less resin); the hybrid mechanism of 'silver flake contacts + resin bridges' leaves resistance one order higher than solder——good enough, not universal. In engineering the formula is parked just above the threshold: paths guaranteed, bond strength kept. Silver flakes are more effective than spherical powder: flat particles make area contact and overlap more readily, giving lower resistance at the same volume fraction, and cure shrinkage presses them tighter. The price is that the silver price is written straight into cost, hence the tiered substitutes of silver-coated copper, nickel and carbon systems.

#### Low-temperature connection is its job definition
Curing is around 150℃——flexible substrates, optical elements and infrared detectors that cannot take the heat use it (solder needs 200℃+); LED packaging, PV ribbon bonding, fingerprint modules——every place where heat-sensitive parts cannot be soldered is its territory. Its value is not how well it conducts but its process window: solder reflow bakes the whole board far hotter, which heat-sensitive chips, lens modules and already-packaged devices cannot take; conductive adhesive presses the joining temperature down to the low hundreds of degrees, and works with dispensing, printing and preforming, fitting automated lines. Cure time counts too: fast-cure formulas finish in minutes, slow ones queue for the oven.

#### The anisotropic magic of ACF
The conductive particles are only micron-sized and only along Z——after alignment and bonding it is 'connected up-down, insulated left-right', and fine-pitch flip chips connect without solder——the standard process for COG/COF packaging (display driver chips) and FPC connection. In principle it splits conduction and insulation into two directions: during bonding the conductive particles in the film are trapped between pads and form a path along the thickness, while the film itself does not conduct in-plane, so fine-pitch pads do not short. Bonding temperature, pressure and time must match together——too little pressure leaves contact resistance high, too much crushes the pads. ACF is therefore a craft that packages material and process window as one.

#### Filler systems and reliability
Formulating conductive adhesive is a balancing art of trading silver for performance. Silver flakes conduct best and cost most; silver-coated copper powder uses a copper core with a silver shell, cheaper, but under high temperature and humidity the copper oxidizes and contact resistance creeps up; nickel powder is cheap and corrosion-resistant but resistance is a grade higher; carbon fillers are cheapest and only fit antistatic and low-end conduction. Reliability has two old problems: under humidity plus bias, silver migrates electrochemically and dendrites grow into a short; silver surfaces blacken with sulfur and contact resistance rises. Selection must state the current class, damp-heat life and sulfur exposure, not just initial resistance.

### 使用场景
**什么时候用**

- Bonding of heat-sensitive parts (LED, camera, optical devices), flexible circuit connection (ACF)
- Low-temperature assembly, fatigue- and vibration-resistant joints, flux-free environmentally friendly processes
- Chip-to-substrate interconnect in camera modules and fingerprint modules——thinning and low temperature at once

**什么时候不用**

- High-current power devices——higher resistance means more heat; use solder/sintered silver
- Long-term high-temperature service——the polymer matrix has limited heat resistance
- Solder joints needing repair and rework——hard to take apart after cure, solder can be reflowed
- Long-term damp heat plus bias——silver migration risk must be assessed separately

### 容易混淆
- vs **sac305**：a generational division of labor between two interconnect materials——solder joins metallurgically (low resistance, reworkable, high heat resistance), conductive adhesive joins by polymer (low temperature, lead-free, flexible); 'temperature window and current class' decide who goes on.
- vs **silver-paste**：the boundary between silver paste and conductive adhesive——silver paste sinters into a conductor film (electrodes, PV gridlines), conductive adhesive cures into an 'adhesive layer that also conducts'; one makes electrodes, the other makes connections.
- vs **sintered-silver**：both are silver-based low-temperature interconnects——conductive adhesive 'sticks' silver powder with cured resin, so the joint layer carries much polymer and its thermal and heat limits are constrained; sintered silver sinters particles into metallic bonds above 200℃, with thermal and heat resistance close to solder, at the cost of higher pressure, temperature and cost. Power modules choose sintered silver, small heat-sensitive parts choose conductive adhesive.

### 选择题
Interconnecting an infrared detector chip (which cannot survive 200℃) with a ceramic substrate——why use conductive adhesive instead of solder?
- A. Conductive adhesive is cheaper
- B. Conductive adhesive conducts heat better
- C. Solder does not conduct
- D. Solder reflow temperature (about 217–250℃) exceeds the chip's heat limit——conductive adhesive cures at the 150℃ level to complete the joint; the 'temperature window' is the hard constraint

答案: D

解析: The first question in choosing an interconnect material is how hot the workpiece can take——the thermal budget of photonic and detector chips is far below a solder reflow profile; conductive adhesive pays slightly higher resistance for a low-temperature process, the classic case of material division of labor in advanced packaging.

### 接下来学什么
- [[sac305]] —— the metallurgical joint reference
- [[silver-paste]] —— another post of silver-based materials

### 来源
- Conductive adhesive and ACF interconnect processes are common industry practice (as of 2026-10)
