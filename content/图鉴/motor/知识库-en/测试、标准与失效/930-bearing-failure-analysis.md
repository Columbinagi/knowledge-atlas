## 930. Bearing Failure Analysis

- id: `bearing-failure-analysis`
- 主题: `t9`

### 你可能会说

> The removed bearing shows a ring of scars on the raceway — how do you read the "cause of death" from the marks?

### 是什么
Bearing failure analysis reads the cause from raceway and cage morphology: wear, spalling, electrical erosion, corrosion and cage damage each carry a signature — combined with duty records it converts "appearance" into "mechanism", then into design- or usage-side countermeasures. The classification comes first because one phrase — "the bearing failed" — maps to six different mechanisms and six different fixes; classify wrong and everything downstream is wrong.

### 别名
Bearing failure diagnosis、Raceway morphology analysis、Bearing autopsy、Failed-bearing reading

### 正文分点


#### Six morphology signatures (ISO 15243 framework)

The shared vocabulary comes from ISO 15243:2017, Rolling bearings — Damage and failures — Terms, characteristics and causes (adopted in China as GB/T 24611-2020). It sorts rolling-bearing failures into six classes: rolling-contact fatigue, wear, corrosion, electrical erosion, plastic deformation, and fracture/cracking — each further split by origin (subsurface vs surface) or form (abrasive vs adhesive). The classification is not academic decoration: it decides what to check next. One phrase — "the bearing failed" — maps to six different mechanisms, six different fixes, and sometimes one is a usage problem while another is a design problem.

| Class (Clause 5) | Raceway / part signature | Mechanism and typical triggers | First record to check |
|---|---|---|---|
| Fatigue (5.1) | Flake spalls with stepped edges and a rough floor; subsurface origin usually mid-raceway, surface origin often from an indentation or surface defect | Cyclic load exhausts life, or overload, insufficient interference, broken lubricant film | Actual hours vs L10, load spectrum, fits |
| Wear (5.2) | Dull raceway with axial scratches (abrasive); mirror polish and discoloration (adhesive) | Starvation, contaminant particles, wrong grease | Lubrication interval, grease cleanliness, sealing |
| Corrosion (5.3) | Red-brown/black stains and pitting (moisture); red-brown oxide powder on fitting surfaces (fretting) | Condensation, idle damp, degraded grease; micro-motion at fits | Ambient humidity, idle periods, interference |
| Electrical erosion (5.4) | Dense discharge pits (early), evenly spaced fluting (late) | Inverter common-mode voltage, shaft voltage puncturing the oil film | Inverter supply? measured shaft voltage |
| Plastic deformation (5.5) | Indentations spaced like the rolling elements, or random dents | Standstill vibration (false brinelling), mounting hammering, debris, overload | Assembly records, transport/idle vibration, debris |
| Fracture and cracks (5.6) | Ring chipping, cage pocket wear or fracture | Impact overload, mounting skew, cage material or dn limit | Mounting alignment, dn value, lubrication type |

The figure shows the five most frequent field cases (fatigue, erosion, wear, corrosion, cage damage — the last falls under fracture/cracking in the standard); read plastic deformation and ring chipping from the table above.

#### Reading criteria: separating the classes

The hard part is not spotting damage but settling the verdict when two or three signatures look alike. Workable criteria:

- Spalling vs erosion: fatigue spalls have stepped edges, sharp rims and a rough fracture floor; erosion pits are smooth-floored and appear in groups, and late-stage fluting is almost evenly spaced (matching the rolling-element pass frequency). A 10× loupe on the pit floor beats judging overall color.
- Erosion vs corrosion: both "have pits". Erosion concentrates on the rolling-element contact band and looks frosted grey; corrosion stains sit on non-contact bands and fitting surfaces with red-brown products.
- Wear vs plastic deformation: wear removes material, so clearance grows one way; plastic deformation pushes material aside and piles it up, clearance may not change, and indentation spacing equals the rolling-element spacing (false brinelling) or is random (debris).
- The fretting fingerprint: red-brown oxide powder on the inner-ring/shaft fit plus bright rub marks where the ring turned on the shaft — insufficient interference, a fit problem, not a lubrication problem.

