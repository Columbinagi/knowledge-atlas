## 045. Thermal Windows

- id: `temp-window`
- 分类: `c13`

### 你可能会说

> "In winter the range drops to 70%, in summer the car turns sluggish at highway speed — do the battery, the motor and the electronics each fear a different temperature? Whose red line is the lowest?"

### 是什么

The three electrics' temperature windows are the ranges in which the battery, the motor windings and the power devices each work comfortably: the battery's window is the narrowest, fearing both cold and heat, while the motor and the power devices have a red line a good deal higher but lose life and shed power when over temperature — and the three windows also compete for cooling and for heat, which is why thermal management is called the "invisible fourth" alongside the three electrics. This entry covers the constraints themselves only; how thermal management satisfies them belongs to the Charging & Thermal topic.

### 详解

- The battery's window is the narrowest: its optimum is centred on room temperature (experimental work has given an optimum of 30–35℃ for a high-energy-density ternary battery; the common industry basis is about 15–35℃, and makers and papers differ), while the charging boundary is generally drawn tighter, mostly around 0–45℃. In the cold the electrolyte turns viscous and the ions cannot move, and during charging metallic lithium plates out on the anode surface (lithium plating), which is irreversible and may also grow dendrites; in the heat side reactions accelerate and life fades faster — a cliff on each side, cold and hot.
- The motor tolerates far more heat, and its red line is set by the heat class of the winding insulation: in the national-standard thermal classification class F corresponds to 155℃ and class H to 180℃ (the recommended maximum continuous service temperature), and automotive traction motors commonly use class F/H. But heat tolerance does not mean immunity to heat — as the winding temperature rises, copper resistance grows, losses increase and efficiency falls, and running over temperature erodes insulation life faster as well.
- For power devices (IGBT/SiC) the red line is junction temperature: mainstream product manuals rate the maximum at around 175℃, while in engineering the continuous operating junction temperature is usually designed at about 150℃; heat-removal capability directly decides how much power it can keep delivering after the peak — "the peak looks at electromagnetics, the continuous rating at cooling" holds here too.
- The three windows hold one another in check: in winter the battery wants insulation and preheating, the cabin wants heating and a charging session wants warming up first, and what they compete for is heat; in summer the battery wants cooling, the cabin wants air conditioning and the power devices want heat removed, and what they compete for is cooling capacity. One thermal-management circuit has to serve several parties at once, which is why thermal management is called the "invisible fourth" alongside the three electrics.
- On the experience side this comes down to two very common phenomena: winter range loss (three accounts stacking — lower activity in the cold, cabin heating energy, restricted regeneration) and sluggish power at highway speed in summer (over-temperature power derating). Both are the temperature constraints at work, not the car being "broken".

### 先知道

- Three-Electric Overview（见 [[three-electric]]）
- Oil-cooled Motor（见 [[oil-cooled-motor]]）

### 别名

