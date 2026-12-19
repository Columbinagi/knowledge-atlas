## 414. Automotive Ethernet PHY

- id: `ethernet-phy`
- 主题: `t4`

### 你可能会说

> 100BASE-T1 looks nothing like a home network jack — what did the physical layer change?

### 是什么
The automotive Ethernet physical layer (PHY — the transceiver chip that encodes digital frames onto the wire; automotive specs are the single-pair 100BASE-T1/1000BASE-T1 schemes, IEEE 802.3 branch, name reference) is Ethernet's first automotive retrofit. It solves the problem that consumer Ethernet separates transmit and receive on two pairs — harness cost and weight unacceptable in a vehicle; single-pair (SPE) runs full-duplex bidirectionally on the same pair, separating the two directions with echo cancellation.

Structurally it splits into three stages: a MII-class interface on the MAC side (MII/RMII/RGMII, handing frames to the digital side and adapting rates), the PCS (encoding, scrambling) and PMA (ADC/DAC, equalizer, echo canceller) in the middle, and the PMD (line driver) with the MDI single-pair interface on the harness side. It decides how fast, how robustly and how cheaply a link runs; but EMC, wide temperature, wake-up and online diagnostics — the automotive finishing school (see "Automotive retrofits: EMC, temperature, wake and diagnostics" below) — are what really separates an automotive PHY from a consumer one.

### 别名
Single-pair Ethernet SPE、T1 PHY、Automotive Ethernet transceiver、single-pair transceiver、100/1000BASE-T1 (name reference)

### 正文分点
#### Principle
The single-pair core is echo cancellation: with transmit and receive happening simultaneously, the local transmit signal "leaks" into the receive path (like hearing your own echo while shouting down a pipe), so a digital echo canceller subtracts the known transmitted signal from the received signal — what remains is the counterpart's signal. The analog side first separates the transmit and receive branches with a hybrid; the digital side then uses an adaptive filter to estimate the shape of its own leakage: the transmit swing is often far larger than the far-end signal, so insufficient suppression lets your own echo bury the counterpart. Echo cancellation is therefore not a fixed subtraction — the filter coefficients are learned during link training (next section).

Full duplex also demands that both ends share a clock: in a 100BASE-T1 link one end acts as master and supplies the reference clock, while the other acts as slave and recovers the clock from the line signal. Misconfigured master/slave (both masters or both slaves) or a wrong reference clock source makes the link retry throughout training and never come up — the most common non-hardware reason a link stays down while the physical layer is intact.

The line signal is PAM3 (three-level pulse amplitude modulation, at −1/0/+1): the information ceiling per three-level symbol is about 1.585 bits (log2 3), so modulation alone cannot yield a tidy bit rate; block coding maps groups of binary bits onto ternary symbols. The automotive PHY also adds stricter EMC (emissions and immunity, see [[emi-emissions]]), wide temperature, and wake/sleep mechanisms (an in-vehicle necessity).

#### Encoding and rates
The 100BASE-T1 encoding chain is 4B/3B bit packing → 3B/2T ternary mapping → scrambling → PAM3: three binary bits become two ternary symbols, each symbol carrying 1.5 bits, at a symbol rate of 66.67 MBd, so 66.67 × 1.5 ≈ 100 Mbps. The scrambler randomizes the data and prevents long runs of 0s or 1s from forming narrowband spectral lines — EMC's first line of defence.

1000BASE-T1 moves to 80B/81B coding with RS-FEC forward error correction, pushing the symbol rate to 750 MBd for 1 Gbps; the tenfold rate costs harness bandwidth, an error target (BER on the order of 10⁻¹⁰, industry reference) and link margin all tightening together. 10BASE-T1S takes the other road: 10 Mbps shared, half-duplex, a 25 m bus, stubs of about 10 cm per node, at least 8 nodes on one bus, with PLCA (physical-layer collision avoidance) rotating transmit opportunities so nodes do not fight for the line.

Geometric ground rules (typical magnitude / spec reference, choose against the link spec and device datasheet): 100BASE-T1 runs up to 15 m per segment on one twisted pair with at most 4 in-line plus 2 mating connectors and a differential link impedance of 90–110 Ω (100 Ω nominal); 1000BASE-T1 automotive links are also around 15 m, extended links up to 40 m, with connector counts likewise capped. So "swap the PHY for more speed" is not a chip swap: Gigabit's insertion-loss and return-loss windows are narrower, and putting a 100M harness straight onto Gigabit commonly ends in failed training or excessive errors.

#### Link training and master/slave
100BASE-T1 does not carry data right after power-up; it first runs link startup: both ends transmit SEND_Z (zero codes), the master switches to SEND_I (PAM3 idle symbols) while the slave keeps sending SEND_Z — the master uses this window where only it is talking to train its echo canceller, while the slave locks onto the master clock, locks its scrambler and adjusts signal conditioning. The roles then swap: the slave switches to SEND_I to train its own echo canceller and the master locks its scrambler.

