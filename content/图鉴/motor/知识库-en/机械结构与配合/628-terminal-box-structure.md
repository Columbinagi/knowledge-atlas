## 628. Terminal Box Structure

- id: `terminal-box-structure`
- 主题: `t6`

### 你可能会说

> How are the terminal board and link bars arranged inside the box? Why is the terminal box the easiest place to leak water and loosen joints?

### 是什么

The terminal box is the winding's electrical port: a terminal board carrying the stud terminals, link bars switching star/delta, and cable glands sealing the entry — mechanically a boss cavity on the frame, sitting at the border of electrical and protection design. Without it the leads would simply be bolted together inside the frame, with no controlled stud spacing and no removable sealed face.

### 别名
Junction box、Terminal box、Lead box、Terminal compartment

### 正文分点
#### Box, studs and cable entry form one dimension chain
The box body is a boss cavity on the frame, and the three parts split the work: the box carries load and provides protection, the terminal board holds the studs and separates leads from the winding, and the entry gland clamps and seals the cable. They are tied by one chain of dimensions: internal clear height = board thickness + stud and nut stack + lug bend and link-bar thickness + cable bending radius + creepage margin. Too shallow a box forces the lug into a small bend radius, lets the link bar touch the lid and stops the lid screws from seating — IP sealing then fails. Too deep a box leaves the walls overhanging and the lid resonating under vibration. In practice the stud and lug sizes are fixed first, then the internal height and gland position are back-calculated, and the lid and gasket groove come last.
The entry is usually placed in the lower half or the lower side of a wall, at least one cable diameter below the stud face, so water running down the cable does not reach the studs; spare entries are closed with threaded plugs of the same thread as the glands.

#### Studs, link bars and tightening
The six studs are marked U1/V1/W1 and U2/V2/W2 per IEC 60034-8:2007; star connection shorts U2/V2/W2 with link bars to form the star point, delta reconnects each phase end to the next phase start. Typical tightening torques for M4/M5/M6 studs are 1.2–1.5, 2.5–3.0 and 4.0–5.0 N·m respectively (typical values, varying by manufacturer); tighten diagonally in two passes to the specified torque and lock with double nuts or a locking washer. Link bars are usually 2–3 mm tin-plated copper strip; they clamp onto the nut and the lug, so every extra layer adds contact interfaces, and any oxide layer raises contact resistance.
Permissible temperature rise of the board and studs follows the insulation class: indirect cooling, resistance method, 40 ℃ ambient gives 80 K for class B, 105 K for class F and 125 K for class H (GB/T 755-2025). Once stud temperature stays above the limit, the board discolours and carbonises first, then tracking begins.

#### Clearance and creepage
For a 230/400 V system in overvoltage category II the rated impulse voltage is 2.5 kV (GB/T 16935.1-2008, Table 1, identical to IEC 60664-1). At that impulse voltage, clearance and creepage must be looked up by pollution degree and material group; the exact values are given in the standard tables. Designs usually add about 1 mm on top of the table value (typical practice, varying by manufacturer). The field red lines are simple: a link-bar flat washer must not bridge two studs, lug burrs must be filed off, no bare copper bar may run across the studs, and no spare screw may drop into the box.
Insulation resistance is measured per GB/T 20160-2006 with a 500 V megohmmeter for low-voltage machines; the common field criterion is that anything below 1 MΩ counts as damp and must be dried and re-measured (works procedures may be stricter — use the plant specification).

#### Sealing and protection
IP55 means degree 5 against dust plus degree 5 against water jets (GB/T 4208-2017): dust protection is not hermetic sealing — it means ingress does not impair operation; the water test follows IPX5 with a 6.3 mm nozzle, 12.5 L/min, 3 m distance, for at least 3 min. Water reaches a terminal box by only three routes: the lid gasket, an un-tightened gland, and an unplugged spare entry. The gasket groove needs enough compression; 25%–30% compression of the rubber section is a common design value (typical, varying by manufacturer). Glands are selected by cable diameter (M20 commonly clamps 6–12 mm, M25 clamps 10–16 mm — typical values, varying by manufacturer); tighten the gland body first, then the nut, and form a drip loop in the cable outside the box.
Where the lid faces up, screw holes should be counterbored with sealing washers; with side entry the gland should point down or down-sideways so water cannot run back along the cable.

