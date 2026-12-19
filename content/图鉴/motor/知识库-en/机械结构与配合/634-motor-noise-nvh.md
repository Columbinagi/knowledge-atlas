## 634. Noise and NVH

- id: `motor-noise-nvh`
- 主题: `t6`

### 你可能会说

> The motor hums — is that electromagnetic or fan noise? How is noise measured, and how loud is too loud?

### 是什么
Vibration is the structure shaking; noise is that shaking passed into the air and heard. Same sources, two outlets. NVH stands for Noise, Vibration and Harshness, and for motors the first two matter. Noise overrun is often a vibration problem showing its acoustic face, but the two are measured in different units: vibration in mm/s, noise in dB(A).

### 别名
Motor noise、NVH、Electromagnetic noise、Fan noise、Sound power level

### 正文分点
#### Three source families and their frequency fingerprints
Electromagnetic noise: air-gap radial force waves make the stator core and frame deform periodically, radiating twice the supply frequency (100 Hz on 50 Hz) and its multiples plus slot-related components; it grows with voltage and vanishes at power-off. Fan noise: a narrow blade-pass peak (blades × rotation) on top of broadband turbulence noise, with total sound power roughly proportional to the fifth power of speed (fan similarity law — doubling speed adds about 15 dB), so slowing the fan works faster than reshaping blades, at the cost of airflow. Bearing noise: high-frequency components at rolling-element and cage frequencies, changing with wear and lubrication, often heard as a squeal or a hiss. Add frame and cowl structural resonance (suddenly louder at one speed) and thin-wall radiation amplification (a resonating cowl acts like a loudspeaker).

#### What to measure: sound pressure, sound power and points
Two quantities are routinely confused: sound pressure level Lp (dB, depends on distance and surroundings) and sound power level Lw (dB, a property of the machine itself, independent of surroundings). Motor product standards rate sound power level (GB 10069.3-2008 gives maximum A-weighted sound power levels by centre height and pole number); a sound-level meter in the field reads sound pressure, and a 1 m reading must be converted over the measurement surface before it can be compared with a limit. Measurement follows GB/T 10069.1-2006: background noise at least 6 dB below the motor noise (the engineering method of ISO 3744:2010), otherwise correct for it or move the point; the motor runs unloaded at rated voltage and frequency, with points on a surface enclosing the machine. A-weighting mimics the ear's low-frequency insensitivity; limits and acceptance use dB(A), not linear dB.

#### Number sense: 3 dB and 10 dB
Doubling sound power is +3 dB; a subjective "twice as loud" needs about +10 dB; two identical motors running together add about +3 dB; doubling distance from a point source in free field loses about 6 dB. In the field this matters: "sounds about the same" usually means within 3 dB, while "clearly louder" is typically 6–10 dB — settle the units before calling an overrun, and never compare a 1 m dB(A) reading directly with a sound-power limit.

#### Design trade-offs: quiet against cool
Four routes, each with a price: ① lower fan speed or better blade profile — airflow drops, cooling margin thins and temperature rise climbs, so the thermal balance must be recalculated; ② add an acoustic enclosure or liner — effective in the mid-high band (10–20 dB(A) is common, typical values varying with construction), but temperature rise inside the enclosure, larger footprint, harder maintenance, and poor low-frequency attenuation; ③ electromagnetic side — [[rotor-skew-and-segmentation|rotor skew]], larger air gap, better [[slot-pole-combination|slot-pole combination]] to suppress force waves near 100 Hz, at some cost in torque density and efficiency; ④ isolation pads and flexible mounting — effective against structure-borne paths, but installation stiffness and alignment suffer. Choose by which family dominates: fan-dominated noise wants airflow work, electromagnetic noise wants electromagnetic work; do not try to fix low-frequency magnetic noise with an enclosure; how the targets are set is in [[nvh-targets-design|NVH Targets]].

#### Failure signatures and field criteria
① A lone peak near 100 Hz growing with voltage, dying at power-off: electromagnetic noise — check air-gap eccentricity, core clamping, winding faults (same origin as twice-supply-frequency vibration in [[motor-vibration|Motor Vibration]]). ② Broadband "whoosh" tracking speed: fan noise — remove the fan or reduce speed and re-measure to confirm. ③ High-frequency squeal worsening with running hours: bearing — judge with temperature and the vibration envelope spectrum. ④ Suddenly louder at one speed, recovering beyond it: structural or cowl resonance — sweep the speed to find the point. ⑤ Noise changing markedly with load while no-load is normal: usually electromagnetic or bearing (load changes flux and axial force).
Criteria: A-weighted sound power level above the GB 10069.3-2008 limit for the centre height and pole number is a failure; a field reading less than 6 dB above background is invalid; two measurements of the same motor differing by more than 3 dB require checking conditions and points; when it "sounds clearly louder" but the meter shows only 1–2 dB, check distance and reflecting surfaces before dismantling anything.

