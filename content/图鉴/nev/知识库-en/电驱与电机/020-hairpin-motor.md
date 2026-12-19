## 020. Hairpin Motor

- id: `hairpin-motor`
- 分类: `c2`

### 你可能会说

> The sales pitch says "high-efficiency hairpin motor" — what does hairpin actually change?

### 是什么

A hairpin motor replaces the round copper wires in the stator slots with rectangular formed conductors (hairpins), so the same slot holds more copper — slot fill factor rises from around 40% to 60%–70%.

### 详解

- Slot fill factor = actual copper cross-section in the slot ÷ usable slot area. Round wires sit side by side as circles, leaving gaps between them by nature; hairpins are pressed into rectangles matching the slot shape and can be stacked flush, like laying floor tiles.
- This change does not alter the electromagnetic principle, but it travels down a very rigid chain: slot fill↑ → copper cross-section in the same slot area↑ → winding resistance↓ → copper loss↓ → temperature rise↓ → continuous power from the same volume↑.
- The cost lands on manufacturing and high frequency: forming, insulation and end welding all need dedicated equipment, the slot shape is tied to its tooling so later power changes have little room, and at high speed the skin effect raises AC copper loss, which has to be suppressed through layering and conductor width design.

### 先知道

- PMSM（见 [[pmsm]]）
- DC resistance and copper loss (I²R)

### 别名

