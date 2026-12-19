## 720. Reliability Testing

- id: `reliability-testing`
- 主题: `t7`

### 你可能会说

> Fifteen-year life cannot wait fifteen years to verify — what justifies the "acceleration"?

### 是什么
Reliability testing (exposing long-term failures in short tests via accelerated stress — the combined design of temperature cycling, high-temperature life, vibration, humidity and their life translation) is reliability data's "production workshop". It exists because verifying fifteen years cannot wait fifteen years; "high stress × physics models" walks the aging clock in weeks, translated back to use conditions.

It measures not how long one unit lasts but "the failure distribution of a batch under a given profile": recording sample failure times, giving confidence-bounded life estimates, and forcing out the dominant mechanism and design/batch differences.

### 别名
Accelerated testing、Environmental testing、Life testing、Endurance testing、Accelerated life testing

### 正文分点
#### Principle
Acceleration's physical basis is "stress-acceleration models of failure mechanisms" (temperature speeding chemical aging per Arrhenius-class models, temperature cycling speeding fatigue per Coffin-Manson-class models, name references) — acceleration is not "brute force" but "clocking faster by mechanism". The test combination follows the "mission profile" (see [[mission-profile]]): temperature cycling (package and solder fatigue), high-temperature storage/operation (aging), vibration (mechanical fatigue), humidity (corrosion and moisture). The translation's key assumption: mechanisms unchanged under acceleration — "accelerating new mechanisms into being" voids the test.

Read stress as a "damage rate" rather than "damage itself", and the boundary clears up: raising stress lifts the rate and shortens life per the model; translated back to use conditions the rate returns to its place — provided the same mechanism path is followed.

Acceleration targets not the whole product but one mechanism at a time: solder fatigue, molding-compound aging, connector fretting, electrolyte dry-out each have their own model and factor, and total life is set by whichever mechanism exhausts first (see [[reliability-overview]]). The technique also splits in two: raising the stress level, or raising the amplitude and count of stress changes — the latter is often mistaken for simply running cycles faster, yet ramp rates and dwell times change solder creep and oxidation, so reckless acceleration swaps the mechanism.

#### How to use the acceleration models
Temperature-type mechanisms use the Arrhenius relation, AF = exp[Ea/k×(1/T_use − 1/T_stress)], with activation energy Ea commonly 0.3–0.7 eV; at 0.7 eV, around room temperature every 10 K rise roughly halves life (acceleration factor about 2.4, calculated). It governs only chemical/diffusion-controlled mechanisms such as oxidation, diffusion and ion migration — mechanical fatigue is not its business; electrical stress follows the inverse power law (exponent n commonly 2–5), temperature cycling follows Coffin-Manson (solder-type exponents often near 2), and humidity follows Peck-class relations (humidity exponent commonly 2–3).

Harder than the formula is where its parameters come from: Ea and n are not universal constants — change the package, the solder or the substrate and they may move; they must be fitted from this product's tests at multiple stress levels, never borrowed across processes. A sense of magnitude matters just as much: a 1,000 h high-temperature life test at 125 °C translated to 25 °C at 0.7 eV is about 9×10⁵ h, century order (calculated) — but it holds only for that one chemical mechanism; raising a temperature cycle's ΔT from 60 K to 165 K at exponent 2 yields only about 7.6× (calculated) — a high-temperature life test can cover years in weeks, while temperature cycling still runs to hundreds or thousands of cycles.

#### How a test profile is built
A test profile is not copied from a standard spectrum; it is translated from the mission profile (see [[mission-profile]]): list the use conditions (temperature range and cycles per day, vibration spectrum and mounting location, humidity dwell, power-on duty cycle, target years), pick the dominant mechanism and its model, use the acceleration factor to translate service years into test hours or cycles, then lay the test matrix out within equipment capability and schedule.

The translation arithmetic is plain: at the use end, 15 years at two temperature cycles a day gives about eleven thousand cycles; at a ΔT ratio of 2.75 and exponent 2, the test end needs about 1,400–1,500 cycles (illustrative calculation) — where the familiar thousands-of-cycles magnitude of temperature-cycling tests comes from. Several parameters are easily missed when building the profile: dwell must be long enough for the whole sample to reach temperature (a large mass and the chamber air are not the same thing), the ramp rate is itself a stress, vibration must be swept first to find fixture resonances before the random spectrum is applied; powered and unpowered states drive different mechanisms, and the pass criterion must be written down beforehand, or the pass rate quietly shifts its meaning.

