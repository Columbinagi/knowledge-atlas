## 512. Energy Product

- id: `energy-product-bhmax`
- 主题: `t5`

### 你可能会说

> What is the (BH)max on a datasheet? Why do people say it decides "how big a magnet block is needed for the same power"?

### 是什么
The energy product is the maximum of "flux density × demag field" along the demagnetization curve — the (BH)max; it measures a magnet's overall ability to supply field, and doubling it roughly halves the magnet volume needed for the same circuit.

### 别名
Maximum energy product、(BH)max、Energy density figure、Magnet grade magnitude

### 正文分点
#### Where the definition comes from
Pick a point on the demagnetization curve and multiply its vertical coordinate B by its horizontal coordinate H: that is the area of the rectangle spanned to the two axes. Slide along the curve and the largest area is (BH)max — a composite score of how "tall and left-leaning" the curve is. The unit is kJ/m³ (kilojoules per cubic metre); the bigger the number, the more concentrated the magnet.

#### Unit conversion and the theoretical ceiling
Two unit systems are common: kJ/m³ in SI and the industry habit MGOe (megagauss-oersted). The conversion is 1 MGOe ≈ 7.96 kJ/m³, so N52's 422 kJ/m³ is about 53 MGOe — when reading the two tables side by side, do not mistake 42 for 400.
Physics caps the value: for a straight demag curve, (BH)max ≤ Br²/(4μ0), with μ0 = 4π×10⁻⁷ H/m. Substituting Br = 1.4 T gives about 390 kJ/m³; Br = 1.47 T gives about 430 kJ/m³. That is why commercial grades saturate around the N52 tier: going higher needs more Br, and the iron/dysprosium balance has already pushed Br to the material limit. The squareness and knee of a real curve mean measured values only reach about nine tenths of the theoretical ceiling (typical values, vary by grade).

#### It sets the volume floor
For the same air-gap flux demand, a higher energy product delivers with less volume — that is where grade numbers come from (the 52 in N52 means the 52 MGOe tier, roughly 400 kJ/m³; for reading grades see [[magnet-grade-families|Magnet Grade Families]]). A feel for magnitudes: ferrite around 30 kJ/m³, NdFeB in the 300–400 kJ/m³ range — the numeric basis for NdFeB taking only a fraction of the volume (vendor data rules).

#### The volume algebra
Engineers estimate magnet volume by energy: the magnetic energy in the gap is Wg = Bg²/(2μ0) × Vg, while the magnet can supply Wm = (BH)max/2 × Vm × k (k is utilization, covering leakage and working-point departure from the peak-product point). Equating the two gives
Vm = Bg² · Vg / (μ0 · (BH)max · k).
Worked example (illustrative): Bg = 0.9 T, gap volume Vg = 100 cm³, (BH)max = 350 kJ/m³, k = 0.5, then Vm ≈ 0.81×10⁻⁴ / (4π×10⁻⁷ × 3.5×10⁵ × 0.5) ≈ 3.7×10⁻⁴ m³, about 370 cm³. The energy product sits in the denominator — the algebra behind "double the product, roughly halve the volume"; Bg is squared, so raising the gap flux density grows the magnet faster than a better product saves it. The example is for side-by-side comparison only; it does not replace a finite-element magnetic-circuit check.

#### It combines the two legs
The energy product is Br and Hc's "combined score": high Br with too-low Hc, or high Hc with too-low Br, both cap the product — which is why selection watches both legs and finally compares by energy product (the legs themselves in [[remanence-and-coercivity|Remanence and Coercivity]]). Note that it carries no temperature information — the usable product at heat is discounted, so selection must stack the heat class on top.

#### Temperature and working-point discounts
(BH)max is a number at 20 ℃ on an ideal working point. Hot: Br falls at roughly -0.1%/K, and (BH)max follows Br² — over 100 K, Br drops about 10% and the product keeps only 0.9² ≈ 0.81; the real working point is off the peak-product point, leakage adds another cut, so the effective product often lands around six tenths of the nameplate value (estimate, varies by circuit). Use "nameplate product × temperature discount × working-point discount" as the effective product, or you get the classic accident: a volume sized for 350 kJ/m³ that measures short on flux (temperature coefficients in [[temperature-effects-on-magnets|Temperature Effects on Magnets]], working point in [[demag-curve-working-point|Demagnetization Curve and Working Point]]).

#### What the standards say about this number
GB/T 13560-2017 《烧结钕铁硼永磁材料》Sintered Neodymium-Iron-Boron Permanent Magnet Materials is the incoming-inspection basis: it classifies grades by maximum energy product, remanence and intrinsic coercivity, and its grade table lists the magnetic requirements and inspection rules per grade — if the drawing says N42SH, incoming parts are accepted against that grade's lower limits, not against a supplier's verbal "42 tier". Measurement follows GB/T 3217-2013 《永磁（硬磁）材料 磁性试验方法》, which fixes the test conditions for Br, Hcb, Hcj and (BH)max; readings differ with temperature and fixture, so an acceptance report must state which standard and which temperature produced the numbers. The grade designation system traces back to GB/T 17803-2015 《稀土产品牌号表示方法》, which sets the hierarchy of product designations, with maximum energy product as one of the main nominal items. Exact tolerances per grade are set by the grade table in the body of GB/T 13560-2017; this card does not transcribe that table.

