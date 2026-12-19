## 820. Bearing Life Check

- id: `bearing-life-design`
- 主题: `t8`

### 你可能会说

> What is that L10 in the bearing life formula? How does a duty cycle become "so many hours"?

### 是什么
Bearing life checking converts the duty cycle into an equivalent load and computes L10: rated dynamic load, equivalent load and speed give life in hours; a motor's real enemies are often electrical erosion and contamination — the life account must balance with the failure account. What it answers is "for this duty cycle, how many hours will this size last, and is that enough", not "will the bearing fail".

### 别名
Bearing L10 life、Equivalent-load conversion、Bearing selection check、B10 life

### 正文分点
#### Where the life check sits in the selection chain
The thermal check decides whether the winding burns, the mechanical check whether the rotor bursts; the bearing life check decides how long the support lasts. It comes late in the chain yet often reverses earlier decisions: the bearing bore sets the shaft journal diameter, and the journal diameter sets the shaft's critical speed and deflection (see [[critical-speed-check|Critical Speed Check]]). So when life comes out short, swapping in the next bearing size is not the whole fix — journal, span and critical speed must be re-checked. Boundary: this card covers only how life is computed, how the criterion is set, and where to adjust when it fails; bearing structure selection belongs to [[bearing-and-shaft-system|Bearings and Shaft System]], failure morphology to [[bearing-failure-analysis|Bearing Failure Analysis]], fits and clearance to [[bearing-fits-inner-outer|Bearing Fits]].

