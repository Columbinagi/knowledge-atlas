## 1744. Magnetorheological Fluid

- id: `mr-fluid`
- 主题: `t7`

### 是什么
Magnetorheological fluid is a smart fluid of micron-scale magnetic particles suspended in a carrier liquid — switch a magnetic field on and it goes from liquid to "semi-solid" within milliseconds, with damping and stiffness adjustable on the spot, a liquid that obeys. A typical formula disperses carbonyl iron powder in silicone oil or mineral oil, plus anti-settling, anti-wear and anti-rust additives; the magnetic particles take two to three tenths by volume (typical magnitude). Its "smartness" is not chemistry but physical structure: with no field the particles float at random and the fluid flows with ordinary viscosity; once the field is applied the particles are magnetized and line up into chains along the field lines, resisting shear, and macroscopically it "stiffens". Cut the field and it recovers at once, with a response at the millisecond magnitude. In engineering it is delivered against a magnetorheological performance calibration curve.

### 别名
MR fluid, magnetorheological damping medium

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Magnetorheological fluid schematic: with no field the micron particles float at random and flow freely, and once a field is applied they chain along the field lines and shear yields into a semi-solid, reversible in milliseconds with strength continuously set by current; used in semi-active suspension dampers; particle settling is a chronic disease requiring formulation and stirring management"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">MR fluid: field on, semi-solid</text><rect x="14" y="36" width="170" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="99" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">No field: free flow</text><circle cx="40" cy="68" r="4" fill="var(--text-3)"/><circle cx="76" cy="62" r="4" fill="var(--text-3)"/><circle cx="112" cy="72" r="4" fill="var(--text-3)"/><circle cx="150" cy="66" r="4" fill="var(--text-3)"/><circle cx="58" cy="92" r="4" fill="var(--text-3)"/><circle cx="108" cy="94" r="4" fill="var(--text-3)"/><rect x="216" y="36" width="170" height="84" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="301" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">Field on: chains, stiff</text><line x1="270" y1="64" x2="270" y2="100" stroke="var(--brand)" stroke-width="3"/><circle cx="270" cy="64" r="4.5" fill="var(--brand)"/><circle cx="270" cy="82" r="4.5" fill="var(--brand)"/><circle cx="270" cy="100" r="4.5" fill="var(--brand)"/><line x1="330" y1="64" x2="330" y2="100" stroke="var(--brand)" stroke-width="3"/><circle cx="330" cy="64" r="4.5" fill="var(--brand)"/><circle cx="330" cy="82" r="4.5" fill="var(--brand)"/><circle cx="330" cy="100" r="4.5" fill="var(--brand)"/><text x="200" y="146" text-anchor="middle" font-size="12" fill="var(--text-2)">Micron particles chain — current sets strength</text><rect x="150" y="158" width="100" height="20" rx="4" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><rect x="192" y="160" width="12" height="16" fill="var(--brand)"/><line x1="204" y1="170" x2="252" y2="170" stroke="var(--border)" stroke-width="3"/><text x="100" y="172" text-anchor="end" font-size="12" fill="var(--text-3)">Semi-active</text><text x="288" y="172" text-anchor="start" font-size="12" fill="var(--text-3)">Coil sets field</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--text-2)">Suspension &amp; seismic dampers — thriftier than active</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Nano stays fluid, micron settles — chronic issue</text></svg>
```

### 一句话
Micron magnetic particles normally float at random and the liquid flows as usual; switch on a field and the particles form chains along the field lines, shear strength jumps and the fluid "turns semi-solid" — milliseconds, reversible, continuously adjustable by current, and semi-active suspension uses it to go soft or hard; the price is the chronic disease of particle settling.

### 演示注解
Figure note: the two boxes left and right contrast field off with field on — scattered dots and chain columns are the boundary between "liquid" and "semi-solid"; in the damper section below, the piston coil is the source of the field, and the bottom row gives the application and the maintenance points.

### 正文分点
#### The switch effect of the chain structure
With no field the particles float at random and the liquid flows normally — apply a field and the particles line up into chains along the field lines and shear strength jumps; cut the field and flow returns instantly. That triple of "millisecond, reversible, continuously adjustable" is its signature. Each particle is magnetized into a tiny magnet, joins head to tail into chains, bridges between chains and forms a network across the gap; to flow the network must be sheared apart, and the macroscopic expression is yield stress. Yield stress rises with field strength but saturates, so designing a damping force starts with the magnetic circuit. Zero-field viscosity, shear yield strength and response time are the three basic indices.

#### Mature use in semi-active suspension
Adjustable dampers of luxury cars and military vehicles — an electromagnetic coil inside the piston controls the rheological fluid damping, and road information is answered in milliseconds to go soft or hard. The structure is close to an ordinary damper: a cylinder filled with magnetorheological fluid, a piston with damping passages and a coil wound on it; change the current and the degree of "freezing" in the passages changes, so damping force is continuously adjustable. Fully active suspension needs a hydraulic pump station and actuators, which cost much and consume much; a passive damper can only be tuned to one design point; magnetorheological semi-active buys near-active response with electrical power at the few-dozen-watt magnitude.

#### Settling is its chronic disease
Particle density differs from the carrier liquid — long standing causes settling and stratification, and magnetic response degrades with it; anti-settling formulations (nano additives, surface treatment) and a "stir periodically" policy are compulsory engineering. Carbonyl iron powder has a density at the 7 g/cm³ magnitude while silicone oil is under 1 g/cm³, a density difference of nearly an order of magnitude, so a few days to a few weeks of standing shows stratification. There are three routes: make particles smaller and coat the surface to lower effective density; add a thixotropic agent to the carrier so it "thickens" at rest and "thins" under load; design the flow passage so that any piston movement stirs the fluid. The particles are hard and also wear the cylinder wall and seals, so acceptance usually includes standing sedimentation rate and redispersibility.

#### Magnetic circuit and gap design
Half of a magnetorheological damper's performance is the fluid and half the magnetic circuit: the coil is wound on the piston or the cylinder body, flux crosses the damping passage, and the field strength in the gap decides the yield stress. The gap is usually made at the millimeter magnitude — too narrow and zero-field damping is too high and the adjustable range is eaten; too wide and the same current gives too weak a field. The circuit uses high-permeability material such as low-carbon steel, with non-magnetic material isolating where flux must be blocked, and magnetic saturation must be calculated: past a certain current the damping force stops rising. The control side computes a target current from acceleration and displacement feedback and drives the coil with pulse-width modulation.

### 使用场景
**什么时候用**

- Semi-active vehicle suspension dampers, seismic dampers of building structures, polishing media, clutches and brakes
- Seat suspension of construction machinery and commercial vehicles (broad-band vibration isolation)

**什么时候不用**

- Where there is no control power — with no field it is just an ordinary liquid
- Long-term maintenance-free static systems — settling risk
- Where temperature leaves the carrier's working window — viscosity and settling behaviour both degrade
- Heavy-duty clutches needing very high shear force — the magnetic circuit and gap cap the output

### 容易混淆
- vs **ferrofluid**：particle size decides character — ferrofluid uses nano particles (superparamagnetic, never solidifies, used for sealing and heat transfer), magnetorheological fluid uses micron particles (can chain and solidify, used for damping); "nano never sets, micron does".
- vs **electrorheological fluid**：the electric twin — similar response principle but high voltage demand and low energy density, and magnetorheological fluids outran it in engineering use.
- vs **MRE magnetorheological elastomer**：the same magnetorheological family — an elastomer fixes the particles in a rubber matrix and adjusts stiffness, fitted to vibration-isolation mounts; magnetorheological fluid adjusts damping, fitted to dampers.

### 选择题
A magnetorheological suspension can adjust damping in milliseconds. Its materials-science basis is?
- A. Liquid viscosity changes with temperature
- B. Micron magnetic particles chain along field lines under a field, shear yield strength is continuously adjustable and recovers when the field is cut
- C. The liquid expands
- D. Electromagnetic induction generates heat

答案: B

解析: The essence of "adjustable damping" is controllable shear strength of the fluid — the field makes particles chain and resist flow, and the current sets the chain strength; the response is at the millisecond scale and fully reversible, which a mechanical valve cannot do.

### 接下来学什么
- [[ferrofluid]] —— the nano sibling for comparison
- [[terfenol-d]] —— another route of magnetic-to-strain conversion

### 来源
- Chain response and engineering use of magnetorheological fluid are the common position of the industry (as of 2026-10)
- The chain mechanism and the settling problem are the common position of the smart materials industry (as of 2026-10)
