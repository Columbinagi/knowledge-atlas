## 518. OTA Update

- id: `ota-update`
- 主题: `t5`

### 你可能会说

> Dozens of controllers in one car — how do we guarantee "one upgrade lands everywhere, and failure can roll back"?

### 是什么
OTA (Over-The-Air update — distributing firmware/software to the vehicle wirelessly and orchestrating flashing onto each controller) is the delivery pipeline of the software-defined vehicle. It exists because the version combinations (compatibility matrix) of dozens of controllers must stay consistent: upgrades must "land everywhere" (some upgraded, some not, is failure) and "roll back on failure" (a botched flash must return to the previous version).

### 别名
Over-the-air update、Remote upgrade、Firmware OTA、Vehicle update orchestration、Software online update、Whole-vehicle software update

### 正文分点
#### Principle
Four links compose the OTA chain: cloud distribution (version orchestration and delta packages) → vehicle download (T-Box reception and verification, see [[telematics-module]]) → upgrade orchestration (the master scheduler sequences ECUs by dependency — A before B, proceed only when conditions hold) → flashing execution (UDS/DoIP channels to each controller, see [[uds-diagnostics]] [[doip]]). Rollback: dual partitions (A/B — the new version writes to B, verified then switched, failed then back to A) are the mainstream guarantee (see [[bootloader]]).

Why it must be a chain, not a point feature: the cloud answers "what to update, who first"; the vehicle answers "did we get the right package"; orchestration answers "in what order, and what counts as done"; flashing answers "it is written and verified". Each link has its own failure surface — a bad cloud package, a missed vehicle-side check, a wrong order, an interrupted flash — and any one of them lands on the user as "the whole-vehicle version combination is inconsistent". OTA is accepted as a whole chain, not as a feature of one link.

The version matrix is the chain's "ledger": controllers depend on each other at interfaces (service versions, signal definitions, diagnostic databases), and a single ECU version only speaks for itself. The matrix defines a release unit as "model — configuration — version combination", checked both before and after an upgrade. Without a matrix, orchestration can only follow a hard-coded order, and when something goes wrong nobody can say whether the car is in a good state.

#### What each link answers
Cloud distribution answers "what to update, and to whom": it keeps the version library and release units, generates delta or full packages against a baseline version, releases in batches by vehicle group, and manages the campaign lifecycle (create — canary — full rollout — close-out). Packages are signed in the cloud (the private key signs; the vehicle verifies with a certificate or public key, see [[automotive-cybersecurity]]). The cloud never touches the car directly — it only keeps the ledger of which batch should end up on which version.

Vehicle-side download answers "did we get the right package": chunked resumable transfer, chunk and whole-package hash verification, signature verification — any failure discards the package and re-downloads; never flash a package that failed a check. Before the upgrade starts, preconditions must pass: parked, P gear, battery threshold (typical order of SOC 30%, varies by OEM, indicative), and user confirmation or a scheduled window — if not met, the job waits in the queue instead of forcing a start.

#### Upgrade orchestration: dependencies and resumable updates
The OTA Master (usually resident on a central compute unit or a domain controller) keeps the list, the dependency graph and the state machine: dispatch, execute, verify and book-keep one by one. Dependencies come in three kinds — software version dependencies (new version A needs B to reach a certain version first), network path dependencies (flash the gateway first to reach the controllers behind it), and power hold (the battery must not drop during the upgrade, needing network wake-up and watchdog coordination, see [[network-management]]). Wrong order means at best a failed flash, at worst broken functions.

Interruption protection rests on two things: persisting "the completed list and current progress" so a reboot can resume from the breakpoint, and re-checking preconditions before resuming — never assume "it could start last time, so it can start now". Each controller has a flashing timeout, the whole campaign has a total time cap; diagnostic resources are locked against other sessions during the upgrade, and a failure must leave the system diagnosable — otherwise the next attempt cannot even open the upgrade channel.

#### Flashing execution: UDS and DoIP
A typical flashing sequence for one controller (UDS as the example): extended session → security access (seed–key) → erase → request download → block transfer → transfer exit → check routine → dependency check → reset → read back the version. Any negative response stops the sequence, and the cause must be classified as "wrong package, wrong permission, wrong state" instead of just retrying.

Channel choice follows image size: CAN/CAN FD suits small controllers; DoIP over automotive Ethernet has the bandwidth for large domain-controller images (see [[doip]] [[uds-diagnostics]]). Parallel flashing shortens total time, but is limited by bus load, gateway forwarding and power capability — the degree of parallelism is calculated, not "the more the faster".

