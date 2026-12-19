## 814. Loss and Efficiency Design

- id: `loss-efficiency-design`
- 主题: `t8`

### 你可能会说

> After "efficiency target 95%" lands in the spec, how does it become real? Is efficiency computed or measured?

### 是什么
Loss and efficiency design splits the efficiency target into a loss budget: copper, iron, stray and mechanical each get a ceiling, and every design step spends from that budget; efficiency is the outcome of budget execution, not a slogan. Why the books exist: if the target is not split four ways before design, the only moment the gap shows up is the prototype test — and then the fix is not one parameter but the whole electromagnetic and structural package.

### 别名
Loss budget、Efficiency design、Loss decomposition、Efficiency target breakdown

### 正文分点
#### The four families
Copper (I²R, current-squared; P_cu=3I²R_ph, with I the phase current RMS and R_ph the per-phase resistance), iron (hysteresis + eddy, frequency and density driven), stray (harmonics, leakage and miscellany), mechanical (bearing friction and windage) (see [[pmsm-loss-overview|PMSM Loss Overview]]). The budget first splits by duty: rated duty is iron-heavy, overload duty sees copper explode.

#### How the budget is split
Back out the allowed total loss from the efficiency target: P_loss=P_out(1/η−1); at 30 kW and η=95% that is 1.58 kW. Allocate it to the four families by duty weights and the ratios of earlier machines, then decompose each family into design quantities: copper → current density and per-phase resistance, iron → grade and frequency (see [[iron-loss-in-pmsm|Iron Loss in a PMSM]]), mechanical → bearings and fan (see [[fan-cowl-and-fan|Fan Cowl and Fan]]). Stray is reserved at 0.5%–2% of input (typical, varying with process and harmonic content) and mechanical by speed band; only what is left belongs to copper and iron. The budget table must say who overspent, by how much, and which family lent the money — otherwise there is no basis for arbitration at prototype stage.

#### Efficiency-map thinking
A high single-point efficiency is not a good machine: optimize the rated point and the common region weighted by usage, letting peak-region efficiency yield to capability — the design criterion is usage-weighted efficiency, not a nameplate single point (see [[efficiency-map-test|Efficiency Map Test]]). The weighted definition is η_w=Σ(P_out,i·t_i)/Σ(P_in,i·t_i), with weights from the real duty profile (how much time in city cycle versus highway cruise); change the weights and the optimum can flip from copper-heavy to iron-heavy.

#### The loss-reduction order
Spend by share: first the largest (usually copper — conductor section and current density), then high-frequency iron (thin low-loss steel, see [[lamination-thickness|Lamination Thickness]]), then stray and mechanical — reversing the order spends the budget on the small change. The criterion is efficiency points returned per 1% of cost, not "attack whichever number is biggest": iron loss may be large but a grade change reopens the die, while a small copper change on wire size is nearly free, so cost-effectiveness is part of the decision.

#### Worked example: 30 kW loss budget and sensitivity
30 kW, 3000 r/min, 8 poles (f=p·n/60=200 Hz), target η=95%: P_in=P_out/η=31.58 kW, allowed total loss 1.58 kW.
1 Copper: phase current 65 A, per-phase resistance at 120 ℃ 0.052 Ω → P_cu=3×65²×0.052=659 W against a 664 W budget, pass (42%).
2 Iron: 8 kg of core, 50W470 rated 4.70 W/kg at 1.5 T/50 Hz (the grade guarantee in GB/T 2521.1-2016); the engineering approximation splits loss into hysteresis and eddy terms, p(f)≈p_h(f/50)+p_e(f/50)², at a 65/35 split, giving about 38.5 W/kg at 200 Hz → 308 W; rotor eddy about 87 W → 395 W total (25%).
3 Mechanical 316 W (20%) and stray 205 W ≈ 0.65% of input (13%).
Total 1580 W, η=30/31.58=95.0%, pass.
Sensitivity: 10% more current density raises copper loss 21% by the square law (+139 W) → η drops to 94.6% (−0.4 points); "copper loss 10% high" equals "0.4 points short", so margin is held against that slope.
High-speed duty: the same machine at 9000 r/min (600 Hz) extrapolates 50W470 to about 274 W/kg → 2.2 kW of iron loss, which breaks the budget; 35W300 (3.0 W/kg at 50 Hz) comes to about 175 W/kg → 1.4 kW, and windage (∝n³) must be recomputed too. Frequency extrapolation is an engineering approximation, not a standard method; above 400 Hz the loss must come from the supplier's measured curve or prototype test.

