## 112. Synchronous Reluctance Motor

- id: `synchronous-reluctance-motor`
- 主题: `t1`

### 你可能会说

> The customer specifies a rotor without a single magnet — with no magnets, what does a synchronous motor push with?

### 是什么
A synchronous reluctance motor (SynRM, a magnet-free rotor that runs synchronously on reluctance torque) has flux barriers cut into its rotor core so the direct- and quadrature-axis magnetic paths differ; the stator current's asymmetric field pulls the rotor toward the easiest magnetic direction, keeping it in step with the rotating field.

### 别名
SyncRM、Reluctance synchronous motor、Magnet-free synchronous motor、Synchronous reluctance machine

### 正文分点
#### Where reluctance torque comes from: iron takes the easiest path
Put a piece of iron in a magnetic field and it turns to the direction through which flux passes most easily — flux prefers iron over air, so the iron seeks the position of least reluctance (the concept itself belongs to [[reluctance-torque]]). A SynRM turns that passive tendency into torque: along the direct axis (d-axis) the rotor is continuous laminated iron, while along the quadrature axis (q-axis) it is cut by multilayer air barriers, so the d-axis inductance Ld is large and the q-axis inductance Lq is small. The saliency ratio Ld/Lq is this machine's entire capital. The stator carries three-phase sinusoidal currents that produce a rotating field, and the rotor is pulled to a flux-easy position and then follows it at synchronous speed, with no slip at all.
The size of the reluctance torque follows T = 1.5·p·(Ld − Lq)·id·iq (p is the number of pole pairs, id and iq the d- and q-axis current components). With p=2, Ld−Lq=4 mH and id=iq=60 A this gives T = 43.2 N·m. Read the formula backwards: if the rotor were an isotropic disc, Ld=Lq, the bracket would be identically zero, and no amount of stator current would leave anything but copper loss and heat — the machine would not turn at all. The barriers are therefore not slots added as a manufacturing convenience; they are the precondition for the machine to exist, and their number, shape and position directly set how much torque it can produce.

#### How the rotor is built: multilayer barriers and iron bridges
The rotor is a laminated core like an induction rotor's, but its laminations are punched with 2–5 layers of arc-shaped flux barriers (layer count follows frame size and design target and is a typical design range). The inside of a barrier is air, which slices the core into an iron–air–iron sandwich: q-axis flux has to climb over the air layer by layer, while d-axis flux runs straight along the iron strips. Laminations are normally non-oriented electrical steel, 0.35 mm or 0.50 mm nominal thickness, selected to GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》(Fully processed cold-rolled electrical steel strip — Part 1: Non-oriented grain steel strip (sheet)); interlamination insulation, stacking factor and iron loss are checked against that standard's grade data.
Because the air barriers separate the outer ring from the rotor body, a mechanical link is unavoidable: the "iron bridges" are the narrow iron strips left between the end of a barrier and the outer ring, typically 1–2 mm wide (typical value; it varies with lamination strength and centrifugal load, and between suppliers). Bridges that are too narrow let centrifugal force plus electromagnetic pull tear the outer ring off; bridges that are too wide give q-axis flux a short cut, shrinking Ld−Lq and with it the torque density. This is the classic SynRM rotor conflict: magnetics wants the barriers as open as possible, mechanical integrity wants the bridges as thick as possible, and the answer is fixed by the lamination's fatigue strength and the permissible overspeed.

