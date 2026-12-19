## 440. Star and Delta Connection

- id: `star-delta-connection`
- 主题: `t4`

### 你可能会说

> Moving one link bar in the terminal box converts the motor from star to delta — same winding, so what differs, and why do automotive designs favor star?

### 是什么
Star (Y) joins the three phase ends into a neutral point, line current equals phase current; delta (Δ) closes the three phases in a loop, phase voltage equals line voltage — one winding, two connections, two voltage-current scales; the choice is essentially matching turns against inverter voltage.

### 别名
Y and Δ connection、Wye-delta connection、Neutral and loop connections、Winding connection

### 正文分点
#### The two circuits
Star: one end of each phase winding joins at a common neutral, the other ends come out as three leads — each phase sees the phase voltage = line voltage/√3. Delta: phase ends connect head-to-tail into a closed ring with leads from the three nodes — each phase spans the full line voltage, and line current is √3 times phase current.

At the terminal box this becomes six leads: the "heads" U1, V1, W1 and the "tails" U2, V2, W2, marked per GB/T 1971-2021 Rotating Electrical Machines — Terminal Markings and Direction of Rotation (published 2021-10-11, effective 2022-05-01). Star joins U2, V2 and W2 with link bars into the neutral; delta connects U1–W2, V1–U2 and W1–V2 head-to-tail into a ring. Rotation is tied to the same markings: viewed from the drive end, feeding U1, V1, W1 from L1, L2, L3 in that order gives forward rotation; the connection changes only the scale, not the phase order — yet jogging the motor to confirm direction after moving link bars is still mandatory, because swapping any two leads reverses it.

#### Converting the scales
Same winding (turns and gauge unchanged): in star the phase carries only 1/√3 of line voltage, and the full phase current flows through the lead (line = phase current); in delta the phase carries the whole line voltage while its current is only 1/√3 of the line current. Engineering meaning: when voltage is scarce, delta "borrows" it; when phase current is scarce, star relieves it.

Put 400 V of line voltage in: star phase voltage is 400/√3 ≈ 231 V and phase current equals line current; delta phase voltage is 400 V and line current is √3 times (≈1.732 times) phase current. Both connections give the same apparent power S = √3·U_L·I_L — switching creates no power, it only re-allocates whether voltage and current sit on the winding or on the leads. The voltage-current-power rating changes with it, and how rating maps to temperature-rise limits follows GB/T 755-2025 Rotating Electrical Machines — Rating and Performance.

#### Delta's hidden hazard
Delta closes a loop: if the back-EMF contains a third harmonic (a zero-sequence component in phase across the three windings), it sums into a circulating current inside the ring — no useful work, pure heating, plus extra ripple. Star has no such loop, so third-harmonic circulation has nowhere to flow. This is one reason industrial delta designs must check harmonics, and automotive drives usually pick star.

The third harmonic sits at three times the fundamental: 150 Hz on a 50 Hz grid and 1200 Hz at a 400 Hz-class fundamental. It is in phase across the three windings — a zero-sequence component — so delta's closed ring is a short circuit to it: the current circulates inside the triangle, invisible to a line-current meter, while the heat lands in the winding and the core (typically a few percent of rated current, depending on the design). Star without a brought-out neutral gives that current nowhere to go, so the symptom becomes a neutral-point potential shift instead of circulation. Field criterion: of two prototypes with the same core and turns, the delta one runs systematically hotter at no load while the star one is normal, and the three line currents are still balanced — suspect circulation before suspecting an asymmetric winding.

#### Relation to turns design
Connection supplements turns design: with the target voltage fixed, first tune effective turns (turns × winding factor × paths); when finer adjustment is needed, switch the connection. Automotive drives often pair star with high turns to land both voltage and current inside the inverter's comfort zone (matching logic in [[inverter-matching|Matching with the Inverter]]).
#### Voltage, flux density and turns move together
The connection is not a lossless switch: it changes the voltage each phase actually sees, and flux density scales with phase voltage / (turns × frequency), so a change in voltage moves the flux.
- Same winding switched from star to delta: phase voltage ×√3 ≈ 1.732, and with the turns unchanged the flux density rises by the same factor — the core goes straight into saturation, no-load current and iron loss jump, and the winding heats within tens of seconds. Moving a link bar is never an equivalent swap; turns or supply voltage must change with it.
- Designing for the same line voltage and the same flux density the other way round: the delta scheme needs √3 times the turns per phase of the star scheme (73% more), but each phase carries only 1/√3 of the star phase current, so the conductor area is about 0.577 times — turns × area stays roughly constant, and so does the copper. What really changes is the end winding: more, thinner turns make the delta end region bulkier and harder to form.
- The insulation bill differs by one step: in delta each phase winding takes the full line voltage to ground, in star only the phase voltage (a factor of √3). That is half the reason high-voltage platforms favour star — one step less ground stress at the same bus voltage; impulse-voltage insulation capability is assessed per GB/T 21209-2025 AC Electrical Machines for Use in Power Drive Systems — Application Guide, with the actual limits in the standard text.
- The inverter imposes a hard ceiling: in the linear SVPWM range the phase voltage tops out near U_dc/√6. A 400 V DC bus gives ≈ 163 V RMS, an 800 V bus ≈ 327 V; the corresponding line-voltage ceilings are ≈ 283 V and ≈ 566 V (U_dc/√2). Star divides the line voltage by √3, which is what lets a higher bus be used without piling turns into an end region that no longer fits.

