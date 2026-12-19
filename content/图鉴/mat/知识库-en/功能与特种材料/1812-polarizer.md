## 1812. Polarizer (PVA Polarizing film)

- id: `polarizer`
- 主题: `t7`

### 是什么
A polarizer is an optical functional film that passes only light vibrating in a specific direction; a liquid crystal display cannot form an image without it. The mainstream product is the iodine-type PVA polarizer: a polyvinyl alcohol (PVA) film is dyed in iodine and then uniaxially stretched, so iodine complexes align along the stretch direction and form a fence that absorbs vibration in one direction and lets the other through. The PVA layer is thin and brittle and fears water, so real products have triacetyl cellulose (TAC) protective films on both faces, plus compensation films, release films and surface treatment layers——a multilayer composite. It emits no light and does not change the intensity distribution, only screening the polarization direction; an LCD panel uses one sheet above and one below, one as polarizer and one as analyzer, and without either one no image forms. Beyond displays, sunglasses, camera filters and 3D glasses also use it to polarize.

### 别名
Polarizing film, PVA polarizing film, POL film

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Polarizer: after PVA is dyed in iodine and stretched, iodine complexes line up as a fence that passes vibration in one direction only; an LCD makes light and dark with a polarizer, a twisting liquid crystal and an analyzer in crossed pairs, and without any one of them the picture disappears"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Polarizer: one film, half the light</text><rect x="14" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Iodine fence, stretched</text><line x1="70" y1="60" x2="70" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="90" y1="60" x2="90" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="110" y1="60" x2="110" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="130" y1="60" x2="130" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="150" y1="60" x2="150" y2="112" stroke="var(--border)" stroke-width="2"/><line x1="22" y1="72" x2="64" y2="72" stroke="var(--brand)" stroke-width="2"/><line x1="156" y1="72" x2="176" y2="72" stroke="var(--brand)" stroke-width="2"/><polygon points="174,69 180,72 174,75" fill="var(--brand)"/><line x1="22" y1="100" x2="60" y2="100" stroke="var(--text-3)" stroke-width="2"/><path d="M70 94 L82 106 M82 94 L70 106" stroke="var(--red)" stroke-width="1.5" fill="none"/><text x="104" y="130" text-anchor="middle" font-size="12" fill="var(--text-2)">Pass along, absorb across</text><rect x="206" y="32" width="180" height="112" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">LCD: a two-sheet valve</text><rect x="216" y="64" width="44" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="238" y="81" text-anchor="middle" font-size="12" fill="var(--text-2)">Polar</text><line x1="262" y1="77" x2="272" y2="77" stroke="var(--border)" stroke-width="1.5"/><rect x="274" y="64" width="46" height="26" rx="5" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="297" y="81" text-anchor="middle" font-size="12" fill="var(--on-brand)">LC</text><line x1="322" y1="77" x2="332" y2="77" stroke="var(--border)" stroke-width="1.5"/><rect x="334" y="64" width="44" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="356" y="81" text-anchor="middle" font-size="12" fill="var(--text-2)">Analyze</text><text x="296" y="106" text-anchor="middle" font-size="12" fill="var(--text-2)">Twist decides pass or block</text><text x="296" y="130" text-anchor="middle" font-size="12" fill="var(--red)">Miss one: no more picture</text><rect x="14" y="152" width="372" height="32" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="165" text-anchor="middle" font-size="12" fill="var(--text-2)">PVA layer is brittle: TAC on both, compensation below</text><text x="200" y="179" text-anchor="middle" font-size="12" fill="var(--text-3)">Transmittance about 42% (ideal 50%)——LCD brightness tax</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Polarize → twist → analyze——the valve's in and out</text></svg>
```

### 一句话
After PVA is dyed in iodine and stretched, iodine complexes line up into a fence that passes vibration in one direction only——one film filters out half the light; an LCD sandwiches a light-rotating liquid crystal between two crossed polarizers, and if any link of polarize → twist → analyze is missing the picture disappears.

### 演示注解
Figure note: in the left box the vertical lines are the iodine fence——the brand-colored arrow passes along the transmission axis while the gray arrow is absorbed at the red cross; the right box is the light-valve chain, where the highlighted liquid crystal in the middle does the rotation and the polarizers at both ends are the entrance and the exit.

### 正文分点
#### The polarizing principle: stretch orientation plus iodine dyeing
PVA itself is a transparent polymer film; dipped in a dye bath of iodine and potassium iodide, iodine enters between the molecular chains as polyiodide ions; then uniaxial stretching aligns the chains along the stretch direction and the iodine complexes line up into a chain-like fence. This structure brings dichroism: light vibrating parallel to the fence is absorbed and light in the perpendicular direction passes——one film thus filters out half of natural light.

The real parameters are a pair of opposites: deeper dyeing and a higher stretch ratio give better polarization but lower transmittance; the industry specifies both transmittance and polarization degree together. Besides iodine types there are dye-type polarizers, more heat- and moisture-resistant with slightly lower polarization, often used in harsh environments such as automotive.

#### Why an LCD needs two sheets
A liquid crystal emits no light and only changes the polarization state: nematic molecules turn under an electric field and twist or preserve the polarized light passing through. To turn that twist into brightness visible to the eye, a polarizer must sit on each side of the liquid crystal.

The first sheet turns the random polarization of the backlight into a single direction, the liquid crystal decides per pixel voltage whether to rotate it, and the second sheet (the analyzer) decides whether to let it through. When the transmission axes of the two sheets are crossed, the pixel is dark if the liquid crystal does not rotate and bright if it does (normally black mode); when they are parallel the logic reverses. This is the LCD light valve: polarizers screen and the liquid crystal twists, and if either sheet is missing or attached backwards the picture goes all bright, all dark or the colors go wrong.

#### Composite structure and the brightness-viewing angle-durability ledger
A polarizer is not one film but a stack. The core PVA polarizing layer has low mechanical strength and fails easily with water, so TAC films protect both faces, and TAC also provides support and optical isotropy; on the side facing the liquid crystal a compensation film (retardation film) is added to correct the phase deviation of oblique light and improve viewing angle and contrast; the outermost layer gets anti-glare (AG), anti-reflection (AR) or blue-light blocking coatings as the use requires.

The price is brightness: an ideal polarizer passes at most 50% of natural light, and real products transmit about 42%——this is almost a fixed brightness tax on LCDs and one reason OLEDs do not use polarizers. Every percentage point of transmittance costs money in materials and lamination process.

#### Wide width, cutting and lamination
Polarizers are delivered as rolls, and the width decides how many panels one roll can yield. The larger the panel generation line, the wider the width required; small products such as phones care more about cutting utilization and odd-shape processing——holes, notches and rounded corners must be cut without damaging the optical layers.

Lamination is another gate: the polarizer is applied to the glass substrate by a roll-to-roll process, and bubbles, pressure marks and dust all become defects; poor tension control also introduces stress birefringence and light leakage. Automotive and TV products demand more on wide temperature, moisture resistance and long-term reliability, and common aging problems are edge lifting and color mura. Beyond optical metrics, width and lamination yield are part of the cost when choosing a type.

### 使用场景
**什么时候用**

- The two sheets above and below an LCD panel——a must for TVs, phones and automotive displays
- Optical polarization for sunglasses, camera filters and 3D glasses
- In-car displays such as center screens, instrument clusters and HUDs——wide-temperature weather resistance is an extra gate

**什么时候不用**

- OLED displays——self-emission needs no polarizer (circular polarizers used recently for anti-reflection are another application)
- Displays chasing extreme brightness and full viewing angle——the polarizer itself costs about half the light

### 容易混淆
- vs **liquid-crystal**：the two halves of a valve——the liquid crystal changes the polarization state and the polarizer selects it; one material twists and the other screens, together forming an optical switch.
- vs **photoresist**：both are functional films but with different optical mechanisms——photoresist crosslinks on exposure (a chemical change), a polarizer absorbs polarization (a physical selection); one is used to make chips, the other to route light in displays.
- vs **retardation film**：both are optical films and often stacked together——a polarizer absorbs by dichroism and screens the polarization direction, a retardation film changes the polarization state by birefringence (retarding the phase); one decides who may pass, the other how it turns before passing.

### 选择题
What happens to the screen after the lower polarizer of an LCD panel is removed?
- A. Brightness goes up
- B. No effect
- C. Colors go wrong
- D. Backlight passes straight through and the picture disappears (all white)——the liquid crystal can only change the polarization state, and without a polarizer there is no controlled polarized input, so the light valve fails

答案: D

解析: The imaging chain of an LCD is polarize → liquid crystal twist → analyze——the two polarizers are the entrance and the exit of the optical switch; remove the entrance and the backlight enters the liquid crystal with random polarization, the rotation loses its reference frame, the analyzer outputs a constant, and the picture vanishes completely.

### 接下来学什么
- [[liquid-crystal]] —— its partner in forming the light valve
- [[ito]] —— another functional film in the panel (transparent electrode)

### 来源
- Polarizer structure and display applications are common industry knowledge (as of 2026-10)
