## 424. Bluetooth & Wi-Fi

- id: `bt-wifi`
- 主题: `t4`

### 你可能会说

> The phone connects and the music plays — how does this "near-field wireless" work?

### 是什么
Bluetooth and in-vehicle Wi-Fi (cabin near-field wireless — Bluetooth for phone pairing and audio, Wi-Fi for hotspots and large files) are the user's direct wireless entrance. They exist because phone-to-infotainment needs "plug-and-play" short-range links (audio streams, contacts, screen casting); wired options (USB) fragment the experience, and near-field wireless is the natural answer. Both share the unlicensed 2.4GHz band, yet one link wants "few and steady" (audio, calls, keys) while the other wants "many and fast" (casting, hotspot, large files).

### 别名
Head-unit Bluetooth、Bluetooth audio、In-car hotspot、Wireless CarPlay-class protocols (industry umbrella)、BLE (Bluetooth Low Energy)、Cabin hotspot、Wireless screen casting (Wi-Fi carried)

### 正文分点
#### Principle
Bluetooth's pairing and authentication (key exchange and encrypted links), audio coding (A2DP-class profiles — the latency-versus-quality balance), multi-device management (remembered phones and priority). Wi-Fi's hotspot mode (the head unit as AP) and STA mode (as client — connecting external Wi-Fi for OTA). The 2.4GHz band is crowded: Bluetooth, Wi-Fi, microwaves and tire sensors share the spectrum — coexistence design (time-division and channel coordination) is an in-vehicle reality.

Start with the two scheduling philosophies. Classic Bluetooth slices time into 625-microsecond slots, and master and slave hop rapidly along a frequency-hopping sequence — the point of hopping is "if this slice is jammed, the next hop dodges it", paid for by bandwidth chopped into fine slivers by the slot grid. BLE simplifies a connection into periodic "connection events"; between events the device sleeps, stretching the interval to save power. Wi-Fi does not hop: one 20 MHz channel (or wider) is shared by all, and a sender listens first (carrier sense), backing off for a random interval when it hears the channel busy (collision backoff) — it optimizes throughput, not power or latency determinism.

The two philosophies set the division of labor and "who suffers first": audio, calls and keys — little data, needing stability and low power — go to Bluetooth; casting, hotspot and OTA — lots of data, tolerant of jitter — go to Wi-Fi. When interference arrives, Wi-Fi merely slows down, while Bluetooth audio sits on a fixed slot grid: yielding one window leaves it underloaded — and what the user hears first is always music stuttering.

The band is the shared physical constraint: the unlicensed 2.4GHz band runs from 2.400 to 2.4835 GHz, about 83.5 MHz wide. Classic Bluetooth slices it into 79 channels of 1 MHz and hops among them; BLE slices it into 40 channels of 2 MHz; a single 20 MHz Wi-Fi channel can claim roughly a quarter of it.

#### Pairing, bonding and link setup
What users call "pairing" is two different things in the protocol: pairing is the one-off establishment of trust — the two sides negotiate a link key (secure pairing on BLE uses elliptic-curve key agreement against eavesdropping); bonding stores that key so the next connection can rebuild the encrypted link directly — that is what "auto-connect on getting in" means. The head unit remembers bonding information for several phones and orders their priority (most recently connected, or currently on a call, first); hence phenomena like "two phones fighting to connect" or "the passenger's phone stealing the driver's audio" — not a fault, but a policy question of multi-device management.

The pairing method is chosen automatically from the capabilities of both ends: when neither has a screen or keypad (earphones, some modules), only the "no confirmation needed" simple pairing is possible, with no man-in-the-middle protection; when one end can display and the other can input (the head unit shows a number, the phone confirms), numeric comparison guards against the man in the middle; an out-of-band channel (such as an NFC tap) can also carry the pairing information. Pairing is trust — once bonded, every later connection is waved through on the old key, so unpairing, clearing the pairing list and limiting discoverability are all security actions.

One layer is often overlooked: successful pairing is not successful connection. Link setup still has to go through paging or advertising, capability exchange (which profiles the peer supports) and encryption start-up, and it can fail at any step. When troubleshooting, first ask "is it failure to pair, failure to connect, or connected with no sound?" — the three symptoms point at three quite different segments of the link.

