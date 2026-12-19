## 628. Fail-Operational Design

- id: `fail-operational`
- 主题: `t6`

### 你可能会说

> If steering assist fails, can the car still be driven? — "what after failure" must be designed in advance

### 是什么
Fail-operational design (maintaining minimum function after specific failures — a design goal distinct from fail-safe, which goes directly to a safe stop) is advanced safety architecture's semantics. It exists because steering/braking/power at speed cannot "stop instantly on failure" (that itself is dangerous); such functions need "still controllable after failure" degradation paths.

It answers not "what technology backs up what", but "what the vehicle's safe state should be after a failure": where a safe stop is possible, the safe state is stopping; where a stop is impossible at speed, the safe state can only be "running on controllably for a while, until a safe stop". Once defined, redundancy, degradation and verification share one target.

### 别名
Fail-operational、Fault-operational、Fail-operable、Degraded-running design

### 正文分点
#### Principle
The split of two failure goals: fail-safe (failure → safe state: limit function until stop — for low speed or safely stoppable scenes) and fail-operational (failure → degraded running: keep the minimum safe function — for high speed where an instant stop is impossible). The dividing line looks like "speed" but is really "is the act of stopping itself safe": losing steering or power at speed leaves the driver unable to avoid and unable to stop clear of other traffic; braking distance grows with speed, and the uncontrolled stretch before the stop is the hazard window. So the safe state is rewritten from "stop" to "continue running controllably".

Hence the first step is not picking backup parts but defining three quantities: the minimum function set (steering controllable, braking effective, power adjustable, alerts readable), the sustain duration (how long it can run before a safe stop must be reached — the degradation window), and the capability envelope (speed, torque and deceleration allowed while degraded). Miss one, and the scheme can be neither verified nor judged "good enough".

