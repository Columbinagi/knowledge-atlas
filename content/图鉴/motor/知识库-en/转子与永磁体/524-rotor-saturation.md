## 524. Rotor Magnetic Saturation

- id: `rotor-saturation`
- 主题: `t5`

### 你可能会说

> Isn't core saturation a bad thing? Yet rotor designers say "let the bridge saturate first" — saturation as a design tool?

### 是什么
Saturation is the permeability collapse once flux density passes the knee; on the rotor the bridge, yoke and teeth saturate in different degrees — the bad side is leakage and falling inductance, the good side is that "the bridge saturates first" is exactly the salience switch.

### 别名
Magnetic saturation、Rotor density saturation、Core saturation state、Saturation-by-design

### 正文分点
#### What saturation is
Push a ferromagnet past its knee and further excitation barely raises density — the material is "full". In circuit language: reluctance stops being constant and climbs quickly with density (mechanism in [[magnetization-curve|Magnetization Curve and Saturation]]). The densest rotor spot saturates first.

#### Who saturates first on the rotor
By density ranking: the flux bridge (the whole pole's flux squeezed through a strip) → the yoke inside the magnets (all-pole flux converging) → teeth and the rest of the yoke. The bridge is "saturated by design"; yoke and teeth are "guarded against by calculation" — one phenomenon, two uses (the bridge's trick in [[flux-barriers-and-bridges|Flux Barriers and Bridges]]).

#### The two faces
Bad: once leakage paths saturate too, they stop blocking leakage and useful flux drops; inductance falls with saturation, affecting weakening and control (control in part 4); local high density raises iron loss. Good: bridge saturation switches on salience — reluctance torque and the Lq/Ld gap come from it; without bridge saturation, the IPM's "salient" label would be hollow.

#### How to check it
The magnetic-circuit check lists density at tooth, yoke and bridge separately: first compute density as "flux per pole ÷ net area at that spot" (net area = stack length × stacking factor × geometric width), then read the material's B–H curve for the MMF demand, and finally label each spot "allowed to saturate / near the knee / margin kept" (method in [[magnetic-circuit-check|Magnetic Circuit Check]]). Saturation is a design state, not an accident — every narrow slit and strip on the drawing conducts the saturation map. Do at least two tables: rated point and overload point; checking only the rated point is like testing brakes only on a flat road.

#### Saturation as a cap: the bridge's leakage ceiling
Once the bridge saturates, the leakage it carries no longer grows with a stronger magnet — density inside the bridge is pinned near the saturation value, so the leakage ceiling is roughly "saturation density × bridge cross-section". This is more useful than "a saturated bridge behaves almost non-magnetically": a higher-grade or thicker magnet does not raise bridge leakage, which is set by geometry; conversely, every bit of extra bridge width raises the ceiling proportionally. Numbers: two 2 mm wide bridges over a 120 mm stack give 480 mm² total; at 2.0 T in the bridge (typical saturated value), the capped leakage is about 0.96 mWb per pole.

#### The density account: a four-pole worked example
Take a φ200 mm, 4-pole rotor with a 120 mm stack: pole pitch = πD/2p ≈ 157 mm; with 0.9 T air-gap density and a 0.75 pole-arc factor, flux per pole Φ = 0.9 T × 157 mm × 0.75 × 120 mm ≈ 12.7 mWb. With a 30 mm inner yoke, each pole's flux splits into two circumferential paths, so yoke density ≈ 12.7 mWb ÷ (2 × 30 mm × 120 mm) ≈ 1.77 T — right on the silicon-steel knee (non-oriented electrical steel saturates at about 1.8–2.0 T, depending on grade). The 0.96 mWb bridge leakage is about 7.5% of that 12.7 mWb: the flux tax this rotor pays for its bridges. With these three numbers saturation stops being an adjective: 1.77 T is computed, and how much margin to keep is chosen.

