## 202. Magnetic Circuit Concept

- id: `magnetic-circuit-concept`
- 主题: `t2`

### 你可能会说

> I took a motor apart: the rotor turns inside the stator with only a few-millimeter gap between them. Why can't the two be a perfect zero-clearance fit — why must that gap exist?

### 是什么
Flux (the total number of field lines through a surface) leaves a magnet or a winding and travels around a nearly closed route made of iron plus one short air gap; that route is the magnetic circuit, and each segment's reluctance opposes the flux. How much flux gets through for a given push is roughly dominated by the largest segment — and in a motor that segment is the few millimeters of air gap.

### 别名
Magnetic path、Reluctance circuit、Equivalent magnetic circuit、Flux loop

### 正文分点

#### First, look at the gap: flux has no insulation
Current stays inside copper because the wire has insulation. Flux has no such skin: air sits right beside the iron, and flux can always leak out. So a magnetic circuit is not a pipe drawn on paper; it is the result of iron gathering flux as best it can — the iron's shape largely sets the flux path. The gap exists because the rotor must turn; once it is there, flux has to jump across the air.

#### Three quantities: push, flow, resistance
Treat the route as a duct: the winding is the fan, flux is the airflow, and each segment has its own "how hard to pass". The relation is plain: flow = push ÷ resistance.

Flux Φ, in webers (Wb); in plain words, "how much magnetism flows along this route", drawn as arrows following the iron. Reluctance Rm, in ampere-turns per weber (A/Wb); in plain words, "how hard this segment is to pass", drawn as the gap at the bottom. The push is the magnetomotive force (the force that drives flux), equal to the winding's ampere-turns N×I (unit: ampere-turns, often written A) — turns times current, so 1 turn at 1 A equals 100 turns at 0.01 A; drawn as the coil wrapped around the iron.

Written out: Φ = N·I / Rm. Textbooks write Φ = F / Rm, where F is just N·I. It is not a new law, only "flow = push ÷ resistance" in magnetic language. The units must stay consistent: F in ampere-turns (A), Φ in webers (Wb), Rm in A/Wb; the quantity names, symbols and units follow GB/T 3102.5-1993 *Quantities and Units — Electricity and Magnetism*. This card adds only one new symbol, Rm; Φ was established in the previous card, N and I are turns and current, and F is an alias for N·I.

#### Why the air gap dominates
Reluctance = length ÷ (permeability × cross-sectional area). Silicon steel's permeability (how well a material conducts flux) is thousands of times air's, so for the same length air is thousands of times harder. A rough count, ratios only: with the same cross-section and the same μ0 (vacuum permeability), the reluctance ratio = the ratio of (length ÷ relative permeability). The iron path is 0.2 m with relative permeability 5000, giving 0.2 ÷ 5000 = 0.00004; a 1 mm gap with relative permeability 1 gives 0.001 ÷ 1 = 0.001. Comparing the two, the gap is 25 times the iron. These are ratios, not absolute reluctances; an absolute value still needs dividing by μ0 and the area. In other words, 1 mm of air equals 5 m of iron at the same cross-section.

So the gap is under 1% of the length but swallows more than 90% of the MMF. That is why designers fight to shrink it: a larger gap demands more ampere-turns for the same flux, thicker copper, and more heat.

#### Putting reluctance into numbers: a reproducible account
Take one concrete set (calculated values, not measurements of a particular machine): gap g = 0.5 mm = 5×10⁻⁴ m, effective pole area A = 0.01 m², air permeability μ0 = 1.257×10⁻⁶ H/m.

Gap reluctance Rm,g = g ÷ (μ0·A) = 5×10⁻⁴ ÷ (1.257×10⁻⁶ × 0.01) ≈ 3.98×10⁴ A/Wb. For B = 1.0 T in the gap, the main flux Φ = B·A = 0.01 Wb, so the gap magnetomotive drop F_g = Φ·Rm,g ≈ 398 A, that is about 400 ampere-turns.

The iron path: length 0.2 m, relative permeability 5000, same cross-section, Rm,Fe = 0.2 ÷ (5000 × 1.257×10⁻⁶ × 0.01) ≈ 3.2×10³ A/Wb, giving F_Fe ≈ 32 A. Total MMF ≈ 430 A and the gap takes 398 ÷ 430 ≈ 92%.

Double the gap to 1 mm: gap reluctance doubles to ≈ 7.96×10⁴ A/Wb, the same B then needs ≈ 796 A, total ≈ 828 A, and the gap takes 96%. This also explains the intuition "double the gap, roughly double the ampere-turns" — provided the iron is not yet saturated.

