## 236. Thread Rolling

- id: `thread-rolling`
- 主题: `t2`

### 你可能会说

> A bolt's thread form comes purely from squeezing — one stroke of the flat die.

### 是什么
Thread rolling presses the thread form into a plain blank with high-hardness dies, the metal flowing plastically into the thread — a chipless forming process and the mainstream way fastener external threads are made; flat-die rolling and roller-die rolling are its two forms.

It belongs to the same "cold bulk forming" family as cold heading and cold extrusion: no heating, the dies force metal to flow at room temperature. What sets rolling apart is that it only redistributes the near-surface metal — the shaft's body diameter stays essentially unchanged.

### 别名
Flat-die rolling (flat-die form)、Roller-die rolling (roller-die form)、Thread rolling、Lead-screw rolling、Rolling the thread (shop-floor usage)

### 正文分点
#### Principle
No cutting, all "squeeze": dies whose profile exactly matches the thread (two flat dies, or two or three cylindrical rollers) grip the plain blank and move relative to it — the crests press into the blank, driving metal toward the flanks and filling the die grooves, so the complete thread form flows plastically off the die profile. There are no chips; the blank's metal is merely redistributed. Because the fibers are never cut, the root's flow lines run continuous along the profile, and the surface is rolled dense and clean, so fatigue and tensile behavior generally beat cut threads, with work hardening adding flank hardness on top. The other side of chipless is "the stock is destiny": blank diameter directly sets pitch diameter, so stock preparation must be precise.

Volume conservation is the hard constraint behind this squeeze: the die grooves' volume has to be filled by the blank's metal. Any excess can only be pushed out along the axis; whatever cannot escape piles up at the crest as a lap, or tears. If the volume falls short, the thread comes out starved and the pitch diameter runs undersize. Rolling is, in essence, one precise distribution of metal volume.

#### Blank diameter and stock preparation

The first variable in rolling is the blank diameter — the diameter of the plain shank before rolling. Back-calculated from thread-profile volume, it typically sits near the pitch diameter: for M10×1.5 the pitch diameter is 9.026 mm and the external minor diameter 8.16 mm (GB/T 196), so the blank diameter is on the order of 9 mm, only a hair off the pitch diameter. An oversize blank overfills and laps; an undersize one leaves the profile unfilled and the pitch diameter below its low limit.

Stock precision therefore exceeds that of a turned blank: blank tolerances are commonly held to the ±0.01–0.02 mm order of magnitude, and lot-to-lot diameter spread, ovality and bend all have to be controlled. Chamfers or a tapered nose at both ends help the dies bite in, and the length leaves room for the bite-in and run-out zones; the plain shank must be free of scale and obvious tool marks (typically Ra ≤ 3.2 µm order of magnitude), and is usually phosphated, soaped or coated with rolling oil before rolling.

#### Two forms and their division
Flat-die rolling rubs two flat dies against each other at an extreme tempo (hundreds of pieces per minute order of magnitude) — the mainstay for bolt and screw threads at standard-part plants. Roller-die rolling feeds cylindrical rollers in radially, is more precise with controllable force, and handles large sizes, hollow parts (tubes threaded without crushing) and demanding threads such as ball screws. The selection logic is "the more standard and high-volume, the more flat-die; the more precise and odd-shaped, the more roller".

Flat-die rolling is reciprocating plates: one die fixed, one reciprocating, the blank carried and rotated between them — a fast tempo and cheap dies, but thread length is limited by die length. Roller-die rolling is rotating cylinders: two or three rollers turn the same way while the blank spins the opposite way, forming by radial infeed or axial through-feed — three rollers are more stable and can take a mandrel for hollow parts, giving higher precision at a slower tempo and a pricier setup; planetary rolling and the lathe-mounted thread rolling head are the variants at either end.

#### Dies and equipment

Flat dies and roller dies are usually made of cold-work die steels such as Cr12MoV or SKD11 (D2), hardened to the 58–62 HRC order of magnitude; the die profile must match the workpiece in flank angle and pitch, and is held 1–2 grades more precise than the workpiece. Crest radius and bite-in geometry decide crest lapping and bite-in slipping — the two key points of die design.

Die life runs in the ten-thousand to hundred-thousand-piece order of magnitude; wear starts at the crest and the bite-in zone and shows as a blunt profile, a drifting pitch diameter and a coarsening surface, and a die can usually be reground 2–4 times. Lubrication uses extreme-pressure rolling oil, circulated and filtered; insufficient lubrication brings pickup and torn flanks.

#### Process window and parameters

Only three things are adjustable: radial force (infeed), rolling speed, and dwell/pause time. The principle is to let metal flow fully into the grooves without letting the surface slip — too little force underfills, too much overfills and laps the crests or overloads the dies; too fast leaves no time to flow, too slow sticks and tears the surface.

Typical order of magnitude (per the machine and process documents): a flat-die machine strokes tens to a couple of hundred times per minute, and small screws reach several pieces per second. Rolling is cold forming — the blank simply sits at room temperature, with no heating; for cold rolling the material hardness is generally held below the 250–300 HB order of magnitude, harder stock being softened first or rolled warm.

