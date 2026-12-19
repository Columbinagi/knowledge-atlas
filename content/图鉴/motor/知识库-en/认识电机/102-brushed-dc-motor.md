## 102. Brushed DC Motor

- id: `brushed-dc-motor`
- 主题: `t1`

### 你可能会说

> Opening up an old DC machine, there is a ring of copper segments on the shaft with two carbon blocks riding on it — what is that "commutator" actually doing?

### 是什么
A brushed DC motor (DC = direct current, whose direction does not change) uses the commutator and brushes as a pair of mechanical switches that reverse the coil current at the right moment while the rotor spins, so the torque always pushes one way — the oldest and easiest-to-see DC machine. Without it, the force on the coil would reverse after half a turn and the rotor could only swing back and forth, never spin continuously.

### 别名
Brushed machine、Commutator motor、Carbon-brush motor、DC brushed motor

### 正文分点
#### How it makes force
The stator carries permanent magnets (or field windings) that set up the field; the energized rotor winding feels the Ampere force. The catch: when a coil side swings past to the other side of the field, the force direction flips — so the current must reverse at that same instant, and the torque keeps pushing one way. The commutator's job is to reverse the current exactly when it should; reversing early or late shows up as sparking.
#### What it looks like: the commutator and the brushes
The commutator is a drum on the shaft made of copper segments insulated from each other; two spring-loaded brushes slide on the segments and feed current into the spinning winding. The stator is a permanent magnet or a field winding; frame, end bells and bearings are conventional. The number of segments is matched to pole count and power: too few and commutation is coarse with a high voltage per segment, too many and the inter-segment insulation and mechanical strength suffer. The brush holder presses the brush onto the commutator — plain spring type or constant-force type; the brush grade (carbon-graphite, electrographite, metal-graphite) sets the voltage drop, current capacity and wear rate.
#### Why commutation sparks
Commutation is not a clean switch: for a short interval the brush bridges two segments (three when double brushes are used), short-circuiting the coil being commutated, and the current has to be forced from +I to −I. The coil has inductance L, so di/dt is large and the self-induced EMF e = −L·di/dt opposes the change, sparking between brush and segment; armature reaction also shifts the magnetic neutral, moving the commutation point away from the geometric neutral and making the spark worse. So "a brushed machine always sparks" is not accurate: good commutation can keep the spark small, but once commutator, brushes and load regime mismatch it becomes visible.
Three families of fix: interpoles (common on small and medium DC machines) or compensating windings, to bring the field in the commutation zone near zero; the right brush grade and pressure; and control of the commutator surface quality and roundness. The cost: interpoles take axial length plus iron and copper, compensating windings cost more and are only used for a wide speed range or heavy duty. Whether the spark is acceptable is not judged by "is there a spark" but by the spark grades of GB/T 755-2025《Rotating Electrical Machines — Rating and Performance》: grades 1, 1¼, 1½, 2 and 3, from essentially spark-free upward through faint sparking at the brush edge, noticeable sparking, sparking along the whole edge, and heavy sparking with sparks thrown off; the standard requires continuous rated operation no worse than grade 1½ and short-time overload no worse than grade 2 (grading per the standard text).
#### The dimensional chain: brush, brush holder and commutator
Commutation quality is built from a chain of dimensions and pressures, not from one good part. Brush-to-holder clearance: the brush must slide freely without rocking; in practice single-side 0.1–0.3 mm (typical value, varying with holder type and brush size). Too tight and the brush sticks, too loose and it rocks and sparks. Brush and holder dimensions and tolerances follow IEC 60136:2024《Dimensions and tolerances for brushes and brush-holders》; the actual tolerance bands are per the standard text.
Brush pressure is typically 15–25 kPa (typical value, depending on brush grade and commutator surface speed): too low gives high contact resistance and sparking, too high raises friction loss and wear. JB/T 2361-2007《Constant-pressure brush holders》specifies constant-force springs that keep the pressure roughly constant as the brush wears — better than a plain coil spring where maintenance intervals are long. Commutator roundness is held to a radial runout typically 0.02–0.05 mm (typical value, depending on speed and accuracy class); out of tolerance the brushes "hop" and sparking worsens with speed. The mica between segments is undercut 0.5–1.5 mm below the copper surface (typical value): too little undercut drags on the brush and pulls copper slivers that short the segments, too deep collects carbon dust.
These dimensions end up in two losses: brush voltage drop typically 1–2 V per brush (carbon-graphite grades, typical), i.e. 2–4 V for two brushes in series; on a 24 V, 10 A small brushed motor that alone eats 20–40 W, 8%–17% of the input power. This is one main reason a brushed machine runs a few points less efficient than a brushless one of the same size.
#### Where it is used
Anywhere that takes battery or DC-bus power directly, where cost matters and life requirements are modest: small appliances, power tools, toys, automotive starters and legacy DC drives, from a few watts up to tens of kilowatts.
#### How it differs from a PMSM
The force principle is the same (field on current); only commutation differs: mechanical switching wears, sparks and needs maintenance, while a PMSM (permanent magnet synchronous motor) moves commutation into the controller as electronic commutation — no brushes, longer life, better control, at the cost of an inverter. Deep dive in [[permanent-magnet-synchronous-motor|Permanent Magnet Synchronous Motor]].
#### Design trade-offs: three either-ors
Permanent-magnet or wound field: PM saves the field winding and its losses and gives more output for the same volume, but the field is not adjustable (no field weakening for higher speed) and high temperature risks demagnetization; a wound field is adjustable and can be weakened, at the cost of field loss and winding space. Battery-powered small drives mostly use PM; a wide speed range or heavy duty mostly uses a wound field.
Interpoles or none: interpoles markedly improve commutation and allow higher speed and larger load swings, at the cost of axial length, iron and copper; small power-tool motors often omit them and rely on brush grade and the geometric neutral to reach acceptable sparking.
Brush grade: electrographite wears well but has a larger contact drop, suited to medium/high voltage and low current; metal-graphite has a low drop and high current capacity, suited to low voltage and high current (starters, battery tools), at the cost of faster wear and copper slivers. The typical consequence of the wrong grade is overheating from excessive drop, or excessive wear.
#### Common variants (typology)
By excitation, the speed characteristics of the family differ completely: permanent-magnet (PMDC) is the small-power mainstream, fixed field, no weakening; separately excited feeds field and armature separately, so the field is independently adjustable and control is flexible, at the cost of an extra supply; shunt excitation connects the field in parallel with the armature, speed droops slightly with load and is basically constant — good for fans and pumps; series excitation puts the field in series with the armature, giving high starting torque and a speed that falls sharply with load — common in power tools and starters, but it overspeeds at light load and must never be run unloaded; compound excitation combines shunt and series to balance starting torque and speed stability.
By structure: a slotted armature is the norm (laminated core plus windings); slotless or coreless (bell) armatures have no iron in the rotor, giving low inertia, no iron loss and fast response for servo and medical devices, at the cost of complex manufacturing and limited power; a disc armature is axially short, good for flat mounting.
By brush and cooling: natural or forced cooling; open or enclosed — in an enclosed machine brush dust cannot escape and must be cleaned on a schedule, otherwise carbon dust settles on windings and end bells.
#### Failure modes and field criteria
Spark grade out of limit: continuous running above grade 1½, short-time overload above grade 2 (GB/T 755-2025), seen as persistent blue-white sparking at the trailing edge of the brush and burning at segment edges. The criterion is to stop and look at the commutator surface: normal is a uniform brown oxide film (that film is itself the sign of good commutation); lifting, blackening or streaky burns mean poor commutation.
Flashover: an arc runs around the circumference; light cases burn the commutator, severe cases short segments and burn the winding. The criterion is to stop, measure segment-to-segment resistance (clearly lower than the other pairs) and check whether the burn marks form a band.
Brush dust lowering insulation: carbon dust settles on the inner end-bell wall and winding ends and insulation resistance falls year by year. The criterion: on low-voltage machines 1 MΩ is a common field reference for stopping and checking (a rule of thumb, not a standard limit); if resistance recovers clearly after cleaning, the cause was brush dust.
Abnormal brush wear: normal life is typically 1000–3000 h (typical value, depending on grade, load and environment); if a brush reaches its limit in a few hundred hours, check excessive pressure, commutator roundness out of tolerance or spark grade out of limit first.
Bearings and vibration: commutator runout out of tolerance excites vibration at rotational frequency plus brush hopping; the criterion is vibration that grows sharply with speed and a "tick-tick" sound at the brushes.
#### How to use the clauses
GB/T 755-2025 governs spark grade and rating — whether the machine can run continuously; GB/T 1311-2024《Test methods for DC machines》governs how to measure — temperature rise, efficiency and spark observation all live in the test method, so a test report should cite it rather than 755; GB/T 2900.25-2008 governs terminology; IEC 60136:2024 governs brush and holder dimension tolerances; JB/T 2361-2007 governs constant-pressure brush holders. A common misuse: treating "spark grade passed" as "no maintenance needed" — passing only means commutation is acceptable under the present duty; brush wear and brush dust are consumable issues and still need periodic inspection.
#### Boundary
This card covers only the commutation structure and whole-machine principle of brushed DC machines: family placement belongs to 100; electronic commutation, brushless structure and life belong to [[brushless-dc-motor]] (110); PMSM principle and field design belong to [[permanent-magnet-synchronous-motor]] (108) and t3; the exploded view and assembly order belong to 124; reading nameplate ratings belongs to 136; brush replacement, commutator turning and failure analysis belong to t9. Series and shunt wiring appear here only as typology, never as speed-control calculations.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Commutation principle flow chart (two states compared, not a section view): the same fixed brushes pick the other commutator segment after half a turn, so the coil current reverses.">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="85" cy="92" r="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M81.5 52.2 A40 40 0 1 0 81.5 131.8" fill="none" stroke="var(--purple)" stroke-width="7"/>
    <path d="M88.5 52.2 A40 40 0 1 1 88.5 131.8" fill="none" stroke="var(--orange)" stroke-width="7"/>
    <path d="M68 70 H102 V114 H68 Z" fill="none" stroke="var(--text-2)" stroke-width="2.2"/>
    <path d="M90 66.5 L97 70 L90 73.5 Z" fill="var(--brand)"/>
    <path d="M80 110.5 L73 114 L80 117.5 Z" fill="var(--brand)"/>
    <text x="85" y="97" text-anchor="middle" font-size="12" fill="var(--text-2)">Coil</text>
    <rect x="30" y="86" width="19" height="12" fill="var(--gray-5)" stroke="var(--border)" stroke-width="0.8"/>
    <rect x="117" y="86" width="19" height="12" fill="var(--gray-5)" stroke="var(--border)" stroke-width="0.8"/>

    <circle cx="305" cy="92" r="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M301.5 52.2 A40 40 0 1 0 301.5 131.8" fill="none" stroke="var(--orange)" stroke-width="7"/>
    <path d="M308.5 52.2 A40 40 0 1 1 308.5 131.8" fill="none" stroke="var(--purple)" stroke-width="7"/>
    <path d="M288 70 H322 V114 H288 Z" fill="none" stroke="var(--text-2)" stroke-width="2.2"/>
    <path d="M300 66.5 L293 70 L300 73.5 Z" fill="var(--brand)"/>
    <path d="M310 110.5 L317 114 L310 117.5 Z" fill="var(--brand)"/>
    <text x="305" y="97" text-anchor="middle" font-size="12" fill="var(--text-2)">Coil</text>
    <rect x="250" y="86" width="19" height="12" fill="var(--gray-5)" stroke="var(--border)" stroke-width="0.8"/>
    <rect x="341" y="86" width="19" height="12" fill="var(--gray-5)" stroke="var(--border)" stroke-width="0.8"/>

    <line x1="142" y1="92" x2="238" y2="92" stroke="var(--brand)" stroke-width="1.6"/>
    <path d="M247 92 L238 88 L238 96 Z" fill="var(--brand)"/>
    <text x="195" y="80" text-anchor="middle" font-size="13" fill="var(--text-3)">half a turn</text>

    <text x="6" y="30" font-size="13" fill="var(--text-2)">Brushes (fixed)</text>
    <line x1="34" y1="34" x2="34" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="236" y="30" font-size="13" fill="var(--text-2)">Commutator segments</text>
    <line x1="350" y1="34" x2="335" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="208" text-anchor="middle" font-size="12" fill="var(--text-3)">Half a turn later, the brushes touch the other segment.</text>
  </g>
