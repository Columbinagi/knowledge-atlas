## 428. Vehicle Antenna System

- id: `vehicle-antenna`
- 主题: `t4`

### 你可能会说

> 5G, GPS, Bluetooth, keys… so many radios need antennas — is one enough?

### 是什么
The vehicle antenna system (the placement, feedline and integration design of multi-band antennas for cellular, GNSS, Bluetooth, UWB and digital broadcasting) is the physical entrance of every wireless function. Antenna performance directly sets connection quality, while roof styling, glass coatings and the metal body all work against the antenna; it is a dual-constraint design of "RF performance × placement constraints". Radiators, feedlines, active modules and body integration together make it up; modulation and demodulation belong to the communication module.

### 别名
Shark-fin antenna、Printed-on-glass antennas、Antenna integration、Multi-band antennas

### 正文分点
#### Principle

An antenna is a transducer: it turns high-frequency current into a space electromagnetic wave, or the reverse. Electrical length is the key variable — when the structure's electrical length approaches a quarter or half wavelength, radiation efficiency is highest and input impedance is closest to a pure resistance; away from resonance the reactance grows and matching worsens. Miniaturisation is a trade-off among efficiency, bandwidth and size.

Wavelength makes the arithmetic blunt: λ = c / f. FM broadcast sits around 100 MHz, λ ≈ 3 m, a quarter wavelength ≈ 0.75 m (calculated, indicative); cellular spans 0.7–3.5 GHz, λ ≈ 0.43–0.086 m; GNSS L1 sits around 1.5 GHz, a quarter wavelength ≈ 5 cm.

Three placement realities: (1) the metal roof is both reflector and the antenna's ground — when the antenna is mounted on a metal surface the body takes part in radiation, and moving it shifts resonance and pattern; (2) one shark fin packs cellular, GNSS and broadcast radiators, so isolation is critical — cellular transmission can "drown" the faint GNSS reception.

#### Bands and wavelengths: why one antenna cannot cover every radio

Vehicle radios cluster by use: broadcast (AM/FM) in the hundreds of MHz, cellular 0.7–3.5 GHz, GNSS 1.1–1.6 GHz, Bluetooth/Wi-Fi near 2.4, 5 and 6 GHz, UWB 6–8 GHz, V2X 5.9 GHz (industry band magnitudes, subject to regional regulations and vehicle configuration). Lower frequencies cover better but need larger antennas; higher frequencies offer more bandwidth and smaller antennas but are more sensitive to loss and shadowing.

Forms follow bands: FM uses printed lines on the rear window or a long mast inside the shark fin; cellular uses multi-resonant monopoles with broadband matching; GNSS needs right-hand circular polarisation and sky-facing hemispherical coverage, commonly a ceramic patch; UWB uses a small PCB or chip antenna.

There is also a class of "antennas that are not antennas": the rear-window defroster grid doubles as the AM/FM radiator, and windshield heating wires and harnesses inadvertently transmit and receive at certain frequencies (see [[emi-emissions]]).

#### Placement and the body environment

Placement is half of antenna design. The rear-roof shark fin is the experience position for cellular main/diversity, broadcast and V2X: above the roofline, easy to route and seal; the front roof, dashboard or behind the interior mirror is left to GNSS, requiring sky clearance and little wiper shadowing; windshield and rear-window printed antennas carry broadcast and some remote-control reception, saving a roof hole.

The body environment acts through: ground-plane size (a larger metal roof raises low-band efficiency), clearance and nearby metal (roof racks and sunroof frames shift resonance and pattern), shadowing (films, car covers, snow) and whole-vehicle EMC (see [[emi-emissions]]). The same antenna can measure very differently when its mounting point changes — vehicle metrics must be quoted in "as-installed" state.

Then there is "windowing": coated glass is a shield for microwaves, so the coating is left with a non-metallic window for GNSS, ETC and cellular. Film application and glass replacement are the two most common aftermarket environment variables.

#### What it does

