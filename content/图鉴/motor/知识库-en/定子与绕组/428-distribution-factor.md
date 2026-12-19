## 428. Distribution Factor

- id: `distribution-factor`
- 主题: `t4`

### 你可能会说

> With the same 4 turns, why does a coil group spread over 2 slots induce less voltage than one concentrated in place? How is that computed?

### 是什么
The distribution factor kd quantifies the fundamental discount caused by a coil group spreading over q slots with each slot's voltage one slot-pitch behind the last: kd = sin(qγ/2) / [q·sin(γ/2)], where γ is the electrical angle between adjacent slots — the wider the spread, the bigger the discount.

### 别名
Distribution coefficient、Slot distribution factor、Winding distribution discount、kdn

### 正文分点
#### Build the picture first
Draw the q slot voltages of a coil group as vectors: equal lengths, each rotated by the slot-pitch electrical angle γ. Chained tip to tail they form a broken regular polygon, and the resultant (start-to-end chord) is necessarily shorter than the algebraic sum — the discount lives in those bends.

γ is not a mechanical angle but an electrical one: γ = p×360°/Z (p pole pairs, Z total slots). Take 48 slots and 8 poles, q=2: p=4, γ = 4×360°/48 = 30°, so the two slots of a coil group differ by exactly 30° — two equal sides with a 30° included angle, and the resultant is their diagonal.

For q=2 the discount has a closed geometry solution: the diagonal is 2L·cos(γ/2), so kd = cos(γ/2). At γ=30° that is cos15° ≈ 0.966 — the ratio of the orange line in the figure to the "2L" of the two sides. With larger q the chain bends more times, but the ratio of chord to algebraic sum is set only by "phase-belt span ÷ q", which the next section unfolds.

#### Formula and a worked read
kd = sin(qγ/2) / [q·sin(γ/2)], with γ = pole pairs × 360°/slots in electrical degrees. Check one number: q=2, γ=30° gives kd = sin(30°)/(2·sin(15°)) ≈ 0.966. Larger q or γ makes the denominator relatively bigger and kd lower — the wider the spread, the more the fundamental concedes.

The q in the denominator is the key: the numerator gives the resultant from the half-angle qγ/2, while the denominator counts q equal vectors — the numerator grows slowly, the denominator quickly, so the more spread out, the more discount. But a three-phase integer-slot winding is not spread at will: the phase belt is 60° electrical wide, and the q slots divide that 60°, so γ = 60°/q. Substituting: q=2 gives 0.966, q=3 gives 0.960, q=4 gives 0.958; as q grows further, kd can only approach the limit 3/π ≈ 0.955 (replace the small-angle sine by its radian value). In other words, adding q to raise kd can only hover around 0.955 — more q does not buy fundamental.

The closed form has one hard boundary: it holds only for integer-slot, 60° phase-belt windings. When q is not an integer (fractional-slot, concentrated), the slot voltage vectors do not fall on one regular polygon, and the slot-EMF star diagram must be summed vector by vector. Forcing the formula gives nonsense: for 12 slots and 8 poles, q=0.5, γ = 4×360°/12 = 120°, so kd = sin(30°)/(0.5×sin60°) ≈ 1.155 > 1 — a resultant longer than the algebraic sum, physically impossible. That 1.155 is itself the warning that the formula does not apply; the right value comes from the star diagram (kd=1 for that double-layer concentrated combination).

#### What it buys: harmonic filtering
For the fundamental it is a discount; for harmonics it is a heavy fine: the ν-th harmonic's factor is kdν = sin(ν·qγ/2)/[q·sin(νγ/2)], shrinking fast with order and even crossing zero. Distribution therefore trades a small fundamental discount for a large harmonic attenuation — why distributed windings have clean waveforms (total discount in [[winding-factor|Winding Factor]]).

