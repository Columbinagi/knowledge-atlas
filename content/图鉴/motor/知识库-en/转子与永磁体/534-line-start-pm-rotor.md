## 534. Line-Start PM Rotor

- id: `line-start-pm-rotor`
- 主题: `t5`

### 你可能会说

> A PM motor that starts straight off the grid without an inverter? How does its rotor "spin itself up"?

### 是什么
A line-start PM rotor adds a squirrel cage around the magnets: starting rides the cage's asynchronous torque up to near-synchronous speed, where magnet and reluctance torque pull it into synchronism — an asynchronous launch with synchronous running.

### 别名
Line-start rotor、Caged PM rotor、LSPM rotor、Hybrid rotor

### 正文分点
#### Why a pure PM rotor cannot start from the grid

On a direct grid start the stator field appears at synchronous speed the instant the breaker closes (4 poles at 50 Hz: n_s = 60f/p = 1500 r/min, calculated), while the rotor is still standing. Between a pure PM rotor and that field there is only synchronous torque: the average exists only near zero slip; at standstill it cancels within one electrical period, and the magnets also induce braking components in the stator winding — the rotor judders in place instead of accelerating.

Induction torque, by contrast, comes from slip: at the instant of starting s = 1, the rotor circuit sees a frequency s·f = 50 Hz, the cage-bar currents interact with the air-gap field and produce asynchronous torque, dragging the rotor up from zero. A line-start PM rotor borrows exactly that cage so it can run as an induction machine first and a synchronous machine afterwards.

So the inability to self-start is not a matter of weak magnets but of a missing path for asynchronous torque; with the cage fitted, slip falls from 1 towards zero (at s ≈ 0.05 the rotor-side frequency is only 2.5 Hz) and the asynchronous torque hands over.

#### Two phases: the cage pulls up, the magnets pull in

Phase one is the asynchronous stretch (s from 1 down to about 0.05): cage torque accelerates the rotor, with a torque-slip curve of the same origin as an induction machine. Here the magnets are a burden rather than a help — their pulsating torque (2p cycles per revolution) rides on the accelerating torque, the starting current is large (typical values, a few times rated current depending on design), and the bars and end rings heat up.

Phase two is pull-in: as speed approaches synchronism, slip vanishes and asynchronous torque falls; to cross the critical pull-in slip, the pull-in torque (magnet torque plus reluctance torque) must exceed the load torque plus the torque needed to accelerate the inertia. Pull-in succeeds and the rotor locks at 1500 r/min; pull-in fails and speed oscillates around synchronous speed, stator current swings periodically, and the windings and cage keep heating.

Inertia and load type decide the outcome: pumps and fans are square-torque loads and are light at low speed, so pull-in is easy; compressors and belt conveyors, constant-torque or high-inertia, buy pull-in margin through design — more magnets, larger bar section, double-cage — at the price of efficiency or space.

#### What the cage costs in structure

- Slot-area competition: the bars sit near the air-gap rim, the magnet slots inside, and both fight for the same yoke; a larger bar section buys starting torque but shallows the magnet slots and lowers ψf (flux linkage per pole), discounting power density for the same frame.

- Steady-state loss: at synchronism the bars theoretically carry no current, but air-gap flux harmonics still induce eddy currents in the bars and end rings, adding loss and local temperature rise; surface-mount LSPM often puts the bars outboard of the magnets so the cage doubles as a harmonic shield, turning this cost into a benefit.

- The process is chained by sequence: a die-cast cage forms bars and end ring in one shot (pouring temperature typically 680–720 °C, varying with alloy and process) and must precede magnet assembly; magnets dislike heat, so magnetizing and curing order is locked.

- Starting thermal capacity: on repeated starts, the bars and end rings set the number of starts allowed, and heavy-duty duties need their own calculation rather than copying an induction motor's starting frequency.

#### The boundary against the inverter-fed route

An inverter-fed PMSM soft-starts through its controller from low frequency and low voltage; the rotor needs no asynchronous path at all and the magnets can be maximal, at the cost of an inverter and position/current sensing. The criterion is simple: inverter available → pure PM rotor (topology in [[rotor-overview|Rotor Overview]]); grid only → line-start rotor.

That boundary splits the market: grid-direct pumps, fans, compressors and textile machinery take the line-start route (textile has a standard aimed directly at line-start PM synchronous motors, GB/T 25303-2010, frames 90–225); automotive traction, servo and wide-speed-range duties take the inverter route. In grid-direct duty the selling point of a line-start PM motor is efficiency and freedom from maintenance, with efficiency classes and energy thresholds under GB/T 32891.1-2016 and GB 18613-2020 (scope and limits as given in the standard text).

#### Dimension chain and assembly order

Punching (cage slots + magnet slots + flux bridges) → stacking → die-cast cage or copper bars brazed to end rings → inspection of the bar-to-end-ring joint (porosity, cracks) → magnet insertion (surface or interior) → curing/potting → magnetization → sleeve or banding (surface mount) → balancing → insertion into the stator → air-gap check.

