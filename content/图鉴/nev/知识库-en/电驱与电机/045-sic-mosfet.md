## 045. Silicon Carbide (SiC)

- id: `sic-mosfet`
- 分类: `c3`

### 你可能会说

> Everyone calls silicon carbide the "third-generation semiconductor" — on a car, where exactly does it beat IGBT, and where does the extra cost come from?

### 是什么

A silicon carbide power device is a power switch made from silicon carbide (a third-generation semiconductor material). In the three-phase bridge of the [[motor-controller|motor control unit]] it takes over the silicon IGBT's job of switching DC into three-phase AC — each switching event is cleaner (lower loss), and it withstands higher voltage and switches faster. The one used for main drives is the SiC MOSFET.

### 详解

- Hold on to the word "switch": the six switches in the controller open and close tens of thousands of times per second, and every switch-off leaves a little "tail loss" — like the few drops that fall after you close a tap. Silicon switches have a long tail; silicon carbide's tail is nearly zero. One event saves almost nothing, but a single drive involves millions of switching events, and the savings add up to the difference in the vehicle's energy consumption.
- How a material advantage turns into a device advantage: 4H-SiC has a bandgap of about 3.2 eV (silicon about 1.1 eV) and a critical breakdown field strength roughly ten times that of silicon — at the same voltage class the conducting layer can be made about an order of magnitude thinner and the doping concentration can be higher, so specific on-resistance and switching loss fall together.
- What it replaces is the six switches in the three-phase bridge, not the motor itself: the efficiency gain happens in the "DC → three-phase AC" segment, which is the inverter link in the [[edrive-system|e-drive system]]'s chain of multiplied efficiencies.
- As of 2026: SiC MOSFETs account for about 30.9% of main-drive power modules (domestic insurance-registration basis, Jan–May); among 800V models, about 77% use SiC for the main drive — it is the first place where "third-generation semiconductors" reached scale on passenger cars.

### 先知道

- Motor Control Unit (MCU)（见 [[motor-controller]]）
- Switching loss and conduction loss

### 别名

