## 706. Tempering

- id: `tempering`
- 主题: `t7`

### 你可能会说

> Fresh from the quench it is too brittle to touch — temper the tension out.

### 是什么
Tempering heats quenched steel below the transformation point and soaks it, letting supersaturated martensite decompose and stabilize — it "tunes" the hardness the quench gave: brittleness down, toughness out, internal stress released.

The quench only hardens the steel; the temper decides whether it is usable: one steel, a single temper-temperature step apart, may come out as a tool's hardness, a spring's elasticity or a structural part's toughness — which is why drawings almost always write "quench + temper" as one pair.

### 别名
Tempering treatment、Drawing (the traditional term)、Temper stabilization

### 正文分点

#### Principle
As-quenched martensite is "a supersaturated solid solution of carbon + huge internal stress" — unstable and brittle. Tempering (below the transformation point) precipitates carbon as fine carbides (martensite decomposition), releases lattice distortion and relaxes stress — hardness falls, toughness rises. Temper temperature is the "hardness-toughness" dial: low-temperature tempering (hardness mostly kept, stress released), medium-temperature (peak elastic limit — spring steels), high-temperature (tough with moderate strength, the most balanced — quench and temper). "Tempering is quenching's after-sales service" — a quenched part without tempering is a hazard.

At the atomic scale, tempering does three things: it pulls the supersaturated carbon out as carbides, it lets the lattice distortion and internal stress left by the fast quench relax, and it moves the structure from a metastable state toward stability. How far it gets is set by temperature — the higher, the coarser the carbides, the more complete the matrix recovery, the more hardness falls and the more toughness returns.

#### Four stages: how the structure changes during tempering
Tempering falls roughly into four stages (temperatures are typical magnitudes, shifting with grade and carbon content): around 80–200 °C, carbon atoms cluster over short distances and very fine transition carbides precipitate — hardness barely drops, internal stress starts to release; around 200–300 °C, retained austenite transforms, and the volume change is a source of dimensional drift in precision parts; around 250–400 °C, transition carbides convert to cementite and coarsen slightly — hardness falls noticeably, and the first type of temper embrittlement also lies in this window; above about 400 °C, carbides spheroidize and grow while the matrix recovers or even recrystallizes — hardness keeps falling and toughness climbs clearly.

Tempered structures carry three conventional names by temperature tier: tempered martensite (low temperature — hard and wear-resistant), tempered troostite (medium — good elasticity), and tempered sorbite (high — strong and tough at once). The same steel run through different tiers changes in properties and dimensional stability together — that is the metallurgical basis of "the temper decides the character".

#### What it makes
Finalizing quenched parts' properties: tools tempered low (hardness kept, brittle fracture guarded — HRC 58 and up preserved), springs tempered medium (elastic limit and relaxation resistance), Q&T parts tempered high (combined mechanicals — the standard fate of shafts and gears), gauges stabilized (low temperature, long time — against dimensional drift). Results: hardness down as needed, toughness way up, stresses gone, structure stable (dimensional stability). "Tempering decides the part's character" — the same steel at different temper temperatures is a different part.

On cars and e-drive parts: reduction-gear teeth, carburized and quenched, are tempered low to keep surface hardness and drain residual stress at the tooth root; motor shafts, connecting rods and high-strength bolts go through Q&T for combined mechanicals; suspension springs are tempered medium for elastic limit and resistance to relaxation; dies and tools are tempered low to guard against edge chipping; gauges and precision bearing parts get low-temperature, long-time tempering for dimensional stabilization.

#### How hardness and toughness move with temperature
Read three curves together. Hardness falls monotonically as temper temperature rises (secondary-hardening steels excepted): for fine hardness adjustment the low range is very temperature-sensitive while the high range is sluggish. Toughness generally rises with temperature but not steadily: there is a dip around 250–400 °C and another around 450–650 °C; the hardness curve hides them — only an impact test shows them. Elastic limit and yield ratio peak in the medium range, which is exactly what spring steels want.

So the order for choosing a temperature is: look the temper curve up from the drawing's hardness or strength to set the temperature, check whether it lands in an embrittlement window and whether impact is enough, then set soak time from the section.

#### Temper embrittlement is its professional trap
Certain alloy steels held in specific temper ranges suffer anomalous toughness loss (temper embrittlement — the high-temperature slow-cool kind is especially stealthy): countermeasures are avoiding the embrittlement range, fast cooling after tempering (water or oil out of the furnace), molybdenum additions. "Hotter is not better" — the embrittlement range gives tempering a "dodge the window" discipline, which is why alloy-steel handbooks carry temper parameter tables.

