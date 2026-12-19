## 934. Failure Analysis Loop

- id: `failure-analysis-loop`
- 主题: `t9`

### 你可能会说

> "Cause found" — and then? How does failure analysis become a better next design?

### 是什么
The failure-analysis loop connects "cause found" to "design changed, verified, archived": symptom → evidence → mechanism → countermeasure → verification → knowledge deposit, six steps in a ring — a closed loop turns failure into an organization's asset instead of a cost. The value is not the report; it is converting one failure into the next design's default-correct choice.

### 别名
Failure closure、Fault-improvement flow、Root-cause loop、FAX process

### 正文分点


#### The six-step ring: inputs, outputs and completion criteria

The six steps are not decoration; each has a checkable deliverable, and a missing one is where the ring breaks:

1. Symptom record — input: site information, duty, photos, alarms and operating data; output: a timestamped fact list (when, which machine, which duty, what symptom, what was done). Criterion: a third person can reconstruct the scene from the record alone.
2. Evidence capture — input: failed parts, measurements, comparison parts from the same batch; output: morphology photos, dimensional and electrical measurements, retained samples. Criterion: the evidence supports or excludes at least two candidate mechanisms.
3. Mechanism location — input: evidence matched against duty records; output: one evidence-backed primary cause plus the excluded alternatives. Criterion: it explains "why this machine, this location, this time", not merely "this failure type usually happens like this".
4. Countermeasure definition — input: primary cause and failure chain; output: design / process / usage measures, each with owner, deadline and verification method. Criterion: measures target the cause, not the symptom, and each can be verified.
5. Verification — input: countermeasure samples or first-lot products; output: reproduction or accelerated-test data. Criterion: the original failure mode no longer appears and no new failure mode is introduced.
6. Deposit — input: verified countermeasures; output: updated DFMEA items, design checklists, test specifications and manuals. Criterion: the next similar design hits the rule automatically instead of rediscovering the pit.

#### Standard basis: what corrective action requires

GB/T 19001-2016, Quality management systems — Requirements, Clause 10.2 "Nonconformity and corrective action", requires four things: react to the nonconformity (including correction, containment and communication); evaluate and analyse the cause; implement the needed action; review the effectiveness of the action and update risks and system documents if needed. It does not prescribe technical methods, but it makes "evidence of effectiveness" mandatory — exactly steps 5 and 6 of the ring.

On the risk side the method basis is FMEA: IEC 60812:2018, Failure modes and effects analysis (FMEA and FMECA), and in China GB/T 7826-2012, System reliability analysis techniques — Failure mode and effects analysis (FMEA) procedure. FMEA works upward from part failure modes to effects; a fault tree works downward from the top event to causes — opposite directions, same loop: locate the mechanism, verify the fix, write the conclusion back into design.

Companies often use an 8D report as the template. 8D itself is not a standard; D3 containment, D5 permanent corrective action, D6 verification and D7 prevent recurrence map onto the six steps. The template may vary; the steps may not be skipped.

#### Failure tree and FMEA: two directions, one loop

- Fault tree analysis (FTA): decompose from the top event (say "winding burnout") into intermediate and basic events to find minimal cut sets. Suits "it already failed, find out why"; output is a checkable causal tree.
- FMEA: from basic events (part/process failure modes) upward to effects, scoring severity S, occurrence O and detection D from 1–10, with RPN = S×O×D. Suits "it has not failed yet, prevent it"; output is a risk ranking.
- The loop joins them: the chain located by FTA feeds back into DFMEA failure modes; DFMEA items with high RPN that have already occurred in the field get priority for closure. A common RPN threshold is 100 (company practice, product- and customer-dependent); above it, an improvement plan is scheduled.

This is the step many teams miss: the analysis is done but the DFMEA is untouched, so the next project guesses from scratch.

#### Layered countermeasures with owners

Countermeasures fall into three layers, each with an owner and a deadline, or they become "known but nobody changed it":

