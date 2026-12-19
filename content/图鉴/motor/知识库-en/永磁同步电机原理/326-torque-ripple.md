## 326. Torque Ripple

- id: `torque-ripple`
- 主题: `t3`

### 你可能会说

> The bench shows the torque curve is not flat but wavy — where do these fluctuations come from, and what counts as "acceptable"?

### 是什么

Feed constant current and turn the motor at constant speed; the torque sensor does not output a flat line but a wave rising and falling around a mean. Run a spectrum on that wave and it resolves into several components at different frequencies: cogging that exists even unpowered, back-EMF harmonics multiplied by current, the reluctance torque of a salient machine drifting with saturation, and distortion from the current loop itself. Together these make up torque ripple. It decides low-speed smoothness, vibration noise and control precision, and is a combined score for how well a PMSM is built.

The formula comes later; first remember: ripple is "the wave above the mean," not one single source.

### 别名

Torque fluctuation、Torque ripple ratio、Torque waviness、Periodic fluctuation

### 正文分点

#### Four sources at different frequencies
First, cogging: present unpowered, its frequency tied to the slot-pole combination (see [[cogging-torque]]). Second, back-EMF is not a pure sine and carries 5th and 7th harmonics; with the fundamental current they mainly create a torque component at six times the electrical frequency (see [[back-emf-waveform-sine-vs-trapezoid]]). Third, an interior machine's reluctance torque varies with current saturation as the two axis inductances drift. Fourth, drive dead time and sampling delay distort the current. The four differ in frequency, so a spectrum can separate them.

#### Frequency ledger: which order each source lands on
To trace a source you must land it on a concrete order. For 4 pole pairs at 3000 r/min the mechanical frequency is 50 Hz and the electrical frequency is f_e = p·n/60 = 200 Hz. The 5th and 7th back-EMF harmonics multiplied by the fundamental current mainly produce torque at six times the electrical frequency, 1200 Hz; the 11th and 13th harmonics land on the 12th electrical order (2400 Hz) at roughly an order of magnitude lower amplitude. Cogging follows mechanical order: 12 slots 10 poles gives N_c = 60, so 3000 Hz at 3000 r/min and only 30 Hz at 30 r/min. Current harmonics from drive dead time (typically 1–3 μs) and sampling delay also land on the 6th electrical order — so "a large 6th order" can come from the magnet waveform or from the drive, and only the no-load back-EMF trace plus a current FFT together can tell them apart. The PWM switching frequency (typically 8 kHz) and its sidebands form a dense cluster at higher frequencies.

#### What it affects
In low-speed direct drive and servos, ripple becomes speed ripple and positioning error directly; in traction it is amplified by the reducer into whine and vibration; on precision stages it caps the lowest stable speed. The usual metric is peak-to-peak over mean as a percentage, but the acceptance line varies widely: servos can demand very little, while vehicles are judged more by NVH targets — no single number fits all.

#### How the ripple ratio is computed
Let the difference between the maximum and minimum torque in one period be the peak-to-peak T_pp, in newton-metres (N·m), and the mean torque be T_avg, in newton-metres (N·m); the ripple ratio is:

ripple ratio = T_pp / T_avg × 100%

Both symbols are new in this card; they share a dimension, so the ratio is dimensionless and written as a percentage. Note that it describes "how large the wave is relative to the mean" and does not change the mean torque itself.

#### Worked example: from peak-to-peak to ripple ratio
Bench data for a 4-pole-pair machine: mean torque T_avg = 20 N·m, and within one electrical period T_max = 20.3 N·m and T_min = 19.7 N·m, so T_pp = 0.6 N·m and the ripple ratio is 0.6 / 20 × 100% = 3%. In the spectrum the 6th-order component has 0.25 N·m amplitude (about 1.25% of the mean) and the cogging order carries another 0.1 N·m. To resolve that 1200 Hz component at 3000 r/min the sample rate must be at least 10 kHz (8 points per period) and the torque-sensor bandwidth must cover 2 kHz.

