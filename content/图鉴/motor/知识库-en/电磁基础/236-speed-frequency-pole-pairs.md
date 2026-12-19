## 236. Speed, Frequency and Pole Pairs

- id: `speed-frequency-pole-pairs`
- 主题: `t2`

### 你可能会说

> On the same 50 Hz grid, one motor turns 3000 and another only 750 — what decides this multiple?

### 是什么
Put two motors side by side on the same 50 Hz grid and their speeds differ fourfold. The difference is not voltage or power but how the magnets are laid around the rotor: poles sit in pairs around the circumference, and one N/S pair counts as one pole pair. The more pole pairs, the shorter each step of the field around the circle, the more electrical cycles one revolution needs, and the slower it turns at the same frequency. The formula comes later; first look at the circle.

### 别名
Synchronous speed formula、60f/p、Pole-pair conversion、Field speed

### 正文分点

#### One electrical cycle, how far the field moves
Each time the winding current completes one cycle, the air-gap field advances by exactly one pole-pair spacing — that is "one electrical revolution". If several pole pairs are spread around the circle, finishing one pair moves the field only a fraction of the circumference: one current cycle, a fraction of a turn. The electrical rhythm stays fixed; the mechanical step is set by how many pole pairs sit on the circle.

#### Two symbols: n and p
Speed n: how many turns per minute, in r/min; in plain words "how many revolutions a minute", written under each ring in the figure.
Pole pairs p: how many N/S pairs sit around the circle, dimensionless; in plain words "how many N poles there are", counted directly — one pair on the left of the figure, four on the right.
This card adds only these two symbols; frequency f (cycles per second, in Hz) is borrowed and appears in the formula below.

#### Write it out: n = 60f/p
The field turns f/p revolutions per second; multiply by 60 for minutes: n = 60f/p. The units line up — f is in 1/s, dividing by dimensionless p keeps 1/s, and multiplying by 60 s/min gives r/min. At 50 Hz: p = 1 gives 3000, p = 2 gives 1500, p = 4 gives 750 r/min. A synchronous rotor takes exactly this speed; an induction rotor sits a little lower, and the gap is the slip.

#### Pole pairs as a design knob
With pole pairs fixed, torque and speed trade inversely at the same power: double p, halve the speed, roughly double the torque — low-speed high-torque machines are naturally multi-pole. The other direction has a price: at the same shaft speed, a larger p varies the winding flux faster, raising iron loss and reactance. Few poles for speed, many poles for torque — the first fork of electromagnetic design, not a parameter to change later.

#### Where the "gearbox" picture breaks
Thinking of pole pairs as gear ratios is intuitive, but a gear can shift while running while pole pairs are fixed at build time; a gear changes only the split of speed and torque, whereas pole pairs also shift electrical frequency, iron loss and cogging frequency. And an induction machine never reaches this number: its rotor always falls below synchronous speed.

#### Electrical angle: mechanical angle times pole pairs
The winding does not see a mechanical angle but an electrical one: θe = p × θm. One mechanical revolution of 360° sweeps p × 360° of electrical angle. With p = 1 one mechanical turn is exactly one electrical cycle; with p = 4 one mechanical turn carries four electrical cycles. The "pole pairs" parameter in a drive is precisely this conversion: the encoder reports a mechanical angle, and multiplying it by p gives the phase where the current vector must sit. The relation also works backwards as a field test: the drive displays its output electrical frequency f_out, a tachometer reads mechanical speed n, and the two must satisfy f_out = n × p / 60; if they do not, the pole-pair parameter or the nameplate pole count is wrong.

#### Orders of magnitude: from 2 poles to 12
On a 50 Hz grid the synchronous speed follows 60 × 50 ÷ 2p: 2 poles 3000, 4 poles 1500, 6 poles 1000, 8 poles 750, 10 poles 600, 12 poles 500 r/min (calculated values). On 60 Hz multiply by 1.2: 3600 / 1800 / 1200 / 900. An induction motor's rated speed is below that by the slip — 4 poles at 50 Hz with 2% slip is about 1470 r/min (typical value, varying with load and design; not a standard value).
Pole pitch τ = πD / (2p): with a stator bore D = 200 mm, 4 poles give τ ≈ 157 mm and 8 poles τ ≈ 78.5 mm (calculated values). Flux per pole Φ ≈ B_δ × τ × l, where B_δ is the air-gap flux density and l the stack length; at B_δ = 0.8 T and l = 150 mm an 8-pole machine carries about 9.4 mWb per pole (calculated value). More poles means less flux per pole, so the yoke cross-section can be thinner — one route to material saving in multi-pole machines, and the reason frame length and diameter must be rebalanced.

