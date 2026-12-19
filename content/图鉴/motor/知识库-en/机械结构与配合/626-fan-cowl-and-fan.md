## 626. Fan Cowl and Fan

- id: `fan-cowl-and-fan`
- 主题: `t6`

### 你可能会说

> What happens if the fan inside the rear cowl spins the wrong way? And how does the fan hit both temperature rise and noise?

### 是什么
Cowl and fan form the self-cooled airflow path: the cowl intake shapes the entry, the fan pumps along the axis, and the air sweeps the frame between fins. Neither works alone — without the cowl the fan recirculates its own hot exhaust in a short-circuit loop; without the fan the frame only sheds heat by natural convection, roughly an order of magnitude less, and the temperature rise runs straight into the limit.

### 别名
Fan hood、Axial fan、Cooling fan、Airflow assembly

### 正文分点
#### The airflow path
Ambient air is drawn through the cowl's rear openings → the axial fan accelerates it along the shaft → the flow turns past the blade tips and enters the annular channel between the frame OD and the cooling fins → it sweeps the fin walls forward and leaves at the drive end. The cowl "shapes" the flow: it blocks debris, fixes the entry direction, presses air onto the fins, and separates the spinning blades from fingers and foreign objects (finger-safe). Cooling codes live in [[ic-cooling-codes|IC Cooling Codes]]: IC411 is written out in full as IC4A1A1 — the 4 for frame-surface cooling, the first A1 for a fan driven by the machine shaft, the second A1 for air flowing along the frame exterior.

#### Rotation and flow
Axial blades carry a pitch angle and only build positive pressure in the design direction; reversed, they work in the negative-incidence quadrant and both flow and pressure collapse to typically 40%–60% of design (typical values, varying with blade profile and speed). Bump the motor after wiring and confirm rotation against terminal markings per IEC 60034-8 (see [[star-delta-connection|Star-Delta Connection]]); reversible duty needs symmetric blades or a separately driven fan (IC416). Fan laws: flow scales with speed, pressure with speed squared, shaft power with speed cubed — at 30 Hz a shaft-driven fan delivers only about 60% of rated flow, so the thermal margin must be checked before that operating point is accepted.

#### Key dimensions and acceptance basis
Blade-tip radial clearance to the cowl inner wall: commonly 5–15 mm (manufacturer catalogue typical values, varying by maker). Too tight gives rub and blade-passing howl; too loose gives tip leakage and lost flow. The cowl intake net free area is usually kept at no less than 70% of the fan swept area (manufacturer design practice), and the grille opening is sized for finger safety.
Temperature rise is the final criterion for fan sizing: GB/T 755-2025 Rotating Electrical Machines — Rating and Performance (identical to IEC 60034-1:2022) sets, for indirectly cooled windings measured by the resistance method, limits of 80 K for class B, 105 K for class F and 125 K for class H insulation at a 40 °C reference ambient; the exact row depends on cooling method and measurement method, so the standard tables govern. An undersized fan, a reversed fan or a blocked cowl all end up as an over-limit temperature rise.
For guarding, the cowl is assessed under GB/T 4208-2017 Degrees of Protection Provided by Enclosures (IP Code): IP20 requires that a 12.5 mm spherical test probe cannot enter, which sets the grille mesh and bar spacing. Fan aerodynamic performance is measured on a standardized duct per GB/T 1236-2017 Industrial Fans — Performance Testing Using Standardized Airways; the catalogue flow-pressure curve is not the installed flow, because duct resistance shifts the operating point along that curve.
Frame-to-fan matching dimensions follow the frame size designations of GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080; only cowls and fans for the same frame size are interchangeable.

#### Material, balance and retention
Two mainstream fan materials: injection-moulded plastic (PP, PA66-GF) is cheap, gives free blade shapes and a smooth surface, but ages and embrittles above roughly 100 °C in continuous service; die-cast aluminium is strong and heat-resistant but heavier and needs a costly die. Where internal recirculating air stays above 80 °C, the aluminium fan is the safer choice.
A fan is a rotating part, so its own unbalance must be controlled: balance it separately or together with the rotor (see [[rotor-balancing|Rotor Balancing]]). Mounted on the shaft extension, its unbalance adds at 1× to whole-machine vibration, and losing one blade produces an obvious step in both 1× vibration and noise.
Retention: a shaft circlip, a nut with a locking washer, or a left-hand thread, so the fan cannot loosen under frequent starts; a plastic fan hub needs a metal insert so plastic creep cannot let it slip on the shaft.

