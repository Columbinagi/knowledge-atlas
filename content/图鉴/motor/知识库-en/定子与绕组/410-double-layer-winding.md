## 410. Double-Layer Winding

- id: `double-layer-winding`
- 主题: `t4`
- 英文名: Double-Layer Winding

### 你可能会说

> Tearing down a stator I found two coil sides stacked in every slot with a sheet of paper between them — why arrange it this way?

### 是什么
A double-layer winding puts two coil sides in every slot (an upper and a lower, belonging to different coils) with inter-layer insulation between — the mainstream form of modern distributed windings, traded for tidy end turns and free pitch. Why split one slot into two layers at all? Because in a single-layer winding each slot can only belong to one phase and the coil span is locked by the end-turn connection pattern; once the slot is halved and the two halves are given to different coils, both pitch and phase-belt allocation become adjustable design quantities.

### 别名
Double-layer lap winding、Two-layer winding、Double-layer slot layout、Two-layer insertion

### 正文分点

#### What you see on teardown
Every slot cross-section shows two bundles of conductors, one above the other, separated by a sheet of inter-layer insulation paper or film; the upper and lower layers of the same slot belong to two different coils. The cavity wall carries a slot liner (insulation to earth), the slot opening is closed by a wedge, and an insertion clearance is left between conductors and wall. The end turns are the signature you can spot at a glance: the upper and lower coil sides lean out left and right as two stacked "baskets", with end-turn inter-layer insulation and lacing between them. Whether a slot is double-layer is judged by the presence of inter-layer insulation and two independent coil sides inside the slot — not by the look of the end turns, since a laced single-layer end turn can also appear as two layers.

#### Why it became mainstream
Five reasons stack up. First, tidy end turns: the two layers are arranged separately with a consistent end-turn cross-section, so one forming tool repeats and automatic insertion machines can grip the coils. Second, free pitch: a single-layer winding has its span locked by the end-turn connection pattern (concentric, chain or crossed), whereas a double layer places two half-coils per slot and the span may be any whole number of slots — short pitch for harmonic cutting is always available (see [[coil-pitch|Coil Pitch]]). Third, free phase-belt allocation: the upper and lower layers may belong to two adjacent phases, putting the phase-belt boundary inside the slot — the precondition for keeping a tidy 60-degree phase belt when q is fractional. Fourth, symmetry: both layers of every slot are structurally alike, so branch turns and resistance are easy to balance. Fifth, cooling and mechanics: conductors sit against both slot walls and the two end-turn layers are supported separately, giving a short heat path and better resistance to electromagnetic vibration.

#### Where the cost is logged
- The slot's net area loses a slice to inter-layer insulation (typically 0.2–0.5 mm thick, depending on voltage class and insulation system), plus the slot liner and insertion clearance; slot fill ends up lower than single layer (the numbers live in [[slot-fill-factor|Slot Fill Factor]]).
- Insertion gains a "layer-flipping" or "held-back side" step: the lower coil side goes to the slot bottom first, the inter-layer sheet is laid, then the upper side is pressed in — more labour and equipment, and hand insertion easily bruises the lower layer's insulation.
- End-turn height grows: two coil sides stacked raise both the radial and the axial envelope of the end turns, so the frame bore and end-bell space must be rechecked (forming belongs to [[end-turns-and-forming]]).
- Inter-layer voltage: when the two layers belong to different phases the sheet sees close to the phase-to-phase voltage, so it must be designed for phase-to-phase rather than phase-to-earth voltage (insulation arrangement belongs to [[slot-and-phase-insulation]]).
- Small, cost-sensitive motors with loose waveform demands still often choose single layer to save process steps.

#### What "upper and lower sides may belong to different phases" means
A single-layer slot holds one coil side and belongs to one phase only, so a phase belt can only be a whole number of slots wide; a double layer lets the upper side of one slot belong to phase A and the lower side to phase B, which effectively places the phase-belt boundary in the middle of the slot. That half-slot degree of freedom is the precondition for keeping a tidy 60-degree phase belt when q is a half-integer or fractional, and the reason fractional-slot concentrated windings widely use a double-layer (or equivalent) layout: by offsetting the two layers, the slot number need not be divisible by the phase number for a symmetric three-phase MMF. The price is the inter-layer voltage and the more complex end-turn connections noted above — the freedom is not free.

