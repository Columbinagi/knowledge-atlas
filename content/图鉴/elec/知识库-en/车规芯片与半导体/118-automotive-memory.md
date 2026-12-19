## 118. Automotive Memory

- id: `automotive-memory`
- 主题: `t1`

### 你可能会说

> Navigation maps, dashcam footage, program code… where does all this data actually live?

### 是什么
Automotive memory is the semiconductor memory family that meets automotive requirements for temperature, lifetime and data retention: NOR Flash for code storage, NAND-based eMMC/UFS for bulk data, LPDDR for working memory, and EEPROM for critical small data. It exists because different data differ radically on "survives power loss or not, how fast it reads and writes, how many erase-write cycles it takes" — so every kind must be sorted into its own class and shelved in its own place.

### 别名
Automotive-grade memory、Vehicle memory ICs、Car-grade storage

### 正文分点
#### Principle
The family splits along two physical properties. ① Volatility: DRAM/LPDDR (dynamic memory, storing charge in capacitors) loses everything at power-off and is kept alive by periodic refresh — fast, but only a workbench; Flash types (charge held in floating-gate transistors) retain data without power — the warehouse. ② Write endurance: Flash erase-write cells have a lifetime ceiling (on the order of a hundred thousand cycles), and wear leveling (wear leveling — the algorithm that spreads writes evenly across all cells) is the key way to extend life.

One layer deeper, it is the cell structure that differs. Each DRAM bit is one transistor plus one capacitor; the charge leaks, so it must be refreshed every few tens of milliseconds (typical magnitude, per the datasheet), and a read discharges the charge, so the value must be written back afterwards. NOR cells sit in parallel on their bit lines and are individually addressable — large cell area, so capacity cannot grow, in exchange for fast random reads and execute-in-place straight off the bus. NAND strings its cells into chains sharing bit lines, so it can only read and write by page and erase by block — trading access granularity for density. The border between the code shed and the data shed is rooted exactly at this layer.

One layer further: how many bits each cell stores — SLC 1 bit, MLC 2 bits, TLC 3 bits, QLC 4 bits. The more bits, the lower the cost per bit, but the narrower the distinguishable charge window, the worse the endurance and retention, and the heavier the error-correction burden. So the shelving on a vehicle is not a case of "newer is better": program and boot-critical regions use high-endurance configurations (SLC, or TLC derated to work as SLC), while large, re-downloadable data such as maps and audio/video goes onto high-density cells.

#### Family and typical magnitudes
Five device classes line up by use, with key magnitudes as follows (all typical magnitudes, per the datasheet): NOR random-read latency in the tens of nanoseconds, small capacity, slow writes and erases — its strength is byte addressability and execute-in-place; raw NAND dies must be paired with a controller for bad-block management and error correction, eMMC packages die, controller and standard interface into one BGA with sequential bandwidth in the hundreds of MB/s, and UFS switches to a serial link with command queues and concurrent read/write, reaching the GB/s class; LPDDR delivers tens of GB/s at low voltage and serves only as the workbench; EEPROM rewrites byte by byte, endurance reaching the million-cycle order; new non-volatile devices such as MRAM last far longer than Flash and are starting trials in some domain controllers and real-time logging scenarios.

This is a seating plan by use, not a ranking by performance: a vehicle usually carries several memory types side by side, each with its own shed, and none is another's replacement.

#### What it does
A typical assignment: MCU programs in on-chip Flash or external NOR (fast random reads, byte-level execute-in-place); maps and audio/video on eMMC/UFS (large-capacity NAND packaged into a module with its controller); live runtime data in LPDDR; calibration parameters and fault codes in EEPROM or a dedicated Flash partition. The storage configuration of one cockpit SoC is exactly this two-shed structure — "LPDDR to run, UFS to keep".

The division becomes clearest along the boot chain: an MCU fetches instructions directly from on-chip Flash or NOR at power-up; a SoC's on-chip boot loader copies the image from the eMMC/UFS boot partition into LPDDR and then jumps — how fast it boots depends on both storage bandwidth and image size. The upgrade side works the same way: OTA must leave A/B dual partitions and rollback space, so the program shed's actual occupancy far exceeds the image itself (see [[ota-update]]). Logging applications have a third pattern: write logs into a ring buffer that rolls over a fixed area, structurally avoiding wearing the same region through.

