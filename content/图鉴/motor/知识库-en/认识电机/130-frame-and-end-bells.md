## 130. Frame and End Bells

- id: `frame-and-end-bells`
- 主题: `t1`

### 你可能会说

> The frame and end bells look like "just two iron shells", yet their tolerance and fit requirements are far stricter than expected — what do these two actually carry?

### 是什么
The frame and end bells are the skeleton pair: the frame grips the stator, carries mounting reactions and sheds heat, while the end bells seal both ends and support the shaft system in their bearing chambers — support, protection, cooling and locating all at once.

### 别名
Housing and bells、Motor housing set、Frame-bell pair、Shell assembly

### 正文分点
#### The frame: home of the stator
The frame bore mates with the stator core OD by press or shrink fit; cooling fins enlarge the outer surface, and feet or a flange hand reaction forces to the foundation. Cast iron gives stiffness, die-cast aluminum saves weight, welded steel serves large machines.
The frame is not a mere "shell" but the only load path between stator and foundation: tangential electromagnetic force in the air gap becomes a torque reaction in the stator core, crosses the press-fit surface into the frame wall, and splits into two feet or one flange. Any looseness or crack on that path eventually shows up as vibration, temperature rise or an off-center air gap — never as an electrical symptom.
#### The end bells: home of the bearings
Each bell's bearing chamber (bore) carries the bearing outer ring, and its outer spigot centers into the frame; the drive-end bell adds the shaft-extension opening and oil seal. The bell's flatness and bearing-chamber concentricity directly set shaft alignment quality.
A bell is also one link of the axial dimension chain: its shoulder (or a separate bearing cap) sets the bearing outer ring's axial position. If the shoulder face runout is out of tolerance, bearing clearance is either crushed or opened up — the bell is a stop block on the locating chain, not a cover plate.
#### Where two fit chains meet
The spigot chain: frame spigot ↔ bell spigot, setting rotor-stator concentricity; the bearing chain: bell chamber ↔ bearing outer ring, setting bearing clearance and preload — both chains meet on the bell, the concentricity hub of the machine.
Take a φ100 spigot: frame bore H7 (+0.035/0) against bell flange h6 (0/−0.022) gives 0–0.057 mm clearance (standard tolerance-zone values per GB/T 1800.1-2020). Concentricity is not one of the five unspecified-tolerance categories of GB/T 1184-1996, so it must be called out on the drawing. The bearing chamber uses φ80 H7 (+0.030/0) against the 6208 bearing OD of φ80 (GB/T 276-2013). Both are "micron-class bore/shaft fits", and the clearance size decides how far the bell can drift and how much extra radial load the bearing takes.
#### Cooling and protection
Cooling fins, water jackets or natural cooling belong to the frame; the ingress protection (IP) rating is achieved jointly by frame, bells and terminal box seals. Skeleton distortion drags the air gap off-center and loads bearings unevenly — why these parts tolerate no sloppiness. Fit tolerances deep-dive in [[spigot-fit-frame-end-bell|Spigot Fit: Frame and End Bell]].
In a totally enclosed fan-cooled machine (IC411) nearly all heat travels winding → core → frame → fins → air, so dust-clogged fins add a layer of thermal resistance to the whole machine. IP ratings follow GB/T 4942-2021, Classification of Degrees of Protection Provided by Enclosures (IP Code): IP55 means first digit 5 (dust-protected) plus second digit 5 (jet-proof), not "hermetically sealed". The frame-to-bell joint and the shaft oil seal therefore sit on the same protection chain; watching only the terminal box is not enough.
#### Key dimensions and tolerances
The frame number is the shaft centre height: a 132 frame has H = 132 mm (the same convention in GB/T 4772.1-2025 and IEC 60072-1:2022). Foot hole spacing, shaft extension diameter and length, and flange spigot and hole circles all follow GB/T 4772.1-2025, Rotating electrical machines — Dimensions and output series — Part 1: Frame numbers 56 to 400 and flange numbers 55 to 1080; when selecting, match the frame number first, then the mounting arrangement. Medium-small frames usually run 8–15 mm wall thickness, thin-wall bells 5–8 mm (typical values, varying with size and maker). Unspecified straightness, flatness, perpendicularity, symmetry and circular runout fall back on GB/T 1184-1996, but foot-hole position and spigot concentricity must be called out separately — unspecified tolerances do not cover them.
#### Common variants (typology)
The family splits along three axes; fix "where it mounts" first, then "what it is made of":
- By mounting interface: foot (B3), large flange (B5), small flange (B14), foot plus flange (B35); code meanings per GB/T 997-2022. Foot types hand the overturning moment to the foundation; flange types push it into the bell, so flange bells are usually thicker with stronger bolts.
- By frame material: cast iron HT200/HT250 (GB/T 9439-2023; HT200 single-cast test bar ≥200 MPa tensile) is stiff, well damped and cheap but heavy; die-cast aluminum (GB/T 15114-2023) is light and conducts heat well for high volume, but has lower modulus and needs inserts or thicker bosses at threads; welded steel plate suits large frames and one-offs, with welds as the fatigue weak point.
- By bell construction: one-piece bells (chamber cast into the bell) have fewer parts and a short concentricity chain; split bells with a separate bearing cap ease bearing service and allow axial-gap adjustment at the cost of one more interface; flange bells integrate the mounting flange and are common on vertical pump motors.
When not to choose: split bells for frequent bearing service; cast iron for shock loads and damping; welded steel for prototypes, one-offs and large frames; die-cast aluminum for small batches that still need low weight.
#### Failure modes and field criteria
- Frame cracks: usually start at foot roots, lifting-lug seats or terminal-box boss roots; the criterion is a load-bearing crack through the wall — scrap it, do not weld-repair, because welding a thin wall adds fresh stress concentration.
- Spigot nicks or wear: a high spot de-centers the bell; on teardown check whether the spigot contact print is uniform around the circumference. Vibration is assessed to GB/T 10068-2020 and fails if it exceeds the limit (limits tabulated by frame size and mounting).
- Poor foot contact: if a 0.05 mm feeler gauge enters between foot and foundation, re-level (typical assembly requirement); forcing the bolts down distorts the frame and skews the air gap.
- Clogged fins: winding temperature rises year after year at the same duty while electrical data stay normal; judge by the margin left against GB/T 755-2025 limits (resistance method: class B 80 K, class F 105 K, class H 125 K) — it should drop clearly after cleaning.
- Stator core spinning: insufficient press fit lets the core slip in the frame under load; teardown shows sliding marks on the fit surface plus abnormal noise — only re-pressing or replacing the frame helps; more bolt torque cannot.
#### How to use the standards
GB/T 4772.1-2025 governs frame numbers and mounting-interface dimensions; GB/T 997-2022 the mounting-arrangement codes; GB/T 4942-2021 the IP grades; GB/T 755-2025 the temperature-rise limits; GB/T 9439-2023 and GB/T 15114-2023 the cast-iron and die-cast grades and acceptance; GB/T 1800.1-2020 the fit designations; GB/T 1184-1996 the unspecified geometric tolerances. Judging temperature rise with an IP standard, or covering concentricity with unspecified tolerances, is using a clause in the wrong place.

