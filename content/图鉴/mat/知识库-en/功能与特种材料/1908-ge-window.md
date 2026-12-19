## 1908. Germanium Window

- id: `ge-window`
- 主题: `t7`

### 是什么
A germanium window is an infrared optical window machined from single-crystal (or polycrystalline) germanium — the eyeglass lens of thermal imaging: long-wave infrared from 8–14 μm passes almost completely, exactly covering the peak band of human thermal radiation. Its place among infrared materials is peculiar: refractive index about 4.0, the highest of the common infrared materials; it is totally opaque to visible light, so a bare blank looks like a piece of dark gray metal, which is why a thermal camera lens looks like a black mirror from outside. Two features set its use: the high refractive index brings about 36% single-surface reflection loss, so a bare blank must carry an antireflection coating; it is hard enough but brittle and poor at thermal shock, so both mounting and use must avoid local stress. Common delivery forms are coated single-crystal or polycrystalline window blanks, lenses and prisms.

### 别名
Germanium window, Ge window, infrared germanium blank

### 图解

```html

<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Germanium window: single-crystal IR window, 8–14 μm transmission"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Ge window: the infrared eyeglass lens</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Single-crystal Ge · 8–14 μm LWIR</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Bond vibration sets transmission</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Thermal imagers and IR systems</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry common position (as of 2026-10)</text></svg>

```

### 一句话
Long-wave infrared from 8–14 μm passes almost completely (the peak band of human thermal radiation) — the standard window of a thermal imager.

### 演示注解
Figure note: single-crystal germanium, 8–14 μm long-wave infrared transmission.

### 正文分点
#### The physics: bond vibration sets transmission
The transmission window of an infrared material is drawn by the vibration of the chemical bonds between atoms: the short-wave side is cut off by electronic transitions and the long-wave side by bond-vibration absorption. Ordinary glass is silica-based, and the Si-O bond absorbs strongly beyond 2.5 μm, so the mid and far infrared cannot get through at all — using ordinary glass as a thermal imager window is like capping the lens with a plate. The Ge-Ge bond vibration of germanium falls beyond 20 μm, so 8–14 μm is exactly where bond vibration does not reach, and the narrow band gap of germanium absorbs visible light, which together form the contrast of all black in the visible and all clear in the long-wave infrared. The same physics explains why infrared windows are chosen by band: silicon for the mid wave, germanium for the long wave, chalcogenide glass for a wider span but a lower refractive index. Temperature also shifts the absorption edge toward the long wave, so high-temperature imaging usually needs temperature compensation (a typical magnitude).

#### Antireflection coating and the high refractive index
A refractive index of 4.0 is a double-edged sword. The good side is that a lens of the same optical power can be made thinner and with weaker curvature, so long-wave infrared lenses can be compact; the bad side is that interface reflection scales with the square of the index difference, so about 36% of the light bounces back at one surface, and with two bare surfaces only a bit over four tenths gets through — without coating it is barely usable. So germanium windows almost always ship with an antireflection coating: common systems are ZnS, diamond-like carbon or a multilayer of both, designed for the service band to press the 8–14 μm reflection down to a few percentage points. The coating must also be wear-resistant, moisture-resistant and firmly adherent, because the window is the exposed face; coating design, coating uniformity and aperture together make up the bulk of the window cost.

#### Brittleness and coating protection
The peak of human thermal radiation sits near 9.5 μm, right inside the transmission window of germanium — the physical basis of thermal imaging seeing people, and the reason germanium windows win across security, thermometry and night vision. But germanium is hard yet brittle and dense (about 5.3 g/cm³) with poor thermal-shock resistance: a sudden hot-cold change or uneven clamping pressure starts cracks at the edge, so the gasket, the retaining ring and the tightening torque of the window seat must follow the specification. The coating is also the protective layer; a diamond-like carbon film resists wear and wiping, but no film survives grit and hard objects rubbing on it, so cleaning is blow, rinse, wipe lightly — never dry-wipe. Large-aperture windows must also consider the face-shape change from their own weight; poor support-point design blurs the image. Small windows are mostly fixed with a retaining ring, with tightening torque per the specification (as the drawing states).

#### Selection and substitution
For a long-wave infrared (8–14 μm) window, germanium is the default answer: high refractive index, designable chromatic aberration, mature process, at the price of expensive, heavy and brittle. For cheap and precision-moldable aspheres, switch to chalcogenide glass — a somewhat lower refractive index, but moldable and wider in band, suited to high-volume low-cost lenses; for harder and more environmentally resistant, sapphire, but it mainly covers visible to mid-wave infrared and does not transmit the long wave; for mid-wave infrared (3–5 μm), silicon and sapphire are the common choices.
Selection sets five items on the table together: band, aperture, environment, volume and cost — do not stare at the refractive index alone; germanium is also a rare metal, and both raw material and processing are resource-constrained, so a long-term plan is wise to keep an alternative route.

### 使用场景
**什么时候用**

- Thermal imager windows and lenses
- Long-wave infrared (LWIR) systems
- Infrared fiber windows
- Windows for infrared thermometry, gas detection and spectrometers
- Optics for long-wave lasers such as the carbon dioxide laser (10.6 μm)

**什么时候不用**

- Refractive index 4.0 (very high) → 36% reflection loss — an antireflection coating is required
- Very brittle — shatters under thermal shock
- Expensive (germanium is a rare metal)
- Windows in high-temperature environments — free-carrier absorption rises with temperature and transmission drops
- Visible and near-infrared imaging — germanium transmits no visible light

### 容易混淆
- vs **chalcogenide-glass**：chalcogenide glass is amorphous infrared transmission (moldable) and germanium is single-crystal infrared transmission (the highest refractive index 4.0) — the amorphous versus single-crystal split of infrared materials.
- vs **sapphire**：sapphire transmits visible to mid-wave infrared (hardness 9) and germanium transmits long-wave infrared (hardness 6 plus brittleness) — the split of hard-and-wide against soft-and-narrow.
- vs **optical-glass**：optical glass transmits visible and near infrared, and a germanium window transmits long-wave infrared and is opaque to visible light — both are called lens materials, and the split is in the band, not the precision; use a germanium blank as a visible window and the light is simply absorbed.

### 选择题
Why does germanium transmit 8–14 μm while ordinary glass transmits none of it?
- A. Germanium converts infrared into visible light and passes it out
- B. The refractive index of germanium equals that of air, so there is no reflection loss
- C. Ordinary glass is too thin to block infrared
- D. Si-O bond vibration absorbs strongly beyond 2.5 μm; Ge-Ge bond vibration lies at a longer wavelength — 8–14 μm is where bond vibration does not reach, so it passes almost completely

答案: D

解析: Ordinary glass (SiO₂-based) absorbs strongly beyond 2.5 μm (Si-O bond vibration); the Ge-Ge bond vibration of germanium is at a longer wavelength (>20 μm) — in the 8–14 μm interval bond vibration does not reach → almost complete transmission.

### 接下来学什么
- [[chalcogenide-glass]] —— chalcogenide glass comparison
- [[sapphire]] —— sapphire comparison

### 来源
- Industry common position (as of 2026-10)
