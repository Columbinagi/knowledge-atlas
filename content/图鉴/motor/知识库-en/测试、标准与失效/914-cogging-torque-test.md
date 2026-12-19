## 914. Cogging Torque Test

- id: `cogging-torque-test`
- 主题: `t9`

### 你可能会说

> Spinning one unpowered revolution slowly, how does the "notchiness" become numbers? High-precision torque sensors are pricey — any alternative?

### 是什么
The cogging torque test rotates the rotor very slowly with no excitation (or minimal current), recording torque ripple versus angle — the measured arbitration of cogging and an input to the NVH (noise, vibration and harshness) criteria (see [[cogging-torque|Cogging Torque]]).

### 别名
Detent torque test、Cogging measurement、Slow-speed torque test、Unexcited torque test

### 正文分点
#### What is measured: three readings on one torque-versus-angle curve
The output of a cogging test is a torque-versus-mechanical-angle curve with three readings: peak (zero line to crest after the per-revolution mean is zeroed), peak-to-valley (crest to trough), and period (mechanical angle between adjacent same-direction crests). Zeroing the per-revolution mean removes the sensor offset and the constant drag of the drive train; without it the peak drifts with mounting state.
The period has an exact theoretical value: the number of cogging periods per revolution equals the least common multiple of pole count and slot count, N = LCM(P, Q), and the mechanical period is θp = 360°/N. For an 8-pole, 12-slot machine, N = LCM(8,12) = 24 and θp = 15°; at 3000 r/min, i.e. 50 r/s, the cogging frequency is 50×24 = 1200 Hz. This conversion links the angle-domain curve directly to the noise order lines — the most useful step in judging the readings.

#### How it is measured: an open-circuit slow-rotation chain
The tested motor's windings must be open (three leads left floating). If the windings are shorted, the circulating current induced by the rotating magnets produces a damping torque that flattens the cogging waveform — the commonest wiring mistake on the floor.
The drive chain runs prime mover → reduction gear → coupling → torque sensor → tested motor, slowing the speed to the order of 1 r/min (the typical setup of the torque-transducer method in GB/T 30549-2014; exact rig and speed per the standard text) so rotation is near-static. Angle encoder and torque sampling are synchronized, with an angular step of the order of 0.1° (typical setup); take at least two full revolutions and average, and warm up and zero the sensor first.
Before the formal run, take a "bare-chain baseline": run the drive train without the tested motor and record its own torque ripple. Coupling eccentricity, keyway clearance and gear meshing all add false peaks; the baseline amplitude must be well below the motor's cogging amplitude, or the rig is being measured instead of the motor.

#### The lever static method: cheap but limited resolution
With simple equipment, use a lever plus force gauge: lock the rotor at a series of angles, apply/release, and read the static holding torque T = F×L (for example a 100 mm lever arm, with the force gauge reading converted directly). It is cheap and fits production sampling and trend comparison; the price is low resolution, discrete points only, and static friction and hysteresis eating the small peaks, so waveform detail is lost. Formal verdicts still use continuous slow rotation; the lever method only screens.
Between the two sits the point-hold method: a servo locks the rotor at set angles and the drive or an external sensor reads the holding torque. It is more automated than the lever but still affected by holding-current ripple and static friction, and cannot replace continuous slow rotation.

#### What is judged: amplitude, period, repeatability
The amplitude criterion comes from the design and the product specification: servo motors commonly target a peak-to-valley within 1% of rated torque (typical target, varying by supplier and model), with the exact value written into the product specification or agreement — standards do not set a universal limit. Whether peak or peak-to-valley is judged must be agreed beforehand; the two definitions can differ by a factor of two on the same motor.
The period criterion is 360°/LCM(P,Q): a measured period that is too long or too short points to uneven circumferential magnet distribution, a magnet fitted backwards or missing, a wrong magnetization direction, or a rotor pole count that does not match the drawing. A correct period with a large amplitude points instead to slot-opening/magnetic-circuit design or ineffective skew.
The repeatability criterion: peak-to-valley difference between two mountings in the same direction within 5%, and peak-to-valley difference between forward and reverse rotation within 10% (typical engineering criteria). If exceeded, check the mounting and coupling first, not the magnets.