Boundary: this card covers only the four duties of the frame and bells, the two fit chains and the field criteria; the 124 exploded view gives part count and assembly order only, 126/128 cover the stator and rotor assemblies themselves, and 138 threads the whole-machine fit network; spigot grades and thermal growth belong to [[spigot-fit-frame-end-bell]], frame and bell structure details to t6 cards [[motor-frame]] and [[end-bell]], casting and die-casting processes to t7, and IP testing to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Transverse section of the frame and an end bell, cut perpendicular to the shaft axis at the spigot plane and viewed toward the frame: frame wall, bell plate and bearing outer ring are solid parts shown with three different hatch directions; the centre circle is the shaft, seven cooling fins sit outside, and the spigot fit and bearing chamber form two concentric fits.">
  <defs>
    <pattern id="h130e-frame" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-4)" stroke-width="1.2"/>
    </pattern>
    <pattern id="h130e-bell" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1.1"/>
    </pattern>
    <pattern id="h130e-ringA" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h130e-ringB" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
      <line x1="0" y1="0" x2="6" y2="0" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="h130e-shaft" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="var(--gray-4)" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <g stroke="var(--gray-5)" stroke-width="6" stroke-linecap="butt">
      <line x1="200" y1="16" x2="200" y2="4"/>
      <line x1="259.4" y1="40.6" x2="267.9" y2="32.1"/>
      <line x1="284" y1="100" x2="296" y2="100"/>
      <line x1="259.4" y1="159.4" x2="267.9" y2="167.9"/>
      <line x1="116" y1="100" x2="104" y2="100"/>
      <line x1="140.6" y1="40.6" x2="132.1" y2="32.1"/>
      <line x1="140.6" y1="159.4" x2="132.1" y2="167.9"/>
    </g>
    <circle cx="200" cy="100" r="84" fill="url(#h130e-frame)" stroke="var(--gray-4)" stroke-width="2.4"/>
    <circle cx="200" cy="100" r="72" fill="url(#h130e-bell)" stroke="var(--text-2)" stroke-width="2.6"/>
    <g fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4">
      <circle cx="238.2" cy="61.8" r="3.5"/>
      <circle cx="161.8" cy="61.8" r="3.5"/>
      <circle cx="161.8" cy="138.2" r="3.5"/>
      <circle cx="238.2" cy="138.2" r="3.5"/>
    </g>
    <circle cx="200" cy="100" r="36" fill="url(#h130e-ringB)" stroke="var(--gray-4)" stroke-width="2.2"/>
    <circle cx="200" cy="100" r="27" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <g fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1.1">
      <circle cx="224" cy="100" r="3"/>
      <circle cx="218.8" cy="81.6" r="3"/>
      <circle cx="204.1" cy="68.3" r="3"/>
      <circle cx="185.9" cy="68.3" r="3"/>
      <circle cx="171.2" cy="81.6" r="3"/>
      <circle cx="171.2" cy="118.4" r="3"/>
      <circle cx="185.9" cy="131.7" r="3"/>
      <circle cx="204.1" cy="131.7" r="3"/>
      <circle cx="218.8" cy="118.4" r="3"/>
    </g>
    <circle cx="200" cy="100" r="21" fill="url(#h130e-ringA)" stroke="var(--gray-4)" stroke-width="1.8"/>
    <circle cx="200" cy="100" r="13" fill="url(#h130e-shaft)" stroke="var(--text-2)" stroke-width="2.2"/>
    <g fill="url(#h130e-frame)" stroke="var(--gray-4)" stroke-width="2.2">
      <rect x="176" y="181" width="20" height="15"/>
      <rect x="204" y="181" width="20" height="15"/>
    </g>
    <circle cx="200" cy="100" r="84" fill="none" stroke="var(--gray-4)" stroke-width="2.4"/>
    <line x1="166" y1="197" x2="234" y2="197" stroke="var(--gray-5)" stroke-width="1.4"/>
    <g stroke="var(--gray-5)" stroke-width="0.9" stroke-dasharray="12 3 2 3">
      <line x1="96" y1="100" x2="304" y2="100"/>
      <line x1="200" y1="2" x2="200" y2="198"/>
    </g>
    <text x="14" y="20">Frame wall</text>
    <line x1="50" y1="24" x2="148" y2="40" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="30">End bell</text>
    <line x1="330" y1="34" x2="248" y2="50" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="240" y="180">Bearing bore</text>
    <line x1="236" y1="176" x2="230" y2="130" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="100" y="176">Foot</text>
    <line x1="130" y1="176" x2="180" y2="188" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="286" y="202">Spigot fit</text>
    <line x1="282" y1="198" x2="250" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="14" y="220" font-size="12" fill="var(--text-3)">Transverse section: cut hatching, concentric circles</text>
  </g>