#### Torque, speed and power: two versions of one frame
P = Tω = T × 2πn/60, which in engineering units becomes T = 9550 P / n (P in kW, n in r/min, T in N·m). The same 10 kW is 63.7 N·m at 1500 r/min, 127.3 N·m at 750 r/min and only 31.8 N·m at 3000 r/min (calculated values). So "many poles for low-speed torque" does not mean stronger magnets; it means the same power spread over a lower speed. Conversely, the same frame built as 2 poles has small torque and high speed, making bearings and critical speed the mechanical bottleneck; built as 8 poles it has large torque, but end windings, yoke and ventilation all change, so frame utilization and temperature rise must be recalculated.

#### Choosing pole pairs: the price of two approaches
Low speed at high torque can be had two ways: multi-pole direct drive, or few poles plus a gearbox. Multi-pole direct drive removes the gearbox's efficiency loss (about 1%–3% per gear stage, typical value), backlash and lubrication, but the electrical frequency is high: an 8-pole machine at 12000 r/min runs at f = 12000 × 4 ÷ 60 = 800 Hz (calculated value). Iron loss rises with an empirical exponent on frequency (roughly the 1.3–1.6 power, the exponent depending on the steel grade and flux density — an empirical rule, not a standard value), winding AC resistance grows through the skin effect, and leakage reactance X = 2πfL grows with it: the same 10 mH of leakage is 3.14 Ω at 50 Hz and 50.3 Ω at 800 Hz (calculated values), so power factor and field-weakening capability must be re-evaluated.
Few poles plus a gearbox keeps the high speed in the motor and hands torque to the gears: the motor itself is light, but a mechanical loss, backlash and an extra maintenance point appear. Multi-pole designs also carry a hidden cost: cogging and torque-ripple frequencies rise with pole count (cogging frequency relates to the least common multiple of poles and slots), hurting low-speed smoothness and noise; few-pole designs need a longer stack or larger diameter to recover torque, so the frame grows instead. Neither route is universally better; the choice follows the efficiency budget, maintenance conditions and low-speed smoothness requirements.

#### How to use the standards
GB/T 2900.25-2008 "Electrotechnical terminology — Rotating machines" fixes the normative definitions of synchronous speed, pole and pole pair; use its wording in reports and supplier conversations, and never mix "pole count" with "pole pairs". GB/T 755-2025 "Rotating electrical machines — Rating and performance" (identical to IEC 60034-1:2022, effective 2026-02-01) states that rated output is promised at rated voltage and rated frequency; operating at a frequency away from rated is operation under deviated rated conditions and must be assessed against the standard's deviation limits and temperature-rise requirements — 60 Hz data cannot simply be reused at 50 Hz. GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors" sets grades by pole count (2/4/6/8 poles each have their own minimum), so the efficiency threshold for one power differs with pole count; check the efficiency grade when choosing poles. Specific clauses and limits are as given in the standard text.