#### Key dimensions and numbers
Three numbers come first in selection:
- Saliency ratio Ld/Lq: common designs sit at 3–8 (typical design range, varying with layer count, barrier width and saturation). The higher the ratio, the larger the reluctance-torque share; saturation lowers the effective ratio, so linear inductance alone is not enough to judge a design.
- Air gap: on the order of an induction machine of the same frame, typically 0.3–0.8 mm (typical value, varying with frame size and supplier process). A larger gap reduces harmonic and eccentricity sensitivity and eases assembly, but raises magnetizing current and lowers power factor; a smaller gap does the opposite.
- Frame size and power rating: take the frame number from GB/T 4772.1-2025《旋转电机 尺寸和输出功率等级 第1部分：机座号和凸缘号》(Rotating electrical machines — Dimensions and output series — Part 1: Frame numbers and flange numbers). JB/T 14444-2025《TCP系列（IP55）变频调速磁阻式三相同步电动机技术规范及能效分级（机座号90～280）》(TCP series (IP55) variable-frequency adjustable-speed reluctance three-phase synchronous motors — Technical specification and energy efficiency grading, frame sizes 90 to 280) gives the technical requirements and efficiency grading for that family and can be used directly as a selection basis.
Efficiency and test routes must not be mixed up. GB 18613-2020《电动机能效限定值及能效等级》(Minimum allowable values of energy efficiency and energy efficiency grades for motors) applies to three-phase/single-phase induction motors and air-conditioner fan motors and does not cover SynRMs, so its IE grades cannot be demanded of one; for variable-speed duty the efficiency class follows IEC TS 60034-30-2:2016《旋转电机 第30-2部分：变速交流电机的效率等级（IE代码）》(Rotating electrical machines — Part 30-2: Efficiency classes of variable speed AC motors (IE code)), which explicitly includes sine-wave-fed synchronous reluctance machines that are not directly connected to the grid. Loss and efficiency are measured to GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》(Specific test methods for determining losses and efficiency of converter-fed AC motors) at the standard load points, not with the induction-motor test methods of GB/T 1032-2023《三相异步电动机试验方法》. For conventional synchronous-machine tests use GB/T 1029-2021《三相同步电机试验方法》(Test methods for three-phase synchronous machines), which applies to three-phase synchronous machines rated 1 kW(kVA) and above.
Temperature rise is judged by the insulation class per GB/T 755-2025《旋转电机 定额与性能》(Rotating electrical machines — Rating and performance), with class B/F/H limits whose numerical values are given in the standard text; the degree of protection follows GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》, the mounting arrangement GB/T 997-2022《旋转电机结构型式、安装型式及接线盒位置的分类(IM代码)》(IM code), cooling GB/T 1993-1993《旋转电机冷却方法》(Cooling methods for rotating electrical machines), and vibration GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》.

#### Design trade-offs: saliency, bridges and power factor
The SynRM's compromises concentrate on three lines:
- Torque density vs mechanical strength: adding a barrier layer and widening the barriers pushes Ld−Lq up, so the same current yields more torque; the price is thinner bridges and a "softer" lamination that deforms or cracks at speed.
- No magnets vs current and frame size: with no permanent magnets the air-gap field must be built entirely by stator current, so the power factor is low (typically in the 0.7–0.85 range, design-dependent — supplier data governs). The same shaft power then needs more drive current, and cables, power devices and copper loss all grow. If torque density must be recovered, the frame is enlarged or the current raised — both cost money.
- Transverse lamination vs axial lamination: transverse lamination (punched sheets stacked with axial barriers) is the mature, low-cost mainstream; axial lamination (ALA, steel sheets arranged along the axis and then machined) achieves a higher saliency ratio and lower torque ripple but is harder to make and more expensive, so it is reserved for premium or special-duty machines.
One more trade-off is often overlooked: synchronous operation itself. A SynRM must be started and kept in step by a converter and cannot be thrown directly onto the line; if it loses synchronism the rotor slips poles and the current surges, so protection has to trip within a few cycles. That is the most fundamental usage difference from an induction machine, which can be started across the line.