Both ends keep sending idle symbols to refine timing, equalizer and scrambler; finally they check three statuses — scr_status, loc_rcvr_status and rem_rcvr_status — and switch to SEND_N together only if all pass; any failure restarts the round. That handshake explains three field phenomena: link bring-up itself takes time (milliseconds, typical magnitude), wake-up only counts once training completes, and a wrong master/slave or reference-clock setting makes the link retry endlessly and never come up.

Beyond training there is adaption after bring-up: as temperature swings, the harness ages or a connector takes on water and the channel slowly degrades, the equalizer and echo canceller keep tracking; only when tracking can no longer keep up does it show as SQI (signal quality indicator) falling, CRC errors accumulating, retraining and downshifting. The first-hand evidence for an "intermittent link" is therefore link-quality metrics, not a new chip.

#### What it does
100BASE-T1 (100M — sensors and mid-size nodes), 1000BASE-T1 (1G — ADAS aggregation and cockpit), 10BASE-T1S (10M short-reach — edge scenes replacing CAN), a PHY family spanning edge to backbone (mainstream as of 2026).

Host-side interfaces follow the rate: MII/RMII are common at 100M, RGMII/SGMII at 1G, and management runs over MDIO or SPI (10BASE-T1S also comes in SPI MAC-PHY forms); at selection time "does the interface match the host" matters as much as the rate class. In a switched topology the PHY is the last analog stage of each switch port: domain controllers and zonal controllers integrate multiple PHYs into a switch chip or use discrete devices, with link budget and topology decided together (see [[automotive-ethernet]], [[zonal-controller]]).

#### Automotive retrofits: EMC, temperature, wake and diagnostics
EMC: the single pair carries a differential signal, but imbalance in the harness and connectors converts differential into common mode (mode conversion), and common-mode current flowing through the body is radiation. Automotive PHY EMC is thus not "the chip is clean on its own": scrambling flattens narrowband lines, PAM3's small swing cuts energy, board-level common-mode chokes suppress common mode, and connector shields are terminated per the grounding scheme (see [[common-differential-mode]], [[shielding-design]], [[grounding-design]]); on the immunity side, SQI and error rates under external interference are what count (see [[immunity-ems]]).

Temperature and reliability: automotive grades commonly come in −40 to +105 °C and −40 to +125 °C tiers (typical magnitude, per device datasheet); thermal cycling, vibration and damp heat tend to hit connectors and crimps first, then the PHY's clock and equalizer convergence. So in a "chip is fine but the link drops intermittently" case, connectors and harness usually deserve suspicion before the chip.

Wake and sleep: the OPEN Alliance sleep/wake specification puts wake-up on the data line as a pulse (WUP); a wake request over an established link lands within milliseconds, while a sleeping link needs the wake pulse plus link training and takes longer (typical magnitude). The PHY also has a local wake pin (a microsecond-scale pulse is enough) and enable outputs (EN/INH), coordinated with vehicle network management (see [[network-management]], [[low-power-design]]); sleep current goes into the dark-current budget, or the parked vehicle drains its battery.

Diagnostics: on-chip PHY diagnostics are the observability source — SQI (falling monotonically with noise), MSE (post-equalizer error), open/short detection, TDR (fault distance from reflection echoes), link failure counters. With these, "comes and goes" turns from folklore into a measurable path: check SQI/MSE first, then measure the harness, and only then consider the chip.

#### Key metrics or failure modes
Four anchors: echo-cancellation quality (signal-to-noise and link margin), EMC behavior (radiated emissions and immunity — single-pair wiring is a potential antenna, see [[vehicle-antenna]]), link margin (actual attenuation versus spec — harness quality writes directly in), wake latency (sleep-wake response).

The selection and acceptance checklist: link margin (insertion loss, return loss and mode conversion measured to the link spec), SQI/MSE thresholds, wake latency and wake method, sleep current, temperature grade, master/slave and clock scheme, host interface type, diagnostic capability.

Typical failure chain: poor crimp, water ingress or an unterminated shield → worse return loss and mode conversion → SQI falls and CRC errors accumulate → the link retrains or downshifts → camera stream drops, OTA aborts. Wrong master/slave or reference clock → training retries forever (never link up); wrong wake configuration → fails to wake or exceeds dark current; wrong supply and reset sequencing → training never converges.

Typical failure scene: substandard harness (non-compliant twisting, over-length) causing downshifted negotiation or link loss — "the port comes and goes"; check harness and connectors before suspecting the PHY chip. Work order: read the metrics first, then inspect harness and connectors, and only then swap the chip; substituting a known-good harness before swapping chips saves a lot of rework.

