## 104. Squirrel-Cage Induction Motor

- id: `squirrel-cage-induction-motor`
- 主题: `t1`

### 你可能会说

> Our pump motor's nameplate says 1450 r/min, but a 4-pole field should be 1500 — where do those 50 rpm go?

### 是什么
A squirrel-cage induction motor has a rotor made of cast-in aluminum (or copper) bars joined by end rings; the stator's rotating field induces currents in those bars to produce force, so the rotor must run slightly slower than the field (that gap is called slip) — the most common industrial motor by installed base — if the rotor ran at the field's speed the bars would stop cutting flux, no current would be induced and there would be no torque, so running "a little slower" is the precondition for making force.

### 别名
Squirrel-cage motor、Induction motor、Cage-rotor motor、Asynchronous motor

### 正文分点
#### What it is: force by induction
The three-phase stator winding builds a rotating magnetic field. As the field sweeps past the rotor bars it induces currents in them, and those currents react with the field to give force — the rotor needs no external supply, it harvests energy purely by induction, hence the other name, induction motor. The key is relative motion: the bars must move relative to the field to be cut and to carry induced current. If the rotor really ran at the field's speed, the bars would stop cutting flux and both the induced current and the torque would vanish. Slip is not a design defect; it is the precondition for making force.
#### What it looks like: the squirrel cage
Aluminum (or copper) bars sit in the rotor slots, shorted together by end rings, the whole set resembling a squirrel cage; small machines die-cast the bars, rings and even cooling fins in one shot. No brushes, no slip rings, no magnets. Rotor slots are usually skewed — about one stator tooth pitch (typical practice, varying with design) — to offset stator and rotor teeth, weakening tooth-harmonic torque and the vibration and noise it brings; the cost is slightly higher rotor leakage reactance and a more complex process. Bar count and stator slot count must be chosen together to avoid combinations that produce synchronous torque and vibration — a routine constraint in electromagnetic design.
#### Where the speed comes from: synchronous speed and slip
The rotating field turns at synchronous speed n₁ = 60f/p, where f is the supply frequency and p the number of pole pairs. At 50 Hz: 2 poles 3000, 4 poles 1500, 6 poles 1000, 8 poles 750 r/min. The rotor runs a little slower than n₁; the gap is the slip, s = (n₁ − n)/n₁. A 4-pole machine nameplated 1450 r/min runs at s ≈ 3.3%, 1470 at 2.0%, 1480 at 1.3% — the nameplate speed is a direct readout of the design slip. Full-load slip is typically 1%–5% for cage machines (typical values, varying with frame size and design: larger for small machines, smaller for large ones) and approaches zero at no load.
#### Slip power: slip is not just "a bit slower"
Slip has an energy price: the part of the rotor-loop power that does not become mechanical output appears as rotor copper loss, approximately P_Cu2 ≈ s·P_em (P_em is the electromagnetic power crossing the air gap). At s = 3%, about 3% of the electromagnetic power becomes heat in the bars and end rings — one of the main reasons a cage machine has an efficiency ceiling, and why high-efficiency designs push slip and rotor resistance down (copper bars, larger bar section). Large slip is not all bad: at start the rotor resistance dominates the reactance and the power factor is high, giving more starting torque — double-cage and deep-bar rotors exploit skin effect to crowd the start current near the slot mouth, raising effective resistance during start and returning to low resistance once running.
#### Starting: the price of direct-on-line
The usual way to start a cage machine is direct-on-line (DOL): the simplest structure with adequate torque, at the cost of a large starting current — typically 5–7 times rated current (typical values, varying with design and rating), which can sag the busbar voltage and disturb other equipment on a weak supply; starting torque is typically 1.8–2.5 times rated (typical values). To limit current there are three routes: star-delta starting, switching the winding from star to delta, cuts both line current and starting torque to one third and suits only light starting duty; a soft starter uses thyristor phase control to hold current at 2–3 times rated; a variable-frequency drive can limit current and control speed at once, at the price of drive cost plus harmonics, shaft currents and higher insulation stress. Choose by how much inrush the supply allows and how much starting torque the load needs.
#### Where it is used
Pumps, fans, compressors, conveyors, general machine tools — nearly every continuous load that tolerates speed sagging slightly with load; it starts straight from the grid and is the default factory power source.
#### How it differs from a PMSM
No magnets on the rotor: cheap, heat- and dirt-tolerant; but it must run with slip, speed sags under load, and its power factor and efficiency fall below a PMSM while drawing reactive power from the grid — full-load power factor is typically 0.8–0.9 (typical values, lower for small machines) and lower still at light load, so plants compensate reactive power locally or centrally. A PMSM locks to synchronous speed and runs more efficiently, at the cost of magnets and position control. The principle behind it lives in [[rotating-magnetic-field|Rotating Magnetic Field]].
#### Design trade-offs: four either-ors
Aluminum cage or copper cage: aluminum die-casting is a one-shot, cheap process and dominates small and medium machines; copper conducts better, giving less slip and higher efficiency, but brazing or copper casting is expensive, so high-efficiency designs (IE4 and above) mostly use copper. You trade price for efficiency class.
Single cage or double cage / deep bar: a single cage is simple with good full-load efficiency and power factor but low starting torque and high starting current; double cages and deep bars raise starting torque via skin effect at the cost of higher rotor leakage reactance and slightly lower full-load power factor and efficiency. Only heavy starting duty justifies that price.
DOL or drive: DOL is cheap and robust but hits the supply with 5–7 times rated current; a drive gives soft start, speed control and energy savings, at the cost of the drive itself, harmonics, shaft currents (large machines need insulated bearings) and poor self-ventilation at low speed (an independent fan is needed).
How many poles: more poles mean lower speed, higher torque at the same power, larger size and cost, and generally slightly lower efficiency and power factor; for pumps and fans, picking the pole count for the required speed is cheaper than adding a gearbox.
#### The dimensional chain: air gap, skew and bars
The air gap is the shared boundary of electromagnetic and mechanical design: a larger gap means more magnetizing current and a worse power factor; a smaller gap demands better stator-rotor concentricity and raises the risk of rubbing. Small and medium machines run air gaps of typically 0.3–1 mm (typical values, growing with frame size; 0.25–0.5 mm at the small end, up to 1–2 mm at several hundred kW). Assembly must control air-gap eccentricity; a common field check is to keep gap deviation within 10%, since an uneven gap produces unbalanced magnetic pull and excites vibration at twice the supply frequency.
The other end of the chain is bars and end rings: end-ring section must be sized for the bar current, and porosity or shrinkage in cast aluminum is the root of broken bars and cracked end rings; how bars are held in their slots and the slot-mouth shape affect leakage reactance and starting performance. Frame size and mounting dimensions follow GB/T 4772.1-2025 (frame size = shaft centre height, 56–400 mm), the mounting arrangement the IM code of GB/T 997-2022, ingress protection the IP code of GB/T 4942-2021 and cooling the IC code of GB/T 1993-1993 — a selection must quote all four codes, because power alone does not identify an interchangeable machine.
#### Failure modes and field criteria
Broken bars and cracked end rings: output falls, speed becomes unsteady, the ammeter needle swings periodically (beat frequency about 2sf), and starting becomes difficult in bad cases; the criterion is stator-current spectrum analysis showing rising sidebands near (1±2s)f (a typical criterion), and a cracked end ring is visible after shutdown. In cast rotors with heavy porosity, breaks often start at the end-ring root.
Rubbing (stator-rotor contact): vibration and noise jump, frame temperature rises, a burnt smell appears; the criterion is visual scoring on the stator and rotor surfaces after teardown, air-gap deviation above 10% measured with feeler gauges, and a prominent component at twice the supply frequency in the vibration spectrum.
Single-phasing: with one supply phase missing or one winding phase open, the machine hums, speed drops and the two live phases draw much more current; the field criterion is to trip as soon as three-phase current unbalance exceeds 10% (a field rule of thumb), otherwise the winding burns within minutes.
Winding overheating and turn-to-turn shorts: local hot spots, falling insulation resistance, smoke; the criterion is unbalanced three-phase DC resistance plus temperature-rise and insulation checks per the test methods of GB/T 1032-2023; the thermal class follows GB/T 11021-2014 (e.g. class F, 155 °C) and temperature-rise limits come from GB/T 755-2025.
Bearings and vibration: vibration is measured and limited per GB/T 10068-2020 (shaft centre height 56 mm and above), with the exact limit grades in the standard text; if vibration rises with speed, or a twice-supply-frequency component appears, separate air-gap eccentricity from bearing wear first.
#### Common variants (typology)
By cage type: the single cage is the standard; the double cage (common in older J02 series) has an outer starting cage and an inner running cage, giving high starting torque; the deep-bar cage squeezes the starting current toward the slot mouth, trading skin effect for starting torque. Full-load performance falls and starting performance rises along that list.
By material: die-cast aluminum (mainstream for small and medium machines, one-shot and cheap) and copper cage (large and high-efficiency machines, higher efficiency and less slip).
By pole count: 2 poles (about 3000 r/min, high-speed fans and pumps), 4 poles (1500, the most common), 6 poles (1000), 8 poles (750, low-speed direct drive); more poles mean a larger frame.
By derivative: pole-changing two-speed machines (YD series, changing the winding connection to change the pole count, for two-speed fans and pumps); inverter-duty machines (independent fan, reinforced turn insulation, insulated bearings, for drive operation); explosion-protected types (flameproof or increased-safety enclosures for hazardous areas); electromagnetic-braked types (with a brake, for cranes and machine tools). The wound rotor is the other route in the induction family and belongs to [[wound-rotor-induction-motor]], not to this card.
#### How to use the clauses
GB/T 755-2025 "Rotating electrical machines — Rating and performance" governs ratings, temperature rise and performance guarantees (including tolerances): use it to judge whether a machine can run continuously on its nameplate. GB/T 1032-2023 "Test methods for three-phase asynchronous motors" governs how to measure — efficiency, power factor, slip, temperature rise and starting performance are all measured per that test method, and a test report cites it rather than 755. Efficiency is graded by GB/T 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": three grades mapping to IE5, IE4 and IE3 respectively (check the exact mapping in the standard text), grade 3 being the minimum allowable value, and since 2021-06-01 three-phase asynchronous motors below grade 3 may not be produced or sold; the grading is aligned with IEC 60034-30-1:2014 (IE1–IE4 for 0.12–1000 kW). Frame interchangeability follows GB/T 4772.1-2025 and vibration GB/T 10068-2020. One common mistake: treating the energy-efficiency grade as the actual running efficiency — IE3 is a grade at the rated point, and at 50% load both efficiency and power factor drop noticeably, so selection must be checked at the actual load factor.
#### Boundary
This card covers only the cage-rotor structure, induction force and slip: family placement belongs to 100; the wound rotor, slip rings and external resistance to [[wound-rotor-induction-motor]] (106); how the rotating field is built to [[rotating-magnetic-field]]; PMSM principle to [[permanent-magnet-synchronous-motor]] (108); mechanical details such as air gap, end shields and bearings to the 6xx series; exploded views and assembly order to 124; reading nameplate ratings and duty to 136; starters, drives and speed-control selection to the later selection topic (800); heating, broken-bar and rubbing maintenance and failure analysis to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section of a squirrel-cage induction motor, cut perpendicular to the shaft: stator core and three-phase winding outside, air gap, rotor core with a ring of cage bars, shaft at the centre; curved arrows mark field speed n₁ and rotor speed n, with n₁ slightly higher than n, which is the slip. Schematic, not to scale.">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <path d="M87.4 138.3 L95.9 146.8 L104.4 155.3 L112.9 163.8 L115.7 166.6M82.5 126.3 L91 134.8 L99.4 143.2 L107.9 151.7 L116.4 160.2 L124.9 168.7 L127.7 171.5M80.3 117.1 L88.8 125.6 L97.3 134.1 L105.8 142.5 L114.3 151 L122.8 159.5 L131.3 168 L136.9 173.7M79.6 109.3 L88.1 117.8 L96.6 126.3 L105.1 134.8 L113.6 143.2 L122.1 151.7 L130.6 160.2 L139 168.7 L144.7 174.4M78.9 101.5 L87.4 110 L95.9 118.5 L104.4 127M127 149.6 L135.5 158.1 L144 166.6 L152.5 175.1M79.6 95.2 L88.1 103.6 L96.6 112.1 L99.4 115M139 154.6 L147.5 163 L156 171.5 L158.8 174.4M80.3 88.8 L88.8 97.3 L97.3 105.8 L98.7 107.2M146.8 155.3 L155.3 163.8 L163.8 172.2 L165.2 173.7M82.5 83.8 L91 92.3 L98 99.4M154.6 156 L163.1 164.5 L170.2 171.5M84.6 78.9 L93.1 87.4 L98.7 93M161 155.3 L169.4 163.8 L175.1 169.4M86.7 73.9 L95.2 82.4 L100.9 88.1M165.9 153.1 L174.4 161.6 L180.1 167.3M88.8 69 L97.3 77.5 L103 83.1M170.9 151 L179.3 159.5 L185 165.2M91 64 L99.4 72.5 L105.1 78.2M175.8 148.9 L184.3 157.4 L190 163M94.5 60.5 L103 69 L107.2 73.2M180.8 146.8 L189.2 155.3 L193.5 159.5M98 57 L106.5 65.5 L110.8 69.7M184.3 143.2 L192.8 151.7 L197 156M101.6 53.4 L110 61.9 L114.3 66.2M187.8 139.7 L196.3 148.2 L200.6 152.4M105.1 49.9 L113.6 58.4 L117.8 62.6M191.4 136.2 L199.9 144.7 L204.1 148.9M108.6 46.4 L117.1 54.9 L122.8 60.5M193.5 131.2 L202 139.7 L207.6 145.4M113.6 44.2 L122.1 52.7 L126.3 57M197 127.7 L205.5 136.2 L209.8 140.4M117.1 40.7 L125.6 49.2 L131.3 54.9M199.1 122.7 L207.6 131.2 L213.3 136.9M122.1 38.6 L130.6 47.1 L137.6 54.1M199.9 116.4 L208.3 124.9 L215.4 131.9M127 36.5 L135.5 45 L142.6 52M202 111.4 L210.5 119.9 L217.5 127M133.4 35.8 L141.9 44.2 L150.4 52.7M201.3 103.6 L209.8 112.1 L218.2 120.6M138.3 33.6 L146.8 42.1 L155.3 50.6 L158.1 53.4M200.6 95.9 L209 104.4 L217.5 112.8 L220.4 115.7M144.7 32.9 L153.2 41.4 L161.7 49.9 L167.3 55.6M198.4 86.7 L206.9 95.2 L215.4 103.6 L221.1 109.3M152.5 33.6 L161 42.1 L169.4 50.6 L177.9 59.1 L186.4 67.6 L194.9 76.1 L203.4 84.6 L211.9 93 L220.4 101.5M160.3 34.3 L168.7 42.8 L177.2 51.3 L185.7 59.8 L194.2 68.3 L202.7 76.8 L211.2 85.3 L219.7 93.7M168 35.1 L176.5 43.5 L185 52 L193.5 60.5 L202 69 L210.5 77.5 L218.9 86M178.6 38.6 L187.1 47.1 L195.6 55.6 L204.1 64 L212.6 72.5 L215.4 75.4" fill="none" stroke="var(--gray-4)" stroke-width="0.7"/>
    <path d="M168.7 142.5 L177.2 134.1 L185.7 125.6 L188.5 122.7M158.1 146.1 L166.6 137.6 L175.1 129.1 L183.6 120.6 L192.1 112.1M150.4 146.8 L158.8 138.3 L167.3 129.8 L175.8 121.3 L184.3 112.8 L192.8 104.4M144 146.1 L152.5 137.6 L161 129.1 L169.4 120.6 L177.9 112.1 L186.4 103.6 L192.1 98M137.6 145.4 L146.1 136.9 L154.6 128.4 L163.1 119.9 L171.6 111.4 L180.1 102.9 L188.5 94.5 L191.4 91.6M132.7 143.2 L141.2 134.8 L149.6 126.3 L158.1 117.8 L166.6 109.3 L175.1 100.8 L183.6 92.3 L189.2 86.7M127.7 141.1 L136.2 132.6 L144.7 124.2 L153.2 115.7 L161.7 107.2 L170.2 98.7 L178.6 90.2 L187.1 81.7M124.2 137.6 L132.7 129.1 L141.2 120.6 L146.8 115M161 100.8 L169.4 92.3 L177.9 83.8 L183.6 78.2M120.7 134.1 L129.1 125.6 L137.6 117.1 L141.9 112.8M158.8 95.9 L167.3 87.4 L175.8 78.9 L180.1 74.7M117.1 130.5 L125.6 122 L134.1 113.5 L139.7 107.9M153.9 93.7 L162.4 85.3 L170.9 76.8 L176.5 71.1M113.6 127 L122.1 118.5 L130.6 110 L139 101.5M147.5 93 L156 84.6 L164.5 76.1 L173 67.6M111.5 122 L119.9 113.5 L128.4 105.1 L136.9 96.6 L145.4 88.1 L153.9 79.6 L162.4 71.1 L168 65.5M109.3 117.1 L117.8 108.6 L126.3 100.1 L134.8 91.6 L143.3 83.1 L151.8 74.7 L160.3 66.2 L163.1 63.3M108.6 110.7 L117.1 102.2 L125.6 93.7 L134.1 85.3 L142.6 76.8 L151.1 68.3 L156.7 62.6M107.9 104.4 L116.4 95.9 L124.9 87.4 L133.4 78.9 L141.9 70.4 L150.4 61.9M107.2 98 L115.7 89.5 L124.2 81 L132.7 72.5 L141.2 64 L144 61.2M109.3 88.8 L117.8 80.3 L126.3 71.8 L134.8 63.3" fill="none" stroke="var(--gray-4)" stroke-width="0.7"/>
    <circle cx="150" cy="104" r="72" fill="none" stroke="var(--text-2)" stroke-width="1.6"/>
    <circle cx="150" cy="104" r="50" fill="none" stroke="var(--text-2)" stroke-width="1.6"/>
    <circle cx="150" cy="104" r="44" fill="none" stroke="var(--text-2)" stroke-width="1.6"/>
    <circle cx="150" cy="104" r="10" fill="none" stroke="var(--text-2)" stroke-width="1.6"/>
    <circle cx="150" cy="104" r="9" fill="var(--gray-5)"/>
    <circle cx="188" cy="104" r="3.2" fill="var(--gray-6)"/>
    <circle cx="184.2" cy="87.5" r="3.2" fill="var(--gray-6)"/>
    <circle cx="173.7" cy="74.3" r="3.2" fill="var(--gray-6)"/>
    <circle cx="158.5" cy="67" r="3.2" fill="var(--gray-6)"/>
    <circle cx="141.5" cy="67" r="3.2" fill="var(--gray-6)"/>
    <circle cx="126.3" cy="74.3" r="3.2" fill="var(--gray-6)"/>
    <circle cx="115.8" cy="87.5" r="3.2" fill="var(--gray-6)"/>
    <circle cx="112" cy="104" r="3.2" fill="var(--gray-6)"/>
    <circle cx="115.8" cy="120.5" r="3.2" fill="var(--gray-6)"/>
    <circle cx="126.3" cy="133.7" r="3.2" fill="var(--gray-6)"/>
    <circle cx="141.5" cy="141" r="3.2" fill="var(--gray-6)"/>
    <circle cx="158.5" cy="141" r="3.2" fill="var(--gray-6)"/>
    <circle cx="173.7" cy="133.7" r="3.2" fill="var(--gray-6)"/>
    <circle cx="184.2" cy="120.5" r="3.2" fill="var(--gray-6)"/>
    <circle cx="211" cy="104" r="4.5" fill="var(--brand)"/>
    <circle cx="202.8" cy="73.5" r="4.5" fill="var(--orange)"/>
    <circle cx="180.5" cy="51.2" r="4.5" fill="var(--green)"/>
    <circle cx="150" cy="43" r="4.5" fill="var(--brand)"/>
    <circle cx="119.5" cy="51.2" r="4.5" fill="var(--orange)"/>
    <circle cx="97.2" cy="73.5" r="4.5" fill="var(--green)"/>
    <circle cx="89" cy="104" r="4.5" fill="var(--brand)"/>
    <circle cx="97.2" cy="134.5" r="4.5" fill="var(--orange)"/>
    <circle cx="119.5" cy="156.8" r="4.5" fill="var(--green)"/>
    <circle cx="150" cy="165" r="4.5" fill="var(--brand)"/>
    <circle cx="180.5" cy="156.8" r="4.5" fill="var(--orange)"/>
    <circle cx="202.8" cy="134.5" r="4.5" fill="var(--green)"/>
    <path d="M137.8 58.6 A47 47 0 0 0 104.6 91.8" fill="none" stroke="var(--brand)" stroke-width="2"/><path d="M104.6 91.8 L103.4 84.3 L109.5 85.9 Z" fill="var(--brand)"/>
    <path d="M121 111.8 A30 30 0 0 0 142.2 133" fill="none" stroke="var(--purple)" stroke-width="2"/><path d="M142.2 133 L134.7 134.2 L136.3 128.1 Z" fill="var(--purple)"/>
    <line x1="56" y1="26" x2="97.9" y2="60.3" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="26" font-size="13" fill="var(--text-2)">Stator core</text>
    <line x1="52" y1="86" x2="109.3" y2="80.5" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="86" font-size="13" fill="var(--text-2)">n₁ field</text>
    <line x1="52" y1="150" x2="121" y2="111.8" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="150" font-size="13" fill="var(--text-2)">n rotor</text>
    <line x1="108" y1="186" x2="119.5" y2="156.8" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="4" y="196" font-size="13" fill="var(--text-2)">Stator winding (3-phase)</text>
    <line x1="250" y1="50" x2="166" y2="78.6" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="250" y="42" font-size="13" fill="var(--text-2)">Rotor core</text>
    <line x1="248" y1="80" x2="188" y2="104" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="250" y="72" font-size="13" fill="var(--text-2)">Bars</text>
    <line x1="248" y1="108" x2="157.8" y2="108.5" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="250" y="102" font-size="13" fill="var(--text-2)">Shaft</text>
    <line x1="248" y1="130" x2="187" y2="134" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="250" y="132" font-size="13" fill="var(--text-2)">Air gap</text>
    <text x="200" y="214" font-size="12" fill="var(--text-3)" text-anchor="middle">Field first, then induced current, then rotor (schematic)</text>
  </g>