Substitute 48 slots, 8 poles, q=2, γ=30° and the "heavy fine" turns out uneven:
- 5th: kd5 = sin(150°)/(2·sin75°) ≈ 0.259
- 7th: kd7 = sin(210°)/(2·sin105°) ≈ -0.259, magnitude 0.259
- 11th: kd11 = sin(330°)/(2·sin165°) ≈ -0.966, magnitude 0.966
- 13th: kd13 = sin(390°)/(2·sin195°) ≈ -0.966, magnitude 0.966

Three things worth keeping: (1) distribution cuts the 5th and 7th from 1 to 0.259 — a real effect; (2) the 11th and 13th are barely cut (0.966, the same order as the fundamental) — for this combination Z/p = 12 and 11, 13 are exactly the tooth harmonics, whose inter-slot phase difference equals the fundamental's, so distribution cannot touch them; only short pitch, skew or slot-opening design can (mechanism in [[harmonics-and-winding-design|Harmonics and Winding Design]]); (3) kdν can be negative, and the sign only means that harmonic order is reversed as a whole — compare magnitudes.

So "distributed windings have clean waveforms" needs a qualifier: clean in the low-order 5th and 7th; tooth harmonics need other means.

#### Linking to selection
q is fixed by the slot-pole pairing (see [[slots-per-pole-per-phase|Slots per Pole per Phase]]) and kd follows; fractional-slot "walking stagger" keeps filtering with small q — a favorite of automotive hairpins. The full harmonic logic unfolds in [[harmonics-and-winding-design|Harmonics and Winding Design]].

At selection time, though, one should not stare at kd alone: it reflects only the "spreading" item, while the total discount is kd × kp × ksk. One more q adds at most 0.8 points of kd but needs more slots, narrower slots, a higher share of slot insulation and more winding labour (see [[slot-fill-factor|Slot Fill Factor]] and [[end-turns-and-forming|End Turns and Forming]]); squeezing q to make kd look good leaves harmonics unsuppressed. The common engineering choices are integer-slot 60° phase-belt windings with q=3–4 (kd 0.960–0.958), or a fractional-slot concentrated winding with kd≈1 and kp=0.866 for very short ends — the latter trades 7 points of fundamental for axial length and process.

#### Three typical geometries (typology)
The distribution factor looks like one formula, but on real windings it splits into three families with quite different mixtures of discount and cost:
- Integer slot, 60° phase belt (q=2/3/4): γ=60°/q, kd 0.966/0.960/0.958, ceiling 3/π≈0.955. The gain is that the 5th and 7th harmonics keep falling with q (kd5≈0.218 at q=3 versus 0.259 at q=2); the cost is more slots, narrower slots, a larger share of slot insulation and more winding labour. Going from q=2 to q=4 buys only 0.8 points of fundamental but clearly cleaner harmonics — which is why above q≈4 adding q is no longer the optimization lever. Typical 4-pole 36-slot and 6-pole 54-slot machines (q=3) belong here.
- Fractional-slot distributed windings (q non-integer and q>1): the per-pole-per-phase slot count is not whole, the vectors are picked in jumps around the star diagram, and low-order harmonics cancel more thoroughly; kd commonly sits between 0.93 and 0.96 (typical values, varying with the slot-pole pairing and requiring the star diagram). The cost is fractional-order MMF harmonics (low-order force waves, magnet eddy-current loss); the design moves from "apply a formula" to "lay out a star diagram".
- Fractional-slot concentrated windings (q≤0.5, e.g. 12 slots 8 poles): each coil wraps a single tooth and the ends are very short; kd from the star diagram is usually 1 (the two coil sides swap and line up in phase for that combination), so the whole 0.866 of discount comes from the pitch factor. The cost is rich MMF harmonics, low-order radial force waves, high noise and vibration risk, and large magnet eddy-current loss; the gain is short axial length, less copper and easy automated winding (see [[end-turns-and-forming|End Turns and Forming]]).

