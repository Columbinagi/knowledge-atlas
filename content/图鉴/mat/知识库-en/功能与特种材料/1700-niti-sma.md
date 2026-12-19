## 1700. Nickel-titanium Shape Memory Alloy

- id: `niti-sma`
- 主题: `t7`

### 是什么
Nickel-titanium shape memory alloy is a near-equiatomic NiTi alloy (Ni about 50 at.%) that combines two remarkable behaviours through the martensitic transformation: on heating it "remembers" its original shape and recovers it by itself (shape memory), and when deformed by up to 8% under load it springs back by itself on unloading (superelasticity). It belongs to the transformation-driven class of functional materials — the input is temperature or stress, the output is shape, force or displacement, unlike a structural material that only carries static load. In naming, shape memory alloy (SMA) is the large family (there are also copper-based and iron-based), and NiTi is the branch used most in engineering; "nickel-titanium" states the composition and "memory alloy" states the behaviour, and the two are often used interchangeably in daily speech. It is delivered mainly as wire, plate and tube, and performance is set jointly by composition and process, so a specification sheet usually lists composition and Af value together rather than a single grade designation.

### 别名
Nickel-titanium memory alloy, Nitinol, SMA

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="NiTi shape memory alloy: martensite holds deformation at low temperature, heating past the transformation temperature reverts it to austenite and the original shape, cooling allows deformation again, and the heating and cooling paths do not overlap, forming a hysteresis loop; the transformation temperature is tunable with the nickel ratio, and superelasticity transforms on loading and springs back about 8% on unloading"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">NiTi: the martensite-austenite temperature loop</text><line x1="66" y1="36" x2="66" y2="160" stroke="var(--border)" stroke-width="1.5"/><line x1="66" y1="160" x2="356" y2="160" stroke="var(--border)" stroke-width="1.5"/><text x="50" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">Strain</text><text x="348" y="174" text-anchor="middle" font-size="12" fill="var(--text-3)">Temperature</text><path d="M80 56 L218 56 Q238 56 246 96 L340 96" stroke="var(--brand)" fill="none" stroke-width="2"/><path d="M340 96 L172 96 Q154 96 148 56 L80 56" stroke="var(--text-3)" fill="none" stroke-width="1.5" stroke-dasharray="5 3"/><text x="120" y="46" text-anchor="middle" font-size="12" fill="var(--text-2)">Soft martensite</text><text x="296" y="114" text-anchor="middle" font-size="12" fill="var(--text-2)">Austenite · original shape</text><text x="254" y="74" text-anchor="middle" font-size="12" fill="var(--brand)">Heating restores</text><text x="136" y="114" text-anchor="middle" font-size="12" fill="var(--text-3)">Cooling deforms again</text><text x="200" y="140" text-anchor="middle" font-size="12" fill="var(--text-2)">Ni ratio sets the transformation point</text><text x="200" y="182" text-anchor="middle" font-size="12" fill="var(--text-2)">Superelastic: load, springs back</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Stents, archwires and thermostatic valves rely on it</text></svg>
```

### 一句话
Martensite at low temperature is soft and can be deformed at will, and heating reverts it to austenite and it "remembers" the original shape — the heating and cooling paths do not overlap and form a hysteresis loop; transformation on loading gives superelasticity with a spring-back of about 8%, and stents, orthodontic archwires and thermostatic valves all eat the same transformation dividend.

### 演示注解
Figure note: the solid line in brand color is the heating recovery path and the grey dashed line the cooling-and-deforming path; the two not coinciding is the hysteresis loop, and the loop width and cyclic decay are why precision work has to be calibrated.

### 正文分点
#### Two Behaviours, One Root
Everything comes from the martensitic transformation: martensite at low temperature is soft and can be deformed like an ordinary metal; heating past the transformation temperature reverts it to austenite and macroscopically it "recovers" the shape of the parent phase it remembers — that is shape memory. To make the material remember a shape it first needs memory training: set it in the austenitic state and load and unload repeatedly so the dislocation structure settles, and only then does the product have a repeatable memory. Loaded above the austenite temperature, stress directly induces martensite and on unloading it reverts and springs back at once — the strain can reach 8%, ten-odd times that of spring steel, and that is superelasticity. A vascular stent crushed into a thin tube and opening at body temperature, an orthodontic archwire delivering a steady light force, both use these two tricks.

#### A Transformation Temperature You Can Set
A small adjustment of the Ni ratio (49.5–51.5 at.%) moves the transformation temperature across roughly -50 to +100°C (composition-tunable) — thermostatic valves, thermostatic shower springs and coffee-pot temperature actuators are all designs that put the transformation temperature at the point of use. The composition window is extremely narrow: a change of a few tenths of an atomic percent in Ni (typical magnitude) moves the transformation temperature by tens of degrees, so melt homogeneity directly decides batch consistency. Besides composition, cold work and heat treatment can shift it by tens of degrees more, so real trade orders are placed by Af value rather than by composition grade alone. That also explains why the same grade behaves differently from heat to heat — the difference is not in the grade but in the offset within a narrow composition window.

#### The Engineering Price
Cold working hardens it severely, cutting is extremely difficult (grinding and electrical machining are the norm), and welding is limited; actuator response relies on heat conduction — on the order of seconds — so it cannot do high-frequency action; memory recovery has hysteresis and cyclic decay, so precision work needs calibration. The price also includes cost and consistency: NiTi melting has to control purity and ratio, processing losses are large, and the price is far above ordinary stainless steel; mechanical properties are sensitive to heat treatment and surface state, so the same batch can yield different Af and fatigue life from different processes. Fatigue is a hard design constraint — under superelastic cycling NiTi has a finite life, and stent-type applications are assessed against cycle count.

#### Choosing the Form
Industrial delivery forms are mainly wire, plate/strip, tube, spring and special shapes. Wire is the largest in volume — drawn to fine wire for orthodontic archwires, guidewires and spectacle frames; tube goes into vascular stents (laser-cut and then set), demanding even wall thickness and a clean inner surface; plate and strip go into actuators and structural parts; the spring is the most classic form of memory alloy — the temperature-sensing spring in a thermostatic valve is exactly this. Form and process are tightly bound: the finer the wire, the harder the drawing (cold-work hardening needs intermediate annealing); the thinner the tube wall, the harder the cutting; and the setting fixture for memory training has to be designed per form. Purchasing normally specifies four items — form, Af, diameter or thickness, and surface state — and missing one can mean unusable material.

### 使用场景
**什么时候用**

- Vascular stents and guidewires, orthodontic archwires — superelasticity gives a steady light force
- Thermostatic actuators (thermostatic valves, openers) — temperature is the trigger signal, no sensor circuit needed
- Spectacle frames and electronic structural parts — superelasticity supplies a bend-proof elastic member
- One-shot lock or release mechanisms — a temperature-triggered action that is not reset after use

**什么时候不用**

- High-frequency reciprocating drive — heat conduction cannot keep up
- High-precision spring-back positioning — hysteresis and drift are not negligible
- Long-term high-temperature service (well above Af) — superelasticity disappears and it degrades to an ordinary alloy

### 容易混淆
- vs **Spring steel 65Mn**：spring steel has an elastic limit around 0.5% strain, NiTi superelastic strain is about 8% — the physics of "spring back" is completely different (lattice elasticity versus transformation).
- vs **Bimetal strip**：bimetal bends slowly through the difference in expansion coefficients of two materials and its stroke is small; NiTi recovers by a transformation jump, with stroke and force an order of magnitude larger.
- vs **Shape memory polymer (SMP)**：SMP recovers shape through the glass transition, with low driving force and a wide temperature window; NiTi works by martensitic transformation, with force and stiffness an order of magnitude higher — soft memory versus hard memory.

### 选择题
Why do orthodontic archwires generally use NiTi rather than stainless steel wire? The core advantage is:
- A. Cheaper
- B. Harder
- C. Needs no bracket
- D. Superelasticity gives a continuous light force — under large deformation it outputs an almost constant stress plateau, so teeth move more smoothly

答案: D

解析: teeth need a continuous, gentle force; NiTi still outputs an almost constant light force under large deformation (a stress plateau), while a stainless steel wire loses force as soon as it is bent — the material science directly decides efficacy and comfort.

### 接下来学什么
- [[65mn]] —— plain spring steel for comparison
- [[superconductor]] —— a functional material that also works only under conditions

### 来源
- Superelastic recoverable strain of about 8%, transformation temperature range of about -50–+100°C (composition-tunable) are the common industry figures for NiTi (as of 2026-10)
- Medical stents and orthodontic applications are the current mainstream of the industry
