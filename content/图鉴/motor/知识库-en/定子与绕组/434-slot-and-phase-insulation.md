## 434. Slot and Phase Insulation

- id: `slot-and-phase-insulation`
- 主题: `t4`

### 你可能会说

> A sheet in the slot, phase paper at the crossings, enamel on the wire itself — what does each layer guard, and which one hurts most when it fails?

### 是什么
Winding insulation has three tiers: ground insulation (between conductor and core), turn insulation (the enamel), and phase insulation (where different phases cross at the ends) — breakdown starts at the weakest tier, and grade plus thickness set the winding's life.

### 别名
Three-tier insulation、Slot liner insulation、Phase-to-phase insulation、Turn and ground insulation

### 正文分点
#### Where each tier sits
Ground insulation: the slot liner (film/paper sheeting) between conductors and core plus end clearances — it guards against "conductor touching iron", and its failure is a ground fault. Turn insulation: the enamel film on each wire, guarding adjacent turns against shorting. Phase insulation: paper inserted where different phases cross at the end turns, guarding against flashover between phases.

#### Common materials
Slot liners and phase barriers come in three families: polyester (PET) film and its composites (e.g. DMD: polyester film–polyester nonwoven–polyester film), low cost and good mechanical strength, usually rated to Class B; polyimide (PI) film and aramid paper (e.g. Nomex), Class H materials (thermal classification per GB/T 11021-2014; typical values vary with grade and composite build); mica tape for high-voltage or heavy insulation. Turn insulation is the wire enamel: nominal diameter and enamel grades 1/2/3 for round wire per GB/T 6109.1-2025 "Enamelled round winding wires – Part 1: General requirements", flat wire per GB/T 7095.1-2008 "Enamelled rectangular copper winding wires – Part 1: General requirements". Actual grades and builds follow company insulation specifications and drawings (material grades belong to the materials and processes volume).

#### Dimension chain: what each layer takes from slot width and depth
Single-side liner thickness t, single-side insertion clearance c and phase-pad thickness p run through the slot geometry:
- slot width b = conductor stack width + 2t + 2c;
- slot depth h = conductor stack height + inter-layer/phase pad + 2t + wedge thickness + insertion allowance.
Worked example (assumed values): slot width 8.0 mm, liner 0.25 mm per side, clearance 0.15 mm per side, so usable width = 8.0 − 2×0.25 − 2×0.15 = 7.2 mm; with 1.0 mm wire only 7 conductors fit in a row instead of 8 — one conductor is the difference in fill factor and copper (fill definition in [[slot-fill-factor]]). Going from 0.25 mm to 0.35 mm liner takes another 0.2 mm, often forcing a step down in wire size. Phase pads are commonly 0.2–0.3 mm (typical, varying with voltage and insulation build); they do not eat slot width but do eat end-winding radial space, so end shaping and tying must be checked together.

#### Thickness fights slot fill
Every bit of insulation thickness takes copper out of the slot — fill factor (see [[slot-fill-factor|Slot Fill Factor]]) and insulation margin are direct rivals. The design logic: fix minimum thickness from voltage and thermal class (see [[insulation-class|Insulation Class and Thermal Margin]]), then leave margin inside the process-reachable fill — not the other way around.

#### Design trade-off: insulation margin versus copper
- Thin route: thin liners and thin phase pads — high fill factor, more copper, better efficiency and power density; the price is smaller withstand and turn margins, low tolerance for insertion scratches, so impregnation must be thorough (see [[varnish-impregnation]]).
- Thick route: better withstand and reliability, high process tolerance; the price is less copper area in the same slot, so the same output needs a larger slot and frame, or a lower rating.
The rule is not "thicker is safer" but "set the minimum thickness from voltage class and insulation class, then buy margin with process capability". Automotive high-voltage platforms (e.g. 800 V class) and industrial LV (380 V class) use completely different thickness bands and cannot be swapped. Clearances and creepage are checked separately against GB/T 14711-2025 "General safety requirements for small and medium rotating machines" — liner thickness cannot substitute for them.

