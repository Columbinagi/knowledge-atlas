## 116. PM-Assisted Synchronous Reluctance Motor

- id: `pm-assisted-synchronous-reluctance-motor`
- 主题: `t1`

### 你可能会说

> In a design review someone proposed "a reluctance machine with a bit of magnet assist" — is it a reluctance machine or a PM machine, and which torque leads?

### 是什么
A PM-assisted synchronous reluctance motor (PMaSynRM, a synchronous machine where reluctance torque leads with modest magnet assist) embeds a small amount of ferrite magnets in the flux barriers of a SynRM rotor: reluctance torque stays the main act, while the magnets raise the air-gap field and power factor — a middle ground between magnet-free and high performance.

### 别名
PMa-SynRM、Ferrite-assisted SynRM、Magnet-assisted reluctance motor、Hybrid reluctance machine

### 正文分点
#### Reluctance leads, magnets assist: how the two torques add up
In the sinusoidal steady state, ignoring iron loss, the electromagnetic torque of a synchronous machine has two terms:

> T = 1.5·p·[ψf·iq + (Ld − Lq)·id·iq]

The first term is the PM torque from magnet flux ψf acting on the q-axis current iq; the second is the reluctance torque created by the difference between d- and q-axis inductance. A pure SynRM has only the second term, a PMSM is dominated by the first, and a PMaSynRM wants both but keeps the second in charge.

Plug in a set of numbers to see the proportions (an illustrative calculation, only for magnitude): p=2, id=iq=60 A. With a pure SynRM rotor of Ld−Lq=4 mH the reluctance torque is 1.5×2×0.004×60×60≈43.2 N·m. If the same rotor gives up part of its barrier volume to ferrite, Ld−Lq falls to about 3.4 mH and the reluctance term drops to ≈36.7 N·m; with ψf=0.05 Wb the magnet term is 1.5×2×0.05×60=9 N·m, so the total is ≈45.7 N·m and the magnets contribute only about one fifth.

Two conclusions follow. First, the main benefit of the magnets is not a doubled torque but a lower current for the same torque — lower current means lower copper loss, a higher power factor, and a smaller drive rating; a pure SynRM typically runs at a power factor of 0.7–0.85, while a modest magnet assist commonly reaches 0.85–0.95 (typical manufacturer values, varying with duty and design). Second, the two terms do not simply add: the magnets pull the operating point toward a smaller current angle, so the MTPA angle moves with ψf and the controller must allocate current using a mixed reluctance-plus-magnet model; reusing a pure SynRM lookup table will miss the optimum.

Why this machine exists: a pure SynRM is cheap, rare-earth-free and heat-tolerant in the rotor, but its weak points are a low power factor and a large current per unit torque. An IPMSM has high torque density but carries rare-earth cost and short-circuit demagnetization risk. A PMaSynRM uses a small amount of cheap, heat-tolerant magnet to fix the SynRM power factor without staking the design on magnets the way an IPMSM does.

What happens if you design it differently: if the magnets are placed on the surface (surface-PM thinking), they face the air gap directly, salience essentially disappears, the reluctance term goes to zero and the machine degenerates into a mediocre SPM. If the magnets grow to more than about 60% of the torque, it is an IPMSM design problem, and short-circuit current, demagnetization checks and the cost structure must all be redone for a magnet-led machine — the "assist" premise of this card no longer holds.

#### How the rotor is built: magnets inside the flux barriers
The rotor lamination is the same family as a SynRM: 2–5 layers of arc-shaped or U-shaped flux barriers are cut along the q-axis to break the q-axis flux path and make Ld much larger than Lq. The only difference is that each layer carries a magnet, magnetized along the d-axis (perpendicular to the long side of the barrier, pointing toward the air gap or into the slot) so its flux adds to the d-axis path.

