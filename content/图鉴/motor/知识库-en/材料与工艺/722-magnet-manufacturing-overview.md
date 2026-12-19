## 722. Magnet Manufacturing Overview

- id: `magnet-manufacturing-overview`
- 主题: `t7`

### 你可能会说

> How does a magnet go from powder to "magnet"? Why can't it simply be cast like steel?

### 是什么
Sintered NdFeB follows a powder-metallurgy route: batching and melting → strip casting into flakes → milling, field-aligned pressing → sintering and annealing → machining → surface plating → pre-magnetization inspection; the magnet's "pole direction" is fixed at the aligned-pressing step, with magnetization done later (see [[magnetization-methods|Magnetization Methods]]). It takes this route for good reason: NdFeB's melting point and chemical reactivity rule out casting, and only micron powder plus field alignment plus sintering delivers high remanence and high coercivity together.

### 别名
NdFeB manufacturing、Permanent-magnet production、Magnet process、Sintered magnet route

### 正文分点
#### Why powder metallurgy
NdFeB has a high melting point and high chemical reactivity — it cannot be cast like steel: cast microstructures are coarse-grained and tend to precipitate soft-magnetic phases, so coercivity never gets high, whereas magnetic performance demands fine grains, clean boundaries and one aligned easy axis. Only micron-scale powder, field-aligned pressing and high-temperature sintering yield high coercivity and high remanence together. This is the process root of its cost and brittleness: the whole chain is powder metallurgy, not casting.

#### Main process chain and process window (L3)
Eight steps, each window deciding whether the next can still save the part:
①Batching and vacuum melting at about 1400–1500 °C, alloying Nd, Fe, B with Dy/Tb, Co, Cu per grade.
②Strip casting: melt quenched on a cooled roll into 0.2–0.5 mm flakes, rapid solidification refining grains and suppressing soft phases.
③Milling: hydrogen decrepitation plus jet milling to 3–5 μm; too coarse lowers coercivity, too fine oxidizes fast and agglomerates during alignment.
④Field-aligned pressing: a 1.8–2.0 T field aligns each particle's easy axis before pressing into a blank; this step also locks the pole direction.
⑤Isostatic compaction: about 200 MPa cold isostatic pressing to a blank relative density above 98%, otherwise sintering shrinks unevenly, warping and cracking.
⑥Vacuum sintering and tempering: 1050–1100 °C for 4–6 h, temperature controlled to about ±5 °C, sintered density typically 7.4–7.6 g/cm³; tempering then tunes grain boundaries to raise coercivity.
⑦Machining: grinding, wire cutting, bore grinding, dimensional accuracy typically at the ±0.02 mm level.
⑧Plating and inspection: electroplated Ni-Cu-Ni, total thickness typically 15–25 μm; outgoing checks cover dimensions, flux, plating and appearance.
The temperatures, particle sizes, pressures and plating thicknesses above are industry-typical values that vary by maker and grade; acceptance follows the supply agreement and measured values.

#### Orientation and pole direction
During pressing an external field aligns the particles' easy axes — the pole direction is fixed here, and sintering, machining and plating only consolidate and shape; none can change orientation. Orientation quality maps directly onto magnetic performance: insufficient alignment drops Br and (BH)max first, softens the knee of the demagnetization curve (worse squareness), and a lot may miss the lower limit of its own grade. The acceptance criterion against the GB/T 13560-2017 grade tables is whether Br, (BH)max, Hcj and squareness fall inside that grade's range; measurement follows GB/T 3217-2013 (Methods of measurement of the magnetic properties of permanent (magnetically hard) materials — closed circuit), while open-circuit pulsed measurement follows GB/T 29628-2013 (Guides for methods of measurement of the magnetic properties of permanent (magnetically hard) materials by pulsed field magnetometer) — the two cannot be compared numerically.
Magnet drawings must state the orientation direction (radial / axial / angled / multipole), which determines the field direction once mounted (see [[magnetizing-process|Magnetizing Process]]). A correctly made magnet with the wrong orientation still mounts wrong.

#### Machining and plating
The sintered body is hard and brittle, ground or wire-cut to size; any chipping or micro-crack on a machined face can grow into a fracture during press-fitting or high-speed rotation. Dimensions and form/position deviations follow Annex A of GB/T 13560-2017 (the standard distinguishes blank and machined states, its deviation table includes as-sintered faces, and special requirements are agreed between supplier and buyer), and clause 6.3 requires gages that meet the accuracy requirements and national metrology standards, or dedicated gages agreed by both parties.
NdFeB corrodes easily, so a protective nickel-type plating is standard; plating thickness enters the dimension chain and the fits — the drawing must state whether the dimension is finished or pre-plating, otherwise assembly clearance is eaten by the coating (see [[magnet-retention-methods|Magnet Retention Methods]]). Corrosion resistance is tested by neutral salt spray (NSS) and similar methods per GB/T 10125-2021 (Corrosion tests in artificial atmospheres — Salt spray tests), but that standard specifies methods only and not duration; the hours come from the product specification or supply agreement.

