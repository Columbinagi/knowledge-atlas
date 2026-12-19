## 114. Switched Reluctance Motor

- id: `switched-reluctance-motor`
- 主题: `t1`

### 你可能会说

> I heard of a motor with salient poles on both stator and rotor, the simplest winding, and no fear of heat — then what about that noise?

### 是什么
A switched reluctance motor (SRM, a doubly-salient reluctance machine whose phase currents are pulsed on and off by rotor position) carries concentrated windings only on its stator poles; the energized phase pulls the nearest rotor pole into alignment, and electronic switches hand over phase by phase — the simplest structure, built for harsh environments.

### 别名
SR machine、Switched-reluctance drive motor、Doubly-salient reluctance motor、Pulsed reluctance motor

### 正文分点

#### Pull, release, next phase: torque from dL/dθ

A switched reluctance motor works on a single sentence: **flux always takes the path of least reluctance**, so energizing one stator phase pulls the nearest rotor pole toward alignment with that phase's stator poles. Shortly before alignment (maximum inductance) the controller opens that phase and closes the next one — the rotor is handed from phase to phase in a relay race, and the sum of those pulls is continuous torque.

One consequence sets SRM apart from most machines: the instantaneous torque is approximately proportional to the square of the current and the rate at which inductance changes with rotor angle (T ≈ ½·i²·dL/dθ), so **current direction is irrelevant** and a unipolar pulse is enough. The cost is that torque magnitude is set by current, while direction cannot be reversed by reversing current — reversing requires changing the phase sequence, and that is the fundamental reason an SRM must know the rotor position in closed loop.

For the most common three-phase 12/8 machine — 12 stator poles, 8 rotor poles — each phase aligns its 8 pole pairs once per revolution. Every commutation advances the rotor by one step, so the step angle is 360°/(phases × rotor poles) = 360°/(3 × 8) = 15°, or 24 steps per revolution (3 phases × 8 poles). Inverted, the commutation frequency f and speed n are linked by n = 60·f/Nr: with 8 rotor poles and 100 Hz commutation that is 750 r/min (worked example). This is why an SRM's "synchronous speed" comes from the controller's commutation rhythm and not from the grid — it is electronically commutated, not a grid-tied synchronous machine.

#### Doubly salient structure: independent phases, passive rotor

Each stator pole carries a concentrated coil; the coils of one phase are series/parallel connected, and the phases are magnetically nearly independent. The rotor is simply a slotted silicon-steel lamination stack — no winding, no magnets, no cage.

Why not distributed windings like an induction machine? Because an SRM phase only wraps its own poles, concentrated coils have very short end windings (low copper loss, short axial length) and weak phase-to-phase coupling, so one failed phase leaves the others working — the origin of its fault tolerance. The price is that each phase's magnetomotive force covers only one tooth, spatial harmonics are rich, and iron loss plus acoustic noise run higher than in sine-fed machines; pole-arc shaping and rotor-tooth profiling are used to suppress them.

A passive rotor brings three direct benefits: it tolerates heat (no rotor insulation to age), it cannot demagnetize (no magnets), and it is mechanically robust at speed (solid laminations, no slot wedges) — which is why mines, underground equipment and hot workshops use it. The price: with the field removed there is no back-EMF to recover, so braking and generating both need the controller to excite the windings, and position sensing is mandatory for commutation.

The air gap is this machine's Achilles' heel: output scales with dL/dθ, a larger gap flattens the inductance-versus-angle curve and weakens torque, so SRM air gaps are typically only 0.2–0.5 mm (typical values, vary by manufacturer). The small gap makes the machine sensitive: bearing clearance, end-bell spigot eccentricity or differential thermal growth can each make the gap uneven around the circumference, producing unbalanced magnetic pull that amplifies vibration and noise — the structural root of the SRM noise problem, not merely a control issue.

#### Key dimensions and numbers

