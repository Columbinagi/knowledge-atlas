## 720. Flat Wire Manufacturing

- id: `flat-wire-manufacturing`
- 主题: `t7`

### 你可能会说

> Is flat wire just round wire rolled flat? And why do the film defects keep showing up at the four corners?

### 是什么
Flat wire (rectangular-section magnet wire) is made by rolling and drawing round copper rod into a precise rectangle, then applying enamel; the rectangular section that raises slot fill is the prerequisite of hairpin windings, and dimensional tolerance plus corner-film quality are the two manufacturing control points. Why it exists is simple: in the same slot area a rectangular section packs more copper, while round wires always leave triangular gaps.

### 别名
Rectangular conductor、Flat copper wire、Hairpin stock、Flat magnet wire

### 正文分点
#### From round to flat: two process routes
There are two ways to turn round rod into a rectangle, at different costs. **Drawing**: the rod is first drawn to a near-rectangular profile and then sized by forming dies, holding deviation in both width and thickness to about the 0.001 mm level. **Precision rolling**: a pair of grooved rolls rolls the rod down in multiple passes, with thickness deviation around 0.001 mm and width deviation around 0.003 mm. The difference is not only accuracy: drawing can produce a true round-corner (R) section, where enamel flows evenly; rolling is limited by the groove profile to a round-edge section with chamfer-like corners. So hairpin stock that needs corner-film quality is essentially drawn, while rolling serves cost-first cases insensitive to corners.
Both routes need multiple passes with intermediate annealing: copper work-hardens in cold deformation, and without annealing between passes the wire gets harder until elongation is too low, so later bending (hairpin R-bends, end forming) cracks. Over-annealing softens it until stiffness is insufficient and the wire deforms during insertion. A rectangular section packs tighter in the slot than a round wire of equal area — the geometric root of the slot-fill gain (see [[slot-fill-factor|Slot Fill Factor]] and [[hairpin-winding|Hairpin Winding]]).

#### Key dimensions and tolerances (L3)
Flat-wire size is written "width b × thickness a", and a reference must carry the film grade too — GB/T 7095.1-2008 (Enamelled rectangular copper winding wires — Part 1: General requirements; issued 2008-06-13, effective 2009-03-01) sets, in its "Dimensions" chapter, the nominal conductor dimensions and cross-sections, conductor tolerances, corner radii and overall dimensions, and requires that a reference to a product standard in this series state the GB number, the nominal conductor size (width × thickness, mm) and the film thickness grade.
Tolerances come in size bands, not one number: clause 4.2 of GB/T 7095.1-2008 gives ±0.030 mm for a(b) ≤ 3.15 mm, ±0.050 mm for 3.15–6.30 mm, ±0.070 mm for 6.30–12.50 mm and ±0.100 mm for 12.50–16.00 mm (the table in the standard text governs). Common conductor ranges are about 0.80–5.60 mm thickness and 2.00–16.00 mm width; sizes follow the R20/R40 preferred-number series of GB/T 321-2005 (Preferred numbers — Series of preferred numbers), so that dies and stock are not driven to non-preferred sizes.
The width-to-thickness ratio (b/a) is normally limited to between 1.4:1 and 8:1: too flat and the thin direction loses stiffness, buckling during insertion and bending; too square and the packing gain disappears. Corner radius is banded by thickness — 0.5 × thickness for the 1.00 mm band, 0.65 mm for 1.60–2.24 mm, 0.80 mm for 2.24–3.55 mm, 1.00 mm for 3.55–5.60 mm — with a radius tolerance of about ±25%; the standard also requires the conductor to be free of sharp edges, burrs and fins.
Film thickness follows the 1/2/3 grade system (thin/thick/extra-heavy) of enamelled round wire; for flat wire acceptance focuses on corners, where film thickness is not the same number as on the flats, so corner measuring points are listed separately.
Note: GB/T 7095.1-2008 is current, and a revision (plan 20252330-T-604) has been registered with the standards administration — the switch follows the formal announcement. Higher thermal classes live in the part standards of the GB/T 7095 series (e.g. 7095.2-2008 class 120 polyvinyl acetal, 7095.3-2008 class 155 polyester, 7095.4-2008 class 180 polyester-imide).

#### Why corners are weak
Three effects stack. ①Uneven enamel: at an R corner the surface tension and levelling of the enamel are both poor, so the cured film is naturally thinner than on the flats, and varies with R. ②Strain concentration in bending: outer-fibre strain is inversely proportional to bend radius, so a small R puts the largest strain on the corner film, and a film without enough elongation cracks first. ③Insertion abrasion: when a hairpin enters the core, the first contact with the slot mouth and wall is the corner along each wide face — friction removes the thinnest film first.
The combined result: turn defects in flat-wire windings cluster at corners. Flat-wire film systems and process windows are therefore validated on corner integrity, and routine checks include corner film thickness and withstand. Design-side mitigation is a larger R, a controlled bend radius, and chamfered, deburred slot mouths (slot burrs and deburring belong to [[stamping-process|Stamping Process and Dies]]).

