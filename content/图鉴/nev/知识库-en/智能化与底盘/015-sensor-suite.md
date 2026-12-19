## 015. Perception Sensors

- id: `sensor-suite`
- 分类: `c29`

### 你可能会说

> "The brochure throws in cameras, lidar and 4D radar — isn't fitting all that just a tax on the gullible? And what exactly is the difference between a camera-only setup and a full radar suite?"

### 是什么

Perception hardware is the "eyes and ears" of a driver assistance system: cameras capture visible-light pixels, millimeter-wave radar receives electromagnetic echoes (Doppler speed measurement), lidar measures the flight time of laser light, and ultrasonic radar listens for sound-wave echoes — the four sensor classes measure different physical quantities and each has its own blind spots. Multi-sensor fusion is not about piling on hardware; it is about letting one sensor's weakness be covered by another: a camera understands semantics but fears darkness and backlight, millimeter-wave radar is stable in all weather but coarse in resolution, lidar is geometrically precise but attenuated by rain and fog, and ultrasonic covers only the near field. Behind fusion and redundancy lies a safety logic: if any one sensor fails, the system must still be able to operate safely.

### 详解

- The camera is the only sensor that gives "semantics": lane markings, traffic lights, traffic signs and the drivable area are information that has to be "understood", and only vision can do it. The price is sensitivity to light and weather — night, backlight, rain and fog, and the light-and-dark alternation of tunnels all pull its reliability down. In fitting counts, high-level setups commonly carry 8–13 of them (front, side, surround-view and rear; configurations differ by maker, industry-statistics basis), making cameras the most numerous class.
- Millimeter-wave radar measures the echo of electromagnetic waves: its killer features are direct speed measurement (the Doppler effect) and all-weather robustness — rain, fog and night barely affect it — while its weakness is low angular resolution, meaning it can see "there is a reflector ahead" but cannot make out what it is. 4D imaging radar adds a height dimension and a denser antenna array on top of the conventional design, bringing point-cloud density close to that of a low-channel-count lidar, and it is often used to cover millimeter-wave radar's "cannot see clearly" weakness.
- Lidar actively emits laser light to measure distance; its point cloud is geometrically precise and it reproduces the shape of static objects and irregular obstacles best; the price is attenuation in rain and fog and a higher cost than the other classes. The price trajectory has been the main thread of the landscape shift over the past year or two: on the industry research-report basis it has come down from the thousands-of-dollars level of earlier years to the "200 US dollar era" (2026, Sinolink Securities and other research reports, not an official unified figure), and in 2025 about 11% of China's passenger cars were fitted with lidar at the factory (Gaogong Intelligent Automobile Research Institute basis, published January 2026) — it has come down from a fixture exclusive to models above RMB 300,000 to the brochure of RMB 100,000-class models.
- Ultrasonic radar is the cheapest and the most short-sighted: its range is usually only a few meters and its job is parking and low-speed proximity — the ring of probes around the body (commonly 8–12 of them) is this sensor. Its physical quantity is the sound-wave echo; the precision is enough for the near field and it is completely helpless at distance.
- The two technology routes diverge over "whether to have lidar": the vision-only route (represented by Tesla, which dropped millimeter-wave radar in North America from 2021) holds that roads are designed for visually driven beings and that semantics matter most, so it covers physical blind spots with algorithms and data volume; the multi-sensor fusion route (the mainstream in China) holds that every single sensor has physical blind spots and that safety has to rest on heterogeneous redundancy. Both routes hold up, and the difference is whether one is willing to trade "algorithmic difficulty" or "hardware cost" for the safety boundary — it is not a criterion of advanced versus backward.
- Fusion in one sentence: align observations from different sensors at different moments into one spatio-temporal coordinate frame and only then judge (early fusion merges at the feature layer, late fusion at the object layer). More fundamental than fusion is redundancy: horizontal redundancy (several sensors of the same class backing each other up) plus vertical redundancy (heterogeneous ones complementing each other) together aim at keeping the system in a safe state or bringing it to a safe stop if any sensor fails, is fouled or is spoofed.
- Boundaries: sensors answer only "what can be seen" — how the data becomes driving decisions belongs to [[adas-algorithm]] (755) and the classification and responsibility framework to [[adas-levels]] (745); how ultrasonic sensors and surround-view cameras are used in parking scenarios belongs to [[intelligent-parking]] (800); and the DMS camera that monitors driver state inside the cabin is a different matter, belonging to [[smart-cockpit]] (760).

