## 1799. Diffractive Optical Waveguide

- id: `ar-waveguide`
- 主题: `t7`

### 是什么
A diffractive optical waveguide is a canvas with nanometer gratings etched inside a lens - the micro optical engine couples the picture into the lens, and the surface relief gratings diffract it step by step out in front of the eye: AR glasses can pack a large picture into an ordinary spectacle form precisely because of this piece of glass carved with nanostructures. In 2026 AR glasses shipments grew sharply, and etched optical waveguides entered mass production.

### 别名
Diffractive waveguide, optical waveguide, grating waveguide, light-guiding lens, AR waveguide

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Diffractive optical waveguide: the engine picture is coupled into the lens by the in-coupling grating, the turning grating expands the pupil sideways, and the out-coupling grating copies it vertically to the eye, so the optical engine can be very small"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Diffractive waveguide: a beam copier</text><rect x="24" y="52" width="58" height="40" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><text x="53" y="70" text-anchor="middle" font-size="12" fill="var(--text-2)">Optical engine</text><text x="53" y="84" text-anchor="middle" font-size="12" fill="var(--text-3)">Fingernail sized</text><line x1="82" y1="72" x2="108" y2="72" stroke="var(--border)" stroke-width="1.5"/><rect x="108" y="46" width="264" height="52" rx="8" fill="var(--surface)" stroke="var(--border)"/><text x="140" y="66" text-anchor="middle" font-size="12" fill="var(--text-2)">In-coupling</text><text x="240" y="66" text-anchor="middle" font-size="12" fill="var(--text-2)">Turning grating</text><text x="344" y="66" text-anchor="middle" font-size="12" fill="var(--text-2)">Out-coupling</text><line x1="170" y1="60" x2="196" y2="60" stroke="var(--brand)" stroke-width="2"/><line x1="286" y1="60" x2="312" y2="60" stroke="var(--brand)" stroke-width="2"/><circle cx="240" cy="86" r="2" fill="var(--orange)"/><circle cx="260" cy="86" r="2" fill="var(--orange)"/><circle cx="280" cy="86" r="2" fill="var(--orange)"/><circle cx="300" cy="86" r="2" fill="var(--orange)"/><circle cx="320" cy="86" r="2" fill="var(--orange)"/><circle cx="344" cy="58" r="2" fill="var(--brand)"/><circle cx="344" cy="70" r="2" fill="var(--brand)"/><circle cx="344" cy="82" r="2" fill="var(--brand)"/><circle cx="344" cy="94" r="2" fill="var(--brand)"/><text x="240" y="108" text-anchor="middle" font-size="12" fill="var(--text-3)">Vertical copies: picture fills the view</text><rect x="14" y="128" width="372" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Substrate: high-index glass/resin</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-3)">SRG: 300–400 nm period, etched or imprinted</text><rect x="14" y="182" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="196" text-anchor="middle" font-size="12" fill="var(--on-brand)">Small engine, thin lens: AR looks like glasses</text><text x="200" y="215" text-anchor="middle" font-size="12" fill="var(--text-3)">2026: etched route goes mainstream in volume</text></svg>
```

### 一句话
Nanometer gratings photocopy a small beam from the optical engine into a whole picture - the invisible light path inside an AR eyeglass lens.

### 演示注解
Figure note: the optical engine emits a beam, the in-coupling grating leads it into the lens, the turning zone spreads it sideways and the out-coupling zone copies it vertically - the arrangement of the five bright dots is the pupil expansion process, and what the eye sees is the copied whole picture.

### 组成结构

```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>High-index substrate</b><small>Glass/resin 1.7–2.0</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Relief grating</b><small>300–400 nm period</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Efficiency coating</b><small>Alternating hi/lo index</small></div>
</div>
```

1. High-index substrate：Glass or resin with an index of 1.7–2.0 - the higher the index the shallower the grating and the larger the field of view, and glass substrates thin to the 0.5 mm order
2. Surface relief grating (SRG)：Nanostructures with a period of about 300–400 nm that bend the light - the three zones of in-coupling, turning and out-coupling divide the work
3. Efficiency control coating：Alternating high- and low-index TiO2/SiO2 stacks on the grating even out the diffraction efficiency across angles, so the picture brightness is uniform everywhere

### 正文分点
#### The pupil-expansion trick of one in, many out
However bright the engine, its exit aperture is only a pinpoint - direct projection lights a single dot. The waveguide's in-coupling grating eats the light into the lens, it travels inside the glass by total internal reflection, the turning grating spreads it sideways, and the out-coupling grating copies it vertically into a row of exit pupils: wherever the eye moves there is a picture. The engine therefore shrinks to a fingernail, and only then does the whole device take a spectacle form.

#### Two process routes: imprint and etch
Nanoimprint stamps the grating onto resin - cheap, fast, suited to volume, but precision is limited by the stamp and resin shrinkage; semiconductor etching works the high-index glass directly - high precision, high efficiency, single-layer full color possible, at a higher cost. The 2026 mainstream of new products is the etched route: single-layer full color presses three lenses into one, and the account of thin and light is all here.

#### Why full color is hard
A grating's diffraction angle varies with wavelength - red, green and blue bend by different angles on the same grating, and balancing the efficiency and uniformity of three colors in one layer is the design limit. The old scheme used three lenses, one per color (thick and heavy); only after etching deepened the control of grating shape did single-layer full color land - this is the watershed of the 2026 mass-production products.

#### Stray light and rainbow stripes are the sworn enemies
A grating diffracts all light, not only the engine's beam - the spectrum in sunlight is split by the grating into rainbow stripes, and a viewer facing the screen also sees stray light. Eye box, brightness and stray light trade off against each other in grating design, and most of the yield account of mass-production cards is booked here.

#### Geometric waveguide: the other route without diffraction
Pupil expansion need not use gratings. Embed a row of semi-transparent mirrors in the glass and light folds back inside the lens by mirror reflection, splitting off step by step - that is the geometric (arrayed) optical waveguide. Its strength is that splitting is insensitive to wavelength - no rainbow stripes from diffraction, and brightness uniformity is easy; its weakness is that mirror coating and assembly precision are demanding, the lens is on the thick side, yield is low and cost is hard to cut. The two routes coexist today: the diffractive route is thin and can take an ordinary spectacle form, but rainbow stripes and stray light must be pressed down by design; the geometric route is more relaxed on image quality and brightness, but accepts thickness and price. Sizing first asks whether you want it thin or want a clean picture, then picks the route.

#### The optical engine is the other half
The waveguide only delivers light to the eye; the ceiling of picture quality is set by engine and waveguide together. The engine has three mainstream routes: LCoS with an LED backlight - mature, low cost, on the bulky side; self-emissive MicroLED - small and bright, with red efficiency the bottleneck; laser beam scanning - the best brightness and color gamut, but speckle and laser safety protection must be handled. Engine brightness must first pay the waveguide's loss: every expansion step takes a share of the light, and the efficiency of the whole optical path decides who is more power-frugal at the same brightness. When reading AR glasses specs, read engine brightness and waveguide efficiency together; reading only one misleads.

#### The triangle of eye box, field of view and thickness
Eye box means the range within which the eye can move and still see the complete picture - the larger it is the more forgiving the fit, but it needs more expansion steps, and the more steps the less light finally reaches the eye. A large field of view needs a higher-index substrate to bend the light harder; the higher the index, the thinner the substrate at the same field of view, and the higher the bar for material and process. Eye box, field of view and brightness restrain one another - the most common triangle trade-off in optical waveguide design.

### 使用场景
**什么时候用**

- Display lenses of AR/AI glasses - the mainstream see-through display light path
- Remote-assistance glasses in industry, logistics and healthcare - hands free, watching while working
- Automotive AR-HUD and industrial head-mounted displays - optical pupil expansion needing a large eye box
- The "looks like ordinary glasses" form factor for lightweight headsets

**什么时候不用**

- VR all-in-one headsets - a closed light path with Pancake folding suffices, no see-through waveguide needed
- Viewing headsets needing extreme contrast - waveguide stray light and rainbow stripes are a physical fate, and a closed path is cleaner

### 容易混淆
- vs **optical-fiber**：A fiber carries light all the way to a distant place, a waveguide spreads one beam into a whole picture - one handles transmission, the other imaging by copying; their common language is total internal reflection, but the landing points are entirely different.
- vs **liquid-crystal**：The liquid crystal layer decides what light each pixel emits, the picture-generating layer; an optical waveguide decides how light is laid before the eye, the light-path layer - they often share the AR lens, but their duties are one before the other and not substitutable.

### 选择题
The AR glasses engine can output only a pinpoint beam, so what does the lens rely on to fill the whole field of view with a picture?
- A. The lens itself emits light
- B. A row of small lamps is placed at the exit pupil
- C. Gratings diffract step by step, spreading the incident pupil sideways and copying it vertically into an array of exit pupils
- D. The picture is projected directly onto the lens surface

答案: C

解析: The core of a diffractive optical waveguide is pupil expansion - the in-coupling grating couples in, the turning grating expands sideways, the out-coupling grating copies vertically, and one beam becomes an exit pupil array covering the eye box; that is why the engine can be tiny. The lens does not emit light, does not rely on extra lamps, and is not a surface projection either.

### 接下来学什么
- [[optical-fiber]] —— contrast: the same total internal reflection, with transmission and imaging dividing the work
- [[liquid-crystal]] —— contrast: the proper duty of the picture-generating layer
- [[utg]] —— application: the ultra-thin cover glass of AR lenses

### 来源
- General industry practice (as of 2026-11: AR shipments growing sharply, etched diffractive optical waveguides in mass production)
