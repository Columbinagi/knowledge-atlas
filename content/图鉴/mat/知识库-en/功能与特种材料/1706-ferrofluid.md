## 1706. Ferrofluid / Magnetic Fluid

- id: `ferrofluid`
- 主题: `t7`

### 是什么
A ferrofluid is a colloid made by coating nanoscale magnetic particles (typically about 10 nm, mostly magnetite) with a surfactant and dispersing them stably in a carrier liquid — it is a liquid, yet a magnetic field can command it. The particles are small enough that Brownian motion beats gravity and settling, so it stays a uniform black liquid for years, which separates it outright from magnetic powder slurries that settle. The carrier liquid sets its temper: water-based, kerosene-based, synthetic-oil-based and fluorocarbon-based each have their own temperature window and volatility, while the surfactant is like a fur coat on each particle that keeps them from clumping. Under an applied field the particles line up in chains along the field lines and viscosity rises (the magnetoviscous effect); a gradient field can also confine the liquid in a chosen place — sealing and damping both grow out of this response.

### 别名
Magnetic fluid, ferrofluid, magnetic liquid

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Ferrofluid: with no field, 10 nm particles stay evenly dispersed by Brownian motion and surfactant and do not settle for years; under a field they chain along the field lines and viscosity rises; a gradient field pins a liquid ring in the shaft gap for a zero-contact zero-wear seal"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ferrofluid: dispersed · chained</text><rect x="14" y="34" width="178" height="94" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="103" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">No field: evenly dispersed</text><circle cx="40" cy="70" r="3.5" fill="var(--text-3)"/><circle cx="75" cy="62" r="3.5" fill="var(--text-3)"/><circle cx="110" cy="72" r="3.5" fill="var(--text-3)"/><circle cx="150" cy="66" r="3.5" fill="var(--text-3)"/><circle cx="55" cy="96" r="3.5" fill="var(--text-3)"/><circle cx="95" cy="102" r="3.5" fill="var(--text-3)"/><circle cx="140" cy="94" r="3.5" fill="var(--text-3)"/><text x="103" y="122" text-anchor="middle" font-size="12" fill="var(--text-3)">10 nm · no settling</text><rect x="208" y="34" width="178" height="94" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="297" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">Field on: particles chain</text><line x1="245" y1="64" x2="245" y2="100" stroke="var(--brand)" stroke-width="1"/><circle cx="245" cy="64" r="3.5" fill="var(--brand)"/><circle cx="245" cy="82" r="3.5" fill="var(--brand)"/><circle cx="245" cy="100" r="3.5" fill="var(--brand)"/><line x1="297" y1="64" x2="297" y2="100" stroke="var(--brand)" stroke-width="1"/><circle cx="297" cy="64" r="3.5" fill="var(--brand)"/><circle cx="297" cy="82" r="3.5" fill="var(--brand)"/><circle cx="297" cy="100" r="3.5" fill="var(--brand)"/><line x1="349" y1="64" x2="349" y2="100" stroke="var(--brand)" stroke-width="1"/><circle cx="349" cy="64" r="3.5" fill="var(--brand)"/><circle cx="349" cy="82" r="3.5" fill="var(--brand)"/><circle cx="349" cy="100" r="3.5" fill="var(--brand)"/><text x="297" y="122" text-anchor="middle" font-size="12" fill="var(--text-3)">Chains on field lines · viscosity up</text><text x="200" y="152" text-anchor="middle" font-size="12" fill="var(--text-2)">Seal: gradient field pins the ring — shaft turns, ring stays; no contact, no wear</text><text x="200" y="170" text-anchor="middle" font-size="12" fill="var(--text-3)">Speaker voice coil: centres, damps, conducts heat out</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Nano fluid that never settles — the vacuum shaft-seal standard</text></svg>
```

### 一句话
Magnetic particles of about 10 nm, wrapped in surfactant and stably dispersed in a carrier liquid — Brownian motion keeps them from settling for years; under a field they chain along the field lines and viscosity rises, and a gradient field pins the liquid ring in the shaft gap to make a zero-contact, zero-wear seal.

### 演示注解
Figure note: the scattered dots in the left box are evenly dispersed nanoparticles; the brand-coloured vertical chains in the right box are the arrangement once a field is applied — dispersed to chained is the magnetic response, and both applications on the bottom row rest on it.

### 正文分点
#### Stability Without Settling Is Its Root
All of the technical content of a ferrofluid sits in its stability: once particles grow to the micron scale gravity beats Brownian motion and they settle within days — so particle size must be pressed down to the 10 nm class, and a surfactant matched to the carrier liquid (oleic acid and the like) must raise a shell on each particle surface so steric hindrance keeps them apart. Once stability breaks it is irreversible: particles that have agglomerated into lumps cannot be stirred back into a colloid. Under an external field the particles line up in chains along the field lines, and the macroscopic sign is viscosity rising as the field grows (the magnetoviscous effect): this response is reversible and tunable, and it is the physical basis of both dampers and seals.

#### Sealing: A Liquid Ring Pinned by the Field
The typical structure is a ring of permanent magnets plus two pole pieces that concentrate the flux into the narrow gap between the shaft and the pole piece; ferrofluid is injected into that gap. The liquid is caught by the gradient field and forms a liquid ring that does not turn with the shaft — the shaft runs on the liquid surface, in effect slipping on it. No solid contact means no wear and no particle shedding — which is why vacuum pumps, hard-disk spindles and clean-room equipment prefer it. The capability ceiling is set by the saturation magnetization (the about 0.02–0.05 T class): a single-stage ring can hold only a limited pressure difference, and large differences are stacked in multiple stages. Selection also has to look at speed (centrifugal force flings the liquid off-centre), temperature (carrier volatility) and the sealed medium (it must not dissolve into the carrier).

#### Applications and Boundaries
Loudspeakers are the quietest big volume user: a drop of ferrofluid in the gap between voice coil and magnet both centres the coil and suppresses surplus vibration, and conducts coil heat into the magnetic circuit, so a speaker of the same size handles more power. Then come damping and sensing: a ferrofluid damper adjusts damping force with an external field, and tilt and inertial devices use it as the damping medium. Display uses (the spiky "hedgehog" that grows in a field) are the same response again. The boundaries are clear: the carrier evaporates and ages (faster when hot), agglomerated particles are irreversible, and the sealing pressure difference is capped by magnetic saturation — for high temperature, high torque or large pressure difference, a mechanical seal or a magnetorheological fluid fits better.

#### The Carrier Liquid Sets Its Temper
A ferrofluid is not one fixed recipe but a family sorted by carrier liquid: water-based is cheap and conducts well but freezes easily and evaporates; kerosene and synthetic-oil based are the most used, with a balance of viscosity and volatility; esters suit low-volatility, lubricant-compatible duties; fluorocarbon resists chemical media and is the most expensive. Particle concentration sets the saturation magnetization — the higher the concentration the stronger the magnetic response, and the higher the viscosity, so pumping and filling take more effort: saturation magnetization and viscosity are a pair of parameters that have to be discussed together. Suggested selection order: fix the sealed medium and temperature first, then the carrier liquid, and finally pick concentration and number of stages from the required pressure difference or damping force.

### 使用场景
**什么时候用**

- Shaft seals in vacuum or clean environments, speaker voice-coil damping and heat conduction, field-adjustable damping
- Positioning and heat conduction in the speaker voice-coil gap (large volume in consumer electronics)
- Dampers with adjustable damping, tilt and inertial sensors

**什么时候不用**

- High temperature (carrier evaporation) or a large pressure difference in a single stage — magnetic saturation cannot hold it
- Contact with strong oxidizing media — both particles and carrier are ruined
- Where the carrier dissolves into the process medium — the liquid ring is diluted and washed out

### 容易混淆
- vs **Magnetorheological fluid (MR)**：the particle scale is the one-line split — ferrofluid is nanoscale and always liquid (for sealing and heat conduction); MR fluid is micron-scale carbonyl iron powder and can "turn solid" under a field (shear yield, for automotive semi-active dampers).
- vs **Magnetic powder suspension**：the powder settles, while a ferrofluid is colloidally stable — "stable" is itself the technical content.
- vs **Mechanical and labyrinth seals**：a mechanical seal works through a solid friction pair, seals high parameters but wears and heats; a labyrinth seal does not touch but always leaks; a ferrofluid seal is zero contact and zero leakage, yet pressure difference and temperature are limited — "high parameters" and "zero leakage" are two different directions.

### 选择题
By what mechanism can a ferrofluid shaft seal achieve zero wear?
- A. The liquid is very slippery
- B. The particles self-centre
- C. A gradient field confines the liquid in the gap, forming a liquid ring that does not turn with the shaft
- D. Centrifugal force

答案: C

解析: the liquid ring is pinned by magnetic force in the pole gap, and shaft and liquid have zero contact — no solid friction naturally means no wear; the ceiling on sealing pressure difference is set by saturation magnetization, and that is its boundary.

### 接下来学什么
- [[superconductor]] —— another extreme of magnetic confinement
- [[pcm]] —— the heat-storage member of the same functional fluid/material family

### 来源
- Particles of the 10 nm class and saturation magnetization of the 0.02–0.05 T class are the common industry figures for ferrofluid (as of 2026-10)
- Ferrofluid sealing is a mature application in the vacuum equipment industry