</svg>
```

### 一句话
The rotor always trails the field; that speed gap is the slip.

### 使用场景
**什么时候用**
- Pumps, fans, compressors and other bulk loads that tolerate a small speed drop
- Industrial sites wanting a robust, maintenance-free motor started straight from the grid
- Cost-sensitive, very high-volume general power needs

**什么时候不用**
- Speed must lock exactly and every percent of efficiency counts — move to a [[permanent-magnet-synchronous-motor|Permanent Magnet Synchronous Motor]]
- Heavy-start duty needs external rotor resistance — see the [[wound-rotor-induction-motor|Wound-Rotor Induction Motor]]
- Precise positioning or servo tracking — an open-loop induction machine cannot do it

### 主线位置
当前: 1
标题: Know the machine
说明: Third type card: the workhorse of industry, establishing the key ideas of induction force and slip

1. Look at the rotor —— one-piece cage, no brushes, no magnets
2. Follow the energy —— the stator field induces bar currents before any force appears
3. Work out the slip —— synchronous speed minus measured speed
4. Compare with PMSM —— magnets or no magnets, slip or no slip: the watershed

### 容易混淆
- vs **Wound-rotor induction motor**：both asynchronous with the same principle; only the rotor connection differs — a one-piece cast cage versus windings brought out through slip rings for external resistance.
- vs **Synchronous machines**：a cage rotor must run slower than the field (slip), a synchronous rotor exactly with it; slip nearly vanishes at no load and grows as load rises.
- vs **Induction voltage regulators**：the shared word "induction" hides a voltage-regulating appliance, not a working motor; this card is about motors that make force.

### 选择题
A 4-pole squirrel-cage motor on a 50 Hz grid measures 1455 r/min at full load. What is its slip roughly?
- A. Zero (perfectly synchronous)
- B. About 3 percent
- C. About 30 percent
- D. About 50 percent
答案: B
解析: Synchronous speed n = 60f/p = 1500 r/min; slip = (1500 − 1455)/1500 ≈ 3 percent — a few percent is typical for a cage motor at full load.

### 接下来学什么
- [[wound-rotor-induction-motor]] —— the other rotor concept in the induction family
- [[permanent-magnet-synchronous-motor]] —— the main-line type, the no-slip route
- [[rotating-magnetic-field]] —— the root of "induction": how a rotating field is built

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines", 5.1 Structure and Operating States of Three-Phase Induction Machines and 5.2 Magnetomotive Force and Magnetic Field: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-1:2017《旋转电机 第1部分：定额和性能》Rotating Electrical Machines - Part 1: Rating and Performance: International Electrotechnical Commission, 2017
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance：国家市场监督管理总局、国家标准化管理委员会，2025
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Asynchronous Motors：国家市场监督管理总局、国家标准化管理委员会，2023
- GB/T 18613-2020《电动机能效限定值及能效等级》Minimum Allowable Values of Energy Efficiency and Energy Efficiency Grades for Motors：国家市场监督管理总局、国家标准化管理委员会，2020（2021-06-01 实施）
- GB/T 4772.1-2025《旋转电机 尺寸和输出功率等级 第1部分：机座号和凸缘号》Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers and Flange Numbers：国家市场监督管理总局、国家标准化管理委员会，2025
- GB/T 10068-2020《轴中心高为56mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration：国家市场监督管理总局、国家标准化管理委员会，2020
- IEC 60034-30-1:2014《Efficiency classes of line operated AC motors》Rotating Electrical Machines — Part 30-1: Efficiency Classes of Line Operated AC Motors (IE Code)：International Electrotechnical Commission，2014
