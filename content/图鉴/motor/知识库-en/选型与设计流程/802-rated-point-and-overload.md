## 802. Rated Point and Overload

- id: `rated-point-and-overload`
- 主题: `t8`

### 你可能会说

> "Rated 7.5 kW, peak 2.5×" hides two separate capability accounts — how are the rated point and overload actually set?

### 是什么
The rated point is the duty where the motor works continuously without exceeding limits; overload is the capability to briefly exceed it. Design first fixes the rated torque/speed with thermal constraints, then sets overload multiples and durations from the duty cycle — two capabilities, two accounts.

### 别名
Rated duty、Peak capability、Overload factor、Operating-point definition

### 正文分点
#### Setting the rated point
Rated torque and speed come from the duty cycle's heaviest continuous segment; once fixed, current density, loss and temperature rise all have their master reference. Rated values must be declared with the duty type — "rated" means something different under S1 (continuous) and S3 (intermittent); S1 is continuous duty and S3 is intermittent duty; duty types follow GB/T 755-2025 (identical to IEC 60034-1:2022), see [[nameplate-and-ratings|Nameplate and Ratings]].

#### Multiples and durations
Short-time overload is limited by two things: temperature rise (current-squared heating) and demagnetization (large current pushing the magnets). "2× for 30 s" and "1.5× for 5 min" are different capability grades and must be written as pairs — a multiple without a duration defines nothing.

#### The thermal time constant is the gate
The yardstick for "can this count as short-time" is the thermal time constant: typically tens of seconds to tens of minutes depending on size and cooling (order of magnitude). When the peak lasts close to or beyond it, the "short-time" margin is not free — that is a sustained duty and must go through thermal checking.

#### Criteria order
First check whether the duty-cycle peaks are truly short; then verify thermal time constant and cooling; finally set multiple and duration into the spec. Overload capability is ultimately backed by thermal and demagnetization checks (see [[thermal-check-design|Thermal Check]] and [[short-circuit-demag-protection|Short Circuit and Demagnetization Risk]]).

#### The rated-point calculation chain, with a worked example
Turn the load spectrum "30 N·m continuous at 3000 r/min" into a rated point in six steps:
1) Continuous power: P = T·n/9550 = 30 × 3000 / 9550 = 9.42 kW.
2) Pick the standard rating 11 kW (power-to-frame correspondence per GB/T 4772.1-2025); margin = 11 / 9.42 − 1 = 16.8%, inside the usual 10–20% band.
3) Motor rated torque: T_N = 9550 × 11 / 3000 = 35.0 N·m.
4) Load peak 2.5 × 30 = 75 N·m = 75 / 35.0 = 2.14 × the motor rating, lasting 10 s — multiple and duration as a pair.
5) Thermal check (first-order model): take τ = 25 min = 1500 s (typical, varies with size and cooling); design the 11 kW rating to run at ΔT_cont = 60 K, leaving 45 K below the F-class 105 K limit. The extra rise of the 10 s pulse ≈ (k² − 1)·ΔT_cont·t/τ = (2.14² − 1) × 60 × 10 / 1500 ≈ 1.4 K; total ≈ 61.4 K < 105 K → pass.
6) Result: rated 11 kW / 35.0 N·m / 3000 r/min, overload 2.14× for 10 s, thermal check passed. Replace 10 s with 10 min (600 s): the linear estimate ≈ 3.58 × 60 × 600 / 1500 ≈ 86 K, total ≈ 146 K; the exact exponential solution is ≈ 131 K — both far above 105 K, fail. That is exactly the fault in the quiz's "2.5× for 10 minutes" clause.

#### Duty types and ratings
- A rating must be attached to a duty type: S1 continuous, S2 short-time, S3 intermittent periodic, S9 non-periodic load and speed variations (S9 explicitly allows overloads well above the reference load). The same machine rated S1 versus S3 (say 40% cyclic duration factor) can differ by a frame size — "rated" means nothing without its duty type.
- A short-time rating (S2) answers "how long before the limit is exceeded", not "how many multiples are free"; intermittent duty (S3) looks at the cyclic duration factor and cycle length, not at the single peak.
- Vehicle drive motors carry both accounts in the agreement: rated for continuous duty, peak as a time-limited capability (GB/T 18488-2024 defines and tests rated and peak capability for drive motor systems; the exact peak duration and test conditions follow the standard text and the vehicle agreement).
- Standard basis: GB/T 755-2025 is identical to IEC 60034-1:2022 (IDT); duty codes and temperature-rise limits live in its text. Judging a 2025 rating with the old IEC 60034-1:2017 limit table is wrong.