temperature window、thermal window、three-electric thermal constraints、operating temperature range

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: a 0 to 200 degree Celsius axis carries three windows — the battery allows 0 to 45 C with a comfort band of about 15 to 35 C; the motor winding takes F class 155 C and H class 180 C as red lines; power devices are designed around about 150 C continuous junction temperature and 175 C peak. The three windows differ in width, and the battery window is the narrowest."><defs><marker id="mk-temp-window-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-temp-window-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-temp-window-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-temp-window-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-temp-window-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-temp-window-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="100" y1="178" x2="388" y2="178" stroke="var(--text-3)" stroke-width="1.4" marker-end="url(#mk-temp-window-t3)"/><text x="100" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">0</text><text x="171" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">50</text><text x="242" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">100</text><text x="313" y="194" font-size="12" text-anchor="middle" fill="var(--text-3)">150</text><text x="384" y="194" font-size="12" text-anchor="end" fill="var(--text-3)">200</text><text x="390" y="168" font-size="12" text-anchor="end" fill="var(--text-3)">℃</text><rect x="100" y="44" width="63.9" height="20" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="121.3" y="44" width="28.4" height="20" fill="var(--brand)"/><text x="94" y="58" text-anchor="end" fill="var(--text-2)">Battery</text><rect x="100" y="84" width="255.6" height="20" fill="var(--gray-5)"/><line x1="320.1" y1="80" x2="320.1" y2="108" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="355.6" y1="62" x2="355.6" y2="108" stroke="var(--red)" stroke-width="1.6"/><text x="94" y="98" text-anchor="end" fill="var(--text-2)">Motor winding</text><text x="320.1" y="74" font-size="12" text-anchor="middle" fill="var(--orange)">F class 155</text><text x="355.6" y="56" font-size="12" text-anchor="middle" fill="var(--red)">H class 180</text><rect x="100" y="124" width="248.5" height="20" fill="var(--gray-5)"/><line x1="313" y1="120" x2="313" y2="148" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="348.5" y1="120" x2="348.5" y2="148" stroke="var(--red)" stroke-width="1.6"/><text x="94" y="138" text-anchor="end" fill="var(--text-2)">Power device</text><text x="313" y="114" font-size="12" text-anchor="middle" fill="var(--orange)">150</text><text x="348.5" y="114" font-size="12" text-anchor="middle" fill="var(--red)">175</text><line x1="150" y1="58" x2="166" y2="58" stroke="var(--text-3)" stroke-width="1"/><text x="170" y="62" font-size="12" fill="var(--text-3)">15–35 C comfy</text></g></svg>
```

### 一句话

The battery's window is the narrowest, with a cliff on both the cold and the hot side, while the motor and the power devices have a red line a good deal higher but heat tolerance is not efficiency — and the three windows also compete for cooling and for heat, which is why thermal management is called the "invisible fourth".

### 演示注解


Figure note: Curve view — the battery window is the narrowest; motor and power electronics run hotter.

Schematic: the three windows share one linear temperature scale; the bands follow common figures from standards and mainstream product manuals and do not represent any particular model — each vehicle's charging limits and power-derating thresholds come from the maker's control strategy. The grey bars run up to each red line and set no hard lower bound. Low-temperature symptoms are restricted charging, reduced regen and shrunken usable capacity; high-temperature symptoms are power derating, faster side reactions and accelerated insulation ageing. The battery window is the narrowest, and one thermal loop has to serve all three: heating is contested in winter and cooling in summer.

### 主线位置

当前: 5

标题: Where this term sits in the "Three-Electric Overview" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Energy & Voltage —— where the electricity comes from, and at what class
2. Division of Labor & Control —— who owns what, and who commands
3. Hybrids & EREVs —— after the engine joins in
4. Dual Motors & AWD —— multi-motor configurations
5. Temperature Window —— the thermal limits of the three electrics
6. High- & Low-Voltage Electrical —— why the 12V battery is still there
7. High-Voltage Safety —— interlocks and insulation

### 正文分点

#### The battery: the narrowest window, with a cliff on each side, cold and hot

Start with the basis. The battery's optimum temperature range is centred on room temperature, but there is no single standard value: an experiment on a high-energy-density ternary battery (LG 21700) published by Beijing University of Technology in 2020 gave 30–35℃ as optimal for charge and discharge; the common industry basis is about 15–35℃ (checked as of 2026; makers and papers differ, so it serves as an order of magnitude only). The charging boundary is generally drawn tighter — most product manuals set the charging temperature range around 0–45℃ (the cell used in that experiment was specified on the same 0–45℃ basis), while the lower limit for discharge is much wider. A temperature at which the battery can discharge is not a temperature at which it can charge: that is the battery window's first rule.

The cliff on the cold side is a complete chain of mechanisms: as the temperature falls, electrolyte viscosity rises and ionic conductivity drops, desolvation at the anode surface and diffusion inside the interface both slow down, and electrode polarisation then grows sharply; during charging the graphite anode's potential falls below 0 V (against a lithium reference electrode), so lithium ions no longer intercalate into the graphite layers but plate out as metallic lithium directly on the anode surface — this is lithium plating. A 2024 review by a Tsinghua University team sets out exactly this chain. The consequences of plating come in two layers: part of the lithium becomes "dead lithium" and the capacity shrinks permanently; the plated lithium may also grow into dendrites, planting the risk of an internal short circuit. That is why in the cold a vehicle limits fast charging and also limits how hard regenerative braking may work — regeneration is charging as far as the battery is concerned, and limiting it is likewise a way of keeping it alive.

The cliff on the hot side is slower, but points the same way: side reactions accelerate, the interface film keeps thickening, and ageing speeds up with them. Again the conclusion of that experiment at Beijing University of Technology — in low-temperature ageing, capacity fade and internal-resistance growth rise sharply because of lithium deposition, while too high a temperature likewise promotes side reactions. So a battery's thermal management has to look after both ends: it must be able to heat and to cool.

#### The motor and the power devices: a higher red line, but heat tolerance is not efficiency

The motor's red line is set by the heat class of its winding insulation. GB/T 11021 (identical to the international standard IEC 60085) divides the thermal class of insulation systems into classes Y/A/E/B/F/H/C, with the recommended maximum continuous service temperature rising step by step; class F corresponds to 155℃ and class H to 180℃, and automotive traction motors commonly use class F/H. The industry also has a frequently cited empirical rule: running over temperature, every rise of about 10℃ roughly halves insulation life (an empirical approximation that varies with the material system). That is exactly where cooling measures such as oil cooling come in — hold the temperature of hot spots such as the winding end windings below the red line, and the continuous power holds up.

But a higher red line does not mean it can be used freely. As the winding temperature rises, copper's resistance grows with it, copper loss rises and efficiency falls; permanent magnets also fear high-temperature demagnetisation. "A motor tolerates heat ≠ a motor does not mind heat" is what this layer means: it can hold one hundred and fifty or sixty degrees Celsius without failing, but at that point it both wastes energy and loses life.

The red line for power devices is junction temperature. Wolfspeed's current SiC module datasheets rate a maximum junction temperature of 175℃, and Toshiba's industrial-grade SiC module released in September 2026 is likewise rated for a 175℃ channel temperature; in engineering, the continuous operating junction temperature is usually taken at around 150℃ — the upper limit is "do not touch", the design value is "where it lives day to day". How well the controller's heat removal is done directly decides how much can be delivered continuously after the peak: heat-removal capability is the ceiling on continuous power.

#### The three windows hold one another in check: thermal management becomes the "invisible fourth"

The winter scenario is a fight for heat: the battery wants to stay warm, a charging session wants preheating (heat up to a chargeable temperature before plugging in), the cabin wants heating — all three are asking for heat, yet the e-drive has almost no waste heat to pick up for free, so heat has to be "moved" by electric heaters or a heat pump. The summer scenario is a fight for cooling: the battery wants heat removed, the cabin wants air conditioning, the power devices want heat removed — all three are asking for cooling, the shared cooling capacity has to be prioritised, and the valves and pumps in the circuit have to be able to schedule it.

So thermal management becomes the de facto "fourth item" alongside the three electrics: heat pumps, pulse preheating, oil-cooling circuits, multi-way valves … all these schemes exist to satisfy the constraints described in this entry. The complete scheme is unfolded in the [[charging-thermal|Charging & Thermal]] topic; this entry is only responsible for drawing the windows and the mutual constraints clearly.

#### The three accounts of winter range, and the high-temperature derating chain

Winter losses break down into three accounts: first, the battery's activity drops in the cold and usable capacity and power shrink with it; second, cabin heating energy — an ICE car hands the engine's waste heat to the occupants for free, while an EV has to make its own heat; third, regeneration is restricted in the cold, so there are fewer chances to recover kinetic energy. Each has its own basis, and mixing them together produces the publicity line "winter range at X tenths".

For a basis, look at AAA's bench measurements: a retest published in May 2026 shows that at about −7℃ with the heater on, BEV range shrank by 39% on average (41% on the same basis in 2019); at the same temperature with the heater off, the 2019 basis shrank by only about 12% — most of it sits in heating, not in the battery. The high-temperature account is far lighter: at about 35℃ range shrank by 8.5% on average. So "winter range at X tenths" must state the temperature and the operating condition (heater on or off, which test cycle), otherwise the numbers cannot be compared.

The mechanism behind "sluggish power" in summer is a derating chain: if the battery, the motor or the power devices overheat, the control system derates discharge power and the power output is limited with it. It is a protection logic — sacrificing power in the short term for life and safety in the long term. Most of the "sluggishness" met at highway speed is this chain at work.

### 使用场景

**什么时候用**

- When you meet winter or summer claims about range and power, use it to break "a discount" or "sluggish" down onto specific accounts, then check the temperature and the operating condition

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Winter range at 70%</span><span class="mk-tag blue">ask the cycle first</span></div><div class="mk-row between"><span>Split three accounts</span><span class="mk-tag gray">capacity + heating + regen limits</span></div><div class="mk-row between"><span>Then the temperature</span><span class="mk-tag orange">−7℃? heater on?</span></div></div>
```

