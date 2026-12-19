## 002. Electric Machines Atlas Overview

- id: `how-to-use-this-atlas`
- 主题: `t0`

### 你可能会说

> I have drafted assembly drawings and torqued plenty of bolts on motors, but I never really understood why they spin — how should I read this atlas?

### 是什么

The Electric Machines Atlas Overview is the entry card of the whole atlas: 199 cards across 10 topics follow a five-stage route — know the machine, understand the principles, take the parts apart, learn the design, verify on the ground. This card explains how far each stage goes, how to read a card, and which card to open first. The five stages are deliberately not chapters of a discipline, because a newcomer lacks a causal chain rather than a list of terms: without the whole machine in mind the principles have nowhere to land, without the principles a part design only copies dimensions, and without a check chain even test data cannot be judged right or wrong.

### 别名

Overview、Reading map、How-to-read guide、Atlas introduction

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow: five stations — Machine, Principles, Parts, Design, Validation; five boxes linked left to right along a dotted track, topic names above or below with leader lines, the first station highlighted as the start">
  <text x="200" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="var(--text-2)">The five-stage route</text>
  <path d="M47 125 H351" stroke="var(--border)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>
  <g stroke="var(--border)" stroke-width="1.2" fill="none" stroke-linecap="round">
    <path d="M47 96 V102"/>
    <path d="M123 148 V156"/>
    <path d="M199 96 V102"/>
    <path d="M275 148 V156"/>
    <path d="M351 96 V102"/>
  </g>
  <g font-size="13" font-weight="500" text-anchor="middle">
    <text x="47" y="92" fill="var(--text)">Machine</text>
    <text x="123" y="172" fill="var(--text-2)">Principles</text>
    <text x="199" y="92" fill="var(--text-2)">Parts</text>
    <text x="275" y="172" fill="var(--text-2)">Design</text>
    <text x="351" y="92" fill="var(--text-2)">Validation</text>
  </g>
  <rect x="13" y="97" width="68" height="56" rx="14" fill="var(--brand)" opacity=".07"/>
  <rect x="15.5" y="99.5" width="63" height="51" rx="12" fill="var(--brand)" opacity=".11"/>
  <g text-anchor="middle" font-size="12" font-weight="600">
    <rect x="18" y="102" width="58" height="46" rx="10" fill="var(--brand)"/>
    <text x="47" y="129" fill="var(--on-brand)">t02</text>
    <rect x="94" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="123" y="129" fill="var(--text-2)">t03–04</text>
    <rect x="170" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="199" y="129" fill="var(--text-2)">t05–08</text>
    <rect x="246" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="275" y="129" fill="var(--text-2)">t09</text>
    <rect x="322" y="102" width="58" height="46" rx="10" fill="var(--hm-card)" stroke="var(--border)"/>
    <text x="351" y="129" fill="var(--text-2)">t10</text>
  </g>
  <g stroke="var(--text-3)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M82 121 L86 125 L82 129"/>
    <path d="M158 121 L162 125 L158 129"/>
    <path d="M234 121 L238 125 L234 129"/>
    <path d="M310 121 L314 125 L310 129"/>
  </g>
  <text x="200" y="200" text-anchor="middle" font-size="12" fill="var(--text-3)">198 cards across five stages · each card marks its stage</text>
