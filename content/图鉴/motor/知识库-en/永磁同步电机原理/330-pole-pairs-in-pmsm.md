## 330. Pole Pairs in a PMSM

- id: `pole-pairs-in-pmsm`
- 主题: `t3`

### 你可能会说

> Traction motors are often 8 or 10 poles while servos sit at 4 or 8 — what is the pole-pair count actually trading off?

### 是什么

Open the rotor and count the magnets: they come in pairs, one N and one S. One pair is one pole pair, p = 1; four magnets (N-S-N-S) are two pole pairs, p = 2. No calculation is needed — just count. It looks like a mere count, yet it decides three things: how high the electrical frequency is at a given speed, how large each pole can be, and where the cogging frequency lands. That is why it is one of the earliest parameters fixed in electromagnetic design.

The formula comes later; first remember: p is "how many N-pole pairs," and changing it moves frequency, pole size, yoke thickness and turns together.

### 别名

Pole-pair selection、The p value、Magnet-pole design、Pole-pair choice

### 正文分点

#### Pole pairs and electrical frequency
Each mechanical revolution carries the air-gap field through p cycles, so the electrical frequency is p times the mechanical speed: f = p·n / 60, with f in hertz (Hz), p dimensionless and n in revolutions per minute (r/min). Equivalently, the electrical angle is θe = p·θm in degrees: one mechanical degree is p electrical degrees. Current loops, sensorless observers and encoder electrical-angle calibration all work in the electrical domain, so this ratio is the entry to every "electrical" question (for the full conversion see [[speed-frequency-pole-pairs|Speed, Frequency and Pole Pairs]]).

At 10,000 r/min: p=2 gives about 333 Hz, p=4 about 667 Hz and p=8 about 1333 Hz. A common traction 8-pole machine (p=4) at 12,000 r/min runs at 800 Hz, while a 16-pole (p=8) machine at the same speed runs at 1600 Hz. Higher electrical frequency means more alternating loss in the iron; the inverter switching frequency is normally set at least ten times the electrical frequency (a rule of thumb, typically an 8–10 kHz class), and the current-loop bandwidth must widen too — the first cost of many poles.

#### What many poles and few poles each buy
Many poles: the pole pitch τ = π·D/(2p) (D = stator bore, mm) is short, each pole occupies less circumference, the flux per pole Φ is small, the yoke carries less flux and can be thin, end turns are short and save copper; torque density is good at low speed (direct drive, wheel hub). Few poles: large τ, fat magnets, thick yoke, long end turns, but low electrical frequency and low iron loss at the same speed — suited to high speed (spindles, compressors). With D=180 mm, p=4 gives τ≈70.7 mm while p=8 gives only 35.4 mm: half the pole pitch, and roughly half the flux per pole at the same air-gap flux density.

Many poles bring two hidden bills. First, the rotor bridges are thinner and the magnets smaller, so mechanical strength and magnet retention have less margin at high speed. Second, Ld grows with the square of the turns, so the characteristic current for field weakening, I_ch = ψf/Ld, falls and the speed range may shrink (see [[field-weakening-concept]]). "Many poles is good" holds only for low-speed high-torque duty; there is no "better," only "whom this machine serves."

#### Coupling with turns and voltage
The flux per pole is roughly proportional to pole area: Φ = Bδ·τ·L (Bδ air-gap flux density, T; τ pole pitch, m; L core length, m), in webers (Wb). Many poles mean small τ and small Φ; holding the same permanent-magnet flux linkage ψf = N·kw·Φ (N series turns per phase, kw winding factor, dimensionless; ψf in Wb) requires more series turns. More turns then raise the back-EMF at the same speed: E_phase = 4.44·f·ψf (V RMS for a sinusoidal back-EMF). Hence "many poles with many turns" is common, and it also pushes voltage demand up — with a fixed DC bus, base speed drops (see [[voltage-equation-and-emf-limit]]).

#### The formula and the design entry
Electrical frequency f, in hertz (Hz), pole pairs p (dimensionless) and mechanical speed n, in revolutions per minute (r/min), satisfy:

f = p·n / 60

This card adds p and f; n has appeared earlier, and only its unit is restated. Once p is chosen, frequency, cogging, yoke thickness, turns, torque constant and EMF constant all fall into place — changing p essentially reopens the machine's electromagnetic design. When reviewing a proposal, ask p and slot count first, then the rest.

An analogy: pole pairs are like the chainring tooth count on a bicycle — more teeth move the chain farther per crank turn. Where it fails: a chainring only changes the ratio, while pole pairs also change iron loss, pole size and cogging frequency, so it is not merely a scaling factor.

#### Worked example: same frame, 4 versus 8 pole pairs
Take one stator (stator bore D=180 mm, core length L=120 mm, air-gap flux density Bδ=0.8 T, winding factor kw=0.933) and build it as 8 poles (p=4) and 16 poles (p=8), holding ψf at 0.0507 Wb in both (calculated values):

- p=4: τ = π×0.180/8 = 70.7 mm; Φ = 0.8×0.0707×0.120 = 6.79 mWb; N = 0.0507/(0.933×0.00679) ≈ 8 turns.
- p=8: τ = π×0.180/16 = 35.4 mm; Φ = 0.8×0.0354×0.120 = 3.39 mWb; N = 0.0507/(0.933×0.00339) ≈ 16 turns.

At 3000 r/min: f = 200 Hz versus 400 Hz; E_phase = 4.44×200×0.0507 ≈ 45.0 V versus 4.44×400×0.0507 ≈ 90.0 V (line voltage 77.9 V versus 155.9 V). The torque constant Kt = 1.5·p·ψf = 0.304 versus 0.608 N·m/A: for the same 30 N·m the current is 98.7 A versus 49.3 A.

The current looks like the win, but copper loss does not fall with the square of the current: doubling the turns multiplies the phase resistance by about 4 (same slot area, half the wire cross-section), so 3I²R only drops to about 0.85 times; the copper saving comes mainly from shorter end turns, not from smaller current. What really suffers is voltage: at the same 3000 r/min the 16-pole machine already has twice the back-EMF, so with a fixed DC bus its base speed falls from about 6000 r/min to 3000 r/min; iron loss also rises with frequency (hysteresis roughly ∝ f, eddy current ∝ f²) and bites harder at high speed (see [[iron-loss-in-pmsm]]).

#### Pole pairs and cogging order
The cogging fundamental is set by the least common multiple of pole count and slot count: LCM(2p, Zs) cycles per revolution, frequency = LCM(2p, Zs)·n/60 (Hz). With Zs=54: p=4 (8 poles) gives LCM(8,54)=216, about 3600 Hz at 1000 r/min; p=8 (16 poles) gives LCM(16,54)=432, about 7200 Hz at the same speed. Higher orders usually have lower amplitude but are more likely to meet a structural mode or the current-loop bandwidth. Read this table together with the slot count when choosing p; slot-pole matching and suppression belong to [[slot-pole-combination]] and [[cogging-torque]], and this card only shows how the order moves with p.

#### Common variants (typology)
Same D=180 mm stator, different pole-pair counts (τ and f are calculated values; typical applications are engineering convention):

| Poles (p) | Pole pitch τ (mm) | f at 3000 r/min (Hz) | Turns for the same ψf | Typical use | Main cost |
|---|---|---|---|---|---|
| 4 poles (p=2) | 141.4 | 100 | ≈4 turns | High-speed spindles, general industry | Long end turns, thick yoke, low torque density |
| 6 poles (p=3) | 94.2 | 150 | ≈6 turns | Industrial pumps, fans | Compromise with no clear strength |
| 8 poles (p=4) | 70.7 | 200 | ≈8 turns | Mainstream traction | Iron loss and voltage margin start to bite |
| 12 poles (p=6) | 47.1 | 300 | ≈12 turns | Low-speed direct drive, wheel hub | High electrical frequency, thin bridges |
| 16 poles (p=8) | 35.4 | 400 | ≈16 turns | Low-speed high torque, traction sheaves | Low base speed, iron loss and centrifugal issues |