#### Common variants (typology)
Compare the metric definition first, the loss structure second:
- Single-point efficiency: only the rated point is graded, the easiest to game — a small wire change moves it, while the common region may get worse.
- Duty-weighted efficiency: η_w=Σ(P_out·t)/Σ(P_in·t), weighted by the mission profile; most vehicle and pump/fan acceptance uses this form.
- Efficiency-map area: the high-efficiency area on the speed–torque plane (e.g. share of the map at ≥90%), suited to wide-speed-range traction machines.
- IE classes (IEC 60034-30-1:2014): the grade scheme for line-operated AC motors and the market-access criterion; traction machines are outside its scope, so IE4 cannot be applied directly.
Loss structure: low-speed high-torque duty (direct drive, heavy load) is copper-dominated; high-speed high-frequency duty (compressors, spindles) is iron-dominated; for high-speed fans mechanical loss (windage ∝ n³) can overtake iron — identify the dominant family first, then pick the reduction order.

#### Failure modes and field criteria
- Measured efficiency more than 1 point below design, with the loss breakdown showing copper over budget → check winding temperature and DC resistance first (temperature coupling; see [[thermal-check-design]]).
- Iron over budget → check grade mixing, stacking factor, stress-relief annealing and punching burrs; the typical symptom is high-speed efficiency collapsing faster than mid-speed.
- Mechanical over budget → check bearing preload and grease fill, fan and air path; the symptom is no-load loss too high and low-speed efficiency low.
- Stray over budget → check rotor eddy currents and local magnet heating; in bad cases the magnets demagnetize (back-EMF down more than 3%).
- Rated point passes but weighted efficiency fails → the budget was split on the single point; re-split by the duty profile. That is a definition problem, not a manufacturing problem.
- When efficiency does not reconcile, align the method first: input–output versus loss-summation, reference temperature, and whether auxiliaries (coolant pump, controller) are included; different definitions routinely differ by 1–2 points.

#### How to use the standards
- GB/T 2521.1-2016 "Cold-rolled non-oriented electrical steel strip and sheet, fully processed — Part 1: Grain non-oriented steel strip and sheet": the grade encodes thickness and loss (50W470 = 0.50 mm, 4.70 W/kg at 1.5 T/50 Hz), so the iron budget starts from the grade guarantee; it does not guarantee loss above 200 Hz, where the supplier's curve is needed.
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": defines efficiency and temperature-rise test methods, recommending method B for efficiency with the reference temperature per IEC 60034-2-1; prototype measurements reconcile with the budget only when both use the same method.
- GB/T 18488-2024 "Electric propulsion motor systems for electric vehicles": gives performance requirements and test methods (including efficiency) for vehicle drive motor systems, but does not prescribe how design-stage loss is split — the budget table remains an internal control.
- GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": from 2021-06-01 IE3 is the minimum for three-phase induction motors; it governs market access for line-operated induction machines, not traction motors, so do not quote it across scope.
- GB/T 1032-2023 "Test methods for three-phase asynchronous motors": for induction-machine comparisons or alternatives, loss determination and efficiency follow this standard, and the PM machine's method B cannot simply be transplanted.

