## 704. Iron Loss Grades and Designations

- id: `iron-loss-grade-naming`
- 主题: `t7`

### 你可能会说

> How do I read "50W470"? Is a smaller "470" always better, and what does one tier actually buy?

### 是什么
Electrical steel grades are coded by "thickness + loss": 50W470 means 0.50 mm thick non-oriented steel with a core-loss ceiling of 4.70 W/kg at the 1.5 T/50 Hz reference condition; reading the grade is reading thickness and loss level — step one of material selection.

### 别名
Grade reading、Loss tier、Electrical steel designation、W-series grade

### 正文分点
#### How to read a grade
The common national-standard form is "two thickness digits + W + three loss digits": 50W470 = 0.50 mm nominal thickness, P1.5/50 ≤ 4.70 W/kg (the specific total loss ceiling at 1.5 T, 50 Hz; measured per GB/T 3655-2022 Epstein frame or GB/T 13789-2022 single-sheet tester). Thickness digits are hundredths of a millimeter; loss digits are the value times 100 (470 → 4.70 W/kg). Smaller numbers = thinner / lower loss / more expensive.

#### What each of the three positions tells you
The first two digits are thickness, setting the eddy component and the number of stamped sheets: 0.35/0.50/0.65 mm have national grades, while 0.27/0.20 mm thin gauges are outside the GB/T 2521.1-2016 grade table and are supplied to mill standards or purchase agreements. The letter distinguishes orientation: W = non-oriented (motors), Q = oriented (transformers); high-induction oriented grades add a G (e.g. 30QG120) for a higher flux-density tier. The last three digits are the loss ceiling — non-oriented on a P1.5/50 basis, oriented on P1.7/50, and the two cannot be compared directly. The old national designation DW470-50 and 50W470 name the same tier; JIS C 2552's 50A470, EN 10106's M470-50A, IEC 60404-8-4's M470-50A5 and ASTM A677M's 47F280 are the same tier under other systems (check each standard's grade table for the mapping).

#### What the loss number means physically
P1.5/50 is the watts per kilogram consumed at 1.5 T and 50 Hz. Within the 0.50 mm tier, 470 and 350 are 1.20 W/kg apart in ceiling (4.70−3.50); on a 5 kg core that is about 6 W of no-load loss — a real tier in efficiency budget and temperature margin. Note the digits are ceilings, not typical values: typical values usually sit a little below, so budgeting with the grade number is conservative and safe.

#### The price of high grades
Lower loss usually means more silicon and more brittleness: dies wear faster, thin sheets crack more readily, annealing sensitivity rises. Selection is a triangle of loss level, stamping processability and cost — not blindly picking the smallest number. For high-frequency motors moving to thinner, higher grades, the first cost to show up is die life and burr, not the price tag.

#### How design uses it
Order of selection: fix thickness by frequency ([[lamination-thickness|Lamination Thickness]]), back out the loss tier from efficiency and temperature-rise targets, then check stamping behavior and supply; in verification use measured material data, not nominal grade values ([[magnetic-circuit-check|Magnetic Circuit Check]]).

#### Grade vs standard number
A grade is a tier code; a standard number is the testing and acceptance rulebook, and drawings need both: non-oriented grades and magnetic limits per GB/T 2521.1-2016, oriented per GB/T 2521.2-2025 (in force 2026-03-01, replacing the 2016 edition); measurement is covered separately by GB/T 3655-2022 and GB/T 13789-2022. Thin gauges with no national grade (0.27/0.20 mm) run to a purchase agreement — a drawing that names only a grade and neither standard nor limit leaves acceptance with no basis.

#### Common variants (typology)
| Grade | Nominal thickness | Loss ceiling basis | Category | Typical use | Cost |
|---|---|---|---|---|---|
| 50W600 | 0.50 mm | P1.5/50 ≤ 6.00 W/kg | Non-oriented | Low-speed, cost-first general cores | High eddy loss, unsuitable at high speed |
| 50W470 | 0.50 mm | P1.5/50 ≤ 4.70 W/kg | Non-oriented | Baseline general industrial motors | Medium efficiency |
| 50W350 | 0.50 mm | P1.5/50 ≤ 3.50 W/kg | Non-oriented | High-efficiency motors | Costlier, more brittle, burr-sensitive |
| 35W300 | 0.35 mm | P1.5/50 ≤ 3.00 W/kg | Non-oriented | High-efficiency, medium frequency | More sheets, more stamping hours |
| 35W250 | 0.35 mm | P1.5/50 ≤ 2.50 W/kg | Non-oriented | High-efficiency inverter duty, higher frequency | Costlier, narrower annealing window |
| 30Q120 | 0.30 mm | P1.7/50 ≤ 1.20 W/kg | Oriented | Transformer cores | Poor transverse properties, high price |
| 30QG120 | 0.30 mm | P1.7/50 ≤ 1.20 W/kg tier (higher B) | High-induction oriented | Transformer cores | Costlier, narrower process window |

#### Wrong tier or non-conforming incoming material: field criteria
Using 470 where 350 was needed → no-load loss over budget and higher temperature rise; the criterion is measured no-load loss above the budget computed from the grade ceiling (with flux density and frequency confirmed first); mixed grades stacked together → loss scatter within a batch widens and pre/post-anneal comparisons look odd; incoming material not matching its grade → sample to GB/T 2828.1-2012 and retest P1.5/50; above the grade ceiling is a rejection; a thin gauge with no national grade accepted "to the national standard" → no basis for acceptance, judge only to the purchase agreement.

#### How to use the standard clauses
Write the drawing's material field in three parts — grade + governing standard + key limit, e.g. "50W470, GB/T 2521.1-2016, P1.5/50 ≤ 4.70 W/kg". When citing a grade table, follow the standard text; for items where the standard only defines the test method and a classification without a public limit, write "no public clause found" and accept to the agreement.

Boundary: this card only covers how to read a grade, what one tier buys and how to accept it; the thickness trade-off for eddy loss belongs to [[lamination-thickness|Lamination Thickness]], the oriented vs non-oriented choice to [[non-oriented-vs-oriented|Non-Oriented vs Oriented Steel]], stamping and annealing to [[stamping-process|Stamping Process and Dies]] and [[stacking-factor-annealing|Stacking Factor and Annealing]], coating to [[lamination-insulation-coating|Lamination Insulation Coating]]; design-side loss-budget trade-offs belong to t8 Selection and Design Flow, and core-to-frame fits to t6 Mechanical Structure and Fits.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow (reading a grade): 50W470 decoded top-down into three parts — 50 is the nominal thickness 0.50 mm, W is non-oriented cold-rolled, 470 is the P1.5/50 loss ceiling 4.70 W/kg; the digits are ceilings, not typical values">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="24" y="34" width="352" height="26" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <text x="200" y="53" font-size="20" fill="var(--brand)" text-anchor="middle">50W470</text>
    <line x1="200" y1="61" x2="200" y2="65" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M200 72 l-5 -8 h10 Z" fill="var(--gray-4)"/>
    <rect x="24" y="72" width="352" height="26" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <text x="40" y="89" font-size="13" fill="var(--text)">50 → nominal thickness 0.50 mm</text>
    <line x1="200" y1="99" x2="200" y2="103" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M200 110 l-5 -8 h10 Z" fill="var(--gray-4)"/>
    <rect x="24" y="110" width="352" height="26" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <text x="40" y="127" font-size="13" fill="var(--text)">W → non-oriented (cold-rolled)</text>
    <line x1="200" y1="137" x2="200" y2="141" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M200 148 l-5 -8 h10 Z" fill="var(--gray-4)"/>
    <rect x="24" y="148" width="352" height="26" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <text x="40" y="165" font-size="13" fill="var(--text)">470 → P1.5/50 loss limit 4.70 W/kg</text>
    <text x="40" y="202" font-size="12" fill="var(--text-2)">The digits are limits, not typical values</text>
  </g>
</svg>
```

### 一句话
50 reads thickness, W reads non-oriented, 470 reads loss; smaller is dearer.

### 使用场景
**什么时候用**
- Filling material callouts or reviewing BOMs and judging grade tiers quickly
- Comparing two supplier data sheets at the same thickness-and-loss footing
- Chasing a missed efficiency target: first check whether the grade tier was low

**什么时候不用**
- Needing precise loss data for verification — use measured magnetization and loss curves, never nominal values alone
- Discussing stamping or annealing — see [[stamping-process|Stamping Process and Dies]] and [[stacking-factor-annealing|Stacking Factor and Annealing]]
- Selecting magnets or winding wire — they have their own designation systems

### 主线位置
当前: 4
标题: Learn the design
说明: The selection detail lives in the grade: thickness and loss feed straight into magnetic and loss calculations

1. Fix thickness by frequency —— trade-off order in [[lamination-thickness|Lamination Thickness]]
2. Fix the loss tier by efficiency target —— back out the W/kg budget
3. Check processability and cost —— brittleness, die wear, supply status
4. Verify with measured data —— curves feed [[magnetic-circuit-check|Magnetic Circuit Check]]

### 容易混淆
- vs **Material standard number**：the grade encodes the material tier; the standard document (GB/T 2521.1-2016) defines testing and acceptance rules — both appear on drawings with different meanings.
- vs **The loss figure itself**：the grade's loss is a nominal value at 1.5 T / 50 Hz; a real motor works at different flux density and frequency, so loss must be recomputed from measured curves.
- vs **Hysteresis and eddy components**：the grade gives total iron loss only; separating the two for high-speed optimization needs loss-separation data or tests (see [[hysteresis-loss|Hysteresis Loss]] and [[eddy-current-loss|Eddy Current Loss]]).

### 选择题
Within the 0.50 mm tier, swapping 50W470 for 50W350 gives which direct benefit and cost?
- A. Benefit: higher saturation; cost: more expensive
- B. Benefit: lower iron loss; cost: higher price and higher brittleness risk in stamping
- C. Benefit: faster stamping; cost: lower efficiency
- D. Benefit: higher eddy loss; cost: cheaper
答案: B
解析: 470→350 is a loss-tier drop (about 1.2 W/kg) buying efficiency and thermal margin; higher grades carry more silicon, so die wear and cracking risk rise, along with price. A is wrong because saturation does not improve; C and D reverse the facts.

### 接下来学什么
- [[lamination-thickness]] —— thickness is the grade's first digits and the main eddy-loss knob
- [[loss-efficiency-design]] —— the loss tier ultimately lands in the loss budget and efficiency map

### 来源
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Strip and Sheet, Part 1: Non-oriented grain steel strip and sheet, full process: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
- GB/T 2521.2-2025 Cold-rolled Electrical Steel Strip and Sheet, Part 2: Grain-oriented steel strip and sheet, full process: State Administration for Market Regulation, Standardization Administration of China, 2025 (in force 2026-03-01, replacing the 2016 edition)
- GB/T 3655-2022 Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of an Epstein frame: State Administration for Market Regulation, Standardization Administration of China, 2022
- GB/T 13789-2022 Methods of measurement of the magnetic properties of electrical steel strip and sheet by means of a single sheet tester: State Administration for Market Regulation, Standardization Administration of China, 2022
- GB/T 2828.1-2012 Sampling procedures for inspection by attributes, Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2012
- 《电机学》Electric Machinery, 5th ed., Ch. "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
