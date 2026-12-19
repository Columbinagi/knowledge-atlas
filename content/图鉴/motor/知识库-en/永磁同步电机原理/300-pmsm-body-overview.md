## 300. PMSM Body Overview

- id: `pmsm-body-overview`
- 主题: `t3`

### 你可能会说

> I opened a permanent-magnet synchronous motor: a ring of shiny magnets on the rotor, a ring of slots packed with copper on the stator, and a gap you could slide a sheet of paper through. With just these parts, why does it turn once current flows?

### 是什么
All the work of a permanent-magnet synchronous motor (PMSM) happens on one annular magnetic circuit: magnets on the rotor build a field, flux crosses the air gap into a stator tooth, runs along the stator yoke to an adjacent tooth, crosses the gap again and returns to the magnet's other pole. When the stator winding carries current, it meets the field on this route and produces torque. This card is the machine's overall map; each later card zooms into one segment.

### 别名
PMSM panorama、Magnetic-circuit overview、Body map、Machine overview

### 正文分点

#### One trip around the flux path
Flux Φ is the total number of field lines through a surface, in webers (Wb); the definition is in [[magnetic-field-basics]].

Start at an N-pole magnet: flux leaves the magnet, crosses the air gap and enters the stator tooth facing it. At the tooth root it joins the stator yoke and splits left and right; then it comes down through the neighbouring teeth, crosses the gap again and enters the adjacent S-pole magnet, closing through the rotor core.

Notice two things. The teeth are the "entrances": flux goes in and out here. The yoke is the "cross passage": it carries flux from the N-pole side to the S-pole side. The flux of one N pole splits into two halves in the yoke, so the yoke actually carries half a pole's flux — its thickness is sized for that number, not for the full magnet flux.

#### How many pole pairs: p
The drawing has four magnets, N, S, N, S alternating — two N poles and two S poles, so two pole pairs, written p = 2. In plain words, p is "how many N poles there are": count them, no calculation needed. The stator has 12 teeth and the rotor 4 magnets, three slots per pole on average; slot-pole design trade-offs are outside this card.

p sets two things: at the same speed the electrical frequency is p times higher (conversion in [[speed-frequency-pole-pairs|Speed, Frequency and Pole Pairs]]), and at the same output each pole pair shares the torque (see [[torque-equation-psi-f-times-iq|Torque Equation]]). This card only asks you to count.

#### Two things on the stator: teeth and winding
Teeth are iron: they catch flux and guide it into the yoke. The winding is copper, placed in the slots between teeth. When the winding carries three-phase sinusoidal currents it builds a rotating field (the principle belongs to [[rotating-magnetic-field|Rotating Magnetic Field]]); this rotating field and the magnet field push against each other in the air gap, and that is where torque comes from. Stator details — slot shape, insulation, winding arrangement — belong to t4 Stator and Winding; this card cares only about "what happens after the current goes in".

#### The rotor has only two postures; this card just marks the fork
Magnets glued to the rotor's outer surface are called surface-mounted: the gap field is clean, the d- and q-axis inductances are nearly equal (defined in [[dq-axes-concept|d-Axis and q-Axis]]), and control intuition is easy; the price is that the magnets rely on adhesive and a retaining sleeve. Magnets buried inside the rotor core are called interior: the d and q directions have different reluctance, adding a reluctance-torque term, and the structure is strong; the price is leakage and more complex manufacturing. This is the fork between this topic and rotor structure (t5); each road has its own cards, and this card only marks the junction.

#### Three parts, three flux-path segments, three sets of dimensions
Stator, rotor and air gap each own one segment, and every cross-section is derived backwards from "how much flux must pass here". A small PM servo machine commonly runs a single-sided air gap of 0.3–0.6 mm; an automotive traction motor 0.6–1.0 mm (typical values, varying with manufacturer and frame size); the gap flux density is commonly designed at 0.6–0.9 T. A stator tooth is sized for the flux under one pole pitch, and tooth flux density is usually held below 1.5–1.7 T (common engineering practice; the electrical steel grade follows GB/T 2521.1-2016 Fully Processed Cold-Rolled Electrical Steel Strip (Sheet) — Part 1: Grain Non-Oriented Steel Strip (Sheet)). The yoke carries only half a pole's flux, so its thickness is calculated for that half pole alone, with no fixed ratio to the tooth width. On the rotor side the magnet thickness is commonly 2–5 mm (typical value), and the grade follows GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets.