#### Failure and field criteria
When the distribution term is wrong it usually does not show up as "kd miscalculated" but as one of three things — waveform, temperature rise or noise — and diagnosis runs back from the symptom:
- q too small, insufficient distribution: residual 5th and 7th harmonics → distorted no-load line voltage, torque ripple, higher iron loss and magnet eddy-current loss → rising temperature. Criterion: compare the measured line-voltage harmonic spectrum with the design spectrum; 5th and 7th clearly above design (projects usually limit THD; 5% is an example threshold, per the product technical specification); judge temperature rise against the GB/T 755-2025 limits (resistance method: Class B 80 K, Class F 105 K, Class H 125 K).
- Electrical and mechanical angles mixed up: putting γ = 360°/Z (mechanical) into the closed form raises 48-slot 8-pole from 0.966 to 0.998 (sin7.5°/(2·sin3.75°)), overestimating the design back-EMF by about 3.3%; the built machine then runs low on back-EMF, draws more current at the same power, and copper loss rises about 6.8%. Criterion: when measured no-load back-EMF deviates from design by more than ±5% (an example threshold), re-check how γ and q were taken before suspecting the magnets.
- Fractional-slot winding forced into the closed form: for 12 slots 8 poles the formula yields kd=1.155>1; turning that into turns leaves the back-EMF short (the right kd is 1 and the 0.866 comes from kp). Criterion: a kd outside (0,1] means the wrong formula was used — no need to compute further.
- Distribution and short pitch double-counted: counting the short-pitch effect (already in kp) again inside kd gives too low a total discount, too many turns, longer ends and higher leakage reactance.

Judge in three steps, in this order: electrical (DC resistance, no-load back-EMF and line-voltage harmonics) → thermal (temperature rise) → mechanical (vibration/noise spectrum, teardown of ends and slots). Tearing down before the electrical tests misreads a distribution problem as a process or magnet problem (failure chain in [[winding-failure-modes|Winding Failure Modes]]).

#### How to use the standard clauses and the handbooks
- GB/T 2900.25-2008 "Electrotechnical Terminology: Rotating Electrical Machines" unifies the terms distributed winding, slots per pole per phase and slot-pitch electrical angle — align names and symbols with it in reports and drawings; it defines terms only and sets no value or lower bound for kd.
- GB/T 1029-2021 "Test methods for three-phase synchronous machines" and GB/T 1032-2023 "Test methods for three-phase induction motors" give the methods for no-load characteristics, winding DC resistance and temperature rise — kd cannot be measured directly and can only be verified indirectly by "measured no-load back-EMF and line-voltage harmonics versus calculation", with the test procedure following these two.
- GB/T 755-2025 "Rotating electrical machines — Rating and performance" gives the temperature-rise limits — the final consequence of poor distribution lands on temperature rise (resistance method: Class B 80 K, Class F 105 K, Class H 125 K).
- Harmonic content (THD or per-order limits) is set separately in the product technical specification of a generator or motor; the actual figures follow that standard or technical agreement. No public national standard setting a value or lower bound for the distribution factor was found; 0.955–0.966 is the computed range for integer-slot 60° phase belts, not a standard limit.
- The three numbers (0.966, 0.960, 0.958) and the 3/π≈0.955 limit can all be checked with the closed form; the derivation is in Electrical Machinery, 5th ed., Sec. 4.4, and Theory and Design of Modern Permanent Magnet Machines, Ch. 6 (editions in the Sources section).

