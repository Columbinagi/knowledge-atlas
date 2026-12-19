## 030. NVH Engineer

- id: `nvh-role`
- 分类: `c34`

### 你可能会说

> "An EV has no engine roar — is the NVH engineer about to be out of a job?"

### 是什么

The NVH role is built on three fundamentals — modal analysis, order analysis and acoustic testing: it breaks the vehicle's noise and vibration into objects that can be measured, attributed and modified. Electrification has not made the role easier; it has swapped in a new set of questions: high-frequency motor whine, e-drive order noise, and the road noise and tire noise left exposed once masking disappears.

### 详解

- The three fundamentals are the role's "diagnostic language": modal analysis (a structure's natural frequencies — stay clear of the excitation frequency to avoid resonance), order analysis (the spectral fingerprint of rotating machinery noise against speed, and a motor's order structure is nothing like an engine's) and acoustic testing (semi-anechoic chamber, microphone array, binaural recording with an artificial head). Any complaint about a rattle, a muffled boom or a whine has to be translated into that language first — pinned down to a frequency, a path and a part — before any fix is worth discussing.
- The mechanism behind the new questions: motor whine comes from electromagnetic force waves (force orders set by the switching frequency and the slot-pole combination), and its frequency lands in the band the human ear is most sensitive to, narrow and sharp; at the same time the engine's broadband noise used to be a natural mask, and once it is taken away the road, tire and wind noise details that were never audible are all exposed — "quieter" in fact raises the bar for evaluation (the vehicle-level account is in [[vehicle-nvh]]).
- Three deliverables: the NVH target book (vehicle-level targets decomposed to system level: e-drive noise limits, road-noise targets, door-closing sound quality), test reports (four vehicle operating conditions, bench order spectra, transfer path analysis), and remediation schemes with verification. The target book is the document that translates "sounds comfortable" into decibels and limits — and it binds three lines at once: motor design, suspension tuning and body sealing.
- Interfaces with neighboring roles: feeding electromagnetic force-wave problems back to the motor design role ([[motor-design-role]]), asking the chassis role for suspension and bushing transfer-path data, and sharing the language of subjective evaluation with the tuning role ([[chassis-tuning]]); exterior noise regulation (the accelerating-pass-by limit) is a floor constraint, and it belongs to a different basis from cabin sound quality.
- Boundaries: the motor's own NVH metrics belong to [[motor-evaluation]], remedies for reducer gear whine to [[reducer]], and the vehicle-level NVH account (source, path, block-absorb-cancel) to [[vehicle-nvh]]; this entry covers the role itself — its tools, its deliverables and its working relationships.

### 先知道

- Vehicle NVH（见 [[vehicle-nvh]]）
- Traction Motor Evaluation Metrics（见 [[motor-evaluation]]）

### 别名

