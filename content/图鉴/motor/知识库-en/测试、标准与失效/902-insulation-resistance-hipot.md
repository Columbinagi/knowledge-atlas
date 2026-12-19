## 902. Insulation Resistance and Hi-Pot Test

- id: `insulation-resistance-hipot`
- 主题: `t9`

### 你可能会说

> What megohmmeter reading counts as pass? And will the hi-pot test damage a good winding?

### 是什么
The insulation-resistance test uses DC high voltage to measure "how dry and clean the winding-to-frame insulation is"; the hi-pot (high-potential, i.e. overvoltage withstand) test applies a specified AC/DC voltage briefly to ask "can it take it" — the two electrical gates of routine testing, with criteria set by voltage class and insulation class (parameters per GB/T 755 and IEC 60034-1).

### 别名
Insulation test、Megger test、Dielectric withstand test、Hi-pot test

### 正文分点
#### What resistance measures
The megohmmeter applies DC between winding and frame (commonly 500 V / 1000 V ranges, chosen by winding rated voltage); the reading reflects moisture and contamination in the insulation. The criterion is a "lower limit" and temperature-dependent — hotter readings are lower, so every report carries the measurement temperature (numeric criteria per standards and agreements; not listed here).

#### What hi-pot measures
A specified test voltage (magnitude tied to rated voltage by GB/T 755 and IEC 60034-1) is applied between winding and frame for a short hold: it probes dielectric strength; the pass criterion is "no breakdown, no flashover". Test voltage and duration are standard clauses — never applied by feel.

#### Does it damage good windings?
Applying standard parameters does not harm qualified insulation — test levels already respect insulation margins; but "overtime, overvoltage, repeated runs" accumulate damage: hi-pot is an examination, not exercise; repeat and derated-retest rules follow the standard.

#### What about turn-to-turn?
Hi-pot covers the main (ground) insulation; turn insulation is tested by the impulse turn-to-turn test (pulse wave comparison) — one layer each (see [[slot-and-phase-insulation|Slot and Phase Insulation]]).

#### Two different quantities
Insulation resistance is a state quantity: a small leakage current under DC voltage is converted into a resistance in the MΩ range, reflecting moisture, contamination and local cracks. Hi-pot is a strength quantity: several times rated voltage is applied in AC so the insulation holds its near-breakdown field for a set time, drawing only milliamps throughout. The two differ by orders of magnitude in energy, so "high resistance" cannot replace "withstands voltage"; the order cannot be reversed either — measure resistance first to leave a baseline, then hi-pot, then measure resistance again: a lower reading is evidence of insulation damage.

#### How to connect the megger and what to read
Low-voltage machines use a 500 V megger range per the GB/T 1032-2023 test method (higher-voltage windings use 1000 V or the agreed range). Three terminals: L to the shorted winding leads, E to bare metal on the frame, G (guard) to surfaces inside the terminal box that may creep, so surface leakage is taken out of the reading. Read the 1 min value and record winding temperature and ambient humidity — the same machine can differ by an order of magnitude between 20 ℃ and 80 ℃, and an MΩ number without temperature cannot be re-verified. The criterion follows GB/T 14711-2025 clause 22.2: for machines with AC voltage up to 1000 V and DC up to 1500 V, cold insulation resistance shall not be below 5 MΩ; large machines may add the absorption ratio (R60/R15) by agreement to detect moisture.

#### How high the hi-pot goes and how it is judged
The common footing is U = 2U_N + 1000 V, not below 1500 V, 50 Hz practical sine wave, held 1 min on a finished machine (routine tests may shorten to 1 s per standard and agreement). A 380 V machine gives 1760 V. Raise the voltage uniformly within a few seconds and watch leakage current: breakdown shows as a sudden voltage drop and current surge, often with sound and smell; flashover is creepage along a surface (terminal box, lead roots, slot mouth) and the voltage need not fall to zero. Both fail the test; if leakage current climbs slowly without breakdown, suspect moisture or contamination, dry and clean the winding and retest before judging.

#### Who breaks it: margin versus cumulative damage
Hi-pot is not "exercise" but an examination designed around margin: at the specified voltage a qualified insulation still sits below its short-time breakdown field, so a good winding is not broken at standard parameters. But every application is one more electrical ageing event; overvoltage, overtime and repeated runs accumulate damage, which is why standards set specific rules for the voltage, duration and repeat tests of routine testing (exact clauses per the text of GB/T 755-2025 and GB/T 14711-2025). A repaired winding must be re-tested, but at a reduced level or per agreement — never at type-test voltage over and over.

