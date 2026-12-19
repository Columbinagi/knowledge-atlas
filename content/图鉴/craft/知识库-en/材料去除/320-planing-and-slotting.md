## 320. Planing and Slotting

- id: `planing-and-slotting`
- 主题: `t3`

### 你可能会说

> One-off guideway repair — the planer has not retired.

### 是什么
Planing and slotting cut flat surfaces with a single-point tool in straight reciprocation — planers take horizontal and guideway faces, slotters (vertical planers) take keyways and internal grooves; now retired to one-off repair and special cases.

In the process chain it is shaping and semi-finishing — it makes flats and straight slots, and final precision is closed out by grinding or hand scraping.

### 别名
Planer work、Double-housing planer (large flats)、Slotter work、Shaper (small flats)

### 正文分点
#### Principle
Planing: the table carries the work back and forth; the tool cuts on the stroke and lifts on the return — a single-point tool shaving one straight chip per stroke, feeding across to cover the plane. Slotting is planing stood up: the tool strokes vertically, the work feeds across, cutting "internal straight slots" like keyways and squares. Machines are simple (straight ways + a single-point tool), the cut interrupted (the return is empty) — efficiency naturally below milling's continuous cut, the root reason it lost the historical race.

Interrupted cutting also has a structural consequence: the single edge loads only on the working stroke and idles on the return, so the machine must be designed for impact loads — a heavy body, buffers at both ends of the stroke, wear-resistant reversing parts. The same causality limits what it suits: thin-walled and slender parts chatter and spring under the reversal shock, and are often better left to milling.

#### What it makes
Flats and straight slots: machine guideways (the planer's house specialty — long, large flats), V-ways, T-slots, keyways, squares, internal splines (the slotter). Size range: a double-housing planer planes meter-long beds. Precision: guideway faces can go very high (straightness copied from the machine's own ways), surfaces mid-grade. Volume: one-offs and repair shops — no special tools (a single-point tool is cheap), zero programming (hand operation); this is why it has not died: a lathe-tool-priced tool doing a milling head's job.

The capability boundary narrows one step further: it is steady on "large and straight" — flats, square faces, V-ways, T-slots, dovetails; it cannot do "small and curved" — curves, circular grooves, 3D profiles. The upper size limit is set by the machine; the lower limit is uneconomic — on a small part at the shaper, clamping and setting up often take longer than the cut itself.

#### Displaced by milling, yet kept
Efficiency: milling's multi-tooth continuous cut removes in seconds what planing's interrupted single edge takes — all volume and routine production goes to milling. Cost: a planer tool costs nearly nothing, adjustment is intuitive, and on large flats (guideways) the planer keeps a rigidity edge — heavy-machine plants still true guideways with it. "Large flat, one-off" is planing's last bastion; slotting likewise — one-off squares and keyways go to the slotter, volume goes to the broach.

Another cost sits outside the per-piece cost: on a planer the work rides the table, so a multi-tonne workpiece is accelerated and reversed every stroke, and the machine and foundation pay for it in drive power, an impact-resistant bed and guideway wear; a gantry mill holds the work still and moves only the head, which keeps precision and efficiency more easily. So "milling replaces planing" is not just an efficiency gap — it is a difference in how motion is allocated.

#### Typical defects
Witness marks: seams between strokes or toolpost feeds, lateral lines across the plane. Deflection: weak toolholder, depth drifting. Digging: failed lift on the return, the tool scoring back. Straightness out: worn machine ways copied onto the work. Planing and slotting defects orbit "stroke and lifting" — this family's unique mechanisms.

Mechanistically: witness marks come from deceleration and reversal at the stroke end — the edge is still cutting as speed approaches zero, and impact plus deflection leave the trace; a failed lift turns the return into scoring; deflection is the cutting force pushing the toolholder or the work away, so depth drifts along the stroke. Straightness error must first be split in two: machine way error copied onto the work, or clamping bowing the work and it springing back after the cut — the shop order is lift, toolholder, clamping, and only then the ways.

#### Machine family: shaper, planer and slotter
The planing family splits by what moves. On a shaper the tool moves: the ram carries the toolpost back and forth while the work sits on the table; it is small, cheap and easy to set up, good for parts up to a few hundred millimetres. On a planer the work moves instead: the table reciprocates on a long bed and the cross-rail toolhead cuts the flat — it takes beds metres long and tonnes heavy.

