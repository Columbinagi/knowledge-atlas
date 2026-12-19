## 900. Test Overview

- id: `test-overview`
- 主题: `t9`

### 你可能会说

> What does "test the motor" actually cover? Are routine checks and type tests the same thing?

### 是什么
Motor testing runs on two lists: routine tests (every unit, fast pass/fail) and type tests (once per new design or revision, full verification); this card is the t9 map — the test cards each cover "what, how, judged by what", and the standards cards cover "on whose authority".

### 别名
Motor test system、Routine tests、Type tests、Production-line tests

### 正文分点
#### The routine list
Quick checks every unit passes: insulation resistance and hi-pot (see [[insulation-resistance-hipot|Insulation Resistance and Hi-Pot Test]]), winding DC resistance (see [[winding-resistance-measurement|Winding Resistance Measurement]]), rotation and direction confirmation, appearance and marking; some lines add a post-magnetizing flux sample (see [[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]]) — minutes per unit, verdict "pass/fail".

#### The type-test list
Full suite per new design or major revision: temperature rise (see [[temperature-rise-test|Temperature Rise Test]]), efficiency and losses (see [[efficiency-map-test|Efficiency Map Test]]), torque-speed characteristics (see [[torque-speed-curve-test|Torque-Speed Curve Test]]), vibration and noise (see [[vibration-noise-test|Vibration and Noise Test]]), hi-pot and impulse turn testing — items and criteria per standards and agreements (see [[iec-60034-family|The IEC 60034 Family]]).

#### How the lists relate
Type tests prove "this design meets target"; routine tests prove "this unit did not slip" — the former is design verification, the latter production consistency; most type-test items have a simplified routine counterpart.

#### How to read a report
Read three things first: duty and criteria footing (ratings, ambient), instrument and measurement-point setup, conclusion versus limits — a report without footings cannot be re-verified (see [[design-review-process|Design Review]]).

#### Why two lists, not one
One list answers for the design, the other for each individual unit. A type test needs a dynamometer, a temperature-rise room and an acoustic environment; a round takes days and is done once per design. A routine test must finish in about a minute, so it can only carry the few quantities most likely to slip in assembly and materials. Merging the two into one list leaves two outcomes only: the line is dragged to a crawl, or design defects leak to the market. Splitting the lists is not a process preference; it is the allocation of verification cost against escape risk.

#### The test order matters
The routine order is nearly fixed: cold DC resistance (with the winding temperature recorded) → insulation resistance → dielectric strength and impulse turn test → no-load / locked-rotor → appearance and connections. The reason: dielectric strength is a destructive stress, so insulation resistance must be measured first to leave a baseline; measure again after the hi-pot and a lower reading is evidence of insulation damage. The type-test list adds temperature rise, efficiency, load characteristics, short-time over-torque, overspeed, vibration and noise on top of the routine items: temperature rise must follow the cold-resistance reading (temperature baseline), and overspeed and over-torque come last because they may cause irreversible damage. Get the order wrong and the data is not merely biased; the whole run is void.

#### Key numbers and where they come from
A criterion is not one number but a set of numbers with a footing: cold insulation resistance ≥5 MΩ (GB/T 14711-2025 General requirements for safety of small and medium size rotating electrical machines, clause 22.2, for machines with AC rated voltage up to 1000 V and DC up to 1500 V); the common dielectric-strength footing U = 2U_N + 1000 V, not below 1500 V, held for 1 min (a 380 V machine gives 1760 V; GB/T 755-2025 Rotating electrical machines — Rating and performance and GB/T 14711-2025 both cover this, exact values and clauses per the standard text); resistance-method temperature-rise limits of 80 K for class B, 105 K for class F, 125 K for class H (GB/T 755-2025, referred to a 40 ℃ coolant and 1000 m altitude); a three-phase DC resistance unbalance of 2% as a common acceptance value (typical, varies with manufacturer specification and agreement); overspeed at 1.2 times the maximum speed and short-time over-torque at 1.6–2.5 times rated torque (GB/T 1032-2023 Test methods for three-phase asynchronous motors lists the methods; values per the text and the agreement). Drive-motor systems for vehicles follow the inspection rules of GB/T 18488-2024 Electric drive motor systems for electric vehicles.