#### Dimension chain and tolerances: bridge width, yoke thickness, stacking
- Bridge width: commonly 1–3 mm (typical structural value, varying with rotor diameter and speed); punching tolerance commonly ±0.03–0.05 mm (typical stamping value). On a 2 mm bridge a 0.1 mm shift is 5% of the cross-section; the leakage ceiling and the bridge-root stress move in the same direction.
- Yoke thickness: back-calculate from "flux per pole ÷ (2 × yoke thickness × stack length)" — fix the allowed density first, then the thickness. Shrinking the yoke of the example from 30 mm to 28 mm raises its density from 1.77 T to about 1.9 T; past the knee permeability collapses, MMF demand multiplies and copper loss follows.
- Stacking factor: 0.95–0.97 (typical process value); density is computed on net iron area, so every 0.01 drop raises density about 1% for the same flux — a nonlinear amplifier for a yoke already at the knee.
- Air gap: single-sided gaps commonly 0.5–1.0 mm (typical design value, with rotor diameter); the larger the gap, the more MMF is spent in air and the smaller the marginal effect of core saturation — the "anti-saturation" side of a large gap, paid for with reduced output from the same magnets.

#### Two design routes: where to allow saturation
Route one, keep margin: widen the bridges, thicken the yoke, hold tooth density at 1.5–1.6 T — strong overload capability, linear inductance, easy control; the price is a heavy core, a higher leakage ceiling and lower torque density from the same magnets.
Route two, local saturation by design: saturate only the bridges (and part of the yoke), keep 0.1–0.2 T margin in teeth and main yoke — leakage capped, light core, strong salience; the price is inductance collapsing under overload, a softer torque-per-amp curve, and loss plus temperature concentrating at bridge roots and the yoke.
Neither is right or wrong; it depends on the duty weighting: a traction motor chasing cycle efficiency and field-weakening speed tends toward route two, while a duty with heavy short-time overload (checked at 2× torque) sits closer to route one. The verdict is not rhetorical — it is in the two density tables of the magnetic-circuit check.

#### Common variants (typology)
By "where saturation is allowed", four types:
- Bridge-saturation type: only the flux bridges run deeply saturated, teeth and yoke keep margin; the most common, strong salience, capped leakage, with the bridge as the single weak point.
- Yoke-saturation type: a thin rotor yoke running at the knee; light core, but weak overload capability and large parameter drift in the weakening region.
- Full-margin type: generous bridge width and yoke thickness, all densities held below 1.5 T; best overload and linearity, heaviest core and lowest torque density.
- Local micro-saturation type: small saturation only at pole-shoe tips or bridge roots, used to shave air-gap density peaks and cut torque ripple; the price is concentrated local loss and temperature rise.
The dividing line is not drawing style but the two tables: rated-point density and overload-point density.

#### Failure modes and field criteria
- Overload where "current rises but torque does not": past the knee, the torque gain from the same 100 A is only about half the linear value (criterion per the design torque/current curve); on the bench the torque-per-amp ratio goes visibly soft and the current loop runs into its limit.
- Flat-topped no-load back-EMF: an over-saturated circuit flattens the top of the back-EMF wave and raises the third harmonic; check it with the no-load and parameter-measurement tests of GB/T 1029-2021 Test methods for three-phase synchronous machines (specific items and criteria per the standard text).
- Local overheating: high density in the yoke and bridge concentrates iron loss and magnetostriction, raising rotor temperature; temperature rise is judged under the limits of GB/T 755-2025 Rotating electrical machines — Rating and performance (limits per the standard text). A hotter rotor shifts the magnet operating point down and raises demagnetization risk — but that is the magnet side; this card only follows the "core saturation → loss → temperature rise" chain.
- Vibration and noise: saturation harmonics and magnetic asymmetry appear at orders such as twice the electrical frequency; vibration is judged by GB/T 10068-2020 Mechanical vibration of machines with shaft centre heights of 56 mm and above — measurement, evaluation and limits, using the vibration velocity r.m.s. (mm/s) against the limits (limits per the standard text and machine category).
- A sudden inductance drop in the weakening region: Lq below design, current-loop gain mismatch, current oscillation at high speed; suspect saturation first, demagnetization second — demagnetization lowers back-EMF permanently, saturation appears only under load and recovers when the load is removed.

