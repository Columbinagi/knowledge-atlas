## 122. IC Packaging

- id: `ic-packaging`
- 主题: `t1`

### 你可能会说

> That black shell around a chip — beyond looks, what does it actually decide?

### 是什么
IC packaging is the shell technology that protects the bare die (die: the silicon unit cut from a wafer), extends its electrical connections and conducts its heat — common forms are QFP, QFN and BGA. Bare-die pads are fine and fragile and cannot be soldered to a board directly; the package decides how a chip is soldered, how much board area it takes, how fast it sheds heat and at which layer it fails: an electrical interface fanning micron-scale pads out into solderable millimeter-scale leads, a mechanical interface packing the fragile silicon into a transportable, solderable body, and a thermal interface carrying heat from the junction (the actual heat-generating semiconductor junction inside the chip) to the board. All three interfaces must not degrade over the vehicle's service life — that is why automotive packages cost far more than consumer ones.

### 别名
Package types、IC encapsulation、Chip housing、Packaging and test

### 正文分点
#### Principle
Packaging's three duties constrain one another: (1) electrical — fanning die pads out into board-solderable leads or balls; (2) mechanical and protection — blocking moisture, ionic contamination and mechanical stress, with the connection made by wire bonding (fine metal wires from die to substrate) or flip-chip (bumps facing down onto the substrate); (3) thermal — all the chip's power must exit through the package to the board. Lead form decides assembly: QFP gull-wing leads on four sides, QFN bottom pads, BGA bottom ball arrays.

The three duties fight over the same limited area and process window: lowering thermal resistance needs a short, wide heat path (exposed pad, heavy copper, via arrays), yet enlarging that pad inside one footprint leaves no room for leads; lead density comes from smaller, denser balls, and the closer the pitch gets to the process limit, the more concentrated the strain each joint sees under cycling and drop. Selection is therefore a trade of electrical performance, heat and mechanical reliability, with the use case deciding the priority. There is an electrical layer too: in-package connections are measured in millimeters, and bond-wire and lead parasitics run around fractions of a nanohenry to a nanohenry per millimeter (typical magnitude), enough for large-current and fast-switching loops to lift ground bounce — flip-chip is the move that shortens this path.

#### From wafer to finished part: process chain
Packaging is not "putting on a shell" but an independent manufacturing chain: backside grinding (thinning the wafer) → dicing (cutting individual dies) → die attach (silver epoxy, solder or film bonding the die to the lead frame or substrate — this bond is also the main heat path) → wire bonding or flip-chip → molding (encapsulating die and wires in epoxy molding compound) → plating and trim/form → final test and marking → dry packing. QFN drops the outer leads and relies on side wetting after dicing; BGA adds a ball-attach step (balls placed on the substrate underside and reflowed); wafer-level packaging finishes the package on the wafer before dicing (see [[advanced-packaging]]).

The process chain explains why failures can be located by layer: delamination typically occurs at the compound/die or compound/substrate interface; "popcorning" comes from moisture absorbed by the molding compound; bond-wire breaks come from bonding parameters and thermal stress; ball opens come from ball attach and poor reflow wetting. Locating the layer beats the vague verdict "bad package" (mechanisms belong to [[chip-failure-mechanisms]]).

#### Key parameters and typical magnitudes
Read the thermal-resistance trio first: θJA (junction to ambient), θJC (junction to case), θJB (junction to board) in °C/W — they convert power into temperature rise: rise = power × resistance. Typical magnitudes: small-outline plastic packages (SOT, SOP) can reach hundreds of °C/W in θJA; QFN with an exposed pad and large BGAs get down to tens of °C/W or lower (typical magnitudes; consult the device datasheet). θJA depends strongly on board copper area, vias and airflow — figures from different boards and datasheets are not directly comparable.

Junction temperature is the ceiling: automotive devices commonly allow 125–150°C junction (per device grade and datasheet), and ambient + power × resistance must stay under the limit with derating margin (see [[derating-design]]). The same die has a different usable power in a different package: moving it to a QFN with an exposed pad drops θJA from hundreds to tens of °C/W and scales the allowed power accordingly.

Lead count and pitch set the board-process tier: QFP pitch commonly 0.4–0.8 mm; QFN side and bottom pad pitch commonly 0.4–0.5 mm; BGA ball pitch commonly 0.5–1.0 mm, with 0.8 mm common and 0.5 mm fine-pitch, and below 0.5mm placement accuracy and reflow demands climb steeply. Tighter pitch raises stencil-aperture, placement-accuracy and inspection demands together: fine-pitch BGA joints hide under the body and need X-ray (see [[xray-inspection]]); QFN exposed pads need X-ray or a cross-section to check voiding. Board-house and EMS process capability is the precondition.

Moisture sensitivity level (MSL) grades "how many reflows a package can survive after absorbing moisture, and how long it may sit on the floor after opening" — MSL 1–6 is the common industry range: higher grades are more delicate and have shorter floor life, and overrunning means bake-drying before the line; MSL3 floor life is typically 168 hours in industry practice (at 30°C/60%RH; per the standard text and the device package label). The consequence of absorbed moisture is "popcorning" — water vaporizing instantly in the reflow heat and splitting the package at its interfaces.