Two links in the dimension chain are most sensitive: the bar position on the air-gap side — the further out, the lower the starting leakage reactance and the higher the starting torque, but also the higher the harmonic and steady-state loss; and the widths of the magnet slots and flux bridges — too thick bridges leak flux and lower ψf, too thin and stacking and high-speed centrifugal strength suffer (bridge design in [[flux-barriers-and-bridges]]). The air gap itself is a link too: 0.3–0.6 mm is common in small machines (typical values, varying with frame and maker), and uneven air gap degrades both starting torque and steady-state vibration.

The order carries one hard constraint: magnetize before die-casting and the magnets get baked at pouring temperature, an irreversible demagnetization. LSPM process routes are therefore almost always cage first, magnets second.

#### How the standard clauses are used

- GB/T 25303-2010 Technical specification for high-efficiency textile-purpose PM synchronous motors (frames 90–225): the current standard aimed directly at line-start PM synchronous motors; efficiency, performance and test requirements for frames 90–225 follow it — the most direct yardstick in this niche.

- GB/T 22711-2019 Technical specification for high-efficiency three-phase PM synchronous motors (frames 132–280): the 2019 edition (issued 2019-08-30, effective 2020-03-01, replacing the 2008 edition) covering frames 132–280; it addresses the same class of grid-direct high-efficiency motors, split from GB/T 25303-2010 by frame range and industry.

- GB/T 1029-2021 Test methods for three-phase synchronous machines: the methodology for efficiency, temperature rise, pull-in and pull-out tests; starting current, starting torque and pull-in torque of line-start machines fall inside this method family.

- GB/T 32891.1-2016 Rotating electrical machines — Efficiency classes (IE code) — Part 1: Line-operated AC motors: the efficiency classification that a grid-direct line-start PM motor is benchmarked against.

- GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors: the mandatory energy threshold; scope and limits as given in the standard text — confirm the model falls inside the scope before selection.

- GB/T 755-2025 Rotating electrical machines — Rating and performance: the general basis for rating, temperature rise and performance guarantees; starting frequency and temperature limits finally align with it.

- GB/T 13560-2017 Sintered neodymium iron boron permanent magnets: the material basis for magnet grades; pull-in torque and demagnetization resistance are chosen here (grade suffixes H/SH/UH correspond to different maximum service temperatures, values as in the standard text and maker data sheets).

#### Failure modes and field criteria

- Pull-in failure: after starting, speed oscillates continuously around synchronous speed, stator current swings periodically, vibration and temperature rise climb, and eventually over-current or thermal protection trips. Criteria: non-decaying speed oscillation, a periodic current envelope, continuously rising winding temperature; check load inertia and load torque first, then the design pull-in margin.

- Broken bars or cracked end rings: starting torque falls, starting time lengthens, and sidebands appear in the running current — the (1−2s)f and (1+2s)f components (96 Hz and 104 Hz at s ≈ 0.02, calculated) rise, the classic signature of a broken bar. Criterion: sideband amplitude clearly above the baseline, together with a longer start and higher temperature rise.

- Demagnetization on starting: heavy or repeated starts push the magnet operating point past the knee, no-load back-EMF falls below the factory value (typically a single-digit percentage, criterion per customer specification or batch mean) and pull-in gets harder. Criterion: back-EMF clearly below the factory or batch reference, with the drop concentrated after heavy starting.

- Cage overheating or end-ring burnout: more consecutive starts than the thermal capacity allows, the end ring runs hottest, showing discoloration and cracks at casting porosity. Criterion: start count and start time beyond the design allowance, abnormal end-ring temperature rise.

- Uneven air gap or rub: heavy vibration and noise at start, and a teardown shows rub marks on one side of the air gap and wear on bars or sleeve. Criterion: air-gap deviation beyond drawing tolerance and rub marks concentrated on one side.

#### Common variants (typology)

- Single cage / double cage / deep bar: double cages and deep bars use skin effect so the effective resistance rises at start — high starting torque with low running loss; a single cage is simpler but can only compromise between start and run. The actual ratios depend on slot shape and slip and are design calculations.

- Bar position: outboard of the magnets (doubling as a harmonic shield) vs inboard or inside the flux bridges (tighter space, weaker shielding); position sets the trade between starting torque and steady-state loss.

- Surface-mount vs interior LSPM: surface mount uses magnet material well and is simple to build, but the sleeve and centrifugal strength limit it; interior designs add reluctance torque, resist demagnetization better and pull in harder, at the cost of a more complex punching (see [[flux-barriers-and-bridges]]).

- Copper bars vs die-cast aluminium: copper gives better starting torque and thermal capacity but needs bar insertion and end-ring brazing; die-cast aluminium is a single shot and cheaper, the mainstream for small and medium LSPM.

- Auxiliary poles / asymmetric magnetic circuit: auxiliary iron poles between the magnets improve magnetic symmetry at start, reducing braking torque and starting dead points.

