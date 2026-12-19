## 612. Shaft Key and Keyway

- id: `shaft-key`
- 主题: `t6`

### 你可能会说

> How can one small key carry the full torque? And what does the machine feel like when a key fails?

### 是什么
A key is the standard part seated between shaft slot and hub slot, transmitting torque by side-face compression — the top clearance lets it go in and come out, and the parallel key is the default answer for motor torque interfaces, failing as rolling or fretting.

### 别名
Parallel key、Torque key、Keyed joint、Square/woodruff keys (other forms)

### 正文分点
#### Which face carries the torque
A parallel key does not wedge between the slot bottoms; it is captured between the side walls. Its left and right faces press against the shaft-slot wall and the hub-slot wall, and torque flows from the shaft wall through the key into the hub. The top face never touches: shaft-slot depth t1, hub-slot depth t2 and key height h satisfy t1+t2 > h, and the surplus is the top clearance. For the 10×8 key usual on a 30–38 mm shaft: t1=5.0 mm, t2=3.3 mm, h=8 mm, so the top clearance is 0.3 mm (keyway cross-section table of GB/T 1095-2003); keys 11 mm and taller commonly run 0.3–0.4 mm.

The top clearance is a functional dimension, not assembly slack: (1) the key drops into the shaft slot and seats on the slot bottom, so it cannot tilt; (2) the key top misses the hub-slot bottom, so the hub can be pushed on without jamming the key between the two slot bottoms — that is what makes assembly and removal possible; (3) neither top nor bottom carries load, so the fit is governed by one pair of dimensions only, key width against slot width, and the load path stays determinate. Make the clearance disappear — key too tall or slot too shallow — and the key is bent over as the hub is pressed on, its ends burr, and removal becomes destructive. Make it too large and the key rattles up and down in the slot, can roll under shock load, and the side contact degenerates from an area into a line, multiplying the bearing stress.

Dimension-chain reading: t1 is measured from the shaft outside diameter to the slot bottom, t2 from the hub bore wall to the slot bottom; both end at a slot bottom, so after assembly the top clearance = t1 + t2 − h. With a depth gauge and a key-height caliper this can be checked on site without pulling the hub.

#### Sizes come from a table, length from the hub
Key width × height is looked up from the shaft diameter, not calculated from torque: 30–38 mm shaft takes 10×8, 38–44 mm takes 12×8, 50–58 mm takes 16×10 (GB/T 1095-2003). Length L comes from the standard length series (22–110 mm for a 10×8 key, GB/T 1096-2003) and in practice is hub length minus 2–5 mm (typical practice), leaving room for chamfers and thermal growth so the key end cannot bottom on the hub bore chamfer.

A round-ended key (type A) has a b/2 radius at each end, so the working length that actually carries load is l = L − b: L=40 mm with b=10 mm gives l=30 mm. Check strength with σp = 4T/(d·h·l) ≤ [σp]: at T=500 N·m, d=35 mm, h=8 mm and l=30 mm, σp≈238 MPa — already above the 125–150 MPa allowable bearing stress for a static steel joint (static-load band), so the key is too short. Lengthening to l=50 mm brings it down to about 143 MPa, or use two keys at 180°.

Two keys are not worth double: their side clearances can never match exactly, the load splits unevenly, so check at the level of about one and a half keys — and both must seat before the joint counts as assembled.

#### Three fit classes: tight on the shaft, loose in the hub
GB/T 1095-2003 defines three classes: loose (shaft slot H9, hub slot D10, key width h8), normal (shaft slot N9, hub slot JS9), and tight (shaft slot P9, hub slot P9). Motor shaft extensions use the normal class, remembered as "the key grows on the shaft, the hub slides over it": the N9 shaft slot gives a transition fit, so the key needs a light tap, while the JS9 hub slot leaves clearance and the hub can be pushed over the key by hand.

Numbers for a 10 mm key width: 10h9 limits are 0/−0.036 mm and the JS9 hub slot is ±0.018 mm, so the maximum side clearance is 0.018 + 0.036 = 0.054 mm. That figure is the on-site ruler for "is this key loose" (tolerance and deviation tables of GB/T 1800.1-2020).

Trade-off: the tight class (P9/P9) brings side clearance near zero, best for shock and reversing torque, but needs a press to assemble, damages the slot walls on removal, and raises the stress concentration at the slot-bottom fillet. The loose class (H9/D10) assembles and strips easiest and can act as a guide key letting the hub slide axially, at the cost of large clearance, fretting and noise. The motor picks the normal class, a middle setting between serviceability and shock resistance.

#### Failure modes and field criteria
Key rolling (plastic compression): the key side is dented and the slot widens; the machine shows output jitter under load swings and the coupling walks axially. Criterion: side clearance beyond 0.054 mm (the theoretical maximum of the normal class), or an indent deeper than 0.1 mm on the key side — replace the key and inspect the hub slot.

Fretting wear: repeated micro-slip inside the clearance grinds red-brown iron-oxide powder and leaves shiny patches on the key side. Criterion: red powder on teardown plus side clearance above 0.05 mm means the fit has loosened past acceptability.

Key shear: locked rotor or a sudden shock; the fracture face is usually a 45° shear lip. Criterion: if the σp check already exceeds the allowable (125–150 MPa static), the key has no margin by design — go to two keys or a longer key rather than a harder key.