#### The NVH interface
The periodic content of cogging maps directly onto order lines of the noise spectrum: cogging frequency f_c = N×n/60 (n in r/min). The earlier 8-pole, 12-slot, 3000 r/min example gives 1200 Hz; a large peak on the test curve usually comes with a narrow-band peak at that order in the noise spectrum. Conversely, if a noise order stands out while the cogging test is normal, look at the excited side (current harmonics, switching frequency, radial force waves) instead of blaming cogging.
Cogging is only the unexcited static component; torque ripple under power adds current harmonics and controller effects — a different footing (see [[nvh-targets-design|NVH Targets]]).

#### Common variants (typology)
- Continuous slow-rotation torque-transducer method: a prime mover drives the tested motor through a reducer while the torque sensor samples continuously; highest resolution and the full waveform, the reference method for type tests and disputes; the price is an expensive rig and demanding mounting.
- Lever static method: fixed angles, force applied point by point, T=F×L; cheap and quick, fitting sampling and trends; the price is discrete points, low resolution and static-friction effects.
- Point-hold method: a servo locks the angle and reads holding torque; more automated for production lines; the price is holding-current ripple and hysteresis, with repeatability below the continuous method.
- Single direction vs bidirectional: a single direction is quick but hides drive-train clearance and hysteresis; bidirectional measurement costs twice the time but separates "motor cogging" from "rig clearance".

#### Failure modes and field criteria
- Peak over target: low-speed crawling, positioning jitter, jerky starts, and a narrow-band noise peak at the cogging order; the mechanism is an excessive reluctance variation between magnets and slot openings; the evidence is a torque-angle curve whose period matches theory while only the amplitude is large; reproduce by continuous slow rotation with full-revolution averaging; correct through skew, magnet sorting or slot-opening optimization — not by tuning the controller.
- Period mismatch: the measured period disagrees with 360°/LCM(P,Q); points to misplaced, missing or wrongly magnetized magnets, or a wrong pole count; the evidence is a changed "effective pole/slot count"; reproduce by stripping the rotor and checking every magnet position, then re-test after reassembly.
- Spikes/high-frequency oscillation: small spikes on the curve that are not integer multiples of the rotation; mostly coupling eccentricity, keyway clearance, sensor resonance or insufficient sampling; the criterion is the bare-chain baseline and a speed change — a peak that moves with speed belongs to the rig, one fixed at the cogging order belongs to the motor.
- Large forward/reverse difference: peak-to-valley differs between directions, or a plateau appears on the return; points to drive-train clearance, bearing preload and static friction, not magnets; the criterion is the bidirectional comparison — fix the rig before judging the motor.
- Zero drift / thermal drift: a non-zero reading at standstill, or a slowly moving baseline during the run; sensor not warmed up or ambient changing; the criterion is a standstill zero recorded before and after, whose drift must be far below the peak-to-valley.
- Hot-state amplitude change: passes cold, peak grows or shrinks hot; magnet properties vary with temperature, a normal temperature effect. The reading must state cold/hot state; separating reversible temperature effect from irreversible demagnetization requires re-measuring cold.

#### How to use the standard clauses
GB/T 30549-2014 General specification for permanent magnet AC servo motors defines cogging torque (with windings open, the periodic torque within one revolution caused by armature slotting tending toward the minimum-reluctance position) and lists the lever and torque-transducer methods — it governs "how it is defined and measured", not a universal limit; limits come from the product specification or the purchase agreement.
External-rotor machines may refer to the test system of GB/T 22671-2024 Test methods for external-rotor motors, but the public abstract does not list a dedicated cogging clause, so the standard text governs (no public clause found). Applying asynchronous-motor test standards to PM servo cogging, or judging a machine with another machine's limit, is a footing error.