#### Audio link: from source to speaker
An audio link goes through five hops: capture (the microphone, or the source on the phone), encoding (SBC under A2DP is the mandatory baseline codec, alongside AAC and vendors' low-latency proprietary codecs), packetization and transmission, jitter buffering at the receiver, and decoding plus amplification. Hands-free calls run on a different profile (HFP) with a bidirectional link that also has to do echo cancellation — so "music is fine but calls echo" is often not the same problem.

Latency and stutter are a seesaw: a small receiver buffer gives low latency, but one jitter in the link underruns it (the buffer runs dry) and shows up as stutter; a large buffer rides out jitter at the cost of lip-sync drift when watching video. A2DP's end-to-end latency is in the hundreds-of-milliseconds class (industry order, indicative) — unnoticed for music, too much for casting; the newer LE Audio (low-power audio) uses shorter frames to push latency down to the tens-of-milliseconds class and can broadcast from one head unit to several pairs of earphones at once (indicative).

#### Wi-Fi's two roles: hotspot and client
The head unit's Wi-Fi has two roles, and conflating them is the easiest way to go wrong. As an AP (hotspot), the head unit is the access point and passenger devices join it to get online — but the car has no "broadband" of its own: the backhaul is the T-Box's cellular link (see [[telematics-module]]), so hotspot throughput is capped by cellular signal and the data plan, with Wi-Fi only the last short hop. As a STA (client), the head unit is an ordinary terminal joining the home router to download OTA packages or import media — saving data and running fast, at the price of "only usable when the car is at the door".

The two roles make different RF demands: an AP must cover the cabin, serve several devices at once and stay stable for long periods; a STA must join an external network, complete authentication and hold throughput. There are in-between forms too: point-to-point direct links (Wi-Fi Direct and the like) cast without a router — casting protocols typically use Bluetooth for discovery and pairing and Wi-Fi to carry the video stream; Bluetooth "invites the guest in", which also explains why the Bluetooth link stays up while the cast stream stalls.

#### Coexistence: why Bluetooth suffers first under Wi-Fi load
Coexistence has three mechanisms, in ascending order of cost. The first is Bluetooth's adaptive frequency hopping: it measures while hopping and strikes Wi-Fi-occupied channels from the hop table, hopping only into clean ones — avoidance, without changing the total bandwidth the two contend for. The second is time sharing: on a single-antenna combo chip, Wi-Fi and Bluetooth share the RF front end and take turns on the antenna through packet-arbitration mechanisms — Bluetooth's slots are a fixed grid, and being sliced damages the audio rhythm. The third is channel separation: move Wi-Fi to 5 GHz (newer platforms can also use 6 GHz) and leave the whole 2.4GHz stretch to Bluetooth — the cleanest and most common fix.

Field fingerprints are typical: fine alone but stuttering together is coexistence; fine up close but dropping at distance is antenna, feeder or RF performance; only one particular phone misbehaving is interoperability or the phone's own power saving; a hotspot that associates but cannot reach the internet is backhaul (cellular) or authentication, not Wi-Fi RF.

#### What it does
Phone interconnection (calls, audio, casting protocols), cabin hotspot (passengers online), large-file transfer (the backup OTA channel, media import), key applications (the near-field form of Bluetooth digital keys, with the anti-relay upgrade in [[uwb]]).

#### Key parameters and typical magnitudes
Bluetooth: classic-link effective application-layer throughput in the 1 to 2 Mbps class; A2DP with SBC at roughly the 200 to 350 kbps class (industry order, indicative); BLE advertising intervals from 20 ms to several seconds and connection intervals from 7.5 ms upward — longer intervals save more power and are less real-time; effective in-cabin range in the 10-meter class (indicative). Wi-Fi: a single-stream 20 MHz channel at 2.4GHz gives a theoretical rate in the tens-of-Mbps class, while 40 or 80 MHz at 5 GHz reaches the hundreds-of-Mbps class (indicative); but a hotspot's actual throughput is cut down further by the cellular backhaul and over-the-air contention.

#### Key metrics or failure modes
Four anchors: pairing experience (auto-reconnect stability — what users notice most), audio latency and quality (video casting is latency-sensitive), coexistence interference (Bluetooth audio stuttering under Wi-Fi load — spectrum coordination), security boundary (minimizing exposed Bluetooth services — see [[automotive-cybersecurity]]). Typical failure scene: 2.4GHz coexistence conflict — "music stutters while Wi-Fi downloads"; coexistence coordination (time sharing or channel separation) is the fix.

Checking layer by layer is faster: RF layer (antenna placement, feeder loss, metal blockage, coexistence), protocol layer (capability negotiation failure, unsupported codec, firmware version mismatch), system layer (phone power saving killing the background app, sleep/wake timing, multi-device contention), authentication layer (key mismatch, pairing records wiped). Signal strength and packet loss point at RF, connection logs at the protocol, packet captures at authentication — locate the layer first, then the part.

#### When not to use it
Secure scenarios needing ranging and anti-relay (digital keys) go to UWB (see [[uwb]]); bulk backbone transport goes to automotive Ethernet — near-field wireless is the "person-to-car" interface, never "controller-to-controller" networking.

Two "illusions" should be cleared away in advance: one is treating the cabin hotspot as independent broadband — the backhaul is still cellular and it is no network between in-vehicle controllers; the other is treating Bluetooth signal strength as ranging — strength is only power, with distance error in the meter class that relay attacks can amplify further, so the security grade must come from UWB's time of flight (see [[uwb]]).

#### Boundary and adjacent content
Boundary: this card covers only the mechanism, pairing, coexistence, troubleshooting and security boundary of cabin near-field wireless. Wide-area wireless and cellular backhaul belong to [[telematics-module]]; digital-key ranging and anti-relay to [[uwb]]; antenna placement and feeders to [[vehicle-antenna]]; OTA flow and rollback to [[ota-update]]; the in-vehicle backbone to [[automotive-ethernet]]; convergence of the wireless service face and defense in depth to [[automotive-cybersecurity]]; 2.4GHz emission and immunity to [[emi-emissions]] and [[immunity-ems]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cabin near-field division: phone-to-head-unit Bluetooth for audio/calls/keys, Wi-Fi for hotspots and large files, 2.4GHz shared with other devices, pairing experience and coexistence as the field themes">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Near-field wireless: the person-to-car interface</text>
  <rect x="30" y="80" width="80" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="70" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">phone</text>
  <text x="70" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">paired device</text>
  <rect x="160" y="70" width="100" height="76" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="210" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">head unit</text>
  <text x="210" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">BT: audio/calls/keys</text>
  <text x="210" y="126" font-size="12" fill="var(--text-2)" text-anchor="middle">Wi-Fi: hotspot/bulk</text>
  <rect x="310" y="80" width="70" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="343.9" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">passenger devices</text>
  <path d="M 110 108 h 50 M 260 108 h 50" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="170" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="151.8" y="187" text-anchor="middle">2.4GHz crowding: coexistence is required study</text>
    <rect x="208" y="170" width="158" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="277.9" y="173" text-anchor="middle">security: minimize Bluetooth services</text>
  </g>
  <text x="200" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">classic failure: Wi-Fi load → Bluetooth audio stutter</text>
</svg>
```

### 一句话
Bluetooth and Wi-Fi are the "person-to-car" near-field interface — Bluetooth for audio and keys, Wi-Fi for hotspots and files; the crowded 2.4GHz band makes coexistence coordination a required course.

### 使用场景
**什么时候用**
- Phone interconnection (audio, calls, casting)
- Cabin hotspot and passenger device access
- The near-field form of Bluetooth keys
- The car-side Wi-Fi channel for large-file import and OTA

**什么时候不用**
- Secure ranging for digital keys — UWB upgrade
- Controller-to-controller networking — Ethernet/CAN
- Bulk backbone (images, point clouds) — wired Ethernet/SerDes
- Hard real time, deterministic latency — TSN/FlexRay

### 主线位置
当前: 5
标题: Communication chain: signal to cloud
说明: Bluetooth/Wi-Fi belong to wireless outreach — the user's direct channel

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **T-Box**：Bluetooth/Wi-Fi connect "person to device" (near-field), the T-Box connects "car to cloud" (wide-area, see [[telematics-module]]) — the user face versus the cloud face.
- vs **Bluetooth keys versus UWB keys**：Bluetooth localizes at meter level and is relay-attackable; UWB ranges at centimeters and blocks relays (see [[uwb]]) — different security classes.
- vs **Coexistence versus fault**：Bluetooth stuttering under Wi-Fi load is a "spectrum coexistence" problem (coordinable), not broken hardware — check coexistence before swapping parts.
- vs **Cabin hotspot versus phone hotspot**：both get passenger devices online, but the cabin hotspot's backhaul is the car's cellular module (external antennas, steadier signal) while a phone hotspot spends the phone's own data plan — different data bills and different antennas.

### 选择题
A car shows "Bluetooth music stuttering while the Wi-Fi hotspot runs", both fine alone. The likeliest cause and fix?
- A. Broken Bluetooth module — replace it
- B. 2.4GHz coexistence conflict — coordinate (channel separation or time-sharing)
- C. Phone problem — reset the phone
- D. Codec defect — firmware upgrade is pointless
答案: B
解析: "Fine alone, broken together" is the coexistence-conflict fingerprint — two radios contending in a crowded band; channel separation or time-sharing is the standard remedy, and replacement (A) usually fails.

### 接下来学什么
- [[uwb]] —— the security upgrade path for keys
- [[automotive-cybersecurity]] —— converging the wireless service face
- [[telematics-module]] —— the wide-area contrast
- [[vehicle-antenna]] —— antennas and feeders for cabin wireless
- [[ota-update]] —— the service the Wi-Fi channel carries

### 来源
- Bluetooth standards and vehicle applications (name reference)
- In-vehicle wireless coexistence guide (name reference)
