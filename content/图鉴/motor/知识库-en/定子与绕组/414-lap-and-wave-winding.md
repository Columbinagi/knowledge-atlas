## 414. Lap and Wave Winding

- id: `lap-and-wave-winding`
- 主题: `t4`

### 你可能会说

> The coils are already in the slots — surely how the end turns chain into a circuit matters too? What differs between lap and wave, and when is each used?

### 是什么
A lap winding advances coil by coil like overlapping shingles with neighbors chained in sequence, allowing many parallel paths; a wave winding leaps about a pole pair each time and snakes around the bore, chaining in long series — lap favors parallel, wave favors series. It deserves a card of its own because the end topology fixes the ceiling on parallel paths, the jumper length and the available process route — three things a drawing cannot change later.

### 别名
Lap-type winding、Wave-type winding、Lap/wave connection、Winding connection topology

### 正文分点
#### Reading the end turns from above
Flip the end turns over and look: lap coils step sideways one at a time, each overlapping the last like roof shingles; wave coils jump roughly one pole pair before landing, circling the bore back beside their start like a wave running laps. The connection path is the only basis of the classification — nothing to do with layers per slot. One look settles it: a jumper between two neighbouring coil sides that spans only one slot pitch means lap; one that covers half a pole pitch or more before folding back means wave.

#### The lap account
Neighbours chain directly in series and parallel paths can be many: double-layer lap allows up to 2p paths, single-layer lap up to p (textbook result, p = pole pairs) — a 4-pole machine can run 4 paths, an 8-pole machine 8. More paths means less current per path and thinner wire or fewer strands in hand, so it suits "low voltage, high current" or designs that need balanced parallel paths; end leads are short and dense, insertion automation is mature. Round-wire automotive stators are almost all double-layer lap — the default answer.

#### The wave account
Each path is one long series string — many turns in a row — suited to "high voltage, low current"; inter-turn voltage distributes more evenly and end leads are few. A single wave winding has exactly 2 parallel paths (textbook result); going beyond that needs a multiplex wave, which AC stators almost never use — so its strength is standing tall: on machines at the 6 kV and 10 kV nominal system voltages (GB/T 156-2017, Table 3) each path carries many turns and only tens of amps, exactly what a long wave string is for. Wound-rotor induction motor rotors and doubly-fed wind turbine rotors also mostly use wave — rotor voltage is high, current low, one path to the end is simplest (common industry practice, varies by product). Hairpin wave windings are common in automotive drives: after the U-bars drop into slots, wave logic chains them into phases.

#### Common variants (typology)
Along two axes — path ceiling and jumper reach — the end topologies form a very small family:
- Single lap (double-layer lap): any path count from 1 to 2p, jumpers span one slot pitch; the round-wire stator default.
- Single wave: exactly 2 paths, jumpers span about one pole pitch and fold back; the usual answer for rotors and high-voltage low-current stators.
- Multiplex lap / multiplex wave: the classic DC armature pair, almost never on AC stators, only in special many-path cases.
- Hybrid (common in hairpins): adjacent coils on one layer first chain as lap coil groups, then wave jumpers string the groups into phases — an 8-pole 48-slot 8-layer hairpin design commonly runs A=2 with 8 sub-coil segments per path and 1 bridge connection (maker schemes, varies by product).
- Concentric single layer: a different end shape but only one layer in the slot; that belongs to [[single-layer-winding|Single-Layer Winding]].
Choice order: does the path ceiling suffice, does the jumper length eat the end space, then let the process (round wire / hairpin) settle it.

#### Dimension chain: jumper length and path resistance
End geometry is set by two chains — how far a jumper reaches and how many layers of jumpers stack. Take a frame with 200 mm stator OD, 48 slots and 8 poles (estimate, geometry varies): slot pitch = π×200/48 ≈ 13.1 mm, pole pitch = π×200/8 ≈ 78.5 mm. A lap jumper spans about one slot pitch; a wave jumper spans roughly a pole pitch and folds back, so one jumper differs by about 6 times in length. Longer jumpers raise end copper, DC resistance and end leakage reactance: a wave path therefore runs a higher resistance than a lap design with the same turns, while each wave path carries less current and spreads its hot spots. Axial end height is governed by stacking: lap jumpers pile layer on layer, and hairpin designs need twist height and weld-end clearance; a wave ring is a single turn but its outer diameter is larger than a lap end.

