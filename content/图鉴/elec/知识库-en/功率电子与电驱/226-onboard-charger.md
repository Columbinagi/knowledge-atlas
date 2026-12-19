## 226. On-Board Charger (OBC)

- id: `onboard-charger`
- 主题: `t2`

### 你可能会说

> Plug into a home socket and it charges — is the car's "charger" the same thing as a phone charger?

### 是什么
The on-board charger (OBC — the on-vehicle power device that rectifies, corrects the power factor, isolates and converts grid AC into DC charging power the battery can accept) is the executor of AC charging. It exists because the grid supplies AC while the battery wants controlled DC of hundreds of volts: rectification, power-factor correction, isolation and constant-current/constant-voltage control must all happen on the car, satisfying both grid-side and battery-side electrical requirements. The key is to separate "post" from "car": an AC post does no high-power conversion — it is only a smart switch with metering, protection and signal handshake; the real AC-DC happens in this box on the car.

### 别名
OBC, on-board AC-DC, slow charger, vehicle charger, AC charging module

### 正文分点
#### Principle
The classic two-stage structure: a front PFC stage (rectifying and shaping AC into a stable DC bus, see [[pfc-circuit]]) plus a rear LLC resonant converter (isolating and regulating the bus into battery charging voltage, see [[llc-resonant-converter]]). Control follows the battery's charging curve: a constant-current phase at the maximum controlled current, then constant voltage as the upper limit approaches, with the current tapering off. Power spans a few kW to the low tens of kW (mainstream as of 2026); multi-phase (three-phase AC) input raises the power ceiling.

The front stage shapes before it boosts, and the reason sits on the grid side: a capacitor-input rectifier draws current only near the voltage peaks, with large harmonics and a low power factor; the PFC (power-factor correction, the input stage that uses inductor energy storage to make the input current track the sinusoidal voltage) turns the current into a sinusoid and builds the bus above the input peak — a single-phase 265 V peak is about 375 V, so the bus sits in the 400 V class; a three-phase 400 V line-to-line peak is about 565 V, so the bus sits in the 700–800 V class (calculated values).

The rear stage isolates, and the reason sits on the safety side: the AC neutral is tied to protective earth and carries a potential to ground, while the HV battery is a floating system; an electrical isolation barrier between them is what preserves both personal safety and insulation monitoring. The high-frequency transformer of the LLC (two inductors and one capacitor forming a resonant tank, with the switches commutating near voltage zero crossings, see [[llc-resonant-converter]]) is that barrier, and the higher the frequency the smaller the transformer. Battery voltage moves with SOC, so the rear stage must deliver across the whole range — wide gain becomes the core constraint.

Constant current then constant voltage is not "filling it in one go": at high current the risk of polarization and lithium plating rises with current, so the charger holds constant current first, switches to constant voltage at the upper limit and lets the current decay; near low temperature or full charge the battery's acceptance is small and power falls naturally — that is the battery's acceptance, not an OBC fault (electrochemistry belongs to the nev atlas).

#### Why it must be two stages
Two stages are not a convention but a consequence of constraints at both ends: the input side must meet the grid's requirements on current waveform and power factor, the output side must meet the battery's wide voltage range and isolation, and a single stage can hardly do both; a single stage saves devices but the bus has no buffer, so device stress and capacitor volume both suffer (see [[pfc-circuit]], [[llc-resonant-converter]]).

Single-phase input also cannot dodge power pulsation: instantaneous power ripples at twice the line frequency (100 Hz for 50 Hz), the battery wants steady DC, and that 100 Hz difference can only be absorbed by the bus capacitor — hence a single-phase OBC's capacitor is far larger than a three-phase design's, and volume and life become the top constraints; with three-phase input the instantaneous power is constant and the capacitor can be one step smaller, the hidden reason large OBCs favor three-phase input (mechanism shown schematically).

Why isolation sits on the car while DC fast charging can do without: a fast charger's isolation transformer lives in the post, which delivers isolated DC to the car, so the car needs only contactors and precharge (see [[precharge-circuit]]); AC charging brings grid power straight into the car, so isolation can only be the OBC's job.

#### What it does
AC slow charging (home sockets and AC posts); bidirectional versions also feed power back out (vehicle-to-vehicle, vehicle-to-load — the on-vehicle executor for V2L/V2G). Integration is the trend: OBC and DC-DC share magnetics and housing as a "two-in-one", further merging with the distribution unit into "multi-in-one" (see the integration view in [[edrive-integration]]).

Bidirectional is not "wiring it backwards": V2L (vehicle-to-load) must invert battery DC into 220 V/50 Hz AC and run islanded; V2G (vehicle-to-grid) must additionally synchronize with the grid and provide anti-islanding, and the hardware swaps the PFC for a bidirectional bridge and the rear stage for a bidirectional topology such as CLLC or a dual active bridge (DAB) — the cost steps up.