#### How the test families divide the work
Tests under one name split into four families, with different criteria and sample sources: highly accelerated life testing (HALT) steps the stress up to find operating and destruct limits and expose design weaknesses — qualitative, not a life promise; qualification tests quantitatively prove the targets against the mission profile, with design verification (DV) on design samples and production verification (PV) on real line parts that cannot substitute for each other — tooling and process differences shift the failure distribution; environmental stress screening (ESS) applies sub-qualification stress to shipped parts to remove early failures, lifting delivery quality without changing inherent reliability (see [[burn-in-ess]]); ongoing reliability testing (ORT) samples and retests periodically to watch batch drift.

HALT passing does not mean the life target is met, qualification passing does not mean the batch is clean, and screening passing does not prove the design reliable. Any claim that a test passed must say which family, which criterion and how many samples (framework position in [[reliability-overview]], device-level combination in [[aec-q100]]).

#### Failure distribution, sample size and confidence
The output of a test is a failure-time distribution, not a count of broken units: the Weibull shape parameter β reflects the mechanism type, and β should be close before and after acceleration — a shifted β usually means acceleration swapped the mechanism; the scale parameter η is the characteristic life, before which about sixty percent of units fail. Samples still intact when the test ends are right-censored; they cannot be averaged in as "not broken" — use censored likelihood, or life is overestimated.

Sample size sets how strong the conclusion is. A zero-failure test yields only a confidence bound: with n samples and no failures at 90% confidence, the reliability lower bound is about (0.1)^(1/n) — reaching a 0.90 lower bound needs about 22 units (calculated, under a random-failure assumption). Extrapolation has limits too: a Weibull extrapolation beyond the tested window is a model projection rather than data, and beyond one order of magnitude calls for caution; with competing mechanisms the fastest one fails first, and failed units must be opened to confirm the mechanism (see [[field-failure-analysis]]).

#### Quality and defects (common traps)
The first trap is over-acceleration: stress beyond a material transition point (molding-compound glass transition, a switch in the solder creep regime, electrolyte boiling) makes units fail faster in the test with failure modes that never occur in the field — the translation is void. The second is under-acceleration: stress below the activation region of the dominant mechanism, with too little time, yields a "pass" that merely means nothing was caught. What the two share is a mechanism mismatch.

The third trap sits in the test system itself: chamber overshoot and non-uniformity, whether the thermocouple is on the sample or in the chamber air, fixture resonances amplifying or absorbing vibration energy, a control accelerometer mounted in the wrong place — systematic error can give opposite conclusions from the same batch. The fourth is sample representativeness: same batch and same process are not the production distribution; qualification must use line parts and sample across batches.

The fifth is data recording: failure time, mode, measurement point and environmental curves must be logged together — pass/fail alone cannot support a life analysis. And three common misreadings: a test pass is not the life target being met (confidence missing), zero failures are not zero failure probability (confidence upper bound missing), and a bigger acceleration factor is not better (large factors often bring a new mechanism).