hairpin motor、hairpin、formed-winding motor

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Cross-section view: the same stator slot filled two ways — round wires sit side by side with gaps left between them, while rectangular hairpins stack flush against the slot walls and pack in more copper."><defs><marker id="mk-020-hairpin-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-020-hairpin-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-020-hairpin-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-020-hairpin-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-020-hairpin-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-020-hairpin-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="64" y="40" width="68" height="132" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="2"/><rect x="284" y="40" width="68" height="132" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="2"/><circle cx="76.3" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="53.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="68.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="83.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="98.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="113.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="128.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="143.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="76.3" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="90.8" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="105.3" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><circle cx="119.8" cy="158.5" r="6" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1"/><rect x="288" y="41" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="63.6" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="86.2" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="108.80000000000001" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="131.4" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><rect x="288" y="154" width="60" height="17" rx="2" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.1"/><text x="98" y="26" text-anchor="middle" fill="var(--orange)">Round wire</text><text x="318" y="26" text-anchor="middle" fill="var(--brand)">Hairpin</text><text x="98" y="196" text-anchor="middle" fill="var(--text-2)">Slot fill ≈40%</text><text x="318" y="196" text-anchor="middle" fill="var(--text-2)">Slot fill 60–70%</text><line x1="46" y1="108" x2="64" y2="108" stroke="var(--text-3)" stroke-width="1"/><text x="44" y="112" text-anchor="end" fill="var(--text-2)">Slot</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the three-hop chain from slot fill to continuous power — top row left to right: slot fill up, copper area in the same slot up, winding resistance down; then down and back right to left: copper loss down, temperature rise down, continuous power from the same volume up; the three colored bands are hop one (geometry), hop two (heat balance) and hop three (power); no labels on the bands."><defs><marker id="t4-hairpin-motor-a" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="38" y="22" width="342" height="64" rx="10" fill="var(--brand-light)"/><rect x="152" y="133" width="232" height="64" rx="10" fill="var(--orange-light)"/><rect x="12" y="133" width="128" height="64" rx="10" fill="var(--green)" fill-opacity="0.12"/><line x1="132" y1="54" x2="156" y2="54" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="256" y1="54" x2="280" y2="54" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="326" y1="71" x2="326" y2="148" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="276" y1="165" x2="252" y2="165" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><line x1="160" y1="165" x2="132" y2="165" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#t4-hairpin-motor-a)"/><rect x="46" y="37" width="86" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="156" y="37" width="100" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="280" y="37" width="92" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="276" y="148" width="100" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="160" y="148" width="92" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><rect x="20" y="148" width="112" height="34" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><text x="89" y="58.5" text-anchor="middle" fill="var(--text)">Slot fill↑</text><text x="206" y="58.5" text-anchor="middle" fill="var(--text)">Copper area↑</text><text x="326" y="58.5" text-anchor="middle" fill="var(--text)">Resistance↓</text><text x="326" y="169.5" text-anchor="middle" fill="var(--text)">Copper loss↓</text><text x="206" y="169.5" text-anchor="middle" fill="var(--text)">Temp. rise↓</text><text x="76" y="169.5" text-anchor="middle" fill="var(--text)">Cont. power↑</text></g></svg>
```

### 一句话

Slot fill factor is not just a nice-sounding number — it is the start of a chain: more copper means lower resistance, lower resistance keeps copper loss and temperature rise in check, and only then can the same volume deliver more power.

### 演示注解


Figure note: Cross-section view — the same stator slot filled two ways: round wires leave gaps, rectangular hairpins pack flush against the walls.

Schematic: both slots have the same outline and area; the round-wire layout is regularized, whereas real random windings are more disordered. The fill factors are common industry ranges and statistical scopes differ by source. The two layouts only show the difference between "side by side with gaps" and "packed flush against the walls"; they are not drawn to scale against the stated fill-factor values. The hairpins are drawn as six full-width conductors; the end hairpins, twisting and welding are outside this figure.

Two lines dropped from the old figure are recorded here. (1) "The right slot packs about half again more copper" is exactly what raising slot fill from around 40% to 60%–70% means; the old arrow between the slots stood for turning round wire into hairpin, and this figure now shows the comparison side by side without the arrow. (2) "More copper, lower resistance, lower copper loss, lower temperature rise, more power": the derivation and its costs (manufacturing, high frequency, flexibility) are in the article body; the figure answers only the single question of how much copper fits in the same slot.

Figure note: Flow view — the three-hop chain from slot fill to continuous power; the colored bands mark the three hops.

Schematic: the three colored bands map to the three hops — hop 1 (geometry, top row) = slot fill↑, copper area↑, resistance↓; hop 2 (heat balance, bottom right) = copper loss↓, temperature rise↓; hop 3 (power, bottom left) = continuous power from the same volume↑; read the bottom row right to left along the arrows. Bands and node boxes are not drawn to scale; for figures and sources see the body section "Slot fill → copper loss → temperature rise → power: a chain you cannot skip steps on".

### 主线位置

当前: 3

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### Slot fill → copper loss → temperature rise → power: a chain you cannot skip steps on

The first hop is resistance: copper loss equals current squared times winding resistance; a larger copper cross-section means lower resistance and less heat at the same current. This step is geometry, not materials (see the three-hop chain flow at the top; the three colored bands are the three hops).

The second hop is temperature rise: continuous capability is fundamentally a heat-balance problem — heat from copper and iron losses must be carried away by the cooling system; once the winding hot spot reaches the permitted temperature of its insulation class (per GB/T 11021-2014, Electrical Insulation — Thermal Classification and Designation, class H is commonly allowed around 180℃), the controller has to limit power (second band of the flow figure).

Only the third hop is power: with margin in temperature rise, the same volume can run a higher current density and deliver more torque and power; what hairpin changes is not "how tidy the winding looks" but the motor's ceiling for continuous capability (third band of the flow figure).

Two side benefits come along: the end winding (the copper outside the slot that produces no torque) can be shortened by about 20%, cutting both wasted copper loss and copper usage; and because hairpins are stiff, the slot opening can be made smaller, giving lower cogging torque ripple and less electromagnetic noise.

#### The cost: manufacturing, high frequency, flexibility

Manufacturing is the biggest item. The hairpin process presses copper into rectangles, bends it into U shapes, inserts it into the slots, then welds dozens to hundreds of end joints one by one into complete circuits; insulation, flaring, twisting and welding each need dedicated equipment and tooling. Line investment and cycle time are both higher than for round wire, and once the slot shape is fixed there is little room for reuse across models.

High frequency is the second item. Hairpin conductors are large in cross-section, so at high speed the skin effect pushes current toward the surface and AC copper loss rises, more so the faster it spins. High-speed motors therefore commonly use multi-layer hairpins, segmented conductors or a modestly narrowed conductor width to offset this — which is also why "how many layers of hairpin" becomes a specification.

Flexibility is the third. With layers and conductor type fixed, a late power increase or speed change requires far more rework than with round wire, and the welded ends are harder to repair.

#### Why it always shows up together with 800V and oil cooling

As of 2026, hairpin penetration in NEV passenger-car drive motors is above eighty percent (about 79% in 2025 and expected above 85% in 2026 on third-party figures; another global scope puts it around 83% — statistical ranges differ, read the trend). It went from "premium selling point" to "default solution" in only a few years.

The reason for the 800V link is straightforward: at higher voltage the current for the same power is smaller, but insulation and partial-discharge requirements get stricter, so the winding needs a more regular insulation structure — formed hairpins fit well. At the same time the high speed that high-voltage platforms bring needs stronger heat removal, and hairpins conduct heat to the core faster, dovetailing with oil cooling.

That is why "hairpin + oil cooling + silicon carbide" often appears as a set: the three address copper loss, heat removal and switching loss respectively, and together they are what makes a high-voltage platform deliver.

#### Acceptance clauses and failure criteria: where this chain breaks

System-level assessment falls under GB/T 18488-2024 (Electric Drive Motor Systems for Electric Vehicles): it sets out the performance, safety and reliability test items for a drive-motor system at rated and peak conditions, with graded requirements for insulation resistance, dielectric withstand and temperature rise — the exact limits and test conditions are as stated in the standard itself. Note that it governs "system conformity"; it does not say how many hairpin layers to use or how wide the conductor should be. Layer count and slot shape are design parameters agreed between the vehicle maker and the e-drive supplier in the technical agreement; the standard will not choose them for the product.

The most typical hairpin failure is not electromagnetic but at the end welds and the insulation. A hairpin end carries dozens to hundreds of welds; a single cold or incomplete joint raises contact resistance, that spot overheats under current, and it first carbonises the nearby enamel and slot insulation before developing into a turn-to-turn short or a ground breakdown — the step from the first anomaly to a failed unit can be only a few high-torque events.

Field criteria come in two levels. After production or repair, measure the three-phase winding DC resistance at the same temperature: an unbalance above 2% is judged abnormal, and the end welds are checked first (a common production acceptance basis; the exact limit follows the company standard). On the bench or in the vehicle, if under the same operating condition one phase or one spot runs persistently hotter (a common field alarm basis is a difference of 10 K or more), or the insulation resistance falls abnormally with temperature or the withstand-test leakage current jumps, stop raising power and pull the end cover to inspect the ends.

The remedy is re-welding or stator replacement. Prevention rests on three things: welding parameters with in-line inspection (ultrasonic or vision for joint shape, contact resistance measured joint by joint after welding), adequate inter-layer insulation and creepage at the ends, and putting end-winding temperature into bench durability testing instead of measuring only the average winding temperature.

### 使用场景

**什么时候用**

- When assessing continuous power, look at slot fill factor and cooling method together

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Winding</span><span class="mk-tag blue">hairpin, 6 layers</span></div><div class="mk-row between"><span>Cooling</span><span class="mk-tag green">oil cooling</span></div><div class="mk-row between"><span>Continuous capability</span><span class="mk-tag green">↑</span></div></div>
```