The turn counts are scaled by "Φ inversely proportional to p, ψf held constant"; real designs are also constrained by slot fill and the voltage platform, so rounded values differ slightly.

#### Failure modes and field criteria
The pole-pair count does not "fail" by itself, but it is a parameter in the controller and on the test bench, and a wrong entry shows up as a fault:

1. Wrong pole-pair setting in the controller. Symptom: low-speed shudder, high no-load current, weak under load, overcurrent or loss of synchronism as soon as the speed loop closes. Criterion: measure the no-load back-EMF with a scope; the fundamental should be f=p·n/60, and a deviation above 2% from the setting means p or the speed reading is wrong (rule out the speed sensor first).
2. Encoder or resolver pole-pair mismatch. Symptom: reversal or shudder after zero finding, electrical angle jumping p times per revolution. Criterion: turn the shaft slowly by hand; the electrical angle should sweep exactly p full 360° cycles per revolution — one more or one fewer means a wrong multiplier.
3. Magnet retention failure at high speed in a many-pole machine. Symptom: vibration and rubbing at high speed, sudden drop in back-EMF. Criterion: with the machine stopped, a three-phase back-EMF imbalance above 5%, or magnet displacement on inspection — tied to bridge thickness and retaining-sleeve choice; thermal factors are in [[magnet-temperature-risk]].
4. Speed converted with the wrong pole-pair count on the test report. Symptom: n and f in the report do not agree, the efficiency map shifts as a whole. Criterion: back-calculate with f=p·n/60; any point off by more than 2% means checking the pole-pair setting first, then encoder resolution.

#### Checking standards and tests
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": the no-load back-EMF measurement is the reference item for checking p and ψf — measure the phase EMF at a known speed; the fundamental must equal p·n/60. The standard applies to line-start three-phase PM synchronous motors and may be used by reference for inverter-fed machines; the exact scope is subject to the standard text.
- GB/T 18488-2024 "Drive motor system for electric vehicles": specifies speed, torque and power metrics and their tests; quote speed-torque relationships under its test conditions, and take the exact limits and durations from the standard text.
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": the definitions of rating and rated speed live here; align any "rated point" with it (temperature-rise limits belong to the insulation and thermal topic t8).
- GB/T 1029-2021 "Test methods for three-phase synchronous machines": applies to three-phase synchronous machines of 1 kW and above, but not to permanent-magnet synchronous machines without a DC excitation winding — using it for PMSM type tests is a common mismatch, and its "excitation" quantities have no physical meaning for a PMSM.