#### Standards and tests: how each tier is verified
- Ground insulation: power-frequency withstand test, voltage graded per GB/T 755-2025 "Rotating electrical machines – Rating and performance" (LV machines commonly follow a 1000 V + 2Uₙ basis; exact values and duration per the standard text); breakdown rejects the winding.
- Turn insulation: formed windings per GB/T 22714-2008 "Specification for interturn insulation test of formed windings for AC low-voltage machines" (applies to formed windings of small and medium AC machines rated 1140 V and below; method, parameters and limits per the standard); random-wound windings per JB/T 9615.1-2000 "Test methods for interturn insulation of random-wound windings for AC low-voltage machines". The criterion is a surge-waveform difference exceeding the standard's allowance; exact figures per the standard text.
- Main and turn insulation under impulse: GB/T 22715-2016 "Impulse voltage withstand levels of form-wound stator coils for rotating AC machines" specifies the test voltages and procedures applied to the main and turn insulation of sample coils (for AC machines with form-wound stator coils).
- Safety clearances: GB/T 14711-2025 "General safety requirements for small and medium rotating machines" sets requirements for clearances and creepage distances, electrical insulation and insulation systems; exact limits per the standard text.
- Thermal matching: materials and thickness selected to the thermal classes of GB/T 11021-2014 "Electrical insulation – Thermal classification and designation" (A 105 ℃, E 120 ℃, B 130 ℃, F 155 ℃, H 180 ℃); class and temperature rise belong to [[insulation-class]].

#### Where failure starts
The enamel is the thinnest and most injury-prone layer (scratched during insertion, worn by end vibration) — the top starting point of failure; a turn short escalates rapidly into a ground fault (the chain in [[winding-failure-modes|Winding Failure Modes]]). Ground insulation pierced by debris or burrs fails directly to ground. Inspection therefore usually starts with turns and appearance.

#### Failure criteria: from megohmmeter to waveform
- Insulation resistance: measured cold with a 500 V or 1000 V megohmmeter; the acceptance limit comes from the product specification — no national standard gives a unified cold-state lower limit for LV machines, and ≥100 MΩ is a common shop-floor order (typical, varying with maker and voltage class). Low resistance that still passes the withstand test usually means moisture or surface contamination and recovers after drying/cleaning.
- Withstand: applied per GB/T 755-2025; breakdown rejects the winding. Breakdown points cluster at the slot mouth, slot-bottom corners and phase crossings at the ends — the high-risk spots for insertion scratches and burrs.
- Turns: a surge-waveform difference beyond the GB/T 22714-2008 or JB/T 9615.1-2000 allowance fails the winding; this catches the few shorted turns that the withstand test cannot.
- Partial discharge: HV machines measure PD in the pC range; LV random-wound machines normally skip it; voids and air pockets are the discharge origin (impregnation reinforcement in [[varnish-impregnation]]).
- Field separation: low IR + withstand passes → moisture/contamination; withstand breakdown → ground puncture; turn waveform difference → enamel damage; three-phase DC resistance imbalance → a turn short already formed (escalation chain in [[winding-failure-modes]]).

