## 120. EEPROM & NVRAM

- id: `eeprom-nvram`
- 主题: `t1`

### 你可能会说

> After the car fully powers down, why are the seat position and the fault codes still there?

### 是什么
EEPROM (electrically erasable programmable read-only memory — non-volatile storage rewritable byte by byte) is the dedicated warehouse for critical small data in the car: calibration parameters, configuration, fault codes, learned values. It exists because bulk Flash erases whole blocks — changing one byte means moving a whole block, which does not suit frequent small updates. It is the most common member of the NVRAM (non-volatile random-access memory) family: tiny in capacity, yet it holds the few hundred bytes the whole vehicle can least afford to lose — lose them and the calibration, configuration and fault history are gone.

### 别名
Electrically erasable memory、EEPROM storage、Ferroelectric memory (FRAM class)、Parameter storage

### 正文分点
#### Principle
An EEPROM cell can be rewritten in-circuit byte by byte without erasing neighbors — the essential difference from bulk Flash. The price is small capacity (KB to MB) and higher unit cost. The newer branch is FRAM (ferroelectric memory, storing data as polarization states of ferroelectric material): write speeds and endurance orders of magnitude higher, capacity smaller.

The price of byte rewriting sits in the cell structure: an EEPROM bit is usually built from two transistors — a floating-gate transistor (a conductive layer sealed in oxide that traps charge) plus a select transistor that isolates this bit. That is what makes byte-granular rewriting possible; the price is a larger cell, so the same capacity needs more silicon.

Slowness and short life come from the same action: tunneling electrons into or out of the floating gate. On-chip charge pumps first raise a voltage to the ten-volt order (typical magnitude, process-dependent), so a single-byte write takes milliseconds; every erase/program cycle drives charge through the oxide once and leaves traps, narrowing the threshold window until 0 and 1 can no longer be told apart — that is how write endurance is spent. Retention is the other end: even without writing, charge leaks with temperature and time, so "written often" and "stored long" consume the same margin, and heat accelerates both.

#### Family tree: the routes inside NVRAM
NVRAM (non-volatile random-access memory) names a capability: data survives power loss yet can be read and written randomly like memory. The family commonly has four routes:
- EEPROM: byte-level rewrite, KB-class capacity, endurance in the ten-thousand to million-cycle range (typical magnitude) — the baseline for parameter storage.
- FRAM: stores 0/1 as polarization of ferroelectric material; no high-voltage pump is needed, so writes complete at bus speed (within microseconds, illustrative), and endurance reaches the hundred-million-cycle order and beyond (typical magnitude); the price is small capacity, high unit cost and a narrow temperature/supply window — its home ground is high-frequency counters and "must finish before power dies".
- nvSRAM (SRAM with battery or capacitor backup): everyday read/write at SRAM speed with no cycle limit; on power loss the contents are copied wholesale into the backup store — but the backup itself has a life and fears heat, so it is rare in modern automotive designs.
- EEPROM emulation: a software layer over the MCU's on-chip Flash (page rotation, log-style writes) exposes a byte-rewrite interface — saving cost and board area; the price is page-level granularity, power-fail consistency resting entirely on software, and RAM cache consumption.
There is also MRAM (magnetoresistive memory): fast read/write and near-unlimited endurance, now appearing as embedded MRAM in automotive MCUs, with capacity still ramping (production figures undisclosed).

#### What it does
Typical cargo: seat and mirror learned positions, anti-pinch calibration, tire-pressure thresholds, end-of-line configuration bytes, DTC (diagnostic trouble code — an encoded record of a fault event) snapshots, odometer accumulation. The write pattern is "write on critical event plus periodic snapshot" — byte-granularity rewriting guarantees consistency for data that must be on disk before power dies.

The three data classes are written differently: critical events (setting a fault code, finishing calibration, key matching) must land before power-off; periodic snapshots (odometer, operating hours) accumulate in RAM and are merged into one write by distance or time, so "write every metre" does not burn endurance; learned values (seat, mirror, throttle zero) are written only when the change exceeds a threshold, with hysteresis filtering jitter. All three are small, individually valuable and must be detectable when lost — which is why parameter blocks normally carry CRC checks and version numbers.

#### Key metrics or failure modes
Four anchors: write endurance (ten-thousand to ten-million cycles by technology), write time (EEPROM milliseconds per byte, FRAM microseconds), retention years (decade-class, heat-accelerated decay), and write-interrupt tolerance (does a mid-write power cut leave dirty half-new data). Typical failure scene: hammering one address exhausts its local endurance — that parameter "always resets to default"; the countermeasure is wear leveling by rotating write addresses.

