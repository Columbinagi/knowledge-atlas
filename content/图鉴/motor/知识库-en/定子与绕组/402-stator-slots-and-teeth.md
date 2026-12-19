## 402. Stator Slots and Teeth

- id: `stator-slots-and-teeth`
- 主题: `t4`

### 你可能会说

> Is the slot depth and tooth width on a drawing drawn at will? Why are some slots pear-shaped with round bottoms while others are rectangular with straight walls?

### 是什么
Slots punched into the stator bore house the winding conductors, while teeth and the yoke carry the flux; every change of slot depth or tooth width rewrites four accounts at once — copper loss, iron loss, air-gap flux density and winding manufacturability.

### 别名
Slot geometry、Tooth-slot geometry、Slot shape、Punching slot design

### 正文分点
#### What you see when you open one
The notches on the bore are slots, the ridges between them are teeth, and the continuous ring behind the teeth is the yoke. A slot has three parts — mouth, body and bottom; a tooth has a tip and a root; the yoke thickness is the radial distance from the slot-bottom circle to the outer diameter. Flux enters through the teeth and travels in the yoke; conductors lie in the slots. So "big slots, small teeth" favors the winding and starves the magnetic circuit — that trade is the master switch of all slot design.

#### Three common slot shapes
Pear-shaped (semi-closed, round bottom) for round wire: the mouth narrows to 2.5–4 mm (taking 0.8–1.6 mm round wire; typical values, machine and maker dependent), and the enamel wire is pressed through the opening one turn at a time; the magnetic path is interrupted gently and tooth harmonics stay small. Rectangular (open or semi-closed) for flat wire: straight walls let hairpin conductors drop straight in. Open slots interrupt the path worst and often take magnetic slot wedges; fully closed slots are best magnetically but nearly impossible to wind, seen only in small machines. Slot walls usually carry a 0–5° draft, which eases both winding and die stripping.

#### How depth and width get set
Tooth width follows tooth flux density. With peak air-gap flux density B_g, tooth pitch t1 = πD/Z (D = stator bore, Z = slot count) and stacking factor k_Fe: b_t = B_g·t1/(B_t·k_Fe). Tooth density B_t is usually taken on the 1.5–1.8 T order; above that, iron loss and temperature rise deteriorate quickly (typical values, varying with steel grade and frequency). Yoke thickness follows the same logic with yoke density B_j: h_j = Φ_p/(2·B_j·L·k_Fe), where flux per pole Φ_p =(2/π)·B_g·τ·L and pole pitch τ = πD/(2p). Slot depth is what geometry leaves: h_s = D_out/2 − D/2 − h_j, after the slot-bottom radius, tooth-root strength and slot insulation take their share.
Worked example (values for illustration only): D = 200 mm, Z = 48, 2p = 4, L = 150 mm, D_out = 290 mm, B_g = 0.8 T, B_t = 1.7 T, B_j = 1.5 T, k_Fe = 0.96. Tooth pitch t1 = π×200/48 ≈ 13.1 mm, so b_t ≈ 0.8×13.1/(1.7×0.96) ≈ 6.4 mm; pole pitch τ = π×200/4 ≈ 157 mm, Φ_p ≈ 0.012 Wb, so h_j ≈ 0.012/2/(1.5×0.15×0.96) ≈ 27.8 mm; a 290 mm OD then leaves h_s ≈ 290/2 − 200/2 − 27.8 ≈ 17.2 mm. The three numbers bite each other: a thicker yoke shallows the slot, squeezing slot fill and tooth-root strength at once, so changing one forces a full re-layout. Selecting the slot-pole combination belongs to [[slot-pole-combination|Slot-Pole Combination]].
The punching OD is not a free dimension: it has to sit in the frame-size chain of GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output ratings — Part 1: Frame numbers and flange numbers, and the sheet thickness is picked from the nominal series (0.35/0.50/0.65 mm) of GB/T 2521.1-2016 Cold-rolled electrical steel — Part 1: Grain non-oriented steel strip (sheet).

#### The electromagnetic price of slotting
The alternating teeth and slots make the air-gap permeability rise and fall, which produces tooth harmonics: the first-order tooth harmonic order is tied directly to the slot count (ν = Z/p ± 1, p = pole pairs), and cogging torque, torque ripple and magnetic-pull noise all grow from this sawtooth. Stator skew (one slot pitch, i.e. 360°/Z mechanical degrees) or rotor pole skew averages it out, at the cost of end leakage and process complexity; the consequences are covered in [[cogging-torque|Cogging Torque]] and [[torque-ripple|Torque Ripple]]. Whether vibration exceeds limits is judged per GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity, not by feel.