#### Failure modes and field criteria
A loose joint is the most common failure: vibration and thermal cycling back the nut off, contact resistance rises, the stud overheats within weeks and finally melts the board. The inspection order is look, measure, tighten: look for blue-discoloured studs, carbonised board and water marks; an infrared reading 10 K above the other phases of the same row calls for action (field criterion); a torque-wrench check below the specified value means re-tighten and record. Moisture shows as falling insulation resistance and green oxide on the studs, handled by the 1 MΩ criterion above.
A wrongly fitted link bar gives one of two extreme outcomes. On a motor marked 400 V △ / 690 V Y, connecting it in Y on a 400 V system leaves only 1/√3 of rated voltage per phase, torque falls to about 1/3, starting under load becomes difficult, slip and current rise and the winding overheats. Conversely, a winding designed for 690 V Y connected in △ on 400 V puts √3 times the design voltage on each phase, saturates the core, makes no-load current shoot up, and normally trips on start — repeated closing then burns the winding. The criteria are no-load current far from the nameplate and an immediate trip on start; check the link bars before the winding.
Missing or stripped lid screws let the box take in water and work loose under vibration, so lid screws belong on the fastening checklist.

Boundary: this card covers the box body, studs and entry relationship plus failure criteria; lead gauge and heat class belong to [[terminal-box-and-leads|Terminal Box and Leads]], the electromagnetic effects of star and delta to [[star-delta-connection|Star and Delta Connection]], IP tiers to [[ip-ingress-protection|IP Code]], and the box-to-frame fit to [[motor-frame|Motor Frame]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Section through a terminal box: a box body boss on the frame, a terminal board on standoffs carrying two studs, an orange link bar resting on the stud nuts, a cable entering from the right through a gland in the box wall and landing on a lug at the right stud, a green gasket and the lid on top; hatching direction differs per part">
  <defs>
    <pattern id="f628a" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(135)"><line x1="0" y1="0" x2="0" y2="9" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628c" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(135)"><line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628d" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><line x1="0" y1="0" x2="0" y2="4" stroke="var(--text-3)" stroke-width="1"/></pattern>
    <pattern id="f628e" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--text-3)" stroke-width="1"/></pattern>
  </defs>
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="30" y="178" width="370" height="20" fill="url(#f628a)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="132" y="82" width="10" height="96" fill="url(#f628b)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="310" y="82" width="10" height="39" fill="url(#f628b)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="310" y="139" width="10" height="39" fill="url(#f628b)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="168" y="164" width="10" height="14" fill="url(#f628d)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="272" y="164" width="10" height="14" fill="url(#f628d)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="150" y="152" width="152" height="12" fill="url(#f628c)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="196" y="110" width="8" height="42" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.1"/>
    <rect x="266" y="110" width="8" height="42" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.1"/>
    <rect x="190" y="132" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="190" y="116" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="260" y="132" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="260" y="116" width="20" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="274" y="124" width="36" height="8" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="188" y="108" width="94" height="8" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1"/>
    <rect x="310" y="121" width="10" height="18" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="310" y1="127" x2="320" y2="127" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="310" y1="133" x2="320" y2="133" stroke="var(--orange)" stroke-width="1.6"/>
    <rect x="344" y="121" width="56" height="18" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/>
    <line x1="344" y1="127" x2="400" y2="127" stroke="var(--orange)" stroke-width="1.6"/>
    <line x1="344" y1="133" x2="400" y2="133" stroke="var(--orange)" stroke-width="1.6"/>
    <rect x="320" y="118" width="16" height="24" fill="url(#f628d)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="336" y="120" width="8" height="20" fill="var(--gray-4)" stroke="var(--text-2)" stroke-width="1.2"/>
    <rect x="124" y="62" width="204" height="12" fill="url(#f628e)" stroke="var(--text-2)" stroke-width="1.4"/>
    <rect x="134" y="74" width="184" height="8" fill="var(--green)"/>
    <text x="40" y="50" font-size="13" fill="var(--text)">Lid &amp; gasket</text>
    <line x1="104" y1="54" x2="128" y2="62" stroke="var(--text-2)" stroke-width="1"/>
    <text x="36" y="88" font-size="13" fill="var(--text)">Box body</text>
    <line x1="62" y1="88" x2="133" y2="88" stroke="var(--text-2)" stroke-width="1"/>
    <text x="156" y="100" font-size="13" fill="var(--text)">Link bar</text>
    <line x1="196" y1="102" x2="202" y2="108" stroke="var(--text-2)" stroke-width="1"/>
    <text x="144" y="128" font-size="13" fill="var(--text)">Stud</text>
    <line x1="172" y1="128" x2="195" y2="128" stroke="var(--text-2)" stroke-width="1"/>
    <text x="330" y="168" font-size="13" fill="var(--text)">Gland</text>
    <line x1="348" y1="164" x2="340" y2="143" stroke="var(--text-2)" stroke-width="1"/>
    <text x="36" y="170" font-size="13" fill="var(--text)">Frame</text>
    <line x1="66" y1="172" x2="100" y2="178" stroke="var(--text-2)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
One axial section: gasket under lid, link bar on studs, cable through gland

### 使用场景
**什么时候用**
- Reviewing box layout, internal height and creepage clearance
- Hunting "burned box" or "falling insulation" reports
- Guiding field connection changes, stud torquing and gland selection

**什么时候不用**
- Electromagnetic effects of connection — the star/delta card
- Lead gauge and heat class — the leads card (t1)
- Protection tier — the IP card

### 主线位置
当前: 3
标题: 拆解部件
说明: The electrical port's mechanical face: dimension chain and sealing of box, studs and entry

1. Name the trio —— box body, board and studs, gland entry
2. Work the chain —— internal height and lug bend radius
3. Hold clearance —— air and creepage red lines
4. Grab sealing —— gasket, gland, plugs
5. Know failure —— loose heat, water, wrong links

### 容易混淆
- vs **Terminal box and leads (t1)**：that is the lead's electrical view (gauge, heat class); this card is the box's mechanical and protection view — one object, two faces.
- vs **Link bars and the star/delta card**：link bars are the switching part; star/delta is the electromagnetic scale — part versus consequence.
- vs **Gland vs oil seal**：a gland seals a static cable; an oil seal seals a rotating shaft — two seal types, different stations.

### 选择题
Months into service, a melted patch is found inside a motor's terminal box; teardown shows one stud nut loose. The failure chain?
- A. Loose joint → rising contact resistance → local overheating → melting
- B. Short-circuit breakdown
- C. Overload burning the winding
- D. Lightning
答案: A
解析: Vibration and thermal cycles loosen studs; contact resistance climbs and the spot heats continuously until the board melts — loose joints are the first inspection item.

### 接下来学什么
- [[terminal-box-and-leads]] —— the lead-side electrical details
- [[motor-sealing]] —— gland and gasket sealing design

### 来源
- IEC 60034-8:2007 Rotating Electrical Machines — Terminal Markings and Direction of Rotation: International Electrotechnical Commission, 2007 (six-terminal marking and connection rules)
- GB/T 4208-2017 Degrees of Protection Provided by Enclosures (IP Code): Standardization Administration of China, 2017 (IPX5 jet test parameters and lid protection criteria)
- GB/T 16935.1-2008 Insulation Coordination for Equipment within Low-Voltage Systems — Part 1: Principles, Requirements and Tests: Standardization Administration of China, 2008 (identical to IEC 60664-1; clearance and creepage looked up by impulse voltage, pollution degree and material group)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: Standardization Administration of China, 2025 (resistance-method temperature-rise limits: class B 80 K, class F 105 K, class H 125 K)
- GB/T 20160-2006 Rotating Electrical Machines — Test Methods for Insulation Resistance: Standardization Administration of China, 2006 (measurement method and megohmmeter voltage)
