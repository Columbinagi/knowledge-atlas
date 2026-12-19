## 718. Reliability Engineering Overview

- id: `reliability-overview`
- 主题: `t7`

### 你可能会说

> "This batch will last N years" — on what basis is that answered?

### 是什么
Reliability engineering (the discipline answering "how long until failure, in what proportion, and how to extend life" with statistics and physics: failure rates, the bathtub curve, life distributions, accelerated testing) is quality's time dimension. It exists because "reliable" is not an adjective but a quantifiable, predictable object: failure rate over time, batch differences, design and process effects on life — all manageable numbers.

It splits the question into three: when failure begins, how many fail, and why — the first two are statistics, the third is physics. One division of labour is routinely ignored: inherent reliability is set by design and process, and testing and screening can only prove and expose it, never raise it.

### 别名
Reliability engineering、Life-data analysis、Failure-rate management、Reliability physics

### 正文分点
#### Principle
The bathtub curve (failure rate over time in three segments: early failures — manufacturing defects exposed, removed by screening; random failures — chance events, roughly constant; wear-out — aging accumulation, rising with time, see [[chip-failure-mechanisms]]). Life distributions (statistical models of failure times — exponential, Weibull and others, parameters fitted from tests or field data). Accelerated testing (high stress walking years of aging in weeks — translated back via physics models, see [[reliability-testing]]).

Behind the three segments lie three mechanisms stacked: the early segment comes from manufacturing defects, and screening picks out the born-weak individuals; the random segment comes from occasional overstress, similarly probable for every survivor and unrelated to age, hence roughly constant; wear-out comes from damage accumulation — stress consumes life margin until it runs out and failures cluster. The denominator of λ(t) is survivors, not the initial population, which is why a constant random segment corresponds to the exponential distribution; failure physics reads the same event as stress exceeding strength, and derating and margin both push back the overlap of the two distributions.

#### What it does
Quantified backing for life promises (the data base of warranty settings), batch-quality monitoring (early-failure rates as line metrics), and closed-loop design improvement (mechanisms feeding back to design, see [[derating-design]]).

Unpacked, it is four jobs: set targets (life requirements decomposed into component failure-rate budgets), predict (find short-board parts and mechanisms), verify (tests and screening prove the target and keep defective batches inside the plant), and close the loop (field data feeding back into models). It delivers estimates with intervals; its value lies in comparing options and exposing weak points, not in predicting which unit fails when.

