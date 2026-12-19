## 234. RMS and Peak Values

- id: `rms-and-peak-values`
- 主题: `t2`

### 你可能会说

> The nameplate says 380 V, yet the sine on the scope clearly climbs to 537 V before turning back — which number is the "real" voltage?

### 是什么
One alternating voltage has two readings. One watches the highest point it reaches in a cycle; the other asks "how much DC would heat the same resistor equally". The first is the peak, the second the RMS value. Nameplates, multimeters and design sheets answer the second question by default; what the scope shows and what insulation must withstand is the first. Both numbers are right — they answer different questions.

### 别名
Root-mean-square (RMS)、Sine RMS value、Rating basis、Peak basis

### 正文分点

#### Start with a resistor: where the two readings split
Connect the same resistor first to DC, then to AC, and raise the DC until it heats exactly as fast as the AC did — that DC value is the RMS of the AC. Heating depends only on the square of the current, while AC swings positive and negative, so one pass of "square, average, take the root" is needed to get a number that matches the heat. The name RMS (Root Mean Square) describes those three steps.

#### Two symbols: U_m and U_rms
Peak voltage U_m: the absolute value of the highest point the voltage reaches in one cycle, in volts (V); in the figure it is the top of the sine.
RMS voltage U_rms: the equivalent DC value referred to heating, in volts (V); in the figure it is the horizontal dashed line below the peak, and the 380 V on a nameplate means this one.
This card adds only these two symbols; frequency f (the number of cycles per second, in Hz) appears only in passing and enters no calculation.

#### The fixed ratio for a sine
For a pure sine the two readings differ by one fixed factor: U_rms = U_m ÷ √2 ≈ 0.707 × U_m; conversely U_m ≈ 1.414 × U_rms, the peak about 41 percent above the RMS. A 380 V grid therefore peaks near 537 V. The ratio holds only for a sine; when inverter output carries steps or spikes, the same RMS may sit under a higher peak.

#### Which basis the motor uses
Winding design, loss and temperature rise take the RMS — copper loss and heating follow it; insulation thickness and device ratings take the peak — breakdown reads the instantaneous maximum. Each basis guards its own post; mixing them thins the insulation margin.

#### Where the "true body temperature" picture breaks
Calling the RMS the AC's "true body temperature" is handy, but it holds only for the same resistor and the same waveform: change the waveform and the equivalence changes. The RMS also says nothing about waveform quality — with many harmonics the RMS can match while peak and loss both rise. Waveform quality needs a distortion measure of its own; one RMS number cannot carry it all.

#### The definition of RMS: square, average, root
The strict definition is U_rms = √( (1/T) ∫₀ᵀ u²(t) dt ) (u(t) the instantaneous voltage, T the period), in volts. It holds for any periodic waveform; a sine is just one case — substituting u = U_m sin ωt gives U_m/√2. All three steps matter: square (removes the sign and turns magnitude into heating), average over one whole period, then take the root to restore the voltage dimension. That also explains why DC and average-responding meters read low on non-sinusoidal waveforms: they skip the squaring. Use a true-RMS meter; an ordinary multimeter's "AC" range usually rectifies the average and scales by 1.11, which is accurate only for sines.

#### Form factor and crest factor: the ratio is not a constant
Two coefficients quantify the shape: form factor k_f = U_rms / U_avg (U_avg the rectified average) and crest factor k_p = U_m / U_rms. For a sine k_f ≈ 1.11 and k_p ≈ 1.414; a square wave gives 1.0 for both; a triangle k_f ≈ 1.155 and k_p ≈ 1.732; full-wave rectified ripple has a larger k_f and a smaller k_p. So "multiply the RMS by 1.414 to get the peak" holds only for sines. A VFD's PWM output with dead time can carry the same RMS with a much higher peak; conversely a waveform with clipped spikes has a lower peak but no less heating. Ask about the shape first, then choose the coefficient.

