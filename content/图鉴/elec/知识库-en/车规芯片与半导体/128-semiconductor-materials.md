## 128. Semiconductor Materials

- id: `semiconductor-materials`
- 主题: `t1`

### 你可能会说

> Silicon carbide and gallium nitride are in every headline — what exactly do they beat silicon at?

### 是什么
Semiconductor materials are the physical foundation of devices: silicon (Si) remains the mainstream, while wide-bandgap materials such as silicon carbide (SiC) and gallium nitride (GaN) are rapidly taking power and high-frequency territory. They matter because a device's voltage, temperature and switching-frequency ceilings are set first by material properties — circuit design cannot move a ceiling the material fixed.

It is also the starting point of a material-device-packaging chain: the material fixes the physical ceiling, the device structure decides how much of it is used, and packaging and cooling decide what is actually delivered — of the three links, only the material one cannot be repaired if chosen wrong.

### 别名
Wide-bandgap semiconductors、Wide-gap semiconductors、Third-generation semiconductors、SiC/GaN materials、Power semiconductor materials、Semiconductor material families

### 正文分点
#### Principle
The decisive parameter is the bandgap (the energy an electron needs to jump from valence to conduction band): silicon about 1.1 electron-volts, SiC about 3.2, GaN about 3.4. A wide bandgap means higher breakdown voltage (for the same risk margin the device can be made thinner — thin means low resistance), higher temperature tolerance (intrinsic carriers stay controlled to higher temperatures) and stronger critical field. SiC additionally conducts heat well, easing the thermal burden; GaN's high electron mobility enables faster switching. These are material-level physical advantages — process effort cannot create them.

Look at the band structure: the larger the energy gap between valence and conduction bands, the more energy an electron needs to break free, and the more slowly the intrinsic carrier concentration rises with temperature (silicon roughly doubles for every 10°C rise — order of magnitude, indicative). Doping keeps intrinsic carriers suppressed, but once temperature is high enough that the intrinsic concentration approaches the doping level the device can no longer turn off — that is the materials-level explanation of temperature tolerance.

Voltage rating and conduction loss are a trade-off: higher voltage needs a thicker, lightly doped drift region, and thick means more resistance. Theory says the specific on-resistance of the drift region scales with the inverse cube of the critical field at a fixed breakdown voltage (semiconductor-textbook result): an 8–10× higher critical field can give more than two orders of magnitude lower ideal specific on-resistance (indicative — a real device also pays channel, packaging and interconnect resistance). That is the first-principles reason SiC delivers higher efficiency and smaller volume in 800V e-drives.

The rest are supporting actors: SiC's thermal conductivity is about 2–3× that of silicon (typical magnitude), giving a lower junction temperature at equal loss; GaN's two-dimensional electron gas has high mobility and suits high frequency; SiC's MOSFET channel mobility is depressed by roughly an order of magnitude by interface traps (typical magnitude), one reason its on-resistance struggles to reach the theoretical value.

#### Material families and their roles
Sorted by how far each is from maturity, four tiers. Silicon is the most mature with the most complete supply chain, carrying logic, analog, MCU and mid/low-voltage power devices (IGBT substrates are still silicon). Among compound semiconductors, SiC and GaN are the current stars moving into vehicles; GaAs and InP mainly serve optical communications and RF, with small automotive volume; ultra-wide-bandgap materials (gallium oxide, aluminium nitride, diamond) offer higher theoretical figures of merit, but their substrates and epitaxy sit between the lab and early volume production, with no automotive-qualification timetable (per current public information). On the substrate side there is SOI (silicon-on-insulator), which buries an oxide layer inside the wafer to isolate device from substrate, used for high-voltage isolation and high-temperature circuits — structural engineering on silicon rather than a material change.

#### What it does
Silicon: all logic, MCU, analog chips and mid/low-voltage power devices (IGBT substrates are still silicon). SiC: high-voltage high-frequency switches above 600V — traction-inverter main switches, on-board chargers. GaN: fast switching at mid/low voltage — OBC PFC stages, high-frequency DC-DC. The selection logic in one line: the higher the voltage and frequency, and the closer to silicon's limits, the bigger the wide-bandgap payoff.

In the vehicle, the 800V platform turns SiC from an option into a necessity: silicon IGBTs are tight on both switching and conduction loss at 800V; on 400V platforms silicon and SiC can be mixed — SiC in the main inverter for efficiency, silicon in auxiliary drives and low-voltage loads for cost. GaN's voltage class today is mostly 650V and below (typical magnitude); its main ground is OBC, DC-DC and high-frequency low-power conversion on 400V platforms, while the 800V main switch remains SiC territory. Material choice is not 'the wider the bandgap the better' — it is the optimum where the voltage, frequency and cost lines cross.