- **Pole combinations**: three-phase machines usually use 6/4 or 12/8, four-phase 8/6, five-phase 10/8; the pattern is stator poles Ns = 2·m·k and rotor poles Nr = 2·(m−1)·k (m = phase count, k a positive integer), e.g. m = 3, k = 2 gives 12/8.
- **Step angle**: 360°/(m·Nr) — 15° for 12/8, 30° for 6/4, 15° for the four-phase 8/6.
- **Frame and envelope**: general technical requirements follow GB/T 34864-2017 *General specification for switched reluctance motors*, which applies to switched reluctance motors with a frame outer diameter not greater than 500 mm and specifies type designation, outline and operating conditions, technical requirements, test methods and inspection rules; frame and flange numbers can be cross-referenced to GB/T 4772.1-2025 *Rotating electrical machines — Dimension and output ratings — Part 1: Frame numbers and flange numbers*.
- **Air gap**: 0.2–0.5 mm (typical, varies by manufacturer).
- **Pole arcs**: stator and rotor pole arcs are usually chosen at 0.4–0.5 of the pole pitch (typical design values, not a standard requirement); too small gives weak torque, too large means two phases conduct simultaneously and produce negative torque.
- **Torque example**: if one phase's inductance rises from 1 mH to 6 mH over one step at a peak current of 80 A, the co-energy gain over that stroke is about ½·(6−1) mH·(80 A)² ≈ 16 J; spread over the 15° (0.262 rad) mechanical step this is roughly 16 J / 0.262 rad ≈ 61 N·m per phase on average (worked example; three-phase handover adds overlap).
- **Rating and temperature rise**: temperature-rise limits for continuous rating are graded by insulation class and judged under GB/T 755-2025 *Rotating electrical machines — Rating and performance*; the actual limits for classes B/F/H are to be taken from the standard text.
- **Mechanical and protection**: vibration assessment per GB/T 10068-2020 *Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits*; noise measurement method per GB/T 10069.1-2006 *Measurement of airborne noise emitted by rotating electrical machines and the noise limits — Part 1: Method for the measurement of airborne noise*; ingress protection per GB/T 4942-2021 *Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification*; cooling method per GB/T 1993-1993 *Cooling methods for rotating electrical machines*; mounting arrangement per GB/T 997-2022 *Classification of types of construction, mounting arrangements and terminal box position (IM Code) for rotating electrical machines*.
- **Type designation**: GB/T 4831-2016 *Method for designation of types of rotating electrical machines* gives the general rules; the dedicated SRM designation is in Annex A of GB/T 34864-2017 (informative).

#### Design trade-offs: pole count, air gap and noise

**More poles or fewer.** More poles (12/8 versus 6/4) means a smaller step angle, higher ripple frequency and smaller torque per step — smoother running; but commutation frequency and iron loss rise, and once the ripple frequency enters the few-hundred-hertz band the noise becomes harder to accept. Fewer poles give larger torque per step and lower ripple frequency, with large low-frequency torque dips that can shake the frame at low speed. In practice 12/8 covers general industry, 8/6 targets high-reliability fault tolerance, and 6/4 serves low-speed direct drive.

**Small gap or large.** A small gap buys a steep dL/dθ and high output, but turns coaxiality, bearing clearance and thermal growth into a risk of uneven air gap; a larger gap loses output but tolerates manufacturing error. The usual landing point is to control the end-bell spigot and bearing clearance first, then set the gap around 0.3 mm rather than pushing it as small as possible.

**Torque density comes from current, not magnets.** Without permanent magnets the same torque must be produced by a larger electric loading (current), so copper loss and temperature rise are higher than in a PMSM of equal power; SRM cooling (IC code per GB/T 1993-1993) is often tighter than the electromagnetic design. When air cooling is not enough, forced air or liquid cooling follows — more volume, more cost, more reliability items.

**The price of quieting.** Common measures are a thicker stator yoke (lower radial vibration amplitude), rotor pole slitting or skewing (spreading the radial force wave), and current chopping with randomised PWM (smearing switching harmonics). Each costs volume, efficiency or control complexity — the SRM truth that "simplest structure" does not mean "simplest system": the money saved on the rotor tends to reappear in the controller and the noise treatment.

#### Common variants (typology)

