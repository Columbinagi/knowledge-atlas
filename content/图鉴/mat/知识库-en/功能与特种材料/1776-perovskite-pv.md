## 1776. Perovskite Photovoltaic Material

- id: `perovskite-pv`
- 主题: `t7`

### 是什么
Perovskite photovoltaic material is an organic-inorganic hybrid absorber layer with an ABX3 lattice - laboratory efficiency caught up with crystalline silicon in a dozen years, it is the hot candidate for next-generation PV, and it is stuck at stability and mass production. Perovskite here means a crystal structure, not a mineral: the A site is an organic cation (methylammonium, formamidinium) or cesium, the B site is lead or tin, the X site is a halogen such as iodine or bromine, and changing the recipe tunes the bandgap and the absorption range. It has a high absorption coefficient and a long carrier diffusion length, so a film a few hundred nanometers thick can take in most visible light, and it can be coated from solution at low temperature - that is where the cost potential comes from. The usual forms are thin-film modules and the top cell of a tandem, with the single-junction and tandem routes moving forward in parallel.

### 别名
Perovskite solar cell material, PSC material

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Perovskite PV: lab efficiency went from 3% to 26% in a decade, level with silicon; a perovskite-on-silicon tandem splits the spectrum so the wide-gap top takes short waves and the silicon bottom takes long ones, pushing efficiency past 34%; water, heat, light and lead are the weak spots"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Perovskite: the fast chaser</text><line x1="50" y1="36" x2="50" y2="160" stroke="var(--border)" stroke-width="1.5"/><line x1="50" y1="160" x2="230" y2="160" stroke="var(--border)" stroke-width="1.5"/><text x="36" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">Eff.</text><text x="222" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Year</text><path d="M60 70 L220 64" stroke="var(--text-3)" fill="none" stroke-width="1.5" stroke-dasharray="5 3"/><text x="150" y="56" text-anchor="middle" font-size="12" fill="var(--text-3)">Silicon ~26% steady</text><path d="M60 150 Q120 140 150 110 Q180 84 220 68" stroke="var(--brand)" fill="none" stroke-width="2"/><text x="150" y="128" text-anchor="middle" font-size="12" fill="var(--brand)">Perovskite: 3% → 26%</text><rect x="250" y="44" width="130" height="22" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="315" y="59" text-anchor="middle" font-size="12" fill="var(--on-brand)">Wide-gap: short</text><rect x="250" y="66" width="130" height="22" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="315" y="81" text-anchor="middle" font-size="12" fill="var(--text-2)">Silicon: long</text><text x="315" y="108" text-anchor="middle" font-size="12" fill="var(--brand)">Complementary → 34%+</text><text x="315" y="128" text-anchor="middle" font-size="12" fill="var(--text-3)">Weak spot: water, heat, lead</text><text x="315" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">ABX3 lattice, tunable gap</text><text x="200" y="188" text-anchor="middle" font-size="12" fill="var(--text-2)">Cheap film, but lifetime unproven - plants keep silicon</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Single junction caught up; tandem broke 34%</text></svg>
```

### 一句话
ABX3 hybrid perovskite absorbs strongly, has a tunable bandgap and can be coated from solution - laboratory efficiency climbed from 3% to the 26% level in a dozen years; tandem with crystalline silicon splits the solar spectrum and has passed 34%, but water, heat, light and the shadow of lead are unsolved, and ground-mount plants are still waiting for the lifetime validation to close.

### 演示注解
Figure note: the steep brand-colored curve at the left is the perovskite chase and the gray dashed line is the steady state of crystalline silicon; the two stacked blocks at the right explain the spectral complementarity of 1+1>1, and the weak-spot line is the reason it has not taken over the plants yet.

### 正文分点
#### ABX3 lattice: an accidental talent
The hybrid perovskite represented by methylammonium lead iodide (MAPbI3) has a high absorption coefficient, a long carrier diffusion length and a tunable bandgap; the low-cost process of coating straight from solution is what draws people, and the efficiency record went from 3% to the 26% level in ten years, on a par with crystalline silicon. Its crystal is built of ionic and hydrogen bonds and tolerates defects well: some point defects in the film will not kill the carriers at once, so the purity demand on the film is not as severe as for crystalline silicon. The bandgap can be tuned continuously through the A-site and halogen ratio, the theoretical ceiling of a single junction is higher than silicon's, and that leaves design room for tandems as well. Only these traits together bought the speed of walking silicon's decades of road in a dozen laboratory years.

#### Weak spot one: water, heat and light
Moisture and heat decompose the crystal - outdoor lifetime validation for a decade without decay is still on the way; encapsulation and composition engineering (Cs/FA replacing methylammonium, 2D/3D heterostructures) are the arms race for stability. Decomposition usually starts at grain boundaries and interfaces: once water vapor seeps in, the organic cation hydrolyzes and iodide migrates, and the film develops voids and discoloration; continuous illumination and heating also speed up ion migration and make efficiency drop, reversibly or not. The industry answer has three layers: dope cesium and partly replace methylammonium with formamidinium for phase stability; build 2D/3D stacks so a hydrophobic organic spacer wraps the grains; strengthen water- and oxygen-blocking encapsulation and edge sealing on the device. Only all three together can talk about the decades-long lifetime a power plant demands.

#### Weak spot two: the shadow of lead
Mainstream high-efficiency recipes contain lead - leakage and recycling regulation is the other gate on industrialization; tin-based lead-free recipes still lag in efficiency, and the contest between lead control and efficiency is still running. Lead in perovskite is not just cheap and easy to find: the octahedral structure it forms decides the excellent optoelectronic performance, and after switching to tin both bandgap and stability are harder to manage, while tin-based materials also oxidize easily. Engineering therefore puts its hope on controlling lead rather than removing it: lock the lead inside a coating structure in the film, add barrier encapsulation and a recycling plan at the module level, then prove with full-life-cycle testing that leakage is controllable. Whether this gate can be passed decides whether it enters rooftops and ground-mount plants.

#### Tandem is the realistic turnaround
Perovskite/crystalline silicon tandem cells - a wide-bandgap perovskite top plus a silicon bottom - have passed the 34% level (as of 2026-10); standing on silicon's shoulders is more realistic than fighting alone. A single junction has a theoretical efficiency ceiling, and a tandem uses two bandgaps to split the solar spectrum: the top cell eats the short wavelengths and leaves the long ones to the silicon bottom, so heat loss shrinks and total efficiency rises. The industrialization path changed with it - existing silicon lines do not have to be torn down, only perovskite coating and interconnection steps are added on top, and most equipment and process can be reused. The difficulty is likewise at the interface and in lifetime: the transparent electrode of the top cell, the tunnel junction matching the silicon bottom, and the degradation of the whole stack under damp heat are all current targets.

### 使用场景
**什么时候用**

- At this stage mainly indoor PV and low-light scenes, pilot BIPV thin-film modules and the top cell layer of tandems
- Indoor weak-light power for wearables and IoT sensors, where the lifetime demand is looser
- Weight-sensitive power for drones and portable devices

**什么时候不用**

- Ground-mount plants that depend on a stable 25-year warranty - silicon stays the default until lifetime validation closes
- Sites with hard constraints on lead, such as around drinking water sources or sealed interiors - lead-containing recipes are restricted by regulation
- Small-vendor schemes without damp-heat aging data - the warranty system is not yet formed

### 容易混淆
- vs **mono-si crystalline silicon cell**：One is the mature highway, the other the high-speed new road - silicon wins on lifetime and industrial ecosystem, perovskite on low-cost potential and a tunable bandgap.
- vs **oled-material**：Both are functional organic materials - OLED emits light and perovskite absorbs light to make power; output light and input light run in opposite directions.
- vs **silicon-based thin-film cell (amorphous silicon / CdTe)**：Both take the thin-film route - silicon thin film has a mature industry and a long warranty, perovskite has higher efficiency and cost potential but its lifetime is not closed; a choice between mature thin film and efficient thin film.

### 选择题
Perovskite/silicon tandem cells are seen as the realistic breakthrough. Why?
- A. The tandem no longer contains lead
- B. A wide-bandgap perovskite absorbs short wavelengths and silicon absorbs long ones - spectral complementarity pushes efficiency past the single-junction limit
- C. The tandem process is simpler
- D. The tandem needs no encapsulation

答案: B

解析: A single junction has the Shockley-Queisser efficiency limit - a tandem uses two bandgaps to split the solar spectrum, 1+1>1; this is a physical unlocking of efficiency, and the lead and encapsulation problems remain.

### 接下来学什么
- [[mono-si]] —— the contrast for the tandem bottom cell
- [[lfp]] —— the storage partner after generation

### 来源
- Perovskite cell standards system (general industry practice, as of 2026-10)
- Efficiency levels and stability topics are general PV industry practice (as of 2026-10)
