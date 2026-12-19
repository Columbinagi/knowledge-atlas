## 1956. Graphite Electrode

- id: `graphite-electrode`
- 主题: `t7`

### 是什么
Graphite electrode is a large artificial graphite cylinder made from petroleum coke or needle coke as aggregate and coal tar pitch as binder, through mixing, forming, baking, impregnation, graphitization and machining — "the conducting pole of the electric arc furnace": one piece 600 mm in diameter and 2.5 m long carries thousands of amperes to strike an arc and melt steel. It belongs to the carbon materials family, sharing its origin with the prebaked anode used in aluminium electrolysis and the graphite negative electrode used in batteries; the difference is graphitization degree, purity and size — an electrode wants low resistance and high bulk density, and a single piece weighs in tonnes. Its core feature is "the hotter, the steadier" — graphite does not melt, it sublimates at the 3600°C class, its strength at high temperature rises rather than falls, and it shrugs off the sudden heating and cooling of an arc; the weakness is poor oxidation resistance: with oxygen at high temperature it simply burns away. Delivery form is a cylinder with a tapered socket, and several are joined into an electrode column for use.

### 别名
Artificial graphite electrode, ultra-high power electrode

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Graphite electrode: conducting arm of an arc furnace, withstanding the 3000 °C arc"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Graphite electrode: the arc furnace's arm</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Sublimes at 3600°C, never melts</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Thousands of amps strike the arc</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard in arc and refining furnaces</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry consensus (as of 2026-10)</text></svg>
```

### 一句话
One piece 600 mm in diameter and 2.5 m long carries thousands of amperes to strike an arc and melt steel.

### 演示注解
Figure note: it sublimes at 3600°C instead of melting.

### 正文分点
#### A conductor that gets steadier the hotter it is
Graphite's steadiness comes from its crystal structure: carbon atoms within a layer are joined by covalent bonds into a hexagonal net that is strong and melts at a very high point; layers are stacked by weaker van der Waals force, and electrons can run freely within a layer, so graphite conducts both heat and electricity. On heating it sublimates without passing through a liquid state, at the 3600°C class, and the arc at the 3000°C class falls right inside its working window; what is stranger, flexural strength rises with temperature and only falls back in the low two thousands, and thermal shock resistance is good, so the abrupt heat and chill of switching current on and off rarely cracks it. Copper melts at only a little over one thousand and eighty degrees and would long since be gone in the same place. The price is poor oxidation resistance: from a few hundred degrees Celsius, graphite begins to oxidize in air, faster the hotter it gets, so oxidation of the electrode flank is the bulk of the consumption.

#### Needle coke and high bulk density
The raw material that decides an electrode's class is the coke. Ordinary petroleum coke makes normal power electrodes, needle coke makes high power and ultra-high power electrodes: needle coke forms a fibrous structure aligned along the axis when coking, so after graphitization it has a low coefficient of thermal expansion and good thermal shock resistance, the particles orient readily during forming, and the electrode comes out with high bulk density and low resistivity. Bulk density and resistivity are the two most core metrics — the higher the power class, the stricter the requirements on both; an ultra-high power electrode needs bulk density around 1.7 g/cm³ and resistivity pressed to the order of a few micro-ohm-metres, and ash must be low, because metal oxides in the ash catalyze oxidation. The joint is the other critical part, machined separately from high-strength fine-grain graphite, matched on tapers and tightened with preload; the strength of an electrode column is often decided by the joint.

#### Consumption and jointing
An electrode is a consumable in the furnace, and consumption comes in three ways: sublimation and spalling of the tip in the arc heat, oxidation of the flank by furnace gas, and mechanical breakage — a joint, a clamp or a collapse of the charge can snap the electrode. Electrode consumption per tonne of steel is counted in kilograms, varying widely with furnace type, power class and operating skill, and an ultra-high power furnace with needle coke electrodes holds it clearly lower. Joining relies on the joint: 2.5 m pieces are joined into a column a dozen metres long, and the taper carries the whole column's weight and electromagnetic vibration, so too little tightening torque loosens and arcing starts at the joint while too much can burst the socket; a change is done quickly in a power-off gap. In service the clamping position and lifting rhythm must be controlled as well, so the tip does not oxidize excessively or a long arc damages the lining.

#### Graphitization, from coke to electrode
From coke to electrode is a long manufacturing chain measured in months: the coke is crushed and screened, mixed hot with pitch by particle size formulation, and formed hot into a green body; the green body is baked in a ring furnace for tens of days while the pitch cokes and glues the particles into a solid; high power and ultra-high power electrodes are impregnated with pitch and baked once more to fill open pores and raise bulk density; then the body goes into a graphitization furnace where a large current heats it directly to the 3000°C class, turbostratic carbon turns into graphite crystals, resistivity drops sharply and thermal expansion falls. Graphitization is the big electricity consumer, several thousand kilowatt-hours per tonne of electrode, and an important part of the cost. Finally the outer diameter is turned, the socket bored, the thread milled and the joint fitted, and each piece is checked for bulk density and resistivity.

### 使用场景
**什么时候用**

- Conducting for steelmaking in electric arc furnaces
- Heating in refining furnaces
- Ore-thermal furnaces
- Ladle refining and vacuum refining — short bursts of high current, demanding high flexural and joint strength
- DC arc furnaces and ultra-high power AC furnaces — large-diameter ultra-high power electrodes sized to the furnace

**什么时候不用**

- Aluminium electrolysis — prebaked anode blocks are used there
- Conductors under long-term high-temperature oxidizing atmosphere — graphite oxidizes markedly from a few hundred degrees Celsius and needs a protective atmosphere or coating
- Bulk conductive duty extremely sensitive to cost — a graphite electrode is a long-cycle, high-price consumable

### 容易混淆
- vs **graphite-anode**：Negative electrode graphite intercalates lithium in a battery, electrode graphite conducts in an arc furnace — both formed from graphite, at opposite extremes of purity and size.
- vs **tu1**：Electrical discharge machining uses oxygen-free copper electrodes for fine cavities, graphite electrodes conduct for arc steelmaking — two extremes in scale and use.
- vs **self-baking (Søderberg) electrode**：Ore-thermal furnaces commonly use self-baking electrodes, where the paste bakes inside the column as it is used, cheap and allowably larger in diameter; a graphite electrode is a finished, pre-graphitized product with better conduction and strength, mainly for steelmaking arc furnaces — "bake as you use" versus "make it, then use it".

### 选择题
Why does an arc furnace conduct with a graphite rod instead of copper?
- A. The arc is at the 3000°C class and copper would melt; graphite sublimates higher and keeps its strength when hot
- B. Copper is too soft and gets blown away by the arc
- C. Graphite has lower resistance and loses less current
- D. Graphite is cheap, so anything goes

答案: A

解析: The electrode tip must withstand a 3000°C-class arc — copper melts at a little over one thousand and eighty degrees; graphite sublimates at 3600°C+ and keeps its strength when hot — the "steadier the hotter" conductor is graphite alone.

### 接下来学什么
- [[graphite-anode]] —— compare against graphite negative electrode
- [[tu1]] —— compare against oxygen-free copper

### 来源
- Industry consensus (as of 2026-10)