| Variant | Poles / phases | Step angle | Typical role | Main penalty |
|---|---|---|---|---|
| Three-phase 6/4 | 6/4, 3 phases | 30° | Low-speed direct drive, simple fans and pumps | Large low-frequency torque dips, rumbling noise |
| Three-phase 12/8 | 12/8, 3 phases | 15° | Mainstream industrial; automotive auxiliary drives | High commutation frequency, iron loss and high-frequency noise |
| Four-phase 8/6 | 8/6, 4 phases | 15° | Aerospace/military, fault-tolerant redundancy | More phases and power devices, complex control |
| Five-phase 10/8 | 10/8, 5 phases | 9° | Low ripple, low-noise requirements | Highest device cost and volume |
| Outer-rotor SRM | Same pole families | as above | Direct-drive fans, wheel hubs | Large rotor inertia, poor heat path |
| Sensorless SRM | Same pole families | as above | Encoder-free, cost-driven | Position estimation hard at low speed and high load |

Another cut is by duty: **variable-speed** types (fans, pumps, wide speed range, four-quadrant operation), **servo** types (SRM with a high-resolution encoder for position control, replacing some servo duties), and **high-speed** types (few poles, high commutation frequency, solid rotor). The boundaries against neighbours: SRM and the synchronous reluctance motor (SynRM) are both reluctance-driven, but SynRM is three-phase sine-fed with a continuous rotating field and smooth, non-pulsed torque; a stepper motor walks open-loop at fixed steps while an SRM must close the loop on position to commutate; a brushless DC (BLDC) motor uses magnets for the main field and trapezoidal drive, whereas the SRM rotor is completely passive.

#### How to use the standards

- **Start with the dedicated standard, GB/T 34864-2017**: it collects type designation, operating conditions, technical requirements, test methods and inspection rules for SRMs; the factory and type-test sequences follow its inspection rules. Annex A is an informative annex on type designation and is guidance, not a mandatory clause.
- **Do not force efficiency classes onto it**: GB 18613-2020 *Minimum allowable values of energy efficiency and energy efficiency grades for motors* covers three-phase/single-phase induction motors and air-conditioner fan motors and **does not cover switched reluctance motors**; IEC TS 60034-30-2:2016 assigns IE codes to sine-fed, non-grid-connected variable-speed AC machines (including permanent-magnet synchronous and sine-wave reluctance synchronous machines), and the SRM's pulsed supply falls outside that definition, so an IE class cannot be claimed directly. A dedicated SRM efficiency standard **was not found in public clauses** — if a contract demands an efficiency figure, agree the test method bilaterally and, for loss separation, use the approach of GB/T 32877-2022 *Specific test methods for determining losses and efficiency of converter-fed AC motors* only as far as the standard text and the contract allow.
- **Rating and temperature rise**: GB/T 755-2025 gives the general rules for ratings and performance of rotating machines; temperature rise is graded by insulation class with the actual limits in the standard text. If an SRM is supplied on continuous rating, coolant temperature and the temperature-rise reference should be agreed within that framework.
- **Mechanical and installation clauses**: vibration, noise, protection, cooling and mounting map to GB/T 10068-2020, GB/T 10069.1-2006, GB/T 4942-2021, GB/T 1993-1993 and GB/T 997-2022 respectively; terminology and definitions follow GB/T 2900.25-2008 *Electrical terminology — Rotating electrical machines*.

#### Failure modes and field criteria