Boundary: this card covers only how cogging torque is measured, how the peak / peak-to-valley / period readings are judged, and how to separate rig effects from the motor; how cogging is generated belongs to [[cogging-torque|Cogging Torque]], pole-slot periodicity to [[slot-pole-combination|Slot-Pole Combination]], skew and segmentation effectiveness to [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]], and noise orders to [[nvh-targets-design|NVH Targets]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cogging torque test curve (torque versus angle): torque ripples periodically with angle; peak (zero line to crest), peak-valley (crest to trough) and the crest-to-crest spacing, the period">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" fill="var(--text-2)">
    <line x1="70" y1="50" x2="70" y2="165" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="70" y1="165" x2="370" y2="165" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="70" y1="110" x2="370" y2="110" stroke="var(--gray-5)" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M70 110 Q85 70 100 110 T130 110 T160 110 T190 110 T220 110 T250 110 T280 110 T310 110 T340 110 T370 110" stroke="var(--brand)" stroke-width="2.2" fill="none"/>
    <text x="40" y="34" text-anchor="middle">Torque</text>
    <text x="350" y="182" text-anchor="middle">Angle</text>
    <line x1="85" y1="64" x2="145" y2="64" stroke="var(--purple)" stroke-width="1.6"/>
    <line x1="85" y1="58" x2="85" y2="70" stroke="var(--purple)" stroke-width="1.6"/>
    <line x1="145" y1="58" x2="145" y2="70" stroke="var(--purple)" stroke-width="1.6"/>
    <line x1="115" y1="57" x2="115" y2="64" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="115" y="52" text-anchor="middle" fill="var(--purple)">Period</text>
    <line x1="325" y1="90" x2="325" y2="110" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="319" y1="90" x2="331" y2="90" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="319" y1="110" x2="331" y2="110" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="330" y1="79" x2="326" y2="92" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="330" y="74" text-anchor="middle" fill="var(--orange)">Peak</text>
    <line x1="325" y1="90" x2="356" y2="90" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <line x1="356" y1="90" x2="356" y2="130" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="350" y1="90" x2="362" y2="90" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="350" y1="130" x2="362" y2="130" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="240" y1="147" x2="356" y2="127" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="240" y="160" text-anchor="middle" fill="var(--orange)">Peak-valley</text>
  </g>
</svg>
```

### 一句话
An unexcited slow turn: periodic torque ripple is cogging — peak, peak-valley, period.

### 使用场景
**什么时候用**
- Type-test verification of the cogging target (including skew effectiveness)
- Cross-confirming NVH narrow-band peaks with the noise spectrum
- Verifying the effect of magnet-sorting or magnetizing changes

**什么时候不用**
- Routine per-unit testing — slow and costly, usually sampled
- Loaded torque ripple — an excited test (different footing)
- Cogging mechanics — see [[cogging-torque|Cogging Torque]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: The measured arbitration of cogging: a static fingerprint against design targets

1. Slow capture —— near-static conditions
2. Read three numbers —— peak / peak-to-valley / period
3. Judge the target —— amplitude and period together
4. Cross-check the spectrum —— the NVH interface

### 容易混淆
- vs **Torque ripple test**：cogging is the unpowered static component; ripple is the excited running result (current harmonics included) — two footings.
- vs **Stall torque**：stall is the excited s=1 usable torque; cogging is the unexcited detent — different physics.
- vs **Positioning accuracy**：positioning accuracy is a system-level metric (control included); cogging is one of its electromagnetic roots.

### 选择题
The measured cogging period does not match the theoretical LCM angle pitch. What does this most likely point to?
- A. Wrong winding turns
- B. Uneven circumferential magnet distribution (sorting / assembly deviation)
- C. Bearing clearance
- D. Insufficient cooling
答案: B
解析: The period is set by poles × slots; a shifted period points to uneven circumferential magnet distribution or an anomalous magnet position — turns affect amplitude and EMF (A), while bearings and cooling never change the period (C, D).

### 接下来学什么
- [[cogging-torque]] —— the mechanics behind the fingerprint
- [[nvh-targets-design]] —— the interface with the noise criteria

### 来源
- 《永磁交流伺服电动机 通用技术条件》General specification for permanent magnet AC servo motors, GB/T 30549-2014: General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2014 (defines cogging torque — with windings open, the periodic torque within one revolution caused by armature slotting tending toward the minimum-reluctance position — and gives the lever and torque-transducer methods)
- 《外转子电动机试验方法》Test methods for external-rotor motors, GB/T 22671-2024: State Administration for Market Regulation & Standardization Administration of China, 2024 (no-load, temperature-rise, efficiency and power-factor, locked-rotor tests; the public abstract lists no dedicated cogging-torque clause, so the standard text governs — no public clause found)