#### Package types and selection criteria
Sort the common forms by trade-off: SOT/SOP small-outline packages have few leads, low cost and high thermal resistance — good for power and analog small signals; QFP has a medium lead count with visible four-side leads, easy to inspect and rework — good for MCUs and peripherals; QFN has no outer leads, a small footprint and good bottom-side heat — good for space-constrained, medium-power devices, at the price of invisible joints; BGA has the highest density plus good electrical and thermal performance — the default for high-pin-count chips, at the price of X-ray inspection and hard rework.

Selection is not "the most advanced wins" but four conditions met at once: lead count and signal count suffice; thermal resistance plus board-level cooling keep the junction under the limit; board-house and EMS capability covers the pitch and package type; inspection and rework strategy can catch and recover failures. A package change also means new tooling and re-qualification, so changing late costs far more than choosing right early.

#### Thermal and mechanical: why automotive is harsher
Silicon's CTE is about 2.6 ppm/K while molding compounds, substrates and PCBs mostly sit at 8–20 ppm/K — every temperature swing makes the layers pull against each other. Automotive temperature cycling from −40°C to +125°C is the routine qualification range (per the qualification grade and test standard; items in [[aec-q100]]), and each cycle leaves a little plastic strain in joints and interfaces that accumulates into cracks over hundreds to thousands of cycles.

Three failure chains: solder-joint thermal fatigue — contact resistance rises or opens intermittently, normal when cold and faulty when hot, ending in an open (tests in [[reliability-testing]], duty definition in [[mission-profile]]); interfacial delamination — compound separates from die or substrate, visible in acoustic scanning, then becomes a moisture path; bond-wire fatigue — the wire loop is stretched repeatedly and cracks first at the heel. The common root is "mismatched materials + repeated temperature". Vehicles add vibration: large packages have more mass and higher joint shear and warpage (see [[vibration-fatigue]]), so board-level support, glue or underfill (underfill: encapsulant between chip and board sharing joint stress with the glue layer) share the load.

#### Quality and failure criteria
Incoming and process-side criteria: coplanarity (leads and balls in one plane), ball diameter and collapse shape, molding appearance (delamination, voids, incomplete fill), electrical parameters and final test; a packaging house's internal reliability tests usually cover temperature cycling, biased humidity, high-temperature operating life and mechanical shock (see [[reliability-testing]]). Runaway ESD and cleanroom control in the packaging house injure the die itself and form another defect source (see [[esd-manufacturing-control]]).

Board and field side: acoustic scanning (ultrasound) for delaminated area; X-ray for voids and bridges; QFN exposed-pad void ratio is a common criterion — industry practice keeps large exposed-pad voids around twenty percent (per company standards and product requirements); SPI/AOI guards coplanarity and joint appearance (see [[spi-aoi]]). Field triage in four steps: (1) check whether failures concentrate in one batch, one packaging house or one line — batch concentration points to incoming material or the package process; (2) check moisture control (floor time, bake records, shop humidity); (3) check the reflow profile; (4) check board-level thermal and mechanical stress. Only after all four are excluded should the die-level mechanism be suspected (see [[chip-failure-mechanisms]], process in [[field-failure-analysis]]).

#### When not to use it
Very high-power devices should not wear ordinary plastic packages — power modules have their own packaging system (DBC ceramic substrates etc., see [[power-module-packaging]]); logic chips need not blindly adopt large BGAs "for heat" — higher pin density raises manufacturing and rework cost; match the need.

Three more cases call for restraint: first, treating the package as the cooling solution — the package only carries heat to the board; board copper, vias, heatsinks and airflow do the cooling (board-level thermal design in [[power-thermal-design]]); second, forcing fine-pitch BGA into small-batch, rework-oriented products — rework needs X-ray and a rework station, so total cost is higher; third, freezing the package before the pin count is stable — changing it means new tooling and re-qualification.

