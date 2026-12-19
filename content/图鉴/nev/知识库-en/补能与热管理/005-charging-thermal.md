## 005. Charging & Thermal

- id: `charging-thermal`
- 主题: `t7`

### 你可能会说

> Why are charging and thermal management always taught together?

### 是什么

Recharging solves "how the electricity gets in"; thermal management solves "how the heat gets out" — the two share the cooling loops and the vehicle's energy scheduling, so they must be read together.

### 详解

- This is a topic intro, not a technical entry: it only says what this section covers and where it stands. The two live in one topic because in engineering they share the same channels, fluids and controllers.
- Current status (2026-10-03): all 12 entries in one batch are online; this topic is complete.

### 先知道

- None

### 别名

recharging、thermal management

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the grid and the charging post on the left feed power along the charging branch into the traction battery on the right, and a purple dashed gate labelled temperature window stands on that branch; below the battery sits thermal management, linked to it by an orange two-way arrow for heat generation and conditioning; power is released only while the battery temperature is inside the window and is capped outside it."><defs><marker id="mk-charging-thermal-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-charging-thermal-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-charging-thermal-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-charging-thermal-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-charging-thermal-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-charging-thermal-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="32" width="88" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="58" y="60.55" text-anchor="middle" fill="var(--text-2)">Grid·post</text><line x1="104" y1="56" x2="206" y2="56" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-charging-thermal-b)"/><text x="150" y="46" text-anchor="middle" fill="var(--brand)">Charging</text><line x1="196" y1="22" x2="196" y2="44" stroke="var(--purple)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="196" y1="68" x2="196" y2="90" stroke="var(--purple)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="190" y1="44" x2="202" y2="44" stroke="var(--purple)" stroke-width="1.4"/><line x1="190" y1="68" x2="202" y2="68" stroke="var(--purple)" stroke-width="1.4"/><text x="196" y="14" text-anchor="middle" fill="var(--purple)">Temp window</text><rect x="210" y="24" width="96" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="258" y="60.55" text-anchor="middle" fill="var(--text-2)">Battery</text><rect x="210" y="140" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="258" y="166.55" text-anchor="middle" fill="var(--text-2)">Thermal mgmt</text><line x1="238" y1="88" x2="238" y2="138" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-charging-thermal-o)"/><line x1="278" y1="138" x2="278" y2="90" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-charging-thermal-o)"/><line x1="311" y1="113" x2="278" y2="113" stroke="var(--text-3)" stroke-width="1"/><text x="345" y="113" text-anchor="middle" fill="var(--orange)">Heat·cool</text></g></svg>
```

### 一句话

Charging makes heat, thermal management pulls the battery back into its temperature window, and that window in turn caps charging power — the two share one loop and must be read together.


### 演示注解


Figure note: Flow view — charging makes heat, thermal management pulls the battery back into its window, and the window caps power.

Schematic: the figure shows only three relations — the charging chain (grid and charging post to the traction battery), the thermal loop (heat generation and conditioning, both directions), and the temperature-window gate on the charging branch; it draws none of the coolant channels, pump, PTC heater or heat pump, and none of the other heat users that share the same loop with the battery, namely the OBC, the e-drive and the cabin. The "window" is a shorthand: a battery's usable charge and discharge capability narrows with temperature, so it must be warmed up when cold and derated when hot, and the window is not one absolutely fixed temperature line. Actual charging power is not decided by the window alone either — what the post can give and what the car side can accept are taken as the smaller value, and the window stands only for the temperature term; when charging derates, read the battery inlet coolant temperature and the OBC coolant temperature first rather than swapping the post first.

### 正文分点

#### What this topic covers

12 entries online in one batch (wrapped up 2026-10-03): AC charging & the on-board charger → DC fast charging → charging interfaces & protocols → charging curves & C-rate → ultra-fast & megawatt charging → battery swap → V2G & V2L (two-way power between the car and the grid or appliances) → vehicle thermal management → heat pump & cabin heating → thermal coupling & heat borrowing → cold weather & winter range → vehicle thermal safety & thermal-runaway protection — the first half is "how the electricity gets in": slow vs fast charging (which side does the rectification), then interfaces and the power-up sequence, charging curves and C-rate terms, the grid-side account of ultra-fast and megawatt charging, ending on the two unconventional ways (swap and vehicle-grid interaction); the second half is "how the heat gets out": scheduling the vehicle loops and the gains of merging them → heating methods (PTC direct electric heating and the heat pump) → coupling and borrowing waste heat → the winter-range ledger → vehicle thermal safety and thermal-runaway protection.

#### The key numbers and the standards foundation of this topic

When reading this section, remember four orders of magnitude and four layers of standards; every entry that follows unpacks them. The first is power: home AC slow charging is commonly 3.3kW, 7kW or 11kW; public DC fast charging commonly runs from 60kW to 250kW; ultra-fast charging pushes a single connector above 480kW, and the megawatt class reaches the 1,000kW order — the speed difference a car shows between two posts is usually not the car changing but the ceiling on the post side changing. The second is voltage: passenger cars are moving from a 400V platform to 800V, which doubles power at the same current and halves current at the same power, at the price that the voltage windows of post and car must line up. The third is temperature: a battery's usable charge and discharge capability narrows markedly with temperature, so it has to be warmed up when cold and derated when hot; thermal management is therefore not a comfort feature but a precondition for charging speed. The fourth is time: a 10%–80% DC top-up is counted in minutes while AC slow charging is counted in hours, and the difference comes from where the rectification sits, not from how strong the grid is.

Read the standards foundation in four layers — interface, system, communication and safety: GB/T 20234.1-2023 "Connection set for conductive charging of electric vehicles — Part 1: General requirements" covers the general requirements and tests of the connection set; GB/T 18487.1-2023 "Electric vehicle conductive charging system — Part 1: General requirements" covers the control pilot, connection sequence and safety requirements of the conductive charging system, and the mapping from AC CP duty cycle to maximum current is in its annex; GB/T 27930-2023 "Digital communication protocol between off-board conductive charger and electric vehicle" covers the CAN message negotiation between post and BMS during DC charging; GB 38031-2025 "Electric vehicles traction battery safety requirements" sets the battery-side safety floor for thermal propagation and overtemperature. The thermal half has no single "general thermal management standard": its requirements are scattered across battery safety standards and vehicle or component company standards, which is why this topic leans on "phenomenon to criterion" rather than reciting clauses. Each layer governs one stretch; when citing, align number, year and title, and when the year is uncertain give only the number and title, leaving clause detail to the standard text.

#### Common misjudgements and failure criteria

Three misjudgements are most common in this section. The first is taking "the post's power" for "the car's charging speed": a post rated 120kW while the car only pulls 60kW does not necessarily mean the post is inflated — the vehicle's voltage platform, the cable's current capacity or the battery's present C-rate may top out first, and the criterion is to read the battery temperature and SOC window first, then the post's nameplate output, and only then suspect the equipment. The second is taking "thermal management" as serving the cabin alone: whole-vehicle thermal management has to look after the battery, the e-drive, the OBC and the cabin at once, and abnormal coolant temperature or flow in any branch will in turn cap charging power; the criterion is to read the battery inlet coolant temperature and the OBC coolant temperature when charging derates, rather than swapping the post first. The third is blaming every charging interruption on the post: excessive connector temperature rise, an insulation-monitoring alarm or a BMS request of zero current will all make the post drop its output, and the criterion is whether the post's fault code and the car's instrument message appear together.

One concrete failure phenomenon and its field criterion: after a while at full power on AC slow charging, the connector head or the socket becomes hot, the plastic discolours, and there may even be a burning smell. The field criterion is "at the same ambient temperature, after 30 minutes at full power the connector temperature rise is clearly higher than that of a normal connector of the same model" — increased contact resistance at the terminals is the usual cause, and the temperature-rise limit follows the equipment nameplate and the temperature-rise test basis of GB/T 20234.1, with the exact value subject to the standard text and the product specification. The remedy is to reduce power or stop charging immediately, check whether the socket spring contacts are loose or the terminal crimps oxidized, and retest with another connector; prevention is to crimp to the specified torque at installation and to check insertion life and temperature rise periodically. The thermal-side counterpart is insufficient coolant flow or a failed pump: the phenomenon is earlier derating during fast charging and a widening battery temperature spread; the criterion is that the coolant inlet-outlet temperature difference and flow deviate from the normal range; the remedy is to check the pump, the piping and the coolant level.

### 接下来学什么

- [[ac-charging]] —— the first entry of this topic: AC charging and the on-board charger, start here
- [[oil-cooled-motor]] —— looking back: heat rejection on the motor side
- [[start-here]] —— the atlas overview: three tiers, nine topics, and current coverage
