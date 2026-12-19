## 212. Hysteresis Loss

- id: `hysteresis-loss`
- 主题: `t2`

### 你可能会说

> The core heats up even though the winding carries no current — how does the "hysteresis loss" bill come out of domain flipping?

### 是什么
Put a coil on an iron core and drive it with alternating current, then watch how flux density moves against field intensity on a scope: it is not a single line traced back and forth but a closed loop — magnetize forward, demagnetize, reverse, return — and the outbound and return paths never coincide. That loop is the hysteresis loop. The area it encloses is the energy lost per cycle per unit volume to the material's "internal friction"; the energy leaves as heat, so the core warms up.

Analogy: think of hysteresis as internal friction — domains drag a little as they turn, and overcoming that drag makes heat. Where the analogy fails: friction happens between two touching surfaces, while hysteresis has no surfaces; it is the domain orientation lagging behind the field, with energy leaving as heat.

### 别名
Hysteresis heating、Loop loss、Hysteresis component、Iron-loss family member

### 正文分点

#### Look at the loop first
Keep the same core and only change the direction and size of the applied field; flux density then traces a closed path around field intensity. The enclosed area has units: energy lost per cycle per unit volume, often joules per cubic metre (J/m³). The units check out: B times H, T·A/m = (Wb/m²)·A/m = Wb·A/m³ = J/m³. "Fat" loops cost more, "slim" loops cost less.

#### Loop area = loss per cycle
The volumetric hysteresis loss power is written p_h, in watts per cubic metre (W/m³): p_h = f × loop area. Here f is frequency (in hertz, Hz — how many times per second the material is magnetized), and the loop area is in J/m³. The hysteresis loss power of the whole core is written P_h, in watts (W); in plain words, "how much heat this piece of iron burns each second through domain flipping". It equals p_h times the core volume V (in cubic metres, m³): P_h = p_h × V. One "area tax" per cycle, f times a second.

#### Frequency and amplitude drive it
Double the frequency and the tax is charged twice as often, so P_h roughly doubles; raise the flux amplitude and the loop fattens, with loss growing as roughly flux density to the power 1.6 to 2.5 (the exponent depends on grade and duty). Higher speed means higher electrical frequency, so fast machines need slim-loop premium steel.

#### Where it happens in a motor
Stator teeth and yoke are magnetized cyclically by the rotating field, flipping once per pole passage; the rotor side, under a near-constant magnet field, sees little cycling — one reason stator iron carries most of the loss while the magnet rotor generates none of it.

#### Its split with eddy loss
Iron loss = hysteresis + eddy, two siblings: hysteresis is the domains' internal friction, suppressed by better material; eddy is resistive heating of induced currents, suppressed by laminations and coatings. The next card covers eddy; together they complete the iron-loss picture.

#### Orders of magnitude: what a loop is worth in watts
Turn the loop area into numbers an engineer recognizes: for common non-oriented silicon steel at 1.5 T and 50 Hz the hysteresis component is on the order of 1.5–2 W/kg (typical value, estimated by loss separation; it varies with grade and flux density). At an iron density of 7.65×10³ kg/m³, 2 W/kg is 1.5×10⁴ W/m³; divide by 50 Hz and the loop area is about 3×10² J/m³ (calculated). Conversely, loop area times frequency times core volume is the hysteresis heat this core burns each second: P_h = f·A_h·V.
Mind the basis: a grade's rated P1.5/50 is total iron loss (hysteresis + eddy), not the hysteresis part alone; hysteresis must be separated by loss-separation tests or models, and a grade number cannot be read as hysteresis. For the Steinmetz estimate p_h = k_h·f·B^n, n is usually 1.6–2.5 (typical, varying with grade and flux range) and k_h is a material constant that must be fitted to that grade's loss curve, never borrowed across grades. From 50 Hz to 100 Hz at constant flux, hysteresis roughly doubles while eddy roughly quadruples — at high frequency hysteresis actually falls as a share of iron loss, so thin sheet and low-loss grade are two separate accounts.

