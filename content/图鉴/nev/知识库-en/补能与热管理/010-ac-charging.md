## 010. AC Slow Charging & OBC

- id: `ac-charging`
- 分类: `c25`

### 你可能会说

> "The 7 kW slow-charging post fitted at home — the salesperson said you park the car overnight and it is full by morning. But on that very same post, my neighbour's car charges a good deal faster than mine. It is one and the same post, isn't it? Only later did I learn that an AC post has no AC-to-DC converter inside it at all — so where exactly does that step happen?"

### 是什么

AC slow charging is the way of replenishing energy in which "the post only brings the grid's AC on site and leaves the AC-to-DC conversion to the car"; the part on board that handles that conversion is the on-board charger (OBC) — it is fitted in the car and travels with the battery pack, and its rated power and input phase count decide how fast this particular car can slow-charge. The AC post itself only does control, protection and metering, not rectification — so the same post connected to different cars can charge at completely different speeds, and the bottleneck is often on the car's side.

### 详解

- The physical chain is "post → charging connector/socket → on-board OBC → battery": from the post to the car it is AC the whole way, and the real AC/DC conversion happens inside the car's OBC — a power-factor correction (PFC) stage rectifies the AC and boosts it onto the DC bus, then an isolated DC/DC stage brings voltage and current to what the battery can accept at that moment. The only step on the whole chain that "becomes DC" is the OBC.
- Plugging in is not the same as being energized at once; a control pilot sequence sits in between. CC (connection confirmation) uses the resistance inside the connector against PE (protective earth, that is the ground wire) to decide whether the plug is properly seated and how much current the cable allows; CP (Control Pilot) is the 1 kHz PWM (pulse-width modulation: the share of each cycle spent at the high level carries a value) signal between post and car, and its duty cycle tells the vehicle "the most current the post can give" (GB/T 18487.1 Annex A: for 10%≤D≤85%, Imax＝(D×100)×0.6 A); only after both sides confirm does the post close its relay and energize. That is why "you plug in and nothing happens for a second or two".
- An OBC has two core parameters: rated power and input phase count. Single-phase units are commonly 3.3kW (220V/16A) and 6.6–7kW (220V/32A), three-phase units 11kW (380V/16A) and 22kW (380V/32A). The actual charging power is the smallest of three — what the post can give, what the OBC is rated at, what the battery can accept at that moment: a three-phase post plugged into a car that only supports single-phase input falls back to single phase, and a car with a 6.6kW OBC on an 11kW post still runs at 6.6kW. The OBC also contains two conversion stages, so its efficiency is necessarily below 1, and that loss is one of the heat sources during charging.
- Integration is a clear engineering trend: in the high-voltage domain the OBC, the DC/DC (which steps high voltage down to 12V/24V for the low-voltage systems) and the PDU (high-voltage distribution) used to be separate units, and they are being built into 2-in-1 or 3-in-1 modules that share a housing, a cold plate and busbars — what is saved is high-voltage connectors, harness and assembly labor. On the NE Times basis, of China's NEV on-board power supply (OBC) installations in full-year 2025, 2-in-1 (OBC+DC/DC) and 3-in-1 (OBC+DC/DC+PDU) together accounted for 59.49% (quoted from the 2025 annual report summary of VMAX New Energy). Higher integration also means a single fault reaches further, repairs and replacements cost more, and the thermal design has to be worked out as a whole.
- Bidirectional units let the same power stage work in reverse: on discharge the battery's DC is inverted into 220V AC for external output, which is the hardware basis of V2L (vehicle-to-load), with common tiers of 3.3kW and 6.6kW; the technical detail and the business models of external discharge belong to [[v2g-v2l]], and this entry stops there. At home, a portable charger on an ordinary socket is commonly 220V/10A (about 2.2kW) and on an air-conditioner socket 16A (about 3.5kW), while a wall-mounted home post is about 7kW single-phase or about 11kW three-phase; at 7kW, a 60kWh battery takes a theoretical 8.6 hours to go from 0 to full (60÷7 — an arithmetic figure that ignores losses and the tapering segment, so the real time is longer), which exactly covers a night's parking.
- Boundaries: the on-board charger (OBC) belongs to this entry and is not opened separately under "E/E Architecture"; DC-DC and the low-voltage system belong to [[lv-system]] (410), and this entry covers only the OBC and its integration; charging interfaces, the handshake and the protocols (GB/T and others) belong to [[charging-protocol]] (695); DC fast charging rectifies on the post side, the opposite of AC slow charging, and belongs to [[dc-fast-charging]] (690); external discharge and vehicle-grid interaction, technical and commercial alike, belong to [[v2g-v2l]] (715), touched on here in one sentence only.

