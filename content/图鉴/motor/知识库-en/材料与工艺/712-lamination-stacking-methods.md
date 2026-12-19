## 712. Lamination Stacking Methods

- id: `lamination-stacking-methods`
- 主题: `t7`

### 你可能会说

> How do a pile of thin sheets become one core? And why can't we just run a bolt through the stack and tighten it?

### 是什么
Stacked laminations must join into a solid core; the three mainstream routes are riveting (built-in interlocks), welding (seams along the OD) and bonding (interlaminar adhesive). The common red line: the fastening must not electrically short all sheets, and must be placed symmetrically to prevent warping.

### 别名
Stacking method、Core fastening、Riveting / welding / bonding、Core retention

### 正文分点
#### Riveting: buttons that bite sheet to sheet
Interlock features (buttons/notches) are punched into the sheet; the stack is pressed to a set count and each button folds into the next sheet, locking the stack into one body. No added material and no extra station — the cheapest route for small motors, appliances and fan/pump cores.

The parameters that matter are button count, diameter and placement: small stators commonly use 4–8 buttons around the circle, with button diameters on the order of 5–10 mm (typical values, varying with sheet thickness, die and core size — the die drawing governs). Buttons must stay clear of teeth and high-flux regions. The reason sits in the price: a button locks by local plastic deformation, pressing adjacent sheets into metallic contact over that small patch; interlaminar insulation fails there, eddy currents close around the button, and residual stress raises local iron loss. More buttons is not better — enough strength with little warp is the target, because every extra button adds shorted area and a stress zone.

Shop-floor checks come in three: core length within drawing tolerance after pressing (under-pressed runs long, over-pressed runs short), no micro-cracks or collapsed marks around the buttons, and end-face flatness plus perpendicularity to the axis. Loose sheets show up as a core that "breathes": periodic noise even at no load, and oil sludge or rust creeping between sheets when the stack is opened — the gap opens and closes in vibration and pumps dirt in.

#### Welding: a few seams bought with strength
Three to six short seams (TIG, MIG or laser) spaced around the OD weld the stack into one body; a single seam is usually tens of millimetres long (typical values, set by core size and process). Strength and torsional stiffness are the highest of the three routes, which suits high speed, high torque and frequent reversing duty.

The price is written in the heat-affected zone: welding is a local high-temperature process, the coating within a few millimetres of the seam burns away and the grains are heated, so magnetic performance drops. If a seam lands on a high-flux tooth or yoke, the extra loss shows up as local overheating; in bad cases the coating near the seam discolours and flakes. Control measures: put seams on the low-flux outer yoke, keep them short, space them symmetrically, limit heat input, and touch up with insulating varnish afterwards.

The second cost is welding distortion: seam shrinkage pulls the core into a slight barrel or oval, the end faces warp and the air gap becomes uneven. So after welding, check OD cylindricity and end-face flatness, and on a rotor core confirm dynamic balance is not affected. More seams is not automatically stiffer either — each seam adds a heat-affected zone; stop when strength is sufficient.

#### Bonding: a pre-stressed stack set by its curing window
The sheets carry a self-adhesive coating (about 3–10 μm per side, typical values, system-dependent); after stacking, heat and pressure cure it and the sheets become one body. Its advantages are the most intact interlaminar insulation and a uniformly tensioned stack, usually the best noise and vibration behaviour; automotive traction motors and NVH-sensitive machines use it widely.

Its process window is narrower than riveting or welding: temperature, pressure and time must all sit inside it. A published patent gives a typical window of 130–220 ℃, 6–10 bar (about 0.6–1.0 MPa) and 0.4–4 h dwell (source: CN03115928.1, a coating method for self-bonding coatings on electrical steel — typical values, varying with coating system and stack height). Too low a temperature or too short a dwell leaves the cure incomplete: low peel strength between sheets, then loosening once the machine runs hot. Too high a temperature carbonises the coating and insulation falls instead. Pressure needs control too: too little leaves gaps and a low stacking factor; too much squeezes and crushes the coating. One more empirical figure: inter-sheet pressure around 7–10 kgf/cm² (0.7–1 MPa) (source: CN1671027A, typical value).

Bonding is the most sensitive route to incoming material: uneven coating thickness, missed spots, or excessive burr all create either unbonded patches (weak) or bridging points (a direct short). Choosing bonding means tightening incoming inspection of coating and burr.