Turn "a feeling" into numbers: radial clearance grown by the order of 0.02 mm (size-dependent; original clearance per the groups of GB/T 4604.1-2012, Rolling bearings — Internal clearance — Part 1: Radial internal clearance for radial bearings); spalled area above 10% of the working raceway (engineering criterion, catalog atlases differ slightly); outer-ring temperature persistently above 90–95 °C (typical alarm value, grease- and maker-dependent, see [[bearing-life-design|Bearing Life Check]]). None of these thresholds is mandated by a standard, but they keep two people from reading the same bearing two different ways.

#### Merging the duty evidence

Morphology sets the direction; the duty records close the case. Three record sets must be read together:

1. Operating records: load spectrum, start frequency, inverter model and carrier frequency, bearing-temperature trend, vibration trend. A rise from 60 °C to 85 °C over two weeks carries more information than any single reading; vibration severity is measured and evaluated per GB/T 10068-2020, Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits of vibration, and the trend alarms earlier than the absolute value.
2. Maintenance records: lubrication interval, grease quantity, grease grade, reason for replacement. Color change, oil separation and caking all point to lubrication or overheating.
3. Assembly records: measured fits, heating temperature, hammer marks, alignment. Mounting skew leaves an off-center wear band on one side of the raceway, unlike the centered distribution of fatigue spalling.

Morphology without duty stops at "suspected"; duty without morphology means no physical evidence. Only when the two agree is the mechanism established.

#### The design-side loop back

Countermeasures land by class, on a drawing or a process document — not in a line that says "strengthen quality control":

- Erosion → insulated bearings (ceramic balls or coated rings), shaft grounding brushes, common-mode voltage mitigation; the typical permissible shaft voltage is 0.5–1 V (maker-dependent, see 820), so measure before acting. On the standard side see the bearing-current material in IEC 60034-25, Rotating electrical machines — Part 25: AC electrical machines used in power drive systems — Application guide.
- Lubrication failure → change grease grade, shorten the interval, raise the sealing class (see [[motor-sealing|Motor Sealing]]); every 15 K rise roughly halves grease life (engineering rule).
- Fit problems → reselect tolerance bands per GB/T 1800.1-2020, Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits; k6 on the shaft and H7 in the housing are common (typical, load- and size-dependent); recheck the spigot fit too (see [[spigot-fit-frame-end-bell|Spigot Fit]]).
- Mounting skew → tightening sequence and torque, heating-temperature limit, fixture location (see [[bearing-fits-inner-outer|Bearing Fits]]).
- Premature spalling → review the load spectrum and selection, uprate the dynamic load rating if needed, and redo the life account per GB/T 6391-2010, Rolling bearings — Dynamic load ratings and rating life (see [[bearing-life-design|Bearing Life Check]]).
- Cage damage → check whether dn exceeds the limit of the chosen lubrication method, and review cage material and guidance.

#### Reproduction tests and the evidence chain

A failure report that convinces must "make" the mechanism again:

- Shaft voltage/current measurement: an oscilloscope with a carbon brush, shaft-to-ground, at full speed and at low speed; bearing currents show as high-frequency spikes.
- Vibration spectrum: characteristic frequencies from ball count z, pitch diameter D, ball diameter d and contact angle α. Example outer-race frequency: with z=8, d/D=0.32, α=0° and n=1500 r/min, BPFO ≈ (z/2)(1−d/D) × n/60 ≈ 68 Hz; the frequency and its harmonics lining up with the spall location found at teardown is what closes the loop.
- Grease analysis: iron content, particle count, water content; large metallic flakes mean wear has entered the acceleration stage.
- Morphology records: photograph before cleaning, mark the location (inner ring / outer ring / rolling element / cage), and keep the failed part — otherwise "repair destroys the evidence".

