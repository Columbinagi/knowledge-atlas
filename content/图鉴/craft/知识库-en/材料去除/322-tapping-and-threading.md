## 322. Tapping and Threading

- id: `tapping-and-threading`
- 主题: `t3`

### 你可能会说

> The threaded hole just needs its inner thread — screw the tap in.

### 是什么
Tapping and threading are threading's basic means — tapping cuts internal threads in holes with a tap; die threading cuts external threads on rods with a die; the plainest forming of fastener threads.

It makes the thread grow out of the material: a tap for internal threads, a die for external ones, the form copied straight off the tool. How threads join and lock belongs to [[threaded-fasteners]]; here we cover only the tool, the pre-hole, chip flow and precision.

### 别名
Tapping (the southern trade's term)、Internal threading、Die threading、Die-threading rods

### 正文分点
#### Principle
A tap is "a thread plug gauge relieved with cutting edges and flutes", screwing into the pre-hole — each turn cuts one layer, the tool's thread form printing directly onto the bore (forming: the tool's form IS the thread's). The die is the inverse — "a thread nut with cutting edges" — threading external threads onto plain rods. Drilling the pre-hole comes first: slightly larger than the thread's minor diameter (leaving thread height); too big and the threads are shallow and weak, too small and the tap snaps — "the pre-hole diameter table" is a fitter's lesson one.

A tap has three zones: the chamfered cutting cone at the front takes the main cut, the full-depth calibrating section behind it finishes the flanks, guides the tap and controls the pitch diameter, and the shank carries torque. One turn advances one pitch, which fixes the chip load per tooth by the pitch — tapping can tune only speed, feed and chip clearance, a parameter space far narrower than turning or milling.

#### What it makes
Small/medium triangular threads: coarse and fine from a few M to tens, inch pipe threads. Tapping: blind and through internal threads (dies, housings, sheet-metal joints). Die threading: external-thread repair and small-batch rods (now mostly yielded to rolling or turning). Precision: tapping yields mid-grade threads (fitting-grade); precision lead screws take another road. Volume: hand tapping flexes one-offs; machine tapping (on centers and dedicated machines) holds tempo, the volume threaded-hole mainstay; volume external threads have ceded to rolling (thread rolling — better material use and strength both).

Spec and precision are separate questions: common sizes run from about M1 to M36, and above that machine tapping, turning or thread milling take over; tapping holds 6H/6g, while 4H/5H demands selecting taps, controlling the pre-hole and gauging every part. Blind holes fear bottoming, deep holes fear chips, thin walls fear swelling, through holes are the easiest.

#### Blind-hole tapping is the fitter's touchstone
In a blind hole, chips have nowhere to go — packing the bottom until the tap snaps: spiral-flute taps (lifting chips up) or intermittent withdrawal to clear. A broken tap's extraction is a fitter's nightmare (harder than the work, stuck in the hole). The three great break causes: pre-hole too small, chips blocked, non-perpendicular feed (screwing in crooked). These three traps decide tapping's craft content: tapping machines solve breakage with torque protection; hands solve it with feel.

The blind hole's governing dimension is usable thread depth: the drill must cover the thread depth, the cutting chamfer's length and the chip room — typically 3–5 pitches beyond the thread depth (rule of thumb, indicative). Blind-hole threads on drawings always pair with a deeper drilled hole — drill only to the thread depth and the tap cannot cut to the bottom.

#### Typical defects
Stripped threads: pre-hole too big or re-tapping misaligned (the second pass missing the form). Broken taps: small pre-hole, blocked chips, torque over limit. Pitch diameter out: worn or misground tap. Poor squareness: hand tapping starting crooked, threads leaning. Volume threaded-hole checks use thread plug gauges (go/no-go) — go enters, no-go does not: threaded-hole acceptance's world language.

#### Thread form and pre-hole size
The ordinary thread's form is a 60° equilateral triangle; the theoretical height is H = √3/2 × pitch ≈ 0.866P, and the basic thread height is 5/8 H (about 0.541P). Hence the pitch diameter D2 = D − 0.6495P and the minor diameter D1 = D − 1.0825P — every pre-hole size follows from these two.

The pre-hole is usually "nominal diameter minus pitch": M3 2.5, M4 3.3, M6 5.0, M8 6.8, M10 8.5, M12 10.2 mm, leaving thread height of roughly 75–80%. A full thread (pre-hole at the minor diameter, about 4.9 mm on M6) multiplies torque for little strength gain, so 75% is the norm; exact values live in the pre-hole table.

#### Tap families and selection
Hand taps come in sets — taper, plug (and sometimes bottoming) — with progressively longer chamfers, reaching full depth in successive passes, which suits one-offs and repair; machine taps mostly cut in a single pass with the chuck taking the torque — the difference is how the stock is divided.

Choosing the flute by chip direction is the most practical call: straight flutes are general-purpose; spiral-point taps push chips forward and suit through holes only; spiral-flute taps curl chips backward and suit blind holes; large holes use chip-driving taps that trap the chips and withdraw them. Pick the wrong direction and chips pack the hole bottom — the most common direct cause of a broken tap in a blind hole.

Form (cold-forming) taps have no flutes: they squeeze the thread into shape — chipless, with stronger threads, good for aluminium, copper, low-carbon steel and thin walls; the price is a larger pre-hole (about nominal minus half a pitch), higher torque, and no use in brittle materials or deep blind holes.

#### Thread accuracy grades and tolerance zones
Internal threads commonly use 6H and external threads 6g; the smaller the number, the tighter. Tapping is mid-grade accuracy, judged by go/no-go gauges rather than by reading tables.

The go gauge simulates maximum material and must screw through the full usable thread; the no-go simulates minimum material and may enter only about two pitches. A go gauge that will not enter usually means the functional pitch diameter is small (worn tap, undersized pre-hole, burred mouth); a no-go that enters means the pitch diameter is large (oversized pre-hole, oversize tap).

Coated threads are tapped with the coating thickness in reserve: tap before plating, and the plated form thickens until the go gauge may refuse; on the external side check the pitch diameter with a ring gauge or the three-wire method.

#### Cutting parameters, lubrication and materials
Tapping is a low-speed operation: HSS taps run typically 8–15 m/min in carbon steel, slower in stainless, faster in cast iron and aluminium. With n = 1000v/(πD), an M8 at 10 m/min turns about 400 r/min — which is why tapping often becomes the cycle-time bottleneck.

Lubrication weighs more than in turning or milling: the chips and the edges sit in a semi-enclosed space, and if the fluid cannot get in, you are dry cutting. Carbon steel takes EP cutting oil or rich emulsion; stainless needs EP additives and full flow; cast iron can run dry or with compressed air; aluminium uses kerosene against built-up edge.

The material sets the window: stainless work-hardens fast and conducts heat poorly — slow, sharp, well lubricated; cast iron's chips crumble and its graphite self-lubricates, so dry cutting stays cleaner; aluminium is soft and gummy — speed can rise, but the flutes load up.

#### Blind-hole depth, engagement and design
Engagement is not deeper-is-better: as a rule of thumb, 1–1.5× nominal diameter in steel, about 1.5× in cast iron and about 2× in aluminium (indicative). Too long and tapping risk and chip load rise together; too short and too few threads carry the load, the first turns taking a disproportionate share and shearing off.

Blind-hole dimensions come as a set: thread depth, drill depth, pre-hole diameter and mouth chamfer marked together; the chamfer runs about 90°–120° and slightly exceeds the major diameter, leading the tap in and pinning the burr. Tapping straight into a thin wall tends to swell it — use a local boss, a flanged or extruded hole, a press nut or a wire thread insert.

#### What a die can and cannot do
Die threading uses a circular die in a die stock turned by hand, or held in a lathe for power feed. The blank's diameter runs slightly under the major diameter (about 0.1–0.2 pitch less, indicative), and the end is chamfered to lead in; cut forward and back off to break chips — long stringy chips wrap the die and tear the form.

A die is a form tool with worse cutting conditions than a tap: the whole circle cuts at once, chip room is small and heat cannot escape, so external-thread accuracy and finish stay mid-to-low grade — fine for repair, one-offs and small batches. Volume external threads went to rolling ([[thread-rolling]]) and turning ([[turning]]) long ago.

Pipe threads are a separate family: the 55° non-sealing pipe thread (G series, 14 threads per inch at G1/2) aligns fittings, the 55° sealing pipe thread (R series) seals on the flanks, and the 60° NPT seals on its 1:16 taper.

#### Preventing and extracting a broken tap
Prevention is a combination: pre-hole per the table, the right chip direction, a square start and coolant in place — those four cover most cases; on the machine side add torque protection (an overload clutch in the chuck, torque monitoring on a tapping machine) and a floating holder to absorb misalignment. CNC uses rigid tapping, with speed and feed strictly synchronized.

If it does break, choose extraction by the part's value: EDM ([[edm-sinking]]) with a copper electrode shatters the tap or burns a square socket to unscrew it — the least damaging to the work; a tap extractor (reverse-flute) suits a tap broken proud of the mouth; aluminium parts can be soaked in a solution that attacks only the tap (test first); welding a stub on works only for large, weldable taps.

#### Boundary: where tapping and die threading stop
Boundary: this card covers the two tool-forming routes, tapping and die threading. Drilling the pre-hole belongs to [[drilling]], thread joining and locking to [[threaded-fasteners]], volume external threads to [[thread-rolling]], and lathe threading to [[turning]].

The call needs only three questions: how big, how precise, how machinable. Large diameters, high precision and hard materials go to thread milling or turning and grinding; for small-to-medium fastening and general machine joints, tapping is still the cheapest cut.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Tapping: the tap spins and feeds down the pre-hole, cutting the internal thread — the pre-hole's diameter sets the thread's minor diameter">
  <rect x="116" y="58" width="170" height="132" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="188" y="58" width="38" height="132" fill="var(--surface)" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <rect x="192" y="14" width="30" height="86" rx="3" fill="var(--brand)" opacity="0.85"/>
  <g stroke="var(--surface)" stroke-width="2" opacity="0.9">
    <path d="M192 28 l30 8 M192 42 l30 8 M192 56 l30 8 M192 70 l30 8 M192 84 l30 8"/>
  </g>
  <path d="M192 100 l15 12 l15 -12 Z" fill="var(--brand)" opacity="0.85"/>
  <rect x="196" y="0" width="22" height="14" rx="2" fill="var(--gray-4)"/>
  <path d="M262 44 A30 30 0 0 1 274 74" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <path d="M274 74 l-8 -2 M274 74 l0 -8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="238" y="16">Tap (spin + feed)</text>
    <text font-size="12" x="110" y="48">Pre-hole</text>
    <text font-size="12" x="236" y="186">Internal thread cut</text>
    <text font-size="12" x="10.6" y="208">Blind-hole tapping: blocked chips + overtorque = broken tap</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="140" y1="52" x2="184" y2="62"/>
    <line x1="252" y1="180" x2="230" y2="168"/>
  </g>
</svg>
```

### 一句话
The tap screws an internal thread out of the pre-hole — the pre-hole's diameter is destiny, and the broken tap is lesson one.

### 使用场景
**什么时候用**
- One-off and repair threaded holes (hand tapping)
- Volume joint threads (machine tapping): housings, dies, valves, sheet metal
- External-thread repair and small-batch rods (die threading)
- On-site repair and thread restoration at assembly: die threading, stepping up one size

**什么时候不用**
- Volume external threads — rolling wins efficiency and strength both
- Precision lead screws — turning plus grinding
- Hardened materials — taps cannot cut; thread grinding or EDM
- Large-diameter threads (about M36 and up) — machine tapping runs out of torque; turn or thread-mill instead

### 主线位置
当前: 1
标题: Tapping flow
说明: The pre-hole decides all; square feeding is key

1. Drill the pre-hole —— consult the diameter table for the thread
2. Chamfer —— the mouth's chamfer leads the tap in
3. Start square —— press in perpendicular; the first two turns decide
4. Tap and clear —— back off intermittently to break chips; mind blind holes
5. Go/no-go —— thread plug gauge decides

### 容易混淆
- vs **Lathe Threading**：tool form — a tap forms in one go (fast, standardized); a lathe tool walks the thread pass by pass (flexible, any spec and precision); standard small threads tap, special and precision threads turn. The difference is tool generality and precision ceiling.
- vs **Thread Rolling**：cutting vs plastic forming — tapping/die threading cut material away (the root's metal removed); rolling squeezes metal into the form (continuous flow lines, stronger, chipless, ultra-efficient); volume external threads roll overwhelmingly, internal threads must cut or form-tap. The difference is forming mechanism and strength.
- vs **Thread Grinding**：tapping yields fitting-grade; grinding yields precision-grade (lead screws, gauges), done after hardening. The difference is precision tier and sequence.
- vs **Form Tapping (Cold Forming)**：cutting versus cold forming — a cutting tap removes the form out of the hole (chips, small pre-hole, low torque); a forming tap squeezes the material into the form (chipless, larger pre-hole, stronger thread but higher torque); ductile materials and thin walls take forming, brittle materials and deep blind holes stay cutting. The difference is the forming method and the pre-hole.
- vs **Thread Milling**：axial feed versus helical interpolation — one tap fixes one size, fast but high torque; thread milling suits large diameters and hard materials. The difference is machine dependence and size flexibility.

### 选择题
Taps keep breaking. What should be checked first?
- A. Whether the taps were too expensive
- B. Pre-hole diameter too small, chip evacuation blocked, feed off-square — the three great break causes
- C. Coolant too cold
- D. Shop voltage stable?
答案: B
解析: Breakage's mechanical cause is always "overtorque" — small pre-holes (too much cut), blocked chips (re-cutting packed material), skew (bending load); price, coolant temperature and voltage are not mechanical causes (A, C, D).

### 接下来学什么
- [[threaded-fasteners]] —— the thread's downstream: joining and locking
- [[turning]] —— lathe threading's parent: turning
- [[thread-rolling]] —— volume external threads' first choice: thread rolling
- [[drilling]] —— the station before tapping: how the pre-hole is drilled
- [[edm-sinking]] —— the equipment route for a broken tap: EDM
