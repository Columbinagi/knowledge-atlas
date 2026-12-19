## 005. Traction Battery

- id: `battery-system`
- 主题: `t4`

### 你可能会说

> What should I know about the battery first?

### 是什么

The vehicle's energy source and the most expensive single assembly on the car: from cell chemistry, through modules and pack integration, to the battery management system and safety design.

### 详解

- This is a topic intro, not a technical entry: it only says what this section covers and where it stands.
- Current status (2026-10-02): all 10 entries in one batch are online; this topic is complete. Chemistry-share numbers move with the market — when citing, follow the date and basis given in each entry.

### 先知道

- None

### 别名

battery、traction battery pack

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the reading order of this topic — cell (chemistry) → pack assembly (modules and pack) → BMS (keeping the battery under control) → safety, life and voltage; four boxes joined by arrows into one line."><defs><marker id="mk-battery-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-battery-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-battery-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-battery-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-battery-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-battery-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><g transform="translate(0,14)"><rect x="36" y="36" width="110" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="91" y="62.55" text-anchor="middle" fill="var(--on-brand)">Cell</text><line x1="150" y1="58" x2="186" y2="58" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-battery-system-b)"/><rect x="190" y="36" width="150" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="265" y="62.55" text-anchor="middle" fill="var(--brand)">Modules → pack</text><line x1="265" y1="84" x2="265" y2="122" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-battery-system-b)"/><rect x="236" y="126" width="144" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="308" y="152.55" text-anchor="middle" fill="var(--brand)">BMS watches</text><line x1="234" y1="148" x2="220" y2="148" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-battery-system-b)"/><rect x="36" y="126" width="180" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="126" y="152.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Safety · life · voltage</text></g></g></svg>
```

### 一句话

From cell chemistry through pack assembly and the BMS, down to safety, life and the voltage platform — that is the line this topic follows.


### 演示注解


Figure note: Flow view — cell → pack assembly → BMS, then safety, life and voltage.

The schematic compresses the way to read this topic into one line: first the cell (four chemistry families: LFP, NCM, LMFP, sodium-ion), then pack assembly (modules → CTP → CTC/CTB), then the BMS that keeps the battery under control; safety, life and the voltage platform are the last three entries. All 10 entries are online (wrapped up 2026-10-02). Market-share figures for the chemistries move quickly — cite them with the date and basis given in each entry.

### 正文分点

#### What this topic covers

10 entries online in one batch (wrapped up 2026-10-02): the cell → LFP → ternary (NCM) → LMFP → sodium-ion → pack integration → BMS → thermal runaway → battery life and degradation → battery and voltage platform — from "what a cell is and how the chemistries differ in temperament" to "how a pack is put together and kept under control", then safety, life and degradation, ending on "why the voltage platform is decided by the battery".

#### A few magnitudes worth holding onto

Before reading this topic, fix four orders of magnitude in your head; every trade-off in the entries that follow is measured against these rulers.

Energy density: this means cell-level gravimetric energy density, about 90–160 Wh/kg for LFP and about 150–220 Wh/kg for ternary (industry technical-data basis; leading cells in volume production reach around 205 Wh/kg as of about 2026). Note that the basis is "cell level": a pack is discounted by pack assembly, so the two figures must not be compared mixed together.

Voltage: the nominal voltage of a single cell is about 3.2 V for LFP and about 3.6–3.7 V for ternary, and pack platforms commonly come in a 400 V class and an 800 V class; how many cells go in series follows from dividing the platform voltage by the cell voltage (for how voltage is "strung up" see [[voltage-platform]]).

Thermal stability: cathode decomposition temperature is about 500–800 °C for LFP and about 200–300 °C for ternary, and the thermal-runaway trigger temperature is above roughly 250–300 °C for LFP against about 120–200 °C for ternary (material-level basis; see [[lfp]] and [[thermal-runaway]]). That is the chemical starting point, not a conclusion about whole-vehicle safety.

Life: cycle life is counted to the end point where a complete charge-discharge cycle has faded capacity to 80% of its initial value, with the common industry basis above 3,000 cycles for LFP against 1,500–2,500 for ternary (see [[battery-degradation]]).

Give the dimensions an anchor too: the 4680 cylindrical cell is 46 mm in diameter and 80 mm tall, and the 18650 is 18 mm in diameter and 65 mm tall — the model number is itself the "diameter × height" dimension chain, so when you read 4680 it is describing form, not chemistry (see [[battery-cell]]).

#### The standards footing: a few documents hold this topic up

What this topic says does not rest on impressions; it rests mainly on the standards and specifications below. The numbers and the titles have to match; for clause detail follow the standard text, because what is given here is only what each document governs.

GB 38031-2025, the mandatory national standard on traction battery safety requirements: the system-level safety floor, requiring "no fire, no explosion" for thermal propagation and covering abuse conditions such as vibration, mechanical shock, immersion and bottom impact; in force from July 2026 (see [[thermal-runaway]]).

GB/T 31484-2015, on cycle-life requirements and test methods for traction batteries: it sets the test and judgement basis for cycle life — statements such as "faded to 80% of the initial capacity" come from this line of test methods.

GB/T 31486-2015, on electrical performance requirements and test methods for traction batteries: the test basis for a single cell's room-temperature discharge capacity, rate discharge, low-temperature discharge and charge retention, and the benchmark for "cell-level parameters" (see [[battery-cell]]).

GB/T 38661-2020, on technical specifications for battery management systems of electric vehicles: the functional and performance requirements for the BMS — state estimation, fault diagnosis, alarms and protection — governing "how the battery is kept under watch" (see [[bms]]).

GB/T 34015, on recycling of traction batteries for vehicles: the series of specifications for second-life use and for dismantling and recycling, answering the question "where does a battery go after retirement".

One rule when using these standards: a standard gives a floor and a test basis, not a product ranking. Under the same standard both chemistry routes can pass; the difference lies in cost, energy density and how well each fits a use.

#### Typical failures and on-site criteria

A topic intro also has to know "how this block fails", otherwise the safety and life entries that follow have nowhere to land. Three typical failures, each with a criterion that can be measured on site.

Consistency failure (the bucket effect): the symptom is that usable pack capacity falls clearly below "the lowest cell's capacity × the number of cells in series", with range dropping first and charging taking longer. The criterion is a spread of cell open-circuit voltages above 50 mV measured after 2 hours of rest (an engineering criterion around the LFP plateau at 25 °C; every maker's BMS calibration differs), and a further widening of the cell voltage spread at the end of charge confirms it. Treatment: run one full charge-discharge balancing pass first, replace the module if it is still over the limit, and go back to check grading and pack-assembly processes (see [[battery-cell]]).

Thermal runaway: the symptom is smoke, a strange smell and a cell temperature climbing steeply within seconds. The criterion has two levels: at the standards level, GB 38031-2025 judges on "no fire, no explosion"; on site, it is the simultaneous appearance of a temperature-sensor spike, a cell voltage drop and a smoke alarm — a single signal is not enough. Treatment: cut the high voltage at once, evacuate, and follow the procedure in [[thermal-runaway]]; do not approach or move the pack.

Insulation failure: the symptom is an insulation-fault warning on the instrument panel and an interrupted charge. The criterion is a pack insulation resistance below 100 Ω/V (the basis of GB 38031's insulation-resistance requirement, worked out against the maximum working voltage; the exact test conditions follow the standard text). Treatment: open the high-voltage service switch and trace coolant leakage, harness chafing and condensation inside the enclosure.

#### Three common misreadings

The first: taking cell parameters for pack parameters. A cell at 205 Wh/kg does not make a pack of 205 Wh/kg — pack assembly discounts it, with structural parts, cooling and housing in between.

The second: taking chemical safety for system safety. LFP's chemical starting point is more stable, but under the new national standard both routes must pass "no fire, no explosion"; conversely, more thermal-runaway news about ternary does not make it non-compliant (see [[lfp]] and [[ternary]]).

The third: taking installation share for technical merit. Share is the combined result of cost, supply chain and policy, not a performance ranking; the same figure can differ by several percentage points under a different statistical basis (installations, output, compulsory traffic insurance), so the basis and the date must be stated whenever it is cited.

### 接下来学什么

- [[battery-cell]] —— the first entry of this topic: the cell, start here
- [[start-here]] —— the atlas overview: three tiers, nine topics, and current coverage

### 来源

- GB 38031-2025《电动汽车用动力蓄电池安全要求》(a mandatory national standard of the PRC, in force from 2026-07-01; the system-level safety requirements, with "no fire, no explosion" for thermal propagation)
- GB/T 31486-2015《电动汽车用动力蓄电池电性能要求及试验方法》(the test basis for single-cell electrical performance; for the cycle-life test methods see GB/T 31484-2015)
