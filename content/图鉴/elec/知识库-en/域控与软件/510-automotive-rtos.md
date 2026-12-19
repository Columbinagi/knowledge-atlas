## 510. Automotive RTOS

- id: `automotive-rtos`
- 主题: `t5`

### 你可能会说

> Aren't "operating systems" all like Windows? What makes the OS inside a car different?

### 是什么
The automotive real-time operating system (RTOS — an embedded OS whose core goal is deterministic scheduling: tasks are scheduled and executed within predictable deadlines; AUTOSAR OS and the various automotive RTOSes, name reference) is the software foundation of control-class nodes. It exists because a control algorithm's correctness depends not only on "computing correctly" but on "finishing on time": best-effort scheduling in a general-purpose OS cannot honour a hard promise such as "run once every 5 milliseconds". In the software stack it sits against the hardware: downward it manages the MCU's interrupts, timers and memory partitions; upward it provides tasks and time to the RTE and middleware (see [[autosar-cp]], [[rte-swc]]).

### 别名
Real-time operating system、RTOS、AUTOSAR OS、Deterministic scheduling kernel、Real-time kernel

### 正文分点
#### Principle

Real-time's two rulers: determinism (the worst-case response time is computable) and preemption (a high-priority task interrupts lower ones at any moment — a critical control loop is never blocked). Scheduling model: static-priority preemptive as the mainstay, tasks triggered by period or event. AUTOSAR OS adds on top: schedule tables (time-triggered precise ordering), memory protection (isolating tasks from one another) and cooperation with the RTE (see [[rte-swc]]). The essential difference: "worst case" is a design parameter.

Break "on time" into arithmetic and it is the sum of three pieces: the task's own worst-case execution time (WCET), interference from higher-priority tasks, and the worst time it can be blocked by lower-priority tasks. When the sum stays below the deadline, the promise holds even in the worst case — that is demonstrable, not a statistical hope. Tasks are triggered by periodic timers, events or interrupts, and migrate between ready, running and suspended; the ISR does only the shortest possible context work.

Predictability comes from fixing things in advance: the task set, priorities, stacks and resource relationships are settled at build time; at run time there is no unbounded waiting, no dynamic allocation, and every kernel service has a time bound. General-purpose OSes are designed for throughput and experience and allow unbounded blocking and page faults — exactly the enemies of determinism; the two are different orderings of values.

Priorities are commonly assigned by "the shorter the period and the tighter the deadline, the higher the priority" (rate monotonic); AUTOSAR OS adds a time-triggered route — a schedule table lays out fixed slots against a global time base, determinism is guaranteed by construction, and the price is that events outside the table must wait for the next slot.

#### What it does

Carrying millisecond-class control loops (motor control, chassis control — task periods from hundreds of microseconds to milliseconds), deterministic concurrency of multiple tasks (sampling, computing, communicating each in its time), and safety monitoring (task supervision and program-flow monitoring, see [[safety-mechanisms]]).

In an AUTOSAR CP project, the RTE's cyclic and event runnables ultimately land on OS tasks — dividing tasks is dividing the real-time budget (see [[rte-swc]]); the RTOS slices CPU time into shares whose worst-case cost is accountable, so safety-related and ordinary functions sharing one chip still have a demonstrable timing boundary.

#### Key metrics or failure modes

Four anchors: worst-case response time (WCET — the basis for whether a control loop can close), priority-inversion protection (a low-priority task holding a resource blocking a high-priority one — inheritance/ceiling protocols), stack and memory margin (overflow is catastrophe), interrupt latency (worst path from interrupt to task). Typical failure scene: unguarded priority inversion — "the system deadlocks occasionally and critical tasks go unexecuted for long stretches", felt in the field as "occasional hang, recovers on reboot", with the root in shared-resource and scheduling-protocol design.

Typical magnitudes (indicative): a power-stage current loop commonly runs once every 50–125 microseconds (corresponding to an 8–20 kHz switching period), torque/speed loops at 1–10 milliseconds, vehicle and chassis control at 10–20 milliseconds, body and diagnostics at 20–100 milliseconds; on an MCU running from tens to hundreds of megahertz, interrupt latency and task switching are usually in the microsecond range. These numbers are not a standard — the node's timing design and measurements decide.

There are two routes to WCET: static analysis derives an upper bound from code paths and hardware behaviour — conservative but demonstrable; measurement captures the worst fragment with IO toggling, a logic analyser or hardware trace — intuitive but easy to miss the true worst case. The commonest misjudgement is taking average execution time for WCET — the one run where cache, branches and interrupts happen to stack is the deciding case.

#### When not to use it

Non-real-time information processing (map rendering, multimedia) suits a general-purpose OS better (see [[vehicle-os]]); an extremely simple single-task system is fine on bare metal (super-loop) — RTOS value grows with "task count × real-time demand".

