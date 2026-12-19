## 828. Retroreflective Sheeting

- id: `retroreflective`
- 主题: `t2`
- 分类: `c7`

### 是什么
Retroreflective sheeting is a thin sheet material that sends incident light back along its incoming path — "retroreflection" is the professional name: by day it is a coloured film, and at night when headlights hit it the whole sheet lights up. Its core is not "emitting light" but "returning light" — the glass-bead type embeds micron-scale high-refractive-index glass beads in resin with a reflector behind each bead, so light refracts and focuses inside the bead and returns along its path; the microprism type instead uses a cube-corner prism array that achieves the same by total internal reflection, with higher efficiency. A whole sheet is usually stacked from a face layer, the retroreflective element layer, a reflector layer, pressure-sensitive adhesive and release paper, and is graded by retroreflective performance. Traffic signs, road markings, licence plates, vehicle retroreflective markings and safety clothing are the main destinations; the microprism generation raised brightness by an order of magnitude and lets signs be seen from much farther away.

### 别名
Retroreflective film, retroreflection film, reflective adhesive film

### 图解
```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Retroreflective sheeting: retroreflection on traffic signs"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Retroreflective film: signs that light up</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Beads / microprisms retroreflect</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Traffic signs and plates</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Signs/road lines · plates/body marks · safety wear</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Retroreflective sheeting: retroreflection on traffic signs</text></svg>
```

### 一句话
Light returns along its own path — the physics behind traffic signs that "light up at night".

### 演示注解
Figure note: beads / microprisms retroreflect.

### 正文分点
#### The geometry of retroreflection
The key is the "focal plane". Glass beads have a refractive index around 1.9, and that value is not arbitrary: light entering a high-index sphere from air converges to a focus near the back of the bead, and putting the reflector exactly on that focal plane sends the light back along its incoming path. Bead diameter and focal length must match — a large bead has a long focal length and its reflector must sit correspondingly deeper; a small bead is the reverse, but beads that are too small are hard to make and brightness suffers. Once the incidence angle tilts, the focus drifts off the reflector and return efficiency drops, so sheet brightness varies with observation and incidence angle, brightest when the sign faces the headlights. That is also why grading must be measured under angle conditions. So sheeting cannot be used like a mirror: it is sensitive only to the source direction, and dims when you look from another position.

#### The two generations, beads and microprisms
The bead generation is a coating process of "scattering beads plus plating a reflector": glass beads half-buried in resin, aluminium vapour-deposited on the back, then laminated with face layer and back adhesive — low cost, mature process, and most mid- and low-grade signs use it. The microprism generation is "mould embossing": a nickel mould presses an array of three mutually perpendicular cube-corner prisms into resin, and light undergoes three total internal reflections inside the prism and returns along its path, achieving efficient retroreflection without aluminium plating. Its coefficient of retroreflection is an order of magnitude above the bead generation, with clear advantage at large angles and long distances; the price is expensive tooling, a narrow process window, and a harder, thicker film that must be handled carefully when bent or applied to curved surfaces. Beads and microprisms are now mostly mixed by grade rather than chosen either-or.

#### The language of grades
"One to seven" refers to retroreflective performance classes: the higher the grade, the stronger the light returned under the same illumination, and the longer the design viewing distance it can support. Higher is not automatically better; grades are matched to road class and location: high grades go where speed is high and viewing distance long, such as expressways, urban express roads and tunnel mouths; general roads, temporary construction signs, advertising and door plates are served by low grades at reasonable cost. On one sign, the substrate, the legend and the border may use different grades, because the retroreflection coefficient differs by colour itself. Beyond grade, check weathering life and chromaticity — passing only if it does not yellow or fade after years outdoors; and grade markings must be read together with the test angles, not compared as bare numbers.

#### Sign sheeting and reflective fabric
Though both are "retroreflective materials", sign sheeting and reflective fabric are two product lines. Sign sheeting must be flat, stiff and weather-resistant, applied to aluminium or steel plate, with the pressure-sensitive adhesive and face layer carrying ultraviolet and rain, and life counted in years; reflective fabric must be soft, sewable and washable, with glass beads planted directly on the textile or laminated as a hot-melt film, used on safety clothing, backpacks and shoe uppers, lower in brightness than sheeting but able to bend with the cloth and survive washing. Fabric brightness is judged by the retroreflection coefficient after washing; only goods that hold after several washes are good. Vehicle retroreflective markings sit between the two: flexible enough to follow curved surfaces, yet bright and weather-resistant enough. Ask first "is it stuck on a rigid plate or sewn on cloth", and the choice is basically settled.

### 使用场景
**什么时候用**

- Traffic signs and road markings
- Licence plates and vehicle retroreflective markings
- Safety clothing and warning bands
- Temporary construction signs, cones and barriers (removable adhesive, short-term use)
- Low-light safety markings on bicycles, helmets and backpacks

**什么时候不用**

- Lighting needs — retroreflection returns light but does not emit it
- Fully dark places — retroreflection needs light to return; add a light source or a glow material
- Flexible spots repeatedly bent — the microprism structure is brittle and cracks when bent

### 容易混淆
- vs **glass-microsphere**：glass microsphere (1140) is an abrasive / filler bead (used dispersed), while the beads in sheeting form an optical retroreflective array (precisely arranged) — "filler" versus "optical array".
- vs **glow-pigment**：long-afterglow pigment absorbs light, stores it and glows by itself (bright without light), retroreflective sheeting passively returns light (bright only when lit) — "self-luminous" versus "light-returning".
- vs **vmpet**：metallized film is specular reflection like a mirror (light leaves at the incidence angle), retroreflective sheeting is retroreflection (light goes back along its path to the source) — "reflect where it shines" versus "return along the path".

### 选择题
Why does retroreflective sheeting "light up at night"?
- A. It relies on retroreflective geometry — light returns along its path to where the headlights shine
- B. It contains fluorescent powder
- C. It emits light when powered
- D. It absorbs and stores light

答案: A

解析: The refractive index of the glass beads is designed so light focuses inside the bead onto the reflector and retraces its path — light goes back along its path, so wherever the driver's headlights point, the sign lights up.

### 接下来学什么
- [[glass-microsphere]] —— glass microsphere comparison
- [[glow-pigment]] —— long-afterglow pigment comparison

### 来源
- Industry-general scope (as of 2026-11)