#### From 220/380 V to 311/537 V, and then to withstand voltage
Chain the magnitudes: phase voltage 220 V (RMS) peaks near 311 V; line voltage 380 V (RMS) peaks near 537 V. After three-phase full-wave rectification the DC bus averages about 1.35 × 380 V ≈ 513 V, and at no load approaches the 537 V peak — so a 400 V bus capacitor fails at once; engineering practice takes the 450 V class with margin (typical practice, per device derating rules). Insulation testing follows the withstand requirement of GB/T 755-2025: U_test = 2U_N + 1000 V, with a 1500 V floor, for 1 min; a 380 V machine sees 2 × 380 + 1000 = 1760 V. Note that this test voltage is a power-frequency RMS value; the instantaneous peak on the winding is a further √2 ≈ 2489 V, and creepage and turn-to-turn margins are checked at that peak.

#### How to use the standard clauses
Layer by layer. ① Symbols and quantities: GB 3102.5-1993 fixes lowercase u/i for instantaneous values, uppercase U/I for RMS and subscript m for peak; follow it in calculation sheets and never mix U_m with U. ② Rating and withstand: GB/T 755-2025 governs the rating basis and the withstand test (2U_N + 1000 V, 1500 V floor, 1 min), and also the guaranteed power-factor tolerance (-1/6(1 − cosφ), absolute value at least 0.02). ③ Test methods: GB/T 1032-2023 specifies that voltage, current and power are measured and recorded as RMS values; temperature-rise and efficiency data rest on that basis. ④ Insulation thermal class: GB/T 11021-2014 gives the thermal classification (B 130 °C, F 155 °C and H 180 °C are common classes; the exact classification follows the standard text), and the losses behind temperature rise are computed from RMS values.

#### Failure and field criteria
- Using an average-responding meter on VFD output: the reading sits below the true RMS (the more harmonics, the bigger the gap); sizing losses and contactors from that low value leaves no margin and the contacts run hot. Criterion: compare a true-RMS meter with the ordinary meter on the same circuit — a gap above 5 percent means the waveform is not sinusoidal; recompute on true RMS.
- Checking insulation at the RMS only: a 380 V machine sized on 380 V actually sees a 537 V peak, so turn-to-turn and phase-to-ground insulation takes a higher field and short-circuits or grounds. Criterion: the withstand test's leakage current suddenly rises, or insulation resistance drops from hundreds of MΩ to a few MΩ; the factory test uses the 1760 V RMS of GB/T 755-2025.
- Choosing DC-bus capacitors by the line RMS: a 400 V part across a 513 V bus bulges and vents. Criterion: measure the bus peak on a scope against the capacitor rating; keep at least 20 percent margin above the peak.
- Taking peak-to-peak for peak: scopes default to Vpp; using it as U_m doubles the apparent insulation margin on paper. Criterion: halve Vpp to get the peak, and confirm whether the scope reads Vpp or Vrms before converting.

#### Common variants (typology)
| Waveform | Form factor k_f | Crest factor k_p | Peak at equal RMS | Typical use |
|---|---|---|---|---|
| Sine | ≈1.11 | ≈1.414 | 1.414× | Grid, sine-fed motors |
| Square | 1.0 | 1.0 | 1.0× | Switching supplies, some inverters |
| Triangle | ≈1.155 | ≈1.732 | 1.732× | Carriers, sweep circuits |
| Full-wave rectified ripple | >1.11 | <1.414 | near 1× | Rectifier supplies, DC bus |
| PWM VFD output | varies with modulation | varies with modulation and dead time | can exceed 1.414× | VFD-fed motors |