- When selecting a high-speed motor, ask how many hairpin layers and how the conductors are segmented

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">4 layers</span><span class="mk-tag blue">6 layers</span><span class="mk-tag gray">10 layers</span></div><div class="mk-row between"><span>Skin effect</span><span class="mk-tag orange">more layers, easier to suppress</span></div></div>
```

**什么时候不用**

- Treating hairpin as a standalone guarantee of efficiency: it is only one link in the chain

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-alert">⚠ marketing claim: hairpin motor = efficient motor</div><div class="mk-row between"><span>Actual efficiency</span><span class="mk-tag gray">also depends on control and cooling</span></div></div>
```

- Ignoring the process and repair risk of welded end joints

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">End joints</span><span>dozens to hundreds</span></div><div class="mk-row"><span class="mk-spinner"></span><span>one cold joint → whole unit reworked</span></div></div>
```

### 容易混淆

- vs **Formed Winding**：industrial high-voltage motors have long used formed coils, driven by insulation and mechanical strength; the primary motive for automotive hairpins is slot fill and heat removal, with different methods and trade-offs.
- vs **Concentrated Winding**：that describes one coil wound on each tooth (distributed vs concentrated) and has nothing to do with whether the conductor is round or rectangular. A hairpin motor can equally be a distributed winding.
- vs **Round-wire Motor**：mature process and low cost — not eliminated at small and medium power or where heat removal is not stressed, it simply gives way in high-power-density applications.

### 选择题

What is the most fundamental difference between a hairpin motor and a round-wire motor?

- A. The conductor material is different
- B. More copper fits in the same slot, so winding resistance is lower
- C. It no longer needs a cooling system

答案: B

解析: The difference is slot fill factor: rectangular conductors stack flush, so the copper cross-section in the same slot area is larger, resistance and copper loss fall, and temperature rise gains margin — every later performance advantage derives from this hop.

### 告诉 AI

Look up a given car's drive-motor winding type: hairpin or round wire; if hairpin, note the number of layers, and list slot fill factor, copper loss share and cooling method, with source and publication date. If the manufacturer only says "high-efficiency motor" without stating the winding type, write "not disclosed" rather than inferring it from the industry mainstream.

### 接下来学什么

- [[oil-cooled-motor]] —— next: with temperature rise under control, heat removal still has to continue
- [[pmsm]] —— back one stop: what kind of motor this winding sits in

### 来源

- Slot fill factor and performance benchmarking of hairpin versus round-wire motors (2026; industry technical analysis)：http://chinabgao.com/k/dianji/73879.html
- Hairpin motor penetration in NEV passenger cars (Gasgoo Automotive Research Institute: about 79% in 2025, expected above 85% in 2026)：https://m.toutiao.com/article/7682976412080357942
