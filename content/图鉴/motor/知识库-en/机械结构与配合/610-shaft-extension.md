## 610. Shaft Extension

- id: `shaft-extension`
- 主题: `t6`

### 你可能会说

> Is the shaft extension not just a bare stub of shaft? Why do its diameter and length obey the frame number?

### 是什么
The shaft extension is the output section that passes through the end cover and mates with the load — its diameter, length and keyway are standardised by frame number (IEC 60072-1 and GB/T 4772.1), and it is the only mechanical interface between motor and load. Its size is not designed; it is looked up in the standard table keyed by frame number: within one frame, couplings, pulleys and gears interchange by bore and keyway.

### 别名
Output shaft section、Shaft end、Drive-end shaft、Single/double extension

### 正文分点

#### Where the dimension chain starts: frame number → extension D/E → keyway
The extension interface is a chain of three or four standardised links, each fixed in a table:
- The frame number fixes centre height and the extension size class. Frame 100: extension D 28 mm, E 60 mm, 8×7 key; frame 132: D 38 mm, E 80 mm, 10×8 key (GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output ratings — Part 1: Frame numbers 56 to 400 and flange numbers 55 to 1080, clause 5 for frame numbers and clause 8 for shaft-end dimensions and tolerances). The older GB/T 4772.1-1999 and IEC 60072-1:1991 carried the same table values; today's citation should be the 2025 edition and IEC 60072-1:2022.
- The keyway follows from D: a 10×8 parallel key means shaft groove depth t₁ = 5.0 mm and hub groove depth t₂ = 3.3 mm (GB/T 1095-2003 Parallel keys — Keyways — Cross-sectional dimensions, tables; the key itself to GB/T 1096-2003 Parallel keys — Ordinary type, length from the standard series, e.g. 63 mm).
- The coupling or pulley bore and keyway are then derived back from this D and key — which is why interfaces line up when a motor is swapped: not coincidence, but the same standard table.

Note that D is not tied to the frame by a simple ratio: the 132 frame's D 38 mm extension is thinner than the φ40 journal of its 6308 bearing — the extension is sized by the mating standard, the journal by the bearing, each in its own lane.