</svg>
```

### 一句话

Five stages form the main line; every card marks the stage it sits in.

### 演示注解

The five boxes are reading order, not difficulty; every card marks which stage it belongs to.

### 正文分点

#### What this atlas covers

198 learning entries plus this overview, 199 cards in all; 9 of the 10 topics are learning topics, and t0 holds only this entry card. It covers the motor body only: electromagnetics, stator, rotor and magnets, mechanical structure and fits, materials and processes, design flow, test and failure. Control algorithms, inverter topologies and vehicle software belong to part 4 (auto electronics), and the vehicle view to part 1 (new energy vehicles). Wherever an interface appears, the atlas stops at "what the motor gives the controller".

The thresholds are fixed: each card carries at least 1300 Chinese characters of body text (excluding the figure and the sources), plus at least one numbered standard or handbook clause, at least one value with a unit or a tolerance band, and at least one concrete failure signature with a criterion; every card also carries a figure, a confusion section and a quiz. Reading a card is therefore not reciting definitions but checking whether those three items match your own field situation.

#### How to read one card: four questions

Every card answers the same four questions; reading them in order is the cheapest path:

- ① What it is, why it exists, and what breaks if it is not designed this way — read the opening definition and the first subsection;
- ② What the key dimension or value is and which standard it rests on — look for the standard number and the unit, and do not skip qualifiers such as "typical value" or "as specified in the standard text";
- ③ How the design trades off, and what each of the two options costs — read the subsections that name the trade-off, where the costs usually come in pairs;
- ④ What a failure looks like and how to judge it on site — read the failure-and-criteria subsections; a criterion must compress into one sentence.

If you cannot answer all four, the card has not been absorbed yet; back-fill prerequisites through "What to learn next" instead of forcing the conclusion. Try the quiz before looking at the answer: a wrong answer means one of the four questions failed, so go back along the trail the explanation gives. For search, use the phenomenon or the part name (spigot, rub-through, demagnetisation, cogging torque) — the "Also called" row exists precisely as a search entry.

#### Reading in order vs on demand

The five stages set the rhythm: t1 know the machine (12 types and whole-machine teardown, 20 cards) → t2 and t3 understand the principles (from fields to torque, then PMSM in depth, 48 cards) → t4 to t7 take the parts apart (stator, rotor, structure, materials, 86 cards) → t8 learn the design (requirements, slot-pole, check chain, 26 cards) → t9 verify on the ground (test criteria and the failure loop, 18 cards).

Reading in order builds a system picture; each stage has an exit marker, so move on only when it is met: stage 1, name every major part and read the nameplate; stage 2, explain where PMSM torque comes from with T ∝ ψf × iq and say why top speed is limited; stage 3, attach a design reason to every feature on a drawing; stages 4 and 5, judge whether a proposal's trade-offs are sound, produce structure drawings with fit callouts, and connect a test report and a failed part back to the design decision.

Reading on demand suits arriving with a field question (why the end-bell spigot goes loose, why the bearing gets noisy): search to the card, read the four questions, then back-fill prerequisites through "What to learn next". The cost is holes in the knowledge network — one phenomenon often spans electromagnetics, structure and process, and the time saved by skipping comes back the second time a similar problem appears.

Mechanical cards assume you already know bearings, keys, tolerances and drawings and go straight into the motor context; electromagnetic concepts start in plain words and only then turn to formulas. The end point is not "designing motors solo" but being able to read a design, judge a proposal, and produce structure drawings with fits.

#### Topic breakdown

Meet the Motor 20 cards (t1, the 1xx range), Electromagnetic Basics 24 (t2, 2xx), PMSM Principles 24 (t3, 3xx), Stator and Windings 22 (t4, 4xx), Rotor and Magnets 20 (t5, 5xx), Structure and Fits 26 (t6, 6xx), Materials and Processes 18 (t7, 7xx), Design Flow 26 (t8, 8xx), Test, Standards and Failure 18 (t9, 9xx), plus this overview (t0, 0xx). The nine learning topics hold 198 cards: t2 and t3 are the physics deep dive, t4 to t7 take the parts apart, and t8 and t9 close on design and verification.

The numbering is itself navigation: the first digit is the topic range and the three-digit position orders cards inside it. A 136 card sits late in t1 (nameplate and ratings); a 602 card sits early in t6 (frame). That beats memorising topic names, and it lets you give a colleague a number instead of a full title.

#### Common variants (typology): three reader routes

The shortest path differs by reader, and so does the cost:

- Self-learner (starting from zero): t1 → t2 → t3 → t6 → t8 → t9 in order, finishing each stage's quiz before moving on. The gain is causal concepts instead of memorised conclusions; the cost is speed, and part cards you cannot use yet make the reading drag.
- Field engineer (arriving with a problem): start from a criteria card in t6 or t9 (spigot, bearing, vibration, temperature rise), read the four questions, then back-fill the t2 and t3 principles and the t8 check chain through the interlinks. The gain is same-day use; the cost is holes in the network, and a cross-topic phenomenon needs two or three back-fills.
- Design engineer (producing drawings, reviewing proposals): start from the t8 flow cards (requirements → targets → slot-pole → checks), then follow the check chain back into the t4 to t7 part details and the t2 and t3 principles. The gain is knowledge organised around a deliverable; the cost is treating formulas as blanks to fill, skipping the "why".

A second trade-off is breadth versus depth: breadth first means t1 plus the first card of each topic, then drill down on demand — the map comes fast but stays shallow; depth first means reading one topic through (t6, say) — the dimension chain and fits appear in full but cross-topic constraints stay invisible: electromagnetics sets slot-pole, mechanics sets spigot tolerances, process sets the stacking factor, and the three pull against each other, so a single stage leads you to misjudge who should give way.

#### How to use the standards

The standards in this atlas are not decoration; each one governs one stretch, so learn the entry point before looking up a clause:

- When the terminology does not match, check GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines: family and part names follow it, and a vendor's alias cannot be turned back into a classification basis;
- Ratings, temperature rise and performance: GB/T 755-2025, Rotating electrical machines — Rating and performance. Temperature-rise limits are graded by it; the specific values are those in the standard text;
- Insulation thermal class: GB/T 11021-2014, Electrical insulation — Thermal evaluation and designation — class B 130 °C, class F 155 °C and class H 180 °C are the temperatures of the thermal classes, not the permissible temperature rise; mixing the two lets an over-temperature pass as acceptable;
- Test methods: GB/T 1032-2023, Test methods for three-phase asynchronous motors, and GB/T 1029-2021, Test methods for three-phase synchronous machines — methods and limits often sit in different places, so read the scope clause first;
- Vibration criteria: GB/T 10068-2020, Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits of vibration severity — limits cannot be transplanted across mounting and measurement conditions;
- Safety requirements (insulation resistance, dielectric strength, earthing): GB/T 14711-2025, General safety requirements for small and medium rotating electrical machines.

When no public clause can be found, the card says "no public clause found" outright; that is a plus, not a defect. Writing a guessed number as a clause is the actual problem.

#### Common misuses and field criteria

Three common mistakes can all be recognised on site:

- Treating nameplate values as design inputs: the 380 V and 50 Hz on the nameplate are acceptance figures, not design inputs; design inputs are the duty profile (DC-bus voltage range, load spectrum, ambient temperature, cooling conditions). The misuse shows up as a magnetic circuit sized at the rated point, and only when the bus sags to the order of 350 V under heavy load or low temperature (typical value, system dependent) do the back-EMF and the modulation index hit their ceiling — torque drops abruptly at high speed, phase current clips, the winding overheats locally. The criterion: at the same speed, a lower bus makes torque fall earlier — check the bus voltage and the back-EMF design point first, not the control parameters.
- Reading conclusions without their applicability: the same conclusion can fail in another condition (temperature rise changes with cooling method, altitude and ambient temperature; vibration limits change with mounting and measurement). The misuse shows up as adopting a number from elsewhere as the criterion and passing a measurement that is actually over the limit; the self-check is whether you can state the condition, the standard number and the edition behind that conclusion — if not, go back to the card and read its qualifiers.
- Confusing PMSM and BLDC control: both are permanent-magnet machines, but one has a sinusoidal back-EMF and the other a trapezoidal one, and commutation is either continuous position or six-step. The misuse shows up as driving a sinusoidal back-EMF PMSM with six-step square waves: torque ripple and noise rise and heating becomes local. The criterion looks at the back-EMF and phase-current waveforms — sine with sine, trapezoid with square — and at whether the position signal is an encoder/resolver or Hall sensors.

#### Where to start

- [[motor-family-overview]] —— stage 1 starts here: raise the motor family tree
- [[pmsm-body-overview]] —— for the mainstream machine: one PMSM's magnetic circuit in one picture
- [[requirements-and-specs]] —— to read backwards from design: how requirements become specifications

Boundary: this card covers only the atlas reading path, the topic list, the four-question reading method and the standards entry points, and does not unfold any technical detail; the family tree and type criteria belong to [[motor-family-overview]] (100) and the 102–116 type cards, the teardown sequence to [[motor-exploded-view]] (124), reading nameplate ratings to [[nameplate-and-ratings]] (136), selection and design flow to t8 from [[requirements-and-specs]] (800) on, and test criteria and failure to t9 from [[test-overview]] (900) on; control algorithms and inverters belong to part 4 (auto electronics).

### 使用场景

**什么时候用**

- Opening this atlas for the first time and wanting to know how it is organized
- Returning after a while and having lost track of which stage you are in
- Planning a systematic pass and wanting to know each stage's input and output
- Onboarding a colleague — hand this card over as the progress contract

**什么时候不用**

- You already know which card you need — search or the catalog is faster
- You just need one rating quickly — [[nameplate-and-ratings|Nameplate and Ratings]] alone is enough
- You want control algorithms or inverters — that is part 4, not here
- Electromagnetics already solid, only mechanical fits missing — go straight to t6 and t8

### 容易混淆

- vs **Motor design handbook**：a handbook is a lookup reference organized by chapters for readers who already know electromagnetics, with no notion of progress; this atlas is a learning route from zero to reading designs, plain words before formulas, with an exit marker per stage.
- vs **Encyclopedia entry**：an encyclopedia lists facts; every card here must carry a hands-on hook — one criterion, one failure signature or one trade-off — plus a quiz and a main-line position.
- vs **Drive-system overview**：an overview spans motor plus controller plus software; this atlas covers the motor body only and stops at "what the motor gives the controller" — the rest is part 4.
- vs **Training syllabus**：a syllabus lists knowledge points; this atlas emphasizes physical pictures and criteria, ending in capability — judge and draw — not a point count.

### 选择题

To quickly figure out a concrete question such as "why does the end-bell spigot go loose", which reading mode is recommended?

- A. Read from t0 to t9 in order before answering
- B. Search for "spigot", open that card, then back-fill prerequisites via "What to learn next"
- C. Read only the one-line summary of each card
- D. Work through all 199 quizzes first

答案: B

解析: The entry point of on-demand reading is the question itself; after landing on the card, interlinks fill the prerequisites faster than reading the whole topic. t0 only requires this one map card; the rest can wait until needed.

### 接下来学什么

- [[motor-family-overview]] —— the map is done; stage 1 starts here — raise the family tree
- [[pmsm-body-overview]] —— the core track: one PMSM's magnetic circuit in one picture
- [[requirements-and-specs]] —— walk it backwards: how design starts from requirements

### 来源

- This atlas's Content Specification and term manifest
- GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines: terminology entry point (in force 2009-01-01)
- GB/T 755-2025, Rotating electrical machines — Rating and performance: entry point for ratings, temperature rise and performance (in force 2026-02-01)
- GB/T 11021-2014, Electrical insulation — Thermal evaluation and designation: thermal classes B 130 °C, F 155 °C, H 180 °C
- GB/T 1032-2023, Test methods for three-phase asynchronous motors, and GB/T 1029-2021, Test methods for three-phase synchronous machines: test-method entry points
- GB/T 10068-2020, Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits of vibration severity: vibration-criteria entry point
- GB/T 14711-2025, General safety requirements for small and medium rotating electrical machines: safety entry point