#### Relation to hairpin and wave windings
Hairpin (rectangular wire) windings are almost always double-layer: rectangular conductors are inserted layer by layer from the slot bottom, so the layer count is their natural structure, and the common 2-, 4- and 6-layer hairpins are extensions of the same idea; wave connections are also built on a two-layer layout (see [[hairpin-winding|Hairpin Winding]] and [[lap-and-wave-winding|Lap and Wave Winding]]). Hairpins amplify the double-layer fill advantage: rectangular conductors pack against the wall with little inter-layer void, so copper area per slot is far higher than a round-wire double layer (the numbers belong to [[slot-fill-factor]] and the hairpin card).

#### Dimension chain: slot depth and width split between two layers
Slot depth h is roughly "height of both coil sides + inter-layer insulation + two slot liners + wedge + insertion allowance", and slot width b is roughly "coil-side width + two slot liners + insertion clearance". Once slot shape and fill are fixed (see [[stator-slots-and-teeth|Stator Slots and Teeth]] and [[slot-fill-factor]]), the double layer takes 0.2–0.5 mm of usable height per layer for insulation (typical value, varying with voltage class and insulation system): if the depth is short, wire gauge or fill must drop, and that lands on copper loss and temperature rise. The end turns behave the same way — two stacked layers add about one coil-side height radially, so the frame bore, end bells and axial length all move with it: change one link of this chain and three others need rechecking.

#### Common variants (typology)
- Double-layer lap: the most common form, two layers per slot, span freely chosen; used across industrial and permanent-magnet machines.
- Double-layer wave: common in large and high-voltage machines, fewer end-turn crossings and simpler connections, but pitch and pole-number combinations are constrained.
- Double-layer concentrated winding (one coil per tooth): the fractional-slot mainstream for traction and servo drives; the two layers usually belong to adjacent phases and the end turns are the shortest.
- Single/double mixed: some slots hold one layer, others two, used to fit phase belts or save copper at odd slot numbers or special q; the process and connection diagram get complicated, so it appears only in specific small or special machines.
- Multi-layer hairpins (4 or 6 layers): a layer-count variant, an extension of the double-layer idea; winding factor and circulating-current issues are counted separately (see the hairpin card).

#### How to use the standards
- Terminology: GB/T 2900.25-2008《电工术语 旋转电机》 defines winding, coil and layer terms, so drawings and process documents use one vocabulary and "double layer" is not misread as "two parallel paths".
- Insulation heat resistance: inter-layer and slot insulation are part of the insulation system, classed A/E/B/F/H per GB/T 11021-2014《电气绝缘 耐热性和表示方法》; the inter-layer sheet's class must not be lower than the winding's overall class (class choice belongs to [[insulation-class]]).
- Test verification: the impulse-voltage inter-turn test and the power-frequency withstand test of GB/T 1032-2023《三相异步电动机试验方法》 verify that insertion and layer flipping did not bruise the inter-layer insulation; random-wound windings use the impulse comparison of GB/T 22719.1-2008《交流低压电机散嵌绕组匝间绝缘 第1部分：试验方法》 (rated voltage 1140 V and below).
- Safety: GB/T 14711-2025《中小型旋转电机通用安全要求》 sets general safety requirements on withstand voltage, insulation resistance and temperature rise; the higher inter-layer voltage of a double layer must pass these tests.
- No public clause found: the standards do not fix a single thickness for inter-layer insulation — the thickness follows the insulation-system evaluation and the manufacturer's process (typically 0.2–0.5 mm). Do not turn a catalogue number into a standard requirement.