Integration (shared housing, cooling and control board) saves volume, weight and harness; the price is thermal coupling, serviceability and platform commonality — whether to integrate depends on platform and volume.

#### Key parameters and typical magnitudes
Power classes: single-phase home charging and AC posts commonly sit at 3.3 kW, 6.6 kW and 7 kW, three-phase AC posts at 11 kW and 22 kW (common industry configurations as of 2026, indicative). The ceiling is first set by input current: 220 V at 32 A is about 7 kW, a 10 A socket about 2.2 kW (calculated values) — socket and cable ratings are hard limits, which is why portable chargers are modest.

Input and output ranges: single-phase wide input commonly 85–265 V, 45–65 Hz (typical magnitude), three-phase 380/400 V class; the battery side must cover the platform window — roughly 250–450 V for a 400 V platform and 550–850 V for an 800 V platform (typical magnitude). An 800 V platform fed from 220 V single phase must boost the bus to 700–800 V, a large step-up with high device and magnetics stress, so three-phase input is the more natural fit (indicative).

Efficiency, frequency and the rest: production OBCs peak at 94%–96% (2026 industry figures), falling at light load and extreme input; at 11 kW and 95% efficiency the full-load loss is about 550 W (calculated value), all of it heat, which sizes the cooling design (see [[power-thermal-design]]). PFC switching sits in the tens of kHz and the LLC stage in the hundreds of kHz (typical magnitude); standby consumption, power density, dielectric withstand and leakage-current limits vary with product and certification and are not public here (see [[power-fault-protection]]).

#### Key metrics or failure modes
Four anchors: power rating (charging duration), wide voltage gain (platform adaptability), bidirectional capability (the V2L-era bonus), and efficiency with thermal rise (thermal design for long full-power operation). Typical failure scene: grid voltage excursions beyond the design range trip PFC protection — "charging interrupts frequently in some neighborhoods only"; check whether the local grid voltage range matches the device's design input range.

Sorting field criteria into three branches locates the problem faster: if it will not charge at all, check the admission chain first (CP signal, gun fully seated, insulation check, BMS communication), not the OBC; if it charges but slowly, walk the bucket item by item — post current limit, cable and socket rating, low grid voltage, temperature derating, the battery's acceptance at low temperature or high SOC; if it trips the breaker as soon as the gun is plugged in, suspect AC-side earth leakage current above the limit or an insulation problem, and that safety chain must be cleared before charging again.

Device-level failures follow the energy path: a front-stage switch failure collapses the bus and interrupts charging (see [[pfc-circuit]]); a rear-stage switch or rectifier failure shows as insufficient output or over-voltage protection; bus-capacitor ageing is a gradual power decline; relay contact erosion usually ties to breaking under load. The handling boundary is to locate the stage first and only then touch parts — before replacing the assembly, confirm whether the fault is in input, conversion, output or communication (see [[power-fault-protection]]).

#### When not to use it
DC fast charging does not need the OBC — the post does the AC-DC itself and the car only needs a controlled charging interface; "the OBC handles AC only" is the boundary, and DC fast charging rides another path.

Nor should OBC power rating be used to infer the whole charging experience: the experience is set by post, cable, battery and thermal management together; charging networks and fast-charger siting belong to the nev atlas's energy topic.

#### How to use: from needs to selection
Fix the selection order: grid conditions first (single- or three-phase, available current), then power class and battery voltage range (which sets the rear-stage gain), then bidirectional capability, cooling and integration form, and only then the specific topology and devices. Reverse the order and you get a design that is "powerful enough but slow to charge", or one whose gain runs out in the high-SOC range.

Matching is a bucket problem: actual power is set by the post's supply capability, cable rating, the CP (control pilot, the level and PWM duty cycle on a signal line that tells the car the maximum current it may draw) allowance, OBC capability, battery acceptance and temperature — the shortest plank decides the result, so "why only 3 kW" is usually not one OBC component's fault.

Handshake and start/stop deserve a note too: the post uses PP (proximity pilot) to tell the car the cable rating, the car limits current accordingly, and closes the contactors only after plug-in, handshake and self-check pass; inside the OBC the bus capacitors are precharged and the converter soft-starts before full power, and at shutdown power is brought to zero before the relays open, avoiding an arc under load (see [[precharge-circuit]]).

#### Heat, life and derating
Hundreds of watts of full-load loss must go somewhere: standalone OBCs use air or liquid cooling; an integrated multi-in-one shares the drive's coolant loop, saving a circuit, but coolant temperature is dragged by drive operating conditions and OBC power moves with it; continuous power must be rated for the worst cooling condition, not the lab bench.

Thermal protection is derating, not shutdown: when coolant or ambient temperature is high the controller limits current in steps, seen as "slow charging at noon in summer"; recovery once temperature falls proves the protection is working rather than the hardware failing. Life's weak point is often the bus electrolytic capacitor — every 10 °C rise roughly halves its life (industry experience); as it ages, capacitance drops and ripple grows, giving a mild power decline or, worse, a protection trip.