#### Variants and trade-offs
- Unidirectional axial fan with grille: the commonest IC411 arrangement — simple, zero extra loss, at the cost of flow falling with speed at low speed.
- Symmetric bidirectional blades: for reversible duty, equal flow both ways, at a few percent lower efficiency than a unidirectional profile.
- Centrifugal or radial fan: high static pressure for closed machines with restrictive ducts, at the cost of bulk and a mid-to-high frequency noise spectrum.
- Separately driven fan (IC416): constant flow independent of shaft speed, at the cost of a second fan, a separate supply and wiring, and a new failure point.
- Separate air-to-air or air-to-water cooler: high power, low speed and explosive atmospheres, at the cost of volume and price.

The trade-off pivots on the lowest continuous operating speed: a variable-speed drive running long hours below 30 Hz usually cannot be cooled by a shaft fan, so specify a separately driven fan or an independent cooler.

#### Failure symptoms and field criteria
- Reversed fan or blocked intake: load and current unchanged while temperature rise climbs fast — class F resistance-method rise above 105 K, or more than 10 K above the historical value at the same duty. Rule of thumb: every 10 K of sustained over-temperature roughly halves insulation thermal life. Check airflow first, then electromagnetics and bearings.
- Grille clogged with dust, lint or oil mist: no suction felt at the intake by hand; a drop of 5 K or more after cleaning confirms it.
- Plastic blade ageing, root cracks or a missing blade: noise and 1× vibration jump together; with the machine stopped, a missing piece is visible by hand-turning the fan; never weld or glue a blade — replace the fan.
- Fan rubbing: bright rub marks on blade tips and cowl inner wall plus a high-frequency scraping sound; with radial clearance below 2 mm, check cowl distortion, bearing clearance and hub looseness.
- Fan loosening: circlip off or nut backing out, the fan walks axially and can destroy the cowl; refit at the manufacturer's specified torque with thread locker.