Four readings, kept apart: instantaneous u(t) (the value at one moment, positive or negative), average (zero over a full cycle; 0.637 of peak after rectification), RMS (heating equivalent, 0.707 of peak), peak-to-peak (positive to negative peak, twice the peak). The nameplate gives RMS, insulation takes peak, scopes often default to peak-to-peak, loss calculations take RMS — each number has its post.
Boundary: this card covers only how to read RMS and peak; power and power factor belong to [[power-factor-basics|Power Factor Basics]]; harmonics of non-sine waveforms belong to t4; the line-versus-phase voltage basis belongs to [[three-phase-ac|Three-Phase AC]]; thermal class and temperature-rise limits belong to [[insulation-class|Insulation Class and Thermal Margin]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (voltage versus time): a sine voltage curve with an orange dashed peak line tangent at U_m ≈ 537 V and a green dashed RMS line at U_rms = 380 V, conversion formula at the bottom, vertical axis voltage, horizontal axis time">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="40" y1="120" x2="370" y2="120" stroke="var(--gray-4)" stroke-width="1.6"/>
  <line x1="40" y1="40" x2="40" y2="190" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M40 120 C 65 48 95 48 120 120 C 145 192 175 192 200 120 C 225 48 255 48 280 120 C 305 192 335 192 360 120" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <line x1="40" y1="66" x2="370" y2="66" stroke="var(--orange)" stroke-width="1.6" stroke-dasharray="6 4"/>
  <line x1="40" y1="82" x2="370" y2="82" stroke="var(--green)" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text x="150" y="26" text-anchor="middle" fill="var(--orange)">Peak U_m ≈ 537 V</text>
  <line x1="150" y1="32" x2="150" y2="66" stroke="var(--orange)" stroke-width="1"/>
  <text x="290" y="26" text-anchor="middle" fill="var(--green)">RMS U_rms = 380 V</text>
  <line x1="290" y1="32" x2="290" y2="80" stroke="var(--green)" stroke-width="1"/>
  <text x="50" y="54" fill="var(--brand)">Sine voltage</text>
  <line x1="74" y1="58" x2="88" y2="62" stroke="var(--brand)" stroke-width="1"/>
  <text x="46" y="136" fill="var(--text-3)">Zero line</text>
  <line x1="76" y1="134" x2="70" y2="124" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="186" text-anchor="middle" fill="var(--text-2)">U_rms = U_m ÷ √2 ≈ 0.707 × U_m</text>
  <text x="200" y="206" text-anchor="middle" fill="var(--text-3)">Curve chart: sine top and the 0.707 dashed line</text>
  </g>
</svg>
```

### 一句话
RMS asks what DC heats the same; peak asks how high it climbs.

### 使用场景
**什么时候用**
- Reconciling multimeter and scope readings, deciding which is the nameplate basis
- Unifying winding loss and temperature-rise work on the RMS
- Converting to peak for insulation tests and device selection

**什么时候不用**
- DC circuits — the RMS is the value itself, no conversion
- A mechanical "peak" such as impact torque — a different basis; never apply √2
- Precise conversion under non-sinusoidal supply — compute from the measured waveform, not 1.414

### 主线位置
当前: 2
标题: Grasp the principles
说明: Eighteenth card: fix the reading basis first, so power and power-factor talk stays consistent

1. Split —— the resistor experiment: equal heat means equivalent
2. Name —— what U_m and U_rms each are
3. Keep the ratio —— a sine differs by √2, giving 537 V
4. Split the bases —— losses take RMS, insulation reads peak
5. Know the limit —— non-sinusoidal waveforms change the ratio

### 容易混淆
- vs **Average value**：a sine's full-cycle average is zero and its half-wave average about 0.637 of peak; the RMS is 0.707 — three different numbers.
- vs **Peak-to-peak**：the full swing from positive to negative peak, twice the peak; scopes often default to it — halve before converting.
- vs **Rated value**：a rating is the RMS basis allowed for continuous running — an upper limit, not a measurement and never a peak.

### 选择题
A true-RMS multimeter reads 220 V phase voltage on the grid. What is the peak of this voltage?
- A. 220 V
- B. 311 V
- C. 440 V
- D. 155 V
答案: B
解析: See "The fixed ratio for a sine": U_m ≈ 1.414 × 220 V ≈ 311 V. Insulation and devices are checked at this peak, not at 220 V.

### 接下来学什么
- [[power-factor-basics]] —— how RMS values and the phase angle compose apparent power
- [[three-phase-ac]] —— line and phase voltage bases in a three-phase system
- [[nameplate-and-ratings]] —— back to reading ratings on the t1 nameplate

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current" (basis of RMS, peak and AC power): Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines" (rating basis): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (rating basis; withstand test 2U_N + 1000 V with a 1500 V floor for 1 min; power-factor tolerance)
- GB/T 1032-2023 Test Methods for Three-Phase Asynchronous Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (voltage, current and power measured and recorded as RMS)
- GB 3102.5-1993 Quantities and Units — Electricity and Magnetism, State Bureau of Technical Supervision, 1993 (symbol conventions for instantaneous, RMS and peak values)
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014 (thermal classes B/F/H; exact classification follows the standard text)