### 先知道

- ADAS Levels（见 [[adas-levels]]）
- Vehicle Safety（见 [[vehicle-safety]]）

### 别名

perception hardware、in-vehicle sensors、automated driving sensors、sensor suite

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic view, car seen from above with the nose up: the camera reads the road ahead, corner millimeter-wave radars sweep the sides, the roof lidar covers all around, and ultrasonic sensors cover the near field at both ends; dashed outlines are indicative coverage."><defs><marker id="mk-sensor-suite-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-sensor-suite-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-sensor-suite-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-sensor-suite-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-sensor-suite-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-sensor-suite-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M164,48 L236,48 Q260,48 260,72 L260,164 Q260,188 236,188 L164,188 Q140,188 140,164 L140,72 Q140,48 164,48 Z" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.4"/><line x1="146" y1="84" x2="254" y2="84" stroke="var(--border)" stroke-width="1.2"/><line x1="146" y1="158" x2="254" y2="158" stroke="var(--border)" stroke-width="1.2"/><circle cx="200" cy="112" r="68" fill="none" stroke="var(--green)" stroke-width="1.4" stroke-dasharray="2 6"/><path d="M194,62 L206,62 L216,24 L184,24 Z" fill="none" stroke="var(--brand)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M150,64 L100,40 L100,88 Z" fill="none" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M250,64 L300,40 L300,88 Z" fill="none" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="162" cy="47" r="10" fill="none" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="2 4"/><circle cx="238" cy="47" r="10" fill="none" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="2 4"/><circle cx="176" cy="186" r="10" fill="none" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="2 4"/><circle cx="224" cy="186" r="10" fill="none" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="2 4"/><circle cx="200" cy="68" r="4.5" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><circle cx="152" cy="64" r="4" fill="var(--orange)" stroke="var(--orange)" stroke-width="1.6"/><circle cx="248" cy="64" r="4" fill="var(--orange)" stroke="var(--orange)" stroke-width="1.6"/><circle cx="200" cy="112" r="5" fill="var(--green)" stroke="var(--green)" stroke-width="1.6"/><circle cx="162" cy="47" r="3" fill="var(--purple)" stroke="var(--purple)" stroke-width="1.6"/><circle cx="238" cy="47" r="3" fill="var(--purple)" stroke="var(--purple)" stroke-width="1.6"/><circle cx="176" cy="186" r="3" fill="var(--purple)" stroke="var(--purple)" stroke-width="1.6"/><circle cx="224" cy="186" r="3" fill="var(--purple)" stroke="var(--purple)" stroke-width="1.6"/><line x1="238" y1="22" x2="204" y2="64" stroke="var(--text-3)" stroke-width="1"/><line x1="82" y1="36" x2="148" y2="62" stroke="var(--text-3)" stroke-width="1"/><line x1="70" y1="146" x2="195" y2="112" stroke="var(--text-3)" stroke-width="1"/><line x1="308" y1="184" x2="227" y2="185" stroke="var(--text-3)" stroke-width="1"/><text x="240" y="18" fill="var(--brand)">Camera</text><text x="14" y="30" fill="var(--orange)">Radar</text><text x="16" y="150" fill="var(--green)">Lidar</text><text x="310" y="186" fill="var(--purple)">Ultrasonic</text></g></svg>
```

### 一句话

The four perception sensor classes each measure one physical quantity and their blind spots are offset from one another: the camera understands semantics but fears darkness and fog, millimeter-wave radar is stable in all weather but sees unclearly, lidar is geometrically precise but attenuated by rain and fog and the most expensive, and ultrasonic covers only the near field — fusion is not about piling on hardware but about making the weaknesses complement each other and staying safe if any one of them fails.

### 演示注解


Figure note: Orthographic view — the car seen from above, nose up; four sensor classes each watch one field.

Diagram: the new figure is an orthographic view of the car from above, nose up, and answers only "who watches where": the camera reads the road ahead, corner millimeter-wave radars sweep the sides, the roof lidar covers all around, and ultrasonic sensors cover the near field at both bumpers. Each class has one colour; the dashed outlines indicate coverage only, not a measured field of view or range.

Removed from the old figure: the four rows of capability bars (range, bad weather, semantic understanding, geometric ranging) and the "bar length means relative strength only" qualifier are no longer drawn; the strengths and the blind spots each class fills are in the body points and the confusable section.

Original note kept: within one sensor class, range and point-cloud density differ widely between models. The cost column is not drawn — lidar is coming down from the thousands-of-dollars level toward the "200 US dollar era" (2026 research-report basis) and 4D millimeter-wave radar sits at roughly the RMB 1,000 level (industry basis); cost changes fast with time, so re-check before citing it.

### 主线位置

当前: 2

标题: Where this term sits in the "ADAS & Chassis" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Who is responsible —— ADAS levels and the responsibility divide
2. What it sees with and how it thinks —— perception hardware and decision algorithms
3. How it interacts —— smart cockpit and the vehicle-OS ecosystem
4. How it executes —— steer-by-wire and brake-by-wire
5. Suspension and the chassis domain —— how firmness and height are adjusted, and who coordinates them
6. Feel and noise —— chassis tuning and vehicle NVH
7. The parking loop —— the scenario where perception plus by-wire closes most easily

### 正文分点

#### Each sensor measures one physical quantity

The first step to reading perception hardware is to ask "what physical quantity does it measure". A camera measures visible-light pixels, so only it can read lane markings, traffic lights and traffic signs — the road system was designed for beings that can see. Millimeter-wave radar emits electromagnetic waves at millimeter wavelengths and measures speed directly from the Doppler shift of the echo; the speed information does not have to wait for a two-frame comparison, which is why it is irreplaceable in adaptive cruise. Lidar emits near-infrared laser light and records the round-trip flight time of photons, producing a 3D point cloud at centimeter accuracy. Ultrasonic measures the sound-wave echo: good enough within a few meters, and beyond that it hears nothing. The difference in physical quantity makes their capability boundaries innate — no matter how strong the algorithm, it cannot make a camera pick out a truck a hundred meters away in thick fog.

#### Blind spots that complement each other: the safety logic of fusion and redundancy

Each sensor's weakness happens to be another class's strength: the camera fears darkness and backlight, while millimeter-wave radar and lidar both emit actively and are unaffected by lighting; millimeter-wave has coarse resolution and cannot make out shapes, while lidar's point cloud is exactly what is good at reproducing geometry; lidar is attenuated by rain and fog, while millimeter-wave stays stable in all weather. Fusion means aligning their observations into the same spatio-temporal coordinates before judging — early fusion merges at the network feature layer and late fusion at the object layer, each with its own trade-offs. A more fundamental requirement than fusion is redundancy: perception is the first link in the safety chain, and if any sensor fails, is fouled or is spoofed, the system must still hold a safe state or come to a safe stop — which is the root reason high-level driver assistance "cannot rely on a single pair of eyes".

This safety logic is not each maker's own invention; it rests on two standards. ISO 26262-2018 "Road vehicles — Functional safety" governs "after a sensor or controller has failed": the perception chain has to hang under the vehicle-level safety goals and its ASIL (Automotive Safety Integrity Level, tiers A to D with D the strictest) is set by the consequence of failure, and any single-point failure must lead to a degraded mode or a safe stop. ISO 21448:2022 "Road vehicles — Safety of the intended functionality" governs "nothing has failed but performance is not enough": triggering conditions such as backlight, thick fog and irregular obstacles have to be enumerated at design time and covered by validation with a scenario library. China's counterpart is GB/T 34590-2022 "Road vehicles — Functional safety", and the framework for grades and the ODD comes from GB/T 40429-2021 "Taxonomy of driving automation for vehicles" — whether a sensor's capability is sufficient is ultimately judged inside these frameworks.

Field criteria follow from the same logic. A typical failure: one forward camera is covered by mud or insect remains. The symptom is a collapse in image confidence, especially at night; the criterion is that the number of associated targets from that channel drops sharply within a few frames while the other sensors still produce normal points — at that point the system should down-weight that channel, degrade according to the ODD and prompt for cleaning on the HMI, rather than keep deciding on fouled data. Immediate action is to wipe the lens and check the washer nozzle; prevention is to inspect the lens coating and the wiper/washer system at the mileage interval. The same pattern shows up with frost on a lidar window (overall return intensity rises and the drivable area suddenly empties) and with millimeter-wave radar disturbed by metallic window film (more false alarms on static targets); in both cases the criterion is "the statistical signature of one channel jumps while the other channels disagree".

#### Two routes: vision-only and multi-sensor fusion

Whether to have lidar is the biggest route split in driver assistance. The logic of the vision-only route (represented by Tesla, which dropped millimeter-wave radar in North America from 2021): road information is visual in essence, a camera comes closest to how a human driver sees the world, and rather than reconciling several sensors it is better to put all the compute and data behind vision — feed the long tail of scenarios with enormous amounts of data. The logic of the multi-sensor fusion route (the mainstream in China): safety cannot be bet on a single physical quantity, the physical blind spots of heterogeneous sensors must back each other up, and hardware redundancy is a more direct safety cushion. Both routes have been validated in production, and the difference is whether one trades "algorithmic and data difficulty" or "hardware and integration cost" for the safety boundary — so "does it have lidar" is not a criterion of advanced versus backward; it answers which route a car belongs to.

#### Falling costs are rewriting the spec sheet

Sensor fitting counts change fast with cost: lidar has come down from the tens-of-thousands-of-dollars level of earlier years to the "200 US dollar era" on the industry research-report basis (2026), about 11% of China's passenger cars were fitted with it at the factory in 2025, and it has already appeared in the brochures of RMB 100,000-class models (Gaogong Intelligent Automobile Research Institute basis, published January 2026); 4D imaging radar sits at roughly the RMB 1,000 level and covers conventional millimeter-wave radar's resolution weakness with a denser array, shifting its relationship with lidar from "substitution" to "complementary coexistence". A basis reminder for reading spec sheets: sensor "counts" are easy to compare, but one lidar versus another can differ widely in channel count, range and point-cloud quality — comparing counts is worth less than comparing "can it see in the critical scenarios".

### 使用场景

**什么时候用**

- When reading a spec sheet, use it to translate a "sensor list" into a "capability list": beyond the count, ask who carries the fallback in the critical scenarios (night, backlight, rain and fog, static obstacles)

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Counting "how many radars, how many cameras"</span><span class="mk-tag blue">better to ask who covers which blind spot</span></div><div class="mk-row between"><span class="mk-tag gray">semantics from the camera</span><span class="mk-tag gray">geometry from lidar · speed from mmWave</span></div></div>
```

