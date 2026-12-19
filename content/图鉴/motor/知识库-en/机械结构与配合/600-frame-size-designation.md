## 600. Frame Size Designation

- id: `frame-size-designation`
- 主题: `t6`

### 你可能会说

> Selection sheets list 100L, 132M — what exactly does this frame-size string encode?

### 是什么
The frame size is named by the shaft center height (in mm) plus a length letter and flange codes, locking the mounting interface — motors of the same frame number interchange foot holes, shaft extension and flange dimensions. It exists for one reason: different makers and different batches must bolt onto the same base and couple to the same shaft.

### 别名
Center height、Frame designation、Shaft-center-height naming、Frame code

### 正文分点
#### Center height: the only hard definition
The vertical distance from the shaft centerline to the foot mounting plane is the center height H, in millimeters — the digits of a frame number state exactly this, not a serial index. IEC 60072-1:2022 "Dimensions and output series for rotating electrical machines — Part 1: Frame numbers 56 to 400 and flange numbers 55 to 1080" fixes the center height, mounting dimensions, shaft-end dimensions and preferred outputs for frame numbers 56–400; GB/T 4772.1-2025 adopts it identically, and the earlier GB/T 4772.1-1999 is the version long used in China. Preferred frame numbers follow the preferred-number series: 56, 63, 71, 80, 90, 100, 112, 132, 160, 180, 200, 225, 250, 280, 315, 355, 400 — 100 means H = 100 mm.
Why it exists: if every motor set its own shaft height, a replacement would need a new foundation, fresh alignment, and a new coupling or pulley — spares and maintenance cost would run away. A frame number is simply the public language of mounting interfaces.

#### The size chain a frame number locks (L3)
A frame number is not a label on the shell but the name of a whole dimension chain. For frame 100, per chapter 5 "dimension designation" and chapter 8 "shaft-end dimensions and tolerances" of GB/T 4772.1-2025:
- center height H = 100 mm;
- shaft extension diameter D = 28 mm, extension length E = 60 mm, with an 8×7 parallel key (key cross-section series of GB/T 1096-2003 "Parallel keys");
- frame 132: H = 132 mm, D = 38 mm, E = 80 mm, 10×8 key (consistent with the tables of GB/T 4772.1-2025; some makers offer a long-extension variant as an agreed special).
The chain is serial: H sets the shaft-center height, hence the coupling center height and the driven-machine foundation height; D and E set the coupling/pulley bore and hub width. Change the frame and the whole chain is recomputed; keep the frame and coupling, pulley and gear stay interchangeable.

#### S/M/L and flange numbers: how the family variants arise
Under one center height, S/M/L mark short/medium/long frames: different core length and power, identical interface. For 4-pole machines, 132S/132M/132L run roughly 5.5/7.5/9.2 kW (typical values, varying with maker and efficiency class). Flange mounting adds a flange number: FF is a through-hole flange (bolts pass through the flange into the frame), FT is a tapped-hole flange (bolts screw from the frame side into the flange); flange numbers are tiered by spigot diameter, standardized over 55–1080 mm. A vertical flange motor therefore needs two codes — frame number plus flange number; drop one and it will not mount.
Trade-off: to get more power on one interface, lengthen the frame (S→L) and share the mold and feet, at the cost of more core and winding material and a longer axial envelope; to gain stiffness and cooling, step up one center height, at the cost of rebuilding base, coupling and installation space. In practice "same frame, longer" wins, because it changes the motor; "step up" changes the whole foundation.

#### Assembly order and field criteria
The check order when replacing a motor: (1) compare nameplate frame number with the drawing; (2) measure center height H with a height gauge; (3) measure extension D, E and key width with calipers; (4) measure the existing foot-hole spacing; (5) align, then tighten diagonally in pairs.
Failure modes and criteria:
- Foot-hole spacing mismatch: beyond about 2 mm the bolt simply will not enter; the common "file the holes wider" fix leaves the foot face poorly seated and twists the frame, and vibration will trip the limits of GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits".
- Shaft extension diameter mismatch: 1 mm off and an H7 coupling bore will not go on; turning the shaft down by 1 mm cuts away the keyway flank and the surface-hardened layer, and the key fit loosens at once.
- Center height mismatch: the height difference becomes radial misalignment at the coupling; past about 0.05 mm it adds a bending moment to the bearings, and bearing life falls with roughly the cube of the load.
Quickest field move: when it will not fit, measure H, D and E first, then decide whether to modify the base or change the motor — do not touch the base first.

