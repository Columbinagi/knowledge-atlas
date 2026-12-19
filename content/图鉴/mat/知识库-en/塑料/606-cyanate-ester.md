## 606. Cyanate Ester Resin

- id: `cyanate-ester`
- 主题: `t2`
- 分类: `c10`

### 是什么
Cyanate ester resin is a thermosetting resin whose monomer carries a cyanate ester group (—OCN) at each end and, on heating, cyclises and trimerises into a symmetrical triazine ring network. Its core selling point is electrical: after curing the polar groups are locked inside the ring, so dielectric constant and dielectric loss are both low, they vary little with frequency, and water uptake is low too, which is why high-frequency circuit boards and satellite antennas — cases where neither the signal nor the wet state may drift — take it as a high-end matrix. Its process form is close to epoxy: prepreg, resin glue for copper-clad laminate and B-stage sheet, plus casting and moulding compounds; cure is by heat, usually requiring a higher temperature and a post-cure, and the catalyst system sets the cure window. It costs one notch more than epoxy, and its volume concentrates in communications, aerospace and radar, where loss is sensitive.

### 别名
CE resin, cyanate ester

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Cyanate ester schematic: curing forms a symmetrical triazine ring network, polar groups locked in and both dielectric losses low; a high-frequency signal passes with little attenuation, low water uptake keeps the wet state steady"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Cyanate ester: low-dielectric network</text><rect x="14" y="34" width="180" height="140" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="104" y="54" text-anchor="middle" font-size="12" fill="var(--text-2)">Symmetrical triazine net</text><polygon points="104,76 126,89 126,115 104,128 82,115 82,89" fill="none" stroke="var(--brand)" stroke-width="1.5"/><circle cx="104" cy="102" r="6" fill="var(--brand)"/><polygon points="158,96 172,104 172,120 158,128 144,120 144,104" fill="none" stroke="var(--border)" stroke-width="1.5"/><line x1="126" y1="102" x2="144" y2="110" stroke="var(--border)" stroke-width="1.5"/><text x="104" y="150" text-anchor="middle" font-size="12" fill="var(--text-2)">Polar groups locked in</text><text x="104" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Dk, Df low · stable</text><line x1="200" y1="44" x2="200" y2="168" stroke="var(--border)" stroke-width="1.5"/><rect x="206" y="34" width="180" height="140" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="296" y="54" text-anchor="middle" font-size="12" fill="var(--text-2)">mm-wave crosses board</text><path d="M 224 110 Q 234 90 244 110 Q 254 130 264 110 Q 274 90 284 110 Q 294 130 304 110 Q 314 90 324 110 Q 334 130 344 110" fill="none" stroke="var(--brand)" stroke-width="1.5"/><text x="296" y="140" text-anchor="middle" font-size="12" fill="var(--text-2)">Signal fast · loss low</text><text x="296" y="158" text-anchor="middle" font-size="12" fill="var(--orange)">Low uptake: no drift</text><rect x="14" y="190" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="205" text-anchor="middle" font-size="12" fill="var(--on-brand)">Above GHz: epoxy Df an order higher, CE presses loss down</text></svg>
```

### 一句话
Curing forms a symmetrical triazine ring network with the polar groups locked in — dielectric constant and loss both low and stable over frequency, so millimetre-wave and satellite links lose less signal and the wet state does not drift.

### 演示注解
Figure note: the hexagon in the left box is the triazine crosslinked net with polarity locked in; the sine wave in the right box is a high-frequency signal crossing the board, and the orange text points to low water uptake as the supporting advantage.

### 正文分点
#### The Low-Dielectric Magic of the Triazine Network
On heating, the three —OCN groups of a cyanate ester monomer cyclise into a six-membered triazine ring, and rings are joined by aromatic skeletons into a highly symmetrical crosslinked network. The key is polarity: the triazine ring draws polar groups inside itself, so dipoles cannot easily flip with the external field, hence low dielectric loss; a symmetrical network with little free volume also gives a low dielectric constant, and both stay fairly flat from low frequency all the way to the millimetre band. For high-frequency design, "stable Dk and low Df" directly decide signal attenuation and phase shift, and decide whether impedance control can be calculated. Epoxy has Df an order of magnitude higher in the high band, and that is the fundamental reason cyanate ester is preferred above GHz — not strength or heat resistance.

#### The Low-Water-Uptake Duel with Epoxy
Moisture is the invisible killer of high-frequency laminates: water molecules are strongly polar, and once they work into the resin, Dk and Df both rise and dimensions swell with them. The cured cyanate ester network has few hydroxyls able to hold water and little free volume, so water uptake is clearly below epoxy and the wet electrical drift is small — "the board does not drift even at sea or in the sky" is exactly this point. Its adhesion to copper foil and its wetting of glass cloth are close to the epoxy system too, so a copper-clad laminate plant can change the recipe without changing the whole line, and the conversion cost stays controlled. The price is in curing: cyanate ester cures at high temperature and is rather brittle, so it is often blended with epoxy or bismaleimide, and the recipe and cure schedule must follow the laminate plant's process document.

#### The Matrix of Aerospace Composites
Satellites and space structures ask materials to be "light, stable and clean": light comes from carbon-fibre composites, stable from dimensional stability and low moisture uptake of the resin, clean from low outgassing in vacuum. Cyanate ester suits all three — low cure shrinkage, small dimensional change after moisture uptake, and outgassing in vacuum judged by common criteria such as ASTM E595 passes easily — so antenna reflectors, optical bench mounts and satellite bus structures often choose it. Radomes are another line: wave-transparent materials need a low and stable dielectric constant, and cyanate ester with quartz fibre or glass fibre can build broadband wave-transparent structures. Its weak points are clear as well — brittle, slow to cure, and complex shapes and thick walls need process experience to make up.

#### How to Use and How to Choose
Choosing cyanate ester usually does not start from "strength" but from the "loss budget": first calculate the attenuation and phase shift allowed in the working band, then check whether the board's Dk and Df suffice, and only then set the rung among epoxy, cyanate ester and polyimide. The second criterion is environment: at sea or in the sky, high humidity or vacuum, water uptake and outgassing weigh heavily. The third is process: copper-clad lamination, prepreg autoclave and casting have different cure windows, and the grade must follow the forming route — board material cannot be used for casting. On modification, blending with epoxy improves toughness and lowers cost, blending with bismaleimide raises heat resistance further, and the exact ratio and cure schedule follow the supplier data sheet.

### 使用场景
**什么时候用**

- High-frequency high-speed copper-clad laminate, satellite antenna and optical structure composites, radomes
- Boards for millimetre-wave radar and phased-array antennas — stable Dk and Df make impedance and phase shift calculable
- Space structural parts requiring low vacuum outgassing — outgassing judged by common criteria

**什么时候不用**

- Ordinary civil circuits — epoxy/FR-4 is cheap and sufficient
- High-volume low-cost products — cure cycle and price do not pay
- Cost-extreme consumer boards — the loss budget of epoxy FR-4 suffices

### 容易混淆
- vs **EP Epoxy Resin**：a generational gap in dielectric performance — epoxy has Df an order of magnitude higher and loses noticeably at high frequency; "above GHz look for cyanate ester".
- vs **PI Polyimide**：two flexible and rigid high-end routes — PI film takes high temperature (flexible boards), cyanate ester makes rigid high-frequency boards; "flexible goes to PI, high frequency goes to CE".
- vs **BMI Bismaleimide**：another high-end route in the same temperature band — BMI takes heat resistance and load-bearing from the imide ring, cyanate ester takes low dielectric and low moisture from the triazine ring; "load-bearing structure looks to BMI, wave-transparent high frequency looks to CE".

### 选择题
For millimetre-wave radar boards, the core index for choosing a cyanate ester matrix rather than epoxy is?
- A. Low dielectric loss that stays stable with frequency — signal attenuation and phase shift are controllable in the millimetre band
- B. Higher strength
- C. Cheaper
- D. Faster curing

答案: A

解析: The wavelength of the millimetre wave is only at the millimetre scale — dielectric loss and dielectric constant fluctuation ruin beam quality directly; the triazine network of cyanate ester presses both to a level epoxy cannot reach, and the price difference is paid back by performance.

### 接下来学什么
- [[ep]] —— the general matrix reference
- [[fr4]] —— the conventional copper-clad laminate reference

### 来源
- ISO 1043-1 (plastic symbols and abbreviated terms)
- Low dielectric loss class and aerospace applications are common high-performance resin industry convention (as of 2026-10)
