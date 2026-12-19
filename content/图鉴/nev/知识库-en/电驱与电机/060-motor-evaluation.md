## 060. Traction Motor Evaluation Metrics

- id: `motor-evaluation`
- 分类: `c4`

### 你可能会说

> To judge whether a traction motor is actually any good, which numbers should you look at? And why does the marketing sheet always show you only the peak power?

### 是什么

Evaluating a traction motor means looking at a set of metrics that pull against one another — 30-minute continuous versus short-duration peak power, power density, maximum speed, efficiency and the high-efficiency region, NVH and automotive-grade reliability — GB/T 18488-2024 sets them into one assessment framework, and OEMs then compete within that framework on "who trades off better".

### 详解

- First separate two levels: what the GB standard sets is the hard threshold of "can it go on the vehicle" (safety, basic performance, reliability tests), while whole-vehicle comparison looks at "whether the trade-offs are good" — the two levels use similar metric names for completely different purposes.
- What marketing distorts most easily is the twin power figures: the 2024 version of the GB standard assesses 30-minute continuous power (newly added) and short-duration peak power (10 s continuous for M1/N1 class passenger cars) — a "peak 220 kW" with no duration and no continuous power attached is a numerator with no denominator.
- Power density is the same: peak or continuous as the numerator, complete machine or motor body as the denominator, four combinations whose values differ widely. The common industry figure "above 4 kW/kg, advanced 6–7" means peak power divided by motor body mass — a power density that does not state its basis cannot be used for comparison.

### 先知道

- Electric drive system（见 [[edrive-system]]）
- Efficiency map（见 [[efficiency-map]]）
- PMSM（见 [[pmsm]]）

### 别名

