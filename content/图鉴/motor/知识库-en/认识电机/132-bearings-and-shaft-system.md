## 132. Bearings and Shaft System

- id: `bearings-and-shaft-system`
- 主题: `t1`

### 你可能会说

> Eight of ten repair tickets say bearings — how does such a small, common part top the motor failure list?

### 是什么
The bearing and shaft system is the kit that "supports rotation and locates the magnetic path": deep-groove ball bearings as the workhorse, one end axially fixed and the other free to float, hanging the rotor on two coaxial lines so the air gap stays even and the magnetic system never rubs its cage.

### 别名
Bearing system、Shaft-line assembly、Bearing-shaft kit、Rotating support system

### 正文分点
#### Bearings: the busiest friction pair in the machine
Deep-groove ball bearings take radial and moderate axial load; angular-contact or cylindrical roller bearings serve heavy or high-speed duty. They carry the rotor weight, magnetic pull and unbalance forces — the only continuously rolling friction interface in the motor, where lubrication and temperature rise set the lifetime.
Bearings are a small slice of machine cost yet carry 100% of the rotating support. Their life is not counted in years but capped by grease life and cleanliness: once the grease hardens, emulsifies or drains away, a raceway can go from mirror finish to pitting within a few hundred hours. In machine design the bearing is therefore not "pick a part number and fit it" but "settle a lubrication and sealing scheme, then pick a bearing that survives inside it".
#### The fixed end and the floating end
The classic arrangement is "one fixed, one floating": the drive-end bearing is axially clamped (inner ring against the shaft shoulder, outer ring held by the bell), locking the rotor's axial position; the non-drive-end bearing may slide axially, absorbing thermal growth — swap the roles and you either preload the bearings to death or let the rotor wander.
Take a 400 mm steel shaft with a coefficient of linear expansion of about 11×10⁻⁶/℃: at a 40 K temperature rise the growth is 400×11×10⁻⁶×40 ≈ 0.18 mm. The floating end must offer at least that order of axial travel (a cylindrical roller bearing used as the floating end commonly keeps 0.5–1 mm of axial gap to the bell; the exact value varies with maker and frame size). Clamp both ends and this 0.18 mm becomes axial preload, sending bearing temperature up fast; jam the floating end and the shaft bows, leaving axial indentations on the outer-ring raceway and a distorted cage.
#### How the shaft system ties to the magnetic circuit
Bearing clearance and wear let the rotor drift radially, the air gap turns uneven, one-sided magnetic pull grows and loads the bearings further — a positive feedback loop: "worn bearings → off-center gap → stronger pull → worse bearings" is the classic degradation chain.
In magnitude terms, gap eccentricity lifts one-sided pull quickly: at an eccentricity of 10% of the air gap, the one-sided pull can reach several times the rotor weight (order-of-magnitude indication, varying with electromagnetic design and saturation). That is why bearing wear often shows up as vibration and noise before any electrical parameter degrades.
#### Why failure tops the list
Poor lubrication, contamination and water ingress, electric current discharging through the oil film (electrical erosion), and assembly damage — four families cover most bearing failures. Lifetime follows the load spectrum (L10: the life that 90% of a bearing lot reaches); sizing and checking live in [[bearing-life-design|Bearing Life Check]] and t6.
The four causes leave four distinguishable traces: poor lubrication shows a polished raceway and hardened, oil-bleeding grease; contamination shows grit imprints and bruising between ball and raceway; electrical erosion shows evenly spaced washboarding; assembly damage shows raceway indentations matching the ball pitch. The trace shape tells you whether the responsibility lies with the grease, the seal, the drive, or the previous assembly step.
#### Key dimensions and fits
Take a 6208: bore d=40 mm, outside diameter D=80 mm, width B=18 mm (GB/T 276-2013, Rolling Bearings — Deep Groove Ball Bearings — Boundary Dimensions). The inner ring mates with a φ40 k6 shaft (+0.018/+0.002) and the outer ring with a φ80 H7 bearing chamber (+0.030/0); tolerance-zone values per GB/T 1800.1-2020. The basic rule is "rotating ring tight, stationary ring free": the inner ring turns with the shaft, so a tight fit stops it creeping on the shaft (inner-ring spin); the outer ring must be free enough to creep axially in the chamber or to be serviced, so an interference-free fit is chosen. Fit grades follow GB/T 275-2015, Rolling Bearings — Fits, not an H7/k6 picked at will.
Radial clearance is banded by bore diameter; the C0 clearance for a 6208 sits on the order of a few to twenty micrometres (exact values from the tables of GB/T 4604.1-2012, Rolling Bearings — Internal Clearance — Part 1: Radial Internal Clearance for Radial Bearings). Too little clearance and the bearing seizes as it warms; too much and the rotor's radial play adds straight onto gap eccentricity. Bearing dimensional and running accuracy comes from the GB/T 307.1-2017 tolerance classes (P0/P6/P5); match the class to the duty, not higher-is-better.
#### Lubrication and speed
The lubrication method follows the dn value: d = bearing bore (mm), n = speed (r/min). Grease lubrication of deep-groove ball bearings tops out around dn 0.3×10⁶–0.5×10⁶ mm·r/min (typical values, varying with maker and grease); beyond that switch to oil or circulating oil, or the grease is sheared and overheated in the raceway. Grease fill is usually 1/3–1/2 of the bearing cavity (typical assembly value; filling it solid just churns and overheats, and grease escapes); re-greasing intervals follow the maker's instructions and duty temperature, shortened for hot or dusty sites.
#### Assembly sequence and field criteria
Sequence: press the locating-end bearing first (force only on the fitted ring, never through the rolling elements) → mount rotor and bell → fit the floating end with its axial travel left in place → tighten bell bolts diagonally and evenly. Induction or oil heating of the inner ring commonly uses 80–100 ℃ (typical; follow maker instructions) — never an open flame.
Field criteria: after assembly the shaft must turn freely by hand without binding; pushing and pulling the floating end should show 0.2–1 mm of travel (typical); verify axial clearance with a feeler gauge or lead-wire squash; at run-up compare outer-ring temperatures between sister machines — the one clearly hotter needs investigation.
#### Common variants (typology)
Three axial arrangements: one fixed one floating (most common; cheap and tolerant of thermal growth), fixed at both ends (short shafts or paired angular-contact bearings under preload; stiff, but growth has nowhere to go), and cross-located (each end limits one direction, used for two-way axial load). Bearing type follows load: deep groove (the workhorse, radial plus moderate axial), paired angular contact (DB/DF/DT, preloaded, more axial capacity), cylindrical roller (heavy radial), tapered roller (combined radial and axial; gearboxes and wheel ends). Lubrication splits into grease (maintenance-free, small-medium low speed) and oil (high speed, high power, circulating cooling). Sealing splits into open (relies on the bell oil seal, can be re-greased) and shielded/sealed (ZZ/2RS, maintenance-free but not re-greasable); where shaft voltage is a risk, add insulated bearings (ceramic-coated outer ring) or an insulated bell.
When not to choose: oil rather than grease for high speed that needs heat removal; open rather than sealed when periodic re-greasing is required; rollers rather than balls under frequent reversing and shock; never plain bearings when shaft voltage is high — use insulated ones.
#### Failure modes and field criteria
- Temperature: an outer-ring temperature above 95 ℃ is an industry rule of thumb (not a GB/T limit; follow the maker's manual); comparing sister machines is more reliable — a steadily widening difference is abnormal.
- Electrical erosion: evenly spaced washboarding on the raceway, black grease with metal debris; the criterion is that the spacing matches the rotational or switching frequency — the root cause is shaft voltage and drive common-mode voltage, not the bearing.
- Floating end not floating: one bearing runs clearly hotter than the other; teardown shows axial indentations on the outer-ring face or a distorted cage — thermal growth was clamped.
- Lubrication failure: hardened, oil-bleeding grease and a polished raceway — over- or under-greasing, or sustained high temperature.
- Fatigue spalling: raceway pitting grows into spalls; the vibration spectrum shows outer/inner-ring pass frequencies (BPFO/BPFI) and harmonics; judge whole-machine vibration against GB/T 10068-2020, Mechanical Vibration of Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits of Vibration.
- Assembly bruising: raceway indentations one-for-one with ball pitch — installation damage, not end of life; replace the bearing and review the assembly process.
#### How to use the standards
GB/T 276-2013 governs boundary dimensions (choose d/D/B first); GB/T 275-2015 the fit grades; GB/T 4604.1-2012 the clearance; GB/T 6391-2010 the dynamic load rating and L10 life calculation; GB/T 307.1-2017 the bearing's own tolerances and accuracy classes; GB/T 10068-2020 the whole-machine vibration limits. Common misuse: citing GB/T 307.1 tolerances in place of a fit selection (those are the bearing's manufacturing tolerances, not the shaft/housing zones), or using the life formula to judge a machine that is already running hot (life is a design measure, heat is a field measure).

