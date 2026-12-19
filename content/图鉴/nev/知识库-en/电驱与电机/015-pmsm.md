## 015. PMSM

- id: `pmsm`
- 分类: `c2`

### 你可能会说

> The motor in a car — how is it different from an industrial motor?

### 是什么

A permanent-magnet synchronous motor has two parts: a stator (the stationary outer shell) and a rotor (the spinning shaft in the middle). The rotor's magnetic field comes from permanent magnets embedded in the rotor itself — no separate excitation current is needed — and the rotor turns in strict step with the stator field, which is why there is no rotor copper loss.

### 详解

- Two words first: the stator is the unmoving outer ring, the rotor is the shaft that spins inside it, and a motor works by the stator's rotating field "pulling" the rotor around. What makes the PMSM special is that the pulling force comes from the rotor's own magnets — no electrical excitation borrowed from the stator, so no current flows in the rotor circuit and no copper loss is produced. The whole efficiency advantage flows from this.
- "Permanent magnet" means the field comes from magnets rather than an excitation winding, doing away with excitation current and rotor copper loss. "Synchronous" means that for every turn of the rotor, the stator field turns exactly once too — slip is zero.
- It delivers both high efficiency and high speed at the same time, which an induction motor of the same size cannot — that is why it accounts for close to ninety percent of passenger-car drive motors.
- The cost shows up in rare-earth magnet expense and the risk of high-temperature demagnetization; maximum speed is also limited by rotor strength and by the magnet retention process.

### 先知道

- Electric drive system（见 [[edrive-system]]）
- Difference between synchronous and induction motors

### 别名