#### Common variants (typology)
Put the family side by side to see the boundaries:
- Pure SynRM (this card): barriers only, no magnets — lowest cost, heat-tolerant, no demagnetization risk, but the lowest power factor and torque density.
- PM-assisted synchronous reluctance (PMaSynRM, see [[pm-assisted-synchronous-reluctance-motor]]): a small amount of magnet inside the barriers, reluctance torque still dominant, magnets lifting the power factor — the compromise between the two.
- Interior permanent-magnet synchronous (IPMSM, see [[interior-pm-rotor-salience]]): magnets are the main source, reluctance torque only a bonus — highest power factor and torque density, at the cost of demagnetization risk and magnet price.
- Wound-field synchronous machine: a DC-excited rotor winding makes the field adjustable and allows high power factor or even leading operation, at the price of slip rings and brushes or a rotating rectifier, i.e. more maintenance.
- Squirrel-cage induction machine (see [[squirrel-cage-induction-motor]]): works by slip, simplest structure, can be started across the line, but the rotor carries slip loss and its low-speed efficiency trails the synchronous family.
Rotor topology divides again into transverse lamination with multilayer arc barriers (mainstream, drawn in this card's figure) and axial lamination ALA (higher saliency, expensive process). Mounting and cooling variants do not change the principle; they are marked with the IM code of GB/T 997-2022 and the IC code of GB/T 1993-1993.
Selection can be compressed into one sentence: for a magnet-free, heat-tolerant machine in continuous variable-speed duty, choose a SynRM; if the low power factor and the large drive current hurt, step up to a PMaSynRM or an IPMSM; if the load must start across the line without a drive, choose an induction machine.

#### How to use the standards
Reading a SynRM datasheet means putting each standard in its own slot, not lumping them together:
- Terms and type designation: GB/T 2900.25-2008《电工术语 旋转电机》(Electrical terminology — Rotating electrical machines) fixes the vocabulary, and GB/T 4831-2016《旋转电机产品型号编制方法》(Method for compiling product models of rotating electrical machines) fixes the model code, which is how the datasheet's type string is decoded.
- Rating and performance: GB/T 755-2025 governs ratings, temperature rise and tolerances. Whether the machine is rated continuous (S1) or short-time (S2) must be stated on the nameplate; the actual load duty cycle has to be checked against it.
- Tests: GB/T 1029-2021 covers conventional synchronous-machine tests and GB/T 32877-2022 covers losses and efficiency under converter supply. They do not substitute for each other, and a datasheet efficiency figure should be read together with which method and which load points produced it.
- Efficiency: first check whether the product falls inside GB 18613-2020's scope (a SynRM does not), then use the IE code of IEC TS 60034-30-2:2016; the domestic TCP series can be checked directly against the efficiency grading in JB/T 14444-2025.
- Environment and installation: IP per GB/T 4942-2021, cooling per GB/T 1993-1993, mounting per GB/T 997-2022, vibration per GB/T 10068-2020.
The most common misuse is to demand GB 18613-2020 IE grades of a SynRM, or to test a converter-fed SynRM with the GB/T 1032-2023 induction-motor methods; either route leads to a wrong conclusion.

#### Failure modes and field criteria
- Loss of synchronism: when load or accelerating torque exceeds the pull-out torque the rotor slips poles, stator current jumps and speed sags, and the drive reports overcurrent or loss of synchronism. Field criterion: the machine synchronizes at no load but "hiccups" once loaded to a certain torque, with rms current more than 1.5 times normal and a low-frequency oscillation; the remedy is to reduce load or upsize the drive/machine, never to keep restarting it.
- Bridge fatigue cracking: alternating centrifugal and electromagnetic forces start a crack at the bridge root, and once it reaches the outer ring the ring lets go and the rotor rubs the stator. Criterion: hairline cracks on the lamination end face, scuff marks on the rotor OD, and vibration velocity above the limits of GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》. A cracked lamination stack is scrapped, not welded.
- Over-temperature: a low power factor means more current for the same power and therefore more copper loss, and the winding is the first to exceed its rise limit. Criterion: resistance-method temperature rise measured against the class limits of GB/T 755-2025; exceeding them means derating or changing the cooling, and frequent thermal-trip operation is the warning sign.
- Loose or delaminated rotor core: insufficient stacking pressure or loose slot wedges produce a periodic "clack", with shaft-frequency and multiple-frequency components in the vibration spectrum; the criterion is displaced laminations and wear debris at the slot mouths on strip-down.
- Drive side: SynRM current has a high harmonic content, so long-term operation needs the drive's output rms current and switching frequency checked; too low a carrier frequency gives audible electromagnetic noise, measured to GB/T 10069.1-2006《旋转电机噪声测定方法及限值 第1部分：旋转电机噪声测定方法》 and vibration to GB/T 10068-2020.

Boundary: this card covers only the SynRM rotor barriers and where its reluctance torque comes from; the full derivation and general saliency theory belong to [[reluctance-torque]], the salience of interior-PM rotors to [[interior-pm-rotor-salience]], and drives and selection to t8. Why a synchronous machine must stay synchronous belongs to the 100 overview, the induction-machine comparison to [[squirrel-cage-induction-motor]], and the magnet-assisted variant to [[pm-assisted-synchronous-reluctance-motor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SynRM rotor cross-section, schematic (cut perpendicular to the shaft, one pole pair shown): hatched areas are solid laminated iron and blank arc slots are air; three layers of barriers block the q-axis while narrow iron bridges hold the outer ring and keep the d-axis path open.">
  <defs>
    <pattern id="h112r" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/></pattern>
    <pattern id="h112s" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--text-3)" stroke-width="1.2"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="150" cy="112" r="76" fill="url(#h112r)" stroke="var(--text-2)" stroke-width="2"/>
    <circle cx="150" cy="112" r="14" fill="url(#h112s)" stroke="var(--text-2)" stroke-width="1.8"/>
    <path d="M175.2 92.3 A32 32 0 0 0 124.8 92.3 L131.1 97.2 A24 24 0 0 1 168.9 97.2 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M191 80 A52 52 0 0 0 109 80 L115.3 84.9 A44 44 0 0 1 184.7 84.9 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M206.7 67.7 A72 72 0 0 0 93.3 67.7 L99.6 72.6 A64 64 0 0 1 200.4 72.6 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M124.8 131.7 A32 32 0 0 0 175.2 131.7 L168.9 126.8 A24 24 0 0 1 131.1 126.8 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M109 144 A52 52 0 0 0 191 144 L184.7 139.1 A44 44 0 0 1 115.3 139.1 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <path d="M93.3 156.3 A72 72 0 0 0 206.7 156.3 L200.4 151.4 A64 64 0 0 1 99.6 151.4 Z" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1"/>
    <line x1="66" y1="112" x2="234" y2="112" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <line x1="150" y1="18" x2="150" y2="206" stroke="var(--green)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <line x1="196" y1="108" x2="232" y2="72" stroke="var(--text-3)" stroke-width="1"/>
    <text x="234" y="70" font-size="13" fill="var(--orange)">d-axis (easy path)</text>
    <line x1="205" y1="154" x2="233" y2="116" stroke="var(--text-3)" stroke-width="1"/>
    <text x="234" y="120" font-size="13" fill="var(--text-2)">Air barrier</text>
    <line x1="150" y1="30" x2="150" y2="19" stroke="var(--text-3)" stroke-width="1"/>
    <text x="156" y="16" font-size="13" fill="var(--green)">q-axis (blocked)</text>
    <line x1="34" y1="170" x2="80" y2="137" stroke="var(--text-3)" stroke-width="1"/>
    <text x="6" y="170" font-size="13" fill="var(--text-2)">Bridge</text>
    <line x1="64" y1="54" x2="95" y2="80" stroke="var(--text-3)" stroke-width="1"/>
    <text x="6" y="52" font-size="13" fill="var(--text-2)">Rotor core</text>
    <text x="8" y="218" font-size="12" fill="var(--text-3)">Cross-section: air slots block q, bridges hold the rim</text>
  </g>
</svg>
```

### 一句话
No magnets in the rotor: air barriers force flux through the iron bridges.

### 使用场景
**什么时候用**
- Continuously running pumps and fans where magnet cost and hot demagnetization risk must be avoided
- Synchronous speed required with a customer mandate of no magnets, no rare earths
- Designs paired with a drive that accept higher current density in exchange for magnet-free structure

**什么时候不用**
- Maximum torque density in a given volume — a PMSM remains the first choice
- Direct grid starting — a SynRM cannot self-start and always needs a drive
- Legacy supplies with tight power factor and current margins

### 主线位置
当前: 1
标题: Know the machine
说明: Seventh type card: with "a synchronous motor without magnets" it puts reluctance torque on the table for the first time

1. Meet the idea —— reluctance torque: iron always turns toward the easy flux direction
2. Look at the rotor —— flux barriers create the d/q asymmetry
3. Know the price —— magnet-free savings and heat tolerance, but larger current
4. Thread the main line —— the same concept reappears in interior-PMSM rotors

### 容易混淆
- vs **Switched reluctance motor (SRM)**：both live on reluctance torque, but a SynRM is a sine-fed three-phase synchronous machine while an SRM is a pulsed doubly-salient machine — different control and waveforms entirely.
- vs **Reluctance torque inside a PMSM**：interior-PMSMs also produce reluctance torque, but as a bonus term; for a SynRM it is the whole diet, and the saliency ratio is its lifeline.
- vs **Induction motor**：both rotors carry no magnets, yet induction works by slip and the SynRM works by reluctance in exact synchronism; its rotor carries slots, not cage bars.

### 选择题
Producing the same 10 N·m, a SynRM draws noticeably more stator current than a surface PMSM. What is the main reason?
- A. The SynRM has no bearings
- B. Without magnet-provided air-gap flux it works mostly through reluctance torque with lower power factor
- C. The SynRM runs faster
- D. The SynRM has more slots
答案: B
解析: Reluctance torque makes the current build its own field and then exploit asymmetry, so efficiency and power factor suffer inherently; a PMSM's magnets pre-build the field, so the same current yields more torque.

### 接下来学什么
- [[switched-reluctance-motor]] —— the other extreme member of the reluctance family
- [[reluctance-torque]] —— t3 works out the origin and equation of reluctance torque
- [[interior-pm-rotor-salience]] —— see reluctance torque living as the bonus term inside a PMSM

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines", 6.1 Basic Structure and Operating States: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008《电工术语 旋转电机》Electrical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》Fully Processed Cold-Rolled Electrical Steel Strip - Part 1: Non-Oriented Grain Steel Strip (Sheet): General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016 (nominal thickness 0.35/0.50/0.65 mm)
- GB/T 4831-2016《旋转电机产品型号编制方法》Method for Compiling Product Models of Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines - Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2025 (temperature rise graded by insulation class; numerical values in the standard text)
- GB/T 1029-2021《三相同步电机试验方法》Test Methods for Three-Phase Synchronous Machines: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》Specific Test Methods for Determining Losses and Efficiency of Converter-Fed AC Motors: State Administration for Market Regulation and Standardization Administration of China, 2022
- IEC TS 60034-30-2:2016《旋转电机 第30-2部分：变速交流电机的效率等级（IE代码）》Rotating Electrical Machines - Part 30-2: Efficiency Classes of Variable Speed AC Motors (IE Code): International Electrotechnical Commission, 2016
- JB/T 14444-2025《TCP系列（IP55）变频调速磁阻式三相同步电动机技术规范及能效分级（机座号90～280）》TCP Series (IP55) Variable-Frequency Adjustable-Speed Reluctance Three-Phase Synchronous Motors - Technical Specification and Energy Efficiency Grading (Frame Sizes 90 to 280): Ministry of Industry and Information Technology, 2025
- GB/T 4772.1-2025《旋转电机 尺寸和输出功率等级 第1部分：机座号和凸缘号》Rotating Electrical Machines - Dimensions and Output Series - Part 1: Frame Numbers and Flange Numbers: State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) - Classification: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 1993-1993《旋转电机冷却方法》Cooling Methods for Rotating Electrical Machines: State Bureau of Technical Supervision, 1993
- GB/T 997-2022《旋转电机结构型式、安装型式及接线盒位置的分类(IM代码)》Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code) for Rotating Electrical Machines: State Administration for Market Regulation and Standardization Administration of China, 2022
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher - Measurement, Evaluation and Limits of Vibration Severity: State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 10069.1-2006《旋转电机噪声测定方法及限值 第1部分：旋转电机噪声测定方法》Measurement of Airborne Noise Emitted by Rotating Electrical Machines and the Noise Limits - Part 1: Method for the Measurement of Airborne Noise Emitted by Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2006
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Asynchronous Motors: State Administration for Market Regulation and Standardization Administration of China, 2023
- GB 18613-2020《电动机能效限定值及能效等级》Minimum Allowable Values of Energy Efficiency and Energy Efficiency Grades for Motors: State Administration for Market Regulation and Standardization Administration of China, 2020