#### What it does
Life verification and promise backing (AEC-Q's base, see [[aec-q100]]), batch-quality monitoring (periodic sampling), and early exposure of design weaknesses (failing on the bench is cheaper than in the market); plus one often overlooked item: a baseline for field data — without the test-end mechanism and distribution, returned failed units cannot be judged as insufficient design life or as an exceeded profile.

#### Key metrics or failure modes
Four anchors: acceleration factor (the translation multiple and its model assumptions), failure distribution (test samples' failure-time spread), mechanism consistency (test failures matching field failures), and sample size with confidence (how few samples may speak). Typical failure scene: "accelerated tests pass, field failures still occur" — acceleration missed the real dominant mechanism (user-specific conditions); the field-test reconciliation (see [[field-failure-analysis]]) reveals the blind spot.

The four are multiplicative: an off factor scales the life estimate proportionally; a wrong distribution shape ruins the extrapolated range; a mechanism mismatch makes the first two meaningless; too few samples leaves only "no failure seen". A review report asks for the four pieces of evidence first, then the conclusion.

#### When not to use it
Functional verification (software and feature correctness) is not reliability testing — that is testing's job; reliability tests only answer "how long until failure". EMC emissions and immunity are a separate test system (see [[emc-test-execution]]); single-unit fault attribution goes to failure analysis rather than statistics (see [[field-failure-analysis]]).

#### Boundary statement
This card covers only how tests are designed, translated and read: failure-rate models, the bathtub curve and MTBF conventions belong to [[reliability-overview]]; the mission profile to [[mission-profile]]; vibration-fatigue mechanisms and spectra to [[vibration-fatigue]]; derating and margins to [[derating-design]]; FMEA and fault trees to [[fmea-fta]]; field failure analysis and the quality loop to [[field-failure-analysis]]; burn-in and ESS line implementation to [[burn-in-ess]]; the EMC test flow to [[emc-test-execution]]; device-level qualification combinations to [[aec-q100]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Accelerated testing: high stress (temperature cycling, high temperature, vibration, humidity) speeding the aging clock per physics models, failure mechanisms must match the field, acceleration factors translating back to use conditions">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Accelerated testing: clocking faster by mechanism</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="46" width="106" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="79" y="64" text-anchor="middle">temp cycling</text>
    <text font-size="12" x="79" y="80" text-anchor="middle">solder fatigue</text>
    <rect x="146" y="46" width="106" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="64" text-anchor="middle">HT life</text>
    <text font-size="12" x="199" y="80" text-anchor="middle">chemical aging</text>
    <rect x="266" y="46" width="106" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="64" text-anchor="middle">vibration/humidity</text>
    <text font-size="12" x="319" y="80" text-anchor="middle">mechanical/corrosion</text>
  </g>
  <path d="M 130 96 q 70 26 140 0" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="254.1" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">accelerated by mechanism models (temperature → Arrhenius · cycling → fatigue)</text>
  <rect x="60" y="134" width="280" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">key assumption: mechanisms unchanged under acceleration</text>
  <text x="200" y="164" font-size="12" fill="var(--text-2)" text-anchor="middle">tests that accelerate new mechanisms into being are void</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="186" width="170" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="198" y="202" text-anchor="middle">four anchors: factor · distribution · mechanism · confidence</text>
    <rect x="214" y="186" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="268" y="188" text-anchor="middle">test profiles come from mission profiles</text>
  </g>
</svg>
```

### 一句话
Accelerated testing clocks the aging faster "by failure-mechanism stress models" — mechanism consistency is validity's bottom line; test profiles must come from real mission profiles, and a pass must be read together with sample size and confidence.

### 使用场景
**什么时候用**
- Life verification and warranty-promise data production
- Sampling tests for batch-quality monitoring
- Reliability comparison across design revisions
- Design review of acceleration models and test spectra (does the factor hold, does the profile cover)
- Failure-mechanism confirmation and test-to-field reconciliation

**什么时候不用**
- Functional and software verification — testing's field (see [[v-model]])
- "Brute tests" without mechanism models — data not translatable
- EMC emissions and immunity — a separate test system
- Single-unit fault attribution — failure analysis, not statistics
- Defect removal by full production screening — ESS (see [[burn-in-ess]])

### 主线位置
当前: 4
标题: EMC and reliability chain: disturbance to quality loop
说明: Reliability testing is the test-verification stage's life end

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Accelerated testing versus brute tests**：acceleration has physical-model translation; brute just "stress harder and see" — the latter's data is unusable.
- vs **Reliability versus EMC tests**：EMC governs "electromagnetic behavior"; reliability governs "degradation over time" — two test systems (see [[emc-test-execution]]).
- vs **Acceleration factor versus guaranteed life**：the factor is the "translation multiple" (model-dependent); guaranteed life is the "promise wording" (with confidence stacked) — a multiple is not a promise.
- vs **Temperature cycling versus thermal shock**：the former ramps slowly in an air chamber and tests package and solder fatigue; the latter quenches and heats in liquid and tests delamination and cracking — different stress rates, different mechanisms, not interchangeable.

### 选择题
A temperature-cycling test "has all samples passing, but the model-translated life misses the target". The soundest handling?
- A. Declare pass — all passed
- B. Handle per the translation: audit the acceleration factor and failure-distribution assumptions, raise cycle counts or sample size to converge confidence as needed
- C. Ship and watch
- D. Lower the target
答案: B
解析: "All pass" does not mean "life meets target" — the life goal comes from translation, and all-passing only means "no failure within the test window"; audit the acceleration factor and distribution assumptions first, then raise cycles or samples to converge confidence — the order cannot be reversed.

### 接下来学什么
- [[mission-profile]] —— the profile's source
- [[aec-q100]] —— the device-level test combination
- [[vibration-fatigue]] —— vibration testing's mechanism depth
- [[burn-in-ess]] —— screening and burn-in on the line

### 来源
- Reliability test design textbook (name reference)
- Accelerated life-test model guide (name reference)
