## 510. Demagnetization Curve and Working Point

- id: `demag-curve-working-point`
- 主题: `t5`

### 你可能会说

> Design reviews insist "keep the working point above the knee" — what does the demag curve look like, and how is the working point determined?

### 是什么
The demagnetization curve traces flux density falling from remanence Br as reverse field grows (the second quadrant); its intersection with the magnetic circuit's load line sets the working point — normal running slides reversibly along the curve, but once pushed past the knee (the bend where the curve starts plunging) the loss is permanent.

### 别名
Second-quadrant curve、Demag curve、Magnet working point、Load-line intersection

### 正文分点
#### What the curve looks like: two lines, one bend
The horizontal axis runs rightward as reverse field H (kA/m), the vertical axis upward as flux density B (T). Starting from Br on the vertical axis, the curve descends gently (the linear region), then after the "knee" plunges toward zero — below the knee is a cliff. Two lines actually live on this chart:
- The B-H curve (normal curve): vertical axis B; where it meets the horizontal axis is Hcb.
- The J-H curve (intrinsic curve): vertical axis is intrinsic magnetization J = B − μ0H; where it meets the horizontal axis is Hcj. Because J strips the "vacuum part" out of B, the intrinsic curve lies outside the B-H curve and its knee sits farther out — whether the magnet demagnetizes is judged on the intrinsic knee; reading only the B-H curve underestimates the risk.
The linear-region slope is the recoil permeability μ0μr: μr for NdFeB is typically about 1.05 (typical values, by grade), close to air — which is why a PM magnetic circuit can be approximated as a constant-flux source plus one large air gap. Engineering also looks at "squareness" = Hk/Hcj, where Hk is the reverse field at which B falls to 0.9Br; higher squareness means a squarer curve, a knee further right and better demag resistance, with good grades commonly above 0.9 (typical values, by grade and temperature).

