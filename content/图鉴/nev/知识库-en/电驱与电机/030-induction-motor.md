## 030. Induction Motor

- id: `induction-motor`
- 分类: `c2`

### 你可能会说

> Isn't the induction motor obsolete? Why is anyone still putting one in a car?

### 是什么

An AC induction motor takes its rotor field not from magnets but from the stator's rotating field, by induction — the rotor has to turn a little slower than the field, otherwise no current is induced and no torque is produced.

### 详解

- "Asynchronous" is exactly this point: the rotor speed n never catches up with the synchronous speed n1 of the stator field; the shortfall is the slip, and the slip ratio is s = (n1 − n) / n1.
- Slip is not a defect but the precondition for the machine to work at all; and the cost sits right there — slip multiplied by the power crossing the air gap is the rotor copper loss. That loss simply does not exist in a [[pmsm|permanent-magnet synchronous motor]], which is why an induction motor's efficiency ceiling is one notch lower by nature.
- What you get in exchange is a rotor with neither magnets nor brushes: no fear of high-temperature demagnetization, no exposure to rare-earth supply, an extremely simple structure and a lower cost.

### 先知道

- Electric drive system（见 [[edrive-system]]）
- Fundamentals of three-phase induction motors

### 别名

induction motor、asynchronous motor、IM

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Cross-section view: radial section of an AC induction motor — the outer stator core has 12 slots holding the three-phase stator winding, the inner squirrel-cage rotor carries 8 bars with the shaft at the centre, and an air gap separates the two; two concentric arrows inside the rotor show the field speed n1 (dashed outer arc) and the rotor speed n (solid inner arc)."><defs><marker id="mk-030-induction-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-030-induction-motor-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-030-induction-motor-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-030-induction-motor-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-030-induction-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-030-induction-motor-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><circle cx="118" cy="112" r="90" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="2"/><g transform="rotate(0 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(30 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(60 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(90 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(120 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(150 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(180 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(210 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(240 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(270 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(300 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(330 118 112)"><rect x="113" y="27" width="10" height="20" rx="2" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><circle cx="118" cy="112" r="62" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="118" cy="112" r="56" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><g transform="rotate(0 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(45 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(90 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(135 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(180 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(225 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(270 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><g transform="rotate(315 118 112)"><circle cx="118" cy="72" r="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.2"/></g><path d="M124.2 82.7 A30 30 0 1 1 89.5 121.3" fill="none" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-030-induction-motor-b)"/><path d="M122.2 92.4 A20 20 0 0 1 99.0 118.2" fill="none" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-030-induction-motor-o)"/><circle cx="118" cy="112" r="15" fill="var(--gray-4)" stroke="var(--border)" stroke-width="1.5"/><line x1="220" y1="56" x2="192" y2="76" stroke="var(--text-3)" stroke-width="1"/><text x="222" y="52" fill="var(--text-2)">Stator winding</text><line x1="220" y1="104" x2="150" y2="87" stroke="var(--text-3)" stroke-width="1"/><text x="222" y="100" fill="var(--text-2)">Rotor bars</text><line x1="220" y1="152" x2="164" y2="154" stroke="var(--text-3)" stroke-width="1"/><text x="222" y="148" fill="var(--text-2)">Air gap</text><text x="20" y="214" fill="var(--text-2)">Dashed: field n1 (faster)　Solid: rotor n (slower)</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the five-step induction chain — stator fed 3-phase AC, rotating field, field sweeps rotor bars, current induced in the closed loop, force drags rotor round; a dashed red branch from the last step points to a note: if the rotor ran at field speed, relative cutting would fall to zero and the induced current and torque would vanish together."><defs><marker id="t4-induction-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="t4-induction-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="10" y="14" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="100" y="36.5" text-anchor="middle" fill="var(--text)">Stator fed 3-phase AC</text><line x1="190" y1="32" x2="207" y2="32" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="210" y="14" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="300" y="36.5" text-anchor="middle" fill="var(--text)">Rotating field</text><line x1="300" y1="50" x2="300" y2="73" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="210" y="76" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="300" y="98.5" text-anchor="middle" fill="var(--text)">Sweeps rotor bars</text><line x1="210" y1="94" x2="193" y2="94" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="10" y="76" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="100" y="98.5" text-anchor="middle" fill="var(--text)">Induced in closed loop</text><line x1="100" y1="112" x2="100" y2="135" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-induction-motor-b)"/><rect x="10" y="138" width="180" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="100" y="160.5" text-anchor="middle" fill="var(--text)">Force drags rotor round</text><line x1="100" y1="174" x2="100" y2="193" stroke="var(--red)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#t4-induction-motor-r)"/><text x="10" y="207" font-size="12" fill="var(--text-2)">If rotor at field speed: no cutting, no current, no torque</text></g></svg>
```

### 一句话

The current in the rotor is induced, so the rotor must lag by one beat — that beat is the slip. Slip buys the torque, and it also brings the rotor copper loss.

### 演示注解


Figure note: Cross-section view — stator windings surround the squirrel-cage rotor, and the field always runs slightly ahead of the rotor.

Schematic: slot and rotor-bar counts are simplified (12 slots and 8 bars here), whereas real products commonly use combinations such as 48 slots with 44 bars; the slip figures are typical magnitudes at rated operating conditions.

Labels dropped from the old figure are recorded here: the stator field speed is n1 and the rotor speed is n, and their difference is the slip s = (n1 - n) / n1; slip multiplied by the power crossing the air gap is the rotor copper loss; the squirrel cage has no winding, no magnets and no brushes. The long/short comparison bars on the right of the old figure became the two concentric arrows in the rotor here — the dashed outer arc is the field n1, the solid inner arc the rotor n.

How to read it: the three-phase winding in the stator slots (orange) induces current in the rotor, which is dragged round but can never catch up with the field — that is what "asynchronous" means. And because the rotor side has only bars and no magnets, it does not fear demagnetization at high temperature, is not tied to rare earths, and stays structurally simple.

Figure note: Flow view — the five-step chain from three-phase current to a turning rotor.

Schematic: the five boxes show only the order of cause and effect, not duration or proportion; the dashed branch from the last step is a hypothetical case, not a second working path. Mechanism and figures are in the main text "Slip: its name, and also its price".

### 主线位置

当前: 4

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

#### Slip: its name, and also its price

Torque is produced in five steps (see the "Induction flow" figure at the top): three-phase current in the stator sets up a rotating field; the field sweeps past the rotor bars and induces a current in the closed circuit; that current, sitting in the magnetic field, feels a force and drags the rotor round. The precondition is that the field must outrun the rotor — once the two run at equal speed, relative sweeping falls to zero and the induced current and torque disappear together. So an induction motor can never reach synchronous speed: this is not a tuning problem, it is how the machine works.

The price can be written down directly: rotor copper loss equals the slip ratio multiplied by the power crossing the air gap. At rated conditions the slip ratio is usually 1%–3%, which does not look like much; but at low speed and high torque it rises markedly, copper loss rises with it, efficiency falls faster than in a synchronous machine, and the temperature rise concentrates in the rotor.

Going to high speed adds another structural constraint: the rotor bars and end rings have to survive centrifugal force and thermal cycling. Automotive induction motors rarely push past 20,000 rpm — not because it cannot be done, but because the return at that speed is not worth the cost.

Rotor-bar and end-ring failure is the most typical mechanical fault of this machine. At the slot mouth a bar sees alternating bending and thermal cycling at the same time, starts a fine crack, and the crack grows into a broken bar; an end ring cracks in the same way. The symptoms are falling efficiency, growing vibration and noise, and reduced load capability. The field criterion is the stator current spectrum: a broken bar creates sidebands at (1 ± 2s)f (s is the slip ratio and f the supply frequency), which a healthy rotor hardly shows, and sidebands that rise with load are grounds for suspicion; where confirmation is needed, measure slip and the characteristic curves per GB/T 1032-2023 (Test Methods for Three-Phase Induction Motors). The remedy is to stop the machine and inspect the bars and end rings with the rotor withdrawn; prevention rests on slot-mouth chamfering, controlled interference between bar and slot, and limiting the thermal cycling caused by repeated starts and stops.

#### Efficiency one notch lower — so why do AWD cars still keep it

Supply chain first: the rotor contains no rare earth, so it does not carry the risk of magnet price swings. As of 2026, domestic and international statistics put rare-earth-free induction and reluctance solutions together at around 17.5% of installations (scopes differ by source), growth pushed along from both the cost and the policy side.

Reliability second: "demagnetization" simply is not on an induction motor's failure list, so the margin under high-temperature conditions is larger; and with a simple rotor structure there is little of the process trouble that comes with retaining magnets at speed.

Architecture third: dual-motor AWD often puts it on the auxiliary axle and disconnects it in normal driving to save energy. Get this mechanism right — once disconnected the rotor field disappears with it, and drag falls back to little more than iron and mechanical loss, far less than a synchronous machine still carrying its magnets; the saving comes from "being able to disengage cleanly", not from the motor being more efficient in itself.

So its place on the car is clear: not the first choice for the main drive, but the answer when rare-earth-free operation, high-temperature tolerance and disconnectability are all wanted at once.

#### Same principle — what automotive duty changes

Same principle, very different use. An industrial induction motor is assessed at the rated point against IEC 60034-30 (IE3 / IE4) or GB 18613, runs steadily near rated speed for years, and is designed around the balance between efficiency and temperature rise; an automotive one has to work across the whole range from 0 to over 15,000 rpm and cruise at high speed in the field-weakening region, so the design focus shifts to torque density and field-weakening capability.

Cooling is a different order of magnitude: industrial motors largely use self-ventilation (IC411) or forced ventilation (IC416), carrying heat off the housing with air; an automotive induction motor likewise has to hang water cooling or even oil cooling on it before continuous power is worth discussing.

Winding type is splitting too: industrial low-voltage motors generally use random round-wire windings, a mature and low-cost process; automotive ones, for the sake of slot fill and heat removal, increasingly move to formed hairpin windings (the same set of automotive constraints mentioned under [[pmsm|PMSM]]).

### 使用场景

**什么时候用**

- For the auxiliary axle of a dual-motor AWD car, or a platform sensitive to rare-earth supply, consider an induction solution first

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Front axle · main drive</span><span class="mk-tag blue">PMSM</span></div><div class="mk-row between"><span>Rear axle · auxiliary</span><span class="mk-tag green">Induction · disconnectable</span></div></div>
```

