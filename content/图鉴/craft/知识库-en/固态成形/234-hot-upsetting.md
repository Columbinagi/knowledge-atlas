## 234. Hot Upsetting

- id: `hot-upsetting`
- 主题: `t2`

### 你可能会说

> An anchor bolt head needs a huge gathered deformation — heat it, then upset.

### 是什么
Hot upsetting heats a bar's end to forging temperature and presses axially, gathering end metal into a heavily deformed head — big-diameter bar heads, large bolt heads and flange collars all come from it; every gauge cold heading cannot carry lives here.

It is bulk forming: the head metal is not added — it is redistributed from a section of the bar's own end inside the die, so the cut length, the heated end length and the head volume must balance. Three checks tell a hot-upsetting operation: is the end heated, does metal gather axially in the heading die, does the shank stay clamped and unmoved.

### 别名
Hot heading、Hot upsetting、Hot upset heading、Electric upset forging (the electric-heating variant)、Hot upset forming、Electric upsetting (the electric upsetter's trade name)

### 正文分点
#### Principle
The bar's end is locally heated into the forging range: flow stress drops sharply and ductility rises; the axial press inside the heading die then gathers the end metal into a stout head while the shank stays untouched. "Heating" and "local gathering" are the two keywords: heating lets large-diameter bar take heavy deformation without cracking, and local means a long bar only needs its end zone treated. Machines are mostly horizontal forging machines (upsetters); the anchor industry favors electric upsetting — contact heating the end while pressing, heating and deforming in sync for even larger gather ratios.

Local is also a mechanical necessity: the grip die and the heading die lock deformation into a short end zone, where the metal sits under triaxial compressive stress and deforms more plastically than in open die upsetting; an unsupported shank section that is too long buckles and bends before it ever fattens.

#### Heating: start forging temperature, finish forging temperature and oxidation
The temperature window is bounded by two lines: a floor above the recrystallization temperature, a ceiling below the solidus with margin against burning. Carbon and low-alloy structural steels are usually started at 1150–1200 °C and finished no lower than 800 °C (typical magnitude, indicative); after heating, flow stress falls to a fraction of its room-temperature value, which is what lets the press tonnage suffice.

End heating picks the medium-frequency induction route where conditions allow (concentrated power, fast rise, thin oxide scale, controllable heated length) or the contact electric heating of electric upsetting. Too high means overheating and coarse grains, then burning (grain-boundary oxidation, irreversible); too low means poor ductility, and the surface tears into fish-scale splits.

#### Electric upsetting: heat while gathering
Electric upsetting is a special branch of hot upsetting: the bar is clamped in a gripping electrode (which also conducts), a moving electrode presses the end face and current flows — low voltage, high current, with contact resistance and the bar's own resistance heating a short end zone; the anvil presses, and that zone softens and fattens as it is pressed.

The essence is the narrow hot zone: current travels only through the end, the heated zone is a few millimeters to a dozen-plus millimeters (indicative), the head runs hot while the shank stays cold and strong enough to grip, so the gather ratio can exceed what whole-bar heating and pressing reaches. The classic application is engine valve blanks.

#### What it makes
Large-diameter fastener heads (heavy bolts, high-strength anchor bolts), prestressed anchor upsetting (the anchor rod's end upset into a button for mechanical anchoring — the anchor industry's standard operation), tube/bar end flanges, valve stems, local thickening of shafts. Bar diameters from tens to over a hundred millimeters — exactly the gauge where cold heading's press tonnage and deformation resistance both fail. Surfaces carry scale, precision is blank grade, mating faces keep machining allowance for cutting to finish.

Industry clusters into a few families: large bolt and anchor-bolt heads, prestressed anchor rods and wire buttons, engine valve blanks, end thickening of long chassis bars, tube and bar end flanges. Precision is blank grade; tolerances and allowances follow the die-forging system (GB/T 12362-2016).

#### The gather rule decides the route
One stroke can gather only so much metal: an unsupported bar section that is too long buckles under the press instead of fattening — so the process design core checks whether the gather ratio (head volume vs bar section) exceeds the length-to-diameter limit per stroke. Over the limit, change the route: add grip-die constraint, gather over multiple passes, or switch to electric upsetting that heats while gathering. The most common chain consequence of bad gather design is folding — tilted end faces or scale rolled into the head's surface, a latent defect.

Two accounts must be settled: a volume account — head volume including flash and allowance roughly equals the heated end volume, which back-calculates cut length and heated length; a stability account — once the unsupported overhang to bar-diameter ratio passes a limit the section buckles first, the cold-heading rule of thumb being about 2–2.5 times (indicative). Over the limit, shorten the heated length, gather in two passes, or switch to electric upsetting.

Folding mostly comes from slanted cut faces and rolled-in oxide scale, and only shows after pickling or machining; critical parts demand flat, square, axis-perpendicular cut faces.

#### Equipment and dies
The workhorse is the horizontal forging machine (upsetter): the bar is fed crosswise, a grip slide first clamps the shank in the grip die, then the upset slide drives the punch axially — the two motions in sequence. Tonnage is chosen by peak deformation force, commonly from hundreds to thousands of tonnes (indicative); small batches run on a general hydraulic press, and electric upsetting uses a dedicated electric upsetter.

Three die parts: the grip die clamps the shank and takes the pressing reaction; the heading die sets the head contour and the underhead fillet; the punch sets the end-face shape. Hot-upsetting dies are preheated to the 150–250 °C range (indicative) — a cold die chills the end and tears it on sticking; cavities run with graphite lubrication, and die steels are typically 5CrNiMo or 4Cr5MoSiV1.

#### Process window and operating points
The floor watches four things: heat enough but not too much — the end at temperature with the heated length matched to head volume; clamp tight but not damaging — too little force lets the shank slip and bend, too much prints clamp marks; press steady but not violent — too fast skews or tears the head, too slow lets the end cool; below the finish-forging window, reheat.

The first piece is the batch's verdict: measure head diameter, head height, underhead fillet, coaxiality and shank bend; section one to read flow lines and folds; for multi-pass gathering control the temperature drop between passes and touch up heat when needed; each shift, clean scale from the dies and check fillet wear.

#### Typical defects
Folds: laminations on the head's surface or section, oxide scale inside the seam (bad gather design or tilted ends — exposed after pickling or machining). Overheating and burning: runaway heating coarsens grains or oxidizes boundaries, the head turns brittle and cracks at a tap. Head cracks: insufficient heating lets heavy deformation tear the surface — fish-scale edge splits. Unfilled: gather volume mismatched to the cavity, head contour short in spots. The line between fold and crack is "is there scale in the lamination" — scale means gather-process trouble; none means temperature and ductility trouble.

A few more: off-center heads — bad clamping or a skewed press direction leaves head and shank non-coaxial and thread walls uneven; pressed-in oxide scale — punched into the surface, showing as pitting after pickling; decarburized layer — long heating under oxidizing furnace gas leaves hardness short after quenching and tempering; coarse grains — too long a stay at high temperature or too little finish deformation; electric-upset parts also carry spark marks and electrode impressions.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hot upsetting: the bar's end is locally heated to forging temperature and the punch presses axially, gathering the end metal into a stout head">
  <rect x="84" y="92" width="52" height="56" rx="4" fill="var(--gray-4)" opacity="0.4"/>
  <rect x="56" y="110" width="150" height="16" fill="var(--orange)" opacity="0.6"/>
  <path d="M206 84 q40 10 40 34 q0 24 -40 34 Z" fill="var(--orange)" opacity="0.92"/>
  <g stroke="var(--orange)" stroke-width="2" fill="none" opacity="0.8">
    <path d="M196 92 q6 8 0 16 M196 112 q6 8 0 16"/>
  </g>
  <rect x="248" y="92" width="30" height="56" rx="3" fill="var(--brand)" opacity="0.85"/>
  <path d="M290 120 h24 M302 113 l12 7 -12 7" stroke="var(--brand)" stroke-width="2.4" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="70" y="82">Gripper</text>
    <text font-size="12" x="120" y="86">End heated</text>
    <text font-size="12" x="188" y="70">Head forms</text>
    <text font-size="12" x="256" y="76">Punch presses →</text>
    <text font-size="12" x="37" y="200">Hot metal deforms big; over the ratio, gather in passes</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="136" y1="90" x2="146" y2="102"/>
    <line x1="214" y1="74" x2="208" y2="84"/>
  </g>
</svg>
```

### 一句话
Heat the end to forging temperature and press — gathering heads on large-diameter bar; every gauge cold heading cannot carry lives here.

### 使用场景
**什么时候用**
- Large-diameter end gathering: anchor buttons, heavy bolt heads, flange collars
- Long bars where only the end thickens and the shank stays untouched
- Heads with gather volumes cold heading cannot do in one go
- End-thickened parts an upsetter or electric upsetter can run at medium batch sizes
- Rod-end blanks for valves, tie rods and stabilizer bars

**什么时候不用**
- Small precision fasteners — cold heading is more precise, oxide-free and faster at room temperature
- Parts banning oxide and decarburization — heating always brings scale
- Heads with complex cavity-formed contours — die forging does that better
- Parts whose whole shank must thicken or change section — that is extrusion's or rolling's job
- Parts on second-level cycle times in linked automated lines — heating plus multi-pass gathering stretches the cycle

### 主线位置
当前: 1
标题: Hot upsetting flow
说明: Heat the end, press and gather; gather in passes when needed

1. Cut —— saw or shear the bar to length, ends squared
2. Heat the end —— local heating to forging temperature (contact or induction)
3. Upset and gather —— press inside the heading die, end metal gathers into the head
4. Dress in passes —— over the gather ratio, gather in several passes then size
5. Cool and inspect —— check head fill, folds and cracks

### 容易混淆
- vs **Cold Heading**：temperature and gauge — cold heading forms small fasteners at room temperature (precise, oxide-free, brute press force); hot upsetting forms large-diameter heavy heads (low resistance, big gathers, scale left). The difference is forming temperature and applicable gauge.
- vs **Open die upsetting**：whole vs local — open die upsetting compresses the whole billet fatter; hot upsetting gathers only the end into a head, shank unchanged. The difference is deformation extent.
- vs **Die Forging**：gathering vs cavity forming — hot upsetting solves "get enough volume at the end"; die forging presses the whole billet into a full contour in the cavity. The difference is the deformation object and the problem solved.
- vs **Electric Upsetting**：variant vs peer — electric upsetting is a heating variant of hot upsetting (contact electric heating, heating while gathering), not a parallel process at the same level. The difference is where it sits in the classification.

### 选择题
An anchor plant must upset the head of a fifty-millimeter prestressed anchor rod. The core reason to choose hot over cold upsetting?
- A. Hot upsetting is more precise than cold
- B. Cold heading on large-diameter bar faces enormous resistance and insufficient single gathers — heating multiplies ductility so the end can gather enough in heavy deformation
- C. Cold heading cannot make head shapes
- D. Hot upsetting needs no dies
答案: B
解析: As diameter rises, cold heading's bottleneck is press tonnage and room-temperature resistance, with gather ratio limits tightening too; heating multiplies ductility, and electric upsetting (heating while gathering) reaches the biggest ratios. Hot precision is below cold (A backwards), cold can make heads just not this gauge (C wrong), and hot upsetting absolutely needs heading dies (D wrong).

### 接下来学什么
- [[cold-upsetting]] —— the family contrast: the room-temperature version
- [[die-forging]] —— the cavity-forming side of the family
- [[hot-extrusion]] —— also hot bulk forming: metal flowing out through a die orifice
- [[roll-forging]] —— a blank-making cousin with rotating roll dies spreading metal locally
- [[magnetic-particle-testing]] —— the detection method for upset-head cracks
