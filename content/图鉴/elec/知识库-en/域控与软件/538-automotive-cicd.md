## 538. Automotive CI/CD

- id: `automotive-cicd`
- 主题: `t5`

### 你可能会说

> Automotive software has "daily builds and automatic tests" too? How does that land under safety constraints?

### 是什么
Automotive software continuous integration (CI/CD — the automated pipeline where commits trigger builds, static checks, unit and integration tests, artifact archiving, retrofitted with automotive traceability) is development's automated production line. It exists because manual builds and tests miss things and cannot be reproduced; the pipeline ensures "every change is checked with equal rigor", with artifacts and records auto-archived (the traceability demand).

### 别名
Continuous integration/delivery、CI/CD、Automated build pipeline、Automotive DevOps (context)

### 正文分点
#### Principle
Typical pipeline stages: commit trigger → build (toolchain compile, see [[cross-toolchain]]) → static checks (rule scanning, see [[misra-coding]]) → unit tests → integration tests (the HIL part in [[hil-testing]]) → artifact archiving (version + build record + test report — traceability evidence auto-generated). The two automotive points: every artifact traceable to source version and build parameters (audit demands), and test results linked to requirements (the V-model reconciliation, see [[v-model]]).
Stage order matters: earlier stages are cheaper and faster — compile and static checks in minutes, unit tests in tens of minutes, HIL in hours and on scarce benches. Put cheap checks first so defects are caught at the cheapest layer; HIL-first means spending the most expensive resource to find a typo (durations are indicative).
Automation buys reproducibility: a manual build by different people, machines or toolchain versions may yield different results, and manual testing cannot guarantee every commit is treated alike. The pipeline hard-codes checks as code, running the same commands and thresholds on every commit — "every change is checked with equal rigor" is about being the same every time, not about being stricter.

#### Pipeline tiers and time budget
A pipeline that runs every check will eventually collapse under its own duration. Practice tiers by "when it runs, how deep it goes": the commit tier runs compile, static checks and fast unit tests for minute-level feedback; the merge tier runs full unit and interface tests within an hour; the release tier (candidate or nightly) runs full regression, HIL and long-cycle tests on bench schedules. Each tier has its own gates — running later does not mean never running.
The time budget is a hard constraint: once waiting exceeds what developers tolerate, bypassing becomes cheaper than complying. Speed comes from parallelism, caching, incremental builds and affected-tests-only, but never at the cost of reproducibility — parallelism and caching are exactly where false greens come from. The number of HIL benches caps release cadence; most teams batch at night. Keep the test pyramid (many unit, some integration, few HIL); inverted, benches become the bottleneck.

#### Build reproducibility
A reproducible build means identical source, toolchain version, configuration and environment produce an identical binary (matching hash). All three are required: source version (commit hash), toolchain and dependency versions, configuration and environment (compile options, macros, target-board configuration, build image).
Most sources of non-reproducibility are unmanaged rather than hard: toolchain patch-level drift, absolute paths embedded in debug info, timestamps inside the binary, parallel builds changing link order, random seeds and time zones, unlocked dependencies. The remedy: pin versions, containerize the build environment, enable reproducibility switches (strip timestamps, fixed path mapping), and archive the build manifest with the artifact.
Automotive cares more because vehicle lifetimes run a decade or more: service, recalls and security patches all rebuild binaries from old versions; if the old build environment was not preserved, the old version cannot be produced. Which binary a field issue maps to is answerable only through build records and hashes.

#### How traceability evidence is produced
Evidence is not documentation written at the end but a by-product of the pipeline: every test result carries requirement ID, environment, pass/fail and artifact hash; every build carries commit hash, toolchain version and dependency manifest. Chained together: requirement → design → commit → build artifact (hash) → test result → release package → vehicle software version.
Evidence must live as long as the vehicle: archive formats and media must stay readable for decades; the old build environment must be rebuildable, or the chain breaks at "what is this record". Release packages must be signed and ship a component list (including open-source components) so vulnerability response can answer which vehicles and versions are affected.