#### Boundary
This card covers the OBC as a unit only: why it exists, the causality of the two-stage structure, key parameters and magnitudes, selection, heat and life, and field criteria.

The PFC front stage belongs to [[pfc-circuit]], the LLC rear stage to [[llc-resonant-converter]], low-voltage conversion to [[dc-dc-converter]], precharge and contactors to [[precharge-circuit]], generic thermal design to [[power-thermal-design]], isolated supply and communication to [[isolated-supply]], power protection to [[power-fault-protection]], unit integration to [[edrive-integration]]; charging networks to the nev atlas, and battery acceptance and electrochemistry to the nev battery topic. Protocol messages and safety limits follow the standard documents.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="OBC two-stage structure: grid AC through the PFC stage into a stable bus, the LLC stage isolating and regulating into controlled DC for the battery, the control loop following constant-current to constant-voltage, with bidirectional V2L capability annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">OBC: AC in, DC out</text>
  <rect x="18" y="60" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="49" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">AC grid</text>
  <text x="49.5" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">1-phase/3-phase</text>
  <rect x="96" y="60" width="66" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="129" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">PFC stage</text>
  <text x="141" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">shape + boost</text>
  <rect x="178" y="60" width="66" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="211" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">LLC stage</text>
  <text x="211" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">isolate + regulate</text>
  <rect x="260" y="60" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="291" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">Battery</text>
  <text x="291" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">controlled DC</text>
  <line x1="80" y1="82" x2="96" y2="82" stroke="var(--gray-4)"/>
  <line x1="162" y1="82" x2="178" y2="82" stroke="var(--gray-4)"/>
  <line x1="244" y1="82" x2="260" y2="82" stroke="var(--gray-4)"/>
  <path d="M 291 104 q 0 30 -122 30 q -80 0 -100 -24" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="90" y="150" font-size="12" fill="var(--text-2)">CC → CV → taper</text>
  <rect x="220" y="140" width="130" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
  <text x="285" y="160" font-size="12" fill="var(--text-2)" text-anchor="middle">bidirectional</text>
  <text x="285" y="174" font-size="12" fill="var(--text-2)" text-anchor="middle">V2L · V2V · V2G</text>
  <text x="200" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">DC fast charge skips the OBC — the post does AC-DC</text>
</svg>
```

### 一句话
The OBC is the vehicle's AC-charging executor — PFC shaping, LLC isolation and regulation, CC-CV finish; the bidirectional version even sends power back out.

### 使用场景
**什么时候用**
- AC slow charging (home sockets, portable chargers and AC posts)
- Bidirectional supply (V2L, vehicle-to-vehicle, and V2G's on-vehicle executor)
- As a unit inside an integrated multi-in-one drivetrain
- Locating "slow charging" as a bucket problem (post, cable, car, battery)

**什么时候不用**
- DC fast charging — the post completes the AC-DC, the car bypasses the OBC
- Discussing charging networks and business models — that belongs to the nev atlas's energy topic
- Battery charge acceptance and electrochemistry — the nev battery topic
- PFC or LLC topology details — see their own cards; this card covers the unit

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: The OBC is the charging path's carrier in the conversion link

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **DC fast-charging post**：fast charging's AC-DC lives at the post; the car provides interface and communication only (charging ecosystem in nev); the OBC is the "on-board" AC executor — position defines the split.
- vs **DC-DC converter**：the OBC faces the grid (AC in) and works intermittently; the DC-DC faces battery and LV network and runs throughout (see [[dc-dc-converter]]) — integration often shares the housing while the roles stay distinct.
- vs **Phone charger**：both AC-DC, but the OBC is kilowatt-class, isolated, automotive-qualified and talks to the battery management system — not the same order of thing.
- vs **AC charging post**：an AC post has no high-power converter; it offers metering, protection and CP/PP signals only, and the real AC-DC is in the OBC — the post's "power" is really a current ceiling.

### 选择题
A car's AC charging interrupts frequently in some neighborhoods but works elsewhere. The soundest check?
- A. Replace the OBC immediately
- B. Verify whether the local grid voltage range exceeds the OBC's design input range, tripping input protection
- C. Update the infotainment software
- D. Replace the charge-port harness
答案: B
解析: "Location-dependent behavior" points at input-side conditions — grid voltage excursions beyond design trip PFC protection; parts swaps and software cannot explain geographic correlation.

### 接下来学什么
- [[pfc-circuit]] —— the front input stage in detail
- [[llc-resonant-converter]] —— the rear isolation stage in detail
- [[edrive-integration]] —— where OBC integration ends up
- [[dc-dc-converter]] —— the most common "two-in-one" partner

### 来源
- On-board charger technical white paper (as of 2026, name reference)
- Bidirectional OBC and V2L application report (name reference)