Reproduction criterion: reproduce the same location and morphology on a test rig, or the same spectral/voltage signature, before saying "mechanism confirmed".

#### Terminology footing

Failure-mode classification and morphology terms follow ISO 15243:2017 and GB/T 24611-2020, with maker catalogs as supplements; when names differ, align to the standard rather than coining terms from memory. Write "electrical erosion", not "electrical corrosion" — the latter blurs into chemical corrosion.

#### Field verdict and decision

After teardown the output is "replace or keep running", not merely "bearing damaged":

- Must replace: spalled area above 10% of the working surface, clearance growth of the order of 0.02 mm, fluting, cage fracture, ring cracks. A bearing is a safety part — no welding, no grinding.
- May watch: light polishing only, no spalling, clearance within the original group, stable temperature and vibration trends; file the record and shorten the next inspection interval.
- Check the neighbours: a bearing failure is rarely isolated — erosion points to shaft grounding, fretting to fits and alignment, lubrication failure to sealing and grease channels.

The conclusion feeds [[failure-analysis-loop|Failure Analysis Loop]] as input to the next design round.

#### Common variants (typology)

One failed bearing can be "read" by five methods, each with a blind spot:

| Method | What it looks at | What it catches | Blind spot | When to use |
|---|---|---|---|---|
| Teardown morphology | Raceways, rolling elements, cage, fits | Verdict-grade evidence: separates fatigue / erosion / corrosion / fretting | Destructive, needs shutdown | Failure confirmed, blame to settle |
| Vibration spectrum | Characteristic frequencies and harmonics, envelope | Early spalling, cage faults, online capable | Insensitive to early erosion; multiple sources interfere | Running trend monitoring |
| Grease analysis | Iron, particles, water | Wear rate, contamination, water ingress | Cannot locate the part | Grease intervals, batch screening |
| Shaft voltage | Shaft-to-ground voltage, common-mode current | Direct evidence of erosion risk | Only relevant to erosion | Before/after inverter commissioning |
| Temperature trend | Outer-ring temperature, rate of rise | Lubrication failure, overload, poor cooling | Lagging, obvious only late | Daily inspection |

Selection rule: use the non-destructive methods (vibration, temperature, shaft voltage, grease) to narrow the suspect, then teardown morphology to settle it; teardown first often leaves the question unanswered.