#### Four forms of criteria
An absolute limit (no breakdown or flashover in the hi-pot, insulation resistance ≥5 MΩ) decides pass/fail; a statistical criterion (three-phase resistance unbalance, spread of insulation resistance within a batch) decides whether the process is stable; a curve envelope (efficiency map, torque-speed, back-EMF waveform) decides whether the behaviour resembles the design; a relative criterion (temperature rise = measured value minus coolant temperature, then corrected for altitude) decides whether margin is sufficient. The same machine can "pass" differently under the four, so a report must state which one it used.

#### In-house or outsourced
A full type-test bench is a serious investment (dynamometer, temperature-rise room, acoustic room); it pays only when volume amortises it or revisions come often. Most projects outsource the type test and keep just three instruments on the line: hi-pot set, megohmmeter, DC resistance meter. Outsourcing costs schedule and footing control, so the agreement must pin down duty, measurement points and the criteria version; in-house costs depreciation and staff, but revision testing is fast.

#### When a reading looks wrong
Sort into three classes first: design shortfall (a type-test item or key item out of limit), process drift (batch spread, a single unit out of limit while the design matches history), measurement-footing error (temperature not recorded, instrument not calibrated, different measurement points). Three distinguishing signals: batch hi-pot breakdown usually means scratched slot insulation or insufficient creepage at the leads; a whole batch low on insulation resistance that recovers after drying is moisture, not an insulation defect; high no-load current with normal DC resistance points to uneven air gap and turn count. Mix the three up and a process problem gets reworked as a design problem.

#### How to use the clauses
This card only assigns the work, not the clauses: performance and temperature rise → GB/T 755-2025; test methods for asynchronous machines → GB/T 1032-2023; drive-motor systems for vehicles → GB/T 18488-2024; safety (insulation resistance, dielectric strength) → GB/T 14711-2025; efficiency grades → GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors and GB 30253-2024 Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors; vibration limits → GB/T 10068-2020. Confirm the edition and scope first, then find the "test methods" and "limits" clauses — method and limit often sit apart.

#### Common variants (typology)

| Type | Purpose | Coverage | Frequency | Criteria |
|---|---|---|---|---|
| Type test | Prove the design meets target | Full suite | Once per new design or major revision | Standard limits + agreement |
| Routine (production) test | Screen out non-conforming units | Quick items | Every unit | Pass/fail |
| Sampling inspection | Monitor batch quality | Selected items | Per batch or per period | Statistical |
| Acceptance test | Prove delivery meets the agreement | Agreed items | On delivery | Agreement limits |
| Investigative test | Map behaviour, find mechanisms | Custom | On demand | No fixed criteria |

A batch may also carry a first-article check and a periodic confirmation check: the first guards against a drifting fixture on the first piece, the latter re-measures key items on one unit per quarter or year against slow line drift. Neither is a type test; both still use the limits the type test established.