- Design side: structure, material, parameters, tolerances. Owner: design engineer; deliverable: drawing or calculation change; verification by prototype or rig.
- Process side: assembly, inspection, incoming material, process parameters. Owner: process/quality engineer; deliverable: work instruction and inspection specification; verification by first article and process capability.
- Usage side: duty limits, maintenance intervals, operating warnings. Owner: field service or product manager; deliverable: manual entries and training material; verification by field tracking.

Separate temporary from permanent actions: temporary containment lands within 24–48 h (company practice) to stop the bleeding (quarantine the batch, add inspection, limit duty); permanent action changes design or process and must be verified. Treating containment as the permanent fix is the most common fake closure.

#### Verification and rollout

Verification is not "install it and see"; it needs sample size and criteria:

- Prototype/small lot: at least 3 units per lot, 3 consecutive lots; cumulative running at least 500 h (typical rollout criteria, product- and customer-dependent).
- Accelerated test: temperature-humidity and vibration acceleration per the product profile, e.g. an 85 °C/85% RH/1000 h combination (typical conditions, per product specification), to expose the original failure mode in a short cycle.
- Verdict: the original failure mode no longer reproduces; key performance (insulation resistance, temperature rise, vibration, noise) stays within limits; no new failure mode appears.
- Post-rollout tracking: six months in the field without the same failure before tracking is closed (engineering criterion).

"Change the whole line immediately" skips verification and risks the irreversible; "change without verifying" turns the field into a test lab. Avoid both.

#### Closure criteria: when is it done

Check five items before calling a closure card closed:

1. The primary cause is evidence-backed, and alternatives have exclusion records.
2. Countermeasures match the cause rather than unverifiable phrases like "strengthen management".
3. Verification has data and covers the original duty.
4. At least one of design / process / manual has actually changed (with a version or change order).
5. The owner confirms, and the next similar review can retrieve the record.

Add a time criterion: if the same failure recurs twice or more within 12 months, the previous closure failed and must be reopened (engineering criterion). Closure is not "report archived"; it is "the same problem no longer happens".

#### Deposit forms

Deposits must land where the next job will read them, not in a report on someone's laptop:

- DFMEA/PFMEA: add or revise failure modes, causes, current controls and recommended actions; rescore S/O/D.
- Design checklist: turn "this pit" into a checkable item (e.g. "has shaft current been assessed for inverter supply?", "is end-winding insulation selected for inverter duty?").
- Test specification: add verification items and criteria (e.g. impulse turn test, shaft-voltage measurement).
- User manual: duty limits and maintenance warnings.
- Lessons library: case cards (symptom, evidence, mechanism, countermeasure, verification data) for later retrieval.

The criterion for a deposit is not "a report was written" but "the rule fires automatically at the next design/process review". If it does not, the loop is only half done.

#### Common variants (typology)

Closure depth follows the scope of the problem; three levels differ in method and criteria:

| Level | Trigger | Scope | Output | Closure criterion | Lead role |
|---|---|---|---|---|---|
| Single-unit closure | Isolated failure, no batch pattern | One unit in a lot | Repair plan + single-unit cause note | Unit repaired and verified | Service/quality engineer |
| Batch closure | Several units of one model fail at the same location; incoming or process anomaly | One lot / one work order | Lot quarantine, process correction, first-lot verification | 3 consecutive lots verified, no field recurrence for 6 months | Quality/process engineer |
| Platform closure | Repeats across models at the design-mechanism level | One platform / one series | DFMEA update, design rules, checklist | Next-generation design does not repeat it; FMEA risk score drops | Design/technical lead |

Match the tool to the level: 5 Whys + teardown for single units; 8D + process capability for batches; FTA + FMEA + design review for platforms. Single-unit effort on a platform problem means endless firefighting; platform effort on an isolated event means over-design.