Type I (low-temperature temper embrittlement, around 250–400 °C, irreversible): linked to carbide precipitation along grain or lath boundaries; once it happens, re-tempering will not undo it, so the only route is to dodge the window — and that window sits right on the medium-temper range, so spring steels have to choose their temperature around it.

Type II (high-temperature temper embrittlement, around 450–650 °C, reversible): alloy steels containing nickel, chromium or manganese, held in the window and then slow-cooled, let impurities such as phosphorus, tin, antimony and arsenic segregate to grain boundaries, and impact toughness drops sharply. Countermeasures are dodging the window, fast cooling after tempering (water or oil), and molybdenum additions to suppress segregation; reheat-and-fast-cool restores it, but the new stress that fast cooling puts into heavy sections must be weighed against distortion risk.

One more phenomenon easily confused: blue brittleness (around 250–350 °C, typical magnitude) — carbon steel loaded in this range shows tensile strength rising while ductility and toughness fall, and the oxide tint turns blue: a form of strain aging.

#### Secondary hardening and retained austenite
High-alloy steels break the "hotter is softer" rule: high-speed steels and some die steels tempered around 500–600 °C precipitate alloy carbides in a fine dispersion, so hardness rises instead of falling — secondary hardening. Such steels therefore need 2–3 tempering cycles: each cooling step lets part of the retained austenite transform, and the next temper stabilizes the newly precipitated carbides, so hardness climbs cycle by cycle and retained austenite falls. Deep cryogenic treatment between the quench and the temper exists to push that retained austenite to transform as well ([[cryogenic-treatment]]).

#### Temper parameters, loading and cooling
Temper result is a function of temperature and time, but temperature weighs far more than time: temperature decides what precipitates and how coarse it gets, time only decides how far it proceeds; the softening that a dozen degrees of extra temperature brings often needs a multiple of soak time to match. So temperature control accuracy and furnace uniformity matter more than the timer. Soak time is estimated from the effective section after reaching temperature: about half an hour for thin small parts, about one hour per 25 mm for heavy sections (a process-experience magnitude, corrected for grade and load) — the furnace reading "at temperature" does not mean the part is.

Load parts on spacers with gaps, never stacked; thin-walled slender parts go in fixtures to hold shape; clean off quench oil and salt residue before tempering, or the surface cokes and hardness turns uneven. Tempering in air oxidizes and decarburizes — critical parts use protective atmosphere or vacuum. Cooling depends on grade: air for ordinary parts; fast cooling for steels prone to Type II embrittlement, with a low-temperature stress relief afterwards for precision parts.

#### Typical defects and how to spot them
Hardness high: temper too cool or too short (raise temperature or soak). Hardness low: temperature too high (cannot come back — requench). Under-tempered cracking (stress not fully released). Temper embrittlement: abnormally low impact toughness (metallography + impact tests — fast cool or dodge the range). Oxide colors and distortion: tempering medium and loading issues. Tempering acceptance is the double check "hardness + toughness (impact)" — hardness alone misses embrittlement.

A few more high-frequency field notes: a low hardness reading first raises suspicion of surface decarburization — grind off the decarburized layer before testing (typically 0.2–0.5 mm, set by the process); a wide hardness spread in one batch points first to furnace uniformity and load density; an under-tempered part may crack later while sitting in storage, and large-section high-carbon steels are the most dangerous; hardness passing while impact is abnormally low is the classic face of temper embrittlement — only an impact test settles it.

#### Acceptance and criteria
The acceptance language for tempered parts is the double check "hardness + toughness", plus metallography and dimensions on important parts. Pick the hardness scale from the drawing: HRC for through-hardened parts, HV/HRA or Leeb for thin parts and surface-hardened layers; grind off the decarburized layer, stay off edges, average the specified number of readings; hardness converted to strength is for reference only, no substitute for mechanical testing. Toughness follows the specification's impact test, with sampling direction and location per grade where embrittlement is a concern. Metallography grades the tempered structure, carbide morphology and grain-boundary precipitation.

#### Boundary statement
This card covers only the tempering of hardened steel: temperature tiers, structural evolution, embrittlement windows, parameters and acceptance. Quenching and martensite formation belong to [[quenching]]; the quench-plus-high-temper combination belongs to [[quench-and-temper]]; stress relief for unquenched parts belongs to [[stress-relief-annealing]]; precipitation strengthening of aluminium alloys and the like belongs to [[age-hardening]]; bainitic isothermal transformation belongs to [[isothermal-quenching]]; cryogenic treatment of retained austenite belongs to [[cryogenic-treatment]]; vacuum furnace processes belong to [[vacuum-heat-treatment]].