#### Common variants (typology)
By forming route: **sintered** (field-aligned powder pressed then sintered; highest performance — the mainstream for traction main magnets; costs are brittleness, plating, long route) versus **bonded** (magnet powder with a binder, injection- or compression-moulded; complex shapes and integrated radial multipoles, distinctly lower performance) versus **hot-pressed / hot-deformed** (in between, high density and thin-walled rings with special orientation, niche duty).
By grade family (GB/T 13560-2017): N→M→H→SH→UH→EH→TH — more letters mean higher heat resistance (coercivity), more Dy/Tb, higher price; the family is chosen by maximum service temperature and demagnetization risk, the number by energy-product level.
By plating: **Ni-Cu-Ni electroplating** (mainstream balance of corrosion resistance and solderability) versus **epoxy coating** (better corrosion resistance and adhesion for hot-humid or marine duty, thicker, takes dimension chain) versus **phosphating/passivation** (thin, cheap, limited protection, mostly temporary).
By orientation: **axial** (field through the thickness, for face-acting magnets) versus **radial** (along the radius, for surface-mounted rotors) versus **angled/multipole** (to reduce cogging torque or shape a special magnetic circuit).

#### Failure modes and field criteria
Poor orientation or mixed powder: Br and (BH)max below the grade's lower limit, poor squareness. Criteria: closed-circuit measurement per GB/T 3217-2013 below the GB/T 13560-2017 grade table means rejection; large scatter within a lot points to mixed powder or alignment drift.
Under-sintering or low density: blank relative density below 98%, finished density below the typical lower limit, pores visible on a fractured section, chipping during machining and cracking on press-fit. Criteria: measured density plus metallography; low strength shows up as high breakage in transport and assembly.
Plating defects: porosity, blistering, poor adhesion, insufficient thickness. Criteria: neutral salt spray per the product-specification hours shows rust spots, blistering or peeling — reject; thickness below the agreed minimum — reject (salt-spray method per GB/T 10125-2021, duration not set by the standard).
Machining micro-cracks and chipping: cracking after press-fit, chipping in spin tests. Criteria: 10× inspection of machined faces; cracks/chipping beyond the agreed limit reject the part; consider 100% inspection of critical faces.
Overheating or under-magnetization: low surface flux and low back-EMF after assembly. Criterion: surface flux (or flux) about 10% below the lot baseline is treated as demagnetization/under-magnetization (that criterion belongs to magnetizing and sorting — see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]).
Incoming re-inspection: sample per GB/T 2828.1-2012, covering at least dimensions and form/position, flux (or sampled Br), plating thickness and salt spray, and visual chipping.

#### The design interface
Design delivers "grade family + orientation + dimensional tolerance + plating requirement"; manufacturing returns "measured performance after sorting" — individual variation is controlled by sorting and pairing (see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]). The physics (Br, Hc): [[remanence-and-coercivity|Remanence and Coercivity]]. Fits follow the ISO tolerance system of GB/T 1800.1-2020, but a magnet is brittle, so the practical rule is never to rely on hard press interference; the actual fit comes from drawing and assembly process.

#### How to use the standard clauses
GB/T 13560-2017 governs grades and acceptance: the grade tables give magnetic ranges, Annex A gives dimensional and form/position deviations for blank and machined states, and clause 6.3 governs inspection gages. GB/T 3217-2013 governs closed-circuit magnetic measurement and GB/T 29628-2013 open-circuit pulsed measurement; their results cannot be mixed. GB/T 10125-2021 governs only salt-spray methods, not duration. Three common misuses: comparing an open-circuit sample value directly with a closed-circuit grade table; treating Annex A blank tolerances as finished-part tolerances; treating "passed 48 h salt spray" as a universal acceptance line (the hours must be written into the agreement).

Boundary: This card covers only the main sintered-NdFeB route from powder to block, its process windows, how orientation becomes magnetic performance, plating and failure criteria; grade families and Br/Hc physics belong to [[magnet-material-families|Magnet Material Families]] and [[remanence-and-coercivity|Remanence and Coercivity]], magnetizing fixtures and waveforms to [[magnetizing-process|Magnetizing Process]], sorting and pairing to [[magnet-measurement-sorting|Magnet Measurement and Sorting]], and retention and assembly to [[magnet-retention-methods|Magnet Retention Methods]]; grade selection trade-offs belong to the t8 materials topic.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Sintered NdFeB process flow (flow view): at left randomly oriented powder, in the middle powder aligned by field pressing, at right the pressed block with an arrow from S to N marking the pole direction fixed here; schematic." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="24" y="58" width="68" height="64" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M40 72 l12 8" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M60 70 l6 14" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M46 88 l12 8" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M70 90 l8 14" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M38 104 l12 6" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M58 108 l6 8" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="40" y1="50" x2="40" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="46" fill="var(--text)">Raw powder</text>
    <line x1="94" y1="90" x2="114" y2="90" stroke="var(--gray-4)" stroke-width="2"/>
    <path d="M124 90 l-9 -6 v12 Z" fill="var(--brand)"/>
    <rect x="126" y="58" width="88" height="64" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="134" y1="70" x2="206" y2="70" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="134" y1="80" x2="206" y2="80" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="134" y1="90" x2="206" y2="90" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="134" y1="100" x2="206" y2="100" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="134" y1="110" x2="206" y2="110" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="140" y1="50" x2="140" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="126" y="46" fill="var(--text)">Field-pressed</text>
    <line x1="216" y1="90" x2="232" y2="90" stroke="var(--gray-4)" stroke-width="2"/>
    <path d="M242 90 l-9 -6 v12 Z" fill="var(--brand)"/>
    <rect x="244" y="58" width="68" height="64" fill="var(--orange)" opacity="0.3"/>
    <rect x="244" y="58" width="68" height="64" fill="none" stroke="var(--border)" stroke-width="2.2"/>
    <text x="294" y="76" fill="var(--text)">N</text>
    <text x="294" y="112" fill="var(--text)">S</text>
    <line x1="270" y1="114" x2="270" y2="82" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M270 68 l-6 9 h12 Z" fill="var(--brand)"/>
    <text x="24" y="150" font-size="12" fill="var(--text-2)">Field aligns easy axes — pole fixed here</text>
    <text x="24" y="174" font-size="12" fill="var(--text-3)">Magnetizing later: making ensures saturability</text>
  </g>
