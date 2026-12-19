## 304. Drilling

- id: `drilling`
- 主题: `t3`

### 你可能会说

> A hole in solid stock — twist drill first.

### 是什么
Drilling cuts holes into solid material with rotating tools like twist drills — the first operation of hole making; the drill opens the hole, and reaming, boring or grinding collect the precision.

The rest of the hole-making family — core drilling, reaming, boring, honing — each collects one tier of precision; drilling only turns solid stock into a blank that has a hole.

### 别名
Hole making、Drill cutting、Drilling operations

### 正文分点
#### Principle
The twist drill's two main edges sit symmetric about the point; it spins and feeds axially — the point centers, the edges cut, the flutes evacuate chips. Drilling's structural difficulty is all "chip evacuation and heat": the drill is buried in the hole, chips must climb the helix out and coolant must reach the edge; as depth-to-diameter grows (deep holes), evacuation becomes the main contradiction. The drill's symmetry sets the hole's size: two edges ground unevenly and the hole runs big and wandering — "grinding the drill" is the craft core.

Drilling is semi-enclosed cutting: the edges sit buried in the material, chips and heat are locked inside the hole, and the flute is the only road out. So evacuation, cooling and rubbing are amplified all at once — deep holes grow their own school (gun drilling, BTA) not because the drill is soft but because the road is too narrow.

#### What it makes
First holes in solid: bolt holes, pin holes, oil holes, thread pre-holes, cooling passages. Diameters from tenths of a millimeter (PCB micro-drills) to over a hundred (trepanning). Precision: a plain twist drill makes a rough hole (spot-drilled for position, size at tenths of a millimeter), poor guidance, holes wandering; deep-hole methods (gun drilling, BTA) reach depth ratios of hundreds. Position accuracy starts with a center-drilled spot. Drilling is almost always "the hole's beginning": precision continues to reaming/boring, threads to tapping.

The machine family is broad: bench and radial drills for one-offs and small batches, machining centres and drill-tap centres folding drilling into automated lines, robot drilling for on-site holes in large structures. Diameter, depth and position decide which tier you pick — and which operation follows.

#### Deep holes are drilling's special science
Depth ratios past a dozen defeat the twist drill's flutes (chips pack, the drill twists off). Dedicated answers: gun drilling (single-edge, external chip evacuation — high-pressure oil through the tube to the tip pushing chips out the V-flute) and BTA internal evacuation (chips out through the tube's bore) — machine, tool and oil system all dedicated. "Deep-hole drilling" is hole-making's independent branch: crankcase oil galleries, hydraulic manifolds, gun barrels.

A plain twist drill survives deep holes only by peck drilling: cut a short step, retract, clear the chips, go again. It is slow and rubs the wall repeatedly; past a certain depth ratio it gives up. So the first criterion for deep holes is not machine size but whether a system can keep pushing chips out.

#### Typical defects
Oversize: uneven grinding or wear, holes run big. Position wander: no spot drill or too-fast feed letting the drill walk. Chip jam: deep-hole evacuation stalls, torque spikes, walls galled. Burrs: exit-side burrs at breakthrough — deburring finishes. Volume drilling watches "when to change the drill" — wear is the common root of drift and burr growth.

Mapping a defect back to its operation gives the fix a direction: oversize — check grinding and wear; wander — check spotting and start feed; jam — check evacuation and cooling; burrs — check exit support. Inspection also samples by position: mouth, middle, bottom, so taper and bell-mouth cannot hide.

#### Point geometry: centring and symmetry
The cutting portion is two main edges, two margins and the chisel edge between them: the main edges cut, the chisel edge really presses — it makes no chip, only pushes material aside, and that is where most of the thrust goes; unstable centring usually starts there too. Regrinding often attacks the chisel edge first: shorten it and thrust drops at once, so the drill starts truer.

Symmetry is the first insurance on hole size: edges of unequal length or mismatched point angles leave a net radial force, the drill is pushed off line, the hole runs big and the mouth rings. Point angle is chosen by material — around 118° for steel, 130°–140° for hard and stainless grades; these are common industry tiers, confirm against the tool catalogue.