The magnets are held by three things: tabs or ledges in the barrier wall, adhesive, and the iron bridges (ribs) at both ends of each barrier — narrow strips of lamination left in place that connect the iron on either side of a barrier. The bridges carry the centrifugal load of the rotor at speed and mechanically locate the magnet ends. They are also a leakage path: part of the magnet flux is short-circuited through the bridge instead of crossing the air gap, so a wider bridge is mechanically safer but wastes magnet flux. This is the classic "strength versus magnetic performance" trade-off of the rotor.

The process sequence is roughly: stack and clamp the laminations (cast aluminium or through-bolts), insert the magnets (ferrite is brittle — chamfer, bond or clip it; NdFeB needs a coating and often segmentation), magnetize the rotor as a whole or insert pre-magnetized magnets, balance the rotor, then shrink-fit the stator. The electrical steel is non-oriented cold-rolled silicon steel, most often in nominal thicknesses of 0.35 mm or 0.50 mm as specified in GB/T 2521.1-2016 (Cold-rolled non-oriented electrical steel strip and sheet — Part 1: Fully processed grade); thin sheet lowers iron loss but reduces stacking factor and stiffness, thick sheet is the reverse.

Why embed the magnets in the barriers instead of surface-mounting them: the barrier gives the magnet mechanical protection (the wall and the bridges carry the centrifugal force at speed), constrains its operating point through the surrounding iron, and preserves salience; the price is leakage flux, a more complex lamination die, and extra assembly steps. The most attractive engineering point is that one lamination die covers three products: no magnet in the barriers is a SynRM, ferrite in the barriers is a PMaSynRM, NdFeB in the barriers is an IPMSM. That platform argument is why the type has spread in appliances, pumps and fans, and auxiliary drives.

#### Key dimensions and numbers
- **Magnet material**: permanent ferrite typically has a remanence Br of the order of 0.4 T, sintered NdFeB of the order of 1.2 T (typical values, varying with supplier and grade). Ferrite is specified under GB/T 12796.1-2012 (Permanent ferrite magnet — Part 1: General specification); sintered NdFeB is selected from the grade system of GB/T 13560-2017 (Sintered NdFeB permanent magnet materials), and its maximum operating temperature and irreversible-demagnetization boundary must come from the supplier's data — Br alone is not enough.
- **Magnet thickness**: limited by barrier width, commonly 3–5 mm (typical design value, varying with rotor diameter and pole count); thinner magnets give too little flux, thicker ones eat iron and salience.
- **Flux linkage and salience**: ψf is often of the order of 0.03–0.08 Wb (typical, varying with rating, pole count and magnet area); Ld−Lq is of the order of 2–5 mH on small frames; the salience ratio Ld/Lq falls from 4–8 for a pure SynRM to 3–4 (typical values), because the magnets consume barrier space.
- **Power factor**: 0.85–0.95 (typical manufacturer values, varying with load factor and current angle) — the most direct gain over a pure SynRM.
- **Temperature and insulation class**: winding temperature rise is assessed by the thermal class (B/F/H) of GB/T 755-2025 (Rotating electrical machines — Rating and performance), with the actual limits in the body of the standard; ferrite itself tolerates high temperature (material data sheets often quote −40 ℃ to +200 ℃ order, check the grade), while NdFeB is limited by Curie temperature and irreversible demagnetization, so selection must keep margin against the supplier's maximum operating temperature.
- **Tests and designation**: type tests follow GB/T 1029-2021 (Test procedures for three-phase synchronous machines, applicable to three-phase synchronous machines of 1 kW(kVA) and above) for back-EMF, d/q-axis reactances, temperature rise and efficiency; when fed by a converter, losses and efficiency are determined under GB/T 32877-2022 (Specific test methods for determining losses and efficiency of converter-fed AC motors); type designation follows GB/T 4831-2016 (Type designation method for rotating electrical machines) and terminology GB/T 2900.25-2008 (Electrotechnical terminology — Rotating electrical machines).

