## 840. Reliability Targets

- id: `reliability-targets`
- 主题: `t8`

### 你可能会说

> How does "reliable" become a design input? With the life target fixed, how do parts share it?

### 是什么
Reliability targets turn "how long without trouble" into design input: a life target plus duty spectrum defines the stress picture, and a failure-mode list with rate allocation splits the machine-level goal onto parts — reliability is allocated, not tested in. Why it deserves its own card: it is not a single metric but a budget table, and it sets where every downstream part check card gets its target.

### 别名
Life target、Reliability allocation、Failure budget、Durability goal

### 正文分点
#### How the goal is set
A reliability goal must be a triple: the life metric (B10, MTBF or L10 — pick one and say which), the duty spectrum (load profile, speed profile, ambient temperature distribution, start-stop frequency), and the acceptance basis (confidence and sample size). A bare "15,000 hours" is empty: 15,000 h continuous and 15,000 h accumulated with ten starts a day are two entirely different stress pictures — the first is thermal-ageing dominated, the second mechanical-fatigue and start-impact dominated. The engineering way: fix the machine B10 or design life first, write the duty spectrum by time share (say 3,000 h/year over 10 years, 6 starts/day), then state the verification confidence.
B10 means "the time at which 10% have failed", not average life; converting to MTBF requires stating the distribution assumption (exponential or Weibull), and B10 must not be used directly as MTBF. If this step is vague, every downstream part target floats.

#### Quantifying the duty spectrum
A duty spectrum must be computable: cut the mission profile into steady segments, each with load (torque or radial force), speed, time share and ambient temperature, then reduce to equivalent values. Bearings use the life-exponent weighted load: P_m=[Σ(P_i^k·n_i·t_i)/Σ(n_i·t_i)]^(1/k), k=3 for ball bearings and 10/3 for rollers; temperature rise is weighted by loss; magnets are checked at the hottest point, not the average temperature.
Worked example (engineering illustration): a 3,000 r/min motor sees bearing radial loads of 1,000 N for 60% of the time, 1,400 N for 30% and 2,000 N for 10% (start impacts and misalignment included), at constant speed. P_m=(0.6×1,000³+0.3×1,400³+0.1×2,000³)^(1/3)≈1,305 N. If sized at the [[rated-point-and-overload|Rated Point and Overload]] rating of 1,000 N, life is overestimated by (1,305/1,000)³≈2.2× — an unquantified duty spectrum inflates life directly. The temperature spectrum behaves the same way: 40 °C versus 55 °C ambient is a "halving per 10 K" order of magnitude for insulation life, and averaging to 25 °C hides it.

#### Reliability allocation: splitting the machine goal onto parts
In a series system failure rates add approximately: λ_machine=Σλ_i (engineering approximation for independent parts where any failure fails the machine), with MTBF=1/λ. Method: build the failure-mode list first (FMEA, GB/T 7826-2012), allocate budget shares by weak link and historical data, then convert the shares into targets for each part's check card.
Worked example: machine target B10=15,000 h (exponential approximation λ=1/15,000=6.67×10⁻⁵/h). Allocation: bearings 50%, insulation 20%, magnets 15%, joints 15%. Bearings get λ=3.33×10⁻⁵/h, a characteristic life of about 30,000 h; since L10 is the 10% failure point rather than average life, the bearing L10h target is 24,000 h with a further 1.25 safety factor (24,000×1.25=30,000 h). The four budgets must add up to the machine budget; any "verbally waived" item distorts the whole account.
Allocation is not equal sharing: bearings usually take the largest share (40%–60%) because they wear; insulation and magnets follow the temperature spectrum; joints follow thermal-cycle count. Shares come from the failure-mode list and field repair data, not intuition; if an item's historical failure rate is clearly above its share, fix the design before arguing about the target.