#### Cutting parameters and cooling
There are only three parameters: cutting speed, feed per revolution, cooling. Speed follows from rpm (v = πDn/1000); too high and the edge anneals or chips, too low and a built-up edge grows and breaks away, tearing pits in the wall. The right value is a compromise among tool life, wall quality and productivity — no single table covers every material.

Cooling escalates with depth: flood coolant is enough for shallow holes; once deep, external fluid cannot reach the tip, so coolant goes internal through the drill body; deeper still, it is the gun drill's high-pressure oil. Stainless and titanium conduct heat poorly, so heat piles up at the edge and tool life falls off a cliff when cooling is short. Chips must break: a long ribbon wrapping the drill is the drill hanging itself.

#### Location and guidance: where hole position comes from
Position accuracy is decided almost entirely at the start: the chisel edge skids before it bites, and that skid is a few tenths of a millimetre of offset. A centre drill spot or a pilot cone gives the drill a short guide rail; slopes and rough cast surfaces skid more, so the entry must be spot-faced or given a deeper spot.

Volume work constrains the drill with jigs and drill bushings; CNC does it with programmed positions and a spot-drill cycle on a fixed beat. The larger the depth ratio the softer the drill, so a pilot hole followed by staged deepening is normal. Once a hole is off position, reaming and boring can correct size but not location — that is why location must be held at the drilling stage; see [[boring]].

#### Hole size, roundness and surface
Know the tier a plain twist drill delivers: size around IT11–IT13, surface around Ra 6.3–12.5 μm, a helical waviness on the wall, mouth slightly large and bottom slightly small. That is normal for a blank hole, not a defect; for IT8 or better, or lower roughness, reaming, boring, honing or grinding must follow.

Size error can be traced item by item: uneven edges, drill wear, spindle runout, built-up edge, workpiece thermal growth, thin walls springing away. Measure by position — mouth, middle, bottom — so bell-mouth, taper and overall oversize separate; plug gauges for volume, inside micrometers or three-point bore gauges for one-offs.

#### Drill wear and when to change
Typical wear faces: a bright flank wear land, a rounded chisel edge, margin scoring, chipping, thermal cracking on carbide. Often the edge is not yet visibly dull when size drift and burr growth have already begun.

Production changes drills on a life count: a number of holes or a drilled length set by material and diameter, then batch regrinding. Field signals include size drift in sampling, taller burrs, darker chips, spindle load and sound. Regrinding must restore edge symmetry and be remeasured; each regrind shortens the drill, so the count is finite.

#### Entry, exit and burrs
Breakthrough is the ugliest moment: the exit side is a thin layer with no support, and plastic flow extrudes it into a burr. Ductile materials burr heavily, cast iron crumbles, composites delaminate and tear. Cross holes are worse: half the exit is void, the drill is pushed off line, and burrs hang on the intersection's inner wall.

Finishing follows batch size: hand spot or a chamfer tool for one-offs; chamfer and spot tools in the program for volume; brushes, abrasive flow ([[abrasive-flow-machining]]) or electrochemical deburring for internal and cross holes. Burrs in oil ways are not cosmetic — they are contamination that wears mating surfaces downstream, so they must be cleaned and borescoped. The entry side matters too: a sealing face needs a flat mouth, so spot-face before drilling.

#### Boundary: where drilling stops
This card covers only the first hole in solid stock. Each next step has its own card: precision finishing is [[reaming]] and [[boring]], threads are [[tapping-and-threading]], internal finishing is [[honing]], deep straight holes are [[gundrilling]]; hard materials and odd shapes go to [[edm-sinking]], heat-sensitive sheet to [[laser-cutting]] and [[waterjet-cutting]].