#### Common variants (typology)
- Fixed star: the mainstream in automotive drives. Neutral not brought out, no path for the third harmonic, low ground stress; the price is voltage utilisation locked at 1/√3.
- Fixed delta: common in industrial pumps and fans and in some high-voltage machines. High voltage utilisation; the price is an open circulation path and full line voltage on the ground insulation.
- Star-delta (Y-Δ) starting: start in star so the phase voltage drops to 1/√3 and both starting current and starting torque fall to about 1/3 of a direct delta start (torque scales with the square of phase voltage); switch to delta as speed comes up. The price is the current shock and torque dip at changeover, and it only applies to machines rated to run in delta.
- Dual three-phase (two independent neutrals): two three-phase winding sets displaced by 30°, each star-connected. It buys lower torque ripple and lower DC-bus current ripple at the cost of doubling the winding sets and the power devices.
- Open-winding dual inverter: the neutral is split and each phase is fed from an inverter at both ends, so the phase voltage can be stacked to about twice; the price is device count and common-mode voltage management.

#### Failure symptoms and field criteria
- Star mistakenly wired as delta (link bars in the wrong position): phase voltage ×√3 and the core saturates. Symptoms are a no-load current far above a sister machine, high no-load loss, and a winding and core that heat within a short time. Criterion: compare no-load current and loss with a healthy unit of the same type, or watch whether the no-load current-versus-voltage curve turns up early.
- One delta phase reversed head-to-tail: a back-EMF of the wrong sign is inserted into the ring and a huge circulating current appears the instant power is applied. Symptoms are a big inrush, an overcurrent trip and a winding that smokes quickly. Criterion: measure the three line-end resistances before closing (a reversed phase makes them disproportionate), and watch the three phase currents at the instant of switching.
- Star neutral loose or broken: the neutral potential drifts and the three voltages are no longer symmetric. Symptoms are unbalanced phase currents under load, reduced output and a hot neutral terminal. Criterion: measure each line end against the neutral for voltage deviation and check terminal temperature with a thermal imager.
- Poor link-bar contact: contact resistance rises and the terminal overheats locally. Symptoms are discoloured terminals and embrittled insulation nearby, carbon tracking in the long run. Criterion: thermal imaging for the phase-to-phase difference within one terminal group (engineering practice: dismantle when the difference exceeds 10 K), and a contact resistance in the μΩ range once removed.
- Third-harmonic circulation: balanced line currents but a high temperature rise; the criterion is in the previous section.

#### How to use the standard clauses
- GB/T 1971-2021 rules terminal markings and rotation — how the six leads are marked, which three star joins, how delta closes the ring, how direction is judged. Using it to judge temperature rise is the wrong clause.
- GB/T 755-2025 rules rating and temperature rise — switching the connection means switching the rating, and the rise limits follow the insulation class (80 K class B, 105 K class F, 125 K class H by the resistance method).
- GB/T 22670-2018 Test Procedures for Converter-Fed Three-Phase Cage Induction Motors rules the precondition for converting line-end resistance into phase resistance — only when each line-end resistance deviates from the mean of the three by no more than 2% for star and 1.5% for delta may the standard formula be used; above that gate, check contact and winding symmetry instead of converting.
- GB/T 14711-2025 rules safety — for machines rated up to 1000 V AC, cold insulation resistance shall not be below 5 MΩ (clause 22.2); clearances and creepage distances are checked against the tables in the standard text.
- GB/T 11021-2014 rules thermal classification — A/E/B/F/H correspond to 105/120/130/155/180 ℃. The connection changes voltage stress and circulating heat, not the material class.

