## 616. Mounting Arrangement Codes

- id: `mounting-arrangement-codes`
- 主题: `t6`

### 你可能会说

> Type plates read IM B3, IM B5 — how do I decode these strings, and what is B35?

### 是什么
The mounting arrangement code (IM code) encodes "how the motor mounts": B means horizontal, V vertical, and the digits distinguish feet, flange and their combination — the code tells you where the mounting face is and what load it carries. It exists to turn "how it mounts" into a checkable contract language: without this layer, selection sheets, shipping lists and site foundations each speak their own dialect, and only at installation do you find a foot hanging in the air or a flange hole pattern that does not match.

### 别名
IM codes、Arrangement codes、B3/B5/B35、Horizontal-vertical coding

### 正文分点
#### How the code is built
IM = International Mounting. GB/T 997-2008 Rotating Electrical Machines — Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code), identical to IEC 60034-7:1992, gives two notations at once: code I is "letter plus digits", code II is a four-digit number. The letter B = horizontal, axis level; V = vertical, axis upright. The digits are not a serial number but a code for the mounting-face combination: 3 = frame with feet, end shield without flange; 5 = no feet, large flange on the D end shield; 35 = feet and large flange together; 14 = no feet, small flange on the end shield (threaded holes in the flange); 34 = feet plus small flange. The four-digit notation maps across: IM 1001 = B3, IM 3001 = B5, IM 2001 = B35 — a nameplate reading "IM B3" or "IM 1001" says the same thing. Read the letter first for posture, then the digits for the mounting face.

#### Reading the seven common codes
B3: the frame feet rest on the foundation, the end shields have no flange, rotor weight passes through the bearings into the frame and down the feet — the shortest load path, only the foundation needs levelling; the most common horizontal arrangement.
B5: no feet; the large flange on the D end shield mates the driven machine, the flange face is the mounting datum, centred by the spigot, bolts pass through clearance holes in the flange into the machine.
B35: feet and large flange both present — the feet carry weight, the flange mates the load, and the two mounting faces constrain each other. Levelling the foundation and centring the spigot must both be right; done well it is the most rigid, done badly the two faces fight each other.
B14: no feet; a small flange on the end shield, with threaded holes rather than clearance holes — bolts come from the machine side and screw into the motor end shield. Common on small sets, pumps and fans.
B34: feet plus small flange, the "footed" version of B14.
V1: vertical, D end down — flange down and shaft down; the motor "sits" on its flange on the pump casing, so rotor weight and axial load press on the lower bearing.
V3: vertical, D end up — flange up and shaft up; axial load reverses, and the upward-facing seal lip collects oil and water.

B5 and B14 are the pair most often confused: a clearance hole in a large flange versus a threaded hole in a small flange — the hole type decides which side the bolt enters from. Clearance holes follow the medium series of ISO 273-1979 Fasteners — Clearance holes for bolts and screws, where an M12 bolt takes a φ13.5 hole; B14 threaded holes are commonly M6–M10 (typical values, varying with flange size and maker).

#### The dimensional interface behind the code
The code only answers "how it mounts"; whether it fits is answered by dimensional standards. GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080: foot mounting is graded by shaft centre height, 56–400 mm, and the frame number is that centre height (frame 100 has a 100 mm centre height); flange mounting is graded by flange pitch-circle diameter, 55–1080 mm, and that diameter is the flange number. So selection always reads a pair: IM code (how) plus frame or flange number (how big). Neither substitutes for the other; the frame-number convention is in [[frame-size-designation|Frame Size Designation]].

#### What the code decides in design
Fix the arrangement and several things follow. First, end-shield loads: in B5 the whole overturning moment enters the end shield through the flange root, so wall thickness and root fillet must exceed B3 practice; in B35 the end shield also carries moment from the feet. Second, bearings: V1 and V3 reverse the axial force, so a different bearing end takes thrust — see [[horizontal-vs-vertical-mounting|Horizontal vs Vertical Mounting]]. Third, sealing and drainage: in V3 the shaft points up, so the seal lip faces upward and collects fluid; in V1 the shaft points down, so fluid running along the shaft hits the seal — the end shield needs a flinger or anti-pooling features. Fourth, cooling: a self-fan-cooled motor (IC411) has its fan on the non-drive end, so a flange-mounted motor must not back onto a wall — air inlet space is mandatory, see [[ic-cooling-codes|IC Cooling Codes]]. Fifth, terminal box position — GB/T 997-2008 puts "terminal box position" in its title, and the same B3 motor can have its box left, right or on top, so the order must state it.