#### Derating and margin: cashing the budget
Temperature derating: the winding design point keeps ≥10% margin to the F class 105 K limit, i.e. ≤94.5 K (see [[insulation-class|Insulation Class and Thermal Margin]]); insulation life follows the Montsinger 10 K rule (life roughly halves per 10 K, an empirical rule, not a standard clause), so 92 K versus 102 K differs about 2× in life — margin buys life directly. Electrical derating: 10%–15% headroom on DC-bus voltage, 10%+ on current; magnets at 150 °C need H_d≤0.8×Hcj(150 °C) (20% demag margin, a company basis; see [[magnet-temperature-risk|Magnet Temperature Risk]]); the bearing L10h from the rating is further multiplied by 1.2–1.5 (see [[bearing-life-design|Bearing Life Check]]). Mechanical derating: critical-speed safety factor ≥1.25, key and interference fits 1.5–2 depending on duty.
The price of derating belongs in the account: 10 K more thermal margin usually means more copper/iron or a larger cooling system, paid in cost and volume. The reliability target exists to make "how much margin" defensible, not to thicken everything without limit — margin beyond the allocation table is also waste.

#### A complete worked example: does the 15,000 h goal hold?
Using the 3,000 r/min, 6206 platform above (C≈19.5 kN, typical): P_m=1,305 N, L10h=(19,500/1,305)³×10⁶/(60×3,000)≈18,500 h. The allocation table requires bearing L10h≥24,000 h (30,000 h after the 1.25 factor), so 18,500 h fails; the bearing budget is overrun about 24,000/18,500≈1.30×. Switching to 6207 (C≈25.5 kN, typical): L10h=(25,500/1,305)³×5.56≈41,400 h, margin 41,400/30,000≈1.38, pass; the price is the end-bell bearing bore growing from φ62 to φ72 and higher bearing/end-bell cost.
Temperature rise: design point 92 K gives a margin rate of (105−92)/105=12.4%≥10% against F class 105 K, pass; if the duty spectrum has a large 55 °C ambient share, recomputing at the hottest ambient may leave only 5–8 K, in the 0–10% conditional band, requiring derating or more cooling.
Magnets: H_d=520 kA/m at 150 °C. SH has Hcj(150 °C)≈1,592×(1−0.0055×130)≈453 kA/m, criterion H_d≤0.8×453≈363 kA/m — fail; UH≈567 kA/m → 0.8×567≈454 kA/m — still fail; EH≈681 kA/m → 0.8×681≈545 kA/m ≥520 kA/m — pass. The magnet budget is overrun: either switch to EH (Br down about 15.6%, torque capability falls) or strengthen cooling to lower the magnet temperature.
Conclusion: two of the four budgets (bearings, magnets) are overrun, so the 15,000 h machine goal does not hold; the fix is a bearing change plus a magnet change (higher cost) or a target lowered to what the design supports. A reliability target is not "announced" — it stands only when all four budgets have been computed.

#### The verification loop: how many samples, how long
Life is not proven by running one prototype to the end; it is proven by accelerated tests plus statistics. The zero-failure binomial sample size is n=ln(1−C)/ln(R): to demonstrate B10 (R=0.9) at 90% confidence (C=0.9) needs n=ln(0.1)/ln(0.9)≈21.85, i.e. 22 units all running past the target time; at 50% confidence only n=ln(0.5)/ln(0.9)≈6.6, i.e. 7 units.
Time is compressed by the acceleration factor: under the 10 K rule, testing 30 K above the duty temperature gives AF=2³=8, so a 15,000 h target becomes 15,000/8≈1,875 h on test. The precondition is that the failure mechanism is unchanged (still thermal ageing, no new mode introduced), otherwise the accelerated result cannot be extrapolated. After the test, close the loop with failure analysis and confirm the failure modes match the FMEA list — what is verified is "the allocation is sound", not "the life is achieved".
The statistical principles for sample size and confidence come from GB/T 5080.1-2012 (test conditions and statistical test principles); exact sampling plans are per the standard.

