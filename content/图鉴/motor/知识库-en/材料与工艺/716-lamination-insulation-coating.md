## 716. Lamination Insulation Coating

- id: `lamination-insulation-coating`
- 主题: `t7`

### 你可能会说

> That few-micrometer film on every sheet — what does it actually do? And why does a failed coating make the core "glow red"?

### 是什么
The insulation coating on each lamination electrically separates adjacent steel sheets, confining eddy currents to each sheet; only a few micrometers thick, it sets the core's eddy-loss level. Coating failure (interlaminar shorting) is a common starting point of local core overheating.

### 别名
Interlaminar insulation、C5 coating (industry usage)、Insulating film、Lamination coating

### 正文分点
#### Where the coating works
Inter-sheet voltage is tiny (the induced voltage per sheet is only millivolts), but the inter-sheet resistance must be high enough to keep eddy loops inside one sheet; meanwhile the coating must survive punching pressure, annealing temperatures and varnish solvents — it has to stay alive through the whole process chain. In other words, coating quality is not judged by the inter-sheet voltage but by whether inter-sheet resistance holds eddy loops inside one sheet: once a patch loses insulation, the neighbouring sheets merge into one thicker conductor, the loop grows with them, and that is where every failure symptom below starts.

#### Process window and typical deviations
Coating thickness is the first window. Surface insulation coatings on fully-processed non-oriented electrical steel commonly run 3–10 μm in total (typical values varying with coating family and grade, set by supplier data sheets; no unified public thickness tolerance found, so incoming acceptance rests on inter-sheet resistance and adhesion). At 2–3 μm the insulation margin is thin enough that a single burr or a stacking scratch bridges it; above 10 μm inter-sheet insulation is more robust, but it is paid for in the stacking-factor account of [[stacking-factor-annealing|Stacking Factor and Annealing]] — a 0.35 mm sheet with a 4 μm versus an 8 μm coating moves the coating share from 4÷354≈1.1% to 8÷358≈2.2%, i.e. the stacking factor k drops by roughly one percentage point and flux density has to rise to carry the same flux.

Curing/sintering windows follow the family: inorganic coatings form a film by sintering, semi-organic ones by resin curing, with temperature and time set by the supplier. Outside the window you get two kinds of deviation — under-cure (poor adhesion, peeling and powder shedding at stamped edges) and over-cure (brittle coating that flakes off in the die). If the core is to be stress-relief annealed afterwards, the coating must be an annealing-capable family: semi-organic heavy coatings (H class) withstand about 800 ℃ (supplier typical value), whereas plain organic coatings burn off in a 750–800 ℃ furnace and leave the sheets conducting to each other.

#### Type families
By composition: inorganic, semi-organic and organic families; selection weighs temperature class, stamping compatibility and cost (family system per supplier data sheets; designations differ by supplier, and shop-floor names such as C5 or C6 are colloquial, not national-standard designations — do not put them on a drawing as a standard code). Thicker coating means safer insulation but a lower stacking factor — directly coupled with [[stacking-factor-annealing|Stacking Factor and Annealing]]; the concrete trade-off across the three families is in the next section.

#### Common variants (typology)
| Family | Film formation | Thickness order | Annealing | Insulation and adhesion | Typical use |
|---|---|---|---|---|---|
| Inorganic (phosphate / chromate) | chemical conversion + sintering | 1–3 μm | higher temperature capable | good adhesion, medium insulation | cores that are annealed or run hot |
| Semi-organic (resin + inorganic filler) | coating + curing | 3–8 μm | H class to about 800 ℃ | high insulation, good stamping lubrication | mainstream small and medium motor stampings |
| Organic (resin only) | coating + curing | 2–6 μm | not for high-temperature annealing | high insulation, easily scratched | cold-stamped sheets with no annealing |

(Thickness and temperature are industry and supplier typical values, varying by maker; no commercial grades or formulations are implied here.)

A second cut follows the downstream process rather than the chemistry: pick an annealing-capable family if the core will be annealed, and weigh the heat-affected zone if it will be welded or laser-cut — weld heat burns the coating in a ring around the weld, and that ring is an entry point for interlaminar shorting (the welding process itself belongs to the process cards, not here; this card only flags that the coating must match). On the shop floor this cut is used first to halve the candidate list, then thickness and inter-sheet resistance decide.

#### What failure looks like
A local interlaminar short lets eddy currents cross sheets → local heating → abnormal temperature rise, in severe cases visible burn marks on the core surface (colloquially "red core"). Symptoms are easily confused with winding turn shorts: core burns sit on the core, winding shorts sit in the windings — locate the hot spot first (see [[failure-overview|Failure Overview]]). Electrically this is "several sheets merged into one thicker conductor": the more sheets in parallel, the lower the loop resistance and the larger the eddy current for the same flux swing, so the heat concentrates at the bridge point — which is why burn marks are local spots rather than uniform core heating.

