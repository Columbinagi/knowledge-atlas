## 010. Multi-in-One e-Drive

- id: `multi-in-one-drive`
- 分类: `c1`

### 你可能会说

> An "8-in-1 e-drive" — what does it actually add over a 3-in-1?

### 是什么

A multi-in-one e-drive puts the motor, inverter and reducer — plus the DC-DC converter, on-board charger and similar parts — inside one housing. The number in "N-in-1" is simply how many items are packed in.

### 详解

- "3-in-1" = motor + inverter + reducer, today's mainstream baseline. Adding DC-DC, on-board charger (OBC), high-voltage distribution box (PDU), thermal management module and vehicle controller takes it to 6-in-1, 8-in-1 and even 16-in-1.
- Higher integration is not automatically better: the volume and harness savings are certain, but the cost lands on thermal management and serviceability — once a module fails, the whole assembly often has to be replaced.

### 先知道

- Electric drive system（见 [[edrive-system]]）

### 别名

multi-in-one assembly、integrated e-drive、N-in-1

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: integration level steps down the vertical axis from separate units to 3-in-1, 8-in-1 and 16-in-1; the 3-in-1 step saves the most harnesses and pipes, while in the 16-in-1 any single module failure means replacing the whole unit."><defs><marker id="mk-multi-in-one-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-multi-in-one-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-multi-in-one-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-multi-in-one-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-multi-in-one-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-multi-in-one-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="36" y1="38" x2="36" y2="190" stroke="var(--text-3)" stroke-width="1.5" marker-end="url(#mk-multi-in-one-t3)"/><circle cx="36" cy="54" r="3.2" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="39" y1="54" x2="54" y2="54" stroke="var(--gray-4)" stroke-width="1.5"/><rect x="56" y="40" width="96" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="104" y="58.55" text-anchor="middle" fill="var(--text)">Discrete</text><rect x="50" y="35" width="108" height="38" rx="6" fill="none" stroke="var(--orange)" stroke-width="2" data-at="0"/><circle cx="36" cy="90" r="3.2" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="39" y1="90" x2="54" y2="90" stroke="var(--gray-4)" stroke-width="1.5"/><rect x="56" y="76" width="96" height="28" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="104" y="94.55" text-anchor="middle" fill="var(--text)">3-in-1</text><text x="166" y="95" font-size="12" fill="var(--text-2)">biggest gain: less harness</text><rect x="50" y="71" width="108" height="38" rx="6" fill="none" stroke="var(--orange)" stroke-width="2" data-at="1"/><circle cx="36" cy="126" r="3.2" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="39" y1="126" x2="54" y2="126" stroke="var(--gray-4)" stroke-width="1.5"/><rect x="56" y="112" width="96" height="28" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="104" y="130.55" text-anchor="middle" fill="var(--text)">8-in-1</text><rect x="50" y="107" width="108" height="38" rx="6" fill="none" stroke="var(--orange)" stroke-width="2" data-at="2"/><circle cx="36" cy="162" r="3.2" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/><line x1="39" y1="162" x2="54" y2="162" stroke="var(--gray-4)" stroke-width="1.5"/><rect x="56" y="148" width="96" height="28" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="104" y="166.55" text-anchor="middle" fill="var(--text)">16-in-1</text><text x="166" y="167" font-size="12" fill="var(--text-2)">one fault = whole unit</text><rect x="50" y="143" width="108" height="38" rx="6" fill="none" stroke="var(--orange)" stroke-width="2" data-at="3"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Grouping view: one multi-in-one housing, two assessed objects — the motor, inverter and reducer are assessed as one drive motor system under GB/T 18488-2024 (30-minute continuous, 10-second peak, efficiency no lower than 85%, 1.1x overspeed); the DC-DC, OBC and HV distribution box in the same housing are verified against their own component standards."><defs><marker id="t4-multi-in-one-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="t4-multi-in-one-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="28" y="22" width="344" height="44" rx="8" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="200" y="49" text-anchor="middle" fill="var(--text)">Multi-in-one housing</text><line x1="140" y1="66" x2="118" y2="98" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#t4-multi-in-one-b)"/><line x1="260" y1="66" x2="282" y2="98" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#t4-multi-in-one-o)"/><rect x="16" y="102" width="180" height="92" rx="8" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="106" y="126" text-anchor="middle" fill="var(--text)">Drive motor system</text><text x="106" y="148" font-size="12" text-anchor="middle" fill="var(--brand)">GB/T 18488-2024</text><text x="106" y="174" font-size="12" text-anchor="middle" fill="var(--text-2)">30 min · 10 s · ≥85% · 1.1×</text><rect x="204" y="102" width="180" height="92" rx="8" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.6"/><text x="294" y="136" text-anchor="middle" fill="var(--text)">DC-DC · OBC · PDU</text><text x="294" y="164" font-size="12" text-anchor="middle" fill="var(--text-2)">Own component standards</text></g></svg>
```

### 一句话

"N-in-1" is how many items sit in the housing. 3-in-1 is the baseline; every layer added above it trades thermal management and serviceability for volume and harness.

### 演示注解


Figure note: Flow view — three housings become one; parts climb to sixteen.

The integration levels are illustrative. Manufacturers do not share one definition of "N-in-1" — the same number can cover different part lists.

Separate: three housings and three harness runs, the front bay is packed. 3-in-1: a shared housing and cooling loop remove two harness sets and two pipe runs, the step that pays off most. 8-in-1: DC-DC, OBC, PDU and the thermal module move in, and heat starts to interfere. 16-in-1: the vehicle controller joins in, integration peaks, and any single module failure means replacing the whole unit.

Figure note: Grouping view — one housing, two assessed objects.

Schematic: the figure groups assessment objects and does not show the electrical topology inside the housing; M1/N1 classes, high-efficiency region share, IP protection and "as stated in the standard text" are in the body section "Integration changes the housing, not the assessed object".

### 主线位置

当前: 1

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 可操作演示

```json
{
  "states": 4,
  "init": 1,
  "acts": [
    {
      "label": "← Remove a layer",
      "step": -1
    },
    {
      "label": "Integrate one more layer →",
      "step": 1
    },
    {
      "label": "Back to 3-in-1",
      "to": 1
    }
  ]
}
```

### 正文分点

#### What integration actually saves

Housings and brackets: three separate housings become one, so bearing seats, end covers and mounting points all merge, and part count and assembly stations drop with them. The space freed up in the front bay can go straight to the cabin or a frunk.

Harnesses and pipes: the three-phase AC bus and coolant lines go from "routing between assemblies" to "busbars and internal channels inside the housing", cutting length and connector count by an order of magnitude. HV cables are large in cross-section and thick in shielding, so the weight saved is substantial.

One assembly pass and one calibration pass: when the three parts ship separately, vibration, noise and torque response have to be aligned after the vehicle is assembled; shipping them integrated locks those couplings in inside the assembly.

#### Where the cost lands

Thermal coupling: motor, inverter and DC-DC crammed into one housing, with all losses turning into heat that stacks up. The higher the integration, the closer the cooling design runs to its limit — often oil cooling on top of water cooling.

Serviceability: with separate units, a burnt inverter can be swapped on its own; a multi-in-one often means replacing the whole assembly. The cost gap after warranty is very visible.

Platform lock-in: the assembly is designed around one platform's front-bay dimensions and mount points, so reusing it across models means redoing the structural parts.

#### A caveat on numbers: they are not directly comparable

There is no unified standard for "N-in-1". The same "8-in-1" can mean different part lists at different makers. When comparing two products, compare the lists, not the numbers.

As of H1 2026, integrated e-drive assemblies (3-in-1 and above) accounted for around seventy percent of domestic passenger-car e-drive installations, with multi-in-one solutions (4-in-1 and above) in the 25%–30% band. Statistical scopes differ by source — read the trend, and do not fuss over decimal places.

#### Integration changes the housing, not the assessed object

Integration changes the housing and assembly, not what is being assessed (see the split view at the top): a multi-in-one still ships as one "electric propulsion motor system", assessed under GB/T 18488-2024 "Electric propulsion motor systems for electric vehicles" — 30-minute continuous torque and power, a peak duration of 10 s for M1/N1 vehicles, maximum efficiency at rated voltage no lower than 85%, a high-efficiency working region share as specified in the product technical documentation, plus IP protection and 1.1× overspeed (the exact figures are those in the standard text). The DC-DC, OBC and HV distribution box in the same housing are verified against their own component standards; treating an "8-in-1" as one standard part when asking about efficiency mixes the assessed objects.

On the safety side the allocation has to be redone: once the vehicle controller, charging and HV distribution share one housing, the effects of torque-safety, charging-interlock and HV-interlock failures start to propagate across modules. Under ISO 26262-2018 "Road vehicles — Functional safety", these safety goals must be re-allocated at assembly level in terms of ASIL and diagnostic coverage, and single-point failures must be re-argued not to knock out several functions at once (the standard text is authoritative). The higher the integration, the more the two common paths — shared power supply and shared cooling — need to be listed separately in the hazard analysis; they are the coupling surfaces a multi-in-one adds over a 3-in-1.

### 使用场景

**什么时候用**

- When front-bay space is tight, harness runs must be short and weight matters, favour the higher-integration option

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Usable front-bay length</span><span class="mk-tag green">+ frunk</span></div><div class="mk-row"><span class="mk-line" style="width:70%"></span></div><div class="mk-row"><span class="mk-line" style="width:40%"></span><span class="mk-tag blue">space freed up</span></div></div>
```