#### Do not overfit it
Maximizing (BH)max assumes an ideal magnetic circuit; real circuits have leakage, saturation and working-point offsets, so the effective product runs below (BH)max. Use it as a volume budget and for proposal comparison, not as a precise predictor — circuit detail belongs to [[demag-curve-working-point|Demagnetization Curve and Working Point]] and the magnetic-circuit check.

#### Failure modes and field criteria
- Mixed or overstated grades: incoming (BH)max below the grade's lower limit is a reject under the inspection rules of GB/T 13560-2017; the quick field check is to spot-test Br and Hcj against a retained sample of the same batch, or to magnetize a small coupon and compare flux — a deviation beyond the grade tolerance means return.
- Swapping in a higher-product grade without checking Hcj: same size, N52, then a hot locked-rotor event demagnetizes the magnets — the symptom is falling back-EMF and rising current for the same torque; the criterion is remeasuring Br or the back-EMF constant Ke after cooling to 20 ℃: still more than 2% below the initial value and not recovering means irreversible demagnetization (threshold per vendor guarantee or customer spec; no unified national threshold exists).
- Dimensional chain: magnet thickness tolerance eats the air gap directly — surface-mounted magnets are commonly around 3 mm thick with a thickness tolerance around ±0.05 mm (typical values, vary by vendor), so the drawing must lock magnetic performance and thickness tolerance together.

Boundary: this card covers only the definition of (BH)max, unit conversion, the theoretical ceiling, the volume algebra and the limits of use; standards and test methods appear only as far as they bear on this number. What Br and Hc each mean belongs to [[remanence-and-coercivity]], how the working point is fixed to [[demag-curve-working-point]], and grade numbers with heat letters to [[magnet-grade-families]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart: the second quadrant of a demagnetization curve with reverse field H on the horizontal axis and flux density B on the vertical axis; a point on the curve is projected to both axes to form a rectangle whose area equals the energy product at that point, and the largest area is marked (BH)max">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="70" y1="190" x2="378" y2="190" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="70" y1="190" x2="70" y2="42" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M70 34 L65 44 L75 44 Z" fill="var(--text-3)"/>
    <path d="M386 190 L376 185 L376 195 Z" fill="var(--text-3)"/>
    <text x="30" y="44" font-size="12" fill="var(--text-2)">B ↑</text>
    <text x="345" y="206" font-size="12" fill="var(--text-2)">H →</text>
    <path d="M70 52 L300 178 C315 184 327 187 340 189" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="70" y="121" width="126" height="69" fill="var(--orange)" opacity="0.22" stroke="var(--orange)" stroke-width="1.6"/>
    <circle cx="196" cy="121" r="4.5" fill="var(--orange)"/>
    <text x="240" y="92" font-size="13" fill="var(--text)">(BH)max</text>
    <line x1="240" y1="96" x2="197" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="280" y="128" font-size="13" fill="var(--text-2)">demag curve</text>
    <line x1="284" y1="131" x2="243" y2="146" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="215" y="163" font-size="12" fill="var(--text-3)">area = B×H</text>
    <line x1="213" y1="160" x2="172" y2="151" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Each point gives a B×H rectangle; the biggest area is (BH)max.

### 使用场景
**什么时候用**
- Comparing magnets' volumetric efficiency side by side
- Budgeting magnet volume to test a proposal's feasibility
- Making sense of datasheets and grade numbers

**什么时候不用**
- The actual working flux — the demag-curve card
- The heat-class choice — the grade-families card
- Fine leakage and saturation math — the magnetic-circuit check card

### 主线位置
当前: 3
标题: 拆解部件
说明: The magnet's volumetric efficiency figure: the two legs combined into one number

1. See the rectangle —— pick a point, form B×H; the largest is the product
2. Keep magnitudes —— ferrite ~30, NdFeB 300–400 kJ/m³
3. Keep the volume meaning —— double the product, half the volume
4. Know the boundary —— no temperature or circuit discount; budgeting only

### 容易混淆
- vs **Remanence Br**：Br is one dimension (field strength); the product combines B and H — raw material versus score.
- vs **Grade number**：the number names the energy tier (N52 = 52 MGOe, roughly 400 kJ/m³), but grades also carry heat letters — the number is the product's nickname, not an exact value.
- vs **Actual output**：(BH)max is the ideal-circuit maximum; real machines leak and saturate and deliver less — good for budgeting, not prediction.

### 选择题
In a comparison, magnet A has (BH)max about 200 kJ/m³ and B about 400 kJ/m³. For the same circuit and flux demand, B's magnet volume is roughly?
- A. 2 times A's
- B. Equal to A's
- C. About half of A's
- D. Impossible to estimate
答案: C
解析: In an ideal circuit volume is roughly inversely proportional to energy product — double the product, half the volume; real circuits deviate but the order of judgment holds.

### 接下来学什么
- [[magnet-grade-families]] —— how energy tiers and heat tiers form a grade
- [[demag-curve-working-point]] —— how to use the curve the rectangle sits on

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 13560-2017 《烧结钕铁硼永磁材料》Sintered Neodymium-Iron-Boron Permanent Magnet Materials: Standardization Administration of China, 2017
- GB/T 3217-2013 《永磁（硬磁）材料 磁性试验方法》Permanent Magnet (Hard Magnetic) Materials — Methods of Measurement of Magnetic Properties: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2013 (test conditions for Br, Hcb, Hcj and (BH)max)
- GB/T 17803-2015 《稀土产品牌号表示方法》Rare Earth Products — Designation System: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2015
