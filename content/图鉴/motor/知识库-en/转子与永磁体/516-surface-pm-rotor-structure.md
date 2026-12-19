## 516. Surface PM Rotor Structure

- id: `surface-pm-rotor-structure`
- 主题: `t5`

### 你可能会说

> Magnets glued right on the rotor surface — wouldn't centrifugal force fling them off? How does this structure survive in servos at all?

### 是什么
A surface-mounted rotor glues arc magnet blocks onto the core's outer bore and holds them with bonding, binding or a metal sleeve — the simplest structure with the most "direct" magnetic path, traded for near-zero salience and a speed limit set by the fixing structure.

### 别名
SPM structure (surface-mounted permanent magnet: magnets on the rotor surface)、Glued-magnet rotor、Surface-magnet rotor、Surface PM topology

### 正文分点
#### What it looks like
Arc magnet tiles ring the core's outer bore with small gaps between poles; outside them sits a fixing layer (binding tape or a thin sleeve), and outside that, the air gap. Magnetically the magnets face the gap directly — the circuit leaves the magnet with almost no core "shunting", giving a large effective gap and low inductance. The radial dimensional chain is: rotor OD = core OD + 2×(magnet thickness + adhesive layer + sleeve thickness). Typical values (vary by vendor and machine): magnet 2–5 mm, adhesive 0.05–0.15 mm, sleeve 0.5–1.5 mm — adding a sleeve enlarges the effective gap by 0.5–1.5 mm, the first trade to account for in a surface design.

