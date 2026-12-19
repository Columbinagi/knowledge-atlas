## 050. Reduction Gear

- id: `reducer`
- 分类: `c4`

### 你可能会说

> Everyone says EVs have no transmission — so what is that set of gears between the motor and the wheels doing?

### 是什么

The reducer is the fixed-ratio transmission inside an e-drive assembly that brings the motor's high speed down and magnifies its torque — in passenger cars it is mainly one or two stages of parallel-shaft helical gears plus a differential, with no shifting mechanism; the industry calls it a "reducer" rather than a "transmission", and the difference is exactly those two words.

### 详解

- The arithmetic of "reduction": a mainstream single-speed ratio is about 8–11 (say 9.7), converting the motor's 16000–21000 rpm into a little over a thousand rpm at the wheel, with torque magnified by the same factor — the motor turns 9.7 revolutions for every single turn of the wheel.
- Why one gear is enough: an electric motor makes maximum torque from 0 rpm and its high-efficiency region covers almost the entire speed range, so a single fixed ratio covers everything from launch to top speed; a combustion engine's useful speed window is narrow (about 1500–6500 rpm), so it needs 6–8 gears to ferry the revs back into the window.
- Multiple speeds are not forbidden, just not worth it: a two-speed e-drive appears only on performance cars that want both launch torque and top speed maxed out (Porsche Taycan, Mercedes-Benz electric CLA), and it costs several times a single-speed unit — the mainstream market ran the numbers and chose single-speed.

### 先知道

- Electric Drive System（见 [[edrive-system]]）
- PMSM（见 [[pmsm]]）
- Gear transmission and reduction ratio

### 别名