</svg>
```

### 一句话
Frame grips the stator; spigot-centered bells carry the shaft.

### 使用场景
**什么时候用**
- Reading drawings: the meaning behind spigot and bearing-chamber fits
- Tracing skeleton distortion when heating or vibration runs high
- Comparing cast-iron, aluminum and steel-frame options

**什么时候不用**
- Spigot tolerance grades and callouts — go into [[spigot-fit-frame-end-bell|Spigot Fit]] and t6
- Pure electromagnetic performance — skeleton parts play no EM role
- Special cooling details (water jackets, forced air) — the t6 cooling card

### 主线位置
当前: 1
标题: Know the machine
说明: Fourth machine card: the skeleton pair's four duties, planting the hook for t6's fits and tolerances

1. Meet the frame —— grips the stator, carries fins, takes mounting forces
2. Meet the bells —— cradle bearings, carry spigots, seal the ends
3. Thread two chains —— spigot chain and bearing chain meet on the bell
4. Know the consequence —— skeleton distortion means off-center gaps and loaded bearings

### 容易混淆
- vs **Housing (loose term)**：colloquially "housing" may mean only the outer shell; the frame is a load-bearing part press-fitted to the stator.
- vs **Fan cowl**：a cowl only covers the fan, carrying nothing; end bells house bearings and define spigots — load-bearing parts.
- vs **Stator core**：the core is pressed inside as the "content"; the frame is the "container", joined through interference and dowels.

### 选择题
A motor shows rising bearing temperature and vibration harmonics of the rotation frequency; inspection finds the end-bell spigot fit into the frame too loose. What is the soundest mechanism?
- A. The bell is too heavy
- B. A loose spigot de-centers the bell from the frame, loading the bearing with extra radial force
- C. Too few cooling fins
- D. Rotor magnet demagnetization
答案: B
解析: The spigot's job is concentric location; a loose fit lets the bearing chamber drift off the frame centerline, the bearing takes extra radial load, and temperature and vibration climb.

### 接下来学什么
- [[bearings-and-shaft-system]] —— what the shaft system cradled by the bells looks like
- [[spigot-fit-frame-end-bell]] —— t6 works the spigot tolerances through
- [[motor-frame]] —— the t6 frame card: cooling and mounting details

### 来源
- IEC 60072-1:2022《旋转电机尺寸和输出功率等级 第1部分：机座号 56–400 和凸缘号 55–1080》Dimensions and Output Series for Rotating Electrical Machines - Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080: International Electrotechnical Commission, 2022
- GB/T 997-2008《旋转电机结构型式、安装型式及接线盒位置的分类(IM代码)》Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code) for Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 4772.1-2025《旋转电机 尺寸和输出功率等级 第1部分：机座号 56～400 和凸缘号 55～1080》Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080: Standardization Administration of China, 2025
- GB/T 997-2022《旋转电机结构型式、安装型式及接线盒位置的分类(IM代码)》Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code) for Rotating Electrical Machines: Standardization Administration of China, 2022 (supersedes GB/T 997-2008)
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Classification of Degrees of Protection Provided by Enclosures (IP Code) for Rotating Electrical Machines: Standardization Administration of China, 2021
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025
- GB/T 1800.1-2020《产品几何技术规范(GPS) 线性尺寸公差ISO代号体系 第1部分：公差、偏差和配合的基础》Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: Standardization Administration of China, 2020
- GB/T 1184-1996《形状和位置公差 未注公差值》Geometrical Tolerances — Unspecified Tolerance Values: State Bureau of Technical Supervision, 1996
- GB/T 9439-2023《灰铸铁件》Grey Iron Castings: Standardization Administration of China, 2023 (supersedes GB/T 9439-2010)
- GB/T 15114-2023《铝合金压铸件》Aluminium Alloy Die Castings: Standardization Administration of China, 2023
- GB/T 10068-2020《轴中心高为56mm及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits of Vibration: Standardization Administration of China, 2020
- GB/T 276-2013《滚动轴承 深沟球轴承 外形尺寸》Rolling Bearings — Deep Groove Ball Bearings — Boundary Dimensions: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013
