## 722. FMEA & FTA

- id: `fmea-fta`
- 主题: `t7`

### 你可能会说

> "Think about where it could go wrong" — how does that sentence become a rigorous engineering method?

### 是什么
FMEA (Failure Mode and Effects Analysis — bottom-up, asking of each component "how does it fail, what impact does that have on the system, how is it prevented") and FTA (Fault Tree Analysis — top-down from a top event, tracing every failure combination through logic gates) are the two systematic failure-analysis tools. They exist because "thinking from experience" misses things; structured methods force exhaustive paths, quantify risk, and leave auditable records.

The two run in opposite directions and complement each other: FMEA pushes up from the component list so no component or single-point failure is missed; FTA decomposes downward from the outcome that must not happen so combination paths and the validity of redundancy are checked. But they only organize judgement, they do not produce data — failure probabilities and mechanisms come from physics, test and field data; the value lies in the "improvement loop", not "document thickness".

### 别名
Failure mode and effects analysis、Fault tree analysis、Failure tree analysis、FMEA/FTA、Risk-analysis methods

### 正文分点
#### Two Directions: Induction and Deduction
FMEA takes the inductive route: with structural decomposition (system → subsystem → component) as the backbone, it asks of each component: "which failure modes exist (open circuit, short circuit, parameter drift, ...) → local effect → effect one level up → on the vehicle → cause → can current controls detect it". Working from cause toward effect, a complete structure keeps items from slipping through — single-point failures rarely escape the table, and "what if this resistor opens" is exactly the question of protection against single-point failures and omissions.

FTA takes the deductive route: first fix the top event (often a safety-goal violation, for example "loss of assist on the vehicle"), then ask "which combinations of direct causes can produce it", connecting them into a tree with logic gates. An AND gate means all inputs must occur, corresponding to redundancy; an OR gate means any one suffices, corresponding to series elements. Simplification yields minimal cut sets: a first-order cut set is a single-point failure, and the higher the order the harder the coincidence.

The two blind spots differ: FMEA misses combinations (two components failing together, or one failure triggering another), FTA misses selection bias in the top event (if the top event is never listed, the tree cannot cover it). Mature practice reconciles both ways: cut sets feed back into the failure-mode list, and FMEA effects are promoted into FTA intermediate events.

Scoring turns the qualitative structure into a rankable risk: severity S looks at the consequence level, occurrence O at how likely the cause is, detection D at whether current controls can catch it before escape; multiplying the three gives the Risk Priority Number (RPN). The key point is that S/O/D are ordinal scales (grades 1 to 10), not physical quantities, so the RPN is not a ratio scale — ties that hide different risk, and thresholds that cannot be moved between projects, both follow from that.

#### What it does
Structured checklists for design reviews, quantified ranking of improvement priorities (treat high risk first), evidence for safety arguments (the basis of mechanism coverage, see [[safety-mechanisms]]), and cross-team alignment (a shared failure language).

Unpacked, this is four jobs: finding holes (single-point failures with no protection), checking combinations (redundancy that is not really independent), ranking priorities (what to fix first), and keeping evidence (an auditable analysis record). It organizes judgement; the inputs still come from reliability data and failure physics.

#### Key metrics or failure modes
Four anchors: coverage completeness (is the list exhaustive — cross-functional review against blind spots), scoring consistency (one S/O/D convention), measure closure (high-risk items get measures and verification), update maintenance (design changes sync the FMEA — an expired FMEA is more dangerous than none). Typical failure scene: "FMEA as form-filling" — risks identified but no measure closure, files complete while risks remain; the value is the "improvement loop", not "document thickness".