PM motor、permanent-magnet drive motor

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Cross-section view: radial section of an automotive permanent-magnet synchronous motor — the outer stator core has 12 slots holding the stator winding, the inner rotor carries 8 pole pairs of V-shaped permanent magnets, a thin air gap separates stator and rotor, and the shaft sits at the centre."><defs><marker id="mk-015-pmsm-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-015-pmsm-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-015-pmsm-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-015-pmsm-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-015-pmsm-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-015-pmsm-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><circle cx="200" cy="112" r="86" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="2"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(0 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(30 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(60 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(90 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(120 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(150 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(180 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(210 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(240 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(270 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(300 200 112)"/><rect x="194.5" y="30" width="11" height="17" rx="2" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1" transform="rotate(330 200 112)"/><circle cx="200" cy="112" r="52" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.5"/><circle cx="200" cy="112" r="47" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.5"/><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(0 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(45 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(90 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(135 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(180 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(225 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--red)" stroke-width="6.5" stroke-linecap="round" transform="rotate(270 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><g stroke="var(--brand)" stroke-width="6.5" stroke-linecap="round" transform="rotate(315 200 112)"><line x1="200" y1="86" x2="190.3" y2="73.2"/><line x1="200" y1="86" x2="209.7" y2="73.2"/></g><circle cx="200" cy="112" r="12" fill="var(--gray-4)" stroke="var(--border)" stroke-width="1.5"/><line x1="106" y1="52" x2="139" y2="51" stroke="var(--text-3)" stroke-width="1"/><text x="104" y="52" text-anchor="end" fill="var(--text-2)">Stator</text><line x1="106" y1="86" x2="134" y2="75" stroke="var(--text-3)" stroke-width="1"/><text x="104" y="86" text-anchor="end" fill="var(--text-2)">Winding</text><line x1="294" y1="53" x2="236" y2="77" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="52" fill="var(--text-2)">Air gap</text><line x1="294" y1="110" x2="233" y2="107" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="112" fill="var(--text-2)">Magnet</text><line x1="294" y1="170" x2="224" y2="151" stroke="var(--text-3)" stroke-width="1"/><text x="296" y="172" fill="var(--text-2)">Rotor</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Grouping view in three columns: automotive use pushes the PMSM against three constraints — speed, temperature and NVH — each mapped to magnet retention, oil cooling with protection, and assembly-level design; the figures 25,000 rpm, avalanche demagnetization and cogging torque are in the body text."><defs><marker id="t4-pmsm-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="t4-pmsm-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="t4-pmsm-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="4" y="32" width="126" height="56" rx="8" fill="var(--brand-light)" fill-opacity="0.12" stroke="var(--brand)" stroke-width="1.6"/><text x="67" y="64.5" text-anchor="middle" fill="var(--text)">Speed 16000–21000</text><line x1="67" y1="94" x2="67" y2="126" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-pmsm-b)"/><rect x="4" y="134" width="126" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="67" y="166.5" text-anchor="middle" fill="var(--text)">Magnet retention</text><rect x="137" y="32" width="126" height="56" rx="8" fill="var(--orange-light)" fill-opacity="0.12" stroke="var(--orange)" stroke-width="1.6"/><text x="200" y="64.5" text-anchor="middle" fill="var(--text)">High-temp demag</text><line x1="200" y1="94" x2="200" y2="126" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#t4-pmsm-o)"/><rect x="137" y="134" width="126" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="200" y="166.5" text-anchor="middle" fill="var(--text)">Oil · protect</text><rect x="270" y="32" width="126" height="56" rx="8" fill="var(--green)" fill-opacity="0.12" stroke="var(--green)" stroke-width="1.6"/><text x="333" y="64.5" text-anchor="middle" fill="var(--text)">NVH</text><line x1="333" y1="94" x2="333" y2="126" stroke="var(--green)" stroke-width="1.8" marker-end="url(#t4-pmsm-g)"/><rect x="270" y="134" width="126" height="56" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="333" y="166.5" text-anchor="middle" fill="var(--text)">Assembly-level</text></g></svg>
```

### 一句话

The rotor carries no excitation winding and no current — zero slip and zero rotor copper loss. That is where its efficiency comes from.

### 演示注解


Figure note: Cross-section view — stator windings sit in the slots; the rotor and its magnets face the stator across the air gap.

Schematic: slot and pole counts are simplified for legibility (12 slots, 8 poles here), whereas real automotive products commonly use combinations such as 48 slots and 8 poles; the air gap is exaggerated too. The figure shows the electromagnetic structure only — housing, water jacket and cooling oil paths are not drawn, and the shaft stays in the drawing (the grey circle at the centre) without a separate label.

Labels dropped from the old figure are recorded here. (1) The old figure called the conductors "hairpin winding": this card is about the PMSM route, and whether the winding uses round or rectangular conductor is not distinguished at 015 (that is 020, the hairpin motor), so the new figure labels it simply "stator winding". (2) The old air-gap label carried approximately 0.5 mm: the article gives no such value and the figure invents none, so only "air gap" is labelled, with its thickness exaggerated for visibility. (3) The alternating two-colour V bars on the rotor stand for N and S poles alternating; the colours come from theme variables and are not specific paint colours. (4) The old "housing jacket" and "rotor and shaft" callouts: housing and water jacket are outside the question this figure answers and are dropped; the rotor is labelled, the shaft is not.

How to read it: the stator slots hold rows of winding (orange), while the rotor side carries only permanent magnets — no winding and no current path — so there is no rotor copper loss. That is the structural origin of this motor efficiency.

Figure note: Three-constraint grouping — speed, temperature and NVH each map to one action.

Schematic: the figure groups constraints with the corresponding engineering actions and introduces no new data; 25,000 rpm, avalanche demagnetization and cogging torque are in the body text.

### 主线位置

当前: 2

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

#### Why it became the automotive mainstream

The rotor field comes straight from the magnets, so no excitation current has to be borrowed from the stator — hence no rotor copper loss and almost no slip loss. At the same size it beats an induction motor on both efficiency and power density, which happen to be the two things vehicles care about most.

Being synchronous also makes control deterministic: rotor position is measured in real time by a resolver, so the controller can deliver torque quickly and precisely. Much of an EV's instant response and the smoothness of regenerative braking rests on this.

As of 2026, permanent-magnet synchronous designs account for close to ninety percent of drive-motor installations in domestic passenger cars, with induction motors largely retreating to the auxiliary axle of dual-motor AWD models and some commercial-vehicle applications.

#### How far automotive constraints have pushed it

Speed: automotive motors must cover both launch and high-speed cruise — mainstream products sit at 16,000–21,000 rpm, some approaching 25,000 rpm. Centrifugal load makes magnet retention and rotor rework the real barrier (see the top "three constraints" figure, column 1).

Temperature: NdFeB magnets demagnetize at high temperature, yet the motor must run under high-current conditions such as stall and hill climbing. Demagnetization is not gradual but avalanche-like — local demagnetization lowers back-EMF, the same torque then needs more current, more heat follows, and demagnetization spreads. Oil cooling, dual-path cooling and demagnetization protection are therefore standard practice in automotive motor development (see the top figure, column 2).

NVH: cogging torque and torque ripple are the source of electromagnetic noise, and once combined with reducer gear whine and housing resonance, vehicle-level NVH has to be discussed together with the assembly from the electromagnetic design stage (see the top figure, column 3).

#### Align the basis before comparing

Different assessment basis: industrial motors are rated by efficiency classes such as IEC 60034-30 (IE3 / IE4) or GB 18613, assessed near rated operating points; vehicle motors are rated by GB/T 18488, which gives an efficiency distribution across the whole speed–torque range and also assesses the high-efficiency share and drive-cycle weighted efficiency.

Power density is not directly comparable: industrial motors are usually rated on rated power over complete-machine mass, generally below 1 kW/kg; automotive products are usually rated on peak power over motor-only mass, with mainstream values already above 4 kW/kg and advanced products reaching 6–7 kW/kg. Neither the numerator nor the denominator is the same thing — what is genuinely comparable is that an automotive motor packs far greater electromagnetic loading into the same installation space, at the price of having to carry the heat away with oil cooling.

Different priorities: industrial motors put long-term stable operation and controllable cost first; automotive motors must satisfy weight, volume, maximum speed and NVH alongside efficiency, and each of these squeezes the margin left for electromagnetic design.

### 使用场景

**什么时候用**

- When comparing efficiency, first ask whether it is peak efficiency or drive-cycle weighted efficiency

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">Peak efficiency</span><span>97%</span></div><div class="mk-row between"><span class="mk-tag blue">Cycle weighted</span><span>94%</span></div><div class="mk-row between"><span class="mk-tag green">High-efficiency share</span><span>≥88%</span></div></div>
```

- When assessing high-speed capability, look at maximum speed, magnet retention and cooling together

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Max speed</span><span class="mk-tag blue">20000 rpm</span></div><div class="mk-row between"><span>Magnet retention</span><span class="mk-tag gray">carbon-fibre sleeve</span></div><div class="mk-row between"><span>Cooling</span><span class="mk-tag green">oil cooling</span></div></div>
```

**什么时候不用**

- Comparing an industrial motor's efficiency class directly against an automotive drive motor

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">IE4</span><span class="mk-tag gray">rated point · complete machine</span></div><div class="mk-row between"><span class="mk-tag red">Automotive</span><span class="mk-tag gray">all operating points · motor only</span></div></div>
```

- Ignoring demagnetization risk: it bites when stall, hill climbing and high ambient temperature stack up

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">Stall 30s</span><span class="mk-tag red">Ambient 45℃</span><span class="mk-tag red">Continuous climb</span></div><div class="mk-alert">⚠ magnet temperature approaching the demagnetization knee</div></div>
```

### 容易混淆

- vs **Induction Motor**：its rotor field is induced by the stator, so it has slip and rotor copper loss. Efficiency is slightly lower, but it does not suffer demagnetization and costs less — often found on the auxiliary axle of AWD models.
- vs **Brushless DC Motor**：also uses permanent magnets on the rotor, but the back-EMF waveform and control method differ. What automotive drive motors call "PMSM" is the sinusoidal-control branch.
- vs **Switched Reluctance Motor**：the rotor has neither magnets nor windings, making it heat-tolerant and structurally simple, but with high torque ripple and noise — currently mainly in commercial vehicles and special applications.

### 选择题

The most fundamental reason a PMSM is efficient is?

- A. The magnets are stronger than a field produced by current
- B. The rotor needs no excitation current, so there is no rotor copper loss
- C. Its speed is inherently lower than an induction motor's

答案: B

解析: The field comes directly from the magnets, so no current flows in the rotor circuit and there is no rotor copper loss — that is the root of the efficiency advantage.

### 告诉 AI

Look up a given car's drive motor parameters: type, peak and rated power, maximum speed, cooling method, gravimetric power density — with source and publication date noted. If only the peak value is available and the rated one is not, label them separately and say which is missing rather than passing the peak off as the rated value.

### 接下来学什么

- [[hairpin-motor]] —— next: how the winding packs the same slot more fully
- [[induction-motor]] —— the other route: the machine whose mechanism is the opposite

### 来源

- Evolution of automotive drive-motor technical metrics (2021–2026: installation share, power density, drive-cycle efficiency; third-party aggregation, not an official figure)：https://www.hyccpc360.com/industryAnalysisDetail/30066.html
- Technology evolution and test data summary for NEV three-electric systems (2026; compiled by industry media)：https://m.toutiao.com/article/7674557672301019682