motor evaluation metrics、performance metric system、motor assessment metrics

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: clear the national-standard threshold first (can it go on the vehicle), and only then compare at the whole-vehicle level (are the trade-offs good); the two levels of metrics have similar names but different purposes."><defs><marker id="mk-motor-eval-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-motor-eval-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-motor-eval-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-motor-eval-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-motor-eval-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-motor-eval-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="76" width="160" height="68" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><text x="104" y="102" text-anchor="middle" fill="var(--brand)">National standard</text><text x="104" y="126" font-size="12" text-anchor="middle" fill="var(--text-2)">road-legal or not</text><line x1="190" y1="110" x2="214" y2="110" stroke="var(--brand)" stroke-width="2" marker-end="url(#mk-motor-eval-b)"/><text x="202" y="56" font-size="12" text-anchor="middle" fill="var(--text-3)">clear the gate</text><rect x="216" y="76" width="160" height="68" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="102" text-anchor="middle" fill="var(--brand)">Whole-vehicle view</text><text x="296" y="126" font-size="12" text-anchor="middle" fill="var(--text-2)">which trade-off wins</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Matrix view: one power-density number, four bases — the two rows are the numerators (peak power, continuous power), the two columns the denominators (e-drive complete-machine mass, motor body mass); the highlighted cell 'peak power ÷ motor body mass' is the mainstream automotive basis, above 4 kW/kg, advanced 6–7; 'continuous (rated) power ÷ complete-machine mass' is the industrial-motor basis, generally below 1 kW/kg; the other two cells are left blank."><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="84" y="34" width="310" height="176" fill="var(--surface)" stroke="var(--border-light)" stroke-width="1"/><line x1="244" y1="34" x2="244" y2="210" stroke="var(--border-light)" stroke-width="1"/><line x1="84" y1="122" x2="394" y2="122" stroke="var(--border-light)" stroke-width="1"/><rect x="244" y="34" width="150" height="88" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><rect x="84" y="122" width="160" height="88" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><text x="164" y="24" text-anchor="middle" fill="var(--text-2)">Complete-machine mass</text><text x="319" y="24" text-anchor="middle" fill="var(--text-2)">Motor body mass</text><text x="4" y="82" fill="var(--text)">Peak power</text><text x="4" y="170" fill="var(--text)">Continuous</text><text x="319" y="82" font-size="12" text-anchor="middle" fill="var(--text)">Auto: ≥4, adv 6–7 kW/kg</text><text x="164" y="170" font-size="12" text-anchor="middle" fill="var(--text-2)">Industrial: &lt;1 kW/kg</text></g></svg>
```

### 一句话

No single metric stands for a good motor on its own: speed, power density, efficiency and NVH all compete for the same margin, and the skill of evaluation is seeing which way a motor has pushed its trade-offs under the constraints.

### 演示注解


Figure note: Flow view — clear the national gate, then compare trade-offs.

Diagram: the two columns correspond to GB assessment and the whole-vehicle selection view respectively; the items are a framework-level list, and specific limits are subject to the standard text and the product technical documentation.

Threshold items: 30-minute continuous torque/power, peak power (10 s continuous for passenger cars), maximum operating speed, efficiency ≥85% plus high-efficiency share, control accuracy, withstand voltage, IP protection, 1.1x overspeed. Comparison items: power density (mind the basis), continuous/peak ratio, CLTC cycle efficiency, NVH, cost and integration level.

Figure note: Matrix view — numerator × denominator, four bases; the highlighted cell is the mainstream automotive basis.

Diagram: rows = the numerators (peak / continuous power), columns = the denominators (e-drive complete-machine / motor body mass); an industrial motor's rated power falls in the continuous-power row; for values and sources see the body section "Power density: one number, four bases".

### 主线位置

当前: 7

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### Peak and continuous: the 2024 GB standard nails it down

Under the old standard, "rated power" was defined differently by everyone. GB/T 18488-2024 simply gives two time-tagged assessment items: 30-minute continuous torque and continuous power (newly added, assessing thermal capability — a "continuous" that cannot hold for 30 minutes is fake), and short-duration peak power — 10 s for M1/N1 class (passenger cars) and 30 s for other vehicles, assessing momentary overload. In other words, in the standard text "peak" carries its own time label; when marketing leaves it out, the denominator has been dropped on purpose.

That yields one practical discriminator: the continuous-to-peak ratio. Of two motors both rated 200 kW peak, one continuous at 90 kW and the other at 70 kW, the thermal capability and the real capability are not in the same league. During a continuous climb, a high-speed cruise or repeated hard acceleration, what keeps the power from "falling flat" is the continuous column — the peak only counts for the few seconds of an overtake.

#### Power density: one number, four bases

The four bases are laid out in the top matrix figure — one power-density number, four bases: two numerators (peak power, continuous power) and two denominators (e-drive complete-machine mass, motor body mass), making four possible values. The common industry figure "mainstream above 4 kW/kg, advanced 6–7" is peak power divided by motor body mass; industrial motors usually quote rated power divided by complete-machine mass, generally below 1 — the two sets differ by an order of magnitude, yet are often put side by side for "comparison".

Once the basis is understood, the metric finally carries real information: on the same peak / motor-body basis, the move from 4 to 7 comes from hairpin winding packing the slots more fully (bringing copper loss down), oil cooling carrying the heat away (holding the continuous rating up) and high speed lowering the torque requirement (following the chain of [[pmsm]], [[hairpin-motor]] and [[oil-cooled-motor]]). Power density is the outcome; what the earlier cards describe is the means.

#### The metrics pull against one another: evaluation is about trade-offs, not picking a champion

These metrics come with no free lunch. Push speed up (from 16,000 to over 20,000 rpm) and the rotor's centrifugal force and the difficulty of magnet retention and fixturing rise together; push power density up and heat density concentrates with it, so water cooling is not enough and oil cooling is needed; every percentage point of efficiency has a price tagged on behind it in hairpin winding, oil cooling, silicon carbide and gear modification; a quieter NVH costs money in modification and housing stiffness too. Every time a "metric improves", the bill is paid somewhere else.

So the right way to read a motor is to put the spec sheet back into the vehicle's positioning: performance cars push peak power and speed to the limit and sacrifice cost; economy cars put continuous capability and cost first, with peak power just adequate. The row of hard thresholds in the GB standard (withstand voltage, IP protection, 2 minutes at 1.1× maximum-speed overspeed, control accuracy) underwrites "safety and reliability", and the differences between makers concentrate in the trade-offs. Read the trade-offs and you have read the motor — and you have read the main line this atlas has followed from the e-drive system all the way here.

#### Metrics pass the threshold but the vehicle still falls flat: symptom and field criteria

Symptom: every bench figure passes and the advertised peak looks strong, yet during a continuous climb or a long high-speed cruise the power gets limited, the dashboard shows a "power limited" warning and acceleration goes noticeably flat. Field criterion: re-run the 30-minute continuous-power test of GB/T 18488-2024 "Drive motor systems for electric vehicles" — if the output sags within those 30 minutes because winding temperature or coolant outlet temperature reaches the protection threshold, if the measured continuous power is more than 10% below the nameplate rating (the acceptance tolerance should be fixed in the product technical documentation), or if the continuous-to-peak ratio sits clearly below the common band for vehicles of the same positioning (passenger cars mostly fall in 40%–60%, a typical magnitude), then the thermal capability does not support the claimed continuous rating. Remedy: select and accept on the 30-minute continuous power, design thermal management around continuous losses rather than peak losses, and include a continuous climb and a high-speed cruise in the vehicle's heat-balance validation instead of only a single acceleration run — the peak holds for those few seconds, while the continuous column is what the user uses every day.

### 使用场景

**什么时候用**

- When you see a peak-power claim, ask about the duration and the continuous power

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">Peak 220 kW</span><span class="mk-tag gray">For how long?</span></div><div class="mk-row between"><span>Continuous power</span><span class="mk-tag blue">Give the 30 min column</span></div><div class="mk-row between"><span>Continuous/peak ratio</span><span class="mk-tag green">A marker of real capability</span></div></div>
```

