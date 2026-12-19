## 005. ADAS & Chassis

- id: `adas-chassis`
- 主题: `t8`

### 你可能会说

> Why do driver assistance and the chassis belong in one topic?

### 是什么

Intelligence decides "how the car thinks"; the chassis decides "how the car moves" — and the by-wire chassis is the execution interface between the two, so sensing, planning and actuation have to be read as one chain.

### 详解

- This is a topic intro, not a technical entry: it only says what this section covers and where it stands. The two halves form one topic because by-wire chassis technology has replaced mechanical linkage with electrical signals. ADAS in the English name stands for Advanced Driver Assistance Systems — the collective term for driver-assistance features.
- Current status (2026-10-06): all 12 entries in one batch are online; this topic is complete.

### 先知道

- None

### 别名

ADAS、chassis、by-wire chassis

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: sense (see) → plan (think) → chassis domain (arbitrate) → by-wire actuation (steering, braking, suspension) → wheels (move); intelligence and chassis form one chain."><defs><marker id="mk-adas-chassis-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-adas-chassis-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-adas-chassis-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-adas-chassis-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-adas-chassis-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-adas-chassis-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="80" y="16" width="180" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="33.55" text-anchor="middle" fill="var(--brand)">Sense (see)</text><line x1="170" y1="42" x2="170" y2="54" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="54" width="180" height="26" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="71.55" text-anchor="middle" fill="var(--on-brand)">Plan (think)</text><line x1="170" y1="80" x2="170" y2="92" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="92" width="180" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="109.55" text-anchor="middle" fill="var(--brand)">Chassis domain</text><line x1="170" y1="118" x2="170" y2="130" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="130" width="180" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="170" y="147.55" text-anchor="middle" fill="var(--brand)">By-wire actuation</text><line x1="170" y1="156" x2="170" y2="168" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-adas-chassis-b)"/><rect x="80" y="168" width="180" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="170" y="185.55" text-anchor="middle" fill="var(--text-2)">Wheels (move)</text></g></svg>
```

### 一句话

This topic reads one chain: first how the car thinks (sensing and planning), then how it moves (by-wire chassis and wheels).


### 演示注解


Figure note: Flow view — sensing and planning above; by-wire steering, braking, suspension.

The schematic compresses the topic into one top-down chain. The upper half, "how the car thinks": sensors see (750), the algorithm turns observations into a trajectory (755), and the cockpit brings the human intent into that loop (760/765). The lower half, "how the car moves": steer-by-wire (770) and brake-by-wire (775) are the two actuation ports for lateral and longitudinal motion, air suspension (780) handles the vertical, and the chassis domain (785) coordinates and arbitrates all three before the command reaches the wheels. The two chains close at intelligent parking (800), where perception plus by-wire close the loop most easily at low speed. By-wire replaces mechanical linkage with electrical signals; fail-operational behaviour comes from dual-winding motors, dual power supplies and dual controllers backing each other up. The standards underneath are GB/T 40429-2021 (levels), ISO 26262-2018 (functional safety), ISO 21448:2022 (SOTIF), GB 17675-2025 (steering) and GB 21670-2025 (braking). All 12 entries are online (wrapped up 2026-10-06).

### 正文分点

#### What this topic covers

12 entries online in one batch (wrapped up 2026-10-06): ADAS levels → perception sensors → perception & planning algorithms → smart cockpit → vehicle OS & ecosystem → steer-by-wire → brake-by-wire → air suspension & active suspension → chassis domain control → chassis tuning & subjective evaluation → vehicle NVH → intelligent parking — the first half is "how the car thinks": who is responsible (L0 to L5 and the L2/L3 divide), then what it sees and how it decides (four sensor classes and three generations of algorithm architecture), and how the interaction is built (cockpit hardware and the vehicle OS ecosystem); the second half is "how the car moves": by-wire actuation (steering and braking), the coordination of suspension and the chassis domain, the texture delivered by tuning and NVH, ending on parking — the easiest scenario for perception plus by-wire to close the loop.

#### How the two chains join: sense — decide — act

This topic is really two chains twisted together. The upper chain is "how the car thinks": [[sensor-suite]] (750) does the seeing, [[adas-algorithm]] (755) turns observations into a trajectory, and [[smart-cockpit]] (760) plus [[cockpit-os]] (765) bring the human into that loop. The lower chain is "how the car moves": [[steer-by-wire]] (770) and [[brake-by-wire]] (775) are the two actuation ports for lateral and longitudinal motion, [[air-suspension]] (780) handles the vertical, and [[chassis-domain]] (785) coordinates and arbitrates all three — steering, braking and suspension commands cannot each go their own way, and the chassis domain is where the final call is made; [[chassis-tuning]] (790) and [[vehicle-nvh]] (795) then look after feel and noise. The two chains close at [[intelligent-parking]] (800): in low-speed scenarios perception plus by-wire close the loop most easily, which is why parking is treated as a complete worked example rather than an isolated feature.

#### The numbers and standards this topic stands on

Every figure quoted across this topic lands either on a standard or on a clearly labelled typical value, so here is the ground it stands on. On classification: GB/T 40429-2021 "Taxonomy of driving automation for vehicles" gives the six grades L0–L5 and the term "operational design domain", and it is the coordinate system for the whole first half. On functional safety: ISO 26262-2018 "Road vehicles — Functional safety" governs how an electrical/electronic system behaves after a failure; the by-wire chassis turns steering, braking and suspension from mechanical linkage into electrical signals, and no single failure may cost the driver control, so by-wire actuators are generally designed to be fail-operational, with dual-winding motors, dual power supplies and dual controllers backing each other up. On the safety of the intended functionality: ISO 21448:2022 "Road vehicles — Safety of the intended functionality" covers the case where nothing has failed but perception and algorithms are not capable enough in a particular scenario — rain and fog, backlight and irregular obstacles all fall inside it. For actuation, the current national standards are GB 17675-2025 "Basic requirements for steering systems of motor vehicles" and GB 21670-2025 "Technical requirements and test methods for braking systems of passenger cars"; both set requirements on performance, failure behaviour and test methods, with the specific limits per the text of the standard. The orders of magnitude of the typical values are these (all typical values, varying with maker and design): for brake-by-wire, from the controller command to building 10 MPa of wheel-cylinder pressure typically takes on the order of 100–150 ms; the ride-height adjustment travel of an air suspension is typically on the order of ±30 mm; hands-off detection at L2 judges whether hands are on the wheel from a torque sensor on the steering column, with the warning threshold typically on the order of 0.3–1 N·m.

#### Common misjudgements and field criteria

Three misjudgements are easy to make in this topic. First, taking "how many features" for "automation grade": the grade asks who monitors and who carries the fallback, not how many features are fitted — the criteria for that are developed in [[adas-levels]]. Second, taking "by-wire" for "no mechanical backup": the early production steer-by-wire designs kept a clutch-type mechanical backup, while the newer generation drops the mechanical link and reaches the same safety target with dual-winding motors, dual power supplies and dual controllers; both routes can satisfy GB 17675-2025, and they differ in cost and packaging. Third, taking "redundant" for "cannot fail": redundancy only guarantees a degraded mode after a single failure, not after common-cause failures — one shared power supply, one shared software build or one shared mounting location turns two backups back into one.

Field criteria have to land on the chain, in three steps: symptom — criterion — action:
- Symptom: brake pedal travel grows longer and deceleration at the same pedal force is clearly short, with the brake fault lamp on. Criterion: the pedal-force-to-deceleration relationship departs from normal (when the electric booster of a brake-by-wire system fails and the system falls back to hydraulic backup, the pedal feels harder or spongier). Action: press harder, use the backup circuit to slow down and pull over, then inspect the electronic brake unit and backup valve; prevention: check brake fluid and the backup circuit at the service interval.
- Symptom: steering suddenly feels heavy and self-centring slows, with the steering fault lamp on. Criterion: the hand force needed to steer at a standstill jumps (the direct feel of lost assistance) and the steering ratio no longer matches expectations. Action: drive on in the degraded mode on the redundant circuit, limit speed and pull over; prevention: check the dual power supplies and the steering controller fault codes.
- Symptom: driver assistance "silently drops out" — lateral control disappears without the driver noticing. Criterion: the self-centring torque on the wheel disappears, the lane-centring icon turns from lit to grey, and the car starts drifting off the lane centre. Action: take over immediately and slow down; prevention: make "hands on the wheel, eyes on the road, icon lit" a pre-use check, and make dropout alerts a two-channel visual plus audible signal.

### 接下来学什么

- [[adas-levels]] —— the first entry of this topic: ADAS levels, start here
- [[pmsm]] —— the PMSM: a cross-reference point for mechanical and NVH terms
- [[start-here]] —— the atlas overview: three tiers, nine topics, and current coverage