The third branch is the slotter (vertical planer): a vertical ram and a table that can index by rotation, made for straight slots inside bores. Slotting is not a different mechanism but planing turned upright — the tool is fed down into a bore and reaches what no outside tool can.

#### Cutting motion and how parameters are set
The kinematics break into three items: cutting speed, stroke length and feed per stroke. On a crank-and-rocker drive (common on shapers) the ram speed varies with crank angle — fast mid-stroke, falling to zero at the ends — so the nominal cutting speed can only be an average; a hydraulic planer runs near constant speed and steplessly variable. The stroke must cover the work and leave run-on and run-out clearance.

Parameters split rough and finish: roughing takes a deep cut and a heavy feed; finishing presses depth to a few tenths of a millimetre and closes the feed in. As a typical magnitude, economic accuracy is about IT10–IT8 and surface roughness Ra 6.3–1.6 μm (rougher on roughing, finer on finishing; the process sheet governs) — which places it at shaping and semi-finishing, with final precision left to grinding or scraping. Machine power and cutting speed have no single published value and vary with machine size and workpiece material.

#### The tool and the clapper box
A planing tool is essentially an enlarged single-point lathe tool: a thick shank, a short overhang, a tip of high-speed steel or carbide ground with rake and clearance for the material. Planing cuts with impact, so shank rigidity decides success more than edge sharpness — a thin shank or a long overhang lets the cutting force push the tip off the set depth, which is deflection.

The part that turns a one-way cut into a reciprocating one is the clapper box: the tool body can pivot slightly about a horizontal axis — pressed into the work by the cutting force on the working stroke, lifted clear of the finished surface by gravity or a spring on the return. If it seizes or is set wrong, the return becomes a reverse cut and scores grooves — the mechanism behind digging. Finishing therefore often uses a broad finishing tool: a straight ground edge, mounted at a slight angle, shaving a thin chip at low speed to press the tool marks flat.

#### Clamping, setting up and deflection
Clamping for planing has two constraints that milling does not: the table carries reciprocating inertia, so the fixture must resist loosening; and a datum set true will drift under the reversal shock. The usual practice is a dial indicator on the top and side faces, with parallel blocks and jacks bedding the work — clamping across a void bows the work first, and it springs back after the cut, so flatness is eaten by the setup.

Thin-wall and slender parts need their force routed around them: adjustable supports under the work and a stop block behind the cutting direction pass the cutting force to the machine; heavy cuts are split into several passes to release internal stress layer by layer. Slotting's difficulty is location: the keyway's symmetry about the bore axis and its position from the face must be set by truing the bore or shaft before indexing.

#### Where precision comes from: way copying and inspection
Planing precision follows a copying chain: the work's straightness comes from the table path, the path from the bed ways, and the ways were machined on a finer machine and hand-scraped true. That explains why old machines drift — wear is printed one-to-one onto the work — and it explains an old machine-tool tradition: planing a planer's own bed, where the same way is both datum and work, so error is averaged inside the loop.

Inspection has three levels: machine geometry is guaranteed by the builder's acceptance test; the work is checked for straightness and flatness with a straightedge, feeler gauge, precision level or dial indicator; high-precision guideways are measured for an error curve with an autocollimator or laser interferometer. Planing only produces the shape; drawing precision is usually closed out by grinding or hand scraping.

#### Slotting in focus: keyways, square holes and internal splines
Slotting's reason to exist in one sentence: the tool reaches bores that no outside surface tool can. Typical work is a bored body of revolution — gears, pulleys, couplings, hubs; the keyway in the bore, the square at the bore mouth and the internal spline slots all get slotted. The tool is a slender slotting tool whose width sets the slot width; each stroke cuts one layer, cross feed sets depth, and the rotary table indexes the angular spacing.

The process signature is a slender tool plus interrupted cutting: the overhang is far longer than a planer tool's, rigidity is poor, the cutting force pushes it off, and keyways often come out tapered wide at the top with deflection marks; the countermeasures are a smaller depth per stroke, more strokes, a thicker and shorter shank, and separate rough and finish tools when needed. The division with broaching is clean: a broach must pass through, so blind slots and slots in stepped bores fall back to slotting — "volume goes to the broach, one-off blind slots to the slotter" is the steadiest shop rule.

#### Boundary and look-alike processes
First, three senses of "planing": this card is single-edge straight-reciprocating planing and slotting; "gear planing" in the gear trade means cutting bevel-gear teeth with a planing tool by the generating method, which belongs to gear cutting; "edge planing" in plate and welding work means bevelling plate edges on an edge planer, another dedicated machine. They share a name, not a mechanism or a purpose.