The method itself needs verification: are structural decomposition and interfaces complete (interface failures are the easiest for both sides to treat as the other's problem); are the three links of the causal chain kept apart (writing the effect as the cause is the commonest structural error); do high-risk items carry measures, owners, deadlines and verification evidence; have redundancy paths been through common-cause analysis; does the analysis get updated after changes.

#### Scoring and Ranking: From RPN to Action Priority
The classic use of RPN is "fix the highest score first", but multiplying ordinals compresses different risks into one number: severity 9, occurrence 2, detection 2 and severity 3, occurrence 6, detection 2 both score 36 — the first endangers safety if it happens, the second only degrades comfort, yet ranking by score treats the second first. The root cause is that multiplication assumes the three dimensions are interchangeable, and in engineering they are not.

Industry practice therefore moves to "Action Priority" (AP): no multiplication — a lookup table maps the S/O/D combination to high, medium or low, and severity leads, so high-S combinations land in high priority naturally and are not diluted by low occurrence or high detection. The table is also a convention, but ranking then returns from pseudo-quantification to the engineering intuition of "look at the consequence first".

Scoring discipline matters more than which ranking is chosen: first, anchor the scale — within a project, anchor grades with the same set of example sentences, otherwise two people's 7s are not the same thing; second, the semantics of detection — D measures whether current controls catch the failure before escape, not whether it can be repaired, and failing to detect is itself the risk; third, leave evidence — write the basis next to each score. Comparing RPN or AP absolute values across projects is meaningless; only the relative order under the same scale can be compared.

#### FTA: Cut Sets, Probability and Importance
FTA's qualitative output is the minimal cut sets; the quantitative output is probability. When basic-event probabilities are known, calculate layer by layer through the gates: an AND gate takes the product of input probabilities, an OR gate approximates the sum when events are mutually exclusive or probabilities are small; if cut sets are not independent, plain addition overestimates. The top-event probability is the quantified expression of how likely that path is, and a common input to quantitative functional-safety arguments (the random-hardware failure target is given as an order of magnitude of failure probability per hour; the specific figures follow the standard text and the project safety plan).

More useful than absolute probability is importance: structural importance looks at a basic event's position in the cut sets, probability importance at the sensitivity of the top-event probability to that event, and critical importance multiplies in the event's own probability. All three point to the same conclusion — which basic event most effectively lowers the top-event probability: at equal priority, fix the component in a first-order cut set or the shared element on a common-cause path; the return is far greater than patching an edge of a tenth-order cut set.

Redundancy's effectiveness is where FTA is most easily overestimated. Dual channels in parallel are an AND gate on the tree, looking as if both must fail; but common-cause failure (shared power, harness, software, batch, mounting-location stress) can take both out at once, degrading the AND gate into an OR gate. Common-cause analysis must be done separately: identify shared resources, assess coupling strength (the beta-factor model is common, where beta is the share of failures that are common-cause, typically from a few percent to about a tenth — indicative, it varies with physics and architecture and must not be transplanted between projects), then decide whether redundancy is worth the cost.

#### How to Use It: Flow, Review and Updates
FMEA's flow can be summed up in five steps: scope the boundary (range, interfaces, assumptions), decompose the structure (down to an analyzable level — mixing levels misplaces effects and causes), analyse functions (a failure mode is the concrete form of a function not achieved), write the failure chain (failure mode → effect → cause, direction not reversible), score risks and set measures (owner, deadline, verification method). Review must be cross-functional; blind spots usually sit in someone else's area.

FTA's flow: fix the top event and boundary → build the tree (intermediate events, basic events, gates) → simplify into cut sets → rank qualitatively (first-order first) → quantify when data exists → find the critical path to act on → update with the design. Both methods demand a "living document": design, supplier and software changes must trigger updates, and the version must line up with the drawing and software versions.

Electronic parts lean differently in the two methods. On the FMEA side: failure modes are mostly component-level (open, short, parameter drift, leakage, latch-up), effects are pushed along component → circuit → board → system → vehicle, and the mission profile (thermal cycling, vibration, voltage transients) is the basis for occurrence. On the FTA side: the top event is usually a safety-goal violation or loss of a critical function, and basic events must be fine enough to name which component, which failure mode, which stress triggers it — otherwise a beautiful tree still produces no measures.

#### When not to use it
FMEA is not a universal list — "unknown new mechanisms" do not appear automatically; it systematizes "known failure categories", and new mechanisms are fed in by testing and field analysis (see [[field-failure-analysis]]). Three other occasions should not rely on it: dynamic failures that need timing and feedback (the table is a static snapshot and cannot express state machines or closed-loop behaviour); functional-correctness defects that exist from the start (the V-model's job, see [[v-model]]); and field attribution of a single sample (failure analysis's job).

#### Boundary Statement
This card covers only the method logic of FMEA/FTA, scoring and quantification, and the working flow and criteria. Safety goals and level classification belong to [[asil-functional-safety]], safety mechanisms and diagnostic coverage to [[safety-mechanisms]], reliability metrics and life distributions to [[reliability-overview]], reliability testing to [[reliability-testing]], field analysis and the quality loop to [[field-failure-analysis]] and [[quality-loop]], and component-level failure physics to [[chip-failure-mechanisms]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="FMEA versus FTA directions: FMEA bottom-up (component → impact, finding single-point failures), FTA top-down (top event → cause combinations, AND/OR gates expressing redundancy and common causes); S/O/D scoring quantifies priority, with the improvement loop as the value">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">FMEA and FTA: exhaustive failure in two directions</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="46" width="160" height="70" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="106" y="66" text-anchor="middle">FMEA bottom-up</text>
    <text font-size="12" x="106" y="82" text-anchor="middle">component → impact</text>
    <text font-size="12" x="118.8" y="98" text-anchor="middle">S severity · O occurrence · D detect</text>
    <rect x="214" y="46" width="160" height="70" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="66" text-anchor="middle">FTA top-down</text>
    <text font-size="12" x="294" y="82" text-anchor="middle">top event → combinations</text>
    <text font-size="12" x="294" y="112" text-anchor="middle">AND/OR gates for redundancy</text>
  </g>
  <rect x="80" y="130" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="214.5" y="146" font-size="12" fill="var(--text-2)" text-anchor="middle">complementary: FMEA finds single points · FTA checks combinations</text>
  <text x="200" y="160" font-size="12" fill="var(--text-2)" text-anchor="middle">safety-goal mechanism coverage backed by both</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="180" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="178.2" y="197" text-anchor="middle">value lies in the improvement loop, not file thickness</text>
    <rect x="214" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="183" text-anchor="middle">design change → FMEA synced</text>
  </g>
</svg>
```

### 一句话
FMEA exhausts component failures bottom-up, FTA traces combination causes top-down — one prevents omissions, the other checks combinations; the value is the improvement loop, and RPN is not a physical quantity.

### 使用场景
**什么时候用**
- Design reviews of new systems and architectures that need exhaustive failure modes
- Safety arguments for critical safety functions (the paths to a safety-goal violation)
- Coverage arguments for diagnostic coverage and safety mechanisms
- Ranking improvement priorities (treat high-risk items first)

**什么时候不用**
- Field attribution of one failure — that is failure analysis
- Using FMEA as one-off form-filling — expired is harmful
- Dynamic failures that need timing and feedback — a static table cannot express them
- Unknown mechanisms in a new product — run tests and failure physics first

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: FMEA/FTA is the reliability-loop stage's analysis tools

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **FMEA and FTA**：opposite directions (component→effect versus top event→cause combinations), different methods (induction versus deduction), complementary uses (preventing omissions versus checking combinations) — mature programs use both.
- vs **RPN and safety goals**：RPN is an "improvement-ranking tool", safety goals are "binding constraints" (see [[asil-functional-safety]]) — ranking is not exemption.
- vs **FMEA and failure analysis**：FMEA is the "ex-ante prediction list", failure analysis the "post-hoc attribution" (see [[field-failure-analysis]]) — prediction and verification feed each other.
- vs **RPN and Action Priority**：RPN is a continuous score from multiplying ordinals, AP a discrete level from a lookup table — AP avoids treating multiplication as a ratio scale.
- vs **Single-point and common-cause failure**：a single-point failure means one component fails and the system fails; a common-cause failure means both redundant channels are taken out by the same reason — the former is seen in first-order cut sets, the latter needs separate common-cause analysis.

### 选择题
An FMEA "identifies 20 risks, all scored, but none carries a corresponding improvement measure". The accurate assessment?
- A. FMEA complete, qualified
- B. Form-filling — identification divorced from closure, high-risk items without measures or verification; FMEA's value (reducing real risk) entirely unrealized
- C. Scoring not precise enough
- D. Too few risks
答案: B
解析: FMEA exists for the "identify → measure → verify" loop — identification without measures is a risk ledger; high-risk items also require owners, deadlines and verification evidence.

### 接下来学什么
- [[asil-functional-safety]] —— FMEA's place in the safety argument
- [[safety-mechanisms]] —— mechanism design after risks are identified
- [[field-failure-analysis]] —— the feedback entry for new field mechanisms
- [[reliability-overview]] —— failure probability and reliability metrics
- [[quality-loop]] —— the quality loop from measures to verification

### 来源
- FMEA implementation guide (name reference)
- Fault tree analysis textbook (name reference)