#### Static-check gates and deviation management
Static checks (rules from [[misra-coding]]) are the best-value stage: defects found without executing code, runnable at commit tier. Gates usually demand "zero new violations, legacy baseline frozen and burned down in batches" rather than "zero violations overall" (legacy code cannot meet it) — tracking new-violation counts gives governance a handle.
False positives are unavoidable; the right answer is a deviation record naming rule, location, reason, approver and expiry, released after review; the wrong answer is disabling the rule or adding ignore comments — disable a rule once and it stays disabled. Also guard against passing by weakening: weakening assertions or skipping tests turns the pipeline green, but the pipeline is green, not the software.

#### What it does
Automated quality gating of changes (bad changes cannot enter the trunk), build reproducibility (same input, same output — the arbiter of version disputes), automated evidence production (reports and records as traceability proof), and faster release cadence (from monthly to daily builds, industry trend as of 2026).
Three less obvious things: environment consistency — running locally is not running on the target board; a shared build image and target configuration remove "works on my machine"; sustainable regression — full regression cannot be run by hand, so automation makes running on every change the default; process knowledge as a carrier — the pipeline script is the executable definition of "how to build, how to test, what counts as pass", more reliable than a wiki and not lost when people leave.

#### Key metrics or failure modes
Four anchors: pipeline stability (a permanently red pipeline gets ignored — fixing it outranks everything), build duration (too long and developers bypass it — staged pipelines), artifact traceability (completeness of build records), and gate discipline (can non-conforming code merge? — gates are floors, not suggestions). Typical failure scene: "the permanently red pipeline" — teams numb and bypass it, merging directly; the automation discipline exists only on paper. The pipeline's health is itself quality culture.
Three more quantifiable handles (thresholds indicative): first-pass rate; flaky-test count (same code passes then fails — quarantine and fix within a deadline, or the pipeline's credibility collapses); time from commit to usable artifact. And bypass count — record every bypass; it is a culture metric.
The rest are fingerprints: false green (cache leftovers, skipped tests, weakened assertions); environment drift (same commit, different machine, different result); broken evidence (reports unarchived, versions mismatched); formalism gates (checking format, not substance).

#### When not to use it
Safety-critical artifacts' "manual dual-sign" stages cannot be automated (standards preserve human confirmation); exploratory repositories run light — pipeline depth follows risk grading.
A few more restraints: a pipeline only verifies what you wrote into tests — if requirements are not covered, all-green proves nothing; treating it as a quality guarantee is an illusion. While the process is still settling (scripts change daily, target configuration undecided), over-engineering costs more than it returns — start with a minimal viable version. And do not pile on checks to look professional: every check needs an owner and false-positive triage, and the more there are, the stronger the incentive to bypass.

#### The pipeline is itself a controlled object
Pipeline scripts and configuration are code: version control, review and change records all apply. They define "what counts as pass", so changing the pipeline changes the acceptance criteria — one silent threshold relaxation can void every piece of evidence after it. Build images, toolchains and rule sets upgrade through change control: upgrade the toolchain and old binaries may no longer be reproducible.
Verification tools also need credibility: compilers, static analyzers and test tools can fail or miss defects; when used for safety-related verification, assess confidence and record versions (see [[asil-functional-safety]]). The pipeline also holds signing keys and release authority — a high-value target for supply-chain attack: least privilege, centralized key management, artifact signing and verification (see [[automotive-cybersecurity]]).

#### Boundary statement
This card covers only the pipeline skeleton: how stages are ordered, how gates are set, how evidence is kept, and how the pipeline itself is controlled. The traceability frame belongs to [[v-model]]; toolchain and coding rules to [[cross-toolchain]] and [[misra-coding]]; the hardware link of integration testing and the release channel to [[hil-testing]] and [[ota-update]]; functional-safety and cybersecurity constraints each have their own entries; whole-vehicle product and process organisation are out of scope.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Automotive CI/CD pipeline: commit trigger → build → static checks → unit tests → integration tests → artifact archiving (version + records + reports), gates blocking non-conforming merges, traceability evidence auto-generated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">CI/CD: every change checked with equal rigor</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="24" y="46" width="60" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="54" y="68" text-anchor="middle">commit</text>
    <rect x="92" y="46" width="60" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="122" y="68" text-anchor="middle">build</text>
    <rect x="160" y="46" width="66" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="193" y="62" text-anchor="middle">static checks</text>
    <text font-size="12" x="193" y="76" text-anchor="middle">gate</text>
    <rect x="234" y="46" width="66" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="271" y="62" text-anchor="middle">unit tests</text>
    <text font-size="12" x="267" y="76" text-anchor="middle">gate</text>
    <rect x="308" y="46" width="66" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="341" y="62" text-anchor="middle">integration</text>
    <text font-size="12" x="341" y="76" text-anchor="middle">HIL part</text>
  </g>
  <path d="M 84 64 h 8 M 152 64 h 8 M 226 64 h 8 M 300 64 h 8" stroke="var(--gray-4)"/>
  <rect x="80" y="106" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">artifact archive: version + build records + test reports</text>
  <text x="200" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">traceability evidence auto-generated → audit-ready</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="168" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="161.7" y="185" text-anchor="middle">health: a permanently red pipeline = a decoration</text>
    <rect x="206" y="168" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="248.2" y="171" text-anchor="middle">safety artifacts: keep manual dual-sign stages</text>
  </g>
</svg>
```

### 一句话
Automotive CI/CD checks every change with equal automated rigor — artifacts and records auto-archived as traceability evidence; a "permanently red pipeline" equals no pipeline.

### 使用场景
**什么时候用**
- Building the automated build-and-test system
- Automated production of traceability evidence
- Release-cadence acceleration programs
- Multiple controllers sharing one build-and-test script set
- Admission checks for supplier delivery packages (run through the same pipeline)

**什么时候不用**
- Human sign-off stages for safety artifacts — preserved
- Deep pipelines for exploratory repos — depth follows risk
- Before tests cover the requirements — all-green proves nothing
- While the process is still settling — start minimal, skip heavy tooling

### 主线位置
当前: 4
标题: Vehicle software stack: hardware to service
说明: CI/CD is the integration-deployment stage's automated line

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **CI versus CD**：CI covers "build and verify" (commit to testable artifacts); CD covers "deliver and deploy" (artifacts to vehicles) — the front automated, the back governed (OTA, see [[ota-update]]).
- vs **Gates versus reports**：gates "block non-conforming merges" (hard constraints); reports "inform humans" — the pipeline's teeth are the gates.
- vs **Automation versus safety sign-off**：automation replaces "machine-judgeable" stages (build, scan) while standards' "human confirmation" stages remain — full automation is not the goal.
- vs **Pipeline versus build script**：the pipeline orchestrates stages and sets gates; a build script only describes how one artifact compiles — a broken script is a technical problem, a dead gate is a process problem.

### 选择题
A team's pipeline is "long-term red; developers habitually bypass and merge directly". The accurate management judgment and remedy?
- A. The pipeline is useless — dismantle it
- B. Pipeline health has failed — fix the pipeline at top priority, restore gate effectiveness, and govern the bypassing per process
- C. Add more checks
- D. Just shorten build time
答案: B
解析: "Long-term red + habitual bypassing" means the automated discipline is dead — fixing the pipeline is priority one (it earns trust only by being green), bypass merges governed per process; more checks (C) on a broken pipeline only worsen it.

### 接下来学什么
- [[v-model]] —— the traceability frame the pipeline carries
- [[hil-testing]] —— integration testing's hardware link
- [[misra-coding]] —— the rules behind static checks
- [[cross-toolchain]] —— toolchain trade-offs in the build stage

### 来源
- Automotive DevOps implementation white paper (as of 2026, name reference)
- Safety-software build management guide (name reference)