#### When a reading looks wrong
A whole batch low on insulation resistance that recovers after drying is moisture (under-cured varnish, humid storage); a single unit low that does not recover is a local defect (varnish lumps at the slot mouth, metal chips, nicked lead insulation); hi-pot breakdown concentrated at the slot mouth or lead roots is damage from coil insertion or wiring, a process problem; a hot reading several times lower than cold and not recovering is ageing or a carbonised path; a unit that passes hi-pot but shows an abnormal impulse waveform has sound ground insulation but shorted turns. The key is to separate "ground" from "turn-to-turn": hi-pot catches ground defects, it cannot catch turn shorts, which need impulse waveform comparison (see [[winding-burnout-insulation-failure]]).

#### How to use the clauses
GB/T 14711-2025 clause 22.2 gives the cold insulation-resistance floor (≥5 MΩ) and clause 23.2 the dielectric-strength verdict ("no breakdown, no flashover"); GB/T 755-2025 sets the performance requirements for test voltage and duration; GB/T 1032-2023 gives the test method and instrument range; IEC 60034-1:2017 clause 9.2 "Withstand voltage test" is the international counterpart. Drive-motor systems for vehicles follow GB/T 18488-2024, whose higher voltage platform and criteria differ from industrial machines and must not be copied directly.

#### Common variants (typology)

| Test | Applied quantity | Typical parameters | Criterion | Catches |
|---|---|---|---|---|
| Cold insulation resistance | DC 500 V | ≥5 MΩ (machines ≤1000 V) | Floor + temperature | Moisture, dirt, local defects |
| Hot insulation resistance | DC 500 V | per agreement, temperature-corrected | Compared with cold | Ageing, carbonised paths |
| Power-frequency hi-pot (type) | AC 50 Hz | 2U_N+1000 V, ≥1500 V, 1 min | No breakdown or flashover | Ground-insulation defects |
| Power-frequency hi-pot (routine) | AC 50 Hz | same, 1 s hold | No breakdown or flashover | Per-unit ground defects |
| Impulse turn test | Pulse voltage | per standard and agreement | Waveform comparison | Turn-to-turn shorts |

