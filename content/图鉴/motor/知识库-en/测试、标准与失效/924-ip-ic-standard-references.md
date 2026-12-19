## 924. IP and IC Standard References

- id: `ip-ic-standard-references`
- 主题: `t9`

### 你可能会说

> When "IP54, IC411" goes on a drawing, how should the basis be cited properly?

### 是什么
IP (protection) and IC (cooling) each have their own defining standards: code meanings, test methods and marking conventions all live in standards — this card covers "how to cite and mark"; the codes' content itself lives in the two t6 cards (see [[ip-ingress-protection|IP Ingress Protection]] and [[ic-cooling-codes|IC Cooling Codes]]). Why it deserves its own card: a code is easy to look up; what is hard is making the same code point to the same edition of the standard across drawings, nameplates, contracts and test reports — that citation chain is what this card covers.

### 别名
Protection and cooling citations、IP/IC marking rules、Code standard sources、Nameplate code basis

### 正文分点
#### Two codes, two standards
IP and IC each have their own standard, and neither substitutes for the other: IP is governed by GB/T 4942-2021 Rotating electrical machines — Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification (identical to IEC 60034-5:2020; it wholly supersedes GB/T 4942.1-2006), which defines the marking, the two characteristic digits and the tests; IC is governed by GB/T 1993-1993 Rotating electrical machines — Methods of cooling (equivalent to IEC 34-6:1991), which defines the code and marking system for cooling-circuit arrangement, coolant and method of movement. The two systems run in parallel: cite each with its own standard number, year and title; never merge them into one line "per the IP/IC standard".

Why a bare code is not enough: an IP grade is a conclusion reached with specified probes and specified tests, not a self-description by the enclosure — in one "IP54", the first digit 5 and the second digit 4 map to different probes, test conditions and acceptance; an IC code compresses "circuit + medium + method of movement", and the simplified marking omits the air-medium letter, so four digits alone do not reveal the cooling path. A code detached from the standard text is a label without a criterion.

#### Reading the code: check the grammar before citing
An IP code is "IP + first characteristic digit + second characteristic digit"; a missing digit is replaced by the letter X (e.g. IPX5, IP2X), and supplementary letters may follow the two digits (GB/T 4942-2021, 4.1–4.3): S means the water test is run with the machine at standstill, M means it is run with the machine in motion, and omitting both means the grade applies under all normal service conditions, e.g. IP55S/IP20M; W denotes the weatherproof open air-cooled machine assessed under clause 11 of that standard. Before citing, check that the string is legal: writing IP54 as "IP5.4", or attaching S/M to an ordinary machine, is a marking error and must be treated as an invalid marking at acceptance, not waved through as a typo.

An IC code is longer: the complete marking is "IC + circuit-arrangement digit + primary coolant letter + primary method-of-movement digit + secondary coolant letter + secondary method-of-movement digit", and the simplified marking omits the air medium letter A. The familiar IC411 reads in full as IC4A1A1 — 4 for frame-surface cooling, 1 for self-circulation, both A letters for air; the W in IC81W is water, IC8A1W7 in full; IC416 is frame-surface cooling with a separately mounted forced-ventilation fan. When citing the simplified marking, state "per the simplified marking system", otherwise the same cooling method gets written two different ways in two documents and will not reconcile.

#### Marking on nameplates and drawings
Nameplates carry IP/IC codes beside the ratings; a drawing title block has little room and may show the code alone, but the technical conditions or drawing notes must add the standard number, year and title, plus the test clauses. Practice uses one verifiable citation string: code + standard number + year + title + (test clauses), e.g. "Degree of protection IP54 (GB/T 4942-2021, Rotating electrical machines — Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification; tests per clauses 8–10)" or "Method of cooling IC411 (GB/T 1993-1993, Rotating electrical machines — Methods of cooling; simplified marking)". A code without its basis cannot be verified at acceptance; copying the whole standard into the drawing set means every drawing is reworked when the edition changes — both extremes are wrong.