These figures need conditions attached: endurance is counted per byte or per page and assumes a specified temperature and write pattern — hotter and more frequent writes eat the margin; retention also assumes a temperature, with data sheets often giving room-temperature and high-temperature figures, scaled by the OEM to the mounting location; write time must distinguish byte writes from page writes, where a page write amortizes better per byte; and write-interrupt tolerance is not a device parameter but a system design — what a mid-write power cut leaves behind depends on whether a transactional mechanism exists.

#### Write flow and interface: page writes, write protection, read-back
External EEPROMs mostly use I2C (a two-wire serial bus) or SPI (a four-wire serial peripheral interface): I2C saves pins, with rates in the hundreds of kbit/s to 1 Mbit/s range (typical magnitude), enough for small parameter traffic; SPI has higher throughput for moving a parameter batch at power-up. Writing does not end when the command is sent: the device has an internal write cycle, so the host must wait — commonly by acknowledge polling, where the device does not acknowledge while busy and acknowledges when done; skip this and the next read returns the old value. Write protection has two layers: the WP pin makes the whole device read-only, and block-protect registers can lock segments. Page writes must also watch page boundaries: a page is typically 16/32/64 bytes (typical magnitude), and a crossing write on a device without auto-increment wraps to the page start — so parameter blocks are page-aligned and written whole-page.

#### Power-fail consistency: why parameter blocks need transactional writes
A parameter set often spans several bytes and pages, and vehicle power-down, voltage droop or a watchdog reset can land in the middle, leaving a "half-new" torn write — it fails the checksum most of the time, but engineering will not bet consistency on probability. Parameter blocks therefore use transactional writes: write a shadow copy, verify it by read-back, then update the valid flag/version number; on power-up the flag decides whether the main or the shadow area is read. Brown-out detection must block writes before the supply leaves the chip's operating range, and the power-down window must leave enough time for the last write plus verification — that belongs to system design, not to the memory device.

#### Endurance budget and wear leveling
Endurance is calculated, not guessed: list each parameter block's write frequency and multiply by vehicle life — a counter written every 100 metres over 200,000 km is a 2-million-write order (illustrative), already near the endurance limit of an ordinary EEPROM; then either cut the write frequency (batching, time-based snapshots), move to a higher-endurance device (FRAM), or spread writes by leveling. Wear leveling is "never pin writes to the same cell": one parameter block rotates across physical addresses, each write goes to a new address and retires the old, and power-up scans valid flags for the newest copy. Leveling only flattens the wear of a single block; it cannot rescue total writes exceeding total endurance — past that point any algorithm only delays the end.

#### Failure criteria and troubleshooting order
The field symptom "parameter resets to default" should not start with a part swap; layer the evidence: checksum class (CRC failure, version rollback, invalid flag) points to incomplete writes or retention decay; frequency class (one parameter always resets, the rest fine) points to local wear at that address; access class (reads return all FF or all 00, no acknowledge after write) points to the bus, write protection or device failure; temperature class (lost after hot soak, fine when cold) points to insufficient retention. Order of work: read the block's checksum results and write counters, check power-down timing and supply waveforms, inspect WP and bus waveforms, and only then suspect the device itself and swap for verification. Criteria (qualitative; specific thresholds follow the OEM failure-judgment documents and technical agreements): an occasional checksum failure can be attributed to disturbance, a rising trend must be root-caused; repeated failure at one address is wear; a whole device unreadable is the device or the bus.

#### When not to use it
Bulk data (maps, log streams) does not belong here — capacity and cost forbid it. Data that can be re-learned after power loss (like climate temperature memory) can live in RAM kept alive by constant power, saving EEPROM endurance. The test is simply: does this data need to survive power loss?

Finer still: program code and graphic assets belong to Flash and bulk block storage; high-rate log streams buffer in RAM and are transferred in batches; one-time configuration written a few times per vehicle life joins the end-of-line programming flow instead of occupying parameter endurance. The test is three questions — must it survive power loss, how small is each rewrite, how many writes over the life — only "small, often changed, must survive" points to EEPROM.