NVH engineer、noise and vibration engineer、acoustics engineer

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the NVH role's three stages, left to right — testing (order spectra to identify the part, modal comparison, anechoic-chamber recording), analysis (transfer path analysis separating airborne and structure-borne paths), optimization (change the source, cut the path, detune the mode); arrows show measure, attribute, then fix, and the grey band names each stage's means."><defs><marker id="mk-b9g2-030-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b9g2-030-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b9g2-030-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b9g2-030-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b9g2-030-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b9g2-030-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="131" width="384" height="52" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="14" y="42" width="116" height="84" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="72" y="88.55" text-anchor="middle" fill="var(--text-2)">Testing</text><rect x="142" y="42" width="116" height="84" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="88.55" text-anchor="middle" fill="var(--text-2)">Analysis</text><rect x="270" y="42" width="116" height="84" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="328" y="88.55" text-anchor="middle" fill="var(--text-2)">Optimization</text><line x1="131" y1="84" x2="141" y2="84" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-030-b)"/><line x1="259" y1="84" x2="269" y2="84" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b9g2-030-b)"/><line x1="72" y1="127" x2="72" y2="147" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/><text x="72" y="161" font-size="12" text-anchor="middle" fill="var(--text-2)">order · modal</text><line x1="200" y1="127" x2="200" y2="147" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/><text x="200" y="161" font-size="12" text-anchor="middle" fill="var(--text-2)">transfer path</text><line x1="328" y1="127" x2="328" y2="147" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/><text x="328" y="161" font-size="12" text-anchor="middle" fill="var(--text-2)">source/path/mode</text></g></svg>
```

### 一句话

The NVH role rests on modal analysis, order analysis and acoustic testing — it translates "sounds uncomfortable" into the language of frequencies, paths and parts; what electrification brings is not unemployment but a new set of questions: motor whine lands in the ear's sensitive band, and with the engine's broadband masking gone the road and tire noise is fully exposed — the car is quieter, yet the NVH account is harder to settle.

### 演示注解


Figure note: Flow view — test, attribute, fix: the three stages of the NVH role.

Schematic: only the three stage trunks from measurement to fix — test, attribute, optimize — with arrows showing measure first, attribute next, fix last. The spectrum comparison dropped from the old figure is kept here: an ICE car has the engine's broadband noise as a "background blanket" that masks part of the road and tire noise; in an EV the blanket thins, so the motor whine's narrowband spikes stand bare in the ear's most sensitive band and the details of road, tire and wind noise all show up — "quieter" therefore raises the bar for evaluation, and the EV target is not one line of "lower decibels" but several lines of "no piercing tones, clean background". What each stage does: testing uses order spectra to pin down which rotating part, modal comparison to find resonance, and a semi-anechoic chamber with microphone arrays and an artificial head to record; analysis uses transfer path analysis to separate airborne from structure-borne paths; optimization picks one of "change the source, cut the path, detune the mode" (electromagnetic force waves in the motor, gear micro-geometry in the reducer, mount isolation, absorptive and insulating materials). Three deliverables: the NVH target book (vehicle-level targets decomposed into system-level and part-level limits), test reports (four vehicle conditions, bench order spectra, transfer path analysis) and remediation schemes with verification. Exterior noise regulation (the accelerating pass-by limit) is a floor, a different basis from cabin sound quality.

The spectrum panels are drawn schematically (a contrast between broadband masking and high-frequency spikes) and do not correspond to measured data from any particular model; the split into three fundamentals and the list of deliverables are a typical summary of the role, and the target system and the test items differ from company to company. Noise regulation figures follow the current national standards.

### 主线位置

当前: 3

标题: Where this term sits in the "Career & Skills Map" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Organization first —— how OEMs, suppliers and startups divide up
2. How a motor is designed —— the motor design role and the system integration role
3. Specialist technical roles —— thermal management, NVH and control software
4. Validation and process roles —— test, project management and quality
5. Check yourself —— capability items and the basis for self-assessment
6. How to get in —— the path of a role switch and skill transfer

### 正文分点

#### How the "diagnostic language" works

A typical customer complaint — "a muffled boom in the cabin at 80 km/h" — runs along this path: reproduce it on a road test and record it (acoustic testing) → analyze the spectrum to find the characteristic frequency (if a frequency rises linearly with vehicle speed, it comes from an order of a rotating part) → run transfer path analysis to judge whether it comes in through the mounts or through the air (the path) → check the structural modes at that frequency (is it resonance?) → then modify the source, cut the path or shift the mode away. Each of the three fundamentals has its own job at each step — and this workflow is also what separates the NVH role from a pure simulation role: it has to be able to measure and to attribute, not only to compute.

#### Why the disappearance of masking raises the bar

Engine noise is a broadband "background blanket" that covers part of the road noise, tire noise, wind noise and electrical noise; an EV's blanket is thinner, so two things happen at once: first, sounds that were not conspicuous become grating (road noise, tire noise, air-conditioning and pump-valve noise); second, narrow, sharp tones such as motor whine have nowhere to hide in the ear's sensitive band — the ear tolerates narrowband tones far less than broadband noise. So an EV's NVH target is not the single line of "lower decibels" but several lines — "no grating tones, a clean background" — and the bar for evaluation is in fact higher.

#### The target book: from "comfortable" to limits

The NVH target book is this role's most important deliverable: it breaks subjective "comfort" down into objective limits — vehicle level (cabin speech intelligibility, sound pressure level in typical operating conditions), system level (order noise limits for the e-drive assembly, door-closing sound quality), part level (electromagnetic force-wave amplitude in the motor, pump-valve and compressor noise). Once the targets are set, motor design, suspension tuning and body sealing each decompose their own margin back from them — and the NVH role acts as the referee between the three lines, a cross-cutting position similar to the thermal management role ([[thermal-role]]).

#### An order calculation and an audibility criterion

Turning a "whine" into a judgeable number relies on converting orders into frequency: for a 48-slot permanent-magnet synchronous motor the lowest slot-harmonic order is the 48th, and at a maximum speed of 16000 r/min the corresponding frequency is 16000 ÷ 60 × 48 = 12.8 kHz, right at the upper edge of the ear's sensitive band (2–5 kHz is the more sensitive part, and 12.8 kHz is already near the hearing threshold of most adults) — which also explains why the same motor is often complained about at low speed instead: drop to 4000 r/min and the 48th order falls to 3.2 kHz, a sharper, more grating tone. The floor constraint on exterior noise is GB 1495-2002 "Limits and measurement methods for noise emitted by accelerating motor vehicles", which sets accelerating pass-by limits graded by vehicle category and implementation stage (the exact limits are to be read from the standard text); passing the exterior test does not mean the cabin sounds good — in the cabin what counts is how far an order stands above the background in the spectrum.

A failure that can be reproduced on the spot: at a steady 60–80 km/h a 24th-order boom appears in the cabin (an illustrative calculation, not measured data from a particular model); the criterion is that this order's sound pressure level is more than 8 dB(A) above the neighboring orders and subjective evaluation calls it "clearly audible and boomy" — the fix order is to run transfer path analysis first to tell the mount path from the airborne path, then decide between gear micro-geometry correction in the reducer and added mount isolation; the prevention is to write order limits into the reducer and mount part specifications in the target book, rather than treating it after the whole vehicle is built.

### 使用场景

**什么时候用**

- When reading a "quiet" verdict in an EV review, use this to unpack it: low decibels do not equal pleasant sound — narrowband whine and tonal harshness are a separate line

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Reading a "quiet" verdict</span><span class="mk-tag blue">decibels and tones, judged apart</span></div><div class="mk-row between"><span class="mk-tag gray">broadband noise is easy to push down</span><span class="mk-tag gray">narrowband tones are hard to cure</span></div></div>
```