#### Failure symptoms and field criteria
An interlaminar short is judged on three things together. ① Loss — after a repair the no-load core loss is clearly above the P1.5/50 guaranteed value for that grade (guaranteed values per GB/T 2521.1-2016), with no-load current on the high side too. ② Temperature — after a no-load or light-load run, an IR camera shows a local hot patch on the core, tens of ℃ above its surroundings (the acceptance threshold is machine-specific; no unified public limit found). ③ Traces — after dismantling, brown oxidation colours, blue temper colours or small molten pits on the sheet end faces or teeth, elongated along the sheet plane, the direction of cross-sheet eddy flow; a burnt winding shows traces on the strands and in the slots, not between sheets. Winding-side criteria are different: three-phase DC resistance imbalance plus abnormal withstand or turn-insulation tests (test methods per GB/T 1032-2023, items as the standard states).

Adhesion failure is easier to catch: coating peeling and powder shedding at stamped edges, with the same spots repeatedly showing low inter-sheet resistance after stacking. An incoming adhesion test per GB/T 2522-2026 exposes it before the machine's temperature rise ever does. Burr bridging is judged by "burr height > coating thickness" — burrs are one-sided, so bridging points concentrate on the interface facing the burr; incoming inspection should therefore record burr orientation, and the stacking orientation follows the process document.

#### Incoming and in-process inspection
Incoming inspection measures before it looks, in four steps. ① Inter-sheet insulation resistance — measured per GB/T 2522-2026 (the same standard covers the adhesion test), with the sampling share agreed between buyer and supplier, for example per the counting sampling plans of GB/T 2828.1-2012. ② Thickness — micrometer for sheet thickness and a coating gauge for the film, checked against the drawing's allowed band. ③ Burr — a burr higher than the coating is a bridging risk; 0.05 mm is a common shop-floor control line (industry practice, not a standard limit — the drawing or company standard sets the actual value). ④ Appearance — rust spots, coating scratches and wavy edges all get logged, because rust means the coating is already broken and becomes a low-resistance point once stacked. Of the four, inter-sheet resistance and adhesion are the functional items (a failure is rejected outright); thickness and burr are window items (an out-of-band value goes to deviation review).

#### The design interface
The drawing states the coating class (or equivalent requirement) and allowed thickness; the burr limit must be matched to coating thickness (burrs beyond the coating bridge sheets). High burr + thin coating is the classic recipe for interlaminar shorts. A more complete drawing states the four together — coating class, allowed thickness, burr limit and inter-sheet-resistance acceptance method — so that acceptance has one yardstick instead of several.

#### How to use the standard clauses
- GB/T 2521.1-2016 Cold-rolled non-oriented electrical steel strip and sheet — Part 1: Grain non-oriented steel strip (sheet): the parent standard when ordering the coating. It sets the type designations for surface insulation coatings and the technical requirements for inter-sheet insulation resistance (designations and grading as the standard text states), and locks grades, nominal thicknesses and guaranteed loss values in one place; a drawing that says "coating per GB/T 2521.1-2016, inter-sheet resistance not below …" is worth far more than "with insulating coating".
- GB/T 2522-2026 Methods of measurement of the coating insulation resistance and coating adhesion of electrical steel strip and sheet: the test basis for acceptance and dispute arbitration (published 2026-04-30, effective 2026-11-01). Remember it governs "how to measure", not "what limit" — limits come from GB/T 2521.1-2016 or the buyer-supplier agreement.
- GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet: use it to measure the stacking factor when folding coating thickness into k, directly connecting to [[stacking-factor-annealing|Stacking Factor and Annealing]].
- GB/T 755-2025 Rotating electrical machines — Rating and performance, and GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration: the machine-level backstop — an interlaminar short eventually shows as excess temperature rise and abnormal vibration/noise, and these two close the machine acceptance.

