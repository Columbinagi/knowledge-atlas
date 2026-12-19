## 1682. Intumescent Coating

- id: `intumescent-paint`
- 主题: `t6`
- 分类: `c31`

### 是什么
Fire-retardant paint is a protective coating applied on steel members that swells on fire into an insulating layer — in normal times it is only a paint film a few millimetres thick, and in a fire it expands 10–50 times within tens of seconds to minutes into a porous charred sponge, holding the steel member away from flame and hot smoke. Steel itself does not burn, but its load-bearing capacity falls rapidly once the temperature climbs to several hundred degrees, and what fire-retardant paint buys is this stretch of "slowing the temperature rise" that lets the member stand until evacuation and firefighting are done. By mechanism there are two routes: intumescent (thin, swelling by chemical reaction into char) and non-intumescent (thick, insulating by the coating's own thickness and low thermal conductivity). It belongs to passive fire protection, a different system from active measures such as sprinklers and fire compartments; film thickness and swelling performance are both controlled by the test report, and thicker is not automatically safer.

### 别名
Intumescent fire-retardant paint, steel fire paint, intumescent paint

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Fire-retardant coating for steel structures"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Fire-retardant paint: sponge when fire comes</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Charred, swollen insulating layer</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Fire protection of steel structures</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Thin intumescent fire protection for steel</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Fire-retardant coating for steel structures</text></svg>
```

### 一句话
Sponge when fire comes — thin fire protection for steel that swells and insulates.

### 演示注解
Figure note: charred, swollen insulating layer.

### 正文分点
#### Three-component swelling
The recipe of an intumescent coating is a chemical reaction package that starts only on heating, with three core components each doing its job: the acid source (dehydration-to-char catalyst, commonly ammonium polyphosphate) decomposes on heat into phosphoric acid and polyphosphoric acid and dehydrates the carbon source (char former, such as pentaerythritol polyalcohol) into char; the gas source (foaming agent, such as melamine) decomposes at the same time and releases non-combustible gas, blowing the freshly formed char skeleton into a porous foam. The three must match — if the acid source decomposes too early and the gas source lags, the char layer cannot be blown up; if the gas is too strong and the char skeleton too weak, the foam collapses as soon as it swells. Char quality decides the insulating effect: the thicker and more uniform the char layer, the lower the thermal conductivity.

#### Thin and thick
Thin means the usual intumescent type: a few millimetres of coating that swells into char on heat, can look quite flat, and suits exposed steel columns, beams and trusses with some decorative value; its weakness is the low mechanical strength of the char layer, which fears knocking and water, so outdoors or damp places need the weather-resistant type plus a topcoat. Thick is the non-intumescent route: coating thickness in the 10–50 mm range, insulating by a low-thermal-conductivity layer of light fillers (expanded vermiculite, perlite and the like) and inorganic cementitious binder, dense, knock-resistant and durable, suited to hidden steel, industrial plants and heavy-load locations; the price is thick, heavy and rough, affecting structural load and appearance. When choosing a type, first see whether the member is exposed and whether it is often knocked, then talk about fire resistance time.

#### The language of fire resistance
Fire resistance limit means the time from exposure to fire until the member loses load-bearing capacity (or integrity or insulation) under the standard fire temperature curve, in hours, with common grades of 0.5–2.5 hours. It is not a "property" of the paint but the test result of a "member plus coating thickness" combination: with the same paint, steel columns and beams differ in section factor and coating thickness, and their fire resistance limits differ a lot; this is why thickness must be back-calculated from the test report and design documents, not estimated by feel. When choosing, check the member type and the fire rating the code requires, then the manufacturer's type test report, and finally apply per the thickness in the report — the third-party test report is the grading basis and the on-site thickness is the execution result, and both ends must match.

#### Fire scenarios and weather
Two dimensions are often overlooked when choosing fire-retardant paint. First, fire type: building fires are mostly cellulosic fires, while petrochemical plants and oil storage are hydrocarbon fires that heat faster and harder, requiring a different fire-retardant paint that a common building type cannot be forced onto. Second, service environment: interior and exterior types differ greatly in water, weather and freeze-thaw resistance, and open steel structures, high-humidity workshops and corrosive media need the matching product plus a protective topcoat; long-term moisture or chemical attack lowers the swelling performance. Writing the member location, environment class and fire scenario in the design documents is far more useful than writing "apply fire-retardant paint".

### 使用场景
**什么时候用**

- Fire protection of steel beams and columns
- Cable trays and pipes
- Wood-structure surface fire retardant enhancement
- Large-span steel structures and trusses — the thin coating is light and looks flat
- Steel members in existing-building renovation — thin coating adds little dead load or section
- Steel structures outdoors or in damp places — choose the exterior weather-resistant type with a topcoat system
- Exposed steel in industrial plants and warehouses — choose thin or thick by exposure and knocking

**什么时候不用**

- Parts often knocked and rubbed — the swelling layer has low mechanical strength
- Members needing fine decoration or long-term mechanical rubbing — the char layer is weak, and the thick type only mitigates it
- Concrete and masonry members that are fire-resistant by themselves — fire-retardant paint serves mainly steel and wood

### 容易混淆
- vs **rock-wool**：Rock wool is thick-wrap fire protection (effective over the long term), while fire-retardant paint is thin intumescent (thin and good-looking) — "thick wrap" vs "thin coating".
- vs **fire-glass**：Fire glass is a transparent member (fire- and heat-insulating), while fire-retardant paint is a steel-member coating — "transparent member" vs "member coating".
- vs **firestop**：Fire-retardant paint protects "the member surface", using the swelling char layer to hold back the temperature rise of steel beams and columns; firestop seals "openings and gaps", using expansion to plug the gaps where pipes and cables cross a wall — one protects the member and one seals the passage, a different division in passive fire protection; the former grades coating thickness by member fire test, the latter selects components by the fire rating of the sealing system.

### 选择题
How does fire-retardant paint "swell"?
- A. Fire-retardant paint insulates by reflection
- B. The thinner the paint, the worse the fire protection
- C. Three components char and swell together on heat — the porous char layer drops thermal conductivity by a grade, and the steel heats more slowly
- D. Fire-retardant paint is ordinary paint

答案: C

解析: Dehydration-to-char catalyst plus char former plus foaming agent work together —— on heat they char and swell into a porous char layer, thermal conductivity drops to 1/10 of the original, and the steel heats more slowly.

### 接下来学什么
- [[rock-wool]] —— rock wool comparison
- [[fire-glass]] —— fire glass comparison

### 来源
- General industry understanding (as of 2026-11)