Boundary: this card covers only why a line-start PM rotor needs a cage, how the asynchronous launch and the pull-in split the job, the structural price and the failure criteria; cage-induction operation belongs to [[squirrel-cage-induction-motor]], pure PM rotor topology to [[rotor-overview]], bridge and barrier design to [[flux-barriers-and-bridges]], magnet demagnetization to the magnet cards in t5, cage casting and magnetization to t7, inverter control and soft starting to t6, and balancing to [[rotor-balancing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve (speed versus time): the vertical axis is speed and the horizontal axis is time; speed rises from zero under the asynchronous torque of the cage, then oscillates around synchronous speed with decreasing amplitude and settles onto the dashed synchronous-speed line labelled 1500 r/min">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="60" y1="180" x2="60" y2="46" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M60 40 l-4 9 l8 0 Z" fill="var(--gray-4)"/>
    <line x1="60" y1="180" x2="378" y2="180" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M384 180 l-9 -4 l0 8 Z" fill="var(--gray-4)"/>
    <line x1="60" y1="70" x2="372" y2="70" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="5 4"/>
    <path d="M66 178 L78 166 L90 154 L102 140 L114 127 L126 116 L138 108 L150 100 L162 92 L174 85 L186 79 L196 75 L200 62 L210 82 L220 63 L232 80 L244 64 L256 77 L268 65 L280 74 L292 67 L304 73 L316 68 L330 71 L350 70 L370 70" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="20" y="44" fill="var(--text)">Speed</text>
    <text x="150" y="42" fill="var(--text)">Sync 1500 r/min</text>
    <line x1="240" y1="44" x2="350" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="70" y="94" fill="var(--text)">Cage pull-up</text>
    <line x1="150" y1="98" x2="126" y2="116" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="240" y="112" fill="var(--text)">Pull-in swing</text>
    <line x1="262" y1="110" x2="256" y2="77" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="340" y="200" fill="var(--text)">Time</text>
    <text x="60" y="212" font-size="12" fill="var(--text-3)">Cage pulls up; magnets pull in</text>
  </g>
</svg>
```

### 一句话
Cage bars spin the rotor up; near sync the magnets lock it.

### 使用场景
**什么时候用**
- Grid-direct duties (pumps, fans, compressors) choosing an efficient motor
- Seeing the boundary between line-start and inverter-fed PMSM
- Analyzing "hums near synchronous speed, fails to pull in" reports

**什么时候不用**
- Inverter-fed automotive drives — no cage wanted
- Cage casting processes — the materials topic
- Pure induction comparison — the cage induction card (t1)

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotor family's hybrid: asynchronous launch grafted onto synchronous running

1. Keep the pain —— a pure PM rotor cannot self-start on the grid
2. Keep the structure —— cage bars ring the magnets
3. Keep the two phases —— asynchronous lift, then pull-in
4. Know the price —— magnets yield space, density discounts

### 容易混淆
- vs **Cage induction motor**：cage induction runs on slip forever; the line-start PMSM uses its cage only at launch and then runs strictly synchronous — different end states.
- vs **SynRM**：SynRM can be designed for line start (salience aids pull-in) with no magnets; line-start PMSM carries magnets for ψf — different field source.
- vs **Damper winding**：a damper winding mainly suppresses oscillations; the line-start cage mainly makes starting torque — different emphasis.

### 选择题
A line-start PM motor drives a high-inertia load; after starting, speed oscillates around synchronous speed and never pulls in. The likely cause?
- A. Cage asynchronous torque insufficient to overcome load inertia in the pull-in band
- B. Magnet grade too high
- C. Wrong winding connection
- D. Insufficient cooling
答案: A
解析: Pull-in depends on magnet/reluctance torque against load inertia; with big inertia and weak pull-in torque the rotor oscillates near synchronism — B, C and D lack direct causality.

### 接下来学什么
- [[squirrel-cage-induction-motor]] —— where the cage torque comes from
- [[rotor-design-tradeoffs]] —— place line-start in the full trade map

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electrical Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 25303-2010 Technical specification for high-efficiency textile-purpose permanent magnet synchronous motors (frames 90–225) (2010): the current standard aimed directly at line-start PM synchronous motors; the basis for efficiency, performance and test requirements for frames 90–225.
- GB/T 22711-2019 Technical specification for high-efficiency three-phase permanent magnet synchronous motors (frames 132–280) (issued 2019-08-30, effective 2020-03-01, replacing the 2008 edition): technical requirements and tests for high-efficiency three-phase PM synchronous motors.
- GB/T 1029-2021 Test methods for three-phase synchronous machines (2021): the methodology for efficiency, temperature rise, pull-in and pull-out tests.
- GB/T 32891.1-2016 Rotating electrical machines — Efficiency classes (IE code) — Part 1: Line-operated AC motors (2016-08-29): definition and classification of IE efficiency classes for line-operated motors.
- GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors (2020): mandatory energy-efficiency thresholds, with scope and limits as given in the standard text.
- GB/T 755-2025 Rotating electrical machines — Rating and performance (2025): general requirements for rating, temperature rise and performance guarantees.
- GB/T 13560-2017 Sintered neodymium iron boron permanent magnets (2017): the material basis for grades, magnetic properties and temperature characteristics.