Two other cases are often misplaced: a mixed-criticality "multiple systems on one chip" (safety cluster plus infotainment head unit) should first consider Hypervisor isolation (see [[hypervisor]]) rather than being crammed into one RTOS; using an RTOS to make a system "faster" is a misunderstanding — it guarantees on time, not faster.

#### Priority inversion and shared-resource protocols

The classic shared-resource trap: low-priority task L holds a mutex, high-priority task H becomes ready and is blocked by that lock; medium-priority task M preempts L, L is slow to release the resource, and H's wait is stretched without bound. The scheduler did not miscalculate — the resource protocol is missing: priority protected "computing" but not "waiting".

Two standard cures: priority inheritance lets the lock-holding L temporarily inherit H's priority, so M cannot get in; priority ceiling sets the resource's priority to that of its highest user, so the holder rises the moment it takes the lock and inversion is shut out. AUTOSAR OS takes the ceiling route; nested resources must be acquired in priority order and released last-in-first-out, or deadlock follows.

Three disciplines: let the critical section cover only the true shared access; never call a blocking OS service while holding a lock; write the lock order down and review it. Disabling interrupts is also a critical section and counts directly against interrupt latency.

Inversion produces no error code, only a debt in time: occasional hangs, starved critical tasks, "recovery" after a reset — and the logs usually look normal. Locate it from task timing in a trace; cure it with a protocol; raising the clock speed does not help.

#### Timing protection, memory protection and program-flow monitoring

Protection capability is the watershed between an automotive RTOS and a general embedded RTOS. Memory protection uses the MPU to partition memory and sorts tasks into trusted and untrusted: an out-of-bounds access triggers the protection hook, and the system restarts only the faulty application, not the whole controller — this is how "freedom from interference" in functional safety lands on a real chip.

Timing protection turns deadlines from a design assumption into a runtime constraint: every task and interrupt gets an execution-time budget, a minimum activation interval and a lock-holding limit; exceeding the budget triggers the protection hook and shuts out two failure classes — a task "computing off into the weeds" and an interrupt storm eating the CPU. The price is a hardware timer, and the budgets must be calibrated with WCET and measurement.

Program-flow monitoring is the backstop: a task checks in at checkpoints along its flow (alive), the logic start-to-end is checked against a deadline (deadline), and the call order is checked against the design (sequence) — the assumption being "a program that has run off will not check in on time" (see [[safety-mechanisms]]). These protections consume RAM, ROM and switching overhead; they count only if they cover the target faults.

#### Interrupts, time base and jitter

Interrupt latency is decided jointly by the hardware entry (exception vector, context save) and software windows (interrupt-disabled critical sections, nesting of higher-priority interrupts); task-level response adds scheduling and context switching on top. The discipline is "do the shortest possible thing in an interrupt": the ISR only sets flags, moves data and triggers tasks.

The time base decides jitter: a 1-millisecond tick means a periodic task's trigger point can differ by up to one tick; a sub-millisecond control loop needs a high-resolution timer/alarm, or triggering synchronized to the PWM period. Jitter is no small error — sampling-time drift eats phase margin, and control parameters are designed against the sampling tick.

Measurement need not be expensive: an idle hook accumulates CPU load; a GPIO toggle with a logic analyser measures interrupt latency and task duration; hardware trace when available. In the field, read the reset-reason register and hook counters first, and sort the problem into "computed wrong", "computed late" or "got interrupted".

#### How to use it: selection and configuration discipline

Selection starts with five questions: what class of tasks the node runs; whether it needs memory and timing protection (a hard requirement when safety levels are mixed); which scheduling model (event-driven or time-triggered); certification and the evidence package (safety manual, toolchain consistency); long-term supply and ecosystem. If any answer is unclear, selection degrades to comparing prices.

Configuration discipline: task partitioning puts sampling, computing and communication each in place, and same-period tasks align their trigger points to cut lock contention; priorities follow period and deadline; stacks are estimated from the worst nesting and rechecked against measured high-water marks; objects are statically allocated, with no dynamic allocation at run time.

Working with CP has one hard rule: OS configuration and RTE configuration must come from the same timing design — if the two sides change independently, the real-time promise drifts quietly (see [[autosar-cp]], [[rte-swc]]).

#### Symptom-to-root-cause map

Occasional deadlock or starved critical tasks → priority inversion or a wrong lock order; periodic tasks systematically overrunning → CPU overload, an interrupt storm or wrong priority ranking; random resets → stack overflow, memory out-of-bounds, watchdog fed wrongly or not fed; control-period jitter → too coarse a tick, overlong critical sections or cache effects; abnormal from startup → configuration or initialization-order errors.

Keep the criteria measurable: deadline-miss count, CPU utilisation, stack high-water mark, maximum interrupt latency, watchdog reset count, protection-hook trigger count. An overrun is not "occasional" — margin was eaten away; find who is taking the time before changing the configuration.