Boundary: this card covers only the two test lists, test order and report reading; what each test measures and how belongs to the test cards from [[insulation-resistance-hipot]], the standards family to [[iec-60034-family]], and failure mechanisms to [[failure-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Process comparison diagram (two routes): the top route is a new design passing full type tests to prove the design, the bottom route is every production unit passing simplified routine tests to prove consistency; the dashed arrow marks the reduction from type-test items to routine items">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="46" width="150" height="52" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="115" y="78" text-anchor="middle" fill="var(--text)">Type test · design</text>
    <rect x="250" y="46" width="120" height="52" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
    <text x="310" y="78" text-anchor="middle" fill="var(--text)">Design proven</text>
    <rect x="40" y="136" width="150" height="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="115" y="168" text-anchor="middle" fill="var(--text)">Routine · each unit</text>
    <rect x="250" y="136" width="120" height="52" fill="none" stroke="var(--border)" stroke-width="1.6"/>
    <text x="310" y="168" text-anchor="middle" fill="var(--text)">Unit consistency</text>
    <line x1="190" y1="72" x2="242" y2="72" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M250 72 l-10 -5 v10 Z" fill="var(--brand)"/>
    <line x1="190" y1="162" x2="242" y2="162" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M250 162 l-10 -5 v10 Z" fill="var(--text-3)"/>
    <line x1="115" y1="98" x2="115" y2="126" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <path d="M115 136 l-5 -10 h10 Z" fill="var(--gray-4)"/>
    <text x="124" y="119" font-size="12" fill="var(--text-2)">simplified</text>
    <line x1="122" y1="115" x2="116" y2="115" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Read duty, points and limits first</text>
  </g>
</svg>
```

### 一句话
Type tests prove the design; routine tests prove every unit — full versus simplified.

### 演示注解

Figure note: Flow comparison. The top path is the type test, ending in a design-proven certificate; the bottom path is the routine test, ending in per-unit consistency; the dashed arrow shows the reduction from a type-test item to its routine counterpart, and the bottom note reminds the reader to check duty and limits first.

### 使用场景
**什么时候用**
- Planning the verification program of a new motor project
- Defining routine items and criteria for the production line
- Auditing third-party or supplier reports for footing

**什么时候不用**
- One test's details — its own card
- The standards system itself — see [[iec-60034-family|The IEC 60034 Family]]
- Failure hunting — see [[failure-overview|Failure Overview]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: The verification map: two lists carry two kinds of proof

1. Set the lists —— type vs routine, each its proof
2. Fix the criteria —— aligned with agreement and standards
3. Fix the footing —— duty, points, instruments
4. Audit reports —— three things first

### 容易混淆
- vs **Type tests**：not "stricter routine checks" — they are design-verification activities proving a design; routine tests are screening activities.
- vs **Acceptance tests**：acceptance addresses "this delivered unit meets the agreement"; type tests do the design's full verification — scopes can differ.
- vs **Sampling inspection**：sampling is statistical QC; routine testing is per-unit — different gate levels.

### 选择题
A new design's "efficiency map" belongs to which list?
- A. Routine, every unit
- B. Type tests, per new design/revision
- C. Assembly in-process checks
- D. Not a test
答案: B
解析: The efficiency map is design-level verification over full duty, costly and slow — a type test; routine tests use simplified items (resistance, insulation, free rotation) for consistency.

### 接下来学什么
- [[insulation-resistance-hipot]] —— the first routine item's criteria
- [[efficiency-map-test]] —— the type-test centerpiece

### 来源
- 《旋转电机 第1部分：额定值和性能》Rotating electrical machines – Part 1: Rating and performance, IEC 60034-1:2017: International Electrotechnical Commission, 2017
- 《旋转电机 定额和性能》Rotating electrical machines – Rating and performance, GB/T 755-2019: State Administration for Market Regulation, Standardization Administration of China, 2019
- 《中小型旋转电机通用安全要求》General requirements for safety of small and medium size rotating electrical machines, GB/T 14711-2025: State Administration for Market Regulation, Standardization Administration of China, 2025 (issued 2025-05-30, effective 2025-12-01; clause 22.2 cold insulation resistance not below 5 MΩ)
- 《三相异步电动机试验方法》Test methods for three-phase asynchronous motors, GB/T 1032-2023: State Administration for Market Regulation, Standardization Administration of China, 2023 (issued 2023-09-07, effective 2024-04-01)
- 《电动汽车用驱动电机系统》Electric drive motor systems for electric vehicles, GB/T 18488-2024: State Administration for Market Regulation, Standardization Administration of China, 2024 (issued and effective 2024-05-28)
- 《电动机能效限定值及能效等级》Minimum allowable values of energy efficiency and energy efficiency grades for motors, GB 18613-2020: State Administration for Market Regulation, Standardization Administration of China, 2020 (issued 2020-05-29, effective 2021-06-01)
- 《轴中心高为56 mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration, GB/T 10068-2020: State Administration for Market Regulation, Standardization Administration of China, 2020
