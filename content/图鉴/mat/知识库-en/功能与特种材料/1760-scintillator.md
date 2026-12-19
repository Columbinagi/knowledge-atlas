## 1760. Scintillator Crystal

- id: `scintillator`
- 主题: `t7`

### 是什么
A scintillator crystal is a class of inorganic crystals (NaI(Tl), LSO, GAGG and others) that convert high-energy photons into flashes of visible light when struck by X or gamma rays, and it is the first link of the radiation detection chain - the eye that sees rays in CT, PET and security scanners. It does not conduct itself: a photomultiplier tube or silicon photomultiplier behind it turns the flash into an electrical signal, which makes it the indirect conversion route as against the direct conversion of semiconductor detectors. The four parameters that rate it are light yield, decay time, energy resolution and density: light yield governs signal strength and energy resolution, decay time governs high count rates, density governs stopping power, and the four often pull against each other. Delivery forms are single-crystal rods, cut arrays and detector modules with reflector and housing.

### 别名
Scintillator, luminescent crystal

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Scintillator: X-rays and gamma rays strike the crystal and produce a faint flash, and a photomultiplier tube converts it into an electrical signal in a two-step indirect detection; NaI(Tl) is the hygroscopic veteran, BGO is dense with slow decay, and GAGG is high on both and stays dry; the PET crystal array is a pixel matrix"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Scintillator: the eye for rays</text><line x1="20" y1="80" x2="66" y2="80" stroke="var(--text-3)" stroke-width="1.5" stroke-dasharray="5 3"/><polygon points="64,76 64,84 72,80" fill="var(--text-3)"/><text x="45" y="70" text-anchor="middle" font-size="12" fill="var(--text-3)">X/γ rays</text><rect x="74" y="60" width="60" height="40" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="104" y="84" text-anchor="middle" font-size="12" fill="var(--on-brand)">Scintillator</text><line x1="136" y1="72" x2="160" y2="66" stroke="var(--orange)" stroke-width="1.5"/><line x1="136" y1="88" x2="160" y2="94" stroke="var(--orange)" stroke-width="1.5"/><rect x="166" y="60" width="64" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="198" y="84" text-anchor="middle" font-size="12" fill="var(--text-2)">PMT</text><line x1="232" y1="80" x2="256" y2="80" stroke="var(--border)" stroke-width="1.5"/><polygon points="254,76 254,84 262,80" fill="var(--border)"/><text x="247" y="70" text-anchor="middle" font-size="12" fill="var(--text-3)">Signal</text><rect x="270" y="50" width="120" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="330" y="67" text-anchor="middle" font-size="12" fill="var(--text-2)">NaI(Tl): veteran</text><rect x="270" y="84" width="120" height="26" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="330" y="101" text-anchor="middle" font-size="12" fill="var(--text-2)">BGO: dense, slow decay</text><rect x="270" y="118" width="120" height="26" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.5"/><text x="330" y="135" text-anchor="middle" font-size="12" fill="var(--brand)">GAGG: high both, stays dry</text><rect x="30" y="146" width="20" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="56" y="146" width="20" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="82" y="146" width="20" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="108" y="146" width="20" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="134" y="146" width="20" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><rect x="160" y="146" width="20" height="14" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1"/><text x="105" y="178" text-anchor="middle" font-size="12" fill="var(--text-3)">PET/CT array = pixel matrix</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Yield, decay, resolution: ray to light to charge</text></svg>
```

### 一句话
Rays are invisible to the eye - a scintillator absorbs them and releases the energy as a visible flash, a photomultiplier then turns it into an electrical signal, and this two-step indirect detection carries CT, PET and security scanners; light yield, decay time and energy resolution settle the matter, with NaI(Tl), BGO and GAGG each holding a stretch of the range.

### 演示注解
Figure note: the conversion chain along the top is the two steps of ray to flash to electricity; the three boxes at the right are the selling points of the veteran and the newcomers, and the small square matrix at the lower left shows that every crystal element is one pixel.

### 正文分点
#### Making the invisible visible
Rays are invisible to the eye, and the scintillator translates them into visible light first: a high-energy photon enters the crystal, excites electrons to a high state, and as they fall back they emit visible photons through an activator luminescent center - the thallium in NaI does exactly this job. How many photons come out per keV is called light yield, and more photons mean a stronger signal and better energy resolution; the photons leave the crystal into a photomultiplier tube or silicon photomultiplier and become countable electrical pulses. The detection chain therefore has three stages - absorb the ray, emit the flash, convert to an electrical signal - with the crystal handling the first two and the photoelectric device the third.

#### The pixel matrix of medical imaging
Clinical equipment cuts the crystal into small elements arranged in a ring array, each with its own photoelectric readout, and each one is a pixel - smaller elements give better spatial resolution, and the saw cuts are filled with reflector so neighbouring elements do not leak light. CT cares about light yield and fast afterglow and usually pairs the crystal with a photodiode; PET watches the 511 keV annihilation photon and needs high density to stop the ray plus fast decay, since time-of-flight imaging rests on nanosecond timing, which is why LSO and LYSO became the PET mainstream. Low-count settings such as SPECT still use cheap NaI(Tl) in volume; the total pixel count of the array and the readout electronics set the field of view and speed of the machine.

#### Veterans and newcomers
NaI(Tl) is the longest-serving veteran: the highest light yield among common crystals, low price, available in large pieces, but it is hygroscopic and must be sealed in an aluminum housing, and its decay is slow; BGO is dense with strong stopping power and suits high-energy detection, but its light yield is low, decay slow and energy resolution ordinary; GAGG is the newcomer of recent years, high in both light yield and density, non-hygroscopic, and can also be made as ceramic, which makes it favored by premium detection and security screening. BGO was once the mainstay in PET before the faster LSO family took over. The selection rule of thumb: energy resolution first means light yield first, high count rate first means short decay first, compactness first means high density first, and wanting all three costs more money.

#### Growth and packaging
Most crystals are grown by the Czochralski method: a seed is dipped into the melt and slowly pulled and rotated into a cylinder that is then cut; NaI(Tl), BGO and LSO all take this road, and GAGG can be grown as a single crystal or sintered as ceramic. The finishing chain is cutting, grinding, polishing and coating, and the roughness of the optical face directly affects light extraction. Packaging is part of performance too: a hygroscopic crystal must be sealed into a metal housing with an optical window, wrapped in reflector to drive light toward the photomultiplier, and coupled to the photoelectric device with an optical couplant to cut interface loss - the same crystal can differ noticeably in output depending on how well the packaging is done.

### 使用场景
**什么时候用**

- CT and PET medical imaging, luggage security screening and industrial flaw detection, high-energy physics detectors
- Nuclear medicine SPECT, bone density and radiation dose monitoring
- Research detection such as oil well logging and positron annihilation

**什么时候不用**

- Plain low-energy X-ray imaging - flat panel detectors (amorphous silicon or CMOS) are cheaper
- Extreme count rates - semiconductor detectors convert directly with less loss
- Where laboratory-grade energy resolution is required - high-purity germanium is more accurate but needs cryogenic cooling

### 容易混淆
- vs **semiconductor detector**：Indirect against direct conversion - the scintillator turns the ray into light first and a photoelectric device turns that into charge, while a semiconductor detector turns the ray straight into charge; two steps against one.
- vs **yag-phosphor**：Both are luminescent conversion - the phosphor is excited by blue light to give white for lighting, the scintillator emits under ionizing radiation for detection; excitation source and use are entirely different.
- vs **plastic scintillator**：Both are scintillators, and plastic is cheap, fast and available in large areas, but its density is low and light yield and energy resolution are poor - plastic for large-area veto counting, inorganic crystals for imaging and spectroscopy.

### 选择题
PET chooses LYSO rather than NaI(Tl). The key performance difference is?
- A. LYSO is cheaper
- B. LYSO has short decay time and high density - fast count rates and high stopping power are exactly what 511 keV annihilation photon detection needs
- C. LYSO does not emit light
- D. NaI cannot emit light

答案: B

解析: PET must resolve the arrival time difference of two 511 keV photons at the nanosecond scale, and only a fast-decay crystal can support time-of-flight imaging; NaI(Tl) has high light yield but slow decay and is hygroscopic, which confines it to low-count settings.

### 接下来学什么
- [[yag-phosphor]] —— the lighting side of the same luminescent family
- [[linbo3]] —— another representative multifunctional crystal

### 来源
- Scintillator properties and applications are common industry practice (as of 2026-10)
- Light yield and decay time figures are common radiation detection practice (as of 2026-10)