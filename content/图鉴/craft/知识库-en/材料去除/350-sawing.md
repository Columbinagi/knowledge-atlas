## 350. Sawing

- id: `sawing`
- 主题: `t3`

### 你可能会说

> Stock prep is simple — a few strokes of the saw and the bar is cut to length.

### 是什么
Sawing is the mechanical cold-cutting process that separates bar stock, profiles, tubes and thick plate to length with multi-tooth blades or discs (band saw, circular saw, hacksaw, reciprocating saw) — the first step of every machined part, with a narrow kerf and a heat-affected-zone-free face; it leads the stock-preparation line for bars and profiles.

Its role is separation, not shaping: it only turns long stock into cut-to-length blanks, and the cut face is where the next turning, milling or forging heat begins; the machine set ranges from a small hacksaw to an automatic band saw, and the parameter core is always matching pitch to section, speed to material and feed to tooth condition.

### 别名
Saw cutting、Saw cut-off stock、Band saw cutting、Hacksaw cutting

### 正文分点
#### Principle
Multi-tooth cutting at low speed: a blade carries dozens to hundreds of teeth, each shaving off a small chip — the kerf stays narrow (little material wasted), the cutting load is spread out, and heat stays low, so the part remains cold (microstructure and properties unchanged, no HAZ). Continuous band saws run an endless loop (uninterrupted cutting), circular saws spin a disc, hacksaws stroke back and forth — the three main forms. Tooth pitch follows the workpiece section: fine pitch for thin walls (keep at least two or three teeth engaged at once), coarse pitch for thick stock (chip clearance); matching cutting speed to feed decides face quality and blade life — "tooth and speed" is the parameter core of sawing.

Each tooth works like a miniature grooving tool: it enters with a tiny chip thickness, the chip curls into the gullet and rides out of the kerf with the blade — sawing is a relay of many small chips, with the cutting force shared among the teeth in contact; cold cutting is not zero heat, only heat carried away by chips and cutting fluid before it can build a visible heat-affected zone.

#### Three Main Forms and Blade Structure
The band saw is the workhorse of cut-to-length: the blade is a thin steel band welded into a loop, tensioned over two wheels and running one way — horizontal machines cut bar stock, vertical machines open up stock and cut contours. The circular saw spins a toothed disc; the cold saw runs slow with high torque, giving flat faces and small burrs. The friction saw softens metal by high-speed rubbing — fast, but its face carries a heat-affected zone, so it is no longer a cold cut.

The hacksaw and reciprocating saw pull a slender blade back and forth: cheap equipment, best for odd pieces, but the return stroke cuts nothing so efficiency is lowest. Coarse teeth clear chips and cut thick stock without clogging; fine teeth keep thin walls from snagging and breaking; variable pitch breaks up the cutting rhythm and damps chatter; tooth set — teeth offset left and right — makes the kerf a little wider than the blade body, cutting side friction and giving chips room.

#### Key Parameters
Pitch follows the section: thin-wall tube and small sections take fine teeth, keeping two or three teeth in the cut and each chip thin so no tooth snags and breaks; thick solid stock takes coarse teeth with big gullets for chip clearance; soft aluminum and copper also want coarse teeth, or chips pack the gullet and load the blade.

Speed and feed must be tuned as a pair: medium speed for carbon and low-alloy steel, slower for stainless and superalloys (tougher and poorer heat conductors, so higher speed burns the tooth tips), faster for aluminum and copper; feed too hard breaks teeth and drives the cut off line, too light lets teeth rub and friction heat anneals the face. Match blade material to the job: carbon blades for soft stock, bi-metal blades (HSS teeth on a spring-steel back) as the general workhorse, carbide-tipped blades for stainless and large hard sections.

#### What it makes
Cut-to-length is the main job: bar stock for machining, billets for forging, tubes and profiles cut on demand (flat faces, small burrs — good starting stock for the next step); steel, aluminum, copper and common metals all cut, hardened stock with hard blades too; extrusion and rolling lines follow with cut-to-length sawing (extrude a dozen meters, then cut); saws are cheap, moldless, and re-parameterized per material — economical from one-offs to volume. It cannot do: thin-sheet contours (blanking and laser territory), very hard or very thick sections (grinding or wire EDM takes over), curved contours (a saw only travels straight).

The capability boundary is set by two words — straight and constant section: if the separation plane is flat and the stock is constant or near-constant section, the saw can do it; contours, scarf joints and cut-outs in sheet need another process. One often-overlooked use is sampling and sectioning: metallographic specimens and weld cross-sections are sawn first and then mounted and polished — here a flat, low-damage cut is exactly what is wanted, and a low-speed band saw or cold saw beats an abrasive cut-off wheel.

#### Sawing leads the stock-prep line
Every machined part's journey starts with stock prep. Prep splits into hot and cold routes: the hot route cuts billets by saw or flame and then heats them in the furnace (forging's "stock cut and heated" first step is exactly this); the cold route cuts finished-length stock straight on the saw. Sawing sits in the separation family with laser cutting and waterjet — sawing owns straight cut-to-length (narrow kerf, material saved, cheapest equipment), laser and waterjet own any contour (flexible sheet cutting); mass-volume sheet blanking belongs to dies. One-line division: bars and tubes to the saw, sheet contours to laser and waterjet, ultra-volume flat blanks to the press.