#### What the standards say: grade naming and iron-loss measurement
Electrical-steel grades encode nominal thickness and the maximum specific total loss at 1.5 T, 50 Hz in the name: 50W270 means nominal thickness 0.50 mm and an upper limit of 2.70 W/kg for P1.5/50; 50W470 means 4.70 W/kg (grade nominal values; grade, dimensions and specific total loss requirements are given in GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》, with the exact numbers taken from the standard text and the supply agreement). The common thickness bands are 0.35 mm and 0.50 mm: thin sheet cuts the eddy branch, but hysteresis is set by the material itself — going thinner does not mean lower hysteresis, the step most easily confused in grade selection.
On the machine side, hysteresis loss has no sensor to read directly; it is separated in the no-load test: run the no-load test per GB/T 1032-2023《三相异步电动机试验方法》, subtract stator copper loss from the no-load input, separate mechanical loss, and what remains is iron loss; iron loss is then split into hysteresis and eddy. GB/T 2521.1-2016 governs the material grade, GB/T 1032-2023 governs the machine test — two different things. To judge whether a motor's iron loss is abnormal, compare against the same model's factory test or a same-duty baseline; the standard itself gives no "how much ageing counts as bad" limit.

#### Common variants (typology): the loop cost of soft, semi-hard and hard magnets
One B-H loop, different materials, fatness differing by orders of magnitude:

| Type | Typical material | Coercivity Hc (typical) | Loop area and use | Where in a motor |
|---|---|---|---|---|
| Soft magnetic | non-oriented silicon steel, soft ferrite | 10–100 A/m | slim loop; per-cycle per-volume loss around 10² J/m³; easy to magnetize and demagnetize | stator and rotor cores (flux cycles) |
| Semi-hard | Fe-Co-V, some AlNiCo | 10³–10⁴ A/m | medium loop; both remanence and coercivity do work | hysteresis motors, memory elements (special cases) |
| Hard magnetic | sintered NdFeB, hard ferrite | 10⁵–10⁶ A/m | very fat loop, large area; but the operating point barely moves and no full-loop cycling occurs | permanent magnets (constant flux, no hysteresis loss) |

(Hc values are typical orders of magnitude, varying with grade and temperature; the table is for scale comparison only, not for selection.)
Engineering meaning: loop area fattens fast as Hc rises, so "using a hard magnet as a core" is not a question of cost but of paying a huge area tax every cycle and needing a huge H to flip magnetization — motor cores must be soft magnetic. Conversely, a permanent magnet in a motor works at a nearly constant first-quadrant point and traces only a tiny minor loop, so its hysteresis loss is negligible; the bill is booked mostly against the stator core. The soft/hard divide and why silicon is added to steel belong to the materials cards; this card only does the loss side.

#### Failure modes and field criteria
Hysteresis loss does not "break"; when it rises abnormally, the core's material state or operating point has changed. Three observable consequences:
- Overvoltage/overexcitation: flux density rises with V/f and hysteresis climbs as B^1.6–2.5 — a 10% high voltage raises hysteresis by about 16%–27% (calculated over the exponent range). Criterion: no-load P0 above the same-model baseline, with no-load current high while load current stays normal.
- Material degradation: punching, stacking, local overheating or poor annealing worsen grain and stress state, fattening the loop and raising effective Hc and specific total loss. In the field, temperature rise creeps up batch by batch and efficiency falls; teardown shows discoloured core sections and carbonized inter-sheet coating. Criterion: no-load loss above the factory value or the same-batch baseline, plus an infrared hot spot on one core section.
- Temperature-rise limit: iron loss finally leaves as heat, so the criterion sits on temperature rise — judge by the insulation-class limits of GB/T 755-2025《旋转电机 定额与性能》: commonly class B 80 K and class F 105 K by the resistance method; exceeding them rules out continuous duty. At that point separate high iron loss, high copper loss and poor cooling — temperature rise alone mixes all three.
Field sequence: measure no-load input and no-load current first (separating iron from copper loss), then use infrared to find core hot spots (whole-core high flux versus local material degradation), then check whether supply voltage and frequency deviate from rated — only when all three point at the core is it worth opening the machine to inspect inter-sheet coating and stacking.

