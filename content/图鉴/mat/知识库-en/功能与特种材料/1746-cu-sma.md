## 1746. Cu-based Shape Memory Alloy

- id: `cu-sma`
- 主题: `t7`

### 是什么
Copper-based shape memory alloys are the Cu-Al-Ni and Cu-Zn-Al families of shape memory alloys - the economical substitute for NiTi, a memory metal that is cheap and generous but discounts performance stability. They share NiTi's physics: martensite at low temperature, austenite at high temperature; on heating the martensite reverses and the shape returns to what the parent phase remembers. Under load, stress induces martensite, and unloading recovers it automatically, which is superelasticity. The difference is constitution: copper-based alloys are long-range ordered intermetallic compounds with weak grain boundaries and coarse grains; the transformation temperature is extremely composition-sensitive and fatigue life is far shorter. Their position is clear - applications that need neither high cycle counts nor biocompatibility but are cost-sensitive. Common forms are bar, wire, sheet and castings.

### 别名
Copper-aluminum-nickel memory alloy, copper-zinc-aluminum memory alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Cu-based shape memory alloy: the same reversible martensitic mechanism as NiTi, but brittle grain boundaries, composition-sensitive transformation temperature and fatigue life an order of magnitude lower, bought back for several times less cost - low-cycle pipe couplings and thermal actuators use Cu-based, high-cycle medical stents use NiTi"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Cu SMA: the budget NiTi</text><rect x="14" y="34" width="372" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="200" y="51" text-anchor="middle" font-size="12" fill="var(--text-2)">Same mechanism: reversible martensite</text><text x="104" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">NiTi: gold standard</text><text x="296" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Cu-based: economy</text><line x1="200" y1="74" x2="200" y2="168" stroke="var(--border)" stroke-width="1"/><text x="104" y="108" text-anchor="middle" font-size="12" fill="var(--text-2)">Long life · stable</text><text x="104" y="126" text-anchor="middle" font-size="12" fill="var(--text-2)">Biocompatible · implant</text><text x="104" y="144" text-anchor="middle" font-size="12" fill="var(--text-3)">High price</text><text x="296" y="108" text-anchor="middle" font-size="12" fill="var(--text-2)">Life one order less</text><text x="296" y="126" text-anchor="middle" font-size="12" fill="var(--text-2)">Brittle GB · T-sensitive</text><text x="296" y="144" text-anchor="middle" font-size="12" fill="var(--brand)">Several times cheaper</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--brand)">Where low cycle is enough, cheap wins</text><text x="200" y="182" text-anchor="middle" font-size="12" fill="var(--text-3)">Uses: couplings · thermal actuators · demos; B/Zr refine</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">High cycle: NiTi · Low cycle: Cu</text></svg>
```

### 一句话
Like NiTi it gets memory and superelasticity from reversible martensitic transformation, but its grain boundaries are brittle, its transformation temperature is extremely composition-sensitive and its fatigue life is an order of magnitude shorter - a few times less cost buys usable at low cycle: pipe couplings, thermal actuators and demonstration parts are its territory, and medical stents should go back to NiTi.

### 演示注解
Figure note: the top bar is the mechanism the two share; the two columns below compare life, stability and price - the brand-colored line in the middle is the selection rule, and the bottom line names the battlefield.

### 正文分点
#### Same mechanism, different constitution
Both rely on reversible martensitic transformation for memory and superelasticity - but copper-based alloys have brittle grain boundaries, a transformation temperature extremely sensitive to composition and a fatigue life an order of magnitude shorter. Same principle, graded engineering performance is the accurate description of the relation. The differences sit in three places. The first is the grain boundary: copper-based grains are coarse, brittle precipitates readily sit on the boundaries, cracks start where stress concentrates, and the cold-working window is very narrow. The second is composition sensitivity: a drift of a few tenths of a percent in aluminum or zinc content can move the transformation temperature by several degrees, so batch consistency is hard to achieve. The third is fatigue: repeated transformation accumulates irreversible dislocations and microcracks, and cycle life is an order of magnitude below NiTi.

#### Where the cost advantage earns its place
NiTi contains nickel and titanium and is expensive - copper-based alloys survive where the part is one-shot or low-cycle: pipe couplings, fire-alarm thermal actuators, teaching demonstration pieces; a requirement of a few dozen cycles is enough need not pay for NiTi. The cost gap comes from both ends: cheap raw materials (copper, aluminum, zinc and nickel are all bulk metals), and melting and processing that avoid NiTi's vacuum melting and difficult machining. The memory pipe coupling is the most typical form - expand the ring at low temperature, assemble, then warm up; the memory ring shrinks and clamps the pipe shut. One actuation, long service, which suits the weak point of copper-based alloys exactly. Teaching demonstrators are affordable and make the magic of shape memory visible.

#### The temper of processing
Copper-based alloys have a narrow hot-working window and grains that coarsen easily - adding a trace of boron or zirconium to refine the grains is the usual trick; Cu-Al-Ni, whose martensite is too brittle, relies on fine composition adjustment and texture control. The process chain is generally: melting (vacuum or protective atmosphere, to prevent zinc and aluminum burn-off) then hot working, then solution treatment (hold at high temperature and quench, to obtain the beta phase), then shape memory training (set above Ms, deform below Mf, repeatedly, to build up the memory). Cu-Zn-Al also has an aging problem: composition diffusion shifts the transformation points, so a stabilization treatment is needed to lock the actuation temperature. Machining and welding must both avoid the brittle temperature range, and grinding and wire cutting are more common than turning.

#### Three composition systems
Cu-Zn-Al is the cheapest and most used branch: the transformation temperature can be tuned from below zero to above a hundred degrees Celsius (typical magnitude), workability is comparatively good, and the drawbacks are poor aging stability and brittle grain boundaries. Cu-Al-Ni has better heat resistance, transformation points that can be set above a hundred to two hundred degrees Celsius, and higher strength, but it is very brittle and hard to hot work, and is mostly used for high-temperature triggers and connectors. Cu-Al-Mn is a newer system with markedly improved ductility and cold workability, and has drawn attention in recent years for pipe couplings and damping parts, but its cost and batch consistency are still being worked out. What they share is a narrow composition window and sensitivity to impurities.

### 使用场景
**什么时候用**

- Low-cycle memory pipe couplings, thermal triggering parts, shape memory teaching and demonstration devices
- Memory fastening rings for pipes and cables, memory rivets
- Thermal actuators for louvers and vents

**什么时候不用**

- High-frequency repeated actuation (medical stents, dampers) - fatigue life is insufficient, choose NiTi
- Medical implants - biocompatibility and fatigue both fall short
- Actuators needing more than a million cycles - fatigue life is not enough
- Applications with extremely strict actuation-temperature accuracy - drift from composition and aging is hard to suppress

### 容易混淆
- vs **niti-sma**：The ladder of performance and price - NiTi leads across fatigue life, superelasticity and biocompatibility, while copper-based alloys trade a few times lower cost for usable at low cycle.
- vs **h62 brass**：Ordinary brass has no memory effect - copper-based shape memory alloy is a specific composition and transformation system, not a generic name for brass that remembers.
- vs **smp shape memory polymer**：Also memory, but different force - polymers deform more, are light and cheap, yet recovery stress is small, response slow and heat resistance poor; metal-based SMA gives large force and fast response, so choose metal for structural actuation and polymer for light flexible work.

### 选择题
Copper-based shape memory alloys never entered medical stents and other high-cycle fields. The fundamental weakness is?
- A. Copper is toxic
- B. Density is too high
- C. Brittle grain boundaries and transformation fatigue cut cycle life an order of magnitude below NiTi
- D. It cannot be machined

答案: C

解析: A stent must survive millions of heartbeat cycles - fatigue life is the life-or-death line; the brittle grain boundaries and transformation instability of copper-based alloys put their cycle life at a natural disadvantage, and cheap but unreliable confines them to low-cycle fields.

### 接下来学什么
- [[niti-sma]] —— the gold standard of memory alloys
- [[h62]] —— the contrast with ordinary brass

### 来源
- The transformation mechanism and fatigue characteristics of Cu-based SMA are common industry practice for shape memory alloys (as of 2026-10)