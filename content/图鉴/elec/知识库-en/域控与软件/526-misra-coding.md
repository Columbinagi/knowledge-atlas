## 526. Embedded Coding Rules

- id: `misra-coding`
- 主题: `t5`

### 你可能会说

> If the code runs, it's fine? Why does automotive mandate a set of "writing rules"?

### 是什么

Embedded coding rules (MISRA C-series rules as the representative — industry guidelines restricting C's dangerous usage, MISRA organization specification, name reference) are the writing discipline of safety-related software. They exist because C's expressive freedom doubles as a defect incubator (undefined behavior, implicit conversions, pointer misuse); rules "prohibit dangerous writing" to eliminate defect categories in advance, and let static tools check automatically. What they deliver is not the code itself but a reproducible compliance evidence set: rule text, judging method, and exception flow in one.

### 别名

MISRA rules (name reference context), Coding standards, C safety subset, Static-check rule sets, Safety coding guidelines

### 正文分点

#### Principle

The philosophy is "restriction traded for safety": many C features (implicit conversions, pointer arithmetic, macro complexity) are conveniences on desktops and risk sources in safety-critical embedded code — rules draw a safe subset with checkable constraints (like "no implicit integer narrowing", "restricted pointer arithmetic"). The supporting ecosystem: static-analysis tools scanning per rule set (automated compliance), and deviation management (when a rule genuinely must be broken, formal review and record — deviation is not violation, it is a controlled exception).

C's danger is not "ugly writing" but "results the language does not define": signed integer overflow, division by zero, out-of-bounds array access, reading uninitialized variables, and use-after-free pointers are all undefined behavior — the compiler may produce any result, and a different compiler option can change the behavior. Implementation-defined behavior (bit-field layout) and unspecified behavior (argument evaluation order) bind the conclusions to the toolchain. Safety software cannot accept "accidentally correct"; the rules exist to remove writing that only works by luck.

Automation has a further precondition — decidability: a requirement that can be decided from the source (or source plus a little external information) can be checked by tools reliably; requirements needing cross-function, cross-file, or design-document knowledge belong to the "directives" family, proven by human review and documentation. This split explains why tools miss violations (undecidable ones can only be approximated) and why they raise false positives (approximation is necessarily biased).

The other half of the rules is the exception mechanism: when a violation is genuinely necessary, turn the exception into a controlled object — reason, risk analysis, compensating measures, approval and re-review — instead of silently suppressing the alarm.

#### How the rules are classified

By whether deviation is possible, rules fall into three tiers: mandatory (must be fixed in every case, no deviation), required (followed in principle, handled through the deviation flow when impossible), and advisory (optional). The tier decides the handling path — mandatory rules never enter the deviation log, only required rules are reviewed, and advisory rules should not block the build. The two common mistakes are suppressing all warnings as "advisory" and treating "required" as "mandatory" until teams route around the standard.

Grouping by topic is easier to remember: types and conversions, pointers and arrays, control flow, expressions and side effects, memory and resources, preprocessing, library usage, concurrency and interrupts. Ask which danger category a piece of code falls into first, then look up that category's requirements.

#### What it does

Defect prevention (whole categories blocked before compilation), reviewability (rule-uniform code reviews more easily), tool automation (static checks replacing human watching). Functional-safety standards set coding-rule requirements per ASIL class (see [[asil-functional-safety]]) — the rules are one link of the evidence chain.

More precisely, it buys three things: personal experience becomes reusable organizational checks; review attention moves from writing to design; compliance becomes deliverable evidence (rule set, tool configuration, reports, deviation records — reproducible). The boundary must be stated too: it prevents only systematic "writing-class" defects, not requirement, algorithm, timing-design, or hardware failures.

#### Key parameters and typical magnitudes

Build a sense of magnitude first: mature standards typically contain hundreds of rules plus a dozen directives (typical magnitudes, subject to the version in use). On the configuration side, pin down the mapping between rule-set and tool versions (a version change equals a different set of checks), warning severity tiers (blocking, baselined, informational only), the legacy-baseline policy, and tool-confidence qualification (a static-analysis tool used as safety evidence must itself be qualified). Without these under configuration management, compliance is not reproducible.

#### How to use: the rollout path

A fixed rollout order works well: (1) choose the rule set and version (aligned to the safety level and customer requirements — not "everything on by tool default"); (2) set a baseline (run the legacy code once and register the debt, otherwise the first check is an alarm flood and the team goes numb immediately); (3) configure the tools (rule mapping, approval rights for suppression comments, unified reports); (4) gate the increment (new and changed lines must be violation-free before merge — the only genuinely effective lever); (5) burn down the legacy (schedule by module, highest risk first).

A deviation record needs at least five elements: which rule, code location, why the violation is necessary, the risk analysis and compensating measures (manual review, test coverage, runtime checks), and the approver with a re-review deadline. A deviation without compensating measures is an exemption tunnel and the most commonly flagged audit finding; deviations must be re-reviewed periodically — when code, tools, or rule set change, an old deviation may be unnecessary or more dangerous.

Compiler warnings, manual review, and testing share the work as four gates that cannot replace each other (see [[cross-toolchain]], [[automotive-cicd]]): warnings cover single-file type-level suspicion, review covers intent tools cannot see, tests cover behavior, and the rules cover cross-file, cross-function usage discipline.

#### Key metrics or failure modes

Four anchors: rule-compliance rate (remaining violations from static checks — trends matter more than absolutes), deviation-management quality (are deviations reviewed and recorded), rule-set version alignment (team and tools), and false-positive governance (alarm floods numb teams). Typical failure scene: "formal compliance" — meaningless changes or suppressed alarms to hit zero; the rules' value lies in "preventing real defects", not "zero alarms".

Metrics must resist gaming: the legacy violation count can be made pretty by bulk suppression, so watch the share of suppressions that carry approval, the violation density of new code (trend first), and the deviation re-review timeliness; as a lagging indicator, watch the share of field failures traced back to coding defects. The failure chain: alarm floods → mass suppression → the tool loses its deterrent → real violations are passed over inside the noise (and the reported numbers improve); version mismatch → the same code yields different conclusions in different projects → the evidence chain breaks; unrecorded deviations → audits cannot explain them; an unqualified tool → false negatives are taken as "proven safe"; new code only → legacy modules become a long-term risk pool.

#### Compliance criteria and the evidence chain

Compliance is not "the last check reported no errors" but four conditions holding together: the rule set and tool versions are fixed and match the project agreement; the check configuration (including suppression rules) is under configuration management; reports can be regenerated under the same configuration; every non-zero violation has an approved deviation record. An audit spot check: pick a suppressed alarm at random, follow its record to the approver, the reason, and the compensating measures — a record that cannot be found is a violation.

The evidence chain must also connect back to functional safety: coding rules prove that "this class of writing defects is blocked by the process", not that "the software has no defects"; writing it as "software safety proven" is over-claiming (see [[asil-functional-safety]]).

#### When not to use it

Non-safety prototypes and scripts — the efficiency cost does not pay in low-risk code; the rules are a risk tool, not a religion.

Treat three kinds of code differently: legacy code is not rewritten wholesale for "zero" (use isolation wrappers plus incremental gating, and require compliance only for changed parts); third-party and generated code is not run through the rules line by line, but is verified at the interface boundary and registered as a whole with an exemption rationale in the ledger; low-risk modules should not bear the same cost standard as safety-related code. The same logic applies across languages: C++ and Rust have their own guidelines, and C's rules cannot be copied over.

#### Boundaries

This card covers only the mechanism, classification, rollout, and evidence of coding-rule discipline; the exact clauses follow the standard version in use and the project's own rules. Ownership: functional safety belongs to [[asil-functional-safety]]; safety mechanisms to [[safety-mechanisms]]; pipeline gates to [[automotive-cicd]]; compiler warnings to [[cross-toolchain]]; the verification flow to [[v-model]]; real-time scheduling and shared resources to [[automotive-rtos]]; cybersecurity guidelines to [[automotive-cybersecurity]]. The vehicle-level software quality system belongs to the nev atlas and is out of scope here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Coding-rules system: MISRA-class rules restrict dangerous C usage, static tools check automatically, deviations go through formal review, the rules being one link of the functional-safety evidence chain, formalist compliance flagged as the value trap">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Coding rules: trading "restriction" for "safety"</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="50" width="104" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="82" y="68" text-anchor="middle">rule set</text>
    <text font-size="12" x="82" y="84" text-anchor="middle">ban dangerous forms</text>
    <rect x="148" y="50" width="104" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="68" text-anchor="middle">static analysis</text>
    <text font-size="12" x="200" y="84" text-anchor="middle">automated checks</text>
    <rect x="266" y="50" width="104" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="318" y="68" text-anchor="middle">deviation mgmt</text>
    <text font-size="12" x="322" y="84" text-anchor="middle">controlled exceptions</text>
  </g>
  <path d="M 134 72 h 14 M 252 72 h 14" stroke="var(--gray-4)"/>
  <rect x="60" y="116" width="280" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="283.8" y="132" font-size="12" fill="var(--text-2)" text-anchor="middle">defect categories prevented: undefined behavior · implicit conversion · pointer misuse</text>
  <text x="204.6" y="146" font-size="12" fill="var(--text-2)" text-anchor="middle">whole classes killed before compilation → statically checkable</text>
  <text x="204.6" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">the rules are one link of the safety evidence chain (per ASIL)</text>
  <text x="201.3" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">value trap: changing for "zero alarms" → formalist compliance</text>
</svg>
```

### 一句话
Coding rules trade "restricting dangerous forms" for whole defect categories killed before compilation — static tools gate automatically, deviations go through controlled review; the value is preventing real defects, not zeroing alarms.

### 使用场景
**什么时候用**
- Selecting coding rules and configuring toolchains for safety-related software (with ASIL requirements)
- Designing and reviewing the deviation-management process: reason, risk analysis, compensating measures, re-review
- The coding-compliance part of the functional-safety evidence chain: rule set, configuration, reports, deviation records
- Supplier code admission review (their rule-set version, remaining violations, deviation ledger)
- Scheduling legacy-code remediation (baseline first, then the incremental gate)
- Static-analysis false-positive governance and rule tailoring (by decidability and project risk)

**什么时候不用**
- Low-risk prototypes and scripts — cost uneconomical
- Treating compliance as the goal rather than the means — formalism
- Wholesale rewriting of legacy code — use isolation wrappers plus incremental gating instead
- Line-by-line review of generated code — the evidence lives in the generator and its configuration

### 主线位置
当前: 3
标题: Vehicle software stack: hardware to service
说明: Coding rules belong to the application-software stage's writing discipline

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Coding rules versus style guides**：style governs "readability" (indentation, naming); rules govern "danger" (undefined behavior, conversions) — the latter blocks defects, the former only readability.
- vs **Static analysis versus unit tests**：static analysis scans "rule violations in source"; unit tests verify "behavior meets expectations" — complementary gates (see [[automotive-cicd]]).
- vs **Deviation versus violation**：deviation is a "review-approved controlled exception" (recorded, reasoned); violation is "uncontrolled breach" — the process decides the nature.
- vs **Coding rules versus compiler warnings**：compiler warnings cover "single-file, type-level suspicion"; coding rules cover "cross-file, cross-function usage discipline" — zero out the warnings first, then add rule checks; they overlap but the coverage differs (see [[cross-toolchain]]).

### 选择题
A team "suppresses all alarms via pragmas and declares compliance". The most accurate assessment?
- A. Goal achieved — the check passed
- B. Formalist compliance — suppressing alarms does not remove defects; the rules' purpose is preventing real defects, and this voids the evidence chain
- C. Code quality improved
- D. Correct use of deviation management
答案: B
解析: The rules' value is eliminating defect categories; suppression only makes the checker "unable to see" problems. Deviation management's right way is "review + record + reason", not bulk suppression — a negative textbook of compliance culture.

### 接下来学什么
- [[asil-functional-safety]] —— the standard above the rule requirements
- [[automotive-cicd]] —— static checks' place in the pipeline
- [[cross-toolchain]] —— compiler warnings pairing with rule checks
- [[v-model]] —— where coding rules sit in the verification flow

### 来源
- MISRA C guidelines (MISRA organization, name reference)
- Vehicle static-analysis application guide (name reference)