Boundary: this card covers only the origin and scale of hysteresis loss; eddy loss and laminations belong to [[eddy-current-loss]], and the magnetization curve and saturation belong to [[magnetization-curve]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hysteresis loop as a B-H curve (curve view, schematic, not to scale): the horizontal axis is field intensity H (A/m) and the vertical axis is flux density B (T); the fat loop encloses a large area and the slim loop a small area, and the enclosed area equals the loss per cycle per unit volume">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="36" y1="112" x2="368" y2="112" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="200" y1="200" x2="200" y2="28" stroke="var(--gray-4)" stroke-width="1.6"/>
    <polygon points="368,112 360,108.5 360,115.5" fill="var(--gray-4)"/>
    <polygon points="200,28 196.5,36 203.5,36" fill="var(--gray-4)"/>
    <text x="372" y="126" text-anchor="end" fill="var(--gray-4)">H (A/m)</text>
    <text x="194" y="22" text-anchor="end" fill="var(--gray-4)">B (T)</text>
    <path d="M90 160 C 150 166 210 166 238 112 C 258 90 285 72 310 64 C 250 58 190 58 162 112 C 142 134 115 152 90 160 Z" fill="var(--brand)" fill-opacity=".1" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M150 142 C 175 146 205 146 222 112 C 232 96 242 86 250 82 C 225 78 195 78 178 112 C 168 128 158 138 150 142 Z" fill="none" stroke="var(--orange)" stroke-width="1.8"/>
    <text x="40" y="44" fill="var(--text)">Area = loss per cycle</text>
    <circle cx="150" cy="152" r="2.5" fill="var(--text-2)"/>
    <line x1="200" y1="48" x2="150" y2="152" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-2)">Fat loop: high loss. Slim loop: low loss (schematic)</text>
  </g>
</svg>
```

### 一句话
The area enclosed by the loop is the heat burned per cycle per unit volume.

### 使用场景
**什么时候用**
- Splitting out the hysteresis branch when the core heats or efficiency drops
- Choosing steel grades by loop slimness and loss class
- Explaining why high-speed machines demand thinner, better cores

**什么时候不用**
- Copper loss — resistive heating in the winding, unrelated to hysteresis
- Mechanical friction — bearings and windage keep their own books
- Magnet self-heating — magnet eddy currents have another mechanism, see t5

### 主线位置
当前: 2
标题: Grasp the principles
说明: Seventh card: iron loss's first leg — the domain-flipping tax, tying material quality to loss size

1. See the loop —— cycling paths never coincide
2. Price the area —— loop area is the per-cycle, per-unit-volume loss
3. Multiply by frequency —— frequency and amplitude drive it
4. Split the family —— iron loss = hysteresis + eddy

### 容易混淆
- vs **Eddy-current loss**：hysteresis is domain friction (inherent to material), eddy is resistive heating of induced currents (cut by laminations); together they make iron loss.
- vs **Copper loss I²R**：copper loss lives in the winding and grows with current squared; hysteresis lives in the core and grows with frequency and flux — different home, different law.
- vs **The magnetization curve**：the magnetization curve is the monotonic skeleton; the hysteresis loop is the cycling ring drawn around it — the extra thickness is the loss.

### 选择题
The same motor moves from 50 Hz to 100 Hz supply (flux amplitude nearly unchanged). How does hysteresis loss change?
- A. Almost unchanged
- B. Roughly doubles
- C. Roughly quadruples
- D. It decreases
答案: B
解析: Hysteresis loss is proportional to frequency (per-unit-volume per-cycle loss nearly constant, billing twice as often), so it roughly doubles; eddy loss is the one growing with frequency squared.

### 接下来学什么
- [[eddy-current-loss]] —— the other leg of iron loss and where laminations come from
- [[lamination-thickness]] —— how much eddy loss drops per thinner sheet, in t7
- [[iron-loss-in-pmsm]] —— t3 folds both legs into the PMSM iron-loss account

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》(Fully processed cold-rolled electrical steel, Part 1: grain non-oriented strip): China Standards Press, 2016 (grade, nominal thickness and P1.5/50 specific total loss requirements)
- GB/T 1032-2023《三相异步电动机试验方法》(Test methods for three-phase induction motors): China Standards Press, 2023 (no-load test; separation of iron and mechanical loss)
- GB/T 755-2025《旋转电机 定额与性能》(Rotating electrical machines — Rating and performance): China Standards Press, 2025 (insulation classes and temperature-rise limits)
