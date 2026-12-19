## 622. IC Cooling Codes

- id: `ic-cooling-codes`
- 主题: `t6`

### 你可能会说

> The data sheet says IC411, IC416, IC81W — how do you read cooling codes? And how do self-cooled, separately cooled and water-cooled actually differ?

### 是什么
The IC code encodes the arrangement and media of the cooling circuits: the first group describes the primary circuit (inside the machine) and the suffix the secondary circuit (external heat sink) — read the code and you know where the heat goes and where the air comes from. It exists because the heat from one machine can leave by three completely different routes: losses are generated in windings and core, carried by an internal medium (air) to the frame or a cooler, then carried by an external medium (air or water) to the environment. Writing that two-stage path as a code makes one line on a data sheet correspond to a real air path, water jacket and maintenance requirement.

### 别名
Cooling code、IC code、Cooling method classification、Ventilation and cooling code

### 正文分点
#### How the code splits
IEC 60034-6:1991 and the equivalent GB/T 1993-1993 Rotating Electrical Machines — Methods of Cooling break a cooling method into five parts: circuit arrangement, primary coolant, method of moving the primary coolant, secondary coolant, method of moving the secondary coolant. Take the common shorthand: IC411 is fully designated IC4A1A1 — "4" means frame-surface cooled, "A" is air as primary coolant, the first "1" means the primary circuit is driven by the machine itself (shaft fan), and "A1" says the secondary is also air moved by the machine itself. IC81W is fully designated IC8A1W7 — "8" means a heat exchanger built into the frame, the primary is still self-circulated air, the secondary coolant "W" is water driven by an external independent component (pump or plant water circuit). Seeing a shorthand on a data sheet, you must be able to recover "who moves the inner air" and "who moves the outer medium"; otherwise the code is just three digits.

#### Five common circuits compared
IC01 is open circuit: cooling air enters and leaves freely; simplest and best cooled, but dust and moisture go straight into the winding, so it survives only in dry rooms today. IC411 is totally enclosed, self-fan cooled: internal air carries heat through rotor ducts, the air gap and stator radial ducts to the frame, while the shaft-mounted fan blows ambient air over the frame fins; both circuits are self-driven, so it is maintenance-free and cheapest. IC416 also uses frame-surface cooling but the external circuit is forced by an independent fan — constant speed, so it does not fade at low speed. IC611 mounts an air-to-air heat exchanger on the frame, both circuits self-circulating: good protection without dragging dirty site air into the machine. IC81W mounts an air-to-water cooler on the frame: internal air hands heat to the cooler and water carries it away — the strongest cooling and the quietest machine, paid for with a water circuit and water-quality maintenance.

#### Where the heat actually goes
For IC411: the shaft-driven internal fan pulls cool air in at the non-drive end, the end-shield baffle splits it into the stator-back ducts and rotor ducts, it crosses the air gap and stator radial ducts picking up end-winding and core heat, reaches the frame inner wall, and returns to the fan — a closed internal loop. Once heat reaches the frame, the external fan pushes ambient air up along the fins and convection hands it to the environment. Water cooling swaps the last stage: internal air gives heat to the cooler's finned tubes, and cooling water enters at the lower connection and leaves at the upper one (low in, high out, so air can escape) carrying heat to a cooling tower or heat exchanger. The circuit layout decides two field rules: the inlet must never be blocked, and a water cooler must never trap air.

#### The low-speed and VFD bill
Self-fan airflow is roughly proportional to speed: a 50 Hz machine run at 30 Hz keeps only about 60% of its airflow; at 5 Hz only about one sixth, while the fan's own power falls with the cube of speed (about 1/27) — the electricity saved on the fan is paid for in winding temperature rise. That is why wide-speed-range duty switches to IC416: the independent fan runs at constant speed, airflow does not decay at low speed, and fan power is usually only 1%–2% of the motor rating (typical value, varying with maker). Constant-speed steady duty is fine on IC411; wide speed range, frequent starting or long low-speed high-torque sections need separate ventilation; high power density, low noise, high protection or restricted space call for water cooling.

#### Interlock with IP, noise and cost
Changing the cooling method changes the enclosure openings: IC411 usually corresponds to IP55, IC416 can reach IP55/IP65, and IC81W — with no inlet louvres, only water connections — often reaches IP55/IP66 (grading in [[ip-ingress-protection|IP Ingress Protection]]). On noise, the self-fan is a main source of aerodynamic noise, typically 70–80 dB(A) at 1 m; water cooling removes the fan noise and can bring the whole machine down by 5–10 dB(A) (typical values, varying with speed and air path). On cost, IC411 is cheapest, IC416 adds a fan and its control, IC81W adds a cooler and water circuit plus water treatment and leak risk — cooling, protection, noise and cost are decided together, never cooling first and protection later.

#### Assembly sequence and tolerance chain
Fan assembly starts with key and fastening: the fan-to-shaft fit is usually transitional, so check key height and keyway before pressing, and locate it axially after pressing. Fan-to-cowl radial clearance is typically 1–2 mm — too small and it rubs, too large and airflow leaks. The gap between baffle and frame sets internal leakage; align it to the maker's drawing and never bend it by hand. The cooler mounting face seals on an O-ring at 20%–30% compression; water connections are tightened to drawing torque and the assembly is pressure-tested at 0.4 MPa for 10 min (typical maker values); piping runs low in, high out with an air vent at the highest point to avoid air locks and local overheating.

