## 1794. Liquid Crystal Material

- id: `liquid-crystal`
- 主题: `t7`

### 是什么
Liquid crystal material is a mesophase substance that combines liquid fluidity with ordered molecular orientation - an electric field flips the orientation and the optical properties follow, the queen of display in the backlight era. It neither emits nor absorbs light itself; it only changes the polarization state of light passing through it, so two polarizers sandwiching a liquid crystal layer make an electrically controlled light valve. A typical molecule is rod shaped: a rigid aromatic ring core carries the anisotropy and a flexible tail chain carries the fluidity, and only a large length-to-diameter ratio forms a mesophase between the melting point and the clearing point. A commercial liquid crystal is a mixed formulation of many single compounds that satisfies temperature range, birefringence, dielectric anisotropy and response speed at once; displays overwhelmingly use the nematic phase.

### 别名
Mesophase material, liquid crystal molecule, LC material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Liquid crystal material: rod molecules both flow and keep orientational order - with no voltage the molecules twist and rotate the polarization so light passes, while a voltage stands them up and the polarizer blocks it; electrically controlled birefringence makes a light valve, and LCD filters light where OLED emits its own"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Liquid crystal: an electric valve</text><rect x="14" y="36" width="180" height="84" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">No voltage·molecules twist</text><line x1="38" y1="76" x2="50" y2="66" stroke="var(--text-3)" stroke-width="2"/><line x1="62" y1="66" x2="74" y2="76" stroke="var(--text-3)" stroke-width="2"/><line x1="86" y1="76" x2="98" y2="66" stroke="var(--text-3)" stroke-width="2"/><line x1="110" y1="66" x2="122" y2="76" stroke="var(--text-3)" stroke-width="2"/><line x1="24" y1="108" x2="180" y2="108" stroke="var(--brand)" stroke-width="1.5"/><polygon points="178,104 178,112 186,108" fill="var(--brand)"/><text x="104" y="134" text-anchor="middle" font-size="12" fill="var(--text-3)">Twist 90: light passes</text><rect x="206" y="36" width="180" height="84" rx="8" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">Voltage on·molecules stand</text><line x1="250" y1="62" x2="250" y2="90" stroke="var(--text-2)" stroke-width="2"/><line x1="272" y1="62" x2="272" y2="90" stroke="var(--text-2)" stroke-width="2"/><line x1="294" y1="62" x2="294" y2="90" stroke="var(--text-2)" stroke-width="2"/><line x1="316" y1="62" x2="316" y2="90" stroke="var(--text-2)" stroke-width="2"/><line x1="338" y1="62" x2="338" y2="90" stroke="var(--text-2)" stroke-width="2"/><line x1="216" y1="108" x2="266" y2="108" stroke="var(--brand)" stroke-width="1.5"/><polygon points="264,104 264,112 272,108" fill="var(--brand)"/><path d="M278 102 L290 114 M290 102 L278 114" stroke="var(--red)" stroke-width="1.5" fill="none"/><text x="296" y="134" text-anchor="middle" font-size="12" fill="var(--text-3)">Polarization kept, light blocked</text><line x1="40" y1="150" x2="70" y2="150" stroke="var(--text-2)" stroke-width="2.5"/><path d="M70 150 q5 -4 10 0 q5 4 10 0" stroke="var(--text-3)" fill="none" stroke-width="1.2"/><text x="60" y="168" text-anchor="middle" font-size="12" fill="var(--text-3)">Rigid rod core, flexible tail</text><text x="240" y="152" text-anchor="start" font-size="12" fill="var(--text-2)">LCD: reroutes the light</text><text x="240" y="170" text-anchor="start" font-size="12" fill="var(--text-2)">OLED: emits its own light</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Backlight queen: TN, VA, IPS modes</text></svg>
```

### 一句话
A rod molecule flows like a liquid yet keeps orientational order like a crystal - change the orientation with voltage and the polarization state follows, so the light valve between two polarizers opens and closes into pixel bright and dark; a liquid crystal is a light router, not a light source, and the filtering route and the self-emitting OLED route each hold half the wall.

### 演示注解
Figure note: the two boxes at left are the comparison of no voltage and with voltage - the slanted lines turn vertical and the light path changes from passing to a red cross blocking it; the small diagram at lower left is the molecule shape of rigid rod core plus flexible tail, and the two lines at lower right are the dispute of routes.

### 正文分点
#### The intermediate state of a soft crystal
Liquid crystal molecules, a rigid rod core plus a flexible tail, both flow and keep orientational order within a temperature interval - the movability of a liquid and the anisotropy of a crystal in one; outside the interval it degrades into an ordinary liquid or crystal.

The two ends of this interval have their own names: heating to the clearing point makes an isotropic liquid and cooling to the melting point crystallizes; a display device must stay in the liquid crystal phase over its working temperature range, so wide-temperature mixtures push the freezing point down and the clearing point up. The ordered molecular packing brings optical anisotropy: light of different polarization directions sees different refractive indices, which is birefringence and the physical basis on which a liquid crystal can turn the plane of polarization.

#### The display principle of electrically controlled birefringence
Applying a field flips the molecular orientation, the polarization of the incoming polarized light is changed, and the polarizer valve opens or closes - that is where pixel bright and dark come from; TN, VA and IPS are family names of three orientation modes, trading response speed against viewing angle.

TN relies on a twisted arrangement, cheap and fast, with middling viewing angle and contrast; VA relies on vertical alignment, with a good black state and high contrast but slower response and heavy demands on viewing angle compensation; IPS turns the molecules in the plane with a lateral field, giving good viewing angle and color at some cost in transmittance and response. All three share one material logic: the liquid crystal layer emits nothing and only decides how far to turn the polarization.

#### The route dispute with OLED
LCD filters light with a backlight and a liquid crystal valve while OLED pixels emit for themselves - OLED wins on contrast and flexibility, LCD is steady on life and cost, and the residual strength of the backlight route keeps LCD holding half the wall in large screens and the mid and low end.

The difference is in material and structure: the LCD liquid crystal layer only modulates light and its brightness ceiling is limited by backlight and polarizer losses, with the black state relying on closing the valve yet leaking a little light; the organic emitting layer of OLED consumes material life every time it lights, blue emitters fade fastest, and large size with high brightness is the harder case for OLED. Middle routes are growing too: Mini LED backlights with liquid crystal do local dimming to pull the black state near OLED, and quantum dot films restore the color gamut.

#### Mixed formulations and key parameters
A display liquid crystal is a formulation product: a single compound rarely satisfies a wide temperature range, high birefringence, low viscosity and suitable dielectric anisotropy together, so many single compounds are compounded to bring every metric into the usable window.

Four parameters matter: the clearing point and freezing point set the working temperature range; the birefringence difference sets layer thickness and response; the dielectric anisotropy sets the driving voltage; the rotational viscosity sets the response speed - they pull against each other, so formulation design is trade-off. Panel makers order by mixed crystal grade, and the same grade further splits into low-temperature variants and voltage bins; incoming material must be checked for phase transition temperatures and electrical parameters of the lot, since moisture and ionic impurities drag down voltage holding ratio and cause image sticking.

### 使用场景
**什么时候用**

- TV and monitor panels, vehicle instrument and phone mid and low end screens, smart window dimming films (PDLC)
- Projector light valves (LCoS) and automotive center consoles, electronic shelf labels and other small and medium displays

**什么时候不用**

- Deep black and flexible displays - OLED is irreplaceable
- Outdoor displays at extreme low temperature - liquid crystal response slows in the cold
- Displays needing very high outdoor brightness and extremely long life - backlight and polarizer losses are obvious limits

### 容易混淆
- vs **oled-material**：Filtering against self-emission - the liquid crystal reroutes the light and OLED emits its own; OLED wins on black state, viewing angle and flexibility, LCD wins on life and cost.
- vs **quartz-crystal quartz crystal**：Both carry the crystal character yet are entirely different - quartz is a solid atomic lattice (a hard piezoelectric crystal) and a liquid crystal is a molecular orientation phase (a soft crystal that flows); a classic trap of one word, two meanings.
- vs **lcp liquid crystal polymer**：Both called liquid crystal, the uses fork - LCP freezes the liquid crystal order into a polymer for heat-resistant structural parts and high-frequency connectors, neither flowing nor electrically controlled; a display liquid crystal is a flowing small-molecule mixture that a field can flip - the same name, one is a plastic and one is a light valve.

### 选择题
Liquid crystal displays depend on two polarizers while OLED does not - the materials reason behind this is?
- A. OLED is more advanced
- B. Polarizers are cheaper
- C. A liquid crystal neither emits nor absorbs light and controls light by changing the polarization state - it must pair with polarizers to form a light valve; OLED emits for itself and directly controls each pixel
- D. Liquid crystal is transparent

答案: C

解析: A liquid crystal is a light router, not a light source - it performs a polarization operation on incoming light, so both sides of the router need a source and an analyzer; a self-emitting OLED merges routing and emission, and the structural necessity of the polarizer disappears.

### 接下来学什么
- [[oled-material]] —— the contrast of the self-emitting route
- [[ito]] —— the transparent electrode both displays share

### 来源
- GB/T 25276 and related liquid crystal material standard system (general)
- Mesophase theory and the TN, VA and IPS modes are general industry practice (as of 2026-10)