#### Key metrics or failure modes
Four anchors: data-retention years (floating-gate charge leaks over time, accelerated by heat — long powered-off storage in a hot environment is retention's worst enemy), write endurance and the leveling algorithm, temperature grade, and consistency (write integrity of eMMC/UFS at the instant power is cut). Typical failure scene: a recorder's eMMC hammers the same region until local cells wear through — the symptom is "the card suddenly goes read-only, or dies outright"; the countermeasures are write leveling plus reserved spare blocks.

#### Write endurance and wear management
Flash lifetime is counted in erase-write cycles per cell: SLC reaches the hundred-thousand order, TLC/QLC only the thousand-to-hundred order (typical magnitudes, per the datasheet). Frequently written logs, black-box and odometer data are the big endurance consumers on a vehicle, and three mechanisms decide the real lifetime: wear leveling spreads writes across the whole die rather than rewriting the same region — the core duty of the controller (inside eMMC/UFS or at the file-system layer); over-provisioning and bad-block management keep a slice of invisible capacity as spares from the factory — bad blocks are marked and data migrated away, and the more reserved, the better the lifetime and the milder the slowdown; write amplification makes one small random write trigger a whole-block relocation, and the amplification factor eats straight into lifetime — sequential, aligned writes with few metadata changes keep it low.

A rough lifetime calculation: usable total writes ≈ capacity × erase-write cycles × reserve ratio, divided by daily writes and the write-amplification factor, gives the number of years it can support; take the parameters from the datasheet and the measured mission profile. So "how many years will this part last" is not a capacity question — it is a question of write volume and mission profile.

#### Data retention and temperature
Non-volatile does not mean permanent. Charge in the floating gate leaks over time, and the rate rises exponentially with temperature: the same die at high temperature may retain for only a fraction of its room-temperature life (typical behavior — the retention test conditions in the datasheet are authoritative). Automotive retention targets usually assume a complete vehicle life of more than ten years (industry practice), but two premises are commonly overlooked: cells that have been erased and rewritten retain worse, so lifetime figures must be read after cycling; and long powered-off storage and year-round power-on are two different mission profiles — the former stresses retention, the latter endurance.

Temperature cuts both ways: heat accelerates retention failure and write wear, while cold slows writes and tightens the erase-voltage window. A wide-temperature grade can reach a 125 °C ambient upper limit, and higher grades near the engine bay reach 150 °C (per the qualification grade and datasheet; qualification belongs to [[aec-q100]]). The countermeasures: choose the right temperature grade, keep high-write regions physically apart from hot regions, and run periodic patrol and data migration in software — long idle standing and read disturb both leave cells needing a "refresh".

#### Power-fail consistency and field criteria
Vehicle storage fears two things most: losing power halfway through a write, and wearing until it can no longer write. The first is power-fail consistency: eMMC/UFS hold internal caches and mapping tables, and a power cut mid-write can leave the mess of "data present, mapping absent" — showing up as corrupted files, a lost partition table, or even a card that no longer enumerates; the countermeasures are device-level power-loss protection, file-system journaling and barrier semantics, and a system-level energy buffer. The second is wear and aging: growing bad blocks, a steadily rising ECC-correctable error count and a clear drop in write speed are all signs of "nearly full"; once an uncorrectable error (UECC) appears, the data is already gone.

Field criteria sort by symptom: a card that goes read-only or suddenly stops enumerating is mostly wear-through or a damaged mapping table; normal cold start but intermittent read/write failures once warm points first at solder joints and temperature; parameters lost after months of standing point at retention capability and post-cycling retention; heavy retries and timeouts in the log point at link signal integrity. Telling "the storage is broken" from "the storage was written broken" rests on error counts, bad-block tables and power-loss records — not on swapping the part outright (die-level failure mechanisms belong to [[chip-failure-mechanisms]]).

#### Board integration and selection
Storage is rarely selected alone — it is settled together with the host controller, power, cooling and mechanics. Board-level points: LPDDR is a parallel bus, so length matching, impedance and reference planes follow simulation, or the part will not reach its rated speed and will throw occasional bit errors; eMMC/UFS are high-speed interfaces where trace loss and connector impedance discontinuities squeeze eye margin; BGA solder joints take shear strain under temperature cycling, and storage placed next to a large package or a high-power part fatigues sooner (see [[signal-integrity]]).

Selection can be walked as a question chain: must the data survive, can it be lost at power-off → are capacity and bandwidth sufficient (leave margin for peak load) → is write endurance sufficient (count by the mission profile) → temperature grade and qualification level (see [[aec-q100]]) → do the interface and package fit the board → do supply and lifecycle cover the vehicle's after-sales years. On the software side, reserve space for OTA and logs.

#### When not to use it
Small parameter stores do not need bulk NAND — one EEPROM is more reliable and more economical. Putting critical calibration data inside the program region that gets reflashed wholesale loses the parameters on every upgrade — the classic "wrong shelf" mistake.

Three more usages need restraint: treating LPDDR as a warehouse — it loses everything at power-off, and the field data goes with it; using consumer-grade dies in an automotive role — temperature and lifetime both fall short, and qualification will not pass (see [[aec-q100]]); buying capacity large without converting it into lifetime — large capacity does not equal high endurance, and how fast a part writes through is set by write volume and erase-write cycles, not by capacity.

#### Boundary
This card covers only the memory family's shelf logic, media characteristics, lifetime and retention, board integration and selection; device details of EEPROM and non-volatile small data belong to [[eeprom-nvram]], coordination with SoC and MCU to [[automotive-soc]] and [[automotive-mcu]], the storage-partition footprint of upgrades to [[ota-update]], qualification and failure mechanisms to [[aec-q100]] and [[chip-failure-mechanisms]], and package forms to [[ic-packaging]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vehicle memory assignment: volatile workbench LPDDR on the left, non-volatile warehouse on the right in three tiers — NOR for code, eMMC/UFS for maps and media, EEPROM for calibration — arrows showing data flow">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Vehicle memory: every kind in its shed</text>
  <rect x="18" y="46" width="110" height="130" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="73" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">LPDDR</text>
  <text x="73" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">workbench</text>
  <text x="73" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">lost at power-off</text>
  <text x="73" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">fast</text>
  <text x="73" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">working data</text>
  <text x="73" y="162" font-size="12" fill="var(--text-2)" text-anchor="middle">kept by refresh</text>
  <rect x="180" y="40" width="200" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="280" y="58" font-size="12" fill="var(--text-2)" text-anchor="middle">NOR Flash</text>
  <text x="280" y="74" font-size="12" fill="var(--text-2)" text-anchor="middle">program code · byte access</text>
  <rect x="180" y="90" width="200" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="280" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">eMMC / UFS</text>
  <text x="280" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">maps &amp; media · block storage</text>
  <rect x="180" y="140" width="200" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="280" y="158" font-size="12" fill="var(--text-2)" text-anchor="middle">EEPROM</text>
  <text x="280" y="174" font-size="12" fill="var(--text-2)" text-anchor="middle">calibration · critical small data</text>
  <line x1="128" y1="90" x2="180" y2="70" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <line x1="128" y1="111" x2="180" y2="111" stroke="var(--gray-4)"/>
  <line x1="128" y1="130" x2="180" y2="161" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="201.3" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">must survive power-off → warehouse; must run fast → workbench</text>
</svg>
```

### 一句话
Automotive memory is shelved by "does it survive power-off, how fast is it, how well does it wear": LPDDR is the workbench, while NOR, eMMC/UFS and EEPROM are the three kinds of warehouse.

### 使用场景
**什么时候用**
- Planning the storage architecture of domain controllers and cockpits — one shed per data type
- Assessing how much OTA and logging consume the write-endurance budget
- Deciding where program code and calibration parameters each live
- Estimating whether a logging application's write volume survives the whole vehicle life

**什么时候不用**
- Bulk NAND for a single parameter store — less reliable than one EEPROM
- Forcing runtime data into frequently rewritten Flash — losing on both lifetime and speed
- Consumer-grade storage in an automotive role — neither qualification nor temperature/lifetime makes it
- Sizing capacity to the last byte, leaving no room for OTA or bad-block spares

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: Memory is the counterweight of integration — how fast the chip runs depends on how fast data is fed

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **NOR vs NAND**：NOR reads bytes randomly and executes code in place; NAND reads and writes by block with large capacity and a mandatory controller — the boundary between the code shed and the data shed.
- vs **EEPROM vs Flash**：EEPROM rewrites byte by byte, while Flash can only erase a whole block before writing; frequent small updates go to EEPROM (see [[eeprom-nvram]]).
- vs **DDR vs LPDDR**：desktop/server DDR and mobile LPDDR are both volatile dynamic memory; LPDDR optimizes for low power with tighter pins and packaging, and vehicles mostly use LPDDR.

### 选择题
A data recorder writes the same Flash region year after year; two years later that region fails and the whole card becomes unusable. What is the root cause?
- A. The temperature grade of the memory is too low
- B. Writes are concentrated on a few cells with no wear leveling
- C. The LPDDR refresh period is set wrong
- D. The data-retention years are insufficient
答案: B
解析: "Years of writes to one region, then localized failure" is the classic signature of cells worn through without wear leveling; A would misbehave across the whole temperature range, C is a volatile-memory parameter irrelevant to Flash, and D shows up as data loss after standing, not write failure.

### 接下来学什么
- [[eeprom-nvram]] —— the dedicated little warehouse for calibration parameters
- [[ota-update]] —— how OTA relates to storage-partition management
- [[automotive-soc]] —— how LPDDR bandwidth constrains the SoC
- [[aec-q100]] —— how temperature grade and qualification decide where memory can be mounted

### 来源
- Semiconductor memory principles textbook (name reference)
- Automotive memory product white paper (as of 2026, name reference)