#### Why the year is mandatory: editions change the criteria
A new edition is not a new cover: GB/T 4942-2021 wholly supersedes GB/T 4942.1-2006, with marking rules, grade tables and test clauses reorganised; citing GB/T 1993-1993 also requires stating its relation to IEC 34-6:1991. If the drawing cites the old edition and acceptance cites the new one, the two sides are not talking about the same thing — an "IP54" on an old drawing may have been judged with old probes while the new edition lays out the test under new clauses. Hence the first rule of citation discipline: always write number and year together; the year is not decoration, it is the technical baseline of the contract. Purchase contracts, type-test reports and certificates must agree on the year; if they do not, raise a deviation and clarify — do not release on site under the new edition on your own authority.

#### Relation to the machine spec
IP/IC are machine-level requirements: they define what the enclosure and cooling deliver outward, not internal items such as winding insulation class — in the spec table they sit beside insulation class, duty type and rated voltage (see [[insulation-class|Insulation Class and Thermal Margin]]). IC also anchors the rating conditions: rated output is based on a specified coolant temperature and altitude (the reference conditions of GB/T 755-2025, Rotating electrical machines — Rating and performance; the exact figures are per the standard text), so when one frame changes from IC411 to IC416 the cooling capability changes and rated output and temperature-rise limits must be re-checked.

#### From code to structure: the interface checklist
An IP grade is ultimately delivered by parts; when citing, walk the interfaces:
- Where the shaft passes through the end bell, a lip seal or labyrinth is required; a failed shaft seal is a water path;
- The terminal-box gasket needs sufficient compression (typically 20%–30% in engineering practice, typical values varying with gasket material and manufacturer); under-compression or age hardening loses the protection;
- The cable entry needs a gland; an open entry hole is the most common reason a motor marked IP54 is not IP in the field;
- Vent cowl openings are checked against the applicable probe: first digit 2 uses a φ12.5 mm × 80 mm test finger, digit 3 a φ2.5 mm probe, digit 4 a φ1 mm wire (probe dimensions per GB/T 4208-2017, Degrees of protection provided by enclosures (IP code)); an opening larger than the probe lets it in;
- IC411 relies on the coaxial fan and cowl to form the air path — cowl-to-fan clearance and inlet/outlet area set the cooling capability; IC416 needs a separate supply for the external fan, so the wiring diagram and nameplate must add the fan data (voltage, power, speed). Writing IC416 without fan data leaves the site unable to wire it.

#### Two approaches: code only vs full basis
Approach one: the drawing shows only "IP54/IC411", relying on company standards and supplier habit. The cost is loss of meaning across editions and industries: the supplier builds its own "IP54" to its company standard, acceptance samples it against the national standard, and there is no consensus on "which edition, which probe"; if water gets in, responsibility is unclear.
Approach two: every marking carries "number + year + title + clause", arbitrable and traceable, at the cost of verbose documents, a large change surface when editions turn over, and the same code repeated on a dozen drawings where one instance is easily missed.
The compromise is layered: the code goes on the nameplate and in the drawing title block; the technical conditions or purchase specification list the full citation string once (number + year + title + test clauses); the contract references the technical conditions. Verifiability is preserved and the change is confined to one place.

#### Citation discipline
Same discipline as [[iec-60034-family|The IEC 60034 Family]]: full title + edition + scope statement. For IP/IC it comes down to four actions: (1) check the current status (superseded or not, date of implementation); (2) match the title word for word ("Rotating electrical machines — Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification" cannot be shortened to "the IP standard"); (3) land the clause in a chapter (marking in clause 4, tests in clauses 8–10); (4) if no public clause can be found, write "no public clause found" rather than guessing figures. Explosion protection is cited separately: GB/T 4942-2021 applies to the enclosure protection of explosion-protected machines but does not define explosion-protection types, which belong to the IEC 60079 series — "a high IP is not explosion protection"; Ex is another system.