#### Failure modes and site criteria
Low-speed overheating: an IC411 machine run long-term below 30 Hz exceeds the F-class 105 K rise limit (GB/T 755-2019, resistance method, 40 °C ambient basis), showing up as hotter running at low speed than at rated point and frequent thermal trips. Separate-fan failure: fan current reads zero, airflow disappears, frame temperature climbs visibly within tens of minutes. Water stop or air lock: outlet water temperature rises, flow switch alarms, winding temperature crosses its alarm value within 5–10 min (typical). Cooler leak: insulation resistance falls below 1 MΩ, water marks appear at jacket joints, and in bad cases the terminal box takes water. Dust: 1 mm of dust between fins can raise temperature rise by 10–15 K at the same load (typical); blow it out with compressed air and watch the rise fall back to confirm. Broken or deformed fan blade: vibration and noise change abruptly and airflow drops; pull the cowl and find the crack.

Boundary: this card covers only the IC code structure, circuit layout and the trade-off among the three cooling methods; fan and cowl parts belong to [[fan-cowl-and-fan]], protection tiers to [[ip-ingress-protection]], noise to [[motor-noise-nvh]], and thermal checking to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow chart of the coolant path: winding losses are carried by the shaft-driven internal air to the frame surface or cooler, then handed either to external air (IC411) or to cooling water (IC81W)">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="26" y="34" width="120" height="40" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <text x="86" y="59" text-anchor="middle" fill="var(--text-2)">Winding loss</text>

    <line x1="148" y1="54" x2="190" y2="54" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M196 54 l-8 -4 v8 z" fill="var(--gray-4)"/>

    <rect x="200" y="34" width="170" height="40" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <text x="285" y="52" text-anchor="middle" fill="var(--text-2)">Internal air</text>
    <text x="285" y="67" text-anchor="middle" font-size="12" fill="var(--text-3)">shaft fan · gap · ducts</text>

    <line x1="285" y1="76" x2="285" y2="96" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M285 102 l-4 -8 h8 z" fill="var(--gray-4)"/>

    <rect x="150" y="104" width="220" height="40" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
    <text x="260" y="129" text-anchor="middle" fill="var(--text)">Frame surface / cooler</text>

    <path d="M200 144 L200 152 L105 152 L105 156" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M105 162 l-4 -8 h8 z" fill="var(--gray-4)"/>
    <line x1="290" y1="144" x2="290" y2="156" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M290 162 l-4 -8 h8 z" fill="var(--gray-4)"/>

    <rect x="30" y="164" width="150" height="32" rx="3" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.8"/>
    <text x="105" y="185" text-anchor="middle" font-size="12" fill="var(--text-2)">External air (IC411)</text>
    <rect x="210" y="164" width="160" height="32" rx="3" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.8"/>
    <text x="290" y="185" text-anchor="middle" font-size="12" fill="var(--text-2)">Cooling water (IC81W)</text>

    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-2)">Flow (heat): loss → internal air → frame → air or water</text>
  </g>
</svg>
```

### 一句话
Self-fan fears low speed, separate fan does not, water cooling is strongest and quietest.

### 使用场景
**什么时候用**
- Choosing cooling for wide-speed or low-speed high-torque duty
- Joint evaluation of low-noise, high-protection and cooling options
- Reading cooling codes on data sheets against thermal capability

**什么时候不用**
- Fan structure — the fan-and-cowl card
- Thermal calculation — the thermal-check card (t8)
- Protection tiers — the IP card

### 主线位置
当前: 3
标题: 拆解部件
说明: How heat leaves the machine: reading and choosing cooling-circuit codes

1. Learn the structure —— primary and secondary circuit coding
2. Know the three —— portraits of self-fan, separate fan, water
3. Match the duty —— constant speed / wide range / high density
4. Know the interlock —— IP, noise and cost decided together

### 容易混淆
- vs **IP protection**：IP governs what gets in; IC governs how heat gets out — two ends of the same opening negotiation.
- vs **Fan card**：the fan is the actuator inside IC411/416; IC is the scheme's name — part versus system.
- vs **Cooling fins**：fins are frame structure; IC411 relies on them but IC81W relies on a water jacket — structure versus scheme.

### 选择题
A servo motor runs a wide speed range with a long low-speed high-torque section. The most reasonable cooling choice?
- A. IC411 self-fan
- B. IC416 separate fan
- C. IC01 open circuit
- D. Doesn't matter, environment cools it
答案: B
解析: Self-fan airflow falls with speed and collapses at low speed; a separate fan runs at constant speed so low-speed cooling does not decay — the standard answer for wide-range duty.

### 接下来学什么
- [[fan-cowl-and-fan]] —— air paths and fans for self/separate ventilation
- [[ip-ingress-protection]] —— protection tiers that trade off against cooling

### 来源
- IEC 60034-6:1991 Rotating Electrical Machines — Part 6: Methods of Cooling (IC Code), International Electrotechnical Commission, 1991
- GB/T 1993-1993 Rotating Electrical Machines — Methods of Cooling, Standardization Administration of China, 1993 (equivalent to IEC 34-6:1991)
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2019 (rated ambient 40 °C, altitude 1000 m, B-class 80 K / F-class 105 K temperature-rise limits)
