## 1006. Hydraulic Hose

- id: `hydraulic-hose`
- 主题: `t3`
- 分类: `c13`

### 是什么
A hydraulic hose is a three-layer composite hose of inner rubber, steel-wire reinforcement and outer rubber — "steel armor carries hundreds of MPa, inner rubber resists oil", a soft connection of "vascular surgery" grade for excavator arms and injection molding machines. It resolves a contradiction: the hydraulic system needs high-pressure sealed piping, while the actuator must be able to swing and to be disassembled; steel pipe cannot do it, and a plain rubber tube cannot hold the pressure. So pressure containment goes to the steel-wire braid or spiral layer, sealing and oil resistance to the inner rubber, and abrasion and weather resistance to the outer rubber. Common sizes are graded by bore and number of pressure layers, and the hose is delivered as an assembly with metal fittings crimped at both ends, matched on site by length and fitting type. Assembly quality does not depend on the hose alone: the crimp amount and angle of the fitting decide success too — too shallow and the fitting pulls off, too deep and the wires are damaged.

### 别名
Hydraulic hose, steel-wire braided hose, high-pressure oil hose

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Hydraulic hose schematic: three-layer structure — inner rubber (oil-resistant NBR/HNBR) + steel braid or spiral layer (1–6 layers carrying pressure) + outer rubber (wear- and weather-resistant CR); working pressure 21–42 MPa or higher; pulse fatigue is the main failure cause (several pressure cycles per second); braided and spiral constructions form the high-pressure and low-pressure tiers"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Hose: a bendable pressure vessel</text><rect x="60" y="40" width="280" height="16" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="52" text-anchor="middle" font-size="12" fill="var(--text-3)">Outer rubber (CR: wear + weather)</text><rect x="60" y="56" width="280" height="18" fill="var(--brand)" opacity="0.85"/><text x="200" y="69" text-anchor="middle" font-size="12" fill="var(--on-brand)">Steel braid / spiral (1–6 layers)</text><rect x="60" y="74" width="280" height="16" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="86" text-anchor="middle" font-size="12" fill="var(--text-3)">Inner rubber (NBR/HNBR: oil)</text><text x="200" y="118" text-anchor="middle" font-size="12" fill="var(--text-3)">Working pressure 21–42 MPa</text><rect x="18" y="136" width="164" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="100" y="156" text-anchor="middle" font-size="12" fill="var(--text-2)">Main failure: pulse fatigue</text><text x="100" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Several pulses per second</text><rect x="218" y="136" width="164" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="300" y="156" text-anchor="middle" font-size="12" fill="var(--text-2)">Bend radius red line</text><text x="300" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Too small → wire fatigue</text><rect x="14" y="198" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="213" text-anchor="middle" font-size="12" fill="var(--on-brand)">Excavator · molding · mill · cleaning</text></svg>
```

### 一句话
Inner rubber resists oil, the steel layer carries pressure, the outer rubber protects: working pressure 21–42 MPa while the arm keeps swinging — the "high-pressure blood vessel" of construction machinery.

### 演示注解
Figure note: the three-layer section from outside in (outer rubber, steel layer, inner rubber), each with its own job; the two side boxes give the main failure cause and the service red line, and the bottom line names the applications.

### 正文分点
#### The Composite Philosophy of "Three Layers, Three Jobs"
The three layers are in series: if any one fails, the whole hose is scrap — there is no "the other layer will hold it". The inner rubber (NBR/HNBR) contacts the hydraulic oil directly, and resistance to oil swelling is the root of life: a compound softened and swollen by oil blisters and peels under pressure pulses, and rubber crumbs travel with the oil into the valve spool. The steel braid or spiral layer carries pressures of the hundred-MPa class, with the number of layers and the braid angle setting the burst pressure — when the braid angle approaches the neutral angle, the hose changes least in length and diameter under pressure and the wires carry load most efficiently.

The outer rubber (CR) resists abrasion, ozone and UV and keeps the wires from rusting; once a wire rusts, its pressure capacity is discounted by the corroded section. The three layers must also be held together by adhesive layers: once a layer separates, pressure works into the gap and a bulge starts there.

#### Pulse Fatigue Is the "Invisible Killer"
A hydraulic system is not at constant pressure: every movement of the actuator is a pressure surge, several times a second is common. Each cycle the hose expands and contracts, the steel layers move slightly, and wires rub against each other and against the inner rubber; after enough wear a single wire breaks, its load shifts to its neighbors, broken wires multiply, and finally a bulge forms and the hose bursts at the pressure peak.

This is a different matter from "burst pressure": burst pressure tests the limit of a single loading, pulse life tests durability under long-term cycling. Standards therefore set life by pulse count (20 ten-thousand cycles), and field failures are mostly bulges rather than a direct explosion. The higher the temperature and the more frequent the bending, the sooner fatigue arrives — "burst pressure ≠ life; pulse life is life".

#### Bend Radius Is the Installation Red Line
The commonest installation mistake is "treating the hose like a rope": when the bend radius is too small, the wires on the outside of the bend are stretched and those inside are compressed and wrinkled, the inner rubber is squeezed at the wrinkle and delaminates; once pressure comes, the outer wires reach their fatigue limit first. Installation rules set the minimum bend radius at 10–20 times the hose diameter, and require the bend to start some distance after the fitting — the fitting root is the most fragile point.

There are two more hidden errors: twisting, where the hose is installed like a "rope of twists" and the wires are loaded unevenly under pressure, which directly discounts life; and cutting the length too tight, so that one movement of the system straightens the hose and pulls the fitting off. "Those big arcs on an excavator arm" are not wasted space — they are the hose's living space.

#### Inner Rubber Selected by Media
"Inner rubber resists oil" is a general statement; the specific medium decides. Mineral hydraulic oil uses NBR most economically; systems with high oil temperature and long life requirements switch to HNBR, equally oil-resistant but better in heat and aging. Media such as phosphate-ester fire-resistant hydraulic fluid and water-glycol attack NBR, so EPDM or butyl types are needed; for strongly corrosive chemicals and where no leaching is allowed, a PTFE liner is used.

A wrong choice typically shows as inner-rubber swelling, blistering and chunk shedding — the crumbs block valves and seize pumps, far more hidden than outer-rubber wear, and often noticed only when the actuator slows down. So the drawing must state the medium name and working temperature; "oil-resistant" alone is not enough to fix the compound.

### 使用场景
**什么时候用**

- Boom cylinder lines on excavators and loaders
- Clamping units of injection molding machines, hydraulic stations of metallurgical mills
- Boom and steering circuits of construction machinery, farm machinery and sanitation trucks (high vibration, must swing with the arm)

**什么时候不用**

- Static piping — steel pipe is cheaper and more reliable
- Ultra-high pressure (>100 MPa) — special ultra-high-pressure test hose
- High-temperature steam or strongly corrosive media — switch to metal pipe or a special corrosion-resistant hose

### 容易混淆
- vs **conveyor-belt**：the composite structure has the same root — a conveyor belt is "rubber wrapping fabric/steel to carry tension", a hose is "rubber wrapping steel to carry internal pressure"; "pulling" versus "expanding", two load modes.
- vs **rubber-seal-strip**：completely different loading — a sealing strip "compresses and springs back", a hose "expands under internal pressure"; one is an elastic part, the other a pressure-vessel part.
- vs **pu-tube**：both are tubes — a PU pneumatic tube serves compressed air and low-pressure pneumatics, thin-walled, light, kink-resistant but low pressure; a hydraulic hose is a steel-reinforced high-pressure oil line, pressure class not in the same league. "Pneumatic" versus "hydraulic" is the first dividing line in material selection.

### 选择题
A hydraulic hose on an excavator keeps bursting at the arm root — what is the most likely failure mechanism?
- A. The inner rubber is corroded
- B. The oil temperature is too low
- C. Bend radius too small at the arm root + frequent swinging — the steel layers fatigue and break wires under repeated bending, then bulge and burst; the "bend radius red line" plus pulse fatigue is the commonest field failure combination
- D. The outer rubber color has aged

答案: C

解析: The three elements of a burst "position (bending + swinging) — mechanism (pulse fatigue wire break) — symptom (bulge then burst)" all line up; enlarging the bend radius at installation or switching to a spiral-layer hose is the standard countermeasure.

### 接下来学什么
- [[nbr]] —— the main polymer of the inner rubber
- [[coldheading]] —— cold-heading steel for fittings
- [[conveyor-belt]] —— composite-structure comparison

### 来源
- GB/T 3683 hydraulic hose and assembly standards (general)
- ISO 18752 hydraulic hose classification system (general)