Cellular main antennas (the T-Box's ears, see [[telematics-module]]), GNSS positioning antennas, digital broadcast, UWB anchor antennas (see [[uwb]]), V2X antennas. Integration converges "N antennas N cables" into "one module one interface".

By service: cellular main plus diversity carries weak-signal throughput and connection retention; GNSS provides positioning and timing; broadcast delivers entertainment and emergency information; Bluetooth/Wi-Fi handle the near field (see [[bt-wifi]]); UWB does precise ranging; V2X faces vehicle-to-everything cooperation. They share the body environment and must be planned together.

#### Multi-band integration and isolation

The motive for integration is concrete: every extra external antenna adds a roof hole (leak and corrosion risk), a cable run and an assembly step. The cost is a shared fault domain — water ingress or module damage can degrade all wireless functions at once.

Isolation rests on three moves: spatial separation, different orientations, orthogonal polarisation between adjacent antennas; on frequency, diplexing and filter networks keep them apart. Cellular transmit versus GNSS receive is the classic case: GNSS signals reaching the ground are only around −130 dBm (typical magnitude, indicative), while cellular transmit runs from milliwatts to watts; without enough isolation the GNSS front end is "crushed", so GNSS antennas are usually active and kept away from cellular radiators. Multi-antenna isolation is commonly specified above 10–15 dB (indicative).

#### Feedlines, connectors and active antennas

The feedline is the invisible loss: vehicle coax is typically 50 Ω, and loss rises with frequency and length — a few tenths of a decibel per metre at 1 GHz is a common magnitude (indicative). On the receive chain this loss adds straight into the noise figure; on the transmit chain the power amplifier must make it up. The principle: put the antenna close to the transceiver, or put the amplifier at the antenna.

The active antenna is the answer to the latter: a GNSS antenna with a built-in low-noise amplifier and filter, DC bias injected along the coax from the receiver end, so the faint signal is amplified before the longest feedline run. The cost is an extra power and fault path.

Connectors and routing are the field-failure hot spots: vehicle RF connectors usually carry keying, colour coding and secondary locks; routing avoids sharp bends, crushing, heat sources and moving parts.

#### Acceptance metrics and test scope

Vehicle antennas are judged on five metric families: radiation efficiency (often well below the bare-antenna value; indicative), gain and pattern (coverage direction matters, not the peak), VSWR and return loss (acceptance commonly caps VSWR at 2.0–2.5, typical magnitude), isolation, and bandwidth (narrower at low bands).

Test scope has three layers: a whole-vehicle antenna chamber for efficiency, pattern and isolation; real-road driving with live networks and real sky for attach, throughput, positioning and reconnection; end-of-line checks for GNSS acquisition, cellular attach, VSWR sampling and active-antenna power. The three cannot replace each other: good chamber results do not guarantee good road results, and good road results do not guarantee unit-to-unit consistency.

#### Key metrics or failure modes

Four anchors: radiation efficiency and gain (the antenna's own performance), isolation (multi-antenna interference — simultaneous transmission "drowning" each other), feedline loss (length and connector quality), coating shielding (metallic thermal film degrading GNSS — film choice is a hidden variable).

Typical failure scene: GNSS signal collapse after a metallic thermal film is applied — "positioning drifts, satellites drop"; the coating above the antenna tops the checklist — a placement-environment problem, not a broken antenna.

Split the failure chain: coating or new glass — a metallic film can attenuate by a dozen dB or so (indicative), GNSS carrier-to-noise ratio drops and positioning drifts; water ingress — connector oxidation and damp coax raise VSWR, transmit power backs off and receive sensitivity falls, hence "full bars but cannot connect"; poor grounding — an incomplete ground plane distorts the pattern and lifts the noise floor.

Ask "when did it start": film, glass, crash repair, accessory fitting. Then read receiver metrics: GNSS C/N0 and visible satellites (a usable threshold is commonly around 30 dB-Hz, indicative), cellular reference signal strength and attach logs (T-Box side, see [[telematics-module]]); then measure VSWR and check connectors and feedlines.

#### Assembly, service and end-of-line checks

Assembly controls three things: roof-hole sealing (adhesive, torque, rain test), feedline routing (minimum bend radius, keeping away from heat and moving parts), connector locking (secondary locks seated, keyed to prevent mis-mating). A shark fin whose base does not sit flush is a common source of water ingress and wind noise.

End-of-line checks quickly verify the "wireless three": GNSS acquisition and positioning, cellular attach and data session, broadcast reception; active antennas get power and bias checks, VSWR is sampled. In service, verify the three environment variables first — film, glass replacement, roof accessories — before touching antennas and harnesses.

#### When not to use it

Lab and concept cars may place antennas freely; production vehicles must compromise with styling, manufacturing and EMC — the antenna system is the classic domain where "RF yields to the vehicle", and an ideal antenna design that cannot land is worth zero.

Common misuses: blaming "poor signal" on the antenna and fitting a higher-gain one — shadowing and coatings are environmental losses that gain cannot recover; reserving a pile of antennas on a vehicle with no radios; copying consumer-electronics antenna thinking. Conversely, a well-placed mid-range antenna usually beats a badly placed premium one.

#### Scope statement

Scope: this card covers only the band forms, placement environment, integration and isolation, feedlines, acceptance metrics, assembly and failure criteria of the vehicle antenna system; the transceiver belongs to [[telematics-module]], UWB and digital keys to [[uwb]], Bluetooth and Wi-Fi to [[bt-wifi]], whole-vehicle EMC and shielding to [[emi-emissions]] and [[shielding-design]], harnesses and connectors to [[wiring-harness]] and [[connector-technology]], and grounding and return paths to [[grounding-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vehicle antenna placement: a rear-roof shark fin housing cellular and broadcast radiators, front GNSS, in-cabin UWB anchors, with glass coating shielding and feedline loss as the placement realities">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Antennas: RF performance wrestling the vehicle</text>
  <path d="M 60 90 q 60 -44 180 -30 q 70 8 100 34" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M 60 90 q 60 30 180 26 q 70 -2 100 -22" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M 278 56 l 16 -18 l 6 14 Z" fill="var(--brand)" opacity="0.6"/>
  <text x="297.7" y="32" font-size="12" fill="var(--text-2)" text-anchor="middle">shark fin: cellular + broadcast</text>
  <circle cx="120" cy="62" r="7" fill="var(--brand)" opacity="0.5"/>
  <text x="120" y="48" font-size="12" fill="var(--text-2)" text-anchor="middle">GNSS</text>
  <circle cx="160" cy="112" r="7" fill="var(--brand)" opacity="0.5"/>
  <text x="160" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">UWB anchor</text>
  <text x="72" y="116" font-size="12" fill="var(--text-2)">metal body = reflector</text>
  <text x="230" y="130" font-size="12" fill="var(--text-2)">coated glass = shield</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="158.4" y="181" text-anchor="middle">three constraints: styling · manufacturing · EMC</text>
    <rect x="206" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="277.9" y="167" text-anchor="middle">integration: one module one interface</text>
  </g>
  <text x="211.2" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">metallic film → GNSS collapse: environment first, antenna second</text>
</svg>
```

### 一句话
The antenna system is a dual-constraint design of "RF performance × placement" — the body reflects, coatings shield, feedlines leak; integration is the way to converge.

### 使用场景
**什么时候用**
- Whole-vehicle antenna placement planning for multi-radio functions
- Tracing "positioning drift" and "poor signal" complaints (environment first)
- Module selection and interface definition for antenna integration
- Acceptance metric scope for whole-vehicle wireless performance (chamber, road, end-of-line)
- Compatibility assessment before film application, glass replacement or roof accessories

**什么时候不用**
- Lab-grade performance evaluation of a single radio — device-level testing
- RF chip and modem internals — the T-Box's domain
- Purely wired vehicles with no radio functions — no need to plan an antenna system
- Transplanting consumer-electronics antenna solutions — wide temperature, vibration and water sealing not met

### 主线位置
当前: 5
标题: Communication chain: signal to cloud
说明: The antenna system is wireless outreach's physical entrance — the gate of every radio signal

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Antenna versus transceiver**：the antenna is the transducer (radio wave ↔ wire wave); the transceiver processes signals (inside the T-Box, see [[telematics-module]]) — a bad antenna drags the transceiver, but they are different devices.
- vs **Placement versus antenna quality**：for "poor signal", audit the environment (position, coating, feedline) before the antenna itself — the wrong order blames a good antenna.
- vs **Integration versus one antenna**：integration is "many radiators one package", not "one antenna for all" — band isolation still needs design.
- vs **Antenna versus feedline**：the antenna turns RF current into waves; the feedline only carries the energy; when VSWR worsens, first tell antenna mismatch from feedline damage.
- vs **Vehicle versus consumer antennas**：vehicle antennas must survive wide temperature, vibration, water and whole-vehicle EMC, and use the body as ground; copying phone choices usually fails to land.

### 选择题
A vehicle's "GNSS positioning degrades visibly after a metallic thermal film is applied". The soundest check order?
- A. Replace the GNSS antenna immediately
- B. Verify the coating type on the glass above the antenna and measure antenna gain — metallic coating shielding is a placement-environment issue
- C. Reflash the T-Box firmware
- D. Change the positioning algorithm
答案: B
解析: "Degrades after the film" hands the suspicion straight to the environment — metallic coatings shield GNSS bands; measure gain and verify coating before deciding between antenna or film changes.

### 接下来学什么
- [[telematics-module]] —— the antenna's consumer
- [[uwb]] —— anchor antennas' security role
- [[bt-wifi]] —— near-field radios and antenna coexistence
- [[emi-emissions]] —— wiring as an antenna, the other side

### 来源
- Vehicle antenna system design textbook (name reference)
- Whole-vehicle wireless validation report (name reference)