#### Failure modes and field criteria
- Wrong pole count / pole pairs registered: the pole-pair parameter in the drive or servo does not match the motor. The symptom is a commanded speed and a measured speed that differ by an integer factor (2× and 4× are common), or violent current oscillation at low speed and an overcurrent trip as soon as load is applied. Criterion: read the drive's output electrical frequency f_out and the tachometer speed n at the same time, compute n_calc = 60 f_out / p, and recheck the parameter and nameplate if they disagree; the encoder electrical angle also depends on p, so a wrong pole-pair count shifts commutation by whole multiples — the machine may spin light but lose synchronism under load.
- Over-frequency operation (f above rated): taking a 4-pole motor from 50 Hz to 100 Hz doubles speed to 3000 r/min; iron loss rises with the frequency exponent, mechanical loss rises with speed, and temperature rise may exceed the limits GB/T 755-2025 sets by insulation class (for class B/F/H the resistance-method temperature-rise limits are of the order of 80/105/125 K; the exact values and measurement conditions are as given in the standard text). Field criteria: at the same load the winding runs clearly hotter than at the rated point, no-load current and no-load loss both rise, and bearing temperature climbs; over-frequency also needs field weakening, otherwise back-EMF hits the DC-bus ceiling and current runs away.
- Grid frequency deviation: when a 50 Hz grid actually wanders between 49.5 and 50.5 Hz, the 4-pole synchronous speed moves between 1485 and 1515 r/min (calculated values). Any judgement of load factor or fault based on speed must record frequency as well; a frequency deviation is not a slip anomaly. Criterion: read the frequency meter and the tachometer together — if both deviate in the same direction, the motor is not the problem.

#### Common variants (typology)
- 2 poles (p = 1): 3000 r/min at 50 Hz, the highest speed, large flux per pole and a thick yoke; suited to fans and pumps. Torque is small and bearings plus critical speed are the bottleneck.
- 4 poles (p = 2): 1500 r/min, the industrial workhorse, a compromise between efficiency and power factor; GB 18613-2020 efficiency grades cover it most completely, and it is the default for general-purpose motors.
- 6 poles (p = 3): 1000 r/min, medium-low speed with higher starting torque; common in compressors, conveyors and mixers.
- 8 poles (p = 4): 750 r/min, low speed and high torque; common in direct drive, extruders and winding. The electrical-frequency and iron-loss penalty becomes visible.
- 10/12 poles (p = 5/6): 600/500 r/min, even more torque and a flatter yoke, but power factor and iron loss keep degrading; normally run from an inverter.
- Permanent-magnet synchronous (PMSM): pole pairs are set by the number of magnet blocks, commonly 4–8 pairs (8–16 poles) in traction drives (typical values, varying by manufacturer); at high speed the electrical frequency can reach several hundred Hz to above 1 kHz. The speed formula is the same as for induction machines, but the rotor is strictly synchronous with no slip.