#### Boundary
This card covers only non-volatile small storage represented by EEPROM: cell principle, family split, parameter-block organization, power-fail consistency and failure criteria. The full storage family's division of labor belongs to [[automotive-memory]], program partitioning and reprogramming rollback to [[bootloader]], OTA effects on the parameter area to [[ota-update]], retention supply strategy during sleep to [[low-power-design]], chip-level failure physics to [[chip-failure-mechanisms]], automotive qualification to [[aec-q100]], and functional-safety storage-integrity requirements to [[chip-level-safety]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Write granularity comparison: EEPROM rewrites individual bytes independently, Flash must erase and rewrite a whole block, with wear-leveling address rotation annotated below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Write granularity: by byte vs by block</text>
  <text x="106" y="44" font-size="12" fill="var(--text-2)" text-anchor="middle">EEPROM: byte by byte</text>
  <g>
    <rect x="66" y="56" width="16" height="16" rx="2" fill="var(--brand)" opacity="0.6"/>
    <rect x="86" y="56" width="16" height="16" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/>
    <rect x="106" y="56" width="16" height="16" rx="2" fill="var(--brand)" opacity="0.35"/>
    <rect x="126" y="56" width="16" height="16" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/>
    <rect x="146" y="56" width="16" height="16" rx="2" fill="var(--brand)" opacity="0.6"/>
    <rect x="66" y="76" width="16" height="16" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/>
    <rect x="86" y="76" width="16" height="16" rx="2" fill="var(--brand)" opacity="0.35"/>
    <rect x="106" y="76" width="16" height="16" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/>
    <rect x="126" y="76" width="16" height="16" rx="2" fill="var(--brand)" opacity="0.6"/>
    <rect x="146" y="76" width="16" height="16" rx="2" fill="var(--bg-soft)" stroke="var(--border)"/>
  </g>
  <text x="294.4" y="44" font-size="12" fill="var(--text-2)" text-anchor="middle">Flash: erase block, then rewrite</text>
  <g>
    <rect x="258" y="56" width="80" height="36" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="298" y="78" font-size="12" fill="var(--text-2)" text-anchor="middle">erase whole block →</text>
    <rect x="258" y="96" width="80" height="36" rx="3" fill="var(--brand)" opacity="0.35"/>
    <text x="298" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">rewrite whole block</text>
  </g>
  <line x1="46" y1="150" x2="354" y2="150" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="170" font-size="12" fill="var(--text-2)" text-anchor="middle">wear leveling: rotate write addresses to spread endurance</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="90" y="182" width="30" height="16" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="105" y="194" text-anchor="middle">A</text>
    <rect x="130" y="182" width="30" height="16" rx="3" fill="var(--brand)" opacity="0.5"/>
    <text font-size="12" x="145" y="194" text-anchor="middle">B</text>
    <rect x="170" y="182" width="30" height="16" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="185" y="194" text-anchor="middle">C</text>
  </g>
  <path d="M 90 190 q -24 0 -20 -8" fill="none" stroke="var(--gray-4)" stroke-dasharray="3 3"/>
  <text x="290" y="194" font-size="12" fill="var(--text-2)" text-anchor="middle">rotation → longer life</text>
</svg>
```

### 一句话
EEPROM guards the small must-survive data with byte-granularity rewriting, and guards its own finite endurance with wear leveling.

### 使用场景
**什么时候用**
- Calibration parameters, configuration bytes, fault codes — small data that must survive power loss
- Learned values and odometer data with frequent small updates
- High-frequency write scenarios considering FRAM instead
- Designing the parameter area and DTC snapshot storage
- Critical state that must land before power-off

**什么时候不用**
- Bulk data like maps and log streams — route to eMMC/UFS
- Re-learnable memory data — constant-power RAM is cheaper on endurance
- Program code and graphic assets — to Flash and bulk block storage
- One-time configuration written a few times — join the EOL programming flow

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: The parameter warehouse binds to data-flow design at integration — what to write, how often, and power-fail consistency

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Bulk Flash**：Flash erases by block with large cheap capacity; EEPROM rewrites by byte with small costly capacity — granularity draws the line.
- vs **FRAM**：FRAM stores ferroelectric polarization, writing orders faster and lasting far longer than EEPROM, with smaller capacity and higher price — its home ground is frequent writes.
- vs **RAM with constant power**：RAM "memory" kept alive by constant power is not true non-volatile — cut the constant power and it is gone; EEPROM holds data in physical states without any power.
- vs **nvSRAM**：nvSRAM reads and writes at SRAM speed with no cycle limit, but relies on battery or capacitor backup after power loss, and the backup part has its own life; EEPROM needs no external energy and holds data by floating-gate charge.

### 选择题
After three years, one model's seat memory "always resets to default" while other parameters stay fine. The most likely root cause?
- A. The whole EEPROM failed
- B. That parameter was always written to one address, exhausting its local endurance
- C. The 12V battery is aging
- D. The seat motor is faulty
答案: B
解析: "One parameter failed, the rest fine" points to local address wear — without wear leveling, the most-written address dies first. A whole-device failure would take every parameter down; C and D are unrelated to parameter storage.

### 接下来学什么
- [[automotive-memory]] —— look up the whole storage family's division of labor
- [[bootloader]] —— how programming isolates the parameter area from the code area
- [[low-power-design]] —— power strategy for data retention during sleep
- [[chip-failure-mechanisms]] —— how floating-gate charge leakage and oxide degradation become failures

### 来源
- Non-volatile memory technology handbook (name reference)
- Automotive EEPROM application notes (name reference)
