## 1024. Rubber Air Spring

- id: `air-spring`
- 主题: `t3`
- 分类: `c16`

### 是什么
A rubber air spring is an elastic element consisting of a cord-reinforced rubber bellows filled with air — "air as the spring": adjustable stiffness, controllable height, excellent vibration isolation, the core of the air suspension of buses and luxury cars. Its elasticity comes from the compressed air in a sealed bellows, and the rubber only holds the air in, so stiffness does not depend on how hard the rubber is but on how high the air pressure is — this is its fundamental difference from every metal spring and rubber spring. Structurally it is a three-layer composite: an inner air-tight layer, a middle cord skeleton and an outer weather-resistant layer, sealed top and bottom by bead plates and a piston, and the deformation mode of the bellows is set by cord angle and bellows shape. By bellows shape it divides into rolling-lobe and convoluted types, the former with long stroke and the latter with high load capacity, with industrial isolation tables and vehicle suspensions each having its match.

### 别名
Air spring, air suspension bellows, pneumatic vibration isolator

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Rubber air spring schematic: cord-reinforced bellows plus top and bottom plates — inflation pressure sets stiffness and height (adjustable); stiffness self-adapts to load — empty does not bounce, full does not sag; isolation efficiency an order of magnitude above leaf springs; leaf springs and air springs split into the simple and the adjustable camps"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Air spring: gas is a spring</text><path d="M100 50 C100 40 300 40 300 50 C300 80 300 100 300 110 C300 130 100 130 100 110 C100 100 100 80 100 50Z" fill="var(--brand)" opacity="0.85"/><rect x="85" y="30" width="230" height="14" rx="4" fill="var(--text-3)"/><rect x="85" y="116" width="230" height="14" rx="4" fill="var(--text-3)"/><text x="200" y="142" text-anchor="middle" font-size="12" fill="var(--text-3)">Pressure↑ → stiffness↑ &amp; height↑</text><rect x="18" y="146" width="164" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">Load self-adapting</text><text x="100" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Empty soft · full firm</text><rect x="218" y="146" width="164" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="300" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">Cord reinforced</text><text x="300" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Air-tight layer + cords</text><rect x="14" y="198" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="213" text-anchor="middle" font-size="12" fill="var(--on-brand)">Bus/truck suspension · precision tables · train bogies</text></svg>
```

### 一句话
In a cord-reinforced bellows "air is the spring": inflation pressure sets stiffness and height — the load-adaptive core of a suspension where "empty does not bounce and full does not sag".

### 演示注解
Figure note: the bellows section is clamped between the top and bottom plates, with air pressure deciding "how soft the spring is"; the middle line explains the link between pressure and stiffness, and the bottom line gives the four main applications.

### 正文分点
#### The Adjustability of the "Gas Spring"
A leaf spring's stiffness is fixed at the factory; an air spring's stiffness is set by air pressure — the ECU adjusts pressure in real time: soft when empty (comfort), hard when full (support), harder on the outer side in a corner (anti-roll); "controllable stiffness" is something a leaf spring can never do. Adjustability has three layers: first, ride height — inflating or deflating changes the bellows volume, so the body can rise and fall, easing entry and improving clearance; second, stiffness — as pressure rises, the same displacement needs a larger pressure change, so the equivalent stiffness hardens and it does not sag under heavy load; third, attitude — independent control of four corners can level the body, and pressurizing the outer side in a corner suppresses roll. All three are done by the ECU and solenoid valves in milliseconds, and a leaf spring does none of them. The price is system complexity: air pump, reservoir, valve block, height sensors and lines are all indispensable.

#### The "Air-Tight Skeleton" Reinforced by Cords
The bellows is a three-layer composite: an inner air-tight layer (IIR), a middle cord layer (nylon cords carrying the pressure) and an outer weather-resistant layer (EPDM/NR) — "a scaled-down version of tire technology"; the cord angle sets the deformation mode of the bellows. The cord layer is the reinforcing steel of the bellows: nylon cords are wound at an angle, take the hoop and axial tension when inflated, and transfer the pressure load from the rubber to the cords, leaving the rubber only to seal and protect. The angle decides whether the bellows bulges into a ball or extends into a cylinder once inflated, and hence the stiffness curve and the stroke. The inner air-tight layer mostly uses halobutyl because of its low gas permeability; the outer layer must resist ozone and ultraviolet. All three layers must be formed and cured in one step, since separation between layers is a hidden leak.

#### The Order-of-Magnitude Gap in Vibration Isolation
A leaf spring has a natural frequency of 2–3 Hz while an air spring can go as low as 1 Hz — an order of magnitude better in isolation efficiency; "sprung-mass acceleration halved" means passenger fatigue drops sharply — the reason buses and luxury cars pay the premium. The basic criterion of isolation is the frequency ratio: excitation frequency divided by system natural frequency, the larger the ratio the better the isolation. A leaf spring's natural frequency is locked around 2–3 Hz by load and interleaf friction, so road excitation easily lands near resonance; an air spring pushes the natural frequency down to about 1 Hz with a large-volume air chamber, so transmissibility under the same road input is far lower. One more layer is damping: an air spring can tune damping through orifices and an auxiliary chamber to hold down the resonance peak, whereas leaf-spring damping comes from dry friction between leaves and varies with wear.

#### Selection and the Substitution Arithmetic
Choosing an air spring starts with three calculations: load per bellows, installation space and stroke. Load capacity is set by pressure and effective pressure area, so selection looks at the manufacturer's pressure–load curve rather than just "how many tons"; the stroke must leave margin at both the compression and extension ends, since over-travel will pull the bellows off or squash it flat; installation space decides rolling-lobe versus convoluted, the former with a long stroke but a large radial footprint. On the substitution arithmetic, the unit price, air supply system and maintenance cost of an air spring are all higher than a leaf spring; what it buys is adjustable height, load adaptation and better isolation — buses use it because passenger comfort sells directly, trucks because it protects cargo and the road surface.

### 使用场景
**什么时候用**

- Air suspension systems of buses and trucks
- Rear suspension of luxury cars, industrial precision isolation tables
- Isolation foundations for precision equipment and test benches (air levelling suppresses low-frequency sway)

**什么时候不用**

- Economy compact cars — coil springs are cheaper
- Extreme off-road — coil springs are more reliable
- Simple structures with no air supply and no maintenance — leaf springs or rubber springs are less trouble

### 容易混淆
- vs **anti-vibration**：both isolate vibration — a mount is "fixed stiffness, passive isolation", an air spring is "active pressure regulation, adaptive"; the "simple" and the "smart" generations of isolation.
- vs **cord-fabric**：the cord technique is the same root — cord fabric forms the skeleton of tires and conveyor belts, the cord layer of an air spring forms the pressure skeleton; "the same weaving technique, two pressure vessels".
- vs **nr**：material vs structure — NR is the rubber grade of the outer bellows layer and of damping blocks, an air spring is a system part of "air pressure + cords + rubber"; here the rubber is the container, not the spring itself.

### 选择题
For the "gliding over speed bumps" feel of a luxury car, what is the core mechanism contributed by the air suspension?
- A. The car is heavier
- B. The chassis is thicker
- C. The tires are softer
- D. The air spring's low natural frequency (about 1 Hz) plus adjustable damping — sprung-mass acceleration drops sharply; a conventional steel spring's natural frequency of 2–3 Hz gives a lower isolation ceiling

答案: D

解析: The physical quantity of ride comfort is "sprung-mass acceleration" — isolation efficiency depends on the ratio of excitation frequency to natural frequency; an air spring pushes the natural frequency lower, so the isolation ratio is larger.

### 接下来学什么
- [[anti-vibration]] —— the passive isolation comparison
- [[halobutyl]] —— the air-tight layer rubber
- [[cord-fabric]] —— the cord skeleton technique

### 来源
- GB/T 13061 air spring system for automotive suspensions (general)
- General industry convention (as of 2026-10)