Then the boundary with gear shaping: gear shaping also strokes up and down, but a gear-shaped cutter generates the tooth form by mesh relation — gear cutting; slotting cuts a straight slot with a single-point tool whose width is the slot width. The two look alike and serve different ends. Closing line: this card covers single-edge straight-reciprocating cutting only; turning, milling, broaching and grinding each have their own card.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Planing: the single-point tool reciprocates straight, the table feeding across each stroke, planing a flat or guideway face">
  <rect x="100" y="164" width="220" height="24" rx="3" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="120" y="132" width="180" height="32" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="182" y="56" width="26" height="52" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M182 108 l-16 8 16 8 Z" fill="var(--brand)" opacity="0.85"/>
  <path d="M196 128 q-18 -6 -30 4" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M132 108 h30 M150 100 l13 8 -13 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M268 108 h30 M286 100 l13 8 -13 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="214" y="46">Single-point tool</text>
    <text font-size="12" x="120" y="100">← Stroke →</text>
    <text font-size="12" x="106" y="120">Workpiece</text>
    <text font-size="12" x="246" y="150">Table (feeds across)</text>
    <text font-size="12" x="17.2" y="208">Flats, guideways, keyways — one-off work keeps it employed</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="238" y1="150" x2="230" y2="162"/>
  </g>
</svg>
```

### 一句话
A single-point tool strokes straight, planing the flat one pass at a time — slow, but still working in one-off repair.

### 使用场景
**什么时候用**
- One-off repair and large flats: guideway restoration, big plate work
- One-off keyways and squares (the slotter) — tool cost near zero
- Old shops and teaching settings without CNC
- Roughing dovetails and T-slots — allowance left for later fitting and grinding
- The first pass on a casting — skin removed without spending tool cost

**什么时候不用**
- Any volume — milling outclasses it across the board
- Curves and complex profiles — planing only walks straight
- High finish — surface quality trails grinding and fine milling
- Thin-wall and slender parts — reversal shock brings distortion and chatter marks
- Hardened steel and hard materials — a single low-speed edge cannot bite; grinding or EDM takes them

### 主线位置
当前: 1
标题: Planing flow
说明: Straight reciprocation, feeding pass by pass

1. Clamp and level —— clamps down, dial indicator trues the datum
2. Set the tool —— tip on the cut's start, depth set
3. Reciprocate —— cut on the stroke, lift on the return
4. Feed each pass —— cross feed covers the plane
5. Inspect —— straightedge or level checks straightness and flatness

### 容易混淆
- vs **Milling**：interrupted vs continuous — planing's single edge reciprocates (inefficient — the historical reason milling displaced it) but tools are cheap, suiting one-offs; milling's multi-tooth continuous cut wins every volume. The difference is cut mode and efficiency magnitude.
- vs **Broaching**：many reciprocations vs one forming pass — broaching folds the passes into one tool-pass (efficient, dear broach); planing walks pass by pass (slow, cheap tools); "volume broaches, one-offs slot". The difference is volume and tooling investment.
- vs **Grinding**：cutting vs abrading — planed guideways still finish by grinding or scraping; planing shapes (removing bulk), grinding refines. The difference is sequence position.
- vs **Gear shaping**：straight slot vs tooth form — slotting cuts an internal straight slot with a single-point tool, width setting the slot; gear shaping generates the tooth form with a gear-shaped cutter in mesh relation, a gear-cutting process. Both stroke up and down; the difference is cutter shape and forming principle.

### 选择题
Why does a heavy-machine plant keep its planer for bed guideway repair (one-off, meters long)?
- A. Planing out-precises grinding
- B. For one-off long flats, the tool is cheap and adjustment intuitive — no dedicated wheels or programming, and the economics win
- C. Planers are faster than grinders
- D. Bed material cannot be ground
答案: B
解析: In a one-off large flat's cost structure, tooling and programming dominate — the planer's one single-point tool hits exactly; grinding holds the precision edge (A wrong), planing is slower (C wrong), and cast iron beds grind fine (D wrong).

### 接下来学什么
- [[milling]] —— the efficiency king that displaced planing: milling
- [[broaching]] —— the volume successor: broaching
- [[grinding]] —— closing the precision: grinding and scraping of guideways
- [[gear-shaping]] —— the nearest look-alike: gear shaping