#### Selection order and checks
Step one, fix the posture: axis horizontal or vertical, what carries the weight (feet or flange), flange up or down. Step two, look up the IM code, noting that one motor often supports several. Step three, check the vendor's supported IM set and hole type — catalogues usually list B5 and B14 separately, and they are not interchangeable. Step four, match the dimensional interface: frame or flange number, bolt circle diameter and hole size. Skip any step and the price is paid on site.

#### Failure modes and site criteria
One, a B35 used as a B5 (flange bolts only, feet off the foundation): a 0.05 mm feeler gauge slides between foot and foundation, proving the feet carry nothing and the whole overturning moment sits on the flange root; run on and cracks appear at the flange root of the end shield, visible as linear indications under magnetic particle or dye penetrant testing. Two, B14 versus B5 hole mismatch: threaded holes against clearance holes, so the bolt either will not pass or will not screw in; the criterion is a bolt circle one size step off (flange numbers graded over 55–1080 mm) or a hole diameter that does not match the bolt — it does not fit, and reaming the holes is not a fix. Three, vertical V1/V3 swapped: a motor meant to point down is installed pointing up, so the seal lip faces upward, collects water and lets it creep in; the shaft extension starts weeping after a while, and strip-down shows fluid outside the lip and emulsified grease (sealing path in [[motor-sealing|Motor Sealing]]). Four, nameplate code versus actual hardware: check the three elements of GB/T 997-2008 — feet present or not, flange size and hole type (clearance or threaded), shaft extension direction; any mismatch means the code is wrong and the unit must not ship on that nameplate.

Boundary: this card covers the IM code system and the common codes; the flange part and spigot fit belong to [[mounting-flange]], vertical effects on bearings and seals to [[horizontal-vs-vertical-mounting]], and the frame number to [[frame-size-designation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic side view (perpendicular to the axis) of an IM B35 horizontal motor: frame, feet, large flange on the D end and shaft extension, showing feet and flange as two mounting faces at once">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="118" y1="110" x2="322" y2="110" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="12 4 2 4"/>
    <line x1="128" y1="162" x2="274" y2="162" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="150" y="72" width="100" height="76" rx="4" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="140" y="148" width="42" height="14" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="206" y="148" width="34" height="14" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="244" y="58" width="14" height="102" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="258" y="98" width="42" height="24" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <text x="52" y="84" fill="var(--text)">Frame</text>
    <line x1="94" y1="80" x2="154" y2="93" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="52" y="192" fill="var(--text)">Feet</text>
    <line x1="90" y1="188" x2="150" y2="159" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="262" y="40" fill="var(--text)">Large flange (B5)</text>
    <line x1="262" y1="44" x2="253" y2="60" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="304" y="78" fill="var(--text)">Shaft</text>
    <line x1="306" y1="82" x2="290" y2="100" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-2)">Side view: B35 = feet + large flange</text>
  </g>
</svg>
```

### 一句话
B is horizontal, V vertical; the digit says feet, flange or both.

### 使用场景
**什么时候用**
- Filling the arrangement field in selection sheets
- Vertical sets: verifying thrust and seal variants
- Speaking one installation language across purchasing and stock

**什么时候不用**
- Foot and flange dimensions — the flange card
- Vertical bearing choice — the bearing-and-shaft card
- The frame number itself — that card

### 主线位置
当前: 3
标题: 拆解部件
说明: The interface language, second volume: standardized mounting codes

1. Keep the structure —— IM + B/V + digits
2. Memorize the seven —— B3/B5/B35/B14/B34/V1/V3
3. Know the consequences —— codes move bearings, seals, airflow
4. Follow the flow —— posture → code → model support check

### 容易混淆
- vs **Frame size**：the frame number says "how big", the IM code says "how mounted" — two systems, no substitution.
- vs **Flange card**：the flange card covers the part and its fits; IM codes name the posture — thing versus language.
- vs **Horizontal-vertical card**：this card is the code system; that card covers what posture does to bearings and seals — name versus consequence.

### 选择题
A pump set needs the motor vertical with the flange face down mating the pump body. Which IM code?
- A. B3
- B. V1
- C. V3
- D. B35
答案: B
解析: Vertical with flange down is V1's definition; V3 is flange up with shaft down, and all B codes are horizontal — site posture maps one-to-one to the code.

### 接下来学什么
- [[mounting-flange]] —— the flange part used by V1/V3
- [[horizontal-vs-vertical-mounting]] —— what vertical changes in design

### 来源
- IEC 60034-7:1992 Rotating Electrical Machines — Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code), International Electrotechnical Commission, 1992
- GB/T 997-2008 Rotating Electrical Machines — Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code), Standardization Administration of China, 2008
- GB/T 4772.1-1999 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, Standardization Administration of China, 1999
- ISO 273-1979 Fasteners — Clearance holes for bolts and screws, International Organization for Standardization, 1979