#### Failure symptoms and field criteria
- Infant mortality (β<1): the first 5% of a batch fail far below B10, concentrated in assembly/material defects (brinelled bearings, turn-to-turn winding damage, chipped magnets); criterion: Weibull shape β<1, or abnormally high failure rate in the first 1,000 h.
- Wear-out (β>1): lives cluster near the budget — bearing raceway spalling, insulation thermal ageing, solder-joint fatigue; criterion: measured B10 deviates >20% from the allocation table, meaning the budget or derating was wrong.
- Early bearing spalling: calculated L10h 18,500 h but field failures at 8,000–10,000 h in volume usually mean the duty spectrum was underestimated (actual load/speed above assumption) or grease life was ignored; criterion: spall location does not match the assumed load spectrum.
- Insulation thermal ageing: sustained rise >105 K (F class) or hotspot >155 °C, falling insulation resistance and turn-to-turn shorts; criterion: batch-wide temperature-rise overrun plus winding discoloration/embrittlement.
- Magnet demagnetization: under high temperature plus field weakening, back-EMF drops >5%, torque falls, current rises; criterion: temperature-corrected back-EMF deviates >5% from design.
- Solder/lead fatigue: large ΔT per start-stop cycle cracks joints and raises contact resistance; criterion: open circuit before the start-stop count reaches 0.8× the allocated budget.
Fit field failure data to Weibull and compare shape parameter and B10 with the allocation table: that distinguishes "the budget was split wrong" from "manufacturing did not deliver the design".

#### How to use the standard clauses
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles gives system-level requirements and tests; EV reliability targets usually hang under the vehicle life and duty spectrum — the allocation method here applies, while the specific life figure follows the vehicle and contract.
- GB/T 5080.1-2012 Reliability testing — Part 1: Test conditions and statistical test principles gives test conditions and statistical test principles; design sample size, confidence and decision rules per its principles, with exact sampling tables per the standard.
- GB/T 7826-2012 System reliability analysis techniques — Failure mode and effects analysis (FMEA) procedure gives the FMEA procedure; the failure-mode list is the input to the allocation table — list first, shares second.
- GB/T 755-2025 Rotating electrical machines — Rating and performance gives temperature-rise limits and performance guarantees; the F class 105 K limit comes from here, while the 10 K insulation-life rule is engineering practice, not a clause of it.
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation gives thermal classes (B/F/H etc.) and designation, the class basis of the insulation budget.
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life gives L10 and rating definitions; the bearing budget is computed with it.
- IEC 60034-1:2022 Rotating electrical machines — Part 1: Rating and performance gives the general rating and performance basis, used alongside GB/T 755-2025.

#### Common variants (typology)
| Metric | Definition | Use | Conversion note |
|---|---|---|---|
| B10 life | Time at which 10% have failed | Volume products, life claims | Not average life; converting to MTBF needs a distribution assumption |
| L10 bearing life | Bearing life at 90% reliability | Bearing selection | Bearing body only; excludes grease life and contamination |
| MTBF | Mean running time between failures of a repairable system | Industrial repairable equipment | Exponential assumption; do not apply to non-repairable parts |
| Mission reliability | Probability of completing one mission | Aerospace/safety-related parts | Different time basis; not directly convertible to life |
Allocation methods also vary: equal allocation (λ_i=λ/n) is simplest but treats bearings and joints alike and usually under-budgets bearings; proportional allocation from historical failure rates fits reality best but depends on data quality; weak-link-first (protect bearings/insulation first) suits a new platform without data; cost-reliability weighted optimization is mathematically best but needs a cost model and is common in platform trade-offs.
EV and industrial bases must not be mixed: EV targets follow vehicle life and duty spectrum (system level, GB/T 18488-2024), industrial motors follow annual running hours and continuous/intermittent rating; the two B10 bases are not interchangeable, and quotations and warranty terms must state which one is meant.