#### How to use the standards
- GB/T 2900.25-2008 Electrotechnical terminology — Rotating electrical machines: winding, path and pole pitch terms align with it; in a process document "one path" must not mean a parallel branch on one page and a series string on another.
- GB/T 1032-2023 Test methods for three-phase induction motors: DC resistance, the impulse-voltage turn-insulation test and the power-frequency withstand voltage test are all in it — whether the paths of a multi-path winding are balanced, and whether jumper insulation has broken down, is located by these three at the factory and in repair (test voltages and criteria per the standard's own clauses).
- GB/T 755-2025 Rotating electrical machines — Rating and performance: temperature-rise limits are graded by insulation class; if one path of a parallel set has a high contact resistance, the current crowds into the others and local temperature rise exceeds the limit first, so resistance and rise must be read together to close the loop.
- GB/T 156-2017 Standard voltages: the 3 kV, 6 kV and 10 kV nominal system voltages are in Table 3; why high-voltage machines favour long-string wave windings starts from this voltage-class line.

#### Failure and field criteria
The classic lap failure is "one path lost": a poorly brazed parallel-path joint, a loose lug or one broken strand pushes the remaining paths to carry everything — under load the phase currents unbalance, local overheating and torque ripple appear, while no-load looks nearly fine. Wave is a long string: one turn-to-turn short cuts a section of a whole path, showing as clearly high no-load current, an impulse-test waveform off the reference, and a hot spot at the matching end position. Both topologies share the weak point of phase-to-phase short at the end jumpers — wave jumpers must cross the neighbouring phase belt, so once inter-layer insulation wears through, the jumper burns first and the coils follow.
Field criteria, cheapest first: (1) three-phase DC resistance unbalance above ±5% (shop rule; GB/T 1032-2023 specifies the measurement method but no universal limit, and limits vary by maker) points at the paths; (2) an impulse waveform unlike the reference machine means a turn or path short already exists; (3) power-frequency withstand voltage breakdown locates the phase; (4) open the ends and read the wear marks on jumper insulation and the colour of the joints — lap at the parallel joints, wave at the jumper ring — and only a matching location confirms the diagnosis. The general failure chain and its three starting points belong to [[winding-failure-modes|Winding Failure Modes]].

#### How to choose
Judging order: first the voltage-current recipe, then the hairpin process (hairpins naturally pair with wave), finally check path balance and lead routing. Paths and turns interplay is detailed in [[wire-gauge-and-parallel-paths|Wire Gauge and Parallel Paths]].

Boundary: this card only covers how coils are joined into branches at the ends. Layers per slot belong to [[double-layer-winding]], branch count versus turns belongs to [[wire-gauge-and-parallel-paths]], and the hairpin form itself belongs to [[hairpin-winding|Hairpin Winding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Stator end turns in end-view projection (sight line along the shaft): lap winding links adjacent coil sides with short jumpers; wave winding skips two coil sides before dropping back, and one long arc returns to the start">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="33" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="65" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="97" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="129" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="161" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M40 76 C40 60 72 60 72 76" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M72 76 C72 60 104 60 104 76" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M104 76 C104 60 136 60 136 76" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M136 76 C136 60 168 60 168 76" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="215" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="247" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="279" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="311" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="343" y="76" width="14" height="40" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M222 76 C222 44 286 44 286 76" fill="none" stroke="var(--purple)" stroke-width="2.2"/>
    <path d="M286 76 C286 44 350 44 350 76" fill="none" stroke="var(--purple)" stroke-width="2.2"/>
    <path d="M350 116 C350 140 222 140 222 116" fill="none" stroke="var(--purple)" stroke-width="2.2"/>
    <text x="104" y="24" text-anchor="middle" fill="var(--text)">Lap</text>
    <text x="286" y="24" text-anchor="middle" fill="var(--text)">Wave</text>
    <text x="88" y="46" text-anchor="middle" font-size="12" fill="var(--text-2)">Jumpers</text>
    <line x1="88" y1="50" x2="88" y2="63" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="40" y="190" text-anchor="middle" font-size="12" fill="var(--text-2)">Coil side</text>
    <line x1="40" y1="176" x2="40" y2="117" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">End-view schematic: squares = coil sides, arcs = jumpers</text>
    <line x1="200" y1="20" x2="200" y2="200" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Lap links neighbours; wave skips ahead and loops back

### 使用场景
**什么时候用**
- Reading a winding layout or end-turn photo to identify lap vs wave
- Understanding why hairpin proposals pair with wave connections
- Grounding the connection choice in voltage-current matching

**什么时候不用**
- Deciding layers per slot — that is the single/double-layer question
- Computing path counts and turns — the wire-gauge and paths card
- Choosing the slot-pole pairing itself — that card

### 主线位置
当前: 3
标题: 拆解部件
说明: Two topologies for chaining coils into a circuit: parallel-friendly and series-friendly

1. Read the end path —— lap steps neighbor by neighbor; wave leaps a pole pair
2. Keep each strength —— lap hosts many parallel paths; wave strings many turns
3. Match to voltage-current —— low voltage big current: many paths; high voltage small current: series
4. Tie to process —— round wire defaults to lap; hairpins pair with wave

### 容易混淆
- vs **Single/double layer**：that is slot layout (layers); lap/wave is the end-connection topology, and both can sit on double layer.
- vs **Concentrated/distributed**：that says where coils are wound and how far they spread; connection topology is another axis, freely combinable.
- vs **Parallel paths**：path count is a circuit quantity; lap makes many paths easy, but path count does not define the winding type.

### 选择题
After hairpins drop into an automotive stator, which connection logic chains the U-bars into phases?
- A. Tooth-wrapped concentrated chaining
- B. Wave logic, leaping across poles in series
- C. Single-layer concentric nesting
- D. Each slot independent with no connection
答案: B
解析: With bars inserted straight, wave logic chains them across poles into phase paths — the mainstream hairpin pattern; A mismatches the process, and C and D form no circuit.

### 接下来学什么
- [[wire-gauge-and-parallel-paths]] —— how paths, turns and wire gauge interact
- [[hairpin-winding]] —— wave connection in its hairpin form

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.2 and Sec. 4.3 on winding connections: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 7 on choosing wave versus lap connections: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (winding, path, pole pitch terms)
- GB/T 1032-2023 Test Methods for Three-Phase Induction Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (DC resistance, impulse-voltage turn-insulation test, power-frequency withstand voltage test)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (temperature-rise limits graded by insulation class)
- GB/T 156-2017 Standard Voltages, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017 (Table 3 includes 3 kV, 6 kV, 10 kV nominal system voltages)
