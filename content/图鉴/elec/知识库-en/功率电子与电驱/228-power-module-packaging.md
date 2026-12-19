## 228. Power Module Packaging

- id: `power-module-packaging`
- 主题: `t2`

### 你可能会说

> That black box with a cooling base inside the e-drive — how is it different from ordinary chip packaging?

### 是什么
Power module packaging is the packaging system that integrates multiple power chips and companion diodes onto a ceramic substrate and solders it to a heat-spreading baseplate (DBC ceramic substrate, aluminium bond wires or copper clips, silicone potting, baseplate). It exists because power devices carry amperes to hundreds of amperes and dissipate watts to kilowatts — an ordinary plastic package's leads and heat path cannot cope: current needs a low-inductance low-resistance path, heat needs a low-thermal-resistance path, and both requirements rebuild the package.

### 别名
Power module、IGBT/SiC module、DBC packaging、Power packaging system

### 正文分点
#### Principle
Three structural elements define the difference from chip packaging: (1) the DBC substrate (direct-bonded copper on ceramic — the ceramic insulates, the copper conducts current and heat), with chips soldered directly to the copper so current paths are short and parasitic inductance low (low inductance directly suppresses turn-off voltage spikes); (2) the interconnect — aluminium wire bonding giving way to copper clips (leadless single-face pressing, higher current capability and longer life); (3) the baseplate — all loss conducts through it to the liquid-cooled plate, and the thermal-resistance chain (see [[power-thermal-design]]) starts here. The package also provisions drive and current-sense interfaces.

One level down, the package solves three problems at once. Current: chip current must be routed through the interconnect to the terminals; the larger the loop area, the larger the parasitic inductance, and the higher the spike the current slew rate drives across it at turn-off — low-inductance design essentially keeps the outbound and return paths close together. Heat: all loss is generated in the chips and can only be carried out through the die-attach layer, ceramic substrate, baseplate and interface material in series; any void or ageing raises the resistance of the whole chain. Insulation: the chips sit at hundreds of volts while the baseplate is tied to the cooling circuit, and the ceramic layer is the only barrier — ceramic thickness, field concentration at copper edges and potting bubbles all affect insulation and partial-discharge behaviour.

The three problems pull against each other: thicker copper lowers resistance and spreads heat but increases thermal-expansion mismatch stress; thicker ceramic insulates better but adds thermal resistance; thicker bond wires carry more current but their heels fatigue sooner. Package design is a balance among these constraints.

#### What it does
Integrating six switches plus six freewheeling diodes into a three-phase bridge module is the standard e-drive form (see [[traction-inverter]]); module form lets a device vendor's process accumulation (bonding, potting, qualification) become reusable parts for car makers. SiC modules push further — lower inductance demands and higher junction-temperature tolerance (see [[sic-mosfet]]).

On the interface side, automotive modules build in four functions: power terminals, drive terminals (see [[gate-driver-ic]]), temperature sensing bonded to the ceramic substrate (which measures internal module temperature, not die junction temperature), and a current-sensing channel (see [[current-sensing]]). Forms range from standard modules to custom modules to double-sided cooled modules — the more modular the part, the simpler assembly for the car maker and the less freedom to switch suppliers.

#### Key metrics and typical magnitudes
Voltage class follows the vehicle platform: 400V platforms mainly use 650V or 750V devices, 800V platforms use 1200V or even 1700V devices (industry practice, subject to device datasheets; see [[igbt]], [[sic-mosfet]]). Module insulation withstand adds qualification margin on top and is usually tested at kV level for dielectric strength and partial discharge (indicative; test conditions per datasheet and technical agreement).

Current and parasitic inductance: a single module carries hundreds of amperes (typical magnitude, varying with chip count and cooling), and the internal terminal-to-chip loop is typically in the tens of nanohenries, with low-inductance designs reaching a few nanohenries (typical magnitude, indicative). At hundreds of amperes and a turn-off edge of tens of nanoseconds, a few nanohenries means tens of volts of spike — SiC switches faster and is more sensitive, so modules tend to use laminated busbars and tighter layouts (see [[sic-mosfet]]).

Thermal resistance and life: junction-to-case thermal resistance per chip is commonly in the sub-1 K/W range (indicative), and maximum junction temperature is commonly 150°C to 175°C (device rating, indicative). Life is qualified on two bases — power cycling for bond wires and die attach, temperature cycling for substrate solder and housing; automotive modules call for tens of thousands to over a hundred thousand cycles (indicative, depending on temperature swing and test conditions).