#### Choosing among the routes (typology)
| Route | Joining mechanism | Strength / torque | Magnetic penalty | Cost | Typical use |
|---|---|---|---|---|---|
| Riveting (buttons) | plastic interlock between sheets | medium | local shorting and stress around buttons | lowest | small motors, appliances, fan/pump |
| TIG/MIG welding | fusion weld along the OD | high | coating burnt in the HAZ, distortion | medium | high speed, high torque, industrial |
| Laser welding | narrow bead, low heat input | medium-high | narrow HAZ, but coating still burnt | medium-high (equipment) | thin sheets, high-precision cores |
| Self-bonding | coating cured under heat and pressure | medium (designable) | best insulation, slightly lower stacking factor | high (coating + curing energy) | automotive, NVH-sensitive |
| External clamping (tie rods/clamps/end plates) | pressure from outside, nothing through the stack | structure-dependent | almost no magnetic penalty | low-medium | small cores, serviceable designs |
| Through bolt (uninsulated) | conductor through the stack | — | all sheets shorted, loss explodes | — | forbidden |

Machines can mix routes — buttons for location plus a few welds for stiffness, or bonding for insulation plus external clamps for torque. The rule stays the same: state which small patch each joint shorts and where its stress lands, and do not stack two processes' penalties on the same area.

#### External clamping and the through-bolt boundary
A further family never enters the stack: tie rods, clamps and end plates press the core from both ends, or the aluminium housing simply contains it. These barely touch the magnetic path, but torsional stiffness relies on friction and end plates, so long-term vibration can loosen them; anti-loosening measures (disc springs, threadlocker, welded stops) are required.

Large machines do use through-bolts: the bolt passes through an axial hole in the core, but it sits in an insulating sleeve, has insulating washers at both ends, and must not form a closed loop with the frame — insulation separates "passing through" from "shorting". A small motor that runs a bare metal bolt through the stack and bonds it to the end plate or frame steps exactly on the red line: the whole stack becomes a single-turn shorted loop, eddy loss explodes and local overheating follows — the situation in this card's quiz. The difference is not whether a bolt exists, but whether it is insulated and whether it closes a loop.

#### Failure modes and shop-floor criteria
- Looseness: periodic noise even at no load, oil sludge or rust between end sheets; on teardown visible gaps, and the end sheet can be felt to move when pressed.
- Warping: end-face flatness or OD cylindricity out of tolerance (unindicated tolerances per GB/T 1184-1996), uneven air gap after assembly, high no-load current and rising vibration (see [[motor-vibration|Motor Vibration]]).
- Local overheating: coating near a weld or button discoloured or flaking, that spot clearly hotter than the core average; whole-machine vibration evaluated per GB/T 10068-2020, where fastening looseness often shows first as vibration severity.
- Interlaminar shorting: after welds or buttons short large areas, no-load iron loss clearly exceeds the grade's guaranteed value (P1.5/50 guaranteed in GB/T 2521.1-2016), with no-load current and temperature rise rising together.
- Bonding failure: low peel strength in a pull test, or open glue lines and lifted end sheets after service; fracture faces often show "dry" patches — missed coating or insufficient pressure.

#### How to use the standard clauses
Four standards cover four links: GB/T 2521.1-2016 (Cold-rolled electrical steel delivered in the fully-processed state — Part 1: Grain non-oriented steel strip (sheet)) governs incoming material — grade, nominal thickness (0.35/0.50/0.65 mm etc.), surface insulation coating requirements and inspection rules, and no fastening scheme may be paid for by sacrificing that coating; GB/T 19289-2019 (Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet) governs "how solid the stack is" — stacking factor is derived from sample mass, density and dimensions, and the effect of fastening and pressing lands on this value; GB/T 10068-2020 governs whole-machine vibration, the system-level criterion for looseness and warp; GB/T 755-2025 (Rotating electrical machines — Rating and performance) governs temperature rise and performance acceptance, where local overheating is finally reconciled.