#### How to use the standard clauses
When reviewing a drawing, follow the chapter structure of GB/T 4772.1-2025: chapter 5 for the designation of frame and flange numbers, chapter 7 for foot and flange mounting dimensions and tolerances, chapter 8 for shaft-end dimensions, shaft-to-foot-plane parallelism, keyway-to-axis parallelism and keyway lateral offset, chapter 9 for the measuring methods (including shaft run-out). A drawing that says only "frame 100" without shaft-end and keyway data states half an interface.

Boundary: this card covers only frame-number coding, the size chain and the interchange criteria; arrangement codes belong to [[mounting-arrangement-codes|Mounting Arrangement Codes]], flange dimensions to [[mounting-flange]], and the frame as a structure to [[motor-frame]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Frame size in orthographic side view (schematic): motor side silhouette with shaft extension, the vertical distance from shaft centerline down to the foot mounting plane is the center height 100 mm, and the extension diameter and length belong to the same frame interface">
  <line x1="26" y1="160" x2="374" y2="160" stroke="var(--gray-4)" stroke-width="1.6"/>
  <rect x="150" y="40" width="160" height="90" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2"/>
  <rect x="162" y="130" width="26" height="30" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <rect x="272" y="130" width="26" height="30" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
  <rect x="310" y="75" width="52" height="20" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
  <line x1="26" y1="85" x2="374" y2="85" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="7 4 2 4"/>
  <line x1="140" y1="85" x2="140" y2="160" stroke="var(--brand)" stroke-width="1.4"/>
  <path d="M140 85 l-4 7 h8 Z" fill="var(--brand)"/>
  <path d="M140 160 l-4 -7 h8 Z" fill="var(--brand)"/>
  <text x="6" y="120" font-size="13" fill="var(--brand)">Center height 100</text>
  <text x="288" y="24" font-size="13" fill="var(--text-2)">Shaft Ø28×60</text>
  <text x="170" y="24" font-size="13" fill="var(--text-2)">Frame</text>
  <line x1="180" y1="28" x2="188" y2="40" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="330" y="150" font-size="13" fill="var(--text-2)">Feet</text>
  <line x1="328" y1="147" x2="296" y2="143" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="326" y1="28" x2="330" y2="75" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="40" y="218" font-size="12" fill="var(--text-3)">Same frame: H, D, E and keyway interchange</text>
</svg>
```

### 一句话
Digits give shaft-center height; letters set frame length.

### 使用场景
**什么时候用**
- Selection first pass: bounding frame numbers by installation space
- Retrofit replacement: keeping the old frame number for interface compatibility
- Reading type plates: decoding 100L/132M
- Checking the interface chain: measure H, D, E and key width together

**什么时候不用**
- Comparing power and performance — not encoded here
- Exact mounting dimensions — check vendor drawings
- Flange details — the flange card

### 主线位置
当前: 3
标题: 学会设计
说明: The mechanical chain's start: unify the interface language first

1. Learn to read —— digits are center height in mm, S/M/L the length
2. Keep the boundary — governs interfaces, not power
3. Know the system —— the IEC 60072-1 dimension family
4. Use it well —— bound by space in selection, keep the number in retrofit

### 容易混淆
- vs **Power rating**：no fixed mapping from frame to power (same frame, different poles) — do not mix them in selection.
- vs **Arrangement codes**：IM B3/B5 describe "how mounted" (feet/flange); the frame number says "how big" — the two codes work together.
- vs **Flange number**：FF/FT covers flange-end dimensions only; the frame number covers the whole interface — vertical flange motors need both.

### 选择题
Two motors share frame size 132M. Which statement must hold?
- A. Same rated power
- B. Same center height and mounting interface dimensions
- C. Same pole count
- D. Same efficiency class
答案: B
解析: The frame number locks center height and interfaces; power, poles and efficiency are selection variables and may all differ within one frame.

### 接下来学什么
- [[motor-frame]] —— the frame as a structure itself
- [[mounting-arrangement-codes]] —— the other half of the code system

### 来源
- IEC 60072-1:2022 Dimensions and Output Series for Rotating Electrical Machines — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, International Electrotechnical Commission, 2022
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080 (identical adoption of IEC 60072-1:2022), State Administration for Market Regulation, Standardization Administration of China, 2025
- GB/T 1096-2003 Parallel Keys, Standardization Administration of China, 2003 (key cross-section b×h series)
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits, State Administration for Market Regulation, Standardization Administration of China, 2020
- IEC 60072-1:1991 Dimensions and Output Series for Rotating Electrical Machines — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, International Electrotechnical Commission, 1991
- GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, National Quality Technical Supervision Bureau, 1999
