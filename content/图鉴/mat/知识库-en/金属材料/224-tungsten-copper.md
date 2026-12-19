## 224. Tungsten Copper Alloy (W-Cu)

- id: `tungsten-copper`
- 主题: `t1`
- 分类: `c5`

### 是什么

Tungsten copper is a "pseudo-alloy" of tungsten and copper — the two metals do not dissolve in each other, so powder metallurgy is used to stitch together a tungsten skeleton and the copper network filling it; metallographically it is a mechanical mixture of two phases, not a true alloy. The design idea is division of labor: tungsten melts at about 3400°C and can withstand arcs and gas wash, but it is brittle and a poor heat conductor; copper melts at only about 1080°C, yet it wicks heat away quickly through evaporation and its very high thermal conductivity. So tungsten is responsible for "no melting, no burning" and copper for "dumping heat and killing the fire", and the phase ratio (W70, W80 and so on) is the performance knob. Typical forms are sintered or infiltration-formed rods, plates and contact blanks; high-voltage switch contacts, resistance-welding electrodes, rocket engine throat liners and electronic-package heat sinks all use it.

### 别名

Tungsten-copper contacts, W-Cu pseudo-alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Tungsten-copper: the tungsten skeleton holds the arc without melting or burning, the copper network evaporates and carries heat away; sweat cooling turns the weakness into an advantage—more W resists erosion, more Cu conducts heat (W70, W80)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">W-Cu: tungsten endures, copper sweats</text><line x1="200" y1="30" x2="200" y2="54" stroke="var(--orange)" stroke-width="1.5"/><polygon points="188,60 200,50 212,60 202,56 212,66 200,60 190,66" fill="var(--orange)"/><text x="200" y="82" text-anchor="middle" font-size="12" fill="var(--orange)">Arc / gas at ten-thousand-degree level</text><polygon points="120,96 156,96 156,120 120,120" fill="var(--bg-soft)" stroke="var(--border)"/><polygon points="180,96 232,96 232,128 204,128 204,112 180,112" fill="var(--bg-soft)" stroke="var(--border)"/><polygon points="256,96 284,96 284,140 256,140" fill="var(--bg-soft)" stroke="var(--border)"/><rect x="140" y="104" width="16" height="26" fill="var(--brand)"/><rect x="204" y="112" width="46" height="36" fill="var(--brand)"/><rect x="296" y="104" width="16" height="30" fill="var(--brand)"/><rect x="322" y="96" width="40" height="44" fill="var(--brand)" stroke="var(--brand)"/><text x="342" y="120" text-anchor="middle" font-size="12" fill="var(--on-brand)">Cu</text><text x="168" y="158" text-anchor="middle" font-size="12" fill="var(--text-2)">W skeleton: neither melts nor burns (mp 3400°C)</text><line x1="140" y1="176" x2="176" y2="140" stroke="var(--border)" stroke-width="1"/><text x="300" y="144" text-anchor="middle" font-size="12" fill="var(--text-2)">Cu network: evaporates, absorbs heat, quenches</text><rect x="14" y="170" width="372" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="187" text-anchor="middle" font-size="12" fill="var(--text-2)">Ratio knob: W70/W80 — more W, more erosion resistance; more Cu, more conduction</text><text x="200" y="213" text-anchor="middle" font-size="12" fill="var(--brand)">Breaker contacts, rocket throats — pure Cu burns through, pure W cracks; W-Cu complements</text></svg>
```

### 一句话

Tungsten copper is not an alloy but a "division of labor": two mutually insoluble phases each do their own job — the tungsten skeleton neither melts nor burns under a ten-thousand-degree arc, while the copper network evaporates, absorbs heat and holds the temperature down (sweat cooling); turning the "low melting point of copper" weakness into an advantage is what gives contacts and throat liners an answer at extreme duty.

### 演示注解

Figure note: After the orange arc strikes the material, the grey blocks are the tungsten skeleton holding out and the bright blocks are the copper network evaporating and shedding heat — erosion is held to a slow, designable process; W70/W80 is the knob that sets the phase ratio.

### 组成结构

```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>W</b><small>W skeleton — mp 3400°C, erosion resistant</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Cu</b><small>Cu network — conducts heat and current, quenches</small></div>
</div>
```

1. W（Tungsten skeleton）：The tungsten skeleton formed by infiltration sintering — it neither melts nor burns at extreme temperature
2. Cu（Copper network）：Copper filling the pores — when the arc arrives it evaporates and carries the heat away

### 正文分点

#### The physical logic of a "pseudo-alloy"

Tungsten and copper are almost immiscible both in the liquid and in the solid state, so they cannot be alloyed by melting — melt the two together and they separate like oil and water on cooling. Powder metallurgy sidesteps this limit: tungsten powder is pressed into a skeleton and sintered, then molten copper is infiltrated into the pores, or the mixed powder is sintered directly so that copper forms a continuous network between the tungsten particles. What results is a two-phase structure of "tungsten skeleton plus copper network", whose properties are contributed by each phase and add up in proportion: tungsten gives melting point, hardness, arc-erosion resistance and low thermal expansion; copper gives electrical and thermal conductivity and machinability. Tungsten copper does not harden by quenching; properties are tuned by composition and density.

#### The two battlegrounds: contacts and throat liners

High-voltage circuit-breaker contacts face the arc: at the instant of closing or opening the arc runs at tens of thousands of degrees, plain copper burns through and plain tungsten cracks under thermal stress; in tungsten copper the tungsten skeleton holds the arc root while the copper network spreads the heat, so erosion becomes a slow and predictable process; copper evaporating under the arc also carries away much heat — this is "sweat cooling", turning copper low melting point from a defect into a function. Rocket engine throat liners face gas wash and momentary overtemperature, with the same logic: tungsten resists erosion, copper conducts heat. Both duties share one trait — extremely high heat flux where the material must not melt as a whole — and tungsten copper sits exactly in that slot.

#### Composition ratio is the performance knob

W70, W80 and the like are tungsten mass fractions: more tungsten means better erosion resistance, hardness, density and thermal-shock resistance but lower electrical and thermal conductivity and harder processing; more copper means better conductivity and easier sintered density, but a thinner margin against arc erosion. Contacts are chosen by arc energy and number of breaking operations, throat liners by heat flux and working time, heat-spreader substrates by conductivity and thermal-expansion matching. Under the same designation, density and structural uniformity also decide performance — more pores or a discontinuous copper network and both conductivity and erosion resistance drop, so density and porosity should be specified together when purchasing.

#### Fabrication and machining

Tungsten copper is made by two main routes: infiltration and sintering. In infiltration, tungsten powder (possibly with a little copper or an activating element) is pressed and sintered into a porous skeleton, then a copper block is placed on it and melted, the copper being drawn into the pores by capillary action — high density, suited to high tungsten contents; in sintering, mixed tungsten-copper powder is pressed and sintered directly, a short flow with uniform composition, but density is hard to reach at high tungsten contents. Powder particle size, pressing pressure, sintering temperature and holding time all bear on final density and copper-network morphology. In machining, tungsten copper is hard, brittle and thermally conductive; tools wear fast and edges chip easily, so grinding, electrical machining and wire EDM are the common routes.

### 使用场景

**什么时候用**

- Breaker contacts at high and low voltage, resistance-welding electrodes (heavy-current grades), rocket throat liners and gas vanes
- Heat sinks for electronic packages and power devices — tungsten low expansion paired with copper high conductivity, a thermal bridge between chip and case
- EDM electrodes and high-voltage electrical contacts — arc-erosion resistance with some conductivity

**什么时候不用**

- Routine electrodes — chromium zirconium copper is cheaper and sufficient
- Where very high overall conductivity is required — the tungsten phase drags it down
- Large, complex thin-walled structures — tungsten copper is heavy, brittle and costly to machine; if a copper alloy or steel can do the job, do not pick it

### 容易混淆

- vs **crzr-copper**： the parting of an age-hardening alloy and a pseudo-alloy — chromium zirconium copper is homogeneous and handles routine duty, tungsten copper is a composite for extreme duty; the price differs by an order of magnitude.
- vs **yg8**： both powder metallurgy — YG8 is a carbide hard alloy (tools, dies), tungsten copper is a metallic pseudo-alloy (electrical contacts, thermal structures); "one grinds, one burns".
- vs **wha**： both tungsten-based powder metallurgy; WHA gains high density by liquid-phase sintering of tungsten-nickel-iron and serves as ballast, armor and shielding; tungsten copper is after conductivity and erosion resistance for contacts and heat sinks — "want weight, choose WHA; want not to burn through, choose tungsten copper".

### 选择题

Why is "copper evaporating and carrying heat away" in a tungsten-copper contact a working principle rather than a failure?

- A. Copper is a small fraction so it does not matter
- B. The latent heat of copper is large — the arc flash-vaporizes a surface layer, absorbing heat and cooling the part, while the tungsten skeleton keeps the structure, so erosion becomes a designable slow process
- C. Copper regenerates
- D. Tungsten conducts heat well

答案: B

解析: The "sweat cooling" idea — sacrifice the easily vaporized phase (copper) to keep the whole temperature under control; tungsten melting point backstops it and copper evaporation heat quenches it, so the material weakness (copper low melting point) is turned around.

### 接下来学什么

- [[crzr-copper]] —— the comparison with a routine electrode
- [[yg8]] —— another branch of the powder-metallurgy family

### 来源

- GB/T 8320 (tungsten-copper and tungsten-silver alloy bars and plates, general)
- Infiltration sintering and sweat-cooling mechanisms are common industry practice (as of 2026-10)