#### Failure modes and field criteria
- Inter-layer breakdown: with different phases in the two layers the sheet sees close to phase-to-phase voltage, so a scratched lower layer breaks down inside the slot first and shows as a phase-to-phase or phase-to-earth short. Criteria: the power-frequency withstand leakage current jumps, insulation resistance falls, and the three-phase impulse waveforms no longer match; on teardown the breakdown point lies between the layers inside the slot rather than at the end turns — that is how it is told apart from end-turn wear.
- Crushed lower layer during flipping: the layer-flipping step dents the lower coil side; nothing shows early, and an inter-turn short develops after some running. Criteria: the impulse comparison on a new machine shows mismatched three-phase waveforms (per GB/T 22719.1-2008), and the lower layer's insulation shows dents or breaks on teardown.
- End-turn inter-layer or phase-to-phase short: where the two end-turn layers cross, loose lacing or poor impregnation lets vibration rub through the insulation and short two phases. Criteria: burning marks at the end turns, low insulation resistance, elevated vibration; the fault sits at the end turns, the opposite of an in-slot inter-layer breakdown.
- Thin slot liner from over-filling: a double layer eats more slot area, so a small slot forces the liner to be squeezed; the earth insulation thins and breaks down during the withstand test or in service. Criteria: breakdown at the slot opening or slot bottom during the withstand test, and a creased, thinned, whitened liner on teardown.
- Field warning: end turns that look "two layers" do not prove a double-layer winding — a laced single-layer end turn can stack into two layers too; the correct criterion is inter-layer insulation plus two independent coil sides inside the slot, or the connection diagram and the insertion process card.