#### Rollback: A/B partitions and secure boot
A/B partitions are essentially "keep one bootable old version": the new image is written to the inactive bank, the boot flag switches only after verification, and a failed boot switches back. The price is roughly double image storage (indicative, depends on controller design) plus more complex boot and image management — which is why it lives on domain controllers and safety parts, while small controllers often stay single-bank with workshop rescue.

Secure boot and anti-rollback are the counter-constraint on rollback: the bootloader verifies the image signature and hash, and a protected version counter refuses to install an older version — the defense against "overwriting with an old version that has a known vulnerability". If the partition table or the bootloader itself is damaged, A/B cannot save it either; workshop tools are still required (see [[bootloader]]).

#### What it does
Remote delivery of features and fixes, whole-vehicle version-consistency management (matrix verification), user protection during upgrades (availability constraints — no flashing safety parts while driving). It turns "servicing" from a workshop visit into a "push".

Beyond fixing defects and adding features, OTA is the base of software operations: fleet version inventory and long-tail convergence (there are always a few cars left on old versions, collected only through pushes and operations), feature subscription and option activation (same hardware, functions enabled by software license), and the continuous-delivery release cadence — versions move from "model year" to "on demand", and test and release processes must follow (see [[automotive-cicd]] [[v-model]]).

#### Key metrics or failure modes
Four anchors: upgrade success rate and rollback effectiveness (full rehearsal of failure scenarios — rollback must be tested, not promised), version-matrix consistency (post-upgrade combinations compliant), flashing security (signature verification and anti-downgrade, see [[automotive-cybersecurity]]), and user impact (duration, availability, interruption recovery). Typical failure scene: orchestration interrupted (power loss/link loss) — "some controllers new, some old" inconsistent combination; recovery strategies (resumable upgrades) and version verification are the defenses.

Metrics come in pairs: first-pass success rate and rollback success rate, download success rate and failure-cause distribution, average upgrade duration, user cancellation rate, post-upgrade version distribution. Watching only "push success rate" hides the truth behind acknowledgements — the cloud says success while the car did not actually switch: a classic observation blind spot.

Two more failure scenes: the delta baseline does not match (the vehicle's actual version differs from the cloud's assumption, so verification or flashing fails), and the release package itself is bad (wrong signature, missing dependency) — the latter shows up concentrated in the canary batch, which is exactly the value of canary before full rollout. Rollback drills must cover three interruptions — power loss, link loss, user cancellation — not just one happy-path upgrade.

#### Failure criteria
How to judge "this upgrade failed": package verification fails; flashing returns a negative response; the version read back after reset is unchanged; post-boot functional self-test fails; the whole-vehicle version matrix check does not match — any one of them counts as failure and triggers rollback or resumption; never take "the cloud shows success" as the conclusion. Conversely, "upgrade succeeded" requires three things at once: the new version is really running, functional self-test passes, and the matrix check passes.

#### Parameter windows and typical magnitudes
Magnitudes for quick reference (industry-typical / indicative; they vary widely by model and design and must not be compared across programs directly): full vehicle packages range from hundreds of MB to several GB, deltas from a few MB to hundreds of MB; cellular effective rates are typically in the single-digit MB/s, reaching a dozen-plus MB/s on good 5G, faster on Wi-Fi; a whole-vehicle upgrade commonly takes an order of 20–60 minutes, a single controller tens of seconds to minutes; preconditions commonly include SOC around 30% plus parked in P; A/B schemes need roughly twice the image space; canary rollout commonly starts at 1%–5% and steps up. Actual thresholds follow the vehicle's technical documents and the OTA platform design.

#### When not to use it
Major changes to safety-critical functions under "silent OTA" — notification and confirmation (regulation and user trust); legacy vehicles without the infrastructure (no deltas, no dual partitions) — OTA is a system capability, not a point feature.

Two more cases where forcing it is unwise: controllers without a rollback path (single-bank, bootloader with no rescue entry) should stay in the workshop-flashing scope; operating or shared vehicles have long service windows and high downtime cost, so batch and schedule instead of pushing hard. Software changes to safety parts must go through the functional-safety process and confirmations (see [[asil-functional-safety]]); OTA is only the channel, not a waiver.

