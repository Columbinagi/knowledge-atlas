## 1126. Bulletproof Glass

- id: `bulletproof-glass`
- 主题: `t4`
- 分类: `c19`

### 是什么
Bulletproof glass is a composite transparent armour made by laminating glass with polycarbonate (PC), PVB or polyurethane film under heat and pressure, layer upon layer — it is a structure, not a new glass; formally bulletproof composite glass, the extreme end of the laminated glass family. The division of work is fixed: the outer hard glass blunts the bullet and spends its energy by breaking, the interlayer spreads the impact over a large area and holds the fragments, and the back PC layer catches the remaining energy and suppresses back-face bulging. Layer count, thickness and material combination are matched to the protection grade, and the same set of glass with different layups can differ by several grades; so talk grade and test protocol first, then structure and weight.

### 别名
Bulletproof composite glass, transparent armour, bulletproof laminated glass

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Bulletproof glass diagram: the bullet passes through alternating glass and film layers, the hard glass layer fractures and blunts the tip to spend energy, the flexible layer catches the remaining energy and holds the spall, layer count and thickness set by grade with the glass side facing out"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Bulletproof: hard layer spends</text><path d="M34 108 l34 -10 v20 z" fill="var(--border)"/><line x1="76" y1="108" x2="104" y2="108" stroke="var(--orange)" stroke-width="1.5"/><rect x="110" y="48" width="180" height="18" fill="var(--surface)" stroke="var(--border)"/><rect x="110" y="70" width="180" height="10" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="110" y="84" width="180" height="18" fill="var(--surface)" stroke="var(--border)"/><rect x="110" y="106" width="180" height="10" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="110" y="120" width="180" height="18" fill="var(--surface)" stroke="var(--border)"/><rect x="110" y="142" width="180" height="14" fill="var(--brand)" stroke="var(--brand)"/><path d="M118 57 l10 8 M150 93 l10 8 M182 129 l10 8" stroke="var(--orange)" stroke-width="1.5"/><text x="308" y="60" text-anchor="middle" font-size="12" fill="var(--text-3)">Glass: blunts the tip</text><text x="308" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">Interlayer: spreads</text><text x="308" y="152" text-anchor="middle" font-size="12" fill="var(--on-brand)">PC: catches spall</text><text x="200" y="172" text-anchor="middle" font-size="12" fill="var(--text-2)">Layer count by grade; glass side out, never reverse</text><text x="200" y="188" text-anchor="middle" font-size="12" fill="var(--text-3)">No penetration still scrap; UV aging delaminates</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">A structure that spends energy layer by layer</text></svg>
```

### 一句话
When a bullet hits, the hard glass layer breaks on purpose, blunts the tip and spreads the kinetic energy over a large area, and the flexible PC layer catches the remaining energy like a net and holds the spall — "hard layer spends, soft layer catches" — layer count and thickness are set by the protection grade.

### 演示注解
Figure note: from left to right a bullet passes through the alternating glass and film layers, the orange marks on each layer are one round of fracture energy spending, and the brand-coloured strip at the bottom is the PC back layer facing the occupant.

### 正文分点
#### The physical division of work
On impact: the hard glass layer breaks on purpose, blunts the bullet and spreads the energy over a large area; the flexible layer (PC sheet or polyurethane film) catches the remaining energy like a net and holds the spall — "hard layer spends, soft layer catches", and neither half can be dropped.
The glass-film interface also reflects and shears: stress waves reflect and decay again and again at the soft-hard interface, and the interlayer spreads a point load into a surface load by large deformation; the blunter the tip and the larger the loaded area, the easier the following layers take it.
So the structure is glass, film and PC laminated in alternation, with layer count and total thickness set by grade: the grade is defined by a test protocol of "gun type + bullet velocity + shot count + distance" (such as the GA standard or UL 752), and the same thickness with a different layup can differ by several grades.

#### The right way to look at thickness
Total thickness is commonly 20–60 mm and more, and one square metre weighs tens of kilograms — the weight eats directly into a vehicle's payload and conversion room; "thicker is more bulletproof" is a misunderstanding — layer design and interlayer quality decide the grade just as much.
Beyond thickness, look at areal density and the frame: however strong the glass, it is the surrounding frame that holds it — with insufficient frame stiffness the impact energy turns into overall deformation and the grade drops.
The practical way is to set the structure from three things at once — protection grade, installation mode and areal density budget — and treat thickness as a result, not an input.
Impact side and back side cannot be reversed: the glass layer faces out, the flexible layer faces in; reversed, the protection drops sharply.

#### Weak points
PVB ages under long ultraviolet exposure and delaminates and yellows; outdoor parts use PU interlayer or add treatment. Once the edge seal fails, water vapour creeps in between the layers and delamination starts from the edge and spreads.
After a hit, even without penetration the whole sheet is scrap and must be replaced as a unit — local repair cannot restore the layer structure; on multiple hits, the damage of earlier shots weakens the protection of later ones.
After the strike the glass fragments are held by the interlayer, but light transmission and the field of view are already destroyed; driving or observation duty must leave redundancy on the basis of "hit means exit".
The cost of weight and thickness passes on to hardware and seals: window frames, hinges and lifting mechanisms must be re-selected for the glass weight, or the mechanism fails before the glass does.

#### Grade and acceptance
The grade is not a number but a set of test conditions: which gun, which bullet, how fast, how many shots, from what distance. A panel that passes under one set does not count under another.
So what procurement wants is a target test report and a standard grade marking, not a price per millimetre of thickness; the grade divisions and criteria of different standard systems (police, military-police, civil security) differ and do not convert directly.
At the same grade, the larger the area the harder to pass — the middle of a large panel has no frame constraint and has to be made up with extra thickness or layers.
Acceptance also looks at appearance and dimensions, whether there are bubbles or delamination between layers, and whether the edge seal is complete — these defects are not written in the grade, yet they discount live-fire performance.

### 使用场景
**什么时候用**

- Cash-in-transit vehicles, bank counters, VIP vehicles, sentry observation windows — with an explicit grade requirement
- Armoured and special vehicles' observation windows (including defogging, frame sealing and lifting mechanisms)
- Fixed partitions and counter windows in courts, prisons and vaults

**什么时候不用**

- Ordinary burglar and smash resistance — laminated glass is enough, and the weight and cost of bulletproof is waste
- Budgets negotiated by "thickness" — talk grade test report first, then structure
- Large-size frameless or suspended installation — the grade exists only with frame constraint, and suspended installation cannot reach it

### 容易混淆
- vs **Tempered Glass**：tempering only solves the fragment-injury problem and stops no bullet — the two solve completely different problems.
- vs **Ordinary Laminated Glass**：bulletproof glass is essentially a "multi-layer plus PC composite" laminated glass — the difference is in layer count, interlayer and test grade, not in the name.
- vs **Polycarbonate Sheet**：all-PC transparent armour is lighter, bendable and multi-hit resistant, but its surface scratches easily, weathers poorly and yellows under UV; the glass composite has high surface hardness and weather resistance, at the cost of weight and thickness.

### 选择题
What is the role of the polycarbonate layer at the back of bulletproof glass?
- A. It makes the glass harder
- B. It absorbs the remaining energy after penetration of the hard layer and holds the spall so it does not injure
- C. It increases light transmission
- D. It prevents the glass from aging

答案: B

解析: The hard glass layer spends most of the energy by breaking, and the rest is absorbed by the stretching of the flexible PC layer — without it the back-face spall is itself a main source of injury.

### 接下来学什么
- [[tempered-glass]] —— the contrast that makes a single sheet safe
- [[aramid]] —— the partner of opaque bulletproof materials

### 来源
- Bulletproof grades follow the test standards of GA 165 (bulletproof transparent materials) and UL 752 (as of 2026-10)
- The laminated structure of "hard layer spends + soft layer catches" is the common design principle of transparent armour