- When comparing two products, align the part lists first, then compare integration level

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag blue">A: 8-in-1</span><span class="mk-tag gray">incl. DC-DC</span></div><div class="mk-row between"><span class="mk-tag blue">B: 8-in-1</span><span class="mk-tag red">incl. e-compressor</span></div></div>
```

**什么时候不用**

- Treating integration level as a ranking of technical sophistication — it buys volume and harness, not a higher efficiency ceiling

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Integration</span><span class="mk-tag red">↑ higher</span></div><div class="mk-row between"><span>Efficiency ceiling</span><span class="mk-tag gray">basically unchanged</span></div></div>
```

- Ignoring post-warranty repair cost: a multi-in-one fault often means replacing the whole assembly

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">One module fails</span><span>→</span><span class="mk-tag red">replace whole assembly</span></div><div class="mk-row"><span class="mk-spinner"></span><span>settling the bill out of warranty…</span></div></div>
```

### 常见变体

- **3-in-1**：motor + inverter + reducer share one housing. This is the mainstream baseline and also the most serviceable — if any one of the three fails, there is still a chance to handle it individually.

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">Motor</span><span class="mk-tag blue">Inverter</span><span class="mk-tag blue">Reducer</span></div><div class="mk-row between"><span>Shared housing</span><span class="mk-tag gray">1 set</span></div></div>
```

