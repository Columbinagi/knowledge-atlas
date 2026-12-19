## 2008. Sealing Glass

- id: `sealing-glass`
- 主题: `t7`

### 是什么
Sealing glass is a low-melting-point solder glass, and industry also calls it solder glass outright: it is a class of inorganic glass made specifically to weld, softening on heating and joining metal, ceramic or glass parts into one airtight whole —— the airtight duty in vacuum devices and electronic packaging. Its aims are the opposite of ordinary glass —— not light transmission, not strength, but melt low, wet wide, seal tight: the formulation presses the softening point to 400–600°C so that the seal is completed within a temperature electronic components can bear. There are three common delivery forms: glass powder (made into a paste for printing or dispensing), preformed sheet or ring (pressed into a washer-shaped glass blank), and glass tube (the tube shell is evacuated and the mouth is fused shut).

### 别名
Solder glass, low-melting glass, sealing glass powder

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Sealing glass: low-melting formulation and two-step crystallizing seal"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Sealing glass: inorganic solder for packaging</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Softening point 400–600°C</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Expansion match · crystallization</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Tighter than organic adhesives</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Standard for vacuum devices and end seals</text></svg>
```

### 一句话
Low-melting solder glass seals on heating, the airtight layer of vacuum devices and electronic packaging.

### 演示注解
Figure note: softening point pressed to 400–600°C.

### 正文分点

#### Where the low melting point comes from
Ordinary glass melts only above 1400°C, so sealing glass takes the road of pressing the softening point down by formulation: the body is still a glass network, and heavy metal oxides of lead, bismuth or zinc, or a switch to a phosphate system, loosen the network and press the softening point to the 400–600°C band. Three common systems each trade off: the lead system has a low softening point and a wide process window but is constrained by environmental regulation; the phosphate system suits temperature-sensitive occasions but its water resistance is usually weak; the lead-free alkali-boron or bismuthate system is the current mainstream environmental replacement, close in performance to the lead system, but its process window has to be explored afresh. Fillers are also added to the formulation to press down expansion and to keep crystallization from running away.

#### Crystallizing seals
Sealing glass comes in two classes: the non-crystallizing type is still glass after sealing, can soften again on cooling and allows rework; the crystallizing type keeps heating after sealing, precipitating a microcrystalline phase out of the glass so that the joint becomes a composite of glass plus crystallites, with hardness, heat resistance and creep resistance one step higher. The process is two steps: first raise the temperature to the softening point so that the glass wets both parts to be joined and fits into the sealing face; then hold to crystallize and lock the joint —— airtightness and strength are gained together from these two steps. The crystallized fraction must be held in the middle: too much loses fluidity and the seal does not close, too little fails to reinforce, and the crystallization temperature and hold time follow the glass's crystallization curve.

#### Designing for expansion matching
The first contradiction at the sealing interface is the coefficient of thermal expansion (CTE): when the CTEs of glass and metal or ceramic do not match, the two sides expand and contract by different amounts on heating and cooling, the joint is pulled and pressed repeatedly, and finally cracks and leaks. Design has two roads. One is matched sealing: choose a metal part whose CTE is close to the glass (industry commonly uses low-expansion iron-nickel-cobalt alloys), so the two sides expand in step and the joint stress is small. The other is compression sealing: deliberately let the metal's CTE be larger than the glass, so on cooling the metal contracts more and hoops the glass in compressive stress —— glass fears tension but not compression, and as long as it stays under compression it does not easily crack. The joint geometry should also be as circularly symmetric as possible with even wall thickness; sharp corners and abrupt changes concentrate stress.

#### Where it is used
Vacuum devices are its home ground: the metal envelopes and glass insulators of vacuum tubes, X-ray tubes and travelling wave tubes all rely on it to seal metal leads and glass into one vacuum-tight whole. Sensors and optoelectronic devices use it for airtight shell packaging, and pressure, acceleration and infrared window devices all benefit. Displays use it for OLED glass frit encapsulation —— sealing the whole edge at low temperature without damaging the organic light-emitting layer. Solid-state batteries and high-temperature sensors use it for ceramic end seals and terminal feedthroughs. Glass insulators in relays and connectors are the same story: insulating and airtight at once. Wherever the demand is vacuum-tight and stable at high temperature, that is the home ground of sealing glass.

#### Forms and sealing process
The application form of sealing glass follows the process: glass powder with an organic vehicle becomes a paste that can be printed or dispensed at the joint; it can also be pressed first into preforms such as sheets and rings and shimmed into the joint at assembly; for tube mouths the glass tube is simply fitted over the metal tube opening and fused. A typical flow is clean and assemble, heat to burn off the vehicle, soften and wet, hold (the crystallizing type runs through crystallization), anneal and cool. Too fast a ramp cracks the part or leaves the vehicle unburnt, too high a peak loses low-melting constituents, too fast a cooldown leaves thermal stress, and the process window is fixed by a pairing test of the glass and the metal.

### 使用场景
**什么时候用**

- Metal-glass seals of vacuum devices (vacuum tubes, X-ray tubes)
- Airtight packaging of sensors and optoelectronic devices
- Ceramic end seals of solid-state batteries and high-temperature sensors
- Terminal feedthroughs and glass insulators of power battery cover plates —— the metal terminal passes through the cover plate, and the glass provides insulation and airtightness

**什么时候不用**

- Ordinary structural bonding at room temperature and pressure (organic adhesives are cheaper and easier)
- Occasions needing disassembly and rework (a glass seal is a one-time permanent joint)
- Connections needing electrical or efficient thermal conduction —— glass is an insulator and a poor heat conductor, so electrical and thermal paths must be provided by separate metal parts

### 容易混淆
- vs **machinable-glass-ceramic**：Machinable glass-ceramic (1214) sells on machinability, sealing glass sells on sealing quality —— one serves as a structural part, the other as a sealing layer, and microcrystallization plays a completely different role in the two.
- vs **ep**：Epoxy (546) packaging is an organic adhesive layer with limited airtightness and temperature resistance; sealing glass is an inorganic system that withstands high-temperature baking and vacuum environments —— adhesive bonding and glass sealing are two grades of packaging.
- vs **enamel**：Both are a combination of low-melting glass and metal —— enamel is an anti-corrosion decorative coating on the surface, while sealing glass is the joining and sealing layer between two parts and carries structural connection and airtightness.

### 选择题
What is the most critical matching parameter between sealing glass and the parts being sealed?
- A. The closer the hardness of the two, the better
- B. The colors of the two should match as far as possible for visual inspection
- C. The conductivity of the glass should be slightly higher than that of the sealed part
- D. Matching of the coefficient of thermal expansion —— a mismatch lets stress accumulate at the sealing interface through temperature cycles, cracking and leaking

答案: D

解析: The sealed parts go through assembly at high temperature and use temperature cycles —— a mismatch of expansion coefficients between glass and metal or ceramic accumulates stress at the interface, which finally shows as microcracks and leakage; expansion matching (forming a compression seal with low-expansion metal parts when necessary) is the first principle of seal design.

### 接下来学什么
- [[machinable-glass-ceramic]] —— another use of glass-ceramic —— machinable glass-ceramic
- [[ep]] —— organic packaging comparison —— epoxy adhesive layer

### 来源
- Industry consensus (as of 2026-11)