Boundary: this card covers only the one-fixed-one-floating arrangement, the order of magnitude of key fits and clearance, the lubrication/speed envelope and the field criteria; the 124 exploded view gives part count and assembly order only, 128 covers the rotor assembly itself, and 138 threads the whole-machine fit network (radial chain, axial chain, interference); fit grades and clearance calculation in depth belong to [[bearing-fits-inner-outer]] and t6, life checking to [[bearing-life-design]], and electrical erosion and failure-scar reading to [[bearing-failure-analysis]] and t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Upper-half longitudinal section of the bearing and shaft system, cut along the axis: two bearings on one shaft; the left outer ring is clamped from both sides by the end bell and locks the rotor axially, while the right outer ring keeps an axial gap to the bell so it can float and absorb thermal growth.">
  <defs>
    <pattern id="p132e-bell" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1.1"/>
    </pattern>
    <pattern id="p132e-outer" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
      <line x1="0" y1="0" x2="6" y2="0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="p132e-inner" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="p132e-shaft" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="var(--gray-4)" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <rect x="40" y="162" width="320" height="20" fill="url(#p132e-shaft)" stroke="var(--text-2)" stroke-width="2"/>
    <g fill="url(#p132e-bell)" stroke="var(--gray-4)" stroke-width="2">
      <rect x="58" y="108" width="72" height="32"/>
      <rect x="74" y="140" width="10" height="22"/>
      <rect x="116" y="140" width="10" height="22"/>
    </g>
    <rect x="84" y="142" width="32" height="6" fill="url(#p132e-outer)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="86" y="156" width="28" height="6" fill="url(#p132e-inner)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <circle cx="100" cy="152" r="4.6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.6"/>
    <g fill="url(#p132e-bell)" stroke="var(--gray-4)" stroke-width="2">
      <rect x="270" y="108" width="72" height="32"/>
      <rect x="270" y="140" width="8" height="22"/>
      <rect x="318" y="140" width="8" height="22"/>
    </g>
    <rect x="284" y="142" width="32" height="6" fill="url(#p132e-outer)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="286" y="156" width="28" height="6" fill="url(#p132e-inner)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <circle cx="300" cy="152" r="4.6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="278" y="142" width="6" height="6" fill="var(--orange)"/>
    <rect x="316" y="142" width="2" height="6" fill="var(--orange)"/>
    <line x1="26" y1="182" x2="374" y2="182" stroke="var(--gray-5)" stroke-width="1" stroke-dasharray="12 3 2 3"/>
    <text x="20" y="198">Shaft</text>
    <line x1="40" y1="192" x2="50" y2="176" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="30" y="104">End bell</text>
    <line x1="62" y1="108" x2="68" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="150" y="88">Fixed end (ring clamped)</text>
    <line x1="160" y1="92" x2="124" y2="148" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="260" y="104">Floating end (gap)</text>
    <line x1="330" y1="108" x2="322" y2="146" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="60" y="198">Rolling element</text>
    <line x1="100" y1="184" x2="101" y2="157" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="14" y="220" font-size="12" fill="var(--text-3)">Upper half section: clamps one end, gap at the other</text>
  </g>
</svg>
```

### 一句话
One end clamped, one end free to absorb thermal growth.

### 使用场景
**什么时候用**
- Reading machine drawings to grasp the "one fixed, one floating" logic and axial locating
- Building the system picture before hunting bearing heating, noise or electrical erosion
- Getting concepts straight before choosing among ball, angular-contact and roller bearings

**什么时候不用**
- Load calculation and L10 lifetime — go straight to [[bearing-life-design|Bearing Life Check]]
- Tolerance and fit selection — the t6 [[bearing-fits-inner-outer|Bearing Fits]] card
- Reading failure scars — the t9 bearing failure analysis card

### 主线位置
当前: 1
标题: Know the machine
说明: Fifth machine card: the framework of "supporting rotation and locating the magnetic path" — the most-broken item on the list

1. Meet the bearing —— radial support, some axial, lubrication is life
2. Learn the arrangement —— one fixed one floating, locating versus sliding
3. Tie to the circuit —— bearing condition decides air-gap evenness
4. Know the failures —— lubrication, contamination, current, assembly

### 容易混淆
- vs **The bearing itself (a catalog part)**：the bearing is a purchased standard; the "shaft system" is bearings plus shaft, shoulders and bell chambers — analyze failures at system level.
- vs **Plain (journal) bearings**：large or special machines use sleeve bearings; small and medium motors default to rolling bearings, and this card follows the rolling line.
- vs **Coupling alignment**：alignment is the axis relation between motor and load; shaft-system alignment is concentricity inside the machine — two different matters.

### 选择题
A motor has both bearings installed clamped as "fixed ends"; after running it hums and runs hot. What is the most likely cause?
- A. The shaft is too short
- B. Thermal growth has nowhere to go — the two bearings squeeze each other, preload far too high
- C. Too much grease
- D. Magnets too strong
答案: B
解析: The one-fixed-one-floating rule exists to free thermal growth; clamping both ends turns elongation into axial squeeze, abnormal preload, then heat and noise.

### 接下来学什么
- [[terminal-box-and-leads]] —— switch to the electrical port: how windings connect out
- [[bearing-and-shaft-system]] —— the t6 shaft card covers arrangement and failure details
- [[rotor-balancing]] —— how the rotor side pushes unbalance down, in t5

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines", 5.1 Structure and Operating States of Three-Phase Induction Machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 307.1-2017《滚动轴承 向心轴承 产品几何技术规范(GPS)和公差值》Rolling Bearings - Radial Bearings - Geometrical Product Specifications (GPS) and Tolerance Values: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017
- GB/T 276-2013《滚动轴承 深沟球轴承 外形尺寸》Rolling Bearings — Deep Groove Ball Bearings — Boundary Dimensions: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013
- GB/T 275-2015《滚动轴承 配合》Rolling Bearings — Fits: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2015
- GB/T 4604.1-2012《滚动轴承 游隙 第1部分：向心轴承的径向游隙》Rolling Bearings — Internal Clearance — Part 1: Radial Internal Clearance for Radial Bearings: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2012
- GB/T 6391-2010《滚动轴承 额定动载荷和额定寿命》Rolling Bearings — Dynamic Load Ratings and Rating Life: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2010
- GB/T 1800.1-2020《产品几何技术规范(GPS) 线性尺寸公差ISO代号体系 第1部分：公差、偏差和配合的基础》Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 10068-2020《轴中心高为56mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits of Vibration: State Administration for Market Regulation and Standardization Administration of China, 2020
