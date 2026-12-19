## 706. Lamination Thickness

- id: `lamination-thickness`
- 主题: `t7`

### 你可能会说

> The same steel comes in 0.50 and 0.35 mm — what justifies going thinner for high-speed motors, and where does it stop paying off?

### 是什么
Lamination thickness is the nominal thickness of one steel sheet; motors commonly use 0.50 / 0.35 / 0.27 / 0.20 mm. Eddy-current loss is roughly proportional to thickness squared — thinner buys lower loss at the price of stamping difficulty, sheet count and cost.

### 别名
Sheet thickness、Gauge、Lamination gauge、Thickness tier

### 正文分点
#### Where the square law comes from
Eddy currents circulate within one sheet, and the flux they enclose shrinks with thickness: halve the thickness and eddy loss drops to roughly a quarter (the hysteresis component barely changes). That is why 0.50 mm serves mains frequency while thin sheets serve high frequency; at a given thickness the eddy component also rises roughly with the square of electrical frequency, so doubling the frequency multiplies it by about four.

#### Frequency is the first selection criterion
Start by computing the electrical frequency: f = speed n (r/min) × pole pairs p ÷ 60 (Hz). At 50/60 Hz, 0.50 mm is enough; high-speed machines with electrical frequencies of hundreds of hertz step down 0.35 → 0.27 → 0.20 mm. Frequency comes first because thickness only acts on the eddy share: at low frequency the eddy share is small and process cost eats the gain. The frequency–pole-pair relation: [[speed-frequency-pole-pairs|Speed, Frequency and Pole Pairs]].

#### Where the tiers come from: standard series and thin gauges
GB/T 2521.1-2016, Cold-rolled electrical steel strip and sheet, Part 1: Non-oriented grain steel strip and sheet (full process), lists only 0.35, 0.50 and 0.65 mm as nominal thickness, and also fixes the grades, magnetic properties and inspection tests. 0.27 mm and 0.20 mm are thin gauges outside that standard's thickness series: order them against the supplier's thin-gauge datasheet or a supply agreement that states nominal thickness, permissible deviation and loss grade — do not apply the 0.35 mm clauses to them. Thickness tolerances are banded by nominal thickness and the exact values are in the standard text; supplier datasheets commonly quote ±0.02 mm for the 0.35 mm tier (typical value, varies by supplier).

#### The dimension chain: sheet count and stack height
Magnetic design gives the net iron length L; stacking and purchasing need the sheet count N and stack height H: N ≈ L ÷ (t × k), H ≈ N × t = L ÷ k, where k is the stacking factor (its values and measurement belong to [[stacking-factor-annealing|Stacking Factor and Annealing]]). With L = 100 mm and k = 0.96: 0.50 mm needs about 209 sheets, 0.35 mm about 298 and 0.20 mm about 521, all of them stacking to roughly 104 mm. A 2.5× sheet count multiplies press strokes, stacking labor and rivet/weld points, so the thin-gauge case must include labor and die depreciation — comparing price per tonne alone will miss it.

#### Incoming inspection
Thickness is the first gate: take points across the strip width with a micrometer or thickness gauge and record the batch distribution; out-of-tolerance sheets shift both the stack height and the net iron length. Second, check iron loss and magnetic induction (grade acceptance belongs to [[iron-loss-grade-naming|Iron Loss Grades and Designations]]); if loss is inexplicably high while the grade is correct, re-measure thickness first — a wrong or mixed tier is a common cause. Third, inspect surface and burr; a burr taller than the coating bridges sheets (criteria belong to [[stamping-process|Stamping Process and Dies]] and [[lamination-insulation-coating|Lamination Insulation Coating]]). Batch size and acceptance rules follow the incoming-inspection procedure.

#### The price of going too thin
Below about 0.20 mm the problems pile up: burr control gets hard (burr-to-thickness ratio grows), sheet count doubles, rivet/weld points multiply, stacking factor drops, die life shortens. Incoming tolerance also gets tighter in relative terms: the same ±0.02 mm is about 5.7% of 0.35 mm but 10% of 0.20 mm. Material and labor costs rise together.

#### Failure symptoms and field criteria when the tier is wrong
A 0.50 mm sheet on a high-frequency machine: eddy loss is large, efficiency low and core/winding temperatures high; the criterion is no-load iron loss and temperature rise above design, checked against the rating and performance clauses of GB/T 755-2025, Rotating electrical machines — Rating and performance (actual limits depend on the standard text and insulation class).
Thin sheets with a low stacking factor: for the same 100 mm stack, dropping k from 0.96 to 0.94 removes about 2.1% of the net iron, raising flux density and with it loss and temperature; the criterion is stack height and sheet count matching while measured net iron and flux density do not.
Mixed tiers: the batch thickness distribution goes bimodal and stacks end up uneven in length with misaligned slots; the criterion is sampled thickness off nominal, or an average sheet thickness (stack height ÷ sheet count) that drifts.
Thickness variation across one sheet: stack ends are not flat and core length fluctuates, and slot misalignment carries downstream.

