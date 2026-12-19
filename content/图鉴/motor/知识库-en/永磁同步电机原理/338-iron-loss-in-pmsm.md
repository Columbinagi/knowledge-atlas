## 338. Iron Loss in a PMSM

- id: `iron-loss-in-pmsm`
- 主题: `t3`

### 你可能会说

> Even with no load and nothing attached, the machine still draws power at high speed, and the frame is warm. Where does that power go?

### 是什么
Start with a no-load test: attach no load, spin the machine up to high speed, and the input power is still clearly above zero while the stator core runs hotter than ambient. This heat is not copper loss — the no-load current is tiny. It comes from the stator core being cycled by the rotating field: each domain flip pays a "friction tax", and the laminations also carry induced eddy currents. The two together are iron loss; it follows mainly the electrical frequency (that is, speed) and sets the ceiling for high-speed design.

Iron loss is written P_Fe (stator-core heating power, in watts, W); f is the electrical frequency (field flips per second, in hertz, Hz). The higher the flux density (how tightly flux is packed in the core, in teslas, T), the larger the iron loss.

### 别名
Core loss、Hysteresis and eddy loss、Iron loss、Stator core loss

### 正文分点

#### Where the no-load high-speed input goes
Spin the machine fast with no load: there is no mechanical output on the shaft, yet input is not zero, and the stator core warms first. The no-load current is small, so copper loss can be ignored; the heat comes mainly from the core. Bearings and windage take a share too, but that belongs to mechanical loss.

That is where the idea of "no-load loss" comes from: the floor a machine cannot avoid paying even when it does no work, and the first item any temperature-rise or efficiency model must deduct. The higher the floor, the worse the high-speed light-load efficiency — half the reason an EV's cruising efficiency sags at speed (the other half being windage and inverter loss).

#### Who magnetizes whom
The stator core is magnetized by the rotating magnet field together with armature reaction: every time the rotor passes one pole pair, the magnetization reverses once, at the electrical frequency. The rotor core is nearly still relative to the magnets and its magnetization barely changes, so its iron loss is small — a PMSM's iron loss is essentially the stator's bill.

Electrical frequency is not a free parameter; it is locked to speed and pole count: f = p·n/60 (p pole pairs, n speed in r/min, f in Hz; derivation in card 330). For example, a 4-pole-pair machine at 12 000 r/min runs at f = 4×12 000/60 = 800 Hz; the same speed with 2 pole pairs gives only 400 Hz. So "high speed" in the iron-loss account means "high frequency", and every doubling of frequency quadruples the eddy branch.

#### Two branches: hysteresis and eddy
Hysteresis loss comes from domain flipping: roughly proportional to f and to flux density raised to 1.6–2.5, one "flip tax" per cycle. Eddy loss comes from circulating currents induced in the laminations: proportional to f² and to flux density squared, rising faster as frequency climbs. Hysteresis leads at low speed, eddy overtakes at high speed — which is where thin laminations and low-loss grades earn their keep (see [[eddy-current-loss|Eddy Current Loss]] and [[lamination-thickness|Lamination Thickness]]).

The physics of the two branches dictates different cures: hysteresis needs a different material (low coercivity, favourable grain orientation, a low-loss grade), while eddy needs a broken circuit (thinner laminations, intact inter-lamination coating, higher resistivity). Changing the grade without checking the coating fixes only the hysteresis half.