reduction gear、single-speed reducer、reduction gear set

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Section view: the reducer housing is cut open to show the pinion on the input shaft meshing with the bull gear, and the bull gear feeding torque to the half shaft through the differential."><defs><marker id="mk-reducer-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-reducer-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-reducer-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-reducer-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-reducer-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-reducer-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker><pattern id="hat-reducer-wall" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern><pattern id="hat-reducer-gearA" width="6" height="6" patternTransform="rotate(135)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/></pattern><pattern id="hat-reducer-gearB" width="6" height="6" patternTransform="rotate(0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/></pattern><pattern id="hat-reducer-shaft" width="5" height="5" patternTransform="rotate(90)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--gray-4)" stroke-width="1"/></pattern></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="26" width="360" height="184" rx="10" fill="url(#hat-reducer-wall)" stroke="var(--text-3)" stroke-width="2"/><rect x="32" y="38" width="336" height="160" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="16" y="74" width="18" height="12" fill="var(--surface)"/><rect x="8" y="76" width="150" height="8" fill="url(#hat-reducer-shaft)" stroke="var(--text-3)" stroke-width="1"/><rect x="146" y="56" width="24" height="48" fill="url(#hat-reducer-gearA)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="138" y="104" width="40" height="80" fill="url(#hat-reducer-gearB)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="178" y="140" width="114" height="8" fill="url(#hat-reducer-shaft)" stroke="var(--text-3)" stroke-width="1"/><rect x="366" y="134" width="16" height="20" fill="var(--surface)"/><rect x="344" y="140" width="52" height="8" fill="url(#hat-reducer-shaft)" stroke="var(--text-3)" stroke-width="1"/><rect x="292" y="120" width="52" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.4"/><circle cx="318" cy="144" r="13" fill="none" stroke="var(--text-2)" stroke-width="1.2"/><circle cx="318" cy="144" r="6" fill="none" stroke="var(--text-2)" stroke-width="1.2"/><line x1="306" y1="144" x2="330" y2="144" stroke="var(--text-2)" stroke-width="1"/><text x="40" y="20" fill="var(--text-2)">Housing</text><line x1="46" y1="24" x2="46" y2="30" stroke="var(--text-3)" stroke-width="1"/><text x="36" y="100" fill="var(--text-2)">Input shaft</text><line x1="42" y1="96" x2="42" y2="86" stroke="var(--text-3)" stroke-width="1"/><text x="196" y="64" fill="var(--text-2)">Pinion</text><line x1="204" y1="68" x2="172" y2="80" stroke="var(--text-3)" stroke-width="1"/><text x="196" y="178" fill="var(--text-2)">Bull gear</text><line x1="204" y1="174" x2="180" y2="160" stroke="var(--text-3)" stroke-width="1"/><text x="240" y="92" fill="var(--text-2)">Differential</text><line x1="246" y1="98" x2="300" y2="120" stroke="var(--text-3)" stroke-width="1"/><text x="362" y="190" text-anchor="end" fill="var(--text-2)">Half shaft</text><line x1="369" y1="186" x2="384" y2="150" stroke="var(--text-3)" stroke-width="1"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Comparison view: usable speed windows of a combustion engine vs an electric motor — in the top band the engine has a usable window only in a short stretch around 1500–6500 rpm, with hatched zones on both sides for stalling below and running out of breath above, and fold-back arrows inside the window meaning gear shifts pull the revs back in; in the bottom band the motor is usable across the whole range from 0 rpm to 16000–21000 rpm; both bands share one speed axis with no scale marks."><defs><pattern id="t4-reducer-hatch" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="var(--bg-soft)"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/></pattern><marker id="t4-reducer-ret" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-2)"/></marker><marker id="t4-reducer-ax" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="72" y="38" width="320" height="38" fill="url(#t4-reducer-hatch)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="96" y="38" width="76" height="38" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.5"/><g stroke="var(--text-2)" stroke-width="1.6" fill="none"><line x1="100" y1="70" x2="118" y2="44"/><line x1="118" y1="44" x2="118" y2="70" marker-end="url(#t4-reducer-ret)"/><line x1="118" y1="70" x2="138" y2="44"/><line x1="138" y1="70" x2="138" y2="70" marker-end="url(#t4-reducer-ret)"/><line x1="138" y1="70" x2="160" y2="46"/><line x1="160" y1="46" x2="160" y2="70" marker-end="url(#t4-reducer-ret)"/></g><rect x="72" y="118" width="320" height="38" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><line x1="72" y1="196" x2="72" y2="204" stroke="var(--text-3)" stroke-width="1.4"/><line x1="72" y1="200" x2="391" y2="200" stroke="var(--text-3)" stroke-width="1.4" marker-end="url(#t4-reducer-ax)"/><text x="6" y="61" fill="var(--text)">Engine</text><text x="134" y="26" text-anchor="middle" fill="var(--text-2)">about 1500–6500 rpm</text><line x1="134" y1="33" x2="134" y2="42" stroke="var(--text-3)" stroke-width="1"/><text x="128" y="94" text-anchor="middle" fill="var(--text-2)">6–8 gears pull revs back in</text><line x1="128" y1="82" x2="128" y2="57" stroke="var(--text-3)" stroke-width="1"/><text x="6" y="141" fill="var(--text)">Motor</text><text x="6" y="172" fill="var(--text-2)">Max torque from 0 rpm</text><line x1="76" y1="160" x2="76" y2="152" stroke="var(--text-3)" stroke-width="1"/><text x="392" y="194" text-anchor="end" fill="var(--text-2)">High-eff. region to 16000–21000 rpm</text><line x1="380" y1="182" x2="380" y2="156" stroke="var(--text-3)" stroke-width="1"/></g></svg>
```

### 一句话

A gear ratio is a number that has to serve both ends: divided into motor speed it sets the top-speed ceiling, multiplied by motor torque it sets launch capability — a single-speed design can hold up only because the motor's wide high-efficiency region covers both ends.

### 演示注解


Figure note: Section view — the pinion drives the bull gear to cut speed and raise torque; the differential splits torque to the half shaft.

Magnitudes are illustrative: the ratio, speeds and torques are typical passenger-car magnitudes and do not represent any specific model; the differential, which further splits torque between the left and right half-shafts, is not shown in the figure.

The figure is a single-stage schematic: the hatching marks a cut housing only and does not represent real wall thickness; the differential is indicated by a block with concentric circles, its internal planet gears are not shown.

Figure note: Comparison view — the combustion engine's usable window takes up only a short stretch on the left; the electric motor is usable across the whole band.

Schematic: the two bands share one speed axis with no scale marks; window width and band length indicate relative breadth only and are not drawn to scale; the fold-back arrows inside the window indicate the gear-shift action only — their number does not correspond to the actual gear count; for the figures and sources see the body section "Why one gear is enough".

### 主线位置

当前: 6

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### Why one gear is enough

A combustion car's 6 to 8 gears serve the narrow speed window of an internal combustion engine: useful torque exists only between about 1500–6500 rpm — below that it stalls, above that it runs out of breath — so any change in road speed means shifting to pull the revs back into the window (see the comparison view at the top). The motor, by contrast, makes maximum torque from 0 rpm, and its high-efficiency region runs all the way out to 16000–21000 rpm — from launch to top speed, one fixed gear ratio covers it all.

So the transmission problem for an e-drive shifts from "which gear to select" to "how to convert": fix a ratio and map the motor's speed range onto the speed range the wheels need. Get the mapping wrong and there is no gear to shift into — which is also why the ratio and the motor's characteristics have to be designed together, unlike an industrial reducer, which can be picked as an off-the-shelf unit by transmission ratio and torque and simply bolted on.

#### How the ratio is set: both ends have to be served

One end is top speed: the vehicle's speed ceiling is set by "motor maximum speed ÷ gear ratio". A 20000 rpm motor with a ratio of 9.7 puts the axle at about 2060 rpm, and converted through a two-metre tyre rolling circumference that works out to a theoretical top speed in the 250 km/h class — make the ratio any larger and top speed falls. The other end is launch: wheel-end torque equals motor torque multiplied by the ratio, and 300 Nm × 9.7 ≈ 2900 Nm — make the ratio any smaller and the car feels sluggish off the line.

This explains the transmission-side motive behind motors racing to higher speeds in 2026: the higher the motor speed, the smaller the ratio that can be paired with the same top speed, so at high-speed cruise the motor turns more slowly and both efficiency and noise benefit. With the motor itself widening the operating range at both ends, there is nothing left for "shifting" to do in between. The only way out of that compromise is to add a gear: the Taycan's rear axle has two speeds — first at about 15.5:1 for launch and second at about 8.1:1 for high speed, pulling the motor speed back below 5000 rpm at cruise; on the manufacturer's own figures ZF's two-speed scheme saves about 5% of energy, but it costs several times a single-speed unit and needs a whole gear-shifting actuator — and the mainstream market has still not followed.

#### A quiet gear is harder to make than a strong one

The real engineering difficulty in a reducer is not "reduction" but "quietness". An engine's broadband noise used to be a mask; the EV took it away, and the gear whine stands completely exposed. The whine originates in transmission error: however accurate the tooth form, load-induced deformation and manufacturing error make the actual rotation angle deviate from the theoretical one, and that tiny deviation is the excitation source. And it is not low-frequency — a motor at 15000 rpm driving a 14-tooth pinion gives a meshing frequency of about 3.5 kHz, right in the band the human ear is most sensitive to, and it directly excites housing modes (the first natural frequency is often only a few hundred hertz, so avoiding it is not realistic), leaving no choice but to suppress it at the source.

The countermeasures come as a combination punch: raise the contact ratio (narrow, tall teeth and a larger helix angle — in the engineering case the total contact ratio was taken from 4.9 to 6, so more teeth share the meshing impact at once); optimize the macro structure (in the case, shaft misalignment under drive conditions was cut from 23 μm to 13 μm); then apply micro-modification to the tooth profile and lead (on the case's own figures the peak-to-peak transmission error can come down by 40–80%); and finish with gear grinding and housing ribs. Every link in this chain is backed by a case number, but they are engineering figures for specific products and do not amount to an industry-wide standard.

The accuracy side does have a national standard behind it: GB/T 10095.1-2008 "Cylindrical gears — ISO system of flank tolerance classification — Part 1: Definitions and allowable values of deviations relevant to flanks of gear teeth" (identical to ISO 1328-1:1995) turns profile and helix deviations into inspectable accuracy grades — the smaller the number, the finer the grade, and automotive reducers commonly run at grade 6–7. The tooth-form half of transmission error sits precisely in these controlled items: the grade sets the baseline and micro-modification trims the residual. The standard supplies grading and inspection methods, not automotive noise limits — how quiet a reducer ends up is finally settled on the assembly bench and in whole-vehicle NVH tuning, which is why the same gear drawing paired with a different housing supplier can differ noticeably in noise.

### 使用场景

**什么时候用**

- When comparing two e-drives' transmissions, read the gear ratio together with the motor's maximum speed — a ratio on its own means nothing

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">Motor max speed</span><span>20000 rpm</span></div><div class="mk-row between"><span class="mk-tag orange">Single-speed ratio</span><span>9.7</span></div><div class="mk-row between"><span>Theoretical top speed</span><span class="mk-tag green">about the 250 km/h class</span></div></div>
```

- When you hear "EVs have no transmission", know that it means no gear-shifting mechanism — the gear pair is always there

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Not there</span><span class="mk-tag red">Clutch · shifting mechanism</span></div><div class="mk-row between"><span>Always there</span><span class="mk-tag green">Fixed-ratio gear pair</span></div></div>
```

**什么时候不用**

- Applying a combustion car's transmission service logic to it: with no shifting mechanism, the fluid change interval is far longer

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">AT transmission fluid</span><span>changed every tens of thousands of km</span></div><div class="mk-row between"><span class="mk-tag gray">Reducer fluid</span><span class="mk-tag gray">long interval · no shifting wear</span></div></div>
```

- Treating multiple speeds as more advanced: it holds only for performance cars that want both launch and top speed maxed out

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">Two-speed gain</span><span>about 5% energy on the maker's figures</span></div><div class="mk-row between"><span class="mk-tag red">Two-speed cost</span><span>several times the cost + shifting mechanism</span></div></div>
```

### 容易混淆

- vs **Transmission (multi-speed e-drive)**：the mainstream "single-speed reducer" has a fixed ratio and no gear to shift at all; a "two-speed e-drive" is strictly speaking an e-drive transmission, a niche solution for performance cars. The two coexist, with the former holding an absolute majority.
- vs **Differential**：the reducer handles reducing speed and raising torque, the differential handles the speed difference between the left and right wheels. In a 3-in-1 the two often share a housing, and the reducer's output end is the differential — in a spec sheet, "reducer" usually includes the differential assembly.
- vs **Industrial Reducer**：an industrial reducer is an off-the-shelf part, selected by transmission ratio, torque and mounting dimensions; an automotive reducer is designed in coupling with the motor and inverter (the ratio has to be set against the motor's characteristics, the NVH against the whole vehicle), so the "pick an off-the-shelf unit" approach barely exists.

### 选择题

Why do passenger-car e-drives generally use a single-speed reducer, while combustion cars need 6–8 gears?

- A. Electric motors are inefficient, so shifting saves little and is not worth it
- B. An electric motor makes maximum torque from 0 rpm and its high-efficiency region covers almost the entire speed range, so one fixed gear ratio covers all road speeds
- C. EVs have a lower maximum speed, so one gear is enough

答案: B

解析: C has the facts backwards — an electric motor's maximum speed (16000–21000 rpm) is far higher than a combustion engine's; it is precisely because its high-efficiency region is wide enough that there is no need to shift revs back into some window. A combustion engine's useful speed window is only about 1500–6500 rpm, and any change in road speed leaves it, so multiple gears are needed to ferry the revs back and forth. A is backwards too: the motor's wide high-efficiency region is exactly the reason it saves fuel (saves energy).

### 告诉 AI

Look up a given car's e-drive transmission parameters: single-speed reducer or multi-speed e-drive, what the ratio is, what the motor's maximum speed is; if it is multi-speed, list each gear's ratio and the shift logic, noting the source and publication date for each item. If the maker only says "single-speed reducer" without publishing the ratio, write "not disclosed" rather than inferring a ratio from the vehicle class.

### 接下来学什么

- [[efficiency-map]] —— next stop: the other half of the efficiency account, beyond the ratio, drawn on the same map
- [[pmsm]] —— back one stop: the motor at the other end of the ratio — why its speed keeps climbing
- [[multi-in-one-drive]] —— the relatively lowest-barrier link, first to be gathered into the multi-in-one housing

### 来源

- Porsche Taycan two-speed transmission (first gear about 15.5:1, second about 8.1:1, holding motor speed below 5000 rpm at cruise; Mercedes-Benz electric CLA about 11:1 and 5:1)（Yiche technical review, 2026）：https://www.yiche.com/zhai/2697557
- Engineering case of NVH optimization for an e-drive reducer (total contact ratio raised from 4.9 to 6, misalignment under drive conditions cut from 23 μm to 13 μm, peak-to-peak transmission error markedly reduced)（Auto Testing Network）：https://www.auto-testing.net/news/show-125390.html
- Transmission error analysis of an EV reducer (whine mechanism, meshing-frequency worked example: 15000 rpm × 14 teeth ≈ 3.5 kHz, and about 80% lower transmission error after modification)（ZHY Gear engineering case, manufacturer's figures）：https://www.zhygear.com/?p=32219/
- ZF's two-speed e-drive claims about 5% lower energy consumption and a shift point at about 70 km/h（EV Seekers industry review）：https://evseekers.com/do-ev-have-transmissions/