- When comparing two cars' power figures, put "the cooling and temperature red line behind the continuous rating" on the must-check list

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Peak 300 kW</span><span class="mk-tag blue">meaningless without the continuous rating</span></div><div class="mk-row between"><span>Winding red line</span><span class="mk-tag gray">F 155 / H 180 ℃</span></div><div class="mk-row between"><span>Junction red line</span><span class="mk-tag gray">≈175 ℃</span></div></div>
```

**什么时候不用**

- Don't take losing range in winter for a broken battery: lower activity in the cold is mostly temporary, and it recovers as the temperature comes back

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Winter range loss</span><span class="mk-tag red">= battery degradation</span></div><div class="mk-row between"><span class="mk-tag gray">In fact mostly</span><span class="mk-tag gray">a temporary drop in cold-weather performance</span></div></div>
```

- Don't compare range or power figures measured at different temperatures and on different operating conditions directly

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>25℃ range vs −7℃ range</span><span class="mk-tag red">divided directly</span></div><div class="mk-row between"><span class="mk-tag gray">Align the basis first</span><span class="mk-tag gray">temperature · heater · test cycle</span></div></div>
```

### 容易混淆

- vs **Thermal management**：this entry is about the constraints themselves — where the three windows sit and how they hold one another in check; thermal management is about how to satisfy them (heat pump, preheating, circuit design). One is the question, the other the answer, and the answer belongs to the Charging & Thermal topic.
- vs **Oil-cooled motor**：oil cooling is one solution to the thermal constraint on the motor side and belongs to the scheme layer; this entry puts the windows of the battery, the motor and the power devices together and discusses the constraint layer. Only by knowing what the constraint is can you see what a scheme is solving.
- vs **Thermal runaway**：thermal runaway is a chain exothermic incident triggered once the temperature crosses a safety threshold, and is a safety event; the temperature window is the normal operating range, and the warning sign of leaving the window is usually restricted charging or derated power — a whole set of protections still stands between it and thermal runaway. Keeping the window in order is exactly what keeps the temperature from ever reaching that line.

### 选择题

Both are winter measurements: one outlet measures "at about −7℃ with the heater on the range falls to 60%", another measures "winter range only falls to 90%". Which of the following statements is correct?

- A. One of the two figures must be wrong; winter range loss should have a single standard value
- B. Both figures can be correct: how far the three accounts of lower cold-weather activity, cabin heating energy and restricted regeneration stack up depends on the temperature, the heater and the test cycle, so any figure must state its basis
- C. 60% means that car's battery has already degraded permanently, while the battery of the car at 90% is new

答案: B

解析: Under the same AAA bench method, at about −7℃ with the heater on the range shrank by about 39%–41%, while with the heater off it shrank by only about 12% — the heater alone opens a gap of about 30 percentage points. Different temperature, operating condition and model naturally give different figures; "winter range at X tenths" has no single standard value, so align the basis before comparing numbers.

### 告诉 AI

When explaining the three electrics' temperature windows, separate the constraints of the three objects: the battery (the mechanisms of low-temperature lithium plating and of heat-accelerated ageing, with the cold charging boundary clearly narrower than the discharge boundary), the motor windings (the insulation thermal class sets the red line) and the power devices (the maximum junction temperature and heat removal set the continuous power). Wherever a battery optimum temperature range, a range-loss percentage, or a junction or insulation temperature figure is quoted, state the temperature condition, the operating condition (such as whether the heater is on), the source and the year; distinguish "a temporary drop in cold-weather performance" from "permanent capacity fade"; and where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[lv-system]] —— next stop: the other half beyond high voltage — the low-voltage electrical system
- [[charging-thermal]] —— coming up: how the constraints are satisfied; the complete thermal-management scheme lives in that topic

### 来源

- Mechanism of low-temperature lithium plating ("A review of electrolyte reducing lithium plating in low-temperature lithium-ion batteries", Tsinghua University, Beijing Institute of Technology, FAW and others, Energy Storage Science and Technology, 2024 special issue on low-temperature batteries; the mechanism by which electrode polarisation grows sharply when charging at 0℃ and below, causing lithium plating and pushing the graphite anode potential below 0 V)：https://www.qianggroup.com/wp/wp-content/uploads/2024/10/A%20review%20of%20electrolyte%20reducing%20lithium%20plating%20in%20low-temperature%20lithium-ion%20batteries.pdf
- Experimental study on the factors affecting the ageing rate of traction lithium-ion batteries (Journal of Beijing University of Technology, 2020, Vol. 46 No. 11; 30–35℃ optimal for charge and discharge of a high-energy-density ternary battery, an operating-temperature specification of 0–45℃, and capacity fade and internal-resistance growth rising sharply in low-temperature ageing because of lithium deposition)：https://journal.bjut.edu.cn/bjgydxxb/article/doi/10.11936/bjutxb2019040020
- AAA research report "Temperature Effects on Electric and Hybrid Vehicle Efficiency" (published 2026-05; at about −7℃ (20℉) with the heater on, BEV range shrank by 39.0% on average, against 41% on the same basis in 2019 and about 12% with the heater off; about 8.5% at about 35℃ (95℉))：https://www.ace.aaa.com/content/dam/ace/pdf/Research-Report-EV-vs-Hybrid-Efficiency-17-Apr-26.pdf
- Thermal classification of electrical insulation (GB/T 11021—2014 "Electrical insulation — heat resistance and its designation", identical to IEC 60085:2007; in Table 1 of the standard class F corresponds to 155℃ and class H to 180℃)：https://img.antpedia.com/standard/files/pdfs_ora/CN-GB/ece/GB_T%2011021-2014_8290.pdf
- SiC power module maximum junction temperature rated at 175℃ (Wolfspeed official product page CAB525F12XM3, a 1200 V SiC power module, per the 2025 edition of the datasheet)：https://www.wolfspeed.com/products/power/sic-power-modules/xm3-power-module-family/cab525f12xm3/