Turn it around for a field rule of thumb: air at B = 1.0 T has H = B/μ0 ≈ 8×10⁵ A/m, so 1 mm of gap costs H·g ≈ 800 A. "About 800 ampere-turns per millimetre of gap per tesla" is the handiest ruler for estimating MMF (with μ0 = 1.257×10⁻⁶ H/m). Add the iron drop separately; for a rough estimate add 5%–10% to the total.

These numbers cover the main circuit only, ignoring leakage and saturation; μr = 5000 is itself a typical value. But the ratio — the gap taking about nine tenths — is robust, and that is the value of a magnetic-circuit estimate: read the ratio first, then decide where to push.

#### Segments in series, the gap dominates
Stator yoke, stator teeth, air gap, rotor core: flux passes segment after segment, and the reluctances add like series resistors. Add them up and the iron still has margin while the tiny gap is the first to choke — to raise gap flux density, thickening the iron barely helps; only more ampere-turns or a smaller gap do.

There is also leakage: a small part of the flux never crosses the gap and instead loops around the slot mouth or the winding. That part does no useful work; the magnetic circuit counts the main flux branch.

#### Fringing and slot openings: the Carter coefficient
The gap is not two infinite flat plates. Flux bulges outward at the gap edges, so the effective area is larger than the geometric pole area; and the stator surface alternates between teeth and slots, making the gap flux density rise and fall around the circumference.

In practice a Carter coefficient k_C inflates the geometric gap into an effective gap: g_eff = k_C · g. k_C typically runs 1.05–1.3 (empirical typical values, varying with slot-opening-to-gap ratio; consult a machine-design handbook for exact figures) — the wider the slot opening and the smaller the gap, the larger k_C. A larger effective gap demands more ampere-turns for the same gap flux density, which is why small-gap machines keep slot openings narrow, or use magnetic slot wedges to "fill in" the opening. It also means the clean g in a rough circuit calculation has already paid for the slot openings once.

#### The tolerance stack: the gap is built from several errors
The gap is not what the drawing says once assembled: the narrowest single-sided gap ≈ (stator inner radius − rotor outer radius) − the effect of bearing radial clearance − end-bell bearing-bore coaxiality error − shaft deflection under load.

A deep-groove ball bearing's radial clearance is typically 10–30 μm (depending on bearing type and clearance group; check the bearing catalogue); end-bell spigot and bearing-bore coaxiality, when held by general geometrical tolerances, is also in the tens of micrometres. How those general tolerances are taken is classified by GB/T 1184-1996 *Geometrical Tolerances — Geometrical Tolerances for Which Tolerances Are Not Individually Indicated* and GB/T 1804-2000 *General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications*; the actual grade is called out on the drawing.

Stack these errors and a nominal 0.5 mm machine may end up with a narrowest gap of just over 0.3 mm and a widest of 0.7 mm. Here is the design trade-off: a small gap saves MMF and raises efficiency, but demands tighter coaxiality, bearing clearance and shaft stiffness — more cost and more rub risk; a large gap relaxes assembly tolerances and runs more stably, at the price of copper loss and temperature rise. Small machines often use a single-sided gap of 0.2–0.5 mm, medium and large machines 1–2 mm or more (typical values, varying with frame size, cooling and manufacturing precision).

#### Saturation and leakage: reluctance is not a constant
So far μr was treated as a constant; a real core is not. Silicon steel's μr is typically 2000–8000 at the normal operating point, then falls sharply as flux density approaches the knee (about 1.8–2.0 T, depending on grade) and reluctance rises with it. So the "iron takes only 8%" share is not fixed either: when overload or an excessive gap pushes B up, the iron segment takes a clearly larger share of the MMF and the circuit becomes more nonlinear. That is why a magnetic-circuit calculation must be checked by back-substituting B — solve linearly first, then see whether the resulting B has pushed the material into saturation.

Leakage is another account: around slot openings, winding overhangs and flux bridges some flux never crosses the gap and closes a short loop of its own. The leakage coefficient σ = total flux ÷ main flux describes it, typically 1.05–1.2 (varying with pole number, slot opening and overhang length). Design must leave MMF margin for σ, otherwise the no-load gap flux density comes out below the calculated value. Electrical steel grades, iron loss and magnetic polarisation are classified by GB/T 2521.1-2016 *Fully Processed Cold-Rolled Electrical Steel — Part 1: Non-Oriented Grain Silicon Steel Strip (Sheet)*; specific grade values are those in the standard text. Material selection and loss models belong to [[ferromagnetic-materials]] and [[hysteresis-loss]].

