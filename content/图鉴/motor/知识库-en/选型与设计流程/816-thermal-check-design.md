## 816. Thermal Check

- id: `thermal-check-design`
- 主题: `t8`

### 你可能会说

> The losses are computed — how does the temperature land? With "5 K over the limit", which knob actually moves?

### 是什么
The thermal check answers "can these losses escape": losses make heat, heat flows along conduction paths to the coolant, and temperatures land inside the insulation and magnet margins; the fix is never "thicken the winding" but follows the order "cut loss → improve conduction → improve cooling → derate". Why check heat first: an electromagnetic or structural change usually reopens the die and the prototype, so the thermal check is one of the few gates that can kill a design on paper.

### 别名
Temperature-rise verification、Thermal design check、Thermal-resistance network、Temperature margin check

### 正文分点
#### The heat path
Winding heat → slot insulation and core → frame → coolant: every layer is one thermal resistance; series-added resistances drop temperature stage by stage — the hottest point is always the winding (see [[ic-cooling-codes|IC Cooling Codes]] and [[varnish-impregnation|Varnish Impregnation]]). The method is Ohm's law in thermal form: ΔT=P·R_th, with P the heat flowing through the layer (W) and R_th its thermal resistance (K/W); a single layer is R_th=δ/(λ·A), with δ the conduction thickness, λ the conductivity and A the conduction area. Contact resistance (core-to-frame, insulation-to-core) is often the largest hidden term: incomplete impregnation or a trapped air film can raise R_th by an order of magnitude — a common source of "same drawing, different factory, 10 K apart".

#### Two yardsticks
Winding temperature rise ≤ the insulation class allowance (ambient counted; see [[insulation-class|Insulation Class and Thermal Margin]]); magnet temperature ≤ its family ceiling (see [[temperature-effects-on-magnets|Temperature Effects on Magnets]]) — both rulers must pass, and the magnet one is the commonly missed ruler.
Keep the two rulers apart: GB/T 11021-2014 "Electrical insulation — Thermal evaluation and designation" gives thermal classes (A 105, E 120, B 130, F 155, H 180, in ℃), the maximum long-term material temperature; GB/T 755-2025 "Rotating electrical machines — Rating and performance" gives temperature-rise limits (resistance method: class B 80 K, F 105 K, H 125 K, at a 40 ℃ reference ambient). The first says "how hot the material can take", the second "how far above ambient the test may read" — using the class number as a rise limit throws the account far off. When the criterion is absolute temperature, convert: winding absolute temperature = ambient + rise; vehicle specs commonly state 40 ℃ ambient and 65 ℃ coolant boundaries.

#### The knob order
For excess temperature rise, in order: cut losses (change the electromagnetics — most fundamental) → improve conduction (impregnation/potting quality) → improve cooling (air to water) → derate (last resort). Reversing it is the classic error of "hiding an electromagnetic problem behind water cooling". Put costs on the order: cutting loss usually touches the electromagnetic scheme and the die — slow but it removes the cause; improving conduction (vacuum impregnation, potting, thermal potting compound) changes process, not dimensions, and typically returns 5–15 K; changing the cooling method touches structure and sealing and returns 20–40 K (typical, varying with power density); derating is fastest and costs competitiveness. A 5 K gap therefore belongs to the first two steps, not to an immediate switch to water.

#### Linkage with overload
Overload capability is essentially "allowed overswing within the thermal time constant": the time constant and steady rise from the thermal check directly decide whether the [[rated-point-and-overload|Rated Point and Overload]] clause can stand — the thermal account underlies the overload account. The time constant is τ=R_th·C_th (R_th the machine thermal resistance, C_th the heat capacity in J/K), typically 10–40 min for small and medium machines (typical, varying with mass and cooling); the short-time rise increment follows ΔT=ΔP·R_short·(1−e^(−t/τ)), with R_short the resistances the transient heat actually crosses. The criterion is "hot-spot temperature at the end of the overload ≤ the class limit", not "the average rise looks acceptable".

