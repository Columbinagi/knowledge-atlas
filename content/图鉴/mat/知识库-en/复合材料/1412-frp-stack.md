## 1412. FRP Chimney Stack

- id: `frp-stack`
- 主题: `t5`
- 分类: `c20`

### 是什么
FRP chimney stack is a large FRP cylinder formed by winding or hand lay-up — `acid flue gas does not corrode it`: the FRP stack at desulfurizer outlets and industrial tail-gas discharges that holds 20 years where a steel pipe rusts through in 3.

It is a large thermoset composite tower: the liner uses acid-resistant resin such as vinyl ester to contact wet flue gas directly, and the structural layer carries wind load and dead weight with wound glass fiber; the division of the two layers decides the life. Common forms are self-supporting, derrick-supported and sleeve types, with diameter and height set by emission requirements, made in sections and connected on site, so installation accuracy and foundation stiffness directly affect operation. Selection looks at flue gas temperature and medium first, then fixes resin grade and layup thickness — there is no universal answer.

### 别名
FRP stack, FRP exhaust stack, desulfurization stack

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="FRP stack schematic: a filament-wound FRP chimney, 20 years maintenance free in acid flue gas, dedicated to desulfurizer outlets"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">FRP stack: 20 years, no upkeep</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Wide winding + vinyl ester liner</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Acid mist + damp heat, 20 years</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Desulfurizer outlets and acid mist</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">FRP chimney stack systems (general)</text></svg>
```

### 一句话
The FRP stack at desulfurizer outlets and industrial tail-gas discharges that holds 20 years where a steel pipe rusts through in 3.

### 演示注解
Figure note: wide winding + vinyl ester liner.

### 正文分点
#### Winding and Acid-Resistant Layer
The stack shell is formed by large-diameter winding (2–6 m): continuous glass fiber is impregnated with vinyl ester resin, laid at hoop and axial angles, and cured into an integral shell with no weld seam. Compared with the rolled weld seam of a steel stack, the wound layer has no weld seam — the corrosion starting point.

The liner is the first line of acid defense: a resin-rich vinyl ester formulation, thickness set by medium and temperature, faces the dilute sulfuric acid and condensate in wet flue gas directly. Once the liner has a pinhole, acid seeps to the structural layer and strength falls with it, so works inspection tests liner pinholes.

The structural layer and the liner need reliable interlayer bonding; a badly controlled cure schedule delaminates — delamination is invisible on the inner surface and is found by tapping and ultrasonic spot checks.

#### Stack Mechanics: Wind Load plus Dead Weight
A stack is a cantilever: dead weight accumulates down to the base, wind load makes a bending moment on the windward face, with the largest sway at the top and the largest moment at the base. Layup follows the moment distribution — thick at the base, thinning upward, wasting no material and leaving no lack of stiffness.

The height-to-diameter ratio of a self-supporting stack is limited; beyond a certain height a derrick or guy wires are needed; seismic cases are checked by design intensity and combined with wind load to take the governing case. The foundation and the connection section are another weak point: under-torqued flange bolts leak gas, uneven foundation settlement tilts the shell, and verticality is accepted per drawing.

#### Life-Cycle Economic Analysis
The `20-year life` account is total cost of ownership: a steel stack rusts through in the 3-year range in wet flue gas, with shutdowns, scaffolding and coating maintenance in between; FRP costs more up front but is maintenance free for 20 years, has no weld seam to corrode, and saves the shutdown losses.

That account holds only within premises: the medium and temperature are inside the resin's applicable range, the liner is intact, the structural layer is not overloaded. Beyond the boundary the maintenance advantage is eaten by failure risk — so a life-cycle comparison is not simply unit price, but replacement cycle, maintenance shutdown and failure consequence converted together.

#### Trade-offs against Metal Stacks
For one discharge stack, steel and FRP are two routes. Carbon steel is cheap, mature to fabricate and takes high temperature, but in the `dilute sulfuric acid + damp heat` environment after wet desulfurization it corrodes fast, and needs lining, coating or alloy steel upgrades that raise cost and maintenance.

FRP's strength is acid resistance through the whole wall thickness, no weld seam, light weight, saving lifting and foundation; its weakness is limited temperature resistance and low elastic modulus, so large diameter under high wind load needs a derrick or extra thickness. Selection looks first at flue gas temperature and composition: dry high-temperature gas is steadier in steel or alloy, wet low-temperature gas is more economical in FRP; then height and wind load decide whether a derrick is needed.

### 使用场景
**什么时候用**

- Stack at desulfurizer outlets
- Low-temperature wet flue gas discharge after wet desulfurization — acid resistant through the whole wall, no weld seam
- Chemical and metallurgical acid mist discharge — liner resin selected by medium
- High discharge stacks on sites with limited space and lifting capacity — made in sections, connected on site
- Chemical acid mist discharge ducts
- Waste incineration tail-gas discharge

**什么时候不用**

- High temperature (>120°C) — resin softens
- High wind load at large diameter — steel derrick needed

### 容易混淆
- vs **frp-tank**：the tank `holds liquid and takes internal pressure`, the stack `discharges gas and takes dead weight plus wind load`; `pressure vessel` versus `self-supporting tower`.
- vs **q235**：the steel stack `is cheap but resists acid poorly`, the FRP stack `costs more but resists acid for 20 years`; life-cycle cost reverses the ranking.
- vs **vinyl-ester**：vinyl ester is the resin grade for the acid-resistant liner, the FRP stack is the tower product formed from it — one is material, one is product; buying a stack means looking at liner resin and layup design, not just the sentence `it uses vinyl ester`.

### 选择题
Wet-desulfurization outlet stacks choose FRP rather than titanium-steel clad plate: what is the watershed of life-cycle cost?
- A. FRP is cheaper
- B. FRP is lighter
- C. Wet flue gas contains dilute sulfuric acid — steel needs titanium plate/alloy (expensive) plus weld inspection, while FRP is formed in one piece with no weld seam; over the 20-year life FRP is more economical
- D. Titanium plate is more expensive

答案: C

解析: The `dilute sulfuric acid + damp heat` duty at a wet-desulfurization outlet is a nightmare for metals — titanium-steel clad plate can take it but is expensive; FRP formed as one piece is `seamless and acid resistant through the whole wall`, more economical on the 20-year scale.

### 接下来学什么
- [[frp-tank]] —— storage tank contrast
- [[vinyl-ester]] —— acid-resistant resin
- [[composite-manhole]] —— manhole cover contrast

### 来源
- Industry general convention (as of 2026-11)
