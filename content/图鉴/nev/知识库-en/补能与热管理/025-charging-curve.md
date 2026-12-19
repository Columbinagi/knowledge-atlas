## 025. Charging Curve & C-Rate

- id: `charging-curve`
- 分类: `c25`

### 你可能会说

> "On the same charger some cars are done in half an hour and others take over an hour; the marketing says a peak of 250 kW, but watching the screen I see two hundred plus only for the first little while and then it drops all the way down — how should 'how fast it charges' be compared to be fair?"

### 是什么

The charging curve is the relationship of "how charging power changes with SOC (state of charge) and temperature"; C-rate is charging current normalized against battery capacity, with 1C meaning filling the battery in 1 hour at an ideal constant current. Together the two answer one question: how much current the same battery can accept at different states of charge and different temperatures — so "is it fast" is never something one power figure can settle, and it is comparable only when the start and end state of charge and the time taken come with it.

### 详解

- Power is not "poured in" by the charger but "asked for" by the BMS according to what the battery can accept: in DC fast charging the charger receives in real time the target voltage and target current the BMS sends and adjusts its output accordingly, a demand chain defined in GB/T 27930-2015; the charger's maximum output capability is only the ceiling. So the shape of the curve is decided first by the battery's charge acceptance and only then trimmed by the limits of vehicle and charger.
- Power falling with SOC comes down to the anode's room for lithium intercalation and to polarization: on charge, lithium ions have to leave the cathode material, cross the electrolyte and the interface, and intercalate into the anode material. At low SOC the anode has plenty of vacant sites and intercalation is easy; as SOC rises the vacancies thin out, the concentration difference across the interface and in the electrolyte (polarization) grows, and the same current pushes the terminal voltage up to the ceiling earlier. Keep forcing current in and the surplus reduces lithium into metallic lithium on the anode surface (lithium plating) and makes extra heat, which both damages life and carries safety risk. So charging runs in two stages — in the constant-current (CC) stage the current is fixed and the voltage climbs, and after the cut-off voltage is reached it moves to the constant-voltage (CV) stage, where the current tapers and power falls with it.
- Typical shape (schematic; the maker's calibration decides the real one): at low SOC power first climbs (limited by charger or car; at very low SOC polarization is also on the high side, so it may start low and rise later) → a constant-power plateau → after some SOC knee, power steps down, with the common knee falling between 50% and 80% SOC and a faster fall after 80%. This shape changes with the cell's chemistry, temperature, cell design and age — the same car on different chargers, and the same charger with different cars, all give different curves.
- C-rate normalizes current against capacity: C-rate = charging current (A) ÷ rated capacity (Ah), and it can also be approximated as C-rate ≈ charging power (kW) ÷ battery energy (kWh); at an ideal constant current 1C is 1 hour, 2C is 30 minutes and 4C is 15 minutes to full. It is an intensity, not a speed — the same 1C is a completely different current for a 50 Ah cell and for a 280 Ah cell. And comparing speed still requires the three elements of the basis: start SOC, end SOC and time taken. Saying only "peak 250 kW" leaves out that it holds for a very short stretch; saying only "400 km in 5 minutes" uses the range basis, which depends on vehicle mass, drag and energy consumption and is not the same as the energy basis. GB 38031-2025 is what writes "20% SOC to 80% SOC in no more than 15 minutes" into the line that defines a fast-charging battery.
- Low temperature takes another discount: in the cold the electrolyte turns more viscous and interfacial impedance and solid-phase diffusion (lithium ions diffusing inside the electrode particles) slow down, internal resistance rises and polarization worsens, and lithium plates out as metal before it can intercalate into the anode. The BMS therefore limits current of its own accord, the whole curve shifts down and the knee comes earlier — "it charges slowly in winter" is often a current-limiting strategy at work, not merely a charger that is not powerful enough. A workable answer is to preheat the battery before charging (see [[cold-weather-strategy]]).
- Boundaries: the power ceiling is set by the lowest of the three — charger, car and battery — and belongs to [[dc-fast-charging]]; plugging in, handshaking and negotiating the maximum current belong to [[charging-protocol]]; the grid side of megawatt flash charging and its storage buffer belong to [[megawatt-charging]]; what fast charging costs in cycle life belongs to [[battery-degradation]]; the temperature window and "preheat before charging in the cold" belong to [[temp-window]] and [[cold-weather-strategy]]; keeping the battery at an acceptable temperature belongs to [[thermal-management]]. This entry covers only how power varies with SOC and temperature below the ceiling, and how the basis should be stated.

### 先知道

- DC Fast Charging（见 [[dc-fast-charging]]）
- Battery Management System（见 [[bms]]）
- Battery & Voltage Platform（见 [[battery-voltage]]）

### 别名

charging curve、fast-charging curve、charge C-rate、C-rate、C rate

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: SOC on the x axis from 0 to 100 percent, relative charging power on the y axis; the solid line is the room-temperature shape — a ramp, a constant-power plateau, then a knee and stepwise power reduction; the dashed line is the cold shape, shifted down with an earlier knee."><defs><marker id="mk-charging-curve-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-charging-curve-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-charging-curve-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-charging-curve-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-charging-curve-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-charging-curve-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="52" y1="178" x2="52" y2="40" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-charging-curve-t3)"/><line x1="52" y1="178" x2="374" y2="178" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-charging-curve-t3)"/><text x="52" y="32" font-size="12" text-anchor="middle" fill="var(--text-3)">Power</text><text x="378" y="214" font-size="12" fill="var(--text-3)">SOC</text><text x="52" y="196" font-size="12" text-anchor="middle" fill="var(--text-3)">0</text><text x="208" y="196" font-size="12" text-anchor="middle" fill="var(--text-3)">50%</text><text x="372" y="196" font-size="12" text-anchor="middle" fill="var(--text-3)">100%</text><polyline points="52,178 60,150 76,110 92,80 110,70 186,70 186,88 224,88 224,104 262,104 262,118 302,118 302,132 340,132 340,142 372,142" fill="none" stroke="var(--brand)" stroke-width="2"/><polyline points="52,178 60,170 78,150 96,128 112,112 150,110 168,110 168,124 202,124 202,136 238,136 238,146 278,146 278,154 318,154 318,160 372,160" fill="none" stroke="var(--text-3)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="176" y="64" font-size="12" fill="var(--brand)">Room temp</text><text x="176" y="104" font-size="12" fill="var(--text-3)">Cold</text></g></svg>
```

### 一句话

The charging curve says how much power the same battery can still accept at different states of charge and different temperatures — the peak is only one short stretch of it, and comparing speed only holds when it comes down to "from which state of charge to which, and how long it took".

### 演示注解


Figure note: Curve view — solid is room temperature, dashed is cold; power steps down after the plateau knee.

The diagram shows a typical shape: the plateau height, the knee position and how much low temperature subtracts are all calibrated by the maker and vary with the cell chemistry, temperature, battery age and the charger's output capability, so the figure does not stand for the values of any particular model; the vertical axis shows relative power only; the cold dashed line shows only the trend "shifts down as a whole, knee earlier" and does not mean every model is discounted by the same ratio. The reference for the three elements of the basis is the initial SOC and the final SOC recorded by GB/T 27930-2015 in the end-of-charging stage, together with the cumulative charging time given in the charger's statistics message; the regulatory line that defines a fast-charging battery (20% to 80% in no more than 15 minutes) is in GB 38031-2025.

The original in-figure labels for the ramp, plateau and knee, and the note on the three elements of the basis, moved into this note and the body: comparing charging speed requires the start SOC, the end SOC and the time together.

### 主线位置

当前: 2

标题: Where this term sits in the "Charging & Thermal" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the electricity gets in —— AC slow charging, DC fast charging and connectors & protocols
2. How fast and how long —— charging curves and ultra-fast charging
3. Another way to recharge —— battery swap and vehicle-grid interaction
4. How the heat is managed —— vehicle thermal management and its loops
5. Where heat comes from and where it goes —— heat pumps, heat borrowing and winter range
6. How heat is kept out of trouble —— vehicle thermal safety and thermal-runaway protection

### 正文分点

#### Why power falls as the battery fills

Many people think of charging as pouring water into a bucket: as long as the bucket is not full you can keep pouring at the same flow. A lithium-ion battery is not that kind of container — its "inlet" narrows as the level rises. Charging is in essence lithium ions leaving the cathode material, crossing the electrolyte and the interface film on the electrode surface, and intercalating into the anode material — whether that process completes smoothly depends on how much room is left in the anode for intercalation and on whether the ions move fast enough through the electrolyte and across the interface. At low SOC the anode has plenty of vacant sites and ions go in easily; the higher the SOC, the fewer the vacancies, the greater the ion concentration difference across the interface, and the higher the terminal voltage needed to push the same current — that extra voltage is polarization.

A terminal voltage pushed higher runs into the battery's ceiling first. The charging cut-off voltage is fixed by the chemistry (see [[battery-voltage]]), and once the terminal voltage touches it, charging must switch from constant current to constant voltage: the voltage stays put, the current decays naturally as the battery fills, and since power is voltage times current, power falls with it. This is not the charging strategy being lazy; it is keeping the consequences of "keep pouring" outside the door — if a large current is still forced in when the terminal voltage is full and the anode has almost no vacancies left, the lithium ions cannot intercalate in time and are reduced to metallic lithium on the anode surface, which is called lithium plating: it consumes cyclable lithium and takes capacity away irreversibly, and it can also grow dendrites (metallic lithium crystals reaching out like branches) that raise the risk of an internal short circuit (for the cost and the consequences see [[battery-degradation]] and [[thermal-runaway]]).

So a charging curve is essentially a drawing of where the safety boundaries are: use as much current as possible inside the boundary, and give way as soon as one is approached. Behind every stretch of the curve, some boundary has been reached first — it may be the terminal voltage ceiling, the anode's intercalation rate, or the temperature and the ability to shed heat.

#### Three stretches of one curve: ramp-up, plateau, knee

A typical curve can be roughly divided into three stretches. At the very front, the low-SOC stretch, power climbs: this stretch is often not the battery refusing but one of the two ends not opening up — the charger's output has to ramp, the car side has to establish closed-loop control, and at very low SOC polarization itself is on the high side, so the real curve often starts low and rises, a slope rather than hitting the top at once. In the middle is the constant-power plateau: the anode has plenty of vacancies, polarization is low, the battery's acceptance is at its strongest, and both charger and car can give full output, so power is held on a fairly high plateau.

After the plateau come the knee and the tapering stretch. As SOC keeps rising, the terminal voltage approaches the ceiling and polarization grows; the BMS begins stepping the target current down and power falls all the way, usually faster after 80% (many fast-charge figures are quoted only up to 80%, and this is why). Where the knee falls is not fixed: commonly between 50% and 80% SOC, decided by the cell design and the maker's calibration.

The word "typical" has to be stressed: the curve is not an inherent property of the car. The same car on a charger of lower power or one sharing its load will have its plateau pushed down or lose it altogether; the same charger with different cars gives different knee positions and slopes, because battery capacity, voltage platform and thermal management differ; add temperature and battery ageing on top and the same car can produce different curves in different weather and at different ages. Any curve that is drawn is the result of one combination: this car, this charger, this temperature.

#### C-rate and the "three elements of the basis"

C-rate is the ruler the industry uses to normalize current: C-rate equals charging current divided by the battery's rated capacity (Ah), and in engineering it can also be approximated as charging power (kW) divided by battery energy (kWh). At an ideal constant current, 1C means full in 1 hour, 2C in 30 minutes and 4C in 15 minutes. It is useful because it converts "how large a current" into "how hard that is for this battery" — 5C may be the limit for a small battery and easy for a large one, and comparing amperes directly means nothing. The 4C and 10C in makers' marketing are exactly this normalized intensity.

But C-rate describes how hard the current is at one instant, not how long it takes to fill. A truly comparable recharging basis has to carry three quantities at once: start SOC, end SOC and time taken. Without the start and end state of charge, a time means nothing (5% to 50% and 50% to 80% are two different things); without the time, a power figure means nothing either (peak power may hold for only tens of seconds). For example, the "600 km of range from 10 minutes of charging" that makers like to quote is a range basis: it depends on vehicle mass, drag and energy consumption and cannot be converted straight into an energy basis; whereas a formulation such as "at -20℃, SOC from 20% to 80% in 24 minutes" gives both the temperature and the start and end state of charge, and is a basis that can be compared across cars (see the maker's release in the sources). The regulatory side uses the same basis: GB 38031-2025 defines a fast-charging battery as one that goes from 20% SOC to 80% SOC in no more than 15 minutes in total.

Conversely, when you see any fast-charging claim, the first thing to ask is which basis it uses: peak power or average power, a state-of-charge interval or a driving range, at what test temperature, with a charger of what power. Drawing a conclusion without aligning the basis is the most common mistake on this line.

#### The temperature dimension: the cold discount and preheating

Temperature is the curve's second independent variable. In the cold the electrolyte becomes more viscous and its ionic conductivity drops, the interface film impedance and the charge-transfer impedance rise, and solid-phase diffusion of lithium ions inside the cathode and anode materials also slows, with the result that internal resistance grows and polarization worsens: the same current produces a larger voltage offset in the cold, the terminal voltage touches the ceiling earlier and the current allowed is smaller. More critically, intercalation on the anode side slows down, so if the current is kept at its room-temperature value the lithium cannot get in in time and plates out as metallic lithium on the anode surface, causing irreversible capacity loss and even safety risk. So preheating the battery before fast charging in the cold is not about "putting charge back" but about bringing the battery back into a temperature range where it can safely accept a large current, which lifts the whole curve and moves the knee later (for the preheating and winter-range accounts see [[cold-weather-strategy]] and [[temp-window]]).

The makers' cold-weather figures confirm the trend: a battery that does "600 km of range from 10 minutes of charging" at room temperature needs about 24 minutes to go from 20% to 80% at -20℃ — longer, but still within a usable range, and it rests precisely on the low-temperature charging strategy and preheating. Looked at the other way, if the plug goes in without preheating, many cars first charge at a small current to warm the battery as it charges and only raise power once the temperature is up; what the user sees on the screen is "the first few minutes are especially slow". The same car being slower in winter than in summer is often exactly this preheating time.

Temperature does not only bring cold-weather problems. High temperature also forces current limiting: when the ambient or battery temperature is too high, the BMS lowers the permitted power to prevent overheating and accelerated ageing. Holding the battery inside an acceptable temperature window is the precondition for the curve to stay on its plateau, and that job belongs to the thermal management system (see [[thermal-management]]).

### 使用场景

**什么时候用**

- When comparing how quickly two cars recharge, align the basis first: the same SOC interval, the same test temperature and chargers of the same power, and only then compare the time taken — that is when the conclusion holds

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Comparing recharge speed</span><span class="mk-tag blue">Same SOC interval · temperature · charger power</span></div><div class="mk-row between"><span>Conclusion</span><span class="mk-tag gray">Look at the time, not the peak</span></div></div>
```

