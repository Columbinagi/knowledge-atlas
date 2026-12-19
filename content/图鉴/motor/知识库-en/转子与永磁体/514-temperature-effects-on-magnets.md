## 514. Temperature Effects on Magnets

- id: `temperature-effects-on-magnets`
- 主题: `t5`

### 你可能会说

> After a summer full-load run, the car feels sluggish — how exactly does heat steal magnet performance, and which losses recover and which never come back?

### 是什么
Heat hits magnets in two layers: reversible loss (performance drops with temperature, recovers on cooling) and irreversible loss (the working point pushed past the hot knee weakens the magnet permanently) — design must manage both "summer sluggishness" and "permanent demag".

### 别名
Magnet thermal behavior、Reversible and irreversible demag、Temperature coefficients、Thermal demagnetization

### 正文分点
#### Two coefficients, not the same order of magnitude
NdFeB has two temperature coefficients that differ four- to five-fold: the remanence coefficient αBr is typically -0.10 to -0.13 %/K, the intrinsic-coercivity coefficient αHcj typically -0.45 to -0.65 %/K (vendor-datasheet typical values; they vary with grade and temperature range, so no single figure is fixed here). In engineering terms: over 100 K, Br falls 10–13% while Hcj falls 45–65% — "one tenth less magnetic force" and "demag resistance cut in half" are two consequences of the same heat, and the second is what the design must watch. That is also why heat-class grades (SH/UH/EH) mainly buy Hcj, not Br (for reading grades see [[magnet-grade-families|Magnet Grade Families]]).

#### How the knee gets pushed in
The working point is set by the load line (permeance coefficient Pc) together with the demag curve at that temperature; an estimate is Bw ≈ Br(T) × Pc/(Pc + μr), with μr ≈ 1.05 for NdFeB: at Pc = 2 the working flux density is about 65% of Br at that temperature. Heating shifts Br down (the curve presses left) and shrinks Hcj so the knee moves inward; both happen at once, so the working point slides from the linear region to below the knee. The criterion is not "is it hot" but "how much H margin remains between the hot working point and the knee" — practice keeps 10–20% (margin checking belongs to [[demag-curve-working-point|Demagnetization Curve and Working Point]]; this card does not repeat it).

#### One number, two fates
Inside the linear region the loss is reversible: cooling restores it and the magnet body is unharmed — the "summer sluggishness" that comes back after cooldown. Below the knee the loss is irreversible: the orientation of those domains is erased, cooling does not help, only re-magnetizing does. There is also a third, often missed case: local irreversibility — the demag field concentrates first at magnet ends and pole edges, so the ends cross the knee while the block loses only a few percent overall; averaging the field over the whole block underestimates the risk, and only a flux scan reveals the demagnetized patch at the ends.

#### Three typical scenarios
- Summer full load / repeated climbs: magnet at 100–120 ℃, Br down 8–12%, still reversible; the symptom is slightly less torque at the same pedal and a small efficiency dip, recovering after cooldown.
- Hot stall or short circuit: the stall current creates a strong demag field on top of low hot Hcj, and the ends cross the knee first — the main cause of irreversible loss.
- The cold side: NdFeB Br rises slightly as temperature falls (about +0.1%/K), so at -40 ℃ Br is actually 6–8% above its 20 ℃ value and the magnet looks stronger; but differential expansion between core and magnet, embrittled adhesive and cold shock raise the risk of magnet cracking — the cold problem is mechanical and process, not magnetic.

#### How the coefficients are measured, and what the standards say
GB/T 13560-2017 《烧结钕铁硼永磁材料》 gives the magnetic requirements and inspection rules per grade; the temperature coefficient is not a fixed entry in the grade table but is back-calculated from Br and Hcj measured at two temperatures: α = (X(T2) - X(T1)) / (X(T1)·(T2 - T1)). Testing follows GB/T 3217-2013 《永磁（硬磁）材料 磁性试验方法》, and the report must state both temperature points, soak time and fixture — coefficients derived from different temperature pairs are not directly comparable. Two standards are easy to confuse here: the temperature-rise limits of GB/T 755-2025 《旋转电机 定额与性能》 apply to windings and insulation, not to magnets; GB/T 11021-2014 《电气绝缘 耐热性和表示方法》 governs the thermal classification of insulation systems and cannot judge magnet temperature capability either. A magnet's heat capability comes from its grade suffix and the vendor's temperature curves; incoming acceptance uses the grade table of GB/T 13560-2017.

