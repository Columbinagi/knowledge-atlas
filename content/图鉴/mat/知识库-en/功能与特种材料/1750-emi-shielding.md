## 1750. EMI Shielding Material

- id: `emi-shielding`
- 主题: `t7`

### 是什么
EMI shielding materials are functional materials that wrap a device in a continuous isolating barrier using high electrical conductivity or high magnetic permeability: the incident electromagnetic wave is reflected at the surface, and the part that enters the material is absorbed and lost, so the device neither interferes with others nor is interfered with. It is the passive protective element in electromagnetic compatibility (EMC) design, and common forms include metal housings and shielding cans, conductive rubber gaskets and conductive fabric, conductive coatings and electroplated layers, wave-absorbing patches and ferrite tiles, plus ventilation waveguide windows and filter connectors. Shielding effectiveness is measured in dB and the larger the number the stronger the isolation; material selection starts with frequency - high-frequency waves rely on conductivity for reflection and loss, while low-frequency magnetic fields need a high-permeability material to bypass the flux. In engineering it rarely appears alone; it always joins structure, grounding and filtering to form a complete EMC scheme.

### 别名
EMI shielding material, electromagnetic compatibility (EMC) protective material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="EMI shielding material: most of an incident wave is reflected by a good-conductor wall and part is absorbed; seams and apertures are leak paths that conductive gaskets must plug; the material families are metal housings that reflect, gaskets that seal seams, absorber foam that absorbs and conductive fabric that metallizes a surface; low-frequency magnetic fields need a high-permeability alloy"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Shielding: reflect, absorb, leak at seams</text><rect x="150" y="36" width="30" height="52" fill="var(--brand)"/><rect x="150" y="112" width="30" height="52" fill="var(--brand)"/><line x1="40" y1="64" x2="108" y2="64" stroke="var(--text-3)" stroke-width="1.5"/><polygon points="106,60 106,68 114,64" fill="var(--text-3)"/><line x1="40" y1="136" x2="108" y2="136" stroke="var(--text-3)" stroke-width="1.5"/><polygon points="106,132 106,140 114,136" fill="var(--text-3)"/><line x1="40" y1="100" x2="146" y2="100" stroke="var(--text-3)" stroke-width="1.5"/><line x1="146" y1="76" x2="112" y2="76" stroke="var(--text-2)" stroke-width="1.5"/><polygon points="114,72 114,80 106,76" fill="var(--text-2)"/><text x="128" y="70" text-anchor="middle" font-size="12" fill="var(--text-2)">Reflect</text><line x1="152" y1="136" x2="178" y2="136" stroke="var(--orange)" stroke-width="2" stroke-dasharray="3 2"/><text x="186" y="140" text-anchor="start" font-size="12" fill="var(--orange)">Absorb</text><line x1="152" y1="100" x2="228" y2="100" stroke="var(--red)" stroke-width="2"/><polygon points="226,95 226,105 234,100" fill="var(--red)"/><text x="192" y="92" text-anchor="middle" font-size="12" fill="var(--red)">Seam leak</text><rect x="240" y="44" width="146" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="313" y="61" text-anchor="middle" font-size="12" fill="var(--text-2)">Metal housing: reflects</text><rect x="240" y="76" width="146" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="313" y="93" text-anchor="middle" font-size="12" fill="var(--text-2)">Gasket seals seams</text><rect x="240" y="108" width="146" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="313" y="125" text-anchor="middle" font-size="12" fill="var(--text-2)">Absorber foam: absorbs</text><rect x="240" y="140" width="146" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="313" y="157" text-anchor="middle" font-size="12" fill="var(--text-2)">Coating: metal skin</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Reflect via conductivity, absorb via loss</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Half of shielding is detail: seams decide</text></svg>
```

### 一句话
Good conductor walls reflect most of the wave back and the rest is absorbed and lost inside the material; but a shield always loses at discontinuities - seams, apertures and cable penetrations are leak paths, and conductive gaskets, waveguide windows and filters are compulsory engineering; low-frequency magnetic fields need a high-permeability alloy instead.

### 演示注解
Figure note: on the left three arrows hit the brand-colored shield wall - the upper one bounces back (reflection), the lower one fades away (absorption), and the red arrow squeezing out of the seam is leakage; the four boxes on the right put each material family in its seat.

### 正文分点
#### Shielding = reflection + absorption + multiple reflections
Shielding effectiveness splits into three accounts: interface reflection (the wave impedance of a good conductor differs from that of air by orders of magnitude, so most of the wave bounces back before it enters the material), absorption loss (the part that enters is turned into heat by electrical and magnetic losses), and multiple reflections inside a thin layer (they add up in thin metal sheets and plated layers). Low-frequency magnetic shielding takes another route, giving the flux a low-resistance bypass through a high-permeability material. At high frequency the current concentrates in a thin surface layer (skin effect), and once the wall is thicker than the skin depth it can be treated as a continuous conductor. Reflective types pursue high conductivity while absorbing types pursue low reflection and high loss - the goals differ, so do not select them on one set of figures.

#### A shield fails at the seam
The body of the shield shell is almost never the weak point; leakage all comes from structural discontinuities: cover plate joints, cooling apertures, connector and cable penetrations, display windows. Industry experience is that apertures must be kept to the order of a few tenths of the minimum working wavelength to be essentially negligible, and as they approach a fraction of the wavelength leakage rises fast; long seams are judged by length and are also affected by contact resistance and oxidation. The countermeasures are conductive gaskets that compress the seam shut, waveguide windows on vents, and filter connectors or shielded cable backshells grounded at the penetration. However well the shell is made, one unsealed seam can void the whole unit's specification.

#### Each material family takes its seat
Metal housings and shielding cans: mainly reflective, structural parts double as the shield, lowest cost, suited to whole-unit level. Conductive rubber and conductive fabric gaskets: they treat seams specifically, keeping a continuous conductive path under compression, and must balance rebound against contact resistance. Conductive coatings and plated layers: they metallize the surface of plastic parts and save the weight of a metal shell, with film thickness and adhesion per specification class. Absorber foam, ferrite tiles and absorbing coatings: they eat energy through magnetic and dielectric loss, used on RF modules and in anechoic chambers. Low-frequency magnetic fields need a high-permeability alloy instead, on the principle of giving the flux a low-resistance bypass.

#### Three questions before selection
First, frequency: from magnetic fields of tens of hertz to millimeter waves of tens of gigahertz, no single material covers it all, so fix the main band first. Second, leak path: is the unit dominated by housing seams or by cables and connectors - housing problems call for gaskets, cable problems call for filters and shielding layers. Third, cost and serviceability: shielding effectiveness is not better the higher it goes, and most unit specifications sit in the tens of dB range, where enough is enough; a demountable structure must leave compression allowance for the gasket. Once the three questions are answered the material list is essentially fixed, and only then do grade designation and acceptance come up.

### 使用场景
**什么时候用**

- Communication equipment cabinets and RF modules, protection of medical and precision instruments, anechoic chambers and secure rooms
- Module shielding cans and connector gaskets in automotive electronics and charging piles - a common configuration for whole-vehicle EMC certification

**什么时候不用**

- Using a thin high-conductivity shell to shield a low-frequency magnetic field - use high-permeability permalloy or a thick ferromagnetic body instead
- One-off products with no EMC requirement - the cost is wasted
- Low-frequency analog circuits that already have system-level filtering, grounding and layout optimization - stacking on more shielding usually brings little

### 容易混淆
- vs **wave-absorbing material**：One bounces it back and the other eats it - shielding blocks outflow or intrusion by reflection, while absorbing hides by loss with no reflection; radar stealth uses absorbers, cabinet leakage control uses shielding.
- vs **permalloy**：A division by frequency band - high-permeability alloy treats low-frequency magnetic fields (flux bypass), while conventional EMI shielding treats high-frequency waves (reflection and absorption); magnetism for magnetic fields, conductivity for waves.
- vs **grounding design**：Shielding blocks and grounding drains - a shield only works when grounded at low resistance, and a floating metal shell becomes a coupling antenna.

### 选择题
The shielding shell of a cabinet is intact overall yet still leaks electromagnetic waves. The most suspect location is?
- A. Seams, apertures and cable penetrations - leakage of the shield at structural discontinuities
- B. The metal sheet itself
- C. Sheet thickness
- D. Sheet color

答案: A

解析: Electromagnetic waves slip through discontinuities - leakage rises sharply when aperture and seam size approaches a fraction of the wavelength; engineering seals seams with conductive gaskets, vents through waveguide windows and handles cable penetrations with filters, and the detail decides success.

### 接下来学什么
- [[conductive-rubber]] —— the conductive gasket that seals seams
- [[permalloy]] —— the dedicated material for low-frequency magnetic shielding

### 来源
- GB/T 30142-2013《平面型电磁屏蔽材料屏蔽效能测量方法》(Measuring method of shielding effectiveness of planar EMI shielding materials) and other EMI shielding standards (general)
- The reflection-absorption mechanism and the aperture-leakage rule are common EMC industry practice (as of 2026-10)