#### Worked example: 30 kW thermal chain and both yardsticks
30 kW, 3000 r/min, total loss 1.4 kW, 40 ℃ ambient, class F insulation (rise limit 105 K).
1 Frame to air: R_th,fa=0.045 K/W, 1.4 kW → ΔT=1.4×0.045×1000=63 K.
2 Core to frame: R_cf=0.008 K/W, about 1.2 kW flowing → 9.6 K.
3 Winding to core: R_wc=0.015 K/W, 700 W of copper loss flowing → 10.5 K.
Average winding rise = 63+9.6+10.5 = 83.1 K → about 123 ℃ absolute; 83 K < 105 K, pass.
Hot-spot factor 1.1 (typical multiple of the slot hot spot over the average) → hot-spot rise about 91 K, margin 105−91=14 K (about 13%), inside the usual 10%–20% margin band, pass.
Magnet: rotor loss about 200 W and rotor-to-stator resistance about 0.03 K/W → the magnet sits about 6 K above the stator core, about 119 ℃; an SH grade (typical 150 ℃ ceiling) leaves 31 K, while an H grade (120 ℃ ceiling) leaves only 1 K — upgrade the grade or cut rotor loss. The second ruler is often failed by the magnet, not the winding.
Overload: τ=R_th·C_th=0.045 K/W×30000 J/K=1350 s≈22.5 min. Twice current for 10 s: copper loss 4× (+2.1 kW), short-time resistance taken as 0.015 K/W, ΔT=2100×0.015×(1−e^(−10/1350))≈0.2 K, negligible; three times current for 600 s: ΔT=5600×0.015×(1−e^(−600/1350))≈30 K → rise 113 K > 105 K, fail — the same "3×" is sustainable for 10 s but not 600 s, so an overload clause must state the time.
Water-cooled comparison: machine resistance drops to the 0.02 K/W order (typical, varying with channel and flow) → 1.4 kW×0.02=28 K, winding about 68 ℃, margin wide open, but coolant temperature, flow and condensation risk must be checked separately.

#### Common variants (typology)
The cooling method (IC code per GB/T 1993-1993) sets the length of the resistance chain:
- IC410 naturally cooled (no fan): frame convection and radiation only, the largest R_th, suited to small short-time duty.
- IC411 totally enclosed, fan-cooled: a shaft-mounted fan blows the frame surface; simple, low maintenance, the workhorse of general industry.
- IC416 totally enclosed, forced ventilation: an external blower with independent speed keeps cooling at low speed, suited to wide-speed variable-frequency duty.
- IC71W (IC3W7) water-cooled: a water jacket in the frame lowers R_th by an order of magnitude and raises power density; the price is pump, piping, sealing and condensation.
Three analysis levels: lumped resistance network (fast, enough on paper) → FEA/CFD (local hot spots and air paths, before prototype) → measured calibration (resistance method / embedded detectors, feeding the network). They are not alternatives but three precisions along one chain.

#### Failure modes and field criteria
- Winding rise over the limit → accelerated insulation ageing; the rule of thumb is "every 10 K sustained halves life", an engineering rule, not a mandatory standard clause, but the direction holds. Field criterion: resistance-method rise or embedded-detector reading exceeding the GB/T 755-2025 limit for the class.
- Magnet over-temperature → irreversible demagnetization: after high temperature plus high current the back-EMF permanently drops more than 3% and no-load current rises; teardown shows local magnet discoloration.
- Local hot spot → average rise passes but one slot point overheats: blackened end-winding, locally carbonized slot insulation; check impregnation fill and end-winding air path, do not trust the average alone.
- Cooling failure → blocked air path, fan mounted backwards, insufficient water flow: the rise keeps climbing with running time and sits 10 K+ above historical data at the same duty.
- Calculation off by 10 K+ from test → check the resistance values and contact-resistance assumptions first, then whether a loss term (stray, bearings, controller) is missing — blame the thermometry last.
- Overload clause does not stand → steady rise passes, but the contractual overload multiple and time put the hot spot over: that is a time-constant and short-time-resistance issue; rewrite the clause back at 802.

#### How to use the standards
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": the current version for rise limits and test basis (published 2025-08-01, effective 2026-02-01), resistance-method limits 80/105/125 K for B/F/H; test conditions, corrections and special-machine clauses follow the standard text.
- GB/T 11021-2014 "Electrical insulation — Thermal evaluation and designation": thermal classes A105/E120/B130/F155/H180, the numbers being maximum allowable temperature (℃); it gives classes, not rise limits, so do not mix the two when quoting.
- GB/T 1993-1993 "Cooling methods for rotating electrical machines": the IC code system (IC410/IC411/IC416/IC71W and so on) — how heat is exchanged, not how many degrees are allowed.
- GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors": temperature-rise test methods (resistance method, embedded detectors) used to calibrate the thermal model on the prototype.
- GB/T 18488-2024 "Electric propulsion motor systems for electric vehicles": the 2024 edition no longer keeps the 2015 temperature-rise requirements and test methods (formerly GB/T 18488.1-2015 clause 5.3 and GB/T 18488.2-2015 chapter 6), so vehicle-system rise criteria fall back to GB/T 755-2025 or the contract; watch the edition when quoting.