Boundary: this card covers only the voltage-current scales of star and delta, the turns-flux coupling, third-harmonic circulation, the connection variants and the terminal criteria. Parallel paths belong to [[wire-gauge-and-parallel-paths]], turn and wire design to t8, terminal-box hardware to t6, and the inverter voltage-current window to [[inverter-matching]]; the three-phase concept and the definition of phase versus line voltage themselves belong to [[three-phase-ac]] (this card only covers how they land on the winding), and whole-machine insulation stress under converter supply belongs to [[winding-failure-modes]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Schematic (circuit topology, not a sectional view): left is the star connection, where one end of all three phase windings joins a common neutral and three leads come out, so each phase sees only one over root three of the line voltage; right is the delta connection, where the three windings close head-to-tail into a triangular ring and each phase takes the full line voltage, with a grey dashed circle and arrow marking the third-harmonic circulating current inside. Phase U is blue, V orange and W green, matching the three winding branches; the small circles are the terminals">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="200" y1="40" x2="200" y2="196" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="110" y1="104" x2="56" y2="164" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="110" y1="104" x2="110" y2="164" stroke="var(--orange)" stroke-width="2.2"/>
    <line x1="110" y1="104" x2="164" y2="164" stroke="var(--green)" stroke-width="2.2"/>
    <circle cx="110" cy="104" r="5" fill="var(--gray-5)"/>
<circle cx="56" cy="164" r="4.5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/><circle cx="110" cy="164" r="4.5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/><circle cx="164" cy="164" r="4.5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="250" y1="74" x2="330" y2="74" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="330" y1="74" x2="290" y2="146" stroke="var(--orange)" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="290" y1="146" x2="250" y2="74" stroke="var(--green)" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="250" cy="74" r="4.5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/><circle cx="330" cy="74" r="4.5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/><circle cx="290" cy="146" r="4.5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <circle cx="290" cy="102" r="20" fill="none" stroke="var(--text-2)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <path d="M293 84 L301 88 L292 94 Z" fill="var(--text-2)"/>
    <text x="110" y="30" fill="var(--text-2)">Star Y</text>
    <text x="290" y="30" fill="var(--text-2)">Delta Δ</text>
    <text x="66" y="100" font-size="12" fill="var(--text-3)">Neutral</text>
    <line x1="91" y1="101" x2="105" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="110" y="186" font-size="12" fill="var(--text-2)">Phase U = U/√3</text>
    <text x="290" y="186" font-size="12" fill="var(--text-2)">Phase U = U</text>
    <text x="290" y="214" font-size="12" text-anchor="middle" fill="var(--text-2)">Closed loop: 3rd-harmonic current</text>
  </g>
</svg>
```

### 一句话
Star splits voltage at a neutral; delta takes the full line voltage

### 使用场景
**什么时候用**
- Reading link-bar positions or nameplate connection marks
- Fine-tuning a turns scheme: pricing the voltage/current shift of switching
- Reviewing delta proposals: checking third-harmonic circulation risk

**什么时候不用**
- Setting parallel paths — the wire-gauge and paths card
- Designing turns themselves — the turns-and-wire card in design
- The terminal box's physical build — the terminal-box card in structure

### 主线位置
当前: 3
标题: 拆解部件
说明: The winding's final external choice: connection sets the voltage-current scale

1. Learn both diagrams —— star joins at a neutral; delta closes a ring
2. Keep the scales —— the 1/√3 and √3 conversions
3. Know the hazard —— delta's loop opens the door to third harmonics
4. Tie to design —— connection, turns and paths jointly land voltage and current

### 容易混淆
- vs **Parallel paths**：paths duplicate circuits inside one phase; connection arranges the three phases — different structural levels, often tuned together.
- vs **Phase vs line voltage (t2)**：that is a grid-side concept; here the interest is how it lands on the winding — same physical quantity, different bearer.
- vs **Three-phase imbalance**：a correct connection can still be imbalanced (asymmetric winding); imbalance is a fault state while connection is a design choice.

### 选择题
A delta-connected motor shows extra noise and heating; its back-EMF carries a clear third harmonic. The most likely related cause?
- A. Delta's closed loop lets the third harmonic circulate, adding heat and ripple
- B. The wire is too thick
- C. Wrong pole-pair count
- D. Star would necessarily use more copper
答案: A
解析: The third harmonic is zero-sequence; delta's closed loop sums it into a circulating current — pure heat plus ripple; switching to star cuts the path (after rechecking the voltage scale).

### 接下来学什么
- [[inverter-matching]] —— how connection and turns land inside the inverter's window
- [[wire-gauge-and-parallel-paths]] —— paths and connection sharing the current

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", on three-phase winding connections and their voltage-current relations: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-8 Rotating Electrical Machines, Part 8: Terminal Markings and Direction of Rotation: International Electrotechnical Commission, 2014
- GB/T 1971-2021 Rotating Electrical Machines — Terminal Markings and Direction of Rotation, State Administration for Market Regulation and Standardization Administration of China, 2021 (published 2021-10-11, effective 2022-05-01)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01)
- GB/T 22670-2018 Test Procedures for Converter-Fed Three-Phase Cage Induction Motors, State Administration for Market Regulation and Standardization Administration of China, 2018 (published 2018-09-17, effective 2019-04-01)
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Electrical Machines, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-05-30, effective 2025-12-01, replacing GB/T 14711-2013)
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014
- GB/T 21209-2025 AC Electrical Machines for Use in Power Drive Systems — Application Guide, State Administration for Market Regulation and Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01)