On a line, where sawing sits often sets the takt: bar stock feeds in, clamps, cuts and drops automatically, and an automatic band saw can even cut small bars in bundles; where the forging blank tolerates a rough face and volume is high, a bar shear can replace the saw, but expensive material, large sections and flat faces still come back to sawing; flying saws and hot saws on rolling and extrusion lines cut hot stock on the move.

#### Face Quality and Downstream Steps
A cut-off face is judged on four things: length (cut-to-length tolerance and repeatability), face squareness (a slanted cut skews downstream location and leaves uneven facing allowance), burr (folded chips scratch finished surfaces and can be pressed into the billet during forging), and surface state (burn discoloration, tearing, chip welding). A sawn face is a roughing surface and cannot serve as a fit surface.

Face quality propagates downstream: a slanted face leaves uneven allowance when facing, and the thin side may not clean up, leaving dark skin; burrs and tears become the starting points for laps and oxide pits during forging heat; automatic feeders are even more sensitive and jam when length or squareness is off. Cut length therefore usually carries a facing allowance (a few millimetres, depending on the next operation); the kerf itself is a cost item — a narrow kerf saves expensive material, but too narrow a kerf lacks chip clearance and stiffness and cuts slower and less true.

#### Typical defects
Burr: dull teeth or excessive speed — edges fold over and hang chips; the blade is due for replacement. Burn discoloration: feed too slow or pitch too fine — friction heat exceeds cutting heat and the kerf turns annealing blue (face hardness shifts; the blank is scrapped for machining). Oblique cut: loose clamping or a wandering blade — the face is not square to the axis, and downstream setup suffers. Chatter marks: speed and pitch mismatched into resonance — wavy ripples across the face. The troubleshooting main line is "tooth and speed": blade sharpness, pitch fit, feed rate — three things right, the face comes out right.

Tooth breakage and blade breakage are another class: feed too hard, pitch mismatched to section, poor clamping or over-tensioning all break teeth or the whole blade; soft aluminum and copper also suffer chip welding — chips weld to the tooth tips, the blade dulls, and the face is torn. Troubleshoot in order: read the face, check the clamping, then tune parameters — blue means excess friction heat, regular waves mean chatter, a consistent one-sided slant means blade drift.

#### Blade Life and Consumable Cost
A blade is a consumable, and cost is counted per cut area, not per blade: one blade lasts several times longer in mild steel than in stainless. Life ends in three ways — dull teeth (no bite, bigger burrs, higher feed pressure), tooth breakage (hard spots or impact), and blade breakage (tension fatigue, with the welded joint the weakest link of a band blade); a dull blade can be re-sharpened, but only a few times, and tooth form and set shrink each time.

The cost account includes the machine: a small hacksaw is cheap but slow per piece; an automatic band saw costs more and buys batch consistency and saved labour; a carbide blade is expensive yet may cost less per cut on stainless and superalloys. What sets unit cut-off cost is blade life, parts per clamping and downtime for reloading, not the blade price.

#### Batch Work and Automatic Feeding
The efficiency of batch cut-off is not how fast the blade cuts but how much time clamping and feeding eat: an automatic band saw with a feed magazine and servo stop advances, clamps, cuts and counts to the set length, then reloads when the bar runs out; small bars can be clamped in bundles and cut several at a time, spreading the auxiliary time.

The price of automation is a fussier appetite for incoming stock: bent bars, drifting diameter or ragged ends jam the feeder or cut off-length — check the stock and magazine fit before cutting a batch, rather than after setting the machine. Conversely, for one-offs, mixed stock and unstable volume, a manual band saw or hacksaw is worth more than automation.

#### Boundaries and Neighbouring Processes
This card covers only the straight separation route of cutting stock with a saw: cut-to-length prep for bars, profiles, tubes and thick plate, plus sampling sectioning; tooth geometry and the hydraulic and control systems of saw machines belong to tool and machine manuals; non-metal sawing is borrowed only where the principle is the same — this atlas is about metal.