Boundary: this card covers only the synchronous-speed formula and pole pairs as a design knob; how the field is produced and its dimensions belong to [[magnetic-field-basics|Magnetic Field Basics]]; slip and loaded speed of induction machines belong to t3; variable-frequency speed range belongs to [[speed-range-design|Speed-Range Design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="End-view orthographic schematic: a 2-pole ring at 3000 r/min on the left and an 8-pole ring at 750 r/min on the right; twice the pole pairs at the same frequency gives half the speed, with n = 60f/p at the top">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="105" cy="88" r="38" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M67 88 A38 38 0 0 1 143 88" fill="none" stroke="var(--orange)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M143 88 A38 38 0 0 1 67 88" fill="none" stroke="var(--purple)" stroke-width="14" stroke-opacity=".75"/>
  <text x="105" y="42" text-anchor="middle" fill="var(--text-2)">2 poles, p = 1</text>
  <line x1="105" y1="46" x2="105" y2="50" stroke="var(--text-3)" stroke-width="1"/>
  <text x="105" y="166" text-anchor="middle" fill="var(--green)">3000 r/min</text>
  <line x1="105" y1="152" x2="105" y2="126" stroke="var(--green)" stroke-width="1"/>
  <circle cx="295" cy="88" r="38" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M333 88 A38 38 0 0 1 321.87 61.13" fill="none" stroke="var(--orange)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M321.87 61.13 A38 38 0 0 1 295 50" fill="none" stroke="var(--purple)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M295 50 A38 38 0 0 1 268.13 61.13" fill="none" stroke="var(--orange)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M268.13 61.13 A38 38 0 0 1 257 88" fill="none" stroke="var(--purple)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M257 88 A38 38 0 0 1 268.13 114.87" fill="none" stroke="var(--orange)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M268.13 114.87 A38 38 0 0 1 295 126" fill="none" stroke="var(--purple)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M295 126 A38 38 0 0 1 321.87 114.87" fill="none" stroke="var(--orange)" stroke-width="14" stroke-opacity=".75"/>
  <path d="M321.87 114.87 A38 38 0 0 1 333 88" fill="none" stroke="var(--purple)" stroke-width="14" stroke-opacity=".75"/>
  <text x="295" y="42" text-anchor="middle" fill="var(--text-2)">8 poles, p = 4</text>
  <line x1="295" y1="46" x2="295" y2="50" stroke="var(--text-3)" stroke-width="1"/>
  <text x="295" y="166" text-anchor="middle" fill="var(--green)">750 r/min</text>
  <line x1="295" y1="152" x2="295" y2="126" stroke="var(--green)" stroke-width="1"/>
  <text x="200" y="22" text-anchor="middle" fill="var(--brand)">n = 60f / p</text>
  <text x="200" y="194" text-anchor="middle" fill="var(--text-2)">Same frequency: twice the pole pairs, half the speed</text>
  <text x="200" y="212" text-anchor="middle" fill="var(--text-3)">End view: orange N / purple S; f = supply frequency</text>
  </g>
</svg>
```

### 一句话
Same frequency, double pole pairs, half speed: 2 poles 3000, 8 poles 750 r/min.

### 使用场景
**什么时候用**
- Estimating synchronous speed from grid frequency and pole count, checking nameplate speed
- Trading "many poles for low-speed torque" or "few poles for high speed" in selection
- Estimating electrical frequency and iron-loss levels, pricing high-speed ambitions

**什么时候不用**
- DC machine speed control — DC speed follows voltage and field
- Exact loaded induction speed — the rotor sits below synchronous by the slip
- Arbitrary inverter-fed speeds — f is a variable; the formula holds, but the drive sets f

### 主线位置
当前: 2
标题: Grasp the principles
说明: Nineteenth card: one formula binds speed, frequency and pole pairs — the first fork of AC machine design

1. Read the phenomenon —— one grid, two speeds
2. See the origin —— one electrical cycle moves only 1/p of a turn
3. Keep the formula —— n = 60f/p and its units
4. Meet the knob —— pole pairs trade speed for torque
5. Know the limits —— slip, variable frequency, fixed pole pairs

### 容易混淆
- vs **Slip**：n = 60f/p gives the field (synchronous) speed; an induction rotor sits below it by the slip — nameplate speeds run slightly lower.
- vs **Poles versus pole pairs**：2 poles = 1 pole pair (p = 1); the formula takes pole pairs p while nameplates often print poles 2p — divide by two before substituting.
- vs **The DC speed formula**：DC speed follows voltage and field strength; 60f/p does not cross machine types.

### 选择题
A 4-pole three-phase induction motor runs on a 50 Hz grid. Its synchronous speed is?
- A. 3000 r/min
- B. 1500 r/min
- C. 750 r/min
- D. 1000 r/min
答案: B
解析: See "Write it out": 4 poles means p = 2, so n = 60 × 50 ÷ 2 = 1500 r/min. That is the field speed; a loaded induction rotor sits a few percent lower.

### 接下来学什么
- [[pole-pairs-in-pmsm]] —— t3 on pole pairs' specific couplings inside a PMSM
- [[rotating-magnetic-field]] —— back to the field speed's origin
- [[speed-range-design]] —— t8 turns speed range into a design decision

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings: EMF and MMF" (rotating MMF speed versus pole pairs): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current" (frequency, period and electrical angle): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 2900.25-2008 "Electrotechnical terminology — Rotating machines": General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2008 (identical to IEC 60050-411:1996; definitions of synchronous speed, poles and pole pairs)
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": State Administration for Market Regulation; Standardization Administration of China, 2025 (identical to IEC 60034-1:2022; rated frequency, deviated rated conditions and temperature-rise limits)
- GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": State Administration for Market Regulation; Standardization Administration of China, 2020 (minimum efficiency by pole count)
- GB/T 3102.5-1993 "Quantities and units of electricity and magnetism": State Bureau of Technical Supervision, 1993 (equivalent to ISO 31-5:1992; units and dimensions of speed, frequency and torque)