#### Division of labour with the vibration card
This card covers sources, rating quantities and noise-control trade-offs; source triage, measuring points and limit bands belong to [[motor-vibration|Motor Vibration]], test procedure and reporting to [[vibration-noise-test|Vibration and Noise Test]], fan aerodynamics and cowl structure to [[fan-cowl-and-fan|Fan Cowl and Fan]], and frame stiffness and radiating area to [[motor-frame|Motor Frame]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Noise transfer path flow view: sources radiate through frame and cowl to the ear, with three leaders marking the source family, isolation/absorption measures and the 1 m sound pressure point">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="18" y="70" width="92" height="44" rx="4" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="162" y="70" width="104" height="44" rx="4" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="310" y="70" width="72" height="44" rx="4" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="64" y="97" text-anchor="middle" font-size="13" fill="var(--text)">Sources</text>
    <text x="214" y="97" text-anchor="middle" font-size="13" fill="var(--text)">Frame &amp; cowl</text>
    <text x="346" y="97" text-anchor="middle" font-size="13" fill="var(--text)">Ear</text>
    <line x1="112" y1="92" x2="156" y2="92" stroke="var(--brand)" stroke-width="1.8"/>
    <path d="M160 92 l-8 -4 v8 Z" fill="var(--brand)"/>
    <line x1="268" y1="92" x2="304" y2="92" stroke="var(--brand)" stroke-width="1.8"/>
    <path d="M308 92 l-8 -4 v8 Z" fill="var(--brand)"/>
    <text x="64" y="44" text-anchor="middle" font-size="12" fill="var(--text-3)">EM / fan / bearing</text>
    <line x1="64" y1="50" x2="64" y2="68" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="214" y="152" text-anchor="middle" font-size="12" fill="var(--text-3)">Isolation / liner</text>
    <line x1="214" y1="144" x2="214" y2="116" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="346" y="152" text-anchor="middle" font-size="12" fill="var(--text-3)">1 m SPL</text>
    <line x1="346" y1="144" x2="346" y2="116" stroke="var(--text-3)" stroke-width="1.2"/>
  </g>
</svg>
```

### 一句话
Flow view: sources radiate through frame and cowl; SPL is read at 1 m

### 使用场景
**什么时候用**
- Noise acceptance and factory test reading interpretation
- First-pass localization when a customer says "the motor is loud"
- Choosing between fan, electromagnetic and enclosure fixes

**什么时候不用**
- Vibration points and limit bands — the vibration card
- Fan structure and airflow — the fan cowl card
- Frame structure — the frame card

### 主线位置
当前: 3
标题: 拆解部件
说明: The acoustic outlet of vibration: three sources, rating quantities, control trade-offs

1. Name the sources —— electromagnetic, fan, bearing
2. Tell the quantities apart —— sound pressure vs sound power
3. Do the arithmetic —— 3 dB and 10 dB sense
4. Know the trade-off —— quiet against cool

### 容易混淆
- vs **Vibration**：vibration is structural response (mm/s), noise is acoustic radiation (dB(A)) — same sources, different outlets, points and limits.
- vs **Sound pressure vs sound power**：pressure depends on distance and surroundings, power is a machine property — product standards rate the latter.
- vs **A-weighting vs linear**：A-weighting mimics the ear's low-frequency insensitivity and is used for limits; linear dB is for analysis, not limit comparison.

### 选择题
A motor's noise disappears the instant power is cut and concentrates near 100 Hz. The most likely source?
- A. Electromagnetic noise (air-gap force waves)
- B. Fan aerodynamic noise
- C. Bearing noise
- D. Cowl resonance
答案: A
解析: Dying at power-off means the excitation is electromagnetic; 100 Hz is twice the 50 Hz supply. Fan and bearing noise decay with coasting and are not pinned at 100 Hz.

### 接下来学什么
- [[motor-vibration]] —— the mechanical outlet of the same sources
- [[fan-cowl-and-fan]] —— fan noise and air-path design

### 来源
- GB/T 10069.1-2006 Rotating Electrical Machines — Measurement of Airborne Noise and Limits — Part 1: Measurement Methods: Standardization Administration of China, 2006 (measurement surface, background noise, methods)
- GB 10069.3-2008 Rotating Electrical Machines — Measurement of Airborne Noise and Limits — Part 3: Noise Limits: Standardization Administration of China, 2008 (A-weighted sound power limits by centre height and pole number)
- IEC 60034-9:2007 Rotating electrical machines — Part 9: Noise limits: IEC, 2007 (international counterpart of the limit text)
- ISO 3744:2010 Acoustics — Determination of sound power levels and sound energy levels of noise sources using sound pressure — Engineering methods for an essentially free field over a reflecting plane: ISO, 2010 (background correction and measurement surface requirements)