#### Structure and process window
The substrate is the module's foundation, and DBC dominates: copper foil eutectically bonded to ceramic at high temperature, with the ceramic insulating and the copper conducting heat. Ceramic material sets performance and cost — alumina is cheap and mature but a mediocre heat conductor, aluminium nitride conducts heat well but is brittle and expensive, and silicon nitride has good strength and toughness for high reliability and harsh temperature cycling (material constants per supplier handbooks, typical magnitude); AMB (active metal brazing) substrates have thicker copper and stronger current and power-cycling capability, for high-current and SiC modules. Die attach is also changing: solder is mature but its layer fatigues and voids raise junction temperature; silver sintering forms a porous silver layer with better heat conduction and fatigue resistance at the cost of a narrower process window; copper sintering is still in production introduction (indicative).

Chip-top interconnect comes in three tiers: aluminium bond wires are the most mature and cheapest but limited in diameter and life; copper wires carry more current, with copper oxidation and chip surface metallisation as the difficulties; copper clips join the chip to the substrate copper with a solid copper piece — large cross-section, low parasitic inductance, long power-cycling life — at the cost of more complex forming, soldering or sintering and stress control; the module's number-one failure mechanism revolves around this chain. Potting is mainly silicone gel (soft, low stress, moisture-blocking, with the housing carrying load); epoxy is harder and more sealed but transmits stress into the chips; baseplates run from copper to aluminium silicon carbide, with baseplate-free designs too. The process window is essentially "few voids, low stress, few bubbles": soldering profiles and vacuum control voiding, bonding controls ultrasonic power and force, potting is vacuum degassed (indicative).