#### Failures and field criteria
- Nameplate says IP54, but the cable entry has no gland or gasket: after a water spray test the terminal box shows water traces and the cold insulation resistance falls below 5 MΩ (criterion in [[insulation-resistance-hipot|Insulation Resistance and Hi-Pot Test]]). This is not "the IP grade failed" but "the assembly did not realise the marked grade" — the cause lies in interface parts and assembly; fit the seals and dry out, never downgrade the nameplate to close the case.
- Drawing calls for IP2X-type protection while the vent cowl opening exceeds the φ12.5 mm test finger and has no baffle: the finger reaches the fan, so the marking does not hold; this is a structure-versus-drawing inconsistency, not a test-method issue.
- Drawing says IC411 but the machine is IC416: wired as self-cooled, the external fan has no supply, and after running the frame is hot to the touch and the winding temperature rise passes the Class B limit of GB/T 755-2025 (resistance method, 80 K). Criterion: compare the nameplate IC code with the fan wiring diagram, check whether air leaves the outlet and whether the fan starts with the motor.
- Mismatched years: the drawing cites GB/T 4942.1-2006 while acceptance cites GB/T 4942-2021. Criterion: compare number and year on contract, drawing and certificate; any mismatch raises a deviation — do not release under the new edition on site.
- Using a high IP as explosion protection: the nameplate shows IP65 but no Ex marking and no explosion-protection certificate. Criterion: check the Ex marking and certificate; without them the machine must not be used in a hazardous area, however high the IP.
- Condensation in hot-humid service: insulation resistance of an IP54 motor drops after standstill. The standard's scope expressly excludes protection against condensation, corrosive dusts and vapours, mould and vermin (GB/T 4942-2021 scope), so the finding is a selection-interface error, not "IP non-compliance"; the fix is anti-condensation heaters, a different enclosure material or a higher grade — not repeating the IP test.

#### Common variants (typology)
The same code, marked at different depths, differs by one notch in verifiability:

| Marking form | How far it goes | Where it applies | Cost |
|---|---|---|---|
| Code only | IP54 / IC411 | Internal sketches, verbal communication | No basis when editions change or a dispute arises; acceptance cannot verify |
| Code + standard number + year | IP54 (GB/T 4942-2021) | Drawing title block, nameplate note | Title still has to be looked up; easily misread across industries |
| Code + full title + clauses | IP54 (GB/T 4942-2021 ..., per clauses 8–10) | Purchase contracts, type-test reports, certificates | Verbose; every instance must change when the edition turns over |
| Complete marking | IC4A1A1 / IC8A1W7 | Complex cooling circuits, non-air secondary medium | High reading threshold, training needed |
| Code + supplementary letters | IP55S / IP20M | Protection differs at standstill and in motion | Letter meanings must be looked up; easily omitted |

Two more "relatives" often mixed in: an IP code and a North American NEMA 250 enclosure type are not the same numbering system and cannot be cited interchangeably; IK (impact resistance) is neither IP nor IC, so do not write IK08 into the IP string.