#### Typical magnitude and acceptance basis
Servos and direct drives: 1%–3% for a good design, below 1% for high-precision stages (typical values, varying by manufacturer and application). Industrial pumps and fans: 5%–10% is often acceptable. Traction: judged more by torque control precision and NVH order noise; GB/T 18488-2024 "Drive motor system for electric vehicles" sets requirements on torque control precision, with specific limits per the standard text. The definitions also differ: GB/T 30549-2014 "General specification for permanent magnet AC servo motors" uses a "torque ripple coefficient" taken from T_max and T_min by the standard's locked-rotor step method (denominator per the standard text), while this card uses T_pp/T_avg. The two are not directly comparable, and a report must state which one it uses.

#### Treating each source
Cogging by skew and slot-pole choice; EMF harmonics by pole shaping and winding design (t4); current harmonics by drive compensation; reluctance variation by avoiding deep saturation. In design it is more effective to space the component frequencies apart so they do not stack into one large peak at the same order — frequency-offset design, cheaper than single-point suppression.

An analogy: ripple is like waves on a pot of soup, with four sources shaking the pot at different frequencies. Where it fails: soup waves interfere and die out, while torque ripple does not vanish by itself — design must shrink or offset each component.

#### Measurement: torque meter, sampling and inertia
GB/T 22669-2008 "Test methods for three-phase permanent magnet synchronous motors" sets torque-meter accuracy: not lower than class 0.5 for general tests, class 0.2 for efficiency by method B. Three further cautions: sample at no less than 10× the highest order of interest (1200 Hz needs over 10 kHz); the torsional stiffness of the meter and coupling filters high frequencies, so the measured peak-to-peak reads low — use a stiff coupling or a frequency-response correction; keep load and current steady, because current-loop oscillation leaks into the 6th-order band, so confirm a quiet no-load current before loading. Benches usually log torque, three-phase current and position together and align them by order analysis. Testing proper belongs to t9.

#### Design trade-offs: which source to suppress first
Ordered by cost: cogging → change the magnetic circuit (skew, slot-pole, auxiliary slots), fixed for life at design time and impossible to change on a prototype; EMF harmonics → pole shaping and winding (t4), which also changes the EMF waveform and copper loss; reluctance variation → rotor bridges and current angle, which moves the MTPA operating point; dead time and sampling → control compensation, nearly free but effective only near low speed and around zero current. The cheapest design-time lever is frequency offset: keep the cogging order away from the 6th electrical order at the speeds actually used. Example: 48 slots 8 poles gives N_c = 48, so at 3000 r/min cogging sits at 2400 Hz and lands exactly on the 12th electrical order (2400 Hz), the two stacking into one large peak; 12 slots 10 poles gives 3000 Hz at the same speed, clear of the multiples of six and cleaner in the spectrum. The price is that the slot-pole combination is also constrained by winding factor and torque density — it cannot be chosen on ripple alone.

#### Failure modes and field criteria
- Low-speed crawling and speed ripple: at 1–10 r/min the speed varies by more than ±5% (a typical acceptance line), and the position trace repeats at N_c per revolution or at six times the electrical frequency. Check order: first the 5th and 7th current FFT (dead time, offset), then the no-load back-EMF waveform (magnets, winding).
- Reducer whine: a narrow-band peak at six times the electrical frequency or at the N_c order after the reducer modulates it; the criterion is a peak that stays on a fixed order line and moves linearly with speed in an order-tracking plot.
- Ripple growth in the field-weakening region: voltage headroom shrinks, the current loop saturates, and ripple can rise from 3% to over 8% (a typical symptom), with torque droop and oscillation; this is not an electromagnetic design problem — go back to [[voltage-equation-and-emf-limit]].
- Misread as controller instability: ripple is periodic along fixed orders; instability is random and depends on gain and load inertia.
- Magnet batch or magnetization change: a sudden rise in the 6th-order component usually means uneven magnetization or a pole-arc deviation; the criterion is over 2% unbalance in the three-phase no-load back EMF (typical value).

#### How to use the standard clauses
GB/T 30549-2014 "General specification for permanent magnet AC servo motors" defines the torque ripple coefficient and the locked-rotor step method (ten points spread over one pole pitch 360°/(2p), taking T_max and T_min; points and denominator per the standard text); a ripple report must say whether it uses that coefficient or the T_pp/T_avg of this card. GB/T 22669-2008 covers torque-meter accuracy (class 0.5 general, class 0.2 for method B efficiency) and no-load back-EMF measurement, the basis for tracing the 6th order. GB/T 18488-2024 sets torque control precision requirements, with specific limits per the standard text. The three govern "how to measure", "how to test" and "what vehicles require", and are not interchangeable.