#### What it makes
Mass production of fastener external threads (from common bolts to high-strength bolts — high-strength bolts are almost always rolled, precisely for the flow lines and strengthening), ball screws and trapezoidal screws, pipe threads, bicycle and motorcycle part threads. The precision ceiling is high (roller rolling can hold very tight tolerance grades), surface roughness is good, and material utilization is high (chipless beats cutting on stock). The material precondition is ductility: low-carbon steel, medium-carbon before quench, and aluminium and copper alloys all roll well; high-carbon and hardened stock needs softening before rolling, or hot rolling. Internal-thread rolling is limited by diameter and tooling — small internal threads still go to tapping.

Fasteners are the main battlefield: from grade 4.8 common bolts to grade 10.9 and 12.9 high-strength bolts, on to self-tapping and wood screws, external threads are almost all rolled — high-strength bolts especially prize root flow lines and cold working. Among power threads, the cold-rolled ball screw is rolling's flagship on large parts: straightened and stress-relieved after rolling, its accuracy is commonly grade 7 or grade 10 order of magnitude (typical order of magnitude, per manufacturer catalogues and the ISO 3408 / GB/T 17587 series), while grinding is what gets inside grade 5.

#### Materials and the ductility threshold

Good rolling stock is the family with good room-temperature ductility, moderate resistance and no violent work hardening: low-carbon steels (Q235, 10, 20), medium-carbon steels (35, 45, before quench and temper), alloy structural steels (20CrMnTi, 40Cr, 42CrMo), plus aluminium alloys 6061, 2A12 and copper alloys H62, H65. Stainless 304/316 can be rolled, but hardens strongly, needs heavy force and wears the dies fast.

Hard to roll: high-carbon and bearing steels (e.g. GCr15) tend to crack at the crest when cold-rolled and mostly need spheroidizing anneal followed by warm rolling; cast iron cannot be rolled. The criterion is the condition, not the grade — the same steel rolls in the annealed state and refuses in the hardened state. Heat-treatment sequence therefore becomes a process decision: high-strength bolts commonly roll first and quench-and-temper after (roll → quench and temper → electroplate), which avoids the die wear and cracking of rolling hardened stock and keeps the flow lines, at the cost of part of the cold working being annealed away.

#### Quality and failure criteria

Dimensional inspection leans on gauges: the go ring gauge must screw through smoothly, and the no-go end's engagement is held within two threads per gauge standards (GB/T 3934-type gauge specifications); pitch diameter can be re-checked by the three-wire method, the best wire for a 60° profile being about 0.577P in diameter (computed value); surface and internal quality are checked by eye for laps, cracks and burrs, and metallographically for root flow lines and decarburization.

Write the criteria with their scope: dimensions to the tolerance band (e.g. 6g/6h), surface to the product's surface-defect standard, fatigue to the technical agreement. Typical failure chains: blank oversize → crest overfill or cracking → stress concentration → fatigue; blank undersize → starved profile → thread stripping in assembly; die wear → pitch diameter drift → lot out of tolerance; misalignment → jumbled thread → seizing on assembly. The fatigue limit of rolled threads commonly runs 10–30% above cut threads (typical order of magnitude), provided the flow lines are intact with no laps or bruises.

#### Typical defects and how to read them
Jumbled and skewed threads: blank over/undersize or misalignment — ruined profile, pitch diameter out (a go/no-go gauge tells instantly). Crest cracks: insufficient ductility or die misalignment — hairline cracks and chipping at the crests. Taper and ovality: unevenly worn flat dies or rollers, thread thick-thin along its length. Burrs: damaged die edges leaving flash on the flanks. Thread inspection is go/no-go gauges first, profile projection and visual second — defects mostly trace back to blank diameter, alignment and die wear.

A few more that are easy to recognize: starved and incomplete threads — blank undersize or blunt die crests, a lean profile and a pitch diameter below the low limit; double threads and wrong pitch — blank slipping and the two rollers out of phase, uneven pitch and local stacking; bent thread — poor feeding of slender bars or uneven rolling force, bend out of tolerance; torn and picked-up surfaces — insufficient lubrication or oxide scale pressed in, fish-scale tears on the flanks; laps — blank oversize or too sharp a die crest radius, metal folding over at the crest into a seam.

#### Cost and selection boundaries

Cost structure: dies are a one-off fixed investment amortized over a life of the ten-thousand to hundred-thousand-piece order of magnitude; at volume the cost advantage of rolling comes mainly from second-level tempo and material savings, not from cheap dies. Four selection questions: is the material ductile enough? does the volume amortize dies and stock prep? do precision and fatigue requirements fall inside rolling's range? can the ends afford the run-in and run-out clearances? If all pass, rolling is usually the least wasteful and fastest route; if not, compare turning, grinding or tapping.

