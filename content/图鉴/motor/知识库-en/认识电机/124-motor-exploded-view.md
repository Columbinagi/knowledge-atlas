## 124. Motor Exploded View

- id: `motor-exploded-view`
- 主题: `t1`

### 你可能会说

> A sample arrived to be torn down for a teardown report — a dozen parts spread out; first, learn each part's name and its place in the sequence.

### 是什么
An exploded view spreads all parts of one motor along its axis, arranged in disassembly order and individually named — the first picture that builds "what a motor is made of", and the map for the structural cards that follow. The reason it must be drawn: a word list can say "how many parts" but not "which fits into which, and in what order" — spatial nesting and assembly datums can only be shown by a picture.

### 别名
Exploded diagram、Teardown view、Parts spread、Disassembly drawing

### 正文分点
#### How many parts a motor has
A whole machine has more line items than intuition suggests: the bill of materials (BOM, the machine's parts list) for a 7.5 kW horizontal cage machine usually runs 30–60 lines, of which 9–12 are major parts and the rest are standard and auxiliary items — bolts, washers, seals, the nameplate, the earthing stud (typical values, varying with maker, encoder option and terminal-box form). Three assembly levels are the easiest way to remember them: the rotating assembly = shaft, rotor core (or cage bars), balance weights, two bearings, key; the stationary assembly = frame, stator core, winding, slot wedges, two end bells, terminal box; the peripheral items = fan, cowl, oil seals, bolts. The three-way split is not a taxonomy habit: the exploded view is arranged by level, teardown and rebuild proceed by level, and the levels meet at only three places — spigot, bearing chamber and keyway. All three are face-to-face fits, so the first thing to read on the drawing is not part shape but these three interfaces: the spigot diameter commonly sits in the φ100 H7 class (an example value, changing with frame size), and the air gap is only of the 0.5–1.0 mm order (typical values, smaller on small machines, larger on big ones).

#### The logic behind the assembly order: eight steps, each a datum
The exploded view spreads the parts out, but what really must be memorised is the order; every step provides the datum for the next, and once the order is broken the datums are gone.
- ① Press the bearings onto the shaft first: normally by pressing or induction heating, with the heating temperature held below 120 °C (typical value; bearing makers usually allow 80–120 °C by induction, never an open flame). The fixed-end bearing locates in both directions and carries axial load; the floating-end bearing's outer ring can slide axially to leave room for thermal growth.
- ② Insert the rotor into the stator: a strong-magnet rotor needs a guide sleeve or cone, otherwise the magnets snap onto the bore and scrape as it goes in.
- ③ Seat the end bells on their spigots: the spigot is the radial datum — centre the end-bell spigot in the frame spigot before talking about bolts.
- ④ Tighten the bolts diagonally in stages: an M8 class 8.8 bolt commonly takes 20–25 N·m (typical value, varying with maker, thread lubrication and thread-locking compound), applied in three passes at 30%–60%–100% diagonally, not all at once.
- ⑤ Set the axial clearance: shims or a wave spring set the axial clearance to 0.2–0.5 mm (typical value); this step decides whether the bearing ends up preloaded or loose.
- ⑥ Fit the fan, ⑦ fit the cowl, ⑧ fit the terminal box and run the factory test: peripheral items go on last, because any of the first six steps may still need the end bells off again.
The logic in one line: inside before outside, shaft before housing. Doing it the other way round means undoing what is already fitted at every step — and every extra fit-and-remove of a bearing or a spigot is one more chance to damage it.

#### Common variants (typology): three ways to lay out an exploded view
The same machine can be drawn three ways, and which one to use depends on the line count and the purpose — each has its price. Axial linear layout strings the parts along the centre line; it suits rotational bodies best and the assembly order reads straight through, but the sheet becomes long and narrow, radial relationships (key, oil seal, terminal box) are flattened, and it will not fit one A4 sheet. Axonometric layout spreads the parts along a 3D axonometric direction and shows axial order and radial position at once, reading most like the real object; the price is occlusion and no dimensions, and beyond about 30 parts the leaders begin to cross. Grouped-and-layered layout spreads the parts in blocks by assembly (rotating, stationary, peripheral), suiting whole machines above 60 lines and service manuals; the price is that inter-group relations need a separate assembly-relationship drawing, or you cannot see what fits into what. Rule of thumb: linear for up to 20 parts, axonometric for 20–60, grouped-and-layered for over 60 or many sub-assemblies; assembly instructions use linear with item numbers, service manuals use axonometric. A fourth kind, the cut-away exploded view (half section plus leaders), shows internal nesting but demands the most reading skill and is mostly found in training material.

#### Item levels and the parts-list block
Every number on the exploded view corresponds to one row in the parts-list block; item numbering follows GB/T 4458.2-2003 Mechanical drawings - Item references in assembly drawings and their arrangement, with numbers placed in a regular order along the assembly sequence or clockwise/counter-clockwise rather than scattered; the block is filled according to GB/T 10609.2-2009 Technical drawings - Item lists, bottom-up, with columns for item number, name, quantity, material, unit and total weight, and remarks. Three levels exist: whole machine (level 1) → assembly (level 2: stator assembly, rotor assembly, end-bell assembly) → part (level 3). The commonest mismatch in the field is looking up a whole-machine BOM with an assembly-drawing item number — the same bearing is item 3 on the stator-assembly drawing and item 7 on the whole-machine drawing, because item numbers are unique only within their own drawing. One honest point must also be stated: the national drawing series (GB/T 4458.1-2002 Mechanical drawings - Views and the rest) contains no "exploded view" category at all; an exploded view is an assembly schematic, drawn to company standards or manual conventions, and cannot be submitted as a controlled assembly drawing.

#### The dimension chain: how the axial clearance is set
The axial chain runs from one end to the other: end-bell spigot face → bearing outer-ring face → inner ring → shaft shoulder → rotor core → opposite shoulder → opposite bearing → opposite end bell. Every link carries its machining tolerance, and the accumulation at the end is the axial clearance. The design must not consume the whole stack: 0.2–0.5 mm is left for thermal growth — steel expands at about 11.5×10⁻⁶/K, so a 200 mm shaft section grows about 0.12 mm at 50 K temperature rise (calculated value), which is the allowance a small-clearance machine needs even when cold. The field criteria are easy: if a 0.05 mm feeler gauge will not enter the joint between end bell and bearing outer ring, the bearing is already preloaded; with a dial indicator on the shaft end, an axial end play above 0.5 mm means the location has failed. Spigot centring dimensions follow GB/T 1800.1-2020 Geometrical product specifications (GPS) - ISO code system for tolerances on linear sizes - Part 1: Basis of tolerances, deviations and fits, taking H7/h6 or H7/js6; unindicated coaxiality tolerances come from GB/T 1184-1996 Geometrical tolerancing - Tolerances of form and of position - Unindicated tolerance values.

#### Three families of lines to read
Three families of lines are worth more than memorising part names. Fit lines: how spigots, bearing chambers and keyways mate — spigot diameter and tolerance class, bearing chamber to bearing outer ring, key to keyway section (GB/T 1095-2003 Plain keys - Sectional dimensions of keyways, GB/T 1096-2003 Plain keys). Position lines: what locates what axially, how much clearance remains, and on which side the shims go. Flow paths: where air enters and leaves and where the coolant runs — on a self-fan-cooled machine (IC411) air is drawn in through the cowl, swept axially along the frame fins and exhausted, and the seal positions decide whether the IP rating can be held (GB/T 4942-2021 Rotating electrical machines - Classification of degrees of protection provided by enclosures (IP code)). These three families decide what every following structural card has to answer.

#### Teardown and records: use the exploded view backwards
The teardown order is the reverse of assembly, but the records are the same: match marks (draw one line across end bell and frame), shim count and thickness (lay them out by position as removed, never in one heap), bolt grouping and torque (which hole takes the long bolt), bearing type and orientation (sealed side outward). Remove bearings by induction heating first, keeping below 120 °C (typical value); extract a strong-magnet rotor with a guide sleeve, or the magnets will grab the bore. Lay the parts out in exploded-view positions, photograph them and number them one by one, then check against the BOM — that single step finds "one shim too many" or "one oil seal missing" far cheaper than reassembling and hunting the fault.

#### Failures and field criteria
A wrong order or position on the exploded view shows up concretely in the field, and the criterion matters more than the symptom.
- End bell reversed or spigot not centred: the bearing is forced into preload, and after half an hour at no load the bearing temperature may sit 40 K or more above ambient (typical criterion), with cage wear and high-frequency vibration; on teardown the raceway shows one-sided, not uniform, wear.
- Shim or wave spring left out: axial location fails, a dial indicator shows over 0.5 mm end play, the bearing outer ring creeps in its chamber with a periodic noise, and in bad cases the rotor shifts axially and scrapes the end bell.
- Uneven air gap: worn spigots, foreign matter or a distorted end bell all bias the rotor to one side, the unbalanced magnetic pull grows with the eccentricity, and the machine finally rubs. The criterion is a gap deviation above ±10% between four points 90° apart, with bright rub marks on bore and rotor surface on teardown.
- Wrong order with hammer blows travelling through the raceway: brinelling of the raceway (evenly spaced dents), bearing fault frequencies and their harmonics in the vibration spectrum, noise rising with speed.
- Bolts not tightened diagonally in stages: the end bell warps, the spigot loses concentricity, protection fails and the IP rating cannot be held (GB/T 4942-2021), and dust and water ingress degrade winding insulation; the criterion is a 0.05 mm feeler entering the spigot joint together with an out-of-tolerance gap deviation.

#### Using the standard clauses
Each standard cited here governs one segment; do not mix them up: GB/T 2900.25-2008 Electrotechnical terminology - Rotating electrical machines governs terms (how stator, rotor, end bell and bearing are named — do not invent translations); GB/T 4458.2-2003 governs item numbering, GB/T 10609.2-2009 the parts-list block, GB/T 4458.1-2002 the view drawing; GB/T 4772.1-2025 Rotating electrical machines - Dimensions and output series - Part 1: Frame numbers and flange numbers governs frame numbers and shaft centre height, one end of the whole-machine dimension chain; GB/T 1800.1-2020 governs fit designations, and GB/T 1095-2003 with GB/T 1096-2003 govern keys. Two common misuses: submitting an exploded view as a controlled assembly drawing (no such drawing category exists in the national standards), and treating an item number as a part number (item numbers are valid only within their drawing, part numbers across drawings and batches).

#### How to use this series
This card opens the eight-card machine series: 126 and 128 take the stator and rotor apart, 130 through 134 cover frame and end bells, bearings and the terminal box, 136 reads the nameplate, 138 ties the fits into a network. Deep dives on single parts live in t5, t6 and t7.

Boundary: this card gives only the machine's composition, assembly order, item levels and the skeleton of the dimension chain; the internal construction of stator and rotor assemblies belongs to 126 and 128, frame and end bells to 130, bearings and the shaft system to 132, the terminal box to 134, the nameplate to 136, and the network of fits to 138; single-part structure goes to t5 and t6, materials and process parameters to t7. The division against 100 is: 100 answers "which motor types exist", this card answers "which parts one machine contains" — type and composition, two non-overlapping questions.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Side elevation (orthographic projection, not a section) exploded view of a whole motor: cowl, fan, non-drive end bell, frame with stator and cooling fins, rotor and drive end bell laid out in a line along the axis, with the insertion direction left open between rotor and stator; the dash-dot line is the centreline and the dashed rectangle the stator bore outline">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="4" y1="112" x2="396" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="12 3 3 3"/>
    <path d="M8 84 h26 v44 l-6 8 h-14 l-6 -8 Z" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="1.6"/>
    <rect x="44" y="88" width="14" height="48" rx="2" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="1.6"/>
    <rect x="64" y="76" width="14" height="72" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="88" y="72" width="124" height="80" rx="3" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="2.2"/>
    <rect x="102" y="64" width="6" height="8" fill="var(--gray-4)"/>
    <rect x="122" y="64" width="6" height="8" fill="var(--gray-4)"/>
    <rect x="142" y="64" width="6" height="8" fill="var(--gray-4)"/>
    <rect x="162" y="64" width="6" height="8" fill="var(--gray-4)"/>
    <rect x="182" y="64" width="6" height="8" fill="var(--gray-4)"/>
    <rect x="96" y="80" width="108" height="64" fill="none" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 4"/>
    <rect x="104" y="152" width="16" height="10" fill="var(--gray-5)"/>
    <rect x="180" y="152" width="16" height="10" fill="var(--gray-5)"/>
    <rect x="232" y="88" width="46" height="48" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="216" y="107" width="80" height="10" fill="var(--gray-4)"/>
    <rect x="306" y="76" width="14" height="72" fill="var(--surface)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="320" y="107" width="14" height="10" fill="var(--gray-4)"/>
    <text x="20" y="58" text-anchor="middle" fill="var(--text-2)">Cowl</text>
    <line x1="20" y1="62" x2="20" y2="84" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="28" y="196" text-anchor="middle" fill="var(--text-2)">Fan</text>
    <line x1="30" y1="188" x2="50" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="150" y="44" text-anchor="middle" fill="var(--text-2)">End bells</text>
    <line x1="128" y1="48" x2="71" y2="76" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="176" y1="48" x2="313" y2="76" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="118" y="196" text-anchor="middle" fill="var(--text-2)">Frame/stator</text>
    <line x1="118" y1="188" x2="148" y2="152" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="252" y="196" text-anchor="middle" fill="var(--text-2)">Rotor</text>
    <line x1="244" y1="188" x2="256" y2="136" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Side view exploded: inside first, shaft first</text>
  </g>
</svg>
```

### 一句话
Spread along one axis: inside-before-outside, shaft-before-housing — the assembly order at a glance.

### 使用场景
**什么时候用**
- Before tearing down a sample for a structure report or failure analysis
- Starting systematic study of motor construction with one overview picture
- Explaining to non-specialist colleagues "what is inside a motor"

**什么时候不用**
- Only one part interests you — jump straight to its structural card
- Real dimensions and tolerances are needed — exploded views are schematic, not to scale
- Unusual architectures (outer-rotor, canned pumps) — this figure covers the common horizontal layout only

### 主线位置
当前: 1
标题: Know the machine
说明: Opens the machine series: one figure sets the parts and their order, the next seven cards zoom in one by one

1. Name the parts —— a dozen majors, each in its slot
2. Learn the order —— inside first, shaft first: the assembly logic
3. Catch the lines —— fits, axial locating, airflow paths
4. Branch out —— stator and rotor, frame and bells, bearings card by card

### 容易混淆
- vs **Section drawing**：a section shows how things nest inside; an exploded view shows disassembly order and the parts list — complementary, not interchangeable.
- vs **BOM list**：a BOM is a table of part numbers and quantities; the exploded view is a spatial diagram — they correspond through part names.
- vs **Assembly process sheet**：process sheets carry steps, torques and tools; the exploded view only sketches the order skeleton with no process parameters.

### 选择题
Following the logic "inside before outside, shaft before housing", which sequence is reasonable?
- A. Fit the fan cowl first, then the rotor
- B. Press bearings onto the shaft, insert the rotor into the stator, then center the end bells on the frame through their spigots and bolt them tight
- C. Tighten the end-bell bolts first, then place the bearings
- D. The key must be fitted last
答案: B
解析: Bearings must be fixed to the shaft before the assembly enters its seats; end bells center on the frame via spigots before bolting; the cowl and fan are the last peripheral items, and the key goes with the shaft-extension coupling.

### 接下来学什么
- [[stator-assembly]] —— take the stationary half apart: core, winding and varnish
- [[rotor-assembly]] —— take the rotating half apart: core, magnets and shaft
- [[assembly-relationships]] —— tie the inter-part fits into one network

### 来源
- 《电机学》Electric Machinery, 5th ed., Introduction "Basic types of electrical machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrotechnical terminology - Rotating electrical machines: Standardization Administration of China, 2008 (terms for stator, rotor, end bell, bearing)
- GB/T 4458.1-2002 Mechanical drawings - Views: General Administration of Quality Supervision, Inspection and Quarantine, 2002 (view drawing practice; the national drawing series has no "exploded view" category)
- GB/T 4458.2-2003 Mechanical drawings - Item references in assembly drawings and their arrangement: General Administration of Quality Supervision, Inspection and Quarantine, 2003 (item numbering)
- GB/T 10609.2-2009 Technical drawings - Item lists: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2009 (issued 2009-11-30, effective 2010-09-01; filled bottom-up)
- GB/T 4772.1-2025 Rotating electrical machines - Dimensions and output series - Part 1: Frame numbers and flange numbers: State Administration for Market Regulation, Standardization Administration of China, 2025 (frame number = shaft centre height, one end of the dimension chain)
- GB/T 1800.1-2020 Geometrical product specifications (GPS) - ISO code system for tolerances on linear sizes - Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation, Standardization Administration of China, 2020 (fit designations such as H7/h6 for spigots)
- GB/T 1184-1996 Geometrical tolerancing - Tolerances of form and of position - Unindicated tolerance values: State Bureau of Technical Supervision, 1996 (unindicated coaxiality)
- GB/T 1095-2003 Plain keys - Sectional dimensions of keyways: General Administration of Quality Supervision, Inspection and Quarantine, 2003
- GB/T 1096-2003 Plain keys: General Administration of Quality Supervision, Inspection and Quarantine, 2003
- GB/T 4942-2021 Rotating electrical machines - Classification of degrees of protection provided by enclosures (IP code): State Administration for Market Regulation, Standardization Administration of China, 2021 (seals and IP rating)
