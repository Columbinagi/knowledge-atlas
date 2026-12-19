## 1926. Liquid Cooling Plate

- id: `liquid-cooling-plate`
- 主题: `t7`

### 是什么
A liquid cooling plate is a metal water-cooling plate with internal channels — “hooking the heat source up to a water pipe”, the workhorse of power battery and AI server cooling. Its essence is a metal plate with a water circuit: coolant is forced through channels inside the plate, carries away heat from the sources attached to its face, and gives it up through an external heat exchanger. Compared with air cooling, liquid cooling has a far higher heat transfer coefficient, so the same temperature rise can carry a much larger heat flux; compared with closed two-phase devices such as heat pipes and vapor chambers, a cold plate relies on an external pump and cold source, so its power ceiling is high and it can be managed centrally, at the cost of needing a whole water circuit. The common material is aluminum alloy, good in both conductivity and brazeability, with single-sided channel, double-sided channel, and harmonica-tube structures; battery packs use large-face cold plates, servers and power modules use more compact ones. Judging a cold plate comes down to three things: thermal resistance, pressure drop, and temperature uniformity.

### 别名
Water-cooling plate, cold plate, liquid-cooling heat sink

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Liquid cooling plate diagram: internal channels cooling batteries and servers"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Cold plate: hooking the heat source to water</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Internal channels carry water and heat away</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Water cools far better than air</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard in battery packs and AI servers</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
The workhorse cooling solution for power batteries and AI servers.

### 演示注解
Figure note: water runs through the internal channels and carries heat away.

### 正文分点
#### Channel design and temperature uniformity
Serpentine, parallel, and harmonica channels — the balance between pump pressure drop and temperature uniformity; the channel is the thermal design. A serpentine channel folds back and forth, giving a long flow path and thorough heat exchange but high pressure drop and an obvious temperature difference at the far end; a parallel channel splits into several paths in parallel, giving low pressure drop and even distribution but prone to maldistribution and insufficient local velocity; a harmonica tube is a row of parallel flat tubes, simple in structure with low pressure drop, common on battery pack bottoms. Design must balance three things: heat transfer coefficient (from velocity), pump power (from pressure drop), and temperature uniformity (from flow distribution and channel topology). The temperature spread between cells often damages life more than the absolute temperature, so a battery cold plate would rather give up some pressure drop to level temperatures; a server cold plate cares more about heat flux density per unit area, so microchannels and jet structures are more common.

#### The stamping and brazing process
Two aluminum sheets are stamped into half channels and vacuum brazed into one body — the internal channels are formed in a single step, and tightness, pressure resistance, and strength all come at once. Specifically: the top sheet is stamped with channel grooves, the bottom sheet is flat or has matching grooves, the two are stacked with brazing filler (mostly aluminum-silicon filler), and one pass through a vacuum brazing furnace melts the filler to weld the contact faces into one body, closing the channels inside the plate. The keys to brazing are the temperature curve, vacuum level, and fixture pressure: under-brazing leaks, over-brazing burns through the channels. After brazing, the internal residue must be cleaned, air-tightness and pressure tests run, and inlet and outlet ports and mounting holes machined. Alternatives exist — friction stir welding, inserted tubes, extruded profiles — but stamping plus brazing is the best combination of cost, weight, and channel freedom, and it is the mainstream for mass production.

#### How battery and server scenarios differ
A battery needs uniform temperature across all conditions to prevent thermal runaway, a server chases extreme heat flux density — different scenarios, very different design logic. A battery cold plate is large in area with relatively low heat flux; its core KPI is cell-to-cell temperature difference and pack-wide temperature consistency: channels must reach under every module, flow distribution must be even, and low-temperature heating must be covered too (many cold plates double as heating plates); it is sensitive to weight, cost, and reliability, and one plate must last as long as the vehicle. A server cold plate is small in area with high heat flux; its core KPI is thermal resistance and pressure drop: microchannels or jets directly under the chip thin the boundary layer, coolant temperature rise must be small, and the room-side CDU (coolant distribution unit) and quick couplings must match. Both are “liquid cooling plates”, yet one is like underfloor heating and the other like a chip-level water jacket — almost opposite goals, so one scheme cannot serve both.

#### Materials, coolant, and interfaces
On materials, the aluminum plate must satisfy conductivity, brazeability, and corrosion resistance at once: aluminum-manganese and aluminum-magnesium alloys are common, with good brazeability, sufficient strength, and lower cost than copper; copper plates conduct better but are heavy and expensive, used only in special cases. The coolant is usually an ethylene glycol aqueous solution — freeze protection, boil protection, and corrosion inhibition — with concentration set by the lowest ambient temperature; servers and battery packs are very sensitive to leaks and conductivity, so the coolant's conductivity, pH, and inhibitor level must be monitored on a schedule, not merely topped up. Interfaces are easily overlooked: inlet and outlet ports, quick couplings, and seals must match the machine's water circuit, and the flow resistance and leak risk at joints are often higher than at the plate body itself. As for surface treatment, faces contacting coolant need passivation or anti-corrosion coating, while mounting faces must keep flatness and roughness so thermal interface material sits tight.

### 使用场景
**什么时候用**

- Heat spreading at the bottom of power battery packs
- AI servers and switches
- Energy storage containers
- Cooling of ultra-fast charger cables and charging power modules (high current, high heat flux)
- Base plates for e-drive and e-control power modules (integrated with power device mounting)
- Power module cooling for PV inverters and storage PCS

**什么时候不用**

- Small devices without a circulating water circuit — air cooling is simpler

### 容易混淆
- vs **vapor-chamber**：a vapor chamber uses phase change to flatten hot spots but still ends up rejecting heat to air, while a cold plate carries heat away with water directly — different heat outlets.
- vs **heat-pipe**：a heat pipe is a closed two-phase loop needing no maintenance, while a cold plate is forced convection on an external water circuit — a full order of magnitude apart in power ceiling.
- vs **immersion liquid cooling**：immersion dunks the whole machine in dielectric fluid, giving more direct and thorough heat transfer but a high bar for retrofit and maintenance and an expensive working fluid; a cold plate is “indirect liquid cooling”, where the liquid stays inside the plate and heat must cross the plate wall — AI servers commonly land “cold plate first, immersion later”.

### 选择题
Why is a liquid cooling plate so much stronger than air cooling?
- A. Water's specific heat and density far exceed air's, so the same volume carries away a thousand times more heat
- B. Water is cooler than air, so its lower temperature works better
- C. A liquid cooling plate works without electricity
- D. Air cooling blows dust into the equipment

答案: A

解析: Water's specific heat capacity and density far exceed air's — the same volume carries away a thousand times more heat; forced convection has a heat transfer coefficient a hundred times that of natural air cooling — only water can take the largest heat loads.

### 接下来学什么
- [[vapor-chamber]] —— vapor chamber comparison
- [[heat-pipe]] —— heat pipe comparison

### 来源
- Industry common position (as of 2026-10)