#### The three ceilings on overload
The overload multiple is not a guess — take the smallest of three ceilings:
- Thermal ceiling: the extra short-time rise ≈ (k² − 1)·ΔT_cont·t/τ. With the numbers above — 45 K margin, τ = 1500 s — k = 2 lasts ≈ 45 / ((2² − 1) × 60 / 1500) = 375 s ≈ 6 min; k = 2.5 only ≈ 45 / ((6.25 − 1) × 60 / 1500) ≈ 214 s. The higher the multiple, the shorter the allowed time, falling with k².
- Demagnetization ceiling: a large current pushes the magnet operating point past the knee and demagnetizes it irreversibly; the higher the multiple and the hotter the magnet, the worse. This ceiling comes from the magnetic circuit and magnet grade, not from thermal mass (see [[short-circuit-demag-protection|Short Circuit and Demagnetization Risk]]).
- Inverter ceiling: power devices and the DC-link capacitor limit short-time current; if overcurrent protection always trips before thermal protection, the motor-controller match is wrong, not the motor's overload capability (see [[inverter-matching|Inverter Matching]]).
- Engineering footing: short-time overload is typically 1.5–3× for industrial machines and 2–3× peak for vehicle drives (typical values, varying with manufacturer, cooling and controller); either way the clause must read "multiple × duration" — one without the other defines nothing.

#### Common variants (typology)
For the same "2.5× peak for 10 minutes" requirement, four solutions, each with a price:
- Larger frame: thermal mass and cooling area both grow, τ lengthens and the same pulse raises less temperature; the price is volume, weight and cost, and possibly a forced change of mounting interface (change the frame number and the mounting dimensions change with it, GB/T 4772.1-2025).
- Stronger cooling (self-fan to forced air or water): heat rejection rises and τ shortens, so the overload duration can stretch a lot; the price is a cooling circuit, seals and maintenance points, and IP class plus condensation risk must be re-checked against GB/T 4942-2021.
- Higher magnet grade or thicker magnets: raises the demagnetization ceiling; the price is cost and magnetic-circuit space, usually with a re-check of cogging torque and back-EMF.
- Change the duty type or lower the cyclic duration factor: turns the peak from an "exception" into a duty the rating covers; the price is that the user's process cycle must match, or the site will still run it as S1.
One more footing comparison: industrial ratings (S1/S3, GB/T 755-2025) treat overload as the exception and judge by temperature-rise limits; vehicle peak ratings (GB/T 18488-2024) write peak into the nameplate and agreement and accept it as time-limited capability — the two footings cannot be swapped.

#### Failure modes and field criteria
- Overload duration too short or multiple too high: temperature rise passes the GB/T 755-2025 limit (F class, 105 K by resistance) and insulation ages faster. Criteria: thermal protection trips more often, resistance-method rise >105 K after shutdown, darkened and brittle winding overhangs, falling insulation resistance.
- Using peak as a continuous value: besides over-temperature, torque may droop at the end of the peak (local irreversible demagnetization). Criteria: back-EMF constant below the factory value at the same speed (typically >5% is abnormal, varying with manufacturer and magnet grade), higher no-load current, peak torque short of the agreed value.
- Underestimated thermal time constant: a clause computed as "short-time" is really a sustained duty, and temperature rise climbs cycle by cycle. Criteria: temperature rise does not converge over successive duty cycles, rising each cycle until it exceeds the limit.
- Inverter trips first: the motor still has thermal margin but the controller reports overcurrent or DC-link sag. Criteria: overcurrent protection trips before thermal protection; peak-phase current ripple and DC-link dip exceed the agreed values (see [[inverter-matching|Inverter Matching]]).
- Wrong duty type on the nameplate: rated S1 but used as S3, or the reverse. Criteria: the measured duty cycle does not match the nameplate's cyclic duration factor, and temperature rise exceeds the limit under sustained full load.

#### How to use the standard clauses
- GB/T 755-2025 Rotating machinery — Ratings and performance: the master standard for duty codes (S1/S2/S3/S9 etc.) and temperature-rise limits; published 2025-08-01, in force 2026-02-01, identical to IEC 60034-1:2022, replacing GB/T 755-2019.
- GB/T 1032-2023 Test methods for three-phase induction motors: test methods for temperature rise (resistance method), overload and torque characteristics — the data behind the checks.
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: test methods for PM machines; peak torque and temperature-rise tests follow it.
- GB/T 18488-2024 Drive motor system for electric vehicles: rated and peak capability, test methods and inspection rules for vehicle drive systems.
- Note: IEC 60034-1 moved from the 2017 to the 2022 edition, which GB/T 755-2025 adopts; quoting the old limit table no longer matches the current national standard.

