## 418. Brazing and Soldering

- id: `brazing`
- 主题: `t4`

### 你可能会说

> Copper to steel, joined — let the filler creep into the seam.

### 是什么
Brazing melts only the filler, never the base metal — the molten filler flows into the seam by capillary action and bonds metallurgically to the base metal surfaces, joining the two parts as it solidifies. Split by filler melting point into hard brazing and soft soldering, it is the workhorse for dissimilar metals, complex thin walls and electronics assembly.

### 别名
Hard brazing (high-temp filler)、Soldering (tin)、Braze joining、Copper brazing (colloquial)、Silver brazing (colloquial, silver-base filler)

### 正文分点
#### Principle
Heat a filler whose melting point is below the base metal's until it melts; the liquid filler then spreads and flows through the capillary gap of the joint — capillary action pulls it in, wetting makes it cling to the base metal surfaces, and together "capillarity + wetting" fill the whole seam and bond to the base metal's atoms (usually forming a thin alloy layer). The base metal never melts: little distortion, essentially unchanged structure, dissimilar metals joinable — that is brazing's line from fusion welding. Hard brazing (copper-, silver-, aluminum- or nickel-base filler) is stronger; soft soldering is weaker but cooler, and electronics assembly is almost all soldering.

"Wetting" is brazing's physical soul: the filler must spread and cling, or nothing bonds. The enemy of wetting is oxidation — an oxide film on the base metal and oxygen in the atmosphere both turn the filler into a bead that refuses to creep into the gap; flux or a protective atmosphere exists precisely to break that film and shut oxygen out, pulling "won't wet" back to "will wet".

Capillary dynamics are plain: the narrower the gap, the higher the capillary pressure and the more readily the filler is sucked in; but a narrower gap also raises flow resistance and makes venting gas and slag harder — so there is an optimum gap window, and tighter is not automatically better. That is why gap is the first design variable of a brazed joint.

#### What it makes
The home turf of dissimilar metals and complex thin walls: frame copper brazing, heat exchangers and battery cooling plates brazed whole-furnace in automotive air conditioning, laser brazing of roof seams, carbide tips brazed onto tool shanks, copper AC lines, jewelry, sensor packages, reflow and wave soldering in electronics. It excels at "one heating cycle, every joint formed at once" — a heat exchanger with hundreds of joints brazed in a single furnace pass, a volume shape fusion welding cannot match.

Be clear about strength: a brazed joint's strength depends on the filler and the gap design, not on the base metal. Lap area can be enlarged to offset the filler's lower strength — "winning on lap area" is the core idea of brazed joint design. Temperature control is the process core: heating methods include flame, furnace, induction and laser — volume production runs protective-atmosphere or vacuum furnaces (continuous brazing lines).

#### Joint design beats everything
Brazed strength = filler strength × effective lap area: fusion welding carries load in the weld itself, brazing carries it by "making the lap long and wide" — a butt joint is wrong in brazing; redesign it as a lap or a scarf. Lap length is not longer-is-better either: at about two to three times the thin-part thickness the load capacity nears its ceiling, and extra length only piles stress at the ends (typical magnitude).

The gap matters just as much: capillarity only works within a suitable gap (hundredths to a few tenths of a millimeter); too wide and the filler cannot flow in, too tight and gas cannot escape. The gap must also be uniform — a locally narrow spot gets plugged first while the far end starves; surface roughness, filler preform placement and fixture stiffness all shift the final gap.

"Designing a joint that can be brazed" decides success more than the brazing itself — brazing's engineering mindset, distinct from fusion's. Assembly must also leave room for thermal expansion: the whole part rises to hundreds of degrees, dissimilar materials expand differently, and a fixture that clamps rigidly will let the gap grow or shrink during heating, dragging joint quality with it.

#### Filler and flux selection
Choose the filler by base metal and temperature: silver-base (Ag-Cu-Zn) wets well, has moderate strength and a high price, for copper and steel and refrigeration lines; copper-base (Cu-Zn, Cu-P) is cheap, for copper and steel; aluminum-base (Al-Si) is dedicated to aluminum heat exchangers, brazing around 600 °C (typical magnitude); nickel-base serves stainless steel and high-temperature parts and needs a vacuum furnace; soldering uses tin-base (tin-lead or lead-free tin), with Sn-Ag-Cu the mainstream lead-free choice. The filler's liquidus must sit below the base metal's solidus and must also match the base metal's expansion, corrosion and temperature requirements.