#### How much margin to leave
Practice computes the "hottest" case fully and then adds margin: steady magnet temperature plus the short-term overshoot of peak duty (commonly another 20–30 K, an empirical value that varies with vehicle thermal management), then checks the knee against Hcj at that temperature. Worked example (illustrative): N42SH has a guaranteed Hcj of about 1592 kA/m at 20 ℃; extrapolating with a typical -0.55%/K coefficient to 120 ℃ leaves about 1592×(1-0.55%×100) ≈ 716 kA/m. If the stall demag field reaches 800–900 kA/m at that temperature, the margin is negative — change to a UH grade or change the magnetic circuit, do not just add cooling. The inverse also works: given the peak demag field, back-calculate the grade tier needed for "Hcj(T) ≥ 1.2–1.5 × Hdemag". Values vary by vendor and grade; the example only demonstrates the method.

#### Coupling with structure and process
The linear expansion of NdFeB is about 5.5×10⁻⁶/K, that of silicon steel about 11–12×10⁻⁶/K: a 100 mm rotor heated by 100 K grows about 0.11 mm in diameter — that growth eats the air-gap budget directly, so the gap must be checked hot, not cold. For a 3 mm magnet the expansion mismatch against the core is about 2–3 μm over a 150 K swing, which a thin magnet can absorb in the adhesive layer; large or full-ring magnets need compliant adhesive or segmentation, or thermal stress will crack them. Another process trap is the shrink-fit or curing temperature: an N-grade magnet's maximum working temperature is about 80 ℃, so a 200 ℃ shrink fit or high-temperature cure demagnetizes the magnet during assembly; the correct sequence is magnetize after assembly or press cold (fixing detail in [[magnet-retention-methods|Magnet Retention Methods]], magnetization in [[magnetization-methods|Magnetization Methods]]).

#### Failure modes and field criteria
- Reversible rise vs irreversible demag: soak the machine at 20 ℃ for more than 2 h and remeasure; a back-EMF constant Ke (or ψf) within 2% of the initial value is reversible; more than 2% below and not recovering on remeasure means irreversible demag (the 2% threshold comes from vendor guarantees or customer specs; there is no unified national threshold). GB/T 13560-2017 covers incoming magnetic properties only, not whole-machine demag judgment.
- Local demag: whole-machine back-EMF may drop only 1–3%, yet a flux scan (probe against the stator bore, slot by slot) shows localized low-flux zones at the ends or between poles; measuring Ke alone easily misses it.
- Distinguishing winding faults: an inter-turn short also lowers back-EMF and raises current, but comes with three-phase resistance/current imbalance and local overheating; magnet demag stays balanced across phases.
- Magnet cracking: thermal-shock or thermal-stress cracks appear as low-flux bands along pole edges on a flux scan, and stripping shows chipped or through cracks — the criterion is replacement when a crack exceeds 10% of the magnet edge length or runs through the thickness (company empirical criterion; no national standard).