Neighbouring topics have their own homes: contour cutting of plate belongs to [[laser-cutting]] (flexible, with a HAZ) and [[waterjet-cutting]] (cold, any material); ultra-volume thin-sheet blanking to [[blanking]] (die cutting); precision cutting and complex contours in conductive material to [[wire-edm]] (slow, accurate); the first cut after stock prep to [[turning]]. Sawing stays a roughing step and never carries finishing.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Sawing: a multi-tooth blade reciprocates through clamped bar stock, the narrow kerf separates stock to length, face flat with no heat-affected zone">
  <rect x="44" y="120" width="158" height="30" rx="15" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.8"/>
  <rect x="240" y="120" width="116" height="30" rx="15" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.8"/>
  <rect x="204" y="120" width="12" height="30" fill="var(--bg)"/>
  <rect x="200" y="34" width="20" height="20" rx="4" fill="var(--gray-4)" opacity="0.5"/>
  <rect x="206" y="54" width="7" height="68" fill="var(--gray-4)" opacity="0.85"/>
  <path d="M206 122 l3.5 -5 l3.5 5 Z" fill="var(--gray-4)" opacity="0.85"/>
  <line x1="176" y1="88" x2="248" y2="88" stroke="var(--brand)" stroke-width="2"/>
  <path d="M176 88 l9 -4 v8 Z" fill="var(--brand)"/>
  <path d="M248 88 l-9 -4 v8 Z" fill="var(--brand)"/>
  <rect x="150" y="112" width="13" height="46" rx="2" fill="var(--text-2)" opacity="0.55"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="230" y="46">Saw arm</text>
    <text font-size="12" x="252" y="80">Reciprocation</text>
    <text font-size="12" x="104" y="176">Clamp</text>
    <text font-size="12" x="188" y="112">Narrow kerf</text>
    <text font-size="12" x="246" y="176">Cut-to-length stock</text>
    <text font-size="12" x="60" y="212">Cold cut — narrow kerf, no HAZ on the face</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="232" y1="52" x2="222" y2="60"/>
    <line x1="222" y1="94" x2="212" y2="86"/>
    <line x1="160" y1="170" x2="156" y2="158"/>
    <line x1="252" y1="170" x2="270" y2="152"/>
  </g>
</svg>
```

### 一句话
Multi-tooth blades cold-cut bars and tubes — the first cut of stock prep, narrow kerf, no heat.

### 使用场景
**什么时候用**
- Cut-to-length stock prep for bars, profiles and tubes (first step for machining and forging)
- Cut-to-length sawing on extrusion and rolling lines
- Moldless, re-parameterized per material — one-offs to volume
- Cut-to-length prep of expensive material, large sections and flat faces (narrow kerf, material saved)
- Sectioning metallographic specimens, weld sections and failed parts (flat cut, low heat damage)

**什么时候不用**
- Thin-sheet contour parts — blanking (volume) and laser (flexibility) territory
- Curved contour separation — a saw only travels straight
- Very hard or very thick sections — grinding or wire EDM takes over
- Jobs needing finish-grade face accuracy — sawing is only rough stock prep; finishing belongs to turning and grinding
- Ultra-thin, easily distorted thin-wall parts — clamping and cutting forces distort them; laser and waterjet are steadier

### 主线位置
当前: 1
标题: Sawing flow
说明: Pick teeth, set parameters, check the face

1. Pick teeth and load —— pitch by section, clamp to length
2. Set parameters —— speed matched to feed; guard burr and burn
3. Saw through —— blade reciprocates or runs continuous
4. Check the face —— squareness, burr and burn inspection
5. Hand off —— stock goes to machining, or to the furnace for heating

### 容易混淆
- vs **Laser Cutting**：mechanical vs optical routes of flexible cutting — sawing cold-cuts with a narrow kerf and the cheapest equipment but travels straight; laser cuts any contour without contact (fast on thin-to-mid sheet, face carries a HAZ). "Straight to the saw, contours to the laser." The difference is contour capability and whether heat exists.
- vs **Waterjet Cutting**：both cold cuts with no HAZ — waterjet takes any material (stone, glass, composites) but cuts slowly with a tapered face; sawing is far more efficient on metal. "Heat-sensitive exotics go to the waterjet, metal stock goes to the saw." The difference is material range and efficiency.
- vs **Blanking and Punching**：the die route vs the saw route of stock prep — blanking press-cuts sheet through dies (fastest at ultra volume), sawing is moldless and universal for bars, profiles and tubes. "Sheet to the press, bar to the saw." The difference is stock form and volume economics.
- vs **Wire EDM**：same cold separation along a straight line — wire EDM erodes with a wire electrode, cuts any contour and hardened conductive material, and is accurate, but slow and limited to conductors; sawing is mechanical cutting, fast and cheap for rough stock prep and indifferent to conductivity. "Precision contours to the wire, batch stock prep to the saw." The difference is contour capability and accuracy.

### 选择题
Cutting a batch of thick aluminum bars, the end faces show blue burn discoloration. What is the most likely cause?
- A. Tooth pitch selected too coarse
- B. Feed too slow — friction heat exceeds cutting heat and the face "grinds" into annealing color
- C. Aluminum bars too hard
- D. The saw arm too heavy
答案: B
解析: Burn means friction heat exceeded cutting heat — a slow feed or too-fine pitch makes teeth rub instead of cut, annealing the face (B right); coarse pitch shows up as burrs and chatter (A); aluminum is not hard (C); saw arm weight has nothing to do with heat (D).

### 接下来学什么
- [[laser-cutting]] —— the flexible route of the separation family: laser cutting
- [[waterjet-cutting]] —— the cold-cut counterpart: waterjet cutting
- [[turning]] —— the first cut after stock prep: turning