Boundary: this card only covers where the three insulation levels sit, what each one blocks, thickness and where failure starts. Thermal class and temperature limits belong to [[insulation-class]], impregnation and curing to [[varnish-impregnation]], the failure chain to [[winding-failure-modes]], and wire enamel grades and processes to the materials and processes volume.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Partial cross-section of one stator slot: the core is hatched and the slot cavity is cut out white; an orange liner runs along the slot walls as ground insulation; two groups of conductors from different phases (brand on the left, purple on the right) each carry a thin grey ring for turn insulation; a green phase pad separates the two groups; the note at the top says the enamel breaks first">
  <defs>
    <pattern id="coreHatch434" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gray-5)" stroke-width="1.2"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="60" y="36" width="280" height="158" fill="url(#coreHatch434)" stroke="var(--gray-4)" stroke-width="2.4"/>
    <rect x="100" y="50" width="200" height="130" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.8"/>
    <path d="M104 62 V176 H296 V62" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <rect x="196" y="62" width="10" height="110" fill="var(--green)"/>
    <circle cx="136" cy="84" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="136" cy="84" r="16" fill="var(--brand)"/>
    <circle cx="136" cy="132" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="136" cy="132" r="16" fill="var(--brand)"/>
    <circle cx="172" cy="84" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="172" cy="84" r="16" fill="var(--brand)"/>
    <circle cx="172" cy="132" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="172" cy="132" r="16" fill="var(--brand)"/>
    <circle cx="228" cy="84" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="228" cy="84" r="16" fill="var(--purple)"/>
    <circle cx="228" cy="132" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="228" cy="132" r="16" fill="var(--purple)"/>
    <circle cx="264" cy="84" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="264" cy="84" r="16" fill="var(--purple)"/>
    <circle cx="264" cy="132" r="19" fill="none" stroke="var(--gray-5)" stroke-width="1.4"/>
    <circle cx="264" cy="132" r="16" fill="var(--purple)"/>
    <text x="6" y="44" font-size="12" fill="var(--text-2)">Core</text>
    <line x1="34" y1="44" x2="78" y2="47" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="112" font-size="12" fill="var(--text)">Liner</text>
    <line x1="39" y1="112" x2="104" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="152" font-size="12" fill="var(--text)">Enamel</text>
    <line x1="45" y1="152" x2="117" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="201" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">Phase pad</text>
    <line x1="201" y1="208" x2="201" y2="171" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="28" font-size="12" fill="var(--text-3)" text-anchor="middle">Enamel breaks first</text>
  </g>
</svg>
```

### 一句话
Liner blocks ground, enamel blocks turns, pad blocks phases

### 使用场景
**什么时候用**
- Reviewing insulation structure: positions, materials and thickness of the three tiers
- Locating the origin when insulation fails, tier by tier
- Balancing insulation thickness against copper when working with fill factor

**什么时候不用**
- Setting thermal class and temperature limits — the insulation-class card
- Varnish process and curing — the impregnation card
- Enamel grade details — the materials topic

### 主线位置
当前: 3
标题: 拆解部件
说明: The winding's electrical defense: three tiers, their materials and the failure origin

1. Name the tiers —— ground, turn and phase each block one fault class
2. Know the materials —— film liners, enamel, phase paper
3. Do the thickness math —— more insulation, less copper
4. Remember the order —— the enamel breaks first, then escalates

### 容易混淆
- vs **Insulation class (F/H)**：class classifies by heat tolerance; the three tiers classify by position — temperature versus geometry, discussed together but different dimensions.
- vs **Impregnation**：varnish is an overall treatment added on top of the tiers (filling, fixing, moisture), not one of the three tiers.
- vs **Inter-layer insulation**：inter-layer is the sheet between upper and lower layers (a geometric position); ground/turn/phase are classified by what they guard — different angles on related parts.

### 选择题
After insertion, inspection finds enamel scratched by a slot-mouth burr on a few conductors. If untreated, the most likely failure path is?
- A. Direct ground fault
- B. Turn short first, escalating to a ground fault after local overheating
- C. Phase-to-phase flashover
- D. No impact
答案: B
解析: The enamel is turn insulation; the wound spot shorts turns first and heats locally, then the thermal-electrical chain escalates to ground; ground and phase defenses are separate lines, not the first step.

### 接下来学什么
- [[varnish-impregnation]] —— how impregnation reinforces the three tiers
- [[winding-failure-modes]] —— the full escalation chain of insulation failure

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.1 "Principles and classification of AC windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60034-1 Rotating Electrical Machines, Part 1: Rating and Performance, on insulation and temperature-rise limits: International Electrotechnical Commission, 2017
- GB/T 755-2025 Rotating electrical machines – Rating and performance: national standard, published 2025, on withstand testing and temperature-rise limits
- GB/T 11021-2014 Electrical insulation – Thermal classification and designation: national standard, published 2014, thermal classes and evaluation procedures
- GB/T 22714-2008 Specification for interturn insulation test of formed windings for AC low-voltage machines: national standard, published 2008, test methods, parameters and limits
- GB/T 22715-2016 Impulse voltage withstand levels of form-wound stator coils for rotating AC machines: national standard, published 2016, test voltages and procedures for main and turn insulation
- GB/T 14711-2025 General safety requirements for small and medium rotating machines: national standard, published 2025, including clearances, creepage distances, electrical insulation and insulation systems
- GB/T 6109.1-2025 Enamelled round winding wires – Part 1: General requirements: national standard, published 2025, nominal diameters and enamel grades 1/2/3
- GB/T 7095.1-2008 Enamelled rectangular copper winding wires – Part 1: General requirements: national standard, published 2008
- JB/T 9615.1-2000 Test methods for interturn insulation of random-wound windings for AC low-voltage machines: machinery industry standard, published 2000