#### How to use the standards
- GB/T 2521.1-2016 Cold-rolled electrical steel — Part 1: Grain non-oriented steel strip (sheet) covers nominal thickness and magnetic-property grades: derive saturation margin from the guaranteed magnetic induction, and never cross-apply one grade's B–H curve to another.
- GB/T 1029-2021 Test methods for three-phase synchronous machines covers test items and methods: use no-load and parameter tests to verify saturation.
- GB/T 755-2025 Rating and performance for rotating electrical machines covers temperature rise and rating: saturation-driven loss growth ends up in temperature rise.
- GB/T 10068-2020 covers vibration evaluation: vibration from saturation harmonics is judged there.
Match them in drawing review: material grade → 2521.1, saturation level → 1029, temperature rise → 755, vibration → 10068; none of them tells you how wide a bridge should be — that is magnetic-circuit and strength checking.

Boundary: this card covers only where saturation appears on the rotor, how to compute it, and its two sides; the physics belongs to [[magnetization-curve|Magnetization Curve and Saturation]], the bridge structure and leakage to [[flux-barriers-and-bridges]], inductance plus field weakening to part 4, magnet demagnetization and operating points to the magnet-physics chain (from 504), and stator tooth/yoke circuit checks to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor cross-section (cut perpendicular to the axis, four-pole schematic): the iron core is hatched, magnet slots are left white with orange magnet arcs, four dark flux bridges (highest density, saturating first), the inner yoke in a medium tint and the pole shoes lightest; darker means higher flux density, and the centre is the shaft bore">
  <defs>
    <pattern id="h524" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="198" cy="108" r="90" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="198" cy="108" r="84" fill="url(#h524)" stroke="var(--text-2)" stroke-width="2.2"/>
    <circle cx="198" cy="108" r="51" fill="none" stroke="var(--brand)" stroke-opacity=".5" stroke-width="9"/>
    <g transform="rotate(0 198 108)"><path d="M256.2 59.1 A76 76 0 0 1 256.2 156.9" fill="none" stroke="var(--brand)" stroke-opacity=".13" stroke-width="12"/></g>
    <g transform="rotate(90 198 108)"><path d="M256.2 59.1 A76 76 0 0 1 256.2 156.9" fill="none" stroke="var(--brand)" stroke-opacity=".13" stroke-width="12"/></g>
    <g transform="rotate(180 198 108)"><path d="M256.2 59.1 A76 76 0 0 1 256.2 156.9" fill="none" stroke="var(--brand)" stroke-opacity=".13" stroke-width="12"/></g>
    <g transform="rotate(270 198 108)"><path d="M256.2 59.1 A76 76 0 0 1 256.2 156.9" fill="none" stroke="var(--brand)" stroke-opacity=".13" stroke-width="12"/></g>
    <g transform="rotate(0 198 108)"><path d="M247.5 70.7 A62 62 0 0 1 247.5 145.3" fill="none" stroke="var(--surface)" stroke-width="16"/><path d="M249.4 73.3 A62 62 0 0 1 249.4 142.7" fill="none" stroke="var(--orange)" stroke-width="9"/></g>
    <g transform="rotate(90 198 108)"><path d="M247.5 70.7 A62 62 0 0 1 247.5 145.3" fill="none" stroke="var(--surface)" stroke-width="16"/><path d="M249.4 73.3 A62 62 0 0 1 249.4 142.7" fill="none" stroke="var(--orange)" stroke-width="9"/></g>
    <g transform="rotate(180 198 108)"><path d="M247.5 70.7 A62 62 0 0 1 247.5 145.3" fill="none" stroke="var(--surface)" stroke-width="16"/><path d="M249.4 73.3 A62 62 0 0 1 249.4 142.7" fill="none" stroke="var(--orange)" stroke-width="9"/></g>
    <g transform="rotate(270 198 108)"><path d="M247.5 70.7 A62 62 0 0 1 247.5 145.3" fill="none" stroke="var(--surface)" stroke-width="16"/><path d="M249.4 73.3 A62 62 0 0 1 249.4 142.7" fill="none" stroke="var(--orange)" stroke-width="9"/></g>
    <g stroke="var(--brand)" stroke-width="4.5" stroke-linecap="round">
      <line x1="233.4" y1="143.4" x2="256" y2="166"/>
      <line x1="162.6" y1="143.4" x2="140" y2="166"/>
      <line x1="162.6" y1="72.6" x2="140" y2="50"/>
      <line x1="233.4" y1="72.6" x2="256" y2="50"/>
    </g>
    <circle cx="198" cy="108" r="14" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <text x="40" y="34" fill="var(--text)">Bridge</text>
    <line x1="92" y1="34" x2="141" y2="51" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="34" fill="var(--text)">Magnet</text>
    <line x1="298" y1="40" x2="254" y2="82" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="40" y="176" fill="var(--text)">Inner yoke</text>
    <line x1="92" y1="172" x2="150" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="300" y="176" fill="var(--text)">Pole shoe</text>
    <line x1="296" y1="172" x2="269.4" y2="134" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="198" y="214" font-size="12" text-anchor="middle" fill="var(--text-3)">Cross-section (schematic): darker = higher flux density</text>
  </g>