#### Common variants (typology)
By corner shape: **round-corner (R) section** (even enamel, corner film easier to guarantee, suits hairpin and high turn-reliability duty; costs more in dies and drawing) versus **round-edge section** (rolling suffices, lower cost, chamfer-like corners with less corner-film margin).
By forming route: **drawing** (high accuracy, can make R sections; longer route, higher die investment) versus **precision rolling** (continuous, efficient, low cost; wider width deviation, round-edge sections only).
By use: **hairpin stock** (long straight runs, bent only at large R, needs dimensional consistency for insertion and welding; end forming belongs to [[end-turns-and-forming|End Turns and Forming]]) versus **continuous-winding flat wire** (repeatedly bent, more dependent on annealed elongation and film flexibility).
By section ratio: **normal flat wire** (b/a 1.4–8) versus **near-square flat wire** (less packing gain, more uniform bending).

#### Failure modes and field criteria
Corner turn short: insertion abrasion or bending micro-cracks expose copper at a corner, and adjacent turns arc at a few to tens of volts. Criteria: the surge (turn-to-turn impulse) waveform deviates from the reference, and teardown shows defects clustered at corners; check corner film thickness and withstand on incoming stock, and insertion clearance, slot burrs and bend radius in process (mechanism and criteria in [[winding-failure-modes|Winding Failure Modes]]).
Out-of-tolerance dimensions: width/thickness beyond the bands above cause insertion difficulty, end-height misalignment and mismatched weld faces. Criteria: judge against drawing tolerance and the clause 4.2 bands of GB/T 7095.1-2008; out-of-band lots are rejected. For systematic drift, check roll/die wear and dimensional spring-back after annealing.
Too-small R or corner fins: outer fibre cracks on bending, visible as fine cracks after forming with falling withstand. Criteria: 10× magnifier inspection of formed corners — a crack rejects the part; incoming stock checked for radius within the standard bands and the ±25% tolerance.
Eccentric film: thick on one side, thin on the other, so the thin side has no withstand margin. Criteria: obvious four-point film thickness difference (two wide faces, two narrow faces) with scattered withstand values.
Burrs and copper chips: they score slot insulation and contaminate impregnation. Criteria: incoming feel/scratch check and magnifier inspection; the standard requires no sharp edges or burrs.
Incoming inspection samples per GB/T 2828.1-2012 and covers at least width/thickness, corner radius, corner and flat film thickness, breakdown voltage, elongation and conductor resistance.

#### What is gained, what is paid
Gained: more copper in the same slot, lower DC resistance, shorter end turns. Paid: AC resistance must be computed separately (skin and proximity effects discount the benefit at high frequency — see [[skin-effect-in-wires|Skin Effect in Wires]]), equipment and process investment is high, and forming/twisting steps multiply.

#### The design interface
The winding design fixes the cross-section (slot shape, turns, parallel strands together); manufacturing delivers to tolerance. Choosing flat wire requires confirming the supplier's tolerance capability and corner-film level — a classic [[dfm-motor-design|DFM in Motor Design]] interface. Slot-to-wire fit is chosen per GB/T 1800.1-2020 (GPS — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits); the actual fit is fixed by drawing and supply agreement and is not recommended here.

#### How to use the standard clauses
GB/T 7095.1-2008 holds the "general requirements": its dimensions chapter covers nominal conductor sizes, tolerances, corner radii and overall dimensions, and its reference format demands GB number + width × thickness + film grade; thermal class and film requirements live in the part standards of the 7095 series. Three common misuses: applying one clause 4.2 tolerance band to every size (tolerances are banded); applying round-wire tolerance practice to flat wire (a and b are toleranced separately); ignoring the ±25% corner-radius tolerance and checking only width and thickness.

Boundary: This card covers only how flat wire is made from round rod, its dimensional tolerances and corner film, failure criteria and incoming inspection; building a hairpin winding and welding its ends belongs to [[hairpin-winding|Hairpin Winding]], end bending and forming to [[end-turns-and-forming|End Turns and Forming]], slot fill and AC resistance to [[slot-fill-factor|Slot Fill Factor]] and [[skin-effect-in-wires|Skin Effect in Wires]], whole-machine troubleshooting of winding failures to [[winding-failure-modes|Winding Failure Modes]], and the round-wire film system to [[magnet-wire-overview|Magnet Wire]]; conductor grade and purity selection belongs to the t8 materials topic and is out of scope here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flat wire process flow (flow view): round rod passes a pair of rolls and becomes rectangular enamelled wire; at right the corner is magnified, where the orange film is thinner; schematic." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="56" cy="100" r="26" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="20" y="150" fill="var(--text)">Round rod</text>
    <line x1="36" y1="144" x2="37.6" y2="118.4" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="130" cy="76" r="15" fill="var(--gray-4)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="130" cy="124" r="15" fill="var(--gray-4)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="96" y="94" width="68" height="12" fill="var(--orange)"/>
    <text x="106" y="38" fill="var(--text)">Rolls</text>
    <line x1="120" y1="42" x2="126" y2="61.4" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="164" y1="100" x2="182" y2="100" stroke="var(--gray-4)" stroke-width="2"/>
    <path d="M190 100 l-9 -6 v12 Z" fill="var(--brand)"/>
    <rect x="190" y="74" width="70" height="52" rx="4" fill="var(--orange)"/>
    <rect x="194" y="78" width="62" height="44" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="192" y="146" fill="var(--text)">Rectangular wire</text>
    <line x1="196" y1="144" x2="210" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="258" y1="74" x2="298" y2="48" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="258" y1="80" x2="298" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="298" y="44" width="96" height="72" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="306" y="52" width="80" height="56" rx="10" fill="var(--orange)"/>
    <rect x="310" y="56" width="72" height="48" rx="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="310" y="136" fill="var(--text)">Thin corners</text>
    <line x1="306" y1="132" x2="309" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="20" y="196" font-size="12" fill="var(--text-2)">Multi-pass roll drawing, tolerance at ±0.0X mm</text>
    <text x="20" y="216" font-size="12" fill="var(--text-3)">Orange = enamel film</text>
  </g>