Boundary: this card covers only what the pole-pair count changes. Slot-pole matching (slot count and winding layout) is [[slot-pole-combination]], cogging suppression is [[cogging-torque]], base speed and the voltage equation are [[voltage-equation-and-emf-limit]], field weakening is [[field-weakening-concept]], and torque/EMF constant conversion is [[kt-and-ke-constants]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor cross-section for pole-pair comparison (section plane perpendicular to the shaft axis): left, a 2-pole rotor with two large magnets; right, an 8-pole rotor with fine alternating magnets; rotor iron is hatched and magnets are orange (N) and purple (S); below, the trade in iron loss, torque density and cogging frequency">
  <defs>
    <pattern id="hatch-330-iron" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="100" cy="92" r="62" fill="url(#hatch-330-iron)" stroke="var(--gray-4)" stroke-width="2"/>
  <circle cx="100" cy="92" r="50" fill="var(--bg)"/>
  <circle cx="100" cy="92" r="40" fill="url(#hatch-330-iron)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M100 42 A50 50 0 0 1 100 142 L100 132 A40 40 0 0 0 100 52 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1"/>
  <path d="M100 42 A50 50 0 0 0 100 142 L100 132 A40 40 0 0 1 100 52 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1"/>
  <circle cx="100" cy="92" r="12" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="292" cy="92" r="62" fill="url(#hatch-330-iron)" stroke="var(--gray-4)" stroke-width="2"/>
  <circle cx="292" cy="92" r="50" fill="var(--bg)"/>
  <circle cx="292" cy="92" r="40" fill="url(#hatch-330-iron)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <g transform="translate(292 92)">
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1" transform="rotate(45)"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1" transform="rotate(90)"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1" transform="rotate(135)"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1" transform="rotate(180)"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1" transform="rotate(225)"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1" transform="rotate(270)"/>
    <path d="M0 -50 A50 50 0 0 1 35.36 -35.36 L28.28 -28.28 A40 40 0 0 0 0 -40 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1" transform="rotate(315)"/>
  </g>
  <circle cx="292" cy="92" r="12" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="8" y="26" fill="var(--text-2)">2 poles, p=1 (orange N)</text>
  <line x1="78" y1="30" x2="96" y2="44" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="392" y="26" text-anchor="end" fill="var(--text-2)">8 poles, p=4</text>
  <line x1="310" y1="30" x2="296" y2="44" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="8" y="186" fill="var(--text-2)">fat poles, thick yoke</text>
  <line x1="100" y1="170" x2="100" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="392" y="186" text-anchor="end" fill="var(--text-2)">fine poles, dense torque</text>
  <line x1="292" y1="170" x2="292" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="206" text-anchor="middle" fill="var(--text-2)">f = p·n / 60</text>
  </g>
</svg>
```

### 一句话
Left two poles, right eight: double the pole pairs, double the electrical frequency.

### 使用场景
**什么时候用**
- Starting a new proposal by fixing pole pairs and weighing the multi-pole payoff
- Discussing electrical-frequency limits, iron loss and turns-voltage matching
- Confirming p before reviewing a slot-pole combination

**什么时候不用**
- Variant designs on an existing platform — p rarely moves
- Fine suppression of cogging and harmonics — see [[cogging-torque]] and t4
- Mechanical speed and bearings — t6, t8

### 主线位置
当前: 2
标题: Grasp the principles
说明: How pole pairs couple inside a PMSM, the first chess move of design

1. Count magnets —— N-S pairs give p
2. See the frequency —— p times the electrical frequency at the same speed
3. Trade off —— many poles for torque density, few for high speed
4. Fix the entry —— change p and frequency, yoke and turns all change

### 容易混淆
- vs **The slot-pole combination**：pole pairs fix only the magnet count; the combination also fixes slot count and winding layout — p is half of it.
- vs **The slots-poles least common multiple**：that number sets the cogging base order, not the pole-pair count itself; do not conflate them.
- vs **The synchronous-speed formula**：n = 60f/p is the same relation written another way; fixing p fixes a frequency-speed conversion table.

### 选择题
Rebuilding the same frame with more pole pairs (turns adjusted to the smaller pole area), the most direct combined effect is?
- A. A much higher speed ceiling
- B. Better low-speed torque density, with electrical frequency and iron loss rising
- C. Cogging torque must grow
- D. Efficiency must fall
答案: B
解析: See "What many poles and few poles each buy": more poles raise electrical frequency and iron loss at the same speed, but use the circumference better and lift torque density; cogging moves to higher frequency with more dispersed amplitude, so "must grow" or "must fall" cannot be asserted.

### 接下来学什么
- [[slot-pole-combination]] —— fixing the slot count too (t8)
- [[kt-and-ke-constants]] —— pole pairs and turns jointly set the constants
- [[power-torque-speed-relation]] —— the power envelope under the chosen p

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": issued by the General Administration of Quality Supervision, Inspection and Quarantine and the Standardization Administration of China, issued 2008-12-31, effective 2009-11-01 (no-load back-EMF measurement used to check p and ψf)
- GB/T 18488-2024 "Drive motor system for electric vehicles": State Administration for Market Regulation and Standardization Administration of China, effective 2024-05-28 (speed, torque and power metrics and tests)
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": State Administration for Market Regulation and Standardization Administration of China, 2025 (rating and rated-speed definitions)
- GB/T 1029-2021 "Test methods for three-phase synchronous machines": State Administration for Market Regulation and Standardization Administration of China, 2021 (scope excludes synchronous machines without a DC excitation winding)