#### A worked example: from a grade number to loss at 400 Hz
Take 0.35 mm non-oriented electrical steel 35W300: per the GB/T 2521.1-2016 naming, the number 300 means a nominal specific total loss of 3.00 W/kg at 1.5 T and 50 Hz (guaranteed values are in the standard's tables).

First, refer to the actual flux density: iron loss roughly follows flux density squared, so at 1.0 T, P ≈ 3.00 × (1.0/1.5)² = 1.33 W/kg (approximate scaling, calculated value).
Second, split into branches: at 50 Hz with thin laminations, hysteresis is about 80 percent and eddy about 20 percent (typical, varying with grade and thickness) — 1.07 W/kg and 0.27 W/kg.
Third, go to 400 Hz: hysteresis scales linearly with f, ×8 → 8.5 W/kg; eddy scales with f², ×64 → 17.0 W/kg; total about 25 W/kg (calculated value).
Fourth, multiply by core mass: a 3.5 kg stator core gives about 88 W. The same core at 50 Hz and 1.0 T accounts for only about 4.6 W — frequency up 8 times, iron loss up about 19 times.

Two lessons: first, iron loss in a high-speed machine is not "a bit more" but another order of magnitude, and must be budgeted separately; second, at 400 Hz eddy already holds seventy percent, so going to thinner laminations (0.35 to 0.20 mm) buys more than a better grade.

#### Standard practice: reading a grade, measuring loss
On the material side, GB/T 2521.1-2016 Fully-processed cold-rolled electrical steel — Part 1: Non-oriented grain steel strip (sheet) names grades such as 50W470 and 35W300: the first two digits are nominal thickness (0.50 mm, 0.35 mm), and the following number is the nominal specific total loss at 1.5 T and 50 Hz multiplied by 100 (4.70 W/kg, 3.00 W/kg). At the same 1.5 T/50 Hz, replacing 50W470 with 35W300 lowers the nominal value by about 36 percent — which is why "one step thinner plus a better grade" pays off at high speed. The grade number is nominal; purchase contracts must state guaranteed values, per the standard's tables.

On the machine side, GB/T 1029-2021 Test Procedures for Three-Phase Synchronous Machines (rated power 1 kW and above) and GB/T 755-2025 Rotating Electrical Machines — Rating and Performance define the test and reference conditions for no-load loss and efficiency, and any reported figure must carry its coolant temperature basis. For inverter supply there is GB/T 32877-2022, the specific test method for determining losses and efficiency of converter-fed AC machines, which uses the comparison-converter method over defined load points and interpolates — it exists precisely because PWM harmonics lift iron loss above the sinusoidal value, so applying 50 Hz data to a converter duty reads optimistic (load points and interpolation per the standard text).

#### How design presses it down
First, cut gap-flux harmonics: pole shaping and skewing. Second, use low-loss steel grades and thinner laminations. Third, trade "fewer pole pairs" against "higher speed", since electrical frequency = speed × pole pairs. Fourth, watch local tooth saturation, where harmonics concentrate. Fifth, field weakening lowers flux density and iron loss falls with it — so the high-speed trade between iron and copper loss is the same question as how deep to weaken flux (see [[field-weakening-concept|Field Weakening Concept]]). The combined budget is in [[loss-efficiency-design|Loss and Efficiency Design]].

#### Common variants (typology)
Sorted by material and magnetic path, four types cover most machines:

1. Non-oriented silicon-steel laminations: the workhorse. Isotropic, easy to punch, loss read straight from the grade; the penalties are cost at high grades and burr sensitivity in thin gauges.
2. Grain-oriented silicon steel: extremely low loss along the rolling direction but poor across it under a rotating field, so it suits fixed flux paths (transformers, some axial-flux structures), not ordinary radial machines.
3. Soft magnetic composites (SMC): pressed powder, three-dimensional flux paths, low eddy loss at high frequency, but lower permeability and saturation than steel — good for high-frequency low-power and special topologies.
4. Solid rotor / no laminations: simple and stiff, but no inter-lamination insulation and an open eddy path, acceptable only away from high frequency or at very low speed with high torque.

There is also a lamination-thickness axis: 0.50 mm (mains-frequency workhorse), 0.35 mm (the inverter mainstay), 0.20 mm and thinner (high speed, high frequency) — thinner means less eddy and more punching and stacking cost.

#### Parameter mismatch and failure criteria
1. Inter-lamination insulation failure (shorted laminations): no-load loss more than 10 percent above the historical baseline at the same speed, with core temperature locally (teeth, yoke) clearly above the winding, and burrs or coating damage visible on inspection; the criterion is abnormal no-load loss with normal winding DC resistance.
2. Excessive or locally saturated flux: tooth temperature well above yoke temperature, and the no-load back-EMF waveform flattening at its peaks; the criterion is no-load current and loss both high at the same speed.
3. PWM harmonic iron loss: at the same speed and voltage, changing the carrier frequency visibly changes no-load loss, showing a significant time-harmonic component — fix the modulation or add an output filter, not the grade.
4. Telling it apart from copper loss: high no-load loss with small winding current and normal resistance means iron or mechanical loss; load loss rising with current squared while no-load is normal means copper loss. Read both so a bearing problem is not booked against the core.

#### Handing off to neighbouring cards
Card 334 [[pmsm-loss-overview|PMSM Loss Overview]] only splits the four families; this card works the stator-iron family alone: the two branches' exponents, how to read a grade, how high frequency magnifies it, and how failure shows up. Copper loss is card 336; eddies in magnets and sleeves belong to t5's magnet-loss topic; mechanical loss to t6; lamination process and thickness realisation to t7; measurement and maps to t9.

#### Where the "bending an iron wire" picture fails
Bending iron heats it through plastic deformation and leaves a permanent bend; domain flipping is largely reversible, and the heat comes from domain-wall friction, not from breaking the metal. Eddy loss is another route entirely: it is electromagnetic induction, with no counterpart in bending — and it grows with frequency squared, an exponent the bending picture cannot supply.

Boundary: this card covers only the two stator-iron branches, hysteresis and eddy, and how they follow frequency; copper loss is [[copper-loss]], eddies in magnets and sleeves belong to t5, mechanical loss to t6, and measured efficiency to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart: iron loss versus electrical frequency — hysteresis loss rising roughly linearly with frequency, eddy loss rising with frequency squared, eddy dominant past the crossing">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="45" y1="170" x2="378" y2="170" stroke="var(--gray-4)"/>
  <line x1="45" y1="170" x2="45" y2="42" stroke="var(--gray-4)"/>
  <text x="47" y="36" text-anchor="middle" fill="var(--text-2)">P_Fe (W)</text>
  <text x="378" y="188" text-anchor="end" fill="var(--text-2)">Frequency f (Hz)</text>
  <path d="M45 168 L230 132 L378 96" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
  <path d="M45 170 C 140 166 210 152 260 124 C 300 100 340 70 376 46" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="58" y="148" fill="var(--orange)">Hysteresis ∝ f</text>
  <line x1="90" y1="152" x2="90" y2="159" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="280" y="50" fill="var(--brand)">Eddy ∝ f²</text>
  <line x1="306" y1="54" x2="336" y2="71" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="244" y="108" fill="var(--purple)">Crossover</text>
  <line x1="256" y1="114" x2="250" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="208" text-anchor="middle" fill="var(--text-2)">No-load ≈ iron + mechanical · hysteresis low, eddy high</text>
  </g>
</svg>
```

### 一句话
Orange linear, blue squared; past the crossing eddy current wins.

### 使用场景
**什么时候用**
- High-speed loss budgeting and tracing the efficiency map's high-speed dent
- Grounding the choice of steel grade and lamination thickness
- Explaining no-load loss and "it consumes even when idle"

**什么时候不用**
- Copper-led high-torque zones — see [[copper-loss|Copper Loss]]
- Magnet self-eddies (sleeves, segmentation) — t5's magnet-loss topics
- Mechanical loss (bearings, windage) — t6

### 主线位置
当前: 2
标题: Grasp the principles
说明: The second loss family: hysteresis and eddy following speed, the source of the high-speed constraint

1. Name the magnetizer —— stator cycles, rotor nearly still
2. Keep the two laws —— hysteresis ∝ f, eddy ∝ f²
3. Compute no-load —— iron plus mechanical as the floor
4. Learn suppression —— shaping, good steel, fewer poles

### 容易混淆
- vs **Copper loss**：iron loss ignores load current (paid even unloaded) while copper loss nearly vanishes at no load — the dominant item crosses with duty.
- vs **Magnet eddies**：eddies inside magnets and sleeves book as stray or magnet loss, not stator iron — high-speed machines account them separately.
- vs **Mechanical loss**：bearing friction and windage are field-independent, purely mechanical — both coexist in no-load loss.

### 选择题
A PMSM idling still draws notable input power. Its composition is mainly?
- A. Copper loss
- B. Iron and mechanical loss
- C. Back-EMF loss
- D. Stray loss
答案: B
解析: Unloaded current is tiny and copper nearly zero; iron loss is paid as the field cycles and mechanical loss as the shaft turns — those two are the body of no-load loss.

### 接下来学什么
- [[magnet-temperature-risk]] —— temperature shifts magnet output and indirectly the iron loss
- [[lamination-thickness]] —— how much eddy falls per thinner sheet, in t7
- [[efficiency-map-test]] —— t9 verifies the loss model with a measured map

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits" §1.2 (properties of ferromagnetic materials; hysteresis and eddy loss): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电磁学》Electromagnetism, 4th ed., Ch. 5 "Electromagnetic Induction and Transients" (eddy currents): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 2521.1-2016 Fully-processed cold-rolled electrical steel — Part 1: Non-oriented grain steel strip (sheet), AQSIQ and SAC, 2016 (grade naming and nominal specific total loss at 1.5 T/50 Hz, e.g. 50W470, 35W300)
- GB/T 1029-2021 Test Procedures for Three-Phase Synchronous Machines, SAMR and SAC, 2021 (loss and efficiency tests for synchronous machines of 1 kW and above)
- GB/T 32877-2022 Specific test methods for determining losses and efficiency of converter-fed AC machines, SAMR and SAC, 2022 (loss and efficiency under converter supply, comparison-converter method)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, SAMR and SAC, 2025 (rating and performance assessment; specific limits per the standard text)