#### When not to use it
Fixed point-to-point (one camera to one controller) may use SerDes lines more cheaply (see [[lvds-serdes]]); ultra-short low-speed edges may take 10BASE-T1S — PHY choice follows topology. Low-speed control messages (windows, lighting, small sensors) are cheaper and more deterministic on CAN/LIN (see [[can-bus]], [[lin-bus]]); the last wireless stretch (keys, tire pressure) need not drag a wire in the name of one Ethernet (see [[bt-wifi]], [[uwb]]).

Boundary: this card covers only the physical layer — coding and modulation on the MDI, echo cancellation and link training, the automotive retrofits of EMC, temperature and wake, diagnostics and troubleshooting; switching and TSN scheduling belong to [[automotive-ethernet]] and [[tsn]], point-to-point high-speed links to [[lvds-serdes]], the harness and connector bodies to [[wiring-harness]] and [[connector-technology]], vehicle antennas and EMC layout to [[vehicle-antenna]], and network management to [[network-management]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Single-pair echo cancellation: transmit and receive signals coexist on one pair, the canceller subtracts the known transmit leakage from the received signal leaving the counterpart's; EMC, wide temperature and wake mechanisms annotated as the automotive retrofits">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Single pair: one wire, both directions</text>
  <rect x="40" y="80" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="80" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">PHY A</text>
  <text x="80" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">echo cancel</text>
  <line x1="120" y1="108" x2="280" y2="108" stroke="var(--orange)" stroke-width="3"/>
  <text x="200" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">single twisted pair</text>
  <rect x="280" y="80" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="320" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">PHY B</text>
  <text x="320" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">echo cancel</text>
  <path d="M 150 96 q 25 -14 50 0" fill="none" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="4 2"/>
  <path d="M 200 116 q 25 14 50 0" fill="none" stroke="var(--gray-4)" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="175" y="84" font-size="12" fill="var(--text-2)">TX leakage → subtract</text>
  <text x="215" y="136" font-size="12" fill="var(--text-2)">counterpart signal → keep</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="164" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="181" text-anchor="middle">retrofits: EMC · wide temp · wake</text>
    <rect x="204" y="164" width="156" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="271.3" y="167" text-anchor="middle">harness quality writes into link margin</text>
  </g>
</svg>
```

### 一句话
Single-pair PHYs run both directions on one wire via echo cancellation — halving harness cost to get Ethernet into the car, at the price of retrofitting EMC, temperature and wake into automotive grade.

### 使用场景
**什么时候用**
- Node access at 100BASE-T1/1000BASE-T1
- Physical-layer design of Ethernet segments (rate class, harness length, connector count)
- Link planning in EMC-sensitive placements (common-mode chokes, shielding and grounding)
- Troubleshooting an "intermittent / downshifting" link (SQI, MSE, TDR)
- Evaluating sleep/wake schemes (data-line wake versus a dedicated wake wire)

**什么时候不用**
- Fixed point-to-point — SerDes
- Ultra-low-speed edge nodes — evaluate 10BASE-T1S
- Low-speed control messages — CAN/LIN cheaper and more deterministic
- Isolated small nodes without a switch — not worth a PHY

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: The PHY is bus transport's physical-layer foundation

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **MAC versus PHY**：the MAC frames and addresses (digital side); the PHY encodes and drives the line (analog side) — a "NIC" is both combined.
- vs **T1 versus TX families**：T1 is the automotive single-pair branch (name reference); consumer TX is the two-pair RJ45 world — one Ethernet, two physical-layer universes.
- vs **Echo cancellation versus noise suppression**：cancellation removes "your own known signal"; suppression fights "unknown interference" — entirely different mechanisms.
- vs **100BASE-T1 versus 1000BASE-T1**：same pair, different encoding and bandwidth demands — 100M is 3B/2T at 66.67 MBd, 1G is 80B/81B with forward error correction at 750 MBd; changing rate means re-evaluating harness and connectors together, not just the PHY.

### 选择题
An Ethernet link "comes and goes, occasionally negotiating down"; the PHY chip is healthy. What to check first?
- A. Replace the PHY chip
- B. Harness quality and connectors — non-compliant twisting or over-length eroding link margin
- C. Upgrade switch firmware
- D. Raise the PHY supply voltage
答案: B
解析: "Intermittent link + downshifted negotiation" is the margin-starvation signature — PHYs downshift to keep stable when attenuation exceeds spec; harness and connectors are the first suspects, chips (A) usually innocent.

### 接下来学什么
- [[automotive-ethernet]] —— the network panorama the PHY serves
- [[vehicle-antenna]] —— wiring as an "antenna" in the EMC view
- [[lvds-serdes]] —— the point-to-point contrast
- [[connector-technology]] —— connectors and link margin
- [[common-differential-mode]] —— how differential turns common-mode

### 来源
- IEEE 802.3 T1 branch (name reference)
- Automotive Ethernet PHY application notes (name reference)
- OPEN Alliance automotive Ethernet communication channel and sleep/wake specifications (name reference)