#### Key metrics or failure modes
Four anchors when reading reliability: failure-rate units (FIT — one failure per billion device-hours, i.e. 10⁻⁹/h — what the numbers mean), confidence (sample size sets the estimate's trust), mechanism correspondence (the physics behind the statistics — numbers without mechanisms are untrustworthy), and profile matching (the gap between test conditions and real use). Typical failure scene: "tests pass but field early failures are high" — the tests missed a mechanism (a specific user condition); reconciling field and test data is reliability's core loop.

Keep four measures apart: under a constant failure rate FIT and MTBF are reciprocals (1 FIT corresponding to 10⁹ hours MTBF); MTBF is the mean time between failures, not "the average time until it breaks"; B10 is the life at which 10% have failed, often used for mechanical parts and closer to a "what share failed" promise than MTBF; confidence is a different reading of the same data — change the sample size and the interval width moves by an order of magnitude.

#### How to Read a Life Distribution
The exponential distribution has a single parameter λ and assumes a constant failure rate: it suits the random segment and underpins the MTBF convention for electronics; early and wear-out segments do not obey it, so fitting it over the whole life misestimates both ends. The Weibull distribution has shape β and scale η: β below 1 maps to early failures, about 1 degenerates to exponential, above 1 maps to wear-out; η is the characteristic life, by which about 63% of units have failed.

A distribution is statistical language; the mechanism is what it wants to say: the same β can come from different failure physics, and a good fit does not prove a right explanation. Small samples give wide β and η intervals, insufficient for conclusions — go back to failure analysis and stress records.

#### Acceleration Testing and Mechanism Translation
The acceleration factor AF is life under use divided by life under acceleration: multiply a few weeks of test results back and you have a life estimate. The whole difficulty is whether that multiplication is valid: it holds only if acceleration stressed the same mechanism without changing it; if high temperature swaps wear-out for encapsulant decomposition or an interface reaction, the prettiest result is fake. So the first rule is to confirm mechanism identity — usually by showing that the failure distributions and failure locations agree across at least two stress levels.

Models divide the work by stress (all typical magnitudes and illustrative, parameters varying with mechanism and materials and not transferable between products): temperature follows the Arrhenius relation, and engineering has the rule of thumb that life roughly halves per 10 K rise (activation energy of order 0.7 eV); electrical stress follows an inverse power law, with exponents commonly of order 2 to 5; thermal cycling follows Coffin-Manson, with solder-joint exponents often near 2; temperature-humidity uses a Peck-type model; vibration fatigue is translated with S-N curves and Miner's linear damage accumulation. With several stresses at once, each mechanism accelerates at its own rate and the fastest mechanism sets total life.

#### Goal Decomposition and Prediction
Reliability goals flow from the top down: vehicle life and failure-rate requirements → system → component and device, forming a failure-rate budget level by level. Series-system reliability multiplies the stages, and multiplication means the weakest link eats the lion's share — the more stages, the tighter each must be; this is also why automotive electronics demand extremely low device failure rates: a few extra FIT in one part and the vehicle budget no longer closes. Redundancy lifts system reliability, but only if failures are independent — common-cause failure (a shared supply, harness, software or batch) resets redundancy to square one.

Prediction comes in two tiers: parts-count in early design, applying generic failure-rate data by device class, fast and good for comparing options; stress analysis later, computing item by item from actual electrical and thermal stress and quality level, good for finding weak points. Do not take the absolute numbers too seriously; relative ranking and weak-point location are the product.

#### Test, Screening and Production Consistency
The verification chain divides by stage: development runs growth tests and highly accelerated life tests (HALT) to expose design limits and flush out weak links, with qualitative results; qualification runs environmental and life tests against the mission profile to prove the target, with quantitative results (see [[reliability-testing]]); production runs environmental stress screening (ESS) and batch sampling to keep early failures inside the plant; after-sales collects field data (see [[field-failure-analysis]]). The four stages judge differently and cannot substitute for each other — passing HALT does not mean the life target is met, and passing a life test does not mean the batch is clean.

Screening is double-edged: it can precipitate manufacturing defects early, but also consumes life margin, adds cost and time, and too much stress introduces new damage; it only removes existing defects and cannot raise inherent reliability. Production consistency is held by change control: any change of material, supplier, process or software can move the failure rate, and early-failure monitoring needs a baseline, trend and thresholds (criteria per project specification).

#### Field Data and Test Reconciliation
The field is the final judge: warranty claims, returns and analysis of service parts grouped by vehicle age, mileage and batch reveal the real failure-rate curve and batch differences. Three traps: an unclear denominator (units sold and accumulated unit-years never reconciled, so the rate means nothing); insufficient samples at low failure rates (a few hundred vehicles for a year may show no failure at all — you can only give a confidence upper bound, never claim a zero failure rate); and censoring and reporting bias (units retired at term without counting, claims-only statistics, owners not reporting — all understate the rate).

Reconciliation is the loop's core: the Weibull slope of the same mechanism should be close in field and test; a steeper early segment in the field usually means manufacturing defects or insufficient screening; a field curve rising before the expected wear-out segment usually means profile mismatch (see [[mission-profile]]). The output is not a report but three actions: fix the profile, fix screening, fix design or process (see [[quality-loop]]).

#### Common Misreadings
First, treating MTBF as life: under the exponential distribution only about 37% survive to MTBF, half have failed by about 0.69 MTBF, and "MTBF of 100,000 hours" does not mean "lasts 100,000 hours". Second, extrapolating FIT linearly: a change of temperature, voltage or duty cycle needs re-translation. Third, assuming the bathtub curve must exist: once screening removes the early segment, many electronics go straight to the random segment, and the wear-out half may never appear because products are retired early. Fourth, taking screening as reliability improvement and zero failures as a zero failure rate — no failures only means the confidence upper bound has not yet been breached.

#### When not to use it
Functional defects (design and requirement errors) are not reliability issues — that is V-model verification (see [[v-model]]); reliability governs "degradation over time", not "wrong from the start". Single-unit attribution is not statistics either: with one sample, run failure analysis and reproduction tests; functional safety has its own system (see [[asil-functional-safety]]); sporadic EMC faults should first be traced through electromagnetic coupling (see [[emc-overview]]).

#### Boundary Statement
This card covers only the framework, metrics and loop position of reliability engineering: failure rate and the bathtub curve, life distributions, the logic of acceleration translation, goal decomposition and prediction, test and screening and production, and field reconciliation. Test programmes belong to [[reliability-testing]], the mission profile to [[mission-profile]], derating to [[derating-design]], FMEA to [[fmea-fta]], field analysis and the quality loop to [[field-failure-analysis]] and [[quality-loop]], corrosion and vibration to [[corrosion-protection]] and [[vibration-fatigue]], chip-level mechanisms to [[chip-failure-mechanisms]], and automotive qualification to [[aec-q100]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Bathtub curve: failure rate over time in three segments — early failures (screened out), random failures (roughly constant), wear-out (rising with time), time on the horizontal axis and failure rate vertical">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">The bathtub curve: a failure rate's lifetime</text>
  <line x1="40" y1="170" x2="370" y2="170" stroke="var(--gray-4)"/>
  <line x1="40" y1="170" x2="40" y2="60" stroke="var(--gray-4)"/>
  <path d="M 40 80 q 30 50 80 56 q 90 6 120 6 q 60 -4 100 -34" fill="none" stroke="var(--brand)" stroke-width="2.5"/>
  <text x="70" y="188" font-size="12" fill="var(--text-2)" text-anchor="middle">early failures</text>
  <text x="200" y="188" font-size="12" fill="var(--text-2)" text-anchor="middle">random (constant)</text>
  <text x="330" y="188" font-size="12" fill="var(--text-2)" text-anchor="middle">wear-out</text>
  <text x="44" y="56" font-size="12" fill="var(--text-2)">failure rate</text>
  <text x="300" y="52" font-size="12" fill="var(--text-2)">time →</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="198" width="160" height="22" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="198.7" y="227" text-anchor="middle">three segments, three remedies: screening · margin · derating</text>
    <rect x="206" y="198" width="164" height="22" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="268" y="213" text-anchor="middle">numbers without mechanisms are untrusted</text>
  </g>
</svg>
```

### 一句话
The bathtub curve splits failure rate into "early, random, wear-out" — each segment with its remedy (screening, margin, derating); statistics without physical mechanisms are untrustworthy, and MTBF is not life.

### 使用场景
**什么时候用**
- Data backing for warranty periods and life promises
- Line monitoring of batch early failures
- Framing reliability test programs
- Decomposing and predicting failure-rate budgets
- Reviewing the plausibility of accelerated-test translation
- Reconciling field failure rates against test data

**什么时候不用**
- Functional-defect hunts — V-model verification's job
- Single-unit fault attribution — single units are analysis, not statistics
- A known material or process case — go straight to failure analysis
- Functional-safety level decisions — the functional-safety system's job
- A definite answer to "how many years" — reliability only gives estimates with intervals

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: The reliability overview frames the reliability-loop stage

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Reliability versus quality**：quality asks "conforming now"; reliability asks "degrading over time" — spatial versus time dimension.
- vs **Failure rate versus fault rate**：the same concept, different names — the key is units (FIT/percent/per-hour) and scope (which failures count).
- vs **Bathtub segments and remedies**：early → screening, random → design margin, wear-out → derating and life management — segment and remedy in one-to-one.
- vs **MTBF versus life**：MTBF is the mean time between failures under a constant-rate assumption, not "time until it breaks"; only about 37% survive to MTBF, and a promise should quote a quantile (e.g. B10).
- vs **Reliability testing versus reliability design**：testing can only prove and expose; improvement comes from design margin, derating and process.

### 选择题
A product's "test life passes, but field failure rates in the first three months far exceed predictions". The likeliest explanation direction?
- A. User misuse
- B. The test profile missed a real condition or mechanism — reconcile field and test data to find the missed failure mechanism
- C. A wrong statistical model, no need to dig
- D. Coincidence
答案: B
解析: The gap between "tests pass" and "field exceeds" points at profile mismatch — the tests never covered a real stress or mechanism; reconciliation hunting the mechanism is reliability closure's first move.

### 接下来学什么
- [[reliability-testing]] —— how to design the acceleration
- [[derating-design]] —— the wear-out segment's remedy
- [[field-failure-analysis]] —— the field-reconciliation method
- [[mission-profile]] —— how a test profile gets closer to real use
- [[quality-loop]] —— the loop from reconciliation to improvement

### 来源
- Reliability engineering textbook (name reference)
- Life-data analysis application guide (name reference)