- **6-in-1**：adds DC-DC, the high-voltage distribution box and the thermal management module to the 3-in-1. Front-bay packaging improves markedly, and the heat starts concentrating in the same housing.

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">Motor</span><span class="mk-tag blue">Inverter</span><span class="mk-tag blue">Reducer</span></div><div class="mk-row"><span class="mk-tag green">DC-DC</span><span class="mk-tag green">HV distribution box</span><span class="mk-tag green">Thermal</span></div></div>
```

- **8-in-1**：further adds the on-board charger and the vehicle controller. As of 2026 this is the mainstream tier for mid- and high-end models, and the form the word "multi-in-one" most often refers to.

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">Motor</span><span class="mk-tag blue">Inverter</span><span class="mk-tag blue">Reducer</span></div><div class="mk-row"><span class="mk-tag green">DC-DC</span><span class="mk-tag green">OBC</span><span class="mk-tag green">PDU</span><span class="mk-tag green">Thermal</span></div><div class="mk-row between"><span class="mk-tag orange">Vehicle controller</span><span class="mk-tag gray">8 items total</span></div></div>
```

- **16-in-1**：brings in charging management, the HV side of the BMS and the electric compressor as well — currently the upper bound of integration. It frees the most space, at the cost of replacing the whole assembly when anything fails.

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">Motor</span><span class="mk-tag blue">Inverter</span><span class="mk-tag blue">Reducer</span></div><div class="mk-row"><span class="mk-tag green">DC-DC</span><span class="mk-tag green">OBC</span><span class="mk-tag green">PDU</span><span class="mk-tag green">Thermal</span></div><div class="mk-row"><span class="mk-tag orange">Vehicle controller</span><span class="mk-tag orange">Charging mgmt</span><span class="mk-tag orange">E-compressor</span></div></div>
```

### 容易混淆

- vs **Electric Drive System**：a multi-in-one is one integration level of an e-drive system. The e-drive system answers "what is it"; the multi-in-one answers "how far is it integrated".
- vs **Platformization**：platformization is about reuse across models; multi-in-one is about how many parts sit inside one assembly. They often appear together, but they are not the same thing.

### 选择题

The parts an "8-in-1" integrates beyond a "3-in-1" are mainly which category?

- A. Battery, power electronics and charging pile
- B. DC-DC, on-board charger, HV distribution box, thermal management module — HV-side energy management parts
- C. Reducer and half-shaft assembly

答案: B

解析: A 3-in-1 is motor + inverter + reducer; what gets added above it are HV-side energy management parts — DC-DC, on-board charger (OBC), high-voltage distribution box (PDU) and the thermal management module.

### 告诉 AI

List the part inventory of a given car's "8-in-1" e-drive, plus how volume, weight and harness length change relative to a 3-in-1, with sources and statistical scope noted. "N-in-1" means different things at different makers — if the manufacturer has not published its list, say so explicitly rather than inferring it from common configurations.

### 接下来学什么

- [[pmsm]] —— where the motor inside the housing comes from
- [[edrive-system]] —— back up to the assembly level for the whole picture

### 来源

- China passenger-car e-drive integration and installation statistics (H1 2026)：https://www.sgpjbg.com/news/7225876.html
- 800V high-voltage e-drive platforms and multi-in-one fitment analysis (2026)：https://www.iim.net.cn/103/view-311518-1.html