#### Key metrics and typical magnitudes
Three materials side by side (typical values near room temperature, varying with crystal polytype, doping and temperature — literature values differ): bandgap about 1.1 eV for silicon, 3.2 eV for SiC, 3.4 eV for GaN; critical field about 0.3 MV/cm for silicon and 8–10× that for SiC and GaN; thermal conductivity about 150 W/(m·K) for silicon and 400 W/(m·K) for SiC, while GaN is not much better than silicon and sheds heat mainly through its substrate; electron mobility about 1400 cm²/(V·s) for silicon, with GaN's two-dimensional electron gas the highest. Feed these into Baliga's figure of merit (εμEc³, how low a specific on-resistance is achievable at a given voltage): GaN beats SiC, and SiC beats silicon by a wide margin — but the figure of merit only governs theory; cost, reliability data and packaging are the three tickets to production.

#### Key metrics or failure modes
Four anchors: voltage capability (critical field sets device thickness and on-resistance at a given rating), thermal conductivity (sets the cooling burden), electron mobility (sets the switching-speed ceiling), and cost with yield (SiC crystal growth is hard; unit cost still exceeds silicon — its main shortcoming). Typical failure scene: porting a silicon-IGBT design habit straight onto a SiC platform mismatches the switching oscillation behavior and breaks the gate-drive design — "the material changed, so the surrounding design discipline must change too".

Material defects become device failure mechanisms — this is the seam between the materials card and the device cards. Micropipes in SiC substrates cause breakdown directly; basal plane dislocations (BPD) and stacking faults (SF) expand during forward conduction and raise the body-diode forward drop — the industry calls it bipolar degradation, a SiC-specific long-term reliability issue. SiC gate oxide has another hazard: many interface traps make threshold voltage drift under bias and temperature (BTI), and time-dependent dielectric breakdown (TDDB) must be assessed at the actual gate voltage and temperature. On the GaN side there is dynamic on-resistance: trapped charge cannot release fast enough, so on-resistance rises temporarily — current collapse.

System-level failures are amplified by material properties: SiC's short-circuit withstand time is about an order of magnitude shorter than a silicon IGBT's (typical magnitude, refer to the device datasheet), so the driver needs faster desaturation detection; faster switching brings higher dv/dt and di/dt, forcing re-evaluation of motor insulation, shaft currents and EMI (see [[traction-inverter]] and [[emc-overview]]). Mistaking material parameters for measured device capability is the most common selection error.

Automotive qualification asks materials for consistency, not best-case values: defect density and doping uniformity must be recorded wafer by wafer, and incoming material must trace back to crystal ingot and epitaxy lot (see [[incoming-quality]]); high-temperature wafer test screens out dies with parameter drift (see [[reliability-testing]]). Material-level inconsistency is amplified at device level into lot-wide failures.

#### From crystal to device: how a material becomes a wafer
Silicon's route is mature: electronic-grade polysilicon is purified to the 9N level, pulled into single crystal by the Czochralski (CZ) method, then sliced, lapped and polished into wafers — 300mm mainstream for logic and analog, while high-voltage power devices use float-zone (FZ) crystals for high-resistivity thick layers. SiC is entirely different: physical vapour transport (PVT) sublimates SiC powder and grows it on a seed crystal at one to two orders of magnitude slower than silicon (typical magnitude), with more defects and difficult slicing, grinding and polishing — hence expensive, small substrates: shipments are mainly 150mm, with 200mm being introduced (per vendors' public roadmaps). GaN has no commercially viable large free-standing substrate; the mainstream is epitaxy on silicon or SiC substrates — GaN-on-Si is cheap but thermally limited, GaN-on-SiC conducts heat well but costs more and is mostly used for RF. Epitaxial layers are grown on top, and the device's active region actually lives in the epi: thickness and doping set voltage, defect density and surface roughness set yield — "is this SiC device good" must be split into substrate, epitaxy, device process and packaging.

#### Process window and design support
Change the material and both the process window and the surrounding design must change. SiC MOSFETs need dedicated gate drivers: turn-on is typically 15–18V and turn-off uses a negative rail (typical practice about −3 to −5V, indicative) to prevent spurious turn-on, while gate resistance and active Miller clamping are re-tuned for higher dv/dt; short-circuit protection must be faster, and soft turn-off with desaturation detection cannot be copied from a silicon platform. On the device side everything hangs on the gate oxide: gate-oxide annealing and interface passivation set threshold-voltage stability and channel mobility — each vendor's core know-how. Packaging uses high-temperature solder, silver sintering and low-thermal-resistance substrates to actually unlock SiC's high-temperature capability (see [[power-module-packaging]]).

#### When not to use it
Low-voltage, low-frequency, cost-sensitive applications keep silicon — the wide-bandgap premium buys nothing there; signal-processing chips (MCU, SoC, analog) do not need wide bandgaps either — their bottlenecks are not voltage or temperature.

Two more common mismatches: treating SiC as a universal upgrade and forcing it into low-voltage low-power auxiliary supplies, where cost multiplies while the benefit is invisible; pushing GaN straight onto an 800V main switch — the device voltage class, gate drive and protection are not ready yet (per current public information). The bottom line: ask first whether the benefit covers the premium, then whether the supply chain can last ten years.