#### Where the working point comes from: load line and permeance coefficient
Installed in a circuit, the magnet faces a fixed "demand ratio" from air gap and iron, written as a line through the origin: Bm = μ0·Pc·(−Hm), with slope set by the permeance coefficient Pc (circuit permeance over the magnet's own permeance) — that line is the load line. Pc physically means "how much the circuit magnifies the magnet's geometry": thicker magnet, smaller gap, larger Pc, steeper load line.
Substituting the load line into the linear-region approximation Bm ≈ Br + μ0μr·Hm (Hm negative) gives the intersection:
- Bm ≈ Br·Pc/(μr + Pc), often written Bm ≈ Br·Pc/(Pc+1) with μr≈1
- |Hm| ≈ Br/[μ0(Pc+1)]
Example: Br = 1.2 T and Pc = 4 give Bm ≈ 0.96 T and |Hm| ≈ 191 kA/m — that is the "working point". Surface-mounted rotors typically run Pc 1–3 and interior (V-shape/bar-shape) rotors reach 3–6 through flux concentration (typical values); passenger-car traction motors commonly use air gaps of 0.5–1.0 mm and magnet thickness of 2–5 mm (typical values, platform-dependent). Widening the gap from 0.5 mm to 1.0 mm lowers Pc and moves the working point toward the knee — structural changes must be re-checked, never reused from the old point.

#### Reversible vs irreversible: the recoil line is the divide
Inside the linear region, load swings only slide the point along the curve and removing the disturbance restores the density: reversible. Once pushed past the knee, removing the field does not return the point along the original curve but along a "recoil line" of slope μ0μr — the density at zero field is now below the original Br, and the difference is the irreversible loss (quantitative split and temperature coefficients in [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).
So "will it demagnetize" is not about how much current flowed but about the farthest point reached on the curve: if that point stayed above the knee, the return is reversible; cross the knee once and the magnet permanently loses a step that cooling will not restore.

#### The design criterion: stack the worst cases
One sentence: under the worst stacking (peak temperature + largest demag current + short-circuit transient), the working point must stay above the knee with margin. The check runs in four steps:
1. Take the curve at the highest working temperature (heat shrinks both Br and Hcj, moving the whole hot knee left).
2. Compute the worst reverse H at that temperature — the field from the short-circuit transient or the largest braking current.
3. Intersect with the load line for the "worst working point".
4. Compare with the hot knee, confirming it stays above with margin.
How much margin has no unified national-standard number; it comes from customer specifications or company design rules. Most "safe when cold" field failures are step 1 done on the cold curve. NdFeB temperature coefficients are typically about −0.11 %/℃ for Br and −0.5 %/℃ for Hcj (typical values, by grade; low-coercivity grades fall faster) — a few tens of degrees is enough to move the knee noticeably inward.

#### Failure and field criteria
- Irreversible demagnetization: torque fades after hot running plus heavy current and does not recover on cooling; three-phase no-load back-EMF is unbalanced; a gauss-meter sweep shows individual poles clearly below their neighbours. Criteria: a still-low cold re-measurement plus an abnormal neighbour-pole difference — both together confirm demag (re-measure per GB/T 3217-2013, thresholds per customer specification).
- Reversible temperature loss: low torque while hot, recovered on cooling — reversible, not a failure.
- Weak as delivered (not demag): balanced phases but a proportionally low whole-machine back-EMF and low torque per amp, pointing at grade or magnetization (see the field split in [[remanence-and-coercivity|Remanence and Coercivity]]).
- A "non-square" curve: incoming material with poor squareness has its knee further left and demagnetizes more easily when hot — incoming verification should also check squareness (curve measured per GB/T 3217-2013, then calculated), not only Br/Hcj.

#### How to use the standard clauses
GB/T 3217-2013 "Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties" rules how the curve is measured: the test methods for Br, Hcb, Hcj and (BH)max are all there, and incoming verification and failure diagnosis rely on its data. GB/T 13560-2017 "Sintered Neodymium-Iron-Boron Permanent Magnet Materials" rules grade tiers: the minimum Br, Hcb and Hcj of every tier are in the standard, and a measured curve only means something once mapped back to a tier. Used together: measure the curve and knee per 3217, judge the tier per 13560, then run the working-point check on the hot curve. "How much margin above the knee" has no unified national-standard limit — it belongs in the design inputs from customer specifications or company rules; if you cannot find a public clause, say so rather than inventing a number.

Boundary: this card covers the curve shape (both B-H and intrinsic J-H), how the load line and permeance coefficient fix the working point, the reversible/irreversible divide and the four-step check; how much heat shrinks the curve and how to take the coefficients belong to [[temperature-effects-on-magnets]], how far short-circuit current pushes the point to [[short-circuit-demag-protection]], and the Br/Hc quantities themselves to [[remanence-and-coercivity]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Second-quadrant demag curve with load line (curve view): the curve eases down from Br then plunges past the knee; a green dashed load line from the origin crosses it at the working point, and right of the knee the loss is irreversible">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="64" y1="180" x2="370" y2="180" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="64" y1="180" x2="64" y2="44" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M64 36 L60 45 L68 45 Z" fill="var(--text-3)"/>
    <path d="M378 180 L369 176 L369 184 Z" fill="var(--text-3)"/>
    <text x="40" y="40" font-size="12" text-anchor="middle" fill="var(--text-2)">B ↑</text>
    <text x="336" y="170" font-size="12" text-anchor="middle" fill="var(--text-2)">Reverse H →</text>
    <path d="M64 64 C110 66 160 80 212 104 C232 114 244 140 252 176" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="64" y1="180" x2="300" y2="32" stroke="var(--green)" stroke-width="1.6" stroke-dasharray="5 4"/>
    <path d="M300 32 L291 33 L294 41 Z" fill="var(--green)"/>
    <circle cx="64" cy="64" r="4" fill="var(--orange)"/>
    <circle cx="196" cy="97" r="4.5" fill="var(--purple)"/>
    <circle cx="225" cy="111" r="4" fill="var(--green)"/>
    <text x="46" y="58" font-size="13" text-anchor="middle" fill="var(--text-2)">Br</text>
    <line x1="53" y1="58" x2="60.6" y2="61.9" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="196" y="70" font-size="13" text-anchor="middle" fill="var(--text-2)">Working point</text>
    <line x1="196" y1="76" x2="196" y2="92" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="252" y="96" font-size="13" text-anchor="middle" fill="var(--text-2)">Knee</text>
    <line x1="240" y1="101" x2="229.4" y2="109.9" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="333" y="48" font-size="13" text-anchor="middle" fill="var(--text-2)">Load line</text>
    <line x1="315" y1="52" x2="302" y2="33" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Working point sits where curve meets load line; past the knee is a cliff.

### 使用场景
**什么时候用**
- Checking demag margin: hot curve plus demag current
- Discussing how air gap and magnet thickness move the working point
- Failure analysis of "torque has faded": ruling demag in or out

**什么时候不用**
- Material or grade choice — back to the family and grade cards
- The flux magnitude itself — pair with [[air-gap-flux-and-psi-f|Air-Gap Flux and Flux Linkage]]
- Aging mechanism details — the temperature-effects card

### 主线位置
当前: 3
标题: 拆解部件
说明: The hinge card of the magnet chain: curve, load line and the safety criterion

1. Know the curve —— from Br, linear region, knee, cliff
2. Know the load line —— the circuit's demand ratio; the intersection is the point
3. Split reversible —— sliding in the linear region; past the knee, no return
4. Keep the criterion —— hot curve + max demag current still above the knee

### 容易混淆
- vs **Hysteresis loop (t2)**：the loop is the full closed magnetization ring; the demag curve is only its second-quadrant segment — engineering mostly uses that segment.
- vs **The knee**：the knee is a spot on the curve (the bend); the working point is a running state — one lives on the chart, the other in the circuit.
- vs **Temperature coefficients**：coefficients describe how the curve shrinks with heat; the working-point check uses the shrunk curve — they work together.

### 选择题
A prototype has ample cold demag margin, but after a hot summer run under heavy load its torque faded and never recovered. What most likely happened?
- A. The hot working point was pushed past the knee — irreversible demagnetization
- B. The winding burned out
- C. A bearing failed
- D. The inverter limited current
答案: A
解析: Cold safety does not guarantee hot safety — heat shrinks the whole curve, and stacking demag current pushes the point over the knee for permanent loss, matching the unrecovered torque fade.

### 接下来学什么
- [[temperature-effects-on-magnets]] —— how heat shrinks the whole curve
- [[short-circuit-demag-protection]] —— where short-circuit current pushes the point

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 3 "Magnetic Circuit Calculation for PM Machines" §3.1 Equivalent Magnetic Circuit, §3.2 Analytical Solution of the Equivalent Circuit: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 3217-2013 "Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties": measurement of Br, Hcb, Hcj, (BH)max and the demag curve
- GB/T 13560-2017 "Sintered Neodymium-Iron-Boron Permanent Magnet Materials": grade series and minimum Br, Hcb, Hcj, (BH)max for each tier