The word itself needs care too: shop-floor talk sometimes uses "tempering" loosely for any heat-and-slow-cool operation of the annealing family; in engineering context it means specifically the temper of hardened martensite, with "drawing" as the older synonym. First confirm the part really was quenched — if not, look up the annealing card.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Tempering cycle: the quenched part heated below the transformation temperature and soaked, martensite stabilizing, then air cooled">
  <line x1="60" y1="40" x2="60" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="192" x2="372" y2="192" stroke="var(--text-2)" stroke-width="1.5"/>
  <line x1="60" y1="80" x2="370" y2="80" stroke="var(--red)" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
  <path d="M74 184 C96 130 116 112 142 110 L236 108 C266 126 296 160 340 184" fill="none" stroke="var(--brand)" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="188" cy="109" r="4" fill="var(--orange)"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="46" y="32">Temp</text>
    <text font-size="12" x="352" y="208">Time</text>
    <text font-size="12" x="288" y="76">Never crossed</text>
    <text font-size="12" x="106" y="94">In low · soak (below it)</text>
    <text font-size="12" x="240" y="150">Air cool out</text>
    <text font-size="12" x="10.6" y="221.4">Low sheds stress, medium tunes springs, high buys toughness</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="110" y1="64" x2="130" y2="68"/>
    <line x1="268" y1="158" x2="282" y2="150"/>
  </g>
</svg>
```

### 一句话
Heated below the transformation point, martensite settles — brittleness out, toughness back, a tier of hardness traded for reliability.

### 使用场景
**什么时候用**
- Post-treatment of every quenched part (hard discipline: temper promptly after quenching)
- Tools, dies and bearings that must be "hard without chipping" (low-temperature temper)
- Springs needing elastic limit and relaxation resistance (medium-temperature temper)
- Shafts, gears, connecting rods and high-strength bolts needing balanced strength and toughness (Q&T = high-temperature temper)
- Carburized and induction-hardened surface-hardened parts, tempered low after the quench
- Dimensional stabilization of gauges and precision bearing parts (low-temperature, long-time temper)

**什么时候不用**
- Material never quenched (tempering is quenching's downstream; use stress relief annealing for stress)
- Austempered bainitic parts (generally not tempered; at most a low-temperature stress relief)
- Non-ferrous materials such as aluminium and copper alloys (precipitation strengthening goes by aging, not tempering)
- Blanks only wanted soft for machining (annealing or normalizing fits better)

### 主线位置
当前: 1
标题: Tempering flow
说明: Temper promptly after quenching; temperature sets the character

1. Into the furnace promptly —— no waiting after the quench, temper directly
2. Heat and soak —— temperature domain chosen for target hardness
3. Through-heat —— full soak, uniform properties
4. Cool out —— fast or air per the steel (guarding temper embrittlement)
5. Inspect —— hardness + impact toughness double check

### 容易混淆
- vs **Quenching**：making hard vs tuning it — quenching yields hard brittle martensite; tempering releases stress and buys toughness (hardness down controllably); "the quench is the raw material, the temper the finished good". The difference is chain position and purpose.
- vs **Annealing**：upstream vs downstream — annealing softens before processing (above the transformation point); tempering tunes after quenching (below it); both "heat and slow cool" but in different domains for different ends. The difference is temperature domain and chain position.
- vs **Age Hardening**：precipitation strengthening vs martensite stabilizing — aging (aluminum alloys etc.) strengthens as the supersaturated solution precipitates (hardness up); tempering softens as martensite decomposes (hardness down) — two "low-temperature treatments" heading opposite ways. The difference is material system and hardness direction.
- vs **Stress Relief Annealing**：both release stress, but the object and the structure differ — stress relief annealing serves unquenched parts, weldments and castings (below the transformation point; only residual stress is relieved, the structure unchanged); tempering is for quenched martensite (structure decomposes, hardness and toughness rebalance). The difference is whether there is martensite to tune.

### 选择题
Why does spring steel temper at medium temperature rather than low or high?
- A. Medium temper is cheapest
- B. Springs want the highest elastic limit — the medium-temper range peaks yield ratio and elastic limit: enough spring without permanent set
- C. Medium is safest against cracking
- D. Medium temper gives the highest hardness
答案: B
解析: Different temper temperatures yield different "characters" — springs want elastic limit and relaxation resistance, and the medium range is their peak; low temper keeps hardness (tools), high temper buys toughness (Q&T) — "choose temper by use" is tempering's core logic; hardness falls in tempering (D backwards).

### 接下来学什么
- [[quench-and-temper]] —— the high-temper combination: quench and temper
- [[quenching]] —— tempering's upstream: quenching
- [[stress-relief-annealing]] —— no anneal, just stress relief: the boundary of stress relief annealing