Nor should drilling be displaced for no reason: many small holes in sheet are faster punched or lasered; large diameters waste less material trepanned or helically milled ([[milling]]); but a mid-size hole anywhere in a 3D solid, or a fastener or oil hole sequenced with turning and milling, still takes the drill as the most direct cut. Judge on three things only: is it solid, are diameter and depth inside the drill's capability, and who collects the precision.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Drilling: the twist drill spins and feeds axially, opening a hole in solid stock, the helix carrying chips out and coolant in">
  <rect x="84" y="128" width="232" height="64" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="180" y="28" width="40" height="88" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M188 34 l24 16 M188 54 l24 16 M188 74 l24 16 M188 94 l24 16" stroke="var(--surface)" stroke-width="3" opacity="0.9"/>
  <path d="M180 116 l20 18 l20 -18 Z" fill="var(--brand)" opacity="0.85"/>
  <rect x="192" y="140" width="16" height="52" fill="var(--surface)" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <path d="M262 60 A34 34 0 0 1 278 92" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M278 92 l-8 -2 M278 92 l1 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="40">Spin + feed</text>
    <text font-size="12" x="120" y="52">Chip helix</text>
    <text font-size="12" x="222" y="186">Hole (first in the solid)</text>
    <text font-size="12" x="30.4" y="208">Precision: drill, then ream/bore; depth: gun drill's job</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="150" y1="48" x2="176" y2="60"/>
    <line x1="252" y1="182" x2="212" y2="166"/>
  </g>
</svg>
```

### 一句话
The twist drill chews downward spinning — the hole's first operation, with the helix both its chip road and its weak spot.

### 使用场景
**什么时候用**
- First holes in solid: fastener holes, pin holes, pre-holes, oil ways
- On-turning/milling/drilling setups, sequenced with OD and face work
- Deep-hole needs (gun drills): hydraulic manifolds, crank oil ways, barrels
- Oil and water passages entering cast blanks: drill, then core or ream to open the channel

**什么时候不用**
- Precision holes directly — drilling lacks it; ream, bore or grind on
- Tiny-batch complex hole patterns — laser or EDM (hard, odd-shaped holes)
- Large diameters — trepanning or drill-then-core is cheaper
- Large regular hole arrays in sheet — punching or laser does a row at once

### 主线位置
当前: 1
标题: Drilling flow
说明: Spot — drill — core, the usual sequence

1. Spot and center —— center drill spots, keeping the twist drill true
2. Drill —— pick by pre-hole diameter, drill to depth
3. Core —— big holes in two bites: small drill, then core drill
4. Chamfer —— break the hole mouth's sharp edge
5. Pass on —— precision holes to reaming/boring, threads to tapping

### 容易混淆
- vs **Reaming**：rough vs fine — drilling makes the blank hole (size and position both rough); reaming's multi-edge reamer trims size and surface by micro-stock (collecting precision); "drill the pre-hole, then ream" is the standard route. The difference is purpose and precision tier.
- vs **Boring**：opening solid vs truing existing — drilling opens new holes; boring corrects an existing hole's position and size (the boring bar controls diameter and coaxiality precisely). The difference is the starting point (hole or none) and precision capability.
- vs **Core Drilling**：core drilling continues drilling (enlarging an existing hole) with a core drill (three-four edges, good guidance); "drill — core — ream" is a precision-ascending chain. The difference is position in the sequence.
- vs **Helical Milling**：tool-defines-shape vs path-defines-shape — drilling presses the drill along its axis and the drill sets the hole shape; helical milling walks a cutter in a spiral interpolation, more flexible for large, low-volume, scattered holes, and it can cut counterbores and steps on the way.

### 选择题
A hydraulic manifold's oil way at depth ratio 50 must be gun drilled, not twist drilled. Why?
- A. Gun drills are cheaper
- B. Deep-hole chip evacuation is the main contradiction — the gun drill's high-pressure internal coolant and external evacuation keeps chips flowing, holding the deep straight hole unblocked and unbowed
- C. Twist drills cannot cut steel
- D. Gun drills spin faster so they are quicker
答案: B
解析: Deep holes' core problems are evacuation and heat — the twist drill's flutes stall in deep holes, chips pack and gall the wall or snap the drill; the gun drill's whole system exists to "drill while flushing the chips out"; it costs more (A wrong), drills steel fine (C wrong), and speed is not the point (D).

### 接下来学什么
- [[reaming]] —— drilling's precision finish: reaming
- [[tapping-and-threading]] —— the thread pre-hole's next stop: tapping
- [[gundrilling]] —— the dedicated machine for high depth ratios: gun drilling
