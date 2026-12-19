## 726. Mission Profile

- id: `mission-profile`
- 主题: `t7`

### 你可能会说

> What temperature cycles and vibration hours does a part actually experience in the car? — how is this "experience ledger" kept?

### 是什么
The mission profile (a quantified list of the environmental and operating stresses a product experiences over its whole life: temperature ranges and cycle counts, vibration spectra, humidity, powered hours, switching counts) is reliability work's "experience ledger". It exists because life promises and test designs all hinge on "what the product will experience"; without a profile, acceleration and derating have no anchor. It is not a copied environmental-conditions table but a process that turns four inputs — climate, roads, usage habits, and mounting position — into magnitude, duration, and cycle counts for each stress item; every dominant failure mechanism must have its stress item, and a missing item blinds that mechanism.

### 别名

Mission profile、Life profile、Load spectrum、Use-condition list

### 正文分点

#### Principle

The profile's composition: quantified as "usage scenario × duration × stress level" (for example "summer parking for 500 hours at 85°C ambient" and "engine bay, 15 years × three temperature cycles per day at 80K span"; both framings are illustrative and would be replaced by vehicle measurements).
Quantification exists because reliability speaks in "stress consumption of life": fatigue accumulates by cycles, aging advances with temperature over time, electromigration and dielectric breakdown track field strength and temperature — the profile projects real use onto these stress axes; if the projection is off, even the harshest test only validates a wrong assumption. Profiles also come in three levels — vehicle, component, device — and every level needs position correction.

#### What it does

Test-condition anchoring (test intensity aligned to real use), derating's worst-case input, life-translation's baseline (life "under this profile"), and regional grade allocation for placement. Broken down, it delivers four kinds of output: test input (test profile and translation targets), design input (derating and thermal design under worst cases), commercial input (warranty budget, service strategy, and the percentile basis of life promises), and review input (the baseline against which placement and part selection are graded).

#### Key metrics or failure modes

Four anchors: profile completeness (missed stress types — such as forgetting "parked heat"), quantified granularity (levels and durations computable), position correction (local intensification where mounted), and regional coverage (covering arctic/desert markets). Typical failure scene: "profiles compiled as national averages" — a hot-climate market's real profile far exceeds the average, and life collapses there; profiles need "market stratification", not one universal sheet. Two more: data traceability (where a number comes from, sample size, window length) and iterability — a profile is a living baseline revised on a rolling basis.

#### How it is compiled

Compilation starts from the life target (years, mileage, duty level) and then splits into scenarios. Five steps: collect usage statistics (annual mileage distribution, commute-versus-long-trip share, parking hours); overlay environmental data (target-market climate, irradiance, road spectra, humidity and salt fog); segment scenarios and assign shares (cold start, creep, cruise, fast charge, sun soak, wading); apply position correction; compile into a quantified table. Data provenance decides credibility: fleet data gives real mileage, weather statistics give temperature and humidity, road spectra give vibration input, warranty and failure data back-check — the worst practice is a generic template with a vehicle name filled in: every number present, not one of them from real use.
Statistical basis must be stated: the mean describes a typical user, a high percentile is the "most users are below this" bound, an extreme is the worst single point; verification is compiled at the target percentile. Using the mean as the acceptance profile abandons tail users; using the worst single point as a universal profile inflates cost.

#### Stress items and magnitudes

Temperature is the most commonly underestimated: component temperature is not ambient temperature — a sun-soaked cabin, an engine bay heat-soaked after shutdown, a fast-charging pack, and a PCB next to power devices all run far above air temperature. Record temperature as two effects: high/low limits decide survival, thermal cycles decide how many solder-joint and interface lives are available; the former is judged by "not exceeding a limit", the latter by "cumulative damage".
Vibration is recorded as "spectrum × hours": road random vibration spreads energy across frequency bands, and bracket or PCB resonances amplify some bands severalfold; on one car, the wheel arch and the cabin floor differ by orders of magnitude. Damp heat means the temperature–humidity–time combination plus condensation; corrosion means salt fog, splash, and fluid exposure; electrical stress means supply range, load transients, switching counts, and powered hours. The list need not be long, but every dominant mechanism must be covered — a missing item is more fatal than insufficient precision.

#### Position correction and market stratification

The vehicle is a carrier of highly uneven stress: the engine bay has heat, heat soak, fluids, and stronger vibration; the cabin heats up in the sun; the trunk swings widely in temperature with poor ventilation; the underbody and wheel arches see splash, salt fog, and stones; the pack underside also risks scraping and wading. The same controller model mounted in different positions can differ severalfold in life — that is a profile difference, not a device difference.
Correction typically combines measurement (thermocouples and accelerometers run through real duty cycles), simulation (thermal-field and vibration-transfer analysis), and empirical transfer (existing data from the same platform and position), cross-checked with one another, yielding a component-level profile; a wrong position correction is the most common systemic defect in this work.
Market stratification handles climate and usage differences: cold regions are dominated by low-temperature cold starts and de-icing salt fog; dry heat by high temperature, large swings, and strong irradiance; damp heat by high temperature and humidity with condensation; commercial fleets add annual mileage and powered hours far above private cars. The profile's shape is a "market × usage type" matrix: slice by climate zone and usage type, take the target percentile per slice, and merge by similarity of stress distribution, not by administrative region. After correction and stratification comes grade allocation: set part and verification requirements by severity — neither design the whole car to the harshest position nor apply mild grades to harsh positions — which links directly to [[ee-packaging]].

#### From profile to test profile