</svg>
```

### 一句话
Half a turn swaps segments under the same brushes — coil current reverses.

### 使用场景
**什么时候用**
- Low-cost equipment that takes battery or DC-bus power with no inverter
- Intermittent-duty devices: power tools, toys, starters
- Small-power drives needing low-speed torque with simple control electronics

**什么时候不用**
- Long continuous running — brush wear and sparking set the limits
- Flammable, dusty or sealed environments — sparks ignite, brushes leak
- High efficiency and precise speed control — electronic commutation in a [[brushless-dc-motor|Brushless DC Motor]] fits better

### 主线位置
当前: 1
标题: Know the machine
说明: Second type card: the most visible mechanical commutation builds the picture of "how a motor keeps pushing", a base for every later type

1. Look at the commutator —— grasp the root problem: torque must not flip
2. Follow the current —— in through the brushes, cut by the segments, reversed in the coil
3. Compare brushless —— the same job done inside a controller
4. Move on —— carry the "field times current" intuition to the PMSM

### 容易混淆
- vs **Brushless DC motor**：same force principle, only commutation differs — mechanical commutator and brushes vs power transistors in the controller; brushed wears and sparks, brushless needs an inverter.
- vs **Series and shunt excitation**：those are internal wiring classes of the field winding versus the armature (different speed characteristics); this card covers only structure and commutation.
- vs **Commutator maintenance**：dressing brushes and turning the copper surface belong to service manuals; this card explains structure and principle, not repair steps.

### 选择题
A brushed motor shows black burn marks on the commutator surface and abnormally fast brush wear. What is the most likely running condition?
- A. Load too light, current too small
- B. Brush pressure too low or poor commutation, causing sparking at the contact
- C. Speed too low, commutation too slow
- D. Too much grease added
答案: B
解析: Poor commutation sparks between brush and copper segments, burning the surface and accelerating wear; light load or low speed leaves no burn marks, and grease issues show up at the bearings.

### 接下来学什么
- [[brushless-dc-motor]] —— the same commutation problem, solved inside the controller
- [[permanent-magnet-synchronous-motor]] —— the main-line overview, a smooth step from the brushed intuition
- [[force-on-current-conductor]] —— the root "force of a field on a current", in electromagnetic basics

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 3 "DC Machines", 3.1 Working Principle and Basic Structure of DC Machines and 3.9 Commutation: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008《电工术语 旋转电机》Electrical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance (spark grades 1, 1¼, 1½, 2, 3)
- GB/T 1311-2024《直流电机试验方法》Test Methods for DC Machines (issued 2024, effective 2025-03-01, replacing GB/T 1311-2008)
- IEC 60136:2024《Dimensions and tolerances for brushes and brush-holders》, Ed. 3.0
- JB/T 2361-2007《恒压刷握》Constant-Pressure Brush Holders
