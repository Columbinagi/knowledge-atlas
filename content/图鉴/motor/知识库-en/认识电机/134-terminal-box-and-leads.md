## 134. Terminal Box and Leads

- id: `terminal-box-and-leads`
- 主题: `t1`

### 你可能会说

> Wiring on site, everyone squints at the six studs in the box — how exactly should the star/delta link bars be set?

### 是什么
The terminal box and leads are the winding's electrical port to the world: the six ends of the stator's three-phase winding land on terminal studs, link bars select the star or delta connection, and the box plus seals hold the ingress rating and creepage safety.

### 别名
Junction box、Connection box、Terminal enclosure、Lead-exit box

### 正文分点
#### Six studs and the link bars
Each phase brings out two ends (line starts U1/V1/W1, ends U2/V2/W2) on two rows of the terminal board; bridging the top row gives the star (Y) connection, bridging diagonally between rows gives delta (D) — one machine, two connection patterns, two different voltage-current readings.
The meaning of terminal markings and direction of rotation follows GB/T 1971-2021, Rotating Electrical Machines — Terminal Markings and Direction of Rotation: U/V/W are the three phases, subscript 1 the start and 2 the end. Read the connection from how each phase's two ends are joined: the three top studs tied by one link bar merge the three ends into a neutral point — star; short link bars joining the rows diagonally chain start to end into a closed triangle — delta. Stud layout and link-bar hole spacing differ between makers, so follow the wiring diagram inside the lid or the manual; never apply "top row bridged is always star" to every motor.
#### The lead path
Winding leads leave the end turns, pass through the frame's exit hole into the box through a sealing gland with strain relief; studs are arranged by phase sequence, and a separate earth stud bonds solidly to the frame.
Lead cross-section follows power: 1.5–6 mm² is common on small and medium motors (typical values, varying with maker and rating), and about 100 mm of spare length inside the box eases re-connection (typical practice). Three routing rules: ① any metal pass-through needs a grommet, or vibration wears through the insulation; ② leads must not be pinched under the lid gasket; ③ the earth lead runs separately with green/yellow marking on its own stud — never use a box bolt as the earth point.
#### Protection and safety
The gap between lid and box, and the cable entry, must keep the machine's IP rating; stud spacing maintains creepage and clearance distances, and box materials follow insulation and temperature rules — the terminal box is "the last mile of the machine's ingress rating".
Motor ingress ratings follow GB/T 4942-2021, Classification of Degrees of Protection Provided by Enclosures (IP Code) for Rotating Electrical Machines, which shares its code with the general GB/T 4208-2017, Degrees of Protection Provided by Enclosure (IP Code), but applies specifically to machines (quote 4942 when selecting a motor). IP55 means first digit 5 "dust-protected" plus second digit 5 "jet-proof" — not immersible; the lid gasket and the cable gland are two independent water gates, and losing either drops the whole machine a grade. Creepage and clearance distances are graded in GB/T 14711-2025, General Safety Requirements for Small and Medium Rotating Electrical Machines (exact values per the standard text); insulating parts inside the box carry their thermal class per GB/T 11021-2014, Electrical Insulation — Thermal Classification, commonly class F 155 ℃ and class H 180 ℃.
#### Classic field problems
Wrong link-bar pattern (star/delta swapped) burning machines on wrong voltage, water entry through an unsealed gland, and loose studs overheating — three items cover most terminal-box accidents. Structure and creepage details live in the t6 terminal-box card.
All three share one feature: they happen at the electrical port, the weakest link of the whole machine. The winding itself is built to class F and can hold 155 ℃ for life, but a loose stud locally reaches 200 ℃ and above — the stud burns first, then the lead insulation, and only then the winding. So a "burnt winding" on site does not always mean the winding is to blame.
#### Key dimensions and selection
Stud tightening torque follows the maker's value: M6 studs on small and medium motors commonly take 2.5–4 N·m (typical values, varying with maker and stud material). Tightening by feel fails both ways: too loose gives high contact resistance and heating that loosens it further; too tight cracks the board or breaks the lead. Cable entries commonly use M20×1.5 or M25×1.5 metric threads (typical values); the gland's nominal size must match the cable OD — an oversized gland leaks, an undersized one cannot be fitted or sealed. Selection order: size the leads and studs by rated current first, pick the entry thread by cable OD second, and choose the IP grade and box material by environment last.
Studs and link bars are commonly brass, tin- or nickel-plated; copper-to-aluminium joints need protection against galvanic corrosion — nickel plating or conductive paste in wet sites, or the joint "grows green" year after year and contact resistance climbs.
#### Star/delta patterns and the nameplate reading
Star (Y): line voltage = √3 × phase voltage, line current = phase current; delta (D): line voltage = phase voltage, line current = √3 × phase current. That is what the dual marking means — "380 V/D, 660 V/Y" says delta for a 380 V grid and star for 660 V; older machines read "220 V/D, 380 V/Y". A "380 V/D, 660 V/Y" machine on a 380 V grid must be linked for delta: if it is linked star by mistake, each phase sees only 380/√3 ≈ 220 V, torque drops with the voltage squared to about 1/3 (0.335×), and at rated load it stalls, current spikes, and the protection trips or the winding burns. Conversely, linking a "220 V/D, 380 V/Y" machine for delta on a 380 V grid puts 380 V across each phase: the core saturates, no-load current soars, and it smokes within minutes. Changing the link pattern changes only the voltage/current readings, not the power; the full conversion belongs to [[star-delta-connection]], while this card covers only the physical linking.
#### Common variants (typology)
- Mounting position and entry direction: box on top of the frame (most common, easiest wiring), on the side, or on the bell; an entry facing down sheds water, an upward entry needs a rain elbow; a top box must also clear lifting lugs and cooling fins.
- Number of terminals: six studs allow re-connection (dual voltage, Y/D); a star-preconnected box brings out only three leads (single voltage, lower cost, not re-linkable on site).
- Stud type: bolted clamp (most common, M4–M8), plug-in, spring terminal (tool-free, small conductors).
- Extra functions: thermal protection (PTC or PT100 brought out to small terminals into the control cabinet), shielding/earthing bar (inverter duty with long cables), built-in fuse or isolator (rare).
- Protection and material: ordinary IP44 / IP55 / IP66; hazardous areas use flameproof boxes (a different certification regime, out of scope here); box materials include cast iron, die-cast aluminium, engineering plastics and FRP (for corrosion).
When not to choose: six studs are mandatory when the site must change connection, star-preconnected three-lead boxes are fine when it need not; IP55 is not enough for washdown — choose IP66 or add a rain hood; with long inverter-to-motor cables the box needs a shielding earth bar, or common-mode current will divert through the bearings instead.
#### Failure modes and field criteria
- Wrong star/delta link: low no-load current, insufficient torque on load, current climbing quickly into protection; the criterion is a balanced three-phase set with phase voltage only 1/√3 (mistaken star) or √3 times (mistaken delta) the rated value — measure phase voltage first, then check the link bars.
- Loose stud: under infrared imaging the stud runs clearly hotter than its neighbours, turns black and discolours nearby insulation; retighten to the maker's torque with a torque wrench — "give it another turn" is not a fix.
- Water ingress: insulation resistance an order of magnitude below its history (measured with a 500 V megohmmeter; the criterion follows GB/T 14711-2025 and the maker's requirement), terminals green with oxide, condensation inside the box; root causes are usually an uncompressed gland, an upward entry without an elbow, or an aged lid gasket.
- Undersized leads: terminals and leads run hot at full load and the insulation hardens and cracks; size the cross-section by rated current, not by what fits through the hole.
- Phase-to-phase short: wrong link bars or metal debris bridging studs, tripping on power-up; teardown shows arc marks concentrated between two studs — an assembly fault, not a winding fault.
- Gland clamped off-centre: water inside the box, corroded studs, falling insulation; when re-fitting, match the gland bore to the cable OD and tighten to the specified torque.

Boundary: this card covers only the physical path of six ends, link bars, sealing and earthing in the box; the voltage-current readings of star and delta belong to [[star-delta-connection]], the grading details of box structure and creepage to the t6 [[terminal-box-structure]], and field accident reading to t9; the 136 nameplate card covers how to read ratings and duty, the full selection flow belongs to 800, and the 124 exploded view gives only part count and assembly order for the box.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Front view of the terminal box with the lid open, looking at the terminal board: two rows of three studs, the top row bridged by one link bar as the star neutral point, the bottom row wired to the incoming cable that enters through the gland on the right, and a separate earth stud at bottom left.">
  <g font-size="13" fill="var(--text-2)">
    <rect x="60" y="40" width="260" height="150" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="90" y="70" width="180" height="80" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="120" y1="94" x2="240" y2="94" stroke="var(--orange)" stroke-width="7"/>
    <line x1="240" y1="130" x2="320" y2="130" stroke="var(--gray-5)" stroke-width="3"/>
    <rect x="332" y="114" width="44" height="16" fill="var(--gray-4)"/>
    <rect x="320" y="110" width="12" height="24" fill="var(--gray-4)" stroke="var(--gray-5)" stroke-width="1.4"/>
    <g fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.4">
      <circle cx="120" cy="94" r="8"/><circle cx="180" cy="94" r="8"/><circle cx="240" cy="94" r="8"/>
      <circle cx="120" cy="130" r="8"/><circle cx="180" cy="130" r="8"/><circle cx="240" cy="130" r="8"/>
    </g>
    <g fill="var(--surface)">
      <circle cx="120" cy="94" r="3.5"/><circle cx="180" cy="94" r="3.5"/><circle cx="240" cy="94" r="3.5"/>
      <circle cx="120" cy="130" r="3.5"/><circle cx="180" cy="130" r="3.5"/><circle cx="240" cy="130" r="3.5"/>
    </g>
    <circle cx="100" cy="168" r="7" fill="var(--green)" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="298" y="64">Terminal board</text>
    <line x1="296" y1="68" x2="266" y2="74" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="14" y="100">Studs</text>
    <line x1="50" y1="100" x2="112" y2="92" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="120" y="28">Link bar</text>
    <line x1="150" y1="32" x2="176" y2="91" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="310" y="96">Cable entry</text>
    <line x1="316" y1="100" x2="324" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="16" y="168">Earth</text>
    <line x1="52" y1="166" x2="93" y2="166" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="14" y="220" font-size="12" fill="var(--text-3)">Front view, lid open: top row bridged = star</text>
  </g>
</svg>
```

### 一句话
Bridge the top three studs for star; the cable enters through a gland.

### 使用场景
**什么时候用**
- Wiring or re-patterning on site, checking stud layout and link-bar position
- Investigating "burned on power-up" or "box found wet" accidents
- Reading machine drawings to see how the electrical port meets the IP rating

**什么时候不用**
- Calculating the voltage-current readings of both patterns — go to [[star-delta-connection|Star and Delta Connection]]
- Cable sizing and protection selection — that is distribution design
- EMC details of inverter-fed supply — part 4's territory

### 主线位置
当前: 1
标题: Know the machine
说明: Sixth machine card: the electrical port that joins the electromagnetic assembly to the grid — and a top accident spot

1. Meet the studs —— six ends, two rows, starts and ends clear
2. Set the link bar —— star and delta, one stroke apart
3. Keep the protection —— gland, creepage, earth stud
4. Prevent the accidents —— wrong pattern, leaky gland, loose stud

### 容易混淆
- vs **Star/delta connection (the concept)**：the concept card covers the two patterns' voltage-current readings; this card covers the physical box that implements them.
- vs **Distribution terminal blocks**：cabinet terminal strips belong to the distribution system; box studs belong to the motor body — different part numbers.
- vs **Explosion-proof boxes**：hazardous areas demand certified flameproof construction; this card covers the general industrial box only.

### 选择题
A nameplate reads "380 V/D, 660 V/Y" and the grid is 380 V. Which connection should the link bars make?
- A. Star
- B. Delta
- C. Either
- D. Rewire the winding
答案: B
解析: The dual marking means delta for 380 V and star for 660 V; on a 380 V grid bridge for delta — a star connection would run under-voltage with insufficient torque.

### 接下来学什么
- [[star-delta-connection]] —— work out both patterns' voltage and current readings
- [[nameplate-and-ratings]] —— read the connection pattern against the nameplate ratings
- [[terminal-box-structure]] —— the t6 card on box structure details

### 来源
- GB/T 1971-2006《旋转电机 线端标志与旋转方向》Rotating Electrical Machines - Terminal Markings and Direction of Rotation: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2006
- GB/T 4208-2017《外壳防护等级(IP代码)》Degrees of Protection Provided by Enclosure (IP Code): General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017
- GB/T 1971-2021《旋转电机 线端标志与旋转方向》Rotating Electrical Machines — Terminal Markings and Direction of Rotation: State Administration for Market Regulation and Standardization Administration of China, 2021 (supersedes GB/T 1971-2006)
- GB/T 4942-2021《旋转电机整体结构的防护等级(IP代码) 分级》Classification of Degrees of Protection Provided by Enclosures (IP Code) for Rotating Electrical Machines: State Administration for Market Regulation and Standardization Administration of China, 2021
- GB/T 14711-2025《中小型旋转电机通用安全要求》General Safety Requirements for Small and Medium Rotating Electrical Machines: State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical Insulation — Thermal Classification: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2025
