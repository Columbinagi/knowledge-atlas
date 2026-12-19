## 005. Three-Electric Overview

- id: `three-electric`
- 主题: `t2`

### 你可能会说

> Which three systems does "three-electric" actually mean? Why split it this way?

### 是什么

"Three-electric" is the collective name for the traction battery, the e-drive and the (power) electronics — not a breakdown by parts, but by three questions: where the energy comes from, how it becomes motion, and who gives the orders.

### 详解

- This is a topic intro, not a technical entry: it only says what this section covers and where it stands.
- Current status (2026-10-02): all 10 entries in one batch are online; this topic is complete.

### 先知道

- None

### 别名

three-electric、3E systems

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the battery turns chemical energy into electrical energy, the controller dispatches power in the middle, and the e-drive turns electrical energy into mechanical energy to drive the wheels; the three are three stages of one energy path, not three isolated parts."><defs><marker id="mk-three-electric-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-three-electric-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-three-electric-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-three-electric-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-three-electric-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-three-electric-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="92" width="88" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="60" y="118.55" text-anchor="middle" fill="var(--text-2)">Battery</text><rect x="130" y="92" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="170" y="118.55" text-anchor="middle" fill="var(--text-2)">Controller</text><rect x="236" y="92" width="88" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="280" y="118.55" text-anchor="middle" fill="var(--text-2)">E-drive</text><circle cx="358" cy="114" r="22" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="358" y="119" font-size="12" text-anchor="middle" fill="var(--text-2)">Wheels</text><line x1="104" y1="114" x2="128" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-b)"/><line x1="210" y1="114" x2="234" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-b)"/><line x1="324" y1="114" x2="334" y2="114" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-b)"/><text x="60" y="156" font-size="12" text-anchor="middle" fill="var(--text-3)">Chem ↔ elec</text><text x="280" y="156" font-size="12" text-anchor="middle" fill="var(--text-3)">Elec ↔ mech</text></g></svg>
```

### 一句话

The three electrics are not three parts but three stages of one energy path: storage, dispatch and output.


### 演示注解


Figure note: Flow view — the battery stores, the controller dispatches, the e-drive converts electricity to motion.

The figure shows the energy path and the split of duties only, not individual parts; both the battery and the e-drive convert in either direction (the e-drive generates during regen), and only the driving direction is drawn.

### 正文分点

#### What this topic covers

10 entries online in one batch (wrapped up 2026-10-02): energy flow → voltage platform → regenerative braking and braking coordination → division of labor and key metrics → vehicle control unit (VCU) → the three electrics in hybrids and EREVs → dual motors and AWD → the three electrics' temperature window → high- and low-voltage electrical systems → high-voltage safety — from "how the electricity flows and at what voltage class" to "who owns what and who commands", then the two powertrain variants and configurations, ending on thermal limits, the low-voltage system and high-voltage safety.

#### Three interfaces, three kinds of exam

Why the three systems can be surveyed as one overview is that they are connected end to end, each responsible for exactly one conversion: the traction battery handles chemical energy ↔ electrical energy and is the store; the e-drive handles electrical energy ↔ mechanical energy, turning electricity into torque and speed at the wheels; the power electronics allocate and schedule power between the two — how much, to whom, for how long. Three conversions, three interfaces, and each interface has its own key parameters and failure modes: the store is judged on energy and safety (capacity in kWh, voltage in V, thermal runaway), the conversion on efficiency and temperature rise (efficiency in %, torque in N·m, speed in r/min), the dispatch on response and consistency (response time in ms, state-of-charge estimation error). The ten entries in this topic are therefore not ten isolated terms but ten views cut into the same energy path at different interfaces.

#### Key numbers and the standards behind this topic

- Voltage is the denominator of everything here. Table 1 of GB 18384-2020 Electric vehicle safety requirements (issued 2020-05-12, effective 2021-01-01) splits on-board electrical systems into two classes: class A is up to 60 V DC and 30 V AC; class B is 60–1,500 V DC and 30–1,000 V AC. The traction battery, drive motor and electric A/C compressor discussed in this topic all sit on the class B side; the 12 V and 48 V systems sit on the class A side.
- Insulation is the entry ticket for class B voltage. The same standard sets insulation-resistance limits scaled by voltage: no less than 100 Ω/V for DC circuits and 500 Ω/V for AC circuits; below the limit the system must warn or disconnect before a person can touch it (see [[hv-safety]]).
- The floor for the energy store is set by GB 38031-2025 Safety requirements for traction batteries for electric vehicles (issued 2025-03-28, effective 2026-07-01): after a cell goes into thermal runaway, the pack must neither catch fire nor explode.
- The conversion stage is judged by the motor-system standard. GB/T 18488-2024 Electric drive motor systems for electric vehicles uses two bases, peak and continuous: for passenger cars (M1/N1, i.e. passenger cars and light trucks) the peak condition is assessed over 10 s and the continuous condition over 30 min, and the two power figures must never be compared with each other (see [[edrive-system]]). The detailed test methods are governed by the standard text.
- Terms and definitions follow GB/T 19596-2017 Terminology of electric vehicles (issued 2017-10-14, effective 2018-05-01); where common usage differs from the standard name, this atlas gives the standard name first and the common name second.
- Order-of-magnitude references (magnitudes only, not standard limits): the e-drive assembly delivers roughly 89% from battery to wheel, regenerative braking recovers 15%–30% of the kinetic energy, the on-board charger (OBC) is about 95% efficient and the DC-DC converter about 94%–95%; those losses, added up, are where a real range shortfall comes from (see [[energy-flow]]). The sources use different working conditions, so always read each figure together with its condition.

#### Common misreadings and field criteria

- Misreading 1: treating the three electrics as three parts bins and reading only capacity and power. The spec sheet then looks great while the experience does not match — the same 100 kWh pack may deliver only about 60% of its nominal range in winter. Field criterion: if winter (below 0°C) and summer range differ by more than 20% on the same route and driving style, check the temperature window and thermal-management strategy first (see [[temp-window]]) and only then question the capacity figure; fix it by stating nominal capacity and usable capacity separately instead of using one number to answer two questions.
- Misreading 2: taking peak power as continuous capability. Peak and continuous are two separate heat balances, and the continuous one is the real limit on a long trip. Field criterion: after 30 min of continuous climbing or high-speed cruising, if output is limited (the instrument power gauge drops below 60% of peak) while coolant temperature climbs toward its limit, the cause is thermal derating at work — protection, not a fault; fix it by first telling apart insufficient cooling capacity from an over-conservative strategy, rather than reflashing software.
- Misreading 3: equating "high voltage" with "dangerous voltage" and overlooking that the real failure point is insulation. Field criterion: when insulation monitoring reports a resistance below the 100 Ω/V DC equivalent, the system warns first and then disconnects; if the fault appears intermittently after rain or a car wash, inspect connector seals and damaged cable insulation before replacing the battery (see [[hv-safety]]).
- Misreading 4: judging by the single factor "the higher the voltage platform, the more advanced". The gain of 800 V is charging power; the cost is insulation, device voltage rating and price, so whether it pays off depends on the car's charging scenarios. Field criterion: at the same power, a 400 V platform carries about twice the current of an 800 V one (150 kW means 375 A versus 188 A), so harness and connector heating and charging-gun weight rise accordingly; if the dominant use is slow home charging, the marginal gain of 800 V does not cover its cost (see [[voltage-platform]]).

### 接下来学什么

- [[energy-flow]] —— the first entry of this topic: energy flow, start here
- [[start-here]] —— the atlas overview: three tiers, nine topics, and current coverage