The test profile is a compressed projection of the mission profile, not a simple amplification. The conversion principle is equivalent damage: the dominant failure mechanism under test must match real use, and cumulative damage must be equal or harsher; thermal cycles are translated by span and count, high-temperature aging by temperature–time, vibration by spectrum shape and accumulated hours, damp heat by temperature–humidity cycles. Every test segment must answer: which part of the profile it represents, which model converts it, and whether the assumptions hold.
Translation holds only while the mechanism is unchanged — too high a temperature can turn solder creep into interface reactions or molding-compound decomposition; too high a vibration can turn fatigue into one-shot overstress. So prove the failure mode matches before discussing acceleration factors. Which use condition to translate back to, for which market, and how many years are all defined by the profile, see [[reliability-testing]]; test profiles should also be stratified — one harshest test covering all markets strips severity from the harsh-market validation.

#### Quality and defects

Field signatures of profile mismatch look like a "wrong distribution": failures concentrated in a specific market, season, or mounting position. The judgment is direct — when the field failure stress distribution does not match the profile's prediction, suspect the profile before the device. Typical combinations are "test passed, tropical market early failures" and "cold-region cold-start failures".
Five common defects: missed stress items (such as "parked heat" or door-slam shock); coarse quantification (a maximum temperature with no cycle count or duration); missing position correction; wrong statistical basis (mean as acceptance profile, samples covering only temperate users); and a profile that is never revised. None of these shows up in a test report; all show up in the market as "test passes, field fails" — the goal of a profile is not severity but likeness to real use.

#### When not to use it

Profiles are not "the harsher the better" — over-strict profiles inflate cost; profiles must match the target markets' real distribution (stratified coverage, neither average nor single extreme). They also cannot replace field data and failure analysis: the profile is expectation, the field is reality, and reconciliation fixes the expectation (see [[field-failure-analysis]]). Sporadic failures on a single unit, functional defects, and firmware logic errors are all questions a profile cannot answer.

#### Boundary statements

This card covers the composition, compilation, stress items, position correction and market stratification of mission profiles, the conversion to test profiles, and how to recognize profile mismatch. Test design and acceleration models belong to [[reliability-testing]], derating to [[derating-design]], the reliability framework and metrics to [[reliability-overview]], vibration fatigue to [[vibration-fatigue]], corrosion protection to [[corrosion-protection]], placement to [[ee-packaging]], field failures to [[field-failure-analysis]], and the quality loop to [[quality-loop]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Mission profile composition: usage scenario × duration × stress level quantified (temperature cycles, vibration spectra, humidity, powered hours), with position correction and market stratification, feeding test profiles, derating and life translation">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Mission profile: reliability's experience ledger</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">temperature cycles</text>
    <text font-size="12" x="79" y="82" text-anchor="middle">count × span</text>
    <rect x="146" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="66" text-anchor="middle">vibration spectra</text>
    <text font-size="12" x="199" y="82" text-anchor="middle">position × hours</text>
    <rect x="266" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">power/switching</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">hours × counts</text>
  </g>
  <rect x="80" y="110" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="214.5" y="126" font-size="12" fill="var(--text-2)" text-anchor="middle">two corrections: mounting intensification · market stratification</text>
  <text x="200" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">neither averages nor single extremes</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="160" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="181.5" y="177" text-anchor="middle">downstream: test profiles · derating · life translation</text>
    <rect x="214" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="163" text-anchor="middle">missed stresses = blind spots</text>
  </g>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">"national average profiles" → life collapse in hot markets</text>
</svg>
```

### 一句话
The mission profile quantifies "what the product will experience" into a ledger — temperature cycles, vibration spectra, powered hours; tests, derating and life translation all anchor to it, with markets stratified rather than averaged.

### 使用场景
**什么时候用**
- The starting point of new-platform reliability work (profile compilation and version baseline)
- Input to accelerated tests and the test matrix (test profiles translated from the profile)
- Differentiated life assessment across markets (arctic/desert/damp heat)
- Input to derating's worst cases and thermal design (the stacking of max temperature and max load)
- Placement reviews: profile differences for the same controller at different positions

**什么时候不用**
- Ad-hoc conditions for one test — not a profile
- Industry averages substituting for own-market data
- Functional defects and firmware logic errors — not a stress question
- Sporadic failures on a single unit — go through failure analysis

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: The mission profile is the reliability-loop stage's input anchor

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Mission profile versus test conditions**：the profile is "quantified real use" (input); test conditions are "accelerated equivalents" (output) — the profile defines the test, not the reverse.
- vs **Profile versus mounting position**：vehicle profiles need position correction (bay versus cabin differences are huge, see [[ee-packaging]]) — one profile cannot cover the car.
- vs **Profile versus region**：climate differences demand market stratification — "one-size-fits-all" profiles distort in extreme markets.
- vs **Mission profile versus reliability metrics**：the profile describes "what is experienced"; MTBF, failure rate, and life distribution describe "how long until failure" — the former is input, the latter is result; one cannot replace the other (see [[reliability-overview]]).

### 选择题
A controller "designed to a national-generic profile shows concentrated early failures in tropical markets". The likeliest root cause?
- A. Poor device quality
- B. Profiles not market-stratified — tropical heat and humidity far exceed the generic profile, with acceleration and derating both uncovered
- C. Shipping damage
- D. User error
答案: B
解析: "Generic profile + specific-market failures" is missing stratification — tropical heat and humidity stress was never covered by tests or derating; the remedy is stratified profiles recalibrating design and tests.

### 接下来学什么
- [[reliability-testing]] —— translating profiles into tests
- [[derating-design]] —— profile-driven worst cases
- [[ee-packaging]] —— the placement background of position correction
- [[reliability-overview]] —— the profile's place in the reliability framework
- [[vibration-fatigue]] —— from vibration spectra to fatigue damage

### 来源
- Mission profile compilation standards (name reference)
- Vehicle usage-environment statistics (name reference)