SiC、SiC MOSFET、SiC power module

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: two schematic curves of switching loss against switching frequency — the Si IGBT curve rises much more steeply with frequency, while the SiC MOSFET curve stays flatter; compared at the same voltage class and on the same relative scale, with no measured values shown."><defs><marker id="mk-045-sic-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-045-sic-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-045-sic-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-045-sic-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-045-sic-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-045-sic-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="60" y1="178" x2="60" y2="44" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-045-sic-t3)"/><line x1="58" y1="176" x2="364" y2="176" stroke="var(--text-3)" stroke-width="1.2" marker-end="url(#mk-045-sic-t3)"/><path d="M60 176 C150 170,240 120,338 56 L338 132 C250 158,150 174,60 176 Z" fill="var(--brand)" fill-opacity="0.1" stroke="none"/><path d="M60 176 C150 170,240 120,338 56" fill="none" stroke="var(--orange)" stroke-width="2.4"/><path d="M60 176 C150 174,250 158,338 132" fill="none" stroke="var(--brand)" stroke-width="2.4"/><text x="60" y="32" fill="var(--text-2)">Switching loss (rel.)</text><text x="364" y="198" text-anchor="end" fill="var(--text-2)">Switching frequency (rel.)</text><text x="70" y="54" font-size="12" fill="var(--text-3)">At the same voltage class</text><text x="300" y="40" text-anchor="middle" fill="var(--orange)">Si IGBT</text><text x="300" y="166" text-anchor="middle" fill="var(--brand)">SiC MOSFET</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Comparison view: at the same blocking voltage SiC has a thinner conducting layer and lower on-resistance; the bipolar IGBT has a turn-off tail current, while the unipolar SiC MOSFET turns off cleanly."><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="200" y1="18" x2="200" y2="214" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4 4"/><text x="104" y="30" text-anchor="middle" fill="var(--orange)">Si IGBT</text><text x="296" y="30" text-anchor="middle" fill="var(--brand)">SiC MOSFET</text><rect x="16" y="46" width="176" height="72" rx="8" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.4"/><text x="104" y="88" text-anchor="middle" fill="var(--text)">On · high resistance</text><rect x="208" y="46" width="176" height="72" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="296" y="88" text-anchor="middle" fill="var(--text)">On · low resistance</text><rect x="16" y="138" width="176" height="72" rx="8" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.4"/><text x="104" y="180" text-anchor="middle" fill="var(--text)">Off · tail current</text><rect x="208" y="138" width="176" height="72" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="296" y="180" text-anchor="middle" fill="var(--text)">Off · almost no tail</text></g></svg>
```

### 一句话

The tail current when an IGBT turns off is the biggest part of switching loss; a SiC MOSFET is a unipolar device with no tail — save a little on each switching event, and over the million-plus events in one CLTC cycle it adds up to a difference in the vehicle's energy consumption.

### 演示注解


Figure note: Curve view — as switching frequency rises, Si IGBT loss climbs far steeper than SiC.

Schematic: the curves show the relative shape of loss against switching frequency (loss on the vertical axis, frequency on the horizontal axis, both on relative scales); the gap and the slopes only mean "SiC loses less and rises more slowly" and do not represent measured values.

Why the view changed: the old figure plotted the current waveform of one turn-off event, which answers what happens in a single switching event. What this card really compares is switching loss accumulating with frequency — the account that ties into higher switching frequency, smaller bus capacitors and junction-temperature headroom — so it is now a loss-versus-frequency curve. Labels dropped from the old figure are recorded here: (1) the "tail" callout and the two sub-labels "turn-off tail → large loss area" and "almost no tail → small area", whose mechanism is in the article body; (2) the title "current waveform at turn-off (schematic)"; (3) the footnote "shaded area ≈ energy lost in that switching event (voltage × current integrated over time)".

What the figure does not show: the voltage and temperature advantages stay off the plot — 4H-SiC has a bandgap of about 3.2 eV (silicon about 1.1 eV) and a critical breakdown field roughly ten times that of silicon, so the conducting layer is thinner at the same voltage class; automotive modules commonly allow a junction temperature up to 175 °C. These are device parameters, not the "loss versus frequency" question this figure answers, so they remain in the article body. The two curves start close together and diverge with frequency, which is the direct result of the presence or absence of a turn-off tail.

Figure note: Comparison view — at the same blocking voltage, SiC wins both ledgers, conduction and switching.

Schematic: left column Si IGBT, right column SiC MOSFET; top boxes are conduction (high resistance / low resistance), bottom boxes are switching (tail current / almost no tail); box colours only distinguish the device type; box size and spacing do not represent measured proportions; order-of-magnitude figures such as ten times and 80% stay out of the figure — mechanism and sources are in the main text "Two ledgers of loss: conduction and switching".

### 主线位置

当前: 5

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

#### Two ledgers of loss: conduction and switching

Why both ledgers are won, see the two-column comparison figure above: conduction is won on materials — a critical breakdown field strength about ten times that of silicon means a thinner conducting layer and heavier doping at the same blocking voltage, so specific on-resistance is lower; switching is won on structure — the bipolar IGBT's minority carriers form a tail current, so the voltage-times-current loss area is large; the unipolar SiC MOSFET conducts by majority carriers and turns off cleanly with almost no tail.

For orders of magnitude there are measured figures to go by: in a 1200V/400A SiC module, switching energy loss is about 80% lower than in a comparable silicon IGBT module (Semikron team, IEEE paper, module-level experimental basis); on an academic bench the inverter peak efficiency comparison was 99.1% vs 97.1% (Applied Energy paper, a 30kW-class experimental system). In engineering terms: inverter peak efficiency rises from about 97%–98% with silicon IGBTs to around 99%. Note that all these numbers are on an "inverter-level, peak operating point" basis — the gain at vehicle level has to be weighted over the drive cycle, as the next section explains.

The loss saved buys a second resource as well: since every switching event is cheap, the switching frequency can be pushed up (to roughly several times that of an IGBT), the bus capacitor, filter inductors and other passives shrink with it, and only then can controller power density reach the tens-of-kW/L level (an advanced research prototype has already reached 47.8 kW/L). Frequency is not the goal — it is the freedom that low loss buys.

On the basis question, system level and device level have to be separated too: GB/T 18488-2024 *Electric drive motor systems for electric vehicles* specifies test methods for the efficiency and temperature rise of the drive motor system as a whole (motor and controller together), so a device-level or inverter-level peak efficiency cannot be taken as system efficiency; the standard sets specific test requirements for efficiency and temperature rise, and the exact limits and conditions are subject to the standard text. That is also why the 99% figures above are order-of-magnitude references and cannot be used to back-calculate range.

#### Why it is tied to 800V

An 800V platform needs power devices in the 1200V class. Silicon IGBTs can also be made for 1200V, but at high voltage their tail is longer and switching loss degrades more noticeably; the blocking-voltage advantage of SiC is worth the most precisely in the high-voltage range — at the same 1200V, the loss penalty of SiC is far smaller than that of an IGBT. That is why about 77% of 800V models use a SiC main drive (relayed by a July 2026 brokerage monthly report, on NE Times figures), while the 800V migration itself is the main reason the SiC device market grew about 25% in 2026 (Yole basis) — the two make each other.

But the "tie-up" is an economic choice, not a physical necessity: 800V can also use IGBTs (with performance discounted), and 400V can also use SiC (on company figures the loss can still fall by 30%–50%). Conversely, watch out for the basis trap: in marketing, numbers such as "SiC adds 5%–10% of range" are mostly the combined gain of the whole platform — "800V architecture + SiC devices + weight reduction in the vehicle's low-voltage system" — and cannot all be booked to the device; looking only at the device's efficiency contribution over the CLTC cycle, company figures are mostly in the 3–5 percentage-point band.

#### The cost ledger: where the extra money is earned back

It is expensive for a structural reason: substrate crystal growth is slow and cutting wastes a lot, putting the substrate at more than 40% of the cost of a SiC power device and module (figures from a leading domestic substrate maker). The price curve is coming down fast — automotive SiC MOSFET discretes (international majors, large-customer basis) fell from 6.0–6.5 US dollars in 2024 to 3.0–3.5 US dollars in 2026; 6-inch substrates fell from about 4,500 yuan per wafer in early 2024 to about 1,500 yuan per wafer in 2026 and have stabilised, while 8-inch lines had reached about 4,000 yuan per wafer by mid-2026 (JPMorgan research report basis).

At vehicle level the arithmetic is: what the device premium costs, set against the battery capacity saved through efficiency — for the same range requirement the battery can shrink by several kWh, and long-range and high-performance models pay it back first; that is also the path by which SiC spreads down from premium cars. As of 2026, SiC accounts for about thirty percent of main drives, and how fast it moves down into mid- and low-priced models basically depends on how fast substrate and device prices fall.

#### Failure modes and field criteria: short circuit, gate oxide and junction temperature

The failure modes of a SiC MOSFET are not exactly those of a silicon IGBT; three are most common in the field, and all of them can be screened first with a multimeter and static parameter tests with the power off:

- Bridge-leg shoot-through / short-circuit breakdown. The symptom is the main drive reporting "overcurrent" or "desaturation", a current spike on the DC bus, and in severe cases a cracked module housing. Criterion: with the power off, test D-S on the diode range — normally the body diode's forward drop can be read in one direction (a few volts for SiC, clearly higher than silicon's roughly 0.7 V) while the other direction blocks; if D-S is close to 0 Ω (below 1 Ω) in both directions, the die has broken down. Handling: replace the power module and check the gate turn-off negative voltage (commonly -4 V), the dead time and the desaturation protection; prevention relies on desaturation detection turning off within microseconds and on active clamping in the gate loop.
- Gate-oxide degradation. The symptom is threshold-voltage drift and rising on-resistance, which shows up as higher temperature rise and lower efficiency at the same operating condition. Criterion: at the same junction temperature and gate voltage, a Vth shift of more than 0.5 V from the factory value, or an Rds(on) increase of more than 20%, counts as degradation; if G-S falls from its normal high resistance to tens of ohms, the gate oxide has broken down. Handling: replace the whole module; prevention is keeping gate-voltage stress within spec and avoiding long-term high-temperature operation.
- Junction-temperature overrun. The symptom is the junction temperature climbing as thermal resistance degrades, tripping over-temperature power derating. Criterion: the junction temperature exceeds the package rating (175 °C is common for automotive modules; the datasheet governs) and repeatedly trips protection, or the thermal resistance from case to junction rises more than 20% from its initial value. Handling: check coolant flow and the thermal interface; prevention is junction-temperature estimation and derating at controller level rather than relying only on an NTC measuring case temperature.

What the three have in common is "measure static parameters first, then talk about replacement": the two DC resistances D-S and G-S plus Vth and Rds(on) separate short circuit, gate oxide and degradation — far safer than powering up and retesting.

### 使用场景

**什么时候用**

- When you see a claim that "SiC adds X% of range", first separate the device's own contribution from the combined 800V + SiC platform gain

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Combined platform gain</span><span class="mk-tag green">5%–10% of range</span></div><div class="mk-row between"><span>Device-only CLTC contribution</span><span class="mk-tag blue">3–5 percentage points of efficiency</span></div><div class="mk-row between"><span>Relationship</span><span class="mk-tag gray">combined ≠ device alone</span></div></div>
```

- When assessing mainstream configurations in 2026, use the penetration numbers to place it

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Main-drive SiC share (Jan–May)</span><span class="mk-tag blue">about 30.9%</span></div><div class="mk-row between"><span>SiC main drive within 800V models</span><span class="mk-tag green">about 77%</span></div></div>
```

**什么时候不用**

- Equating 800V with SiC: the two dimensions can be combined freely

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag gray">800V + IGBT</span><span>feasible · performance discounted</span></div><div class="mk-row"><span class="mk-tag gray">400V + SiC</span><span>feasible · gains shrink</span></div><div class="mk-alert">⚠ The tie-up is an economic choice, not a physical necessity</div></div>
```

- Taking bench peak efficiency as the vehicle's range gain: one operating point cannot stand in for a drive cycle

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Inverter peak 99%</span><span>single-point basis</span></div><div class="mk-row between"><span class="mk-tag gray">Vehicle CLTC</span><span class="mk-tag gray">weighted over the drive cycle</span></div></div>
```

### 容易混淆

- vs **Silicon IGBT**：both are switching devices inside the inverter. An IGBT is a bipolar device with a turn-off tail, but it is mature, cheap and good enough; a SiC MOSFET is a unipolar device with no tail, low loss at high frequency, but more expensive. Between the two there are also transitional forms such as the "hybrid module" (IGBT + SiC diode) — this is not an all-or-nothing one-shot replacement.
- vs **Gallium Nitride (GaN)**：also a wide-bandgap semiconductor. Automotive main drives are dominated by SiC (1200V class, high current); GaN is at present mostly used in high-frequency, low-power segments such as on-board chargers and DC-DC, and the two battlefields barely overlap.
- vs **800V Platform**：one is a voltage architecture and the other a class of device, with no necessary tie — 800V can use IGBTs and 400V can use SiC. What ties the two together is the economics: in the high-voltage range SiC's loss advantage is worth the most.

### 选择题

The switching loss of a SiC MOSFET is markedly lower than that of a silicon IGBT. What is the root mechanism?

- A. The wider bandgap makes its on-resistance close to zero
- B. Unipolar conduction with no turn-off tail current, plus a high critical field strength that makes the conducting layer thinner
- C. The higher switching frequency spreads the loss thinner

答案: B

解析: A overstates it — a wide bandgap gives a thinner conducting layer and lower specific on-resistance, not zero resistance. C reverses cause and effect: it is precisely because the loss per switching event is low that the frequency can be raised; frequency is the result, not the cause. The root is B: a unipolar device has no tail from minority-carrier recombination, and the material properties bring conduction loss down at the same time.

### 告诉 AI

Compare the device solution of a given car's main-drive inverter: power device type (silicon IGBT / hybrid module / SiC MOSFET), bus voltage platform (400V / 800V), inverter peak efficiency, CLTC-cycle efficiency or range gain — noting the source and publication date for each item. If the marketing mentions "the gain from SiC", state whether that figure is on a device-only basis or a combined 800V + SiC platform basis; for items you cannot find, write "not disclosed" rather than inferring the device type from the voltage platform.

### 接下来学什么

- [[reducer]] —— next stop: after speed and torque leave the motor, a pair of gears still stands in between
- [[motor-controller]] —— back one stop: which box these switches sit in, and how they are driven
- [[multi-in-one-drive]] —— the space saved by SiC and high frequency is exactly the margin for pushing integration further

### 来源

- Comprehensive comparison of SiC and IGBT traction systems — inverter efficiency 99.1% vs 97.1%, about 5% better energy consumption over the JC08 cycle (Applied Energy paper)：https://www.sciencedirect.com/science/article/abs/pii/S0306261916306560
- 30 kW SiC traction inverter prototype — peak efficiency 99.5%, power density 15 kW/L (IEEE APEC 2018)：https://ieeexplore.ieee.org/document/8341204
- 1200V/400A SiC module with about 80% lower switching energy loss than a silicon IGBT module (Semikron team, IEEE)：https://ieeexplore.ieee.org/document/7988909
- Main-drive SiC MOSFET share about 30.9% (insurance-registration basis, Jan–May 2026) and about 77% SiC main-drive penetration among 800V models (Guosen Securities energy-electronics monthly report, 2026-07-17, on NE Times figures)：https://www.eet-china.com/mp/a511941.html
- Substrate accounting for more than 40% of SiC power device and module cost, switching loss reduced by over 75% (Sanan Optoelectronics industry interview, reposted by the Fujian Provincial Department of Industry and Information Technology, 2024-03-25)：https://gxt.fujian.gov.cn/zwgk/xw/hydt/xydt/202403/t20240325_6419222.htm
- Automotive SiC MOSFET price trend (6.0–6.5 US dollars in 2024 → 3.0–3.5 US dollars in 2026) and substrate prices (JPMorgan research report, 2026-05-27)：https://finance.sina.com.cn/stock/hkstock/marketalerts/2026-05-27/doc-inhzhxzw0900118.shtml
- 800V SiC e-drive with loss reduced 50%–70% and CLTC overall efficiency up 3%–5% (Neta Auto Haozhi e-drive technology launch, company figures)：https://icspec.com/news/article-details/2106608
- High-ambient-temperature, high-power-density SiC motor drive controller (research prototype: 105℃ ambient, 127 kW peak power, 47.8 kW/L power density; the paper cites about 23.5 kW/L as the power-density limit of silicon-based controllers) (Transactions of China Electrotechnical Society, 2025)：https://dgjsxb.ces-transaction.com/fileup/HTML/2025-15-4889.htm