Flux is the chemical street-sweeper: borax-boric-acid systems for silver brazing, chloride systems for aluminum brazing (highly corrosive, must be washed off after brazing), rosin or water-soluble flux for soldering. Vacuum brazing excludes oxygen by vacuum; nitrogen-atmosphere furnaces use potassium fluoroaluminate flux; copper-phosphorus filler is self-fluxing — phosphorus reduces the cuprous oxide on copper, so plain-copper joints need no flux, but against steel or nickel it forms brittle phosphides, so it only works on copper and copper alloys.

Filler quantity is controlled by preform: rings, shims, wire, paste and preformed shapes; automated lines use metered paste or stamped rings for joint-to-joint consistency; excess filler piles up as a fillet outside the joint — wasted material plus extra cleaning and stress concentration.

#### Heating methods and process window
Choose the heating method by volume and precision: flame brazing is flexible and cheap in equipment, good for repair and small batches; furnace brazing heats the whole part evenly, good for heat exchangers and batch assembly, in box or continuous furnaces (protective atmosphere or vacuum); induction brazing is fast and local, good for shaft and line joints; laser brazing concentrates energy with a small heat-affected zone — automotive roof seams are the classic case; dip and resistance brazing serve specific small parts and electrical contacts.

The process window is the band "above the filler liquidus, below the base metal solidus": too cool and the filler is viscous and will not fill; too hot and the base metal softens, grains grow, and the filler may erode the base metal — a thin aluminum wall dissolved through is the classic heat-exchanger brazing scrap. Furnace brazing turns on furnace temperature uniformity and control accuracy: heating rate, soak plateau and cooling rate all belong in the process card.

#### Key parameters and typical magnitudes
Keep parameters at the magnitude level and the process stays grounded (the figures below are typical magnitudes or indicative; the filler datasheet and process qualification govern):
- Brazing temperature: a few tens of degrees above the filler liquidus, far below the base metal solidus; aluminum heat exchangers around 600 °C, silver brazing around 600–800 °C, nickel-base vacuum brazing above 1000 °C (typical magnitudes).
- Gap: a few hundredths of a millimeter to one or two tenths (0.02–0.15 mm typical), varying with filler and base metal; aluminum brazing trends to the upper end.
- Lap length: about 2–4 times the thin-part thickness; end stress concentration sets the ceiling.
- Hold time: set by whole-part soak and filler flow; furnace brazing commonly "a few to a dozen-plus minutes after reaching temperature" (indicative).
- Heating and cooling rate: a few to a few tens of degrees per minute (indicative); brittle parts such as carbide need slow cooling to avoid cracking.
- Filler quantity: estimated from joint volume and gap; too much leaves a fillet, too little leaves an unfilled seam.

#### Typical defects
Unfilled joint: wrong gap, low temperature or poor wetting, leaving long voids in the seam; porosity: gas trapped from flux or atmosphere, or gas in the filler; slag and flux inclusions: flux residue not vented out; base metal overheat damage: runaway temperature ruins the base metal's structure (annealing, burning, coarse grains); erosion: the filler eats the base metal thin or even through; corrosion: unwashed flux residue (long-term attack from soldering flux). "Fill completeness" is brazing's first quality metric — checked by penetrant inspection or sectioning.

Two more deserve their own line: first, brittle phases — an alloy layer grown too thick by interdiffusion between filler and base metal turns brittle, and the joint cracks from the interface under impact or thermal cycling; second, the story outside the seam — an oversized fillet or filler spread onto the base metal surface forms hard spots that hurt downstream assembly, and cleaning them off can scratch the base metal. Cracks in brazed carbide tips usually come from shrinkage stress during cooling and an over-thick brittle layer, not necessarily from a missed joint.

#### Quality criteria and inspection
Brazed quality is judged on three levels: appearance and fillet (formation, underfill, external cracks), internal fill completeness (penetrant, radiography, ultrasonic), and mechanical or sealing performance (strength sampling, air-tightness or helium leak testing for heat exchangers). Final arbitration still comes from sectioning and metallography: measure the brazed-area ratio and inspect alloy-layer thickness and defects. On the process side, quality assurance is the traceability of three things — filler and flux condition, furnace temperature curve, surface cleanliness; if any one drifts, the whole batch of joints is untrustworthy.