Why this account matters: thicker magnets and a smaller gap both raise the gap flux density, at the price of magnet cost and mechanical risk respectively; a wider tooth lowers tooth flux density but shrinks the slot area and raises copper loss at the same current. Which segment gives way is the origin of every later design trade-off.

#### A worked example: from pole pairs to shaft torque
Take an 8-pole (p = 4), 3000 r/min PMSM. Four numbers connect the electrical side to the mechanical side:

- Electrical frequency f = p·n/60 = 4×3000/60 = 200 Hz, so electrical angular speed ωe = 2πf ≈ 1257 rad/s;
- With ψf = 0.08 Wb (typical 0.05–0.15 Wb) and iq = 200 A, torque T = 1.5·p·ψf·iq = 1.5×4×0.08×200 = 96 N·m;
- At the same ψf and 3000 r/min the back-EMF (phase voltage, rms) is E = ωe·ψf/√2 ≈ 1257×0.08/1.414 ≈ 71 V, i.e. Ke ≈ 24 V/krpm (typical 10–30 V/krpm);
- Shaft mechanical power P = T·ωm = 96×(2π×3000/60) ≈ 30 kW.

The example exposes ψf's two faces: for the same 96 N·m, raising ψf to 0.12 Wb drops the current to about 133 A and cuts copper loss, but at 3000 r/min the back-EMF rises to about 107 V and the voltage headroom left to the controller shrinks (voltage ceiling in [[voltage-equation-and-emf-limit]]). Choosing magnet thickness is essentially moving between "less current" and "more voltage headroom".

#### Three design trade-offs
- Small gap vs large gap: a small gap turns the same magnets into a higher gap flux density and higher torque density; the price is tighter assembly tolerances, bearing play and the risk of rotor-stator rubbing, and cogging torque and noise become harder to suppress. A large gap is mechanically forgiving and easy to field-weaken, but the same torque needs more magnet or more ampere-turns.
- Thick magnet vs thin magnet: a thick magnet resists demagnetisation and gives a high gap flux density; the price is NdFeB material and leakage. A thin magnet saves material but narrows the demagnetisation margin and is riskier under short-circuit demagnetisation ([[short-circuit-demag-protection]]).
- More pole pairs vs fewer: at the same speed, more pole pairs mean a higher electrical frequency (f = p·n/60), higher iron loss and more switching-frequency pressure; what you get is higher torque density and shorter end windings. Fewer pole pairs mean lower electrical frequency and lower iron loss, but a bulkier machine ([[pole-pairs-in-pmsm]]).

#### Standards and test basis
It is worth separating which quantities on this map have a standard behind them and which rely on the design file alone:

- Terminology: GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines fixes terms such as "synchronous speed" and "pole pitch"; align wording with it in design documents.
- Tests: Chapter 6 (no-load test) of GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors includes the no-load back-EMF measurement, the acceptance basis for "is the back-EMF right"; GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines covers general synchronous-machine tests; losses and efficiency under converter supply follow GB/T 32877-2022 Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors.
- Rating and performance: GB/T 755-2025 Rotating Electrical Machines — Rating and Performance governs ratings, temperature rise and guaranteed performance; drive motor systems for vehicles are additionally covered by GB/T 18488-2024 Drive Motor System for Electric Vehicles.
- Materials: magnet grades per GB/T 13560-2017, electrical steel per GB/T 2521.1-2016.

The actual limits are in the body of each standard and are not copied here; mapping "which segment is governed by which standard" is worth more than memorising numbers.

#### Common variants (typology)
The body has only one magnetic circuit, but three places — where the magnets sit, what the back-EMF looks like, how the winding is arranged — each have mainstream routes:

| Variant | What you get | What you pay | Details |
|---|---|---|---|
| Surface-mounted (SPM) | Clean gap field, Ld≈Lq, simple control | Magnets held by adhesive and a retaining sleeve; weak field-weakening capability | [[surface-mounted-pm-rotor]] |
| Interior (IPM) | An extra reluctance-torque term; strong at high speed | Leakage and complex lamination tooling | [[interior-pm-rotor-salience]] |
| Sinusoidal back-EMF | Sinusoidal currents, smooth torque | Continuous position feedback and vector control | [[back-emf-waveform-sine-vs-trapezoid]] |
| Trapezoidal back-EMF (BLDC) | Square-wave currents, 60° commutation, simple control | Large commutation torque ripple | [[pmsm-vs-bldc-boundary]] |
| Distributed winding | Near-sinusoidal back-EMF, low harmonics | Long end windings, higher copper loss | Stator details belong to t4 |
| Concentrated winding | Short ends, less copper | Strong MMF harmonics; cogging and ripple more visible | Stator details belong to t4 |

#### Failure is not one thing: four entry points
Failures at body level almost always leave traces in four measurable quantities: back-EMF, current, temperature and vibration/noise. On site, match the symptom to one of these four:

- Demagnetisation: at the same speed and temperature the no-load back-EMF falls more than 5% below its initial value, and the current needed for the same torque rises. Measurement follows the no-load test in Chapter 6 of GB/T 22669-2008. Action: check the magnet temperature record and any short-circuit or overcurrent history ([[magnet-temperature-risk]]).
- Loss of synchronism: position feedback and back-EMF phase disagree, showing up as a stalled start, an overcurrent trip, or a sudden torque collapse; the criterion is a position error that keeps growing at a commanded speed while the current loop saturates ([[position-sensing-and-synchronism]]).
- Inter-turn short circuit: unbalanced three-phase currents, abnormal local temperature rise, asymmetric no-load back-EMF in the three phases. Confirm after shutdown with a surge test or three-phase resistance comparison; test methods belong to t9.
- Rubbing and bearing failure: uneven gap lets rotor and stator touch — metallic scraping noise, rising vibration, iron powder in the gap; on teardown measure the single-sided gap and the bearing play.

One more phenomenon is not a "failure" at all: low-speed crawling and positioning error caused by cogging torque belong to [[cogging-torque]] and should not be mixed with the four above.

#### How to use this map
Every later card is one link on this map: how gap flux becomes flux linkage ([[air-gap-flux-and-psi-f]]), how the winding induces back-EMF (308–310), how torque is calculated (312), why voltage sets a speed ceiling (322). Before reading a card, come back to this picture and ask: "which segment is it talking about?"

The map analogy fails in one place: a map is static, but when the motor turns, the flux path turns with the rotor and the stator teeth are swept one after another; the drawing shows one instant.