- **One phase open** (broken winding or an open power device): output drops and torque ripple grows, with periodic lurching at particular speeds; the criterion is one phase current sitting at zero while the other two rise. An SRM can run degraded, but only if the controller detects the missing phase and rebuilds its commutation table — "fault tolerance" without phase-loss detection is only on paper.
- **Position signal corruption** (encoder/Hall failure or a wrong commutation table): the symptoms are stall at start, reverse rotation, current spike or an overcurrent trip; the criterion is no-load current above 1.5× rated while speed fails to rise, a missing position signal, or a phase order inconsistent with the sensor mounting. The remedy is to stop and re-check sensor mounting angle against the commutation table.
- **Shoot-through in the power bridge** (both devices of a leg on, or insufficient dead time): the DC bus short-circuits, fuses operate, the drive reports a fault and devices may rupture; the criterion is a bus current spike together with a drive fault code. The remedy is to check dead-time settings and driver interlock logic.
- **Uneven air gap or worn bearings**: unbalanced magnetic pull makes vibration and noise grow with load, and the vibration spectrum shows sidebands around the rotational frequency and the rotor pole-passing frequency (Nr × rotational frequency); the criterion is vibration severity beyond the limits of GB/T 10068-2020, with A-weighted noise measured per GB/T 10069.1-2006 above the contractual value. The remedy is to check bearing clearance and end-bell spigot coaxiality and replace bearings if needed.
- **Winding overheating**: resistance-method temperature rise exceeds the limit for the insulation class (within the GB/T 755-2025 framework), insulation resistance falls and, in severe cases, inter-turn shorts unbalance the phase currents; the criterion is over-temperature plus a clear drop from the initial insulation resistance. The remedy is to de-rate or improve cooling (verify the actual airflow against the declared IC method).
- **Loose rotor laminations**: noise and vibration gain 2× rotational or pole-frequency components, and inspection shows iron debris and fretting marks; the criterion is a clear rise above the vibration baseline of a new machine of the same type. The remedy is re-stacking or replacing the rotor.

