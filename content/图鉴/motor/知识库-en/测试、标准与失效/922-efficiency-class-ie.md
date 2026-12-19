## 922. Efficiency Classes IE

- id: `efficiency-class-ie`
- 主题: `t9`

### 你可能会说

> How do IE3 and IE4 relate? What does one class higher actually cost, and when is it worth it?

### 是什么
The efficiency class (IE code) is a standard-based grading of industrial motors' rated efficiency: classes divide by rated-duty efficiency (values per the current standard's original text), higher classes mean lower loss and higher cost — an outward language; inward, it is still the loss budget (see [[loss-efficiency-design|Loss and Efficiency Design]]). It exists as a grading rather than a bare efficiency number because a 2-point efficiency difference means hundreds of kilowatt-hours a year in continuous duty: grading gives purchasing, regulators and designers one shared scale.

### 别名
IE grading、Efficiency classes、IE codes、Energy-efficiency classes

### 正文分点
#### What IE is
A standardized efficiency grading: classes by rated efficiency per power band (IE1 as the baseline, tightening upward; values per the current standard's original text); the covered objects and test methods are defined in the standard — an "IE code" is read together with its power band and test standard. IEC 60034-30-1:2014 is far more specific than "industrial motors": it covers line-operated single-speed AC motors from 0.12 to 1000 kW, 2/4/6/8 poles, rated voltage >50 V up to 1 kV; objects outside this scope (variable-speed machines, vehicle drives) are not governed by this part, and a bare "IE4" is not complete information.

#### Reading the grading: power band × pole count
The same class has different limits at different power bands and pole counts; a statement like "IE4 is two points above IE3" holds only at the same power band, the same pole count and the same standard edition. Take 7.5 kW, 4 poles, 50 Hz (table values from IEC 60034-30-1:2014):
| Class | Rated efficiency | Total loss derived from η = P_out/P_in |
|---|---|---|
| IE1 | 86.0% | about 1.22 kW |
| IE2 | 88.7% | about 0.96 kW |
| IE3 | 90.4% | about 0.80 kW |
| IE4 | 92.4% | about 0.62 kW |

Table values are revised with editions, so check the current edition before citing; the derived losses only show the magnitude, while the formal criterion remains the standard's table. Change to a smaller power or more poles and the limit for the same class changes — so "look it up" must first pin the four coordinates: power, pole count, frequency, voltage.

#### Where the classes differ: the loss account
For the 7.5 kW, 4-pole machine, going from IE3 to IE4 at the same output drops total loss from about 0.80 kW to about 0.62 kW — some 0.18 kW less, i.e. about 180 kWh less per 1000 h of running. That 0.18 kW is not free: a higher class usually comes from more copper (lower copper loss), better grades or thinner laminations (lower iron loss), optimized friction and ventilation (lower windage loss), paid for in material cost and size (see [[iron-loss-in-pmsm|Iron Loss in a PMSM]] and [[copper-loss|Copper Loss]]). So "higher is better" holds only when the energy saving recovers the cost increment.

#### Worth it or not: the whole-life account
Criterion formula: annual energy saved ΔE = P_N × (1/η_low − 1/η_high) × annual running hours h. For 7.5 kW, IE3→IE4, 4000 h/year: ΔE = 7.5 × (1/0.904 − 1/0.924) × 4000 ≈ 720 kWh/year. Payback (years) = cost increment ÷ (ΔE × electricity price) — price and increment belong to purchasing and finance, so this card gives the formula and no concrete prices. Two boundaries must be stated: at partial load the actual efficiency is below the rated point, so rated-point savings overstate the gain; and the fewer the running hours, the longer the payback, so intermittent duty may never pay back.

#### China's efficiency system and its footing
China uses "energy efficiency grades", a second language alongside IE codes: GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors (effective 2021-06-01) sets grade 3 as the minimum allowable value corresponding to IE3, grade 2 to IE4 and grade 1 to IE5, and motors below grade 3 may not be produced or sold; permanent-magnet synchronous motors are covered separately by GB 30253-2024 (published 2024-09-29, current). Note GB 18613 is a mandatory national standard (GB, not GB/T), and "grade 3" versus "IE3" is a mapping, not the same number — a contract must state which system it uses ("IE3" or "grade 3") instead of assuming the other side understands.

#### Common variants (typology)
| Object | Basis | Grading footing | Note |
|---|---|---|---|
| Line-operated single-speed industrial motor | IEC 60034-30-1:2014 | Rated-point efficiency, IE1–IE4; 0.12–1000 kW, 2/4/6/8 poles, >50 V–1 kV | The main line of this card; table value by power band and pole count |
| Variable-speed motor | IEC TS 60034-30-2:2016 | IE grading under variable speed (published 2016) | Do not apply the -30-1 rated-point table directly |
| Chinese induction motor | GB 18613-2020 | Energy efficiency grades 1/2/3, grade 3 = IE3 | Mandatory national standard with minimum-allowable force |
| Chinese PM synchronous motor | GB 30253-2024 | Energy efficiency grades (published 2024-09-29, current) | Separate from the induction-motor standard |
| Vehicle drive motor | GB/T 18488-2024 | System efficiency and efficiency map, not IE codes | Duty-weighted; a completely different footing |

#### Distortion and criteria
- Efficiency overstatement: the nameplate says IE3 but the measured efficiency is below that power band's limit (for example 7.5 kW, 4 poles needs ≥90.4%); criterion is measured efficiency below the standard table under the same test method (IEC 60034-2-1:2014); note that different test methods (different loss categories and uncertainty treatment) shift the number, so comparing across methods itself misjudges.
- Class misreading: treating IE3 as "93% efficiency", or treating the IE code and "energy efficiency grade 3" as the same number; criterion is that class, power band, pole count and edition are not all stated.
- Cross-band comparison: comparing a 3 kW IE4 directly with a 7.5 kW IE3; criterion is a mismatch in power band or pole count, making the comparison invalid.
- Outdated edition: citing a superseded table; criterion is that the cited year is not the current edition, so values may have changed.
- Partial-load misjudgment: assuming "this motor saves energy" because rated-point efficiency is high; criterion is that actual common duty deviates from the rated point, so a map or load-factor correction is needed before comparing.

#### The boundary of this atlas
IE codes address industrial motors at rated duty; automotive drive machines are judged by "efficiency map + common-region weighting" (wide duty spread) — two footings coexist; never force IE codes onto vehicle evaluation (see [[efficiency-map-test|Efficiency Map Test]]).

Boundary: this card covers only how IE classes are graded, compared and judged worth it; automotive efficiency evaluation belongs to [[efficiency-map-test|Efficiency Map Test]] and loss breakdown to [[loss-efficiency-design|Loss and Efficiency Design]]; the test methods behind the grades belong to IEC 60034-2-1:2014 and the 900-series test cards; energy-label registration and market supervision are out of scope here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="IE class bar trend (curve-type view, schematic, not measured values): four bars rise from IE1 to IE4, with a dashed arrow marking more efficiency, less loss and more cost">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
    <line x1="40" y1="50" x2="40" y2="180" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="40" y1="180" x2="370" y2="180" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="40" y="44" text-anchor="middle">Efficiency</text>
    <rect x="55" y="150" width="50" height="30" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="115" y="125" width="50" height="55" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="175" y="100" width="50" height="80" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="235" y="75" width="50" height="105" rx="2" fill="var(--brand)"/>
    <text x="80" y="168" text-anchor="middle">IE1</text>
    <text x="140" y="168" text-anchor="middle">IE2</text>
    <text x="200" y="168" text-anchor="middle">IE3</text>
    <text x="260" y="168" text-anchor="middle" fill="var(--on-brand)">IE4</text>
    <polyline points="80,150 140,125 200,100 260,75 288,66" fill="none" stroke="var(--purple)" stroke-width="1.6" stroke-dasharray="5 3"/>
    <path d="M300 60 l-13 1 l5 11 Z" fill="var(--purple)"/>
    <text x="320" y="48" text-anchor="middle" fill="var(--purple)">eff.↑ cost↑ loss↓</text>
  </g>
</svg>
```

### 一句话
Each IE class steps higher: more efficiency, less loss, more cost (heights schematic).

### 使用场景
**什么时候用**
- Specifying efficiency classes in industrial purchases and agreements
- Comparing products after confirming "same power band, same standard edition"
- Explaining energy-efficiency labels to non-specialists

**什么时候不用**
- Evaluating automotive drives over full duty — use the efficiency map
- Internal design optimization — use the loss budget
- Looking up class values — the current standard's original (not carried here)

### 主线位置
当前: 5
标题: Verify on the ground
说明: The outward efficiency language: class, power band and standard edition come as a triple

1. Know the system —— how IE grades
2. Know the footing —— power band and test standard as a pair
3. Run the worth-it account —— whole-life footing
4. Know the boundary —— industrial rated vs automotive map

### 容易混淆
- vs **Efficiency targets**：IE is "outward grading", efficiency targets are "design goals" — class language versus engineering language.
- vs **Automotive efficiency**：vehicle drives span wide duties and use map weighting; IE grades at the rated point — the footings do not interchange.
- vs **Energy labels**：labels are market-regulation language (with applicable catalogs); IE codes are technical grading — scope and force differ.

### 选择题
When comparing two industrial motors of different IE classes, the precondition is?
- A. Reading the labels suffices
- B. Same power band, same standard edition and test method
- C. Similar price
- D. Same brand
答案: B
解析: IE grading is defined per power band and updated with standard editions — "class" is not comparable across bands or editions; align the footing first (the compare-three-things discipline).

### 接下来学什么
- [[efficiency-map-test]] —— the automotive-side efficiency footing
- [[loss-efficiency-design]] —— how a class becomes a budget inward

### 来源
- IEC 60034-30-1:2014 Rotating electrical machines – Part 30-1: Efficiency classes of line operated AC motors (IE code), International Electrotechnical Commission, 2014: IE1–IE4 grading and scope (0.12–1000 kW, 2/4/6/8 poles, >50 V up to 1 kV).
- GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors, State Administration for Market Regulation & Standardization Administration of China, 2020: grade 3 minimum allowable value corresponds to IE3, grade 2 to IE4, grade 1 to IE5.
- IEC 60034-2-1:2014 Rotating electrical machines – Part 2-1: Standard methods for determining losses and efficiency from tests, International Electrotechnical Commission, 2014: the test-method basis for efficiency determination (an "efficiency overstatement" verdict requires the same method).
- IEC TS 60034-30-2:2016 Rotating electrical machines – Part 30-2: Efficiency classes of variable speed AC motors (IE code), International Electrotechnical Commission, 2016: the variable-speed footing, not interchangeable with -30-1.
- GB 30253-2024 Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors, State Administration for Market Regulation & Standardization Administration of China, 2024: the PM synchronous motor energy-efficiency basis.
- GB/T 18488-2024 Electric drive motor systems for electric vehicles, State Administration for Market Regulation & Standardization Administration of China, 2024: the vehicle drive-motor efficiency and test footing, used here for the boundary.