#### Scope and boundaries
This card covers single-die package duties, common forms, the process chain, key parameters (thermal resistance, pitch, MSL), selection criteria and package failures; advanced packaging belongs to [[advanced-packaging]]; power-device packaging to [[power-module-packaging]]; die-level failure mechanisms to [[chip-failure-mechanisms]]; automotive qualification to [[aec-q100]]; process nodes and materials to [[chip-process-nodes]] and [[semiconductor-materials]]; board-level assembly, reflow and X-ray inspection to [[smt-assembly]], [[reflow-soldering]] and [[xray-inspection]]; reliability testing and mission profile to [[reliability-testing]] and [[mission-profile]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three package forms: QFP gull-wing leads, QFN bottom pad, BGA bottom ball array, with trade-offs of density versus manufacturability annotated below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Three common packages</text>
  <g>
    <rect x="46" y="40" width="68" height="68" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="80" y="78" font-size="12" fill="var(--text-2)" text-anchor="middle">QFP</text>
    <g stroke="var(--gray-4)" stroke-width="2">
      <line x1="34" y1="52" x2="46" y2="52"/><line x1="34" y1="70" x2="46" y2="70"/><line x1="34" y1="88" x2="46" y2="88"/><line x1="34" y1="96" x2="46" y2="96"/>
      <line x1="114" y1="52" x2="126" y2="52"/><line x1="114" y1="70" x2="126" y2="70"/><line x1="114" y1="88" x2="126" y2="88"/><line x1="114" y1="96" x2="126" y2="96"/>
    </g>
    <text x="80" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">gull-wing leads</text>
    <text x="80" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">easy inspect and rework</text>
  </g>
  <g>
    <rect x="166" y="40" width="68" height="68" rx="4" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text x="200" y="78" font-size="12" fill="var(--text-2)" text-anchor="middle">QFN</text>
    <rect x="176" y="50" width="48" height="20" rx="3" fill="var(--brand)" opacity="0.35"/>
    <text x="200" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">bottom pads</text>
    <text x="200" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">compact · good heat</text>
  </g>
  <g>
    <rect x="286" y="40" width="68" height="68" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text x="320" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">BGA</text>
    <g fill="var(--gray-4)">
      <circle cx="298" cy="84" r="3"/><circle cx="312" cy="84" r="3"/><circle cx="326" cy="84" r="3"/><circle cx="340" cy="84" r="3"/>
      <circle cx="298" cy="96" r="3"/><circle cx="312" cy="96" r="3"/><circle cx="326" cy="96" r="3"/><circle cx="340" cy="96" r="3"/>
    </g>
    <text x="320" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">bottom ball array</text>
    <text x="320" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">dense · hard to inspect</text>
  </g>
  <text x="200" y="168" font-size="12" fill="var(--text-2)" text-anchor="middle">denser leads → narrower process window → costlier rework</text>
  <text x="240.9" y="192" font-size="12" fill="var(--text-2)" text-anchor="middle">all power exits through the package: thermal resistance is the key number</text>
</svg>
```

### 一句话
Packaging decides how a chip is soldered, how fast it sheds heat and at which layer it fails — lead density, thermal resistance and moisture sensitivity are the three numbers to watch.

### 使用场景
**什么时候用**
- Matching the package to board space, power and manufacturing process (BGA needs the matching capability)
- Checking the package against line capability (pitch, stencil, placement accuracy, X-ray and rework)
- Failure analysis: localizing the damaged layer (die, bond wire, solder joint)
- Assessing solder-joint lifetime under temperature cycling
- Aligning specifications with the chip supplier (pin count, thermal resistance, MSL, packing and bake requirements)

**什么时候不用**
- High-power devices in ordinary plastic packages — use the power-module system
- Fine-pitch BGA on small-batch boards meant for hand rework
- Treating the package as the cooling solution — board-level thermal design has its own card
- Using consumer plastic parts directly in automotive environments (different grades and qualification items, see [[aec-q100]])

### 主线位置
当前: 2
标题: Chips from requirement to vehicle
说明: Packaging belongs to design and manufacturing — the final forming step before the chip ships

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Bare die**：a die cannot solder to a board directly — packaging extends the pads and protects the silicon; "how big is the die" and "how big is the package" are two different sizes.
- vs **Power module packaging**：logic-chip plastic packaging and power modules (DBC substrates, bond wires carrying amps) are two different worlds with different qualification items (see [[power-module-packaging]]).
- vs **Advanced packaging**：QFP/QFN/BGA are conventional single-die packages; advanced packaging (2.5D, chiplets) solves "how to assemble multiple dies into one unit" (see [[advanced-packaging]]).
- vs **Packaging and test (OSAT)**：packaging is the forming step that turns a die into a solderable part, test is the screening step that weeds out bad parts — both often happen in the same OSAT house, but the criteria and the responsibility differ, so when something fails you must tell which step introduced it.

### 选择题
A fine-pitch BGA shows batch delamination cracking after reflow. The most likely root cause?
- A. Internal logic design error
- B. Moisture-sensitive package reflowed without bake — internal water vaporized and delaminated the package
- C. PCB laminate too thin
- D. Firmware version mismatch
答案: B
解析: Reflow heat vaporizing absorbed moisture is the classic "popcorn" delamination mechanism — a moisture-sensitivity control issue; pre-reflow baking and floor-life management are the standard countermeasures. A and D cannot crack a package, C influences warpage but is not the direct cause.

### 接下来学什么
- [[advanced-packaging]] —— the next generation of multi-die packaging
- [[power-module-packaging]] —— the power device's packaging world
- [[vibration-fatigue]] —— package solder joints under vibration
- [[chip-failure-mechanisms]] —— mechanisms behind delamination and wire breaks
- [[xray-inspection]] —— inspecting joints you cannot see

### 来源
- IC packaging process textbook (name reference)
- Package reliability white paper (name reference)