Boundaries: this card covers OTA end-to-end orchestration, rollback and acceptance criteria only; UDS services and diagnostic sessions belong to [[uds-diagnostics]], DoIP transport to [[doip]], bootloader and secure boot to [[bootloader]], signatures and key management to [[automotive-cybersecurity]], the remote channel to [[telematics-module]], and the build/release pipeline to [[automotive-cicd]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="OTA four links: cloud distribution (orchestration + deltas) → vehicle download (T-Box verify) → upgrade orchestration (dependency-ordered scheduling) → flashing execution (UDS/DoIP), with A/B partitions enabling rollback, resumable upgrades and the version matrix annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">OTA: a delivery pipeline with orchestration and rollback</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="20" y="44" width="84" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="62" y="62" text-anchor="middle">cloud distribution</text>
    <text font-size="12" x="62" y="76" text-anchor="middle">orchestr. + delta</text>
    <rect x="116" y="44" width="84" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="158" y="48" text-anchor="middle">vehicle download</text>
    <text font-size="12" x="158" y="76" text-anchor="middle">T-Box verify</text>
    <rect x="212" y="44" width="84" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="254" y="62" text-anchor="middle">upgrade orchestration</text>
    <text font-size="12" x="258" y="76" text-anchor="middle">dependency-ordered</text>
    <rect x="308" y="44" width="84" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="350" y="62" text-anchor="middle">flashing</text>
    <text font-size="12" x="350" y="76" text-anchor="middle">UDS/DoIP</text>
  </g>
  <path d="M 104 64 h 12 M 200 64 h 12 M 296 64 h 12" stroke="var(--gray-4)"/>
  <rect x="60" y="110" width="140" height="40" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="130" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">A/B dual partitions</text>
  <text x="130" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">new writes B · fail returns A</text>
  <rect x="220" y="110" width="140" height="40" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="290" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">version matrix check</text>
  <text x="277.9" y="156" font-size="12" fill="var(--text-2)" text-anchor="middle">whole-vehicle combinations consistent</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="172" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="114" y="189" text-anchor="middle">interruption → resume + verify</text>
    <rect x="206" y="172" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="271.3" y="175" text-anchor="middle">signature verification · anti-downgrade</text>
  </g>
  <text x="200" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">rollback must be tested, never promised on paper</text>
</svg>
```

### 一句话
OTA is a delivery pipeline "with orchestration and rollback" — orchestration guarantees everyone lands, A/B partitions guarantee retreat; rollback must be tested, never promised on paper.

### 使用场景
**什么时候用**
- Remote delivery of features and fixes
- Whole-vehicle version-consistency management
- Fleet-scale software operations
- Remote repair and feature activation — what software can fix need not return to the workshop
- Fleet version consistency and canary operations

**什么时候不用**
- Silent pushes of major safety-critical changes — notify and confirm
- Legacy vehicles without dual partitions and deltas
- Controllers without a rollback path — keep them in workshop flashing
- Vehicles with unstable network or low-voltage supply — fix the infrastructure first

### 主线位置
当前: 4
标题: Vehicle software stack: hardware to service
说明: OTA is the integration-deployment stage's remote channel

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **OTA versus UDS flashing**：UDS is the "vehicle-end flashing protocol" (a single-ECU channel, see [[uds-diagnostics]]); OTA is the "end-to-end orchestration system" (cloud to car) — a local means versus the global system.
- vs **A/B partitions versus single**：single-partition flashing fails into a brick (rescue mode only); A/B keeps a working old version — the hardware precondition of rollback.
- vs **Version matrix versus single-ECU version**：a single version speaks for itself; the matrix speaks for "whole-vehicle combinations" — the unit of consistency is the combination, not the individual.
- vs **OTA versus recall**：a recall is a regulatory defect remedy (possibly including hardware replacement); OTA is only one repair means — being remotely fixable does not waive a recall, and notification/process duties do not disappear because of the channel.

### 选择题
A vehicle loses power mid-OTA; after reboot "some controllers are new, some old". The mechanism most needing completion?
- A. Bigger vehicle storage
- B. Orchestration's resumable upgrade and matrix verification — automatically finish the incomplete items and verify the whole-vehicle combination
- C. Forbid vehicle power-off
- D. Shorten OTA time
答案: B
解析: "Partial success, partial pending" is the interruption signature — the orchestration system must resume from breakpoints and close with matrix verification; storage (A) and duration (D) cannot guarantee consistency.

### 接下来学什么
- [[bootloader]] —— the vehicle-end base of flashing
- [[telematics-module]] —— the cloud channel
- [[automotive-cybersecurity]] —— signatures and anti-downgrade
- [[uds-diagnostics]] —— diagnostic services used in flashing
- [[automotive-cicd]] —— software packaging and release pipeline

### 来源
- Vehicle OTA architecture white paper (as of 2026, name reference)
- Upgrade orchestration and rollback design guide (name reference)
