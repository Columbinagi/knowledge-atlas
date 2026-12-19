## 438. Insulation Class and Thermal Margin

- id: `insulation-class`
- 主题: `t4`

### 你可能会说

> The nameplate reads "class F insulation, tested to class B temperature rise" — what do the two grades mean, and why deliberately leave 25 K of margin?

### 是什么
Insulation classes grade an insulation system by the limit temperature it can endure long-term (B/F/H correspond to 130/155/180 ℃); "class F insulation, accepted at class B rise" is industry custom — the gap between grade and acceptance is bought as winding life.

### 别名
Thermal class、Insulation heat class、Temperature-rise class、Thermal margin

### 正文分点
#### Classes and limit temperatures
Insulation systems are graded by limit temperature; the full series is Y 90, A 105, E 120, B 130, F 155, H 180 (in ℃; grading and evaluation procedures in GB/T 11021-2014, which is equivalent to IEC 60085:2007). Three common traps:
- The class belongs to the system, not to a single material. Wire enamel, slot insulation, phase insulation, impregnant, tying cord and end glue each carry their own material class; the system class is that combination's weakest link and must pass a compatibility evaluation — one sheet of class H paper with class B varnish is still not a class H system.
- The limit temperature is not the allowed rise. 155 ℃ is an absolute temperature; converting to a rise first requires subtracting the coolant reference (normally 40 ℃).
- The class is a long-term aging classification in the statistical sense, not a short-time heat ceiling. A class H winding briefly overloaded to 200 ℃ will not fail at once, but every excursion depreciates life (see the 8–10 K rule below).