Boundary: this card gives only the map and the direction of travel; quantities and algorithms for each segment belong to their own cards, and structure, process and fits belong to t4 and t5.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PMSM cross-section, cut perpendicular to the shaft axis: stator yoke and twelve teeth with slot windings outside, a rotor carrying four alternating N/S magnets inside; yoke and teeth are solid and share one hatch direction, the rotor core uses the other, and the air gap is left blank; flux leaves N, crosses the gap into a tooth, splits along the yoke and returns through the gap to the adjacent S pole">
    <defs>
    <pattern id="hatch-300-s" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-300-r" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <circle cx="138" cy="104" r="80" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="138" cy="104" r="66" fill="var(--bg)"/>
  <path d="M189.49 111.24 L203.36 113.19 L203.36 94.81 L189.49 96.76 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M186.21 84.52 L199.19 79.28 L190.01 63.37 L178.98 71.99 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M170.01 63.02 L178.63 51.99 L162.72 42.81 L157.48 55.79 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M145.24 52.51 L147.19 38.64 L128.81 38.64 L130.76 52.51 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M118.52 55.79 L113.28 42.81 L97.37 51.99 L105.99 63.02 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M97.02 71.99 L85.99 63.37 L76.81 79.28 L89.79 84.52 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M86.51 96.76 L72.64 94.81 L72.64 113.19 L86.51 111.24 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M89.79 123.48 L76.81 128.72 L85.99 144.63 L97.02 136.01 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M105.99 144.98 L97.37 156.01 L113.28 165.19 L118.52 152.21 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M130.76 155.49 L128.81 169.36 L147.19 169.36 L145.24 155.49 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M157.48 152.21 L162.72 165.19 L178.63 156.01 L170.01 144.98 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M178.98 136.01 L190.01 144.63 L199.19 128.72 L186.21 123.48 Z" fill="url(#hatch-300-s)" stroke="var(--gray-4)" stroke-width="1.1"/>
  <path d="M191.24 94.99 L201.1 93.33 L197.99 81.69 L188.61 85.18 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M179.61 69.58 L187.31 63.2 L178.8 54.69 L172.42 62.39 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M156.82 53.39 L160.31 44.01 L148.67 40.9 L147.01 50.76 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M128.99 50.76 L127.33 40.9 L115.69 44.01 L119.18 53.39 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M103.58 62.39 L97.2 54.69 L88.69 63.2 L96.39 69.58 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M87.39 85.18 L78.01 81.69 L74.9 93.33 L84.76 94.99 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M84.76 113.01 L74.9 114.67 L78.01 126.31 L87.39 122.82 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M96.39 138.42 L88.69 144.8 L97.2 153.31 L103.58 145.61 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M119.18 154.61 L115.69 163.99 L127.33 167.1 L128.99 157.24 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M147.01 157.24 L148.67 167.1 L160.31 163.99 L156.82 154.61 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M172.42 145.61 L178.8 153.31 L187.31 144.8 L179.61 138.42 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <path d="M188.61 122.82 L197.99 126.31 L201.1 114.67 L191.24 113.01 Z" fill="var(--green)" fill-opacity=".3" stroke="var(--green)" stroke-width="1"/>
  <circle cx="138" cy="104" r="50" fill="var(--bg)"/>
  <circle cx="138" cy="104" r="50" fill="none" stroke="var(--red)" stroke-width="4" stroke-opacity=".25"/>
  <circle cx="138" cy="104" r="40" fill="url(#hatch-300-r)" stroke="var(--gray-4)" stroke-width="1"/>
  <circle cx="138" cy="104" r="15" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M159.79 70.45 A 40 40 0 0 0 116.21 70.45 L111.86 63.74 A 48 48 0 0 1 164.14 63.74 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.2"/>
  <path d="M116.21 137.55 A 40 40 0 0 0 159.79 137.55 L164.14 144.26 A 48 48 0 0 1 111.86 144.26 Z" fill="var(--orange)" fill-opacity=".55" stroke="var(--orange)" stroke-width="1.2"/>
  <path d="M171.55 125.79 A 40 40 0 0 0 171.55 82.21 L178.26 77.86 A 48 48 0 0 1 178.26 130.14 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.2"/>
  <path d="M104.45 82.21 A 40 40 0 0 0 104.45 125.79 L97.74 130.14 A 48 48 0 0 1 97.74 77.86 Z" fill="var(--purple)" fill-opacity=".55" stroke="var(--purple)" stroke-width="1.2"/>
  <line x1="138.0" y1="58.0" x2="138.0" y2="47.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(138.0 47.0) rotate(-90.0)"/>
  <line x1="138.0" y1="150.0" x2="138.0" y2="161.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(138.0 161.0) rotate(90.0)"/>
  <line x1="189.5" y1="104.0" x2="182.0" y2="104.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(182.0 104.0) rotate(180.0)"/>
  <line x1="86.5" y1="104.0" x2="94.0" y2="104.0" stroke="var(--brand)" stroke-width="2.4" stroke-linecap="round"/><path d="M -4.6 -4.14 L 4.6 0 L -4.6 4.14" fill="none" stroke="var(--brand)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" transform="translate(94.0 104.0) rotate(0.0)"/>
  <path d="M138 31 A 73 73 0 0 1 211 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <path d="M138 31 A 73 73 0 0 0 65 104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="8 5" stroke-linecap="round"/>
  <text x="138" y="108" text-anchor="middle" fill="var(--text-3)">Shaft</text>
  <text x="138" y="136" text-anchor="middle" fill="var(--orange)">N</text>
  <text x="172" y="108" text-anchor="middle" fill="var(--purple)">S</text>
  <text x="8" y="16" fill="var(--text-2)">4 magnets = 2 pole pairs (p = 2); orange N, purple S</text>
  <text x="138" y="80" text-anchor="middle" fill="var(--orange)">N</text>
  <text x="104" y="108" text-anchor="middle" fill="var(--purple)">S</text>
  <text x="228" y="54" fill="var(--text-2)">Stator core (teeth/yoke)</text>
  <line x1="228" y1="58" x2="203" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="228" y1="58" x2="190" y2="75" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="228" y="100" fill="var(--green)">Winding</text>
  <line x1="228" y1="104" x2="196" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="228" y="146" fill="var(--red)">Air gap</text>
  <line x1="228" y1="150" x2="176" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="200" text-anchor="middle" fill="var(--text-3)">Arrows: gap flux; dashed: yoke, half per pole</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">Lower two poles are the same; omitted</text>
  </g>
