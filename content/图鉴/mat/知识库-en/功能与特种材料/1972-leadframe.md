## 1972. Leadframe

- id: `leadframe`
- 主题: `t7`

### 是什么

A leadframe is the metal skeleton of a chip package — the chip's feet and bed. It is a thin metal strip stamped or etched to shape: the die pad in the middle carries the chip, inner leads and outer leads extend around it, the chip is wire bonded to the inner leads, the molding compound encases chip, bonding wires and inner leads together, and the outer leads stay outside the package body for soldering. The material is mainly copper alloy: high-strength high-conductivity alloys such as C19400 and C7025 balance strength, conductivity and thermal expansion; there is also an iron-nickel controlled-expansion alloy grade whose thermal expansion is close to silicon, used where thermal matching is required. Processing has two routes, stamping and etching, and surfaces are plated with nickel, silver or palladium; supply is graded by package form, pin count and lead pitch.

### 别名

Leadframe, lead frame, package frame

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Leadframe: the metal skeleton inside a chip package"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Leadframe: the chip's feet and bed</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Cu-Fe alloy etched leads</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Wire-bond package carrier</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Etched or stamped inner and outer leads</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Leadframe: the metal skeleton inside a chip package</text></svg>
```

### 一句话

The chip's feet and bed — a stamped or etched metal skeleton carrying the inner and outer leads of a package.

### 演示注解

Figure note: Cu-Fe alloy etched leads.

### 正文分点

#### The triple duty of the skeleton

A leadframe does three jobs at once. The first is bed: the chip is bonded to the central die pad with conductive adhesive or solder, the pad must be flat, clean and plated for solderability, and only a chip sitting flat keeps the later bonding stable. The second is line: the inner leads are the landing points of the bonding wires, the outer leads carry the signal out, conductivity decides voltage drop and heating, and pin count decides how many routes can be brought out. The third is path: copper conducts heat well, the heat of the chip passes through the die pad and the frame into the board, and power devices even use the frame directly as a heat spreader. The three duties pull against each other — high conductivity wants pure copper, high strength wants alloying elements, low thermal expansion wants an iron-nickel system, and choosing the material is a balance struck among those curves.

#### The balance of copper alloys

Packagers mostly use copper alloy because copper satisfies conduction and heat conduction at once. C19400 belongs to the copper-iron system: iron precipitates in copper as a strengthener, strength steps up and conductivity stays in the higher band among copper alloys; C7025 belongs to the copper-nickel-silicon system: the nickel-silicon precipitates are finer, strength is higher and stress relaxation resistance is good, which suits fine-pitch, high-pin-count and thin packages. Alloying elements necessarily cost conductivity, and the denser the leads and the larger the current, the harder this compromise: the thin leads must not bend, yet voltage drop and heating must stay low. The iron-nickel controlled-expansion alloy takes another road, with a thermal expansion coefficient close to silicon so that large-area die attach warps little, at the price of much lower conductivity; it is used only where thermal matching matters.

#### Etching versus stamping

The two processing routes map to two levels of precision and cost. Stamping punches the leads and windows out of strip in a high-speed press with a die: it is efficient, cheap and fit for large volumes, but dies are expensive and slow to change, and lead pitch is limited by the die and by material springback, so fine pitch and complex outlines are hard. Etching goes by photolithography plus chemical dissolution: the strip is laminated with dry film, exposed and developed into a pattern, and the excess metal is dissolved in etchant; precision is set by the lithography, so very fine linewidth and odd shapes are possible without a die, which suits small volumes and high pin counts; the price is low material utilization, waste liquor to treat and lower efficiency than stamping. The pre-plating route puts the plating at the frame maker, so the packager skips a post-plating step — less pollution and fewer steps. Stable high-volume packages go by stamping, fine pitch and special outlines go by etching.

#### Surface plating and the evolution of packages

Surface treatment decides whether bonding and molding succeed. Frames usually leave the factory pre-plated with a nickel base and then silver or palladium: the nickel layer acts as a diffusion barrier, the silver layer is solderable and bondable, and the palladium layer resists oxidation and suits fine pitch and copper wire bonding. A plating too thin is eaten away during bonding and soldering and the strength becomes unstable; too thick and it adds cost and may hurt etch precision. The adhesion between molding compound and frame is also a metric — the lead root needs a locking feature, or delamination and bubbles appear during reflow. Package forms keep pushing the frame to evolve: from the four-sided leads of DIP and QFP, to the no-lead pads of QFN/DFN (the frame backside itself serving as the pad), to pre-molded and multi-row leadframes; pitch keeps tightening and frame thickness and etch precision follow it up.

### 使用场景

**什么时候用**

- Chip carrier for wire-bond packages (QFP/DIP/TO)
- Heat-spreading frame for power devices
- Discrete device and sensor packages
- QFN/DFN no-lead packages —— the frame backside itself serves as the pad
- Heat-spreading carrier for power MOS and IGBT discretes

**什么时候不用**

- Flip-chip packages —— the substrate and bump route
- Processors that need multilayer high-density wiring —— a frame is a single metal layer, a substrate fits better
- Wafer-level packaging (WLCSP) —— bumps and wiring are made directly on the wafer, no frame needed

### 容易混淆

- vs **bonding-wire**：The bonding wire is the conductor between chip and frame (connection), the frame is the chip's carrier and leads (skeleton) —— a line versus a bed.
- vs **ic-substrate**：A substrate is the high-density base for a chip (flip chip, multilayer), a frame is the metal leads of a traditional wire-bond package —— the substrate route versus the frame route.
- vs **emc**：Molding compound is the resin body that encloses chip and frame, the leadframe is the metal skeleton being enclosed —— meat and bone: the frame carries, conducts and spreads heat, the molding compound insulates, keeps moisture out and protects mechanically, and the two are used as a pair.

### 选择题

Why is a leadframe made of copper alloy?
- A. The frame is a copper alloy metal skeleton —— carrying, conducting and spreading heat at once
- B. The frame is a plastic base
- C. The frame uses no metal
- D. The frame is only used for flip chip

答案: A

解析: Copper conducts electricity and heat well (leads and heat spreading), iron-nickel raises strength and matches thermal expansion (the chip does not warp) —— the C194 class of alloys is the balance point of conduction plus carrying.

### 接下来学什么

- [[bonding-wire]] —— bonding wire comparison
- [[ic-substrate]] —— IC substrate comparison

### 来源

- Industry consensus (as of 2026-11)