#### The electromagnetic signature
Ld ≈ Lq (equivalent inductances along the d axis, the magnet's field direction, and the q axis, perpendicular to it): the d and q paths are symmetric, salience nearly zero — almost no reluctance torque, everything rides on ψf × iq (the principle side in [[surface-mounted-pm-rotor|Surface-Mounted PM Rotor]]). The gains: simple control, full torque at id = 0, easily sinusoidal back-EMF; the price is weak field weakening — the d-axis circuit is "filled" by the magnets, so the same id cancels less flux than in an interior design, and high-speed range extension must lean on large id, bringing copper loss and demag risk together (speed-range comparison in [[interior-pm-rotor-structure|Interior PM Rotor Structure]]).

#### Centrifugal load and strength
The magnets see centrifugal force in rotation; a thin-ring estimate of radial tensile stress is σ ≈ ρ·v² (v is the outer-surface linear speed, ρ the density). Worked example: rotor OD 100 mm at 20000 r/min → v = πDn/60 ≈ 3.14×0.1×20000/60 ≈ 104.7 m/s; NdFeB ρ ≈ 7500 kg/m³ → σ ≈ 7500×104.7² ≈ 82 MPa. NdFeB is brittle and "strong in compression, weak in tension": compressive strength on the order of 1000 MPa but tensile strength only around 80 MPa (vendor typical values, varying with grade and process) — adhesive shear strength is usually only tens of MPa, so glue alone cannot hold 82 MPa of radial tension; a binding or sleeve must hoop the magnets and let the adhesive do only locating and shear. Double the speed to 40000 r/min and σ climbs to about 330 MPa (v² relation) — the mechanical reason high-speed rotors need carbon-fiber binding or an alloy sleeve (fixing detail in [[magnet-retention-methods|Magnet Retention Methods]]).

#### Three fixing choices
Bonding is simplest but leans on adhesive high-temperature strength, usually with slot shoulders for restraint. Binding (glass or carbon fiber tape) hoops the whole ring, common at speed. A thin pressed metal sleeve is strongest but eats part of the effective gap. The faster the rotor, the pricier the fixing — the origin of the surface topology's speed ceiling (details in [[magnet-retention-methods|Magnet Retention Methods]]). The three carry different costs: carbon binding is strongest and lightest but conducts heat poorly and costs more; a metal sleeve conducts heat well and can seal, but adds eddy loss and gap; bonding costs no gap but is the weakest. Selection runs on three axes: speed × gap budget × cost.

#### Dimensional chain and assembly sequence
Assembly order decides success: laminate the core → locate and bond the magnets (fixture sets the pole pitch) → cure the adhesive → magnetize → dynamic balance → fit the sleeve/binding → recheck runout and balance. Key dimensions: magnet OD runout to the journal is commonly kept around 0.05 mm (geometric tolerances may be specified per GB/T 1184-1996; the actual grade follows the drawing); the sleeve-to-magnet interference is specified with the fit system of GB/T 1800.1-2020 (something like H7/u6; the actual interference comes from a strength calculation); pole-pitch deviation directly sets back-EMF harmonics and is commonly held to the 0.1 mm order. Two temperature traps: (1) an N-grade magnet's maximum working temperature is about 80 ℃, so shrink-fitting a sleeve at 200 ℃ demagnetizes the magnet during assembly — fit the sleeve first and magnetize afterwards, or press cold; (2) the adhesive's glass-transition temperature Tg must exceed the magnet's working temperature, otherwise the bond creeps hot and the magnets slide circumferentially, drifting the pole pitch.

#### Common variants (typology)
The surface family splits into five variants by fixing method and magnet shape; the choice follows speed and gap budget:
- Bonded surface mount: magnets glued directly to the core bore, no extra radial thickness; for low-to-mid-speed servos with a tight gap; failure mode is adhesive creep and hot debonding.
- Bound surface mount: glass or carbon fiber tape wound outside, taking almost no gap; common at mid-to-high speed; failure mode is tape loosening or fiber breakage.
- Metal-sleeve surface mount: stainless steel, titanium or carbon thin-wall sleeve shrink-fitted; strongest and sealable; the cost is 0.5–1.5 mm of gap plus sleeve eddy loss.
- Inset surface mount: magnets seated in shallow core pockets with the shoulders taking centrifugal shear; good pole-pitch accuracy and fly-off resistance; the circuit gains slight salience, so Ld and Lq differ a little; used at mid speed where reliability matters.
- Segmented or full-ring magnets: circumferential segmentation cuts eddy loss and eases assembly and magnetization; a full-ring magnet removes inter-pole gaps for a more sinusoidal waveform, at the price of complex magnetizing tooling and higher cost.
Selection rule of thumb: low speed watches cost (bonding) → mid speed watches pole pitch and reliability (inset/binding) → high speed watches strength and eddy loss (sleeve/carbon binding); a tight gap budget argues against a thick sleeve.

#### How the standards are used
No dedicated structural standard exists for surface rotors; practice combines four groups:
- Fits: sleeve/magnet/core interference and clearance are specified with the ISO tolerance-code system of GB/T 1800.1-2020 — the drawing carries a fit code such as H7/u6, not a vague "tight fit".
- Geometry: magnet OD runout and coaxiality follow the unspecified geometric tolerances of GB/T 1184-1996, or are called out separately on the drawing (critical dimensions are called out, not left to default tolerances).
- Vibration: the assembled machine's vibration is evaluated per GB/T 10068-2020 《轴中心高为56mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits; a flung magnet or cracked sleeve shows up first as vibration over limit.
- Overspeed: structural strength is finally proven by an overspeed test; IEC 60034-1 《旋转电机 第1部分：额定值和性能》Rotating Electrical Machines — Part 1: Rating and Performance specifies 1.2 times the highest rated speed for 2 min (exact clause per the standard text); company specs often add margin to 1.2–1.3 times and recheck runout afterwards.
No national standard directly prescribes "surface-magnet adhesive thickness" or "sleeve interference"; those are company design rules and must not be attributed to a standard.

#### Failure modes and field criteria
- Magnet fly-off / sleeve cracking: machine vibration exceeds the GB/T 10068-2020 limit (vibration velocity r.m.s. beyond the limit), and stripping shows sleeve cracks or displaced magnets; the criterion is OD runout after the overspeed test growing more than 0.05 mm from initial, or a visible crack, and the part is rejected.
- Sleeve eddy overheating: the sleeve turns blue/black, no-load loss runs above a comparable interior design, and infrared checks show the sleeve clearly hotter than the core; the criterion is excess no-load current/loss plus discoloration on strip-down.
- Adhesive creep: after long hot running the pole pitch drifts, back-EMF harmonics (5th, 7th) grow and torque ripple rises; the criterion is pole-pitch deviation beyond the 0.1 mm order or visible adhesive slip.
- Magnet cracking: from thermal shock or excessive interference, showing as low-flux bands along pole edges on a flux scan; the criterion follows the crack criterion in [[temperature-effects-on-magnets|Temperature Effects on Magnets]] (replace when a crack exceeds 10% of the magnet edge length or runs through the thickness).

Boundary: this card covers only the surface topology's structure, dimensional chain, assembly sequence and failure criteria; fixing detail belongs to [[magnet-retention-methods]], the interior comparison to [[interior-pm-rotor-structure]], skew and segmentation to [[rotor-skew-and-segmentation]], and balancing to [[rotor-balancing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section view: radial section of a surface-mounted rotor, from centre outward — shaft, core with diagonal hatching, four hatched arc magnet tiles (alternating N/S with gaps between poles), a thin green sleeve, and the air gap as the outermost dashed circle; the note stresses Ld ≈ Lq with no salience">
  <defs>
    <pattern id="h-core" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="0.8"/>
    </pattern>
    <pattern id="h-n" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--orange)" stroke-width="1.1"/>
    </pattern>
    <pattern id="h-s" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--purple)" stroke-width="1.1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="150" cy="112" r="71" fill="none" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <circle cx="150" cy="112" r="54" fill="url(#h-core)" stroke="var(--text-2)" stroke-width="1.3"/>
    <path d="M203.7 117.6 L213.6 118.7 A64 64 0 0 1 156.7 175.6 L155.6 165.7 A54 54 0 0 0 203.7 117.6 Z" fill="url(#h-n)" stroke="var(--text-2)" stroke-width="1.3"/>
    <path d="M144.4 165.7 L143.3 175.6 A64 64 0 0 1 86.4 118.7 L96.3 117.6 A54 54 0 0 0 144.4 165.7 Z" fill="url(#h-s)" stroke="var(--text-2)" stroke-width="1.3"/>
    <path d="M96.3 106.4 L86.4 105.3 A64 64 0 0 1 143.3 48.4 L144.4 58.3 A54 54 0 0 0 96.3 106.4 Z" fill="url(#h-n)" stroke="var(--text-2)" stroke-width="1.3"/>
    <path d="M155.6 58.3 L156.7 48.4 A64 64 0 0 1 213.6 105.3 L203.7 106.4 A54 54 0 0 0 155.6 58.3 Z" fill="url(#h-s)" stroke="var(--text-2)" stroke-width="1.3"/>
    <path d="M217 112 A67 67 0 1 0 83 112 A67 67 0 1 0 217 112 Z M214 112 A64 64 0 1 0 86 112 A64 64 0 1 0 214 112 Z" fill="var(--green)" fill-opacity="0.28" stroke="var(--green)" stroke-width="1.4"/>
    <circle cx="150" cy="112" r="18" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/>
    <path d="M126 112 H138 M162 112 H174 M150 88 V100 M150 124 V136" stroke="var(--text-3)" stroke-width="0.9"/>
    <text x="20" y="112" fill="var(--text-2)">Core</text>
    <line x1="52" y1="112" x2="108" y2="112" stroke="var(--text-3)" stroke-width="1"/>
    <text x="252" y="166" fill="var(--text)">Magnet tiles (N/S)</text>
    <line x1="250" y1="160" x2="196" y2="155" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="252" y="120" fill="var(--green)">Sleeve</text>
    <line x1="250" y1="124" x2="211" y2="139" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="252" y="90" fill="var(--text-2)">Air gap</text>
    <line x1="250" y1="94" x2="216" y2="84" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="72" y="24" fill="var(--text-3)">Pole gap</text>
    <line x1="86" y1="28" x2="147" y2="50" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="150" y="214" font-size="12" text-anchor="middle" fill="var(--text-3)">Ld ≈ Lq, no salience</text>
  </g>