Boundary: this card covers only the six-step loop after the cause is found; on-site triage belongs to [[failure-overview|Failure Overview]], single-part reading to [[bearing-failure-analysis|Bearing Failure Analysis]] and [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]], and the design-change process to [[change-management-design|Change Management]].
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Circular flow diagram of the six-step failure-analysis loop: symptom, evidence, mechanism, action, verification and deposit on a hexagonal ring clockwise, arrows closing the loop, failure turning into an asset at the centre">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
    <polyline points="200.0,28.0 272.7,70.0 272.7,154.0 200.0,196.0 127.3,154.0 127.3,70.0" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
    <g fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6">
      <rect x="158" y="15" width="84" height="26" rx="6"/>
      <rect x="231" y="57" width="84" height="26" rx="6"/>
      <rect x="231" y="141" width="84" height="26" rx="6"/>
      <rect x="158" y="183" width="84" height="26" rx="6"/>
      <rect x="85" y="141" width="84" height="26" rx="6"/>
      <rect x="85" y="57" width="84" height="26" rx="6"/>
    </g>
    <text x="200" y="33" text-anchor="middle">① Symptom</text>
    <text x="273" y="75" text-anchor="middle">② Evidence</text>
    <text x="273" y="159" text-anchor="middle">③ Mechanism</text>
    <text x="200" y="201" text-anchor="middle">④ Action</text>
    <text x="127" y="159" text-anchor="middle">⑤ Verify</text>
    <text x="127" y="75" text-anchor="middle">⑥ Deposit</text>
    <g fill="var(--brand)">
      <path d="M242.4 52.5 L229.0 51.7 L235.0 41.3 Z"/>
      <path d="M272.7 119.0 L266.7 107.0 L278.7 107.0 Z"/>
      <path d="M230.3 178.5 L237.7 167.3 L243.7 177.7 Z"/>
      <path d="M157.6 171.5 L171.0 172.3 L165.0 182.7 Z"/>
      <path d="M127.3 105.0 L133.3 117.0 L121.3 117.0 Z"/>
      <path d="M169.7 45.5 L162.3 56.7 L156.3 46.3 Z"/>
    </g>
    <text x="200" y="116" text-anchor="middle" font-size="12" fill="var(--text-3)">Failure → asset</text>
  </g>
</svg>
```

### 一句话
Finding the cause is only half: verify the fix, change the rule, or it happens again.

### 使用场景
**什么时候用**
- Closing out any failure once the cause is found
- Building a team's failure knowledge base and design rules
- Auditing the ring's gaps when "the same problem came back"

**什么时候不用**
- First response at the failure scene — see [[failure-overview|Failure Overview]]
- Single-part deep-dive methods — their analysis cards
- The change flow — see [[change-management-design|Change Management]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: The atlas's closing card: the verification stage's loop and the last piece of design literacy

1. Walk the six steps —— symptom to deposit
2. Assign by layer —— design / process / usage
3. Verify small-batch —— then roll out
4. Deposit into rules —— checklist and spec items

### 容易混淆
- vs **8D report**：8D is a common problem-solving template; this card covers the loop's substantive steps — templates may differ, the steps may not be skipped.
- vs **Repair process**：repair handles individuals; the loop handles systems — organizations that "only repair" keep paying again.
- vs **Design change**：the loop's countermeasures land through the change flow — the loop decides "what to change", change management decides "how".

### 选择题
With the mechanism found and countermeasures set, which step is most often missing next?
- A. Writing a detailed report
- B. Small-batch verification of the countermeasure, then rollout and deposit into the design checklist
- C. Implementing across the line immediately
- D. Archiving without follow-up
答案: B
解析: The loop most often breaks at "verification and deposit": B verifies before rollout and deposits into the checklist so the next design auto-avoids the pit. A is formalism, C skips verification, D is a fake closure.

### 接下来学什么
- [[how-to-use-this-atlas]] —— one loop done, back to the map: the five stages and their exit markers live in this overview

### 来源
- GB/T 19001-2016 Quality management systems – Requirements, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016 (corresponding to ISO 9001:2015).
- ISO 9001:2015 Quality management systems – Requirements, International Organization for Standardization, 2015.
- GB/T 7826-2012 System reliability analysis techniques — Failure mode and effects analysis (FMEA) procedure, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2012.
- IEC 60812:2018 Failure modes and effects analysis (FMEA and FMECA), International Electrotechnical Commission, 2018.