- When working out where the difficulty of EV NVH lies, explain it with the disappearance of masking: the EV is not noisier — the blanket that covered the noise has grown thinner

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Why EV NVH is hard</span><span class="mk-tag blue">masking is gone</span></div><div class="mk-row between"><span class="mk-tag gray">the blanket is thinner</span><span class="mk-tag gray">every detail is exposed</span></div></div>
```

**什么时候不用**

- Do not treat the NVH role as "the role that adds sound insulation": block, absorb and cancel are only the means, and attribution (frequency, path, part) is the real fundamental — a fix without attribution is a gamble

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">NVH = adding insulation</span><span>attribute first, then fix</span></div><div class="mk-row between"><span class="mk-tag gray">measure frequency and path first</span><span class="mk-tag gray">then pick the means</span></div></div>
```

- Do not infer cabin quietness from passing the exterior noise test: the exterior accelerating-noise limit (regulation) and cabin sound quality are two different bases — regulation is the floor, sound quality is product appeal

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">passing outside = quiet inside</span><span>two different bases</span></div><div class="mk-row between"><span class="mk-tag gray">regulation is the floor</span><span class="mk-tag gray">sound quality is product appeal</span></div></div>
```

### 容易混淆

- vs **the NVH role and vehicle NVH (the technical topic)**：[[vehicle-nvh]] covers the technical account of noise and vibration (source, path, treatment), while this entry covers the role that works with that account.
- vs **modal and order**：a mode is a structure's own property (how it likes to vibrate), an order is the frequency fingerprint of the excitation (how it vibrates once it turns) — resonance is the two colliding, and the cure is either to change the structure or to change the excitation.
- vs **sound pressure level and sound quality**：decibels are an energy basis and sound quality a subjective-perception basis — a car that is low in decibels but grating in tone will still draw complaints.

### 选择题

An EV draws a complaint: "at low speed, crawling in traffic, there is a 'wheee' whine, and the tone gets sharper as speed rises." In this entry's diagnostic language, what does this look like most?

- A. Order noise from a rotating part: the frequency rises linearly with rotational speed (vehicle speed) — check the order spectra of the e-drive and the reducer first, then check the structural modes and the transfer path
- B. It must be aging suspension bushings; just replace the bushings
- C. It must be too little sound insulation; just add insulation

答案: A

解析: A tone that sharpens linearly with vehicle speed is the typical fingerprint of order noise — the excitation frequency of rotating parts (the motor, the reducer gears) is proportional to rotational speed; the first step in the diagnostic language is to put it into an order spectrum to confirm the part, then to locate it with transfer path analysis and a modal check. B and C both "skip attribution and go straight to a fix" — acting before the frequency and the path are located is the most expensive gamble in NVH remediation.

### 告诉 AI

Explain the "NVH engineer" as "fundamentals plus a new set of questions": the three fundamentals are modal analysis (a structure's natural frequencies, avoiding resonance), order analysis (the spectral fingerprint of rotating parts) and acoustic testing (anechoic chamber, arrays and an artificial head) — together they form the diagnostic language that translates a complaint into "frequency, path, part". The questions electrification has swapped in are motor high-frequency whine (electromagnetic force waves, narrowband, landing in the ear's sensitive band) and the disappearance of masking (the engine's broadband background blanket is gone, so road, tire and wind noise are all exposed); an EV's targets are therefore several lines — "decibels + tones + sound quality". Deliverables: the NVH target book (vehicle targets decomposed to system and part limits), test reports, and remediation with verification. Exterior noise regulation is the floor and belongs to a different basis from cabin sound quality. Boundaries: the vehicle-level technical account belongs to 795 vehicle-nvh, the motor's own metrics to 210 motor-evaluation, gear whine to 190 reducer, and the language of subjective evaluation is shared with 790 chassis-tuning.

### 接下来学什么

- [[controls-software-role]] —— next in the main line: the control software engineer — how requirements become code running in a controller
- [[vehicle-nvh]] —— a look back: the vehicle-level account of masking loss and high-frequency whine
- [[chassis-tuning]] —— a cross-reference: another user of the language of subjective evaluation

### 来源

- National Standards Full-Text Public Service Platform search page: GB 1495-2002 "Limits and measurement methods for noise emitted by accelerating motor vehicles" (current mandatory national standard; the regulatory floor for exterior noise, a separate system from cabin sound quality)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=1495
