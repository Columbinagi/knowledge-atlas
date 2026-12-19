## 1992. Enamelled Wire

- id: `enamelled-wire`
- 主题: `t7`

### 是什么

An enamelled wire is a magnet wire with an insulating enamel film coated and baked onto a copper conductor, also called winding wire in the trade —— the bloodstream of motor windings. The structure is extremely simple: a round or flat copper wire inside, a film a few microns to tens of microns thick outside, and that film separates turn from turn. Against yarn covering, paper wrapping and film wrapping, the enamel film is far thinner, more copper fits the same slot area, slot fill is higher and the heat path shorter, and this is the material basis that lets motor power density climb. The film is not brushed on but applied in multiple passes of coating and baking, layer on layer to the target thickness, so a few microns are the accumulation of a dozen or so passes. Heat classes are 130, 155, 180 and 200; conductors are round or flat; and special enamels exist for self-bonding, corona resistance and refrigerant resistance.

### 别名

Magnet wire, enamelled copper wire, magnet wire

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Enamelled wire: insulated-film magnet wire"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Enamelled wire: bloodstream of motor windings</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Micron film, kilovolt withstand</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Motor and transformer windings</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">A micron film that separates copper from copper</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Enamelled wire: insulated-film magnet wire</text></svg>
```

### 一句话

The bloodstream of motor windings —— the magnet wire whose micron film separates copper from copper.

### 演示注解

Figure note: micron film, kilovolt withstand.

### 正文分点

#### Kilovolt withstand from a micron film

A film a few microns thick holds off kilovolt-level voltage not by thickness alone but by density plus multiple layers: each pass is coated and baked, the solvent evaporates, the resin crosslinks and cures, layer on layer covers the pinholes of the layer before, and at last a thin insulation with no through defect forms. Breakdown field strength follows material and process; the thicker the film the higher the withstand, but thicker film costs slot fill, so engineering picks the "just enough" thickness grade by the insulation class of the motor. Two items gate the factory: the pinhole test —— the wire runs through an electrolyte, a through-hole in the film conducts, and one pinhole fails the lot; breakdown voltage —— voltage is raised stage by stage to breakdown and the value must land in the spec band. The film usually has a base coat and a top coat, the base for adhesion and flexibility, the top for abrasion and solvent resistance.

#### The language of temperature classes

"130/155/180/200" is not the temperature the film can take for an instant but the long-term heat class of the insulation system: at that temperature it runs its expected life without fast degradation. Behind the class is the enamel: the 130 grade mostly uses polyester, 155 modified polyester, 180 polyesterimide, 200 polyamide-imide —— the higher the class, the dearer the film and the higher the allowed long-term temperature. Choosing a class is not just about average temperature but follows the whole motor insulation class: winding hot-spot temperature, cooling method and load factor all enter the sum, or the choice turns optimistic. Besides breakdown and pinholes, routine items include flexibility, adhesion, solvent resistance and heat shock —— whether the film cracks or powders during winding is these items' backstop.

#### The new battlefield of corona resistance

In inverter-driven motors the winding does not see a sine wave but PWM pulses: the rising edge is steep, the peak voltage can reach about twice the bus voltage, and the high-frequency content concentrates on the first turns. Such a waveform starts discharges (partial discharge) in the tiny air gaps of the film; the ozone and ions from the discharge slowly eat the organic film, forming corona ageing —— white marks first, then perforation, and at last a turn-to-turn short. New-energy drive motors and inverter home-appliance motors therefore choose corona-resistant enamels: nano-scale inorganic fillers (silicon dioxide, aluminum oxide and the like) are mixed into the enamel, the discharge energy is spread by the fillers, and erosion slows clearly. Selection looks at pulse peak, rise time and winding temperature together; the temperature class alone is not enough.

#### Flat wire and hairpin windings

New-energy drive motors have swapped round wire for flat wire: in the same slot area flat wire packs more neatly and copper fill is higher (round wires leave gaps by nature), DC resistance falls, temperature rise is lower, and more power comes out of the same volume. The hard part of flat wire is not enamelling but bending —— hairpin windings are formed first, then inserted into slots, then twisted and welded, and the film at the bend must take tension and scraping, so flat wire asks more of film flexibility and adhesion than round wire does. Another change is thickness tolerance: flat wire is a rectangular section, the film on all four faces must be even, thick will not enter the slot and thin will not hold voltage, and the tolerance band is narrower than for round wire. That is one reason flat wire costs clearly more than round wire.

### 使用场景

**什么时候用**

- Motor stator and rotor windings
- Transformer and inductor coils
- New-energy vehicle drive motors (corona-resistant grade)
- Stator windings of home-appliance and industrial motors (fans, compressors, pumps) —— large volume, cost sensitive, mostly the 130/155 grades
- Solenoid, relay and contactor coils —— fine wire, many turns, the thin film saves space
- Hairpin windings of flat-wire motors —— rectangular copper, better slot fill and heat removal than round wire

**什么时候不用**

- Overhead transmission lines —— bare or insulated overhead cable
- HV windings of high-voltage motors and large transformers —— the film is not thick enough, film wrapping or mica tape composite insulation is needed
- Service above 200°C for long —— film heat ageing speeds up, a higher-class dedicated enamel and a life assessment are needed

### 容易混淆

- vs **bonding-wire**：Bonding wire is the gold/copper fine wire for chip interconnect (micron scale), enamelled wire is the thick motor winding wire (millimeter scale) —— "chip scale" and "motor scale".
- vs **ccs-wire**：Copper-clad steel wire is a strength composite conductor (a steel core takes the pull), enamelled wire is pure copper with an enamel film (flexible for winding) —— "composite conductor" and "insulated magnet wire".
- vs **wrapped wire (yarn/film wrapping)**：The insulation differs —— a wrapped wire spirals fiber or film around the conductor, the insulation is thick, withstand and heat ceiling high, but slot fill low; enamelled wire is a film baked in one body, thin, high slot fill, easy to wind. "Thick insulation for high voltage" and "thin film for high slot fill", chosen by voltage class and slot area.

### 选择题

How thin is the enamel film of an enamelled wire?
- A. Enamelled wire is bare copper
- B. The enamel film is a millimeter thick
- C. A film of a few to tens of microns —— yet it holds kV-level voltage, the lifeline that keeps turns from shorting
- D. Enamelled wire does not resist heat

答案: C

解析: A few to tens of microns —— yet it holds kV-level voltage (the film is dense, with no pinholes); slot fill is twice that of yarn-covered wire, the foundation of motor power density.

### 接下来学什么

- [[bonding-wire]] —— bonding wire comparison
- [[ccs-wire]] —— copper-clad steel wire comparison

### 来源

- Industry consensus (as of 2026-11)