Boundary: this card only covers how many layers sit in each slot. Short-pitch harmonic cutting belongs to [[coil-pitch]], inter-layer insulation material and thickness to [[slot-and-phase-insulation]], slot fill and slot shape to [[slot-fill-factor]] and [[stator-slots-and-teeth|Stator Slots and Teeth]], end-turn forming to [[end-turns-and-forming]], hairpin layer counts to [[hairpin-winding]], and the single-layer comparison to [[single-layer-winding]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section (radial section) of a double-layer winding stator slot: upper and lower coil sides in one slot belong to two different coils, with layer insulation between them and a slot liner on the cavity wall, teeth and yoke outside; the iron core carries 45-degree hatching and the coils reverse hatching to separate adjacent parts, cavity left blank, schematic not to scale">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="40" y="170" width="320" height="30" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="100" y="68" width="22" height="102" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="258" y="68" width="22" height="102" fill="var(--gray-5)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <g stroke="var(--gray-4)" stroke-width="1">
      <line x1="40" y1="182" x2="52" y2="170"/>
      <line x1="40" y1="194" x2="64" y2="170"/>
      <line x1="46" y1="200" x2="76" y2="170"/>
      <line x1="58" y1="200" x2="88" y2="170"/>
      <line x1="70" y1="200" x2="100" y2="170"/>
      <line x1="82" y1="200" x2="112" y2="170"/>
      <line x1="94" y1="200" x2="124" y2="170"/>
      <line x1="106" y1="200" x2="136" y2="170"/>
      <line x1="118" y1="200" x2="148" y2="170"/>
      <line x1="130" y1="200" x2="160" y2="170"/>
      <line x1="142" y1="200" x2="172" y2="170"/>
      <line x1="154" y1="200" x2="184" y2="170"/>
      <line x1="166" y1="200" x2="196" y2="170"/>
      <line x1="178" y1="200" x2="208" y2="170"/>
      <line x1="190" y1="200" x2="220" y2="170"/>
      <line x1="202" y1="200" x2="232" y2="170"/>
      <line x1="214" y1="200" x2="244" y2="170"/>
      <line x1="226" y1="200" x2="256" y2="170"/>
      <line x1="238" y1="200" x2="268" y2="170"/>
      <line x1="250" y1="200" x2="280" y2="170"/>
      <line x1="262" y1="200" x2="292" y2="170"/>
      <line x1="274" y1="200" x2="304" y2="170"/>
      <line x1="286" y1="200" x2="316" y2="170"/>
      <line x1="298" y1="200" x2="328" y2="170"/>
      <line x1="310" y1="200" x2="340" y2="170"/>
      <line x1="322" y1="200" x2="352" y2="170"/>
      <line x1="334" y1="200" x2="360" y2="174"/>
      <line x1="346" y1="200" x2="360" y2="186"/>
      <line x1="358" y1="200" x2="360" y2="198"/>
      <line x1="100" y1="80" x2="112" y2="68"/>
      <line x1="100" y1="92" x2="122" y2="70"/>
      <line x1="100" y1="104" x2="122" y2="82"/>
      <line x1="100" y1="116" x2="122" y2="94"/>
      <line x1="100" y1="128" x2="122" y2="106"/>
      <line x1="100" y1="140" x2="122" y2="118"/>
      <line x1="100" y1="152" x2="122" y2="130"/>
      <line x1="100" y1="164" x2="122" y2="142"/>
      <line x1="106" y1="170" x2="122" y2="154"/>
      <line x1="118" y1="170" x2="122" y2="166"/>
      <line x1="258" y1="80" x2="270" y2="68"/>
      <line x1="258" y1="92" x2="280" y2="70"/>
      <line x1="258" y1="104" x2="280" y2="82"/>
      <line x1="258" y1="116" x2="280" y2="94"/>
      <line x1="258" y1="128" x2="280" y2="106"/>
      <line x1="258" y1="140" x2="280" y2="118"/>
      <line x1="258" y1="152" x2="280" y2="130"/>
      <line x1="258" y1="164" x2="280" y2="142"/>
      <line x1="264" y1="170" x2="280" y2="154"/>
      <line x1="276" y1="170" x2="280" y2="166"/>
    </g>
    <path d="M122 68 V166 H258 V68" fill="none" stroke="var(--orange)" stroke-width="3"/>
    <rect x="128" y="76" width="124" height="38" fill="var(--brand)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="126" y="116" width="128" height="14" fill="var(--orange)" fill-opacity="0.45"/>
    <rect x="128" y="132" width="124" height="32" fill="var(--purple)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <g stroke="var(--on-brand)" stroke-width="1" stroke-opacity="0.45">
      <line x1="128" y1="104" x2="138" y2="114"/>
      <line x1="128" y1="94" x2="148" y2="114"/>
      <line x1="128" y1="84" x2="158" y2="114"/>
      <line x1="130" y1="76" x2="168" y2="114"/>
      <line x1="140" y1="76" x2="178" y2="114"/>
      <line x1="150" y1="76" x2="188" y2="114"/>
      <line x1="160" y1="76" x2="198" y2="114"/>
      <line x1="170" y1="76" x2="208" y2="114"/>
      <line x1="180" y1="76" x2="218" y2="114"/>
      <line x1="190" y1="76" x2="228" y2="114"/>
      <line x1="200" y1="76" x2="238" y2="114"/>
      <line x1="210" y1="76" x2="248" y2="114"/>
      <line x1="220" y1="76" x2="252" y2="108"/>
      <line x1="230" y1="76" x2="252" y2="98"/>
      <line x1="240" y1="76" x2="252" y2="88"/>
      <line x1="250" y1="76" x2="252" y2="78"/>
      <line x1="128" y1="154" x2="138" y2="164"/>
      <line x1="128" y1="144" x2="148" y2="164"/>
      <line x1="128" y1="134" x2="158" y2="164"/>
      <line x1="136" y1="132" x2="168" y2="164"/>
      <line x1="146" y1="132" x2="178" y2="164"/>
      <line x1="156" y1="132" x2="188" y2="164"/>
      <line x1="166" y1="132" x2="198" y2="164"/>
      <line x1="176" y1="132" x2="208" y2="164"/>
      <line x1="186" y1="132" x2="218" y2="164"/>
      <line x1="196" y1="132" x2="228" y2="164"/>
      <line x1="206" y1="132" x2="238" y2="164"/>
      <line x1="216" y1="132" x2="248" y2="164"/>
      <line x1="226" y1="132" x2="252" y2="158"/>
      <line x1="236" y1="132" x2="252" y2="148"/>
      <line x1="246" y1="132" x2="252" y2="138"/>
    </g>
    <g stroke="var(--gray-5)" stroke-width="1.2">
      <line x1="58" y1="34" x2="122" y2="68"/>
      <line x1="150" y1="36" x2="150" y2="76"/>
      <line x1="292" y1="114" x2="252" y2="122"/>
      <line x1="292" y1="146" x2="250" y2="148"/>
      <line x1="298" y1="82" x2="272" y2="86"/>
      <line x1="34" y1="212" x2="52" y2="196"/>
    </g>
    <text x="16" y="30" font-size="12" fill="var(--text-2)">Slot liner</text>
    <text x="150" y="32" text-anchor="middle" font-size="13" fill="var(--text)">Upper coil</text>
    <text x="300" y="86" font-size="13" fill="var(--text)">Tooth</text>
    <text x="398" y="120" text-anchor="end" font-size="13" fill="var(--text)">Layer insulation</text>
    <text x="398" y="150" text-anchor="end" font-size="13" fill="var(--text)">Lower coil</text>
    <text x="16" y="214" font-size="13" fill="var(--text)">Yoke</text>
  </g>
</svg>
```

### 一句话
Two coils share one slot, split by layer insulation

### 使用场景
**什么时候用**
- Evaluating a distributed-winding proposal and whether double layer justifies its process cost
- Discussing short pitch and harmonic suppression, confirming the precondition
- Interfacing with a hairpin proposal and seeing why hairpins are naturally double-layer
- Judging on teardown whether a slot is single- or double-layer, and telling an in-slot inter-layer breakdown from an end-turn short

**什么时候不用**
- Small, cost-sensitive motors with loose waveform demands — check the single-layer card first
- You need the numeric slot-fill loss — the fill-factor card
- End-turn forming and fixing details — the end-turns card

### 主线位置
当前: 3
标题: 拆解部件
说明: Two layers per slot: the default answer of modern distributed windings

1. See the two layers —— two bundles per slot with insulation between
2. Keep three gains —— tidy ends, free pitch, easy balance
3. Keep two costs —— fill factor gives way, one more insertion step
4. Link to hairpins —— hairpin windings are naturally double-layer

### 容易混淆
- vs **Single-layer winding**：single layer has one side per slot, no inter-layer sheet, higher fill but locked pitch; double layer is the opposite.
- vs **Distributed winding**：distributed describes coils spread over slots; double layer describes layers within a slot. Distributed is usually realized double-layer, but they are not the same thing.
- vs **Lap/wave winding**：that is the connection topology between coils; double layer is slot layout, and either lap or wave can sit on it.
- vs **Two parallel paths**："double layer" counts layers inside a slot; "two paths" counts parallel branches. The two are often mixed up in shop-floor talk.

### 选择题
Changing the same core from single-layer to double-layer winding, which is NOT a necessary consequence?
- A. Inter-layer insulation takes slot area, fill factor drops
- B. Pitch becomes freely selectable for short-pitch harmonic control
- C. End turns arrange more regularly, friendlier to automatic insertion
- D. Conductors per slot must double
答案: D
解析: Double layer is a layout choice; conductors per slot follow turns and parallel design, not necessarily doubled. A, B and C are its typical traits.

### 接下来学什么
- [[single-layer-winding]] —— see side by side what is saved and what is lost
- [[coil-pitch]] —— double layer frees pitch, which is what makes short pitch usable

### 来源

- 《电机学》Electrical Machinery, 5th ed., Ch. 4 "Common Problems of AC Machine Theory", Sec. 4.2 "Three-phase double-layer windings": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. 1997 (2016 reprint), Ch. 6 on winding forms and slot arrangement: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008《电工术语 旋转电机》Electrotechnical terminology — Rotating machines: National Rotating Machinery Standardization Technical Committee; General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2008 (terms for winding, coil, layer)
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical insulation — Thermal endurance and designation: AQSIQ / SAC, 2014 (classes A/E/B/F/H)
- GB/T 1032-2023《三相异步电动机试验方法》Test methods for three-phase induction motors: SAMR / SAC, 2023 (impulse inter-turn test, power-frequency withstand test)
- GB/T 22719.1-2008《交流低压电机散嵌绕组匝间绝缘 第1部分：试验方法》Inter-turn insulation of random-wound AC low-voltage machines, Part 1 — Test methods: AQSIQ / SAC, 2008 (rated voltage 1140 V and below)
- GB/T 14711-2025《中小型旋转电机通用安全要求》General safety requirements for small and medium rotating machines: AQSIQ / SAC, 2013