#### Design trade-offs: how much magnet, which layer
**Magnet quantity** is the central knob. More magnet → larger ψf → higher power factor and lower current per torque; the price is threefold: the magnet consumes barrier space so Ld−Lq falls and the reluctance term shrinks; cost rises (especially with NdFeB); and short-circuit current and demagnetization risk rise, because a stronger magnet faces a stronger demagnetizing field on a terminal short — if the check fails, the magnet must be thickened or segmented.

**Material**: ferrite is cheap, heat-tolerant and forgiving of mild overcurrent, but its low Br demands more magnet area and thickness, eating barrier space; NdFeB has high Br, a smaller volume and an easier route to a high power factor, at the cost of price, corrosion protection and high-temperature demagnetization. Appliances, pumps and fans mostly take the ferrite route; EV auxiliary drives and high-efficiency industrial motors justify NdFeB.

**Layer count**: more layers → higher salience and more reluctance torque, but a more complex lamination die, more bridges, more leakage and weaker stacking; fewer layers → easier to make but limited salience. **Which layer holds the magnet** is also a trade-off: an outer magnet is close to the air gap and contributes strongly to air-gap flux density, but sees high centrifugal force and needs a wider bridge; an inner magnet is safer but has a long leakage path and poor utilization.

In practice, the test of "is this a PMaSynRM rather than an IPMSM" is not the magnet material but **the share of magnet torque in total torque**: at 20–30% the design follows PMaSynRM logic (salience first, magnets only topping up the power factor); above 60% it should be designed as an IPMSM with short-circuit demagnetization checks and magnet protection. That criterion also explains why the same machine may be called different names at different operating points — the share moves with the current angle.

#### Common variants (typology)
| Variant | Rotor construction | Characteristics | Typical use |
|---|---|---|---|
| Ferrite-assisted | 2–4 barriers with ferrite inside | Fully rare-earth-free, power factor around 0.85, low cost | Appliance compressors, pumps, fans |
| NdFeB-assisted | Few barriers with a small NdFeB amount | Small magnet volume, power factor above 0.9 | EV auxiliary drives, high-efficiency industrial motors |
| Pure SynRM | Same barriers, air only | No magnet, cheapest, power factor 0.7–0.85 | Converter-fed pumps and fans, rare-earth-free replacement |
| IPMSM | Magnets lead, reluctance assists | Highest torque density, large rare-earth content | EV traction, servo |
| Concentrated-winding appliance type | Concentrated stator winding, few rotor layers | Short end turns, less copper, slightly higher torque ripple | Air-conditioning compressors, small pumps |
| Multilayer high-efficiency type | 4–5 arc barriers, a magnet in each | High salience and power factor, most expensive die | High-efficiency industrial drives |

The table is a **continuum**: magnet content grows and reluctance share shrinks from left to right. Selection starts with three questions — must rare earths be avoided, how high is the power-factor target, and what cost is acceptable; if the answer lands between "pure SynRM" and "IPMSM", a PMaSynRM is a candidate. The boundaries are in the table too: the pure reluctance version belongs to [[synchronous-reluctance-motor]], the magnet-led IPMSM to [[interior-pm-rotor-salience]], and this card covers only the "reluctance first, magnet assist" cell.

#### How to use the standards
For PMaSynRM there is currently **no dedicated national or industry standard with publicly available clauses** (stating this plainly is more reliable than citing an invented number). Technical agreements are therefore written as a combination of general and test standards:

- Terminology and designation: GB/T 2900.25-2008 (Electrotechnical terminology — Rotating electrical machines) and GB/T 4831-2016 (Type designation method for rotating electrical machines) — frame size, core length and pole number in the type code follow the latter; do not invent abbreviations.
- Rating and temperature rise: GB/T 755-2025 (Rotating electrical machines — Rating and performance) — temperature rise is assessed by thermal class (B/F/H); the standard gives the classification and test conditions, and the actual limits are in its body. Do not quote "B class 80 K" as if it were the standard text — that is a common tier, not the clause.
- Tests: GB/T 1029-2021 (Test procedures for three-phase synchronous machines) for reactances, back-EMF, temperature rise and efficiency; converter-fed losses and efficiency under GB/T 32877-2022.
- Safety, protection, cooling, mounting, vibration, noise: GB/T 14711-2025 (General safety requirements for small and medium rotating electrical machines), GB/T 4942-2021 (Degrees of protection provided by the integral design of rotating electrical machines — IP code), GB/T 1993-1993 (Cooling methods for rotating electrical machines), GB/T 997-2022 (Classification of types of construction, mounting arrangements and terminal box position — IM code), GB/T 10068-2020 (Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits of vibration severity), GB/T 10069.1-2006 (Measurement of airborne noise emitted by rotating electrical machines and the noise limits — Part 1: Method for the measurement of airborne noise).
- Energy efficiency: GB 18613-2020 (Minimum allowable values of energy efficiency and energy efficiency grades for motors) covers three-phase and single-phase induction motors and air-conditioner fan motors only, and **does not cover** PMaSynRM, so it cannot be used to label IE classes here; for variable-speed, sinusoidally fed, non-grid-connected machines, IEC TS 60034-30-2:2016 (Rotating electrical machines — Part 30-2: Efficiency classes of variable speed AC motors (IE code)) explicitly covers "permanent magnet synchronous motors with and without additional reluctance torque", but whether a specific product is judged under it depends on the supply waveform (a converter output is not sinusoidal) and on the scope of the standard — it cannot simply be assumed.

The practical rule: write "type test to GB/T 1029-2021, temperature rise to GB/T 755-2025, vibration to GB/T 10068-2020" in the technical agreement rather than adjectives such as "high efficiency, low vibration"; where no dedicated clause exists, state which general standard's requirement class is being applied and note that the specific limits are in the body of that standard.

#### Failure modes and field criteria
**Irreversible demagnetization** is the signature failure of this type. Symptoms: lower torque for the same current, back-EMF below the factory baseline, higher no-load current, worse power factor. Criteria: a back-EMF drop of more than about 5% against the factory value (measurable on site), or, after dismantling, a spot check with a gauss meter showing local surface flux more than 10% below a new magnet of the same batch, is judged partial demagnetization — return for remagnetization or replace the rotor. Causes: the large demagnetizing current of a terminal short circuit, winding overheating that bakes the magnets past their operating temperature, or converter overmodulation. Ferrite's weak point is low temperature (coercivity drops when cold, so a cold-start short circuit demagnetizes more easily), NdFeB's is high temperature; the two materials need separate maintenance strategies.

**Loose or shifted magnets**: symptoms are running noise with debris (magnets rubbing on the barrier wall), sidebands around the rotational and pole frequencies in the vibration spectrum, and in severe cases magnet fragments entering the air gap. Criteria: magnet displacement, bond-line cracking or tab deformation found on inspection means stop using the machine; vibration above the GB/T 10068-2020 limits during operation requires an immediate stop for inspection — do not keep running at reduced speed with a known defect.

**Fatigue cracking of the iron bridges**: the bridge root is a stress concentration under centrifugal load and start-stop thermal cycling. Symptoms: a crack grows, the rotor outer diameter distorts and the rotor rubs the stator — current spikes, vibration surge. Criteria: vibration severity above the GB/T 10068-2020 limit plus abnormal current fluctuation, with cracks found on dismantling, condemns the rotor (no welding repair — welding destroys lamination insulation and the magnets).

**Loss of synchronism and overcurrent**: symptoms are current rising to more than 1.5 times rated, torque ripple and low-frequency speed oscillation. The criteria match a pure SynRM, but demagnetization must be excluded first (it also looks like "cannot carry load"); the discriminator is back-EMF — normal back-EMF with loss of synchronism points to control or load, a reduced back-EMF points to the magnets.