#### Failure modes and field criteria
When a magnetic circuit goes wrong, the field sees current, temperature rise, vibration and noise first, not "reluctance" itself. Criteria must be read as a group; a single number misleads.

Uneven gap (poor coaxiality, worn bearings, distorted end bells): measure the gap with a feeler gauge at 4–8 points around the circumference; a spread between maximum and minimum above 10% of the mean (typical figure; the manufacturer's document governs) calls for investigation. Measure and evaluate vibration to GB/T 10068-2020 *Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration*; vibration over the limit means the eccentricity already affects operation. The symptoms are unilateral magnetic pull and bearing heating; run it further and it rubs.

Rusted core, loose laminations, damaged inter-lamination varnish: inter-lamination shorting raises eddy-current loss, so excitation current, iron loss and temperature rise climb. Temperature rise is judged against the limits of GB/T 755-2025 *Rotating Electrical Machines — Rating and Performance*; when over the limit, check the core and the ventilation before blaming the winding.

Permanent-magnet demagnetization: gap flux density more than 10% below design, falling back-EMF and rising current at the same torque; strip-down shows demagnetized patches or heat discolouration on the magnets. Magnet operating points and irreversible-demagnetization criteria belong to [[demagnetization-curve-and-working-point]].

Rubbing (rotor touching stator): strip-down shows circumferential rub marks on the stator bore and iron filings in the gap; in operation, abnormal noise, a sudden vibration change and current surges. At that point the magnetic circuit has already deformed — stop the machine instead of slowly analysing "higher reluctance".

#### Common variants (typology)
Series and parallel magnetic circuits. Stator yoke, teeth, gap and rotor in sequence carry the same Φ and their magnetomotive drops add — a series circuit. In a multi-pole machine the flux splits in the yoke: one MMF drives several parallel branches whose fluxes add — a parallel circuit. The arithmetic mirrors series and parallel electric circuits: series divides the magnetomotive drop, parallel divides the flux.

Radial and axial flux. A conventional machine's flux crosses the gap radially — radial flux; a disc machine's flux crosses axially, with the whole disc as gap area, so the same flux density yields more flux, at the cost of structural stiffness, axial magnetic pull and manufacturing difficulty.

Permanent-magnet and electrically excited circuits. The electrically excited source is N·I and can be adjusted continuously; a permanent magnet is equivalent to a fixed MMF F_m in series with an internal reluctance R_m, its operating point set by the external load line — not adjustable, only designed in. The source models differ, so the Φ equations differ; magnet operating points belong to [[demagnetization-curve-and-working-point]].

Main flux and leakage. Only the main flux crossing the gap takes part in electromechanical conversion; leakage only adds MMF demand and does no work. The magnetic Ohm's law counts the main branch; when leakage matters, multiply by the leakage coefficient.

#### Where the analogy breaks
The magnetic-circuit ↔ electric-circuit analogy is useful, but stop at three points. Current is fenced inside a conductor by insulation; flux has no boundary — air is always beside the iron and always takes a share, so a magnetic circuit leaks by nature, while a circuit has no "leakage current". Resistance is constant; reluctance is not — iron permeability changes with flux density, and once density is high the iron saturates and reluctance jumps; whether the same road is congested depends on traffic. And flux is not particles moving; it is a state of the field, and "flow" is only an analogy.

Boundary: this card treats the magnetic circuit as a lumped-parameter network and accounts for the main flux only; accurate field distribution of leakage and saturation belongs to finite-element analysis and [[magnetization-curve]], gap energy storage to [[magnetic-energy-and-air-gap]], and the origin of the MMF N·I to [[ampere-law-and-mmf]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Magnetic circuit and reluctance, schematic front view: a C-shaped iron ring with a gap as the air gap, an N-turn winding on top; flux runs clockwise around the ring and crosses the gap">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <path d="M227 160 A64 64 0 1 0 173 160 L182.3 140.1 A42 42 0 1 1 217.7 140.1 Z" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="2.5"/>
  <rect x="183" y="36" width="5" height="30" rx="2.5" fill="var(--brand)"/>
  <rect x="197" y="36" width="5" height="30" rx="2.5" fill="var(--brand)"/>
  <rect x="211" y="36" width="5" height="30" rx="2.5" fill="var(--brand)"/>
  <path d="M247 95 L259 95 L253 107 Z" fill="var(--brand)"/>
  <path d="M141 109 L153 109 L147 97 Z" fill="var(--brand)"/>
  <line x1="222" y1="150" x2="190" y2="150" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M192 144 L180 150 L192 156 Z" fill="var(--brand)"/>
  <text x="200" y="22" text-anchor="middle" fill="var(--text-2)">Winding N turns × I</text>
  <line x1="200" y1="26" x2="200" y2="35" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="96" y="88" text-anchor="end" fill="var(--text-2)">Iron core</text>
  <line x1="98" y1="94" x2="140" y2="102" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="288" y="190" fill="var(--text-2)">Air gap g</text>
  <line x1="286" y1="186" x2="228" y2="162" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="320" y="92" fill="var(--brand)">Φ</text>
  <line x1="318" y1="96" x2="266" y2="101" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="214" y="158" fill="var(--orange)">N</text>
  <text x="184" y="158" text-anchor="end" fill="var(--purple)">S</text>
  <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Schematic, front view: ring circuit, flux clockwise</text>
  </g>
</svg>
```

### 一句话
Flux follows the iron ring; the tiny air gap eats 96% of the mmf.

### 使用场景
**什么时候用**
- Deciding whether "a smaller gap" or "a stronger magnet" helps more
- Rough-estimating the ampere-turns needed for a target gap flux density
- Framing magnetic-circuit checks before reading magnetization curves

**什么时候不用**
- Accurate field distribution and saturation detail — use finite elements; the circuit is a rough estimate
- Leakage and stray-loss calculations — dedicated field problems
- Current calculations in an electric circuit — the magnetic law must not be mixed in

### 主线位置
当前: 2
标题: Grasp the principles
说明: Second card: fitting the field into "circuit" language, the skeleton of the motor's magnetic circuit stands up here

1. See the gap —— flux has no insulation and only iron can gather it
2. Name three quantities —— MMF push, flux flow, reluctance resistance
3. Price the gap —— 1 mm of air equals 5 m of iron, over 90% of the MMF
4. Know the limits —— leakage and saturation; the circuit is only an estimate

### 容易混淆
- vs **Electrical Ohm's law**：same form (flow = push ÷ resistance), different substance — current is real charge motion in a wire, flux is a field state; the magnetic circuit is an analogy tool.
- vs **Leakage flux**：main flux crosses the gap and does the conversion; leakage circles the slot mouth and winding; the magnetic Ohm's law counts the main branch only.
- vs **Permeability**：reluctance is "how hard this segment is" as a whole, including length and area; permeability is only the material's own ability to conduct flux.

### 选择题
All else equal, widening the air gap from 0.5 mm to 1.0 mm — how does the MMF needed for the same gap flux change?
- A. Almost unchanged
- B. Roughly doubles
- C. Roughly halves
- D. Depends only on iron saturation, not the gap
答案: B
解析: See "Why the air gap dominates": gap reluctance is proportional to gap length and the gap is over 90% of the total, so doubled length nearly doubles total reluctance and needs about twice the ampere-turns. The iron part is unchanged, so strictly it is slightly less than double.

### 接下来学什么
- [[ampere-law-and-mmf]] —— where the MMF N·I actually comes from: Ampere's law
- [[flux-density-and-permeability]] —— B, H and μ complete the circuit vocabulary
- [[magnetic-energy-and-air-gap]] —— why the energy hides in the gap of all places

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits" §1.1 and §1.3: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 3 "Bases of Magnetic-Circuit Calculation for PM Machines" §3.1–3.2: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 3102.5-1993《电学和磁学的量和单位》Quantities and Units — Electricity and Magnetism：国家技术监督局，1993，中国标准出版社
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带(片)》Fully Processed Cold-Rolled Electrical Steel — Part 1: Non-Oriented Grain Silicon Steel Strip (Sheet)：中华人民共和国国家质量监督检验检疫总局、中国国家标准化管理委员会，2016，中国标准出版社
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance：国家市场监督管理总局、国家标准化管理委员会，2025，中国标准出版社
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration：国家市场监督管理总局、国家标准化管理委员会，2020，中国标准出版社
- GB/T 1184-1996《形状和位置公差 未注公差值》Geometrical Tolerances — Geometrical Tolerances for Which Tolerances Are Not Individually Indicated：国家技术监督局，1996，中国标准出版社
- GB/T 1804-2000《一般公差 未注公差的线性和角度尺寸的公差》General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications：国家质量技术监督局，2000，中国标准出版社