- When looking at power density, fill in the numerator and denominator first

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">6.5 kW/kg</span><span class="mk-tag gray">On what basis?</span></div><div class="mk-row between"><span>Numerator</span><span class="mk-tag gray">Peak / continuous</span></div><div class="mk-row between"><span>Denominator</span><span class="mk-tag gray">Complete machine / motor body</span></div></div>
```

**什么时候不用**

- Comparing an automotive peak / motor-body basis with an industrial rated / complete-machine basis

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Automotive 4–7 kW/kg</span><span class="mk-tag gray">Peak · body</span></div><div class="mk-row between"><span class="mk-tag red">Industrial &lt;1 kW/kg</span><span class="mk-tag gray">Rated · complete machine</span></div><div class="mk-alert">⚠ Different numerator and denominator — not directly comparable</div></div>
```

- Looking only at performance figures and skipping the automotive-grade thresholds

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">Good-looking performance</span><span class="mk-tag red">Threshold not cleared</span></div><div class="mk-alert">⚠ Withstand voltage · IP protection · overspeed test · functional safety — none can be skipped</div></div>
```

### 容易混淆

- vs **Rated Power**：an old-basis word. GB/T 18488-2024 replaced the vague "rated" with "30-minute continuous power"; the two values are close but the assessment conditions are explicit — read the new standard's clauses, not the brochure wording.
- vs **Efficiency Class (IE3 / IE4)**：that is the IEC efficiency classification for industrial motors; automotive drive motors have no IE class, and the counterpart is GB/T 18488's "maximum efficiency ≥85% + high-efficiency share" — one assesses a rated point, the other the whole range.
- vs **E-Drive System Metrics**：a motor body's power and efficiency and a system-level metric that includes the controller and reducer are not the same basis. If a spec sheet does not state the level, ask before talking — which is also why the [[edrive-system|electric drive system]] card talks about "assessing by assembly".

### 选择题

Two passenger-car motors with the same positioning: A peaks at 200 kW with a 30-minute continuous rating of 70 kW; B peaks at 180 kW with a 30-minute continuous rating of 90 kW. Which one has the stronger continuous capability, and why?

- A. A — its peak power is higher
- B. B — its continuous-to-peak ratio is 50% versus 35%, and its thermal capability can sustain a longer continuous output
- C. The same, because the peaks are close

答案: B

解析: Continuous capability is read from the 30-minute column and the continuous-to-peak ratio. B's ratio is 90/180 = 50%, while A's is only 70/200 = 35% — A's 200 kW relies on short-duration overload and will hit the thermal limit first under a long, high load. The peak only counts for the few seconds of an overtake; a continuous climb and a high-speed cruise are fought in the continuous column.

### 告诉 AI

Look up the complete parameters of a given car's drive motor: peak power and its duration (10 s or 30 s), 30-minute continuous power, maximum speed, power density and its basis (peak or continuous, complete machine or motor body), system-level efficiency and the high-efficiency share — noting the source and publication date for each item. For anything missing, write "not disclosed"; do not pass the peak off as the continuous value, and do not convert across bases.

### 接下来学什么

- [[start-here]] —— the "E-Drive & Motors" main line closes here: go to the overview for the whole-site map
- [[edrive-system]] —— back to the start of the main line: the link in the efficiency multiplication chain

### 来源

- GB/T 18488-2024 "Drive motor systems for electric vehicles", official full text: 30-minute continuous torque/power, peak duration (10 s for M1/N1 class), efficiency and high-efficiency working region, control accuracy, overspeed and withstand-voltage clauses (National Standards Full-Text Public System)：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=357BEAB88E0A32A0375FE08E07DA5648
- Study notes on the new GB/T 18488-2024: a clause-by-clause reading of the 30-minute continuous rating, peak duration, IP classification and overspeed test (auto-testing.net)：https://www.auto-testing.net/news/show-122418.html
- Reliability test methods for automotive drive motors: the S1 continuous-torque definition and the historical basis for peak-power duration (30 s for battery-electric passenger cars; auto-testing.net)：https://www.auto-testing.net/news/show-113133.html
- Calibration differences between the rated and peak power of drive motors, and the basis for selection (special-purpose vehicle industry interpretation)：https://www.clqco.com/global_trade/288235.html