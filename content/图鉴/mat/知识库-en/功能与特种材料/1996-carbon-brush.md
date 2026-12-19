## 1996. Carbon Brush

- id: `carbon-brush`
- 主题: `t7`

### 是什么

A carbon brush is a carbon block pressed on a commutator or slip ring, sliding while it conducts current, also called a carbon brush in the trade —— "the sliding bridge of current". It has to do three pulling things at once: conduct, wear well, and leave a good film on the mating face. The material is graphite-based: graphite layers slip easily, so it self-lubricates; and the delocalized electrons between layers make it conduct. Pure graphite carries limited current, so there are grades of resin bond, metal impregnation and electrographite —— metal raises current capacity and lowers contact drop, electrographite has been graphitized at high temperature with more complete crystals and a longer life. Its section is mostly rectangular or trapezoid, with a copper shunt to lead current out, mounted in a brush holder and pressed by a spring; it is a consumable, replaced once worn to the limit, and selection looks at contact drop, wear rate and spark grade as a set rather than at resistance alone.

### 别名

Carbon brush, brush block, carbon brush

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Carbon brush: sliding conductive graphite block"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Carbon brush: the sliding bridge of current</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Graphite self-lubricates and conducts</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Motor commutation consumable</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Conducts as it turns: the classic consumable</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Carbon brush: sliding conductive graphite block</text></svg>
```

### 一句话

The sliding bridge of current —— the classic consumable that conducts as it turns, self-lubricating.

### 演示注解

Figure note: graphite self-lubricates and conducts.

### 正文分点

#### The self-lubrication of interlayer slip

Graphite's self-lubrication comes from its layered structure: carbon atoms are tied into a hexagonal net inside a layer by strong bonds, the layers are stacked by weak van der Waals force, and under a load they slide apart along the layers, so there is low friction without oil. That property is a hard requirement for a carbon brush —— a commutator is rubbed past tens to hundreds of segments every second, an added lubricant cannot keep up at all, and only the brush body can "feed" graphite itself. The other face of friction is filming: graphite smears a thin graphite film on the copper commutator, and together with the copper oxide film it forms a semi-conducting "patina", which steadies contact resistance and holds the spark down. So a new brush must be run in first to let the film grow; poor run-in means arcing and fast wear all along.

#### Current capacity of copper impregnation

The performance of a carbon brush is described by a pair of contradictory figures: contact drop small, wear rate low. Drop is the voltage loss between brush body and commutator, and multiplied by current it is heat; a large drop makes brush and commutator both hot. Metal impregnation (copper or silver) clearly lowers drop and raises current capacity, but the metal phase is worn away in friction and may leave metal transfer on the commutator, so wear is often faster. Pure graphite and electrographite have larger drop and smaller current capacity, but long life and a friendly commutator. Selection is finding a point on that line: high-current, low-voltage duty leans to metal graphite; continuous running with hard commutation leans to electrographite. All figures must be read together with spring pressure —— too little pressure arcs, too much wears fast.

#### The spark account of commutation

Commutation in a DC motor is "switching current from one coil to the next in an instant": switch it clean and there is no spark, switch it dirty and a spark jumps at the brush edge. Spark grade is the industry's qualitative ruler: from no spark, to slight, to marked, to dangerous, each grade worse; it is both the result of brush selection and an electrocardiogram of motor health —— a spark that suddenly grows on the same motor may be low brush pressure, an oval commutator or a mismatched brush grade. The harm of a spark is double: it burns the brush body and the commutator surface, and it makes electromagnetic interference. So the commutator is cleaned and dressed on schedule, and brushes are changed as a full set —— mixing new and old on one motor sends current to the low-resistance new brush and wears the whole set faster.

#### The four conditions of selection

A change of brush on the same motor can halve or double life, so selection watches four conditions. First is current density: the current shared over the brush contact area, each material has its own ceiling, and beyond it comes overheating and spark. Second is peripheral speed: the higher the speed, the harder the air film and the frictional heat between brush and commutator, and high-speed duty needs a dedicated high-speed brush. Third is environment: high altitude and thin air weaken regeneration of the oxide film, and damp heat, oil dirt and dust all change friction and conduction. Fourth is commutation difficulty: a motor with few segments, large inductance and hard load shocks needs a grade with better commutation. With the four fixed, find the balance between contact drop and wear rate; when changing grade, best to run a life test on the whole machine rather than read the paper figures alone.

### 使用场景

**什么时候用**

- DC motor commutators
- Wound-rotor motor slip rings
- Grounding slip rings and pantograph
- Vehicle starter motors and on-board DC motors —— short-time high current, mostly metal graphite
- Turbogenerator excitation slip rings and shaft grounding brushes —— high current, continuous running
- Small DC motors of power tools and home appliances —— large volume, where life and commutation noise count

**什么时候不用**

- Brushless motors —— electronic commutation has replaced the carbon brush
- Vacuum, dry or strongly oxidizing atmosphere —— graphite and oxide films are hard to keep up and wear speeds up clearly
- High-speed, high-current duty demanding maintenance-free running —— the brushed structure has a life limit, and a brushless scheme is preferred

### 容易混淆

- vs **flexible-graphite**：Flexible graphite is a sealing gasket (stops leaks), a carbon brush is sliding conduction (carries current) —— "sealing" and "conduction".
- vs **high-purity-graphite**：High-purity graphite is a thermal-field structural part (static), a carbon brush is a sliding friction part (dynamic wear) —— "static thermal field" and "dynamic sliding".
- vs **carbon slider (pantograph slider)**：Both are sliding conductive carbon blocks —— a carbon slider contacts the overhead contact wire at high speed under heavy impact and must resist arc, so its recipe leans to wear resistance and impact strength; a carbon brush contacts the commutator and slip ring and cares about filming and commutation. "High-speed current collection" and "commutation conduction" cannot swap recipes.

### 选择题

Why is a carbon brush "wear resistant and conductive"?
- A. A graphite-base sliding conductive part —— self-lubricating, wear resistant, arc resistant, the best partner for a commutator
- B. A carbon brush is a metal block
- C. A carbon brush does not wear well
- D. A carbon brush is only for lighting

答案: A

解析: Graphite layers slip and self-lubricate —— low friction coefficient and small wear; electrons conduct freely between layers —— metal impregnation (copper) raises current capacity, and both rely on the graphite structure.

### 接下来学什么

- [[flexible-graphite]] —— flexible graphite comparison
- [[high-purity-graphite]] —— high-purity graphite comparison

### 来源

- Industry consensus (as of 2026-11)