#### Boundary: what this card covers
This card covers brazing's general principle, filler and flux, heating methods, joint design, parameters and defects. Diffusion welding also keeps the base metal solid but uses no filler: see [[diffusion-welding]]. Adhesive bonding is a polymer connection: see [[adhesive-bonding]]. The other face of flame heating is gas welding: see [[oxyfuel-welding]]. Laser brazing shares its energy source with [[laser-welding]]. Resistance-family spot, seam and projection welding: see [[spot-welding]], [[seam-welding]], [[projection-welding]]. The electronics-process details of soldering are not expanded here; they belong to electronics assembly. The inspection methods themselves: see [[penetrant-testing]], [[radiographic-testing]], [[leak-testing]] and [[metallographic-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Brazing: heated above the filler's melting point but below the parent's, liquid filler creeps along the fitted gap by capillarity, bonding metallurgically">
  <rect x="120" y="96" width="160" height="20" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="120" y="140" width="160" height="20" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M150 118 q26 14 0 20 M200 118 q-26 14 0 20 M250 118 q-26 16 0 22" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>
  <path d="M330 40 q-20 30 -52 42" stroke="var(--orange)" stroke-width="2.4" fill="none" stroke-dasharray="6 4"/>
  <path d="M278 82 l10 -8 M278 82 l12 2" stroke="var(--orange)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="256" y="30">Heated (parent solid)</text>
    <text font-size="12" x="60" y="110">Parent</text>
    <text font-size="12" x="96" y="196">Filler creeps the gap → bonded</text>
    <text font-size="12" x="60" y="221.4">Joint design beats all: lap area is strength</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="84" y1="106" x2="116" y2="106"/>
    <line x1="316" y1="44" x2="292" y2="62"/>
  </g>
</svg>
```

### 一句话
Only the filler melts — it creeps along the gap and fills the joint itself; strength rides on lap area, success rides on gap and wetting.

### 使用场景
**什么时候用**
- Dissimilar metal joints (steel to copper, carbide tips to steel shanks, aluminum to stainless)
- Volume thin-wall precision parts: heat exchangers, battery cooling plates, lines, electronics
- When the base metal must not melt (heat-sensitive parts, distortion-sensitive thin walls, already heat-treated parts)
- Laser brazing of appearance seams such as automotive roofs
- Electronics soldering (reflow, wave)

**什么时候不用**
- Heavy primary structures — filler strength lags the base metal (unless the lap is designed large enough)
- Thick sections — heat flow and gap filling both struggle
- Parts at temperature limits — soldered joints will not take heat, and hard brazing is limited by the filler melting point
- Critical load-bearing joints needing strength and fatigue life equal to the base metal's — go fusion welding or diffusion welding
- Closed structures that cannot be washed after brazing — flux residue corrodes long term; use vacuum brazing or diffusion welding instead

### 主线位置
当前: 1
标题: Brazing flow
说明: Clean — flux — heat and fill — wash

1. Joint prep —— design the lap gap, degrease and strip oxides
2. Flux —— the flux breaks the film and promotes wetting (or protective atmosphere)
3. Heat and fill —— flame/furnace/induction; filler melts and creeps in
4. Cool —— hold position, the joint sets
5. Wash and inspect —— flux residue off; check fill completeness

### 容易混淆
- vs **Fusion Welding**：does the base metal melt — brazing melts only filler (low distortion, dissimilar-capable, strength by lap area); fusion melts the base metal into a metallurgical bond (strength equal to base metal); "brazing for thin dissimilar work, fusion for primary structure". The difference is what melts.
- vs **Diffusion Welding**：both keep the base metal solid — brazing fills with filler (a third phase present); diffusion welding bonds by atomic diffusion directly (no third phase, strength equal to the base metal's, but high temperature long time + vacuum); "strength goes diffusion, efficiency goes brazing". The difference is filler presence and process cost.
- vs **Adhesive Bonding**：metallic vs molecular — brazing's metallic bonds take heat; adhesive's polymer bonds do not but spread stress evenly and join anything; "metal parts braze, plastics and composites glue". The difference is bond type and temperature.
- vs **Hard brazing / soft soldering**：the same process in two tiers — the dividing line is the filler melting point (the industry convention is about 450 °C), not the application; hard brazing joints are stronger, for structures and heat exchangers, soldering runs cooler, for electronics assembly. The difference is filler melting point and strength tier.

### 选择题
Why are brazed joints designed as laps rather than butts?
- A. Laps look better
- B. Filler strength is below the base metal's — enlarging the lap area lets "low strength × big area" carry loads equal to the base metal's
- C. Butt brazing does not conduct
- D. Butt gaps cannot be made
答案: B
解析: Brazing's strength formula is "filler strength × lap area" — enlarging the area is the fundamental compensation, and a butt (area = cross-section) always loses capacity; gap design and conductivity are not the main reasons (C, D).

### 接下来学什么
- [[diffusion-welding]] —— the filler-free premium option: diffusion welding
- [[adhesive-bonding]] —— cold "brazing thinking": adhesive bonding
- [[oxyfuel-welding]] —— the low-temperature identity of the same torch: torch brazing
- [[laser-welding]] —— energy-source neighbor of roof laser brazing: laser welding