Three realization paths: redundancy (backup channels take over, function intact — see [[redundancy-architecture]]), degradation (function shrinks but survives — assist gone but steering controllable — see [[safety-mechanisms]]), and time margin (a takeover window for the driver — L3's minimum-risk maneuver MRM, industry practice as of 2026). They are not alternatives; typical production schemes combine them: redundancy holds the critical channel, degradation defines the operating boundary, the time window connects the human or system fallback — all-redundant is unaffordable, while the time window alone depends on reliable response.

What it redefines is the "safe state", not the "safety level": a safety goal wants harm avoided, and stopping satisfies that in most scenes; only when stopping is unacceptable or cannot finish in time must "keep running" be argued as a legitimate safe state. That is why it must sit under the safety argument (see [[asil-functional-safety]]) — a conclusion of the safety concept rather than an architect's preference.

#### What it does
It covers three high-risk scenarios: safe degradation at speed (assist gone but mechanical steering remains — heavier yet controllable), degraded perception (ADAS retreats to a more conservative operational domain, e.g. lower speed, lane-change capability withdrawn), and communication-failure fallback (critical commands take a local backup strategy instead of waiting for the bus to recover). Failure is thereby absorbed as a controlled capability shrink, not a functional avalanche.

#### Failure goals: silent, safe, degraded, operational
Industry literature commonly uses four levels (terms vary; follow the project safety concept): Fail-Silent (no output and no warning — only for negligible consequences); Fail-Safe (enter a predefined safe state — de-energize, cut output, limit function until stop); Fail-Degraded (function shrinks but remains usable — heavier steering, speed limit, power limit); Fail-Operational (maintain function within a defined mission duration and scene until the car reaches a safe state).

The key difference is not "technical sophistication" but "what the car is allowed to do after failure": a window may be fail-silent, steering more likely fail-degraded, L3+ steering and braking often required fail-operational — each argued separately. Choosing asks four things: harm or inconvenience, can it stop safely within the tolerance window, is the driver in the loop, and can the cost of redundancy and verification be covered by the scene's value. The answer picks the level — "operational is not better the higher it goes".

#### How the three paths divide the work
The redundancy path targets "function does not shrink": the backup takes over after the main channel fails; the keys are independence (no shared supply, clock or software defect), takeover speed and disagreement detection; pseudo-redundancy see [[redundancy-architecture]]. The most expensive in hardware, but for functions that cannot shrink (high-speed steering assist) it is often the only option.

The degradation path admits shrinkage is unavoidable: pull function into a validated capability envelope — speed limit, torque limit, non-essential aids off — while keeping steering and braking controllable. The hard part is "how far can it shrink and still be safe": the envelope is set by vehicle dynamics and scene and proven by test; degradation must be perceivable (the HMI tells the driver) and preferably reversible.

The time-margin path brings the human or system into the loop: L3 hands control back via a takeover request; without a response the system executes the minimum-risk maneuver MRM; L4 does not rely on the driver and completes the MRM itself. The time budget must be itemized: detection, confirmation, warning, driver reaction and MRM execution each take a slice, and the sum must stay inside the time from fault to harm (FTTI split see [[safety-mechanisms]]).

#### The degradation window: a few quantities to quantify
At specification time, write down at least four quantities (all order-of-magnitude indications; the project safety concept and technical agreement govern): the degradation window (how long it can run controllably — typically seconds to minutes, depending on reaching a stoppable place in time), the takeover window (warning to effective takeover — industry discussion often in the range of seconds), switching time and transients (allowed interruption and jump in torque and braking during switchover), and the degraded capability ceiling (speed, torque, deceleration, function list).

These quantities couple: a longer window raises the demand on degraded capability and energy budget; a faster switch raises transient risk; a shorter takeover window raises demands on alert salience. Keep margin rather than validating right at the threshold — consistency, aging and temperature all eat margin.

#### Key metrics or failure modes
Four anchors: degraded-function usability (is the degraded state genuinely usable — must be verified), takeover window (time for the driver to perceive and take over), degradation-trigger completeness (degrade when needed, no false degrades), and degraded-state exit strategy (recover after fix versus hold to stop). Typical failure scene: "the degraded state itself is unsafe" — degradation capability never validated in reality (the deep-water zone discussed in [[safety-mechanisms]]).

Five more by field fingerprint: false degradation (unexplained degradation and takeover requests — usability and trust both lost), late degradation (acting after the window has passed — equal to none), risky switchover transients (torque jumps, braking interruption causing secondary hazards), latent backup faults (unchecked until the day it is needed), missing exit strategy (cannot restore full function or restores prematurely). Their common trait is "invisible on the architecture diagram" — only fault injection and real vehicles expose them.

#### How to verify the degraded state is "enough"
Verification answers three questions: is triggering right (detected and degraded as expected), is the degraded state safe (still controllable within the envelope), is recovery smooth (exit without a bump). The means are layered: fault injection creates disconnection, power loss, dropped frames and bad data; HIL closes the loop with vehicle and driver models for batch scenarios (see [[hil-testing]]); the proving ground runs power cut, communication cut, blowout and other cases; driver-in-the-loop simulators verify alert perceivability and the takeover-window distribution.

The output is evidence, not "we tested it": which degradation scenarios map to each safety goal, how much is covered, how residual risk is argued. OTA or configuration changes alter the degradation strategy, so verification is redone (see [[ota-update]]); the field also monitors the false-degradation rate and degraded performance (see [[quality-loop]]).

#### When not to use it
Low-speed instantly-stoppable scenes (fail-safe is simpler and more reliable) — fail-operational's complexity pays only where "instant stop is impossible"; the verification cost of degraded paths must be budgeted.

Four more restraints: functions with mild consequences (QM) need not carry a fail-operational architecture; teams unable to validate degraded states should build verification first; projects sensitive to cost and weight whose scenes allow a safe stop are better off spending on reliability; do not sell it as "never dying" — it promises only the minimum function within defined scenes and duration, and outside the boundary the car still returns to a safe state.

#### Boundary and adjacent content
This card covers only the semantics, the failure-goal levels, how the three paths divide work, and the degradation window plus verification approach. Redundancy topology and independence go to [[redundancy-architecture]], safety mechanisms and time budget to [[safety-mechanisms]], safety grading and evidence to [[asil-functional-safety]]; dual power to [[power-distribution]], dual-channel communication to [[network-topology-design]], zonal failure-domain partitioning to [[zonal-architecture]], OTA changes to [[ota-update]]. Actuators and vehicle dynamics go to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two failure goals: fail-safe (failure → safe state → stop, for low speed) versus fail-operational (failure → degraded running, for high speed); realization via redundancy/degradation/takeover window, degraded states needing real validation">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">After failure: stop, or run degraded?</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="50" width="160" height="66" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="110" y="70" text-anchor="middle">Fail-safe</text>
    <text font-size="12" x="110" y="88" text-anchor="middle">failure → safe state → stop</text>
    <text font-size="12" x="110" y="104" text-anchor="middle">fits: low speed · stoppable</text>
    <rect x="210" y="50" width="160" height="66" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="290" y="70" text-anchor="middle">Fail-operational</text>
    <text font-size="12" x="290" y="88" text-anchor="middle">failure → degraded running</text>
    <text font-size="12" x="287.8" y="118" text-anchor="middle">fits: high speed · no instant stop</text>
  </g>
  <rect x="80" y="130" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="201.3" y="146" font-size="12" fill="var(--text-2)" text-anchor="middle">three paths: redundancy · degradation · takeover window (MRM)</text>
  <text x="254.1" y="160" font-size="12" fill="var(--text-2)" text-anchor="middle">example: assist gone → mechanical steering remains · heavier but controllable</text>
  <text x="297" y="188" font-size="12" fill="var(--text-2)" text-anchor="middle">deep water: the degraded state itself must be field-validated as "usable and controllable"</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">stoppable scenes take fail-safe — simpler and more reliable</text>
</svg>
```

### 一句话
Fail-operational makes "still controllable after failure" the design goal — define the minimum function set, sustain duration and capability envelope first, then realize them through redundancy, degradation and the takeover window; the degraded state must be validated, its deep-water zone.

### 使用场景
**什么时候用**
- Degradation design for high-speed non-stoppable functions (steering/power/ADAS)
- Defining L3 minimum-risk maneuvers (MRM) and the takeover window
- Setting redundancy goals (for whom, to what depth)
- Safety-concept review: should a function be fail-safe or fail-operational

**什么时候不用**
- Low-speed stoppable scenes — fail-safe simpler
- Teams unable to validate degraded paths — solve verification first
- QM-level consequences — architecture cost does not match
- Selling "operational" without a capability envelope — promise before evidence
- Single software fallback with no independent failure path — not an operational architecture

### 主线位置
当前: 5
标题: Vehicle architecture chain: function to vehicle
说明: Fail-operational is evolution assurance's safety semantics

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Fail-safe versus fail-operational**：the former "failure means safe stop", the latter "failure means degraded running" — chosen by "can it stop instantly".
- vs **Degradation versus redundancy**：redundancy is "backup takes over" (function intact); degradation is "function shrinks to survive" (see [[redundancy-architecture]]) — two different paths, often combined.
- vs **Degradation design versus safety mechanisms**：mechanisms handle "detection and switching" (see [[safety-mechanisms]]); fail-operational defines "the target state after switching" — mechanism versus goal.
- vs **Fail-operational versus fault tolerance**：fault tolerance is the umbrella of means (redundancy, voting, isolation, recovery); fail-operational is the goal semantics (minimum function retained after failure) — tolerance is one way to achieve it, not a synonym.

### 选择题
At speed the steering-assist controller fails. Under a fail-operational design, the expected behavior is?
- A. Cut all steering functions immediately
- B. Enter degraded running — mechanical steering remains (heavier but controllable), the driver informed with a sufficient takeover window
- C. Brake to an immediate stop
- D. Continue normal assist with no notification
答案: B
解析: Fail-operational's semantics is "maintain minimum controllable function after failure" — mechanical steering retained, torque controllable, driver informed with time to take over; A is fail-safe and unsafe at speed, D conceals the failure.

### 接下来学什么
- [[redundancy-architecture]] —— the redundancy basis of degradation
- [[safety-mechanisms]] —— the mechanism layer of detection and switching
- [[asil-functional-safety]] —— the safety-argument frame for degradation goals
- [[power-distribution]] —— dual supply and supply redundancy for critical loads
- [[zonal-architecture]] —— failure-domain partitioning under zonal architecture

### 来源
- Fail-operational architecture design guide (as of 2026, name reference)
- L3 minimum-risk-maneuver industry practice (name reference)