#### Key metrics or failure modes
Four anchors: parasitic inductance (turn-off spike and oscillation), thermal resistance (junction-temperature margin), power-cycling endurance (fatigue of bond wires and solder layers under large temperature swings — the module's number-one failure mechanism), and insulation withstand. The classic field case: bond-wire lift-off — "module fails after tens of thousands of power cycles", teardown showing wires peeled from chip surfaces; copper clips exist precisely to answer this.

Failure is a chain: cyclic load makes the interconnect expand and contract repeatedly, solder layers crack and void, bond-wire heels develop micro-cracks, thermal resistance and on-state voltage creep up, junction temperature rises at the same load and ageing accelerates — in the field a trend appears first, and an open or short circuit later. The three typical failures each have signatures: bond-wire lift-off shows a sudden drop in current capability or an outright open circuit; solder fatigue shows rising thermal resistance and local overheating, and in severe cases chip-to-substrate separation; substrate and insulation failure shows falling insulation resistance or dielectric breakdown, triggered by ceramic cracks, field concentration at copper edges or partial discharge in potting bubbles.

#### Quality and failure criteria
Criteria and methods map one to one: on-state voltage and thermal resistance allow trend monitoring without disassembly; scanning acoustic microscopy images solder delamination and voids, X-ray shows solder and bonds; insulation resistance and partial-discharge tests cover insulation; seal and condensation tests cover the housing. The actual limits follow device datasheets and vehicle technical agreements, and module makers and car makers may apply different pass/fail rules.

Qualification has two parts: screening and type approval (high-temperature reverse bias, high-temperature gate bias, power cycling, temperature cycling, vibration and mechanical shock — screening process defects before shipment), and life validation (converting the mission profile into actual cycles and temperature swings; see [[vibration-fatigue]]). The module is only one link in the thermal chain: junction temperature is set by internal thermal resistance and external cooling together, external cooling belongs to [[power-thermal-design]], and protection strategy once installed belongs to [[traction-inverter]].

#### When not to use it
Small-power circuits are better served by discrete devices (TO packages etc.) — more flexible and cheaper; modules suit high-current, high-integration, consistency-critical main power stages — never a custom module for a few watts.

The other misuse is treating the module as "bigger is better": current capability comes from paralleling chips, and the more chips, the larger the cost and volume, with busbars, capacitors and cooling scaled up too; at low-to-mid power, paralleled discretes or a single device are more economic and easier to isolate on fault. Conversely, not every high-power case should be custom: standard modules have a mature supply chain and qualification data, while custom development takes longer and cannot be amortised at low volume — validate topology and thermal design on standard parts first, then decide on customisation.

#### Boundary
This card covers power module packaging itself: why it is packaged this way, key parameters and magnitudes, substrate and interconnect processes, the failure chain and its criteria. Device physics belongs to [[igbt]], [[sic-mosfet]] and [[power-diode]]; gate drive to [[gate-driver-ic]]; system-level thermal design to [[power-thermal-design]]; inverter modulation and protection to [[traction-inverter]]; chip-level packaging (moulding, leads, signal integrity) to [[ic-packaging]]; advanced packaging to [[advanced-packaging]]; e-drive assembly layout to [[edrive-integration]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Power module layer stack: power chips and diodes, DBC ceramic substrate (copper-ceramic-copper), baseplate, liquid-cooled plate; chips interconnected by bond wires or copper clips, with parasitic inductance and power-cycling lifetime annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Power module: packaging rebuilt for current and heat</text>
  <rect x="60" y="42" width="180" height="26" rx="4" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="150" y="59" font-size="12" fill="var(--text-2)" text-anchor="middle">power chips + diodes</text>
  <g stroke="var(--gray-4)" stroke-width="1.5">
    <path d="M 80 68 q 0 10 0 12 M 120 68 q 0 10 0 12 M 160 68 q 0 10 0 12 M 200 68 q 0 10 0 12"/>
  </g>
  <text x="235" y="76" font-size="12" fill="var(--text-2)">bond wires / copper clips</text>
  <rect x="60" y="80" width="180" height="10" rx="2" fill="var(--brand)" opacity="0.35"/>
  <rect x="60" y="90" width="180" height="10" rx="2" fill="var(--surface)" stroke="var(--border)"/>
  <rect x="60" y="100" width="180" height="10" rx="2" fill="var(--brand)" opacity="0.35"/>
  <text x="228.4" y="99" font-size="12" fill="var(--text-2)">DBC: copper-ceramic-copper</text>
  <rect x="60" y="112" width="180" height="22" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="150" y="127" font-size="12" fill="var(--text-2)" text-anchor="middle">baseplate</text>
  <rect x="60" y="136" width="180" height="22" rx="4" fill="var(--surface)" stroke="var(--gray-4)"/>
  <text x="150" y="151" font-size="12" fill="var(--text-2)" text-anchor="middle">liquid-cooled plate · coolant</text>
  <path d="M 150 68 v 88" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="158" y="166" font-size="12" fill="var(--text-2)">heat flow ↓</text>
  <text x="200" y="192" font-size="12" fill="var(--text-2)" text-anchor="middle">inductance → spikes; power cycling → bond fatigue</text>
</svg>
```

### 一句话
Power modules rebuild the current and heat paths with DBC substrates, bond wires and baseplates — "low inductance" and "low thermal resistance" are its two lifelines, setting it apart from any chip package.

### 使用场景
**什么时候用**
- Main power stages of traction inverters and high-power OBCs
- Core devices needing consistency qualification and reuse across programs
- SiC main switches in module form (low inductance, high junction temperature)
- 800V high-power e-drives — double-sided cooled modules offer lower thermal resistance and higher power density

**什么时候不用**
- Small-power discrete circuits — TO packages are more flexible
- Prototyping and fast iteration — discretes change faster
- Low-volume programs with custom terminals and layout — development and certification cost cannot be amortised
- Auxiliary circuits at tens to a hundred watts with natural convection — a module is over-design

### 主线位置
当前: 4
标题: Power chain: battery to wheels
说明: Module packaging belongs to integration and cooling — it defines device-level current and heat paths

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Chip packaging**：plastic packages serve signals; power modules serve amperes and hundred-watt heat (see [[ic-packaging]]) — two packaging worlds.
- vs **DBC substrate vs PCB**：PCB copper carries a few amps; DBC copper carries tens to hundreds of amps while also insulating — different material systems.
- vs **Bond wires vs copper clips**：aluminium wires are cheap and mature with limited power-cycling life; copper clips carry more current, last longer, and raise process difficulty — the module's top failure mechanism revolves around them.
- vs **AMB vs DBC substrate**：both are copper-on-ceramic; DBC relies on eutectic bonding and is cheaper; AMB uses active metal brazing, has thicker copper and stronger power-cycling capability — do not quote them as the same substrate.

### 选择题
An e-drive module fails after long alternating-load service; teardown shows bond wires lifted from chip surfaces. The mechanism and improvement?
- A. Insulation breakdown — thicken the potting
- B. Power-cycling endurance exhausted — thermal fatigue of the interconnect; move to copper clips or other longer-life interconnects
- C. Voltage spikes — increase gate resistance
- D. Coolant leak
答案: B
解析: "Alternating load + lifted wires" is classic power-cycle thermal fatigue — repeated expansion and contraction peels the interconnect; copper clips (single-face interconnect) are the industry's mainstream answer. A/C/D have no causal path to wire lift-off.

### 接下来学什么
- [[power-thermal-design]] —— how the thermal chain is computed from the baseplate down
- [[traction-inverter]] —— the module's stage
- [[vibration-fatigue]] —— the reliability view of solder-layer fatigue
- [[sic-mosfet]] —— why SiC is more sensitive to package parasitic inductance

### 来源
- Power module packaging textbook (name reference)
- Automotive power module reliability white paper (name reference)
