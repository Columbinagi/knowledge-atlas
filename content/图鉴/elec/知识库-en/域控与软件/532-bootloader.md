## 532. Bootloader

- id: `bootloader`
- 主题: `t5`

### 你可能会说

> What happens in the first few hundred milliseconds after power-up? How does firmware get "installed"?

### 是什么
A bootloader (the first firmware running after power-on: initialization, integrity verification, partition selection, and executing the flashing protocol) is the firmware lifecycle's gatekeeper. It exists because someone must rescue a broken main application (the flasher must be independent of it) and firmware must be verified complete and trusted before the application runs. It carries no business function, yet it decides whether the business function can start and be updated — so its design goal is the opposite of the app's: do less rather than do wrong.

### 别名
Boot loader、Flashing bootloader、Secondary boot、Bootstrap loader

### 正文分点
#### Principle
The power-on flow in four steps: minimal initialization (clocks, memory) → boot selection (partition selector / flashing-request check) → integrity verification (CRC/signature — failure enters recovery/rollback, see the A/B partitions in [[ota-update]]) → jump to application. Flashing mode: a diagnostic-session request (see [[uds-diagnostics]]) triggers the programming session, and the bootloader performs UDS flashing services (erase, download, verify). The bootloader itself must be extremely reliable (its failure bricks the device — usually excluded from OTA self-upgrade or doubly protected).

Why these four steps must live in separate firmware: flashing overwrites the flash region the main application sits in; if the flashing code shared the very region it erases, it would wipe the executor itself halfway through. So it usually resides in a protected standalone partition (or on-chip ROM) with a deliberately narrow entry. Its failure cost is of a different order from the app's — a crashed app can reboot, a crashed bootloader needs a tool.

#### Power-up sequence and boot selection
Take a typical automotive MCU: after reset the CPU fetches its first instruction from a fixed vector, and the vector table points at the bootloader entry; it performs minimal initialization — clocks (switching the core from the internal RC to an external crystal), the watchdog (feed it or change its window so initialization is not reset halfway), and the mandatory peripherals (flash controller, communication transceivers). This code should depend as little as possible on storage that has not yet been verified.

Then comes boot selection: read the boot flags and partition descriptors, check for a flashing request (diagnostic-session request, dedicated pin level, application-validity flag), and choose normal boot or flashing mode. Boot flags must be stored twice or carry a checksum — a single flag loses the intent if power drops exactly as it is written.

#### Integrity verification and secure boot
Verification comes in three levels of rising strength: CRC/hash finds "broken" but cannot stop deliberate tampering; a keyed message authentication code finds tampering, but the key on the vehicle may be readable; a digital signature signs with a private key and verifies with a public key — an attacker without the private key cannot forge it, which is the default for secure boot (see [[automotive-cybersecurity]]). Secure boot then turns "verify once" into a "chain of trust": each stage verifies the next stage's signature before jumping, and trust flows down from a non-rewritable root of trust (ROM, or the public-key hash inside a hardware security module); if any link is replaced, the next one fails verification.

The verification scope must be stated: image header only or the whole image, parameters included or not, and whether the partition table itself counts. A common hole is "the application image is verified but the boot flags are not" — an attacker leaves the image untouched and changes only the boot pointer, making the device start another legitimate but older image; the anti-rollback counter exists for exactly this. Failure handling is graded: a failed new image rolls back to the old partition; two failed partitions enter recovery mode; only a failed bootloader itself needs after-sales tools.

#### Flashing flow and transport
Vehicle-side flashing uses UDS: the tester enters the extended session, performs security access (seed–key), then the programming session — where the main application stops and the bootloader takes over; then erase, request download, transfer data, exit transfer, verify, dependency check, and finally reset. The order is not negotiable: erase before download, verify before reset; any negative response should stop the job and locate the cause rather than retry in another posture.

Downloading the flash erase/write routine into RAM and running it there is a common design: the bootloader itself keeps no resident flash-writing code, which reduces the risk of erasing itself and lets one bootloader serve different flash sizes. Block size is bounded by the RAM buffer and bus bandwidth, and erase time grows with sector size; resumable flashing relies on a vehicle-side persisted "last written block + checksum", not on the tester's memory — the power cut hits the vehicle, not the tester session. Transport follows image size: CAN for small controllers, DoIP over automotive Ethernet for large images (see [[doip]] [[automotive-ethernet]]); one bootloader often supports both paths to serve production-line and after-sales tools alike.