Boundary: this card covers only how the loss budget is split; the physics of the four loss families belongs to [[pmsm-loss-overview]], efficiency measurement to [[efficiency-map-test]]; structure belongs to t6, winding process to t4/t7, material grades to t7, test methods to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow view of the loss budget: efficiency target feeds allowed total loss, split four ways into copper, iron, mechanical and stray, then mapped to design knobs">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="24" width="140" height="32" rx="3" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/>
    <text x="110" y="45" text-anchor="middle" font-size="13" fill="var(--text)">Input 30 kW</text>
    <line x1="180" y1="40" x2="218" y2="40" stroke="var(--gray-5)" stroke-width="1.5"/>
    <path d="M218 40 l-7 -4 v8 z" fill="var(--gray-5)"/>
    <rect x="220" y="24" width="150" height="32" rx="3" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/>
    <text x="295" y="45" text-anchor="middle" font-size="13" fill="var(--text)">Allowed loss 1.58 kW</text>
    <line x1="295" y1="56" x2="295" y2="82" stroke="var(--gray-5)" stroke-width="1.5"/>
    <path d="M295 82 l-4 -7 h8 z" fill="var(--gray-5)"/>
    <rect x="20" y="84" width="360" height="34" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/>
    <text x="200" y="106" text-anchor="middle" font-size="13" fill="var(--text)">Cu 659 W / Fe 395 W / Mech 316 W / Stray 205 W</text>
    <line x1="200" y1="118" x2="200" y2="144" stroke="var(--gray-5)" stroke-width="1.5"/>
    <path d="M200 144 l-4 -7 h8 z" fill="var(--gray-5)"/>
    <rect x="30" y="146" width="340" height="32" rx="3" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.5"/>
    <text x="200" y="167" text-anchor="middle" font-size="12" fill="var(--text)">Design knobs: section / grade / bearings / process</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Flow: target → allowed loss → split → design knobs</text>
  </g>
</svg>
```

### 一句话
Split the efficiency target into a loss budget; cut the biggest share first.

### 演示注解

Figure note: flow view — design flow from efficiency target to four-way loss split.

### 使用场景
**什么时候用**
- Splitting the efficiency target into a loss budget mapped to design quantities
- Estimating the efficiency benefit of a change (grade swap, heavier wire)
- Chasing a near-miss efficiency by finding the segment worth moving

**什么时候不用**
- Loss physics — see [[pmsm-loss-overview|PMSM Loss Overview]] and its sub-cards
- How efficiency is measured — see [[efficiency-map-test|Efficiency Map Test]]
- The worked example — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: The economic face of the check chain: the loss budget underlies both the efficiency and temperature accounts

1. Back out allowed loss —— from the efficiency target and input power
2. Split by duty weights —— rated and overload keep separate books
3. Map to design quantities —— each family ties to one knob
4. Reduce by share —— spend on the largest head

### 容易混淆
- vs **IE efficiency classes**：IE classes are standard-defined grades (see IEC 60034-30-1); the loss budget is the internal design account — one outward, one inward.
- vs **Loss vs temperature rise**：loss is cause, temperature is effect; this card keeps the cause's books, the effect's books live in [[thermal-check-design|Thermal Check]].
- vs **Best efficiency point**：nameplates often quote rated-point efficiency; design manages usage-weighted performance, not a single-point champion.

### 选择题
A low-speed, high-torque, continuously running motor — which budget segment should be attacked first?
- A. Mechanical loss
- B. Copper loss (bigger conductor section or lower current density)
- C. Stray loss
- D. Iron loss
答案: B
解析: At low speed the electrical frequency is low so iron loss is limited, while continuous high current makes copper (I²R) dominant; following "attack the largest share", copper comes first — heavier section or lower density.

### 接下来学什么
- [[thermal-check-design]] —— the loss account becomes a temperature account
- [[copper-loss]] —— the mechanics of the largest head

### 来源
- IEC 60034-30-1:2014 Rotating Electrical Machines — Part 30-1: Efficiency Classes of Line Operated AC Motors (IE Code): International Electrotechnical Commission, 2014
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 18488-2024 《电动汽车用驱动电机系统》 (Electric propulsion motor systems for electric vehicles): State Administration for Market Regulation / Standardization Administration of China, 2024
- GB/T 22669-2008 《三相永磁同步电动机试验方法》 (Test methods for three-phase permanent magnet synchronous motors): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2008
- GB/T 2521.1-2016 《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》 (Cold-rolled non-oriented electrical steel strip and sheet — Part 1: Grain non-oriented steel strip and sheet): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB 18613-2020 《电动机能效限定值及能效等级》 (Minimum allowable values of energy efficiency and energy efficiency grades for motors): State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 1032-2023 《三相异步电动机试验方法》 (Test methods for three-phase asynchronous motors): State Administration for Market Regulation / Standardization Administration of China, 2023