#### Common variants (typology)
By machine type: SPM sine machines ripple mainly from cogging plus the 6th order, T_pp/T_avg typically 2%–5%; IPM machines add a reluctance component that changes with id and iq, so the MTPA point and the constant-torque region behave differently; BLDC square-wave machines have commutation torque steps of 10% or more, suppressed by PWM modulation or an overlap angle.
By control: id = 0 is simple but wastes IPM reluctance torque, drawing more current for the same torque with a different ripple mix; MTPA is efficient but id varies with load, making reluctance ripple more complex; field weakening has little voltage headroom and amplifies ripple.
By winding: concentrated windings have rich back-EMF harmonics and large 6th and 12th components; distributed or short-pitched windings suppress the 5th and 7th, shrinking the 6th (see t4 [[harmonics-and-winding-design]]).
By acceptance basis: servos look at low-speed ripple, vehicles at torque control precision and order noise, industrial fans at mean torque and efficiency — the same machine can pass one and fail another.
Boundary: this card covers only the four ripple sources, their frequencies, the ripple ratio and the acceptance basis; controller compensation belongs to part 4, cogging to [[cogging-torque]], winding harmonics to t4 [[harmonics-and-winding-design]], NVH targets to t8 [[nvh-targets-design]], and testing to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Torque ripple: top row the low-frequency cogging component, middle row the high-frequency EMF harmonic component, bottom row the combined ripple with mean torque and peak-to-peak marked">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <path d="M80 52 L82 52 L84 52.1 L86 52.3 L88 52.5 L90 52.8 L92 53.1 L94 53.5 L96 54 L98 54.5 L100 55 L102 55.6 L104 56.1 L106 56.8 L108 57.4 L110 58 L112 58.6 L114 59.2 L116 59.9 L118 60.4 L120 61 L122 61.5 L124 62 L126 62.5 L128 62.9 L130 63.2 L132 63.5 L134 63.7 L136 63.9 L138 64 L140 64 L142 64 L144 63.9 L146 63.7 L148 63.5 L150 63.2 L152 62.9 L154 62.5 L156 62 L158 61.5 L160 61 L162 60.4 L164 59.9 L166 59.2 L168 58.6 L170 58 L172 57.4 L174 56.8 L176 56.1 L178 55.6 L180 55 L182 54.5 L184 54 L186 53.5 L188 53.1 L190 52.8 L192 52.5 L194 52.3 L196 52.1 L198 52 L200 52 L202 52 L204 52.1 L206 52.3 L208 52.5 L210 52.8 L212 53.1 L214 53.5 L216 54 L218 54.5 L220 55 L222 55.6 L224 56.1 L226 56.8 L228 57.4 L230 58 L232 58.6 L234 59.2 L236 59.9 L238 60.4 L240 61 L242 61.5 L244 62 L246 62.5 L248 62.9 L250 63.2 L252 63.5 L254 63.7 L256 63.9 L258 64 L260 64 L262 64 L264 63.9 L266 63.7 L268 63.5 L270 63.2 L272 62.9 L274 62.5 L276 62 L278 61.5 L280 61 L282 60.4 L284 59.9 L286 59.2 L288 58.6 L290 58 L292 57.4 L294 56.8 L296 56.1 L298 55.6 L300 55 L302 54.5 L304 54 L306 53.5 L308 53.1 L310 52.8 L312 52.5 L314 52.3 L316 52.1 L318 52 L320 52 L322 52 L324 52.1 L326 52.3 L328 52.5 L330 52.8 L332 53.1 L334 53.5 L336 54 L338 54.5 L340 55 L342 55.6 L344 56.1 L346 56.8 L348 57.4 L350 58 L352 58.6 L354 59.2 L356 59.9 L358 60.4 L360 61 L362 61.5 L364 62 L366 62.5 L368 62.9 L370 63.2 L372 63.5 L374 63.7 L376 63.9 L378 64 L380 64" fill="none" stroke="var(--text-3)" stroke-width="2"/>
  <text x="8" y="54" fill="var(--text-2)">cogging (low)</text>
  <line x1="76" y1="56" x2="90" y2="53" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M80 103 L82 103.7 L84 105.5 L86 108 L88 110.5 L90 112.3 L92 113 L94 112.3 L96 110.5 L98 108 L100 105.5 L102 103.7 L104 103 L106 103.7 L108 105.5 L110 108 L112 110.5 L114 112.3 L116 113 L118 112.3 L120 110.5 L122 108 L124 105.5 L126 103.7 L128 103 L130 103.7 L132 105.5 L134 108 L136 110.5 L138 112.3 L140 113 L142 112.3 L144 110.5 L146 108 L148 105.5 L150 103.7 L152 103 L154 103.7 L156 105.5 L158 108 L160 110.5 L162 112.3 L164 113 L166 112.3 L168 110.5 L170 108 L172 105.5 L174 103.7 L176 103 L178 103.7 L180 105.5 L182 108 L184 110.5 L186 112.3 L188 113 L190 112.3 L192 110.5 L194 108 L196 105.5 L198 103.7 L200 103 L202 103.7 L204 105.5 L206 108 L208 110.5 L210 112.3 L212 113 L214 112.3 L216 110.5 L218 108 L220 105.5 L222 103.7 L224 103 L226 103.7 L228 105.5 L230 108 L232 110.5 L234 112.3 L236 113 L238 112.3 L240 110.5 L242 108 L244 105.5 L246 103.7 L248 103 L250 103.7 L252 105.5 L254 108 L256 110.5 L258 112.3 L260 113 L262 112.3 L264 110.5 L266 108 L268 105.5 L270 103.7 L272 103 L274 103.7 L276 105.5 L278 108 L280 110.5 L282 112.3 L284 113 L286 112.3 L288 110.5 L290 108 L292 105.5 L294 103.7 L296 103 L298 103.7 L300 105.5 L302 108 L304 110.5 L306 112.3 L308 113 L310 112.3 L312 110.5 L314 108 L316 105.5 L318 103.7 L320 103 L322 103.7 L324 105.5 L326 108 L328 110.5 L330 112.3 L332 113 L334 112.3 L336 110.5 L338 108 L340 105.5 L342 103.7 L344 103 L346 103.7 L348 105.5 L350 108 L352 110.5 L354 112.3 L356 113 L358 112.3 L360 110.5 L362 108 L364 105.5 L366 103.7 L368 103 L370 103.7 L372 105.5 L374 108 L376 110.5 L378 112.3 L380 113" fill="none" stroke="var(--purple)" stroke-width="2"/>
  <text x="8" y="102" fill="var(--purple)">EMF harmonics</text>
  <line x1="76" y1="104" x2="86" y2="108" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="80" y1="170" x2="380" y2="170" stroke="var(--brand)" stroke-width="1.6"/>
  <line x1="80" y1="159" x2="380" y2="159" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="80" y1="181" x2="380" y2="181" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
  <path d="M80 159 L82 159.7 L84 161.6 L86 164.3 L88 167 L90 169.1 L92 170.1 L94 169.9 L96 168.5 L98 166.5 L100 164.5 L102 163.2 L104 163.1 L106 164.4 L108 166.9 L110 170 L112 173.1 L114 175.6 L116 176.9 L118 176.8 L120 175.5 L122 173.5 L124 171.5 L126 170.1 L128 169.9 L130 170.9 L132 173 L134 175.7 L136 178.4 L138 180.3 L140 181 L142 180.3 L144 178.4 L146 175.7 L148 173 L150 170.9 L152 169.9 L154 170.1 L156 171.5 L158 173.5 L160 175.5 L162 176.8 L164 176.9 L166 175.6 L168 173.1 L170 170 L172 166.9 L174 164.4 L176 163.1 L178 163.2 L180 164.5 L182 166.5 L184 168.5 L186 169.9 L188 170.1 L190 169.1 L192 167 L194 164.3 L196 161.6 L198 159.7 L200 159 L202 159.7 L204 161.6 L206 164.3 L208 167 L210 169.1 L212 170.1 L214 169.9 L216 168.5 L218 166.5 L220 164.5 L222 163.2 L224 163.1 L226 164.4 L228 166.9 L230 170 L232 173.1 L234 175.6 L236 176.9 L238 176.8 L240 175.5 L242 173.5 L244 171.5 L246 170.1 L248 169.9 L250 170.9 L252 173 L254 175.7 L256 178.4 L258 180.3 L260 181 L262 180.3 L264 178.4 L266 175.7 L268 173 L270 170.9 L272 169.9 L274 170.1 L276 171.5 L278 173.5 L280 175.5 L282 176.8 L284 176.9 L286 175.6 L288 173.1 L290 170 L292 166.9 L294 164.4 L296 163.1 L298 163.2 L300 164.5 L302 166.5 L304 168.5 L306 169.9 L308 170.1 L310 169.1 L312 167 L314 164.3 L316 161.6 L318 159.7 L320 159 L322 159.7 L324 161.6 L326 164.3 L328 167 L330 169.1 L332 170.1 L334 169.9 L336 168.5 L338 166.5 L340 164.5 L342 163.2 L344 163.1 L346 164.4 L348 166.9 L350 170 L352 173.1 L354 175.6 L356 176.9 L358 176.8 L360 175.5 L362 173.5 L364 171.5 L366 170.1 L368 169.9 L370 170.9 L372 173 L374 175.7 L376 178.4 L378 180.3 L380 181" fill="none" stroke="var(--orange)" stroke-width="2"/>
  <text x="64" y="86" text-anchor="middle" fill="var(--text-3)">+</text>
  <text x="64" y="140" text-anchor="middle" fill="var(--text-3)">=</text>
  <text x="8" y="164" fill="var(--orange)">combined ripple</text>
  <line x1="76" y1="166" x2="88" y2="167" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="300" y="150" fill="var(--brand)">mean torque</text>
  <line x1="330" y1="154" x2="330" y2="170" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="378" y="198" text-anchor="end" fill="var(--text-2)">peak-to-peak T_pp</text>
  <line x1="384" y1="192" x2="380" y2="182" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="200" y="220" text-anchor="middle" fill="var(--text-3)">ripple ratio = T_pp / T_avg; treat by source</text>
  </g>