</svg>
```

### 一句话

Random powder is aligned by a field and pressed: the pole direction is locked here.

### 演示注解

Figure note: flow view — powder, field pressing and pressed block in three steps.

### 使用场景
**什么时候用**
- Writing magnet purchase specifications (grade family, orientation, tolerance, plating) with the deciding factors in mind
- Understanding sorting and process capability when delivery deviations appear
- Dimensioning magnets and fits with plating and brittleness counted in

**什么时候不用**
- Magnet physics (Br/Hc/demag curve) — the chain starting at [[remanence-and-coercivity|Remanence and Coercivity]]
- Magnetizing fixtures and waveform shaping — see [[magnetizing-process|Magnetizing Process]]
- Retention and assembly — see [[magnet-retention-methods|Magnet Retention Methods]]

### 主线位置
当前: 4
标题: Learn the design
说明: Magnets are the most constraint-heavy purchased part: the process route decides what it can and cannot give

1. Write the specification —— grade family, orientation, dimensions, plating
2. State sorting requirements —— flux sorting and pairing rules
3. Count tolerance and plating —— into the dimension chain and fits
4. Re-inspect on arrival —— key items sampled before assembly

### 容易混淆
- vs **Bonded magnets**：bonded (injection/compression with binder) magnets give lower performance but complex shapes; mainstream traction-machine main magnets are sintered bodies.
- vs **Hot-pressed / hot-deformed magnets**：between sintered and bonded, with unique radial orientation properties for special cases; the main line remains sintered.
- vs **Magnetizing**：magnets ship magnetized or unmagnetized by order; the magnetizing act itself belongs to [[magnetizing-process|Magnetizing Process]] — manufacturing only guarantees "can be saturated".

### 选择题
At which process step is a magnet's pole direction locked?
- A. Sintering and annealing
- B. Field-aligned pressing after milling
- C. Plating
- D. Machining
答案: B
解析: The external field at aligned pressing orients the grains' easy axes and fixes the pole direction; sintering, machining and plating only consolidate and shape, never changing the orientation.

### 接下来学什么
- [[magnet-measurement-sorting]] —— how delivered magnets are sorted and paired
- [[magnetizing-process]] —— how magnetizing turns orientation into a usable field

### 来源

- GB/T 13560-2017 Sintered neodymium-iron-boron permanent magnet materials, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2017 (grade designations, dimensional tolerances and magnetic requirements).
- The link between orientation and magnetic performance follows 《现代永磁电机理论与设计》 Theory and Design of Modern Permanent Magnet Machines (1st ed. 1997; reprinted 2016), Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0, permanent-magnet materials chapter; strip-casting, milling and sintering temperature profiles and particle-size recipes are proprietary to each maker and not published (not disclosed).
- GB/T 13560-2017 Sintered neodymium-iron-boron permanent magnet materials, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, issued 2017-10-14, effective 2018-05-01 (replaces GB/T 13560-2009; grade tables include squareness, Annex A covers dimensional and form/position deviations, clause 6.3 specifies inspection gages).
- GB/T 3217-2013 Methods of measurement of the magnetic properties of permanent (magnetically hard) materials, AQSIQ & SAC, issued 2013-07-19, effective 2013-12-02 (closed-circuit measurement).
- GB/T 29628-2013 Guides for methods of measurement of the magnetic properties of permanent (magnetically hard) materials by pulsed field magnetometer, AQSIQ & SAC, issued 2013-07-19, effective 2013-12-02 (open-circuit pulsed measurement).
- GB/T 10125-2021 Corrosion tests in artificial atmospheres — Salt spray tests, State Administration for Market Regulation & SAC, issued 2021-08-20, effective 2022-03-01 (replaces the 2012 edition, modified adoption of ISO 9227:2017; NSS/AASS/CASS; duration not specified).
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, AQSIQ & SAC, 2012 (incoming sampling plans).
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits, State Administration for Market Regulation & SAC, 2020.
