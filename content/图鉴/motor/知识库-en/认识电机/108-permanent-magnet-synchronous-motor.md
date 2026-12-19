## 108. Permanent Magnet Synchronous Motor

- id: `permanent-magnet-synchronous-motor`
- 主题: `t1`

### 你可能会说

> PMSM keeps coming up everywhere — EV traction, servos, inverter pumps — why has it become the default answer?

### 是什么
A permanent magnet synchronous motor (PMSM, a motor with permanent magnets on its rotor that turn in step with the stator's rotating field) takes three-phase sine currents in the stator, and the rotor magnets are locked to that field at exactly the same speed — combining high efficiency, high power density and precise speed control as the main-line machine of this atlas.

### 别名
PMSM、PM synchronous machine、Permanent-magnet motor、PMAC motor

### 正文分点
#### Synchronism: n = 60f/p and the back-EMF
Three-phase sine currents in the stator synthesize a field that rotates at synchronous speed, and the rotor magnets are pulled along at exactly that speed, like a compass needle — no slip, so speed depends only on frequency and pole-pair count: n = 60f/p (r/min). A 4-pole machine (p = 2) runs at 1,500 r/min on 50 Hz and 6,000 r/min on 200 Hz: give it a frequency and you get that speed; load only changes the load angle (the angle between the stator field and the rotor field), not the speed. That rigidity is the essential difference from an induction machine: an induction rotor needs slip to induce rotor current, so load drags the speed down a little; a PMSM's rotor flux comes from the magnets themselves, so no induction is needed and the rotor stays exactly in step.
The magnets drive flux across the air gap, and as the rotor turns it induces a back-EMF in the stator winding: E₀ = 2πf·ψf (ψf is the permanent-magnet flux linkage, f the electrical frequency in Hz). Back-EMF rises linearly with speed; the speed at which it approaches the drive's maximum output voltage is the base speed, and above base speed the only way up is flux weakening — driving the d-axis current id negative to cancel part of the magnet flux. So "how fast can it go" depends not only on the magnets but on DC-bus voltage and how much flux-weakening current the drive can spare.
#### Key dimensions and numbers: air gap, magnets, cogging torque (L3)
- Air gap: 0.5–1.5 mm is common for small and medium PMSMs (typical values, varying with manufacturer and power rating). A smaller gap gives higher air-gap flux density from the same magnets and hence higher torque density, but it is far more sensitive to assembly coaxiality, bearing play and rotor deflection: a gap that varies by more than 10% around the circumference creates an unbalanced magnetic pull, showing up as low-frequency vibration and noise and adding load on the bearings.
- Magnets: sintered NdFeB dominates EV and servo machines. In the grade table of GB/T 13560-2017, an N35-class grade has a remanence Br in the 1.2 T range and a maximum energy product of about 263–287 kJ/m³ (grade data subject to the standard text). The H / SH / UH suffixes mark coercivity classes with rising temperature capability; typical maximum operating temperatures are roughly N 80 °C, H 120 °C, SH 150 °C, UH 180 °C (typical industry conventions, confirm with the supplier's data). Pick the grade for operating temperature and demagnetization risk first, then talk about energy product — chasing the highest grade only drives cost up.
- Cogging torque: the "gear-tooth" locking between stator slots and magnets, present even with no current, typically 1%–3% of rated torque (typical; good designs get below 1%). It causes low-speed crawling and vibration and is suppressed by slot/pole combinations (such as 12 slots and 10 poles), magnet skewing or segmentation, and stator skewing.
- Winding: integer-slot windings are easy to manufacture but cogging-prone; fractional-slot concentrated windings shorten the end turns, raise efficiency and cut cogging, at the price of richer harmonics and higher demands on magnet segmentation and controller bandwidth.
- Rotor balance: commonly controlled to grade G2.5 (balance quality grade, a typical requirement); asymmetric magnet assembly shows up directly as high-speed vibration.
#### Surface-mounted vs interior: one torque equation, two routes
In dq coordinates the electromagnetic torque of a PMSM is Te = (3/2)·p·[ψf·iq + (Ld − Lq)·id·iq] (p is the pole-pair count). The first term is the permanent-magnet torque from magnets interacting with stator current; the second is the reluctance torque that appears when the d- and q-axis inductances differ.
- Surface-mounted (SPM): magnets sit on the rotor surface, usually under a stainless-steel or carbon-fibre sleeve. Magnet permeability is close to that of air, so the d- and q-axis magnetic paths are symmetric, Ld ≈ Lq, and the reluctance term nearly vanishes; the structure is simple, cheap and linear in torque, but flux weakening is weak (typically only 1.2–1.5× speed extension) and sleeve eddy-current loss is significant at high speed.
- Interior (IPM): magnets are buried in the rotor lamination (bar-shaped, V-shaped, tangential and so on). The q-axis path runs through iron while the d-axis is blocked by magnets, so Lq > Ld with a saliency ratio Lq/Ld typically 1.1–2.5; the extra reluctance torque can be extracted with MTPA (maximum torque per ampere) control, flux weakening is strong (typically 2–3× speed extension), and this is the dominant choice for EV traction. The price is a complex rotor lamination, demanding magnet insertion and retention, and harder torque-ripple control.
In one line: wide speed range and high torque density point to IPM; low cost, low-speed servo work and smooth torque point to SPM.
#### Common variants (typology)
| Type | Magnet location | Speed range (typical) | Typical use | When not to choose it |
|---|---|---|---|---|
| Surface-mounted SPM | Rotor surface | Narrow, about 1.2–1.5× | Servos, pumps and fans, low-speed direct drive | High-speed traction needing a wide constant-power band |
| Interior IPM | Inside the rotor lamination (V, bar, tangential) | Wide, about 2–3× | EV traction, wide-speed drives | Very cost-sensitive, simple-control applications |
| Line-start PM | Buried magnets plus cage bars | Grid frequency only | Energy-saving replacement of induction motors | Needing speed control or frequent starts |
| Axial-flux (disc) | End faces | Medium | Hub drives, lifts, thin installations | Axially unconstrained, cost-first designs |
The test behind the table: first ask "does it need speed control, and how wide" to choose SPM or IPM; then ask "does it connect straight to the grid" to choose line-start PM or an inverter-fed drive.
#### Failure modes and field checks
- Magnet demagnetization: overheating, overcurrent (locked rotor), reverse fields or severe vibration can partially demagnetize the magnets. Symptoms: lower back-EMF at no load, less torque for the same current, efficiency and power factor both falling, current clearly rising. Check: back-drive the machine and measure no-load back-EMF (line voltage); a drop of more than 5% against the factory or historical value indicates demagnetization (a typical field criterion), and a three-phase imbalance above 2% points to localized or single-pole demagnetization rather than general ageing.
- Magnet detachment or sleeve cracking (SPM): adhesive ageing, insufficient sleeve interference or excessive centrifugal force. Symptoms: sudden vibration increase, abnormal noise, rubbing. Check: stop and bar the rotor over, compare vibration points, then inspect for sleeve cracks and magnet displacement; high-speed machines must be re-checked for sleeve interference and allowable speed.
- Bearing electrical erosion: the common-mode voltage of a PWM drive builds shaft voltage, which breaks down the oil film and discharges, leaving fluting on the raceways. Symptoms: bearing noise after some running time and rising high-frequency vibration. Check: measure shaft voltage — a typical engineering threshold is 0.3–0.5 V (varies with manufacturer and system), beyond which add a grounding brush or fit insulated bearings.
- Inter-turn winding short: local overheating, current imbalance, distorted back-EMF waveform. Check: three-phase DC resistance imbalance above 2%, and if needed re-verify with no-load and locked-rotor tests per GB/T 22669-2008.
- Position sensor (resolver/encoder) failure: jerky starting, reversal, positioning error. Check: bar the rotor over and watch whether the electrical angle output is continuous and whether the zero point has drifted.
#### How to use the clauses
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": the most direct test basis for a PMSM; it applies to line-start three-phase PMSMs, and tests on synchronous motors fed from static frequency converters may refer to it. No-load tests, no-load back-EMF measurement and locked-rotor tests are all in it — demagnetization and torque capability are checked mainly through these.
- GB 30253-2024 "Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors": published in 2024, effective 2025-10-01, replacing the 2013 edition; it covers 50 Hz, 1,140 V and below, 0.55 kW–1,000 kW, 2–16 poles, continuous-duty general-purpose or explosion-proof PMSMs (including line-start types). Which speed point an inverter-fed PMSM is assessed at, and whether it falls in scope at all, must be checked against the scope and test clauses in the standard text.
- GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": covers general-purpose three-phase induction motors and does not include permanent-magnet synchronous machines — applying GB 18613 to a PMSM is a common scope error; PMSMs are covered by GB 30253.
- GB/T 13560-2017 "Sintered neodymium iron boron permanent magnetic materials": the basis for magnet grades, magnetic properties and test methods; grade and properties in a technical agreement are specified against it.
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": the common basis for ratings, temperature-rise limits and performance guarantees; a PMSM's temperature-rise limit follows its insulation thermal class (graded in GB/T 11021-2014) and the clauses of the standard.
- GB/T 1029-2021 "Test methods for three-phase synchronous machines": general synchronous-machine test methods (temperature rise, efficiency, characteristic curves); for PMSM-specific items prefer GB/T 22669-2008 and refer to this for the general ones.

Boundary: this card gives only the overview and placement (typology, key numbers, failure criteria); magnetic circuits, the torque-equation derivation and flux-weakening control belong to t3, the operating point and selection belong to t8, magnet grades, magnetization and magnet assembly belong to t5, and the waveform boundary against BLDC lives in [[pmsm-vs-bldc-boundary]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PMSM rotor cross-section (cut on a plane perpendicular to the shaft): the outer stator core has 12 slots carrying three-phase windings in U/V/W colours; an air gap separates the stator bore from the rotor; the rotor lamination embeds four poles of V-shaped permanent magnets, two magnets per pole; the shaft sits at the centre; stator hatching at 45 degrees, rotor hatching at -45 degrees, dense shaft hatching, air gap left blank and magnets shown solid">
  <defs>
    <pattern id="hatch-108e-st" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-108e-rt" width="6" height="6" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-108e-sh" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text-3)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="200" cy="108" r="85" fill="url(#hatch-108e-st)" stroke="var(--text-2)" stroke-width="2.2"/>
    <circle cx="200" cy="108" r="67" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <g stroke="var(--text-2)" stroke-width="1.2">
      <rect x="195" y="26" width="10" height="12" fill="var(--brand)" transform="rotate(0 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--orange)" transform="rotate(30 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--green)" transform="rotate(60 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--brand)" transform="rotate(90 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--orange)" transform="rotate(120 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--green)" transform="rotate(150 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--brand)" transform="rotate(180 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--orange)" transform="rotate(210 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--green)" transform="rotate(240 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--brand)" transform="rotate(270 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--orange)" transform="rotate(300 200 108)"/>
      <rect x="195" y="26" width="10" height="12" fill="var(--green)" transform="rotate(330 200 108)"/>
    </g>
    <circle cx="200" cy="108" r="60" fill="url(#hatch-108e-rt)" stroke="var(--text-2)" stroke-width="1.8"/>
    <g fill="var(--purple)" stroke="var(--text-2)" stroke-width="1.2">
      <rect x="201.2" y="68.8" width="26" height="8" transform="rotate(-22 214.2 72.8)"/>
      <rect x="172.8" y="68.8" width="26" height="8" transform="rotate(22 185.8 72.8)"/>
      <g transform="rotate(90 200 108)">
      <rect x="201.2" y="68.8" width="26" height="8" transform="rotate(-22 214.2 72.8)"/>
      <rect x="172.8" y="68.8" width="26" height="8" transform="rotate(22 185.8 72.8)"/>
      </g>
      <g transform="rotate(180 200 108)">
      <rect x="201.2" y="68.8" width="26" height="8" transform="rotate(-22 214.2 72.8)"/>
      <rect x="172.8" y="68.8" width="26" height="8" transform="rotate(22 185.8 72.8)"/>
      </g>
      <g transform="rotate(270 200 108)">
      <rect x="201.2" y="68.8" width="26" height="8" transform="rotate(-22 214.2 72.8)"/>
      <rect x="172.8" y="68.8" width="26" height="8" transform="rotate(22 185.8 72.8)"/>
      </g>
    </g>
    <circle cx="200" cy="108" r="14" fill="url(#hatch-108e-sh)" stroke="var(--text-2)" stroke-width="2.2"/>
    <text x="8" y="36" fill="var(--text-2)">Stator core</text>
    <line x1="62" y1="34" x2="146" y2="54" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="392" y="36" text-anchor="end" fill="var(--text-2)">Stator winding</text>
    <line x1="338" y1="38" x2="266" y2="70" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="96" fill="var(--text-2)">Air gap</text>
    <line x1="38" y1="96" x2="139.1" y2="91.7" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="176" fill="var(--text-2)">Magnets</text>
    <line x1="50" y1="172" x2="185.8" y2="143.2" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Cross-section: 12-slot stator, 4-pole V-magnet rotor</text>
  </g>
</svg>
```

### 一句话
Magnets lock onto the field's speed; frequency and pole pairs set it.

### 使用场景
**什么时候用**
- EV traction, servos, robot joints — anywhere efficiency and dynamics are hard targets
- Energy-saving retrofits for inverter pumps and elevator traction machines
- Drives needing precise speed or position control

**什么时候不用**
- Situations wanting a motor plugged straight into the grid with no controller — a PMSM always needs a drive
- Hot, high-vibration environments where magnet stability is in doubt — evaluate first
- Extremely cost-sensitive loads indifferent to efficiency — a cage induction motor is cheaper

### 主线位置
当前: 1
标题: Know the machine
说明: Fifth type card and the main-line entry: this card gives the whole picture, t3 then takes the principles apart layer by layer

1. Identify the class —— synchronous plus magnets: speed locked, no slip
2. Look at structure —— surface-mounted and interior rotors, magnets as the core asset
3. Know the costs —— magnet price, temperature sensitivity, mandatory controller
4. Enter t3 —— from magnetic circuit to torque equation, one card per layer

### 容易混淆
- vs **Brushless DC motor (BLDC)**：both have magnet rotors and electronic commutation; they differ in back-EMF waveform and drive current — sine versus trapezoidal; the boundary details live in [[pmsm-vs-bldc-boundary|The PMSM/BLDC Boundary]].
- vs **Wound-field synchronous motor**：a field winding makes an adjustable field but needs an excitation system; a PMSM uses fixed magnets and compensates through field-weakening control.
- vs **"Permanent magnet motor" as a loose term**：colloquially it may mean a brushed PM DC motor; this card means only the three-phase synchronous structure.

### 选择题
A PMSM's supply frequency rises from 50 Hz to 100 Hz with pole pairs unchanged. What happens to the rotor speed?
- A. Almost unchanged, adapting through slip
- B. Exactly doubled
- C. Unchanged until load exceeds capacity, then changed
- D. Cannot be determined
答案: B
解析: For a synchronous machine n = 60f/p; doubling frequency with unchanged pole pairs exactly doubles speed. Slip is an induction-machine concept — a PMSM rotor turns exactly with the field.

### 接下来学什么
- [[pmsm-body-overview]] —— the first t3 card: lay out this machine's full magnetic circuit
- [[brushless-dc-motor]] —— the other PM family member, and where the boundary sits
- [[nameplate-and-ratings]] —— switch to the machine view: read a real motor's ratings

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.2: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": SAC/TC 26, Standardization Administration of China, 2008 (no-load tests, no-load back-EMF measurement and locked-rotor tests; applies to line-start three-phase PMSMs)
- GB 30253-2024 "Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors": Standardization Administration of China, 2024 (effective 2025-10-01, replacing GB 30253-2013; covers PMSMs up to 1,140 V, 0.55–1,000 kW, 2–16 poles)
- GB/T 13560-2017 "Sintered neodymium iron boron permanent magnetic materials": Standardization Administration of China, 2017 (basis for magnet grades and magnetic properties)
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": Standardization Administration of China, 2025 (ratings, temperature rise and performance guarantees)
- GB/T 1029-2021 "Test methods for three-phase synchronous machines": Standardization Administration of China, 2021 (general synchronous-machine test items)
- GB/T 11021-2014 "Electrical insulation — Thermal classification and designation": Standardization Administration of China, 2014 (insulation thermal classes)
- GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": Standardization Administration of China, 2020 (general-purpose three-phase induction motors, PMSM excluded; used here for scope comparison)