Boundary: this card covers only the insulation-resistance and hi-pot gates of ground insulation; the winding insulation structure belongs to [[slot-and-phase-insulation]], insulation failure to [[winding-burnout-insulation-failure]], and the division of the two test lists to [[test-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Local slot cross-section (cut perpendicular to the shaft axis, schematic): the stator core is hatched at 45 degrees, slot insulation in a finer reversed hatch, the winding conductor in a vertical hatch, and the boundaries are thickened; conductor and core are the electrode pair shared by the insulation-resistance and hi-pot tests, with the megger at lower left and the hi-pot set at lower right">
  <defs>
    <pattern id="hatch-902-core" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-902-liner" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--purple)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-902-cu" width="5" height="5" patternTransform="rotate(90)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--orange)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="40" width="96" height="68" fill="url(#hatch-902-core)" stroke="var(--gray-4)" stroke-width="2.2"/>
    <rect x="136" y="40" width="36" height="68" fill="url(#hatch-902-liner)" stroke="var(--purple)" stroke-width="2.2"/>
    <rect x="172" y="40" width="96" height="68" fill="url(#hatch-902-cu)" stroke="var(--orange)" stroke-width="2.2"/>
    <line x1="136" y1="40" x2="136" y2="108" stroke="var(--text-2)" stroke-width="2.6"/>
    <line x1="172" y1="40" x2="172" y2="108" stroke="var(--text-2)" stroke-width="2.6"/>
    <text x="78" y="26" text-anchor="middle" fill="var(--text)">Core</text>
    <line x1="78" y1="30" x2="78" y2="42" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="154" y="26" text-anchor="middle" fill="var(--text)">Slot liner</text>
    <line x1="154" y1="30" x2="154" y2="42" stroke="var(--purple)" stroke-width="1"/>
    <text x="238" y="26" text-anchor="middle" fill="var(--text)">Conductor</text>
    <line x1="238" y1="30" x2="238" y2="42" stroke="var(--orange)" stroke-width="1"/>
    <circle cx="88" cy="108" r="3" fill="var(--brand)"/>
    <circle cx="220" cy="108" r="3" fill="var(--brand)"/>
    <line x1="88" y1="108" x2="88" y2="124" stroke="var(--brand)" stroke-width="1.6"/>
    <line x1="220" y1="108" x2="220" y2="124" stroke="var(--brand)" stroke-width="1.6"/>
    <line x1="88" y1="124" x2="220" y2="124" stroke="var(--brand)" stroke-width="1.6"/>
    <line x1="88" y1="124" x2="88" y2="150" stroke="var(--brand)" stroke-width="1.6"/>
    <line x1="220" y1="124" x2="220" y2="150" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="36" y="150" width="144" height="46" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
    <text x="108" y="178" text-anchor="middle" fill="var(--text)">Megger MΩ</text>
    <rect x="196" y="150" width="144" height="46" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
    <text x="268" y="178" text-anchor="middle" fill="var(--text)">Hi-pot kV</text>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Conductor–core: one electrode pair</text>
  </g>
</svg>
```

### 一句话
Megger reads insulation resistance; hi-pot checks the insulation survives overvoltage.

### 演示注解

Figure note: Cross-section (a local cut through the slot, perpendicular to the shaft axis). Three hatch directions and spacings separate the stator core (45°), slot insulation (finer, reversed) and winding conductor (vertical), with boundaries thickened; the conductor is the high-voltage terminal and the core is bonded to the frame as the ground terminal, the pair shared by both tests; below, left is the megger (MΩ) and right the hi-pot set (kV-class voltage).

### 使用场景
**什么时候用**
- Setting the electrical criteria and equipment ranges of routine tests
- Choosing which test to run first in insulation-failure hunting
- Interpreting "measurement temperature" and conditions in reports

**什么时候不用**
- The insulation structure itself — see [[slot-and-phase-insulation|Slot and Phase Insulation]]
- Class and temperature rise — see [[insulation-class|Insulation Class and Thermal Margin]]
- Impulse-turn details — per the GB/T 1032 test method

### 主线位置
当前: 5
标题: Verify on the ground
说明: First gate of routine testing: two electrical tests, one insulation layer each

1. Pick the range —— by winding rated voltage
2. Measure resistance —— judged with temperature
3. Apply hi-pot —— standard parameters, short hold
4. Test turns separately —— pulse comparison

### 容易混淆
- vs **Resistance vs dielectric strength**：resistance probes state (moisture, dirt); hi-pot probes strength (surviving a specified voltage) — "clean now" vs "strong at the limit".
- vs **Impulse turn test**：pulses target turn-to-turn, complementary to ground hi-pot — winding burnout often starts turn-to-turn (see [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]]).
- vs **Hot re-test**：hot insulation resistance reads lower than cold — normal physics; judging requires temperature, and mixing cold/hot criteria guarantees misjudgment.

### 选择题
The same motor measures high insulation resistance cold, clearly lower hot (right after shutdown). The correct reading?
- A. The insulation has broken down
- B. Resistance falling with temperature is normal; judge by the hot-state criterion with temperature correction
- C. The megger is broken
- D. Re-varnish immediately
答案: B
解析: Insulation resistance decreases with temperature by material nature; judgment must carry the measurement temperature and the matching criterion — "broken down" needs hi-pot/impulse evidence, not a low resistance alone.

### 接下来学什么
- [[winding-resistance-measurement]] —— the DC resistance of the same routine list
- [[winding-burnout-insulation-failure]] —— the long road of insulation failure

### 来源
- 《旋转电机 第1部分：额定值和性能》Rotating electrical machines – Part 1: Rating and performance, IEC 60034-1:2017: International Electrotechnical Commission, 2017
- 《三相异步电动机试验方法》Test methods for three-phase induction motors, GB/T 1032-2023: Standardization Administration of China, 2023
- 《中小型旋转电机通用安全要求》General requirements for safety of small and medium size rotating electrical machines, GB/T 14711-2025: State Administration for Market Regulation, Standardization Administration of China, 2025 (clause 22.2: cold insulation resistance not below 5 MΩ; clause 23.2: dielectric-strength test without breakdown or flashover)
- 《旋转电机 定额与性能》Rotating electrical machines — Rating and performance, GB/T 755-2025: State Administration for Market Regulation, Standardization Administration of China, 2025 (performance requirements for test voltage and duration, exact values per the standard text)
- 《电动汽车用驱动电机系统》Electric drive motor systems for electric vehicles, GB/T 18488-2024: State Administration for Market Regulation, Standardization Administration of China, 2024