Boundary: this card covers only how the thermal check is computed; cooling codes belong to [[ic-cooling-codes]], insulation classes to [[insulation-class]]; structure belongs to t6, winding process to t4/t7, material grades to t7, test methods to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve view: temperature steps down the thermal-resistance chain from winding through slot insulation, core and frame to the coolant, hottest at the winding; horizontal axis is the layer, vertical axis temperature">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="40" y1="36" x2="40" y2="176" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="40" y1="176" x2="376" y2="176" stroke="var(--gray-4)" stroke-width="1.2"/>
    <path d="M56 60 H120 V92 H196 V116 H260 V136 H316 V150 H360" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <text x="88" y="196" text-anchor="middle" fill="var(--text)">Winding</text>
    <text x="158" y="196" text-anchor="middle" fill="var(--text)">Slot insul.</text>
    <text x="228" y="196" text-anchor="middle" fill="var(--text)">Core</text>
    <text x="288" y="196" text-anchor="middle" fill="var(--text)">Frame</text>
    <text x="338" y="196" text-anchor="middle" fill="var(--text)">Coolant</text>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Curve: x = heat path, y = temperature; winding hottest</text>
  </g>
</svg>
```

### 一句话
Heat walks down the resistance chain; the winding stays hottest.

### 使用场景
**什么时候用**
- Temperature accounting after the loss budget stands
- Excess winding or magnet temperature, finding knobs in the right order
- Taking the time constant and steady rise before writing overload clauses

**什么时候不用**
- The cooling code system — see [[ic-cooling-codes|IC Cooling Codes]]
- Insulation classes — see [[insulation-class|Insulation Class and Thermal Margin]]
- The worked example — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: Gate two of the check chain: if the heat fails, all electromagnetic gains are paper wealth

1. Build the resistance chain —— every layer from winding to coolant
2. Compute steady rise —— rated and overload separately
3. Measure both rulers —— insulation class and magnet family
4. Find knobs in order —— loss, conduction, cooling, derate

### 容易混淆
- vs **Temperature rise vs ambient**：the criterion is "rise" (relative to ambient), not absolute temperature — the same winding allows different absolute temperatures at 40℃ vs 60℃ ambient.
- vs **Cooling vs heat sinking**：cooling is the coolant-side exchange (IC codes); sinking is the internal conduction path (impregnation, contact) — both paths need managing.
- vs **Steady vs transient**：steady rise governs the rating, transient (time constant) governs overload — two time scales, never mixed.

### 选择题
The rated-point temperature rise misses by about 5 K (order of magnitude). The first measure in the correct order?
- A. Switch to water cooling immediately
- B. Cut losses first: lower current density or improve the electromagnetic scheme
- C. Derate the rating immediately
- D. Upgrade the insulation class
答案: B
解析: The knob order is "cut loss → conduction → cooling → derate": a 5 K gap is usually recoverable in the electromagnetics and current density. A skips the order, C concedes too early, and D changes the ruler without lowering the temperature (the rise criterion stands).

### 接下来学什么
- [[mechanical-check-design]] —— gate three: mechanics
- [[temperature-rise-test]] —— the measured verification of check conclusions

### 来源
- IEC 60034-1:2017 Rotating Electrical Machines — Part 1: Rating and Performance: International Electrotechnical Commission, 2017
- GB/T 1993-1993 Cooling Methods for Rotating Electrical Machines: State Bureau of Technical Supervision, 1993
- GB/T 755-2025 《旋转电机 定额与性能》 (Rotating electrical machines — Rating and performance): State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 11021-2014 《电气绝缘 耐热性和表示方法》 (Electrical insulation — Thermal evaluation and designation): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2014
- GB/T 18488-2024 《电动汽车用驱动电机系统》 (Electric propulsion motor systems for electric vehicles): State Administration for Market Regulation / Standardization Administration of China, 2024
- GB/T 22669-2008 《三相永磁同步电动机试验方法》 (Test methods for three-phase permanent magnet synchronous motors): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2008
