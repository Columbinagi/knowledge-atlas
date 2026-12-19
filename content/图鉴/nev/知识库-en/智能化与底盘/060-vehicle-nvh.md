## 060. Vehicle NVH

- id: `vehicle-nvh`
- 分类: `c32`

### 你可能会说

> "An EV has no engine, so why has cabin noise become one of the biggest complaint areas? And that high-frequency 'wheee' from the motor is more annoying than an engine."

### 是什么

NVH is the collective name for Noise, Vibration and Harshness — the overall ledger of how a vehicle sounds and feels. Electrification does not make that ledger simpler; it reshuffles the cards: the engine used to be the biggest noise source and a natural mask that covered tire noise, wind noise and road noise, and once an EV falls quiet those noises are all left bare, with the motor's characteristic high-frequency whine on top — which lands exactly in the band the human ear is most sensitive to — so the noise structure of the whole vehicle is rearranged. The remedies run from the acoustic package and laminated glass to wheel-arch insulation and ANC active noise control; and on measurement, a decibel figure only holds once the operating condition is stated. The NVH metrics of the motor itself belong to [[motor-evaluation]] (210); this entry is about the vehicle level.

### 详解

- The three words do not weigh the same. N (noise) and V (vibration) can be quantified with instruments — sound pressure level, spectrum, order (a noise component at a fixed multiple of rotational speed); H (harshness) is "texture" — at the same loudness, rough and grating and full and mellow are two subjective worlds. That is why good NVH does not equal "quiet": a car that is low in decibels but coarse in texture still scores badly in subjective evaluation. H sits alongside feel (which belongs to [[chassis-tuning]]) as one of the two great blocks of chassis subjective evaluation.
- The logic of the EV noise reshuffle is that the mask disappears. In an ICE car the engine's low-frequency rumble is like a background wall of sound, and tire noise, wind noise and road noise are all covered by it — perception of what is "obvious" is relative, and with a mask in place small noises are not heard. An EV tears that wall down: at low speed tire noise and road noise take the lead, at high speed wind noise moves up (wind noise relates to the styling work behind [[drag-coefficient]], but the goal is different — Cd governs energy consumption, NVH governs sound). So an EV does not have more noise; it has small noises that have become audible.
- The motor's high-frequency whine is a problem of its own for EVs: the electromagnetic noise of the motor falls between a few hundred hertz and a few thousand hertz — exactly the band the human ear is most sensitive to (an indicative figure of about 1–4 kHz) — and it comes as pure-tone orders, which are harsher than broadband noise. The meshing orders of the reducer's gears also land in the mid-to-high range (that side of the metrics belongs to [[reducer]] (190), and evaluation of the motor itself to [[motor-evaluation]] (210)). Remedies on the motor and transmission side include skewed-slot rotors and sinusoidal current injection; at vehicle level the work is sound insulation and active noise control.
- The remedy list runs through three layers: block, absorb and cancel. Block cuts the transmission path: the acoustic package (insulation felt, sealing strips) and double-layer laminated glass (windshield and side windows) are markedly effective against mid and high frequencies, and the wheel-arch liner is the first wall tire noise meets — the foundation of the body sealing system is the closures design of [[body-structure]]. Absorb uses up what is left: interior sound-absorbing materials dissipate reflected sound energy, with an obvious effect on the sense of reverberation. Cancel is the active move: ANC (active noise control) uses speakers to emit anti-phase sound waves that cancel the original noise — headphone physics brought into the car, physically most effective at low frequencies (long wavelength, easy to cancel), which happens to be the band of tire and road noise. That is also why ANC is spreading quickly in EVs: low-frequency noise is the most exposed there, and the disappearance of the engine noise gives ANC a clean working environment. The three layers do not replace one another: high frequencies rely on block and absorb, low frequencies on cancel, the source on work at the motor and the gears — any advertisement that singles out one layer as "the complete solution" is worth questioning.
- The first discipline in reading NVH data is to carry the operating condition with it: in-cabin sound pressure level differs between idle, 60 km/h and 120 km/h — an EV is quiet at low speed and wind noise rises at high speed, while an ICE car is noisy at idle and not bad at all when cruising, so a comparison of two single numbers means nothing. The second layer is the spectrum view: at the same dB(A), energy concentrated in the band the ear is most sensitive to sounds louder — which is where "same decibels, different impression" comes from. The third layer is harshness: full, coarse, clear, muffled — these attributes need a subjective evaluation system (evaluators score by attribute, an internal method at each company). A reminder on wording when reading advertising: expressions such as "class-leading quietness" have no unified public standard, and a figure only means something once the operating condition and the conditions of the comparison test are written down clearly. For a learner, one line is enough: three questions for any NVH figure — at what operating condition, measured where, and what does the spectrum look like.
- Boundaries: NVH of the motor itself and its metrics belong to [[motor-evaluation]] (210), and reducer gear meshing to [[reducer]] (190) — this entry treats the motor and the reducer only as one of the vehicle's sound sources; the styling side of wind noise belongs to [[drag-coefficient]] (260), though the goal there is different; the carrier of body sealing and the acoustic package is the closures system of [[body-structure]] (290); and the feel half belongs to [[chassis-tuning]] (790).

