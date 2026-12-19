## 1904. Dry Film Photoresist

- id: `dry-film`
- 主题: `t7`

### 是什么
Dry film photoresist is a photosensitive resist layer sandwiched between a PET carrier film and a PE release film, supplied as a roll and laminated onto copper-clad laminate as the master for pattern transfer. The middle photosensitive layer consists of acrylate monomers, a photoinitiator and a film-forming resin: where UV light strikes it polymerizes and crosslinks, and development washes away the unexposed part, leaving the circuit pattern on the board. Its division of labor with liquid photoresist is clear: dry film is solid, applied by dry lamination, uniform in thickness and suited to roll-to-roll continuous production, with resolution in the tens of micrometers; liquid resist is spin-coated or sprayed, can be thinner and finer, and is the route for semiconductors and high-density circuitry. Common forms are graded by photosensitive-layer thickness — thin film for fine lines, thick film for plating and etching — and it is one of the highest-volume consumables in the PCB pattern-transfer process. Lamination, exposure, development and stripping all happen in the yellow-light room, and cleanliness plus temperature and humidity directly affect yield.

### 别名
Dry film resist, PCB dry film, photoresist dry film

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Dry film: 3-layer roll, UV exposure, PCB pattern transfer"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Dry film: the PCB photo master</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">PET / resist / PE three-layer roll</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Laminate-expose-develop-etch pattern transfer</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Standard for PCB pattern transfer</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
UV exposure then development leaves the circuit pattern — the photographic paper of PCB imaging.

### 演示注解
Figure note: PET / photosensitive layer / PE, a three-layer roll.

### 正文分点
#### Three-layer structure: laminate, expose, develop, etch
The three layers each handle one stretch of the process from outside in: the outer PET carrier film (commonly in the 12–25 μm class) supports the photosensitive layer and blocks atmospheric oxygen — oxygen inhibits radical polymerization, so it must stay on during exposure; the middle photosensitive layer (commonly in the 15–40 μm class) sets resolution and etch resistance; the inner PE release film (about 20 μm) is peeled off before lamination and keeps the photosensitive layer clean. Before lamination the copper surface must be clean and its roughness inside the process window, or development tends to leave resist residue and ragged edges.
The process is laminate-expose-develop-etch: the roll goes on the machine, hot rollers press the film down, UV exposes it, then the PET is peeled off and the board rests a while so polymerization completes, after which a weak alkaline aqueous solution develops it, and finally etching or plating follows, with strong alkali stripping the film. The window of every step is narrow — poor adhesion, under-exposure or incomplete development all carry defects downstream.

#### The photosensitive mechanism (radical polymerization / photodecomposition)
The negative type is mainstream: monomers in the photosensitive layer undergo radical polymerization initiated by the photoinitiator, the exposed areas crosslink into a network and no longer dissolve in the developer, and the unexposed areas wash away — the pattern left is the reverse of the master, hence negative. The positive type is the opposite: exposed areas decompose and disappear during development, used for special processes.
Three parameters matter most in engineering: too little exposure energy leaves the resist under-crosslinked, so development bites the edges and fine lines break; too much energy scatters light inside the resist, fattening lines and merging fine ones. After exposure the board must rest for a dozen minutes or so before development so polymerization completes; developer concentration, temperature and spray pressure follow the model sheet, and incomplete development leaves a thin resist scum that damages the later etch.

#### Progress in precision and resolution
Dry film precision is set jointly by photosensitive-layer thickness × exposure method × lamination quality: the thinner the layer, the less light scatters inside it and the finer the resolvable line width and space. Industry line width and space shrank from the early 100 μm all the way to the 25–50 μm class common in volume production today; thin dry film with laser direct imaging (LDI, which skips the master and scans the exposure directly) lifts alignment accuracy and fine-line capability another notch. Beyond that is substrate-level semi-additive processing, using ultra-thin dry film from a few to a dozen micrometers to push line width and space below 20 μm. The price is weak etch resistance of thin film, a narrower etch and plating window, and higher demands on copper flatness and cleanliness.

#### Selection and common pitfalls
Selection starts from what the step needs the film to do: inner-layer etching needs etch resistance, where thin film suffices and gives high resolution; outer-layer pattern plating must withstand the plating bath and long current, so pick a thicker grade with better adhesion; substrate-level semi-additive work can only use ultra-thin dry film. Second look at the board surface: copper-clad flatness, copper thickness and board thickness set the lamination parameters, and temperature, pressure and speed must be tuned to the equipment and the model — bubbles and wrinkles are the number-one source of exposure defects.
Two common pitfalls: treating thicker dry film as always safer — thick film resolves poorly, so fine lines cannot be made; and leaving laminated boards lying around — unexposed film must be kept dark and used within its shelf life by batch, and exposed boards must not sit long before development.

### 使用场景
**什么时候用**

- PCB inner-layer and outer-layer pattern transfer
- Plated-through-hole copper plating resist
- Fine lines (≤50 μm)
- Flexible boards (FPC) and continuous lamination and pattern transfer on roll-to-roll lines
- Resist patterns for precision metal etching parts such as lead frames

**什么时候不用**

- Where lamination alignment must be very precise
- Waste film recovery (it contains both PET and the photosensitive layer)
- Sub-10 μm ultra-fine patterns — liquid photoresist resolves finer
- Curved or irregular substrates — dry film will not lie flat and wrinkles easily

### 容易混淆
- vs **photoresist**：liquid photoresist is spin-coated (semiconductor grade) and dry film is a solid laminated film (PCB grade) — the split of precision and efficiency.
- vs **solder-paste**：solder paste is a joining material and dry film a pattern-transfer material — upstream and downstream in PCB processing.
- vs **abf-film**：dry film is a temporary resist for pattern transfer and is stripped after etching or plating; ABF is a permanent interlayer dielectric that stays in the board after lamination. Both are called film, one handles the pattern and the other insulation, and their process position and service life are entirely different. When selecting, first ask whether the layer stays in the board or comes off, and the answer follows.

### 选择题
Why can dry film be exposed right after it is laminated?
- A. Dry film is liquid photoresist pre-coated on a paper base
- B. A three-layer structure: peel the release film and laminate to the copper-clad board → UV exposure → development → copper plating or etching
- C. The dry film forms itself into a film on the copper before exposure
- D. Dry film activates on heat and exposure is only a trigger

答案: B

解析: The three-layer structure of dry film (PET cover film / photosensitive layer / PE release film) — peel the release film and laminate onto the copper-clad board → UV exposure (the photosensitive layer crosslinks or decomposes) → development (removes the unexposed part) → copper plating or etching.

### 接下来学什么
- [[photoresist]] —— photoresist comparison
- [[solder-paste]] —— solder paste comparison

### 来源
- Industry common position (as of 2026-10)