### 先知道

- Charging & Thermal（见 [[charging-thermal]]）
- Three-Electric Overview（见 [[three-electric]]）
- HV & LV Electrical Systems（见 [[lv-system]]）

### 别名

AC slow charging、slow charging、AC charging、on-board charger、OBC、AC charging and the on-board charger

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the grid feeds through the AC charging post and the charging plug into the car, and the orange arrows in the first stretch show that it is AC the whole way; the on-board charger (OBC) inside the car is the only stage on the chain that turns AC into DC, the green arrow after it shows high-voltage DC, and the power finally reaches the traction battery; a grey dashed line between plug and OBC marks the boundary between outside and inside the car."><defs><marker id="mk-ac-charging-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-ac-charging-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-ac-charging-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-ac-charging-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-ac-charging-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-ac-charging-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="10" y="80" width="44" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="32" y="116.55" text-anchor="middle" fill="var(--text-2)">Grid</text><rect x="68" y="80" width="56" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="96" y="116.55" text-anchor="middle" fill="var(--text-2)">AC post</text><rect x="138" y="80" width="56" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="166" y="116.55" text-anchor="middle" fill="var(--text-2)">Plug</text><rect x="208" y="80" width="104" height="64" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="2"/><text x="260" y="116.55" text-anchor="middle" fill="var(--text-2)">OBC</text><rect x="326" y="80" width="64" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="358" y="116.55" text-anchor="middle" fill="var(--text-2)">Battery</text><line x1="54" y1="112" x2="66" y2="112" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-ac-charging-o)"/><line x1="124" y1="112" x2="136" y2="112" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-ac-charging-o)"/><line x1="194" y1="112" x2="206" y2="112" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-ac-charging-o)"/><line x1="312" y1="112" x2="324" y2="112" stroke="var(--green)" stroke-width="1.6" marker-end="url(#mk-ac-charging-g)"/><line x1="200" y1="28" x2="200" y2="100" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="200" y1="124" x2="200" y2="196" stroke="var(--gray-4)" stroke-width="1.4" stroke-dasharray="5 4"/><text x="200" y="14" text-anchor="middle" fill="var(--text-3)">In car</text></g></svg>
```

### 一句话

The rectification of AC slow charging is not on the post but in the car — the post only delivers AC and uses the control pilot to tell the vehicle how much current it can give; what actually turns AC into DC is the on-board charger on board, and its rated power and phase count decide how fast this car can slow-charge.

### 演示注解


Figure note: Flow view — AC all the way to the car; only the OBC makes DC.

Schematic: only the main links of AC slow charging are drawn, leaving out branches such as leakage protection, insulation monitoring, metering and low-voltage auxiliary supply; in a real charging session the voltage states of the control pilot, the timing and the phase switching are compressed into a single arrow, and "the post side delivers AC only" is a shorthand relative to DC fast charging, not a claim that an AC post contains no electronics at all. The power tiers (3.3 / 6.6–7 / 11 / 22kW) are the common basis, and the nameplate of the vehicle and of the charging equipment is what counts; the mapping from CP duty cycle to maximum charging current follows Annex A of GB/T 18487.1, whose current version is GB/T 18487.1-2023 (issued 2023-09-07, effective 2024-04-01, replacing GB/T 18487.1-2015), and the two versions differ in the voltage states of the detection points and in the connection control sequence.

The old figure carried these details, now handed over to text: the post only does control, protection and metering and no AC/DC conversion, and outputs single-phase 220V or three-phase 380V while telling the vehicle through the 1 kHz PWM CP signal how much current it can give; the connector also carries the two signal contacts CC (connection confirmation) and CP (control pilot); inside the OBC a PFC stage rectifies and boosts the AC onto the DC bus, and an isolated DC/DC stage then brings voltage and current to what the battery needs — the only AC/DC stage on the whole chain; the high-voltage DC output of the OBC is managed by the BMS. The two footnotes of the old figure are moved here as well: actual charging power is the smallest of what the post can give, what the OBC is rated at and what the battery can accept at that moment; DC fast charging is the opposite and does the rectification on the post side. Colour separates the two: orange stretches are still AC and the green one is already DC, with the handover at the OBC.

### 主线位置

当前: 1

标题: Where this term sits in the "Charging & Thermal" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the power gets in —— AC slow charging, DC fast charging and the interface protocols
2. How fast, and how long —— charging curves and ultra-fast charging
3. Another way to replenish —— battery swap and vehicle-grid interaction
4. How the heat is managed —— vehicle thermal management and its loops
5. Where heat comes from and where it goes —— heat pumps, borrowed heat and winter range
6. How heat is kept out of trouble —— vehicle thermal safety and thermal-runaway protection

### 正文分点

#### Rectification is on board: the physical chain of AC slow charging

From the grid to the charging post, what the post does is control, protection and metering: it generates the CP signal, watches for leakage and insulation faults, closes its relay at the right moment and records the energy delivered. It does not turn AC into DC — moving that stage of power electronics from outside the car to inside it buys the fact that "an ordinary AC socket cable can charge": the on-board charger travels with the car, so any AC socket at home, at work or by the roadside has the potential to become a charging point. Looked at the other way round, the ceiling the post side can offer (a 7kW single-phase post, say) is only "at most this much" for the car, and does not mean the car can actually take all of it.

Plugging in starts with a handshake. The CC signal judges the connection state from the resistance of the connector against PE and also tells the vehicle the current-carrying capacity of the cable; CP is the 1 kHz PWM conversation line between post and car, whose duty cycle maps proportionally to the maximum current the post allows (GB/T 18487.1 Annex A: for 10%≤D≤85%, Imax＝(D×100)×0.6 A, so 50% corresponds to about 30 A). Only when the car has passed its self-check and pulled the CP voltage to the agreed level does the post close its relay and actually energize — this sequence is a safety design, not slow reaction.

Once AC has entered the vehicle it is the OBC's turn: it first rectifies the AC and applies power-factor correction to raise it onto the DC bus, then an isolated DC/DC stage converts it to the voltage and current the battery needs. The electrical isolation in the middle does two jobs: it separates car and grid electrically, lowering the risk of electric shock, and it lets the OBC's output voltage match a 400V or 800V platform flexibly and follow the battery's voltage as it changes over the pack's life. Because there are two conversion stages, the OBC's efficiency is necessarily below 1, and the loss becomes heat during charging, which is handed to vehicle thermal management.

#### The OBC's two core parameters: rated power and phase count

Two power tiers are enough to start with: single-phase units are commonly 3.3kW (220V/16A) and 6.6–7kW (220V/32A), three-phase units 11kW (380V/16A) and 22kW (380V/32A). What is really worth remembering is not these numbers but how they combine into "actual power" — the actual charging power is the smallest of three: what the post can supply, what the OBC is rated at, and what the battery can accept at that moment. A three-phase post connected to a car that supports single-phase input only falls back to single phase; a car with an 11kW OBC on a 7kW post still runs at the post's ceiling. That also explains two common puzzles: why the same post charges different cars at different speeds (the OBC on the car side differs), and why "upgrading the post to 11kW" does not necessarily make your car faster (the car side has not changed).

The phase count is key because it multiplies straight into power: three phases have two more line conductors than single phase, so at the same current per phase the power is roughly three times as much, which is why 22kW normally takes three phases. That also gives OBC selection a regional and export flavour: markets whose grid and household distribution conditions differ want different mixes of single-phase and three-phase versions. As for the other half of "how fast does it charge" — the battery actively narrows the power it accepts when SOC is high, and in the cold it has to warm up before it will take more — that belongs to the charging strategy and the battery side, the full basis of curves and C-rates belongs to [[charging-curve]], and all this entry stresses is that the OBC's rated power is a ceiling, not the actual speed.

One more layer is easily overlooked: an OBC's efficiency and its power density are not the same thing. Making efficiency high (less loss, less heat) and making power density high (more power in the same volume) are usually constrained together by volume, heat dissipation and cost; that is also why high-voltage platforms are starting to adopt silicon carbide (SiC) devices — lower switching loss at the same power class, which buys room for higher switching frequency and smaller size (SiC itself belongs to [[sic-mosfet]] and is not unfolded here).

#### Why the power electronics have to be "all in one": the integration of OBC, DC-DC and PDU

At least three things used to live in the vehicle's high-voltage domain: the OBC for AC charging, the DC-DC stepping high-voltage DC down to 12V/24V for the low-voltage systems and the small battery, and the PDU for high-voltage distribution. All three sit in the high-voltage domain, all three need cooling, and they had to be wired to one another with high-voltage cables. Putting them into one housing (2-in-1 = OBC+DC/DC, 3-in-1 = plus PDU) shares the housing, the cold plate and the internal busbars, and what is saved is exactly high-voltage connectors, harness length and assembly labor, with easier whole-vehicle packaging as a bonus.

The trend has data behind it: on the NE Times basis, of China's NEV on-board power supply (OBC) installations in full-year 2025, 2-in-1 and 3-in-1 modules together took 59.49% (quoted from the 2025 annual report summary of VMAX New Energy). One caveat is needed: this is a single company's annual report quoting a third-party statistic, and the sample and the statistical basis (by unit or by model, with or without plug-in hybrids) are not given in full in the summary, so comparing it head to head with other institutions' figures is not rigorous — it shows that integration is the mainstream direction rather than an isolated practice. One step further, there is also discussion of merging the OBC with the e-drive and reducer into a "multi-in-one", but that is already past this entry's boundary.

Integration does not come without a price. Once housing and cooling are shared, the module-level thermal design has to be calculated as a whole — heat from one stage can affect its neighbours — and in service the probability and cost of "one part fails, replace the set" are higher. These trade-offs give different answers on different models; this entry only explains why it has become a trend and does not predict which scheme wins.

#### Bidirectional OBC and the real rhythm of home slow charging

A bidirectional OBC means the power stage can work in reverse: when charging it turns AC into DC for the battery, and when discharging it inverts the battery's DC back into 220V AC for external output. That is one of the most common ways to implement V2L (the other is to do without a bidirectional OBC and use an external inverter fed from the DC port), with typical external-output tiers around 3.3kW and 6.6kW. Its significance goes beyond "you can run an induction cooker while camping": only when the same hardware can be used in both directions does the car have a chance to turn from a pure consumer into dispatchable storage; the later V2G story and its business models belong to [[v2g-v2l]], and this entry takes only the conclusion that "the OBC is reversible".

Back to the post at home. A portable charger on an ordinary socket is commonly 10A (about 2.2kW), on a 16A air-conditioner socket about 3.5kW; a wall-mounted home post is about 7kW single-phase or about 11kW three-phase. At 7kW into a 60kWh battery, the theoretical time from 0 to full is 8.6 hours (60÷7) — an arithmetic figure that ignores OBC losses and the battery's tapering segment, so the real time is longer — but for the rhythm of "park after work, leave next morning" the slow-charging window is generous anyway; what is genuinely scarce is the parking space and the distribution capacity, not those few hours of charging speed.

That also explains why private facilities far outnumber public ones: on the membership-reported basis of the China Charging Alliance (EVCIPA), as of the end of August 2026 there were about 24.223 million charging facilities nationwide, of which 19.063 million were private and 5.160 million public. Most cars do their daily replenishing at night and on their own slow-charging post, while public posts mostly serve en-route top-ups — understanding this structure is more useful than remembering the power of any single post.

#### Failure phenomena and field criteria on the AC slow-charging chain

AC slow charging looks simple, but field problems concentrate in three places, and the suggested order of judgement is "outside first, then the car side, then the battery". The first is failing to start after plugging in: the phenomenon is that the car's instrument shows connected but the post never closes its relay, or the post shows "waiting for the vehicle's response". The field criterion looks at two things — whether the CP PWM duty cycle sits in the legal 10%–85% range (outside it the vehicle treats it as invalid and will not request charging), and whether the resistance from CC to PE is inside the range both car and post accept (a drifting resistance usually means a fault in the resistor inside the connector or in the cable connection). The order of remedy is to retest with another connector or another post first, ruling out the post and the cable; if it still does not start, check the car-side CC/CP circuit and the socket spring contacts. Prevention is periodic insertion and post-rain insulation checks.

The second is power dropping a tier or interrupting halfway: the phenomenon is power falling from 6.6kW to 3.3kW or all the way to zero. The criterion is read in two steps: first the battery side, where SOC entering the high range or battery temperature crossing a limit both make the BMS narrow its requested current — normal derating, not a fault; then the OBC side, where an OBC coolant temperature above its design limit, insufficient pump speed or air locking in the coolant path will make the OBC derate or even shut down for overtemperature protection. The remedy is to read the coolant temperature and flow during charging and to check the pump, the expansion-tank level and whether the piping is blocked. Prevention is to design the OBC's heat rejection together with whole-vehicle thermal management rather than patching it after problems appear.

The third is connector-head and socket overheating and burning: the phenomenon is a hot connector head, discoloured plastic or a burning smell after a while at full power. The criterion is a comparison at the same ambient temperature — a temperature rise clearly higher than a normal connector of the same model after 30 minutes at full power is abnormal; increased terminal contact resistance is the main cause, and the temperature-rise limit follows the equipment nameplate and the temperature-rise test basis of GB/T 20234.1-2023 "Connection set for conductive charging of electric vehicles — Part 1: General requirements", with the exact value subject to the standard text and the product specification. The remedy is to reduce power or stop charging immediately, check whether the socket spring contacts are loose or the terminal crimps oxidized, and retest with another connector; prevention is to crimp to the specified torque at installation and to carry out periodic temperature-rise checks.

### 使用场景

**什么时候用**

- To judge "how fast can my car slow-charge", look first at the car's OBC rated power and input phase count, then at what the post can give and how many amps the cable allows, and take the smallest of the three

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Car: OBC 6.6kW · single-phase</span><span class="mk-tag blue">car-side ceiling 6.6kW</span></div><div class="mk-row between"><span>Post &amp; cable: 7kW single-phase</span><span class="mk-tag gray">actual ≈ 6.6kW</span></div></div>
```

- To explain "why doesn't it charge the moment I plug in", use it to show that the control pilot is shaking hands: CC confirms the connection and the current-carrying capacity, CP negotiates the maximum current, and only after both sides confirm does the post close its relay and energize

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Plug in</span><span class="mk-tag blue">CC connection confirmation · CP current negotiation</span></div><div class="mk-row between"><span class="mk-tag gray">car self-check passed</span><span class="mk-tag gray">post closes the relay and energizes</span></div></div>
```

**什么时候不用**

- Do not take the OBC's rated power as the actual charging speed: the battery actively narrows the power when SOC is high and has to warm up first in the cold, so what counts is the charging curve, not the nameplate

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">OBC 7kW = 7kW all the way</span><span>it actually tapers</span></div><div class="mk-row between"><span class="mk-tag gray">power drops in the high SOC range</span><span class="mk-tag gray">in the cold, warm up first for more power</span></div></div>
```

- Do not say "there is a rectifier inside an AC post": rectification is in the OBC on the car; the AC post handles the control pilot, protection and metering, and moving rectification into the car is precisely the watershed between AC slow charging and DC fast charging

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">The post turns AC into DC</span><span>wrong location</span></div><div class="mk-row between"><span class="mk-tag gray">AC post: delivers power and protects only</span><span class="mk-tag gray">OBC: the AC/DC inside the car</span></div></div>
```

### 容易混淆

- vs **AC slow charging and DC fast charging**：the watershed is "who does the rectification". In AC slow charging it is the OBC inside the car (this entry) and the post only delivers AC; in DC fast charging the post turns AC into DC on its own side and feeds high-voltage DC straight to the battery (see [[dc-fast-charging]]). So "a slow-charging post has low power" is only the surface — the substance is where the power electronics sit.
- vs **the OBC and the DC-DC**：their functions run in opposite directions. The OBC turns AC from outside the car into high-voltage DC and sends it into the battery; the DC-DC steps the battery's high-voltage DC down to 12V/24V for the low-voltage system and the small battery (see [[lv-system]]). The two are often integrated into the same housing, but they are two different things and must not be treated as one part just because they live together.
- vs **the on-board charger and the charging post**：the OBC is in the car and sets the car-side ceiling; the charging post is outside the car and sets the post-side ceiling, and additionally carries the control pilot, leakage protection and metering. When you see a "charging power" figure, ask first which side set the limit, or "the post is not enough" and "the car is not enough" get mixed into one thing.
- vs **a bidirectional OBC and V2L**：a bidirectional OBC is a hardware capability (the power stage can work in reverse), while V2L is one way of using that capability to feed external loads; a car without a bidirectional OBC can also do V2L through the DC port plus an external inverter. Equating "the car supports V2L" with "the car has a bidirectional OBC" does not hold, and the detail belongs to [[v2g-v2l]].

### 选择题

You and your neighbour use the same 7kW AC slow-charging post. Your car takes in about 10 kWh in 3 hours; your neighbour's takes in about 21 kWh in the same 3 hours. Which of the following statements best matches how AC slow charging works?

- A. It shows the post is out of calibration or broken — the charging speed is decided by the post, and one post should not produce two different speeds
- B. An AC post only supplies AC, and what turns AC into DC is the car's OBC; the two cars' OBCs differ in rated power and phase count, and the actual power is the smallest of "what the post can give, what the OBC is rated at, what the battery can accept", so the same post can charge car and car at different speeds
- C. It shows your car's battery is faulty — only a higher internal resistance would reduce the charging current, so the battery should be checked first

答案: B

解析: On the AC side the post only delivers AC and tells the vehicle through the CP signal "the most current I can give"; it takes no part in the AC/DC conversion, so the post's capability is only one of the ceilings. What actually turns AC into DC is the on-board charger, whose rated power and input phase count are hard constraints on the car side: a single-phase OBC connected to a three-phase post falls back to single phase, and a 6.6kW OBC cannot take full advantage of an 11kW post. Add to that the battery actively narrowing the power it accepts when SOC is high, and the final actual power is the smallest of the three — the likeliest reason your neighbour's car charges faster is that it has a higher-power or three-phase OBC, not that the post plays favourites. Blaming the difference directly on the post or on the battery skips the first step, "which side set the limit".

### 告诉 AI

Please explain "AC slow charging and the on-board charger" in three layers and do not run them together. The first layer is the physical chain — an AC post delivers AC only and does control, protection and metering; rectification happens in the car's OBC, and the chain is "post → charging connector/socket → on-board OBC (PFC rectification and boost → isolated DC/DC) → battery", with the OBC the only AC/DC stage on the whole chain. The second layer is control and negotiation — CC judges the connection and the cable's current-carrying capacity, CP is a 1 kHz PWM whose duty cycle maps to the maximum current the post allows (for 10%≤D≤85%, Imax＝(D×100)×0.6 A), on the basis of Annex A of GB/T 18487.1, and note that the current version is GB/T 18487.1-2023 (issued 2023-09-07, effective 2024-04-01, replacing the 2015 version), the two versions differing in the voltage states of the detection points and in the connection control sequence. The third layer is OBC selection and integration — rated power and input phase count (single-phase 3.3 / 6.6–7kW, three-phase 11 / 22kW), the actual power being the smallest of "what the post can give, what the OBC is rated at, what the battery can accept", and the trend of integrating the OBC with DC/DC and PDU into 2-in-1 / 3-in-1 modules (59.49% together in 2025, on the NE Times basis quoted from the 2025 annual report summary of VMAX New Energy; you must note that this is one company's annual report quoting a third-party statistic whose sample basis is not fully given, and that it cannot be compared head to head with other institutions' figures). When citing a standard, give its issue and effective dates; when citing industry statistics, give the institution, the membership-reported basis and the cut-off month; where no authoritative source can be found write "not disclosed" rather than filling the gap with an industry average; write no investment advice and do not predict which route wins.

### 接下来学什么

- [[dc-fast-charging]] —— contrast: DC fast charging puts rectification on the post side — see where the "who does the rectification" watershed lies
- [[charging-protocol]] —— further reading: the handshake, insulation detection and parameter negotiation after you plug in (GB/T interfaces and protocols)
- [[v2g-v2l]] —— further reading: the external discharge a bidirectional OBC enables, and where its technology and business models go

### 来源

- Announcement of the National Standards Information Public Service Platform on the approval and release of five national standards including "Electric vehicle conductive charging system — Part 1: General requirements" (Announcement No. 40 of 2015; GB/T 18487.1-2015, GB/T 20234.1/.2/.3-2015 and GB/T 27930-2015 were all issued on 2015-12-28 and took effect on 2016-01-01)：https://std.sacinfo.org.cn/gnoc/queryInfo?id=35EE65F5C8827D703056084AEFF757AD
- National Standards Information Public Service Platform, GB/T 18487.1-2023 standard detail page (issued 2023-09-07, effective 2024-04-01, wholly replacing GB/T 18487.1-2015; Annex A covers the AC charging control pilot circuit and control principles, Annexes B/C the DC charging control pilot)：https://std.samr.gov.cn/gb/search/gbDetailed?mode=p&id=WHLpO50bHFQ%3D
- Full text of GB/T 18487.1-2015 (Table A.2 gives the mapping from the AC charging CP duty cycle to maximum charging current: for 10%≤D≤85%, Imax＝(D×100)×0.6 A; for 85%＜D≤90%, Imax＝(D×100−64)×2.5 A and not exceeding 63A)：https://www.vfe.ac.cn/Storage/article/81bbf8b7040e4733805b3c5d9ca98fb7.pdf
- National Standards Information Public Service Platform, national standard query (GB/T 20234.2-2015 for the AC charging coupler is current; GB/T 20234.1-2023, GB/T 20234.3-2023 and GB/T 20234.4-2023 are current, issued 2023-09-07)：https://openstd.samr.gov.cn/bzgk/gb/std_list_type?p.p2=20234
- China Quality News, "What EV charging interface standards are there around the world?" (2025-06-12; an AC charging connector has 7 contacts — besides the phase conductors, the neutral and the earth there are the two signal contacts CC and CP; the GB/T AC connector uses a male connector and a female vehicle inlet, with CC/CP charging confirmation and control pilot signals)：https://www.cqn.com.cn/auto/content/2025-06/12/content_9109795.htm
- Shenzhen VMAX New Energy (Group) Co., Ltd., "2025 Annual Report Summary" (2026-04-16; quoting NE Times data: of China's NEV on-board power supply (OBC) installations in full-year 2025, 2-in-1 (OBC+DC/DC) and 3-in-1 (OBC+DC/DC+PDU) power modules together accounted for 59.49%)：http://epaper.zqrb.cn/html/2026-04/16/content_1232077.htm
- CCTV.com, "China's charging posts pass 21.95 million, with ten million added in two years in a triple jump" (2026-05-22, National Energy Administration data; as of the end of April 2026 there were 21.955 million charging guns nationwide — 4.907 million public and 17.048 million private — with public charging posts rated at a total of about 237 million kW and an average power of about 48.38kW)：https://auto.cctv.com/2026/05/22/ARTILWZ2DgOXG9P07xRsPpDW260522.shtml
- National Energy Administration, "Charging facility data for August 2026" (2026-09-23, based on membership-reported data of the China Electric Vehicle Charging Infrastructure Promotion Alliance / EVCIPA; as of the end of August 2026 there were 24.223 million charging facilities (guns) nationwide, up 39.6% year on year — 5.160 million public and 19.063 million private — with public charging posts rated at a total of 262 million kW)：https://www.nea.gov.cn/20260923/e63286a4c4174cf69bc13a772ae72d5f/c.html