</svg>
```

### 一句话
N flux crosses the gap into a tooth; dashed = yoke path to S

### 使用场景
**什么时候用**
- Entering PMSM principles after t2, needing one map to place every card
- Aligning "body-side" vocabulary in electromagnetic design reviews
- Setting coordinates before reading back-EMF and torque cards

**什么时候不用**
- Structure and process details — the rotor belongs to t5, the stator to t4
- Control algorithms and vector control — part 4
- Nameplate and selection — t1 and t8

### 主线位置
当前: 2
标题: Grasp the principles
说明: t3's opening card: the magnetic panorama laid out, then each later card zooms one segment

1. Walk the loop —— from the N pole through teeth and yoke to the S pole
2. Count pole pairs —— 4 magnets = 2 pole pairs, p = 2
3. Assign roles —— teeth catch flux, yoke carries it, winding makes torque
4. Follow the map —— zoom into each segment card by card

### 容易混淆
- vs **PMSM structure cards (t5)**：t3 covers "what happens electromagnetically", t5 "how it is built" — one machine, two views, interlinked not repeated.
- vs **PMSM and its drive**：the body stops at "what the winding port offers"; the inverter and algorithms are part 4.
- vs **Brushless DC motor (BLDC)**：same PM family, different back-EMF waveform and drive method — the boundary in [[pmsm-vs-bldc-boundary]].

### 选择题
In the stator yoke of the machine shown, the flux is about how much of "the flux per pole"?
- A. Equal to the flux per pole
- B. About half the flux per pole
- C. Zero — the yoke is only mechanical support
- D. Twice the flux per pole
答案: B
解析: See "One trip around the flux path": the flux of one N pole splits left and right in the yoke, half going to each adjacent S pole, so the yoke section is sized for half a pole's flux. C is wrong because the yoke is part of the magnetic path, not a pure structural part.

### 接下来学什么
- [[surface-mounted-pm-rotor]] —— what magnets on the surface give structurally
- [[interior-pm-rotor-salience]] —— where the salience of buried magnets comes from
- [[air-gap-flux-and-psi-f]] —— how gap flux becomes flux linkage

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure) and §6.4 (magnetic-circuit analysis): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines, Standardization Administration of China, 2008 (unified terminology for rotating machines)
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors, Standardization Administration of China, 2008 (issued 2008-12-31, effective 2009-11-01; Chapter 6 no-load test includes no-load back-EMF measurement)
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, Standardization Administration of China, 2021 (general test methods for synchronous machines)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2025 (ratings, temperature rise and guaranteed performance)
- GB/T 18488-2024 Drive Motor System for Electric Vehicles, Standardization Administration of China, 2024 (automotive drive motor systems; issued and effective 2024-05-28)
- GB/T 32877-2022 Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors, Standardization Administration of China, 2022 (loss and efficiency tests under converter supply)
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, Standardization Administration of China, 2017 (issued 2017-10-14, effective 2018-05-01)
- GB/T 2521.1-2016 Fully Processed Cold-Rolled Electrical Steel Strip (Sheet) — Part 1: Grain Non-Oriented Steel Strip (Sheet), Standardization Administration of China, 2016 (stator core material grades)