Boundary: This card covers only how stacked sheets are joined into one core; how interlock features are punched belongs to [[stamping-process|Stamping Process and Dies]], how fastening and pressing enter the stacking factor belongs to [[stacking-factor-annealing|Stacking Factor and Annealing]], and how end windings are consolidated belongs to the t4 card [[varnish-impregnation|Varnish Impregnation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic side-view schematic of three lamination fastening methods with sheets stacked top to bottom: interlock buttons running through the stack, weld seams along the outer edge, and interlaminar adhesive; below, a through bolt would short the whole stack, marked with an orange cross as forbidden." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="30" y="46" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="30" y="66" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="30" y="86" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="41" y="48" width="6" height="50" fill="var(--brand)"/>
    <rect x="101" y="48" width="6" height="50" fill="var(--brand)"/>
    <rect x="154" y="46" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="154" y="66" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="154" y="86" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="239" y1="44" x2="239" y2="102" stroke="var(--orange)" stroke-width="5"/>
    <rect x="278" y="46" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="278" y="66" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="278" y="86" width="88" height="14" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="278" y="61" width="88" height="4" fill="var(--purple)"/>
    <rect x="278" y="81" width="88" height="4" fill="var(--purple)"/>
    <line x1="44" y1="110" x2="44" y2="100" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="30" y="124" fill="var(--text)">Rivet</text>
    <line x1="168" y1="110" x2="168" y2="100" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="154" y="124" fill="var(--text)">Weld</text>
    <line x1="292" y1="110" x2="292" y2="100" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="278" y="124" fill="var(--text)">Bond</text>
    <rect x="24" y="158" width="88" height="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="24" y="174" width="88" height="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <rect x="24" y="190" width="88" height="12" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="68" y1="150" x2="68" y2="202" stroke="var(--gray-4)" stroke-width="5"/>
    <text x="24" y="140" fill="var(--text)">Through bolt</text>
    <line x1="60" y1="144" x2="68" y2="150" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="52" y1="162" x2="84" y2="198" stroke="var(--orange)" stroke-width="2.2"/>
    <line x1="84" y1="162" x2="52" y2="198" stroke="var(--orange)" stroke-width="2.2"/>
    <text x="140" y="190" font-size="12" fill="var(--text-3)">Bolt through stack = one eddy loop</text>
  </g>
</svg>
```

### 一句话

Three ways to lock sheets into a core; a through-bolt shorts them all.

### 使用场景
**什么时候用**
- Choosing the fastening scheme in core design (strength, noise, cost)
- Reviewing a supplier's core process route for soundness
- Chasing local core heating or warping by inspecting fastening positions

**什么时候不用**
- Discussing sheet burrs and stress — see [[stamping-process|Stamping Process and Dies]]
- Quantifying the stacking-factor impact — see [[stacking-factor-annealing|Stacking Factor and Annealing]]
- Rotor sheet skew and segmentation layout — see [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]]

### 主线位置
当前: 4
标题: Learn the design
说明: Fastening is part of core design: positions and counts belong on the drawing, not improvised at assembly

1. Pick the route by strength —— torque: weld; noise: bond; economy: rivet
2. Place the fastening points —— clear of high flux, symmetric around the circle
3. Put them on the drawing —— feature positions, counts, allowed zones
4. Verify warp and temperature —— measure geometry after stacking, test-run for temperature

### 容易混淆
- vs **Punched interlocks**：the buttons are punched at the sheet stage and act at stacking — they are fastening preforms, not stamping defects.
- vs **Varnish impregnation**：impregnation fills end-winding and slot voids for winding fixing and heat transfer; it cannot replace lamination fastening (see [[varnish-impregnation|Varnish Impregnation]] — a t4 card).
- vs **Pressing pressure**：the method decides "how joined", pressure decides "how tight"; too much pressure breaks the coating, too little lets sheets loosen — together they set core quality.

### 选择题
Someone proposes drilling one bolt through the whole stator core and tightening it "for stiffness". The biggest problem?
- A. Bolts are expensive
- B. A conductor through the stack shorts all sheets into one giant eddy loop — loss explodes
- C. The bolt would rust
- D. Assembly takes too long
答案: B
解析: A conductor through the whole stack electrically shorts sheets that must stay insulated, turning the core into a huge single-turn shorted loop with exploding eddy loss under alternating flux. Core stiffness belongs to rivet/weld/bond and pressing.

### 接下来学什么
- [[stacking-factor-annealing]] —— how fastening and pressing enter the stacking-factor account
- [[stamping-process]] —— fastening preforms (interlocks) are made at the punching stage

### 来源

- The three fastening routes for cores — riveting, welding, self-bonding — and the shared red lines (no shorting, symmetric placement) follow the general account in electrical-machine manufacturing textbooks from China Machine Press; edition and ISBN are not public and no process parameters are quoted.
- GB/T 2521.1-2016 Cold-rolled non-oriented electrical steel strip and sheet — Part 1: General requirements, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2016.
- GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet, State Administration for Market Regulation & Standardization Administration of China, 2019 (how stacking factor is derived from sample mass, density and dimensions).
- GB/T 10068-2020 Mechanical vibration of machines with shaft heights 56 mm and above — Measurement, evaluation and limits of vibration severity, State Administration for Market Regulation & Standardization Administration of China, 2020.
- GB/T 755-2025 Rotating electrical machines — Rating and performance, State Administration for Market Regulation & Standardization Administration of China, 2025.
- GB/T 1184-1996 Geometrical tolerances for features without individual tolerance indications, State Bureau of Technical Supervision, 1996.
- CN03115928.1, a published patent on coating methods for self-bonding coatings on electrical steel: typical curing window 130–220 ℃, 6–10 bar, 0.4–4 h dwell; typical values only, subject to the coating system and the supplier's process card.
- CN1671027A, a published patent on processing practice for cold-rolled silicon steel in small and medium motors: inter-sheet pressure around 7–10 kgf/cm² (0.7–1 MPa); empirical typical value only.