Boundary: this card covers only the SRM double-salient structure and its phase-by-phase pulse output; control and noise suppression belong to t8, the family contrast to [[synchronous-reluctance-motor]], and position sensing and failure to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Switched reluctance motor cross-section, schematic (cut perpendicular to the shaft): 12 stator poles and 8 rotor poles are solid laminated iron (hatched); slots and the air gap stay blank; orange outlines mark the four stator poles of the energized phase, pulling the nearest rotor poles toward alignment.">
  <defs>
    <pattern id="p114s" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern>
    <pattern id="p114r" width="6" height="6" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="6" y2="0" stroke="var(--gray-4)" stroke-width="1"/></pattern>
    <pattern id="p114h" width="4.5" height="4.5" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="4.5" stroke="var(--text-3)" stroke-width="1.2"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <path d="M 244 112 A 84 84 0 0 0 76 112 A 84 84 0 0 0 244 112 Z M 224 112 A 64 64 0 0 0 96 112 A 64 64 0 0 0 224 112 Z" fill-rule="evenodd" fill="url(#p114s)"/>
    <circle cx="160" cy="112" r="84" fill="none" stroke="var(--text-2)" stroke-width="2"/>
    <path d="M 223.4 120.9 L 209.6 118.1 A 50 50 0 0 0 209.6 105.9 L 223.4 103.1" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 219.3 88 L 206 92.5 A 50 50 0 0 0 199.9 81.9 L 210.4 72.6" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 199.4 61.6 L 190.1 72.1 A 50 50 0 0 0 179.5 66 L 184 52.7" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 168.9 48.6 L 166.1 62.4 A 50 50 0 0 0 153.9 62.4 L 151.1 48.6" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 136 52.7 L 140.5 66 A 50 50 0 0 0 129.9 72.1 L 120.6 61.6" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 109.6 72.6 L 120.1 81.9 A 50 50 0 0 0 114 92.5 L 100.7 88" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 96.6 103.1 L 110.4 105.9 A 50 50 0 0 0 110.4 118.1 L 96.6 120.9" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 100.7 136 L 114 131.5 A 50 50 0 0 0 120.1 142.1 L 109.6 151.4" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 120.6 162.4 L 129.9 151.9 A 50 50 0 0 0 140.5 158 L 136 171.3" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 151.1 175.4 L 153.9 161.6 A 50 50 0 0 0 166.1 161.6 L 168.9 175.4" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 184 171.3 L 179.5 158 A 50 50 0 0 0 190.1 151.9 L 199.4 162.4" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 210.4 151.4 L 199.9 142.1 A 50 50 0 0 0 206 131.5 L 219.3 136" fill="url(#p114s)" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 223.4 103.1 A 64 64 0 0 0 219.3 88 M 210.4 72.6 A 64 64 0 0 0 199.4 61.6 M 184 52.7 A 64 64 0 0 0 168.9 48.6 M 151.1 48.6 A 64 64 0 0 0 136 52.7 M 120.6 61.6 A 64 64 0 0 0 109.6 72.6 M 100.7 88 A 64 64 0 0 0 96.6 103.1 M 96.6 120.9 A 64 64 0 0 0 100.7 136 M 109.6 151.4 A 64 64 0 0 0 120.6 162.4 M 136 171.3 A 64 64 0 0 0 151.1 175.4 M 168.9 175.4 A 64 64 0 0 0 184 171.3 M 199.4 162.4 A 64 64 0 0 0 210.4 151.4 M 219.3 136 A 64 64 0 0 0 223.4 120.9" fill="none" stroke="var(--text-2)" stroke-width="1.2"/>
    <path d="M 190 113.6 L 206 112.8 A 46 46 0 0 0 204 98.6 L 188.4 102.2 A 30 30 0 0 0 182.3 91.9 L 193.1 80 A 46 46 0 0 0 181.6 71.4 L 173.2 85 A 30 30 0 0 0 161.6 82 L 160.8 66 A 46 46 0 0 0 146.6 68 L 150.2 83.6 A 30 30 0 0 0 139.9 89.7 L 128 78.9 A 46 46 0 0 0 119.4 90.4 L 133 98.8 A 30 30 0 0 0 130 110.4 L 114 111.2 A 46 46 0 0 0 116 125.4 L 131.6 121.8 A 30 30 0 0 0 137.7 132.1 L 126.9 144 A 46 46 0 0 0 138.4 152.6 L 146.8 139 A 30 30 0 0 0 158.4 142 L 159.2 158 A 46 46 0 0 0 173.4 156 L 169.8 140.4 A 30 30 0 0 0 180.1 134.3 L 192 145.1 A 46 46 0 0 0 200.6 133.6 L 187 125.2 A 30 30 0 0 0 190 113.6 Z" fill="url(#p114r)" stroke="var(--text-2)" stroke-width="1.6"/>
    <circle cx="160" cy="112" r="10" fill="url(#p114h)" stroke="var(--text-2)" stroke-width="1.6"/>
    <path d="M 223.4 120.9 L 209.6 118.1 A 50 50 0 0 0 209.6 105.9 L 223.4 103.1" fill="none" stroke="var(--orange)" stroke-width="2.6"/>
    <path d="M 168.9 48.6 L 166.1 62.4 A 50 50 0 0 0 153.9 62.4 L 151.1 48.6" fill="none" stroke="var(--orange)" stroke-width="2.6"/>
    <path d="M 96.6 103.1 L 110.4 105.9 A 50 50 0 0 0 110.4 118.1 L 96.6 120.9" fill="none" stroke="var(--orange)" stroke-width="2.6"/>
    <path d="M 151.1 175.4 L 153.9 161.6 A 50 50 0 0 0 166.1 161.6 L 168.9 175.4" fill="none" stroke="var(--orange)" stroke-width="2.6"/>
    <line x1="100" y1="40" x2="110.6" y2="83.5" stroke="var(--text-3)" stroke-width="1"/>
    <text x="6" y="40" font-size="13" fill="var(--text-2)">Stator poles (12)</text>
    <line x1="250" y1="138" x2="215.9" y2="108.1" stroke="var(--text-3)" stroke-width="1"/>
    <text x="254" y="140" font-size="13" fill="var(--orange)">Energized phase</text>
    <text x="254" y="158" font-size="12" fill="var(--orange)">4 poles, orange</text>
    <line x1="250" y1="190" x2="193.5" y2="137.3" stroke="var(--text-3)" stroke-width="1"/>
    <text x="254" y="196" font-size="13" fill="var(--text-2)">Rotor poles (8)</text>
    <text x="8" y="216" font-size="12" fill="var(--text-3)">Cross-section: 12/8 doubly salient; orange = live phase</text>
  </g>
</svg>
```

### 一句话
Each phase pulls the nearest rotor poles, then switches off near alignment.

### 使用场景
**什么时候用**
- Harsh environments — mines, hot workshops — where reliability comes first
- Pumps, fans, compressors with relaxed vibration and noise requirements
- Cost-sensitive designs able to tolerate larger current and control complexity

**什么时候不用**
- Precision equipment demanding quiet, smooth torque — ripple is SRM's birth defect
- Sites with strict power factor targets — reluctance force is current-hungry
- Minimal systems unwilling to add position sensing and switching electronics

### 主线位置
当前: 1
标题: Know the machine
说明: Eighth type card: completes the reluctance family picture and exposes the born tension between simplest structure and noise ripple

1. Meet the structure —— doubly salient, concentrated windings, pure-iron rotor
2. Watch the force —— pulsed phase-by-phase relay, not a continuous field
3. Know the limits —— ripple noise and mandatory position feedback
4. Compare the family —— three dividing lines against SynRM and PMSM

### 容易混淆
- vs **Synchronous reluctance motor (SynRM)**：both reluctance-driven, but SynRM is sine-fed with distributed windings; SRM is pulse-fed with concentrated windings and doubly salient structure — different waveforms and control.
- vs **Stepper motor**：both step the current; a stepper walks open-loop at fixed step angles with magnets or reluctance, an SRM must close the loop on rotor position to commutate.
- vs **Switched-mode power supplies**：the shared word "switched" misleads — here it means switching winding current on and off, not power conversion electronics.

### 选择题
One phase of an SRM's winding fails while the others stay healthy — can the machine still produce torque?
- A. Not at all
- B. Yes, degraded: the remaining phases keep the relay going with reduced torque and smoothness
- C. It immediately reverses direction
- D. Only after replacing magnets
答案: B
解析: SRM phases are independently switched, so remaining phases can keep producing torque in sequence — a fault-tolerant structure. There are no magnets, so "replacing magnets" does not apply.

### 接下来学什么
- [[synchronous-reluctance-motor]] —— the sine-fed sibling of the same family, for contrast
- [[magnet-material-families]] —— SRM skips magnets entirely; see why a PMSM must carry that cost
- [[cogging-torque]] —— another positioning torque in t3, a useful contrast to SRM ripple

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 8 "Single-Phase Series Motors, Permanent-Magnet Motors and Switched Reluctance Motors": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008《电工术语 旋转电机》Electrical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 34864-2017《开关磁阻电动机通用技术条件》General specification for switched reluctance motors: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017 (applies to SRMs with frame outer diameter ≤ 500 mm; Annex A is an informative type-designation annex)
- GB/T 755-2025《旋转电机 定额与性能》Rotating electrical machines — Rating and performance: State Administration for Market Regulation and Standardization Administration of China, 2025 (temperature-rise limits graded by insulation class; values per the standard text)
- GB/T 4831-2016《旋转电机产品型号编制方法》Method for designation of types of rotating electrical machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016
- GB/T 4772.1-2025《旋转电机 尺寸和输出功率等级 第1部分：机座号和凸缘号》Rotating electrical machines — Dimension and output ratings — Part 1: Frame numbers and flange numbers: State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 1993-1993《旋转电机冷却方法》Cooling methods for rotating electrical machines: State Bureau of Technical Supervision, 1993
- GB/T 997-2022《旋转电机结构型式、安装型式及接线盒位置的分类(IM代码)》Classification of types of construction, mounting arrangements and terminal box position (IM Code) for rotating electrical machines: State Administration for Market Regulation and Standardization Administration of China, 2022
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits: State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 10069.1-2006《旋转电机噪声测定方法及限值 第1部分：旋转电机噪声测定方法》Measurement of airborne noise emitted by rotating electrical machines and the noise limits — Part 1: Method for the measurement of airborne noise: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2006
- GB/T 32877-2022《变频器供电交流电动机确定损耗和效率的特定试验方法》Specific test methods for determining losses and efficiency of converter-fed AC motors: State Administration for Market Regulation and Standardization Administration of China, 2022
- IEC TS 60034-30-2:2016《旋转电机 第30-2部分：变速交流电机的效率等级（IE代码）》Rotating electrical machines — Part 30-2: Efficiency classes of variable speed AC motors (IE-code): International Electrotechnical Commission (IEC), 2016
- GB 18613-2020《电动机能效限定值及能效等级》Minimum allowable values of energy efficiency and energy efficiency grades for motors: State Administration for Market Regulation and Standardization Administration of China, 2020 (covers three-phase/single-phase induction motors and air-conditioner fan motors; does not cover switched reluctance motors)