Boundary: this card covers only reading bearing-failure morphology and the entry to countermeasures; triage belongs to [[failure-overview|Failure Overview]], bearing selection to [[bearing-and-shaft-system|Bearing and Shaft System]], life calculation to [[bearing-life-design|Bearing Life Design]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Five most frequent raceway morphologies among the six ISO 15243 failure classes (orthographic view): spalling, fluting, wear polishing, corrosion stains and cage damage, one schematic per class (not to scale)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
    <g fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6">
      <rect x="18" y="34" width="112" height="68" rx="8"/>
      <rect x="144" y="34" width="112" height="68" rx="8"/>
      <rect x="270" y="34" width="112" height="68" rx="8"/>
      <rect x="18" y="118" width="112" height="68" rx="8"/>
      <rect x="144" y="118" width="112" height="68" rx="8"/>
    </g>
    <path d="M34 62 q44 -18 88 0" fill="none" stroke="var(--gray-4)" stroke-width="2.2"/>
    <path d="M60 52 l14 8 M76 40 l10 9" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="74" y="94" text-anchor="middle">Spalling</text>
    <path d="M160 62 q44 -18 88 0" fill="none" stroke="var(--gray-4)" stroke-width="2.2"/>
    <path d="M164 54 q11 -6 22 0 t22 0 t22 0 t22 0" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="200" y="94" text-anchor="middle">Fluting</text>
    <path d="M286 62 q44 -18 88 0" fill="none" stroke="var(--gray-4)" stroke-width="2.2"/>
    <path d="M292 54 q44 -18 88 0" fill="none" stroke="var(--purple)" stroke-width="3.4"/>
    <text x="326" y="94" text-anchor="middle">Wear polish</text>
    <path d="M34 146 q44 -18 88 0" fill="none" stroke="var(--gray-4)" stroke-width="2.2"/>
    <circle cx="52" cy="138" r="4" fill="var(--orange)"/>
    <circle cx="72" cy="146" r="3.4" fill="var(--orange)"/>
    <circle cx="94" cy="136" r="3.8" fill="var(--orange)"/>
    <text x="74" y="178" text-anchor="middle">Corrosion</text>
    <rect x="166" y="134" width="66" height="18" rx="2" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="190" y1="134" x2="190" y2="152" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M224 132 l10 22" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="200" y="178" text-anchor="middle">Cage damage</text>
    <text x="200" y="208" text-anchor="middle" font-size="12" fill="var(--text-3)">Morphology × service record → cause → fix</text>
  </g>
</svg>
```

### 一句话
Sort the scars into six classes first, then match the record: morphology sets the direction, the record fixes the mechanism.

### 演示注解

Figure note: orthographic view — five raceway morphologies magnified for comparison.

### 使用场景
**什么时候用**
- Reading a failed bearing at teardown
- Root-cause confirmation when erosion/lubrication issues cluster
- Backing design-side revisions (insulated bearings, sealing, fits)

**什么时候不用**
- Pre-teardown triage — go through [[failure-overview|Failure Overview]] first
- Bearing selection — see [[bearing-and-shaft-system|Bearings and Shaft System]]
- Life calculation — see [[bearing-life-design|Bearing Life Check]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: The top family's deep-dive method: morphology + duty table

1. Read the signatures —— six classes (five shown)
2. Meet the duty —— records merged
3. Restore the mechanism —— signature × duty
4. Land the countermeasure —— design or usage side

### 容易混淆
- vs **Handling marks**：assembly dents mimic failure morphology — exclude handling traces first (against the catalog atlas).
- vs **End of life vs premature**：spalling can be natural death or early kill — check the L10 account against actual hours (see [[bearing-life-design|Bearing Life Check]]).
- vs **Noise symptoms**：noise is the symptom, morphology is the evidence — verdicts rest on evidence, not hearing.

### 选择题
Inverter-fed motors show batch bearing failures; teardown reveals dense washboard fluting. The likeliest mechanism and countermeasure?
- A. Lubricant starvation; shorten the interval
- B. Shaft-current erosion; adopt insulated bearings or shaft grounding
- C. Assembly skew; tighten the tightening process
- D. Overload spalling; upsize the bearing
答案: B
解析: Washboard fluting is the classic signature of electrical discharge; the inverter's common-mode voltage is the root, and the countermeasure targets the current path (insulated bearings / grounding). A and C do not match the morphology; D is the spalling signature.

### 接下来学什么
- [[bearing-life-design]] —— the life account for premature-failure verdicts
- [[failure-analysis-loop]] —— how analysis becomes improvement

### 来源
- ISO 15243:2017 Rolling bearings — Damage and failures — Terms, characteristics and causes, International Organization for Standardization, 2017.
- GB/T 24611-2020 Rolling bearings — Damage and failures — Terms, characteristics and causes, State Administration for Market Regulation and Standardization Administration of China, 2020.
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2011.
- GB/T 4604.1-2012 Rolling bearings — Internal clearance — Part 1: Radial internal clearance for radial bearings, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2012.
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits of vibration, State Administration for Market Regulation and Standardization Administration of China, 2020.
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits, State Administration for Market Regulation and Standardization Administration of China, 2020.
- IEC 60034-25 Rotating electrical machines — Part 25: AC electrical machines used in power drive systems — Application guide, International Electrotechnical Commission (year not verified, omitted).