</svg>
```

### 一句话

Round rod rolled flat; the four corners carry the thinnest film and fail first.

### 使用场景
**什么时候用**
- Assessing supply-chain capability for hairpin windings (tolerance, corner film)
- Chasing flat-winding turn shorts with corner damage in mind
- Weighing flat vs round wire on efficiency, power density and investment

**什么时候不用**
- Studying hairpin winding structure and welding layout — see [[hairpin-winding|Hairpin Winding]]
- Computing AC-resistance extra loss — see [[skin-effect-in-wires|Skin Effect in Wires]]
- The film grade system itself — see [[magnet-wire-overview|Magnet Wire]]

### 主线位置
当前: 4
标题: Learn the design
说明: Flat wire is the material prerequisite of the winding upgrade: geometric gains and manufacturing costs counted together

1. Fix section and tolerance —— linked with slot shape, turns and parallel strands
2. Validate corner film —— the core item of supplier capability assessment
3. Compute AC resistance —— the discounted part at high frequency
4. Plan the process chain —— forming, twisting, welding aligned with [[dfm-motor-design|DFM in Motor Design]]

### 容易混淆
- vs **Hairpin winding**：flat wire is the material, hairpin is the winding built from it; this card covers how the wire is made, the winding layout lives in [[hairpin-winding|Hairpin Winding]].
- vs **Rectangular busbar**：large bare copper bars serve bus connections, no film, no winding; flat wire is film-coated winding wire, orders of magnitude smaller.
- vs **Film grade**：grades 1/2/3 apply to flat wire too, but acceptance focuses on corners for flat wire vs circumferential uniformity for round wire — different focal points.

### 选择题
A flat-winding batch shows low turn-withstand pass rates with defects concentrated at the corners. The most likely cause?
- A. Insufficient copper purity
- B. Corner film stretched unevenly and abraded during insertion
- C. Slot fill too low
- D. Impregnation temperature too high
答案: B
解析: The four corners are where film stretching and insertion abrasion concentrate — corner integrity is already the manufacturing control point; defects localized there point to wire corner film and insertion process, not copper purity or slot fill.

### 接下来学什么
- [[hairpin-winding]] —— how flat wire becomes a winding: structure and welding
- [[skin-effect-in-wires]] —— the physics discounting flat wire's benefit at high frequency

### 来源

- GB/T 7095.1-2008 Enamelled rectangular copper winding wires — Part 1: General requirements, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2008.
- The slot-fill gain of a rectangular section over round wire follows 《现代永磁电机理论与设计》 Theory and Design of Modern Permanent Magnet Machines (1st ed. 1997; reprinted 2016), Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0, winding design chapter; each supplier’s specific flat-wire tolerance and corner-film acceptance values are set by technical agreement and are not unified in public standards (not disclosed).
- GB/T 7095.1-2008 Enamelled rectangular copper winding wires — Part 1: General requirements, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, issued 2008-06-13, effective 2009-03-01 (dimensions chapter: nominal sizes and cross-sections, conductor tolerances, corner radii, overall dimensions; clause 4.2 tolerance bands).
- GB/T 7095.2-2008 Enamelled rectangular copper winding wires — Part 2: Class 120 polyvinyl acetal enamelled rectangular copper wire, AQSIQ & SAC, 2008.
- GB/T 7095.3-2008 Enamelled rectangular copper winding wires — Part 3: Class 155 polyester enamelled rectangular copper wire, AQSIQ & SAC, 2008.
- GB/T 7095.4-2008 Enamelled rectangular copper winding wires — Part 4: Class 180 polyester-imide enamelled rectangular copper wire, AQSIQ & SAC, 2008.
- GB/T 321-2005 Preferred numbers — Series of preferred numbers, AQSIQ & SAC, issued 2005-05-16, effective 2005-12-01 (conductor sizes follow the R20/R40 series).
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits, State Administration for Market Regulation & SAC, 2020.
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, AQSIQ & SAC, 2012 (incoming sampling plans).