#### What L10 is and the formula
Per GB/T 6391-2010 Rolling Bearings — Dynamic Load Ratings and Rating Life, the basic rating life L10 is the life that 90% of a batch of identical bearings reach or exceed, in revolutions; in engineering practice it is converted to hours: L10h = (C/P)^k × 10⁶/(60n). Here C is the basic dynamic load rating (N, taken from the bearing maker's catalog), P the equivalent dynamic load (N), n the speed (r/min) and k the life exponent — k = 3 for ball bearings, 10/3 for roller bearings. The 10⁶ converts "million revolutions" to revolutions, and 60n is revolutions per hour.
Two points are easy to get wrong. First, L10 is a 90% percentile, not "all of them reach it"; when higher reliability is required, multiply by the reliability factor a1 (a1 < 1 for 95% or 99%, with values from the table in GB/T 6391-2010). Second, k differs: at the same load multiple a roller bearing loses life faster than a ball bearing, yet a roller bearing has a higher C and better stiffness — the first trade-off in the typology below.

#### Turning a duty cycle into an equivalent load
A motor does not sit at its rated point. List the duties as load P_i, speed n_i and time share t_i, then take the speed-weighted equivalent load: P_m = [Σ(P_i^k·n_i·t_i)/Σ(n_i·t_i)]^(1/k). Note the denominator is Σ(n_i·t_i), the total revolutions, not Σt_i — life is spent in revolutions, so a low-speed duty running the same hours consumes less life.
Peak duties usually hold a small time share, but the load is raised to the k-th power before averaging: a 1.4× load at a 10% share can contribute more life damage than the rated load at a 60% share. That is why "one heavy hit now and then" is not small on the life account, and why the duty cycle must come from measurement or vehicle-level statistics rather than guesswork.

#### Worked example: 6205 or 6206 for this duty cycle
Take a 30 kW drive motor whose bearing duty cycle is: 60% of the time at 3000 r/min with 500 N radial load; 30% at 6000 r/min with 900 N; 10% at 9000 r/min with 1200 N. Target life 20000 h, safety factor 1.2, i.e. computed life ≥ 24000 h.
Step one, mean speed and equivalent load:
- Σ(n_i·t_i) = 0.6×3000 + 0.3×6000 + 0.1×9000 = 4500 r/min;
- Σ(P_i³·n_i·t_i) = 500³×1800 + 900³×1800 + 1200³×900 ≈ 3.09×10¹²;
- P_m = (3.09×10¹²/4500)^(1/3) ≈ 882 N.
Step two, life for the candidate sizes (C from catalog typical values, varying by maker: 6205 about 14.0 kN, 6206 about 19.5 kN):
- 6205: C/P ≈ 15.9, L10h ≈ 15.9³×10⁶/(60×4500) ≈ 1.48×10⁴ h;
- 6206: C/P ≈ 22.1, L10h ≈ 22.1³×10⁶/(60×4500) ≈ 4.0×10⁴ h.
Step three, back-calculate the required C: C_req = P_m×(L_target×60n/10⁶)^(1/3) = 882×(24000×270000/10⁶)^(1/3) ≈ 16.5 kN. The 6205's 14.0 kN is short, the 6206's 19.5 kN passes. Conclusion: choose the 6206 for this duty cycle — but the price is a journal growing from 25 mm to 30 mm, so the shaft's critical speed and deflection must be recomputed (see the journal example in [[critical-speed-check|Critical Speed Check]]).

#### Criteria: target life, safety factor, three books
The first book is life: L10h ≥ target life × safety factor. Target life follows the application — 20000–40000 h is common for traction drive motors (platform products take the upper end), while industrial pumps and fans may ask 40000–60000 h; the safety factor is commonly 1.2–1.5 because the duty cycle itself carries statistical error. The second book is lubrication: grease life depends strongly on temperature, with the rule of thumb that every 15 K rise roughly halves grease life (typical value, varying by grease); grease life and L10h are independent clocks and the earlier one ends service. The third book is temperature: bearing temperature is limited by grease and cage material, with grease-lubricated deep-groove ball bearings commonly held within 90–95 °C (typical values, varying by grease and bearing catalog); when that is exceeded, fix the heat path rather than adding safety factor.
Pushing the example one step further shows how the three books fight: the 6206's L10h of about 4.0×10⁴ h looks comfortably above 24000 h; but if the bearing runs at 90 °C, 20 K above the grease's reference temperature, grease life falls to about 40%, roughly 1.6×10⁴ h, and expires first. The real conclusion is then not "fit a bigger bearing" but "lower the bearing temperature or switch to oil lubrication" — the life book must be balanced against the lubrication book.

#### Three motor-specific corrections
The formula models an ideal clean world; a motor adds three books. The first is shaft-current electrical erosion: the inverter's common-mode voltage builds a shaft voltage, which breaks down the oil film and discharges, pitting the raceway into a washboard pattern and cutting life to a fraction of the computed value; the countermeasures are insulated bearings, ceramic balls or a grounding brush, and the criterion is a shaft voltage above the bearing maker's limit (typically 0.5–1 V, varying by maker). The second is lubrication and contamination: dust, moisture and seal failure all pull actual life below L10, and ISO 281:2007 Rolling Bearings — Dynamic Load Ratings and Rating Life folds lubrication and contamination into the modified life through the factor a_iso, with values to be taken from the standard text. The third is fit and preload: interference, roundness and end-bell coaxiality all reshape the load distribution (see [[bearing-fits-inner-outer|Bearing Fits]]); too loose a fit frets, too tight a fit eats clearance, and both are "load outside the formula".

#### Back-calculating when measurement disagrees
The most common field case is "calculated 40000 h, spalled at 20000 h". Back-calculate first: if measured life is only 55% of computed, then with L ∝ (C/P)³ the actual equivalent load is about (1/0.55)^(1/3) ≈ 1.22 times the computed value — P was underestimated by roughly 22%, usually because the duty cycle missed a peak or the belt/gear radial load was left out. If the back-calculated load agrees but life is still short, look at the modification factors: under-lubrication, contamination, interference eating clearance, shaft current — all four pull a_iso far below 1. The value of the back-calculation is that it splits "life too short" into "load mis-stated" and "service conditions worse than assumed", two completely different corrective directions.

#### Failure symptoms and field criteria
- Fatigue spalling: pitting and spall craters on the raceway, BPFO/BPFI characteristic frequencies and harmonics in the vibration envelope spectrum, rising acceleration RMS. Criterion: computed L10h < target × 1.2, or measured/computed life < 0.5 with the duty cycle re-verified.
- Electrical erosion: evenly spaced washboard fluting on the raceway, blackened grease with metal debris. Criterion: shaft voltage above the bearing maker's limit (typically 0.5–1 V, varying by maker), or fluting found on teardown.
- Lubrication failure: discolored, coked or lost grease, polished cage, persistently high temperature rise. Criterion: bearing temperature above 90–95 °C (typical grease-lubricated limit) or grease life < L10h.
- Fretting corrosion: reddish oxide powder on the fit surface, relative rotation marks between inner ring and journal. Criterion: interference below the minimum for the fit code in GB/T 1800.1-2020, or rust powder found on teardown.
- Cage fracture: mostly in the high-speed segment (9000 r/min here), linked to under-lubrication, centrifugal load and shock. Criterion: dn value beyond what the lubrication method allows — the 6206 at 9000 r/min reaches dn ≈ 4.1×10⁵ mm·r/min, already near the upper limit for high-speed grease.

#### How to use the standard clauses
- GB/T 6391-2010 Rolling Bearings — Dynamic Load Ratings and Rating Life supplies the definition of basic rating life, the L10 formula and the life exponents, and is the root of any life calculation; C is issued by the maker per that method and must not be estimated in-house.
- Reliability modification: for 95% or 99% reliability multiply by a1, which is below 1; the standard tabulates it by reliability, so take the value from the standard text rather than from memory.
- Modified life: ISO 281:2007 adds modified rating life beyond the basic rating life, folding lubrication, contamination and the fatigue load limit into a_iso; this is where to look when calculation and measurement disagree.
- Fits: the fit codes between bearing inner ring and shaft (such as k6, m6) are defined by GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits; the minimum interference prevents fretting and the maximum prevents ring cracking, and both limits must be checked.
- Temperature and vibration: bearing temperature limits vary with type, grease and cooling, so use the bearing and grease catalogs; whole-machine vibration acceptance follows GB/T 10068-2020, whose tables this card does not copy.

#### Common variants (typology)
- **Ball vs roller bearings**: k = 3 vs 10/3, so roller life falls faster at the same load multiple; but rollers have higher C and stiffness and suit heavy, slow duties — the price is friction and poorer high-speed behaviour.
- **Grease vs oil lubrication**: grease life is an independent clock and needs no maintenance, but is limited at high speed and temperature; oil lubrication cools and extends life at the cost of oil circuits, seals and servicing.
- **Steel balls vs ceramic balls / insulated bearings**: they solve electrical erosion at the cost of price and tighter fit tolerances.
- **Single-row deep-groove vs paired angular contact**: the latter allows preload and higher stiffness, but preload directly rewrites the life account, which suits duties with axial load.
- **Platform sharing vs duty-specific sizing**: one bearing shared across platforms cuts cost, but the duty cycle must be checked against the heaviest platform, or the light platform's margin hides the heavy platform's shortfall.

#### Stating the footing
Target life, safety factor, C values and grease-life curves all vary with maker and application: C comes from catalogs (typical values, varying by maker), target life from company rules, grease life from the grease maker's curve. The duty cycle, C values and worked example here are illustrative figures for demonstrating the chain "duty cycle → equivalent load → life → criterion → back-calculation", not data for any specific product.

Boundary: this card covers only how bearing life is computed, how the criterion is set and where to adjust when it falls short; bearing structure selection belongs to [[bearing-and-shaft-system|Bearings and Shaft System]], failure morphology to [[bearing-failure-analysis|Bearing Failure Analysis]], fits and clearance to [[bearing-fits-inner-outer|Bearing Fits]], and test and vibration acceptance to t9.
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Chart (life versus load): horizontal axis is equivalent load P, vertical axis is L10 life in hours; at the same 882 N the 6205 gives about 15000 h below the 24000 h target line, while the 6206 gives about 40000 h above it">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="70" y1="35" x2="70" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="70" y1="180" x2="355" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="70" y1="124" x2="352" y2="124" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="5 4"/>
    <polyline points="138.9,40 152.1,64.8 165.3,84.1 178.5,99.3 191.7,111.5 204.9,121.3 218.1,129.4 231.3,136 244.5,141.5 257.6,146.2 270.8,150.1 284,153.4 297.2,156.3 310.4,158.7 323.6,160.9 336.8,162.7 350,164.4" fill="none" stroke="var(--green)" stroke-width="2.2"/>
    <polyline points="83.6,40 100.2,79.9 116.9,105.9 133.5,123.7 150.2,136.2 166.8,145.2 183.5,152 200.1,157.1 216.8,161 233.4,164.1 250.1,166.5 266.7,168.5 283.4,170.1 300,171.4 316.7,172.5 333.4,173.4 350,174.2" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <line x1="167" y1="87" x2="167" y2="180" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="167" cy="87" r="4" fill="var(--green)"/>
    <circle cx="167" cy="145" r="4" fill="var(--orange)"/>
    <line x1="198" y1="80" x2="170" y2="87" stroke="var(--green)" stroke-width="1"/>
    <line x1="200" y1="190" x2="170" y2="147" stroke="var(--orange)" stroke-width="1"/>
    <text x="70" y="28" font-size="12" fill="var(--text-2)">Life L10h / h</text>
    <text x="200" y="78" font-size="12" fill="var(--green)">6206 C=19.5 kN</text>
    <text x="200" y="198" font-size="12" fill="var(--orange)">6205 C=14.0 kN</text>
    <text x="352" y="112" text-anchor="end" font-size="12" fill="var(--text-3)">24000 h target</text>
    <text x="78" y="166" font-size="12" fill="var(--text-2)">P_m=882 N</text>
    <text x="352" y="214" text-anchor="end" font-size="12" fill="var(--text-2)">Load P / N</text>
  </g>
</svg>
```
### 一句话
Double the load and ball-bearing life falls to one eighth.

### 使用场景
**什么时候用**
- Computing life when sizing bearings and preload
- Converting duty cycles that contain peak segments into equivalent load
- Chasing early bearing failures to split "true end of life" vs "erosion/contamination"

**什么时候不用**
- Bearing structure and selection basics — see [[bearing-and-shaft-system|Bearings and Shaft System]]
- Failure morphology — see [[bearing-failure-analysis|Bearing Failure Analysis]]
- Fits and clearance — see [[bearing-fits-inner-outer|Bearing Fits]]

### 主线位置
当前: 4
标题: Learn the design
说明: Gate four of the check chain: life is a statistical account, balanced with lubrication and temperature

1. Build the duty table —— load and time share per duty
2. Convert equivalent load —— weight by ^k
3. Compute L10 —— against target life × factor
4. Add motor entries —— erosion, lubrication, fit errors

### 容易混淆
- vs **L10 as "all survive"**：L10 is the 90th percentile — 10% fail earlier by statistical nature, not defect.
- vs **Static vs dynamic load**：static checks the static rating (against deformation), life uses the dynamic rating — two parameters, two uses.
- vs **Life vs lubrication**：lubricant life and L10 are independent clocks; the earlier one ends service (maker-catalog footing).

### 选择题
A ball bearing's equivalent load doubles (all else unchanged). Its L10 life becomes about?
- A. 1/2
- B. 1/4
- C. 1/8
- D. Unchanged
答案: C
解析: For ball bearings k=3, life ∝ (C/P)³ — doubling load gives 1/2³ = 1/8; this is exactly why peak duties get amplified weight in the duty cycle.

### 接下来学什么
- [[critical-speed-check]] —— gate five of the chain
- [[bearing-failure-analysis]] —— the failure world beyond life

### 来源
- GB/T 6391-2010 Rolling Bearings — Dynamic Load Ratings and Rating Life: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2010
- ISO 281:2007 Rolling Bearings — Dynamic Load Ratings and Rating Life: International Organization for Standardization, 2007
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation / Standardization Administration of China, 2020 (bearing fit codes)
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft height 56 mm and above — Measurement, evaluation and limits of vibration: State Administration for Market Regulation / Standardization Administration of China, 2020 (vibration acceptance)