Boundary: this card covers only how the life goal is set, split into part budgets, cashed in through margins and verified; how bearing L10, insulation rise or magnet demag margin are each computed belongs to their check cards, failure morphology is [[failure-overview|Failure Overview]], and test methods are [[test-overview|Test Overview]] and [[temperature-rise-test|Temperature Rise Test]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Reliability goal split into part budgets (flow view): the machine life goal and duty spectrum at top branch down to bearings, insulation, magnets and joints; all four must hold, and any overrun fails the whole machine">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="110" y="30" width="180" height="34" rx="6" fill="var(--brand)" fill-opacity=".14" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="200" y="52" text-anchor="middle" fill="var(--text)">Life × duty spectrum</text>
    <line x1="200" y1="64" x2="200" y2="84" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M195 82 L200 90 L205 82 Z" fill="var(--gray-4)"/>
    <line x1="68" y1="92" x2="332" y2="92" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="68" y1="92" x2="68" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="156" y1="92" x2="156" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="244" y1="92" x2="244" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="332" y1="92" x2="332" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="28" y="104" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="116" y="104" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="204" y="104" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="292" y="104" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="68" y="126" text-anchor="middle" fill="var(--text)">Bearings</text>
    <text x="156" y="126" text-anchor="middle" fill="var(--text)">Insulation</text>
    <text x="244" y="126" text-anchor="middle" fill="var(--text)">Magnets</text>
    <text x="332" y="126" text-anchor="middle" fill="var(--text)">Joints</text>
    <text x="68" y="146" text-anchor="middle" font-size="12" fill="var(--text-3)">L10</text>
    <text x="156" y="146" text-anchor="middle" font-size="12" fill="var(--text-3)">thermal</text>
    <text x="244" y="146" text-anchor="middle" font-size="12" fill="var(--text-3)">demag</text>
    <text x="332" y="146" text-anchor="middle" font-size="12" fill="var(--text-3)">fatigue</text>
    <line x1="28" y1="174" x2="372" y2="174" stroke="var(--orange)" stroke-width="1.6"/>
    <text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--orange)">Any part over budget = machine fails</text>
  </g>
</svg>
```

### 一句话
Four part budgets share one goal; one overrun sinks it.

### 演示注解

Figure note: flow view — machine life goal split into four part budgets.

### 使用场景
**什么时候用**
- Setting life goals and duty spectra at specification stage
- Checking part margins against the allocation during verification
- Tracing early-life failures against the allocation table

**什么时候不用**
- Single-part life algorithms — the part check cards
- Failure morphology — see [[failure-overview|Failure Overview]]
- Temperature verification — see [[temperature-rise-test|Temperature Rise Test]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's life dimension: goals decompose to parts, margins land on every drawing

1. Set the goal —— life × duty spectrum as a pair
2. Allocate —— weak links take budgets
3. Land the margins —— thermal / electrical / mechanical derating
4. Close the loop —— accelerated tests + failure loop

### 容易混淆
- vs **"Tested-in reliability"**：tests can only falsify and sample-verify; reliability's substance is allocation and derating — tests are the final confirmation.
- vs **MTBF**：MTBF (Mean Time Between Failures, the average running time between two failures of a repairable system) suits repairable systems; consumer/industrial motors more often use life (B10/L10) footings — do not mix the two.
- vs **Safety factor**：safety factor governs "one load, no failure"; reliability governs "long-run probability" — margin is both a safety factor and a life budget.

### 选择题
For a "15,000-hour machine life" claim to hold, which is necessary?
- A. Running a prototype continuously for 15,000 hours
- B. A defined duty spectrum + sound per-part failure allocation + landed design margins
- C. Top-tier efficiency
- D. The highest magnet family
答案: B
解析: Life goals pair with duty spectra and stand on per-part allocation plus landed margins. A is impractical and unnecessary (accelerated tests + the loop replace it); C and D have no direct mapping to the life goal.

### 接下来学什么
- [[failure-overview]] —— the failure-side mirror of the allocation table
- [[failure-analysis-loop]] —— the loop verifying allocation soundness

### 来源
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles: State Administration for Market Regulation / Standardization Administration of China, issued and effective 2024-05-28
- GB/T 5080.1-2012 Reliability testing — Part 1: Test conditions and statistical test principles: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, issued 2012-11-05, effective 2013-02-15
- GB/T 7826-2012 System reliability analysis techniques — Failure mode and effects analysis (FMEA) procedure: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, issued 2012-11-05, effective 2013-02-15
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, issued 2014-05-06, effective 2014-10-28
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2010
- IEC 60034-1:2022 Rotating electrical machines — Part 1: Rating and performance: International Electrotechnical Commission (IEC), 2022