Boundary: This card covers only what the lamination coating does, its type families and the failure consequence; how coating thickness folds into the stacking factor belongs to [[stacking-factor-annealing|Stacking Factor and Annealing]], burr control to [[stamping-process|Stamping Process and Dies]], winding-side insulation failure to [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]], and supplier coating grades and formulations are out of scope.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Section view comparing lamination coating states: top row a normal stack with the green eddy loop confined to one sheet; bottom row an interlaminar short after a burr pierces the coating, an orange eddy loop spanning two sheets, with a leader pointing at the bridging burr." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="16" y="28" font-size="12" fill="var(--text-2)">Normal: eddy stays in one sheet</text>
    <rect x="16" y="38" width="200" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="16" y="64" width="200" height="5" fill="var(--orange)"/>
    <rect x="16" y="69" width="200" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <ellipse cx="116" cy="51" rx="52" ry="9" fill="none" stroke="var(--green)" stroke-width="2"/>
    <text x="232" y="51" fill="var(--text)">Steel sheet</text>
    <line x1="228" y1="51" x2="218" y2="51" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="232" y="76" fill="var(--text)">Coating</text>
    <line x1="228" y1="76" x2="217" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="112" font-size="12" fill="var(--text-2)">Shorted: loop spans sheets</text>
    <rect x="16" y="122" width="200" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="16" y="148" width="176" height="5" fill="var(--orange)"/>
    <rect x="208" y="148" width="8" height="5" fill="var(--orange)"/>
    <rect x="192" y="142" width="16" height="12" fill="var(--orange)"/>
    <ellipse cx="200" cy="148" rx="40" ry="28" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <rect x="16" y="153" width="200" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <text x="250" y="148" fill="var(--text)">Burr bridge</text>
    <line x1="246" y1="148" x2="210" y2="148" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="205" font-size="12" fill="var(--text-2)">Coating failure → local heat → core burn (schematic)</text>
  </g>
</svg>
```

### 一句话

The coating is the only electrical barrier; break it and eddy loops span sheets.

### 使用场景
**什么时候用**
- Writing coating requirements on drawings or reviewing supplier coating options
- Chasing local core heating/burn marks and judging interlaminar shorting
- Balancing coating thickness, stacking factor and burr limits as one package

**什么时候不用**
- Computing the stacking factor's value — see [[stacking-factor-annealing|Stacking Factor and Annealing]]
- Chasing winding-side insulation failure — see [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]]
- Burr-control process itself — see [[stamping-process|Stamping Process and Dies]]

### 主线位置
当前: 4
标题: Learn the design
说明: The coating is the core's eddy firewall: class, thickness and burr limit go on the drawing as one package

1. Pick the coating class —— temperature class, stamping fit and cost
2. Set thickness and burr limit —— written together on the drawing
3. Verify the stacking factor —— thickness enters the k account ([[stacking-factor-annealing|Stacking Factor and Annealing]])
4. Confirm in tests —— temperature-rise or loss anomalies first check interlaminar state

### 容易混淆
- vs **Varnish impregnation**：impregnation fills winding end-turn voids for fixing and heat transfer ([[varnish-impregnation|Varnish Impregnation]], a t4 card); the coating only governs sheet-to-sheet — different places, different missions.
- vs **Slot insulation**：slot insulation isolates windings from the core inside the slot ([[slot-and-phase-insulation|Slot and Phase Insulation]]); the coating governs sheets — each owns one layer.
- vs **Oxide film**：some processes rely on a natural oxide layer for insulation; engineered coatings give better thickness and consistency control, and the two are usually alternatives within a material system.

### 选择题
During operation a local patch of the core surface overheats and reddens. Which judgment fits the coating-failure logic?
- A. It must be a winding turn short
- B. A local interlaminar short lets eddy currents cross sheets and heat locally — locate the hot spot and check coating and burr state
- C. Magnet demagnetization caused it
- D. Supply frequency rose
答案: B
解析: The coating-failure chain is interlaminar short → cross-sheet eddy → local heat → burn marks; winding shorts heat the windings and demagnetization mainly drops torque. Locate whether the hot spot is on the core or the windings first.

### 接下来学什么
- [[stacking-factor-annealing]] —— how coating thickness enters the stacking-factor account
- [[failure-overview]] —— the overall map separating core heating from winding failures

### 来源

- GB/T 2521.1-2016 Cold-rolled non-oriented electrical steel strip and sheet — Part 1: General requirements, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2016 (coating designations and inter-sheet insulation resistance tests).
- The interlaminar-short → cross-sheet eddy → local heating mechanism follows 《电机学》 Electrical Machinery (5th ed.), Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2, on core eddy-current loss and laminations. The exact coating thicknesses and designations per family are set by supplier data sheets and are not unified in public standards (not disclosed); this card describes only the inorganic / semi-organic / organic families.
- GB/T 2522-2026 Methods of measurement of the coating insulation resistance and coating adhesion of electrical steel strip and sheet, published 2026-04-30, effective 2026-11-01 (the test method cited for incoming inspection and dispute arbitration).
- GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet, published 2019-06-04, effective 2020-05-01 (stacking-factor measurement, linked to coating-thickness accounting).
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection, AQSIQ & SAC, 2012 (reference basis for coating incoming sampling shares).
- GB/T 1032-2023 Test methods for three-phase asynchronous motors (method basis for winding DC resistance and routine tests, used to separate winding-side from core-side anomalies).
- GB/T 755-2025 Rotating electrical machines — Rating and performance, and GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration (machine-level temperature-rise and vibration acceptance criteria).