Boundary: this card covers only how IP/IC codes are cited and marked; code meanings belong to [[ip-ingress-protection|IP Ingress Protection]] and [[ic-cooling-codes|IC Cooling Codes]], the family map to [[iec-60034-family|The IEC 60034 Family]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow view (four-step citation chain, schematic): check the current edition and title, write code plus standard number plus year, test per the standard's clauses, then compare documents with the machine at acceptance; right, a nameplate/drawing example listing IP54-IC411 and the two standard numbers">
  <defs>
    <marker id="arr-924" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0 0 L6 3 L0 6 Z" fill="var(--brand)"/>
    </marker>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="20" y="20" width="190" height="34" rx="3" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/>
    <text x="30" y="42" fill="var(--text)">1 Check current edition</text>
    <line x1="115" y1="54" x2="115" y2="68" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#arr-924)"/>
    <rect x="20" y="70" width="190" height="34" rx="3" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/>
    <text x="30" y="92" fill="var(--text)">2 Code + number + year</text>
    <line x1="115" y1="104" x2="115" y2="118" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#arr-924)"/>
    <rect x="20" y="120" width="190" height="34" rx="3" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/>
    <text x="30" y="142" fill="var(--text)">3 Test per the clauses</text>
    <line x1="115" y1="154" x2="115" y2="168" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#arr-924)"/>
    <rect x="20" y="170" width="190" height="34" rx="3" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/>
    <text x="30" y="192" fill="var(--text)">4 Compare file and machine</text>
    <rect x="235" y="50" width="145" height="104" rx="3" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.4"/>
    <text x="307" y="70" text-anchor="middle" fill="var(--orange)">Nameplate / drawing</text>
    <text x="307" y="96" text-anchor="middle" fill="var(--text)">IP54 · IC411</text>
    <text x="307" y="120" text-anchor="middle" fill="var(--text-2)">GB/T 4942-2021</text>
    <text x="307" y="144" text-anchor="middle" fill="var(--text-2)">GB/T 1993-1993</text>
    <line x1="235" y1="96" x2="210" y2="88" stroke="var(--gray-5)" stroke-width="1"/>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Flow view: four-step citation chain (schematic)</text>
  </g>
</svg>
```

### 一句话
IP blocks solids and water, IC cools; a nameplate code must carry its basis.

### 演示注解

Figure note: Flow view (four-step citation chain, schematic). The four steps on the left are the citation sequence; on the right is the result as it lands on a nameplate and a drawing — a code must appear together with its standard number and year for acceptance to have anything to compare against.

### 使用场景
**什么时候用**
- Writing code markings on nameplates, drawings and documents
- Fixing citation formats when specifying protection and cooling in agreements
- Locating the test methods for acceptance

**什么时候不用**
- The meaning of the IP digits — see [[ip-ingress-protection|IP Ingress Protection]]
- Reading IC codes — see [[ic-cooling-codes|IC Cooling Codes]]
- Clause details — the standard's original

### 主线位置
当前: 4
标题: Verify on the ground
说明: The citation discipline for codes: making "IP54/IC411" verifiable

1. Split the systems —— IP and IC cite their own standards
2. Fix the marking —— code + basis + edition
3. Match the tests —— acceptance per standard methods
4. Mind the boundary —— Ex cited separately

### 容易混淆
- vs **The content cards**：those cards explain "what the codes mean and how to choose"; this card covers "how to cite the basis" — content and citation, mutually supporting.
- vs **Explosion protection**：Ex (own standards) is an independent system of which IP is only part of the enclosure requirement — high IP is not Ex.
- vs **Insulation class**：insulation class (thermal system) and IP/IC are different dimensions of the machine spec — all three appear on nameplates and spec tables.

### 选择题
A drawing writes "IP54" without its basis standard. What problem arises at acceptance?
- A. None
- B. The test method and edition are undetermined, so acceptance cannot be verified
- C. IP upgrades automatically
- D. Cooling fails
答案: B
解析: IP grading and test methods are defined per standard edition — a bare code leaves "which edition, which test" without consensus; the marking discipline exists precisely to remove that ambiguity.

### 接下来学什么
- [[ip-ingress-protection]] —— the meaning and selection of IP codes
- [[ic-cooling-codes]] —— the meaning and selection of IC codes

### 来源
- IEC 60034-5:2020 Rotating electrical machines – Part 5: Degrees of protection provided by the integral design of rotating electrical machines (IP code) – Classification, International Electrotechnical Commission, 2020.
- IEC 60034-6:1991 Rotating electrical machines – Part 6: Methods of cooling (IC code), International Electrotechnical Commission, 1991.
- GB/T 4942-2021 Rotating electrical machines — Degrees of protection provided by the integral design of rotating electrical machines (IP code) — Classification: SAMR & SAC, 2021 (identical to IEC 60034-5:2020; wholly supersedes GB/T 4942.1-2006; clause 4 marking and supplementary letters S/M/W, clauses 5–6 the two characteristic digits, clauses 8–10 the tests).
- GB/T 1993-1993 Rotating electrical machines — Methods of cooling: State Bureau of Technical Supervision, 1993 (equivalent to IEC 34-6:1991; complete and simplified marking systems for cooling circuit, medium and method of movement; air-medium letter A may be omitted).
- GB/T 4208-2017 Degrees of protection provided by enclosures (IP code): AQSIQ & SAC, 2017 (identical to IEC 60529:2013; first-digit probes: digit 2 test finger φ12.5 mm × 80 mm, digit 3 φ2.5 mm, digit 4 φ1 mm wire).
- GB/T 755-2025 Rotating electrical machines — Rating and performance: SAMR & SAC, 2025 (reference coolant temperature and altitude for rated output, temperature-rise limits; supersedes GB/T 755-2019).