Boundary: this card covers only how rated and overload clauses are set and how they are written as multiple × duration; temperature rise and the thermal time constant belong to [[thermal-check-design]], demagnetization to [[short-circuit-demag-protection]], inverter matching to [[inverter-matching]], duty and nameplate footing to [[nameplate-and-ratings]], the speed range to [[speed-range-design]], and test methods to [[test-overview]] and [[torque-speed-curve-test]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (one view type: curve): load spectrum — rated torque is the horizontal line; two short overload pulses rise above it, and a pulse counts as short-time only if far shorter than the thermal time constant">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="40" y1="40" x2="40" y2="178" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="40" y1="178" x2="370" y2="178" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="22" y="48" font-size="12" fill="var(--text-2)">Torque</text>
    <text x="352" y="174" font-size="12" fill="var(--text-2)">Time</text>
    <line x1="40" y1="128" x2="370" y2="128" stroke="var(--brand)" stroke-width="1.6"/>
    <text x="44" y="150" font-size="13" fill="var(--brand)">Rated torque</text>
    <path d="M70 128 V92 H104 V128" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <path d="M180 128 V72 H270 V128" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="225" y="58" text-anchor="middle" font-size="13" fill="var(--orange)">Short overload</text>
    <line x1="225" y1="62" x2="225" y2="72" stroke="var(--orange)" stroke-width="1"/>
    <text x="40" y="198" font-size="12" fill="var(--text-3)">Curve chart: peak ≪ thermal time constant</text>
    <text x="40" y="215" font-size="12" fill="var(--text-3)">= short-time overload; else re-check as continuous</text>
  </g>
</svg>
```

### 一句话
Rated holds forever; a peak counts as overload only if short.

### 使用场景
**什么时候用**
- Writing the rated and peak clauses of the spec table
- Judging whether duty-cycle peaks can be absorbed as short-time overload
- Reviewing nameplates and agreements for paired duty type and overload duration

**什么时候不用**
- Deep in thermal/demagnetization checking — see [[thermal-check-design|Thermal Check]]
- Building the duty cycle itself — see [[requirements-and-specs|Requirements and Specifications]]
- Wanting the worked example — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: The spec table's spine: the rated point sets the baseline, the overload clause sets the ceiling

1. Take the rated point —— heaviest continuous duty segment
2. Declare the duty type —— S1/S3 etc. paired with the rating
3. Fix the overload clause —— multiple and duration as a pair
4. Back it with checks —— thermal and demagnetization gates

### 容易混淆
- vs **Peak torque on the nameplate**：peak is valid only within its stated duration; selecting on peak as if sustained is a classic failure source.
- vs **Stall torque**：stall is the zero-speed special case (defined at s=1 for induction machines), a different footing from rated/peak (see [[torque-speed-curve-test|Torque-Speed Curve Test]]).
- vs **Duty type**：S1/S3 is not "light vs heavy load" but "time structure"; the same load has different rated values under different duty types.

### 选择题
The duty requires "2.5× rated torque for 10 minutes". The main problem with this clause?
- A. 2.5× is impossible
- B. The duration may exceed the thermal time constant, so it cannot count as short-time overload — thermal must be checked as a sustained duty
- C. 10 minutes is too short
- D. It is unrelated to duty type
答案: B
解析: Short-time overload presupposes a duration far below the thermal time constant; 10-minute heat accumulation must be verified as sustained heating — the clause needs shorter duration, lower amplitude, or more cooling.

### 接下来学什么
- [[speed-range-design]] —— beyond the rated point, how the speed range extends
- [[thermal-check-design]] —— the final backing of overload capability

### 来源
- IEC 60034-1:2017 Rotating Electrical Machines — Part 1: Rating and Performance: International Electrotechnical Commission, 2017
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.2: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 755-2025 Rotating Machinery — Ratings and Performance (published 2025-08-01, in force 2026-02-01; identical to IEC 60034-1:2022; replaces GB/T 755-2019): SAMR and SAC, 2025
- IEC 60034-1:2022 Rotating Electrical Machines — Part 1: Rating and Performance: International Electrotechnical Commission, 2022 (current edition)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors: SAMR and SAC, 2023
- GB/T 22669-2008 Test Methods for Three-Phase Permanent Magnet Synchronous Motors: AQSIQ and SAC, 2008
- GB/T 18488-2024 Drive Motor System for Electric Vehicles: SAMR and SAC, 2024
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers and Flange Numbers: SAMR and SAC, 2025
- GB/T 4942-2021 Rotating Electrical Machines — Classification of Degrees of Protection Provided by Enclosures (IP Code): SAMR and SAC, 2021
