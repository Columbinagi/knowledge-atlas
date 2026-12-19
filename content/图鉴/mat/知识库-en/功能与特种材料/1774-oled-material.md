## 1774. OLED Emissive Material

- id: `oled-material`
- 主题: `t7`

### 是什么
OLED emissive material is the organic small molecules and polymers that light up on their own when powered - red, green and blue emissive layers form every pixel, and "each dot lights itself" is the turning point in the history of displays. It sits between anode and cathode and relies on electrons and holes recombining in the emissive layer into excitons that emit light when they relax, so no backlight and no liquid-crystal valve is needed. By film-forming route it splits into evaporation small molecules and printable soluble materials; by emission mechanism into the fluorescent, phosphorescent and TADF generations. The materials are sensitive to water, oxygen and ultraviolet, and evaluation centres on three items: emission colour, efficiency and operating life.

### 别名
Organic electroluminescent material, OLED organic material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="OLED emissive material schematic: the cathode injects electrons and the anode injects holes, which recombine in the emissive layer into excitons that radiate light - the colour is set by molecular structure; red, green and blue subpixels light on their own and are true black when unpowered, against the residual backlight of an LCD; blue life is the last shortfall"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">OLED: molecules that light when powered</text><rect x="30" y="44" width="140" height="8" fill="var(--text-3)"/><rect x="30" y="52" width="140" height="10" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="30" y="62" width="140" height="14" fill="var(--brand)"/><rect x="30" y="76" width="140" height="10" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="30" y="86" width="140" height="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1"/><rect x="30" y="94" width="140" height="10" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><circle cx="100" cy="69" r="5" fill="var(--orange)"/><line x1="92" y1="64" x2="84" y2="56" stroke="var(--orange)" stroke-width="1.2"/><line x1="108" y1="64" x2="116" y2="56" stroke="var(--orange)" stroke-width="1.2"/><text x="176" y="52" text-anchor="start" font-size="12" fill="var(--text-3)">Cathode↓</text><text x="176" y="72" text-anchor="start" font-size="12" fill="var(--brand)">Emissive layer</text><text x="176" y="92" text-anchor="start" font-size="12" fill="var(--text-3)">Anode·holes↑</text><text x="108.6" y="120" text-anchor="middle" font-size="12" fill="var(--text-3)">Colour = molecular structure</text><rect x="230" y="50" width="36" height="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="248" y="57" text-anchor="middle" font-size="12" fill="var(--text-2)">Red</text><rect x="272" y="50" width="36" height="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="290" y="67" text-anchor="middle" font-size="12" fill="var(--text-2)">Green</text><rect x="314" y="50" width="36" height="26" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="332" y="67" text-anchor="middle" font-size="12" fill="var(--text-2)">Blue</text><rect x="230" y="96" width="36" height="26" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="248" y="113" text-anchor="middle" font-size="12" fill="var(--text-2)">Black</text><text x="276" y="108" text-anchor="start" font-size="12" fill="var(--text-2)">Off = true black</text><text x="276" y="126" text-anchor="start" font-size="12" fill="var(--text-3)">LCD leaks light</text><text x="200" y="158" text-anchor="middle" font-size="12" fill="var(--text-2)">Evaporation dear, printing cheap - two tracks</text><text x="200" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Red and green mature; blue life is the gap</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Backlight vs self-emissive - each dot lights</text></svg>
```

### 一句话
The cathode injects electrons and the anode injects holes; they recombine in the emissive layer into excitons, which relax and radiate - the colour is set by molecular structure, so "choosing the molecule is choosing the colour"; each pixel emits on its own and is true black when unpowered, so contrast naturally beats backlit LCD; red and green phosphors are mature, and blue life is the last hard bone.

### 演示注解
Figure note: in the left stack the orange dot is the electron-hole recombination point that emits, and the orange rays are the light output; the three colour subpixels and the "black" block on the right explain where pure black comes from, and the bottom lines give the production tracks and the blue shortfall.

### 正文分点
#### The organic path of electroluminescence
Electrons and holes recombine in the emissive layer into excitons, which relax and radiate photons - the emission colour is set by molecular structure, so "choosing the molecule is choosing the colour"; the fluorescent, phosphorescent and TADF generations keep raising the ceiling of internal quantum efficiency. The first, fluorescent generation can only use about a quarter of the singlet excitons, so its efficiency ceiling is plain; the second, phosphorescent generation uses heavy-metal complexes such as iridium and platinum for spin-orbit coupling, letting triplet states emit too, which is why red and green were the first to commercialise; the third, TADF generation first upconverts triplets back to singlets and then emits, trying to reach high exciton utilisation without precious metals. The trade among the three routes is, in essence, a combination of efficiency, colour purity and life.

#### Two production lines: evaporation and printing
Small-molecule materials use vacuum evaporation (high precision, low material utilisation), and soluble polymers go to printing (inkjet or gravure) - "evaporation is dear but mature, printing saves but needs work" is the twin track of industrialisation. Evaporation heats and sublimates material into a film inside a high-vacuum chamber, pixel boundaries rely on fine mask alignment, material utilisation is usually only a few tenths, and large panels still have to solve mask deformation; printing instead formulates the material into an ink and jets it onto the substrate pixel by pixel, in theory saving material and suiting large sizes and flexibility, with the difficulty in ink-drop spreading and uniformity across multilayer interfaces. Fix the production line before choosing a material: for the same colour, evaporation and printing want different molecular designs.

#### Blue light is the last hard bone
Red and green phosphors are mature and commercial - blue phosphor and deep-blue materials have always been short-lived, and "blue life" is one of the last shortfalls of OLED against LCD; molecular engineering such as deuteriation is the current answer. Blue photons carry high energy, so the material breaks bonds and degrades more easily in the excited state, and high colour purity must be balanced against high efficiency, while the skeletons available are few to begin with. The industry compromise is to hold production with fluorescent blue first and then phase in phosphorescent and TADF blue. Deuteriation replaces easily broken carbon-hydrogen bonds with carbon-deuterium bonds and raises bond energy, a common life-extension measure; device structure, host material and packaging also share the life pressure.

#### Division of labour in the stack
An OLED screen is more than emissive material: anode, hole injection and transport layers, emissive layer, electron transport layer and cathode each have their part, "guiding" electrons and holes into the emissive layer and confining where excitons recombine. The emissive layer splits into "host" and "guest (dopant)": the host transfers energy, the guest emits, the guest is doped in very small amounts, and the colour follows it. For white lighting, stack multi-colour emissive units or dope several colours into one layer. Judging an emissive material means looking not only at its own efficiency but at its energy-level match with neighbouring layers in a concrete stack.

### 使用场景
**什么时候用**

- Emissive layers of phone and TV OLED panels, white lighting panels, transparent and flexible displays
- TVs, monitors and automotive panels that demand high contrast and fast response
- Small and medium display modules for foldable and rollable terminals

**什么时候不用**

- Very-high-brightness static displays (outdoor big screens) - Mini LED and direct-view LED resist burn-in better
- Low-cost high-volume product lines - LCD is still the king of value
- Low-cost schemes whose packaging cannot block water and oxygen - the material decays fast on contact with them
- Mainly long-lit static information screens - burn-in risk is higher than LCD

### 容易混淆
- vs **liquid-crystal display (LCD)**：self-emission versus backlight filtering - LCD "filters" colour out of a backlight through a liquid-crystal valve, while OLED pixels emit on their own and can give pure black and flexibility; "the backlight era and the self-emissive era".
- vs **yag-phosphor**：light conversion versus self-emission - the phosphor "recolours blue light", the OLED material "lights itself by electricity"; the energy source and the device structure both differ.
- vs **quantum-dot emissive material (QLED)**：both are self-emissive routes - OLED emits through excitons of organic molecules, quantum dots through the size effect of inorganic nanocrystals; quantum dots give higher colour purity and better life potential, but in electroluminescent form QLED mass production still trails OLED.

### 选择题
Why can an OLED screen show "pure black" while an LCD cannot? The materials-science root is?
- A. OLED pixels emit on their own - unpowered means unlit, so black is truly off, while an LCD backlight is always on and black is only "filtered clean"
- B. OLED has higher resolution
- C. OLED saves power
- D. LCD has more bad pixels

答案: A

解析: The physical ceiling of contrast comes from whether black can be made - a self-emissive pixel is true black when switched off, while a transmissive LCD backlight always leaks some residual light; this is a native advantage brought by the device structure (self-emissive materials).

### 接下来学什么
- [[ito]] —— the transparent electrode of OLED
- [[yag-phosphor]] —— the counterpart on the light-conversion route

### 来源
- GB/T 20871 and other standard systems for organic light-emitting materials (general)
- The fluorescent, phosphorescent and TADF generations and the evaporation-printing twin track are common display industry practice (as of 2026-10)