#### Partition design and self-upgrade protection
A single-partition scheme has one application plus one bootloader; a failed flash leaves the application invalid and only a tester can reflash — the cheapest and the weakest for rollback, fit for small controllers. Dual-partition (A/B) keeps two copies: the new version is written to the inactive partition and the boot flag is switched only after verification; a failed boot or watchdog timeout switches back (see [[ota-update]]). The cost is roughly double application storage and one more layer of state machine at boot.

Upgrading the bootloader itself is usually two-staged: the on-chip ROM minimum loader brings in and verifies the secondary boot, the secondary boot does the flashing, and a corrupted secondary still has the primary as a fallback. The bootloader typically does not self-upgrade inside OTA, or only when dual backup and power-loss safety both hold. Parameters are kept separate from code (calibration, fault codes and learned values stored apart, see [[eeprom-nvram]]), so reflashing the application does not erase calibration — the precondition for "upgrade without losing calibration".

#### What it does
The vehicle end of firmware flashing (OTA's last mile), startup integrity and trusted verification (the secure-boot chain, see [[automotive-cybersecurity]]), and fault recovery (returning to a working version). Parameter-area versus code-area separation (upgrades without losing calibration, see [[eeprom-nvram]]) is also its duty. It also manages version and rollback: recording installed versions and refusing to reinstall an old version with known vulnerabilities; and it is the unified production-line and after-sales entry — end-of-line testing and repair share one flashing flow (see [[functional-eol-test]]).

#### Key metrics or failure modes
Four anchors: robustness of the flashing-protocol implementation (interruption recovery — a mid-flash power cut must resume or safely roll back), verification coverage (the span of signature and integrity checks), startup time (the bootloader must not slow vehicle power-up — user perception), and its own reliability (a failed bootloader bricks — minimize its complexity). Typical failure scene: inconsistent partition state after a mid-flash power cut — "startup verification fails into recovery mode"; the partition state machine plus dual partitions are the defense (see [[ota-update]]).

Four classes of failure each have a field shape: verification (reset right after boot, stuck in recovery), partition (boot flags inconsistent with image state — "starts sometimes, not others"), flashing (erase timeout, wrong block sequence, a negative response for unmet conditions), and timing (initialization too slow, the application comes online late and other controllers mark it offline).

#### Parameter windows and typical magnitudes
Startup time: cold start to jumping into the application is typically tens to hundreds of milliseconds (indicative; varies with clock, flash read speed and verification scope), and hundreds of milliseconds is not rare when secure-boot signatures are checked; the vehicle usually states the requirement as a total budget "from power-up to application communicable" rather than a bootloader-only limit.

Images and rates: the bootloader itself is often a few KB to tens of KB, application images range from hundreds of KB to several MB, and domain controllers can reach tens of MB (indicative); flashing one controller over CAN often takes minutes, while DoIP over 100 Mbps-class Ethernet can compress it to tens of seconds to a few minutes. Flash sectors are often 2–8 KB (indicative); erase works by sector and the flash length must be sector-aligned; an A/B scheme needs roughly twice the application area. These vary widely with silicon and architecture and are order-of-magnitude references only — the flash manual and the project technical documents govern.

#### Failure criteria
To judge whether the bootloader layer has a problem, look at four kinds of evidence: boot result (no jump to the app, repeated resets, stuck in recovery), verification result (signature or CRC failure), partition state (boot flags inconsistent with the actual image), and flashing result (erase failure, block retries, the verify routine failing). When any appears, first tell apart a bad image, a bad partition state and a bad bootloader itself — the three rescue paths are completely different. There is also a hidden class: "boots but is not secure" — verification skipped, rollback not blocked, debug port left open; functionally everything is fine while security no longer holds, and only a configuration audit can find it.

#### When not to use it
Sealed devices with lifetime-fixed firmware (read-only firmware suffices) — the bootloader's reason for being is "updatable"; no updates, no bootloader. Nor is it a universal recovery: it saves software, not hardware faults or exhausted flash endurance; and do not implement a second flashing stack inside the main application — two pieces of flash-writing code only bring erase conflicts and version drift.

Boundary: this card covers only the bootloader's boot flow, verification, flashing and partition design; OTA orchestration and rollback belong to [[ota-update]], UDS services to [[uds-diagnostics]], DoIP transport to [[doip]], signature and key systems to [[automotive-cybersecurity]], parameter storage to [[eeprom-nvram]], MCU and storage hardware to [[automotive-mcu]], and image builds to [[cross-toolchain]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Power-on flow: bootloader minimal init → boot selection (normal/flashing request) → integrity and signature verification (failure rolls back) → jump to application; flashing triggered by the UDS programming session, with the bootloader's own reliability prioritized">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Bootloader: the firmware's gatekeeper</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="24" y="46" width="80" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="64" y="62" text-anchor="middle">power-on init</text>
    <rect x="116" y="46" width="86" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="159" y="62" text-anchor="middle">boot selection</text>
    <text font-size="12" x="159" y="76" text-anchor="middle">normal / flash request</text>
    <rect x="214" y="46" width="86" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="257" y="62" text-anchor="middle">integrity check</text>
    <text font-size="12" x="257" y="90" text-anchor="middle">signature · fail-rollback</text>
    <rect x="312" y="46" width="72" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="348" y="68" text-anchor="middle">jump to app</text>
  </g>
  <path d="M 104 64 h 12 M 202 64 h 12 M 300 64 h 12" stroke="var(--gray-4)"/>
  <rect x="60" y="108" width="150" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="135" y="126" font-size="12" fill="var(--text-2)" text-anchor="middle">flashing mode</text>
  <text x="135" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">UDS programming · resumable</text>
  <rect x="230" y="108" width="150" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="305" y="126" font-size="12" fill="var(--text-2)" text-anchor="middle">own reliability first</text>
  <text x="268" y="156" font-size="12" fill="var(--text-2)" text-anchor="middle">its failure = brick · minimal complexity</text>
  <text x="200" y="184" font-size="12" fill="var(--text-2)" text-anchor="middle">the secure-boot chain's start: verify trusted, then run</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">partition state machine + A/B = the power-cut defense</text>
</svg>
```

### 一句话
The bootloader completes "verification and selection" before the application runs — the partition state machine carries interruption recovery, and its own minimal reliability is the "never brick" floor.

### 使用场景
**什么时候用**
- The vehicle end of flashing channels (OTA's last mile)
- Secure boot and trusted-verification chain design
- Upgrade-failure recovery and rollback strategies
- A unified flashing entry for end-of-line testing and after-sales repair

**什么时候不用**
- Sealed devices with lifetime-fixed firmware — no updates, no bootloader
- Stuffing business logic into the bootloader — it must stay minimal
- Online upgrades on storage whose erase power or flash endurance is not controlled

### 主线位置
当前: 4
标题: Vehicle software stack: hardware to service
说明: The bootloader is the integration-deployment stage's vehicle-end base

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Bootloader versus OTA**：OTA is the end-to-end system (cloud to orchestration, see [[ota-update]]); the bootloader is the board-level flashing executor — the system versus its end point.
- vs **Bootloader versus main app**：a failed main app is rescuable by the bootloader (reflash); a failed bootloader needs vendor tools only — reliability classes apart.
- vs **Secure boot versus plain verification**：plain verification checks "integrity" (not broken); secure boot checks "trust" (not tampered, signature chain valid) — the latter is the cybersecurity demand (see [[automotive-cybersecurity]]).
- vs **Primary boot versus secondary boot**：the primary boot is the minimum loader in on-chip ROM (it only brings in and verifies the secondary boot); the secondary boot is the actual flashing executor — same name, different duty.

### 选择题
A controller loses vehicle power mid-OTA; after reboot "startup verification fails into recovery mode, but the old version works". Which mechanisms just proved themselves?
- A. All failed; the device is bricked
- B. Dual partitions and startup verification — the incomplete new version was rejected by verification, rolled back to the working old one, no brick
- C. The bootloader crashed
- D. Signature verification was bypassed
答案: B
解析: "New version rejected + old version works + no brick" is exactly A/B partitions plus startup verification doing their job — an interrupted flash leaves the new version incomplete, verification refuses, and rollback saves the day; a successful live drill of the rollback mechanism.

### 接下来学什么
- [[ota-update]] —— the orchestration above the bootloader
- [[uds-diagnostics]] —— the flashing session's protocol
- [[automotive-cybersecurity]] —— the complete secure-boot chain
- [[eeprom-nvram]] —— parameter storage as the upgrade's prerequisite

### 来源
- Vehicle bootloader design guide (name reference)
- UDS flashing implementation manual (name reference)