#### Boundaries
This card covers only the physical properties of semiconductor materials, their automotive division of labour and material-selection logic. Device structures and switching behaviour belong to [[sic-mosfet]], [[gan-device]] and [[igbt]]; process nodes to [[chip-process-nodes]]; packaging to [[ic-packaging]], [[advanced-packaging]] and [[power-module-packaging]]; automotive qualification to [[aec-q100]] and failure physics to [[chip-failure-mechanisms]]; power-circuit applications to [[traction-inverter]] and [[onboard-charger]]; thermal design to [[power-thermal-design]]; supply and capacity to [[chip-supply-chain]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three materials compared as bars: Si, SiC, GaN in rising bandgap, with voltage and temperature tolerance rising accordingly, annotated with their home grounds — silicon for logic and mid-low voltage, SiC for high-voltage high-frequency, GaN for high-frequency mid-low voltage">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Bandgap sets the ceiling</text>
  <g>
    <rect x="70" y="140" width="70" height="50" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="105" y="170" font-size="12" fill="var(--text-2)" text-anchor="middle">Si</text>
    <text x="105" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">logic · mid/low V</text>
  </g>
  <g>
    <rect x="170" y="80" width="70" height="110" rx="5" fill="var(--brand)" opacity="0.35" stroke="var(--brand)"/>
    <text x="205" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">SiC</text>
    <text x="205" y="192" font-size="12" fill="var(--text-2)" text-anchor="middle">high V · e-drive</text>
  </g>
  <g>
    <rect x="270" y="66" width="70" height="124" rx="5" fill="var(--brand)" opacity="0.5" stroke="var(--brand)"/>
    <text x="305" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">GaN</text>
    <text x="305" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">high f · mid/low V</text>
  </g>
  <line x1="40" y1="190" x2="360" y2="190" stroke="var(--gray-4)"/>
  <text x="40" y="60" font-size="12" fill="var(--text-2)">bandgap↑</text>
  <text x="40" y="74" font-size="12" fill="var(--text-2)">voltage↑</text>
  <text x="40" y="88" font-size="12" fill="var(--text-2)">temperature↑</text>
  <path d="M 56 186 L 56 60" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <path d="M 52 64 L 56 56 L 60 64" fill="none" stroke="var(--gray-4)"/>
</svg>
```

### 一句话
Bandgap width is the ceiling the material sets: wider means higher voltage, temperature and frequency tolerance — the SiC and GaN premium buys exactly that physical headroom.

### 使用场景
**什么时候用**
- Material decisions for high-voltage high-frequency switches in e-drive and charging
- Explaining why SiC inverters run more efficiently in less volume
- Cost-benefit assessment of wide-bandgap adoption
- Reviewing power-device datasheets: separating the material ceiling from the losses packaging and gate drive impose
- Setting separate power-device roadmaps for 800V and 400V platforms
- Judging whether a wide-bandgap programme's cost bottleneck is substrate, epitaxy or packaging

**什么时候不用**
- Low-voltage, low-frequency, cost-sensitive circuits — silicon stays first choice
- MCU, SoC and analog chips — their bottlenecks are not voltage or temperature
- Porting silicon drive-design habits onto SiC platforms unmodified
- Taking theoretical figures of merit as measured device values when calculating loss and temperature rise
- Using material parameters to explain failures at packaging, drive or system level

### 主线位置
当前: 2
标题: Chips from requirement to vehicle
说明: Materials are the bottom layer of design and manufacturing — they set the device's physical limits

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Process nodes**：nodes are miniaturization progress on one material; changing material (Si→SiC) is a physical-layer generational leap — different dimensions (see [[chip-process-nodes]]).
- vs **SiC vs GaN roles**：SiC dominates high voltage (above 600V), GaN dominates fast switching at mid/low voltage; "wide bandgap is all the same" is the common over-simplification.
- vs **IGBT vs MOSFET**：those are device structures; this card is about the material carrying them — one material hosts different structures.
- vs **Packaging and substrate materials**：this card covers the semiconductor material of the device's active region; the epoxy moulding compound, ceramic substrates and copper leadframes used in packaging are a different material layer, covered by [[ic-packaging]] and [[power-module-packaging]].

### 选择题
For an 800V e-drive inverter's main switch, the material-level reason to choose SiC over a silicon IGBT is?
- A. SiC does logic faster
- B. SiC's wider bandgap and stronger critical field allow thinner devices at the same voltage — lower conduction loss and higher switching frequency
- C. SiC is cheaper
- D. SiC needs no cooling
答案: B
解析: A wide bandgap brings a high critical field — thinner devices at equal voltage mean lower on-resistance, plus high-temperature and high-frequency traits that also shrink passives. SiC is costlier (C is backwards), still needs cooling (D is wrong), and has nothing to do with logic speed (A).

### 接下来学什么
- [[sic-mosfet]] —— the material advantage turned into a device
- [[gan-device]] —— the high-frequency end of the family
- [[igbt]] —— silicon's reigning power switch

### 来源
- Semiconductor physics and devices textbook (name reference)
- Wide-bandgap power device white paper (name reference)