#### Three extension end types: parallel key, tapped hole, taper
On the same D/E skeleton there are three common end treatments, each with a different price:
- Plain keyed extension (the default): torque through the key, centring on the cylindrical surface. Cheap, universal, no special tooling for assembly or removal; the price is keyway backlash — under reversing or shock load the key frets in its groove, and centring must come from outside.
- Tapped end hole with clamping: a threaded hole in the end face (M12, about 28 mm deep on a 132 frame — typical values, varying by maker) takes a bolt or plate that clamps the coupling axially to stop end float. Thread tolerance follows GB/T 197-2018 General purpose metric screw threads — Tolerances, e.g. 6H/6g. It only locates axially; it carries no torque — torque still goes through the key or an interference fit.
- Tapered extension (1:10): torque by friction on the taper, no key needed, good centring and quick assembly; the price is machining and inspection — taper contact is checked with marking compound and typically required to be ≥75% (a typical criterion, the maker's interface specification governs), axial location by an end nut, and the taper surface must not be bruised.
The selection logic: plain industrial motors take a key; vertical or pulley duties with end-float risk add a tapped hole and clamp; automotive or high-speed duties needing zero backlash take a taper. Variants include the lengthened extension (special coupling or flywheel), the flanged shaft end (automotive coupling disc) and the hollow shaft (gearbox quill); none changes the standardised-interface skeleton.

#### Overhung load: why a pulley discounts bearing life
A coupling transmits torque with almost no radial force; a pulley, chain sprocket or gear turns belt tension or mesh force into an overhung load F_r on the extension, which is then levered up at the bearing: additional reaction at the near bearing ≈ F_r × (span + overhang) / span.
Work it: span L = 160 mm, overhang a = 80 mm, belt tension F_r = 500 N gives 500 × (160 + 80) / 160 = 750 N extra on the near bearing (calculated value) — half again the nominal load, and bearing life falls on the 10/3 power, so it drops steeply (the life method belongs to [[bearing-life-design|Bearing Life Check]], alignment to [[alignment-and-coupling|Alignment and Coupling]]).
That is why catalogues publish an allowable radial load at the extension — for frame 132 it is of the order of a few hundred newtons (typical values, varying with maker and overhang position; use the current catalogue). Exceed it and the options are a larger frame, a reinforced bearing, or moving the pulley closer to the cover to shorten the overhang a.

#### Assembly and field criteria
Assembly discipline: pull or heat-fit couplings and pulleys, keeping the heating temperature below 120 ℃ (a typical ceiling, avoiding grease loss from the bearing and tempering of the steel), and never hammer — impact travels straight through the extension into the bearing, brinelling it once and turning into noise and temperature rise months later.
Field criteria:
- Extension runout: measured per GB/T 4772.1-2025 clause 9, limits stepped by extension diameter (consult the standard tables; typical requirements are of the order of 0.05 mm). Out of tolerance, check shaft straightness first, then keyway machining and the grinding setup.
- Keyway wear: groove width worn by more than 0.1 mm, or visible backlash and impact noise from the key, calls for repair (weld build-up and re-milling, or a new shaft); otherwise reversing duty keeps loosening it.
- Taper fit failure: marking-compound contact below 75%, or a scored taper, shows up as axial float of the coupling and drive noise.
- Rust and bruises on the extension: runout out of tolerance and couplings that will not fit — storage and transport require a protective sleeve and anti-rust grease.
- Belt duty overload: bearing running hot and rising high-frequency vibration (whole-machine vibration to GB/T 10068-2020) points first at an overhung load beyond the catalogue allowance.

Boundary: this card covers only the extension as a standardised interface, the three end types and the overhung load; keyway tolerances and fitting belong to [[shaft-extension-key-fits]], alignment to [[alignment-and-coupling]], and the bearing-life conversion to [[bearing-life-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic side view of a shaft extension: the end cover outline on the left, the cylindrical extension projecting to the right, a dashed keyway on its upper surface, a dimension line below for extension length E 80, the diameter D 38 at the right end, a green arrow on top for the overhung load from a pulley, and the centre line as the axis">
  <g font-size="13" fill="var(--text-2)">
    <line x1="30" y1="112" x2="330" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="7 4 2 4"/>
    <rect x="40" y="72" width="110" height="80" rx="4" fill="none" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="150" y="97" width="150" height="30" fill="none" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="186" y="97" width="50" height="8" fill="none" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 2"/>
    <line x1="280" y1="60" x2="280" y2="90" stroke="var(--green)" stroke-width="2"/>
    <path d="M280 96 l-6 -9 h12 Z" fill="var(--green)"/>
    <text x="60" y="50">End cover</text>
    <line x1="74" y1="54" x2="96" y2="74" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="186" y="58">Keyway</text>
    <line x1="196" y1="62" x2="196" y2="95" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="204" y="84">Extension</text>
    <line x1="212" y1="88" x2="220" y2="96" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="150" y1="129" x2="150" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="300" y1="129" x2="300" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="150" y1="148" x2="300" y2="148" stroke="var(--brand)" stroke-width="1.4"/>
    <path d="M150 148 l7 -4 v8 Z" fill="var(--brand)"/>
    <path d="M300 148 l-7 -4 v8 Z" fill="var(--brand)"/>
    <text x="204" y="143" font-size="12" fill="var(--brand)">E=80</text>
    <line x1="302" y1="97" x2="326" y2="97" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="302" y1="127" x2="326" y2="127" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="320" y1="97" x2="320" y2="127" stroke="var(--brand)" stroke-width="1.4"/>
    <path d="M320 97 l-4 7 h8 Z" fill="var(--brand)"/>
    <path d="M320 127 l-4 -7 h8 Z" fill="var(--brand)"/>
    <text x="330" y="118" font-size="12" fill="var(--brand)">D=38</text>
    <text x="20" y="205" font-size="12" fill="var(--text-3)">Overhung load reaches the bearings via the extension</text>
  </g>
</svg>
```

### 一句话
The extension is matched to the frame: diameter, length and keyway standardised together.

### 使用场景

**什么时候用**
- Checking the extension interface when choosing a coupling or pulley
- Assessing the overhung load that belt drive adds to the bearings
- Writing assembly discipline and storage protection requirements

**什么时候不用**
- Keyway fit details — the extension-and-key fit card
- Alignment requirements — the alignment and coupling card
- Calculating bearing life under that load — the bearing-life card

### 主线位置
当前: 3
标题: 拆解部件
说明: The machine's mechanical exit: standardised interface and assembly discipline

1. Remember standardisation —— diameter, length and keyway come as a set with the frame number
2. Know the three interfaces —— coupling, belt pulley, gear
3. Know the load difference —— belt and gear add overhung load
4. Keep discipline —— pull or heat-fit, never hammer

### 容易混淆
- vs **Shaft**：the extension is one section of the shaft; the shaft also has bearing seats and a core seat — section versus whole.
- vs **Key**：the keyway is cut in the extension and the key is a standard part — this card covers the section, key fitting belongs to card 646.
- vs **Frame number**：the frame number is the reason the extension has this size — links in one interface system.

### 选择题
A belt-drive motor shows clearly shorter bearing life than the same motor on a coupling drive. Most likely reason?
- A. Belt tension applies an overhung radial load to the extension, raising bearing load
- B. Different extension diameter
- C. The pulley is too light
- D. Different speed
答案: A
解析: Belt tension is an overhung force on the extension; it raises the radial bearing load directly and shortens life — the load must be included in the bearing check at selection.

### 接下来学什么
- [[shaft-extension-key-fits]] —— the extension-and-key fit details
- [[alignment-and-coupling]] —— alignment requirements when mating

### 来源
- IEC 60072-1:1991 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, International Electrotechnical Commission, 1991
- GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Ratings — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, Standardization Administration of China, 1999
- IEC 60072-1:2022 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, International Electrotechnical Commission, 2022
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Ratings — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, Standardization Administration of China, 2025
- GB/T 1095-2003 Parallel Keys — Keyways — Cross-Sectional Dimensions, Standardization Administration of China, 2003
- GB/T 1096-2003 Parallel Keys — Ordinary Type, Standardization Administration of China, 2003
- GB/T 197-2018 General Purpose Metric Screw Threads — Tolerances, Standardization Administration of China, 2018
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits of Vibration Severity, Standardization Administration of China, 2020