**Over-temperature**: measure the winding temperature rise by the resistance method and judge it against the thermal class of GB/T 755-2025. Magnet temperature cannot be inferred from the winding alone; ferrite and NdFeB have different allowable temperatures, so either instrument near the rotor or estimate with a thermal network.

Boundary: this card covers only the PMaSynRM rotor layout, reluctance first with assisting magnets, and its selection criteria; the pure reluctance version belongs to [[synchronous-reluctance-motor]], the magnet-led IPMSM to [[interior-pm-rotor-salience]], and magnet cost to t7.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="PM-assisted synchronous reluctance rotor, cross-section (cut perpendicular to the shaft, one pole pair): three pairs of arc-shaped flux barriers are cut in the solid laminated rotor core (hatched), and a small amount of magnet (orange arcs) sits inside the barriers; reluctance torque still dominates and the magnets only lift the air-gap field.">
  <defs>
    <pattern id="p116r" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/></pattern>
    <pattern id="p116s" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--text-3)" stroke-width="1.2"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="150" cy="112" r="76" fill="url(#p116r)" stroke="var(--text-2)" stroke-width="2"/>
    <path d="M 175.2 92.3 A 32 32 0 0 0 124.8 92.3 L 129.5 96 A 26 26 0 0 1 170.5 96 Z M 124.8 131.7 A 32 32 0 0 0 175.2 131.7 L 170.5 128 A 26 26 0 0 1 129.5 128 Z M 189.4 81.2 A 50 50 0 0 0 110.6 81.2 L 115.3 84.9 A 44 44 0 0 1 184.7 84.9 Z M 110.6 142.8 A 50 50 0 0 0 189.4 142.8 L 184.7 139.1 A 44 44 0 0 1 115.3 139.1 Z M 203.6 70.1 A 68 68 0 0 0 96.4 70.1 L 101.1 73.8 A 62 62 0 0 1 198.9 73.8 Z M 96.4 153.9 A 68 68 0 0 0 203.6 153.9 L 198.9 150.2 A 62 62 0 0 1 101.1 150.2 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <circle cx="150" cy="112" r="14" fill="url(#p116s)" stroke="var(--text-2)" stroke-width="1.8"/>
    <path d="M 161.8 85.5 A 29 29 0 0 0 138.2 85.5 M 138.2 138.5 A 29 29 0 0 0 161.8 138.5 M 169.1 69.1 A 47 47 0 0 0 130.9 69.1 M 130.9 154.9 A 47 47 0 0 0 169.1 154.9 M 176.4 52.6 A 65 65 0 0 0 123.6 52.6 M 123.6 171.4 A 65 65 0 0 0 176.4 171.4" fill="none" stroke="var(--orange)" stroke-width="4"/>
    <line x1="66" y1="112" x2="234" y2="112" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="5 4"/>
    <text x="238" y="116" font-size="12" fill="var(--text-3)">d-axis</text>
    <line x1="60" y1="58" x2="117.1" y2="93" stroke="var(--text-3)" stroke-width="1"/>
    <text x="6" y="60" font-size="13" fill="var(--text-2)">Rotor core</text>
    <line x1="232" y1="68" x2="198.3" y2="68.5" stroke="var(--text-3)" stroke-width="1"/>
    <text x="236" y="70" font-size="13" fill="var(--text-2)">Flux barrier (air)</text>
    <line x1="232" y1="150" x2="162.2" y2="157.4" stroke="var(--text-3)" stroke-width="1"/>
    <text x="236" y="150" font-size="13" fill="var(--orange)">Magnets (assist)</text>
    <text x="8" y="216" font-size="12" fill="var(--text-3)">Cross-section: reluctance rules; magnets only assist</text>
  </g>
</svg>
```

### 一句话
A few magnets sit inside the flux barriers; reluctance torque still does the main work.

### 使用场景
**什么时候用**
- Projects mandated to cut rare-earth content yet still meeting efficiency classes
- High-volume, cost-sensitive products: appliance compressors, auxiliary drives
- Hot environments wary of NdFeB demagnetization, accepting ferrite's ceiling

**什么时候不用**
- Maximum torque density per volume is the top goal — IPMSM still wins
- Teams with tight schedules and little reluctance-rotor design experience
- Direct-grid sites with extremely strict power factor demands

### 主线位置
当前: 1
标题: Know the machine
说明: Ninth type card: standing between SynRM and IPMSM, it shows how the two torque sources can be blended

1. Identify the class —— one stop on the spectrum: reluctance-led, magnet-assisted
2. Look at the rotor —— ferrite hidden in the barriers, invisible from outside
3. Do the accounting —— rare earths saved, some torque density traded
4. Connect the main line —— the salience concept deepens in t3

### 容易混淆
- vs **Interior PMSM (IPMSM)**：both rotors have slots; in an IPMSM magnets lead and reluctance assists, in a PMaSynRM the roles reverse and magnet quantity is far smaller.
- vs **Pure SynRM**：both are slotted, but a SynRM's slots hold only air; PMaSynRM's slots hold magnets, lifting power factor and torque density.
- vs **Hybrid-excitation synchronous machines**：hybrid excitation adjusts the field with an extra winding; PMaSynRM's magnets are fixed and never adjustable.

### 选择题
Remove all the assist magnets from a PMaSynRM and keep the same stator current — what happens to the output torque?
- A. Unchanged
- B. Clearly lower — the magnet-flux torque component is gone
- C. It rises
- D. It reverses
答案: B
解析: Total torque = reluctance term + magnet term; removing the magnets drops only the magnet term while reluctance remains — a clear drop, which is exactly what "assisted" means.

### 接下来学什么
- [[interior-pm-rotor-salience]] —— see how salience shifts when magnets take the lead
- [[synchronous-reluctance-motor]] —— look back at the magnet-free pure version
- [[reluctance-torque]] —— t3 dissects both torque components properly

### 来源
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. (2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines", 6.1 Basic Structure and Operating States: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008
- GB/T 4831-2016 Type designation method for rotating electrical machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (temperature rise graded by thermal class; actual limits in the body of the standard)
- GB/T 1029-2021 Test procedures for three-phase synchronous machines: State Administration for Market Regulation, Standardization Administration of China, 2021 (applicable to three-phase synchronous machines of 1 kW(kVA) and above)
- GB/T 32877-2022 Specific test methods for determining losses and efficiency of converter-fed AC motors: State Administration for Market Regulation, Standardization Administration of China, 2022
- IEC TS 60034-30-2:2016 Rotating electrical machines — Part 30-2: Efficiency classes of variable speed AC motors (IE code): International Electrotechnical Commission, 2016
- GB/T 2521.1-2016 Cold-rolled non-oriented electrical steel strip and sheet — Part 1: Fully processed grade: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016 (nominal thicknesses 0.35/0.50/0.65 mm)
- GB/T 12796.1-2012 Permanent ferrite magnet — Part 1: General specification: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2012
- GB/T 13560-2017 Sintered NdFeB permanent magnet materials: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2017
- GB 18613-2020 Minimum allowable values of energy efficiency and energy efficiency grades for motors: State Administration for Market Regulation, Standardization Administration of China, 2020 (does not cover PMaSynRM; explained in the body)
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: State Administration for Market Regulation, Standardization Administration of China, 2025
- GB/T 4942-2021 Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification: State Administration for Market Regulation, Standardization Administration of China, 2021
- GB/T 1993-1993 Cooling methods for rotating electrical machines: State Bureau of Technical Supervision, 1993
- GB/T 997-2022 Classification of types of construction, mounting arrangements and terminal box position for rotating electrical machines (IM code): State Administration for Market Regulation, Standardization Administration of China, 2022
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity: State Administration for Market Regulation, Standardization Administration of China, 2020
- GB/T 10069.1-2006 Measurement of airborne noise emitted by rotating electrical machines and the noise limits — Part 1: Method for the measurement of airborne noise: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2006