#### Common variants (typology)
| Nominal thickness | Standard series | Typical electrical frequency | Process and cost | Typical use |
|---|---|---|---|---|
| 0.65 mm | GB/T 2521.1-2016 | 50 Hz and below | Easiest to stamp, fewest sheets | Large-frame mains-frequency induction machines, low-cost models |
| 0.50 mm | GB/T 2521.1-2016 | 50/60 Hz | Baseline; most mature dies and stacking | General industrial motors |
| 0.35 mm | GB/T 2521.1-2016 | 100–400 Hz | Higher burr and die-accuracy demands | Inverter duty, servo, some traction motors |
| 0.27 mm | Thin gauge (supplier datasheet/supply agreement) | 400–800 Hz | Thin-gauge dies, more stacking labor | High-speed spindles, compressors |
| 0.20 mm | Thin gauge (supplier datasheet/supply agreement) | Above 800 Hz | High burr risk, lower stacking factor | High-speed motors, flywheel storage |

Note: the frequency bands are an engineering rule of thumb, not a standard requirement; the final tier at a given frequency still depends on the loss target and cost.

Boundary: this card only covers choosing one sheet's thickness; the loss tier that sits beside thickness in a grade belongs to [[iron-loss-grade-naming|Iron Loss Grades and Designations]], stacking factor and annealing to [[stacking-factor-annealing|Stacking Factor and Annealing]], why the square law holds to [[eddy-current-loss|Eddy Current Loss]], and how stamping and laser cutting suit a given thickness to [[stamping-process|Stamping Process and Dies]] and [[laser-cutting-prototypes|Laser Cutting and Prototypes]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic side view (edge view): outlines of three steel sheets of different nominal thickness, with an orange ellipse showing the eddy-current loop inside one sheet; the thinner the sheet, the flatter the loop and the less flux it encloses, so eddy loss falls roughly with thickness squared. Schematic, not to scale.">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="120" y="36" width="220" height="40" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <ellipse cx="230" cy="56" rx="88" ry="14" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M314 50 L318 58 L322 50" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <path d="M138 62 L142 54 L146 62" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="76" y1="56" x2="120" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="60" fill="var(--text)">0.50 mm</text>
    <rect x="120" y="92" width="220" height="28" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <ellipse cx="230" cy="106" rx="88" ry="10" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M314 100 L318 108 L322 100" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <path d="M138 112 L142 104 L146 112" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="76" y1="106" x2="120" y2="106" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="110" fill="var(--text)">0.35 mm</text>
    <rect x="120" y="142" width="220" height="16" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <ellipse cx="230" cy="150" rx="88" ry="4.5" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M314 146 L318 152 L322 146" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <path d="M138 154 L142 148 L146 154" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="76" y1="150" x2="120" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="154" fill="var(--text)">0.20 mm</text>
    <text x="16" y="184" font-size="12" fill="var(--text-2)">Orange = eddy loop in one sheet</text>
    <text x="16" y="210" font-size="12" fill="var(--text-3)">Orthographic side view (schematic), not to scale</text>
  </g>
</svg>
```

### 一句话
Thinner sheet, smaller eddy loop: loss falls with thickness squared.

### 使用场景
**什么时候用**
- Evaluating a thinner tier for a high-speed redesign (frequency first)
- Listing "drop one thickness tier" as a candidate when efficiency just misses, with cost checked
- Reviewing supplier proposals for thickness-frequency mismatch

**什么时候不用**
- Mains-frequency, low-speed motors — 0.50 mm is the economical choice; thin sheets waste money
- Trying to cut hysteresis loss — thickness does not touch hysteresis, see [[hysteresis-loss|Hysteresis Loss]]
- Discussing how sheets are stacked and fastened — see [[lamination-stacking-methods|Lamination Stacking Methods]]

### 主线位置
当前: 4
标题: Learn the design
说明: The second stop of the material chain: frequency sets the tier, loss sets the grade, process backs it up

1. Compute electrical frequency —— f = n × p ÷ 60, decides whether thinner matters
2. Estimate the eddy share —— thin sheets pay most when eddy loss dominates
3. Set the tier by efficiency target —— coupled with [[iron-loss-grade-naming|Iron Loss Grades]]
4. Check process and cost —— sheet count, dies, stacking factor together

### 容易混淆
- vs **The grade's first digits**：the "50" in 50W470 is exactly 0.50 mm — thickness is not chosen apart from the grade; it lives inside the grade.
- vs **Core stack height**：sheet thickness is one sheet; the core's total stack height is a magnetic-design quantity ([[magnetic-circuit-check|Magnetic Circuit Check]]).
- vs **Stacking factor**：going thinner lowers the stacking factor (coatings and gaps take a larger share), so deduct that from the loss benefit — see [[stacking-factor-annealing|Stacking Factor and Annealing]].

### 选择题
An 8-pole motor (p = 4) reaches 9000 r/min at top speed, so the electrical frequency is 600 Hz. Where should the thickness evaluation start?
- A. At 0.50 mm, for cheapness
- B. From the 0.35 mm tier or thinner
- C. At the thickest sheet for better heat conduction
- D. Thickness is unrelated to frequency
答案: B
解析: At 600 Hz, far above mains frequency, the eddy share is high and 0.50 mm eddy loss is unacceptable; 0.35/0.27/0.20 are the regular candidates, with the final tier set by efficiency target and process cost. C and D are directionally wrong.

### 接下来学什么
- [[iron-loss-grade-naming]] —— with thickness fixed, pick the loss tier; the two stops run together
- [[eddy-current-loss]] —— the full derivation of the square law lives in the electromagnetics basics

### 来源
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Strip and Sheet, Part 1: Non-oriented grain steel strip and sheet, full process: thickness series, General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
- 《电机学》Electric Machinery, 5th ed., Ch. "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: SAMR, SAC, 2025 (basis for temperature-rise and performance checks; the card only cites the rating/performance approach and exact limits are in the standard text).