### 先知道

- Traction Motor Evaluation Metrics（见 [[motor-evaluation]]）
- Drag Coefficient（见 [[drag-coefficient]]）

### 别名

noise, vibration and harshness、NVH performance、vehicle sound quality

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: motor whine, wind noise and tire noise pass through one transfer path and end as the in-cabin response."><defs><marker id="mk-vehicle-nvh-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-nvh-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-nvh-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-nvh-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-nvh-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-nvh-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="14" y="44" font-size="12" fill="var(--text-3)">Sources</text><rect x="12" y="56" width="100" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="62" y="74.55" text-anchor="middle" fill="var(--text-2)">Motor whine</text><rect x="12" y="100" width="100" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--purple)" stroke-width="1.6"/><text x="62" y="118.55" text-anchor="middle" fill="var(--text-2)">Wind noise</text><rect x="12" y="144" width="100" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--green)" stroke-width="1.6"/><text x="62" y="162.55" text-anchor="middle" fill="var(--text-2)">Tire noise</text><rect x="136" y="82" width="120" height="64" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="196" y="118.55" text-anchor="middle" fill="var(--text-2)">Transfer path</text><rect x="282" y="92" width="110" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="337" y="118.55" text-anchor="middle" fill="var(--on-brand)">Cabin response</text><line x1="112" y1="70" x2="134" y2="96" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-vehicle-nvh-o)"/><line x1="112" y1="114" x2="134" y2="114" stroke="var(--purple)" stroke-width="1.6" marker-end="url(#mk-vehicle-nvh-b)"/><line x1="112" y1="158" x2="134" y2="132" stroke="var(--green)" stroke-width="1.6" marker-end="url(#mk-vehicle-nvh-g)"/><line x1="258" y1="114" x2="280" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-nvh-b)"/></g></svg>
```

### 一句话

Electrification reshuffles the NVH ledger: once the engine, that background wall of sound, is torn down, tire noise, road noise and wind noise are all left bare, and the motor's high-frequency whine happens to land in the ear's sensitive band — the remedies run through the three layers of block, absorb and cancel, and any figure must carry its operating condition; good NVH is not the same as quiet, and texture (harshness) is the final judge in subjective evaluation.

### 演示注解


Figure note: Flow view — noise from three sources travels the path into the cabin.

Diagram: the new figure is a flow view and answers only one question — where the noise comes from and which way it travels. On the left, three sources (motor whine, wind noise, tire noise) are told apart by colour; they pass through one transfer path in the middle (mounts, body, air) and end as the in-cabin response on the right. The arrows show direction only; the strength of each route and its frequency band are not drawn.

Removed from the old figure: the title and subtitle, the two noise-spectrum curves (ICE versus EV), the sound-pressure axis and the low/mid/high band labels, the dashed "ear's sensitive band" box, and the three note lines at the bottom ("NVH = N + V + H", "in-cabin dB(A) must carry an operating condition", "three remedy layers: block, absorb, cancel"). The masking effect and the difference in noise structure are in "Masking: why the EV seems louder"; the spectrum and the sensitive band keep the note below; the dB(A) basis is in "Measurement basis"; the three layers are in "Three remedy layers".

Original note kept (the old spectrum figure's note, verbatim): The spectrum in the figure is qualitative: the two curves show the difference in noise structure and do not represent measured data from any particular model; the "ear's sensitive band" is an approximate band from the psychology of hearing (an indicative figure of about 1–4 kHz), and the actual sensitivity varies with the person and with sound pressure level. ANC's cancellation works mainly at low frequencies and has limited effect on high-frequency whine; the figure does not break this down by band.

### 主线位置

当前: 6

标题: Where this term sits in the "ADAS & Chassis" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Who is responsible —— ADAS levels and the responsibility divide
2. What it sees with and how it thinks —— perception hardware and decision algorithms
3. How it interacts —— smart cockpit and the vehicle-OS ecosystem
4. How it executes —— steer-by-wire and brake-by-wire
5. Suspension and the chassis domain —— how firmness and height are adjusted, and who coordinates them
6. Feel and noise —— chassis tuning and vehicle NVH
7. The parking loop —— the scenario where perception plus by-wire closes most easily

### 正文分点

#### Masking: why the EV seems "louder"

The key to reading EV NVH is the masking effect: perception of one sound is altered by a louder sound present at the same time — the engine's broadband low-frequency noise is the background wall of sound in an ICE car, pressing tire noise, wind noise and road noise below the perception threshold. The EV takes that wall down, and a counter-intuitive phenomenon appears: the overall sound pressure level is clearly lower, yet there is more audible noise — tire and road noise at low speed, wind noise at high speed, the high-frequency sound of the air-conditioning compressor and of pumps and valves, all left bare. This is not the EV going backwards; the reference point of evaluation has changed: the "quiet" of the ICE era was to a large extent quiet covered up by the engine. Once masking is understood, it is clear that the engineering focus of EV NVH has moved from holding the engine down to dealing with each previously covered small noise one by one — every one of them is a separate battlefield.

#### Motor whine: the EV's new enemy

Engine noise is mainly low-frequency, in a band the ear is not very sensitive to; the motor is the opposite — the noise excited by electromagnetic force and the meshing orders of the reducer's gears both fall in the mid-to-high range, and high-frequency pure tones are exactly the type of sound the ear is most sensitive to and most easily irritated by (an indicative band of about 1–4 kHz). Worse, it is a pure tone: unlike broadband noise it is not smoothed out by perception, and the order sweeps upward in frequency during acceleration, producing that signature rising "wheee". Remedies work at both ends: at the source, skewed-slot rotors, an optimized electromagnetic design and sinusoidal current injection can push electromagnetic noise down (the metrics for the motor itself belong to [[motor-evaluation]]), while the gear side relies on modification and accuracy (belonging to [[reducer]]); on the transmission side, engine-bay insulation and absorption keep the remainder outside the cabin. In the NVH teams of EV companies, motor order noise has long been a project of its own.

#### Three remedy layers: block, absorb and cancel each cover a stretch

Vehicle NVH treatment is a combination punch. Block interrupts the transmission path: the acoustic package (insulation felt, sealing strips) and double-layer laminated glass are markedly effective against mid and high frequencies, and the wheel-arch liner is the first wall tire noise meets on its way in — the foundation of the body sealing system lies in the closures design of [[body-structure]]. Absorb uses up what is left: interior sound-absorbing materials dissipate reflected sound energy, with an obvious improvement in the sense of reverberation. Cancel is the active move: ANC (active noise control) uses speakers to emit anti-phase sound waves that cancel the original noise — headphone physics in a car, physically most effective at low frequencies (long wavelength, easy to cancel), which is exactly the band of tire and road noise. That is also why ANC is spreading quickly in EVs: low-frequency noise is the most exposed there, and the disappearance of engine noise gives ANC a clean working environment. The three layers are not substitutes: high frequencies rely on block and absorb, low frequencies on cancel, the source on treatment at the motor and the gears — any advertisement that picks out one layer as "the complete solution" is worth questioning.

#### Measurement basis: dB(A) is not a magic number

The first discipline in reading NVH data is to carry the operating condition: in-cabin sound pressure level differs between idle, 60 km/h and 120 km/h — an EV is quiet at low speed and wind noise comes up at high speed, while an ICE car is noisy at idle and not at all bad when cruising, so a comparison of two single numbers is meaningless. The second layer is the spectrum view: at the same dB(A), energy concentrated in the band the ear is most sensitive to sounds louder — which is where "same decibels, different impression" comes from. The third layer is harshness: full, coarse, clear, muffled — these attributes need a subjective evaluation system (evaluators score by attribute, an internal method at each company). A reminder on wording when reading advertising: expressions such as "class-leading quietness" have no unified public standard, and a figure only means something once the operating condition and the conditions of the comparison test are written down clearly. For a learner, one sentence is enough: three questions for NVH data — at what operating condition, measured where, and what does the spectrum look like.

Regulatory figures are a separate ledger. Exterior noise under acceleration is governed by a mandatory national standard — GB 1495-2002, "Limits and measurement methods for noise emitted by accelerating motor vehicles", which sets limits and a measurement method by vehicle category and stage of use (the measuring line is 7.5 m from the vehicle centreline and the vehicle accelerates through in a specified gear; the standard grades the limits by vehicle category and implementation stage, so the exact limits and the applicable stage follow the standard text). For the cabin there is no unified public mandatory limit for passenger cars; each company scores against its own target and benchmark cars. This is not "nobody regulates the cabin" but two different kinds of number: the regulatory one is the compliance floor (exterior, specified condition, A-weighted level), the product one is competitiveness (in-cabin, several conditions, spectrum and texture). The common mistake in the field is to mix the two — treating an exterior pass-by limit as a cabin target, or comparing a single-point in-cabin dB(A) at one speed against a regulatory pass-by figure.

#### Failure symptoms and field criteria

Most NVH failures are not "broken" but "leaking, loose or off-target". Two kinds are the most common, and both can be judged on site:

- Seal leakage (abnormal wind and road noise). Symptom: at 80–120 km/h a steady hiss or whistle appears at the A-pillar, the mirror base or the top edge of a door, growing with speed and still present with the air-conditioning and the audio switched off. The criterion is the tape method: mask the suspected gaps in turn with masking tape (door seals, glass run channels, mirror base) and re-measure; if the A-weighted sound pressure level at the same point (driver's right ear, same speed, same stretch of road) drops by more than 2–3 dB(A), that path is judged to be leaking (an empirical, indicative criterion; the exact figure varies with the model and the background noise). Remedy: adjust or replace the seal, add sealant; prevention: the factory water-leak and whole-vehicle airtightness test (judged by leakage at a pressure differential). Before judging, rule out unit-to-unit variation — compare with another car of the same model on the same stretch; a difference within 1 dB(A) is not a fault.
- Motor order whine leaking through. Symptom: during acceleration a hum whose pitch sweeps up with speed, settling into a steady pure tone once speed is held. The criterion is the order-tracking waterfall: a narrow-band peak corresponding to the motor's electromagnetic force order (the fundamental is set by speed and pole-pair count — for example, an 8-pole-pair motor at 6000 r/min has a fundamental of 800 Hz) that stands more than 6 dB above the adjacent band and moves linearly with speed, which identifies an electromagnetic order rather than wind or tire noise. Remedy at both ends: at the source, skewed slots, magnet optimization or harmonic current injection (belonging to [[motor-evaluation]]); on the transmission side, engine-bay insulation and absorption. Prevention: end-of-line acoustic testing — the motor test bench measures order sound pressure at several characteristic speeds, keeping the problem off the vehicle.

### 使用场景

**什么时候用**

- When looking at a model's NVH advertising, use it to question the basis: how many decibels, at what operating condition, measured where, and what the spectrum looks like — only after those four questions does the figure become comparable

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"class-leading quietness"</span><span class="mk-tag blue">ask the operating condition first</span></div><div class="mk-row between"><span class="mk-tag gray">idle / 60 / 120</span><span class="mk-tag gray">what the spectrum looks like</span></div></div>
```

- When explaining why an EV draws more complaints, use it to tell the masking story: the noise has not grown louder, the small noises the engine used to cover are now bare

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>more EV complaints</span><span class="mk-tag blue">the mask is gone</span></div><div class="mk-row between"><span class="mk-tag gray">tire and wind noise bare</span><span class="mk-tag gray">motor whine added</span></div></div>
```

**什么时候不用**

- Do not take "no engine" for "no noise problem": the motor's high-frequency whine sits right in the ear's sensitive band, and a pure tone is more irritating than broadband noise

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">no engine = quiet</span><span>high-frequency whine is the new lesson</span></div><div class="mk-row between"><span class="mk-tag gray">order pure tones cut deeper</span><span class="mk-tag gray">and the mask is gone too</span></div></div>
```

- Do not use ANC as a substitute for insulation: ANC handles low frequencies (tire and road noise), while high-frequency insulation still relies on the acoustic package and laminated glass — the two are complementary, not alternatives

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">ANC means no insulation needed</span><span>the frequency bands divide the work</span></div><div class="mk-row between"><span class="mk-tag gray">ANC: low frequency</span><span class="mk-tag gray">block and absorb: mid and high</span></div></div>
```

### 容易混淆

- vs **NVH and "quiet"**：the H of NVH (harshness) is about texture — a car with low decibels but coarse texture scores just as badly in subjective evaluation; "quiet" is only part of the N.
- vs **motor whine and wind noise**：one comes from the orders of the motor and the reducer (mid-to-high-frequency pure tones, at source belonging to 210/190), the other from body styling and airflow separation (belonging to the styling side of [[drag-coefficient]]) — the remedies are completely different, so do not discuss them under one heading of noise reduction.
- vs **ANC and sound insulation**：ANC cancels with anti-phase sound waves and is physically limited to low frequencies; sound insulation (the acoustic package, laminated glass) blocks the transmission path and works at mid and high frequencies. The bands divide the work; the relation is one of combination.
- vs **vehicle NVH and motor NVH**：the motor itself is judged on electromagnetic noise orders and assessment metrics (belonging to [[motor-evaluation]]); the vehicle is judged on the final result of those sources travelling through the engine bay and the body to the ear — a good source does not make a good vehicle, because the transmission path sits in between.

### 选择题

An EV review says: "at 60 km/h the cabin is only 58 dB(A), higher than an ICE car's 45 dB(A) at idle, yet subjectively much quieter." Under this entry's framework, what is the most reasonable reading?

- A. The data contradict each other — the one with more decibels cannot be quieter
- B. The two figures are at different operating conditions (driving at 60 km/h versus idling), so they cannot be compared directly; and the ICE car's low-frequency rumble at idle, though low in decibels, masks detail, while the EV's driving noise is broadband mid-to-low frequency with a smooth texture — "subjectively quiet" and "decibel count" were never the same ruler
- C. It shows that the EV reviewed has ANC, and ANC can remove noise at every frequency

答案: B

解析: The point of the three questions about basis is exactly this: the two figures are at different operating conditions (driving versus idle) and comparing them directly means nothing; subjective impression also depends on spectrum and texture — the ICE car's low-frequency rumble at idle is monotonous and muddy, while the EV's cruising noise, when evenly distributed, can feel better subjectively. A takes decibels for the only ruler; C overrates ANC — anti-phase sound waves are physically limited mainly to low frequencies and cannot cover every frequency.

### 告诉 AI

Explain "vehicle NVH" as "the ledger reshuffled after the mask disappears". Three word definitions: N noise, V vibration, H harshness (texture, the final judge in subjective evaluation). The reshuffle logic: the engine is the ICE car's biggest source and also the masking wall; once the EV takes the wall down, tire noise, road noise and wind noise are bare, and on top of them come the high-frequency order whine of the motor and the reducer (an indicative band of about 1–4 kHz in the ear's sensitive region, pure tones being harsher). Three remedy layers: block (acoustic package, double-layer laminated glass, wheel-arch liner), absorb (interior sound absorption), cancel (ANC anti-phase sound waves, physically mostly low frequency, spreading quickly in EVs). Measurement basis: in-cabin dB(A) must carry an operating condition (idle / 60 / 120 km/h) — an EV is quiet at low speed and wind noise takes over at high speed; the spectrum and the order waterfall plot show the energy distribution; the attribute system for subjective evaluation is an internal method at each company. Motor-level NVH and reducer gear metrics belong to 210 motor-evaluation and 190 reducer respectively; this entry treats them only as vehicle sound sources. Do not write investment advice and do not rank companies. Boundaries: the styling side of wind noise belongs to 260 drag-coefficient, the carrier of body sealing to 290 body-structure, and the feel half to 790 chassis-tuning.

### 接下来学什么

- [[intelligent-parking]] —— next in line: this topic wraps up with the scenario where perception and by-wire close the loop most easily
- [[motor-evaluation]] —— a look back: the assessment metrics for NVH of the motor itself
- [[drag-coefficient]] —— a comparison: how the goals of drag optimization differ for energy consumption and for noise

### 来源

- National Standards Full-Text Public Service Platform search page: GB 1495-2002 "Limits and measurement methods for noise emitted by accelerating motor vehicles" (current mandatory national standard; issued 2002-01-04, in force 2002-10-01)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=1495
- Wikipedia entry "Noise, vibration, and harshness" (further reading: what NVH consists of, how it is measured, and the vehicle-engineering background)：https://en.wikipedia.org/wiki/Noise,_vibration,_and_harshness
- Wikipedia entry "Active noise control" (further reading: the principle of anti-phase active noise reduction and its low-frequency limits)：https://en.wikipedia.org/wiki/Active_noise_control