- When discussing "vision-only or fusion", use it to translate the split into a trade-off: algorithmic difficulty or hardware cost, which one buys the safety boundary

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>The route debate</span><span class="mk-tag blue">not right or wrong, but a trade-off</span></div><div class="mk-row between"><span class="mk-tag gray">vision-only: data and algorithms</span><span class="mk-tag gray">fusion: hardware and integration</span></div></div>
```

**什么时候不用**

- Do not take "does it have lidar" for a criterion of advanced versus backward: that is a route and cost choice, and production solutions on both sides have safety validation

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">has lidar = more advanced</span><span>it is only a different route</span></div><div class="mk-row between"><span class="mk-tag gray">look at the ODD and the validation</span><span class="mk-tag gray">not at one single part</span></div></div>
```

- Do not get stuck on one sensor's parameters while ignoring the system: however long the range, if fusion is done badly and redundancy is thin, the system is unreliable all the same

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">one part's specs settle it</span><span>perception is a system capability</span></div><div class="mk-row between"><span class="mk-tag gray">fusion and redundancy</span><span class="mk-tag gray">are the safety foundation</span></div></div>
```

### 容易混淆

- vs **lidar and millimeter-wave radar**：both names carry "radar" but the physical quantities are completely different — lidar measures laser flight time and its point cloud is geometrically precise, while millimeter-wave radar measures the Doppler of electromagnetic waves, gives speed directly and is stable in all weather. 4D millimeter-wave is an imaging upgrade of millimeter-wave, not a lidar.
- vs **vision-only and "no sensors"**：vision-only is not "seeing less" — it puts the whole bet on cameras plus algorithms; what separates it from the fusion route is whether algorithms or hardware cover the blind spots, not a higher or lower level of perception capability.
- vs **the DMS camera and the perception camera**：the driver monitoring (DMS) camera above the steering wheel watches "is the person driving", and belongs to the cabin; the perception cameras outside the car watch "what is on the road", and belong to driver assistance. Position and purpose both differ.
- vs **perception and decision-making**：sensors solve "can see", algorithms solve "can understand and can think it through" — however strong the perception hardware, if the decision algorithms cannot keep up the car can only "see without being able to drive".

### 选择题

On a foggy day, a car with a "camera + millimeter-wave radar + lidar" fusion setup and a vision-only car are both running on the highway. Judging from the physical characteristics of the sensors, which statement holds up best?

- A. The fusion setup certainly will not crash in thick fog, because it has more sensors
- B. Lidar and millimeter-wave both emit actively and are little affected by lighting, but thick fog attenuates laser light while millimeter-wave stays relatively stable; multiple sensors give the system one more source of information in fog than vision-only has — yet it must still act according to its ODD and degradation strategy, since more sensors does not mean immunity to weather
- C. A vision-only setup goes completely blind in thick fog, so regulations forbid it from taking the road

答案: B

解析: Thick fog affects the three sensor classes differently — camera contrast collapses, the laser point cloud is scattered and attenuated by fog droplets, and millimeter-wave is affected least (its wavelength is insensitive to fog droplets). The value of multi-sensor fusion is exactly that "when one physical quantity fails there is another", so B's judgment holds up. A is wrong in turning "more sensors" into "no crash" — safety also depends on algorithms, degradation strategy and ODD design, and thick fog may itself fall outside the ODD. C is wrong in being absolute: it is a fact that vision-only performance drops in thick fog, but neither "completely blind" nor "forbidden by regulation" holds, and the correct behaviour for the system is to degrade or drop out.

### 告诉 AI

Please explain "perception hardware and sensors" as a comparison table of "physical quantities and blind spots", not a shopping list. Four sensor classes: the camera measures visible-light pixels (the only one that gives semantics; fears darkness, backlight, rain and fog; high-level setups carry 8–13), millimeter-wave radar measures the Doppler of electromagnetic waves (speed measured directly, stable in all weather, low angular resolution; 4D imaging adds height and resolution), lidar measures laser flight time (point cloud geometrically precise, attenuated by rain and fog, cost down to the "200 US dollar era" on the industry research-report basis in 2026, with about 11% factory-fitting rate in China in 2025 — Gaogong Intelligent Automobile Research Institute basis), and ultrasonic measures the sound-wave echo (short-range parking). Two routes: vision-only (Tesla removing radar in North America from 2021) covers blind spots with algorithms and data, multi-sensor fusion (the mainstream in China) covers them with heterogeneous redundancy — a trade-off, not right versus wrong. Fusion does the spatio-temporal alignment; redundancy guarantees safety if any one sensor fails. Whenever citing price or fitting-rate figures, carry the subject and the date (research-report basis, not an official unified figure), and write "not disclosed" where nothing can be found. Boundaries: decision algorithms belong to 755 adas-algorithm, the classification and responsibility to 745 adas-levels, parking applications to 800 intelligent-parking, and DMS to 760 smart-cockpit.

### 接下来学什么

- [[adas-algorithm]] —— following the thread: sensors give raw observations, and how they turn into decisions belongs to the algorithm entry
- [[adas-levels]] —— a look back: a perception setup has to match the ODD and the responsibility grade, and more expensive is not better
- [[intelligent-parking]] —— extension: how ultrasonic sensors and surround-view cameras are used in parking scenarios

### 来源

- Wikipedia entry "Lidar" (further reading: the principle of laser ranging, point clouds and an overview of automotive applications)：https://zh.wikipedia.org/wiki/%E6%BF%80%E5%85%89%E9%9B%B7%E8%BE%BE
- Wikipedia entry "Extremely high frequency" (further reading: the characteristics and propagation of the millimeter-wave band and the physical background of rain and fog attenuation)：https://zh.wikipedia.org/wiki/%E6%AF%AB%E7%B1%B3%E6%B3%A2
- Wikipedia entry "Radar" (further reading: electromagnetic echoes and the principle of Doppler speed measurement)：https://zh.wikipedia.org/wiki/%E9%9B%B7%E8%BE%BE
- Sinolink Securities, "Computer industry research: the lidar series V — new AEBS rules catalyse the expectation of standard fitment, and robot mowers plus unmanned urban delivery scale fast" (research report 2025-06-11, 28 pages; the abstract page of 2026-07-27 quotes "the Hesai ATX and the RoboSense MX are already priced as low as 200 US dollars", which is where the "200 US dollar era" in the body comes from — research-report basis, not an official unified figure)：https://www.sgpjbg.com/labelsyh/aebsxinguijiguangleidabiaopeiyingxiang/1/6550203.html
- Gaogong Intelligent Automobile Research Institute, "Fitting rate to 'challenge' 20% in 2026! Lidar 'benefits' from the twin drivers of urban NOA and L3" (2026-01-25; the factory-fitting rate of lidar on China-market passenger cars was 11.15% in 2025, up about 6 percentage points year on year, with 2.5628 million vehicles delivered with it over the year, up 86.53%)：https://www.eet-china.com/mp/a470262.html