</svg>
```

### 一句话
Low- and high-frequency parts add into one ripple; the dashed lines mark peak-to-peak.

### 使用场景
**什么时候用**
- Tracing low-speed smoothness or NVH problems by splitting ripple into four sources
- Reviewing the combined electromagnetic impact and writing acceptance targets
- Attributing responsibility by frequency after a bench ripple measurement

**什么时候不用**
- Mean torque and efficiency only — ripple does not change the mean
- Cogging on its own — back to [[cogging-torque]]
- Controller compensation algorithms — part 4

### 主线位置
当前: 2
标题: Grasp the principles
说明: The loaded-fluctuation ledger, four sources each rooted in an earlier card

1. Keep the four —— cogging, EMF, reluctance, current loop
2. Know the frequencies —— different per source, separable by spectrum
3. Treat by source —— each gets its own remedy
4. Read the metric —— ripple ratio tied to NVH

### 容易混淆
- vs **Cogging torque**：cogging is one ingredient, present unpowered; ripple is the loaded total, including harmonics, reluctance and current-loop components.
- vs **Speed fluctuation**：torque ripple becomes speed fluctuation only after the rotor inertia and reducer, one mechanical filtering stage later.
- vs **Controller instability**：ripple is periodic and spectrally attributable; instability is random and not the same as the ripple ratio.

### 选择题
Bench data shows torque ripple dominated by a component at six times the electrical frequency. The most likely source?
- A. Cogging torque
- B. The 5th and 7th back-EMF harmonics multiplied by the fundamental current
- C. A bearing defect
- D. Encoder mounting eccentricity
答案: B
解析: See "Four sources at different frequencies": the 5th and 7th EMF harmonics with the fundamental current create six-times-frequency torque; cogging frequency follows the slot-pole combination and need not be six.

### 接下来学什么
- [[cogging-torque]] —— revisiting the most independent of the four
- [[harmonics-and-winding-design]] —— how windings filter harmonics (t4)
- [[nvh-targets-design]] —— writing ripple into NVH targets (t8)

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 30549-2014 General specification for permanent magnet AC servo motors: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2014 (definition of the torque ripple coefficient and the locked-rotor step method)
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: General Administration of Quality Supervision, Inspection and Quarantine; Standardization Administration of China, 2008 (torque-meter accuracy, no-load back EMF)
- GB/T 18488-2024 Drive motor system for electric vehicles: State Administration for Market Regulation; Standardization Administration of China, 2024 (torque control precision and related requirements)