#### Common variants (typology)
- Slot families: pear-shaped semi-closed (round wire mainstay), rectangular semi-closed (common for flat wire), open slot (formed windings and large frames, with magnetic wedges), closed slot (small machines), and sloped-shoulder pear (stiffened mouth).
- Tooth profile: parallel tooth (constant width along the radius, uniform density) vs tapered tooth (narrows with radius, saves iron but the tip saturates first).
- Slot count convention: integer slot (integer slots per pole per phase, tidy winding) vs fractional slot (fractional q, different harmonic and vibration spectra); the q calculation belongs to [[slots-per-pole-per-phase]].
- Slot wedge: non-magnetic insulating wedge vs magnetic wedge (patches an open slot's magnetic path, at the cost of leakage and process).
- Ventilation: radial ducts (long cores stacked in segments with air ducts) vs axial ducts.

#### Dimension chain and drawing reading
The slot dimension chain on a punching drawing runs: mouth width → shoulder height → body width → bottom radius R → slot depth → tooth width → yoke thickness, closed by the OD. Slot-form tolerances are usually tightened to the ±0.05 mm order, the mouth to ±0.1 mm (typical values, die and maker dependent). Linear and angular dimensions without individual tolerances follow GB/T 1804-2000 General tolerances — Tolerances for linear and angular dimensions without individual tolerance indications, class f/m/c/v, and the class must be stated in the title block — without it nothing can be judged. Untoleranced geometric tolerances fall back to GB/T 1184-1996 Geometrical tolerances — Tolerances of form and of position, but that standard only covers five families (straightness, flatness, perpendicularity, symmetry, circular runout); slot position and coaxiality cannot be delegated to it. Punching burr height is usually held on the 0.05 mm order (typical), because a burr that pierces the sheet insulation is an inter-sheet short.

#### Failure modes and field criteria
- Chipped tooth at the mouth: punching burr, die wear or a pry during winding knocks a notch in the tooth tip. Symptom: local rise in no-load loss, more vibration and noise; criterion: notch beyond the drawing allowance, no-load loss clearly above the factory value (no-load test per GB/T 1032-2023 Test methods for three-phase induction motors).
- Loose slot wedge: the wedge backs out or breaks, the winding moves in the slot and wears through the slot insulation. Symptom: abnormal noise plus falling insulation resistance to ground; criterion: visible wedge displacement with the rotor out, and a high-voltage test per GB/T 755-2025 Rotating electrical machines — Rating and performance breaking down.
- Damaged slot insulation: scratched during insertion or pierced by a mouth burr, giving a turn-to-turn or ground short. Criterion: abnormal decay of the surge-test waveform (formed windings per GB/T 22714-2008 Specification for inter-turn insulation test of formed windings for AC low-voltage machines, up to 1140 V); ground faults show up in the high-voltage test.
- Tooth saturation and overheating: tooth too narrow or steel grade downgraded, so the tooth runs hot and efficiency drops. Criterion: current rises at the same load, temperature rise exceeds the GB/T 755-2025 limits, and the tooth shows heat discoloration in teardown.
- Tooth-root crack: too small a bottom radius plus stacking stress, cracking after long vibration. Criterion: visible or magnetic-particle crack, with vibration above the GB/T 10068-2020 limits.

Boundary: this card covers slot-and-tooth geometry and its trade-offs; slots per pole per phase and slot/pole matching belong to [[slots-per-pole-per-phase]], while slot fill and winding insertion belong to [[slot-fill-factor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Plan view of a stator punching detail: the yoke on top, two teeth hanging down, the slot between them with a narrowed semi-closed mouth; dimension lines mark tooth width and slot depth, bore side at the bottom">
  <rect x="60" y="45" width="280" height="45" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <rect x="110" y="90" width="40" height="70" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <rect x="250" y="90" width="40" height="70" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <rect x="150" y="150" width="10" height="10" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="1.4"/>
  <rect x="240" y="150" width="10" height="10" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="1.4"/>
  <g stroke="var(--gray-4)" stroke-width="1" fill="none">
    <line x1="40" y1="58" x2="75" y2="60"/>
    <line x1="46" y1="138" x2="115" y2="136"/>
    <line x1="110" y1="160" x2="110" y2="186"/>
    <line x1="150" y1="160" x2="150" y2="186"/>
    <line x1="110" y1="186" x2="150" y2="186"/>
    <line x1="110" y1="183" x2="110" y2="189"/>
    <line x1="150" y1="183" x2="150" y2="189"/>
    <line x1="244" y1="90" x2="244" y2="160"/>
    <line x1="240" y1="90" x2="248" y2="90"/>
    <line x1="240" y1="160" x2="248" y2="160"/>
  </g>
  <g font-size="13" fill="var(--text-2)">
    <text x="8" y="60">Yoke</text>
    <text x="8" y="140">Tooth</text>
    <text x="158" y="140" fill="var(--text-3)">Slot</text>
    <text x="130" y="202" text-anchor="middle" fill="var(--text-3)">Tooth width</text>
    <text x="200" y="120" text-anchor="middle" fill="var(--text-3)">Slot depth</text>
    <text x="200" y="219" text-anchor="middle" font-size="12" fill="var(--text-3)">Plan view: punching detail, bore at bottom (schematic)</text>
  </g>
</svg>
```

### 一句话
Teeth carry flux, slots hold copper: tooth width and slot depth share one sheet

### 使用场景
**什么时候用**
- Reading a punching or slot drawing and wondering why the shape was chosen
- Estimating the chain reaction of reshaping a slot: density, fill factor, tooth harmonics
- Comparing round-wire and flat-wire proposals and their matching slot shapes

**什么时候不用**
- You need the slots-per-pole-per-phase q or the slot-pole choice — that is the selection card
- You want a cogging torque value — the physics card in the principles topic
- You are selecting steel — the materials topic handles it

### 主线位置
当前: 3
标题: 拆解部件
说明: The "grid" on the core: slots hold copper, teeth carry flux, they fight for area

1. Name the parts —— where slot, tooth and yoke sit and what each does
2. Remember three slot families —— pear for round wire, rectangular for flat wire, closed is rare
3. Learn the sizing order —— tooth density fixes tooth width, yoke density fixes yoke, rest goes to slot
4. Know the price —— slotting raises tooth harmonics; skewing averages them

### 容易混淆
- vs **Slot fill factor**：fill factor is one number derived from the geometry (how much copper fits); this card is about the geometry itself.
- vs **Cogging torque**：cogging torque is the locating torque produced by slotting (the phenomenon); this card covers the structure (the cause).
- vs **Magnetic slot wedge**：a wedge is a part inserted at the slot mouth to patch an open slot's magnetic gap; teeth and slots are the core structure itself.

### 选择题
A round-wire motor's pear-shaped slots are changed to open rectangular slots (slot and pole counts unchanged). Which statement does NOT hold?
- A. Flat-wire hairpins can now drop straight in
- B. Tooth harmonics worsen and cogging torque tends to grow
- C. The magnetic path is interrupted more, possibly needing magnetic slot wedges
- D. Tooth width and yoke thickness can stay identical, flux density unaffected
答案: D
解析: An open slot changes the air-gap permeability waveform and the effective path, so tooth flux distribution shifts with it; A, B and C are the classic reactions of opening a slot.

### 接下来学什么
- [[slots-per-pole-per-phase]] —— how slots are shared among poles and phases; the meaning of q
- [[slot-fill-factor]] —— how much copper the slot can actually take, and where the ceiling is

### 来源

- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits", Sec. 1.2 "Ferromagnetic materials and their properties": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25 Electrical terminology — Rotating electrical machines: Standardization Administration of China, 2008
- GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output ratings — Part 1: Frame numbers and flange numbers: State Administration for Market Regulation / Standardization Administration, 2025
- GB/T 2521.1-2016 Cold-rolled electrical steel — Part 1: Grain non-oriented steel strip (sheet): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration, 2016
- GB/T 1804-2000 General tolerances — Tolerances for linear and angular dimensions without individual tolerance indications: State Bureau of Quality and Technical Supervision, 2000
- GB/T 1184-1996 Geometrical tolerances — Tolerances of form and of position (not individually indicated): State Bureau of Technical Supervision, 1996
- GB/T 1032-2023 Test methods for three-phase induction motors: State Administration for Market Regulation / Standardization Administration, 2023
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity: State Administration for Market Regulation / Standardization Administration, 2020
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation / Standardization Administration, 2025
- GB/T 22714-2008 Specification for inter-turn insulation test of formed windings for AC low-voltage machines: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration, 2008