</svg>
```

### 一句话
Density ranking: bridge saturates first, then the inner yoke; teeth keep margin.

### 使用场景
**什么时候用**
- Magnetic-circuit checks: judging density margin region by region
- Explaining "why bridge width deliberately saturates it"
- Analyzing inductance drop inside the weakening region

**什么时候不用**
- Saturation physics — the magnetization-curve card (t2)
- Bridge structural loads — the barrier-bridge card
- Stator tooth/yoke design — the t8 magnetic-circuit check covers it

### 主线位置
当前: 3
标题: 拆解部件
说明: The circuit's "full" state: half weapon, half risk on the rotor

1. Revisit the mechanism —— past the knee, permeability collapses
2. Rank the spots —— bridge first, inner yoke next, teeth after
3. Split friend and foe —— bridge by design, yoke/teeth by guard
4. Learn the check —— three density accounts, allowed and forbidden clear

### 容易混淆
- vs **Hysteresis (t2)**：hysteresis is loss from repeated magnetizing; saturation is density topping out — different dimensions.
- vs **Thermal demag**：thermal demag is permanent loss in the magnet body; saturation is a temporary core state (reverts when excitation drops) — recoverability differs.
- vs **Overload**：overload is current beyond limits; saturation is density beyond limits — big current does not always saturate, saturation usually traces to narrow geometry.

### 选择题
An IPM shows clearly falling Lq inside its field-weakening region. The most likely cause?
- A. Large currents saturate the circuit (bridge and yoke), dropping permeability
- B. Permanent magnet demagnetization
- C. Winding resistance rising
- D. Temperature dropping
答案: A
解析: High-current excitation saturates the circuit, lowering permeability and inductance — the common cause in the weakening region; permanent demag, resistance and cooling do not fit an inductance drop.

### 接下来学什么
- [[magnetic-circuit-check]] —— the formal three-density check
- [[flux-barriers-and-bridges]] —— the bridge trick in detail

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure of PM synchronous motors): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.1-2016《全工艺冷轧电工钢 第1部分：晶粒无取向钢带（片）》Fully processed cold-rolled electrical steel — Part 1: Grain non-oriented steel strip (sheet): SAC/TC, 2016 (nominal thickness 0.35/0.50/0.65 mm series; magnetic induction and loss grades)
- GB/T 1029-2021《三相同步电机试验方法》Test methods for three-phase synchronous machines: SAMR/SAC, 2021 (test items and methods)
- GB/T 755-2025《旋转电机 定额与性能》Rotating electrical machines — Rating and performance: SAMR/SAC, 2025 (temperature-rise limits and rating)
- GB/T 10068-2020《轴中心高为 56 mm 及以上电机的机械振动 振动的测量、评定及限值》Mechanical vibration of machines with shaft centre heights of 56 mm and above — measurement, evaluation and limits: SAMR/SAC, 2020 (vibration measurement, evaluation and limits)