Boundary: this card only derives the distribution term, its phasor picture and formula. The pitch discount belongs to [[pitch-factor]], the product of both to [[winding-factor]], and harmonic attenuation by order to [[harmonics-and-winding-design]]; q itself is fixed by the slot-pole pairing in [[slots-per-pole-per-phase]], and the temperature-rise and noise criteria caused by insufficient distribution link to [[winding-failure-modes]] and the vibration/noise volume.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Phasor diagram (parallelogram vector sum, chart view): two equal slot-voltage vectors leave the same point at a thirty-degree slot angle, and their parallelogram diagonal is shorter than twice their length, only 0.966 of it">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="90" y1="190" x2="103.9" y2="111.2" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="90" y1="190" x2="141.4" y2="128.7" stroke="var(--purple)" stroke-width="2.2"/>
    <line x1="103.9" y1="111.2" x2="155.3" y2="49.9" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="141.4" y1="128.7" x2="155.3" y2="49.9" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="90" y1="190" x2="155.3" y2="49.9" stroke="var(--orange)" stroke-width="2.5"/>
    <circle cx="90" cy="190" r="2.5" fill="var(--text-3)"/>
    <polyline points="95.6,158.5 100.9,159.9 106,162.3 110.6,165.5" fill="none" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="26" fill="var(--text)">Two slot voltages</text>
    <text x="8" y="44" font-size="12" fill="var(--text-2)">Each of length L, angle γ</text>
    <text x="58" y="160" font-size="12" fill="var(--text-3)">γ=30°</text>
    <line x1="92" y1="157" x2="95" y2="158" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="180" y="104" font-size="12" fill="var(--text-2)">Sum = 0.966 x 2L</text>
    <line x1="176" y1="108" x2="126" y2="113" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="196" text-anchor="middle" font-size="12" fill="var(--text-2)">Phasor diagram: kd = sin(qγ/2) / [q sin(γ/2)]</text>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">q=2, γ=30° gives kd ≈ 0.966</text>
  </g>
</svg>
```

### 一句话
Two vectors one slot angle apart sum to 0.966 x 2L

### 演示注解

Figure note: chart view — parallelogram sum of two slot voltages and its shortened diagonal.

### 使用场景
**什么时候用**
- Hand-computing or checking the distribution term of the winding factor
- Estimating how changing slot count (new γ) hits fundamental and harmonics both ways
- Explaining to the team why distributed windings have clean waveforms

**什么时候不用**
- The pitch discount — the pitch-factor card
- The combined discount — the winding-factor card
- Choosing among slot-pole pairings — the pairing card

### 主线位置
当前: 3
标题: 拆解部件
说明: First item of the winding factor: computing the spreading discount

1. Draw the vectors —— q equal vectors, each rotated by γ
2. Keep the formula —— kd = sin(qγ/2)/[q·sin(γ/2)]
3. Verify a number —— q=2, γ=30° yields 0.966
4. Remember the trade —— small fundamental discount, large harmonic fine

### 容易混淆
- vs **Winding factor kw**：kd is one term (spreading); kw = kd × kp is the total — never mistake the part for the whole.
- vs **Pitch factor kp**：kp comes from the coil's span shortfall; kd comes from stagger between slots inside the group — discounts of two different geometries.
- vs **q value**：q is the geometric parameter (slots per pole per phase); kd is the electromagnetic discount it converts into — parameter versus result.

### 选择题
A winding has q=1 (each coil group occupies a single slot). What is its fundamental distribution factor?
- A. 0
- B. 1
- C. 0.9
- D. Cannot be computed
答案: B
解析: With q=1 the formula reduces to sin(γ/2)/sin(γ/2) = 1 — a single slot has no spreading stagger, so discounting falls to pitch and tooth-harmonic terms; concentrated windings have kd=1.

### 接下来学什么
- [[pitch-factor]] —— the other discount item: the span shortfall
- [[winding-factor]] —— multiply the two into the total

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.4 "Induced EMF of AC windings in a sinusoidally distributed air-gap field": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on distribution and harmonics: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical Terminology: Rotating Electrical Machines: Standardization Administration of China, 2008 (terms of distributed winding, slots per pole per phase, slot-pitch electrical angle)
- GB/T 1029-2021 Test methods for three-phase synchronous machines: State Administration for Market Regulation, Standardization Administration of China, 2021 (no-load characteristic, winding DC resistance and temperature-rise test methods)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01; resistance-method temperature-rise limits Class B 80 K, Class F 105 K, Class H 125 K)