- When comparing efficiency, ask about the operating point first: the gap is concentrated at low speed and high torque

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">High-speed cruise</span><span>small gap</span></div><div class="mk-row between"><span class="mk-tag orange">Low speed, high torque</span><span class="mk-tag red">gap opens up</span></div></div>
```

**什么时候不用**

- Comparing an induction motor's rated-point efficiency with a synchronous motor's drive-cycle weighted efficiency

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Induction · rated point</span><span class="mk-tag gray">single-point basis</span></div><div class="mk-row between"><span class="mk-tag red">Synchronous · cycle weighted</span><span class="mk-tag gray">whole-range basis</span></div></div>
```

- Treating it as backward technology: on high temperature and rare-earth-free operation it is actually the side with the advantage

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag gray">No magnets</span><span class="mk-tag green">no demagnetization risk</span></div><div class="mk-alert">Rare-earth price swings · do not reach the rotor</div></div>
```

### 容易混淆

- vs **Permanent-Magnet Synchronous Motor**：its rotor field comes from magnets, so it turns strictly in step, with neither slip nor rotor copper loss. Higher efficiency, but it fears high-temperature demagnetization and depends on rare earths.
- vs **Synchronous Reluctance Motor**：the rotor has neither magnets nor windings and produces torque from the reluctance difference created by its saliency. It is a synchronous machine, turning in step with the field, and is often grouped with induction motors under "rare-earth-free routes".
- vs **Switched Reluctance Motor**：the rotor is plain silicon-steel saliency, the simplest structure and the most heat-tolerant, but with high torque ripple and noise — currently mainly in commercial vehicles and special applications.

### 选择题

Why must an induction motor's rotor turn a little slower than the stator field?

- A. So that current is induced in the rotor bars, which in turn produces torque
- B. Because of friction in the bearings
- C. To lower the switching frequency of the controller

答案: A

解析: Torque comes from the induced current created as the field sweeps past the rotor bars. The moment rotor and field run at the same speed, the relative sweeping falls to zero and the induced current and torque disappear with it — so slip is unavoidable, and slip is also what brings the rotor copper loss. That is the root of its one-notch-lower efficiency.

### 告诉 AI

Look up the parameters of a given car's auxiliary-axle motor: type (induction or PMSM), peak and rated power, cooling method, and whether it is a rare-earth-free solution — with source and publication date noted. If the car is dual-motor AWD, list the motor type and parameters of the front and rear axles separately; do not gloss over them as "dual motor".

### 接下来学什么

- [[axial-flux-motor]] —— next: another structural route — the disc-type (axial flux) machine
- [[pmsm]] —— back one stop: the machine whose mechanism is the opposite

### 来源

- Global NEV drive-motor market and technology-route statistics（2026；third-party figures, rare-earth-free induction plus reluctance about 17.5% combined）：https://www.chinabgao.com/info/1302470.html
- Comparison of automotive drive-motor technology routes: the PMSM-versus-induction trade-off（2026-07；industry analysis）：https://www.sourcebyspec.com/news/ev-traction-motor-industry-trends-july-2026-rare-earth-free-shift-800-v.html