Keyway cracking: starts at the slot-bottom fillet and runs toward the shaft surface. Criterion: any linear indication in magnetic-particle or dye-penetrant inspection condemns the shaft; cracks usually trace to too small a slot fillet or excessive key interference.

#### Assembly order and field traps
The order is "clean the slot — seat the key — align the slot — push the hub — turn the shaft": clear burrs and chips, chamfer the key ends; tap the key into the shaft slot with a brass drift and confirm the bottom seats (a 0.03 mm feeler must not enter); align the hub slot with the key and push it on parallel, never at an angle; after fastening, turn the shaft — any binding means the key is jammed or the hub is skewed.

Typical traps: hammering the key end directly burrs it so it cannot come out; a key long enough to hit the hub bore chamfer keeps the hub from seating, leaving a gap at the face; fitting only one of two keys leaves the empty slot as a stress raiser; prying the key out first scores the slot wall — release the hub first, then take the key.

Boundary: this card covers only the parallel key's torque principle, size chain, fit classes and failure criteria; the full keyway tolerance tables belong to [[shaft-extension-key-fits|Shaft Extension and Key Fits]], the key's place on the whole shaft to [[shaft-extension|Shaft Extension]], shaft strength checking to [[motor-shaft|Motor Shaft]], and keyless interference fits to [[fit-tolerance-basics|Fit and Tolerance Basics]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Keyed-joint cross-section: cut perpendicular to the shaft axis; shaft and hub are concentric circles with opposite hatching, the parallel key sits between shaft slot and hub slot, side faces in contact and a gap at the top (gap exaggerated)">
  <defs>
    <pattern id="hatch-612e-shaft" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="var(--surface)"/>
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-612e-hub" width="5" height="5" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <rect width="5" height="5" fill="var(--surface)"/>
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-612e-key" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="var(--surface)"/>
      <line x1="0" y1="0" x2="4" y2="0" stroke="var(--gray-4)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <g>
    <circle cx="170" cy="120" r="76" fill="url(#hatch-612e-hub)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="156" y="54" width="28" height="6" fill="var(--surface)"/>
    <circle cx="170" cy="120" r="52" fill="url(#hatch-612e-shaft)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="156" y="60" width="28" height="22" fill="url(#hatch-612e-key)" stroke="var(--text-2)" stroke-width="2.2"/>
    <path d="M156 54 H184 M156 54 V60 M184 54 V60" fill="none" stroke="var(--text-2)" stroke-width="2.2"/>
    <g font-size="13" fill="var(--text-2)">
      <text x="40" y="34">Top gap</text>
      <line x1="94" y1="38" x2="156" y2="57" stroke="var(--gray-4)" stroke-width="1"/>
      <text x="258" y="38">Key</text>
      <line x1="254" y1="42" x2="184" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
      <text x="310" y="120">Hub</text>
      <line x1="306" y1="120" x2="246" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
      <text x="34" y="150">Shaft</text>
      <line x1="74" y1="146" x2="140" y2="138" stroke="var(--gray-4)" stroke-width="1"/>
    </g>
    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-3)">Cross-section (not to scale): sides carry torque</text>
  </g>
</svg>
```

### 一句话
Side faces carry torque; top clearance for assembly, bottom seated in the shaft slot.

### 使用场景
**什么时候用**
- Verifying key specs when selecting couplings or gears
- Hunting output jitter or coupling walk problems
- Identifying fretting marks during overhauls

**什么时候不用**
- Keyway tolerances and selection — the fits card
- Shaft strength accounting — the shaft card
- Keyless hydraulic sleeves — vendor catalogs

### 主线位置
当前: 3
标题: 拆解部件
说明: The torque interface's default standard: principle, forms and failures at a glance

1. Keep the principle —— side compression carries torque, tops open
2. Name the forms —— rounded parallel first, double keys for heavy
3. Keep the mnemonic —— tight on shaft, loose in hub
4. Know the failures —— rolling, red powder, shear

### 容易混淆
- vs **Splines**：splines distribute many teeth around the bore, carrying more and allowing axial slide; a parallel key is a single cheap strip — they part ways under load and slide.
- vs **Keyway vs key**：the slot is the recess in shaft and hub; the key is the part seated in it — cavity versus plug.
- vs **Interference torque transfer**：interference fits carry torque by friction without a slot (less stress concentration); keys trade that for easy removal — two torque philosophies.

### 选择题
Teardown finds red powder on the hub bore and key side faces, with clear indent marks on the slot wall. The soundest diagnosis?
- A. Oversized key clearance causing fretting wear and compression deformation
- B. Bearing failure
- C. Pending shaft fracture
- D. A normal condition
答案: A
解析: Red oxide powder marks fretting; indents mark plastic compression — both point to excessive key clearance or a wrong fit choice.

### 接下来学什么
- [[shaft-extension-key-fits]] —— how to select key and slot tolerances
- [[motor-shaft]] —— the keyway's place in the shaft strength account

### 来源
- GB/T 1095-2003 Parallel Keys — Keyway Cross-Sections, Standardization Administration of China, 2003
- GB/T 1096-2003 Parallel Keys — Types and Dimensions, Standardization Administration of China, 2003
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, Standardization Administration of China, 2020