#### Scope statement

This card covers only the RTOS kernel layer: determinism, scheduling protocols, protection and metrics. The full AUTOSAR CP platform belongs to [[autosar-cp]]; the RTE and software components to [[rte-swc]]; the OS landscape and selection map to [[vehicle-os]]; Hypervisor isolation to [[hypervisor]]; safety mechanisms and supervision to [[safety-mechanisms]]; MCU hardware characteristics to [[automotive-mcu]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="RTOS deterministic scheduling: a high-priority task preempting a low-priority one mid-run, tasks triggered periodically, worst-case response time WCET as a design parameter, priority inversion and stack margin annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">RTOS: correct means on time</text>
  <line x1="40" y1="160" x2="360" y2="160" stroke="var(--gray-4)"/>
  <rect x="60" y="130" width="80" height="26" rx="4" fill="var(--brand)" opacity="0.5"/>
  <text x="100" y="146" font-size="12" fill="var(--text-2)" text-anchor="middle">low-priority task</text>
  <rect x="100" y="70" width="60" height="26" rx="4" fill="var(--brand)" opacity="0.8"/>
  <text x="130" y="86" font-size="12" fill="var(--text-2)" text-anchor="middle">high-prio preempts</text>
  <rect x="180" y="130" width="120" height="26" rx="4" fill="var(--brand)" opacity="0.5"/>
  <text x="240" y="146" font-size="12" fill="var(--text-2)" text-anchor="middle">low-priority resumes</text>
  <text x="60" y="120" font-size="12" fill="var(--text-2)">t0</text>
  <text x="155" y="64" font-size="12" fill="var(--text-2)">interrupt / periodic trigger</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="184" width="150" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115.5" y="200" text-anchor="middle">the ruler: WCET worst-case response</text>
    <rect x="206" y="184" width="154" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="283" y="186" text-anchor="middle">trap: priority inversion → deadlock</text>
  </g>
</svg>
```

### 一句话
The RTOS turns "worst-case response time" into a design parameter — an algorithm's correctness includes the "on time" half; priority inversion is its most classic trap, and timing and memory protection are its automotive specialization.

### 使用场景
**什么时候用**
- Carrying millisecond-class control loops (powertrain, chassis, power electronics)
- Deterministic multi-task concurrency on control nodes (sampling, computing, communicating each on its beat)
- The runtime base for safety monitoring and task supervision (watchdog, protection hooks)
- Reviewing a control node's real-time budget and scheduling scheme
- Analysing field issues such as "occasional hangs, periodic overruns"

**什么时候不用**
- Non-real-time information processing — a general-purpose OS (cockpit ecosystem, map rendering)
- Extremely simple single tasks — a bare-metal loop; an RTOS is pure overhead
- Compute-heavy ADAS applications — AP/Linux-class platforms (see [[autosar-ap]])
- Mixed criticality on one chip — consider Hypervisor isolation first

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: The RTOS is the control-side foundation of the base-software stage

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **General-purpose OS**：general OSes optimize throughput and experience (best effort); RTOSes optimize determinism (on-time guaranteed) — "fast" and "on time" are different goals.
- vs **RTOS versus AUTOSAR OS**：AUTOSAR OS is the standardized automotive RTOS specification (adding schedule tables, memory protection and other automotive requirements) — the "automotive specialization" of an RTOS.
- vs **Hard versus soft real-time**：hard real-time misses are failures (control loops); soft real-time lateness is tolerable (UI refresh) — completely different scheduling disciplines.
- vs **WCET versus average execution time**：WCET is the design criterion (the worst path); average time is a performance figure — checking a deadline against the average is the commonest misjudgement.

### 选择题
A control node "hangs occasionally and recovers on reboot"; logs show critical tasks unexecuted for long stretches, and review finds multiple tasks sharing a mutex resource. The likeliest root cause?
- A. Insufficient processor frequency
- B. Unguarded priority inversion — a low-priority task holding the shared resource blocks the high-priority task
- C. Memory corruption
- D. Too many communication messages
答案: B
解析: "Shared mutex + critical-task starvation + occasional" is the classic priority-inversion signature; priority inheritance/ceiling protocols are the standard cure, and clock speed (A) cannot fix a scheduling-protocol flaw.

### 接下来学什么
- [[rte-swc]] —— how tasks are organized above the RTOS
- [[vehicle-os]] —— the RTOS's place in the OS landscape
- [[safety-mechanisms]] —— the safety mechanisms behind task supervision
- [[autosar-cp]] —— the platform the RTOS lives in

### 来源
- Real-time operating systems textbook (name reference)
- AUTOSAR operating system specification (name reference)
- OSEK/VDX operating system specification (name reference)