#### How temperature rise is accepted: limits, formula and corrections
Rise = winding temperature − coolant temperature. Winding temperature is measured most often by the resistance method: cold resistance R1 and hot resistance R2 give the average temperature, for copper θ2 = R2/R1 ×(235 + θ1) − 235 (θ in ℃, 235 being the reciprocal of copper's temperature coefficient; aluminium differs; measurement and calculation per GB/T 1032-2023, for synchronous machines per GB/T 1029-2021).
Limits follow GB/T 755-2025 (equivalent to IEC 60034-1:2022): by the resistance method, class B 80 K, class F 105 K, class H 125 K. These apply under rated conditions (coolant temperature not above 40 ℃, altitude not above 1000 m) and must be corrected beyond them; embedded temperature detector (ETD) limits differ from resistance-method limits and cannot be interchanged — the tables and corrections live in the standard text.
Translated into nameplate language: "class F insulation, class B rise acceptance" means the system is built to the 155 ℃ class, yet accepted only against the class B 80 K rise limit — 40 ℃ + 80 K = 120 ℃ measured average temperature passes.

#### Where the 25 K comes from: from 40 ℃ to 155 ℃
Line up the four temperatures and the 25 K becomes obvious:
- 40 ℃: coolant reference under the standard's rated conditions;
- 120 ℃: 40 ℃ + 80 K, the measured average winding temperature at which the class B rise limit is met — the pass line;
- 130 ℃: the class B insulation limit; the 10 K between the average and this limit is reserved for the hot spot (the difference between average and hottest point);
- 155 ℃: the class F insulation limit; the gap to 130 ℃ is exactly the 25 K.
So the "25 K margin" is not a hand-picked factor but the direct difference "class F limit − class B acceptance point". A second, 10 K hot-spot reserve is already buried in the limit: 40 ℃ + 80 K is only 120 ℃, and what passes is the average, not the hot spot.

#### Why leave margin: the exponential bill for life
Rule of thumb: every 8–10 K increase in sustained winding temperature roughly halves insulation life (a thermal-aging rule of thumb, not an exact law, valid for conventional organic insulation). By that rule 25 K is 2 to the power of 2.5–3.1, i.e. life stretched to roughly 6–9 times — that is what "buying life with class" means.
Margin also absorbs four real deviations: load swings and short overloads, high supply voltage, cooling degradation (dust, worn fans, scaled water passages), and high altitude with thin air. A machine whose margin has been eaten is not "still serviceable"; it is being scrapped a little earlier on every excursion. Automotive drives run harsher duty (frequent acceleration, high ambient, power density first), so the margin strategy is set by each maker's life targets and warranty — one reason same-power motors differ so much in temperature rise.

#### Connecting to design: the class, cooling and size triangle
There are three ways to raise heat capability, each with a price:
- Raise the class: B to F/H means dearer materials (enamel, liner, impregnant), and above class F the slot insulation is often thicker — slot area is eaten, copper drops, current density rises at the same output and the rise can go up. That is the classic self-contradiction of "buying temperature with class".
- Strengthen cooling: water, oil or forced air carries heat away well but adds pumps, piping, radiators and seals, with cost and reliability risk.
- Enlarge core and frame: lower thermal loading (loss per unit area), lower rise by nature, at the price of volume, weight and cost.
So the selection question is rarely "which class" but "which combination holds the rise inside the limits with enough life margin, at the given volume and cost". Cooling sets the actual temperature; in-slot insulation structure and impregnation quality decide how much of the ceiling is realized (see [[slot-and-phase-insulation|Slot and Phase Insulation]] and [[varnish-impregnation|Varnish Impregnation]]).

#### Common variants (typology)
Four combinations of "class × acceptance": class B insulation accepted at class B (most conservative, older small machines); class F insulation accepted at class B (the general-industry custom, the hero of this card); class F insulation accepted at class F (same frame pushed for power, thin life margin); class H insulation accepted at class H (automotive, metallurgy, cranes — high temperature or high power density, usually water-cooled). Non-standard pairs such as class H insulation accepted at class F serve cases needing both heat reserve and long life. Beyond the pair, look at cooling method (IC code) and site conditions (ambient, altitude, IP rating): the same motor can flip its acceptance verdict when cooling or environment changes.

#### Failure modes and field criteria
- Rise over limit: the direct criterion is the temperature-rise test — a resistance-method rise above the GB/T 755-2025 limit for the class is a reject, no "close enough". Distinguish "rise passes but hot spot does not": a passing average does not make the hottest point safe, especially with poor impregnation, off-centre airflow or weak end cooling.
- Long time near the limit: insulation embrittles, discolours and hardens, end-turn enamel cracks and powders off; continued running leads to turn-to-turn shorts and ground breakdown (chain in [[winding-failure-modes|Winding Failure Modes]]). Field criteria combine falling insulation resistance and absorption ratio, rising dielectric loss, and sectioning that reveals delamination and carbon tracks.
- Local overheating: a few slots or one end point darkened, usually from blocked cooling paths, impregnation build-up choking a duct, or missing copper there; an IR camera and embedded detectors (PT100／PT1000) locate it.
- Reverse failure: a class H machine accepted at class B runs far below its class limit — long life but wasted volume and cost. Not a fault, but a miscalculated selection account.

#### How to use the standards
GB/T 11021-2014 governs how classes are divided and evaluated (thermal evaluation and designation of materials and systems); GB/T 755-2025 governs rise limits and corrections (rated conditions, coolant temperature, altitude, ETD method); GB/T 1032-2023 and GB/T 1029-2021 govern how the rise test is run and calculated (induction and synchronous separately); GB/T 14711-2025 governs general safety requirements for small and medium machines, including nameplate marking and safety tests, with details in the standard text. Using the class temperatures of GB/T 11021 directly as rise limits, or ETD limits on resistance-method data, is a mismatch every time.

Boundary: this card only covers the relation among insulation class, temperature-rise limit and margin. How temperature rise is measured belongs to [[temperature-rise-test]], the three insulation levels to [[slot-and-phase-insulation]], impregnation to [[varnish-impregnation]], and cooling method and actual temperature to the heat and cooling topic.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Temperature-axis chart (schematic): two bars start from the 40 degree Celsius ambient baseline; the class F insulation limit is 155 degrees Celsius and the class B acceptance point is 130 degrees Celsius, with an orange bracket marking the 25 K margin between them; a grey dashed line marks the 120 degree Celsius average winding temperature that corresponds to the 80 K rise limit">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="64" y1="52" x2="64" y2="212" stroke="var(--gray-4)" stroke-width="1"/>
    <rect x="64" y="64" width="230" height="28" fill="var(--brand)" fill-opacity="0.85"/>
    <rect x="64" y="116" width="180" height="28" fill="var(--brand)" fill-opacity="0.55"/>
    <text x="179" y="84" font-size="12" text-anchor="middle" fill="var(--on-brand)">F class · limit 155 °C</text>
    <text x="154" y="136" font-size="12" text-anchor="middle" fill="var(--on-brand)">B test · 130 °C</text>
    <line x1="224" y1="56" x2="224" y2="64" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="224" y1="94" x2="224" y2="114" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="224" y1="146" x2="224" y2="170" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="4 3"/>
    <text x="224" y="48" font-size="12" text-anchor="middle" fill="var(--text-3)">80 K limit (120 °C)</text>
    <line x1="244" y1="92" x2="244" y2="168" stroke="var(--orange)" stroke-width="2.2" stroke-dasharray="5 4"/>
    <line x1="294" y1="92" x2="294" y2="168" stroke="var(--orange)" stroke-width="2.2"/>
    <line x1="244" y1="168" x2="294" y2="168" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="244" y1="162" x2="244" y2="174" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="294" y1="162" x2="294" y2="174" stroke="var(--orange)" stroke-width="1.6"/>
    <text x="269" y="196" font-size="12" text-anchor="middle" fill="var(--orange)">Margin 25 K</text>
    <text x="8" y="200" font-size="12" fill="var(--text-2)">Ambient 40 °C</text>
    <text x="8" y="218" font-size="12" fill="var(--text-3)">Temperature axis (schematic), bars start at 40 °C</text>
  </g>
</svg>
```

### 一句话
Built F, tested B: the 25 K gap buys life

### 使用场景
**什么时候用**
- Reading nameplates and specs: judging class and acceptance basis
- Setting thermal design and life targets: fixing the margin strategy
- When a rise test fails: deciding whether margin was eaten or the process slipped

**什么时候不用**
- Computing the rise itself — the temperature-rise-test card
- Choosing enamel and liner materials — the materials topic
- Magnet heat risk — the magnet temperature card in the rotor topic

### 主线位置
当前: 3
标题: 拆解部件
说明: The thermal scale of winding life: class, acceptance limit and margin

1. Keep the table —— A/E/B/F/H at 105–180 ℃
2. Split the two values —— limit temperature versus rise limit, ambient between
3. Grasp the margin —— the 25 K of F/B is life savings
4. Link to delivery —— cooling sets the real temperature, process the realization

### 容易混淆
- vs **Temperature-rise limit**：class grades material heat tolerance (absolute temperature); the rise limit is the allowed increase over coolant — the nameplate tests the latter.
- vs **Cooling method**：IC codes describe how heat is removed; insulation class describes how much heat the insulation endures — one sets actual, the other allowed.
- vs **Magnet heat grade**：magnet grades (N/SH and so on) and winding classes are two systems for two objects; both quote temperatures but never interchange.

### 选择题
A nameplate reads "class F insulation, class B rise" in a 40 ℃ environment. The accepted winding temperature roughly corresponds to?
- A. 130 ℃
- B. 155 ℃
- C. 180 ℃
- D. 40 ℃
答案: A
解析: The class B acceptance corresponds to the 130 ℃ limit (a 90 K rise after the 40 ℃ ambient deduction); 155 ℃ is the system's design limit, not the acceptance temperature.

### 接下来学什么
- [[temperature-rise-test]] —— how rise is measured and accepted
- [[varnish-impregnation]] —— how impregnation makes the class real

### 来源

- IEC 60085 Electrical Insulation, Thermal Evaluation and Designation, on thermal classes and limiting temperatures: International Electrotechnical Commission, 2007
- 《电机学》Electrical Machinery, 5th ed., Ch. 10 "Heating and cooling of electrical machines", on temperature rise and insulation temperature limits: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 11021-2014 Electrical insulation — Thermal evaluation and designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (equivalent to IEC 60085:2007)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (equivalent to IEC 60034-1:2022)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors, State Administration for Market Regulation and Standardization Administration of China, 2023
- GB/T 1029-2021 Test Methods for Three-Phase Synchronous Machines, State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Electrical Machines, State Administration for Market Regulation and Standardization Administration of China, 2025