</svg>
```

### 一句话
Tile magnets on the bore, binding outside, air gap outermost.

### 使用场景
**什么时候用**
- Sizing servos or mid-speed machines: is surface enough
- Clarifying the electromagnetic differences against interior
- Discussing high-speed magnet-fixing strength schemes

**什么时候不用**
- Automotive drives (speed + field weakening) — look at interior
- Designing V-shaped magnetic circuits — interior's territory
- Magnet material selection — back to the magnet physics chain

### 主线位置
当前: 3
标题: 拆解部件
说明: First stop of the structure chain: the simplest topology and its boundary

1. Know the structure —— tile magnets on the bore, binding outside
2. Keep the signature —— Ld≈Lq, no reluctance torque, low inductance
3. Keep the fixings —— bonding, binding, sleeve, upgrading with speed
4. Draw the boundary —— high speed or salience sends you to interior

### 容易混淆
- vs **Interior rotor**：surface is outside, simple, non-salient; interior is buried, strong and salient — the classic rival pair.
- vs **Sleeve and gap**：the sleeve occupies radial space and enlarges the effective gap — its strength is not free, it is paid in gap.
- vs **Surface vs inset**：glued on the surface versus seated in shallow pockets are two variants; inset fixes better with a slight path shift — both belong to the surface family.

### 选择题
For a high-speed spindle motor (tens of thousands of r/min) demanding structural reliability, the surface topology's biggest shortcoming is?
- A. Low magnet utilization
- B. The fixing (binding/sleeve) carries high-speed centrifugal load, and field weakening is weak
- C. It cannot be made multi-pole
- D. It is always costlier
答案: B
解析: At speed the fixing structure is the strength bottleneck, and magnets facing the gap weaken d-axis field weakening; pole count and cost are not the fundamental issues.

### 接下来学什么
- [[interior-pm-rotor-structure]] —— interior's costs and gains side by side
- [[magnet-retention-methods]] —— the details and criteria of each fixing

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 1800.1-2020 《产品几何技术规范(GPS) 线性尺寸公差ISO代号体系 第1部分：公差、偏差和配合的基础》Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: Standardization Administration of China, 2020 (fit codes for sleeve/magnet interference and clearance)
- GB/T 1184-1996 《形状和位置公差 未注公差值》Geometrical Tolerances — Unspecified Tolerances of Form and Position: State Bureau of Technical Supervision, 1996 (basis for unspecified geometric tolerances such as magnet OD runout)
- GB/T 10068-2020 《轴中心高为56mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: Standardization Administration of China, 2020 (machine vibration evaluation and the criterion for a flung magnet or cracked sleeve)
- IEC 60034-1 《旋转电机 第1部分：额定值和性能》Rotating Electrical Machines — Part 1: Rating and Performance: International Electrotechnical Commission (overspeed test at 1.2 times the highest rated speed for 2 min; version year not verified, number and title only)