Boundary: this card covers only the cowl-and-fan airflow, rotation, dimensions and failures; IC cooling codes belong to [[ic-cooling-codes]], machine noise rating to [[motor-noise-nvh]], rotor balancing to [[rotor-balancing]], and terminals to [[terminal-box-and-leads]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Axial section: air enters through the cowl intake at the left, the axial fan pumps it along the shaft, and the flow turns over the blade tips to exhaust along the frame cooling fins to the right">
  <defs>
    <pattern id="f626a" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--text-3)" stroke-width="1"/>
    </pattern>
    <pattern id="f626b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="var(--text-3)" stroke-width="1"/>
    </pattern>
    <pattern id="f626c" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-3)" stroke-width="0.9"/>
    </pattern>
    <pattern id="f626d" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-3)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="20" y1="112" x2="380" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="8 4 2 4"/>
    <rect x="50" y="56" width="76" height="10" fill="url(#f626a)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="50" y="158" width="76" height="10" fill="url(#f626a)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="50" y="66" width="8" height="26" fill="url(#f626a)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="50" y="132" width="8" height="26" fill="url(#f626a)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="106" y="72" width="9" height="28" fill="url(#f626c)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="106" y="124" width="9" height="28" fill="url(#f626c)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="104" y="100" width="18" height="24" fill="url(#f626c)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="150" y="90" width="226" height="12" fill="url(#f626b)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="150" y="122" width="226" height="12" fill="url(#f626b)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="150" y="90" width="10" height="44" fill="url(#f626b)" stroke="var(--text-2)" stroke-width="2"/>
    <g fill="url(#f626b)" stroke="var(--text-2)" stroke-width="1.6">
      <rect x="170" y="82" width="10" height="8"/>
      <rect x="200" y="82" width="10" height="8"/>
      <rect x="230" y="82" width="10" height="8"/>
      <rect x="260" y="82" width="10" height="8"/>
      <rect x="290" y="82" width="10" height="8"/>
      <rect x="320" y="82" width="10" height="8"/>
      <rect x="170" y="134" width="10" height="8"/>
      <rect x="200" y="134" width="10" height="8"/>
      <rect x="230" y="134" width="10" height="8"/>
      <rect x="260" y="134" width="10" height="8"/>
      <rect x="290" y="134" width="10" height="8"/>
      <rect x="320" y="134" width="10" height="8"/>
    </g>
    <rect x="122" y="107" width="252" height="10" fill="url(#f626d)" stroke="var(--text-2)" stroke-width="1.6"/>
    <g stroke="var(--brand)" stroke-width="1.8" fill="none">
      <path d="M8 100 H44"/>
      <path d="M8 124 H44"/>
      <path d="M126 84 C142 74 158 70 370 70"/>
      <path d="M126 140 C142 150 158 154 370 154"/>
    </g>
    <g fill="var(--brand)">
      <path d="M44 100 l-10 -4 v8 Z"/>
      <path d="M44 124 l-10 -4 v8 Z"/>
      <path d="M370 70 l-11 -4 v8 Z"/>
      <path d="M370 154 l-11 -4 v8 Z"/>
    </g>
    <text x="2" y="86" fill="var(--text)">Intake</text>
    <text x="56" y="42" fill="var(--text)">Cowl</text>
    <line x1="72" y1="47" x2="80" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="152" y="42" fill="var(--text)">Fan</text>
    <line x1="170" y1="47" x2="112" y2="73" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="42" fill="var(--text)">Fins</text>
    <line x1="345" y1="47" x2="325" y2="82" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="196" fill="var(--text)">Exhaust</text>
    <line x1="348" y1="190" x2="370" y2="157" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Axial section: intake through the cowl, fan pumps, exhaust over the fins

### 使用场景
**什么时候用**
- Self-cooled temperature-rise hunts (airflow before electromagnetics)
- Rotation checks and fan selection for reversible duty
- Weighing the fan's share in noise mitigation

**什么时候不用**
- Cooling scheme choice — the IC codes card
- Machine noise rating — the noise card
- Rotor balancing — the balancing card

### 主线位置
当前: 3
标题: 拆解部件
说明: The self-cooled actuator: shaped flow, rotation-sensitive, noise-leading

1. Keep the path —— intake → fan → along the fins
2. Know rotation —— reversed, flow collapses
3. Keep balance —— fan unbalance rides into machine vibration
4. Grab maintenance —— grid, dust, aging

### 容易混淆
- vs **Separately forced (IC416)**：the forced fan stands apart from the shaft at constant speed; the self fan rides the shaft — different low-speed behavior.
- vs **Cowl vs frame**：the cowl guides flow; the frame exchanges heat — direction versus area.
- vs **Aero vs electromagnetic noise**：aero noise tracks speed and blade shape; EM noise tracks current and slot-pole — different spectra.

### 选择题
After an overhaul a self-cooled motor's temperature rise climbs sharply with nothing else anomalous. The most overlooked check?
- A. Whether the fan is reversed or the cowl intake blocked
- B. Winding turns
- C. Magnet grade
- D. Terminal-box sealing
答案: A
解析: A reversed or blocked airflow after overhaul is the classic oversight behind a sharp rise; electromagnetic parameters and sealing have no direct link to airflow.

### 接下来学什么
- [[ic-cooling-codes]] —— the fan's place in the cooling system
- [[motor-noise-nvh]] —— the aero noise spectrum

### 来源
- GB/T 1993-1993 Cooling Methods for Rotating Electrical Machines: Standardization Administration of China, 1993 (self-cooled airflow path and coolant circulation)
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2019 (temperature-rise limits versus cooling conditions)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2025 (identical to IEC 60034-1:2022; temperature-rise limit tables)
- GB/T 4208-2017 Degrees of Protection Provided by Enclosures (IP Code): General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017 (IP2X probe and finger-safe requirements)
- GB/T 1236-2017 Industrial Fans — Performance Testing Using Standardized Airways: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017 (fan aerodynamic performance test method)
- GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080: State Bureau of Quality and Technical Supervision, 1999 (frame size and matching dimensions)