- When a promo page says "X minutes" or "X km", first judge whether it gives an energy basis or a range basis, then decide whether it can be compared across cars

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"600 km from 10 minutes"</span><span class="mk-tag gray">Range basis · varies with consumption</span></div><div class="mk-row between"><span>"20% → 80% in 24 minutes"</span><span class="mk-tag blue">Energy basis · comparable</span></div></div>
```

**什么时候不用**

- Do not take peak power for recharge speed: the peak holds only for the highest short stretch of the curve, and what really decides the experience is how high the plateau is and how late the knee comes

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Peak 250 kW = fast charging</span><span>holds only a short stretch</span></div><div class="mk-row between"><span class="mk-tag gray">Plateau height</span><span class="mk-tag gray">Knee position</span></div></div>
```

- Do not take one charger's peak power for the car's charging capability: the same charger with different cars, and the same car on different chargers, give different curves

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"This charger does 250 kW"</span><span class="mk-tag red">≠ every car takes it all</span></div><div class="mk-row between"><span class="mk-tag gray">The charger's ceiling</span><span class="mk-tag gray">The car's acceptance</span></div></div>
```

### 容易混淆

- vs **Peak power and average power**：peak power is the highest point on the curve and may hold for only tens of seconds; the recharge speed a user actually feels is closer to the average power over the whole session. Comparing peaks is like judging a long-distance runner by a 100 m sprint — the same "250 kW" on different cars, with different plateau lengths and knee positions, can mean very different times in practice.
- vs **Charging power and C-rate**：power (kW) is an absolute quantity while C-rate is an intensity normalized against battery capacity. The same 250 kW is 5C on a small 50 kWh battery and 2.5C on a large 100 kWh one — completely different in how hard it is on the battery. The 4C and 10C in marketing refer to C-rate, not power.
- vs **Limits of the car and limits of the charger**：the curve is trimmed by both ends together. If the peak will not come up, it may be that the charger is not powerful enough, or that the car's voltage platform or the battery's acceptance is not enough, or simply that the battery temperature is not there yet — when charging is slow, work out first which stretch is limiting, and do not attribute it to the charger or the car in every case.
- vs **Range basis and energy basis**："400 km of range from 10 minutes of charging" is a range basis that varies with vehicle mass, drag, energy consumption and driving cycle, and cannot be compared directly between cars; "30%→80% in 18 minutes" is an energy basis that contains the start and end state of charge and the time taken, and is the form that can be compared across cars. The two cannot be mixed, nor converted into "which is faster".

### 选择题

Two owners compare fast charging. A says: "My car peaks at 250 kW, so it is faster than your 180 kW one." B's car has a flatter charging plateau and a later knee. Which of the following statements is correct?

- A. A is certainly faster — a car with a higher peak power has higher power across the whole charging session
- B. Peak power corresponds only to one short stretch at the top of the curve and cannot stand for the whole session; comparing speed requires aligning start and end SOC, temperature and charger power and then looking at the time taken — a car with a higher plateau and a later knee can well overtake in the middle stretch
- C. As long as both cars plug into the same charger their charging curves are the same, so comparing peak power is enough

答案: B

解析: Peak power is only one point on the curve: it says neither how long the plateau lasts nor when the knee comes. The real recharge speed is decided by the whole curve — if the plateau of the 180 kW car is flatter and it only tapers at a higher SOC, while the 250 kW car flashes its peak briefly and then drops away, the former may well be faster over the same SOC interval, with a shorter time. A takes the peak for the performance of the whole session, the most typical misreading on this line; C confuses charger with car — one charger with different cars, and one car on different chargers, give different curves, and the curve is the joint result of car, charger and temperature, not something the charger decides on its own.

### 告诉 AI

Please explain "charging curve and C-rate" as one causal chain, not a table of parameters. The first layer is why power changes: charging works by lithium ions leaving the cathode, crossing the electrolyte and the interface and intercalating into the anode; at high SOC the anode's room for intercalation shrinks and polarization grows, the terminal voltage touches its ceiling earlier, so charging moves from constant current (CC) to constant voltage (CV), the current tapers and power falls; forcing current in regardless plates lithium on the anode and makes extra heat, so cutting the current is protection rather than a defect. The second layer is the shape of the curve: a climb at low SOC, a constant-power plateau, and a step-down after some SOC knee (commonly between 50% and 80% SOC), and always state that this is a typical shape, decided in practice by the maker's calibration and varying with cell chemistry, temperature, ageing and the charger's output capability. The third layer is the basis: C-rate equals current divided by rated capacity and can be approximated as power divided by battery energy, with 1C being 1 hour and 4C 15 minutes; but it describes instantaneous intensity, and comparing how fast a car recharges requires giving start SOC, end SOC and time taken together — GB 38031-2025 defines a fast-charging battery precisely as one that goes from 20% SOC to 80% SOC in no more than 15 minutes in total. The fourth layer is temperature: in the cold internal resistance and polarization grow and the risk of lithium plating rises, the BMS limits current of its own accord, the whole curve shifts down and the knee comes earlier, and the answer is to preheat before charging. Whenever specific figures are cited, carry a time anchor and the basis of the vehicle or battery (for example the maker's release in a given year, for a given model, at a given temperature); where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average; write no investment advice and do not predict which route will win.

### 接下来学什么

- [[megawatt-charging]] —— following the thread: what pushing the peak further up to the megawatt class means for the charger, the grid and storage
- [[thermal-management]] —— for contrast: how long the curve can stay on a high-power plateau depends on how high a temperature thermal management holds the battery at
- [[battery-degradation]] —— further reading: why "charging fast" has to be paid for in cycle life

### 来源

- Reference manual for the national-standard charging communication protocol (GB/T 27930-2015, "Communication protocol between off-board conductive chargers for electric vehicles and battery management systems"; the overall charging flow has six stages — physical connection completed, low-voltage auxiliary power-up, charging handshake, charging parameter configuration, charging, and end of charging; during the charging stage the BMS sends the charging demand and status in real time in BCL／BCS messages while the charger reports its output in CCS messages; in the end-of-charging stage the BMS statistics message contains the initial SOC and the final SOC and the charger statistics message contains the cumulative charging time; a message timeout is judged at 5 s)：https://www.canfd.net/gbt27930.html
- People's Daily, "New national standard helps upgrade the safety of the traction battery industry" (2026-07-13; GB 38031—2025 took effect on 2026-07-01 and adds a safety test after fast-charging cycles: for cells whose total charging time from 20% SOC to 80% SOC is no more than 15 minutes, it requires passing an external short-circuit test after 300 fast-charge cycles, with no fire and no explosion)：https://paper.people.com.cn/zgnyb/pc/content/202607/13/content_30169126.html
- CNR carrying China Consumer News, "'No fire, no explosion' becomes a hard indicator for traction batteries" (2025-05-09; GB 38031—2025 was organized by the Ministry of Industry and Information Technology, approved and published on 2025-03-28 and takes effect from 2026-07-01, with safety after fast-charging cycles one of the newly added or substantially revised items)：https://www.cnr.cn/2013qcpd/yc/20250509/t20250509_527163755.shtml
- CATL website, "CATL launches Shenxing PLUS, the world's first 1,000 km-range 4C ultra-fast-charging LFP battery" (2024-04-25; 4C ultra-fast charging, 600 km of range from 10 minutes of charging and a system energy density of 205 Wh/kg, all on the maker's basis)：https://www.catl.com/news/7945.html
- BYD website, "BYD Super e-Platform: megawatt flash charging brings oil-and-electricity parity in speed" (2025-03-17; full-domain 1,000 V architecture, 1,000 A charging current, 10C charging rate, 1,000 kW peak power and "400 km of range from 5 minutes of flash charging", all on the maker's launch-event basis)：https://byd.com/cn/news/2025/detail567
- Tesla China Supercharging support page (V3 Superchargers reach a peak power of 250 kW, and at peak power add up to about 250 km of range in 15 minutes; the official note says charging power depends on battery pack size and age, state of charge, ambient temperature and vehicle configuration, and that the charging speed slows as the battery fills, so a full charge takes noticeably longer than charging to 80%)：https://tesla.cn/support/charging/supercharger
- New Energy Progress, "Research progress on low-temperature heating strategies for lithium-ion traction batteries" (2023; in the cold the electrolyte becomes more viscous and its conductivity drops, the interface film impedance and the charge-transfer impedance rise, and the migration rate of lithium ions in the active material falls, so electrode polarization worsens and charge and discharge capacity shrink; low-temperature charging can cause lithium plating and deposition and irreversible damage, hence the need for low-temperature heating)：http://www.xnyjz.giec.ac.cn/CN/Y2023/V11/I1/85
- Xinhua Net, "From RMB 199,000, the battery-electric and range-extender versions of the Exeed Sterra ET open for pre-sale" (2024-04-15; fitted with CATL's Shenxing ultra-fast-charging battery, with a charging peak power of 420 kW and 475 km of range from 11.5 minutes of charging; at -20℃, SOC from 20% to 80% takes 24 minutes, all on the maker's basis)：https://www.xinhuanet.com/auto/20240416/5f10f8ce96064455a6d73f4d599084a1/c.html