Boundaries: cold heading forms the head's volume ([[cold-upsetting]]), cold extrusion forms hollow and stepped sections ([[cold-extrusion]]), roller burnishing only smooths the surface ([[burnishing]]); this card covers only the chipless rolling of external threads — work-hardening mechanisms belong to [[work-hardening]], thread connection and locking to [[threaded-fasteners]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Thread rolling: upper and lower flat dies carrying thread profiles rub against each other, rolling the complete thread form into the plain blank">
  <rect x="76" y="66" width="250" height="28" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M76 94 l10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10" fill="none" stroke="var(--brand)" stroke-width="1.4"/>
  <rect x="76" y="128" width="250" height="28" fill="var(--gray-4)" opacity="0.45"/>
  <path d="M76 128 l10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10 10 10 10 -10" fill="none" stroke="var(--brand)" stroke-width="1.4"/>
  <rect x="76" y="103" width="100" height="18" fill="var(--orange)" opacity="0.55"/>
  <path d="M176 103 h150 v18 h-150 Z" fill="var(--orange)" opacity="0.9"/>
  <g stroke="var(--border)" stroke-width="1.2">
    <path d="M188 103 v18 M202 103 v18 M216 103 v18 M230 103 v18 M244 103 v18 M258 103 v18 M272 103 v18 M286 103 v18 M300 103 v18 M314 103 v18"/>
  </g>
  <path d="M104 52 h40 M136 44 l10 8 -10 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <path d="M296 174 h-40 M264 166 l-10 8 10 8" stroke="var(--brand)" stroke-width="2" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="76" y="52">Top die →</text>
    <text font-size="12" x="252" y="196">← Bottom die</text>
    <text font-size="12" x="60" y="118">Plain blank</text>
    <text font-size="12" x="196" y="118">Thread squeezed out</text>
    <text font-size="12" x="76" y="210">Blank diameter sets pitch diameter: prep it right</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="84" y1="112" x2="74" y2="112"/>
  </g>
</svg>
```

### 一句话
One stroke of the flat dies and the thread form is "squeezed" out of the blank diameter — chipless forming with continuous root flow lines and higher strength.

### 使用场景
**什么时候用**
- Mass production of fastener external threads (flat-die rolling is fastest)
- Threads with fatigue demands: high-strength bolts, ball screws (continuous flow lines + cold strengthening)
- Volume runs where material savings matter (chipless beats cutting on stock)
- Volume parts where external-thread precision and fatigue both matter (high-strength bolts, lead screws, pipe threads)

**什么时候不用**
- Small internal threads and odd-lot threads — tapping and turning are more practical
- External threads in low-ductility or hardened stock (soften first or switch to grinding)
- One-off repairs and non-standard large threads — turning is flexible
- Threads that must sit right against a shoulder, with no room to run out at either end (turn or grind instead)

### 主线位置
当前: 1
标题: Thread rolling flow
说明: Blank diameter sets the pitch diameter; rolling presses the form

1. Prepare the blank —— plain bar prepped to pitch diameter, straightened
2. Align the dies —— die profiles aligned, force set
3. Roll —— the dies squeeze metal into the complete thread form
4. Inspect —— go/no-go gauges on pitch diameter, projection on the profile

### 容易混淆
- vs **Tapping and Threading**：forming vs cutting — rolling flows metal plastically without chips (high-volume external threads, strong roots); tapping and threading cut material away (one-offs, the internal-thread mainstay). The difference is the forming method, the parts it suits and the volume tier.
- vs **Cold Heading**：upstream and downstream on one line — cold heading gathers the head's volume, thread rolling presses the shank's form; fastener lines head first and roll second. The difference is the forming object (head volume vs surface thread).
- vs **Cut Threads (Lathe)**：volume vs universal — a lathe handles any size but cuts piece by piece slowly; rolling needs dedicated dies yet yields a piece in seconds. The difference is tooling investment and tempo.
- vs **Roller Burnishing and Knurling**：thread rolling forms a standard profile that must pass go/no-go gauges; roller burnishing only polishes the surface and raises fatigue resistance without changing shape (see [[burnishing]]); knurling presses decorative patterns with no strength criterion.

### 选择题
Why are high-strength bolt threads almost universally rolled rather than cut?
- A. Turning cannot make threads
- B. Chipless rolling keeps the root's fibers continuous along the profile and cold-hardens the surface — better fatigue and tensile behavior — and at volume the tempo and material savings are decisive
- C. Rolling precision is always lower than cutting
- D. Turning changes the material composition
答案: B
解析: High-strength bolts fail by fatigue — continuous root flow lines and surface strengthening hit exactly that target, and at volume rolling's tempo and material utilization win outright; a lathe certainly can cut threads (A wrong), roller rolling's precision ceiling is not low (C wrong), and neither changes composition (D wrong).

### 接下来学什么
- [[cold-upsetting]] —— upstream on the same line: cold heading the head
- [[tapping-and-threading]] —— the cutting route's contrast: tapping and threading
- [[work-hardening]] —— why a rolled thread "rolls harder": work hardening
