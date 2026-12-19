## 1188. Smart Glass (switchable glass)

- id: `smart-glass`
- 主题: `t4`
- 分类: `c19`

### 是什么
Smart glass is intelligent glass that changes its light transmission when powered — the two main technical routes are PDLC haze and EC tinting, a space-management tool for "clear or frosted at a touch". It is not a glass recipe but a layered system of glass plus functional film plus drive power: a switchable functional material is sandwiched between two sheets of glass, with electrodes led out at the edge to a controller. By "what switches" there are two roads — PDLC switches scattering against transmission, giving two states, clear and frosted; EC switches absorption against transmission and can dim continuously. It solves what passive glass cannot: the same pane must display by day and be private when needed; a meeting room must be open and must be screened during a meeting. The price is that it must be powered, wired, and someone must run the controller.

### 别名
Electrically controlled smart glass, privacy glass, switchable tint glass

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Smart glass diagram: PDLC scatters with disordered liquid crystals when unpowered and looks hazy and private, while powered molecules line up and light passes straight through, switching in milliseconds; electrochromic glass can truly dim but costs an order more, and the fail-safe direction must be chosen correctly"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Smart glass: fog off, clear on</text><rect x="24" y="44" width="168" height="98" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><line x1="56" y1="112" x2="76" y2="66" stroke="var(--border)" stroke-width="1.5"/><line x1="84" y1="114" x2="106" y2="122" stroke="var(--border)" stroke-width="1.5"/><line x1="116" y1="98" x2="136" y2="116" stroke="var(--border)" stroke-width="1.5"/><line x1="132" y1="68" x2="112" y2="90" stroke="var(--border)" stroke-width="1.5"/><path d="M40 70 l30 14 q10 6 -2 14" stroke="var(--orange)" fill="none" stroke-width="1.5"/><text x="108" y="134" text-anchor="middle" font-size="12" fill="var(--text-2)">Off: scattering = private</text><rect x="212" y="44" width="164" height="98" rx="8" fill="var(--surface)" stroke="var(--brand)"/><line x1="248" y1="118" x2="248" y2="62" stroke="var(--brand)" stroke-width="1.5"/><line x1="278" y1="118" x2="278" y2="62" stroke="var(--brand)" stroke-width="1.5"/><line x1="308" y1="118" x2="308" y2="62" stroke="var(--brand)" stroke-width="1.5"/><line x1="330" y1="90" x2="376" y2="90" stroke="var(--brand)" stroke-width="1.5"/><line x1="226" y1="90" x2="244" y2="90" stroke="var(--brand)" stroke-width="1.5"/><text x="294" y="134" text-anchor="middle" font-size="12" fill="var(--brand)">On: aligned = clear</text><text x="200" y="166" text-anchor="middle" font-size="12" fill="var(--text-2)">PDLC switches in ms, 70%+ light; EC truly dims</text><text x="200" y="186" text-anchor="middle" font-size="12" fill="var(--orange)">PDLC costs an order less; off = fog — fix the fail-safe side first</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">One-touch clear/fog — PDLC for exam rooms, not shop windows</text></svg>
```

### 一句话
When PDLC is unpowered the liquid crystals lie randomly and light is scattered into a private frosted state; once powered the molecules line up along the field and light passes straight through — millisecond switching; EC electrochromism can truly "dim" but costs an order more, and the default state at power loss decides the choice.

### 演示注解
Figure note: in the left box the tangled arrows and scattered zigzag lines are the unpowered frosted state, while in the right box the neat vertical lines and straight light path are the powered clear state; the orange line points at the "fail-safe direction" selection trap.

### 正文分点
#### PDLC: an applied field makes the liquid crystals "line up"
Two sheets of glass sandwich a polymer-dispersed liquid crystal film — when unpowered the liquid crystal molecules lie randomly and light is scattered (frosted and private), and once powered the molecules align with the field and light passes straight (clear); the response is in milliseconds and transmission can reach 70% or more — the mainstream choice for office partitions and restroom doors. The key is that "scattering is not absorption": in the frosted state most of the light is still there, only its direction is scrambled, so it blocks sight but not brightness — the frosted pane still looks bright by day, and at night with lights on inside and dark outside, a person standing close may still be silhouetted. It solves only sight privacy; shading and heat insulation still need coatings and sun control.

#### EC: electrochemical ion migration "stains" the glass
An electrochromic layer (tungsten oxide and the like) takes ions in and out under voltage — visible and near-infrared transmission is continuously adjustable (for example from 60% to 5%); the difference from "frosted versus dimmed": PDLC only toggles between clear and frosted, while EC can truly dim, which is why aircraft windows and high-end curtain walls use it. The mechanism is electrochemical: applying voltage drives ions and electrons together into the tungsten oxide lattice and the material colors and absorbs; reversing the voltage pulls the ions out and the color fades. So EC has memory — once set it holds with the power off and draws current only while switching, exactly the opposite of PDLC. The price is slow switching, poorer performance when cold, and a film that fears moisture and ultraviolet.

#### System cost and boundaries
Both are glass plus film plus controller systems — PDLC is cheap and mature (a cost structure on the order of a few hundred yuan per square meter), EC is an order more expensive; both are powered products, so long-term powered life, drive power supply and zone control are the real topics of engineering design. Engineering counts more than the glass unit price: wiring routes, controller locations, access panels, the state after power loss, and the responsibility interface when film and glass come from two suppliers. Another often ignored point is zoning — switching a whole wall at once is wasteful; zoning by room or by pane costs more in controllers and wiring but gives better experience and energy use.

#### Lamination and edge sealing
The switchable film cannot be used bare; it must be laminated between two sheets of glass, with the interlayer bonding film, glass and glass together in an autoclave. Lamination quality decides life: moisture carried in by the interlayer, sealing of the film edge, edge sealant on the glass — if water gets in anywhere, the film fails at the edge first, showing white spots and then spreading until the whole pane stops switching. So such glass usually needs edge sealing or a frame, and transport and installation must not chip the corners. Electrodes are led out from both sides of the film as bus bars, and large panes need zoned supply to limit voltage drop, otherwise the far end switches slowly and colors unevenly.

### 使用场景
**什么时候用**

- Office glass partitions, restroom doors, ICU wards — privacy switched within seconds
- High-end curtain wall sun control (EC), aircraft windows, display cases
- Switchable partitions that should be "clear normally, screened when needed": meeting rooms, consultation rooms, hotel bathrooms

**什么时候不用**

- Ordinary daylight windows — Low-E or insulating glass saves energy passively at lower cost
- Areas where a "frosted by default" power-loss state is unacceptable — PDLC is frosted when unpowered (the private direction), so choose EC or ordinary glass
- Passive energy-saving windows aiming at zero energy — it needs power and wiring, and the savings may not cover the cost

### 容易混淆
- vs **low-e-glass**：the divide of active and passive — Low-E coating saves energy statically (no power, not switchable), smart glass controls transmission actively (powered, switchable); "energy saving" and "privacy shading" are two different jobs.
- vs **insulated-glass**：the structures combine — a switchable film can be made into one layer of an insulating glass unit; insulating glass is a cavity-insulation form, smart glass is a functional-film form, and the two are often sold stacked together.
- vs **switchable film**：retrofit versus factory lamination — a film applies the functional layer to existing glass, handy to retrofit and lower in unit price, but the edge is exposed and takes water easily and its life and optical quality are below lamination; lamination is the factory bonding of the film inside the glass, better in durability and appearance, at the price of replacing the whole pane.

### 选择题
A hospital examination room partition uses PDLC smart glass, which is frosted when unpowered — what does this "private at power loss" trait mean in engineering?
- A. The fail-safe direction is "private" — exactly right for examination rooms and consultation rooms that need to protect privacy; for scenarios demanding "clear even at power loss" it is instead a fatal weakness
- B. The drawback is that daylight cannot enter when unpowered
- C. It proves PDLC is more advanced
- D. It means the glass is broken

答案: A

解析: The unpowered state of PDLC equals disordered molecules equals scattering haze — the fail-safe direction is private rather than clear; selection depends on "what should be seen at power loss": a consultation room wants privacy (choose PDLC), a shop window wants display (do not choose PDLC).

### 接下来学什么
- [[low-e-glass]] —— the boundary of passive energy-saving coatings
- [[insulated-glass]] —— the cavity structure it can combine with

### 来源
- PDLC and electrochromic technology are common industry practice (as of 2026-10)