Boundary: this card covers only how heat causes reversible and irreversible loss, the magnitudes, standards and test practice, engineering margin and field criteria; the knee-criterion check belongs to [[demag-curve-working-point]], heat-class selection to [[magnet-grade-families]], rotor temperature rise and cooling to t8, and fixing and magnetization detail to [[magnet-retention-methods]] and [[magnetization-methods]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart: horizontal axis is magnet temperature (20 to 120 ℃), vertical axis is relative magnetic retention; both curves start at 100% at 20 ℃, Br (remanence) falls gently while Hcj (coercivity) plunges steeply and crosses the dashed demag limit at about 100 ℃, beyond which irreversible demagnetization begins">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="58" y1="180" x2="372" y2="180" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="58" y1="180" x2="58" y2="44" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M58 36 L54 45 L62 45 Z" fill="var(--text-3)"/>
    <path d="M380 180 L370 176 L370 184 Z" fill="var(--text-3)"/>
    <text x="6" y="30" font-size="12" fill="var(--text-2)">Retention ↑</text>
    <text x="200" y="198" font-size="12" text-anchor="middle" fill="var(--text-2)">Temperature (20→120 ℃)</text>
    <text x="54" y="64" font-size="12" text-anchor="end" fill="var(--text-3)">100%</text>
    <line x1="58" y1="128" x2="372" y2="128" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="5 4"/>
    <path d="M70 64 L330 104" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M70 64 L330 178" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
    <circle cx="216" cy="128" r="4.5" fill="var(--purple)"/>
    <text x="148" y="66" font-size="13" fill="var(--brand)">Br (remanence)</text>
    <line x1="148" y1="70" x2="148" y2="74" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="262" y="170" font-size="13" fill="var(--orange)">Hcj (coercivity)</text>
    <line x1="260" y1="167" x2="268" y2="153" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="110" font-size="12" fill="var(--text-3)">demag limit (dashed)</text>
    <line x1="206" y1="114" x2="211" y2="127" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Green comes back when cool; past the knee the drop never returns.

### 使用场景
**什么时候用**
- Explaining power fade in hot environments
- Setting the magnet heat class and thermal margin
- Judging whether "cooling or re-magnetizing" can recover a weak magnet

**什么时候不用**
- The concrete selection steps — the grade-families card
- Working-point check methods — the demag-curve card
- Cooling system design — the thermal-check card (t8)

### 主线位置
当前: 3
标题: 拆解部件
说明: The closing card of the magnet chain: two temperature lines, reversible and not

1. Keep reversible —— coefficients shave performance; cooling restores
2. Keep irreversible —— past the hot knee, only re-magnetizing restores
3. Find the line —— linear region reversible, below the knee a cliff
4. Manage it —— thermal design, grade margin, control protection

### 容易混淆
- vs **Winding thermal class (F/H)**：the winding's heat problem is insulation aging over hours to years; the magnet's is instant performance loss — different time scales.
- vs **Temperature coefficients**：coefficients describe only the reversible segment; irreversibility is set by the knee — one owns the slope, the other the cliff.
- vs **Thermal protection (controller)**：power limiting is a control-side move; this card is about the magnet body — different tool, different object.

### 选择题
A car behaves normally in winter, but after a summer hill climb the power drops, and the next day after cooling it is back to normal. The best explanation?
- A. Irreversible magnet demagnetization
- B. Reversible temperature loss: heat lowers ψf and torque, cooling restores it
- C. A winding turn short
- D. Lost bearing preload
答案: B
解析: "Recovers after cooling" is the signature of reversible loss — the temperature coefficient lowers ψf and torque per ampere (see [[torque-equation-psi-f-times-iq|Torque Equation]]); irreversible demag never self-recovers, and C and D do not fit.

### 接下来学什么
- [[magnet-temperature-risk]] —— the principle-side risk chain
- [[demag-curve-working-point]] —— the concrete knee-criterion check

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 13560-2017 《烧结钕铁硼永磁材料》Sintered Neodymium-Iron-Boron Permanent Magnet Materials: Standardization Administration of China, 2017
- GB/T 3217-2013 《永磁（硬磁）材料 磁性试验方法》Permanent Magnet (Hard Magnetic) Materials — Methods of Measurement of Magnetic Properties: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2013 (measurement conditions for Br, Hcb, Hcj and (BH)max)
- GB/T 755-2025 《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (temperature-rise limits for windings and insulation, not for magnets)
- GB/T 11021-2014 《电气绝缘 耐热性和表示方法》Electrical Insulation — Thermal Evaluation and Designation: Standardization Administration of China, 2014 (insulation thermal classes, not a magnet temperature criterion)
