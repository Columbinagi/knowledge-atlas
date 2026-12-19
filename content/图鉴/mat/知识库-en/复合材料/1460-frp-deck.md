## 1460. FRP Bridge Deck

- id: `frp-deck`
- 主题: `t5`
- 分类: `c20`

### 是什么
An FRP bridge deck is a bridge deck structural panel with glass-fiber reinforced resin skins and webs and a honeycomb or corrugated core in between — a "prefabricated deck" that carries traffic once installed. It belongs to the sandwich composite structural family: the upper and lower skins take the tension and compression stresses of bending, the honeycomb or corrugated core takes shear and holds the two skins apart, trading very light weight for considerable bending stiffness. It replaces concrete and steel bridge decks, and its biggest selling point is lightness — the figures given on the original card are an areal density of about 100 kg/m², only 1/4 that of a concrete deck, so when an old bridge is upgraded the superstructure self-weight falls and hoisting equipment and schedule drop a grade with it. Common forms are pultruded profile assembled decks and integrally molded decks, with width, thickness and core chosen by span and load, and the running surface still needs a separate anti-skid overlay.

### 别名
FRP deck, composite bridge deck

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="FRP bridge deck: light sandwich deck panel"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">FRP deck: light answer for old bridges</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Honeycomb sandwich, quick hoist</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Footbridges and upgrading</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">A quarter of the weight of concrete</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">FRP bridge deck: sandwich panel</text></svg>
```

### 一句话
1/4 the weight of concrete — the light deck that makes "quick hoisting" possible in old-bridge upgrading.

### 演示注解
Figure note: honeycomb sandwich, quick hoisting.

### 正文分点
#### The hoisting dividend of light weight
The most expensive part of deck renewal is often not the material but "road closure time" and "hoisting capacity". A concrete deck is heavy: replacing a panel takes a large crane, formwork and curing, and the road is closed for weeks on end; an FRP deck at an areal density of about 100 kg/m² is only 1/4 that of concrete, so at the same span the crane drops a grade, a truck carries more, and small equipment places the panel on site. Panels are factory-made products: haul them in, lay them, connect them, apply the overlay, and traffic is back the same day — that is where "swap panels at night, open by dawn" comes from. The dividend is worth even more in old-bridge upgrading: the piers and foundations of an old bridge were never designed for the new load, so removing superstructure self-weight hands the reserve capacity back to the old bridge.

#### Mechanics of the honeycomb sandwich
A sandwich works like an I-beam: in bending, the skins farthest from the neutral axis take the largest tension and compression stresses while the middle carries little, so instead of filling it with solid material, a light core holds the two skins apart. As core height grows, the bending stiffness of the section rises with the square of the height, far faster than thickening the skins; the core itself mainly carries shear and prevents the two skins from sliding relative to each other. Honeycomb cores (paper, aluminum, PP honeycomb and so on) and corrugated cores are the two common routes: honeycomb gives high specific stiffness and low weight; a corrugated core has regular channels, more solid shear and compression capacity, and suits continuous pultrusion. Design must check skin strength, core shear and skin-to-core bonding together — weaken any link and the sandwich advantage disappears.

#### Durability and freedom from maintenance
A concrete deck fears three things: rebar corrosion, freeze-thaw cycling and de-icing salt attack. Salt is spread to melt ice in winter, chloride ions migrate into the concrete and rust the rebar, the rust expands and splits the concrete, and after a few years it spalls off in layers; repeated freeze-thaw also lets internal water freeze and expand, so the surface scales and chips. An FRP deck has no rebar to rust, does not absorb water and so does not freeze-expand, and de-icing salt cannot eat the resin matrix, so "no rust, no cracking, no freeze-expansion" is not a slogan but the nature of the material. The no-maintenance case must be counted over the whole life: a concrete deck needs periodic inspection, patching and renewal of the waterproof layer, and every closure is a social cost; an FRP deck costs more up front but is inspected less often and repaired less, so life-cycle cost often comes out ahead. The premise is that the overlay and the connection details are done well — those two places still need regular looking at.

#### Surfacing and connections
The FRP deck is not itself the running surface: the panel face needs an overlay, commonly polymer mortar, epoxy resin with anti-skid aggregate or a thin asphalt-type surfacing, to provide skid resistance and wear resistance, spread the wheel load and protect the FRP panel below from UV and mechanical damage. The overlay's worst enemy is debonding — poor interlayer adhesion and the wheel peels it up, water gets in and accelerates panel fatigue, so the face must be ground, cleaned and primed. Panel to panel and panel to bearing also need connections: transverse joints mostly use a tongue and groove with bolts or adhesive bonding, and bearings get a bearing plate and anchor bolts to transfer load to the main girder. Connection details are the weak link of the whole bridge; design with spare safety margin rather than treating the panel as a product that is simply "put on".

### 使用场景
**什么时候用**

- Rapid deck replacement on old bridges
- Pedestrian overpasses and landscape bridges
- Walkway decks on railway bridges
- Strengthening and upgrading that must cut superstructure self-weight and raise the capacity of an existing bridge

**什么时候不用**

- Heavy haul mainline bridges — stiffness and economics fall short of concrete
- Decks that must be cast in place into a continuous whole with stiffness approaching concrete — joints and overlay details are the weak points

### 容易混淆
- vs **gfrp-rebar**：GFRP rebar reinforces concrete (replacing steel rebar), the FRP bridge deck is a whole structural panel (replacing a concrete deck) — "reinforcing bar" versus "whole panel".
- vs **frp-pipe**：an FRP pipe carries pressure (round tube), the bridge deck is a bending structure (honeycomb sandwich) — "pipe" versus "panel".
- vs **honeycomb**：honeycomb is the core material itself — paper, aluminum or aramid formed into hexagonal cells, chosen by in-plane shear and compression; the FRP bridge deck is the finished bending panel that bonds a honeycomb or corrugated core to glass-fiber skins — "core material" versus "sandwich structural part".

### 选择题
Why does the FRP bridge deck win on "speed"?
- A. An FRP deck weighs the same as concrete
- B. An FRP deck is not durable
- C. An FRP deck needs maintenance
- D. An FRP deck is 1/4 the weight — quick hoisting and a short schedule

答案: D

解析: A prefabricated panel is hoisted, laid and opened to traffic on the spot — a concrete deck needs rebar tying, formwork and 28 days of curing; swapping panels at night on an old bridge and opening by dawn becomes possible.

### 接下来学什么
- [[gfrp-rebar]] —— the GFRP rebar comparison
- [[frp-pipe]] —— the FRP pipe comparison

### 来源
- General industry practice (as of 2026-11)